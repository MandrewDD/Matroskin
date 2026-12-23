// @node-projects/acad-ts 3.10.0, MIT. See lib/acad-ts/NOTICE and LICENSE.
import {
  ACadVersion, CadDocument, Circle, Color, DwgWriter, Layer, Line, LineWeightType,
  DwgFileHeaderWriterAC18, DwgOutputBufferTooSmallError, DxfClassCollection,
  BoundaryPathFlags, Hatch, HatchBoundaryPath, HatchBoundaryPathArc,
  HatchBoundaryPathPolyline, HatchPatternType,
  LwPolyline, MeasurementUnits, SplineType, UnitsType, VPort, XY, XYZ
} from '../lib/acad-ts/acad-ts.js?v=37ee5cc07f211b0f';
import { DrawingBounds, sectionFill, sectionRGB } from './drawing-dxf.js?v=37ee5cc07f211b0f';

const weights = {
  SECTION: LineWeightType.W50,
  OUTLINE: LineWeightType.W35,
  VISIBLE: LineWeightType.W18
};

// acad-ts 3.10.0 omits the page map itself from the R2004 section count.
// Correct it before both header copies and their checksums are generated.
class Header2004 extends DwgFileHeaderWriterAC18 {
  writeFileMetaData() {
    this.fileHeader.sectionAmount = this.fileHeader.sectionArrayPageSize;
    super.writeFileMetaData();
  }
}

class Writer2004 extends DwgWriter {
  _getFileHeaderWriter() {
    this._fileHeaderWriter = new Header2004(this._stream, this._encoding, this._document);
  }
}

function write2004(doc) {
  // Avoid an invalid maximum class number (499) on drawings without custom objects.
  DxfClassCollection.updateDxfClasses(doc);
  let capacity = 1024 * 1024;
  for (;;) {
    const bytes = new Uint8Array(capacity);
    const writer = new Writer2004(bytes, doc);
    try {
      writer.write();
      return bytes.slice(0, writer.bytesWritten);
    } catch (error) {
      if (!(error instanceof DwgOutputBufferTooSmallError)) throw error;
      capacity = Math.max(2 * capacity, error.requiredLength);
    } finally {
      writer.dispose();
    }
  }
}

function boundary({points, center, radius}, index) {
  let edge;
  if (center) {
    edge = new HatchBoundaryPathArc();
    edge.center = new XY(center[0], center[1]);
    edge.radius = radius;
    edge.endAngle = 2 * Math.PI;
    edge.counterClockWise = true;
  } else {
    edge = new HatchBoundaryPathPolyline();
    edge.isClosed = true;
    edge.vertices = points.map(([x, y]) => new XYZ(x, y, 0));
  }
  const path = new HatchBoundaryPath([edge]);
  path.flags = index === 0 ? BoundaryPathFlags.External : BoundaryPathFlags.Outermost;
  return path;
}

// Input coordinates are the drawing's true millimetres. View fitting must never scale them.
export async function writeDWG(entities, fillColor, sectionColor, region) {
  const fill = sectionFill(region?.fills ?? entities, fillColor);
  const bounds = new DrawingBounds(fill);
  const rgb = sectionRGB(sectionColor);
  const trueColor = fill != null || rgb != null;
  const doc = new CadDocument(trueColor ? ACadVersion.AC1018 : ACadVersion.AC1015);
  doc.header.insUnits = UnitsType.Millimeters;
  doc.header.showModelSpace = true;
  doc.header.linearUnitPrecision = 3;
  // AutoCAD's AUDIT rejects the library default SPLINETYPE = 0, even for linework.
  doc.header.splineType = SplineType.CubicBSpline;
  doc.modelSpace.units = UnitsType.Millimeters;
  doc.header.measurementUnits = MeasurementUnits.Metric;
  const layers = new Map();
  for (const [name, weight] of Object.entries(weights)) {
    const layer = new Layer(name);
    layer.lineWeight = weight;
    if (name === 'SECTION' && rgb != null) layer.color = Color.fromTrueColor(rgb);
    doc.layers.add(layer);
    layers.set(name, layer);
  }
  if (fill) {
    const layer = new Layer('FILL');
    layer.color = Color.fromTrueColor(fill.rgb);
    layer.lineWeight = LineWeightType.W0;
    doc.layers.add(layer);
    for (const group of fill.groups) {
      const hatch = new Hatch();
      hatch.isSolid = true;
      hatch.patternType = HatchPatternType.SolidFill;
      hatch.layer = layer;
      hatch.paths = group.map(boundary);
      doc.modelSpace.entities.add(hatch);
    }
  }
  for (const { layer, points, closed, center, radius } of entities) {
    if (!layers.has(layer)) throw new Error('Неизвестный слой чертежа.');
    let shape;
    if (center) {
      if (!Number.isFinite(radius) || radius <= 0) throw new Error('Некорректный радиус.');
      bounds.include(center[0], center[1], radius);
      shape = new Circle(new XYZ(center[0], center[1], 0), radius);
    } else {
      if (!points || points.length < 2) throw new Error('Для линии нужны две точки.');
      for (const [x, y] of points) bounds.include(x, y);
      if (points.length === 2) {
        const [a, b] = points;
        shape = new Line(new XYZ(a[0], a[1], 0), new XYZ(b[0], b[1], 0));
      } else {
        shape = new LwPolyline(points);
        shape.isClosed = Boolean(closed);
      }
    }
    shape.layer = layers.get(layer);
    doc.modelSpace.entities.add(shape);
  }
  const view = bounds.view(region?.rect);
  doc.header.modelSpaceExtMin = new XYZ(bounds.xmin, bounds.ymin, 0);
  doc.header.modelSpaceExtMax = new XYZ(bounds.xmax, bounds.ymax, 0);
  doc.header.modelSpaceLimitsMin = new XY(view.left, view.bottom);
  doc.header.modelSpaceLimitsMax = new XY(view.right, view.top);
  const viewport = doc.vPorts.get(VPort.defaultName);
  viewport.showGrid = false;
  viewport.center = new XY(view.cx, view.cy);
  viewport.aspectRatio = view.aspect;
  viewport.viewHeight = view.height;
  return trueColor ? write2004(doc) : DwgWriter.writeToBuffer(doc);
}
