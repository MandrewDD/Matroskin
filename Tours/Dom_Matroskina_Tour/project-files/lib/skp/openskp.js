// OpenSKP 1.11.0, fflate 0.8.4, earcut 3.2.5. See NOTICE and LICENSE*.

// node_modules/fflate/esm/browser.js
var u8 = Uint8Array;
var u16 = Uint16Array;
var i32 = Int32Array;
var fleb = new u8([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  0,
  /* unused */
  0,
  0,
  /* impossible */
  0
]);
var fdeb = new u8([
  0,
  0,
  0,
  0,
  1,
  1,
  2,
  2,
  3,
  3,
  4,
  4,
  5,
  5,
  6,
  6,
  7,
  7,
  8,
  8,
  9,
  9,
  10,
  10,
  11,
  11,
  12,
  12,
  13,
  13,
  /* unused */
  0,
  0
]);
var clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
var freb = function(eb, start) {
  var b = new u16(31);
  for (var i2 = 0; i2 < 31; ++i2) {
    b[i2] = start += 1 << eb[i2 - 1];
  }
  var r = new i32(b[30]);
  for (var i2 = 1; i2 < 30; ++i2) {
    for (var j = b[i2]; j < b[i2 + 1]; ++j) {
      r[j] = j - b[i2] << 5 | i2;
    }
  }
  return { b, r };
};
var _a = freb(fleb, 2);
var fl = _a.b;
var revfl = _a.r;
fl[28] = 258, revfl[258] = 28;
var _b = freb(fdeb, 0);
var fd = _b.b;
var revfd = _b.r;
var rev = new u16(32768);
for (i = 0; i < 32768; ++i) {
  x = (i & 43690) >> 1 | (i & 21845) << 1;
  x = (x & 52428) >> 2 | (x & 13107) << 2;
  x = (x & 61680) >> 4 | (x & 3855) << 4;
  rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
}
var x;
var i;
var hMap = (function(cd, mb, r) {
  var s = cd.length;
  var i2 = 0;
  var l = new u16(mb);
  for (; i2 < s; ++i2) {
    if (cd[i2])
      ++l[cd[i2] - 1];
  }
  var le = new u16(mb);
  for (i2 = 1; i2 < mb; ++i2) {
    le[i2] = le[i2 - 1] + l[i2 - 1] << 1;
  }
  var co;
  if (r) {
    co = new u16(1 << mb);
    var rvb = 15 - mb;
    for (i2 = 0; i2 < s; ++i2) {
      if (cd[i2]) {
        var sv = i2 << 4 | cd[i2];
        var r_1 = mb - cd[i2];
        var v = le[cd[i2] - 1]++ << r_1;
        for (var m = v | (1 << r_1) - 1; v <= m; ++v) {
          co[rev[v] >> rvb] = sv;
        }
      }
    }
  } else {
    co = new u16(s);
    for (i2 = 0; i2 < s; ++i2) {
      if (cd[i2]) {
        co[i2] = rev[le[cd[i2] - 1]++] >> 15 - cd[i2];
      }
    }
  }
  return co;
});
var flt = new u8(288);
for (i = 0; i < 144; ++i)
  flt[i] = 8;
var i;
for (i = 144; i < 256; ++i)
  flt[i] = 9;
var i;
for (i = 256; i < 280; ++i)
  flt[i] = 7;
var i;
for (i = 280; i < 288; ++i)
  flt[i] = 8;
var i;
var fdt = new u8(32);
for (i = 0; i < 32; ++i)
  fdt[i] = 5;
var i;
var flm = /* @__PURE__ */ hMap(flt, 9, 0);
var flrm = /* @__PURE__ */ hMap(flt, 9, 1);
var fdm = /* @__PURE__ */ hMap(fdt, 5, 0);
var fdrm = /* @__PURE__ */ hMap(fdt, 5, 1);
var max = function(a) {
  var m = a[0];
  for (var i2 = 1; i2 < a.length; ++i2) {
    if (a[i2] > m)
      m = a[i2];
  }
  return m;
};
var bits = function(d, p, m) {
  var o = p / 8 | 0;
  return (d[o] | d[o + 1] << 8) >> (p & 7) & m;
};
var bits16 = function(d, p) {
  var o = p / 8 | 0;
  return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p & 7);
};
var shft = function(p) {
  return (p + 7) / 8 | 0;
};
var slc = function(v, s, e) {
  if (s == null || s < 0)
    s = 0;
  if (e == null || e > v.length)
    e = v.length;
  return new u8(v.subarray(s, e));
};
var ec = [
  "unexpected EOF",
  "invalid block type",
  "invalid length/literal",
  "invalid distance",
  "stream finished",
  "no stream handler",
  ,
  // determined by compression function
  "no callback",
  "invalid UTF-8 data",
  "invalid extra field",
  "date not in range 1980-2099",
  "filename too long",
  "stream finishing",
  "invalid zip data",
  // determined by unknown compression method
  "comment too long"
];
var err = function(ind, msg, nt) {
  var e = new Error(msg || ec[ind]);
  e.code = ind;
  if (Error.captureStackTrace)
    Error.captureStackTrace(e, err);
  if (!nt)
    throw e;
  return e;
};
var inflt = function(dat, st, buf, dict) {
  var sl = dat.length, dl = dict ? dict.length : 0, tbts = sl * 8;
  var noBuf = !buf, fst = st.i;
  var resize = noBuf || fst != 2;
  var final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n;
  if (!sl || final && !lm)
    return noBuf ? new u8(0) : buf.subarray(0, st.b || 0);
  if (noBuf)
    buf = new u8(sl * 3);
  var cbuf = function(l2) {
    var bl = buf.length;
    if (l2 > bl) {
      var nbuf = new u8(Math.max(bl * 2, l2));
      nbuf.set(buf);
      buf = nbuf;
    }
  };
  do {
    if (!lm) {
      final = bits(dat, pos, 1);
      var type = bits(dat, pos + 1, 3);
      pos += 3;
      if (!type) {
        var s = shft(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t = s + l;
        if (t > sl) {
          if (fst)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + l);
        buf.set(dat.subarray(s, Math.min(t, s + buf.length - bt)), bt);
        st.b = bt += l, st.p = pos = t * 8, st.f = final;
        continue;
      } else if (type == 1)
        lm = flrm, dm = fdrm, lbt = 9, dbt = 5;
      else if (type == 2) {
        var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4;
        var tl = hLit + bits(dat, pos + 5, 31) + 1;
        pos += 14;
        var ldt = new u8(tl);
        var clt = new u8(19);
        for (var i2 = 0; i2 < hcLen; ++i2) {
          clt[clim[i2]] = bits(dat, pos + i2 * 3, 7);
        }
        pos += hcLen * 3;
        var clb = max(clt), clbmsk = (1 << clb) - 1;
        var clm = hMap(clt, clb, 1);
        for (var i2 = 0; i2 < tl; ) {
          var r = clm[bits(dat, pos, clbmsk)];
          pos += r & 15;
          var s = r >> 4;
          if (s < 16) {
            ldt[i2++] = s;
          } else {
            var c = 0, n = 0;
            if (s == 16)
              n = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i2 - 1];
            else if (s == 17)
              n = 3 + bits(dat, pos, 7), pos += 3;
            else if (s == 18)
              n = 11 + bits(dat, pos, 127), pos += 7;
            while (n--)
              ldt[i2++] = c;
          }
        }
        var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
        lbt = max(lt);
        dbt = max(dt);
        lm = hMap(lt, lbt, 1);
        dm = hMap(dt, dbt, 1);
      } else
        err(1);
      if (pos > tbts) {
        if (fst)
          err(0);
        break;
      }
    }
    if (resize)
      cbuf(bt + 131072);
    var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1;
    var lpos = pos;
    for (; ; lpos = pos) {
      var c = lm[bits16(dat, pos) & lms], sym = c >> 4;
      pos += c & 15;
      if (pos > tbts) {
        if (fst)
          err(0);
        break;
      }
      if (!c)
        err(2);
      if (sym < 256)
        buf[bt++] = sym;
      else if (sym == 256) {
        lpos = pos, lm = null;
        break;
      } else {
        var add = sym - 254;
        if (sym > 264) {
          var i2 = sym - 257, b = fleb[i2];
          add = bits(dat, pos, (1 << b) - 1) + fl[i2];
          pos += b;
        }
        var d = dm[bits16(dat, pos) & dms], dsym = d >> 4;
        if (!d)
          err(3);
        pos += d & 15;
        var dt = fd[dsym];
        if (dsym > 3) {
          var b = fdeb[dsym];
          dt += bits16(dat, pos) & (1 << b) - 1, pos += b;
        }
        if (pos > tbts) {
          if (fst)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + 131072);
        var end = bt + add;
        if (bt < dt) {
          var shift = dl - dt, dend = Math.min(dt, end);
          if (shift + bt < 0)
            err(3);
          for (; bt < dend; ++bt)
            buf[bt] = dict[shift + bt];
        }
        for (; bt < end; ++bt)
          buf[bt] = buf[bt - dt];
      }
    }
    st.l = lm, st.p = lpos, st.b = bt, st.f = final;
    if (lm)
      final = 1, st.m = lbt, st.d = dm, st.n = dbt;
  } while (!final && (resize || bt < buf.length));
  return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
};
var wbits = function(d, p, v) {
  v <<= p & 7;
  var o = p / 8 | 0;
  d[o] |= v;
  d[o + 1] |= v >> 8;
};
var wbits16 = function(d, p, v) {
  v <<= p & 7;
  var o = p / 8 | 0;
  d[o] |= v;
  d[o + 1] |= v >> 8;
  d[o + 2] |= v >> 16;
};
var hTree = function(d, mb) {
  var t = [];
  for (var i2 = 0; i2 < d.length; ++i2) {
    if (d[i2])
      t.push({ s: i2, f: d[i2] });
  }
  var s = t.length;
  var t2 = t.slice();
  if (s <= 1) {
    var c = s && t[0].s;
    var v = new u8(c + 1);
    v[c] = 1;
    return { t: v, l: 1 };
  }
  t.sort(function(a, b) {
    return a.f - b.f;
  });
  t.push({ s: -1, f: 25001 });
  var l = t[0], r = t[1], i0 = 0, i1 = 1, i22 = 2;
  t[0] = { s: -1, f: l.f + r.f, l, r };
  while (i1 != s - 1) {
    l = t[t[i0].f < t[i22].f ? i0++ : i22++];
    r = t[i0 != i1 && t[i0].f < t[i22].f ? i0++ : i22++];
    t[i1++] = { s: -1, f: l.f + r.f, l, r };
  }
  var maxSym = t2[0].s;
  for (var i2 = 1; i2 < s; ++i2) {
    if (t2[i2].s > maxSym)
      maxSym = t2[i2].s;
  }
  var tr = new u16(maxSym + 1);
  var mbt = ln(t[i1 - 1], tr, 0);
  if (mbt > mb) {
    var i2 = 0, dt = 0;
    var lft = mbt - mb, cst = 1 << lft;
    t2.sort(function(a, b) {
      return tr[b.s] - tr[a.s] || a.f - b.f;
    });
    for (; i2 < s; ++i2) {
      var i2_1 = t2[i2].s;
      if (tr[i2_1] > mb) {
        dt += cst - (1 << mbt - tr[i2_1]);
        tr[i2_1] = mb;
      } else
        break;
    }
    dt >>= lft;
    while (dt > 0) {
      var i2_2 = t2[i2].s;
      if (tr[i2_2] < mb)
        dt -= 1 << mb - tr[i2_2]++ - 1;
      else
        ++i2;
    }
    for (; i2 >= 0 && dt; --i2) {
      var i2_3 = t2[i2].s;
      if (tr[i2_3] == mb) {
        --tr[i2_3];
        ++dt;
      }
    }
    mbt = mb;
  }
  return { t: new u8(tr), l: mbt };
};
var ln = function(n, l, d) {
  return n.s == -1 ? Math.max(ln(n.l, l, d + 1), ln(n.r, l, d + 1)) : l[n.s] = d;
};
var lc = function(c) {
  var s = c.length;
  while (s && !c[--s])
    ;
  var cl = new u16(++s);
  var cli = 0, cln = c[0], cls = 1;
  var w = function(v) {
    cl[cli++] = v;
  };
  for (var i2 = 1; i2 <= s; ++i2) {
    if (c[i2] == cln && i2 != s)
      ++cls;
    else {
      if (!cln && cls > 2) {
        for (; cls > 138; cls -= 138)
          w(32754);
        if (cls > 2) {
          w(cls > 10 ? cls - 11 << 5 | 28690 : cls - 3 << 5 | 12305);
          cls = 0;
        }
      } else if (cls > 3) {
        w(cln), --cls;
        for (; cls > 6; cls -= 6)
          w(8304);
        if (cls > 2)
          w(cls - 3 << 5 | 8208), cls = 0;
      }
      while (cls--)
        w(cln);
      cls = 1;
      cln = c[i2];
    }
  }
  return { c: cl.subarray(0, cli), n: s };
};
var clen = function(cf, cl) {
  var l = 0;
  for (var i2 = 0; i2 < cl.length; ++i2)
    l += cf[i2] * cl[i2];
  return l;
};
var wfblk = function(out, pos, dat) {
  var s = dat.length;
  var o = shft(pos + 2);
  out[o] = s;
  out[o + 1] = s >> 8;
  out[o + 2] = out[o] ^ 255;
  out[o + 3] = out[o + 1] ^ 255;
  for (var i2 = 0; i2 < s; ++i2)
    out[o + i2 + 4] = dat[i2];
  return (o + 4 + s) * 8;
};
var wblk = function(dat, out, final, syms, lf, df, eb, li, bs, bl, p) {
  wbits(out, p++, final);
  ++lf[256];
  var _a2 = hTree(lf, 15), dlt = _a2.t, mlb = _a2.l;
  var _b2 = hTree(df, 15), ddt = _b2.t, mdb = _b2.l;
  var _c = lc(dlt), lclt = _c.c, nlc = _c.n;
  var _d = lc(ddt), lcdt = _d.c, ndc = _d.n;
  var lcfreq = new u16(19);
  for (var i2 = 0; i2 < lclt.length; ++i2)
    ++lcfreq[lclt[i2] & 31];
  for (var i2 = 0; i2 < lcdt.length; ++i2)
    ++lcfreq[lcdt[i2] & 31];
  var _e = hTree(lcfreq, 7), lct = _e.t, mlcb = _e.l;
  var nlcc = 19;
  for (; nlcc > 4 && !lct[clim[nlcc - 1]]; --nlcc)
    ;
  var flen = bl + 5 << 3;
  var ftlen = clen(lf, flt) + clen(df, fdt) + eb;
  var dtlen = clen(lf, dlt) + clen(df, ddt) + eb + 14 + 3 * nlcc + clen(lcfreq, lct) + 2 * lcfreq[16] + 3 * lcfreq[17] + 7 * lcfreq[18];
  if (bs >= 0 && flen <= ftlen && flen <= dtlen)
    return wfblk(out, p, dat.subarray(bs, bs + bl));
  var lm, ll, dm, dl;
  wbits(out, p, 1 + (dtlen < ftlen)), p += 2;
  if (dtlen < ftlen) {
    lm = hMap(dlt, mlb, 0), ll = dlt, dm = hMap(ddt, mdb, 0), dl = ddt;
    var llm = hMap(lct, mlcb, 0);
    wbits(out, p, nlc - 257);
    wbits(out, p + 5, ndc - 1);
    wbits(out, p + 10, nlcc - 4);
    p += 14;
    for (var i2 = 0; i2 < nlcc; ++i2)
      wbits(out, p + 3 * i2, lct[clim[i2]]);
    p += 3 * nlcc;
    var lcts = [lclt, lcdt];
    for (var it = 0; it < 2; ++it) {
      var clct = lcts[it];
      for (var i2 = 0; i2 < clct.length; ++i2) {
        var len = clct[i2] & 31;
        wbits(out, p, llm[len]), p += lct[len];
        if (len > 15)
          wbits(out, p, clct[i2] >> 5 & 127), p += clct[i2] >> 12;
      }
    }
  } else {
    lm = flm, ll = flt, dm = fdm, dl = fdt;
  }
  for (var i2 = 0; i2 < li; ++i2) {
    var sym = syms[i2];
    if (sym > 255) {
      var len = sym >> 18 & 31;
      wbits16(out, p, lm[len + 257]), p += ll[len + 257];
      if (len > 7)
        wbits(out, p, sym >> 23 & 31), p += fleb[len];
      var dst = sym & 31;
      wbits16(out, p, dm[dst]), p += dl[dst];
      if (dst > 3)
        wbits16(out, p, sym >> 5 & 8191), p += fdeb[dst];
    } else {
      wbits16(out, p, lm[sym]), p += ll[sym];
    }
  }
  wbits16(out, p, lm[256]);
  return p + ll[256];
};
var deo = /* @__PURE__ */ new i32([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]);
var et = /* @__PURE__ */ new u8(0);
var dflt = function(dat, lvl, plvl, pre, post, st) {
  var s = st.z == null ? dat.length : st.z;
  var o = new u8(pre + s + 5 * (1 + Math.ceil(s / 7e3)) + post);
  var w = o.subarray(pre, o.length - post);
  var lst = st.l;
  var pos = (st.r || 0) & 7, wi = st.w || 0;
  if (lvl) {
    if (pos)
      w[0] = st.r >> 3;
    var opt = deo[lvl - 1];
    var n = opt >> 13, c = opt & 8191;
    var msk_1 = (1 << plvl) - 1;
    var prev = st.p || new u16(32768), head = st.h || new u16(msk_1 + 1);
    var bs1_1 = Math.ceil(plvl / 3), bs2_1 = 2 * bs1_1;
    var hsh = function(i3) {
      return (dat[i3] ^ dat[i3 + 1] << bs1_1 ^ dat[i3 + 2] << bs2_1) & msk_1;
    };
    var syms = new i32(25e3);
    var lf = new u16(288), df = new u16(32);
    var lc_1 = 0, eb = 0, i2 = st.i || 0, li = 0, bs = wi;
    for (; i2 + 2 < s; ++i2) {
      var hv = hsh(i2);
      var imod = i2 & 32767, pimod = head[hv];
      prev[imod] = pimod;
      head[hv] = imod;
      if (wi <= i2) {
        var rem = s - i2;
        if ((lc_1 > 7e3 || li > 24576) && (rem > 423 || !lst)) {
          pos = wblk(dat, w, 0, syms, lf, df, eb, li, bs, i2 - bs, pos);
          li = lc_1 = eb = 0, bs = i2;
          for (var j = 0; j < 286; ++j)
            lf[j] = 0;
          for (var j = 0; j < 30; ++j)
            df[j] = 0;
        }
        var l = 2, d = 0, ch_1 = c, dif = imod - pimod & 32767;
        if (rem > 2 && hv == hsh(i2 - dif)) {
          var maxn = Math.min(n, rem) - 1;
          var maxd = Math.min(32767, i2);
          var ml = Math.min(258, rem);
          while (dif <= maxd && --ch_1 && imod != pimod) {
            if (dat[i2 + l] == dat[i2 + l - dif]) {
              var nl = 0;
              for (; nl < ml && dat[i2 + nl] == dat[i2 + nl - dif]; ++nl)
                ;
              if (nl > l) {
                l = nl, d = dif;
                if (nl > maxn)
                  break;
                var mmd = Math.min(dif, nl - 2);
                var md = 0;
                for (var j = 0; j < mmd; ++j) {
                  var ti = i2 - dif + j & 32767;
                  var pti = prev[ti];
                  var cd = ti - pti & 32767;
                  if (cd > md)
                    md = cd, pimod = ti;
                }
              }
            }
            imod = pimod, pimod = prev[imod];
            dif += imod - pimod & 32767;
          }
        }
        if (d) {
          syms[li++] = 268435456 | revfl[l] << 18 | revfd[d];
          var lin = revfl[l] & 31, din = revfd[d] & 31;
          eb += fleb[lin] + fdeb[din];
          ++lf[257 + lin];
          ++df[din];
          wi = i2 + l;
          ++lc_1;
        } else {
          syms[li++] = dat[i2];
          ++lf[dat[i2]];
        }
      }
    }
    for (i2 = Math.max(i2, wi); i2 < s; ++i2) {
      syms[li++] = dat[i2];
      ++lf[dat[i2]];
    }
    pos = wblk(dat, w, lst, syms, lf, df, eb, li, bs, i2 - bs, pos);
    if (!lst) {
      st.r = pos & 7 | w[pos / 8 | 0] << 3;
      pos -= 7;
      st.h = head, st.p = prev, st.i = i2;
    }
  } else {
    var z = Math.max(s, wi + lst);
    for (var i2 = wi; i2 < z; i2 += 65535) {
      var e = i2 + 65535;
      if (e >= s) {
        w[pos / 8 | 0] = lst;
        e = s;
      }
      pos = wfblk(w, pos + 1, dat.subarray(i2, e));
    }
    st.i = s;
  }
  return slc(o, 0, pre + shft(pos) + post);
};
var adler = function() {
  var a = 1, b = 0;
  return {
    p: function(d) {
      var n = a, m = b;
      var l = d.length | 0;
      for (var i2 = 0; i2 != l; ) {
        var e = Math.min(i2 + 2655, l);
        for (; i2 < e; ++i2)
          m += n += d[i2];
        n = (n & 65535) + 15 * (n >> 16), m = (m & 65535) + 15 * (m >> 16);
      }
      a = n, b = m;
    },
    d: function() {
      a %= 65521, b %= 65521;
      return (a & 255) << 24 | (a & 65280) << 8 | (b & 255) << 8 | b >> 8;
    }
  };
};
var dopt = function(dat, opt, pre, post, st) {
  if (!st) {
    st = { l: 1 };
    if (opt.dictionary) {
      var dict = opt.dictionary.subarray(-32768);
      var newDat = new u8(dict.length + dat.length);
      newDat.set(dict);
      newDat.set(dat, dict.length);
      dat = newDat;
      st.w = dict.length;
    }
  }
  return dflt(dat, opt.level == null ? 6 : opt.level, opt.mem == null ? st.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(dat.length))) * 1.5) : 20 : 12 + opt.mem, pre, post, st);
};
var b2 = function(d, b) {
  return d[b] | d[b + 1] << 8;
};
var b4 = function(d, b) {
  return (d[b] | d[b + 1] << 8 | d[b + 2] << 16 | d[b + 3] << 24) >>> 0;
};
var b8 = function(d, b) {
  return b4(d, b) + b4(d, b + 4) * 4294967296;
};
var wbytes = function(d, b, v) {
  for (; v; ++b)
    d[b] = v, v >>>= 8;
};
var zlh = function(c, o) {
  var lv = o.level, fl2 = lv == 0 ? 0 : lv < 6 ? 1 : lv == 9 ? 3 : 2;
  c[0] = 120, c[1] = fl2 << 6 | (o.dictionary && 32);
  c[1] |= 31 - (c[0] << 8 | c[1]) % 31;
  if (o.dictionary) {
    var h = adler();
    h.p(o.dictionary);
    wbytes(c, 2, h.d());
  }
};
var zls = function(d, dict) {
  if ((d[0] & 15) != 8 || d[0] >> 4 > 7 || (d[0] << 8 | d[1]) % 31)
    err(6, "invalid zlib data");
  if ((d[1] >> 5 & 1) == +!dict)
    err(6, "invalid zlib data: " + (d[1] & 32 ? "need" : "unexpected") + " dictionary");
  return (d[1] >> 3 & 4) + 2;
};
function inflateSync(data, opts) {
  return inflt(data, { i: 2 }, opts && opts.out, opts && opts.dictionary);
}
function zlibSync(data, opts) {
  if (!opts)
    opts = {};
  var a = adler();
  a.p(data);
  var d = dopt(data, opts, opts.dictionary ? 6 : 2, 4);
  return zlh(d, opts), wbytes(d, d.length - 4, a.d()), d;
}
function unzlibSync(data, opts) {
  return inflt(data.subarray(zls(data, opts && opts.dictionary), -4), { i: 2 }, opts && opts.out, opts && opts.dictionary);
}
var td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
var tds = 0;
try {
  td.decode(et, { stream: true });
  tds = 1;
} catch (e) {
}
var dutf8 = function(d) {
  for (var r = "", i2 = 0; ; ) {
    var c = d[i2++];
    var eb = (c > 127) + (c > 223) + (c > 239);
    if (i2 + eb > d.length)
      return { s: r, r: slc(d, i2 - 1) };
    if (!eb)
      r += String.fromCharCode(c);
    else if (eb == 3) {
      c = ((c & 15) << 18 | (d[i2++] & 63) << 12 | (d[i2++] & 63) << 6 | d[i2++] & 63) - 65536, r += String.fromCharCode(55296 | c >> 10, 56320 | c & 1023);
    } else if (eb & 1)
      r += String.fromCharCode((c & 31) << 6 | d[i2++] & 63);
    else
      r += String.fromCharCode((c & 15) << 12 | (d[i2++] & 63) << 6 | d[i2++] & 63);
  }
};
function strFromU8(dat, latin1) {
  if (latin1) {
    var r = "";
    for (var i2 = 0; i2 < dat.length; i2 += 16384)
      r += String.fromCharCode.apply(null, dat.subarray(i2, i2 + 16384));
    return r;
  } else if (td) {
    return td.decode(dat);
  } else {
    var _a2 = dutf8(dat), s = _a2.s, r = _a2.r;
    if (r.length)
      err(8);
    return s;
  }
}
var slzh = function(d, b) {
  return b + 30 + b2(d, b + 26) + b2(d, b + 28);
};
var dzs = function(d, u, c) {
  return u ? strFromU8(d) : c ? c(d) : strFromU8(d, true);
};
var rzd = function(e) {
  return new Date((e >> 25) + 1980, (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (e & 31) << 1);
};
var zh = function(d, b, c) {
  var fnl = b2(d, b + 28), efl = b2(d, b + 30), fn = dzs(d.subarray(b + 46, b + 46 + fnl), b2(d, b + 8) & 2048, c), es = b + 46 + fnl;
  var _a2 = z64hs(d, es, efl, b4(d, b + 20), b4(d, b + 24), b4(d, b + 42)), sc = _a2[0], su = _a2[1], off = _a2[2];
  return [b2(d, b + 10), rzd(b4(d, b + 12)), sc, su, fn, es + efl + b2(d, b + 32), b4(d, b + 38), off];
};
var z64hs = function(d, b, l, sc, su, off) {
  var nsc = sc == 4294967295, nsu = su == 4294967295, noff = off == 4294967295, e = b + l;
  var nf = nsc + nsu + noff;
  if (nf) {
    for (; b + 4 < e; b += 4 + b2(d, b + 2)) {
      if (b2(d, b) == 1) {
        return [
          nsc ? b8(d, b + 4 + 8 * nsu) : sc,
          nsu ? b8(d, b + 4) : su,
          noff ? b8(d, b + 4 + 8 * (nsu + nsc)) : off,
          1
        ];
      }
    }
  }
  return [sc, su, off, 0];
};
function unzipSync(data, opts) {
  var files = /* @__PURE__ */ Object.create(null);
  var l = data.length;
  var e = l - 22;
  for (; b4(data, e) != 101010256; --e) {
    if (e < 0 || l - e > 65558)
      err(13);
  }
  ;
  var c = b2(data, e + 8);
  var o = b4(data, e + 16);
  if (b4(data, e - 20) == 117853008) {
    var ze = b8(data, e - 12);
    if (b4(data, ze) == 101075792) {
      c = b4(data, ze + 32);
      o = b8(data, ze + 48);
    }
  }
  if (!c)
    return files;
  var fltr = opts && opts.filter;
  var fnd = opts && opts.filenameDecoder;
  for (var i2 = 0; i2 < c; ++i2) {
    var _a2 = zh(data, o, fnd), c_1 = _a2[0], mtm = _a2[1], sc = _a2[2], su = _a2[3], fn = _a2[4], no = _a2[5], ea = _a2[6], off = _a2[7], b = slzh(data, off);
    o = no;
    if (o > l || b + sc > l || c_1 == 8 && su > sc * 1032)
      err(13);
    if (!fltr || fltr({
      name: fn,
      compression: c_1,
      mtime: mtm,
      attrs: ea,
      size: sc,
      originalSize: su
    })) {
      if (!c_1)
        files[fn] = slc(data, b, b + sc);
      else if (c_1 == 8)
        files[fn] = inflateSync(data.subarray(b, b + sc), { out: new u8(su) });
      else
        err(14, "unknown compression type " + c_1);
    }
  }
  return files;
}

// node_modules/earcut/src/earcut.js
var steiners = /* @__PURE__ */ new Set();
var splitStack = [];
var filteredOut = false;
function earcut(data, holeIndices, dim = 2) {
  const hasHoles = holeIndices && holeIndices.length;
  const outerLen = hasHoles ? holeIndices[0] * dim : data.length;
  if (steiners.size) steiners.clear();
  let outerNode = linkedList(data, 0, outerLen, dim, true);
  const triangles = [];
  if (!outerNode || outerNode.next === outerNode.prev) return triangles;
  let minX = 0, minY = 0, invSize = 0;
  if (hasHoles) outerNode = eliminateHoles(data, holeIndices, outerNode, dim);
  if (data.length > 80 * dim) {
    minX = data[0];
    minY = data[1];
    let maxX = minX;
    let maxY = minY;
    for (let i2 = dim; i2 < outerLen; i2 += dim) {
      const x2 = data[i2];
      const y = data[i2 + 1];
      if (x2 < minX) minX = x2;
      if (y < minY) minY = y;
      if (x2 > maxX) maxX = x2;
      if (y > maxY) maxY = y;
    }
    invSize = Math.max(maxX - minX, maxY - minY);
    invSize = invSize !== 0 ? 32767 / invSize : 0;
  }
  earcutLinked(outerNode, triangles, minX, minY, invSize);
  while (splitStack.length) earcutLinked(
    /** @type {Node} */
    splitStack.pop(),
    triangles,
    minX,
    minY,
    invSize
  );
  return triangles;
}
function linkedList(data, start, end, dim, clockwise) {
  let last = null;
  if (clockwise === signedArea(data, start, end, dim) > 0) {
    for (let i2 = start; i2 < end; i2 += dim) last = insertNode(i2 / dim | 0, data[i2], data[i2 + 1], last);
  } else {
    for (let i2 = end - dim; i2 >= start; i2 -= dim) last = insertNode(i2 / dim | 0, data[i2], data[i2 + 1], last);
  }
  if (last && equals(last, last.next)) {
    removeNode(last);
    last = last.next;
  }
  return last;
}
function filterPoints(start, end = start) {
  const full = end === start;
  let p = start, again;
  do {
    again = false;
    if (p !== p.next && (steiners.size === 0 || !steiners.has(p)) && (equals(p, p.next) || area(p.prev, p, p.next) === 0)) {
      if (full || p === end) end = p.prev;
      filteredOut = true;
      removeNode(p);
      p = p.prev;
      again = true;
    } else if (full || p !== end) {
      p = p.next;
      again = !full;
    }
  } while (again || p !== end);
  return end;
}
function earcutLinked(ear, triangles, minX, minY, invSize) {
  if (invSize) indexCurve(ear, minX, minY, invSize);
  let stop = ear, cured = false, convex = invSize ? isConvex(ear) : false;
  while (ear.prev !== ear.next) {
    const prev = ear.prev;
    const next = ear.next;
    if (area(prev, ear, next) < 0 && (convex || (invSize ? isEarHashed(ear, minX, minY, invSize) : isEar(ear)))) {
      triangles.push(prev.i, ear.i, next.i);
      removeNode(ear);
      ear = next;
      stop = next;
      continue;
    }
    convex = false;
    ear = next;
    if (ear === stop) {
      filteredOut = false;
      ear = filterPoints(ear);
      if (filteredOut) {
        stop = ear;
        continue;
      }
      if (!cured) {
        ear = cureLocalIntersections(ear, triangles);
        stop = ear;
        cured = true;
        continue;
      }
      splitEarcut(ear);
      break;
    }
  }
}
function isConvex(start) {
  let p = start;
  do {
    if (area(p.prev, p, p.next) >= 0) return false;
    p = p.next;
  } while (p !== start);
  return true;
}
function isEar(ear) {
  const a = ear.prev, b = ear, c = ear.next, ax = a.x, bx = b.x, cx = c.x, ay = a.y, by = b.y, cy = c.y, x0 = Math.min(ax, bx, cx), y0 = Math.min(ay, by, cy), x1 = Math.max(ax, bx, cx), y1 = Math.max(ay, by, cy);
  let p = c.next;
  while (p !== a) {
    if (p.x >= x0 && p.x <= x1 && p.y >= y0 && p.y <= y1 && !(ax === p.x && ay === p.y) && pointInTriangle(ax, ay, bx, by, cx, cy, p.x, p.y) && area(p.prev, p, p.next) >= 0) return false;
    p = p.next;
  }
  return true;
}
function isEarHashed(ear, minX, minY, invSize) {
  const a = ear.prev, b = ear, c = ear.next, ax = a.x, bx = b.x, cx = c.x, ay = a.y, by = b.y, cy = c.y, x0 = Math.min(ax, bx, cx), y0 = Math.min(ay, by, cy), x1 = Math.max(ax, bx, cx), y1 = Math.max(ay, by, cy), minZ = zOrder(x0, y0, minX, minY, invSize), maxZ = zOrder(x1, y1, minX, minY, invSize);
  let p = ear.prevZ;
  while (p && p.z >= minZ) {
    if (p.x >= x0 && p.x <= x1 && p.y >= y0 && p.y <= y1 && p !== c && !(ax === p.x && ay === p.y) && pointInTriangle(ax, ay, bx, by, cx, cy, p.x, p.y) && area(p.prev, p, p.next) >= 0) return false;
    p = p.prevZ;
  }
  let n = ear.nextZ;
  while (n && n.z <= maxZ) {
    if (n.x >= x0 && n.x <= x1 && n.y >= y0 && n.y <= y1 && n !== c && !(ax === n.x && ay === n.y) && pointInTriangle(ax, ay, bx, by, cx, cy, n.x, n.y) && area(n.prev, n, n.next) >= 0) return false;
    n = n.nextZ;
  }
  return true;
}
function cureLocalIntersections(start, triangles) {
  let p = start;
  let cured = false;
  do {
    const a = p.prev, b = p.next.next;
    if (intersects(a, p, p.next, b, false) && locallyInside(a, b) && locallyInside(b, a)) {
      triangles.push(a.i, p.i, b.i);
      removeNode(p);
      removeNode(p.next);
      p = start = b;
      cured = true;
    }
    p = p.next;
  } while (p !== start);
  return cured ? filterPoints(p) : p;
}
function splitEarcut(start) {
  let a = start;
  do {
    let b = a.next.next;
    while (b !== a.prev) {
      if (a.i !== b.i && isValidDiagonal(a, b)) {
        let c = splitPolygon(a, b);
        a = filterPoints(a, a.next);
        c = filterPoints(c, c.next);
        splitStack.push(c, a);
        return;
      }
      b = b.next;
    }
    a = a.next;
  } while (a !== start);
}
var indexActive = false;
function eliminateHoles(data, holeIndices, outerNode, dim) {
  const queue = [];
  for (let i2 = 0, len = holeIndices.length; i2 < len; i2++) {
    const start = holeIndices[i2] * dim;
    const end = i2 < len - 1 ? holeIndices[i2 + 1] * dim : data.length;
    const list = (
      /** @type {Node} */
      linkedList(data, start, end, dim, false)
    );
    if (list === list.next) steiners.add(list);
    queue.push(getLeftmost(list));
  }
  queue.sort(compareXYSlope);
  buildBlockIndex(data.length / dim, holeIndices.length);
  indexSegment(outerNode, outerNode);
  indexActive = true;
  for (let i2 = 0; i2 < queue.length; i2++) {
    outerNode = eliminateHole(queue[i2], outerNode);
  }
  indexActive = false;
  return filterPoints(outerNode);
}
function compareXYSlope(a, b) {
  return a.x - b.x || a.y - b.y || (a.next.y - a.y) / (a.next.x - a.x) - (b.next.y - b.y) / (b.next.x - b.x);
}
function eliminateHole(hole, outerNode) {
  const bridge = findHoleBridge(hole, outerNode);
  if (!bridge) {
    return outerNode;
  }
  const bridgeReverse = splitPolygon(bridge, hole);
  const bridge2 = bridgeReverse.next;
  indexSegment(bridge, bridge2.next);
  filterPoints(bridgeReverse.prev, bridgeReverse);
  const a = bridge.prev;
  if (area(a, bridge, hole) === 0 && (a.x - bridge.x) * (hole.x - bridge.x) + (a.y - bridge.y) * (hole.y - bridge.y) < 0) return bridge;
  return filterPoints(bridge, bridge.next);
}
var K = 16;
var blockBBox = new Float64Array(0);
var numBlocks = 0;
var blockHead = [];
var blockStop = [];
function buildBlockIndex(maxNodes, numHoles) {
  const maxBlocks = Math.ceil((maxNodes + 2 * numHoles) / K) + numHoles + 2;
  if (blockBBox.length < maxBlocks * 4) blockBBox = new Float64Array(maxBlocks * 4);
  numBlocks = 0;
}
function indexSegment(head, stop) {
  let p = head;
  do {
    const b = numBlocks++;
    blockHead[b] = p;
    let minX = p.x, minY = p.y, maxX = p.x, maxY = p.y;
    let k = 0;
    do {
      const c = p.next;
      p.z = b;
      if (c.x < minX) minX = c.x;
      if (c.x > maxX) maxX = c.x;
      if (c.y < minY) minY = c.y;
      if (c.y > maxY) maxY = c.y;
      p = c;
    } while (++k < K && p !== stop);
    blockStop[b] = p;
    const g = b * 4;
    blockBBox[g] = minX;
    blockBBox[g + 1] = minY;
    blockBBox[g + 2] = maxX;
    blockBBox[g + 3] = maxY;
  } while (p !== stop);
}
function growBlock(head, tail) {
  const g = head.z * 4;
  if (tail.x < blockBBox[g]) blockBBox[g] = tail.x;
  if (tail.y < blockBBox[g + 1]) blockBBox[g + 1] = tail.y;
  if (tail.x > blockBBox[g + 2]) blockBBox[g + 2] = tail.x;
  if (tail.y > blockBBox[g + 3]) blockBBox[g + 3] = tail.y;
}
function liveBlockStop(b) {
  let stop = blockStop[b];
  while (stop.prev.next !== stop) stop = stop.next;
  blockStop[b] = stop;
  return stop;
}
function liveBlockHead(b) {
  let head = blockHead[b];
  while (head.prev.next !== head) head = head.next;
  blockHead[b] = head;
  return head;
}
function findHoleBridge(hole, outerNode) {
  let p = outerNode;
  const hx = hole.x;
  const hy = hole.y;
  let qx = -Infinity;
  let m;
  if (equals(hole, p)) return p;
  for (let b = 0, g = 0; b < numBlocks; b++, g += 4) {
    if (hy < blockBBox[g + 1] || hy > blockBBox[g + 3] || blockBBox[g] > hx || blockBBox[g + 2] <= qx) continue;
    const stop = liveBlockStop(b);
    p = liveBlockHead(b);
    do {
      if (equals(hole, p.next)) return p.next;
      else if (hy <= p.y && hy >= p.next.y && p.next.y !== p.y) {
        const x2 = p.x + (hy - p.y) * (p.next.x - p.x) / (p.next.y - p.y);
        if (x2 <= hx && x2 > qx) {
          qx = x2;
          m = p.x < p.next.x ? p : p.next;
          if (x2 === hx) return m;
        }
      }
      p = p.next;
    } while (p !== stop);
  }
  if (!m) return null;
  const mx = m.x;
  const my = m.y;
  const tminY = Math.min(hy, my);
  const tmaxY = Math.max(hy, my);
  let tanMin = Infinity;
  for (let b = 0, g = 0; b < numBlocks; b++, g += 4) {
    if (blockBBox[g + 2] < mx || blockBBox[g] > hx || blockBBox[g + 3] < tminY || blockBBox[g + 1] > tmaxY) continue;
    const stop = liveBlockStop(b);
    p = liveBlockHead(b);
    do {
      if (hx >= p.x && p.x >= mx && hx !== p.x && pointInTriangle(hy < my ? hx : qx, hy, mx, my, hy < my ? qx : hx, hy, p.x, p.y)) {
        const tan = Math.abs(hy - p.y) / (hx - p.x);
        if ((locallyInside(p, hole) || p.y === hy && p.next.y === hy && p.next.x > hx) && (tan < tanMin || tan === tanMin && (p.x > m.x || p.x === m.x && sectorContainsSector(m, p)))) {
          m = p;
          tanMin = tan;
        }
      }
      p = p.next;
    } while (p !== stop);
  }
  return m;
}
function sectorContainsSector(m, p) {
  return area(m.prev, m, p.prev) < 0 && area(p.next, m, m.next) < 0;
}
var sortArr = [];
var sortBuf = [];
var zArr = new Uint32Array(0);
var zBuf = new Uint32Array(0);
var counts = new Uint32Array(256);
function indexCurve(start, minX, minY, invSize) {
  let p = start;
  let n = 0;
  do {
    p.z = zOrder(p.x, p.y, minX, minY, invSize);
    sortArr[n++] = p;
    p = p.next;
  } while (p !== start);
  sortNodes(n);
  let prev = null;
  for (let i2 = 0; i2 < n; i2++) {
    const node = sortArr[i2];
    node.prevZ = prev;
    if (prev) prev.nextZ = node;
    prev = node;
  }
  prev.nextZ = null;
  sortArr.fill(
    /** @type {Node} */
    /** @type {unknown} */
    null,
    0,
    n
  );
  sortBuf.fill(
    /** @type {Node} */
    /** @type {unknown} */
    null,
    0,
    n
  );
}
function sortNodes(n) {
  if (n <= 32) {
    for (let i2 = 1; i2 < n; i2++) {
      const node = sortArr[i2], z = node.z;
      let j = i2 - 1;
      while (j >= 0 && sortArr[j].z > z) {
        sortArr[j + 1] = sortArr[j];
        j--;
      }
      sortArr[j + 1] = node;
    }
    return;
  }
  if (zArr.length < n) {
    zArr = new Uint32Array(n);
    zBuf = new Uint32Array(n);
    sortBuf = new Array(n);
  }
  for (let i2 = 0; i2 < n; i2++) zArr[i2] = sortArr[i2].z;
  radixPass(n, sortArr, zArr, sortBuf, zBuf, 0);
  radixPass(n, sortBuf, zBuf, sortArr, zArr, 8);
  radixPass(n, sortArr, zArr, sortBuf, zBuf, 16);
  radixPass(n, sortBuf, zBuf, sortArr, zArr, 24);
}
function radixPass(n, src, srcZ, dst, dstZ, shift) {
  counts.fill(0);
  for (let i2 = 0; i2 < n; i2++) counts[srcZ[i2] >>> shift & 255]++;
  let sum = 0;
  for (let b = 0; b < 256; b++) {
    const c = counts[b];
    counts[b] = sum;
    sum += c;
  }
  for (let i2 = 0; i2 < n; i2++) {
    const z = srcZ[i2];
    const pos = counts[z >>> shift & 255]++;
    dst[pos] = src[i2];
    dstZ[pos] = z;
  }
}
function zOrder(x2, y, minX, minY, invSize) {
  x2 = (x2 - minX) * invSize | 0;
  y = (y - minY) * invSize | 0;
  x2 = (x2 | x2 << 8) & 16711935;
  x2 = (x2 | x2 << 4) & 252645135;
  x2 = (x2 | x2 << 2) & 858993459;
  x2 = (x2 | x2 << 1) & 1431655765;
  y = (y | y << 8) & 16711935;
  y = (y | y << 4) & 252645135;
  y = (y | y << 2) & 858993459;
  y = (y | y << 1) & 1431655765;
  return x2 | y << 1;
}
function getLeftmost(start) {
  let p = start, leftmost = start;
  do {
    if (p.x < leftmost.x || p.x === leftmost.x && p.y < leftmost.y) leftmost = p;
    p = p.next;
  } while (p !== start);
  return leftmost;
}
function pointInTriangle(ax, ay, bx, by, cx, cy, px, py) {
  return (cx - px) * (ay - py) >= (ax - px) * (cy - py) && (ax - px) * (by - py) >= (bx - px) * (ay - py) && (bx - px) * (cy - py) >= (cx - px) * (by - py);
}
function isValidDiagonal(a, b) {
  const zeroLength = equals(a, b) && area(a.prev, a, a.next) > 0 && area(b.prev, b, b.next) > 0;
  return a.next.i !== b.i && (zeroLength || locallyInside(a, b) && locallyInside(b, a) && // // locally visible
  (area(a.prev, a, b.prev) !== 0 || area(a, b.prev, b) !== 0)) && // no opposite-facing sectors
  !intersectsPolygon(a, b) && (zeroLength || middleInside(a, b));
}
function area(p, q, r) {
  return (q.y - p.y) * (r.x - q.x) - (q.x - p.x) * (r.y - q.y);
}
function equals(p1, p2) {
  return p1.x === p2.x && p1.y === p2.y;
}
function intersects(p1, q1, p2, q2, includeBoundary = true) {
  const o1 = area(p1, q1, p2);
  const o2 = area(p1, q1, q2);
  const o3 = area(p2, q2, p1);
  const o4 = area(p2, q2, q1);
  if ((o1 > 0 && o2 < 0 || o1 < 0 && o2 > 0) && (o3 > 0 && o4 < 0 || o3 < 0 && o4 > 0)) return true;
  if (!includeBoundary) return false;
  if (o1 === 0 && onSegment(p1, p2, q1)) return true;
  if (o2 === 0 && onSegment(p1, q2, q1)) return true;
  if (o3 === 0 && onSegment(p2, p1, q2)) return true;
  if (o4 === 0 && onSegment(p2, q1, q2)) return true;
  return false;
}
function onSegment(p, q, r) {
  return q.x <= Math.max(p.x, r.x) && q.x >= Math.min(p.x, r.x) && q.y <= Math.max(p.y, r.y) && q.y >= Math.min(p.y, r.y);
}
function intersectsPolygon(a, b) {
  const minX = Math.min(a.x, b.x);
  const maxX = Math.max(a.x, b.x);
  const minY = Math.min(a.y, b.y);
  const maxY = Math.max(a.y, b.y);
  let p = a;
  do {
    const n = p.next;
    if (p.x > maxX && n.x > maxX || p.x < minX && n.x < minX || p.y > maxY && n.y > maxY || p.y < minY && n.y < minY) {
      p = n;
      continue;
    }
    if (p.i !== a.i && n.i !== a.i && p.i !== b.i && n.i !== b.i && intersects(p, n, a, b)) return true;
    p = n;
  } while (p !== a);
  return false;
}
function locallyInside(a, b) {
  return area(a.prev, a, a.next) < 0 ? area(a, b, a.next) >= 0 && area(a, a.prev, b) >= 0 : area(a, b, a.prev) < 0 || area(a, a.next, b) < 0;
}
function middleInside(a, b) {
  let p = a;
  let inside = false;
  const px = (a.x + b.x) / 2;
  const py = (a.y + b.y) / 2;
  do {
    const n = p.next;
    if (p.y > py !== n.y > py && px < (n.x - p.x) * (py - p.y) / (n.y - p.y) + p.x)
      inside = !inside;
    p = n;
  } while (p !== a);
  return inside;
}
function splitPolygon(a, b) {
  const a2 = createNode(a.i, a.x, a.y), b22 = createNode(b.i, b.x, b.y), an = a.next, bp = b.prev;
  a.next = b;
  b.prev = a;
  a2.next = an;
  an.prev = a2;
  b22.next = a2;
  a2.prev = b22;
  bp.next = b22;
  b22.prev = bp;
  return b22;
}
function insertNode(i2, x2, y, last) {
  const p = createNode(i2, x2, y);
  if (!last) {
    p.prev = p;
    p.next = p;
  } else {
    p.next = last.next;
    p.prev = last;
    last.next.prev = p;
    last.next = p;
  }
  return p;
}
function removeNode(p) {
  p.next.prev = p.prev;
  p.prev.next = p.next;
  if (p.prevZ) p.prevZ.nextZ = p.nextZ;
  if (p.nextZ) p.nextZ.prevZ = p.prevZ;
  if (indexActive) growBlock(p.prev, p.next);
}
function createNode(i2, x2, y) {
  return (
    /** @type {Node} */
    /** @type {unknown} */
    {
      i: i2,
      // vertex index in coordinates array
      x: x2,
      y,
      // vertex coordinates
      prev: null,
      // previous and next vertex nodes in a polygon ring
      next: null,
      z: 0,
      // z-order curve value; doubles as owning block in the hole-bridge index during eliminateHoles
      prevZ: null,
      // previous and next nodes in z-order
      nextZ: null
    }
  );
}
function signedArea(data, start, end, dim) {
  let sum = 0;
  for (let i2 = start, j = end - dim; i2 < end; i2 += dim) {
    sum += (data[j] - data[i2]) * (data[i2 + 1] + data[j + 1]);
    j = i2;
  }
  return sum;
}

// openskp/dist/index.mjs
var PROGRESS_INTERVAL = 500;
function emitLog(options, level, message) {
  options?.onLog?.(level, message);
}
function emitProgress(options, stage, current, total) {
  options?.onProgress?.({ stage, current, total });
}
var SkpParseError = class _SkpParseError extends Error {
  constructor(message, context = {}) {
    const parts = [message];
    if (context.stage !== void 0) parts.push(`stage=${context.stage}`);
    if (context.recordIndex !== void 0 && context.totalRecords !== void 0) {
      parts.push(`record=${context.recordIndex}/${context.totalRecords}`);
    }
    if (context.tag !== void 0) parts.push(`tag=${context.tag}`);
    if (context.offset !== void 0) parts.push(`offset=0x${context.offset.toString(16).toUpperCase()}`);
    if (context.definitionId !== void 0) parts.push(`definitionId=${context.definitionId}`);
    super(parts.join(" | "));
    this.name = "SkpParseError";
    this.stage = context.stage;
    this.recordIndex = context.recordIndex;
    this.totalRecords = context.totalRecords;
    this.tag = context.tag;
    this.offset = context.offset;
    this.definitionId = context.definitionId;
    this.cause = context.cause;
    Object.setPrototypeOf(this, _SkpParseError.prototype);
  }
};
var CONTAINER_TAGS = /* @__PURE__ */ new Set([
  "F401",
  "F701",
  "D430",
  "D530",
  "C832",
  "7C15",
  "8813",
  "8913",
  "8A13",
  "8B13",
  "8C13",
  "8D13",
  "4C1D",
  "6419",
  "F901",
  "7017",
  "7117",
  "D007",
  "C409",
  "9411",
  "9511",
  "0F01",
  "384A",
  "B80B",
  "9713",
  "2C4C",
  "AC0D",
  "AE0D",
  "F601",
  "F801",
  "983A",
  "993A",
  "8C3C",
  "8D3C",
  // Image-entity placement: an Image placed in the model wraps a standard
  // 6419 instance node inside 9013 -> 401F. Without these two containers,
  // that inner instance stays buried in an opaque payload and the image
  // definition looks "never placed".
  "9013",
  "401F",
  // VFF per-definition guide lines/points, section planes, and their entity/drawbase wrappers.
  "9113",
  "9213",
  "9313",
  "6942",
  "6C42",
  "6842",
  "5C44"
]);
function readU32(data, offset) {
  if (offset + 4 > data.length) {
    throw new Error("Out of bounds readU32");
  }
  const view = new DataView(data.buffer, data.byteOffset + offset, 4);
  return view.getUint32(0, true);
}
function readF64(data, offset) {
  if (offset + 8 > data.length) {
    throw new Error("Out of bounds readF64");
  }
  const view = new DataView(data.buffer, data.byteOffset + offset, 8);
  return view.getFloat64(0, true);
}
function readI32(data, offset) {
  if (offset + 4 > data.length) {
    throw new Error("Out of bounds readI32");
  }
  const view = new DataView(data.buffer, data.byteOffset + offset, 4);
  return view.getInt32(0, true);
}
function parseVarInt(data, offset, length) {
  let val = 0;
  for (let i2 = 0; i2 < length; i2++) {
    val += data[offset + i2] * Math.pow(256, i2);
  }
  return val;
}
var MAX_TLV_DEPTH = 64;
var TLV_WRAP = 4294967296;
var HEX_BYTE = Array.from(
  { length: 256 },
  (_, i2) => i2.toString(16).toUpperCase().padStart(2, "0")
);
function tagHexAt(data, pos) {
  return HEX_BYTE[data[pos]] + HEX_BYTE[data[pos + 1]];
}
function readU16Le(data, pos) {
  return data[pos] | data[pos + 1] << 8;
}
function nestingError(tag, offset) {
  return new SkpParseError(`TLV records nest deeper than ${MAX_TLV_DEPTH} levels`, {
    stage: "tlv_walk",
    tag,
    offset
  });
}
var Chain = class {
  constructor() {
    this.runs = [];
    this.candidates = [];
    this.indexed = false;
  }
  end() {
    const r = this.runs[this.runs.length - 1];
    return r.offset + r.count * (r.size + 6);
  }
  runAt(p) {
    let lo = 0;
    let hi = this.runs.length;
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (p < this.runs[mid].offset) {
        hi = mid;
      } else {
        lo = mid + 1;
      }
    }
    return lo - 1;
  }
  contains(p) {
    if (p < this.runs[0].offset || p >= this.end()) return false;
    const r = this.runs[this.runAt(p)];
    return (p - r.offset) % (r.size + 6) === 0;
  }
  clip(limit) {
    const end = this.end();
    if (limit >= end) return end;
    const r = this.runs[this.runAt(limit)];
    const step = r.size + 6;
    return r.offset + Math.floor((limit - r.offset) / step) * step;
  }
  append(p, size) {
    const n = this.runs.length;
    if (n > 0 && this.runs[n - 1].size === size && this.end() === p) {
      this.runs[n - 1].count += 1;
    } else {
      this.runs.push({ offset: p, size, count: 1 });
    }
  }
};
function lowerBoundCandidate(candidates, targetOffset) {
  let lo = 0;
  let hi = candidates.length;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (candidates[mid].offset < targetOffset) {
      lo = mid + 1;
    } else {
      hi = mid;
    }
  }
  return lo;
}
var HeaderResolver = class _HeaderResolver {
  constructor(lengthFn, containerFn, limit) {
    this.lengthFn = lengthFn;
    this.containerFn = containerFn;
    this.limit = limit;
    this.attempts = 256;
    this.chains = [];
    this.decisions = /* @__PURE__ */ new Map();
  }
  chainAt(p) {
    for (let i2 = this.chains.length - 1; i2 >= 0; i2--) {
      if (this.chains[i2].contains(p)) return this.chains[i2];
    }
    return void 0;
  }
  ordinary(start, end) {
    const views = [];
    let p = start;
    while (end - p >= 6) {
      const cached = this.chainAt(p);
      if (cached !== void 0) {
        const next = cached.clip(end);
        if (next > p) views.push({ chain: cached, begin: p, end: next });
        p = next;
        if (p < cached.end()) return { views, stop: p };
        continue;
      }
      const chain = new Chain();
      const begin = p;
      let probes = 0;
      let joined = false;
      while (end - p >= 6) {
        if (probes > 0 && probes % 1024 === 0 && this.chainAt(p) !== void 0) {
          joined = true;
          break;
        }
        const size = this.lengthFn(p);
        if (size > end - p - 6) break;
        chain.append(p, size);
        p += 6 + size;
        probes += 1;
      }
      if (p > begin) {
        this.chains.push(chain);
        views.push({ chain, begin, end: p });
      }
      if (!joined) return { views, stop: p };
    }
    return { views, stop: p };
  }
  index(chain) {
    if (chain.indexed) return;
    chain.indexed = true;
    for (const r of chain.runs) {
      const step = r.size + 6;
      for (let k = 0; k < r.count; k++) {
        const p = r.offset + k * step;
        if (this.limit - p - step < TLV_WRAP) return;
        if (this.containerFn(p)) chain.candidates.push({ offset: p, size: r.size });
      }
    }
  }
  static replace(original, h, size, suffix, end) {
    const views = [];
    for (const v of original.views) {
      if (v.begin >= h.offset) break;
      views.push({ chain: v.chain, begin: v.begin, end: Math.min(v.end, h.offset) });
      if (v.end >= h.offset) break;
    }
    const extended = new Chain();
    extended.append(h.offset, size);
    views.push({ chain: extended, begin: h.offset, end: h.offset + 6 + size });
    for (const v of suffix.views) views.push(v);
    return { views, stop: end };
  }
  solve(start, end, depth) {
    const normal = this.ordinary(start, end);
    if (normal.stop === end) return normal;
    const key = `${start}:${end}:${depth}`;
    if (this.decisions.has(key)) return this.decisions.get(key);
    for (const v of normal.views) {
      this.index(v.chain);
      const candidates = v.chain.candidates;
      for (let idx = lowerBoundCandidate(candidates, v.begin); idx < candidates.length && candidates[idx].offset < v.end; idx++) {
        const h = candidates[idx];
        const available = end - h.offset - 6;
        if (available - h.size < TLV_WRAP) break;
        let n = h.size + TLV_WRAP;
        while (n <= available) {
          if (depth >= MAX_TLV_DEPTH || this.attempts === 0) {
            throw new SkpParseError("TLV length recovery exceeded its depth or attempt limit", {
              stage: "tlv_walk",
              offset: h.offset
            });
          }
          this.attempts -= 1;
          const next = h.offset + 6 + n;
          const suffix = this.solve(next, end, depth + 1);
          if (suffix !== null && this.solve(h.offset + 6, next, depth + 1) !== null) {
            const result = _HeaderResolver.replace(normal, h, n, suffix, end);
            this.decisions.set(key, result);
            return result;
          }
          if (available - n < TLV_WRAP) break;
          n += TLV_WRAP;
        }
      }
    }
    this.decisions.set(key, null);
    return null;
  }
  static materialize(plan) {
    const out = [];
    for (const v of plan.views) {
      let i2 = v.chain.runAt(v.begin);
      while (i2 < v.chain.runs.length && v.chain.runs[i2].offset < v.end) {
        const r = v.chain.runs[i2++];
        const step = r.size + 6;
        const rEnd = r.offset + r.count * step;
        const stop = Math.min(v.end, rEnd);
        const k0 = v.begin <= r.offset ? 0 : Math.floor((v.begin - r.offset) / step);
        const k1 = stop <= r.offset ? 0 : Math.floor((stop - r.offset) / step);
        for (let k = k0; k < k1; k++) {
          out.push({ offset: r.offset + k * step, size: r.size });
        }
      }
    }
    return out;
  }
  headers(start, end) {
    const plan = this.solve(start, end, 0);
    if (plan !== null) return _HeaderResolver.materialize(plan);
    return _HeaderResolver.materialize(this.ordinary(start, end));
  }
};
function wrappedModelRecords(end, tag, length) {
  if (end < 6 || end - 6 < TLV_WRAP || tag(0) !== 500 || length(0) !== (end - 6) % TLV_WRAP) {
    return null;
  }
  const storedRootEnd = 6 + length(0);
  let storedParentEnd = storedRootEnd;
  let contradictsStoredLengths = false;
  let pos = 6;
  const checkedLength = () => {
    const size = length(pos);
    const crosses = (limit) => pos <= limit && limit - pos >= 6 && size > limit - pos - 6;
    if (crosses(storedRootEnd) || crosses(storedParentEnd)) {
      contradictsStoredLengths = true;
    }
    return size;
  };
  const has = (expected) => end - pos >= 6 && tag(pos) === expected;
  const advance = () => {
    if (end - pos < 6) return false;
    const size = checkedLength();
    if (size > end - pos - 6) return false;
    pos += 6 + size;
    return true;
  };
  while (!has(505)) {
    if (!advance()) return null;
  }
  const catalog = pos;
  const wrappers = [];
  const path = [505, 6e3, 6001];
  for (let i2 = 0; i2 < path.length; i2++) {
    if (!has(path[i2])) return null;
    wrappers.push(pos);
    const size = checkedLength();
    if (pos <= storedParentEnd && storedParentEnd - pos >= 6 && size <= storedParentEnd - pos - 6) {
      storedParentEnd = pos + 6 + size;
    }
    pos += 6;
    if (has(99) && !advance()) return null;
  }
  const definitions = pos;
  while (has(5500)) {
    if (!advance()) return null;
  }
  const entities = pos;
  if (definitions === entities || !has(502)) return null;
  for (const offset of wrappers) {
    if (length(offset) !== (entities - offset - 6) % TLV_WRAP) return null;
  }
  storedParentEnd = storedRootEnd;
  while (pos < end) {
    if (!advance()) return null;
  }
  if (!contradictsStoredLengths) return null;
  const records = [];
  const append = (begin, stop) => {
    for (let p = begin; p < stop; ) {
      const size = length(p);
      records.push({ offset: p, size });
      p += 6 + size;
    }
  };
  append(6, catalog);
  append(definitions, entities);
  append(entities, end);
  return records;
}
function tlvHeaders(start, end, length, container) {
  if (start < 0 || start > end) throw new RangeError("invalid TLV range");
  if (end - start >= TLV_WRAP) {
    return new HeaderResolver(length, container, end).headers(start, end);
  }
  const out = [];
  let p = start;
  while (end - p >= 6) {
    const n = length(p);
    if (n > end - p - 6) break;
    out.push({ offset: p, size: n });
    p += 6 + n;
  }
  return out;
}
function tlvHeadersBuffer(data, start, end, containerTags = CONTAINER_TAGS) {
  if (start < 0 || start > end || end > data.length) {
    throw new RangeError("invalid TLV range");
  }
  return tlvHeaders(
    start,
    end,
    (p) => readU32(data, p + 2),
    (p) => containerTags.has(tagHexAt(data, p))
  );
}
function parseTlvRecursive(data, start, end, containerTags = CONTAINER_TAGS, depth = 0) {
  if (start < 0 || start > end || end > data.length) {
    throw new RangeError("invalid TLV range");
  }
  const elements = [];
  for (const header of tlvHeadersBuffer(data, start, end, containerTags)) {
    const pos = header.offset;
    const size = header.size;
    const tagHex = tagHexAt(data, pos);
    let children = [];
    const isContainer = containerTags.has(tagHex);
    if (isContainer && size > 0) {
      if (depth >= MAX_TLV_DEPTH) throw nestingError(tagHex, pos);
      children = parseTlvRecursive(data, pos + 6, pos + 6 + size, containerTags, depth + 1);
    }
    const payload = children.length > 0 ? new Uint8Array(0) : data.subarray(pos + 6, pos + 6 + size);
    elements.push({
      offset: pos,
      tag: tagHex,
      size,
      children,
      payload
    });
  }
  return elements;
}
function flatHeaders(data, start, end, containerTags = CONTAINER_TAGS) {
  if (end - start >= TLV_WRAP) {
    return tlvHeadersBuffer(data, start, end, containerTags).map((h) => [
      tagHexAt(data, h.offset),
      h.offset,
      h.size
    ]);
  }
  const headers = [];
  let pos = start;
  while (pos <= end - 6) {
    const size = readU32(data, pos + 2);
    if (pos + 6 + size > end) break;
    headers.push([tagHexAt(data, pos), pos, size]);
    pos += 6 + size;
  }
  return headers;
}
function requireCompleteTopLevel(data, start, end, headers) {
  const pos = headers.length === 0 ? start : headers[headers.length - 1][1] + 6 + headers[headers.length - 1][2];
  if (end - pos >= 6) {
    const size = readU32(data, pos + 2);
    const tag = tagHexAt(data, pos);
    throw new SkpParseError(
      `model.dat is truncated: the top-level record declares ${size} bytes but only ${end - pos - 6} remain`,
      { stage: "tlv_walk", tag, offset: pos }
    );
  }
}
var PASS_THROUGH_WRAPPERS = /* @__PURE__ */ new Set(["F901", "7017", "7117"]);
function expandWrappers(data, headers, containerTags, depth = 0) {
  const out = [];
  for (const header of headers) {
    const [tag, offset, size] = header;
    if (PASS_THROUGH_WRAPPERS.has(tag) && containerTags.has(tag)) {
      if (depth >= MAX_TLV_DEPTH) throw nestingError(tag, offset);
      out.push(
        ...expandWrappers(
          data,
          flatHeaders(data, offset + 6, offset + 6 + size, containerTags),
          containerTags,
          depth + 1
        )
      );
    } else {
      out.push(header);
    }
  }
  return out;
}
function* iterTopLevelLazy(data, start, end, containerTags = CONTAINER_TAGS) {
  let headers;
  const wrapped = start === 0 && end === data.length && containerTags.has("F401") && end >= 6 && end - 6 >= TLV_WRAP ? wrappedModelRecords(
    end,
    (p) => readU16Le(data, p),
    (p) => readU32(data, p + 2)
  ) : null;
  if (wrapped !== null) {
    headers = wrapped.map((h) => [tagHexAt(data, h.offset), h.offset, h.size]);
  } else {
    headers = flatHeaders(data, start, end, containerTags);
    requireCompleteTopLevel(data, start, end, headers);
    if (headers.length === 1 && headers[0][0] === "F401") {
      const [, f401Offset, f401Size] = headers[0];
      headers = flatHeaders(data, f401Offset + 6, f401Offset + 6 + f401Size, containerTags);
    }
    headers = expandWrappers(data, headers, containerTags);
  }
  const total = headers.length;
  let index = 0;
  for (const [, offset, size] of headers) {
    const recordEnd = offset + 6 + size;
    const nodes = parseTlvRecursive(data, offset, recordEnd, containerTags);
    if (nodes.length > 0) {
      yield { index, total, node: nodes[0] };
    }
    index++;
  }
}
var VFF_MAGIC = [255, 254, 255, 14];
var ZIP_LOCAL_HEADER = [80, 75, 3, 4];
function findSequence(data, sequence, startOffset = 0) {
  const seqLen = sequence.length;
  if (seqLen === 0) return -1;
  const limit = data.length - seqLen;
  for (let i2 = startOffset; i2 <= limit; i2++) {
    let match = true;
    for (let j = 0; j < seqLen; j++) {
      if (data[i2 + j] !== sequence[j]) {
        match = false;
        break;
      }
    }
    if (match) return i2;
  }
  return -1;
}
function decodeEntryName(entry) {
  if (!/[\u0080-\u00ff]/.test(entry)) return entry;
  const bytes = new Uint8Array(entry.length);
  for (let i2 = 0; i2 < entry.length; i2++) {
    const code = entry.charCodeAt(i2);
    if (code > 255) return entry;
    bytes[i2] = code;
  }
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    return entry;
  }
}
function validateHeader(data) {
  if (data.length < 4) return false;
  return data[0] === VFF_MAGIC[0] && data[1] === VFF_MAGIC[1] && data[2] === VFF_MAGIC[2] && data[3] === VFF_MAGIC[3];
}
function readVersion(data, options) {
  if (data.length < 16) return "unknown";
  const secondMarker = findSequence(data, [255, 254, 255], 4);
  if (secondMarker > 0) {
    const verStart = secondMarker + 4;
    const verBytes = data.subarray(verStart, Math.min(verStart + 200, data.length));
    try {
      const decoder = new TextDecoder("utf-16le");
      const verText = decoder.decode(verBytes);
      const braceStart = verText.indexOf("{");
      if (braceStart >= 0) {
        const braceEnd = verText.indexOf("}", braceStart);
        if (braceEnd > braceStart) {
          return verText.slice(braceStart, braceEnd + 1);
        }
      }
    } catch (e) {
      emitLog(options, "debug", `Failed to decode version string: ${e.message}`);
    }
  }
  return "unknown";
}
function findZipOffset(data) {
  const offset = findSequence(data, ZIP_LOCAL_HEADER);
  if (offset < 0) {
    throw new Error("No embedded ZIP archive found in the file");
  }
  return offset;
}
var META_WRAPPER_TAG = [100, 0];
var META_UNITS_TAG = [109, 0];
function readMetaUnits(metaBytes) {
  const view = new DataView(metaBytes.buffer, metaBytes.byteOffset, metaBytes.byteLength);
  let start = 0;
  let end = metaBytes.length;
  for (let level = 0; level <= MAX_TLV_DEPTH; level++) {
    let pos = start;
    let inner = null;
    while (pos + 6 <= end) {
      const size = view.getUint32(pos + 2, true);
      if (pos + 6 + size > end) break;
      if (metaBytes[pos] === META_WRAPPER_TAG[0] && metaBytes[pos + 1] === META_WRAPPER_TAG[1]) {
        inner = [pos + 6, pos + 6 + size];
        break;
      }
      if (metaBytes[pos] === META_UNITS_TAG[0] && metaBytes[pos + 1] === META_UNITS_TAG[1]) {
        return new TextDecoder("utf-8").decode(metaBytes.subarray(pos + 6, pos + 6 + size));
      }
      pos += 6 + size;
    }
    if (inner === null) return null;
    [start, end] = inner;
  }
  return null;
}
var MAX_UNCOMPRESSED_ENTRY_BYTES = 16 * 1024 * 1024 * 1024;
var MAX_COMPRESSION_RATIO = 1e3;
var RATIO_CHECK_THRESHOLD_BYTES = 1024 * 1024;
function validateEntrySize(file) {
  const declared = file.originalSize;
  if (declared <= 0) return;
  if (declared > MAX_UNCOMPRESSED_ENTRY_BYTES) {
    throw new Error(
      `ZIP entry '${file.name}' declares ${declared} bytes uncompressed, exceeding the ${MAX_UNCOMPRESSED_ENTRY_BYTES}-byte safety ceiling`
    );
  }
  if (declared >= RATIO_CHECK_THRESHOLD_BYTES) {
    const compressed = file.size;
    if (compressed <= 0 || declared / compressed > MAX_COMPRESSION_RATIO) {
      throw new Error(
        `ZIP entry '${file.name}' declares an implausible compression ratio (${declared} bytes from ${compressed} bytes compressed) - likely a decompression bomb`
      );
    }
  }
}
function extractSkpContents(data, options) {
  if (!validateHeader(data)) {
    const zipInHeader = findSequence(data.subarray(0, Math.min(64, data.length)), ZIP_LOCAL_HEADER) >= 0;
    if (!zipInHeader) {
      throw new Error("Not a valid SketchUp (.skp) file");
    }
  }
  const version = readVersion(data, options);
  const zipOffset = findZipOffset(data);
  const zipBytes = data.subarray(zipOffset);
  let remaining = 256 * 1024 * 1024;
  const wanted = (file) => {
    const lower = file.name.toLowerCase();
    const isWanted = lower === "model.dat" || lower.endsWith("/model.dat") || lower === "meta/meta.dat" || lower.endsWith(".xml") || lower.endsWith(".png") || lower.endsWith(".jpg") || lower.endsWith(".jpeg") || lower.includes("material");
    if (isWanted) {
      validateEntrySize(file);
      remaining -= file.originalSize;
      if (!(remaining >= 0)) throw new Error("SKP archive exceeds browser limits.");
    }
    return isWanted;
  };
  let unzipped;
  try {
    unzipped = unzipSync(zipBytes, { filter: wanted });
  } catch (e) {
    const wrapped = new Error("Failed to decompress ZIP archive: " + e.message);
    wrapped.cause = e;
    throw wrapped;
  }
  let modelData = null;
  let metaData = null;
  const materialFiles = {};
  for (const rawEntry of Object.keys(unzipped)) {
    const entry = decodeEntryName(rawEntry);
    const lower = entry.toLowerCase();
    if (lower === "model.dat" || lower.endsWith("/model.dat")) {
      modelData = unzipped[rawEntry];
    } else if (lower === "meta/meta.dat") {
      metaData = unzipped[rawEntry];
    } else if (lower.endsWith(".xml") || lower.endsWith(".png") || lower.endsWith(".jpg") || lower.endsWith(".jpeg") || lower.includes("material")) {
      materialFiles[entry] = unzipped[rawEntry];
    }
  }
  if (!modelData) {
    throw new Error("ZIP archive found but does not contain a model.dat entry");
  }
  return {
    version,
    modelData,
    materialFiles,
    metaData
  };
}
function toUint8ArrayView(input) {
  if (ArrayBuffer.isView(input)) {
    return new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
  }
  return new Uint8Array(input);
}
function splitQuadAlong02(p) {
  if (p.some((q2) => !q2)) return true;
  const q = p;
  const area2 = (a, b, c) => {
    const ux = q[b].x - q[a].x, uy = q[b].y - q[a].y, uz = q[b].z - q[a].z;
    const vx = q[c].x - q[a].x, vy = q[c].y - q[a].y, vz = q[c].z - q[a].z;
    return [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
  };
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const t012 = area2(0, 1, 2);
  const t023 = area2(0, 2, 3);
  if (dot(t012, t023) >= 0) return true;
  const t123 = area2(1, 2, 3);
  const t130 = area2(1, 3, 0);
  return Math.sqrt(dot(t123, t123)) + Math.sqrt(dot(t130, t130)) >= Math.sqrt(dot(t012, t012)) + Math.sqrt(dot(t023, t023));
}
function triangulateFace3D(vertices3D, loops, normal) {
  if (loops.length === 0) return [];
  const getVertex = (id) => {
    let pt;
    if (typeof vertices3D.get === "function") {
      pt = vertices3D.get(id);
    } else {
      pt = vertices3D[id];
    }
    if (!pt) return null;
    if (Array.isArray(pt)) {
      return { x: pt[0], y: pt[1], z: pt[2] };
    }
    return pt;
  };
  if (loops.length === 1 && loops[0].length === 3) {
    return [loops[0]];
  }
  if (loops.length === 1 && loops[0].length === 4) {
    const v = loops[0];
    if (splitQuadAlong02(v.map(getVertex))) {
      return [
        [v[0], v[1], v[2]],
        [v[0], v[2], v[3]]
      ];
    }
    return [
      [v[1], v[2], v[3]],
      [v[1], v[3], v[0]]
    ];
  }
  let nx = normal[0];
  let ny = normal[1];
  let nz = normal[2];
  const normVal = Math.sqrt(nx * nx + ny * ny + nz * nz);
  if (normVal > 1e-6) {
    nx /= normVal;
    ny /= normVal;
    nz /= normVal;
  } else {
    nx = 0;
    ny = 0;
    nz = 1;
  }
  let u_axis;
  if (Math.abs(nx) < 0.9) {
    u_axis = [1, 0, 0];
  } else {
    u_axis = [0, 1, 0];
  }
  let ux = ny * u_axis[2] - nz * u_axis[1];
  let uy = nz * u_axis[0] - nx * u_axis[2];
  let uz = nx * u_axis[1] - ny * u_axis[0];
  const uLen = Math.sqrt(ux * ux + uy * uy + uz * uz);
  if (uLen < 1e-12) {
    ux = 1;
    uy = 0;
    uz = 0;
  } else {
    ux /= uLen;
    uy /= uLen;
    uz /= uLen;
  }
  let vx = ny * uz - nz * uy;
  let vy = nz * ux - nx * uz;
  let vz = nx * uy - ny * ux;
  const vLen = Math.sqrt(vx * vx + vy * vy + vz * vz);
  if (vLen > 1e-12) {
    vx /= vLen;
    vy /= vLen;
    vz /= vLen;
  }
  const loops2d = [];
  for (const loop of loops) {
    const pts = [];
    for (const vId of loop) {
      const pt = getVertex(vId);
      if (!pt) {
        return [];
      }
      pts.push({ u: pt.x * ux + pt.y * uy + pt.z * uz, v: pt.x * vx + pt.y * vy + pt.z * vz });
    }
    loops2d.push(pts);
  }
  if (loops.length > 2 && holesOverlap(loops2d)) {
    return triangulateByFilteringHoles(loops, loops2d);
  }
  const allVIds = [];
  const holeIndices = [];
  let currentOffset = 0;
  for (let l = 0; l < loops.length; l++) {
    if (l > 0) {
      holeIndices.push(currentOffset);
    }
    const loop = loops[l];
    for (const vId of loop) {
      allVIds.push(vId);
    }
    currentOffset += loop.length;
  }
  const flatCoords = [];
  for (const pts of loops2d) {
    for (const { u, v } of pts) {
      flatCoords.push(u, v);
    }
  }
  let triIndices;
  try {
    triIndices = earcut(flatCoords, holeIndices, 2);
  } catch {
    const outerLoop = loops[0];
    const fallback = [];
    for (let i2 = 1; i2 < outerLoop.length - 1; i2++) {
      fallback.push([outerLoop[0], outerLoop[i2], outerLoop[i2 + 1]]);
    }
    return fallback;
  }
  const result = [];
  for (let i2 = 0; i2 < triIndices.length; i2 += 3) {
    const idx0 = triIndices[i2];
    const idx1 = triIndices[i2 + 1];
    const idx2 = triIndices[i2 + 2];
    result.push([
      allVIds[idx0],
      allVIds[idx1],
      allVIds[idx2]
    ]);
  }
  return result;
}
function holesOverlap(loops2d) {
  for (let i2 = 1; i2 < loops2d.length; i2++) {
    for (let j = i2 + 1; j < loops2d.length; j++) {
      if (anyVertexInside(loops2d[i2], loops2d[j]) || anyVertexInside(loops2d[j], loops2d[i2])) {
        return true;
      }
    }
  }
  return false;
}
function anyVertexInside(points, polygon) {
  for (const p of points) {
    if (pointInPolygon(p.u, p.v, polygon)) return true;
  }
  return false;
}
function pointInPolygon(u, v, polygon) {
  let inside = false;
  const n = polygon.length;
  for (let i2 = 0, j = n - 1; i2 < n; j = i2++) {
    const ui = polygon[i2].u, vi = polygon[i2].v;
    const uj = polygon[j].u, vj = polygon[j].v;
    const intersects2 = vi > v !== vj > v && u < (uj - ui) * (v - vi) / (vj - vi) + ui;
    if (intersects2) inside = !inside;
  }
  return inside;
}
function triangulateByFilteringHoles(loops, loops2d) {
  const outerLoop = loops[0];
  const outer2d = loops2d[0];
  const flatOuter = [];
  for (const { u, v } of outer2d) {
    flatOuter.push(u, v);
  }
  let triIndices;
  try {
    triIndices = earcut(flatOuter, [], 2);
  } catch {
    const fallback = [];
    for (let i2 = 1; i2 < outerLoop.length - 1; i2++) {
      fallback.push([outerLoop[0], outerLoop[i2], outerLoop[i2 + 1]]);
    }
    return fallback;
  }
  const result = [];
  for (let i2 = 0; i2 < triIndices.length; i2 += 3) {
    const ia = triIndices[i2], ib = triIndices[i2 + 1], ic = triIndices[i2 + 2];
    const cu = (outer2d[ia].u + outer2d[ib].u + outer2d[ic].u) / 3;
    const cv = (outer2d[ia].v + outer2d[ib].v + outer2d[ic].v) / 3;
    let insideAnyHole = false;
    for (let h = 1; h < loops2d.length; h++) {
      if (pointInPolygon(cu, cv, loops2d[h])) {
        insideAnyHole = true;
        break;
      }
    }
    if (insideAnyHole) continue;
    result.push([outerLoop[ia], outerLoop[ib], outerLoop[ic]]);
  }
  return result;
}
var EdgeFlagStore = class {
  constructor() {
    this.flags = new Uint8Array(0);
    this.present = new Uint8Array(0);
    this.baseId = 0;
    this.initialized = false;
    this.count = 0;
    this.highSlot = 0;
  }
  /** Number of ids actually stored. */
  get size() {
    return this.count;
  }
  slotFor(id) {
    return id - this.baseId;
  }
  /** Grow (and, for an id below `baseId`, shift) so `id` has a slot. */
  ensureSlot(id) {
    if (!this.initialized) {
      this.baseId = id;
      this.flags = new Uint8Array(64);
      this.present = new Uint8Array(8);
      this.initialized = true;
      return 0;
    }
    if (id < this.baseId) {
      const used = this.highSlot + 1;
      const gap = this.baseId - id;
      const headroom = Math.max(64, used);
      const shift = gap + headroom;
      const nextLength = shift + used;
      const nextFlags = new Uint8Array(nextLength);
      nextFlags.set(this.flags.subarray(0, used), shift);
      const nextPresent = new Uint8Array(Math.ceil(nextLength / 8));
      for (let slot2 = 0; slot2 < used; slot2++) {
        if ((this.present[slot2 >> 3] & 1 << (slot2 & 7)) !== 0) {
          const moved = slot2 + shift;
          nextPresent[moved >> 3] |= 1 << (moved & 7);
        }
      }
      this.flags = nextFlags;
      this.present = nextPresent;
      this.baseId -= shift;
      this.highSlot += shift;
      return headroom;
    }
    const slot = this.slotFor(id);
    if (slot >= this.flags.length) {
      const nextLength = Math.max(slot + 1, this.flags.length * 2);
      const nextFlags = new Uint8Array(nextLength);
      nextFlags.set(this.flags);
      this.flags = nextFlags;
      const nextPresent = new Uint8Array(Math.ceil(nextLength / 8));
      nextPresent.set(this.present);
      this.present = nextPresent;
    }
    if (slot > this.highSlot) this.highSlot = slot;
    return slot;
  }
  set(id, flags) {
    const slot = this.ensureSlot(id);
    if ((this.present[slot >> 3] & 1 << (slot & 7)) === 0) {
      this.present[slot >> 3] |= 1 << (slot & 7);
      this.count++;
    }
    this.flags[slot] = flags & 255;
  }
  /** The stored byte, or `undefined` when the id was never written -
   * matching `Map.prototype.get`, so callers' `?? 0` fallbacks behave
   * exactly as before. */
  get(id) {
    if (!this.initialized) return void 0;
    const slot = this.slotFor(id);
    if (slot < 0 || slot >= this.flags.length) return void 0;
    if ((this.present[slot >> 3] & 1 << (slot & 7)) === 0) return void 0;
    return this.flags[slot];
  }
  has(id) {
    return this.get(id) !== void 0;
  }
};
var INITIAL_CAPACITY = 256;
var BaseVertexStore = class {
  constructor() {
    this.coords = new Float64Array(INITIAL_CAPACITY * 3);
    this.idList = new Uint32Array(INITIAL_CAPACITY);
    this.count = 0;
  }
  get size() {
    return this.count;
  }
  grow() {
    if (this.count < this.idList.length) return;
    const nextCapacity = this.idList.length * 2;
    const nextCoords = new Float64Array(nextCapacity * 3);
    nextCoords.set(this.coords);
    this.coords = nextCoords;
    const nextIds = new Uint32Array(nextCapacity);
    nextIds.set(this.idList);
    this.idList = nextIds;
  }
  set(id, xyz) {
    const existing = this.slotOf(id);
    const slot = existing >= 0 ? existing : this.count;
    if (existing < 0) {
      this.grow();
      this.idList[slot] = id;
      this.count++;
      this.remember(id, slot);
    }
    this.coords[slot * 3] = xyz[0];
    this.coords[slot * 3 + 1] = xyz[1];
    this.coords[slot * 3 + 2] = xyz[2];
  }
  get(id) {
    const slot = this.slotOf(id);
    if (slot < 0) return void 0;
    return [this.coords[slot * 3], this.coords[slot * 3 + 1], this.coords[slot * 3 + 2]];
  }
  has(id) {
    return this.slotOf(id) >= 0;
  }
  *entries() {
    for (let i2 = 0; i2 < this.count; i2++) {
      yield [
        this.idList[i2],
        [this.coords[i2 * 3], this.coords[i2 * 3 + 1], this.coords[i2 * 3 + 2]]
      ];
    }
  }
  *ids() {
    for (let i2 = 0; i2 < this.count; i2++) yield this.idList[i2];
  }
};
var MapVertexStore = class extends BaseVertexStore {
  constructor() {
    super(...arguments);
    this.index = /* @__PURE__ */ new Map();
  }
  slotOf(id) {
    const slot = this.index.get(id);
    return slot === void 0 ? -1 : slot;
  }
  remember(id, slot) {
    this.index.set(id, slot);
  }
};
var DefaultVertexStore = MapVertexStore;
var INITIAL_CAPACITY2 = 256;
var NULL_END = 4294967295;
var SIDE_END = 4294967294;
function fits(v) {
  return Number.isInteger(v) && v >= 0 && v < SIDE_END;
}
function checkId(id) {
  if (!Number.isInteger(id) || id < 0 || id > 4294967295) {
    throw new RangeError(`edge id ${id} is not a u32`);
  }
}
var BaseEdgeStore = class {
  constructor() {
    this.ends = new Uint32Array(INITIAL_CAPACITY2 * 2);
    this.idList = new Uint32Array(INITIAL_CAPACITY2);
    this.count = 0;
    this.side = null;
  }
  get size() {
    return this.count;
  }
  grow() {
    if (this.count < this.idList.length) return;
    const nextCapacity = this.idList.length * 2;
    const nextEnds = new Uint32Array(nextCapacity * 2);
    nextEnds.set(this.ends);
    this.ends = nextEnds;
    const nextIds = new Uint32Array(nextCapacity);
    nextIds.set(this.idList);
    this.idList = nextIds;
  }
  write(at, v) {
    if (v === null) {
      this.ends[at] = NULL_END;
    } else if (fits(v)) {
      this.ends[at] = v;
    } else {
      this.ends[at] = SIDE_END;
      (this.side ?? (this.side = /* @__PURE__ */ new Map())).set(at, v);
      return;
    }
    this.side?.delete(at);
  }
  read(at) {
    const v = this.ends[at];
    if (v === NULL_END) return null;
    if (v === SIDE_END) return this.side.get(at);
    return v;
  }
  set(id, ends) {
    checkId(id);
    const existing = this.slotOf(id);
    const slot = existing >= 0 ? existing : this.count;
    if (existing < 0) {
      this.grow();
      this.idList[slot] = id;
      this.count++;
      this.remember(id, slot);
    }
    this.write(slot * 2, ends[0]);
    this.write(slot * 2 + 1, ends[1]);
  }
  get(id) {
    const slot = this.slotOf(id);
    if (slot < 0) return void 0;
    return [this.read(slot * 2), this.read(slot * 2 + 1)];
  }
  has(id) {
    return this.slotOf(id) >= 0;
  }
  v1(id) {
    const slot = this.slotOf(id);
    return slot < 0 ? void 0 : this.read(slot * 2);
  }
  v2(id) {
    const slot = this.slotOf(id);
    return slot < 0 ? void 0 : this.read(slot * 2 + 1);
  }
  *entries() {
    for (let i2 = 0; i2 < this.count; i2++) {
      yield [this.idList[i2], [this.read(i2 * 2), this.read(i2 * 2 + 1)]];
    }
  }
};
var DENSE_MIN_SPAN = 1 << 16;
var DENSE_MAX_SPAN_PER_EDGE = 8;
var DenseEdgeStore = class extends BaseEdgeStore {
  constructor() {
    super(...arguments);
    this.dense = null;
    this.baseId = 0;
    this.high = -1;
    this.fallback = null;
  }
  slotOf(id) {
    if (this.fallback) {
      const slot = this.fallback.get(id);
      return slot === void 0 ? -1 : slot;
    }
    if (!this.dense) return -1;
    const at = id - this.baseId;
    return at >= 0 && at < this.dense.length ? this.dense[at] : -1;
  }
  tooSparse(span) {
    return span > DENSE_MIN_SPAN && span > (this.count + 1) * DENSE_MAX_SPAN_PER_EDGE;
  }
  toMap() {
    const m = /* @__PURE__ */ new Map();
    for (let slot = 0; slot < this.count - 1; slot++) m.set(this.idList[slot], slot);
    this.fallback = m;
    this.dense = null;
  }
  remember(id, slot) {
    if (this.fallback) {
      this.fallback.set(id, slot);
      return;
    }
    if (!this.dense) {
      this.dense = new Int32Array(INITIAL_CAPACITY2).fill(-1);
      this.baseId = id;
    }
    let at = id - this.baseId;
    if (at < 0) {
      const used = this.high + 1;
      const shift = -at + Math.max(INITIAL_CAPACITY2, used);
      if (this.tooSparse(shift + used)) {
        this.toMap();
        this.fallback.set(id, slot);
        return;
      }
      const next = new Int32Array(shift + used).fill(-1);
      next.set(this.dense.subarray(0, used), shift);
      this.dense = next;
      this.baseId -= shift;
      this.high += shift;
      at += shift;
    } else if (at >= this.dense.length) {
      if (this.tooSparse(at + 1)) {
        this.toMap();
        this.fallback.set(id, slot);
        return;
      }
      const next = new Int32Array(Math.max(at + 1, this.dense.length * 2)).fill(-1);
      next.set(this.dense);
      this.dense = next;
    }
    this.dense[at] = slot;
    if (at > this.high) this.high = at;
  }
};
var DefaultEdgeStore = DenseEdgeStore;
var GeometryBuilder = class {
  constructor() {
    this.vertices = new DefaultVertexStore();
    this.edges = new DefaultEdgeStore();
    this.edgeFlags = new EdgeFlagStore();
    this.edgeLayers = /* @__PURE__ */ new Map();
    this.edgeCurves = /* @__PURE__ */ new Map();
    this.arcCurves = /* @__PURE__ */ new Map();
    this.faces = /* @__PURE__ */ new Map();
    this.instances = [];
    this.sectionPlanes = [];
    this.texts = [];
    this.dimensions = [];
    this.constructionLines = [];
    this.constructionPoints = [];
  }
};
var WIN_GUID_ORDER = [3, 2, 1, 0, 5, 4, 7, 6, 8, 9, 10, 11, 12, 13, 14, 15];
function guidFromWindowsBytes(bytes) {
  if (bytes.length !== 16) throw new Error("GUID must contain exactly 16 bytes");
  let hex = "";
  for (const idx of WIN_GUID_ORDER) {
    const h = bytes[idx].toString(16).toUpperCase();
    hex += h.length === 1 ? "0" + h : h;
  }
  return hex;
}
function findChildTag(nodes, target) {
  for (const n of nodes) {
    if (n.tag === target) {
      return n;
    }
    const res = findChildTag(n.children, target);
    if (res) return res;
  }
  return null;
}
function findAllNodesRec(nodes, targetTag, results) {
  for (const n of nodes) {
    if (n.tag === targetTag) {
      results.push(n);
    }
    findAllNodesRec(n.children, targetTag, results);
  }
}
function extractEntityId(node) {
  for (const child of node.children) {
    if (child.tag === "DE05") {
      return parseVarInt(child.payload, 0, child.payload.length);
    }
    if (child.tag === "DC05") {
      const payload = child.payload;
      if (payload.length >= 6 && payload[0] === 222 && payload[1] === 5) {
        const de05Len = readU32(payload, 2);
        return parseVarInt(payload, 6, de05Len);
      } else {
        return parseVarInt(payload, 0, payload.length);
      }
    }
  }
  for (const child of node.children) {
    const res = extractEntityId(child);
    if (res !== null) return res;
  }
  return null;
}
function tlvFlat(payload) {
  let pos = 0;
  const out = [];
  while (pos <= payload.length - 6) {
    const tagBytes = payload.subarray(pos, pos + 2);
    let tagHex = "";
    for (let i2 = 0; i2 < 2; i2++) {
      const h = tagBytes[i2].toString(16).toUpperCase();
      tagHex += h.length === 1 ? "0" + h : h;
    }
    const size = readU32(payload, pos + 2);
    if (pos + 6 + size > payload.length) break;
    out.push([tagHex, payload.subarray(pos + 6, pos + 6 + size)]);
    pos += 6 + size;
  }
  return out;
}
function findFlat(seq, tag) {
  for (const [t, body] of seq) {
    if (t === tag) return body;
  }
  return null;
}
function extractUvTransforms(dc05Payload) {
  const dd05 = findFlat(tlvFlat(dc05Payload), "DD05");
  if (dd05 === null) return [null, null];
  const b136 = findFlat(tlvFlat(dd05), "B136");
  if (b136 === null) return [null, null];
  const b236 = findFlat(tlvFlat(b136), "B236");
  if (b236 === null) return [null, null];
  const t1027 = findFlat(tlvFlat(b236), "1027");
  if (t1027 === null) return [null, null];
  const sides = tlvFlat(t1027);
  const result = [];
  for (const sideTag of ["1127", "1227"]) {
    const side = findFlat(sides, sideTag);
    let mat = null;
    if (side !== null) {
      const t1327 = findFlat(tlvFlat(side), "1327");
      if (t1327 !== null) {
        const t1527 = findFlat(tlvFlat(t1327), "1527");
        if (t1527 !== null && t1527.length === 72) {
          mat = [];
          for (let i2 = 0; i2 < 9; i2++) {
            mat.push(readF64(t1527, i2 * 8));
          }
        }
      }
    }
    result.push(mat);
  }
  return [result[0], result[1]];
}
function extractGeometryFromNodes(elements, builder, options) {
  for (const el of elements) {
    const tag = el.tag;
    if (tag === "C409") {
      const vId = extractEntityId(el);
      const c509 = findChildTag(el.children, "C509");
      if (vId !== null && c509 && c509.payload.length >= 24) {
        const x2 = readF64(c509.payload, 0);
        const y = readF64(c509.payload, 8);
        const z = readF64(c509.payload, 16);
        builder.vertices.set(vId, [x2, y, z]);
      }
    } else if (tag === "B80B") {
      const eId = extractEntityId(el);
      if (eId !== null) {
        const v1Node = findChildTag(el.children, "B90B");
        const v2Node = findChildTag(el.children, "BA0B");
        const v1 = v1Node ? parseVarInt(v1Node.payload, 0, v1Node.payload.length) : null;
        const v2 = v2Node ? parseVarInt(v2Node.payload, 0, v2Node.payload.length) : null;
        builder.edges.set(eId, [v1, v2]);
        const d007 = el.children.find((c) => c.tag === "D007");
        if (d007) {
          const d307 = d007.children.find((c) => c.tag === "D307");
          if (d307 && d307.payload.length > 0) {
            builder.edgeFlags.set(eId, d307.payload[0]);
          }
          const d207 = d007.children.find((c) => c.tag === "D207");
          if (d207 && d207.payload.length > 0) {
            builder.edgeLayers.set(eId, parseVarInt(d207.payload, 0, d207.payload.length));
          }
        }
        const bb0b = findChildTag(el.children, "BB0B");
        if (bb0b && bb0b.payload.length > 0) {
          const curveId = parseVarInt(bb0b.payload, 0, bb0b.payload.length);
          if (curveId) builder.edgeCurves.set(eId, curveId);
        }
      }
    } else if (tag === "2C4C") {
      const curve = findChildTag(el.children, "384A");
      const arc = findChildTag(el.children, "2D4C");
      if (curve && arc && arc.payload.length === 128) {
        const curveId = extractEntityId(curve);
        if (curveId !== null) {
          const f = (i2) => readF64(arc.payload, i2 * 8);
          builder.arcCurves.set(curveId, {
            center: [f(0), f(1), f(2)],
            normal: [f(3), f(4), f(5)],
            xAxis: [f(7), f(8), f(9)],
            yAxis: [f(10), f(11), f(12)],
            startAngle: f(14),
            endAngle: f(15)
          });
        }
      }
    } else if (tag === "AC0D") {
      const fId = extractEntityId(el);
      if (fId !== null) {
        let normal = [0, 0, 1];
        const ad0d = findChildTag(el.children, "AD0D");
        if (ad0d && ad0d.payload.length >= 24) {
          const nx = readF64(ad0d.payload, 0);
          const ny = readF64(ad0d.payload, 8);
          const nz = readF64(ad0d.payload, 16);
          normal = [nx, ny, nz];
        }
        const ae0d = findChildTag(el.children, "AE0D");
        const loops = [];
        if (ae0d) {
          const loopNodes = [];
          findAllNodesRec(ae0d.children, "9411", loopNodes);
          for (const ln2 of loopNodes) {
            const coEdges = [];
            const coNodes = [];
            findAllNodesRec(ln2.children, "A00F", coNodes);
            for (const cn of coNodes) {
              const payload = cn.payload;
              let edgeId = null;
              let orient = null;
              let subPos = 0;
              while (subPos < payload.length - 6) {
                const subSize = readU32(payload, subPos + 2);
                if (subPos + 6 + subSize <= payload.length) {
                  const val = parseVarInt(payload, subPos + 6, subSize);
                  if (payload[subPos] === 161 && payload[subPos + 1] === 15) {
                    edgeId = val;
                  } else if (payload[subPos] === 162 && payload[subPos + 1] === 15) {
                    orient = val;
                  }
                }
                subPos += 6 + subSize;
              }
              if (edgeId !== null && orient !== null) {
                coEdges.push({ edgeId, orientation: orient === 0 ? 1 : -1 });
              }
            }
            if (coEdges.length > 0) {
              loops.push(coEdges);
            }
          }
        }
        let faceMatId = null;
        let faceLayerId = null;
        let uvFront = null;
        let uvBack = null;
        let faceHidden = false;
        let faceAttrDicts;
        const d007 = el.children.find((c) => c.tag === "D007");
        if (d007) {
          const d107 = d007.children.find((c) => c.tag === "D107");
          if (d107) {
            faceMatId = parseVarInt(d107.payload, 0, d107.payload.length);
          }
          const d207 = d007.children.find((c) => c.tag === "D207");
          if (d207 && d207.payload.length > 0) {
            faceLayerId = parseVarInt(d207.payload, 0, d207.payload.length);
          }
          const dc05 = d007.children.find((c) => c.tag === "DC05");
          if (dc05) {
            [uvFront, uvBack] = extractUvTransforms(dc05.payload);
            if (findFlat(tlvFlat(dc05.payload), "DD05") !== null) {
              const dicts = extractAttributeDictionaries(d007, options);
              if (Object.keys(dicts).length > 0) {
                faceAttrDicts = dicts;
              }
            }
          }
          const d307 = d007.children.find((c) => c.tag === "D307");
          if (d307 && d307.payload.length > 0) {
            faceHidden = (d307.payload[0] & 1) !== 0;
          }
        }
        let backMatId = null;
        const af0d = el.children.find((c) => c.tag === "AF0D");
        if (af0d && af0d.payload.length > 0) {
          backMatId = parseVarInt(af0d.payload, 0, af0d.payload.length);
        }
        builder.faces.set(fId, {
          loops,
          normal,
          materialId: faceMatId,
          backMaterialId: backMatId,
          uvTransform: uvFront,
          uvTransformBack: uvBack,
          hidden: faceHidden,
          layerId: faceLayerId,
          attributeDicts: faceAttrDicts
        });
      }
    } else if (tag === "6419") {
      const nodesToSearch = el.children.length > 0 ? el.children : [el];
      let guid = null;
      let defIdx = null;
      let name = null;
      const matrix = [];
      const guidNode = findChildTag(nodesToSearch, "6819");
      if (guidNode && guidNode.payload.length === 16) {
        guid = guidFromWindowsBytes(guidNode.payload);
      }
      const defIdxNode = findChildTag(nodesToSearch, "6719");
      if (defIdxNode) {
        defIdx = parseVarInt(defIdxNode.payload, 0, defIdxNode.payload.length);
      }
      const nameNode = findChildTag(nodesToSearch, "6519");
      if (nameNode) {
        try {
          const decoder = new TextDecoder("utf-8");
          name = decoder.decode(nameNode.payload);
        } catch (e) {
          name = "";
          emitLog(options, "debug", `Failed to decode instance name: ${e.message}`);
        }
      }
      const matNode = findChildTag(nodesToSearch, "6619");
      if (matNode && matNode.payload.length >= 104) {
        for (let idx = 0; idx < 13; idx++) {
          matrix.push(readF64(matNode.payload, idx * 8));
        }
      }
      let instMatId = null;
      let instLayerId = null;
      let instHidden = false;
      let instPid = "";
      let instAttrDicts;
      let instProps;
      const d007 = el.children.find((c) => c.tag === "D007");
      if (d007) {
        const dc05 = d007.children.find((c) => c.tag === "DC05");
        if (dc05 && dc05.payload.length > 0) {
          let idb = dc05.payload;
          if (idb.length >= 6 && idb[0] === 222 && idb[1] === 5) {
            const z = readU32(idb, 2);
            if (z <= idb.length - 6) idb = idb.subarray(6, 6 + z);
          }
          for (let k = 0; k < idb.length; k++) {
            const h = idb[k].toString(16).toUpperCase();
            instPid += h.length === 1 ? "0" + h : h;
          }
          if (findFlat(tlvFlat(dc05.payload), "DD05") !== null) {
            const dicts = extractAttributeDictionaries(d007, options);
            if (Object.keys(dicts).length > 0) {
              instAttrDicts = dicts;
              const dynamic = dicts["dynamic_attributes"];
              if (dynamic) {
                instProps = {};
                for (const key of Object.keys(dynamic)) {
                  instProps[key] = stringifyVffAttrValue(dynamic[key]);
                }
              }
            }
          }
        }
        const d107 = d007.children.find((c) => c.tag === "D107");
        if (d107) {
          instMatId = parseVarInt(d107.payload, 0, d107.payload.length);
        }
        const d207 = d007.children.find((c) => c.tag === "D207");
        if (d207 && d207.payload.length > 0) {
          const p = d207.payload;
          instLayerId = p.length === 1 ? p[0] : parseVarInt(p, 0, p.length);
        }
        const d307 = d007.children.find((c) => c.tag === "D307");
        if (d307 && d307.payload.length > 0) {
          instHidden = (d307.payload[0] & 1) !== 0;
        }
      }
      builder.instances.push({
        persistentId: instPid,
        offset: el.offset,
        id: extractEntityId(el),
        refGuid: guid || "",
        refIdx: defIdx !== null ? defIdx : -1,
        name: name || "",
        matrix,
        materialId: instMatId,
        layerId: instLayerId,
        hidden: instHidden,
        properties: instProps,
        attributeDicts: instAttrDicts,
        children: el.children
      });
    } else if (tag === "6942") {
      const body = findChildTag(el.children, "6A42");
      if (body && body.payload.length >= 64) {
        const p = body.payload;
        const point = [readF64(p, 0), readF64(p, 8), readF64(p, 16)];
        const direction = [readF64(p, 24), readF64(p, 32), readF64(p, 40)];
        const endpoint = (distance) => Math.abs(distance) < 1e20 ? [
          point[0] + direction[0] * distance,
          point[1] + direction[1] * distance,
          point[2] + direction[2] * distance
        ] : null;
        const flagsNode = findChildTag(el.children, "D307");
        const hidden = flagsNode && flagsNode.payload.length > 0 ? (flagsNode.payload[0] & 1) !== 0 : false;
        const layerNode = findChildTag(el.children, "D207");
        const layerId = layerNode && layerNode.payload.length > 0 ? parseVarInt(layerNode.payload, 0, layerNode.payload.length) : null;
        builder.constructionLines.push({
          point,
          direction,
          start: endpoint(readF64(p, 48)),
          end: endpoint(readF64(p, 56)),
          layerId,
          hidden
        });
      }
    } else if (tag === "6C42") {
      const pos = findChildTag(el.children, "6D42");
      if (pos && pos.payload.length >= 24) {
        const flagsNode = findChildTag(el.children, "D307");
        const hidden = flagsNode && flagsNode.payload.length > 0 ? (flagsNode.payload[0] & 1) !== 0 : false;
        const layerNode = findChildTag(el.children, "D207");
        const layerId = layerNode && layerNode.payload.length > 0 ? parseVarInt(layerNode.payload, 0, layerNode.payload.length) : null;
        builder.constructionPoints.push({
          position: [readF64(pos.payload, 0), readF64(pos.payload, 8), readF64(pos.payload, 16)],
          layerId,
          hidden
        });
      }
    } else if (tag === "5C44") {
      const planeNode = findChildTag(el.children, "5D44");
      const nameNode = findChildTag(el.children, "5E44");
      const symbolNode = findChildTag(el.children, "5F44");
      const flagsNode = findChildTag(el.children, "D307");
      const hidden = flagsNode && flagsNode.payload.length > 0 ? (flagsNode.payload[0] & 1) !== 0 : false;
      const layerNode = findChildTag(el.children, "D207");
      const layerId = layerNode && layerNode.payload.length > 0 ? parseVarInt(layerNode.payload, 0, layerNode.payload.length) : null;
      const plane = planeNode && planeNode.payload.length === 32 ? [
        readF64(planeNode.payload, 0),
        readF64(planeNode.payload, 8),
        readF64(planeNode.payload, 16),
        readF64(planeNode.payload, 24)
      ] : [0, 0, 1, 0];
      const decoder = new TextDecoder("utf-8");
      builder.sectionPlanes.push({
        plane,
        name: nameNode ? decoder.decode(nameNode.payload) : "",
        label: symbolNode ? decoder.decode(symbolNode.payload) : "",
        hidden,
        layerId
      });
    } else if (el.children && el.children.length > 0) {
      extractGeometryFromNodes(el.children, builder, options);
    }
  }
}
function collectLayers(nodes, layerIdToName = /* @__PURE__ */ new Map(), options, layerHidden, layerStyles, layerFolderToName) {
  for (const el of nodes) {
    if (el.tag === "993A") {
      for (const child of el.children) {
        if (child.tag === "8C3C") {
          const dc05 = findChildTag(child.children, "DC05");
          const nameNode = findChildTag(child.children, "8D3C");
          if (dc05 && nameNode) {
            const payload = dc05.payload;
            let lId;
            if (payload.length >= 6 && payload[0] === 222 && payload[1] === 5) {
              const de05Len = readU32(payload, 2);
              lId = parseVarInt(payload, 6, de05Len);
            } else {
              lId = parseVarInt(payload, 0, payload.length);
            }
            let lName = "";
            try {
              const decoder = new TextDecoder("utf-8");
              lName = decoder.decode(nameNode.payload);
            } catch (e) {
              emitLog(options, "debug", `Failed to decode layer name for id ${lId}: ${e.message}`);
            }
            layerIdToName.set(lId, lName);
            if (layerFolderToName) {
              const matWrap = findChildTag(child.children, "8F3C");
              if (matWrap && matWrap.payload.length >= 6) {
                const pl = matWrap.payload;
                let pos = 0;
                while (pos <= pl.length - 6) {
                  const subSize = readU32(pl, pos + 2);
                  if (pos + 6 + subSize > pl.length) break;
                  if (pl[pos] === 200 && pl[pos + 1] === 50) {
                    let ip = pos + 6;
                    const iend = pos + 6 + subSize;
                    while (ip <= iend - 6) {
                      const iSize = readU32(pl, ip + 2);
                      if (ip + 6 + iSize > iend) break;
                      if (pl[ip] === 204 && pl[ip + 1] === 50) {
                        const decoder = new TextDecoder("utf-8");
                        layerFolderToName.set(decoder.decode(pl.subarray(ip + 6, ip + 6 + iSize)), lName);
                      }
                      ip += 6 + iSize;
                    }
                  }
                  pos += 6 + subSize;
                }
              }
            }
            if (layerHidden) {
              const hiddenNode = findChildTag(child.children, "8E3C");
              if (hiddenNode && hiddenNode.payload.length > 0) {
                layerHidden.set(lName, hiddenNode.payload[0] === 1);
              }
            }
            if (layerStyles) {
              const styleNode = findChildTag(child.children, "913C");
              if (styleNode && styleNode.payload.length > 0) {
                const sp = styleNode.payload;
                const sid = sp.length >= 6 && sp[0] === 222 && sp[1] === 5 ? parseVarInt(sp, 6, readU32(sp, 2)) : parseVarInt(sp, 0, sp.length);
                if (sid) {
                  layerStyles.set(lName, sid);
                }
              }
            }
          }
        }
      }
    }
    if (el.children && el.children.length > 0) {
      collectLayers(el.children, layerIdToName, options, layerHidden, layerStyles, layerFolderToName);
    }
  }
  return layerIdToName;
}
function collectLineStylesBuf(payload, out) {
  const decoder = new TextDecoder("utf-8");
  for (const [rtag, rbody] of tlvFlat(payload)) {
    if (rtag === "7640") {
      let id = 0;
      let name = "";
      for (const [ctag, cbody] of tlvFlat(rbody)) {
        if (ctag === "DC05" && cbody.length > 0) {
          id = cbody.length >= 6 && cbody[0] === 222 && cbody[1] === 5 ? parseVarInt(cbody, 6, readU32(cbody, 2)) : parseVarInt(cbody, 0, cbody.length);
        } else if (ctag === "7740") {
          name = decoder.decode(cbody);
        }
      }
      if (id && name.length > 0) {
        out.set(id, name);
      }
    } else if (rbody.length > 0) {
      collectLineStylesBuf(rbody, out);
    }
  }
}
function collectLineStyles(nodes, lineStyles = /* @__PURE__ */ new Map()) {
  for (const el of nodes) {
    if (el.tag === "0802" && el.payload.length > 0) {
      collectLineStylesBuf(el.payload, lineStyles);
    } else if (el.children && el.children.length > 0) {
      collectLineStyles(el.children, lineStyles);
    }
  }
  return lineStyles;
}
function collectDefs(nodes, defsDict = /* @__PURE__ */ new Map(), options) {
  for (const el of nodes) {
    if (el.tag === "7C15") {
      let guid = null;
      let name = null;
      let isImage = false;
      let isGroup = false;
      let facesCamera = false;
      let shadowsFaceSun = false;
      for (const child of el.children) {
        if (child.tag === "7D15" && child.payload.length === 16) {
          guid = guidFromWindowsBytes(child.payload);
        } else if (child.tag === "7E15") {
          try {
            const decoder = new TextDecoder("utf-8");
            name = decoder.decode(child.payload);
          } catch (e) {
            name = "";
            emitLog(options, "debug", `Failed to decode definition name: ${e.message}`);
          }
        } else if (child.tag === "8315" && child.payload.length > 0) {
          const kind = parseVarInt(child.payload, 0, child.payload.length);
          isImage = kind === 2;
          isGroup = kind === 1;
        } else if (child.tag === "581B") {
          let pos = 0;
          const pl = child.payload;
          while (pos <= pl.length - 6) {
            const subSize = readU32(pl, pos + 2);
            if (pos + 6 + subSize > pl.length) break;
            if (pl[pos] === 93 && pl[pos + 1] === 27 && subSize >= 1) {
              facesCamera = parseVarInt(pl, pos + 6, subSize) === 1;
            } else if (pl[pos] === 94 && pl[pos + 1] === 27 && subSize >= 1) {
              shadowsFaceSun = parseVarInt(pl, pos + 6, subSize) === 1;
            }
            pos += 6 + subSize;
          }
        }
      }
      const entId = extractEntityId(el);
      if (entId !== null) {
        const builder = new GeometryBuilder();
        extractGeometryFromNodes(el.children, builder, options);
        defsDict.set(entId, {
          guid: guid || "",
          name: name || "",
          isImage,
          isGroup,
          alwaysFacesCamera: facesCamera,
          shadowsFaceSun,
          attributeDictionaries: entityAttributeDictionaries(el.children, options),
          builder
        });
      }
    }
    if (el.children && el.children.length > 0) {
      collectDefs(el.children, defsDict, options);
    }
  }
  return defsDict;
}
var VFF_ATTR_DOUBLE_TAGS = /* @__PURE__ */ new Set(["AF38", "A938"]);
function decodeVffAttrValue(a438Node) {
  if (!a438Node.children || a438Node.children.length === 0) return null;
  const child = a438Node.children[0];
  const tag = child.tag;
  const payload = child.payload;
  if (tag === "AD38") {
    try {
      return new TextDecoder("utf-8").decode(payload);
    } catch {
      return null;
    }
  }
  if (tag === "AA38" && payload.length === 1) return payload[0] !== 0;
  if (VFF_ATTR_DOUBLE_TAGS.has(tag) && payload.length === 8) return readF64(payload, 0);
  if (tag === "A738" && payload.length === 4) return readI32(payload, 0);
  if (tag === "AC38" && payload.length === 4) return readI32(payload, 0) >>> 0;
  if ((tag === "B438" || tag === "B538") && payload.length === 24) {
    return [readF64(payload, 0), readF64(payload, 8), readF64(payload, 16)];
  }
  if (tag === "AE38") {
    return (child.children ?? []).map(decodeVffAttrValue);
  }
  return null;
}
function stringifyVffAttrValue(value) {
  if (value === null || value === void 0) return "";
  if (typeof value === "boolean") return value ? "1" : "0";
  if (Array.isArray(value)) {
    return value.map((v) => stringifyVffAttrValue(v)).join(",");
  }
  return String(value);
}
function extractAttributeDictionaries(d007, options) {
  const dictionaries = {};
  const dc05 = d007.children.find((c) => c.tag === "DC05");
  if (!dc05) {
    return dictionaries;
  }
  const propContainerTags = /* @__PURE__ */ new Set([
    "DD05",
    "B536",
    "B136",
    "B236",
    "B336",
    "B036",
    "A438",
    "AE38"
  ]);
  const propElements = parseTlvRecursive(dc05.payload, 0, dc05.payload.length, propContainerTags);
  let currentKey = null;
  function extractEntries(nodes, entries) {
    for (const n of nodes) {
      const tag = n.tag;
      if (tag === "B636") {
        try {
          const decoder = new TextDecoder("utf-8");
          currentKey = decoder.decode(n.payload);
        } catch (e) {
          currentKey = null;
          emitLog(options, "debug", `Failed to decode attribute dictionary key: ${e.message}`);
        }
      } else if (tag === "A438" && currentKey !== null) {
        entries[currentKey] = decodeVffAttrValue(n);
        currentKey = null;
      } else if (n.children && n.children.length > 0) {
        extractEntries(n.children, entries);
      }
    }
  }
  function walk2(nodes) {
    for (let i2 = 0; i2 < nodes.length; i2++) {
      if (nodes[i2].tag === "B436") {
        let name = "";
        try {
          const decoder = new TextDecoder("utf-8");
          name = decoder.decode(nodes[i2].payload);
        } catch (e) {
          emitLog(options, "debug", `Failed to decode attribute dictionary name: ${e.message}`);
        }
        const entries = {};
        currentKey = null;
        if (i2 + 1 < nodes.length && nodes[i2 + 1].children) {
          extractEntries(nodes[i2 + 1].children, entries);
        }
        dictionaries[name] = entries;
      } else if (nodes[i2].children && nodes[i2].children.length > 0) {
        walk2(nodes[i2].children);
      }
    }
  }
  walk2(propElements);
  return dictionaries;
}
function entityAttributeDictionaries(nodes, options) {
  const entity = nodes.find((n) => n.tag === "8813");
  if (!entity) return {};
  const d007 = entity.children.find((n) => n.tag === "D007");
  if (!d007) return {};
  return extractAttributeDictionaries(d007, options);
}
var GENERIC_DEFINITION_NAME_PATTERN = /^(?:Group|Component)\d*#\d+$/;
function isGenericDefinitionName(name) {
  return GENERIC_DEFINITION_NAME_PATTERN.test(name);
}
var NAME_OVERRIDE_KEYS = ["name", "label", "code"];
function findNameOverride(attributeDicts) {
  if (!attributeDicts) return null;
  for (const dictName of Object.keys(attributeDicts)) {
    if (dictName === "dynamic_attributes" || dictName === "SU_InstanceSet") continue;
    const entries = attributeDicts[dictName];
    for (const key of NAME_OVERRIDE_KEYS) {
      if (!(key in entries)) continue;
      const val = stringifyVffAttrValue(entries[key]);
      if (val) return val;
    }
  }
  return null;
}
function reconstructLoopVertices(loop, edges) {
  const loopVerts = [];
  const pushStart = (vStart) => {
    if (vStart !== null) {
      if (loopVerts.length === 0 || loopVerts[loopVerts.length - 1] !== vStart) {
        loopVerts.push(vStart);
      }
    }
  };
  if (edges instanceof Map) {
    for (const { edgeId, orientation } of loop) {
      const edge = edges.get(edgeId);
      if (edge) pushStart(orientation === 1 ? edge[0] : edge[1]);
    }
  } else {
    for (const { edgeId, orientation } of loop) {
      const vStart = orientation === 1 ? edges.v1(edgeId) : edges.v2(edgeId);
      if (vStart !== void 0) pushStart(vStart);
    }
  }
  if (loopVerts.length > 1 && loopVerts[0] === loopVerts[loopVerts.length - 1]) {
    loopVerts.pop();
  }
  return loopVerts;
}
function decodeXmlEntities(value) {
  return value.replace(/&(lt|gt|amp|apos|quot|#\d+|#x[0-9a-fA-F]+);/g, (whole, entity) => {
    switch (entity) {
      case "lt":
        return "<";
      case "gt":
        return ">";
      case "amp":
        return "&";
      case "apos":
        return "'";
      case "quot":
        return '"';
      default:
        if (entity[0] === "#") {
          const codePoint = entity[1] === "x" || entity[1] === "X" ? parseInt(entity.slice(2), 16) : parseInt(entity.slice(1), 10);
          return Number.isFinite(codePoint) && codePoint >= 0 && codePoint <= 1114111 ? String.fromCodePoint(codePoint) : whole;
        }
        return whole;
    }
  });
}
function parseXmlTagAttrs(attrStr) {
  const attrs = {};
  const attrRe = /([A-Za-z_][\w.:-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
  let m;
  while ((m = attrRe.exec(attrStr)) !== null) {
    const raw = m[2] !== void 0 ? m[2] : m[3] ?? "";
    attrs[m[1]] = decodeXmlEntities(raw.replace(/\r\n?/g, "\n"));
  }
  return attrs;
}
function findXmlTagEnd(xml, start) {
  let quote = null;
  for (let i2 = start; i2 < xml.length; i2++) {
    const ch = xml[i2];
    if (quote !== null) {
      if (ch === quote) quote = null;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === ">") {
      return i2;
    }
  }
  return -1;
}
function parseXmlElement(xml, startPos, depth) {
  if (depth > 64 || startPos >= xml.length || xml[startPos] !== "<") return null;
  const tagEnd = findXmlTagEnd(xml, startPos + 1);
  if (tagEnd < 0) return null;
  let inner = xml.slice(startPos + 1, tagEnd);
  let selfClosing = false;
  if (inner.endsWith("/")) {
    selfClosing = true;
    inner = inner.slice(0, -1);
  }
  const nameMatch = inner.match(/^([A-Za-z_][\w.:-]*)([\s\S]*)$/);
  if (!nameMatch) return null;
  const fullName = nameMatch[1];
  const colonIdx = fullName.indexOf(":");
  const localTag = colonIdx >= 0 ? fullName.slice(colonIdx + 1) : fullName;
  const attrs = parseXmlTagAttrs(nameMatch[2]);
  const node = { localTag, attrs, text: "", children: [] };
  let pos = tagEnd + 1;
  if (selfClosing) {
    return { node, nextPos: pos };
  }
  while (pos < xml.length) {
    const lt = xml.indexOf("<", pos);
    if (lt < 0) {
      node.text += decodeXmlEntities(xml.slice(pos).replace(/\r\n?/g, "\n"));
      return { node, nextPos: xml.length };
    }
    if (lt > pos) {
      node.text += decodeXmlEntities(xml.slice(pos, lt).replace(/\r\n?/g, "\n"));
      pos = lt;
    }
    if (xml.startsWith("<![CDATA[", pos)) {
      const endCdata = xml.indexOf("]]>", pos + 9);
      if (endCdata < 0) {
        node.text += xml.slice(pos + 9).replace(/\r\n?/g, "\n");
        return { node, nextPos: xml.length };
      }
      node.text += xml.slice(pos + 9, endCdata).replace(/\r\n?/g, "\n");
      pos = endCdata + 3;
      continue;
    }
    if (xml.startsWith("<!--", pos)) {
      const endComment = xml.indexOf("-->", pos + 4);
      pos = endComment < 0 ? xml.length : endComment + 3;
      continue;
    }
    if (xml.startsWith("<?", pos)) {
      const endPi = xml.indexOf("?>", pos + 2);
      pos = endPi < 0 ? xml.length : endPi + 2;
      continue;
    }
    if (xml.startsWith("</", pos)) {
      const closeEnd = xml.indexOf(">", pos + 2);
      return { node, nextPos: closeEnd < 0 ? xml.length : closeEnd + 1 };
    }
    const childParsed = parseXmlElement(xml, pos, depth + 1);
    if (!childParsed || childParsed.nextPos <= pos) {
      pos += 1;
      continue;
    }
    node.children.push(childParsed.node);
    pos = childParsed.nextPos;
  }
  return { node, nextPos: pos };
}
function decodeMaterialXmlAttrValue(node, depth = 0) {
  if (depth > 64) return null;
  const vtype = (node.attrs.type ?? "").trim();
  if (vtype === "0") return null;
  if (vtype === "11") {
    return node.children.map((ch) => decodeMaterialXmlAttrValue(ch, depth + 1));
  }
  if (vtype === "17" || vtype === "18") {
    const geom = node.children.find((ch) => ch.localTag === "point" || ch.localTag === "vector");
    if (!geom) return null;
    const x2 = parseFloat(geom.attrs.x ?? "0");
    const y = parseFloat(geom.attrs.y ?? "0");
    const z = parseFloat(geom.attrs.z ?? "0");
    if (!Number.isFinite(x2) || !Number.isFinite(y) || !Number.isFinite(z)) return null;
    return [x2, y, z];
  }
  if (vtype === "10" || vtype === "") return node.text;
  if (vtype === "7") {
    const s = node.text.trim().toLowerCase();
    return s !== "0" && s !== "false" && s !== "";
  }
  if (vtype === "2" || vtype === "3" || vtype === "4" || vtype === "9") {
    const parsed = parseInt(node.text.trim(), 10);
    return Number.isFinite(parsed) ? parsed : null;
  }
  if (vtype === "5" || vtype === "6" || vtype === "12") {
    const parsed = parseFloat(node.text.trim());
    return Number.isFinite(parsed) ? parsed : null;
  }
  if (vtype === "8") {
    const s = node.text.trim();
    if (/^-?\d+$/.test(s)) {
      const packed = Number(BigInt(s) & 0xffffffffn);
      return [
        packed & 255,
        packed >>> 8 & 255,
        packed >>> 16 & 255,
        packed >>> 24 & 255
      ];
    }
    return null;
  }
  return node.text;
}
function parseMaterialXmlAttributeDictionaries(xmlText) {
  const openMatch = xmlText.match(/<(?:[A-Za-z_][\w.-]*:)?AttributeDictionaries\b/);
  if (!openMatch || openMatch.index === void 0) {
    return { dicts: {}, startOffset: xmlText.length };
  }
  const parsed = parseXmlElement(xmlText, openMatch.index, 0);
  if (!parsed) {
    return { dicts: {}, startOffset: openMatch.index };
  }
  const out = {};
  for (const ad of parsed.node.children) {
    if (ad.localTag !== "AttributeDictionary" || ad.attrs.name === void 0) continue;
    const entries = {};
    for (const attr of ad.children) {
      if (attr.localTag !== "Attribute" || attr.attrs.key === void 0) continue;
      entries[attr.attrs.key] = decodeMaterialXmlAttrValue(attr, 0);
    }
    out[ad.attrs.name] = entries;
  }
  return { dicts: out, startOffset: openMatch.index };
}
function parseMaterialXml(xmlText) {
  const match = xmlText.match(/<(?:[a-zA-Z0-9_]+:)?material\b([^>]*)\/?>/);
  if (!match) return null;
  const attrsString = match[1];
  const getAttr = (name2) => {
    const attrRegex = new RegExp(`\\b${name2}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`);
    const m = attrsString.match(attrRegex);
    const raw = m ? m[1] !== void 0 ? m[1] : m[2] : null;
    return raw === null ? null : decodeXmlEntities(raw.replace(/\r\n?/g, "\n"));
  };
  const name = getAttr("name") ?? "unknown";
  const colorRed = parseInt(getAttr("colorRed") || "128", 10);
  const colorGreen = parseInt(getAttr("colorGreen") || "128", 10);
  const colorBlue = parseInt(getAttr("colorBlue") || "128", 10);
  let trans;
  if (getAttr("useTrans") === "1") {
    const rawTrans = parseFloat(getAttr("trans") || "0");
    trans = Math.min(Math.max(1 - rawTrans, 0), 1);
  } else {
    trans = 1;
  }
  const colorized = getAttr("type") === "2";
  const colorizeTypeRaw = parseInt(getAttr("colorizeType") || "0", 10);
  const colorizeType = Number.isNaN(colorizeTypeRaw) ? 0 : colorizeTypeRaw;
  const { dicts: attributeDictionaries, startOffset: attrsOffset } = parseMaterialXmlAttributeDictionaries(xmlText);
  const xmlBeforeAttrs = xmlText.slice(0, attrsOffset);
  const textureMatch = xmlBeforeAttrs.match(/<(?:[a-zA-Z0-9_]+:)?texture\b([^>]*)\/?>/);
  let hasTexture = false;
  let textureFilename = "";
  let xScale = 0;
  let yScale = 0;
  let avgColor = null;
  if (textureMatch) {
    hasTexture = true;
    const texAttrs = textureMatch[1];
    const getTexAttr = (n) => {
      const r = new RegExp(`\\b${n}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`);
      const m = texAttrs.match(r);
      const raw = m ? m[1] !== void 0 ? m[1] : m[2] : null;
      return raw === null ? null : decodeXmlEntities(raw);
    };
    textureFilename = getTexAttr("textureFilename") || "";
    const xs = parseFloat(getTexAttr("xScale") || "0");
    xScale = Number.isNaN(xs) ? 0 : xs;
    const ys = parseFloat(getTexAttr("yScale") || "0");
    yScale = Number.isNaN(ys) ? 0 : ys;
    const avgAttr = (getTexAttr("avgColor") || "").trim();
    if (/^\d+$/.test(avgAttr)) {
      const packed = BigInt(avgAttr);
      if (packed >= 0n && packed <= 0xffffffffn) {
        const u322 = Number(packed);
        avgColor = [
          u322 & 255,
          u322 >>> 8 & 255,
          u322 >>> 16 & 255,
          u322 >>> 24 & 255
        ];
      }
    }
  }
  const imagePaths = [];
  const imagesBlockMatch = xmlBeforeAttrs.match(
    /<(?:[A-Za-z_][\w.-]*:)?images\b[^>]*>([\s\S]*?)<\/(?:[A-Za-z_][\w.-]*:)?images>/i
  );
  const imagesSource = imagesBlockMatch ? imagesBlockMatch[1] : xmlBeforeAttrs;
  const imageTagRegex = /<(?:[A-Za-z_][\w.-]*:)?image\b[^>]*\bpath\s*=\s*(?:"([^"]*)"|'([^']*)')[^>]*\/?>/gi;
  let im;
  while ((im = imageTagRegex.exec(imagesSource)) !== null) {
    const p = decodeXmlEntities(im[1] !== void 0 ? im[1] : im[2]);
    if (p) imagePaths.push(p);
  }
  const imagePath = imagePaths[0] ?? "";
  const pbrPaths = [];
  const pbrBlockMatch = xmlBeforeAttrs.match(
    /<(?:[A-Za-z_][\w.-]*:)?pbrMR\b[^>]*>([\s\S]*?)<\/(?:[A-Za-z_][\w.-]*:)?pbrMR>/i
  );
  if (pbrBlockMatch) {
    const pbrBody = pbrBlockMatch[1];
    const pbrAttrRegex = /\b(?:path|file_name)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;
    let pm;
    while ((pm = pbrAttrRegex.exec(pbrBody)) !== null) {
      const pv = decodeXmlEntities(pm[1] !== void 0 ? pm[1] : pm[2]);
      if (pv) pbrPaths.push(pv);
    }
  }
  return {
    name,
    r: colorRed,
    g: colorGreen,
    b: colorBlue,
    trans,
    colorized,
    colorizeType,
    hasTexture,
    textureFilename,
    xScale,
    yScale,
    avgColor,
    imagePath,
    imagePaths,
    pbrPaths,
    attributeDictionaries
  };
}
function parseStyleXml(xmlText) {
  const styleMatch = xmlText.match(/<(?:[A-Za-z_][\w.-]*:)?style\b([^>]*)>/i);
  if (!styleMatch) return null;
  const attrsString = styleMatch[1];
  const getXmlAttr = (src, attrName) => {
    const r = new RegExp(`(?:^|\\s)${attrName}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, "i");
    const m2 = src.match(r);
    if (!m2) return "";
    return decodeXmlEntities(m2[1] !== void 0 ? m2[1] : m2[2]);
  };
  const name = getXmlAttr(attrsString, "name");
  const description = getXmlAttr(attrsString, "desc");
  const colors = {};
  const items = {};
  const itemRegex = /<(?:[A-Za-z_][\w.-]*:)?item\b([^>]*)>([\s\S]*?)<\/(?:[A-Za-z_][\w.-]*:)?item>/gi;
  const variantRegex = /<(?:[A-Za-z_][\w.-]*:)?variant\b([^>]*)>([\s\S]*?)<\/(?:[A-Za-z_][\w.-]*:)?variant>/i;
  let m;
  while ((m = itemRegex.exec(xmlText)) !== null) {
    const idStr = getXmlAttr(m[1], "id");
    if (!/^-?\d+$/.test(idStr)) continue;
    const id = parseInt(idStr, 10);
    if (id < 0 || Number.isNaN(id)) continue;
    const vm = m[2].match(variantRegex);
    if (!vm) continue;
    const typeStr = getXmlAttr(vm[1], "type");
    const typeParsed = /^-?\d+$/.test(typeStr) ? parseInt(typeStr, 10) : 0;
    const vtype = Number.isNaN(typeParsed) ? 0 : typeParsed;
    const value = vm[2].replace(/^[ \t\r\n]+|[ \t\r\n]+$/g, "");
    if (id === 2002 || id === 2003) {
      if (/^[+-]?\d+$/.test(value)) {
        const v = Number(BigInt(value) & 0xffffffffn);
        colors[id] = [v & 255, v >>> 8 & 255, v >>> 16 & 255];
      }
    }
    items[id] = { type: vtype, value };
  }
  return {
    name,
    description,
    frontColor: colors[2002] ?? null,
    backColor: colors[2003] ?? null,
    items
  };
}
function stripLeadingRelPrefix(raw) {
  let s = raw.replace(/\\/g, "/").trim();
  while (s.startsWith("./") || s.startsWith("/")) {
    s = s.startsWith("./") ? s.slice(2) : s.slice(1);
  }
  return s;
}
function resolveTextureBytes(materialFiles, xmlName, filename, imagePath, pbrPaths = []) {
  const names = Object.keys(materialFiles);
  const namesSet = new Set(names);
  const slashIdx = xmlName.lastIndexOf("/");
  const folder = slashIdx >= 0 ? xmlName.slice(0, slashIdx) : "";
  let data = null;
  let resolvedFilename = filename;
  if (filename) {
    const fnClean = stripLeadingRelPrefix(filename);
    const fnCandidates = [
      folder ? `${folder}/${filename}` : filename,
      folder && fnClean ? `${folder}/${fnClean}` : fnClean,
      fnClean
    ];
    for (const cand of fnCandidates) {
      if (cand && namesSet.has(cand)) {
        data = materialFiles[cand];
        break;
      }
    }
  }
  if (data === null) {
    const rawList = typeof imagePath === "string" ? imagePath ? [imagePath] : [] : imagePath;
    for (const rawImg of rawList) {
      const imgPath = stripLeadingRelPrefix(rawImg);
      if (!imgPath) continue;
      const candidates = [folder ? `${folder}/${imgPath}` : imgPath, imgPath];
      for (const cand of candidates) {
        if (cand && namesSet.has(cand)) {
          data = materialFiles[cand];
          if (!resolvedFilename) {
            resolvedFilename = cand.split("/").pop() || "";
          }
          break;
        }
      }
      if (data !== null) break;
    }
  }
  if (data === null) {
    const excluded = /* @__PURE__ */ new Set();
    for (const rawPbr of pbrPaths) {
      const rel = stripLeadingRelPrefix(rawPbr);
      if (rel) {
        excluded.add(rel);
        if (folder) excluded.add(`${folder}/${rel}`);
      }
    }
    const prefix = folder ? `${folder}/` : "";
    for (const entry of names) {
      if (!entry.startsWith(prefix) || entry === xmlName || entry.endsWith("/")) {
        continue;
      }
      const base = entry.slice(entry.lastIndexOf("/") + 1);
      const baseLow = base.toLowerCase();
      if (baseLow.endsWith(".xml") || baseLow === "thumbnail" || baseLow.startsWith("thumbnail.")) {
        continue;
      }
      if (excluded.has(entry) || excluded.has(base)) {
        continue;
      }
      data = materialFiles[entry];
      if (!resolvedFilename) {
        resolvedFilename = base;
      }
      break;
    }
  }
  return { data, filename: resolvedFilename };
}
function summarizeFaceLayers(builder, layerIdToName) {
  if (builder.faces.size === 0) {
    return { uniformLayer: null, hasUntaggedFace: false };
  }
  let allSame = true;
  let hasUntaggedFace = false;
  let commonName = null;
  for (const f of builder.faces.values()) {
    const lid = f.layerId;
    const fname = lid ? layerIdToName.get(lid) ?? "" : "";
    if (fname && fname !== "Layer0") {
      if (commonName === null) {
        commonName = fname;
      } else if (fname !== commonName) {
        allSame = false;
      }
    } else {
      allSame = false;
      hasUntaggedFace = true;
    }
  }
  return {
    uniformLayer: allSame ? commonName : null,
    hasUntaggedFace
  };
}
function foldScale(m) {
  if (m.length < 13 || m.length >= 16 || m[12] === 1) return m;
  const s = m[12];
  const out = m.slice(0, 12).map((v) => v * s);
  out.push(1);
  return out;
}
function transformPoint(matrix, point) {
  if (!matrix || matrix.length < 12) {
    return point;
  }
  const [x2, y, z] = point;
  if (matrix.length === 16) {
    const tx = matrix[0] * x2 + matrix[4] * y + matrix[8] * z + matrix[12];
    const ty = matrix[1] * x2 + matrix[5] * y + matrix[9] * z + matrix[13];
    const tz = matrix[2] * x2 + matrix[6] * y + matrix[10] * z + matrix[14];
    return [tx, ty, tz];
  } else {
    const m = foldScale(matrix);
    const tx = m[0] * x2 + m[1] * y + m[2] * z + m[9];
    const ty = m[3] * x2 + m[4] * y + m[5] * z + m[10];
    const tz = m[6] * x2 + m[7] * y + m[8] * z + m[11];
    return [tx, ty, tz];
  }
}
function multiplyMatrices(a, b) {
  if (!a || a.length === 0) return b && b.length === 13 ? foldScale(b) : b;
  if (!b || b.length === 0) return a.length === 13 ? foldScale(a) : a;
  if (a.length === 16 && b.length === 16) {
    const result = new Array(16).fill(0);
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 4; col++) {
        let s = 0;
        for (let k = 0; k < 4; k++) {
          s += a[k * 4 + row] * b[col * 4 + k];
        }
        result[col * 4 + row] = s;
      }
    }
    return result;
  } else {
    const aRaw = a.length < 13 ? [...a, ...new Array(13 - a.length).fill(0)] : a;
    const bRaw = b.length < 13 ? [...b, ...new Array(13 - b.length).fill(0)] : b;
    if (a.length < 13 && aRaw[12] === 0) aRaw[12] = 1;
    if (b.length < 13 && bRaw[12] === 0) bRaw[12] = 1;
    const aPad = foldScale(aRaw);
    const bPad = foldScale(bRaw);
    const p_r0 = [aPad[0], aPad[1], aPad[2], aPad[9]];
    const p_r1 = [aPad[3], aPad[4], aPad[5], aPad[10]];
    const p_r2 = [aPad[6], aPad[7], aPad[8], aPad[11]];
    const c_c0 = [bPad[0], bPad[3], bPad[6], 0];
    const c_c1 = [bPad[1], bPad[4], bPad[7], 0];
    const c_c2 = [bPad[2], bPad[5], bPad[8], 0];
    const c_c3 = [bPad[9], bPad[10], bPad[11], 1];
    const dot = (row, col) => {
      return row[0] * col[0] + row[1] * col[1] + row[2] * col[2] + row[3] * col[3];
    };
    const out = new Array(13).fill(0);
    out[0] = dot(p_r0, c_c0);
    out[1] = dot(p_r0, c_c1);
    out[2] = dot(p_r0, c_c2);
    out[3] = dot(p_r1, c_c0);
    out[4] = dot(p_r1, c_c1);
    out[5] = dot(p_r1, c_c2);
    out[6] = dot(p_r2, c_c0);
    out[7] = dot(p_r2, c_c1);
    out[8] = dot(p_r2, c_c2);
    out[9] = dot(p_r0, c_c3);
    out[10] = dot(p_r1, c_c3);
    out[11] = dot(p_r2, c_c3);
    out[12] = 1;
    return out;
  }
}
var INCHES_TO_M = 0.0254;
var HIDDEN_EDGE = 1;
var NON_DRAWABLE_EDGE_MASK = 1 | 8 | 16;
var _round6Dv = new DataView(new ArrayBuffer(8));
function round6(x2) {
  if (!Number.isFinite(x2) || Math.abs(x2) >= 8589934592 || x2 === 0) return x2;
  const absScaled = Math.abs(x2 * 1e6);
  if (absScaled < 45e11) {
    const fl2 = Math.floor(absScaled);
    const frac = absScaled - fl2;
    if (Math.abs(frac - 0.5) > 1e-3) {
      const res2 = (frac > 0.5 ? fl2 + 1 : fl2) / 1e6;
      return x2 < 0 ? -res2 : res2;
    }
  }
  _round6Dv.setFloat64(0, Math.abs(x2), true);
  const bits2 = _round6Dv.getBigUint64(0, true);
  const rawExp = Number(bits2 >> 52n & 0x7ffn);
  if (rawExp === 0) return x2 < 0 ? -0 : 0;
  const mant = 1n << 52n | bits2 & 0xfffffffffffffn;
  const shift = BigInt(1069 - rawExp);
  const num = mant * 15625n;
  let k = num >> shift;
  const rem = num & (1n << shift) - 1n;
  const half = 1n << shift - 1n;
  if (rem > half || rem === half && (k & 1n) === 1n) {
    k += 1n;
  }
  const res = Number(k) / 1e6;
  return x2 < 0 ? -res : res;
}
function orderCurveEdges(endsOf, eids) {
  const remaining = new Set(eids);
  const runs = [];
  while (remaining.size > 0) {
    const adj = /* @__PURE__ */ new Map();
    for (const e of remaining) {
      const ends = endsOf(e);
      if (!ends) continue;
      const [a, b] = ends;
      let listA = adj.get(a);
      if (!listA) {
        listA = [];
        adj.set(a, listA);
      }
      listA.push([e, b]);
      let listB = adj.get(b);
      if (!listB) {
        listB = [];
        adj.set(b, listB);
      }
      listB.push([e, a]);
    }
    if (adj.size === 0) break;
    let start;
    for (const [v, neighbors] of adj.entries()) {
      if (neighbors.length === 1) {
        start = v;
        break;
      }
    }
    if (start === void 0) {
      start = adj.keys().next().value;
    }
    const first = adj.get(start)[0];
    const eid = first[0];
    let nxt = first[1];
    remaining.delete(eid);
    const chainEids = [eid];
    const chain = [start, nxt];
    let closed = false;
    while (true) {
      const neighbors = adj.get(nxt);
      const nextOpt = neighbors ? neighbors.find((t) => remaining.has(t[0])) : void 0;
      if (!nextOpt) break;
      const [e2, v2] = nextOpt;
      remaining.delete(e2);
      chainEids.push(e2);
      if (v2 === chain[0]) {
        closed = true;
        break;
      }
      chain.push(v2);
      nxt = v2;
    }
    runs.push({ edgeIds: chainEids, vertexIds: chain, closed });
  }
  return runs;
}
function chainLooseEdges(builder, respectVisibility = false, includeHidden = false) {
  if (builder.edges.size === 0) return [];
  const used = /* @__PURE__ */ new Set();
  for (const face of builder.faces.values()) {
    for (const loop of face.loops) {
      for (const co of loop) {
        used.add(co.edgeId);
      }
    }
  }
  const skipMask = respectVisibility ? NON_DRAWABLE_EDGE_MASK : includeHidden ? 0 : HIDDEN_EDGE;
  const groups = /* @__PURE__ */ new Map();
  const runs = [];
  for (const [eid, [v1, v2]] of builder.edges.entries()) {
    if (used.has(eid)) continue;
    if (v1 === null || v2 === null || v1 === v2) continue;
    if (skipMask !== 0 && ((builder.edgeFlags.get(eid) ?? 0) & skipMask) !== 0) {
      continue;
    }
    const cid = builder.edgeCurves.get(eid);
    if (cid) {
      let grp = groups.get(cid);
      if (!grp) {
        grp = [];
        groups.set(cid, grp);
      }
      grp.push(eid);
    } else {
      runs.push({ edgeIds: [eid], vertexIds: [v1, v2], closed: false });
    }
  }
  const endsOf = (eid) => {
    const a = builder.edges.v1(eid);
    const b = builder.edges.v2(eid);
    if (a === null || a === void 0 || b === null || b === void 0) return void 0;
    return [a, b];
  };
  for (const eids of groups.values()) {
    runs.push(...orderCurveEdges(endsOf, eids));
  }
  return runs;
}
function indexEdgeCurves(builder) {
  const counts2 = /* @__PURE__ */ new Map();
  for (const cid of builder.edgeCurves.values()) {
    if (cid) {
      counts2.set(cid, (counts2.get(cid) ?? 0) + 1);
    }
  }
  return counts2;
}
function resolveExplicitRunLayer(builder, layerIdToName, edgeIds) {
  if (builder.edgeLayers.size === 0) return void 0;
  const counts2 = /* @__PURE__ */ new Map();
  for (const eid of edgeIds) {
    const lid = builder.edgeLayers.get(eid);
    if (lid) counts2.set(lid, (counts2.get(lid) ?? 0) + 1);
  }
  if (counts2.size === 0) return void 0;
  let bestLid = 0;
  let bestCount = -1;
  for (const [lid, count] of counts2.entries()) {
    if (count > bestCount) {
      bestLid = lid;
      bestCount = count;
    }
  }
  return layerIdToName.get(bestLid);
}
function prepareDefinitionCurves(builder, layerIdToName, respectVisibility = false, includeHidden = false) {
  const rawRuns = chainLooseEdges(builder, respectVisibility, includeHidden);
  if (rawRuns.length === 0) return { runs: [] };
  const runs = [];
  for (const run of rawRuns) {
    const localVerts = [];
    let complete = true;
    for (const vk of run.vertexIds) {
      const v = builder.vertices.get(vk);
      if (!v) {
        complete = false;
        break;
      }
      localVerts.push(v);
    }
    if (!complete || localVerts.length < 2) continue;
    runs.push({
      edgeIds: run.edgeIds,
      localVerts,
      closed: run.closed,
      explicitLayer: resolveExplicitRunLayer(builder, layerIdToName, run.edgeIds)
    });
  }
  if (runs.length === 0) return { runs: [] };
  const curveEdgeCounts = builder.arcCurves.size > 0 ? indexEdgeCurves(builder) : void 0;
  return { runs, curveEdgeCounts };
}
function dist3(p, q) {
  const dx = p[0] - q[0];
  const dy = p[1] - q[1];
  const dz = p[2] - q[2];
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}
function solveRunArc(builder, eids, matrix, pts, closed = false, curveEdgeCounts) {
  if (builder.arcCurves.size === 0 || eids.length === 0) return null;
  const cid = builder.edgeCurves.get(eids[0]);
  if (cid === void 0) return null;
  const frame = builder.arcCurves.get(cid);
  if (!frame) return null;
  let curveEdgeCount = 0;
  if (curveEdgeCounts !== void 0) {
    curveEdgeCount = curveEdgeCounts.get(cid) ?? 0;
  } else {
    for (const v of builder.edgeCurves.values()) {
      if (v === cid) curveEdgeCount++;
    }
  }
  if (curveEdgeCount !== eids.length) return null;
  const fm = matrix && matrix.length >= 12 ? foldScale(matrix) : null;
  let mirrored = false;
  if (fm) {
    const det = fm.length === 16 ? fm[0] * (fm[5] * fm[10] - fm[6] * fm[9]) - fm[4] * (fm[1] * fm[10] - fm[2] * fm[9]) + fm[8] * (fm[1] * fm[6] - fm[2] * fm[5]) : fm[0] * (fm[4] * fm[8] - fm[5] * fm[7]) - fm[1] * (fm[3] * fm[8] - fm[5] * fm[6]) + fm[2] * (fm[3] * fm[7] - fm[4] * fm[6]);
    mirrored = det < 0;
  }
  const xfPoint = (p) => {
    if (!fm) {
      return [p[0] * INCHES_TO_M, p[2] * INCHES_TO_M, -p[1] * INCHES_TO_M];
    }
    let q0;
    let q1;
    let q2;
    if (fm.length === 16) {
      q0 = fm[0] * p[0] + fm[4] * p[1] + fm[8] * p[2] + fm[12];
      q1 = fm[1] * p[0] + fm[5] * p[1] + fm[9] * p[2] + fm[13];
      q2 = fm[2] * p[0] + fm[6] * p[1] + fm[10] * p[2] + fm[14];
    } else {
      q0 = fm[0] * p[0] + fm[1] * p[1] + fm[2] * p[2] + fm[9];
      q1 = fm[3] * p[0] + fm[4] * p[1] + fm[5] * p[2] + fm[10];
      q2 = fm[6] * p[0] + fm[7] * p[1] + fm[8] * p[2] + fm[11];
    }
    return [q0 * INCHES_TO_M, q2 * INCHES_TO_M, -q1 * INCHES_TO_M];
  };
  const xfVec = (v) => {
    let x2;
    let y;
    let z;
    if (!fm) {
      [x2, y, z] = v;
    } else if (fm.length === 16) {
      x2 = fm[0] * v[0] + fm[4] * v[1] + fm[8] * v[2];
      y = fm[1] * v[0] + fm[5] * v[1] + fm[9] * v[2];
      z = fm[2] * v[0] + fm[6] * v[1] + fm[10] * v[2];
    } else {
      x2 = fm[0] * v[0] + fm[1] * v[1] + fm[2] * v[2];
      y = fm[3] * v[0] + fm[4] * v[1] + fm[5] * v[2];
      z = fm[6] * v[0] + fm[7] * v[1] + fm[8] * v[2];
    }
    return [x2 * INCHES_TO_M, z * INCHES_TO_M, -y * INCHES_TO_M];
  };
  const c = xfPoint(frame.center);
  const xa = xfVec(frame.xAxis);
  const ya = xfVec(frame.yAxis);
  const na = xfVec(frame.normal);
  const r = Math.sqrt(xa[0] * xa[0] + xa[1] * xa[1] + xa[2] * xa[2]);
  if (r <= 0) return null;
  const nlen = Math.sqrt(na[0] * na[0] + na[1] * na[1] + na[2] * na[2]);
  if (nlen <= 0) return null;
  const nSign = mirrored ? -1 : 1;
  const nh = [
    nSign * na[0] / nlen,
    nSign * na[1] / nlen,
    nSign * na[2] / nlen
  ];
  const cross2 = [
    nh[1] * xa[2] - nh[2] * xa[1],
    nh[2] * xa[0] - nh[0] * xa[2],
    nh[0] * xa[1] - nh[1] * xa[0]
  ];
  if (dist3(cross2, ya) > 1e-6 * r) return null;
  const invR = 1 / r;
  const xh = [xa[0] * invR, xa[1] * invR, xa[2] * invR];
  const yh = [ya[0] * invR, ya[1] * invR, ya[2] * invR];
  const tol = Math.max(1e-5, 1e-6 * r);
  for (const p of pts) {
    if (Math.abs(dist3(p, c) - r) > tol) return null;
  }
  const theta = (p) => {
    const dx = p[0] - c[0];
    const dy = p[1] - c[1];
    const dz = p[2] - c[2];
    return Math.atan2(
      dx * yh[0] + dy * yh[1] + dz * yh[2],
      dx * xh[0] + dy * xh[1] + dz * xh[2]
    );
  };
  const thetas = pts.map(theta);
  const pairs = [];
  for (let i2 = 0; i2 + 1 < thetas.length; i2++) {
    pairs.push([thetas[i2], thetas[i2 + 1]]);
  }
  if (closed && thetas.length > 2) {
    pairs.push([thetas[thetas.length - 1], thetas[0]]);
  }
  const stepLimit = Math.PI * 0.5 * (1 + 1e-9);
  const steps = [];
  let total = 0;
  for (const [a, b] of pairs) {
    let d = b - a;
    while (d > Math.PI) d -= 2 * Math.PI;
    while (d < -Math.PI) d += 2 * Math.PI;
    if (Math.abs(d) > stepLimit) return null;
    if (steps.length > 0 && d > 0 !== steps[0] > 0) return null;
    steps.push(d);
    total += d;
  }
  if (steps.length === 0 || total === 0) return null;
  const at = (t) => {
    const ct = Math.cos(t);
    const st = Math.sin(t);
    return [
      c[0] + ct * xa[0] + st * ya[0],
      c[1] + ct * xa[1] + st * ya[1],
      c[2] + ct * xa[2] + st * ya[2]
    ];
  };
  const t0 = thetas[0];
  if (Math.abs(total) >= 2 * Math.PI - 1e-6 * Math.max(1, Math.abs(total))) {
    return {
      points: [at(t0), at(t0 + total * 0.25), at(t0 + total * 0.5), at(t0 + total * 0.75)],
      segments: [
        [0, 1, 2],
        [2, 3, 0]
      ]
    };
  }
  return {
    points: [at(t0), at(t0 + total * 0.5), at(t0 + total)],
    segments: [[0, 1, 2]]
  };
}
var PAGE_USE_CAMERA = 1;
var PAGE_USE_RENDERING_OPTIONS = 2;
var PAGE_USE_SHADOW_INFO = 4;
var PAGE_USE_AXES = 8;
var PAGE_USE_HIDDEN = 16;
var PAGE_USE_HIDDEN_LAYERS = 32;
var PAGE_USE_SECTION_PLANES = 64;
var PAGE_USE_HIDDEN_GEOMETRY = 128;
var PAGE_USE_HIDDEN_OBJECTS = 256;
function pageCaptureFlags(captureFlags) {
  const flag = (bit) => captureFlags === null ? null : (captureFlags & bit) !== 0;
  const split = captureFlags !== null && (captureFlags & (PAGE_USE_HIDDEN_GEOMETRY | PAGE_USE_HIDDEN_OBJECTS)) !== 0;
  return {
    captureFlags,
    useCamera: flag(PAGE_USE_CAMERA),
    useRenderingOptions: flag(PAGE_USE_RENDERING_OPTIONS),
    useShadowInfo: flag(PAGE_USE_SHADOW_INFO),
    useAxes: flag(PAGE_USE_AXES),
    useHiddenLayers: flag(PAGE_USE_HIDDEN_LAYERS),
    useSectionPlanes: flag(PAGE_USE_SECTION_PLANES),
    useHiddenGeometry: flag(split ? PAGE_USE_HIDDEN_GEOMETRY : PAGE_USE_HIDDEN),
    useHiddenObjects: flag(split ? PAGE_USE_HIDDEN_OBJECTS : PAGE_USE_HIDDEN)
  };
}
var MESH_ORIGIN_THRESHOLD_M = 100;
function roundHalfEven(v) {
  const f = Math.floor(v);
  const diff = v - f;
  let r;
  if (diff < 0.5) r = f;
  else if (diff > 0.5) r = f + 1;
  else r = f % 2 === 0 ? f : f + 1;
  return r === 0 ? 0 : r;
}
function sniffImageMime(data) {
  if (data.length >= 3 && data[0] === 255 && data[1] === 216 && data[2] === 255) {
    return "image/jpeg";
  }
  if (data.length >= 8 && data[0] === 137 && data[1] === 80 && data[2] === 78 && data[3] === 71 && data[4] === 13 && data[5] === 10 && data[6] === 26 && data[7] === 10) {
    return "image/png";
  }
  return null;
}
function invertMatrix3x3(m) {
  const [a, b, c, d, e, f, g, h, i2] = m;
  const det = a * (e * i2 - f * h) - b * (d * i2 - f * g) + c * (d * h - e * g);
  if (Math.abs(det) < 1e-12) {
    return [1, 0, 0, 0, 1, 0, 0, 0, 1];
  }
  const invDet = 1 / det;
  return [
    (e * i2 - f * h) * invDet,
    (c * h - b * i2) * invDet,
    (b * f - c * e) * invDet,
    (f * g - d * i2) * invDet,
    (a * i2 - c * g) * invDet,
    (c * d - a * f) * invDet,
    (d * h - e * g) * invDet,
    (b * g - a * h) * invDet,
    (a * e - b * d) * invDet
  ];
}
var UV_VERTICAL_TOLERANCE = 1e-3;
function faceUvBasis(n) {
  const [nx, ny, nz] = n;
  const cx = -ny;
  const cy = nx;
  const clen2 = Math.sqrt(cx * cx + cy * cy);
  let xr;
  let yr;
  if (clen2 < UV_VERTICAL_TOLERANCE) {
    xr = nz >= 0 ? [1, 0, 0] : [-1, 0, 0];
    yr = [0, 1, 0];
  } else {
    xr = [cx / clen2, cy / clen2, 0];
    yr = [ny * xr[2] - nz * xr[1], nz * xr[0] - nx * xr[2], nx * xr[1] - ny * xr[0]];
  }
  return { xr, yr };
}
function computeFaceUv(p, xr, yr, uvTransform, tileW, tileH) {
  const px = p[0] * xr[0] + p[1] * xr[1] + p[2] * xr[2];
  const py = p[0] * yr[0] + p[1] * yr[1] + p[2] * yr[2];
  if (!uvTransform) {
    return [px / tileW, py / tileH];
  }
  const inv = invertMatrix3x3(uvTransform);
  const u = px * inv[0] + py * inv[3] + inv[6];
  const v = px * inv[1] + py * inv[4] + inv[7];
  let q = px * inv[2] + py * inv[5] + inv[8];
  if (Math.abs(q) < 1e-12) q = 1;
  return [u / q / tileW, v / q / tileH];
}
function buildPagesFromRaw(parsed) {
  return (parsed.pages ?? []).map((pg) => ({
    name: pg.name,
    eye: pg.eye,
    target: pg.target,
    up: pg.up,
    fov: pg.fov,
    parallel: pg.parallel,
    orthoHeight: pg.orthoHeight,
    hiddenLayers: (pg.hiddenLayerIds ?? []).map((id) => parsed.layerIdToName?.get(id)).filter((name) => name !== void 0),
    hiddenEntityIds: [...pg.hiddenEntityIds ?? []],
    selected: Boolean(pg.selected),
    ...pageCaptureFlags(pg.captureFlags ?? null)
  }));
}
function resolveMaterialFromMaps(matId, materialIdToName, materialsMap, materialsByFolder) {
  if (matId === void 0 || matId === null) return void 0;
  const matName = materialIdToName.get(matId);
  if (matName === void 0) return void 0;
  return materialsMap.get(matName) ?? materialsByFolder.get(matName);
}
function quantizeNormal(c) {
  if (!Number.isFinite(c) || Math.abs(c) > 1e12) return 0;
  const scaled = c * 1e6;
  const rounded = Math.round(scaled);
  if (rounded - scaled === 0.5 && Math.abs(rounded) % 2 === 1) {
    return rounded - 1 || 0;
  }
  return rounded || 0;
}
var IDENTITY_UV_TRANSFORM = [1, 0, 0, 0, 1, 0, 0, 0, 1];
function uvTransformsEqual(a, b) {
  if (!a && !b) return true;
  const va = a ?? IDENTITY_UV_TRANSFORM;
  const vb = b ?? IDENTITY_UV_TRANSFORM;
  if (va.length !== vb.length) return false;
  for (let i2 = 0; i2 < va.length; i2++) {
    if (va[i2] !== vb[i2]) return false;
  }
  return true;
}
function unpaintedStyleColors(faceColors, unpaintedFaces = "style") {
  if (unpaintedFaces !== "style" && unpaintedFaces !== "tag") {
    throw new RangeError(
      `unpaintedFaces must be "style" or "tag", not ${JSON.stringify(unpaintedFaces)}`
    );
  }
  if (unpaintedFaces !== "style" || !faceColors) return null;
  const [f, b] = faceColors;
  return [
    { r: f[0], g: f[1], b: f[2] },
    { r: b[0], g: b[1], b: b[2] }
  ];
}
var SMOOTH_EDGE = 16;
function smoothCornerNormals(builder, ctx) {
  const includeHidden = ctx.includeHidden === true;
  const edgeFaces = /* @__PURE__ */ new Map();
  for (const [fId, face] of builder.faces.entries()) {
    if (!includeHidden && face.hidden) continue;
    for (const loop of face.loops) {
      for (const { edgeId } of loop) {
        if (((builder.edgeFlags.get(edgeId) ?? 0) & SMOOTH_EDGE) === 0) continue;
        let faces = edgeFaces.get(edgeId);
        if (!faces) edgeFaces.set(edgeId, faces = []);
        if (!faces.includes(fId)) faces.push(fId);
      }
    }
  }
  if (edgeFaces.size === 0) return null;
  const parent = /* @__PURE__ */ new Map();
  const touch = (key) => {
    if (!parent.has(key)) parent.set(key, key);
    return key;
  };
  const find = (key) => {
    let root = key;
    while (parent.get(root) !== root) root = parent.get(root);
    while (parent.get(key) !== root) {
      const next = parent.get(key);
      parent.set(key, root);
      key = next;
    }
    return root;
  };
  for (const [edgeId, faces] of edgeFaces) {
    if (faces.length !== 2) continue;
    const ends = builder.edges.get(edgeId);
    if (!ends) continue;
    const a = builder.faces.get(faces[0]).normal;
    const b = builder.faces.get(faces[1]).normal;
    if (a[0] * b[0] + a[1] * b[1] + a[2] * b[2] <= 0) continue;
    for (const vId of ends) {
      if (vId === null) continue;
      const left = find(touch(`${vId}:${faces[0]}`));
      const right = find(touch(`${vId}:${faces[1]}`));
      if (left !== right) parent.set(left, right);
    }
  }
  const sums = /* @__PURE__ */ new Map();
  for (const key of parent.keys()) {
    const normal = builder.faces.get(Number(key.slice(key.indexOf(":") + 1))).normal;
    const root = find(key);
    const sum = sums.get(root);
    if (sum) {
      sum[0] += normal[0];
      sum[1] += normal[1];
      sum[2] += normal[2];
    } else {
      sums.set(root, [normal[0], normal[1], normal[2]]);
    }
  }
  return (vId, fId) => {
    const key = `${vId}:${fId}`;
    if (!parent.has(key)) return null;
    const root = find(key);
    const sum = sums.get(root);
    const length = Math.hypot(sum[0], sum[1], sum[2]) || 1;
    return { root, n: [sum[0] / length, sum[1] / length, sum[2] / length] };
  };
}
function buildLocalFaceGroups(builder, ctx) {
  const faceGroups = /* @__PURE__ */ new Map();
  const smoothCorner = smoothCornerNormals(builder, ctx);
  const addSide = (triangles, fn, color, doubleSided, reverse, mat, uvTransform, xr, yr, fId, unpaintedBack = false) => {
    const texIndex = ctx.textureIndexFor(mat?.texture, mat?.name);
    const colorAlpha = color.a !== void 0 ? color.a / 255 : 1;
    const transparency = colorAlpha * (mat?.transparency ?? 1);
    const colorized = Boolean(mat?.colorized) && texIndex !== null;
    const colorizeType = colorized ? mat?.colorizeType ?? 0 : 0;
    const rawAvg = colorized ? mat?.texture?.avgColor : null;
    const avgRgb = rawAvg && rawAvg.length >= 3 ? [rawAvg[0], rawAvg[1], rawAvg[2]] : null;
    const materialName = mat?.name || void 0;
    const avgKey = avgRgb ? `${avgRgb[0]},${avgRgb[1]},${avgRgb[2]}` : "";
    const colorKey = `${color.r},${color.g},${color.b},${doubleSided},${texIndex ?? -1},${transparency},${unpaintedBack ? 1 : 0},${colorized ? 1 : 0},${colorizeType},${avgKey}\0${materialName ?? ""}`;
    let group = faceGroups.get(colorKey);
    if (!group) {
      group = {
        color,
        transparency,
        doubleSided,
        unpaintedBack,
        colorized,
        colorizeType,
        avgRgb,
        materialName,
        textureIndex: texIndex,
        localVerts: [],
        localUvs: [],
        normalsAccum: [],
        localFaces: [],
        backTriangles: [],
        localVMap: /* @__PURE__ */ new Map()
      };
      faceGroups.set(colorKey, group);
    }
    const tex = mat?.texture;
    const tileW = tex && tex.width > 1e-9 ? tex.width : 1;
    const tileH = tex && tex.height > 1e-9 ? tex.height : 1;
    const sideNormal = reverse ? [-fn[0], -fn[1], -fn[2]] : fn;
    const normalKey = `${quantizeNormal(sideNormal[0])},${quantizeNormal(sideNormal[1])},${quantizeNormal(sideNormal[2])}`;
    const faceLocalMap = /* @__PURE__ */ new Map();
    for (const tri of triangles) {
      const triIds = reverse ? [tri[0], tri[2], tri[1]] : tri;
      const faceIndices = [];
      for (const vId of triIds) {
        if (!builder.vertices.has(vId)) continue;
        let idx = faceLocalMap.get(vId);
        if (idx === void 0) {
          const p = builder.vertices.get(vId);
          const [u, v] = computeFaceUv(p, xr, yr, uvTransform, tileW, tileH);
          const smooth = smoothCorner?.(vId, fId) ?? null;
          const normal = smooth ? reverse ? [-smooth.n[0], -smooth.n[1], -smooth.n[2]] : smooth.n : sideNormal;
          const key = smooth ? `${vId},${u},${v},${smooth.root}` : `${vId},${u},${v},${normalKey}`;
          idx = group.localVMap.get(key);
          if (idx === void 0) {
            group.localVerts.push(p);
            group.localUvs.push([u, v]);
            group.normalsAccum.push([normal[0], normal[1], normal[2]]);
            idx = group.localVerts.length - 1;
            group.localVMap.set(key, idx);
          } else {
            const accum = group.normalsAccum[idx];
            accum[0] += normal[0];
            accum[1] += normal[1];
            accum[2] += normal[2];
          }
          faceLocalMap.set(vId, idx);
        }
        faceIndices.push(idx);
      }
      if (faceIndices.length === 3) {
        if (reverse) {
          group.backTriangles.push(group.localFaces.length);
        }
        group.localFaces.push(faceIndices);
      }
    }
  };
  const includeHidden = ctx.includeHidden === true;
  for (const [fId, fData] of builder.faces.entries()) {
    if (!includeHidden && fData.hidden) continue;
    const fallbackColor = ctx.inheritedMaterial?.color ?? ctx.fallbackLayerColor;
    const fallbackBackColor = ctx.inheritedMaterial?.color ?? ctx.fallbackBackColor ?? ctx.fallbackLayerColor;
    const frontMat = ctx.resolveMaterial(fData.materialId) ?? ctx.inheritedMaterial;
    const backMat = ctx.resolveMaterial(fData.backMaterialId) ?? ctx.inheritedMaterial;
    const faceFallback = ctx.faceTagColor && (!frontMat || !backMat) ? ctx.faceTagColor(fData.layerId) : null;
    const frontColor = frontMat?.color ?? faceFallback ?? fallbackColor;
    const backColor = backMat?.color ?? faceFallback ?? fallbackBackColor;
    const loops = [];
    for (const loop of fData.loops) {
      const loopVerts = reconstructLoopVertices(loop, builder.edges);
      if (loopVerts.length > 0) {
        loops.push(loopVerts);
      }
    }
    if (loops.length === 0) continue;
    let triangles;
    try {
      triangles = triangulateFace3D(builder.vertices, loops, fData.normal);
    } catch (e) {
      throw new SkpParseError(`Failed to triangulate face: ${e.message}`, {
        stage: "build_scene",
        definitionId: ctx.definitionId,
        cause: e
      });
    }
    const fn = fData.normal;
    const { xr, yr } = faceUvBasis(fn);
    const uvTransform = fData.uvTransform;
    const uvTransformBack = fData.uvTransformBack;
    let sameSide = !frontMat && !backMat ? frontColor.r === backColor.r && frontColor.g === backColor.g && frontColor.b === backColor.b : frontMat === backMat;
    if (sameSide && frontMat?.texture && !uvTransformsEqual(uvTransform, uvTransformBack)) {
      sameSide = false;
    }
    if (sameSide || ctx.frontSideOnly) {
      addSide(triangles, fn, frontColor, true, false, frontMat, uvTransform, xr, yr, fId);
    } else {
      addSide(triangles, fn, frontColor, false, false, frontMat, uvTransform, xr, yr, fId);
      addSide(
        triangles,
        fn,
        backColor,
        false,
        true,
        backMat,
        uvTransformBack,
        xr,
        yr,
        fId,
        !frontMat && !backMat
      );
    }
  }
  return faceGroups;
}
var ORIGINAL_IMAGE_MIME = {
  TIFF: "image/tiff",
  GIF: "image/gif",
  BMP: "image/bmp",
  TGA: "image/x-tga",
  WebP: "image/webp",
  PSD: "image/vnd.adobe.photoshop",
  DDS: "image/vnd.ms-dds",
  "JPEG 2000": "image/jp2"
};
function asciiStartsWith(data, offset, text) {
  if (offset + text.length > data.length) return false;
  for (let i2 = 0; i2 < text.length; i2++) {
    if (data[offset + i2] !== text.charCodeAt(i2)) return false;
  }
  return true;
}
function describeImageFormat(data, filename = "") {
  if (data.length >= 4 && (data[0] === 73 && data[1] === 73 && data[2] === 42 && data[3] === 0 || data[0] === 77 && data[1] === 77 && data[2] === 0 && data[3] === 42)) {
    return "TIFF";
  }
  if (asciiStartsWith(data, 0, "BM")) return "BMP";
  if (asciiStartsWith(data, 0, "GIF87a") || asciiStartsWith(data, 0, "GIF89a")) return "GIF";
  if (asciiStartsWith(data, 0, "RIFF") && asciiStartsWith(data, 8, "WEBP")) return "WebP";
  if (asciiStartsWith(data, 0, "8BPS")) return "PSD";
  if (asciiStartsWith(data, 0, "DDS ")) return "DDS";
  if (data.length >= 8 && data[0] === 0 && data[1] === 0 && data[2] === 0 && data[3] === 12 && asciiStartsWith(data, 4, "jP  ")) {
    return "JPEG 2000";
  }
  const tailStart = Math.max(0, data.length - 26);
  for (let i2 = tailStart; i2 + 16 <= data.length; i2++) {
    if (asciiStartsWith(data, i2, "TRUEVISION-XFILE")) return "TGA";
  }
  const base = filename.replace(/\\/g, "/").split("/").pop() ?? "";
  const dot = base.lastIndexOf(".");
  const ext = dot >= 0 ? base.slice(dot + 1) : "";
  return ext.length > 0 && ext.length <= 5 ? ext.toUpperCase() : "an unrecognized format";
}
function originalImageMime(data) {
  return ORIGINAL_IMAGE_MIME[describeImageFormat(data)] ?? null;
}
function warnSkippedTexture(options, warned, materialName, tex, data) {
  const filename = tex.filename ?? "";
  const fmt = describeImageFormat(data, filename);
  const warnKey = `${materialName ?? ""}\0${fmt}`;
  if (warned.has(warnKey)) return;
  warned.add(warnKey);
  const base = filename.replace(/\\/g, "/").split("/").pop() ?? "";
  const keepable = originalImageMime(data) !== null;
  const label = materialName ? `'${materialName}'` : "'(unnamed)'";
  const suffix = base ? ` (${base})` : "";
  const hint = keepable ? " (pass originalTextures: true to keep it in its own format)" : "";
  emitLog(
    options,
    "warn",
    `Texture of material ${label}${suffix} is ${fmt}, which a scene cannot carry (only PNG and JPEG): the material is built without its texture${hint}`
  );
}
function fnv1a32(data) {
  let h = 2166136261;
  for (let i2 = 0; i2 < data.length; i2++) {
    h ^= data[i2];
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function bytesEqual(a, b) {
  if (a.length !== b.length) return false;
  for (let i2 = 0; i2 < a.length; i2++) {
    if (a[i2] !== b[i2]) return false;
  }
  return true;
}
function createTextureIndexFor(textures, options) {
  const indexByObject = /* @__PURE__ */ new WeakMap();
  const buckets = /* @__PURE__ */ new Map();
  const skippedTextures = /* @__PURE__ */ new Set();
  return function textureIndexFor(tex, materialName) {
    if (!tex || !tex.data || tex.data.length === 0) return null;
    const data = tex.data;
    const cached = indexByObject.get(data);
    if (cached !== void 0) return cached;
    let mimeType = sniffImageMime(data);
    if (mimeType === null && options?.originalTextures) {
      mimeType = originalImageMime(data);
    }
    if (mimeType === null) {
      warnSkippedTexture(options, skippedTextures, materialName, tex, data);
      return null;
    }
    const hash = fnv1a32(data);
    let bucket = buckets.get(hash);
    if (bucket) {
      for (const cand of bucket) {
        if (bytesEqual(textures[cand].data, data)) {
          indexByObject.set(data, cand);
          return cand;
        }
      }
    } else {
      bucket = [];
      buckets.set(hash, bucket);
    }
    const idx = textures.length;
    textures.push({ data, mimeType, filename: tex.filename });
    bucket.push(idx);
    indexByObject.set(data, idx);
    return idx;
  };
}
function createByteContentKeyer() {
  const idByObject = /* @__PURE__ */ new WeakMap();
  const buckets = /* @__PURE__ */ new Map();
  const seen = [];
  return (data) => {
    const cached = idByObject.get(data);
    if (cached !== void 0) return cached;
    const hash = fnv1a32(data);
    let bucket = buckets.get(hash);
    if (bucket) {
      for (const cand of bucket) {
        if (bytesEqual(seen[cand], data)) {
          idByObject.set(data, cand);
          return cand;
        }
      }
    } else {
      bucket = [];
      buckets.set(hash, bucket);
    }
    const id = seen.length;
    seen.push(data);
    bucket.push(id);
    idByObject.set(data, id);
    return id;
  };
}
var MAX_COLORIZE_BLOCK_PIXELS = 262144;
var MAX_DECODE_TEXTURE_PIXELS = 33554432;
var MAX_DECODE_TEXTURE_PIXELS_BIG = 33554432n;
var PNG_SIG = [137, 80, 78, 71, 13, 10, 26, 10];
var CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i2 = 0; i2 < 256; i2++) {
    let c = i2;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) !== 0 ? 3988292384 ^ c >>> 1 : c >>> 1;
    }
    table[i2] = c >>> 0;
  }
  return table;
})();
function crc32(buf, start, len) {
  let c = 4294967295;
  const end = start + len;
  for (let i2 = start; i2 < end; i2++) {
    c = CRC32_TABLE[(c ^ buf[i2]) & 255] ^ c >>> 8;
  }
  return (c ^ 4294967295) >>> 0;
}
function readU32BE(buf, off) {
  return (buf[off] << 24 | buf[off + 1] << 16 | buf[off + 2] << 8 | buf[off + 3]) >>> 0;
}
function writeU32BE(buf, off, val) {
  buf[off] = val >>> 24 & 255;
  buf[off + 1] = val >>> 16 & 255;
  buf[off + 2] = val >>> 8 & 255;
  buf[off + 3] = val & 255;
}
function paethPredictor(a, b, c) {
  const p = a + b - c;
  const pa = Math.abs(p - a);
  const pb = Math.abs(p - b);
  const pc = Math.abs(p - c);
  return pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
}
function stripJpegExifApp1(input) {
  const data = toUint8ArrayView(input);
  const n = data.length;
  if (n < 4 || data[0] !== 255 || data[1] !== 216) return data;
  const dropRanges = [];
  let pos = 2;
  while (pos < n) {
    if (data[pos] !== 255) break;
    const markerStart = pos;
    while (pos < n && data[pos] === 255) pos++;
    if (pos >= n) break;
    const marker = data[pos++];
    if (marker === 0 || marker === 217) break;
    if (marker === 1 || marker >= 208 && marker <= 216) continue;
    if (pos + 2 > n) break;
    const segLen = data[pos] << 8 | data[pos + 1];
    if (segLen < 2 || pos + segLen > n) break;
    const segEnd = pos + segLen;
    if (marker === 218) break;
    if (marker === 225) {
      dropRanges.push([markerStart, segEnd]);
    }
    pos = segEnd;
  }
  if (dropRanges.length === 0) return data;
  let dropped = 0;
  for (const [s, e] of dropRanges) dropped += e - s;
  const out = new Uint8Array(n - dropped);
  let cursor = 0;
  let dst = 0;
  for (const [start, end] of dropRanges) {
    if (start > cursor) {
      const slice = data.subarray(cursor, start);
      out.set(slice, dst);
      dst += slice.length;
    }
    cursor = end;
  }
  if (cursor < n) {
    out.set(data.subarray(cursor), dst);
  }
  return out;
}
function readJpegDimensions(input) {
  const data = toUint8ArrayView(input);
  const n = data.length;
  if (n < 4 || data[0] !== 255 || data[1] !== 216) return null;
  let pos = 2;
  while (pos < n) {
    if (data[pos] !== 255) break;
    while (pos < n && data[pos] === 255) pos++;
    if (pos >= n) break;
    const marker = data[pos++];
    if (marker === 0 || marker === 217 || marker === 218) break;
    if (marker === 1 || marker >= 208 && marker <= 216) continue;
    if (pos + 2 > n) break;
    const segLen = data[pos] << 8 | data[pos + 1];
    if (segLen < 2 || pos + segLen > n) break;
    if (marker >= 192 && marker <= 207 && marker !== 196 && marker !== 200 && marker !== 204) {
      if (segLen < 7) return null;
      const height = data[pos + 3] << 8 | data[pos + 4];
      const width = data[pos + 5] << 8 | data[pos + 6];
      return { width, height };
    }
    pos += segLen;
  }
  return null;
}
function checkPixelLimit(width, height) {
  if (width <= 0 || height <= 0) {
    throw new Error(`invalid image dimensions ${width}x${height}`);
  }
  const totalPixels = BigInt(width) * BigInt(height);
  if (totalPixels > MAX_DECODE_TEXTURE_PIXELS_BIG) {
    throw new Error(
      `image dimensions ${width}x${height} (${totalPixels.toString()} pixels) exceed maximum of ${MAX_DECODE_TEXTURE_PIXELS} pixels`
    );
  }
}
var ADAM7_PASSES = [
  [0, 8, 0, 8],
  [4, 8, 0, 8],
  [0, 4, 4, 8],
  [2, 4, 0, 4],
  [0, 2, 2, 4],
  [1, 2, 0, 2],
  [0, 1, 1, 2]
];
function decodePngRgba(input) {
  const data = toUint8ArrayView(input);
  if (data.length < 33) throw new Error("truncated PNG header");
  for (let i2 = 0; i2 < 8; i2++) {
    if (data[i2] !== PNG_SIG[i2]) throw new Error("invalid PNG signature");
  }
  let width = 0;
  let height = 0;
  let bitDepth = 0;
  let colorType = 0;
  let interlace = 0;
  let channels = 0;
  let seenIhdr = false;
  let palette = null;
  let trns = null;
  const idatParts = [];
  let totalIdatLen = 0;
  let pos = 8;
  while (pos + 8 <= data.length) {
    const len = readU32BE(data, pos);
    const type = readU32BE(data, pos + 4);
    if (len > data.length - pos - 12) {
      throw new Error("truncated PNG chunk");
    }
    const payloadStart = pos + 8;
    const payloadEnd = payloadStart + len;
    if (!seenIhdr) {
      if (type !== 1229472850 || len !== 13) {
        throw new Error("missing or invalid PNG IHDR chunk");
      }
      width = readU32BE(data, payloadStart);
      height = readU32BE(data, payloadStart + 4);
      checkPixelLimit(width, height);
      bitDepth = data[payloadStart + 8];
      colorType = data[payloadStart + 9];
      const compMethod = data[payloadStart + 10];
      const filterMethod = data[payloadStart + 11];
      interlace = data[payloadStart + 12];
      if (compMethod !== 0 || filterMethod !== 0 || interlace !== 0 && interlace !== 1) {
        throw new Error("unsupported PNG compression/filter/interlace mode");
      }
      if (colorType === 0) {
        if (bitDepth !== 1 && bitDepth !== 2 && bitDepth !== 4 && bitDepth !== 8 && bitDepth !== 16) {
          throw new Error(`unsupported greyscale PNG bit depth ${bitDepth}`);
        }
        channels = 1;
      } else if (colorType === 2) {
        if (bitDepth !== 8 && bitDepth !== 16) {
          throw new Error(`unsupported RGB PNG bit depth ${bitDepth}`);
        }
        channels = 3;
      } else if (colorType === 3) {
        if (bitDepth !== 1 && bitDepth !== 2 && bitDepth !== 4 && bitDepth !== 8) {
          throw new Error(`unsupported indexed PNG bit depth ${bitDepth}`);
        }
        channels = 1;
      } else if (colorType === 4) {
        if (bitDepth !== 8 && bitDepth !== 16) {
          throw new Error(`unsupported grey+alpha PNG bit depth ${bitDepth}`);
        }
        channels = 2;
      } else if (colorType === 6) {
        if (bitDepth !== 8 && bitDepth !== 16) {
          throw new Error(`unsupported RGBA PNG bit depth ${bitDepth}`);
        }
        channels = 4;
      } else {
        throw new Error(`unsupported PNG color type ${colorType}`);
      }
      seenIhdr = true;
    } else if (type === 1347179589) {
      if (len < 3 || len > 768 || len % 3 !== 0) {
        throw new Error("invalid PNG PLTE chunk");
      }
      palette = data.subarray(payloadStart, payloadEnd);
    } else if (type === 1951551059) {
      trns = data.subarray(payloadStart, payloadEnd);
    } else if (type === 1229209940) {
      if (len > 0) {
        idatParts.push(data.subarray(payloadStart, payloadEnd));
        totalIdatLen += len;
      }
    } else if (type === 1229278788) {
      break;
    }
    pos = payloadEnd + 4;
  }
  if (!seenIhdr || totalIdatLen === 0) {
    throw new Error("PNG contains no IDAT image data");
  }
  if (colorType === 3 && !palette) {
    throw new Error("indexed PNG missing PLTE chunk");
  }
  const passSpecs = [];
  let expectedRawBytes = 0;
  if (interlace === 0) {
    const rowBytes = Math.floor((width * channels * bitDepth + 7) / 8);
    expectedRawBytes = height * (1 + rowBytes);
    passSpecs.push([0, 1, 0, 1, width, height]);
  } else {
    for (const [x0, dx, y0, dy] of ADAM7_PASSES) {
      const pw = width > x0 ? Math.floor((width - x0 + dx - 1) / dx) : 0;
      const ph = height > y0 ? Math.floor((height - y0 + dy - 1) / dy) : 0;
      if (pw > 0 && ph > 0) {
        const rowBytes = Math.floor((pw * channels * bitDepth + 7) / 8);
        expectedRawBytes += ph * (1 + rowBytes);
        passSpecs.push([x0, dx, y0, dy, pw, ph]);
      }
    }
  }
  let idat;
  if (idatParts.length === 1) {
    idat = idatParts[0];
  } else {
    idat = new Uint8Array(totalIdatLen);
    let off = 0;
    for (const part of idatParts) {
      idat.set(part, off);
      off += part.length;
    }
  }
  const inflated = unzlibSync(idat, { out: new Uint8Array(expectedRawBytes) });
  if (inflated.length < expectedRawBytes) {
    throw new Error("truncated PNG IDAT deflate stream");
  }
  const rgba = new Uint8Array(width * height * 4);
  const bpp = Math.max(1, channels * bitDepth + 7 >> 3);
  const hasGreyTrns = colorType === 0 && trns !== null && trns.length >= 2;
  const greyTrnsVal = hasGreyTrns ? (trns[0] << 8 | trns[1]) & (bitDepth === 16 ? 65535 : (1 << bitDepth) - 1) : -1;
  const hasRgbTrns = colorType === 2 && trns !== null && trns.length >= 6;
  const rgbTrnsR = hasRgbTrns ? (trns[0] << 8 | trns[1]) & (bitDepth === 16 ? 65535 : 255) : -1;
  const rgbTrnsG = hasRgbTrns ? (trns[2] << 8 | trns[3]) & (bitDepth === 16 ? 65535 : 255) : -1;
  const rgbTrnsB = hasRgbTrns ? (trns[4] << 8 | trns[5]) & (bitDepth === 16 ? 65535 : 255) : -1;
  const palEntries = palette ? palette.length / 3 : 0;
  let rawCursor = 0;
  for (const [x0, dx, y0, dy, pw, ph] of passSpecs) {
    const rowBytes = Math.floor((pw * channels * bitDepth + 7) / 8);
    let prevRow = new Uint8Array(rowBytes);
    let currRow = new Uint8Array(rowBytes);
    for (let py = 0; py < ph; py++) {
      const filterType = inflated[rawCursor++];
      const srcBase = rawCursor;
      rawCursor += rowBytes;
      if (filterType === 0) {
        currRow.set(inflated.subarray(srcBase, srcBase + rowBytes));
      } else if (filterType === 1) {
        for (let i2 = 0; i2 < rowBytes; i2++) {
          const left = i2 >= bpp ? currRow[i2 - bpp] : 0;
          currRow[i2] = inflated[srcBase + i2] + left & 255;
        }
      } else if (filterType === 2) {
        for (let i2 = 0; i2 < rowBytes; i2++) {
          currRow[i2] = inflated[srcBase + i2] + prevRow[i2] & 255;
        }
      } else if (filterType === 3) {
        for (let i2 = 0; i2 < rowBytes; i2++) {
          const left = i2 >= bpp ? currRow[i2 - bpp] : 0;
          currRow[i2] = inflated[srcBase + i2] + (left + prevRow[i2] >>> 1) & 255;
        }
      } else if (filterType === 4) {
        for (let i2 = 0; i2 < rowBytes; i2++) {
          const left = i2 >= bpp ? currRow[i2 - bpp] : 0;
          const upLeft = i2 >= bpp ? prevRow[i2 - bpp] : 0;
          currRow[i2] = inflated[srcBase + i2] + paethPredictor(left, prevRow[i2], upLeft) & 255;
        }
      } else {
        throw new Error(`invalid PNG filter type ${filterType}`);
      }
      const dstY = y0 + py * dy;
      if (interlace === 0 && bitDepth === 8 && colorType === 6) {
        rgba.set(currRow, dstY * width * 4);
      } else if (interlace === 0 && bitDepth === 8 && colorType === 2 && !hasRgbTrns) {
        let sOff = 0;
        let dOff = dstY * width * 4;
        for (let px = 0; px < pw; px++) {
          rgba[dOff] = currRow[sOff];
          rgba[dOff + 1] = currRow[sOff + 1];
          rgba[dOff + 2] = currRow[sOff + 2];
          rgba[dOff + 3] = 255;
          sOff += 3;
          dOff += 4;
        }
      } else {
        for (let px = 0; px < pw; px++) {
          const dstIdx = (dstY * width + (x0 + px * dx)) * 4;
          if (colorType === 6) {
            if (bitDepth === 8) {
              const s = px * 4;
              rgba[dstIdx] = currRow[s];
              rgba[dstIdx + 1] = currRow[s + 1];
              rgba[dstIdx + 2] = currRow[s + 2];
              rgba[dstIdx + 3] = currRow[s + 3];
            } else {
              const s = px * 8;
              rgba[dstIdx] = (currRow[s] << 8 | currRow[s + 1]) * 255 + 32895 >>> 16;
              rgba[dstIdx + 1] = (currRow[s + 2] << 8 | currRow[s + 3]) * 255 + 32895 >>> 16;
              rgba[dstIdx + 2] = (currRow[s + 4] << 8 | currRow[s + 5]) * 255 + 32895 >>> 16;
              rgba[dstIdx + 3] = (currRow[s + 6] << 8 | currRow[s + 7]) * 255 + 32895 >>> 16;
            }
          } else if (colorType === 2) {
            if (bitDepth === 8) {
              const s = px * 3;
              const r = currRow[s];
              const g = currRow[s + 1];
              const b = currRow[s + 2];
              rgba[dstIdx] = r;
              rgba[dstIdx + 1] = g;
              rgba[dstIdx + 2] = b;
              rgba[dstIdx + 3] = hasRgbTrns && r === rgbTrnsR && g === rgbTrnsG && b === rgbTrnsB ? 0 : 255;
            } else {
              const s = px * 6;
              const r16 = currRow[s] << 8 | currRow[s + 1];
              const g16 = currRow[s + 2] << 8 | currRow[s + 3];
              const b16 = currRow[s + 4] << 8 | currRow[s + 5];
              rgba[dstIdx] = r16 * 255 + 32895 >>> 16;
              rgba[dstIdx + 1] = g16 * 255 + 32895 >>> 16;
              rgba[dstIdx + 2] = b16 * 255 + 32895 >>> 16;
              rgba[dstIdx + 3] = hasRgbTrns && r16 === rgbTrnsR && g16 === rgbTrnsG && b16 === rgbTrnsB ? 0 : 255;
            }
          } else if (colorType === 4) {
            if (bitDepth === 8) {
              const g = currRow[px * 2];
              rgba[dstIdx] = g;
              rgba[dstIdx + 1] = g;
              rgba[dstIdx + 2] = g;
              rgba[dstIdx + 3] = currRow[px * 2 + 1];
            } else {
              const s = px * 4;
              const g = (currRow[s] << 8 | currRow[s + 1]) * 255 + 32895 >>> 16;
              rgba[dstIdx] = g;
              rgba[dstIdx + 1] = g;
              rgba[dstIdx + 2] = g;
              rgba[dstIdx + 3] = (currRow[s + 2] << 8 | currRow[s + 3]) * 255 + 32895 >>> 16;
            }
          } else if (colorType === 0) {
            if (bitDepth === 8) {
              const g = currRow[px];
              rgba[dstIdx] = g;
              rgba[dstIdx + 1] = g;
              rgba[dstIdx + 2] = g;
              rgba[dstIdx + 3] = hasGreyTrns && g === greyTrnsVal ? 0 : 255;
            } else if (bitDepth === 16) {
              const g16 = currRow[px * 2] << 8 | currRow[px * 2 + 1];
              const g = g16 * 255 + 32895 >>> 16;
              rgba[dstIdx] = g;
              rgba[dstIdx + 1] = g;
              rgba[dstIdx + 2] = g;
              rgba[dstIdx + 3] = hasGreyTrns && g16 === greyTrnsVal ? 0 : 255;
            } else {
              const bitPos = px * bitDepth;
              const byteIdx = bitPos >>> 3;
              const shift = 8 - bitDepth - (bitPos & 7);
              const mask = (1 << bitDepth) - 1;
              const sample = currRow[byteIdx] >>> shift & mask;
              const g = Math.round(sample * 255 / mask);
              rgba[dstIdx] = g;
              rgba[dstIdx + 1] = g;
              rgba[dstIdx + 2] = g;
              rgba[dstIdx + 3] = hasGreyTrns && sample === greyTrnsVal ? 0 : 255;
            }
          } else {
            let idx;
            if (bitDepth === 8) {
              idx = currRow[px];
            } else {
              const bitPos = px * bitDepth;
              const byteIdx = bitPos >>> 3;
              const shift = 8 - bitDepth - (bitPos & 7);
              idx = currRow[byteIdx] >>> shift & (1 << bitDepth) - 1;
            }
            if (idx >= palEntries) {
              throw new Error(`PNG palette index ${idx} out of range (${palEntries})`);
            }
            rgba[dstIdx] = palette[idx * 3];
            rgba[dstIdx + 1] = palette[idx * 3 + 1];
            rgba[dstIdx + 2] = palette[idx * 3 + 2];
            rgba[dstIdx + 3] = trns && idx < trns.length ? trns[idx] : 255;
          }
        }
      }
      const tmp = prevRow;
      prevRow = currRow;
      currRow = tmp;
    }
  }
  return { width, height, rgba };
}
function writePngChunk(out, offset, typeAscii, payload) {
  const len = payload.length;
  writeU32BE(out, offset, len);
  const crcStart = offset + 4;
  out[crcStart] = typeAscii.charCodeAt(0);
  out[crcStart + 1] = typeAscii.charCodeAt(1);
  out[crcStart + 2] = typeAscii.charCodeAt(2);
  out[crcStart + 3] = typeAscii.charCodeAt(3);
  if (len > 0) {
    out.set(payload, crcStart + 4);
  }
  const c = crc32(out, crcStart, 4 + len);
  writeU32BE(out, crcStart + 4 + len, c);
  return crcStart + 8 + len;
}
function encodePngU8(pixels, width, height, channels) {
  if (width <= 0 || height <= 0 || channels !== 3 && channels !== 4) {
    throw new Error("encodePngU8 requires positive dimensions and 3 or 4 channels");
  }
  const rowBytes = width * channels;
  const rawScanlines = new Uint8Array(height * (1 + rowBytes));
  const cand = new Uint8Array(rowBytes);
  const bpp = channels;
  for (let y = 0; y < height; y++) {
    const rowOff = y * rowBytes;
    const prevOff = (y - 1) * rowBytes;
    const dstScanOff = y * (1 + rowBytes);
    let bestFilter = 0;
    let bestScore = Infinity;
    for (let f = 0; f < 5; f++) {
      if (y === 0 && f === 2) continue;
      let score = 0;
      if (f === 0) {
        for (let i2 = 0; i2 < rowBytes; i2++) {
          const v = pixels[rowOff + i2];
          cand[i2] = v;
          score += v < 128 ? v : 256 - v;
        }
      } else if (f === 1) {
        for (let i2 = 0; i2 < rowBytes; i2++) {
          const left = i2 >= bpp ? pixels[rowOff + i2 - bpp] : 0;
          const v = pixels[rowOff + i2] - left & 255;
          cand[i2] = v;
          score += v < 128 ? v : 256 - v;
        }
      } else if (f === 2) {
        for (let i2 = 0; i2 < rowBytes; i2++) {
          const v = pixels[rowOff + i2] - pixels[prevOff + i2] & 255;
          cand[i2] = v;
          score += v < 128 ? v : 256 - v;
        }
      } else if (f === 3) {
        for (let i2 = 0; i2 < rowBytes; i2++) {
          const left = i2 >= bpp ? pixels[rowOff + i2 - bpp] : 0;
          const up = y > 0 ? pixels[prevOff + i2] : 0;
          const v = pixels[rowOff + i2] - (left + up >>> 1) & 255;
          cand[i2] = v;
          score += v < 128 ? v : 256 - v;
        }
      } else {
        for (let i2 = 0; i2 < rowBytes; i2++) {
          const left = i2 >= bpp ? pixels[rowOff + i2 - bpp] : 0;
          const up = y > 0 ? pixels[prevOff + i2] : 0;
          const upLeft = y > 0 && i2 >= bpp ? pixels[prevOff + i2 - bpp] : 0;
          const v = pixels[rowOff + i2] - paethPredictor(left, up, upLeft) & 255;
          cand[i2] = v;
          score += v < 128 ? v : 256 - v;
        }
      }
      if (score < bestScore) {
        bestScore = score;
        bestFilter = f;
        rawScanlines[dstScanOff] = f;
        rawScanlines.set(cand, dstScanOff + 1);
      }
    }
    void bestFilter;
  }
  const compressed = zlibSync(rawScanlines, { level: 6 });
  const ihdr = new Uint8Array(13);
  writeU32BE(ihdr, 0, width);
  writeU32BE(ihdr, 4, height);
  ihdr[8] = 8;
  ihdr[9] = channels === 4 ? 6 : 2;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;
  const out = new Uint8Array(8 + 25 + 12 + compressed.length + 12);
  out.set(PNG_SIG, 0);
  let cursor = 8;
  cursor = writePngChunk(out, cursor, "IHDR", ihdr);
  cursor = writePngChunk(out, cursor, "IDAT", compressed);
  writePngChunk(out, cursor, "IEND", new Uint8Array(0));
  return out;
}
function rgbToHlsF64(r, g, b) {
  const maxc = Math.max(r, g, b);
  const minc = Math.min(r, g, b);
  const sumc = maxc + minc;
  const rangec = maxc - minc;
  const l = sumc / 2;
  if (minc === maxc) return [0, l, 0];
  const s = l <= 0.5 ? rangec / sumc : rangec / (2 - maxc - minc);
  const rc = (maxc - r) / rangec;
  const gc = (maxc - g) / rangec;
  const bc = (maxc - b) / rangec;
  let h;
  if (r === maxc) {
    h = bc - gc;
  } else if (g === maxc) {
    h = 2 + rc - bc;
  } else {
    h = 4 + gc - rc;
  }
  h = h / 6 % 1;
  if (h < 0) h += 1;
  return [h, l, s];
}
function colorizePixelsImpl(rgba, dst, width, height, targetRgb, colorizeType, keepAlpha, maxBlockPixels = MAX_COLORIZE_BLOCK_PIXELS, avgRgb) {
  if (width <= 0 || height <= 0) return;
  const nPx = width * height;
  const outChannels = keepAlpha ? 4 : 3;
  let avgR;
  let avgG;
  let avgB;
  if (avgRgb && avgRgb.length >= 3) {
    avgR = avgRgb[0] / 255;
    avgG = avgRgb[1] / 255;
    avgB = avgRgb[2] / 255;
  } else {
    let sumR = 0;
    let sumG = 0;
    let sumB = 0;
    for (let i2 = 0; i2 < nPx; i2++) {
      const p4 = i2 * 4;
      sumR += rgba[p4];
      sumG += rgba[p4 + 1];
      sumB += rgba[p4 + 2];
    }
    avgR = Math.floor(sumR / nPx) / 255;
    avgG = Math.floor(sumG / nPx) / 255;
    avgB = Math.floor(sumB / nPx) / 255;
  }
  const [avgH, avgL, avgS] = rgbToHlsF64(avgR, avgG, avgB);
  const [tgtH, tgtL, tgtS] = rgbToHlsF64(
    targetRgb[0] / 255,
    targetRgb[1] / 255,
    targetRgb[2] / 255
  );
  const fr = Math.fround;
  const isShift = (colorizeType | 0) === 0;
  const deltaH = fr(tgtH - avgH);
  const deltaL = fr(tgtL - avgL);
  const deltaS = fr(tgtS === 0 && avgS > 0 ? -1 : tgtS - avgS);
  const tgtHF = fr(tgtH);
  const ONE_SIXTH = fr(1 / 6);
  const ONE_THIRD = fr(1 / 3);
  const NEG_ONE_THIRD = fr(-1 / 3);
  const HALF = fr(0.5);
  const ONE = fr(1);
  const TWO = fr(2);
  const FOUR = fr(4);
  const SIX = fr(6);
  const MIN_L = fr(0.01);
  const UNDEF_H = fr(-1 / 360);
  const EPS = fr(1e-6);
  const SCALE_255 = fr(255);
  const ZERO = fr(0);
  const OFFSETS = [ONE_THIRD, ZERO, NEG_ONE_THIRD];
  const effBlock = Math.max(1, Math.floor(maxBlockPixels));
  const blockRows = Math.min(height, Math.max(1, Math.floor(effBlock / width)));
  for (let y0 = 0; y0 < height; y0 += blockRows) {
    const y1 = Math.min(height, y0 + blockRows);
    const pStart = y0 * width;
    const pEnd = y1 * width;
    for (let p = pStart; p < pEnd; p++) {
      const p4 = p * 4;
      const srcR = rgba[p4];
      const srcG = rgba[p4 + 1];
      const srcB = rgba[p4 + 2];
      const srcA = rgba[p4 + 3];
      const r = fr(srcR / SCALE_255);
      const g = fr(srcG / SCALE_255);
      const b = fr(srcB / SCALE_255);
      const cm = Math.max(r, g, b);
      const cn = Math.min(r, g, b);
      const rg = fr(cm - cn);
      const sum = fr(cm + cn);
      let lt = fr(sum * HALF);
      const nz = rg > EPS;
      let st = ZERO;
      if (nz) {
        const denom = lt <= HALF ? sum : fr(TWO - sum);
        st = fr(rg / denom);
      }
      let nh = tgtHF;
      if (isShift) {
        if (!nz) {
          nh = UNDEF_H;
        } else {
          if (r === cm) {
            nh = fr(fr(g - b) / rg);
          } else if (g === cm) {
            nh = fr(fr(fr(b - r) / rg) + TWO);
          } else {
            nh = fr(fr(fr(r - g) / rg) + FOUR);
          }
          nh = fr(nh * ONE_SIXTH);
          nh = fr(nh - fr(Math.floor(nh)));
        }
        nh = fr(nh + deltaH);
        nh = fr(nh - fr(Math.floor(nh)));
      }
      lt = fr(lt + deltaL);
      if (lt < MIN_L) lt = MIN_L;
      else if (lt > ONE) lt = ONE;
      st = fr(st + deltaS);
      if (st < ZERO) st = ZERO;
      else if (st > ONE) st = ONE;
      const m2 = lt > HALF ? fr(lt + fr(st * fr(ONE - lt))) : fr(lt + fr(lt * st));
      const m1 = fr(fr(lt * TWO) - m2);
      const span = fr(m2 - m1);
      const achromatic = st <= EPS;
      const outOff = p * outChannels;
      for (let ch = 0; ch < 3; ch++) {
        let t1 = nh;
        const off = OFFSETS[ch];
        if (off !== ZERO) {
          t1 = fr(t1 + off);
          t1 = fr(t1 - fr(Math.floor(t1)));
        }
        t1 = fr(fr(t1 * SIX) - TWO);
        t1 = fr(TWO - Math.abs(t1));
        if (t1 < ZERO) t1 = ZERO;
        else if (t1 > ONE) t1 = ONE;
        let val = lt;
        if (!achromatic) {
          val = t1 === ONE ? m2 : fr(fr(t1 * span) + m1);
        }
        val = fr(val * SCALE_255);
        if (val < ZERO) val = ZERO;
        else if (val > SCALE_255) val = SCALE_255;
        dst[outOff + ch] = val | 0;
      }
      if (keepAlpha) {
        dst[outOff + 3] = srcA;
      }
    }
  }
}
function colorizeImageU8(rgba, width, height, targetRgb, colorizeType, keepAlpha = true, maxBlockPixels = MAX_COLORIZE_BLOCK_PIXELS, avgRgb) {
  if (width <= 0 || height <= 0) return new Uint8Array(0);
  const outChannels = keepAlpha ? 4 : 3;
  const out = new Uint8Array(width * height * outChannels);
  colorizePixelsImpl(
    rgba,
    out,
    width,
    height,
    targetRgb,
    colorizeType,
    keepAlpha,
    maxBlockPixels,
    avgRgb
  );
  return out;
}
function srgbToLinear(c) {
  if (c <= 0) return 0;
  if (c >= 1) return 1;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}
function linearizeBaseColorFactor(pbr) {
  const bcf = pbr?.baseColorFactor;
  if (!Array.isArray(bcf) || bcf.length < 3) return pbr;
  return {
    ...pbr,
    baseColorFactor: [
      srgbToLinear(bcf[0]),
      srgbToLinear(bcf[1]),
      srgbToLinear(bcf[2]),
      bcf.length > 3 ? bcf[3] : 1
    ]
  };
}
function isColorizedMaterial(mat) {
  return Boolean(mat?.extras?.sketchup?.colorized);
}
function readMaterialAvgRgb(mat) {
  const raw = mat?.extras?.sketchup?.avg_color;
  if (!Array.isArray(raw) || raw.length < 3) return null;
  const r = Number(raw[0]);
  const g = Number(raw[1]);
  const b = Number(raw[2]);
  if (!Number.isFinite(r) || !Number.isFinite(g) || !Number.isFinite(b)) return null;
  return [
    Math.max(0, Math.min(255, r | 0)),
    Math.max(0, Math.min(255, g | 0)),
    Math.max(0, Math.min(255, b | 0))
  ];
}
function resolveGltfTextures(rawTextures, rawMaterials, embed, onLog, imageCodec, stats) {
  if (!embed || rawTextures.length === 0) {
    const stripped = rawMaterials.map((mat) => {
      const m = mat;
      const pbr = m?.pbrMetallicRoughness;
      if (!pbr) return mat;
      const nextPbr = linearizeBaseColorFactor(pbr);
      if (nextPbr.baseColorTexture) {
        const restPbr = { ...nextPbr };
        delete restPbr.baseColorTexture;
        return { ...m, pbrMetallicRoughness: restPbr };
      }
      return nextPbr === pbr ? mat : { ...m, pbrMetallicRoughness: nextPbr };
    });
    return { textures: [], materials: stripped };
  }
  const warnedUnsupported = /* @__PURE__ */ new Set();
  for (let i2 = 0; i2 < rawTextures.length; i2++) {
    const tex = rawTextures[i2];
    if (tex.mimeType !== "image/png" && tex.mimeType !== "image/jpeg") {
      const filename = tex.filename ?? "";
      const base = filename.replace(/\\/g, "/").split("/").pop() ?? "";
      const fmt = describeImageFormat(tex.data, filename);
      const warnKey = `${base}\0${fmt}`;
      if (!warnedUnsupported.has(warnKey)) {
        warnedUnsupported.add(warnKey);
        const label = base ? ` '${base}'` : "";
        onLog?.(
          "warn",
          `Texture${label} is ${fmt}, which glTF 2.0 cannot carry (only PNG and JPEG): leaving it out of the GLB`
        );
      }
    }
  }
  const uniqueColorizeKeys = /* @__PURE__ */ new Set();
  const remainingVariants = /* @__PURE__ */ new Map();
  for (const rawMat of rawMaterials) {
    const m = rawMat;
    const pbr = m?.pbrMetallicRoughness;
    const texRef = pbr?.baseColorTexture;
    if (!texRef || typeof texRef.index !== "number") continue;
    const texIdx = texRef.index;
    if (texIdx < 0 || texIdx >= rawTextures.length) continue;
    const tex = rawTextures[texIdx];
    if (tex.mimeType !== "image/png" && tex.mimeType !== "image/jpeg") continue;
    if (!isColorizedMaterial(m)) continue;
    if (tex.mimeType === "image/jpeg" && !imageCodec) continue;
    const bcf = Array.isArray(pbr.baseColorFactor) ? pbr.baseColorFactor : [1, 1, 1, 1];
    const r = Math.max(0, Math.min(255, Math.round((bcf[0] ?? 1) * 255)));
    const g = Math.max(0, Math.min(255, Math.round((bcf[1] ?? 1) * 255)));
    const b = Math.max(0, Math.min(255, Math.round((bcf[2] ?? 1) * 255)));
    const ctype = Number(m?.extras?.sketchup?.colorize_type ?? 0) | 0;
    const avgRgb = readMaterialAvgRgb(m);
    const avgKey = avgRgb ? `${avgRgb[0]},${avgRgb[1]},${avgRgb[2]}` : "";
    const ckey = `${texIdx}:1:${ctype}:${r},${g},${b}:${avgKey}`;
    if (!uniqueColorizeKeys.has(ckey)) {
      uniqueColorizeKeys.add(ckey);
      remainingVariants.set(texIdx, (remainingVariants.get(texIdx) ?? 0) + 1);
    }
  }
  const outTextures = [];
  const resolvedByKey = /* @__PURE__ */ new Map();
  const decodedByTex = /* @__PURE__ */ new Map();
  let warnedNoJpegCodec = false;
  const getPlainTextureIndex = (texIdx) => {
    const key = `${texIdx}:0`;
    const cached = resolvedByKey.get(key);
    if (cached !== void 0) return cached.index;
    const tex = rawTextures[texIdx];
    const bytes = tex.mimeType === "image/jpeg" ? stripJpegExifApp1(tex.data) : toUint8ArrayView(tex.data);
    const gltfIdx = outTextures.length;
    outTextures.push({ data: bytes, mimeType: tex.mimeType, filename: tex.filename });
    resolvedByKey.set(key, { index: gltfIdx, baked: false });
    return gltfIdx;
  };
  const getDecoded = (texIdx) => {
    if (decodedByTex.has(texIdx)) {
      return decodedByTex.get(texIdx);
    }
    if (stats) stats.decodeCalls++;
    const tex = rawTextures[texIdx];
    let entry;
    try {
      if (tex.mimeType === "image/png") {
        const dec = decodePngRgba(tex.data);
        entry = { width: dec.width, height: dec.height, rgba: dec.rgba, ownedBuffer: true };
      } else {
        const dims = readJpegDimensions(tex.data);
        if (!dims) {
          throw new Error("missing or corrupt JPEG SOF header");
        }
        checkPixelLimit(dims.width, dims.height);
        const dec = imageCodec.decode(toUint8ArrayView(tex.data), tex.mimeType);
        if (!dec) {
          throw new Error("imageCodec.decode returned null");
        }
        checkPixelLimit(dec.width, dec.height);
        const expectedLen = dec.width * dec.height * 4;
        const rgbaView = dec.data instanceof Uint8ClampedArray ? dec.data : toUint8ArrayView(dec.data);
        if (rgbaView.length < expectedLen) {
          throw new Error(
            `imageCodec.decode returned ${rgbaView.length} bytes for ${dec.width}x${dec.height} RGBA (expected ${expectedLen})`
          );
        }
        entry = {
          width: dec.width,
          height: dec.height,
          rgba: rgbaView.length === expectedLen ? rgbaView : rgbaView.subarray(0, expectedLen),
          ownedBuffer: false
        };
      }
    } catch (err2) {
      const namePart = tex.filename ? ` ('${tex.filename}')` : "";
      const reason = err2 instanceof Error ? err2.message : String(err2);
      onLog?.("warn", `Failed to decode texture ${texIdx}${namePart} for GLB export: ${reason}`);
      entry = null;
    }
    decodedByTex.set(texIdx, entry);
    return entry;
  };
  const materials = rawMaterials.map((mat) => {
    const m = mat;
    const pbr = m?.pbrMetallicRoughness;
    if (!pbr) return mat;
    const texRef = pbr.baseColorTexture;
    if (!texRef || typeof texRef.index !== "number") {
      const nextPbr = linearizeBaseColorFactor(pbr);
      return nextPbr === pbr ? mat : { ...m, pbrMetallicRoughness: nextPbr };
    }
    const texIdx = texRef.index;
    const tex = texIdx >= 0 && texIdx < rawTextures.length ? rawTextures[texIdx] : null;
    if (!tex || tex.mimeType !== "image/png" && tex.mimeType !== "image/jpeg") {
      const restPbr = linearizeBaseColorFactor(pbr);
      delete restPbr.baseColorTexture;
      const nextMat = { ...m, pbrMetallicRoughness: restPbr };
      if (nextMat.alphaMode === "MASK") delete nextMat.alphaMode;
      return nextMat;
    }
    const bcf = Array.isArray(pbr.baseColorFactor) ? pbr.baseColorFactor : [1, 1, 1, 1];
    const alpha = bcf.length > 3 ? bcf[3] : 1;
    if (!isColorizedMaterial(m)) {
      const mapped = getPlainTextureIndex(texIdx);
      return {
        ...m,
        pbrMetallicRoughness: {
          ...pbr,
          baseColorFactor: [1, 1, 1, alpha],
          baseColorTexture: mapped === texIdx ? texRef : { ...texRef, index: mapped }
        }
      };
    }
    if (tex.mimeType === "image/jpeg" && !imageCodec) {
      if (!warnedNoJpegCodec) {
        warnedNoJpegCodec = true;
        onLog?.(
          "warn",
          "No imageCodec provided; colorized JPEG textures in GLB export stay untinted with their material factor (pass imageCodec in GlbOptions to bake colorized JPEGs)."
        );
      }
      const mapped = getPlainTextureIndex(texIdx);
      if (mapped === texIdx) return mat;
      return {
        ...m,
        pbrMetallicRoughness: {
          ...pbr,
          baseColorTexture: { ...texRef, index: mapped }
        }
      };
    }
    const r = Math.max(0, Math.min(255, Math.round((bcf[0] ?? 1) * 255)));
    const g = Math.max(0, Math.min(255, Math.round((bcf[1] ?? 1) * 255)));
    const b = Math.max(0, Math.min(255, Math.round((bcf[2] ?? 1) * 255)));
    const ctype = Number(m?.extras?.sketchup?.colorize_type ?? 0) | 0;
    const avgRgb = readMaterialAvgRgb(m);
    const avgKey = avgRgb ? `${avgRgb[0]},${avgRgb[1]},${avgRgb[2]}` : "";
    const ckey = `${texIdx}:1:${ctype}:${r},${g},${b}:${avgKey}`;
    let resolved = resolvedByKey.get(ckey);
    if (resolved === void 0) {
      const rem = (remainingVariants.get(texIdx) ?? 1) - 1;
      remainingVariants.set(texIdx, Math.max(0, rem));
      const decoded = getDecoded(texIdx);
      if (!decoded) {
        const plainIdx = getPlainTextureIndex(texIdx);
        resolved = { index: plainIdx, baked: false };
        resolvedByKey.set(ckey, resolved);
      } else {
        try {
          if (stats) stats.colorizeCalls++;
          const nPx = decoded.width * decoded.height;
          let encoded;
          if (tex.mimeType === "image/jpeg") {
            const bakedRgba = colorizeImageU8(
              decoded.rgba,
              decoded.width,
              decoded.height,
              [r, g, b],
              ctype,
              true,
              MAX_COLORIZE_BLOCK_PIXELS,
              avgRgb
            );
            if (rem <= 0) decodedByTex.delete(texIdx);
            encoded = toUint8ArrayView(
              imageCodec.encode(
                { width: decoded.width, height: decoded.height, data: bakedRgba },
                "image/jpeg",
                95
              )
            );
            if (encoded.length === 0) {
              throw new Error("imageCodec.encode returned empty output");
            }
          } else {
            let keepAlpha = false;
            const rawRgba = decoded.rgba;
            for (let p = 0; p < nPx; p++) {
              if (rawRgba[p * 4 + 3] < 255) {
                keepAlpha = true;
                break;
              }
            }
            const outCh = keepAlpha ? 4 : 3;
            if (rem <= 0 && decoded.ownedBuffer && rawRgba instanceof Uint8Array) {
              colorizePixelsImpl(
                rawRgba,
                rawRgba,
                decoded.width,
                decoded.height,
                [r, g, b],
                ctype,
                keepAlpha,
                MAX_COLORIZE_BLOCK_PIXELS,
                avgRgb
              );
              encoded = encodePngU8(
                rawRgba.subarray(0, nPx * outCh),
                decoded.width,
                decoded.height,
                outCh
              );
              decodedByTex.delete(texIdx);
            } else {
              const baked = colorizeImageU8(
                rawRgba,
                decoded.width,
                decoded.height,
                [r, g, b],
                ctype,
                keepAlpha,
                MAX_COLORIZE_BLOCK_PIXELS,
                avgRgb
              );
              encoded = encodePngU8(baked, decoded.width, decoded.height, outCh);
            }
          }
          const gltfIdx = outTextures.length;
          outTextures.push({ data: encoded, mimeType: tex.mimeType, filename: tex.filename });
          resolved = { index: gltfIdx, baked: true };
          resolvedByKey.set(ckey, resolved);
        } catch (err2) {
          const namePart = tex.filename ? ` ('${tex.filename}')` : "";
          const reason = err2 instanceof Error ? err2.message : String(err2);
          onLog?.("warn", `Failed to encode baked texture ${texIdx}${namePart} for GLB export: ${reason}`);
          const plainIdx = getPlainTextureIndex(texIdx);
          resolved = { index: plainIdx, baked: false };
          resolvedByKey.set(ckey, resolved);
        }
      }
    }
    if (!resolved.baked) {
      if (resolved.index === texIdx) return mat;
      return {
        ...m,
        pbrMetallicRoughness: {
          ...pbr,
          baseColorTexture: { ...texRef, index: resolved.index }
        }
      };
    }
    return {
      ...m,
      pbrMetallicRoughness: {
        ...pbr,
        baseColorFactor: [1, 1, 1, alpha],
        baseColorTexture: resolved.index === texIdx ? texRef : { ...texRef, index: resolved.index }
      }
    };
  });
  return { textures: outTextures, materials };
}
function stripColorizeExtras(mat) {
  const nextMat = { ...mat };
  const extras = nextMat.extras;
  if (extras && typeof extras === "object") {
    const nextExtras = { ...extras };
    const skp = nextExtras.sketchup;
    if (skp && typeof skp === "object") {
      const nextSkp = { ...skp };
      delete nextSkp.colorized;
      delete nextSkp.colorize_type;
      delete nextSkp.avg_color;
      if (Object.keys(nextSkp).length > 0) {
        nextExtras.sketchup = nextSkp;
      } else {
        delete nextExtras.sketchup;
      }
    }
    if (Object.keys(nextExtras).length > 0) {
      nextMat.extras = nextExtras;
    } else {
      delete nextMat.extras;
    }
  }
  return nextMat;
}
function bakeSceneTextures(rawTextures, rawMaterials, onLog, imageCodec, stats) {
  if (rawTextures.length === 0) {
    return { textures: rawTextures, materials: rawMaterials };
  }
  let hasColorized = false;
  for (const rawMat of rawMaterials) {
    const m = rawMat;
    const texRef = m?.pbrMetallicRoughness?.baseColorTexture;
    if (texRef && typeof texRef.index === "number" && texRef.index >= 0 && texRef.index < rawTextures.length && isColorizedMaterial(m)) {
      hasColorized = true;
      break;
    }
  }
  if (!hasColorized) {
    return { textures: rawTextures, materials: rawMaterials };
  }
  const uniqueColorizeKeys = /* @__PURE__ */ new Set();
  const remainingVariants = /* @__PURE__ */ new Map();
  let sawUnbakedJpegWithoutCodec = false;
  for (const rawMat of rawMaterials) {
    const m = rawMat;
    const pbr = m?.pbrMetallicRoughness;
    const texRef = pbr?.baseColorTexture;
    if (!texRef || typeof texRef.index !== "number") continue;
    const texIdx = texRef.index;
    if (texIdx < 0 || texIdx >= rawTextures.length) continue;
    if (!isColorizedMaterial(m)) continue;
    const tex = rawTextures[texIdx];
    if (tex.mimeType !== "image/png" && tex.mimeType !== "image/jpeg") continue;
    if (tex.mimeType === "image/jpeg" && !imageCodec) {
      sawUnbakedJpegWithoutCodec = true;
      continue;
    }
    const bcf = Array.isArray(pbr.baseColorFactor) ? pbr.baseColorFactor : [1, 1, 1, 1];
    const r = Math.max(0, Math.min(255, Math.round((bcf[0] ?? 1) * 255)));
    const g = Math.max(0, Math.min(255, Math.round((bcf[1] ?? 1) * 255)));
    const b = Math.max(0, Math.min(255, Math.round((bcf[2] ?? 1) * 255)));
    const ctype = Number(m?.extras?.sketchup?.colorize_type ?? 0) | 0;
    const avgRgb = readMaterialAvgRgb(m);
    const avgKey = avgRgb ? `${avgRgb[0]},${avgRgb[1]},${avgRgb[2]}` : "";
    const ckey = `${texIdx}:1:${ctype}:${r},${g},${b}:${avgKey}`;
    if (!uniqueColorizeKeys.has(ckey)) {
      uniqueColorizeKeys.add(ckey);
      remainingVariants.set(texIdx, (remainingVariants.get(texIdx) ?? 0) + 1);
    }
  }
  if (uniqueColorizeKeys.size === 0) {
    if (sawUnbakedJpegWithoutCodec) {
      onLog?.(
        "warn",
        "No imageCodec provided; colorized JPEG textures in scene stay untinted with their material factor (pass imageCodec in SceneOptions to bake colorized JPEGs)."
      );
    }
    return { textures: rawTextures, materials: rawMaterials };
  }
  const outTextures = [];
  const resolvedByKey = /* @__PURE__ */ new Map();
  const decodedByTex = /* @__PURE__ */ new Map();
  let warnedNoJpegCodec = false;
  const getPlainTextureIndex = (texIdx) => {
    const key = `${texIdx}:0`;
    const cached = resolvedByKey.get(key);
    if (cached !== void 0) return cached.index;
    const gltfIdx = outTextures.length;
    outTextures.push(rawTextures[texIdx]);
    resolvedByKey.set(key, { index: gltfIdx, baked: false });
    return gltfIdx;
  };
  const getDecoded = (texIdx) => {
    if (decodedByTex.has(texIdx)) {
      return decodedByTex.get(texIdx);
    }
    if (stats) stats.decodeCalls++;
    const tex = rawTextures[texIdx];
    let entry;
    try {
      if (tex.mimeType === "image/png") {
        const dec = decodePngRgba(tex.data);
        entry = { width: dec.width, height: dec.height, rgba: dec.rgba, ownedBuffer: true };
      } else {
        const dims = readJpegDimensions(tex.data);
        if (!dims) {
          throw new Error("missing or corrupt JPEG SOF header");
        }
        checkPixelLimit(dims.width, dims.height);
        const dec = imageCodec.decode(toUint8ArrayView(tex.data), tex.mimeType);
        if (!dec) {
          throw new Error("imageCodec.decode returned null");
        }
        checkPixelLimit(dec.width, dec.height);
        const expectedLen = dec.width * dec.height * 4;
        const rgbaView = dec.data instanceof Uint8ClampedArray ? dec.data : toUint8ArrayView(dec.data);
        if (rgbaView.length < expectedLen) {
          throw new Error(
            `imageCodec.decode returned ${rgbaView.length} bytes for ${dec.width}x${dec.height} RGBA (expected ${expectedLen})`
          );
        }
        entry = {
          width: dec.width,
          height: dec.height,
          rgba: rgbaView.length === expectedLen ? rgbaView : rgbaView.subarray(0, expectedLen),
          ownedBuffer: false
        };
      }
    } catch (err2) {
      const namePart = tex.filename ? ` ('${tex.filename}')` : "";
      const reason = err2 instanceof Error ? err2.message : String(err2);
      onLog?.("warn", `Failed to decode texture ${texIdx}${namePart} for scene baking: ${reason}`);
      entry = null;
    }
    decodedByTex.set(texIdx, entry);
    return entry;
  };
  const materials = rawMaterials.map((mat) => {
    const m = mat;
    const pbr = m?.pbrMetallicRoughness;
    if (!pbr) return mat;
    const texRef = pbr.baseColorTexture;
    if (!texRef || typeof texRef.index !== "number") return mat;
    const texIdx = texRef.index;
    if (texIdx < 0 || texIdx >= rawTextures.length) return mat;
    const tex = rawTextures[texIdx];
    if (!isColorizedMaterial(m)) {
      const mapped = getPlainTextureIndex(texIdx);
      if (mapped === texIdx) return mat;
      return {
        ...m,
        pbrMetallicRoughness: {
          ...pbr,
          baseColorTexture: { ...texRef, index: mapped }
        }
      };
    }
    if (tex.mimeType !== "image/png" && tex.mimeType !== "image/jpeg") {
      const mapped = getPlainTextureIndex(texIdx);
      if (mapped === texIdx) return mat;
      return {
        ...m,
        pbrMetallicRoughness: {
          ...pbr,
          baseColorTexture: { ...texRef, index: mapped }
        }
      };
    }
    if (tex.mimeType === "image/jpeg" && !imageCodec) {
      if (!warnedNoJpegCodec) {
        warnedNoJpegCodec = true;
        onLog?.(
          "warn",
          "No imageCodec provided; colorized JPEG textures in scene stay untinted with their material factor (pass imageCodec in SceneOptions to bake colorized JPEGs)."
        );
      }
      const mapped = getPlainTextureIndex(texIdx);
      if (mapped === texIdx) return mat;
      return {
        ...m,
        pbrMetallicRoughness: {
          ...pbr,
          baseColorTexture: { ...texRef, index: mapped }
        }
      };
    }
    const bcf = Array.isArray(pbr.baseColorFactor) ? pbr.baseColorFactor : [1, 1, 1, 1];
    const r = Math.max(0, Math.min(255, Math.round((bcf[0] ?? 1) * 255)));
    const g = Math.max(0, Math.min(255, Math.round((bcf[1] ?? 1) * 255)));
    const b = Math.max(0, Math.min(255, Math.round((bcf[2] ?? 1) * 255)));
    const ctype = Number(m?.extras?.sketchup?.colorize_type ?? 0) | 0;
    const avgRgb = readMaterialAvgRgb(m);
    const avgKey = avgRgb ? `${avgRgb[0]},${avgRgb[1]},${avgRgb[2]}` : "";
    const ckey = `${texIdx}:1:${ctype}:${r},${g},${b}:${avgKey}`;
    let resolved = resolvedByKey.get(ckey);
    if (resolved === void 0) {
      const rem = (remainingVariants.get(texIdx) ?? 1) - 1;
      remainingVariants.set(texIdx, Math.max(0, rem));
      const decoded = getDecoded(texIdx);
      if (!decoded) {
        const plainIdx = getPlainTextureIndex(texIdx);
        resolved = { index: plainIdx, baked: false };
        resolvedByKey.set(ckey, resolved);
      } else {
        try {
          if (stats) stats.colorizeCalls++;
          const nPx = decoded.width * decoded.height;
          let encoded;
          if (tex.mimeType === "image/jpeg") {
            const bakedRgba = colorizeImageU8(
              decoded.rgba,
              decoded.width,
              decoded.height,
              [r, g, b],
              ctype,
              true,
              MAX_COLORIZE_BLOCK_PIXELS,
              avgRgb
            );
            if (rem <= 0) decodedByTex.delete(texIdx);
            encoded = toUint8ArrayView(
              imageCodec.encode(
                { width: decoded.width, height: decoded.height, data: bakedRgba },
                "image/jpeg",
                95
              )
            );
            if (encoded.length === 0) {
              throw new Error("imageCodec.encode returned empty output");
            }
          } else {
            let keepAlpha = false;
            const rawRgba = decoded.rgba;
            for (let p = 0; p < nPx; p++) {
              if (rawRgba[p * 4 + 3] < 255) {
                keepAlpha = true;
                break;
              }
            }
            const outCh = keepAlpha ? 4 : 3;
            if (rem <= 0 && decoded.ownedBuffer && rawRgba instanceof Uint8Array) {
              colorizePixelsImpl(
                rawRgba,
                rawRgba,
                decoded.width,
                decoded.height,
                [r, g, b],
                ctype,
                keepAlpha,
                MAX_COLORIZE_BLOCK_PIXELS,
                avgRgb
              );
              encoded = encodePngU8(
                rawRgba.subarray(0, nPx * outCh),
                decoded.width,
                decoded.height,
                outCh
              );
              decodedByTex.delete(texIdx);
            } else {
              const baked = colorizeImageU8(
                rawRgba,
                decoded.width,
                decoded.height,
                [r, g, b],
                ctype,
                keepAlpha,
                MAX_COLORIZE_BLOCK_PIXELS,
                avgRgb
              );
              encoded = encodePngU8(baked, decoded.width, decoded.height, outCh);
            }
          }
          const gltfIdx = outTextures.length;
          outTextures.push({ data: encoded, mimeType: tex.mimeType, filename: tex.filename });
          resolved = { index: gltfIdx, baked: true };
          resolvedByKey.set(ckey, resolved);
        } catch (err2) {
          const namePart = tex.filename ? ` ('${tex.filename}')` : "";
          const reason = err2 instanceof Error ? err2.message : String(err2);
          onLog?.("warn", `Failed to encode baked texture ${texIdx}${namePart} for scene baking: ${reason}`);
          const plainIdx = getPlainTextureIndex(texIdx);
          resolved = { index: plainIdx, baked: false };
          resolvedByKey.set(ckey, resolved);
        }
      }
    }
    if (!resolved.baked) {
      if (resolved.index === texIdx) return mat;
      return {
        ...m,
        pbrMetallicRoughness: {
          ...pbr,
          baseColorTexture: { ...texRef, index: resolved.index }
        }
      };
    }
    const stripped = stripColorizeExtras(m);
    stripped.pbrMetallicRoughness = {
      ...pbr,
      baseColorTexture: resolved.index === texIdx ? texRef : { ...texRef, index: resolved.index }
    };
    return stripped;
  });
  return { textures: outTextures, materials };
}
var UTF16_STRING_MARKER = [255, 254, 255];
var ATTR_NULL = 0;
var ATTR_BYTE = 2;
var ATTR_SHORT = 3;
var ATTR_INT32 = 4;
var ATTR_FLOAT = 5;
var ATTR_DOUBLE = 6;
var ATTR_BOOL = 7;
var ATTR_COLOR = 8;
var ATTR_TIME = 9;
var ATTR_STRING = 10;
var ATTR_ARRAY = 11;
var ATTR_LENGTH = 12;
var ATTR_POINT3D = 17;
var ATTR_VECTOR3D = 18;
function attrNull() {
  return { __openskpAttr: true, kind: "null" };
}
function attrByte(value) {
  return { __openskpAttr: true, kind: "byte", value };
}
function attrShort(value) {
  return { __openskpAttr: true, kind: "short", value };
}
function attrInt32(value) {
  return { __openskpAttr: true, kind: "int32", value };
}
function attrFloat(value) {
  return { __openskpAttr: true, kind: "float", value };
}
function attrDouble(value) {
  return { __openskpAttr: true, kind: "double", value };
}
function attrBool(value) {
  return { __openskpAttr: true, kind: "bool", value: Boolean(value) };
}
function attrColor(r, g, b, a = 255) {
  return { __openskpAttr: true, kind: "color", value: [r, g, b, a] };
}
function attrTime(value) {
  return { __openskpAttr: true, kind: "time", value };
}
function attrString(value) {
  return { __openskpAttr: true, kind: "string", value };
}
function attrArray(items) {
  return { __openskpAttr: true, kind: "array", items: [...items] };
}
function attrLength(value) {
  return { __openskpAttr: true, kind: "length", value };
}
function attrPoint3d(x2, y, z) {
  return { __openskpAttr: true, kind: "point3d", value: [x2, y, z] };
}
function attrVector3d(x2, y, z) {
  return { __openskpAttr: true, kind: "vector3d", value: [x2, y, z] };
}
var STYLE_BOOL = 1;
var STYLE_UINT32 = 4;
var STYLE_FLOAT32 = 6;
var STYLE_FLOAT64 = 7;
var FILE_MAGIC_TEXT = "SketchUp Model";
var VERSION_STRING_V17 = "{17.0.1}";
var DEFAULT_MODEL_GUID = "76774bbc-1cde-5fba-b9ba-6914fe7e4bda";
var DEFAULT_SAVE_TIMESTAMP_UNIX = 946684800;
var UTF16LE_CODEPAGE = 1200;
var INITIAL_NEXT_PERSISTENT_ID = 6;
var SAVED_STYLE_PID = 1;
var DIM_STYLE_FONT_PID = 2;
var TEXT_STYLE_FONT_PID = 3;
var LAYER0_PID = 4;
var LAYER0_MATERIAL_PID = 5;
var DEFAULT_SAVED_STYLE_GUID = "d2957f00-13db-5621-8993-cee60bbb9f03";
var DEFAULT_WORKING_STYLE_GUID = "9cc8082f-1730-5af9-a42a-02571a0803bb";
var DEFAULT_STYLE_NAME = "OpenSKP Default";
var DEFAULT_STYLE_DESCRIPTION = "Plain white background with neutral front and back face shading.";
var DEFAULT_CAMERA_EYE = [90, -120, 80];
var DEFAULT_CAMERA_TARGET = [0, 0, 0];
var DEFAULT_CAMERA_UP = [-24 / 85, 32 / 85, 15 / 17];
var DEFAULT_CAMERA_CLIP_NEAR = 1;
var DEFAULT_CAMERA_CLIP_FAR = 2e3;
var DEFAULT_CAMERA_PERSPECTIVE = true;
var DEFAULT_CAMERA_FOV = 35;
var DEFAULT_CAMERA_ORTHO_HEIGHT = 150;
var DEFAULT_SHADOW_TIME_UNIX = 1742479200;
var DEFAULT_CITY = "";
var DEFAULT_COUNTRY = "";
var DEFAULT_LONGITUDE = 0;
var DEFAULT_LATITUDE = 0;
var DEFAULT_TZ_OFFSET = 0;
var DEFAULT_SHADOW_LIGHT = 75;
var DEFAULT_SHADOW_DARK = 35;
var DEFAULT_FONT_NAME = "Verdana";
var DEFAULT_FONT_POINT_SIZE = 10;
var DEFAULT_BACKGROUND_COLOR = [255, 255, 255, 255];
var DEFAULT_FOREGROUND_COLOR = [0, 0, 0, 255];
var DEFAULT_FACE_FRONT_COLOR = [242, 242, 242, 255];
var DEFAULT_FACE_BACK_COLOR = [148, 166, 184, 255];
var DEFAULT_SKY_COLOR = [220, 232, 244, 255];
var DEFAULT_GROUND_COLOR = [210, 208, 202, 255];
var DEFAULT_HORIZON_COLOR = [255, 255, 255, 0];
var DEFAULT_HIGHLIGHT_COLOR = [0, 120, 215, 255];
var DEFAULT_LOCKED_COLOR = [200, 40, 40, 255];
var DEFAULT_CONSTRUCTION_COLOR = [112, 112, 112, 255];
var DEFAULT_SECTION_ACTIVE_COLOR = [80, 120, 160, 255];
var DEFAULT_SECTION_INACTIVE_COLOR = [176, 176, 176, 255];
var DEFAULT_SECTION_CUT_COLOR = [32, 32, 32, 255];
var DEFAULT_SECTION_FILL_COLOR = [48, 48, 48, 255];
var DEFAULT_LAYER0_COLOR = [120, 120, 120, 255];
var DEFAULT_CREASE_ANGLE_RAD = 0.2617993877991494;
var VERSION_MAP_V17 = [
  ["CArcCurve", 3],
  ["CAttribute", 0],
  ["CAttributeContainer", 0],
  ["CAttributeNamed", 1],
  ["CBackgroundImage", 10],
  ["CCamera", 5],
  ["CComponent", 11],
  ["CComponentBehavior", 5],
  ["CComponentDefinition", 10],
  ["CComponentInstance", 5],
  ["CConstructionGeometry", 0],
  ["CConstructionLine", 1],
  ["CConstructionPoint", 0],
  ["CCurve", 4],
  ["CDefinitionList", 0],
  ["CDib", 3],
  ["CDimension", 1],
  ["CDimensionLinear", 6],
  ["CDimensionRadial", 2],
  ["CDimensionStyle", 4],
  ["CDrawingElement", 9],
  ["CEdge", 2],
  ["CEdgeUse", 1],
  ["CEntity", 5],
  ["CFace", 3],
  ["CFaceTextureCoords", 4],
  ["CFontManager", 0],
  ["CGroup", 1],
  ["CImage", 1],
  ["CLayer", 2],
  ["CLayerManager", 4],
  ["CLoop", 1],
  ["CMaterial", 12],
  ["CMaterialManager", 4],
  ["CPageList", 1],
  ["CPolyline3d", 0],
  ["CRelationship", 0],
  ["CRelationshipMap", 0],
  ["CRenderingOptions", 36],
  ["CSchemaFile", 1],
  ["CSchemaFilterFile", 0],
  ["CSchemaZipFile", 1],
  ["CSectionPlane", 2],
  ["CShadowInfo", 7],
  ["CSkFont", 1],
  ["CSketchCS", 0],
  ["CSketchUpModel", 26],
  ["CSketchUpPage", 1],
  ["CSkpStyle", 1],
  ["CSkpStyleManager", 2],
  ["CText", 9],
  ["CTextStyle", 5],
  ["CTexture", 6],
  ["CThumbnail", 1],
  ["CVertex", 0],
  ["CViewPage", 12],
  ["CWatermark", 1],
  ["CWatermarkManager", 2]
];
var VERSION_MAP_SENTINEL = "End-Of-Version-Map";
function packAbgr(r, g, b, a = 255) {
  return (r & 255 | (g & 255) << 8 | (b & 255) << 16 | (a & 255) << 24) >>> 0;
}
function unpackAbgr(word) {
  const u = Math.trunc(word) >>> 0;
  return [u & 255, u >>> 8 & 255, u >>> 16 & 255, u >>> 24 & 255];
}
function uuidToBytesLe(canonicalGuid) {
  const hex = canonicalGuid.replace(/-/g, "");
  const raw = new Uint8Array(16);
  for (let i2 = 0; i2 < 16; i2++) {
    raw[i2] = parseInt(hex.slice(2 * i2, 2 * i2 + 2), 16);
  }
  const order = [3, 2, 1, 0, 5, 4, 7, 6, 8, 9, 10, 11, 12, 13, 14, 15];
  const out = new Uint8Array(16);
  for (let i2 = 0; i2 < 16; i2++) {
    out[i2] = raw[order[i2]];
  }
  return out;
}
function encodeUtf16Str(text) {
  const codeUnits = text.length;
  let headerLen = 4;
  if (codeUnits >= 65535) {
    headerLen = 10;
  } else if (codeUnits >= 255) {
    headerLen = 6;
  }
  const out = new Uint8Array(headerLen + codeUnits * 2);
  out[0] = UTF16_STRING_MARKER[0];
  out[1] = UTF16_STRING_MARKER[1];
  out[2] = UTF16_STRING_MARKER[2];
  let pos = 3;
  if (codeUnits < 255) {
    out[pos++] = codeUnits;
  } else if (codeUnits < 65535) {
    out[pos++] = 255;
    out[pos++] = codeUnits & 255;
    out[pos++] = codeUnits >>> 8 & 255;
  } else {
    out[pos++] = 255;
    out[pos++] = 255;
    out[pos++] = 255;
    out[pos++] = codeUnits & 255;
    out[pos++] = codeUnits >>> 8 & 255;
    out[pos++] = codeUnits >>> 16 & 255;
    out[pos++] = codeUnits >>> 24 & 255;
  }
  for (let i2 = 0; i2 < codeUnits; i2++) {
    const cu = text.charCodeAt(i2);
    out[pos++] = cu & 255;
    out[pos++] = cu >>> 8 & 255;
  }
  return out;
}
function packSkFontBody(faceName = DEFAULT_FONT_NAME, pointSize = DEFAULT_FONT_POINT_SIZE, flags = 0, useWorldSize = false, worldSize = 1) {
  const faceBytes = encodeUtf16Str(faceName);
  const out = new Uint8Array(3 + faceBytes.length + 15);
  const dv = new DataView(out.buffer);
  out.set(faceBytes, 3);
  let p = 3 + faceBytes.length;
  dv.setUint16(p, flags & 65535, true);
  p += 2;
  dv.setUint32(p, pointSize >>> 0, true);
  p += 4;
  out[p++] = useWorldSize ? 1 : 0;
  dv.setFloat64(p, worldSize, true);
  return out;
}
function packCameraBody(opts) {
  const clipNear = opts.clipNear ?? DEFAULT_CAMERA_CLIP_NEAR;
  const clipFar = opts.clipFar ?? DEFAULT_CAMERA_CLIP_FAR;
  const perspective = opts.perspective ?? DEFAULT_CAMERA_PERSPECTIVE;
  const fov = opts.fov ?? DEFAULT_CAMERA_FOV;
  const orthoHeight = opts.orthoHeight ?? DEFAULT_CAMERA_ORTHO_HEIGHT;
  const windowParams = opts.windowParams ?? [0, 0, 0];
  const aspectRatio = opts.aspectRatio ?? 0;
  const fovIsHeight = opts.fovIsHeight ?? true;
  const cameraFlag = opts.cameraFlag ?? 0;
  const description = opts.description ?? "";
  const imageWidth = opts.imageWidth ?? 0;
  const is2d = opts.is2d ?? false;
  const scale2d = opts.scale2d ?? 1;
  const center2d = opts.center2d ?? [0, 0];
  const descBytes = encodeUtf16Str(description);
  const out = new Uint8Array(139 + descBytes.length + 33);
  const dv = new DataView(out.buffer);
  let p = 0;
  const putF64 = (v) => {
    dv.setFloat64(p, v, true);
    p += 8;
  };
  putF64(opts.eye[0]);
  putF64(opts.eye[1]);
  putF64(opts.eye[2]);
  putF64(opts.target[0]);
  putF64(opts.target[1]);
  putF64(opts.target[2]);
  putF64(opts.up[0]);
  putF64(opts.up[1]);
  putF64(opts.up[2]);
  putF64(clipNear);
  putF64(clipFar);
  out[p++] = perspective ? 1 : 0;
  putF64(fov);
  putF64(orthoHeight);
  putF64(windowParams[0]);
  putF64(windowParams[1]);
  putF64(windowParams[2]);
  putF64(aspectRatio);
  out[p++] = fovIsHeight ? 1 : 0;
  out[p++] = cameraFlag & 255;
  out.set(descBytes, p);
  p += descBytes.length;
  putF64(imageWidth);
  out[p++] = is2d ? 1 : 0;
  putF64(scale2d);
  putF64(center2d[0]);
  putF64(center2d[1]);
  return out;
}
var DEFAULT_STYLE_PROPERTIES = [
  [1e3, STYLE_UINT32, 1],
  // EdgeDisplayMode: show edges
  [1001, STYLE_UINT32, 0],
  // EdgeType: standard strokes
  [1002, STYLE_UINT32, 1],
  // EdgeColorMode: all same
  [1004, STYLE_BOOL, 0],
  // ExtendLines: false
  [1005, STYLE_UINT32, 4],
  // LineExtension: 4 px
  [1006, STYLE_BOOL, 1],
  // DrawSilhouettes (Profiles): true
  [1007, STYLE_UINT32, 2],
  // SilhouetteWidth: 2 px
  [1008, STYLE_BOOL, 0],
  // DrawDepthQue: false
  [1009, STYLE_UINT32, 3],
  // DepthQueWidth: 3 px
  [1010, STYLE_BOOL, 0],
  // DrawLineEnds (Endpoints): false
  [1011, STYLE_UINT32, 4],
  // LineEndWidth: 4 px
  [1012, STYLE_BOOL, 0],
  // JitterEdges: false
  [1014, STYLE_UINT32, packAbgr(...DEFAULT_FOREGROUND_COLOR)],
  // ForegroundColor: black
  [1015, STYLE_BOOL, 0],
  // DrawBackEdges: false
  [1016, STYLE_BOOL, 1],
  // Edge halo / stroke flag: true
  [2001, STYLE_UINT32, 2],
  // RenderMode: ShadedWithTextures
  [2002, STYLE_UINT32, packAbgr(...DEFAULT_FACE_FRONT_COLOR)],
  // FaceFrontColor: neutral light grey
  [2003, STYLE_UINT32, packAbgr(...DEFAULT_FACE_BACK_COLOR)],
  // FaceBackColor: slate blue-grey
  [2004, STYLE_BOOL, 0],
  // ModelTransparency (X-ray): false
  [2005, STYLE_BOOL, 1],
  // MaterialTransparency: true
  [2006, STYLE_UINT32, 0],
  // TransparencySort: faster (0)
  [2007, STYLE_BOOL, 1],
  // Texture: true
  [2008, STYLE_FLOAT64, 0.5],
  // X-ray transparency factor: 0.5
  [4e3, STYLE_UINT32, packAbgr(...DEFAULT_BACKGROUND_COLOR)],
  // BackgroundColor: white
  [4001, STYLE_UINT32, packAbgr(...DEFAULT_SKY_COLOR)],
  // SkyColor
  [4002, STYLE_BOOL, 0],
  // DrawHorizon (Sky): false
  [4003, STYLE_UINT32, packAbgr(...DEFAULT_GROUND_COLOR)],
  // GroundColor
  [4004, STYLE_BOOL, 0],
  // DrawGround: false
  [4005, STYLE_UINT32, 50],
  // GroundTransparency: 50
  [4006, STYLE_BOOL, 1],
  // DrawUnderground: true
  [4007, STYLE_UINT32, packAbgr(...DEFAULT_HORIZON_COLOR)],
  // HorizonColor: transparent white
  [5e3, STYLE_BOOL, 0],
  // DisplayWatermarks: false
  [5001, null, 0],
  // Watermarks list: empty (count = 0)
  [7e3, STYLE_UINT32, packAbgr(...DEFAULT_HIGHLIGHT_COLOR)],
  // HighlightColor
  [7001, STYLE_UINT32, packAbgr(...DEFAULT_LOCKED_COLOR)],
  // LockedColor
  [7002, STYLE_UINT32, packAbgr(...DEFAULT_CONSTRUCTION_COLOR)],
  // ConstructionColor
  [7003, STYLE_UINT32, packAbgr(...DEFAULT_SECTION_ACTIVE_COLOR)],
  // SectionActiveColor
  [7004, STYLE_UINT32, packAbgr(...DEFAULT_SECTION_INACTIVE_COLOR)],
  // SectionInactiveColor
  [7005, STYLE_UINT32, packAbgr(...DEFAULT_SECTION_CUT_COLOR)],
  // SectionDefaultCutColor
  [7008, STYLE_BOOL, 1],
  // DisplaySketchAxes: true
  [7010, STYLE_BOOL, 0],
  // DrawHidden: false
  [7011, STYLE_BOOL, 0],
  // DisplayColorByLayer: false
  [7012, STYLE_BOOL, 0],
  // HideConstructionGeometry: false
  [7013, STYLE_UINT32, 3],
  // SectionDisplayMode: planes (1) | cuts (2)
  [7014, STYLE_UINT32, 3],
  // SectionCutWidth: 3 px
  [7015, STYLE_BOOL, 0],
  // SectionCutFilled: false
  [7016, STYLE_UINT32, packAbgr(...DEFAULT_SECTION_FILL_COLOR)],
  // SectionDefaultFillColor
  [7017, STYLE_BOOL, 0],
  // DrawHiddenGeometry: false
  [7018, STYLE_BOOL, 0],
  // DrawHiddenObjects: false
  [8e3, STYLE_BOOL, 1],
  // Match Photo background image: true
  [8001, STYLE_FLOAT64, 1],
  // Match Photo background opacity: 1.0
  [8002, STYLE_BOOL, 0],
  // Match Photo foreground photo: false
  [8003, STYLE_FLOAT64, 0.5],
  // Match Photo foreground opacity: 0.5
  [8100, STYLE_BOOL, 0],
  // AmbientOcclusion: false
  [8102, STYLE_FLOAT32, 10],
  // AmbientOcclusionDistance: 10.0
  [8103, STYLE_FLOAT32, 0]
  // AmbientOcclusionIntensity: 0.0
];
function defaultClassicDefaults() {
  return {
    modelGuid: DEFAULT_MODEL_GUID,
    hasModelGuid: false,
    saveTimestamp: DEFAULT_SAVE_TIMESTAMP_UNIX,
    noScaleMask: 0,
    modelDescription: "",
    showTransition: true,
    transitionTime: 1,
    loopSlideshow: true,
    slideTime: 2,
    lengthPrecision: 3,
    lengthFormat: 0,
    lengthUnit: 0,
    lengthSnapEnabled: false,
    lengthSnapLength: 0.1,
    anglePrecision: 1,
    angleSnapEnabled: true,
    snapAngle: 15,
    suppressUnitsDisplay: false,
    forceInchDisplay: false,
    areaUnit: 0,
    volumeUnit: 0,
    areaPrecision: 3,
    volumePrecision: 3,
    cameraEye: DEFAULT_CAMERA_EYE,
    cameraTarget: DEFAULT_CAMERA_TARGET,
    cameraUp: DEFAULT_CAMERA_UP,
    cameraClipNear: DEFAULT_CAMERA_CLIP_NEAR,
    cameraClipFar: DEFAULT_CAMERA_CLIP_FAR,
    cameraPerspective: DEFAULT_CAMERA_PERSPECTIVE,
    cameraFov: DEFAULT_CAMERA_FOV,
    cameraOrthoHeight: DEFAULT_CAMERA_ORTHO_HEIGHT,
    cameraWindowParams: [0, 0, 0],
    cameraAspectRatio: 0,
    cameraFovIsHeight: true,
    cameraFlag: 0,
    cameraDescription: "",
    cameraImageWidth: 0,
    cameraIs2d: false,
    cameraScale2d: 1,
    cameraCenter2d: [0, 0],
    layer0Color: DEFAULT_LAYER0_COLOR,
    layer0Hidden: false,
    shadowTime: DEFAULT_SHADOW_TIME_UNIX,
    daylightSavings: false,
    city: DEFAULT_CITY,
    country: DEFAULT_COUNTRY,
    longitude: DEFAULT_LONGITUDE,
    latitude: DEFAULT_LATITUDE,
    tzOffset: DEFAULT_TZ_OFFSET,
    northAngle: 0,
    northDirX: 1,
    northDirY: 0,
    displayNorth: false,
    displayOnAllFaces: true,
    displayOnGroundPlane: true,
    edgesCastShadows: false,
    shadowLight: DEFAULT_SHADOW_LIGHT,
    shadowDark: DEFAULT_SHADOW_DARK,
    useSunForAllShading: false,
    dimFontName: DEFAULT_FONT_NAME,
    dimFontFlags: 0,
    dimFontPointSize: DEFAULT_FONT_POINT_SIZE,
    dimFontUseWorldSize: false,
    dimFontWorldSize: 1,
    textFontName: DEFAULT_FONT_NAME,
    textFontFlags: 0,
    textFontPointSize: DEFAULT_FONT_POINT_SIZE,
    textFontUseWorldSize: false,
    textFontWorldSize: 1,
    savedStyleGuid: DEFAULT_SAVED_STYLE_GUID,
    savedStyleName: DEFAULT_STYLE_NAME,
    savedStyleDescription: DEFAULT_STYLE_DESCRIPTION,
    savedStyleItems: /* @__PURE__ */ new Map(),
    workingStyleGuid: DEFAULT_WORKING_STYLE_GUID,
    workingStyleName: DEFAULT_STYLE_NAME,
    workingStyleDescription: DEFAULT_STYLE_DESCRIPTION,
    workingStyleItems: /* @__PURE__ */ new Map(),
    activeStyleChanged: false,
    displayShadows: false,
    displayInstanceAxes: false,
    drawProfilesOnly: false,
    inactiveFade: 0.7,
    instanceFade: 0.5,
    inactiveHidden: false,
    instanceHidden: false,
    displayFog: false,
    fogColor: DEFAULT_BACKGROUND_COLOR,
    fogUseBkColor: true,
    fogStartDist: -1,
    fogEndDist: -1,
    displayText: true,
    displayDims: true,
    creaseAngleRad: DEFAULT_CREASE_ANGLE_RAD,
    showViewName: true,
    geoReferenceEntries: [],
    modelAttributeDicts: [],
    layer0AttributeDicts: []
  };
}
var BlankArchiveBuilder = class {
  constructor(d) {
    this.d = d;
    this.buf = new Uint8Array(8192);
    this.len = 0;
    this.scratch = new DataView(new ArrayBuffer(8));
    this.nextSlot = 1;
    this.classSlot = {};
  }
  toUint8Array() {
    return this.buf.slice(0, this.len);
  }
  reserve(extra) {
    const needed = this.len + extra;
    if (needed <= this.buf.length) return;
    let cap = this.buf.length * 2;
    while (cap < needed) cap *= 2;
    const next = new Uint8Array(cap);
    next.set(this.buf.subarray(0, this.len));
    this.buf = next;
  }
  appendBytes(src) {
    this.reserve(src.length);
    for (let i2 = 0; i2 < src.length; i2++) {
      this.buf[this.len++] = src[i2] & 255;
    }
  }
  u8(value) {
    this.reserve(1);
    this.buf[this.len++] = value & 255;
  }
  u16(value) {
    this.reserve(2);
    this.buf[this.len++] = value & 255;
    this.buf[this.len++] = value >>> 8 & 255;
  }
  u32(value) {
    this.reserve(4);
    const v = value >>> 0;
    this.buf[this.len++] = v & 255;
    this.buf[this.len++] = v >>> 8 & 255;
    this.buf[this.len++] = v >>> 16 & 255;
    this.buf[this.len++] = v >>> 24 & 255;
  }
  i16(value) {
    this.u16(value & 65535);
  }
  i32(value) {
    this.u32(value >>> 0);
  }
  u64(value) {
    this.u32(value >>> 0);
    this.u32(Math.floor(value / 4294967296) >>> 0);
  }
  f32(value) {
    this.scratch.setFloat32(0, value, true);
    this.reserve(4);
    for (let i2 = 0; i2 < 4; i2++) this.buf[this.len++] = this.scratch.getUint8(i2);
  }
  f64(value) {
    this.scratch.setFloat64(0, value, true);
    this.reserve(8);
    for (let i2 = 0; i2 < 8; i2++) this.buf[this.len++] = this.scratch.getUint8(i2);
  }
  rgba(r, g, b, a = 255) {
    this.reserve(4);
    this.buf[this.len++] = r & 255;
    this.buf[this.len++] = g & 255;
    this.buf[this.len++] = b & 255;
    this.buf[this.len++] = a & 255;
  }
  uuid(canonicalGuid) {
    this.appendBytes(uuidToBytesLe(canonicalGuid));
  }
  str(text) {
    this.appendBytes(encodeUtf16Str(text));
  }
  zeros(count) {
    this.reserve(count);
    this.buf.fill(0, this.len, this.len + count);
    this.len += count;
  }
  allocSlot() {
    const slot = this.nextSlot;
    this.nextSlot += 1;
    return slot;
  }
  nullRef() {
    this.u16(0);
  }
  backref(slot) {
    this.u16(slot);
  }
  newObject(className, schema) {
    const existing = this.classSlot[className];
    if (existing === void 0) {
      this.u16(65535);
      this.u16(schema);
      this.u16(className.length);
      this.reserve(className.length);
      for (let i2 = 0; i2 < className.length; i2++) {
        this.buf[this.len++] = className.charCodeAt(i2) & 127;
      }
      this.classSlot[className] = this.allocSlot();
      return this.allocSlot();
    }
    this.u16(32768 | existing);
    return this.allocSlot();
  }
  encodePid(pid) {
    let mask = 0;
    const payload = [];
    let rem = pid;
    for (let bit = 0; bit < 8; bit++) {
      const byteVal = rem & 255;
      rem = Math.floor(rem / 256);
      if (byteVal !== 0) {
        mask |= 1 << bit;
        payload.push(byteVal);
      }
    }
    this.u8(mask);
    this.appendBytes(payload);
  }
  entityPreamble(pid = 0) {
    this.nullRef();
    this.encodePid(pid);
  }
  writeTypedAttrValue(v) {
    switch (v.kind) {
      case "null":
        this.u8(ATTR_NULL);
        break;
      case "byte":
        this.u8(ATTR_BYTE);
        this.u8(v.value & 255);
        break;
      case "short":
        this.u8(ATTR_SHORT);
        this.i16(v.value);
        break;
      case "int32":
        this.u8(ATTR_INT32);
        this.i32(v.value);
        break;
      case "float":
        this.u8(ATTR_FLOAT);
        this.f32(v.value);
        break;
      case "double":
        this.u8(ATTR_DOUBLE);
        this.f64(v.value);
        break;
      case "bool":
        this.u8(ATTR_BOOL);
        this.u8(v.value ? 1 : 0);
        break;
      case "color":
        this.u8(ATTR_COLOR);
        this.rgba(v.value[0], v.value[1], v.value[2], v.value[3]);
        break;
      case "time":
        this.u8(ATTR_TIME);
        this.u32(v.value >>> 0);
        break;
      case "string":
        this.u8(ATTR_STRING);
        this.str(v.value);
        break;
      case "array":
        this.u8(ATTR_ARRAY);
        this.u32(v.items.length);
        for (const item of v.items) {
          this.writeTypedAttrValue(item);
        }
        break;
      case "length":
        this.u8(ATTR_LENGTH);
        this.f64(v.value);
        break;
      case "point3d":
        this.u8(ATTR_POINT3D);
        this.f64(v.value[0]);
        this.f64(v.value[1]);
        this.f64(v.value[2]);
        break;
      case "vector3d":
        this.u8(ATTR_VECTOR3D);
        this.f64(v.value[0]);
        this.f64(v.value[1]);
        this.f64(v.value[2]);
        break;
    }
  }
  writeTypedAttrDict(dictName, entries) {
    this.newObject("CAttributeNamed", 1);
    this.entityPreamble(0);
    this.u32(0);
    this.str(dictName);
    for (const [k, val] of entries) {
      this.str(k);
      this.writeTypedAttrValue(val);
    }
    this.str("");
    this.u32(0);
  }
  writeAttrEntry(key, tag, value) {
    this.str(key);
    this.u8(tag);
    const valOffset = this.len;
    if (tag === ATTR_BOOL) {
      this.u8(value ? 1 : 0);
    } else if (tag === ATTR_INT32) {
      this.i32(Number(value));
    } else if (tag === ATTR_TIME) {
      this.u32(Number(value));
    } else if (tag === ATTR_DOUBLE) {
      this.f64(Number(value));
    } else if (tag === ATTR_STRING) {
      this.str(String(value));
    } else {
      throw new Error(`unsupported attribute tag 0x${tag.toString(16)}`);
    }
    return valOffset;
  }
  // ── document sections ────────────────────────────────────────────────────
  writeFileHeader() {
    this.str(FILE_MAGIC_TEXT);
    this.str(VERSION_STRING_V17);
    const modelGuidOffset = this.len;
    this.uuid(this.d.modelGuid);
    this.str("");
    this.u32(this.d.saveTimestamp);
    return modelGuidOffset;
  }
  writeVersionMap() {
    this.newObject("CVersionMap", 0);
    for (const [clsName, schemaVer] of VERSION_MAP_V17) {
      this.str(clsName);
      this.u32(schemaVer);
    }
    this.str(VERSION_MAP_SENTINEL);
  }
  writeModelPreamble() {
    this.u32(0);
    this.u32(1);
    this.u32(UTF16LE_CODEPAGE);
    this.u32(0);
    const pidCounterOffset = this.len;
    this.u64(INITIAL_NEXT_PERSISTENT_ID);
    this.nullRef();
    this.u32(1);
    this.zeros(7);
    const noScaleMaskOffset = this.len;
    this.u32(this.d.noScaleMask);
    this.str(this.d.modelDescription);
    this.u32(3);
    return [pidCounterOffset, noScaleMaskOffset];
  }
  writeOptionsProviders() {
    const d = this.d;
    this.u32(4);
    this.str("NamedOptions");
    this.str("");
    this.str("PageOptions");
    this.writeAttrEntry("ShowTransition", ATTR_BOOL, d.showTransition);
    this.writeAttrEntry("TransitionTime", ATTR_DOUBLE, d.transitionTime);
    this.str("");
    this.str("SlideshowOptions");
    this.writeAttrEntry("LoopSlideshow", ATTR_BOOL, d.loopSlideshow);
    this.writeAttrEntry("SlideTime", ATTR_DOUBLE, d.slideTime);
    this.str("");
    this.str("UnitsOptions");
    const unitOffsets = {};
    unitOffsets.LengthPrecision = this.writeAttrEntry("LengthPrecision", ATTR_INT32, d.lengthPrecision);
    unitOffsets.LengthFormat = this.writeAttrEntry("LengthFormat", ATTR_INT32, d.lengthFormat);
    unitOffsets.LengthUnit = this.writeAttrEntry("LengthUnit", ATTR_INT32, d.lengthUnit);
    this.writeAttrEntry("LengthSnapEnabled", ATTR_BOOL, d.lengthSnapEnabled);
    this.writeAttrEntry("LengthSnapLength", ATTR_DOUBLE, d.lengthSnapLength);
    this.writeAttrEntry("AnglePrecision", ATTR_INT32, d.anglePrecision);
    this.writeAttrEntry("AngleSnapEnabled", ATTR_BOOL, d.angleSnapEnabled);
    this.writeAttrEntry("SnapAngle", ATTR_DOUBLE, d.snapAngle);
    this.writeAttrEntry("SuppressUnitsDisplay", ATTR_BOOL, d.suppressUnitsDisplay);
    this.writeAttrEntry("ForceInchDisplay", ATTR_BOOL, d.forceInchDisplay);
    unitOffsets.AreaUnit = this.writeAttrEntry("AreaUnit", ATTR_INT32, d.areaUnit);
    unitOffsets.VolumeUnit = this.writeAttrEntry("VolumeUnit", ATTR_INT32, d.volumeUnit);
    this.writeAttrEntry("AreaPrecision", ATTR_INT32, d.areaPrecision);
    this.writeAttrEntry("VolumePrecision", ATTR_INT32, d.volumePrecision);
    this.str("");
    return unitOffsets;
  }
  writeModelProperties() {
    this.newObject("CAttributeContainer", 0);
    this.entityPreamble(0);
    this.newObject("CAttributeNamed", 1);
    this.entityPreamble(0);
    this.u32(0);
    this.str("ModelProperties");
    this.writeAttrEntry("IsClassified", ATTR_BOOL, false);
    this.writeAttrEntry("IsDynamic", ATTR_BOOL, false);
    this.writeAttrEntry("IsLive", ATTR_BOOL, false);
    this.str("");
    this.nullRef();
    this.zeros(6);
  }
  writeModelCamera() {
    const d = this.d;
    this.newObject("CCamera", 5);
    const bodyOffset = this.len;
    const body = packCameraBody({
      eye: d.cameraEye,
      target: d.cameraTarget,
      up: d.cameraUp,
      clipNear: d.cameraClipNear,
      clipFar: d.cameraClipFar,
      perspective: d.cameraPerspective,
      fov: d.cameraFov,
      orthoHeight: d.cameraOrthoHeight,
      windowParams: d.cameraWindowParams,
      aspectRatio: d.cameraAspectRatio,
      fovIsHeight: d.cameraFovIsHeight,
      cameraFlag: d.cameraFlag,
      description: d.cameraDescription,
      imageWidth: d.cameraImageWidth,
      is2d: d.cameraIs2d,
      scale2d: d.cameraScale2d,
      center2d: d.cameraCenter2d
    });
    this.appendBytes(body);
    return [bodyOffset, body.length];
  }
  writeRenderingOptions() {
    this.entityPreamble(0);
    const roStart = this.len;
    const fields = [];
    const overrides = this.d.workingStyleItems;
    const styleU8 = (defaultVal, styleItem) => {
      if (styleItem !== void 0 && overrides.has(styleItem)) {
        return overrides.get(styleItem) !== 0 ? 1 : 0;
      }
      return defaultVal;
    };
    const styleU322 = (defaultVal, styleItem) => {
      if (styleItem !== void 0 && overrides.has(styleItem)) {
        return Math.trunc(overrides.get(styleItem)) >>> 0;
      }
      return defaultVal;
    };
    const styleF64 = (defaultVal, styleItem) => overrides.has(styleItem) ? overrides.get(styleItem) : defaultVal;
    const roU8 = (val, styleItem) => {
      if (styleItem !== void 0) fields.push([styleItem, this.len, true]);
      this.u8(styleU8(val, styleItem));
    };
    const roU32 = (val, styleItem) => {
      if (styleItem !== void 0) fields.push([styleItem, this.len, false]);
      this.u32(styleU322(val, styleItem));
    };
    const roRgba = (rgba, styleItem) => {
      if (styleItem !== void 0) {
        fields.push([styleItem, this.len, false]);
        if (overrides.has(styleItem)) {
          const [r, g, b, a] = unpackAbgr(overrides.get(styleItem));
          this.rgba(r, g, b, a);
          return;
        }
      }
      this.rgba(rgba[0], rgba[1], rgba[2], rgba[3]);
    };
    const d = this.d;
    roU32(2, 2001);
    roU8(0, 2004);
    roU8(1, 2005);
    roU8(0, 1012);
    roU32(1, 1e3);
    roRgba(DEFAULT_BACKGROUND_COLOR, 4e3);
    roRgba(DEFAULT_FOREGROUND_COLOR, 1014);
    roRgba(DEFAULT_HIGHLIGHT_COLOR, 7e3);
    roRgba(DEFAULT_CONSTRUCTION_COLOR, 7002);
    roU8(d.displayShadows ? 1 : 0);
    roU8(d.displayInstanceAxes ? 1 : 0);
    roU8(0, 7011);
    roU8(1, 2007);
    roU32(1, 1002);
    roU8(0, 1004);
    roU32(4, 1005);
    roU8(1, 1006);
    roU32(2, 1007);
    roU8(0, 1008);
    roU32(3, 1009);
    roU8(0, 1010);
    roU32(4, 1011);
    roU8(d.drawProfilesOnly ? 1 : 0);
    roU8(0, 7010);
    this.u32(0);
    roRgba(DEFAULT_FACE_FRONT_COLOR, 2002);
    roRgba(DEFAULT_FACE_BACK_COLOR, 2003);
    this.f64(d.inactiveFade);
    this.f64(d.instanceFade);
    roU8(d.inactiveHidden ? 1 : 0);
    roU8(d.instanceHidden ? 1 : 0);
    roU8(d.displayFog ? 1 : 0);
    roRgba(d.fogColor);
    roU8(d.fogUseBkColor ? 1 : 0);
    this.f64(d.fogStartDist);
    this.f64(d.fogEndDist);
    this.u32(1);
    roU32(0, 1001);
    roU8(1, 7008);
    roU8(d.displayText ? 1 : 0);
    roU8(d.displayDims ? 1 : 0);
    roU8(0, 7012);
    roRgba(DEFAULT_SKY_COLOR, 4001);
    roRgba(DEFAULT_HORIZON_COLOR, 4007);
    roRgba(DEFAULT_GROUND_COLOR, 4003);
    roU8(0, 4002);
    roU8(0, 4004);
    roU8(1, 4006);
    roU32(50, 4005);
    roRgba(DEFAULT_SECTION_ACTIVE_COLOR, 7003);
    roRgba(DEFAULT_SECTION_INACTIVE_COLOR, 7004);
    roRgba(DEFAULT_SECTION_CUT_COLOR, 7005);
    roU32(3, 7014);
    this.u32(styleU322(3, 7013));
    roU32(0, 2006);
    this.u8(styleU8(1, 1016));
    this.f64(d.creaseAngleRad);
    roU8(d.showViewName ? 1 : 0);
    roRgba(DEFAULT_LOCKED_COLOR, 7001);
    roU8(0, 5e3);
    this.f64(styleF64(0.5, 2008));
    roU8(0, 1015);
    this.u8(styleU8(1, 8e3));
    this.f64(styleF64(1, 8001));
    this.u8(styleU8(0, 8002));
    this.f64(styleF64(0.5, 8003));
    const roLen = this.len - roStart;
    fields.sort((a, b) => a[0] - b[0]);
    return [roStart, roLen, fields];
  }
  writeComponentAndMaterialManager() {
    this.u32(0);
    this.u32(1);
    if (this.d.modelAttributeDicts.length > 0) {
      this.newObject("CAttributeContainer", 0);
      this.entityPreamble(0);
      for (const [dname, dentries] of this.d.modelAttributeDicts) {
        this.writeTypedAttrDict(dname, dentries);
      }
      this.nullRef();
      this.encodePid(0);
    } else if (this.d.geoReferenceEntries.length > 0) {
      this.newObject("CAttributeContainer", 0);
      this.entityPreamble(0);
      this.newObject("CAttributeNamed", 1);
      this.entityPreamble(0);
      this.u32(0);
      this.str("GeoReference");
      for (const [k, tag, val] of this.d.geoReferenceEntries) {
        this.writeAttrEntry(k, tag, val);
      }
      this.str("");
      this.u32(0);
      this.nullRef();
      this.encodePid(0);
    } else {
      this.entityPreamble(0);
    }
    this.zeros(3);
    this.u8(1);
    this.u8(1);
    this.entityPreamble(0);
    this.zeros(5);
    const materialCountPos = this.len;
    this.u32(0);
    const materialInsertPos = this.len;
    const materialBaseSlot = this.nextSlot;
    return [materialCountPos, materialInsertPos, materialBaseSlot];
  }
  writeLayerManager() {
    this.nullRef();
    this.entityPreamble(0);
    const layerCountPos = this.len;
    const origLayerCount = 1;
    this.u32(origLayerCount);
    const layer0Slot = this.newObject("CLayer", 3);
    const middleClassSlot = { CLayer: this.classSlot.CLayer };
    if (this.d.layer0AttributeDicts.length > 0) {
      this.newObject("CAttributeContainer", 0);
      this.entityPreamble(0);
      for (const [dname, dentries] of this.d.layer0AttributeDicts) {
        this.writeTypedAttrDict(dname, dentries);
      }
      this.nullRef();
      this.encodePid(LAYER0_PID);
    } else {
      this.entityPreamble(LAYER0_PID);
    }
    this.str("Layer0");
    this.u8(this.d.layer0Hidden ? 1 : 0);
    this.u16(0);
    this.encodePid(LAYER0_MATERIAL_PID);
    this.str("Layer_Layer0");
    this.u16(256);
    this.rgba(...this.d.layer0Color);
    this.str("");
    this.u32(0);
    this.u32(0);
    this.f64(0.5);
    this.u8(0);
    this.u32(0);
    const layerInsertPos = this.len;
    const layerWriterBaseSlot = this.nextSlot;
    const activeLayerRefPos = this.len;
    this.backref(layer0Slot);
    return [
      layerCountPos,
      origLayerCount,
      layerInsertPos,
      layerWriterBaseSlot,
      activeLayerRefPos,
      middleClassSlot
    ];
  }
  writeDefinitionAndRootLists() {
    const defCountPos = this.len;
    const origDefCount = 0;
    this.u32(origDefCount);
    const rootCountPos = this.len;
    const origRootCount = 0;
    this.u32(origRootCount);
    const tailPos = this.len;
    const scaffoldNextSlot = this.nextSlot;
    return [defCountPos, origDefCount, rootCountPos, origRootCount, tailPos, scaffoldNextSlot];
  }
  writeShadowInfo(tailPos) {
    const d = this.d;
    this.u32(0);
    this.u16(0);
    this.entityPreamble(0);
    const shadowStart = this.len;
    this.u32(d.shadowTime);
    this.u8(d.daylightSavings ? 1 : 0);
    this.str(d.city);
    this.str(d.country);
    this.f64(d.longitude);
    this.f64(d.latitude);
    this.f64(d.tzOffset);
    this.f64(d.northAngle);
    this.f64(d.northDirX);
    this.f64(d.northDirY);
    this.u8(d.displayNorth ? 1 : 0);
    this.u8(d.displayOnAllFaces ? 1 : 0);
    this.u8(d.displayOnGroundPlane ? 1 : 0);
    this.u8(d.edgesCastShadows ? 1 : 0);
    this.u32(d.shadowLight);
    this.u32(d.shadowDark);
    const shadowLen = this.len - shadowStart;
    const pageListTailRel = this.len - tailPos;
    this.u8(d.useSunForAllShading ? 1 : 0);
    return [shadowStart - tailPos, shadowLen, pageListTailRel];
  }
  writePageList() {
    this.entityPreamble(0);
    this.u32(0);
    this.nullRef();
  }
  writeModelAxes() {
    this.zeros(3);
    this.entityPreamble(0);
    this.u8(1);
    this.u8(1);
    this.zeros(5);
    this.f64(0);
    this.f64(0);
    this.f64(0);
    this.f64(1);
    this.f64(0);
    this.f64(0);
    this.f64(0);
    this.f64(1);
    this.f64(0);
    this.f64(0);
    this.f64(0);
    this.f64(1);
    this.zeros(68);
  }
  writeSkFont(faceName, pointSize, pid, flags = 0, useWorldSize = false, worldSize = 1) {
    const slot = this.newObject("CSkFont", 1);
    this.entityPreamble(pid);
    this.str(faceName);
    this.u16(flags);
    this.u32(pointSize);
    this.u8(useWorldSize ? 1 : 0);
    this.f64(worldSize);
    return slot;
  }
  writeDimensionStyle() {
    const d = this.d;
    this.entityPreamble(0);
    const dimFontSlot = this.writeSkFont(
      d.dimFontName,
      d.dimFontPointSize,
      DIM_STYLE_FONT_PID,
      d.dimFontFlags,
      d.dimFontUseWorldSize,
      d.dimFontWorldSize
    );
    this.u8(0);
    this.u8(1);
    this.u32(4);
    this.u32(8);
    this.u32(1);
    this.u32(3);
    this.u32(8);
    this.u8(0);
    this.rgba(...DEFAULT_LOCKED_COLOR);
    this.u8(1);
    this.u8(0);
    this.f64(0.5);
    this.u8(0);
    this.f64(8);
    this.rgba(48, 48, 48, 255);
    this.u8(0);
    this.zeros(3);
    this.u8(1);
    this.zeros(3);
    return dimFontSlot;
  }
  writeTextStyleAndFontManager(tailPos, dimFontSlot) {
    const d = this.d;
    const fontRefs = [];
    this.entityPreamble(0);
    fontRefs.push(this.len - tailPos);
    const textFontSlot = this.writeSkFont(
      d.textFontName,
      d.textFontPointSize,
      TEXT_STYLE_FONT_PID,
      d.textFontFlags,
      d.textFontUseWorldSize,
      d.textFontWorldSize
    );
    this.u32(2);
    this.u32(1);
    this.u8(0);
    this.u32(3);
    this.u8(1);
    this.rgba(32, 32, 32, 255);
    this.rgba(32, 32, 32, 255);
    fontRefs.push(this.len - tailPos);
    this.backref(textFontSlot);
    this.entityPreamble(0);
    this.u32(2);
    fontRefs.push(this.len - tailPos);
    this.backref(dimFontSlot);
    fontRefs.push(this.len - tailPos);
    this.backref(textFontSlot);
    this.u16(0);
    return fontRefs;
  }
  writeStyleProperties(properties, overrides) {
    this.u32(properties.length);
    const itemsStart = this.len;
    for (const [keyId, kind, defaultVal] of properties) {
      this.u32(keyId);
      if (kind === null) {
        this.u32(0);
        continue;
      }
      const value = overrides.has(keyId) ? overrides.get(keyId) : defaultVal;
      this.u32(1);
      this.u32(kind);
      if (kind === STYLE_BOOL) {
        this.u8(value !== 0 ? 1 : 0);
      } else if (kind === STYLE_UINT32) {
        this.u32(Math.trunc(value) >>> 0);
      } else if (kind === STYLE_FLOAT32) {
        this.f32(value);
      } else if (kind === STYLE_FLOAT64) {
        this.f64(value);
      } else {
        throw new Error(`unsupported style property kind ${kind}`);
      }
    }
    return itemsStart;
  }
  writeSkpStyle(name, description, guid, pid, overrides) {
    const slot = this.newObject("CSkpStyle", 2);
    this.entityPreamble(pid);
    const guidOffset = this.len;
    this.uuid(guid);
    this.str("");
    this.u32(3);
    this.str(name);
    this.str(description);
    const itemsOffset = this.writeStyleProperties(DEFAULT_STYLE_PROPERTIES, overrides);
    return [slot, guidOffset, itemsOffset];
  }
  writeStyleManager(tailPos) {
    const d = this.d;
    this.entityPreamble(0);
    this.u32(1);
    const styleObjectTailRel = this.len - tailPos;
    const [savedSlot, savedGuidOff, savedItemsOff] = this.writeSkpStyle(
      d.savedStyleName,
      d.savedStyleDescription,
      d.savedStyleGuid,
      SAVED_STYLE_PID,
      d.savedStyleItems
    );
    const selectedRefTailRel = this.len - tailPos;
    this.backref(savedSlot);
    const workingRefTailRel = this.len - tailPos;
    const [, workingGuidOff, workingItemsOff] = this.writeSkpStyle(
      d.workingStyleName,
      d.workingStyleDescription,
      d.workingStyleGuid,
      0,
      d.workingStyleItems
    );
    this.u8(d.activeStyleChanged ? 1 : 0);
    return [
      styleObjectTailRel,
      [selectedRefTailRel, workingRefTailRel],
      savedGuidOff - tailPos,
      workingGuidOff - tailPos,
      savedItemsOff - tailPos,
      workingItemsOff - tailPos,
      DEFAULT_STYLE_PROPERTIES.length
    ];
  }
  writeWatermarkManagerAndTrailer() {
    const displayWm = (this.d.workingStyleItems.get(5e3) ?? 0) !== 0;
    this.entityPreamble(0);
    this.u32(0);
    this.u32(0);
    this.u8(displayWm ? 1 : 0);
    this.u32(0);
  }
};
function buildBlankV17(defaults) {
  const d = defaults ? { ...defaultClassicDefaults(), ...defaults } : defaultClassicDefaults();
  const b = new BlankArchiveBuilder(d);
  const modelGuidOffset = b.writeFileHeader();
  b.writeVersionMap();
  const [pidCounterOffset, noScaleMaskOffset] = b.writeModelPreamble();
  const unitOptionOffsets = b.writeOptionsProviders();
  b.writeModelProperties();
  const [cameraBodyOffset, cameraBodyLen] = b.writeModelCamera();
  const [roOffset, roLen, roFields] = b.writeRenderingOptions();
  const [matCountPos, matInsertPos, matBaseSlot] = b.writeComponentAndMaterialManager();
  const [
    layerCountPos,
    origLayerCount,
    layerInsertPos,
    layerWriterBaseSlot,
    activeLayerRefPos,
    scaffoldClassSlot
  ] = b.writeLayerManager();
  const [
    defCountPos,
    origDefCount,
    rootCountPos,
    origRootCount,
    tailPos,
    scaffoldNextSlot
  ] = b.writeDefinitionAndRootLists();
  const [shadowTailRel, shadowLen, pageListTailRel] = b.writeShadowInfo(tailPos);
  b.writePageList();
  b.writeModelAxes();
  const dimFontSlot = b.writeDimensionStyle();
  const fontTailRefs = b.writeTextStyleAndFontManager(tailPos, dimFontSlot);
  const [
    styleObjectTailRel,
    styleTailRefs,
    savedGuidTailRel,
    workingGuidTailRel,
    savedItemsTailRel,
    workingItemsTailRel,
    styleItemCount
  ] = b.writeStyleManager(tailPos);
  b.writeWatermarkManagerAndTrailer();
  return {
    data: b.toUint8Array(),
    modelGuidOffset,
    pidCounterOffset,
    nextPid: INITIAL_NEXT_PERSISTENT_ID,
    noScaleMaskOffset,
    unitOptionOffsets,
    attrContainerSlot: b.classSlot.CAttributeContainer,
    attributeNamedSlot: b.classSlot.CAttributeNamed,
    ccameraSlot: b.classSlot.CCamera,
    cameraBodyOffset,
    cameraBodyLen,
    renderingOptionsOffset: roOffset,
    renderingOptionsLen: roLen,
    renderingOptionFields: roFields,
    materialCountPos: matCountPos,
    materialInsertPos: matInsertPos,
    materialBaseSlot: matBaseSlot,
    layerCountPos,
    origLayerCount,
    layerInsertPos,
    layerWriterBaseSlot,
    activeLayerRefPos,
    defCountPos,
    origDefCount,
    rootCountPos,
    origRootCount,
    tailPos,
    scaffoldNextSlot,
    scaffoldClassSlot,
    shadowInfoTailRel: shadowTailRel,
    shadowInfoLen: shadowLen,
    pageListTailRel,
    fontTailRefs,
    styleObjectTailRel,
    styleTailRefs,
    tailRefPositions: [...fontTailRefs, ...styleTailRefs],
    savedStyleGuidTailRel: savedGuidTailRel,
    workingStyleGuidTailRel: workingGuidTailRel,
    savedStyleItemsTailRel: savedItemsTailRel,
    workingStyleItemsTailRel: workingItemsTailRel,
    styleItemCount,
    dimFontName: d.dimFontName,
    dimFontFlags: d.dimFontFlags,
    dimFontPointSize: d.dimFontPointSize,
    dimFontUseWorldSize: d.dimFontUseWorldSize,
    dimFontWorldSize: d.dimFontWorldSize
  };
}
var LegacyParseError = class extends Error {
};
var STR_MARKER = new Uint8Array([255, 254, 255]);
var MAX_V20_FILLER_PAD = 29;
var MAX_LEGACY_DEPTH = 64;
function bytesEqual2(a, b) {
  if (a.length !== b.length) return false;
  for (let i2 = 0; i2 < a.length; i2++) if (a[i2] !== b[i2]) return false;
  return true;
}
function findCountAfterV20Filler(data, countPos, limit, ar) {
  let markerAt = -1;
  for (let i2 = countPos; i2 < countPos + 12 && i2 + 4 <= data.length; i2++) {
    if (data[i2] === 255 && data[i2 + 1] === 254 && data[i2 + 2] === 255) {
      markerAt = i2;
      break;
    }
  }
  if (markerAt < 0) return null;
  if (data[markerAt + 3] !== 0) return null;
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  for (let pad = 1; pad <= MAX_V20_FILLER_PAD; pad += 4) {
    const at = markerAt + 4 + pad;
    if (at + 4 > data.length) break;
    const count = view.getUint32(at, true);
    if (count > 0 && count <= limit && (ar === void 0 || plausibleListTag(ar, data, at + 4))) {
      return { count, next: at + 4 };
    }
  }
  return null;
}
function retryCountAfterV20Filler(r, countPos, limit, ar) {
  const hit = findCountAfterV20Filler(r.data, countPos, limit, ar);
  if (hit === null) return null;
  r.pos = hit.next;
  return hit.count;
}
function findEmptyRootAfterV20Filler(data, countPos) {
  let markerAt = -1;
  for (let i2 = countPos; i2 < countPos + 12 && i2 + 4 <= data.length; i2++) {
    if (data[i2] === 255 && data[i2 + 1] === 254 && data[i2 + 2] === 255) {
      markerAt = i2;
      break;
    }
  }
  if (markerAt < 0 || data[markerAt + 3] !== 0) return null;
  const rootCountAt = markerAt + 4 + 13;
  if (rootCountAt + 4 > data.length) return null;
  for (let i2 = markerAt + 3; i2 < rootCountAt + 4; i2++) if (data[i2] !== 0) return null;
  return rootCountAt;
}
function plausibleListTag(ar, data, at) {
  if (at + 2 > data.length) return false;
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  const t = view.getUint16(at, true);
  if (t === 0 || t === 32767 || t === 65535) return true;
  if (t & 32768) {
    const ent = ar.slots.get(t & 32767);
    return ent !== void 0 && ent[0] === "class";
  }
  return t < ar.nextSlot;
}
function findBytes(data, needle, start = 0, end = data.length) {
  const nlen = needle.length;
  const limit = end - nlen;
  outer: for (let i2 = start; i2 <= limit; i2++) {
    for (let j = 0; j < nlen; j++) {
      if (data[i2 + j] !== needle[j]) continue outer;
    }
    return i2;
  }
  return -1;
}
function findPattern(data, pattern, start = 0, end = data.length) {
  const patLen = pattern.length;
  const limit = end - patLen;
  outer: for (let i2 = start; i2 <= limit; i2++) {
    for (let j = 0; j < patLen; j++) {
      const want = pattern[j];
      if (want !== null && data[i2 + j] !== want) continue outer;
    }
    return i2;
  }
  return -1;
}
function asciiBytes(s) {
  return s.split("").map((c) => c.charCodeAt(0));
}
function matchesAscii(data, offset, str) {
  if (offset + str.length > data.length) return false;
  for (let i2 = 0; i2 < str.length; i2++) {
    if (data[offset + i2] !== str.charCodeAt(i2)) return false;
  }
  return true;
}
function toHex(data) {
  let s = "";
  for (let i2 = 0; i2 < data.length; i2++) {
    const h = data[i2].toString(16).toUpperCase();
    s += h.length === 1 ? "0" + h : h;
  }
  return s;
}
function isClassRef(data, p, slot) {
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  if (slot < 32767) {
    return p + 2 <= data.length && view.getUint16(p, true) === (32768 | slot);
  }
  return p + 6 <= data.length && view.getUint16(p, true) === 32767 && view.getUint32(p + 2, true) === (2147483648 | slot) >>> 0;
}
var R = class {
  constructor(data, pos = 0) {
    this.data = data;
    this.pos = pos;
    this.view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  }
  u8() {
    const v = this.data[this.pos];
    this.pos += 1;
    return v;
  }
  u16() {
    const v = this.view.getUint16(this.pos, true);
    this.pos += 2;
    return v;
  }
  i16() {
    const v = this.view.getInt16(this.pos, true);
    this.pos += 2;
    return v;
  }
  u32() {
    const v = this.view.getUint32(this.pos, true);
    this.pos += 4;
    return v;
  }
  i32() {
    const v = this.view.getInt32(this.pos, true);
    this.pos += 4;
    return v;
  }
  f32() {
    const v = this.view.getFloat32(this.pos, true);
    this.pos += 4;
    return v;
  }
  f64() {
    const v = this.view.getFloat64(this.pos, true);
    this.pos += 8;
    return v;
  }
  f64s(n) {
    const out = [];
    for (let i2 = 0; i2 < n; i2++) out.push(this.f64());
    return out;
  }
  raw(n) {
    const v = this.data.subarray(this.pos, this.pos + n);
    this.pos += n;
    return v;
  }
  peek(n) {
    return this.data.subarray(this.pos, this.pos + n);
  }
  peekU16() {
    return this.view.getUint16(this.pos, true);
  }
  utf16() {
    if (!bytesEqual2(this.peek(3), STR_MARKER)) {
      throw new LegacyParseError(`expected a string record ${this.ctx()}`);
    }
    this.pos += 3;
    let n = this.u8();
    if (n === 255) {
      n = this.u16();
      if (n === 65535) {
        n = this.u32();
      }
    }
    const bytes = this.raw(2 * n);
    return new TextDecoder("utf-16le").decode(bytes);
  }
  ctx(back = 16, fwd = 32) {
    const p = this.pos;
    const before = toHex(this.data.subarray(Math.max(0, p - back), p));
    const after = toHex(this.data.subarray(p, p + fwd));
    return `@0x${p.toString(16)}: ...${before} | ${after}...`;
  }
};
var Archive = class {
  constructor(data, ver) {
    this.slots = /* @__PURE__ */ new Map();
    this.classSlot = /* @__PURE__ */ new Map();
    this.firstClassSlot = /* @__PURE__ */ new Map();
    this.classSchema = /* @__PURE__ */ new Map();
    this.currentClass = null;
    this.currentObjSlot = null;
    this.pids = /* @__PURE__ */ new Map();
    this.nextSlot = 0;
    this.walkBase = 0;
    this.walkStart = 0;
    this.readers = {};
    this.currentLoop = null;
    this.inEntityList = false;
    this.seenLineStyle = false;
    this.layerSlots = /* @__PURE__ */ new Set();
    this.burns = [];
    this.cumDelta = 0;
    this.annotWatermark = null;
    this.burnStack = [];
    this.rootStoppedEarly = false;
    this.unreadRootEntities = 0;
    this.inlineStack = [];
    this.onDefinitionDone = null;
    this.prebuilt = /* @__PURE__ */ new Map();
    this.releasedSpans = [];
    this.clineTail = null;
    this.depth = 0;
    this.data = data;
    this.ver = ver;
    this.hasPid = ver >= 17;
    this.r = new R(data);
  }
  alloc(entry) {
    const s = this.nextSlot;
    this.slots.set(s, entry);
    this.nextSlot += 1;
    return s;
  }
  readObject(r, expect = null) {
    const tag = r.u16();
    if (tag === 0) {
      return [null, null, null];
    }
    if (tag === 32767) {
      const big = r.u32();
      if (big & 2147483648) {
        return this.newOfClass(r, big & 2147483647, expect);
      }
      return this.backref(big, r);
    }
    if (tag === 65535) {
      const schema = r.u16();
      const namelen = r.u16();
      if (namelen > 40) {
        throw new LegacyParseError(`implausible class name length ${r.ctx()}`);
      }
      const nameBytes = r.raw(namelen);
      const name = new TextDecoder("utf-8").decode(nameBytes);
      this.alloc(["class", name, schema]);
      this.classSlot.set(name, this.nextSlot - 1);
      if (!this.firstClassSlot.has(name)) {
        this.firstClassSlot.set(name, this.nextSlot - 1);
      }
      this.classSchema.set(name, schema);
      return this.newObj(r, name);
    }
    if (tag & 32768) {
      return this.newOfClass(r, tag & 32767, expect);
    }
    return this.backref(tag, r);
  }
  newOfClass(r, cslot, expect) {
    let ent = this.slots.get(cslot);
    if (ent === void 0) {
      if (expect === null) {
        throw new LegacyParseError(`class-ref to unknown slot ${cslot} ${r.ctx()}`);
      }
      const newEnt = ["class", expect, null];
      this.slots.set(cslot, newEnt);
      this.classSlot.set(expect, cslot);
      ent = newEnt;
    }
    if (ent[0] !== "class") {
      throw new LegacyParseError(`class-ref to non-class slot ${cslot} (${ent[1]}) ${r.ctx()}`);
    }
    return this.newObj(r, ent[1]);
  }
  newObj(r, name) {
    if (this.depth >= MAX_LEGACY_DEPTH) {
      throw new SkpParseError(
        `legacy archive object nesting exceeds maximum depth (${MAX_LEGACY_DEPTH})`,
        { stage: "legacy_walk", offset: r.pos }
      );
    }
    this.inEntityList = false;
    const slot = this.alloc(["obj", name, null]);
    const reader = this.readers[name];
    if (reader === void 0) {
      throw new LegacyParseError(`no reader for class ${name} ${r.ctx()}`);
    }
    const prevClass = this.currentClass;
    const prevSlot = this.currentObjSlot;
    this.currentClass = name;
    this.currentObjSlot = slot;
    this.depth += 1;
    let value;
    try {
      value = reader(this, r);
    } finally {
      this.depth -= 1;
      this.currentClass = prevClass;
      this.currentObjSlot = prevSlot;
    }
    this.slots.set(slot, ["obj", name, value]);
    if (name === "CComponentDefinition" && value && this.onDefinitionDone) {
      this.onDefinitionDone(slot, value);
    }
    if (name === "CDimensionLinear" || name === "CText") {
      this.annotWatermark = this.nextSlot;
    }
    return [slot, name, value];
  }
  // 0xffff CLayer, a class-ref to a CLayer already in classSlot, or —
  // when `unmatchedClassRef` — any short 0x8000 class-ref. The last form
  // is only for the throwaway slot-base probe, which numbers from 1<<20 so
  // the file's 0x8000|real_slot will not match classSlot.
  clayerRecordAt(at, unmatchedClassRef = false) {
    if (at + 2 > this.data.length) return false;
    const tag = this.data[at] | this.data[at + 1] << 8;
    if (tag === 65535 && at + 12 <= this.data.length && (this.data[at + 4] | this.data[at + 5] << 8) === 6 && matchesAscii(this.data, at + 6, "CLayer")) {
      return true;
    }
    const layCs = this.classSlot.get("CLayer");
    if (layCs !== void 0 && isClassRef(this.data, at, layCs)) return true;
    if (unmatchedClassRef) {
      if ((tag & 32768) !== 0 && tag !== 65535) return true;
      if (tag === 32767 && at + 6 <= this.data.length) {
        return (this.data[at + 5] & 128) !== 0;
      }
    }
    return false;
  }
  // A tag may point at a line style right after its 21-byte tail: nothing
  // (u16 0) for a plain tag, the style written in full on first use (a new
  // CCustomLineStyle class record, or a class-ref once the class is known),
  // or a back-ref to the style object a previous tag already wrote. Only
  // these forms are consumed; everything else is left for the callers below.
  //
  // The slot-base probe (single- and no-material files) numbers from 1<<20,
  // so the file's own class-refs and back-refs cannot be looked up there:
  // a class-ref is matched through its distance from the CLayer class-ref
  // (the same in both numberings), and once a style has been read, any
  // other plain object ref at this position is the style's back-ref.
  readClayerLineStyle(r) {
    if (r.pos + 2 > this.data.length) return "";
    const tag = r.peekU16();
    const cls = "CCustomLineStyle";
    const probing = this.walkBase >= 1 << 20;
    const matchesClsSlot = (refSlot) => {
      let cs = this.classSlot.get(cls);
      if (cs === void 0) return false;
      if (probing) {
        const cs0 = this.firstClassSlot.get(cls);
        const lay = this.classSlot.get("CLayer");
        const lay0 = this.firstClassSlot.get("CLayer");
        if (cs0 !== void 0 && cs === cs0 && lay !== void 0 && lay0 !== void 0) {
          cs += lay - lay0;
        }
      }
      return cs === refSlot;
    };
    const matchesObjSlot = (objSlot) => {
      if (probing) return this.seenLineStyle;
      const slot = this.burns.length > 0 && objSlot >= this.burns[0][0] ? this.translateRef(objSlot) : objSlot;
      if (slot === null) return false;
      const ent = this.slots.get(slot);
      return ent !== void 0 && ent[0] === "obj" && ent[1] === cls;
    };
    if (tag === 65535) {
      const at = r.pos + 4;
      if (at + 2 + cls.length > this.data.length || (this.data[at] | this.data[at + 1] << 8) !== cls.length || !matchesAscii(this.data, at + 2, cls)) {
        return "";
      }
    } else if (tag === 0) {
      return "";
    } else if (tag === 32767) {
      if (r.pos + 6 > this.data.length) return "";
      const p = r.pos + 2;
      const big = (this.data[p] | this.data[p + 1] << 8 | this.data[p + 2] << 16 | this.data[p + 3] << 24) >>> 0;
      if ((big & 2147483648) !== 0) {
        if (!matchesClsSlot((big & 2147483647) >>> 0)) return "";
      } else if (!matchesObjSlot(big)) {
        return "";
      }
    } else if (tag & 32768) {
      if (!matchesClsSlot(tag & 32767)) return "";
    } else if (!matchesObjSlot(tag)) {
      return "";
    }
    const [, , val] = this.readObject(r, cls);
    return val && typeof val.name === "string" ? val.name : "";
  }
  // Colour CLayer ends in a 21-byte tail. Some v18 zero-material files
  // (custom tag listed first, then Layer0) write 12 zero bytes + u32 after
  // that, then another CLayer. Skip those 16 bytes only when they precede
  // a CLayer; leave a definition-list back-ref alone.
  skipClayerColourExt() {
    const pad = 12;
    const ext = 16;
    if (this.r.pos + ext + 2 > this.data.length) return;
    for (let i2 = 0; i2 < pad; i2++) {
      if (this.data[this.r.pos + i2] !== 0) return;
    }
    if (this.clayerRecordAt(this.r.pos + ext, true)) this.r.pos += ext;
  }
  // v18 template Layer0 after a custom tag: <parent u16><active u16><dc u32>.
  // Consume parent only when both u16s are already CLayer objects. A lone
  // back-ref then a definition count (usual layout) stays put.
  skipClayerParentRef(selfSlot) {
    if (this.r.pos + 4 > this.data.length || selfSlot === null) return;
    const a = this.data[this.r.pos] | this.data[this.r.pos + 1] << 8;
    const b = this.data[this.r.pos + 2] | this.data[this.r.pos + 3] << 8;
    if (!a || a & 32768 || a === 32767 || a === selfSlot) return;
    if (!b || b & 32768 || b === 32767) return;
    const ea = this.slots.get(a);
    const eb = this.slots.get(b);
    if (ea === void 0 || eb === void 0) return;
    if (ea[0] === "class" || eb[0] === "class") return;
    if (ea[1] !== "CLayer" || eb[1] !== "CLayer") return;
    if (this.r.pos + 6 < this.data.length && definitionStartsAt(this, this.data, this.r.pos + 6)) {
      return;
    }
    this.r.pos += 2;
  }
  // Extra CLayer records past declared layerCount (v18: count=1 custom
  // tag, then Layer0). Skip null separators; stop at the definition-list
  // anchor. `unmatchedClassRef` only on the throwaway probe.
  collectTrailingLayers(slotsOut, layersOut, unmatchedClassRef = false) {
    while (this.r.pos + 2 <= this.data.length) {
      const tag = this.r.peekU16();
      if (tag === 0) {
        this.r.pos += 2;
        continue;
      }
      if (!this.clayerRecordAt(this.r.pos, unmatchedClassRef)) break;
      const [s, , v] = this.readObject(this.r, "CLayer");
      if (v != null) {
        if (slotsOut) slotsOut.push(s);
        if (layersOut) layersOut.push([s, v]);
      }
    }
  }
  /** Map a FILE store-map index to the walker's numbering through the burn
   * bands. Returns the walker slot, or `null` when the reference points
   * INTO a band (a phantom, never-serialized connection point). */
  translateRef(slot) {
    let offset = 0;
    for (const [start, width] of this.burns) {
      if (slot < start) break;
      if (slot < start + width) return null;
      offset += width;
    }
    return slot - offset;
  }
  resolveEntityPid(fileSlot) {
    const walker = this.burns.length > 0 && fileSlot >= this.burns[0][0] ? this.translateRef(fileSlot) : fileSlot;
    if (walker === null) return null;
    const ent = this.slots.get(walker);
    if (ent === void 0 || ent[0] !== "obj") return null;
    const pid = this.pids.get(walker) ?? 0;
    return pid !== 0 ? pid : null;
  }
  /** The walker slot of the back-reference at the cursor, without moving
   * it; `null` when the next tag is anything else. */
  peekBackref(r) {
    if (r.pos + 2 > r.data.length) return null;
    const view = new DataView(r.data.buffer, r.data.byteOffset, r.data.byteLength);
    const tag = view.getUint16(r.pos, true);
    let slot;
    if (tag === 32767) {
      if (r.pos + 6 > r.data.length) return null;
      slot = view.getUint32(r.pos + 2, true);
      if (slot & 2147483648) return null;
    } else if (tag === 0 || tag & 32768) {
      return null;
    } else {
      slot = tag;
    }
    if (this.burns.length > 0 && slot >= this.burns[0][0]) {
      return this.translateRef(slot);
    }
    return slot;
  }
  backref(slot, r) {
    if (this.burns.length > 0 && slot >= this.burns[0][0]) {
      const walker = this.translateRef(slot);
      if (walker === null) {
        return [slot, "reserved", null];
      }
      slot = walker;
    }
    const ent = this.slots.get(slot);
    if (ent === void 0) {
      if (slot < this.walkBase) {
        return [slot, "premodel", null];
      }
      throw new LegacyParseError(`back-ref to unwalked slot ${slot} ${r.ctx()}`);
    }
    if (ent[0] === "class") {
      throw new LegacyParseError(`back-ref to class slot ${slot} ${r.ctx()}`);
    }
    return [slot, ent[1], ent[2]];
  }
};
function preamble(ar, r) {
  const [attrsSlot, , attrs] = ar.readObject(r, "CAttributeContainer");
  let pid = 0;
  if (ar.hasPid) {
    const mask = r.u8();
    for (let bit = 0; bit < 8; bit++) {
      if (mask & 1 << bit) {
        pid += r.u8() * 2 ** (8 * bit);
      }
    }
  }
  if (pid !== 0 && ar.currentObjSlot !== null && !ar.pids.has(ar.currentObjSlot)) {
    ar.pids.set(ar.currentObjSlot, pid);
  }
  return { attrs, pid, attrsSlot };
}
var FIRST_V4 = 4;
var FIRST_DIB_OBJECT = 6;
var FIRST_NAMED_INSTANCE = 5;
var FIRST_SINGLE_PREAMBLE_LINE_STYLE = 20;
function earlyPreamble(ar, r) {
  if (ar.ver < FIRST_V4) return { attrs: null, pid: 0, attrsSlot: null };
  return preamble(ar, r);
}
function drawbase(ar, r) {
  const b = r.raw(ar.ver < FIRST_V4 ? 5 : ar.ver < 5 ? 7 : 8);
  const view = new DataView(b.buffer, b.byteOffset, b.byteLength);
  const layCls = ar.classSlot.get("CLayer");
  const tag = r.peekU16();
  let layer;
  if (layCls !== void 0 && isClassRef(r.data, r.pos, layCls)) {
    ar.readObject(r, "CLayer");
    layer = 0;
  } else if (tag === 32767) {
    r.u16();
    const big = r.u32();
    if (big & 2147483648) {
      throw new LegacyParseError(`drawbase layer: unexpected class ${r.ctx()}`);
    }
    const slot = ar.burns.length > 0 && big >= ar.burns[0][0] ? ar.translateRef(big) : big;
    layer = slot !== null && ar.layerSlots.has(slot) ? slot : 0;
  } else {
    layer = r.u16();
  }
  if (ar.ver < FIRST_V4) {
    return { mat: 0, hidden: 0, castsShadows: 1, receivesShadows: 1, soft: 0, smooth: 0, layer };
  }
  return {
    mat: view.getUint16(0, true),
    hidden: b[2],
    castsShadows: b[3],
    receivesShadows: b[4],
    soft: b[5],
    smooth: b[6],
    layer
  };
}
function readVertex(ar, r) {
  earlyPreamble(ar, r);
  return { k: "vertex", xyz: r.f64s(3) };
}
function readEdge(ar, r) {
  preamble(ar, r);
  const db = drawbase(ar, r);
  const [s1, n1] = ar.readObject(r, "CVertex");
  if (n1 !== "CVertex") {
    throw new LegacyParseError(`edge vertex pointer resolved to ${n1} ${r.ctx()}`);
  }
  const [s2, n2] = ar.readObject(r, "CVertex");
  if (n2 !== "CVertex") {
    throw new LegacyParseError(`edge vertex pointer resolved to ${n2} ${r.ctx()}`);
  }
  const [cs, cn, cv] = ar.readObject(r);
  if (cn !== null && cn !== "CCurve" && cn !== "CArcCurve") {
    throw new LegacyParseError(`edge curve pointer resolved to ${cn} ${r.ctx()}`);
  }
  return { k: "edge", db, curve: cs, curve_value: cv, v1: s1, v2: s2 };
}
function readCurveV3Edges(ar, r) {
  for (let i2 = 0; i2 < 2; i2++) {
    const [, en] = ar.readObject(r, "CEdge");
    if (en !== null && en !== "CEdge") {
      throw new LegacyParseError(`curve edge pointer resolved to ${en} ${r.ctx()}`);
    }
  }
}
function readCurve(ar, r) {
  earlyPreamble(ar, r);
  if (ar.ver < FIRST_V4) readCurveV3Edges(ar, r);
  r.u8();
  const n = r.u32();
  return { k: "curve", n };
}
function readArcCurve(ar, r) {
  earlyPreamble(ar, r);
  if (ar.ver < FIRST_V4) readCurveV3Edges(ar, r);
  r.raw(5);
  const v = r.f64s(14);
  return {
    k: "arccurve",
    params: {
      center: [v[0], v[1], v[2]],
      normal: [v[3], v[4], v[5]],
      xAxis: [v[6], v[7], v[8]],
      startAngle: v[9],
      endAngle: v[10],
      yAxis: [v[11], v[12], v[13]]
    }
  };
}
function registerBurn(ar, delta) {
  ar.burns.push([ar.annotWatermark + ar.cumDelta, delta]);
  ar.cumDelta += delta;
  ar.annotWatermark = null;
  if (ar.burnStack.length > 0) {
    ar.burnStack[ar.burnStack.length - 1] += 1;
  }
}
function readEdgeUse(ar, r) {
  earlyPreamble(ar, r);
  const [es] = ar.readObject(r, "CEdge");
  const sense = r.u8();
  const p0 = r.pos;
  const tag = r.u16();
  let ps;
  if (tag === 32767) {
    const big = r.u32();
    if (big & 2147483648) {
      throw new LegacyParseError(`edge-use parent is a new object ${r.ctx()}`);
    }
    ps = big;
  } else if (tag === 65535 || tag & 32768) {
    throw new LegacyParseError(`edge-use parent is a new object ${r.ctx()}`);
  } else {
    ps = tag !== 0 ? tag : null;
  }
  const expected = ar.currentLoop !== null ? ar.currentLoop + ar.cumDelta : null;
  if (ps !== expected) {
    const delta = typeof ps === "number" && expected !== null ? ps - expected : 0;
    if (delta > 0 && delta <= 4096 && ar.annotWatermark !== null) {
      registerBurn(ar, delta);
    } else {
      r.pos = p0;
      throw new LegacyParseError(`edge-use parent slot ${ps} != current loop ${expected} ${r.ctx()}`);
    }
  }
  return { k: "edgeuse", edge: es, sense };
}
function readLoop(ar, r) {
  const mySlot = ar.nextSlot - 1;
  const prev = ar.currentLoop;
  ar.currentLoop = mySlot;
  earlyPreamble(ar, r);
  r.raw(2);
  const uses = [];
  while (true) {
    if (r.peekU16() === 0) {
      r.pos += 2;
      break;
    }
    const [, , v] = ar.readObject(r, "CEdgeUse");
    uses.push(v);
  }
  ar.currentLoop = prev;
  return { k: "loop", uses };
}
function readFace(ar, r) {
  const pre = preamble(ar, r);
  const db = drawbase(ar, r);
  let attrs = pre.attrs;
  if (ar.ver < FIRST_V4 && attrs && typeof attrs === "object" && attrs.k === "material") {
    db.mat = pre.attrsSlot;
    attrs = null;
  }
  const plane = r.f64s(4);
  const nloops = r.u32();
  if (nloops > 1e4) {
    throw new LegacyParseError(`implausible loop count ${nloops} ${r.ctx()}`);
  }
  const loops = [];
  for (let i2 = 0; i2 < nloops; i2++) {
    const [, , v] = ar.readObject(r, "CLoop");
    loops.push(v);
  }
  const backMat = r.u16();
  return { k: "face", db, plane, loops, back_mat: backMat, attrs };
}
function readAttrContainer(ar, r) {
  preamble(ar, r);
  const children = [];
  while (true) {
    if (r.peekU16() === 0) {
      r.pos += 2;
      break;
    }
    const [, n, v] = ar.readObject(r, "CAttributeNamed");
    children.push([n, v]);
  }
  return { k: "attrs", children };
}
function readAttrNamed(ar, r) {
  preamble(ar, r);
  r.raw(4);
  const dictname = r.utf16();
  function readTyped(t, depth = 0) {
    if (t === 0) return [null, attrNull()];
    if (t === 2) {
      const v = r.u8();
      return [v, attrByte(v)];
    }
    if (t === 3) {
      const v = r.i16();
      return [v, attrShort(v)];
    }
    if (t === 4) {
      const v = r.i32();
      return [v, attrInt32(v)];
    }
    if (t === 5) {
      const v = r.f32();
      return [v, attrFloat(v)];
    }
    if (t === 6) {
      const v = r.f64();
      return [v, attrDouble(v)];
    }
    if (t === 7) {
      const v = r.u8();
      return [v, attrBool(v !== 0)];
    }
    if (t === 8) {
      const c = r.raw(4);
      return [[c[0], c[1], c[2], c[3]], attrColor(c[0], c[1], c[2], c[3])];
    }
    if (t === 9) {
      const v = r.u32();
      return [v, attrTime(v)];
    }
    if (t === 10) {
      const v = r.utf16();
      return [v, attrString(v)];
    }
    if (t === 12) {
      const v = r.f64();
      return [v, attrLength(v)];
    }
    if (t === 11) {
      if (depth >= MAX_LEGACY_DEPTH) {
        throw new SkpParseError(
          `legacy attribute array nesting exceeds maximum depth (${MAX_LEGACY_DEPTH})`,
          { stage: "legacy_walk", offset: r.pos }
        );
      }
      const n = r.u32();
      if (n > 1e5) {
        throw new LegacyParseError(`implausible attr array count ${r.ctx()}`);
      }
      const arr = [];
      const typedArr = [];
      for (let i2 = 0; i2 < n; i2++) {
        const [pv, tv] = readTyped(r.u8(), depth + 1);
        arr.push(pv);
        typedArr.push(tv);
      }
      return [arr, attrArray(typedArr)];
    }
    if (t === 17) {
      const p = r.f64s(3);
      return [p, attrPoint3d(p[0], p[1], p[2])];
    }
    if (t === 18) {
      const p = r.f64s(3);
      return [p, attrVector3d(p[0], p[1], p[2])];
    }
    throw new LegacyParseError(`unknown attribute value type 0x${t.toString(16)} ${r.ctx()}`);
  }
  const entries = {};
  const typedEntries = [];
  while (true) {
    const key = r.utf16();
    if (key === "") break;
    const [plainVal, typedVal] = readTyped(r.u8());
    entries[key] = plainVal;
    typedEntries.push([key, typedVal]);
  }
  if (ar.ver >= 7) r.u32();
  return { k: "dict", name: dictname, entries, typedEntries };
}
var DYNAMIC_ATTRIBUTES_DICT_NAME = "dynamic_attributes";
function stringifyAttrValue(value) {
  if (value === null || value === void 0) return "";
  if (Array.isArray(value)) return value.map(stringifyAttrValue).join(",");
  return String(value);
}
function extractLegacyDynamicProperties(attrs) {
  if (!attrs || typeof attrs !== "object") return {};
  for (const [, value] of attrs.children || []) {
    if (value && typeof value === "object" && value.name === DYNAMIC_ATTRIBUTES_DICT_NAME) {
      const entries = value.entries || {};
      const properties = {};
      for (const key of Object.keys(entries)) {
        properties[key] = stringifyAttrValue(entries[key]);
      }
      return properties;
    }
  }
  return {};
}
function extractLegacyAttributeDictionaries(attrs) {
  const out = {};
  if (!attrs || typeof attrs !== "object") return out;
  for (const [, value] of attrs.children || []) {
    if (!value || typeof value !== "object") continue;
    const name = value.name;
    if (typeof name !== "string") continue;
    out[name] = { ...out[name] || {}, ...value.entries || {} };
  }
  return out;
}
function extractLegacyTypedAttributeDictionaries(attrs) {
  const out = [];
  const byName = /* @__PURE__ */ new Map();
  if (!attrs || typeof attrs !== "object") return out;
  for (const [, value] of attrs.children || []) {
    if (!value || typeof value !== "object" || typeof value.name !== "string") continue;
    let idx = byName.get(value.name);
    if (idx === void 0) {
      idx = out.length;
      byName.set(value.name, idx);
      out.push([value.name, {}]);
    }
    const target = out[idx][1];
    for (const [k, tv] of value.typedEntries || []) {
      target[k] = tv;
    }
  }
  return out;
}
function readLayer(ar, r) {
  const pre = earlyPreamble(ar, r);
  const name = r.utf16();
  const mid = [];
  while (mid.length < 8 && !bytesEqual2(r.peek(3), STR_MARKER)) {
    mid.push(r.raw(1)[0]);
  }
  r.utf16();
  const flags = r.u16();
  if (flags & 255) {
    const tex = textureBlock(ar, r);
    r.raw(4);
    const lineStyle2 = ar.readClayerLineStyle(r);
    ar.skipClayerParentRef(ar.currentObjSlot);
    return { k: "layer", name, hidden: mid.length ? mid[0] : 0, rgba: tex.rgba, lineStyle: lineStyle2, attrs: pre.attrs };
  }
  const rgba = r.raw(4);
  r.utf16();
  r.raw(ar.ver < FIRST_V4 ? 17 : 21);
  const lineStyle = ar.readClayerLineStyle(r);
  ar.skipClayerColourExt();
  ar.skipClayerParentRef(ar.currentObjSlot);
  return { k: "layer", name, hidden: mid.length ? mid[0] : 0, rgba: Array.from(rgba), lineStyle, attrs: pre.attrs };
}
function readCustomLineStyle(ar, r) {
  earlyPreamble(ar, r);
  if (ar.ver < FIRST_SINGLE_PREAMBLE_LINE_STYLE) {
    earlyPreamble(ar, r);
  }
  const name = r.utf16();
  const pattern = r.utf16();
  const values = [r.f64(), r.f64(), r.f64()];
  ar.seenLineStyle = true;
  return { k: "linestyle", name, pattern, values };
}
function textureBlock(ar, r) {
  let s;
  let dib;
  if (ar.ver < FIRST_DIB_OBJECT) {
    s = null;
    dib = readDib(ar, r);
  } else {
    r.pos -= 1;
    preamble(ar, r);
    [s, , dib] = ar.readObject(r, "CDib");
    if (!(dib && typeof dib === "object" && dib.k === "dib")) {
      throw new LegacyParseError(`texture object is not a dib ${r.ctx()}`);
    }
  }
  const marker = findBytes(r.data, STR_MARKER, r.pos, r.pos + 28);
  if (marker - r.pos === 20) {
    r.u32();
  } else if (marker - r.pos !== 16) {
    throw new LegacyParseError(`texture size block misaligned ${r.ctx()}`);
  }
  const w = r.f64();
  const h = r.f64();
  const fname = r.utf16();
  const avg = r.raw(9);
  r.utf16();
  const blob = r.raw(8);
  const opacity = r.f64();
  const useOp = r.u8();
  const colorized = blob[0] === 2;
  return {
    rgba: [avg[5], avg[6], avg[7], 255],
    opacity,
    use_opacity: useOp,
    tex_dib: s,
    tex_data: s === null ? dib.data : null,
    tex_w: w,
    tex_h: h,
    tex_file: fname,
    colorized,
    colorize_type: blob[4] === 1 ? 1 : 0
  };
}
function readMaterial(ar, r) {
  const pre = earlyPreamble(ar, r);
  const name = r.utf16();
  const texflag = r.u16();
  const out = { k: "material", name, attrs: pre.attrs };
  if (texflag === 0) {
    const rgba = r.raw(4);
    r.utf16();
    r.raw(8);
    const opacity = r.f64();
    const useOp = r.u8();
    out.rgba = Array.from(rgba);
    out.opacity = opacity;
    out.use_opacity = useOp;
  } else {
    const tex = textureBlock(ar, r);
    out.rgba = tex.rgba;
    out.opacity = tex.opacity;
    out.use_opacity = tex.use_opacity;
    out.tex_dib = tex.tex_dib;
    out.tex_data = tex.tex_data;
    out.tex_w = tex.tex_w;
    out.tex_h = tex.tex_h;
    out.tex_file = tex.tex_file;
    out.colorized = tex.colorized;
    out.colorize_type = tex.colorize_type;
  }
  return out;
}
function readDib(ar, r) {
  const subtype = r.u32();
  const length = r.u32();
  if (length > r.data.length) {
    throw new LegacyParseError(`implausible dib length ${length} ${r.ctx()}`);
  }
  const data = r.raw(length);
  return { k: "dib", subtype, data };
}
function readFtc(ar, r) {
  preamble(ar, r);
  r.u32();
  const ks = r.f64s(24);
  const frontPinsCount = r.u32();
  const frontPins = [];
  for (let i2 = 0; i2 < frontPinsCount; i2++) frontPins.push(r.f64s(4));
  const backPinsCount = r.u32();
  const backPins = [];
  for (let i2 = 0; i2 < backPinsCount; i2++) backPins.push(r.f64s(4));
  const fflags = r.u32();
  const bflags = r.u32();
  return {
    k: "ftc",
    front: ks.slice(0, 9),
    back: ks.slice(12, 21),
    front_pins: frontPins,
    back_pins: backPins,
    front_projected: Boolean(fflags & 2),
    back_projected: Boolean(bflags & 2)
  };
}
function readCamera(ar, r) {
  r.raw(137);
  r.u16();
  r.utf16();
  r.raw(ar.ver >= 6 ? 33 : 8);
  return { k: "camera" };
}
function readThumbnail(ar, r) {
  if (ar.ver < FIRST_V4) {
    r.raw(129);
  } else {
    preamble(ar, r);
    ar.readObject(r, "CCamera");
  }
  const [, , dib] = ar.readObject(r, "CDib");
  return { k: "thumbnail", dib };
}
function readImage(ar, r) {
  preamble(ar, r);
  const db = drawbase(ar, r);
  const [ds] = ar.readObject(r);
  const xform = r.f64s(12);
  r.f64();
  if (ar.ver >= FIRST_NAMED_INSTANCE || bytesEqual2(r.peek(3), STR_MARKER)) {
    r.utf16();
  }
  const guid = ar.ver >= 14 ? r.raw(16) : new Uint8Array(0);
  return {
    k: "image",
    db,
    def: ds,
    xform,
    guid: guid.length === 16 ? guidFromWindowsBytes(guid) : ""
  };
}
function entityRef(ar, r) {
  const tag = r.u16();
  if (tag === 0) return null;
  if (tag === 32767) {
    const big = r.u32();
    if (big & 2147483648) {
      throw new LegacyParseError(`entity ref is a new object ${r.ctx()}`);
    }
    return big;
  }
  if (tag === 65535 || tag & 32768) {
    throw new LegacyParseError(`entity ref is a new object ${r.ctx()}`);
  }
  return tag;
}
function connectionPathsFull(ar, r) {
  const extra = entityRef(ar, r);
  const count1 = r.u32();
  if (count1 > 1e3) {
    throw new LegacyParseError(`implausible dimension path length ${r.ctx()}`);
  }
  const first = [];
  const firstNew = [];
  for (let i2 = 0; i2 < count1; i2++) {
    const [s, isNew] = pathRefFull(ar, r, i2 === 0);
    first.push(s);
    firstNew.push(isNew);
  }
  const count2 = r.u32();
  if (count2 > 1e3) {
    throw new LegacyParseError(`implausible dimension path length ${r.ctx()}`);
  }
  const second = [];
  for (let i2 = 0; i2 < count2; i2++) second.push(pathRef(ar, r, i2 === 0));
  return [extra, first, second, firstNew];
}
function pathRefFull(ar, r, member = false) {
  const tag = r.peekU16();
  let isNew = tag === 65535 || tag !== 32767 && (tag & 32768) !== 0;
  if (tag === 32767) {
    const view = new DataView(r.data.buffer, r.data.byteOffset, r.data.byteLength);
    isNew = (view.getUint32(r.pos + 2, true) & 2147483648) !== 0;
  }
  if (isNew) {
    const [slot] = ar.readObject(r);
    const inline = ar.inlineStack;
    if (member && inline && inline.length > 0) {
      inline[inline.length - 1].add(slot);
    }
    return [slot, true];
  }
  return [entityRef(ar, r), false];
}
function pathRef(ar, r, member = false) {
  return pathRefFull(ar, r, member)[0];
}
function readRelationship(ar, r) {
  preamble(ar, r);
  const a = entityRef(ar, r);
  const b = entityRef(ar, r);
  return { k: "relationship", refs: [a, b] };
}
function strictNextTag(ar, data, at, allowNull = true) {
  if (at + 2 > data.length) return false;
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  const t = view.getUint16(at, true);
  if (t === 0) return allowNull;
  if (t === 32767 || t === 65535) return true;
  if (t & 32768) {
    const ent = ar.slots.get(t & 32767);
    return ent !== void 0 && ent[0] === "class";
  }
  return false;
}
function readConstructionLine(ar, r) {
  preamble(ar, r);
  const db = drawbase(ar, r);
  const point = r.f64s(3);
  const direction = r.f64s(3);
  if (ar.ver < FIRST_V4) {
    return {
      k: "cline",
      db,
      point: [point[0], point[1], point[2]],
      direction: [direction[0], direction[1], direction[2]],
      start: null,
      end: null
    };
  }
  const [startParam, endParam] = r.f64s(2);
  let k = ar.clineTail;
  if (k === null) {
    const dflt2 = ar.ver === 17 ? 7 : 4;
    const order = [dflt2, ...[0, 4, 7].filter((c) => c !== dflt2)];
    for (const cand of order) {
      if (strictNextTag(ar, r.data, r.pos + cand, false)) {
        k = cand;
        break;
      }
    }
    if (k === null) {
      for (const cand of [4, 0, 7]) {
        if (strictNextTag(ar, r.data, r.pos + cand, true)) {
          k = cand;
          break;
        }
      }
    }
    if (k === null) k = 4;
    ar.clineTail = k;
  }
  r.raw(k);
  const huge = 1e20;
  const start = Math.abs(startParam) >= huge ? null : [point[0] + direction[0] * startParam, point[1] + direction[1] * startParam, point[2] + direction[2] * startParam];
  const end = Math.abs(endParam) >= huge ? null : [point[0] + direction[0] * endParam, point[1] + direction[1] * endParam, point[2] + direction[2] * endParam];
  return { k: "cline", db, point: [point[0], point[1], point[2]], direction: [direction[0], direction[1], direction[2]], start, end };
}
function readConstructionPoint(ar, r) {
  preamble(ar, r);
  const db = drawbase(ar, r);
  const pos = r.f64s(3);
  r.f64s(3);
  r.u8();
  return { k: "cpoint", db, pos };
}
function readSectionPlane(ar, r) {
  preamble(ar, r);
  const db = drawbase(ar, r);
  const view = new DataView(r.data.buffer, r.data.byteOffset, r.data.byteLength);
  const first = view.getFloat64(r.pos, true);
  if (!(Math.abs(first) <= 1.0001)) {
    ar.readObject(r);
  }
  const plane = r.f64s(4);
  let name = "";
  let label = "";
  if (bytesEqual2(r.peek(3), STR_MARKER)) {
    name = r.utf16();
    label = r.utf16();
  }
  return { k: "sectionplane", plane, name, label, db };
}
function readSkFont(ar, r) {
  if (ar.ver >= FIRST_V4) {
    ar.readObject(r, "CAttributeContainer");
    if (ar.hasPid) {
      const mask = r.u8();
      let n = 0;
      for (let bit = 0; bit < 8; bit++) if (mask & 1 << bit) n++;
      r.raw(n);
    }
  }
  r.utf16();
  r.raw(ar.ver < FIRST_V4 ? 6 : 15);
  return { k: "font" };
}
function readDimLinear(ar, r) {
  preamble(ar, r);
  const db = drawbase(ar, r);
  const text = r.utf16();
  if (ar.ver >= 6) ar.readObject(r, "CSkFont");
  if (ar.ver >= 6) r.raw(5);
  function readConnection() {
    const block = r.raw(32);
    const dv = new DataView(block.buffer, block.byteOffset, block.byteLength);
    const connKind = dv.getUint32(0, true);
    const params = [
      dv.getFloat64(8, true),
      dv.getFloat64(16, true),
      dv.getFloat64(24, true)
    ];
    const [refSlot, refNew] = pathRefFull(ar, r);
    const [extra, first, second, firstNew] = connectionPathsFull(ar, r);
    const path = [extra, first, second];
    if (extra !== null || second.length > 0) {
      return [null, null, null, path];
    }
    if (connKind === 1) {
      if (first.length > 0) return [null, null, null, path];
      return [params, null, null, path];
    }
    if (refSlot === null || first.some((p) => p === null)) {
      return [null, null, null, path];
    }
    const conn = {
      kind: connKind,
      target: { slot: refSlot, walker: refNew },
      path: first.map((s, i2) => ({ slot: s, walker: firstNew[i2] })),
      params
    };
    return [null, first.length === 0 ? refSlot : null, conn, path];
  }
  const [a, c1, conn1, path1] = readConnection();
  const [b, c2, conn2, path2] = readConnection();
  const placement = r.raw(ar.ver >= 6 ? 72 : 68);
  const pdv = new DataView(placement.buffer, placement.byteOffset, placement.byteLength);
  const normal = [
    pdv.getFloat64(0, true),
    pdv.getFloat64(8, true),
    pdv.getFloat64(16, true)
  ];
  const planeX = [
    pdv.getFloat64(24, true),
    pdv.getFloat64(32, true),
    pdv.getFloat64(40, true)
  ];
  const axis = pdv.getUint32(48, true);
  const offset = pdv.getFloat64(52, true);
  let offsetVector = null;
  if (axis === 1) {
    offsetVector = [
      (normal[1] * planeX[2] - normal[2] * planeX[1]) * offset + 0,
      (normal[2] * planeX[0] - normal[0] * planeX[2]) * offset + 0,
      (normal[0] * planeX[1] - normal[1] * planeX[0]) * offset + 0
    ];
  } else if (axis === 2) {
    offsetVector = [
      -planeX[0] * offset + 0,
      -planeX[1] * offset + 0,
      -planeX[2] * offset + 0
    ];
  }
  return {
    k: "dimension",
    db,
    text,
    a,
    b,
    offset,
    planeX,
    normal,
    offsetVector,
    connect: [c1, c2],
    connections: [conn1, conn2],
    paths: [path1, path2]
  };
}
function textDelimiter(r) {
  const start = r.pos;
  let p = start;
  while (true) {
    const idx = findBytes(r.data, STR_MARKER, p, start + 512);
    if (idx < 0) {
      throw new LegacyParseError(`text delimiter not found ${r.ctx()}`);
    }
    if (idx >= start + 11) {
      const blk = r.data.subarray(idx - 11, idx);
      if (blk[0] === 1 && blk[1] === 0 && blk[2] === 0 && blk[3] === 0 && blk[6] <= 8 && blk[7] === 0 && blk[8] === 0 && blk[9] === 0 && blk[10] <= 1) {
        return idx;
      }
    }
    p = idx + 3;
  }
}
function anchoredConnection(data, pos) {
  if (pos + 24 > data.length) return false;
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  if (view.getUint32(pos + 20, true) !== 4) return false;
  const kind = view.getUint32(pos + 16, true);
  return kind >= 2 && kind <= 15;
}
function readText(ar, r) {
  preamble(ar, r);
  const db = drawbase(ar, r);
  ar.readObject(r, "CSkFont");
  const fontEnd = r.pos;
  const view = new DataView(r.data.buffer, r.data.byteOffset, r.data.byteLength);
  let point = null;
  let labelPoint = null;
  let screenPosition = null;
  let vertex = null;
  let vertexPath = [];
  let faceAnchor = null;
  let connect = null;
  let paths = null;
  const anchored = anchoredConnection(r.data, r.pos);
  if (anchored) {
    screenPosition = [view.getFloat64(fontEnd, true), view.getFloat64(fontEnd + 8, true)];
    const connKind = view.getUint32(fontEnd + 16, true);
    const connParams = [
      view.getFloat64(fontEnd + 24, true),
      view.getFloat64(fontEnd + 32, true),
      view.getFloat64(fontEnd + 40, true)
    ];
    r.raw(16 + 32);
    connect = entityRef(ar, r);
    const [extra, first, second, firstNew] = connectionPathsFull(ar, r);
    paths = [extra, first, second];
    if (connKind === 2 && extra === null && first.length === 0 && second.length === 0) {
      vertex = connect;
    } else if (connKind === 2 && connect !== null && extra === null && second.length === 0 && first.every((p) => p !== null)) {
      vertex = connect;
      vertexPath = first.map((s, i2) => ({ slot: s, walker: firstNew[i2] }));
    } else if (connKind === 7 && connect !== null && extra === null && second.length === 0 && first.every((p) => p !== null)) {
      faceAnchor = { face: connect, path: [...first], params: connParams };
    }
  }
  const idx = textDelimiter(r);
  const displayLeader = r.data[idx - 1] !== 0;
  let leaderType = 2;
  let arrowType = 3;
  if (idx >= r.pos + 63) {
    leaderType = view.getUint32(idx - 15, true);
    arrowType = view.getUint32(idx - 5, true);
    labelPoint = [
      view.getFloat64(idx - 63, true),
      view.getFloat64(idx - 55, true),
      view.getFloat64(idx - 47, true)
    ];
    if (!anchored) {
      for (let q = r.pos; q + 32 <= idx - 63; q++) {
        const ctype = view.getUint32(q, true);
        if (ctype > 2 || view.getUint32(q + 4, true) !== 4) continue;
        if (q >= r.pos + 16) {
          screenPosition = [view.getFloat64(q - 16, true), view.getFloat64(q - 8, true)];
        }
        if (ctype === 0 || ctype === 1) {
          point = [
            view.getFloat64(q + 8, true),
            view.getFloat64(q + 16, true),
            view.getFloat64(q + 24, true)
          ];
        } else if (q + 34 <= idx - 63) {
          const ref = view.getUint16(q + 32, true);
          if (ref > 0 && ref < 32767) {
            vertex = ref;
          } else if (ref === 32767 && q + 38 <= idx - 63) {
            const large = view.getUint32(q + 34, true);
            if (!(large & 2147483648)) vertex = large;
          }
        }
        break;
      }
    }
  }
  r.raw(idx - r.pos);
  const text = r.utf16();
  r.raw(5);
  const attach = [];
  while (true) {
    const head = r.peek(2);
    if (!(head.length === 2 && head[0] === 255 && head[1] === 127)) break;
    const full = r.peek(6);
    if (full.length < 6) break;
    const dv = new DataView(full.buffer, full.byteOffset, full.byteLength);
    const val = dv.getUint32(2, true);
    if (val & 2147483648) break;
    r.raw(6);
    attach.push(val);
  }
  return {
    k: "text",
    text,
    db,
    attach,
    point,
    labelPoint,
    screenPosition,
    leaderType,
    arrowType,
    displayLeader,
    vertex,
    vertexPath,
    faceAnchor,
    connect,
    paths
  };
}
function readEntityList(ar, r, count, owner) {
  const ents = [];
  if (owner === "root") {
    ar.rootStoppedEarly = false;
    ar.unreadRootEntities = 0;
  }
  ar.burnStack.push(0);
  ar.inlineStack.push(/* @__PURE__ */ new Set());
  try {
    readEntityListInner(ar, r, count, owner, ents);
    for (const slot of ar.inlineStack[ar.inlineStack.length - 1]) {
      if (ents.length >= count) break;
      const ent = ar.slots.get(slot);
      ents.push([slot, ent ? ent[1] : null, ent ? ent[2] : null]);
    }
    if (owner === "root" && ar.rootStoppedEarly) {
      const phantoms = Math.max(0, ar.burnStack[ar.burnStack.length - 1]);
      const missing = Math.max(0, count - ents.length);
      ar.unreadRootEntities = Math.max(0, missing - phantoms);
    }
    return ents;
  } finally {
    ar.burnStack.pop();
    ar.inlineStack.pop();
  }
}
function readEntityListInner(ar, r, count, owner, ents) {
  const view = new DataView(r.data.buffer, r.data.byteOffset, r.data.byteLength);
  while (ents.length < count) {
    const p = r.pos;
    const inline = ar.inlineStack.length > 0 ? ar.inlineStack[ar.inlineStack.length - 1] : null;
    if (inline && inline.size > 0 && ents.length + inline.size >= count) {
      const next = ar.peekBackref(r);
      if (next === null || !inline.has(next)) {
        break;
      }
    }
    const hasBurnCredit = owner === "def" && ar.burnStack.length > 0 && ar.burnStack[ar.burnStack.length - 1] > 0;
    if (hasBurnCredit && p + 25 <= r.data.length && view.getUint32(p, true) === 0 && bytesEqual2(r.data.subarray(p + 22, p + 25), STR_MARKER)) {
      break;
    }
    const prevFlag = ar.inEntityList;
    ar.inEntityList = true;
    try {
      const [s, n, v] = ar.readObject(r);
      ar.inEntityList = prevFlag;
      if (s !== null) inline?.delete(s);
      ents.push([s ?? 0, n, v]);
    } catch (e) {
      ar.inEntityList = prevFlag;
      if (!(e instanceof LegacyParseError)) {
        throw e;
      }
      if (owner === "root") {
        if (ents.length === 0) {
          throw new LegacyParseError(
            `root entity list unreadable (declared ${count}, read 0): ${e.message}`
          );
        }
        r.pos = p;
        ar.rootStoppedEarly = true;
        break;
      }
      if (hasBurnCredit) {
        r.pos = p;
        break;
      }
      throw e;
    }
  }
  return ents;
}
function readDefinition(ar, r) {
  const pre = preamble(ar, r);
  r.raw(ar.ver >= 17 ? 22 : ar.ver >= 5 ? 20 : ar.ver >= FIRST_V4 ? 19 : 13);
  const nlayers = r.u32();
  if (nlayers > 1e4) {
    throw new LegacyParseError(`implausible def layer count ${r.ctx()}`);
  }
  let got = 0;
  while (got < nlayers) {
    if (r.peekU16() === 0) {
      r.pos += 2;
      continue;
    }
    ar.readObject(r, "CLayer");
    got += 1;
  }
  if (ar.ver === 19 && nlayers > 0 && r.peekU16() === 0) {
    r.pos += 2;
  }
  const decl = r.u16();
  if (decl === 32767) {
    r.u32();
  }
  let count = null;
  if (ar.ver >= 20) {
    count = retryCountAfterV20Filler(r, r.pos, 5e6, ar);
  }
  if (count === null) {
    r.u32();
    count = r.u32();
  }
  if (count > 5e6 || count === 0) {
    const retry = retryCountAfterV20Filler(r, r.pos - 4, 5e6, ar);
    if (retry !== null) count = retry;
  }
  if (count > 5e6) {
    throw new LegacyParseError(`implausible def entity count ${r.ctx()}`);
  }
  const ents = readEntityList(ar, r, count, "def");
  let nrel = r.u32();
  if (nrel > 1e5) {
    const retry = retryCountAfterV20Filler(r, r.pos - 4, 1e5, ar);
    if (retry !== null) nrel = retry;
  }
  if (nrel > 1e5) {
    throw new LegacyParseError(`definition list misaligned ${r.ctx()}`);
  }
  for (let i2 = 0; i2 < nrel; i2++) {
    ar.readObject(r, "CRelationship");
  }
  r.u16();
  if (!bytesEqual2(r.peek(19).subarray(16, 19), STR_MARKER)) {
    for (const skip of [-1, 1, -2, 2, -3, 3, -4, 4]) {
      const at = r.pos + skip;
      if (at >= 0 && at + 19 <= r.data.length && bytesEqual2(r.data.subarray(at + 16, at + 19), STR_MARKER)) {
        r.pos = at;
        break;
      }
    }
  }
  const guid = r.raw(16);
  const name = r.utf16();
  r.utf16();
  r.utf16();
  r.u32();
  let tpos = null;
  const thumbSlot = ar.classSlot.get("CThumbnail");
  for (let off = 0; off < 96; off++) {
    const p = r.pos + off;
    if (r.data[p] === 255 && r.data[p + 1] === 255 && r.data[p + 4] === 10 && r.data[p + 5] === 0 && matchesAscii(r.data, p + 6, "CThumbnail")) {
      tpos = p;
      break;
    }
    if (thumbSlot !== void 0 && isClassRef(r.data, p, thumbSlot)) {
      tpos = p;
      break;
    }
  }
  if (tpos === null) {
    throw new LegacyParseError(`definition tail: thumbnail not found ${r.ctx()}`);
  }
  const gap = r.raw(tpos - r.pos);
  const behavior = gap.length >= 9 ? gap[gap.length - 9] : 0;
  const isGroup = gap.length >= 4 && (gap[gap.length - 4] | gap[gap.length - 3] << 8 | gap[gap.length - 2] << 16 | gap[gap.length - 1] << 24) === 1;
  ar.readObject(r, "CThumbnail");
  return {
    k: "definition",
    name,
    guid: guidFromWindowsBytes(guid),
    ents,
    attrs: pre.attrs,
    faces_camera: Boolean(behavior & 1),
    shadows_face_sun: Boolean(behavior & 2),
    is_group: isGroup
  };
}
function readInstance(ar, r) {
  const pre = preamble(ar, r);
  const db = drawbase(ar, r);
  let attrs = pre.attrs;
  if (ar.ver < FIRST_V4 && attrs && typeof attrs === "object" && attrs.k === "material") {
    db.mat = pre.attrsSlot;
    attrs = null;
  }
  const [ds, dn] = ar.readObject(r, "CComponentDefinition");
  if (dn !== "CComponentDefinition") {
    throw new LegacyParseError(`instance definition ref is ${dn} ${r.ctx()}`);
  }
  const xf = r.f64s(13);
  const name = ar.ver >= FIRST_NAMED_INSTANCE || bytesEqual2(r.peek(3), STR_MARKER) ? r.utf16() : "";
  const guid = ar.ver >= 14 ? r.raw(16) : new Uint8Array(0);
  return {
    k: "instance",
    db,
    def: ds,
    xf,
    name,
    guid: guid.length === 16 ? guidFromWindowsBytes(guid) : "",
    attrs
  };
}
var READERS = {
  CVertex: readVertex,
  CEdge: readEdge,
  CCurve: readCurve,
  CArcCurve: readArcCurve,
  CEdgeUse: readEdgeUse,
  CLoop: readLoop,
  CFace: readFace,
  CLayer: readLayer,
  CMaterial: readMaterial,
  CDib: readDib,
  CAttributeContainer: readAttrContainer,
  CAttributeNamed: readAttrNamed,
  CCamera: readCamera,
  CThumbnail: readThumbnail,
  CRelationship: readRelationship,
  CComponentDefinition: readDefinition,
  CImage: readImage,
  CComponentInstance: readInstance,
  CGroup: (ar, r) => ({ ...readInstance(ar, r), is_group: true }),
  CFaceTextureCoords: readFtc,
  CConstructionLine: readConstructionLine,
  CConstructionPoint: readConstructionPoint,
  CSectionPlane: readSectionPlane,
  CSkFont: readSkFont,
  CDimensionLinear: readDimLinear,
  CText: readText,
  CCustomLineStyle: readCustomLineStyle
};
function isLegacy(data) {
  if (!(data.length >= 4 && data[0] === 255 && data[1] === 254 && data[2] === 255 && data[3] === 14)) {
    return false;
  }
  const head100 = data.subarray(0, Math.min(256, data.length));
  if (findBytes(head100, new Uint8Array([80, 75, 3, 4])) >= 0) {
    return false;
  }
  const head200 = data.subarray(0, Math.min(512, data.length));
  return findBytes(head200, new Uint8Array(asciiBytes("CVersionMap"))) >= 0;
}
var CMATERIAL_PATTERN = [
  255,
  255,
  null,
  null,
  9,
  0,
  ...asciiBytes("CMaterial")
];
var CLAYER_PATTERN = [
  255,
  255,
  null,
  null,
  6,
  0,
  ...asciiBytes("CLayer")
];
function findVersionMajor(data) {
  const head = data.subarray(0, Math.min(96, data.length));
  const stripped = [];
  for (let i2 = 0; i2 < head.length; i2++) {
    if (head[i2] !== 0) stripped.push(head[i2]);
  }
  const text = new TextDecoder("latin1").decode(new Uint8Array(stripped));
  const m = text.match(/\{(\d+)\./);
  if (!m) return null;
  return parseInt(m[1], 10);
}
function bootstrapTwoMaterials(data, ver, matHdr) {
  const boot = new Archive(data, ver);
  Object.assign(boot.readers, READERS);
  boot.nextSlot = 1 << 20;
  boot.walkBase = 1 << 20;
  boot.r.pos = matHdr;
  boot.readObject(boot.r, "CMaterial");
  const tag = boot.r.peekU16();
  if (tag === 32767) {
    boot.r.u16();
    const big = boot.r.u32();
    if ((big & 2147483648) === 0) {
      throw new LegacyParseError("cannot bootstrap the slot base");
    }
    return (big & 2147483647) >>> 0;
  }
  if (tag === 65535 || !(tag & 32768)) {
    throw new LegacyParseError("cannot bootstrap the slot base");
  }
  return tag & 32767;
}
function probeLayerAnchorBases(data, ver, start, matCount) {
  const boot = new Archive(data, ver);
  Object.assign(boot.readers, READERS);
  const b0 = 1 << 20;
  boot.nextSlot = b0;
  boot.walkBase = b0;
  boot.r.pos = start;
  for (let i2 = 0; i2 < matCount; i2++) {
    boot.readObject(boot.r, "CMaterial");
  }
  boot.r.u32();
  if (ver >= 17) {
    boot.r.u8();
  }
  let layerCount = 0;
  if (ver >= FIRST_V4) {
    layerCount = boot.r.u32();
    if (!(layerCount >= 1 && layerCount <= 1e5)) {
      throw new LegacyParseError("implausible layer count in base probe");
    }
  }
  const layerSlots = [];
  for (let i2 = 0; i2 < layerCount; i2++) {
    const [s2] = boot.readObject(boot.r, "CLayer");
    if (s2 !== null) layerSlots.push(s2);
  }
  boot.collectTrailingLayers(layerSlots, null, true);
  const [s, n] = boot.readObject(boot.r);
  if (n !== "premodel") {
    throw new LegacyParseError(`base probe: anchor resolved to ${n}`);
  }
  return layerSlots.map((rel) => s - (rel - b0)).filter((cand) => cand > 0 && cand < b0);
}
function walk(data) {
  const ver = findVersionMajor(data);
  if (ver === null) {
    throw new LegacyParseError("no version string in header");
  }
  const headerView = new DataView(data.buffer, data.byteOffset, data.byteLength);
  const matHdr = findPattern(data, CMATERIAL_PATTERN);
  let start;
  let matCount;
  if (matHdr >= 0) {
    start = matHdr;
    matCount = headerView.getUint32(matHdr - 4, true);
    if (matCount > 1e5) {
      throw new LegacyParseError("implausible material count");
    }
  } else {
    const layerHdr = findPattern(data, CLAYER_PATTERN);
    if (layerHdr < 0) {
      throw new LegacyParseError("no CMaterial or CLayer class record found");
    }
    matCount = 0;
    start = layerHdr - (ver >= 17 ? 9 : ver < FIRST_V4 ? 4 : 8);
  }
  const bases = matCount >= 2 ? [bootstrapTwoMaterials(data, ver, start)] : probeLayerAnchorBases(data, ver, start, matCount);
  let bestExc = null;
  let bestAt = -1;
  for (const base of bases) {
    try {
      return walkModel(data, ver, start, matCount, base);
    } catch (exc) {
      if (!(exc instanceof LegacyParseError)) throw exc;
      const m = /@0x([0-9a-f]+)/.exec(exc.message);
      const at = m ? parseInt(m[1], 16) : -1;
      if (bestExc === null || at > bestAt) {
        bestExc = exc;
        bestAt = at;
      }
    }
  }
  if (bestExc !== null) throw bestExc;
  throw new LegacyParseError("no viable slot base candidate");
}
var RELEASED_ENTITIES = new Map(
  ["CVertex", "CEdge", "CEdgeUse", "CLoop", "CFace"].map((name) => [name, ["obj", name, null]])
);
function buildAndReleaseDefinition(ar, slot, def) {
  const builder = new LegacyBuilder();
  try {
    fillBuilder(builder, def.ents, ar.slots, ar.pids, ar.prebuilt, ar);
  } catch (e) {
    throw new SkpParseError(`Failed while building component definitions: ${e.message}`, {
      stage: "legacy_defs",
      definitionId: slot,
      cause: e
    });
  }
  ar.prebuilt.set(slot, builder);
  def.ents = [];
  ar.releasedSpans.push([slot + 1, ar.nextSlot]);
  for (let k = slot + 1; k < ar.nextSlot; k++) {
    const ent = ar.slots.get(k);
    if (ent === void 0 || ent[0] !== "obj" || ent[2] === null || ent[1] === null) continue;
    const placeholder = RELEASED_ENTITIES.get(ent[1]);
    if (placeholder !== void 0) ar.slots.set(k, placeholder);
  }
}
function definitionStartsAt(ar, data, at) {
  if (at + 26 <= data.length && data[at] === 255 && data[at + 1] === 255 && matchesAscii(data.subarray(at, at + 26), 6, "CComponentDefinition")) {
    return true;
  }
  const defCls = ar.classSlot.get("CComponentDefinition");
  if (defCls !== void 0 && isClassRef(data, at, defCls)) {
    return true;
  }
  if (at + 2 > data.length) return false;
  const tag = data[at] | data[at + 1] << 8;
  let slot;
  if (tag === 32767) {
    if (at + 6 > data.length) return false;
    const big = (data[at + 2] | data[at + 3] << 8 | data[at + 4] << 16 | data[at + 5] << 24) >>> 0;
    if ((big & 2147483648) !== 0) return false;
    slot = big;
  } else if (tag === 0 || (tag & 32768) !== 0) {
    return false;
  } else {
    slot = tag;
  }
  const walker = ar.burns.length > 0 && slot >= ar.burns[0][0] ? ar.translateRef(slot) : slot;
  if (walker === null) return false;
  const ent = ar.slots.get(walker);
  return ent !== void 0 && ent[0] === "obj" && ent[1] === "CComponentDefinition";
}
function walkModel(data, ver, start, matCount, base) {
  const ar = new Archive(data, ver);
  Object.assign(ar.readers, READERS);
  ar.nextSlot = base;
  ar.walkBase = base;
  ar.walkStart = start;
  ar.onDefinitionDone = (slot, def) => buildAndReleaseDefinition(ar, slot, def);
  const r = ar.r;
  r.pos = start;
  const materials = [];
  for (let i2 = 0; i2 < matCount; i2++) {
    const [s, , v] = ar.readObject(r, "CMaterial");
    materials.push([s, v]);
  }
  r.u32();
  if (ver >= 17) {
    r.u8();
  }
  const layerCount = ver < FIRST_V4 ? 2 ** 30 : r.u32();
  if (layerCount > 1e5 && ver >= FIRST_V4) {
    throw new LegacyParseError("implausible layer count");
  }
  const layers = [];
  while (layers.length < layerCount) {
    const tag = r.peekU16();
    if (tag === 0) {
      r.pos += 2;
      continue;
    }
    if (tag !== 65535 && !(tag & 32768)) {
      if (!(tag === 32767 && r.pos + 6 <= data.length && (data[r.pos + 5] & 128) !== 0)) {
        break;
      }
    }
    const [s, , v] = ar.readObject(r, "CLayer");
    if (v === null) continue;
    layers.push([s, v]);
  }
  ar.collectTrailingLayers(null, layers);
  ar.layerSlots = new Set(layers.map(([s]) => s));
  const [, dn] = ar.readObject(r);
  if (dn !== "CLayer") {
    throw new LegacyParseError(`definition-list anchor is ${dn}, not a layer`);
  }
  let defCount = r.u32();
  if (defCount > 1e6) {
    const retry = retryCountAfterV20Filler(r, r.pos - 4, 1e6, ar);
    if (retry !== null) {
      defCount = retry;
      if (!definitionStartsAt(ar, r.data, r.pos)) {
        defCount = 0;
        r.pos -= 4;
      }
    } else {
      const rootCountAt = findEmptyRootAfterV20Filler(r.data, r.pos - 4);
      if (rootCountAt !== null) {
        defCount = 0;
        r.pos = rootCountAt;
      }
    }
  }
  if (defCount > 1e6) {
    throw new LegacyParseError("implausible definition count");
  }
  for (let i2 = 0; i2 < defCount; i2++) {
    if (!definitionStartsAt(ar, r.data, r.pos)) {
      break;
    }
    ar.readObject(r, "CComponentDefinition");
  }
  const defCls = ar.classSlot.get("CComponentDefinition");
  while (true) {
    const tag = r.peekU16();
    let isDef = defCls !== void 0 && tag === (32768 | defCls);
    if (!isDef && tag === 65535 && matchesAscii(r.peek(26), 6, "CComponentDefinition")) {
      isDef = true;
    }
    if (!isDef) break;
    ar.readObject(r);
  }
  let rootCount = r.u32();
  if (rootCount > 5e6) {
    const retry = retryCountAfterV20Filler(r, r.pos - 4, 5e6, ar);
    if (retry !== null) rootCount = retry;
  }
  if (rootCount > 5e6) {
    throw new LegacyParseError("implausible root entity count");
  }
  const root = readEntityList(ar, r, rootCount, "root");
  return { ar, root, layers, materials };
}
var PAGE_DECL_RE = [255, 255, null, 0, 9, 0, 67, 86, 105, 101, 119, 80, 97, 103, 101];
var PAGE_KNOWN_FLAGS = 1023;
var PAGE_ALLOWED_FLAGS = [3072, 3104];
var PAGE_HIDDEN_LAYERS_BIT = 32;
var RENDERING_OPTIONS_LEN = { 14: 206, 15: 206, 16: 206, 17: 206, 18: 211, 19: 212, 20: 213 };
var PAGE_AXES_LEN = 108;
var PAGE_TRAILER_LEN = 22;
var SHADOW_INFO_FIXED_LEN = 62;
var STYLE_VALUE_SIZES = { 1: 1, 3: 2, 4: 4, 5: 4, 6: 4, 7: 8 };
function findPageDecl(data, from) {
  const n = PAGE_DECL_RE.length;
  for (let i2 = from; i2 + n <= data.length; i2++) {
    let ok = true;
    for (let j = 0; j < n; j++) {
      const want = PAGE_DECL_RE[j];
      if (want === null) {
        const v = data[i2 + j];
        if (v !== 12 && v !== 13 && v !== 15) {
          ok = false;
          break;
        }
      } else if (data[i2 + j] !== want) {
        ok = false;
        break;
      }
    }
    if (ok) return i2;
  }
  return -1;
}
function readTag(r) {
  const v = r.u16();
  if (v === 0) return ["null", 0];
  if (v === 65535) return ["decl", 0];
  if (v === 32767) {
    const w = r.u32();
    return (w & 2147483648) !== 0 ? ["class", w & 2147483647] : ["obj", w];
  }
  return (v & 32768) !== 0 ? ["class", v & 32767] : ["obj", v];
}
function popcount8(mask) {
  let n = 0;
  for (let bit = 0; bit < 8; bit++) if (mask & 1 << bit) n++;
  return n;
}
function skipPid(r) {
  r.raw(popcount8(r.u8()));
}
var PageClasses = class {
  constructor() {
    this.used = 0;
    this.schema = /* @__PURE__ */ new Map([
      ["CCamera", 5],
      ["CDib", 3]
    ]);
    this.slot = /* @__PURE__ */ new Map();
  }
  /** After a 'decl' or 'class' tag: the declaration's header (if any); returns the schema the
   * object was written with. */
  object(r, kind, slot, name) {
    this.used += kind === "decl" ? 2 : 1;
    if (kind === "decl") {
      const schema2 = r.u16();
      const n = r.u16();
      const got = new TextDecoder("ascii").decode(r.raw(n));
      if (n !== name.length || got !== name) {
        throw new LegacyParseError(`expected a ${name} declaration ${r.ctx()}`);
      }
      this.schema.set(name, schema2);
    } else {
      const have = this.slot.get(name);
      if (have === void 0) this.slot.set(name, slot);
      else if (have !== slot) throw new LegacyParseError(`${name} class-ref to another slot ${r.ctx()}`);
    }
    const schema = this.schema.get(name);
    if (schema === void 0) throw new LegacyParseError(`${name} object of an unknown schema ${r.ctx()}`);
    return schema;
  }
};
function readPageCamera(r) {
  const eye = r.f64s(3);
  const target = r.f64s(3);
  const up = r.f64s(3);
  r.f64s(2);
  const perspective = r.u8();
  const fov = r.f64();
  const orthoHeight = r.f64();
  r.raw(137 - 105);
  r.u16();
  r.utf16();
  r.raw(33);
  return { eye, target, up, fov, parallel: perspective === 0, orthoHeight };
}
function skipPageStyle(r, schema, hasPid) {
  if (r.u16() !== 0) throw new LegacyParseError(`style with attributes ${r.ctx()}`);
  if (schema >= 2 && hasPid) skipPid(r);
  r.raw(16);
  r.utf16();
  r.u32();
  r.utf16();
  r.utf16();
  const n = r.u32();
  for (let i2 = 0; i2 < n; i2++) {
    r.u32();
    const m = r.u32();
    for (let j = 0; j < m; j++) {
      const size = STYLE_VALUE_SIZES[r.u32()];
      if (size === void 0) throw new LegacyParseError(`unknown style value type ${r.ctx()}`);
      r.raw(size);
    }
  }
}
function readPageRefs(r, n) {
  if (n > Math.floor((r.data.length - r.pos) / 2)) {
    throw new LegacyParseError(`implausible ref count ${n} ${r.ctx()}`);
  }
  const refs = [];
  for (let i2 = 0; i2 < n; i2++) {
    const [kind, v] = readTag(r);
    if (kind !== "obj") throw new LegacyParseError(`expected a back-ref ${r.ctx()}`);
    refs.push(v);
  }
  return refs;
}
function readPageRecord(ar, r, classes, forced = null) {
  let [kind, slot] = readTag(r);
  if (kind !== "decl" && kind !== "class") throw new LegacyParseError(`expected a CViewPage record ${r.ctx()}`);
  const schema = classes.object(r, kind, slot, "CViewPage");
  if (r.u16() !== 0) throw new LegacyParseError(`scene with attributes ${r.ctx()}`);
  const layout = forced ?? { pid: schema >= 13 && ar.ver >= 17, compact: schema >= 15 };
  const hasPid = layout.pid;
  if (hasPid) skipPid(r);
  const page = {
    name: r.utf16(),
    eye: null,
    target: null,
    up: null,
    fov: 35,
    parallel: false,
    orthoHeight: 0,
    hiddenLayerIds: [],
    hiddenEntityIds: [],
    selected: false,
    captureFlags: null
  };
  r.utf16();
  const flags = r.u32();
  page.captureFlags = flags;
  if (flags & ~PAGE_KNOWN_FLAGS) throw new LegacyParseError(`scene capture flags 0x${flags.toString(16)} ${r.ctx()}`);
  const takeCamera = () => {
    [kind, slot] = readTag(r);
    if (kind === "decl" || kind === "class") {
      classes.object(r, kind, slot, "CCamera");
      const c = readPageCamera(r);
      page.eye = c.eye;
      page.target = c.target;
      page.up = c.up;
      page.fov = c.fov;
      page.parallel = c.parallel;
      page.orthoHeight = c.orthoHeight;
    }
  };
  if (layout.compact) {
    if (flags & 1) {
      [kind, slot] = readTag(r);
      if (kind !== "decl" && kind !== "class") throw new LegacyParseError(`expected a camera ${r.ctx()}`);
      classes.object(r, kind, slot, "CCamera");
      const c = readPageCamera(r);
      page.eye = c.eye;
      page.target = c.target;
      page.up = c.up;
      page.fov = c.fov;
      page.parallel = c.parallel;
      page.orthoHeight = c.orthoHeight;
    }
  } else {
    takeCamera();
    [kind, slot] = readTag(r);
    if (kind === "decl" || kind === "class") {
      classes.object(r, kind, slot, "CDib");
      readDib(ar, r);
    }
    if (schema >= 13) r.u8();
  }
  if (flags & 2) {
    const base = RENDERING_OPTIONS_LEN[ar.ver];
    if (base === void 0) throw new LegacyParseError(`rendering options of a v${ar.ver} scene`);
    r.raw(base + (layout.compact ? hasPid ? 3 : 2 : 0));
    [kind, slot] = readTag(r);
    if (kind === "decl" || kind === "class") skipPageStyle(r, classes.object(r, kind, slot, "CSkpStyle"), hasPid);
  }
  if (flags & 4) {
    r.raw(hasPid ? 3 : 2);
    r.u32();
    r.u8();
    r.utf16();
    r.utf16();
    r.raw(SHADOW_INFO_FIXED_LEN);
  }
  if (flags & 8) r.raw(PAGE_AXES_LEN + 1 + (hasPid ? 1 : 0));
  if (flags & 16) page.hiddenEntityIds = readPageRefs(r, r.u32());
  if (flags & 32) page.hiddenLayerIds = readPageRefs(r, r.u32());
  if (flags & 64) readPageRefs(r, r.u32());
  if (layout.compact) {
    r.raw(PAGE_TRAILER_LEN - 1);
    return page;
  }
  r.raw(PAGE_TRAILER_LEN);
  const png = r.u32();
  if (png > r.data.length - r.pos) throw new LegacyParseError(`implausible thumbnail length ${png} ${r.ctx()}`);
  r.raw(png);
  return page;
}
function readPageList(data, ar) {
  const start = findPageDecl(data, ar.r.pos);
  if (start < 0) {
    return findBytes(data, new TextEncoder().encode("CViewPage"), ar.r.pos, data.length) >= 0 ? null : [];
  }
  if (start < 4) return null;
  const layouts = [
    null,
    { pid: true, compact: true },
    { pid: true, compact: false },
    { pid: false, compact: true },
    { pid: false, compact: false }
  ];
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  for (const layout of layouts) {
    try {
      const count = view.getUint32(start - 4, true);
      if (count < 1 || count > 1e4) throw new LegacyParseError(`implausible scene count ${count}`);
      const r = new R(data, start);
      const classes = new PageClasses();
      const pages = [];
      const numbers = [];
      for (let i2 = 0; i2 < count; i2++) {
        numbers.push(classes.used + (i2 === 0 ? 1 : 0));
        pages.push(readPageRecord(ar, r, classes, layout));
      }
      const [kind, selV] = readTag(r);
      if (kind !== "obj" && kind !== "null") {
        throw new LegacyParseError(`no selected-scene ref after the scenes ${r.ctx()}`);
      }
      for (const page of pages) {
        const kept = page.hiddenLayerIds.filter((id) => {
          const ent = ar.slots.get(id);
          return ent !== void 0 && ent[0] === "obj" && ent[1] === "CLayer";
        });
        if (layout !== null && kept.length !== page.hiddenLayerIds.length) {
          throw new LegacyParseError("hidden layer that is no layer");
        }
        page.hiddenLayerIds = kept;
        const pids = [];
        for (const id of page.hiddenEntityIds) {
          const pid = ar.resolveEntityPid(id);
          if (pid !== null) pids.push(pid);
        }
        page.hiddenEntityIds = pids;
      }
      if (kind === "obj") {
        if (count === 1) {
          pages[0].selected = true;
        } else {
          const declared = classes.slot.get("CViewPage");
          if (declared !== void 0) {
            for (let i2 = 0; i2 < count; i2++) {
              pages[i2].selected = declared + numbers[i2] === selV;
            }
          }
        }
      }
      return pages;
    } catch (e) {
      if (e instanceof LegacyParseError || e instanceof RangeError) continue;
      throw e;
    }
  }
  return null;
}
function skipTypedRef(ar, r, clsName, readerFn) {
  const tag = r.peekU16();
  if (tag === 0) {
    r.u16();
    return;
  }
  if (tag === 65535) {
    r.u16();
    const schema = r.u16();
    const namelen = r.u16();
    if (namelen > 40) throw new LegacyParseError("implausible class name length");
    const rawName = r.raw(namelen);
    let name = "";
    for (let i2 = 0; i2 < rawName.length; i2++) {
      if (rawName[i2] >= 128) throw new LegacyParseError("non-ASCII class name");
      name += String.fromCharCode(rawName[i2]);
    }
    if (name !== clsName) throw new LegacyParseError(`expected ${clsName} decl, got ${name}`);
    if (!ar.classSlot.has(clsName)) {
      ar.classSlot.set(clsName, ar.alloc(["class", clsName, schema]));
    }
    readerFn(ar, r);
    return;
  }
  if (tag & 32768) {
    const cslot = tag & 32767;
    let ent = ar.slots.get(cslot);
    if (ent === void 0) {
      ent = ["class", clsName, null];
      ar.slots.set(cslot, ent);
    }
    if (!(ent[0] === "class" && ent[1] === clsName)) {
      throw new LegacyParseError(`unexpected ${clsName} class-ref`);
    }
    r.u16();
    readerFn(ar, r);
    return;
  }
  r.u16();
}
function scanPages(data, ar) {
  const pages = [];
  let pos = ar.r.pos;
  const n = data.length;
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  const utf16Decoder = new TextDecoder("utf-16le");
  while (true) {
    const idx = findBytes(data, STR_MARKER, pos, n);
    if (idx === -1) break;
    pos = idx + 1;
    const nlenPos = idx + 3;
    if (nlenPos >= n) break;
    const nlen = data[nlenPos];
    if (nlen === 0 || nlen > 40) continue;
    const nameStart = nlenPos + 1;
    const nameEnd = nameStart + 2 * nlen;
    if (nameEnd + 7 > n) continue;
    if (!bytesEqual2(data.subarray(nameEnd, nameEnd + 3), STR_MARKER) || data[nameEnd + 3] !== 0) {
      continue;
    }
    const flagsPos = nameEnd + 4;
    const flags = view.getUint32(flagsPos, true);
    if (!PAGE_ALLOWED_FLAGS.includes(flags)) continue;
    const name = utf16Decoder.decode(data.subarray(nameStart, nameEnd));
    const hiddenIds = [];
    try {
      const r = new R(data, flagsPos + 4);
      skipTypedRef(ar, r, "CCamera", readCamera);
      skipTypedRef(ar, r, "CDib", readDib);
      if (flags & PAGE_HIDDEN_LAYERS_BIT) {
        while (true) {
          const save = r.pos;
          const v = r.u16();
          const ent = ar.slots.get(v);
          if (ent !== void 0 && ent[0] === "obj" && ent[1] === "CLayer") {
            hiddenIds.push(v);
          } else {
            r.pos = save;
            break;
          }
        }
        if (r.u32() !== 1) throw new LegacyParseError("unexpected hidden-layers marker");
      }
    } catch (e) {
      if (e instanceof LegacyParseError || e instanceof RangeError) continue;
      throw e;
    }
    pages.push({
      name,
      eye: null,
      target: null,
      up: null,
      fov: 35,
      parallel: false,
      orthoHeight: 0,
      hiddenLayerIds: hiddenIds,
      hiddenEntityIds: [],
      captureFlags: flags & ~PAGE_KNOWN_FLAGS ? null : flags
    });
  }
  return pages;
}
function faceColorsDistanceAfterCamera(ver) {
  if (ver === 4) return 50;
  if (ver === 5) return 61;
  if (ver >= 6 && ver <= 16) return 63;
  if (ver === 17 || ver === 18) return 64;
  if (ver === 19) return 65;
  if (ver === 20) return 66;
  return null;
}
function colorByTagDistanceAfterCamera(ver) {
  if (ver === 4 || ver === 5) return 29;
  if (ver >= 6 && ver <= 16) return 31;
  if (ver === 17 || ver === 18) return 32;
  if (ver === 19 || ver === 20) return 33;
  return null;
}
function readModelCamera(data, end) {
  const bodyLen = 105;
  const limit = Math.min(end, data.length);
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  for (let i2 = 0; i2 + 13 + bodyLen <= limit; i2++) {
    if (data[i2] !== 255 || data[i2 + 1] !== 255 || data[i2 + 3] !== 0 || data[i2 + 4] !== 7 || data[i2 + 5] !== 0 || data[i2 + 6] !== 67 || // 'C'
    data[i2 + 7] !== 67 || // 'C'
    data[i2 + 8] !== 97 || // 'a'
    data[i2 + 9] !== 109 || // 'm'
    data[i2 + 10] !== 101 || // 'e'
    data[i2 + 11] !== 114 || // 'r'
    data[i2 + 12] !== 97) {
      continue;
    }
    const at = i2 + 13;
    const vec = (off) => [
      view.getFloat64(at + off, true),
      view.getFloat64(at + off + 8, true),
      view.getFloat64(at + off + 16, true)
    ];
    const eye = vec(0);
    const target = vec(24);
    const up = vec(48);
    const parallel = data[at + 88] === 0;
    const fov = view.getFloat64(at + 89, true);
    const orthoHeight = view.getFloat64(at + 97, true);
    let sight = 0;
    let upSq = 0;
    let finite = Number.isFinite(fov) && Number.isFinite(orthoHeight);
    for (let axis = 0; axis < 3; axis++) {
      finite = finite && Number.isFinite(eye[axis]) && Number.isFinite(target[axis]) && Number.isFinite(up[axis]);
      sight += (target[axis] - eye[axis]) * (target[axis] - eye[axis]);
      upSq += up[axis] * up[axis];
    }
    if (!finite || !(sight > 0) || !(upSq > 0) || !(fov > 0) || !(fov < 180) || parallel && !(orthoHeight > 0)) {
      return null;
    }
    return { eye, target, up, fov, parallel, orthoHeight };
  }
  return null;
}
function cameraEndOffset(data, ver) {
  let camEnd = -1;
  for (let i2 = 0; i2 + 13 <= data.length; i2++) {
    if (data[i2] === 255 && data[i2 + 1] === 255 && data[i2 + 4] === 7 && data[i2 + 5] === 0 && data[i2 + 6] === 67 && // 'C'
    data[i2 + 7] === 67 && // 'C'
    data[i2 + 8] === 97 && // 'a'
    data[i2 + 9] === 109 && // 'm'
    data[i2 + 10] === 101 && // 'e'
    data[i2 + 11] === 114 && // 'r'
    data[i2 + 12] === 97) {
      camEnd = i2 + 13;
      break;
    }
  }
  if (camEnd < 0) return null;
  let p = camEnd;
  if (p + 139 > data.length) return null;
  p += 139;
  if (p + 4 > data.length || data[p] !== 255 || data[p + 1] !== 254 || data[p + 2] !== 255) {
    return null;
  }
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  let n = data[p + 3];
  p += 4;
  if (n === 255) {
    if (p + 2 > data.length) return null;
    n = view.getUint16(p, true);
    p += 2;
    if (n === 65535) {
      if (p + 4 > data.length) return null;
      n = view.getUint32(p, true);
      p += 4;
    }
  }
  if (n > Math.floor((data.length - p) / 2)) return null;
  p += 2 * n;
  const tail = ver >= 6 ? 33 : 10;
  if (tail > data.length - p) return null;
  return p + tail;
}
function modelFaceColors(data, ver) {
  const distance = faceColorsDistanceAfterCamera(ver);
  if (distance === null) return null;
  const camEnd = cameraEndOffset(data, ver);
  if (camEnd === null || distance > data.length - camEnd) return null;
  const at = camEnd + distance;
  if (8 > data.length - at || data[at + 3] !== 255 || data[at + 7] !== 255) {
    return null;
  }
  return [
    [data[at], data[at + 1], data[at + 2]],
    [data[at + 4], data[at + 5], data[at + 6]]
  ];
}
function modelColorByTag(data, ver) {
  const distance = colorByTagDistanceAfterCamera(ver);
  if (distance === null) return false;
  const camEnd = cameraEndOffset(data, ver);
  if (camEnd === null || distance >= data.length - camEnd) return false;
  const val = data[camEnd + distance];
  return val <= 1 && val === 1;
}
var LegacyBuilder = class {
  constructor() {
    this.vertices = new DefaultVertexStore();
    this.edges = new DefaultEdgeStore();
    this.edgeFlags = new EdgeFlagStore();
    this.faces = /* @__PURE__ */ new Map();
    this.instances = [];
    this.sectionPlanes = [];
    this.texts = [];
    this.dimensions = [];
    this.constructionLines = [];
    this.constructionPoints = [];
    this.edgeLayers = /* @__PURE__ */ new Map();
    this.edgeCurves = /* @__PURE__ */ new Map();
    this.edgePids = /* @__PURE__ */ new Map();
    this.arcCurves = /* @__PURE__ */ new Map();
    this.pendingTexts = [];
    this.pendingDimensions = [];
  }
};
function addEdge(builder, slot, e, slots, pids) {
  if (builder.edges.has(slot)) return;
  const v1 = e.v1;
  const v2 = e.v2;
  for (const vs of [v1, v2]) {
    if (vs === null || vs === void 0) {
      throw new LegacyParseError(`edge ${slot} vertex pointer is null`);
    }
    const ent = slots.get(vs);
    if (ent === void 0 || ent[0] !== "obj" || ent[1] !== "CVertex") {
      throw new LegacyParseError(`edge ${slot} vertex pointer ${vs} resolved to ${ent ? ent[1] : null}`);
    }
    if (ent[2] !== null && !builder.vertices.has(vs)) {
      const xyz = ent[2].xyz;
      if (!Array.isArray(xyz) || xyz.length < 3) {
        throw new LegacyParseError(`edge ${slot} vertex ${vs} missing xyz`);
      }
      builder.vertices.set(vs, [xyz[0], xyz[1], xyz[2]]);
    }
  }
  builder.edges.set(slot, [v1, v2]);
  const pid = pids?.get(slot);
  if (pid !== void 0) {
    builder.edgePids.set(slot, pid);
  }
  const db = e.db || {};
  const flags = (db.soft ? 8 : 0) | (db.smooth ? 16 : 0) | (db.castsShadows ?? 1 ? 2 : 0) | (db.receivesShadows ?? 1 ? 4 : 0) | (db.hidden ? 1 : 0);
  builder.edgeFlags.set(slot, flags);
  if (db.layer) {
    builder.edgeLayers.set(slot, db.layer);
  }
  if (e.curve !== null && e.curve !== void 0) {
    builder.edgeCurves.set(slot, e.curve);
    const cv = e.curve_value;
    if (cv && typeof cv === "object" && cv.k === "arccurve") {
      builder.arcCurves.set(e.curve, cv.params);
    }
  }
}
function faceUvPointFromPts(normal, pts, c0, c1, c2) {
  if (pts.length < 3) return null;
  const [nx, ny, nz] = normal;
  if (!Number.isFinite(nx) || !Number.isFinite(ny) || !Number.isFinite(nz)) return null;
  const nLen = Math.sqrt(nx * nx + ny * ny + nz * nz);
  if (!Number.isFinite(nLen) || nLen < 1e-12) return null;
  const nhx = nx / nLen;
  const nhy = ny / nLen;
  const nhz = nz / nLen;
  const [p0x, p0y, p0z] = pts[0];
  let uhx = 0;
  let uhy = 0;
  let uhz = 0;
  let foundU = false;
  for (let i2 = 1; i2 < pts.length; i2++) {
    const dx = pts[i2][0] - p0x;
    const dy = pts[i2][1] - p0y;
    const dz = pts[i2][2] - p0z;
    const uLen = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (Number.isFinite(uLen) && uLen >= 1e-12) {
      uhx = dx / uLen;
      uhy = dy / uLen;
      uhz = dz / uLen;
      foundU = true;
      break;
    }
  }
  if (!foundU) return null;
  const vhx = nhy * uhz - nhz * uhy;
  const vhy = nhz * uhx - nhx * uhz;
  const vhz = nhx * uhy - nhy * uhx;
  let uMin = 0;
  let uMax = 0;
  let vMin = 0;
  let vMax = 0;
  for (let i2 = 1; i2 < pts.length; i2++) {
    const dx = pts[i2][0] - p0x;
    const dy = pts[i2][1] - p0y;
    const dz = pts[i2][2] - p0z;
    const du = dx * uhx + dy * uhy + dz * uhz;
    const dv = dx * vhx + dy * vhy + dz * vhz;
    if (du < uMin) uMin = du;
    if (du > uMax) uMax = du;
    if (dv < vMin) vMin = dv;
    if (dv > vMax) vMax = dv;
  }
  const su = c0 * (uMax - uMin);
  const sv = c1 * (vMax - vMin);
  const pt = [
    p0x + su * uhx + sv * vhx + c2 * nhx,
    p0y + su * uhy + sv * vhy + c2 * nhy,
    p0z + su * uhz + sv * vhz + c2 * nhz
  ];
  if (!Number.isFinite(pt[0]) || !Number.isFinite(pt[1]) || !Number.isFinite(pt[2])) return null;
  return pt;
}
function resolveLegacyFaceAnchor(faceAnchor, slots, prebuilt) {
  const [c0, c1, c2] = faceAnchor.params;
  if (!Number.isFinite(c0) || !Number.isFinite(c1) || !Number.isFinite(c2)) return null;
  const fent = slots.get(faceAnchor.face);
  if (!fent || fent[0] !== "obj") return null;
  let pt = null;
  if (fent[2] && fent[2].k === "face") {
    const fval = fent[2];
    const plane = fval.plane;
    const loops = fval.loops;
    if (!plane || plane.length < 3 || !loops || loops.length === 0 || !loops[0].uses || loops[0].uses.length < 3) {
      return null;
    }
    const pts = [];
    for (const u of loops[0].uses) {
      if (u.edge === null || u.edge === void 0) return null;
      const eent = slots.get(u.edge);
      if (!eent || eent[0] !== "obj" || !eent[2] || eent[2].k !== "edge") return null;
      const eval_ = eent[2];
      const vs = u.sense ? eval_.v2 : eval_.v1;
      if (vs === null || vs === void 0) return null;
      const vent = slots.get(vs);
      if (!vent || vent[0] !== "obj" || vent[1] !== "CVertex" || !vent[2] || !Array.isArray(vent[2].xyz) || vent[2].xyz.length < 3) {
        return null;
      }
      const px = vent[2].xyz[0];
      const py = vent[2].xyz[1];
      const pz = vent[2].xyz[2];
      if (!Number.isFinite(px) || !Number.isFinite(py) || !Number.isFinite(pz)) return null;
      pts.push([px, py, pz]);
    }
    pt = faceUvPointFromPts([plane[0], plane[1], plane[2]], pts, c0, c1, c2);
  } else if (fent[1] === "CFace" && fent[2] === null && prebuilt && faceAnchor.path.length > 0) {
    const leafInstEnt = slots.get(faceAnchor.path[faceAnchor.path.length - 1]);
    if (!leafInstEnt || leafInstEnt[0] !== "obj" || !leafInstEnt[2] || leafInstEnt[2].k !== "instance") {
      return null;
    }
    const leafBuilder = prebuilt.get(leafInstEnt[2].def);
    const bface = leafBuilder?.faces.get(faceAnchor.face);
    if (!leafBuilder || !bface || bface.loops.length === 0 || bface.loops[0].length < 3) {
      return null;
    }
    const pts = [];
    for (const co of bface.loops[0]) {
      const vid = co.orientation >= 0 ? leafBuilder.edges.v1(co.edgeId) : leafBuilder.edges.v2(co.edgeId);
      if (vid === null || vid === void 0) return null;
      const vpt = leafBuilder.vertices.get(vid);
      if (!vpt || !Number.isFinite(vpt[0]) || !Number.isFinite(vpt[1]) || !Number.isFinite(vpt[2])) {
        return null;
      }
      pts.push(vpt);
    }
    pt = faceUvPointFromPts(bface.normal, pts, c0, c1, c2);
  }
  if (pt === null) return null;
  for (let i2 = faceAnchor.path.length - 1; i2 >= 0; i2--) {
    const ient = slots.get(faceAnchor.path[i2]);
    if (!ient || ient[0] !== "obj" || !ient[2] || ient[2].k !== "instance") return null;
    const xf = ient[2].xf;
    if (!xf || xf.length < 13) return null;
    pt = transformPoint(xf, pt);
    if (!Number.isFinite(pt[0]) || !Number.isFinite(pt[1]) || !Number.isFinite(pt[2])) return null;
  }
  return pt;
}
function attachedTextPoint(v, slots, prebuilt, ar) {
  if (v.vertex === null || v.vertex === void 0) return null;
  const vent = slots.get(v.vertex);
  if (!vent || vent[0] !== "obj" || vent[1] !== "CVertex") return null;
  const path = v.vertexPath || [];
  let pt = null;
  if (vent[2] && Array.isArray(vent[2].xyz) && vent[2].xyz.length >= 3) {
    pt = [vent[2].xyz[0], vent[2].xyz[1], vent[2].xyz[2]];
  } else if (vent[2] === null && prebuilt && path.length > 0) {
    const last = path[path.length - 1];
    const leafSlot = last.walker || !ar ? last.slot : ar.translateRef(last.slot);
    if (leafSlot === null) return null;
    const leafInst = slots.get(leafSlot);
    if (!leafInst || leafInst[0] !== "obj" || !leafInst[2] || leafInst[2].k !== "instance") {
      return null;
    }
    const leafBuilder = prebuilt.get(leafInst[2].def);
    const vpt = leafBuilder?.vertices.get(v.vertex);
    if (!vpt) return null;
    pt = [vpt[0], vpt[1], vpt[2]];
  }
  if (pt === null) return null;
  for (let i2 = path.length - 1; i2 >= 0; i2--) {
    const entry = path[i2];
    const instSlot = entry.walker || !ar ? entry.slot : ar.translateRef(entry.slot);
    if (instSlot === null) return null;
    const ient = slots.get(instSlot);
    if (!ient || ient[0] !== "obj" || !ient[2] || ient[2].k !== "instance") return null;
    const xf = ient[2].xf;
    if (!xf || xf.length < 13) return null;
    pt = transformPoint(xf, pt);
  }
  return pt;
}
function resolveDimensionEndpoint(conn, slots, prebuilt, ar, ownerBuilder) {
  if (!conn) return null;
  const targetSlot = conn.target.walker || !ar ? conn.target.slot : ar.translateRef(conn.target.slot);
  if (targetSlot === null) return null;
  const xfs = [];
  let leafDefSlot = null;
  for (const entry of conn.path) {
    const instSlot = entry.walker || !ar ? entry.slot : ar.translateRef(entry.slot);
    if (instSlot === null) return null;
    const ient = slots.get(instSlot);
    if (!ient || ient[0] !== "obj" || !ient[2] || ient[2].k !== "instance") return null;
    const xf = ient[2].xf;
    if (!xf || xf.length < 13) return null;
    xfs.push(xf);
    leafDefSlot = ient[2].def;
  }
  const leafBuilder = leafDefSlot !== null ? prebuilt?.get(leafDefSlot) : ownerBuilder;
  const lookupVertex = (vslot) => {
    const vent = slots.get(vslot);
    if (!vent || vent[0] !== "obj" || vent[1] !== "CVertex") return null;
    if (vent[2] && Array.isArray(vent[2].xyz) && vent[2].xyz.length >= 3) {
      return [vent[2].xyz[0], vent[2].xyz[1], vent[2].xyz[2]];
    }
    if (vent[2] === null && leafBuilder) {
      const vpt = leafBuilder.vertices.get(vslot);
      if (vpt) return [vpt[0], vpt[1], vpt[2]];
    }
    return null;
  };
  const ent = slots.get(targetSlot);
  if (!ent || ent[0] !== "obj") return null;
  let pt = null;
  const { kind, params } = conn;
  if (kind === 2) {
    pt = lookupVertex(targetSlot);
  } else if (kind === 3) {
    if (ent[2] && ent[2].k === "cpoint" && Array.isArray(ent[2].pos) && ent[2].pos.length >= 3) {
      pt = [ent[2].pos[0], ent[2].pos[1], ent[2].pos[2]];
    }
  } else if (kind === 4 || kind === 5) {
    if (ent[1] === "CEdge") {
      const t = kind === 4 ? 0.5 : params[0];
      if (Number.isFinite(t)) {
        let v1;
        let v2;
        if (ent[2] && ent[2].k === "edge") {
          v1 = ent[2].v1;
          v2 = ent[2].v2;
        } else if (ent[2] === null && leafBuilder && leafBuilder.edges.has(targetSlot)) {
          v1 = leafBuilder.edges.v1(targetSlot);
          v2 = leafBuilder.edges.v2(targetSlot);
        }
        if (v1 != null && v2 != null) {
          const p1 = lookupVertex(v1);
          const p2 = lookupVertex(v2);
          if (p1 && p2) {
            pt = [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1]), p1[2] + t * (p2[2] - p1[2])];
          }
        }
      }
    }
  } else if (kind === 6) {
    if (ent[2] && ent[2].k === "cline" && Array.isArray(ent[2].point) && ent[2].point.length >= 3 && Array.isArray(ent[2].direction) && ent[2].direction.length >= 3 && Number.isFinite(params[0])) {
      const t = params[0];
      const p0 = ent[2].point;
      const d = ent[2].direction;
      pt = [p0[0] + t * d[0], p0[1] + t * d[1], p0[2] + t * d[2]];
    }
  } else if (kind === 7) {
    const [c0, c1, c2] = params;
    if (Number.isFinite(c0) && Number.isFinite(c1) && Number.isFinite(c2) && ent[1] === "CFace") {
      if (ent[2] && ent[2].k === "face") {
        const fval = ent[2];
        const plane = fval.plane;
        const loops = fval.loops;
        if (plane && plane.length >= 3 && loops && loops.length > 0 && loops[0].uses && loops[0].uses.length >= 3) {
          const pts = [];
          let ok = true;
          for (const u of loops[0].uses) {
            if (u.edge === null || u.edge === void 0) {
              ok = false;
              break;
            }
            const eent = slots.get(u.edge);
            if (!eent || eent[0] !== "obj" || !eent[2] || eent[2].k !== "edge") {
              ok = false;
              break;
            }
            const vs = u.sense ? eent[2].v2 : eent[2].v1;
            const vp = vs !== null && vs !== void 0 ? lookupVertex(vs) : null;
            if (!vp || !Number.isFinite(vp[0]) || !Number.isFinite(vp[1]) || !Number.isFinite(vp[2])) {
              ok = false;
              break;
            }
            pts.push(vp);
          }
          if (ok) pt = faceUvPointFromPts([plane[0], plane[1], plane[2]], pts, c0, c1, c2);
        }
      } else if (ent[2] === null && leafBuilder) {
        const bface = leafBuilder.faces.get(targetSlot);
        if (bface && bface.loops.length > 0 && bface.loops[0].length >= 3) {
          const pts = [];
          let ok = true;
          for (const co of bface.loops[0]) {
            const vid = co.orientation >= 0 ? leafBuilder.edges.v1(co.edgeId) : leafBuilder.edges.v2(co.edgeId);
            const vpt = vid !== null && vid !== void 0 ? leafBuilder.vertices.get(vid) : void 0;
            if (!vpt || !Number.isFinite(vpt[0]) || !Number.isFinite(vpt[1]) || !Number.isFinite(vpt[2])) {
              ok = false;
              break;
            }
            pts.push(vpt);
          }
          if (ok) pt = faceUvPointFromPts(bface.normal, pts, c0, c1, c2);
        }
      }
    }
  }
  if (pt === null || !Number.isFinite(pt[0]) || !Number.isFinite(pt[1]) || !Number.isFinite(pt[2])) {
    return null;
  }
  for (let i2 = xfs.length - 1; i2 >= 0; i2--) {
    pt = transformPoint(xfs[i2], pt);
    if (!Number.isFinite(pt[0]) || !Number.isFinite(pt[1]) || !Number.isFinite(pt[2])) return null;
  }
  return pt;
}
function fillBuilder(builder, ents, slots, pids, prebuilt, ar) {
  for (const [s, , v] of ents) {
    if (v === null || typeof v !== "object") continue;
    const k = v.k;
    if (k === "edge") {
      addEdge(builder, s, v, slots, pids);
    } else if (k === "arccurve") {
      builder.arcCurves.set(s, v.params);
    } else if (k === "face") {
      const loops = [];
      for (const lp of v.loops) {
        const loop = [];
        for (const u of lp.uses) {
          const es = u.edge;
          const ent = slots.get(es);
          if (ent === void 0 || ent[2] === null) continue;
          addEdge(builder, es, ent[2], slots, pids);
          loop.push({ edgeId: es, orientation: u.sense ? -1 : 1 });
        }
        loops.push(loop);
      }
      const face = {
        loops,
        normal: [v.plane[0], v.plane[1], v.plane[2]],
        materialId: v.db.mat || null,
        backMaterialId: v.back_mat || null,
        uvTransform: null,
        uvTransformBack: null,
        uvProjected: false,
        uvProjectedBack: false,
        hidden: Boolean(v.db.hidden),
        persistentId: pids?.get(s) ?? 0,
        layerId: v.db.layer || null
      };
      const attrs = v.attrs;
      face.attributeDicts = extractLegacyAttributeDictionaries(attrs);
      face.typedAttributeDicts = extractLegacyTypedAttributeDictionaries(attrs);
      if (attrs && typeof attrs === "object") {
        for (const [, cv] of attrs.children || []) {
          if (cv && typeof cv === "object" && cv.k === "ftc") {
            face.uvTransform = [...cv.front];
            face.uvTransformBack = [...cv.back];
            face.uvProjected = cv.front_projected;
            face.uvProjectedBack = cv.back_projected;
            break;
          }
        }
      }
      builder.faces.set(s, face);
    } else if (k === "instance") {
      builder.instances.push({
        offset: 0,
        id: pids?.get(s) ?? null,
        name: v.name,
        refIdx: v.def,
        refGuid: "",
        matrix: [...v.xf],
        materialId: v.db.mat || null,
        layerId: v.db.layer || null,
        hidden: Boolean(v.db.hidden),
        isGroup: Boolean(v.is_group),
        children: [],
        properties: extractLegacyDynamicProperties(v.attrs),
        attributeDicts: extractLegacyAttributeDictionaries(v.attrs),
        typedAttributeDicts: extractLegacyTypedAttributeDictionaries(v.attrs)
      });
    } else if (k === "image") {
      builder.instances.push({
        offset: 0,
        id: pids?.get(s) ?? null,
        name: "",
        refIdx: v.def,
        refGuid: v.guid || "",
        matrix: [...v.xform],
        materialId: v.db.mat || null,
        layerId: v.db.layer || null,
        hidden: Boolean(v.db.hidden),
        children: [],
        properties: {}
      });
    } else if (k === "sectionplane") {
      builder.sectionPlanes.push({
        plane: v.plane || [0, 0, 1, 0],
        name: v.name || "",
        label: v.label || "",
        hidden: Boolean(v.db && v.db.hidden),
        layerId: v.db && v.db.layer || null
      });
    } else if (k === "text") {
      let pt = v.point ?? null;
      if (pt === null && v.vertex != null) {
        pt = attachedTextPoint(v, slots, prebuilt, ar);
      }
      if (pt === null && v.faceAnchor != null) {
        pt = resolveLegacyFaceAnchor(v.faceAnchor, slots, prebuilt);
      }
      const idx = builder.texts.length;
      if (pt === null && (v.vertex != null || v.faceAnchor != null)) {
        builder.pendingTexts.push({ idx, v });
      }
      builder.texts.push({
        text: v.text || "",
        hidden: Boolean(v.db && v.db.hidden),
        layerId: v.db && v.db.layer ? v.db.layer : null,
        materialId: v.db && v.db.mat ? v.db.mat : null,
        point: pt,
        labelPoint: v.labelPoint ?? null,
        leader: v.labelPoint ? [v.labelPoint[0], v.labelPoint[1], v.labelPoint[2]] : null,
        screenPosition: v.screenPosition ?? null,
        leaderType: v.leaderType ?? 2,
        arrowType: v.arrowType ?? 3,
        displayLeader: v.displayLeader ?? true
      });
    } else if (k === "dimension") {
      const resolveLegacyFlat = (pt, cs) => {
        if (pt !== null && pt !== void 0) return pt;
        if (cs === null || cs === void 0) return null;
        const ent = slots.get(cs);
        const val = ent !== void 0 && ent[0] === "obj" ? ent[2] : null;
        if (val && typeof val === "object" && Array.isArray(val.xyz) && val.xyz.length >= 3) {
          return [val.xyz[0], val.xyz[1], val.xyz[2]];
        }
        return null;
      };
      const conns = v.connections;
      const connect = v.connect || [null, null];
      const a = v.a != null ? v.a : conns ? resolveDimensionEndpoint(conns[0], slots, prebuilt, ar, builder) : resolveLegacyFlat(v.a, connect[0]);
      const b = v.b != null ? v.b : conns ? resolveDimensionEndpoint(conns[1], slots, prebuilt, ar, builder) : resolveLegacyFlat(v.b, connect[1]);
      const idx = builder.dimensions.length;
      if (conns && (a === null && conns[0] != null || b === null && conns[1] != null)) {
        builder.pendingDimensions.push({ idx, v });
      }
      builder.dimensions.push({
        text: v.text || "",
        hidden: Boolean(v.db && v.db.hidden),
        layerId: v.db && v.db.layer ? v.db.layer : null,
        materialId: v.db && v.db.mat ? v.db.mat : null,
        a,
        b,
        offset: typeof v.offset === "number" ? v.offset : 0,
        planeX: v.planeX ?? null,
        normal: v.normal ?? null,
        offsetVector: v.offsetVector ?? null
      });
    } else if (k === "cline") {
      builder.constructionLines.push({
        point: v.point,
        direction: v.direction,
        start: v.start,
        end: v.end,
        layerId: v.db && v.db.layer || null,
        hidden: Boolean(v.db && v.db.hidden)
      });
    } else if (k === "cpoint") {
      builder.constructionPoints.push({
        position: [v.pos[0], v.pos[1], v.pos[2]],
        layerId: v.db && v.db.layer || null,
        hidden: Boolean(v.db && v.db.hidden)
      });
    }
  }
}
function findBytesRange(hay, needle, from, to) {
  const limit = Math.min(to, hay.length);
  if (from >= limit || needle.length === 0 || needle.length > limit - from) return -1;
  outer: for (let i2 = from; i2 + needle.length <= limit; i2++) {
    for (let j = 0; j < needle.length; j++) {
      if (hay[i2 + j] !== needle[j]) continue outer;
    }
    return i2;
  }
  return -1;
}
function premodelAttributeDictionaries(data, ver) {
  const out = {};
  const typedOut = [];
  let end = data.length;
  for (const clsName of ["CMaterial", "CLayer", "CComponentDefinition"]) {
    const tail = new Uint8Array(2 + clsName.length);
    tail[0] = clsName.length & 255;
    tail[1] = clsName.length >> 8 & 255;
    for (let i2 = 0; i2 < clsName.length; i2++) tail[2 + i2] = clsName.charCodeAt(i2);
    let from = 0;
    while (true) {
      const at = findBytesRange(data, tail, from + 4, end);
      if (at < 0) break;
      if (data[at - 4] === 255 && data[at - 3] === 255) {
        if (at - 4 < end) end = at - 4;
        break;
      }
      from = at - 3;
    }
  }
  const containerTail = new Uint8Array(2 + 19);
  containerTail[0] = 19;
  containerTail[1] = 0;
  for (let i2 = 0; i2 < 19; i2++) containerTail[2 + i2] = "CAttributeContainer".charCodeAt(i2);
  const newClassTag = new Uint8Array([255, 255]);
  let cls = findBytesRange(data, newClassTag, 0, end);
  while (cls >= 0) {
    if (cls + 4 + containerTail.length <= end && bytesEqual2(data.subarray(cls + 4, cls + 4 + containerTail.length), containerTail)) {
      break;
    }
    cls = findBytesRange(data, newClassTag, cls + 1, end);
  }
  if (cls < 0) return [out, typedOut];
  const gap = ver >= 17 ? 5 : 4;
  const counts2 = /* @__PURE__ */ new Map();
  for (let i2 = cls; i2 + 2 + 2 + gap + 3 <= end; i2++) {
    const ok = data[i2] !== 0 && (data[i2 + 1] & 128) !== 0 && !(data[i2] === 255 && data[i2 + 1] === 255) && data[i2 + 2] === 0 && data[i2 + 3] === 0 && (ver < 17 || data[i2 + 4] === 0) && data[i2 + 4 + gap] === 255 && data[i2 + 4 + gap + 1] === 254 && data[i2 + 4 + gap + 2] === 255;
    if (ok) {
      const tag = (data[i2] | data[i2 + 1] << 8) & 32767;
      counts2.set(tag, (counts2.get(tag) ?? 0) + 1);
    }
  }
  let named = 3;
  let bestCount = 0;
  for (const [tag, count] of counts2.entries()) {
    if (count > bestCount) {
      bestCount = count;
      named = tag;
    }
  }
  const base = Math.max(named - 2, 1);
  const ar = new Archive(data, ver);
  Object.assign(ar.readers, READERS);
  ar.nextSlot = base;
  ar.walkBase = base;
  const containers = [];
  ar.r.pos = cls;
  try {
    const [, cname, val] = ar.readObject(ar.r);
    if (cname === "CAttributeContainer" && val) containers.push(val);
  } catch {
    return [out, typedOut];
  }
  let cslot = ar.classSlot.get("CAttributeContainer");
  if (!(containers.length > 0 && Array.isArray(containers[0].children) && containers[0].children.length > 0)) {
    const namedTail = new Uint8Array(2 + 15);
    namedTail[0] = 15;
    namedTail[1] = 0;
    for (let i2 = 0; i2 < 15; i2++) namedTail[2 + i2] = "CAttributeNamed".charCodeAt(i2);
    let ndFrom = ar.r.pos;
    while (true) {
      const ndAt = findBytesRange(data, namedTail, ndFrom + 4, end);
      if (ndAt < 0) break;
      if (data[ndAt - 4] === 255 && data[ndAt - 3] === 255) {
        const ndAbs = ndAt - 4;
        const back = ver >= 17 ? 5 : 4;
        if (ndAbs >= back) {
          const candRef = data[ndAbs - back] | data[ndAbs - back + 1] << 8;
          if ((candRef & 32768) !== 0 && candRef !== 65535) {
            cslot = candRef & 32767;
            ar.classSlot.set("CAttributeContainer", cslot);
            ar.slots.set(cslot, ["class", "CAttributeContainer", 0]);
            if (counts2.size > 0) ar.nextSlot = Math.max(named - 1, cslot + 1);
          }
        }
        break;
      }
      ndFrom = ndAt - 3;
    }
  }
  if (cslot !== void 0 && (32768 | cslot) <= 65535) {
    const tagVal = 32768 | cslot;
    const tagBytes = new Uint8Array([tagVal & 255, tagVal >> 8 & 255]);
    let pos = ar.r.pos;
    while (true) {
      const at = findBytesRange(data, tagBytes, pos, end);
      if (at < 0) break;
      const saved = ar.nextSlot;
      ar.r.pos = at;
      try {
        const [, cname, val] = ar.readObject(ar.r);
        if (cname === "CAttributeContainer" && val) containers.push(val);
        pos = Math.max(ar.r.pos, at + 1);
      } catch {
        ar.nextSlot = saved;
        pos = at + 1;
      }
    }
  }
  const typedByName = /* @__PURE__ */ new Map();
  for (const c of containers) {
    const dicts = extractLegacyAttributeDictionaries(c);
    for (const dictName of Object.keys(dicts)) {
      if (!out[dictName]) out[dictName] = {};
      Object.assign(out[dictName], dicts[dictName]);
    }
    for (const [dictName, tEntries] of extractLegacyTypedAttributeDictionaries(c)) {
      if (dictName === "ModelProperties") continue;
      let idx = typedByName.get(dictName);
      if (idx === void 0) {
        idx = typedOut.length;
        typedByName.set(dictName, idx);
        typedOut.push([dictName, {}]);
      }
      Object.assign(typedOut[idx][1], tEntries);
    }
  }
  delete out["ModelProperties"];
  return [out, typedOut];
}
function parseLegacyToRaw(data, options) {
  const t0 = Date.now();
  emitLog(options, "info", `Parsing legacy buffer (${data.length} bytes)`);
  let version = "unknown";
  const second = findBytes(data, STR_MARKER, 4);
  if (second > 0) {
    const textBytes = data.subarray(second + 4, Math.min(second + 100, data.length));
    const text = new TextDecoder("utf-16le", { fatal: false }).decode(textBytes);
    const braceStart = text.indexOf("{");
    const braceEnd = text.indexOf("}");
    if (braceStart >= 0 && braceEnd >= 0) {
      version = text.slice(braceStart, braceEnd + 1);
    }
  }
  emitLog(options, "debug", `Detected legacy version ${version}`);
  let walkResult;
  try {
    walkResult = walk(data);
  } catch (e) {
    if (e instanceof SkpParseError) throw e;
    if (e instanceof RangeError && /call stack/i.test(String(e.message))) throw e;
    throw new SkpParseError(`legacy .skp parse failed: ${e?.message ?? String(e)}`, {
      stage: "legacy_walk",
      cause: e
    });
  }
  const { ar, root, layers, materials } = walkResult;
  const slots = ar.slots;
  emitLog(options, "debug", `Legacy walk complete: ${materials.length} materials, ${layers.length} layers`);
  if (ar.unreadRootEntities > 0) {
    emitLog(
      options,
      "warn",
      `Classic .skp root entity list stopped early after ${root.length} entities (${ar.unreadRootEntities} unread): this file was read only in part`
    );
  }
  const imageDefIds = /* @__PURE__ */ new Set();
  for (const ent of slots.values()) {
    if (ent[0] === "obj" && ent[1] === "CImage" && ent[2]) {
      imageDefIds.add(ent[2].def);
    }
  }
  const materialsMap = /* @__PURE__ */ new Map();
  const materialIdToName = /* @__PURE__ */ new Map();
  for (const [s, v] of materials) {
    const rgba = v.rgba || [128, 128, 128, 255];
    let trans;
    if (v.use_opacity) {
      trans = Math.min(Math.max(1 - v.opacity, 0), 1);
    } else {
      trans = 1;
    }
    const colorized = v.colorized || false;
    let texture = null;
    if ("tex_dib" in v) {
      const dib = v.tex_dib !== null ? slots.get(v.tex_dib) : void 0;
      const texData = dib && dib[2] ? dib[2].data : v.tex_data ?? null;
      const isPng = texData && texData.length >= 4 && texData[0] === 137 && texData[1] === 80 && texData[2] === 78 && texData[3] === 71;
      const isTiff = texData && texData.length >= 4 && (texData[0] === 73 && texData[1] === 73 && texData[2] === 42 && texData[3] === 0 || texData[0] === 77 && texData[1] === 77 && texData[2] === 0 && texData[3] === 42);
      const ext = isPng ? ".png" : isTiff ? ".tif" : ".jpg";
      const fname = v.tex_file || `${v.name}${ext}`;
      texture = { filename: fname, width: v.tex_w, height: v.tex_h, data: texData };
    }
    const matObj = {
      name: v.name,
      color: { r: rgba[0], g: rgba[1], b: rgba[2], a: 255 },
      transparency: trans,
      id: null,
      texture,
      colorized,
      colorizeType: v.colorize_type ?? 0,
      attributeDictionaries: extractLegacyAttributeDictionaries(v.attrs),
      typedAttributeDictionaries: extractLegacyTypedAttributeDictionaries(v.attrs)
    };
    materialsMap.set(v.name, matObj);
    materialIdToName.set(s, v.name);
  }
  const layerColors = /* @__PURE__ */ new Map();
  const layerHidden = /* @__PURE__ */ new Map();
  const layerLineStyles = /* @__PURE__ */ new Map();
  const layerAttributeDictionaries = /* @__PURE__ */ new Map();
  const layerTypedAttributeDictionaries = /* @__PURE__ */ new Map();
  const layerIdToName = /* @__PURE__ */ new Map();
  for (const [s, v] of layers) {
    const rgba = v.rgba || [136, 136, 136, 255];
    layerColors.set(v.name, [rgba[0], rgba[1], rgba[2]]);
    layerHidden.set(v.name, Boolean(v.hidden));
    if (v.lineStyle) {
      layerLineStyles.set(v.name, v.lineStyle);
    }
    const ldicts = extractLegacyAttributeDictionaries(v.attrs);
    if (Object.keys(ldicts).length > 0) layerAttributeDictionaries.set(v.name, ldicts);
    const ltdicts = extractLegacyTypedAttributeDictionaries(v.attrs);
    if (ltdicts.length > 0) layerTypedAttributeDictionaries.set(v.name, ltdicts);
    layerIdToName.set(s, v.name);
  }
  if (!layerColors.has("Layer0")) {
    layerColors.set("Layer0", [136, 136, 136]);
  }
  if (!layerHidden.has("Layer0")) {
    layerHidden.set("Layer0", false);
  }
  const defsDict = /* @__PURE__ */ new Map();
  let processed = 0;
  let lastSlot;
  try {
    for (const [s, ent] of slots.entries()) {
      lastSlot = s;
      if (ent[0] === "obj" && ent[1] === "CComponentDefinition" && ent[2]) {
        const d = ent[2];
        let b = ar.prebuilt.get(s);
        if (b === void 0) {
          b = new LegacyBuilder();
          fillBuilder(b, d.ents, slots, ar.pids, ar.prebuilt, ar);
        } else {
          if (b.pendingTexts.length > 0) {
            for (const pending of b.pendingTexts) {
              let pt = attachedTextPoint(pending.v, slots, ar.prebuilt, ar);
              if (pt === null && pending.v.faceAnchor != null) {
                pt = resolveLegacyFaceAnchor(pending.v.faceAnchor, slots, ar.prebuilt);
              }
              if (pt !== null) b.texts[pending.idx].point = pt;
            }
            b.pendingTexts = [];
          }
          if (b.pendingDimensions.length > 0) {
            for (const pending of b.pendingDimensions) {
              const dim = b.dimensions[pending.idx];
              const conns = pending.v.connections;
              if (dim.a === null && conns?.[0]) {
                dim.a = resolveDimensionEndpoint(conns[0], slots, ar.prebuilt, ar, b);
              }
              if (dim.b === null && conns?.[1]) {
                dim.b = resolveDimensionEndpoint(conns[1], slots, ar.prebuilt, ar, b);
              }
            }
            b.pendingDimensions = [];
          }
        }
        defsDict.set(s, {
          guid: d.guid,
          name: d.name,
          isImage: imageDefIds.has(s),
          isGroup: d.is_group || false,
          alwaysFacesCamera: d.faces_camera || false,
          shadowsFaceSun: d.shadows_face_sun || false,
          attributeDictionaries: extractLegacyAttributeDictionaries(d.attrs),
          typedAttributeDictionaries: extractLegacyTypedAttributeDictionaries(d.attrs),
          builder: b
        });
        processed++;
        if (processed % PROGRESS_INTERVAL === 0) {
          emitProgress(options, "legacy_defs", processed, processed);
          emitLog(options, "debug", `Processed ${processed} component definitions`);
        }
      }
    }
  } catch (e) {
    throw new SkpParseError(`Failed while building component definitions: ${e.message}`, {
      stage: "legacy_defs",
      definitionId: lastSlot,
      cause: e
    });
  }
  const rootBuilder = new LegacyBuilder();
  try {
    fillBuilder(rootBuilder, root, slots, ar.pids, ar.prebuilt, ar);
  } catch (e) {
    throw new SkpParseError(`Failed while building root entities: ${e.message}`, {
      stage: "legacy_defs",
      definitionId: "ROOT",
      cause: e
    });
  }
  let modelAttributeDictionaries;
  let modelTypedAttributeDictionaries;
  try {
    [modelAttributeDictionaries, modelTypedAttributeDictionaries] = premodelAttributeDictionaries(data, ar.ver);
  } catch {
    modelAttributeDictionaries = {};
    modelTypedAttributeDictionaries = [];
  }
  defsDict.set("ROOT", {
    guid: "ROOT",
    name: "ROOT_MODEL",
    isImage: false,
    isGroup: false,
    alwaysFacesCamera: false,
    shadowsFaceSun: false,
    attributeDictionaries: modelAttributeDictionaries,
    typedAttributeDictionaries: modelTypedAttributeDictionaries,
    builder: rootBuilder
  });
  let camera;
  try {
    camera = readModelCamera(data, ar.walkStart);
  } catch {
    camera = null;
  }
  const tail = ar.r.pos;
  let pages;
  try {
    pages = readPageList(data, ar) ?? scanPages(data, ar);
  } catch {
    pages = [];
  }
  const styles = readModelStyles(data, tail);
  let faceColors;
  try {
    faceColors = modelFaceColors(data, ar.ver);
  } catch {
    faceColors = null;
  }
  let colorByTag;
  try {
    colorByTag = modelColorByTag(data, ar.ver);
  } catch {
    colorByTag = false;
  }
  emitLog(
    options,
    "info",
    `Parse complete: ${defsDict.size} defs (${((Date.now() - t0) / 1e3).toFixed(2)}s)`
  );
  return {
    version,
    // Legacy (pre-2021 MFC) files carry no meta/meta.dat container -
    // that's a VFF/ZIP-only construct - so there is no known source for
    // the model's unit-system string here.
    units: null,
    layerColors,
    layerHidden,
    layerLineStyles,
    layerAttributeDictionaries,
    layerTypedAttributeDictionaries,
    layerIdToName,
    // Scenes come from the scene list in the document tail (see readPageList).
    // Classic files carry no model-level linear dimensions - they surface as
    // text-only dimensions per definition, via each entity list's own
    // CDimensionLinear reads.
    pages,
    camera,
    dimensions: [],
    materialIdToName,
    materialsMap,
    materialsByFolder: /* @__PURE__ */ new Map(),
    styles,
    faceColors,
    colorByTag,
    modelAttributeDictionaries,
    modelTypedAttributeDictionaries,
    defsDict,
    unreadRootEntities: ar.unreadRootEntities
  };
}
function spellRyuGeneral(rawDigits, exp10, neg) {
  const digits = rawDigits.replace(/0+$/, "") || "0";
  const sciMant = digits.length === 1 ? digits : `${digits[0]}.${digits.slice(1)}`;
  const expSign = exp10 >= 0 ? "+" : "-";
  const expDigits = String(Math.abs(exp10)).padStart(2, "0");
  const sci = `${sciMant}e${expSign}${expDigits}`;
  let chosen = sci;
  if (exp10 >= -10 && exp10 <= 30) {
    const dlen = digits.length;
    let fixed;
    if (exp10 >= dlen - 1) {
      fixed = digits + "0".repeat(exp10 - dlen + 1);
    } else if (exp10 >= 0) {
      const split = exp10 + 1;
      fixed = `${digits.slice(0, split)}.${digits.slice(split)}`;
    } else {
      fixed = `0.${"0".repeat(-exp10 - 1)}${digits}`;
    }
    if (fixed.length <= sci.length) chosen = fixed;
  }
  return neg ? `-${chosen}` : chosen;
}
function spellF32(bits2, val) {
  const neg = bits2 >>> 31 !== 0;
  if (Number.isNaN(val)) return "nan";
  if (!Number.isFinite(val)) return neg ? "-inf" : "inf";
  const aval = Math.abs(val);
  if (aval === 0) return neg ? "-0" : "0";
  for (let prec = 1; prec <= 9; prec++) {
    const cand = aval.toExponential(prec - 1);
    if (Math.fround(Number(cand)) === aval) {
      const [mant2, expStr2] = cand.split("e");
      return spellRyuGeneral(mant2.replace(".", ""), parseInt(expStr2, 10), neg);
    }
  }
  const [mant, expStr] = aval.toExponential(8).split("e");
  return spellRyuGeneral(mant.replace(".", ""), parseInt(expStr, 10), neg);
}
function spellF64(val) {
  if (Number.isNaN(val)) return "nan";
  const neg = val < 0 || Object.is(val, -0);
  if (!Number.isFinite(val)) return neg ? "-inf" : "inf";
  const aval = Math.abs(val);
  if (aval === 0) return neg ? "-0" : "0";
  const s = aval.toString();
  if (s.includes("e")) {
    const [mant, expStr] = s.split("e");
    return spellRyuGeneral(mant.replace(".", ""), parseInt(expStr, 10), neg);
  }
  const dotIdx = s.indexOf(".");
  const intPart = dotIdx < 0 ? s : s.slice(0, dotIdx);
  const fracPart = dotIdx < 0 ? "" : s.slice(dotIdx + 1);
  if (intPart !== "0") {
    return spellRyuGeneral(intPart + fracPart, intPart.length - 1, neg);
  }
  const stripped = fracPart.replace(/^0+/, "");
  return spellRyuGeneral(stripped, -(fracPart.length - stripped.length + 1), neg);
}
function readStyleValue(r, type) {
  switch (type) {
    case 1:
      if (r.pos + 1 > r.data.length) return null;
      return r.u8() !== 0 ? "1" : "0";
    case 3:
      if (r.pos + 2 > r.data.length) return null;
      return String(r.i16());
    case 4:
    case 5:
      if (r.pos + 4 > r.data.length) return null;
      return String(r.i32());
    case 6: {
      if (r.pos + 4 > r.data.length) return null;
      const view = new DataView(r.data.buffer, r.data.byteOffset + r.pos, 4);
      const bits2 = view.getUint32(0, true);
      const val = view.getFloat32(0, true);
      r.pos += 4;
      return spellF32(bits2, val);
    }
    case 7:
      if (r.pos + 8 > r.data.length) return null;
      return spellF64(r.f64());
    default:
      return null;
  }
}
function styleHeadPrecedes(data, at) {
  const kClass = "CSkpStyle";
  const kGuidLen = 16;
  const tagEndsAt = (q) => {
    if (q < 2) return false;
    if ((data[q - 1] & 128) !== 0) return data[q - 1] !== 255 || data[q - 2] !== 255;
    return q >= kClass.length && matchesAscii(data, q - kClass.length, kClass);
  };
  const nullAttrsEndAt = (q) => q >= 2 && data[q - 1] === 0 && data[q - 2] === 0 && tagEndsAt(q - 2);
  if (at < kGuidLen) return false;
  const guid = at - kGuidLen;
  if (nullAttrsEndAt(guid)) return true;
  for (let k = 0; k <= 8 && guid >= k + 1; k++) {
    if (popcount8(data[guid - k - 1]) === k && nullAttrsEndAt(guid - k - 1)) return true;
  }
  return false;
}
function readStyleString(r) {
  const p = r.pos;
  const d = r.data;
  if (p + 4 > d.length || d[p] !== 255 || d[p + 1] !== 254 || d[p + 2] !== 255) return null;
  let chars = d[p + 3];
  let hdr = 4;
  if (chars === 255) {
    if (p + 6 > d.length) return null;
    chars = d[p + 4] | d[p + 5] << 8;
    hdr = 6;
  }
  if (chars > 4096 || p + hdr + chars * 2 > d.length) return null;
  return r.utf16();
}
function readModelStyle(data, at) {
  if (!styleHeadPrecedes(data, at)) return null;
  try {
    const r = new R(data, at);
    if (readStyleString(r) === null) return null;
    if (r.pos + 4 > data.length) return null;
    r.u32();
    const name = readStyleString(r);
    if (name === null) return null;
    const description = readStyleString(r);
    if (description === null) return null;
    if (r.pos + 4 > data.length) return null;
    const count = r.u32();
    if (count < 8 || count > 512) return null;
    const items = {};
    let frontColor = null;
    let backColor = null;
    let lastId = 0;
    const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
    for (let i2 = 0; i2 < count; i2++) {
      if (r.pos + 8 > data.length) return null;
      const id = r.u32();
      const values = r.u32();
      if (id < 1e3 || id > 65535 || id <= lastId || values > 4) return null;
      lastId = id;
      for (let j = 0; j < values; j++) {
        if (r.pos + 4 > data.length) return null;
        const type = r.u32();
        const valueAt = r.pos;
        const value = readStyleValue(r, type);
        if (value === null) return null;
        if (j > 0) continue;
        if ((id === 2002 || id === 2003) && (type === 4 || type === 5)) {
          const n = view.getUint32(valueAt, true);
          const c = [n & 255, n >>> 8 & 255, n >>> 16 & 255];
          if (id === 2002) frontColor = c;
          else backColor = c;
        }
        items[id] = { type, value };
      }
    }
    return {
      style: {
        name,
        description,
        frontColor,
        backColor,
        items,
        folder: "",
        active: false,
        workingCopy: false,
        modified: false
      },
      end: r.pos
    };
  } catch {
    return null;
  }
}
function styleItemsEqual(a, b) {
  const ka = Object.keys(a);
  const kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  for (const k of ka) {
    const numK = Number(k);
    const va = a[numK];
    const vb = b[numK];
    if (!vb || va.type !== vb.type || va.value !== vb.value) return false;
  }
  return true;
}
function readModelStyles(data, tail) {
  const kGuidLen = 16;
  const styles = [];
  const guids = [];
  for (let i2 = Math.max(tail, kGuidLen); i2 + 3 <= data.length; ) {
    let hit = null;
    if (data[i2] === 255 && data[i2 + 1] === 254 && data[i2 + 2] === 255) {
      hit = readModelStyle(data, i2);
    }
    if (!hit) {
      i2++;
      continue;
    }
    guids.push(data.subarray(i2 - kGuidLen, i2));
    styles.push(hit.style);
    i2 = hit.end;
  }
  if (styles.length < 2) {
    if (styles.length > 0) styles[0].active = true;
    return styles;
  }
  const copy = styles.length - 1;
  styles[copy].workingCopy = true;
  let current = copy;
  for (let i2 = 0; i2 < copy && current === copy; i2++) {
    if (bytesEqual2(guids[i2], guids[copy])) current = i2;
  }
  for (let i2 = 0; i2 < copy && current === copy; i2++) {
    if (styles[i2].name === styles[copy].name) current = i2;
  }
  if (current === copy && copy === 1) current = 0;
  if (current === copy) return styles;
  styles[current].active = true;
  styles[current].modified = !styleItemsEqual(styles[current].items, styles[copy].items);
  return styles;
}
function tlvItemsInt(buf) {
  if (buf === null) return null;
  const items = [];
  let off = 0;
  const n = buf.length;
  while (off < n) {
    if (off + 6 > n) return null;
    const tag = buf[off] | buf[off + 1] << 8;
    const ln2 = readU32(buf, off + 2);
    if (tag === 0 || off + 6 + ln2 > n) return null;
    items.push({ tag, payload: buf.subarray(off + 6, off + 6 + ln2) });
    off += 6 + ln2;
  }
  return items;
}
function tlvFindInt(items, tag) {
  if (items === null) return null;
  for (const it of items) {
    if (it.tag === tag) return it.payload;
  }
  return null;
}
function toHex2(data) {
  let s = "";
  for (let i2 = 0; i2 < data.length; i2++) {
    const h = data[i2].toString(16).toUpperCase();
    s += h.length === 1 ? "0" + h : h;
  }
  return s;
}
function stripDe05(p) {
  if (p.length >= 2 && p[0] === 222 && p[1] === 5) {
    const idlen = readU32(p, 2);
    return p.subarray(6, 6 + idlen);
  }
  return p;
}
function scanVertexPositions(top, id2pos) {
  function walk2(nodes) {
    for (const el of nodes) {
      if (el.tag === "C409") {
        const dc05 = findChildTag(el.children, "DC05");
        const c509 = findChildTag(el.children, "C509");
        if (dc05 && c509 && c509.payload.length === 24) {
          const idb = stripDe05(dc05.payload);
          id2pos.set(toHex2(idb), [
            readF64(c509.payload, 0),
            readF64(c509.payload, 8),
            readF64(c509.payload, 16)
          ]);
        }
      }
      if (el.children.length > 0) walk2(el.children);
    }
  }
  walk2([top]);
}
function lengthPrefixedIds(payload) {
  const ids = [];
  let off = 0;
  while (off < payload.length) {
    const ln2 = payload[off];
    if (ln2 === 0 || off + 1 + ln2 > payload.length) break;
    ids.push(toHex2(payload.subarray(off + 1, off + 1 + ln2)));
    off += 1 + ln2;
  }
  return ids;
}
var MAX_EXPANDED_INSTANCES = 15e4;
function vffFaceUvPoint(builder, faceId, c0, c1, c2) {
  if (builder === null) return null;
  if (!Number.isFinite(c0) || !Number.isFinite(c1) || !Number.isFinite(c2)) return null;
  const face = builder.faces.get(faceId);
  if (face === void 0 || face.loops.length === 0 || face.loops[0].length < 3) return null;
  const [nx, ny, nz] = face.normal;
  if (!Number.isFinite(nx) || !Number.isFinite(ny) || !Number.isFinite(nz)) return null;
  const nLen = Math.sqrt(nx * nx + ny * ny + nz * nz);
  if (!Number.isFinite(nLen) || nLen < 1e-12) return null;
  const nhx = nx / nLen;
  const nhy = ny / nLen;
  const nhz = nz / nLen;
  const pts = [];
  for (const co of face.loops[0]) {
    const vid = co.orientation >= 0 ? builder.edges.v1(co.edgeId) : builder.edges.v2(co.edgeId);
    if (vid === null || vid === void 0) return null;
    const vpt = builder.vertices.get(vid);
    if (vpt === void 0) return null;
    if (!Number.isFinite(vpt[0]) || !Number.isFinite(vpt[1]) || !Number.isFinite(vpt[2])) return null;
    pts.push(vpt);
  }
  if (pts.length < 3) return null;
  const [p0x, p0y, p0z] = pts[0];
  let uhx = 0;
  let uhy = 0;
  let uhz = 0;
  let foundU = false;
  for (let i2 = 1; i2 < pts.length; i2++) {
    const dx = pts[i2][0] - p0x;
    const dy = pts[i2][1] - p0y;
    const dz = pts[i2][2] - p0z;
    const uLen = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (Number.isFinite(uLen) && uLen >= 1e-12) {
      uhx = dx / uLen;
      uhy = dy / uLen;
      uhz = dz / uLen;
      foundU = true;
      break;
    }
  }
  if (!foundU) return null;
  const vhx = nhy * uhz - nhz * uhy;
  const vhy = nhz * uhx - nhx * uhz;
  const vhz = nhx * uhy - nhy * uhx;
  let uMin = 0;
  let uMax = 0;
  let vMin = 0;
  let vMax = 0;
  for (let i2 = 1; i2 < pts.length; i2++) {
    const dx = pts[i2][0] - p0x;
    const dy = pts[i2][1] - p0y;
    const dz = pts[i2][2] - p0z;
    const du = dx * uhx + dy * uhy + dz * uhz;
    const dv = dx * vhx + dy * vhy + dz * vhz;
    if (du < uMin) uMin = du;
    if (du > uMax) uMax = du;
    if (dv < vMin) vMin = dv;
    if (dv > vMax) vMax = dv;
  }
  const su = c0 * (uMax - uMin);
  const sv = c1 * (vMax - vMin);
  const rx = p0x + su * uhx + sv * vhx + c2 * nhx;
  const ry = p0y + su * uhy + sv * vhy + c2 * nhy;
  const rz = p0z + su * uhz + sv * vhz + c2 * nhz;
  if (!Number.isFinite(rx) || !Number.isFinite(ry) || !Number.isFinite(rz)) return null;
  return [rx, ry, rz];
}
function dimensionConnectionPoint(blockPayload, id2pos, resolvePath, resolveFace) {
  if (blockPayload === null) return null;
  const blk = tlvFindInt(tlvItemsInt(blockPayload), 21e3);
  if (blk === null) return null;
  const sub = tlvItemsInt(blk);
  const typB = tlvFindInt(sub, 21001);
  const typ = typB !== null && typB.length === 4 ? readU32(typB, 0) : null;
  if (typ === 1) {
    const pos = tlvFindInt(sub, 21002);
    if (pos === null || pos.length !== 24) return null;
    return [readF64(pos, 0), readF64(pos, 8), readF64(pos, 16)];
  }
  const refB = tlvFindInt(sub, 21003);
  const f53fc = refB !== null ? tlvFindInt(tlvItemsInt(refB), 21500) : null;
  const fi = f53fc !== null ? tlvItemsInt(f53fc) : null;
  const vid = tlvFindInt(fi, 21501);
  const iid = tlvFindInt(fi, 21502);
  if (vid === null) return null;
  if (typ === 7 && resolveFace !== void 0) {
    const pos = tlvFindInt(sub, 21002);
    if (pos === null || pos.length !== 24 || vid.length === 0 || vid.length > 8) return null;
    const faceId = parseVarInt(vid, 0, vid.length);
    const c0 = readF64(pos, 0);
    const c1 = readF64(pos, 8);
    const c2 = readF64(pos, 16);
    const path = [];
    if (iid !== null && iid.length > 0) {
      path.push(...lengthPrefixedIds(iid));
      if (path.length === 0) path.push(toHex2(iid));
    }
    return resolveFace(faceId, c0, c1, c2, path);
  }
  const local = id2pos.get(toHex2(vid));
  if (local === void 0) return null;
  if (iid !== null && iid.length > 0) {
    const path = lengthPrefixedIds(iid);
    if (path.length === 0) path.push(toHex2(iid));
    const w = resolvePath(path);
    if (w && w.length > 0) {
      return transformPoint(w, local);
    }
  }
  return local;
}
function flatTlvHasFields(buf, begin, end, first = 23501, second = 23502) {
  let hasFirst = false;
  let hasSecond = false;
  let off = begin;
  while (off < end) {
    if (off + 6 > end) return false;
    const tag = buf[off] | buf[off + 1] << 8;
    const ln2 = readU32(buf, off + 2);
    if (tag === 0 || ln2 > end - off - 6) return false;
    if (tag === first) hasFirst = true;
    if (tag === second) hasSecond = true;
    off += 6 + ln2;
  }
  return hasFirst && hasSecond;
}
function drawingMaterial(props) {
  const matB = tlvFindInt(props, 2001);
  if (matB === null || matB.length === 0 || matB.length > 8) return null;
  const id = parseVarInt(matB, 0, matB.length);
  return id !== 0 ? id : null;
}
function parseOne5Bcc(modelData, j, id2pos, resolvePath) {
  const n = modelData.length;
  if (j + 6 > n) return null;
  const ln2 = readU32(modelData, j + 2);
  if (ln2 < 40 || j + 6 + ln2 > n) return null;
  if (!flatTlvHasFields(modelData, j + 6, j + 6 + ln2, 23501, 23502)) return null;
  const body = tlvItemsInt(modelData.subarray(j + 6, j + 6 + ln2));
  if (body === null || body.length === 0) return null;
  let has5Bcd = false;
  let has5Bce = false;
  for (const it of body) {
    if (it.tag === 23501) has5Bcd = true;
    if (it.tag === 23502) has5Bce = true;
  }
  if (!has5Bcd || !has5Bce) return null;
  const a = dimensionConnectionPoint(tlvFindInt(body, 23501), id2pos, resolvePath);
  const b = dimensionConnectionPoint(tlvFindInt(body, 23502), id2pos, resolvePath);
  if (a === null || b === null) return null;
  let layer = "";
  let materialId = null;
  let hidden = false;
  let textStr = "";
  const baseB = tlvFindInt(body, 23e3);
  if (baseB !== null) {
    const baseItems = tlvItemsInt(baseB);
    const textB = tlvFindInt(baseItems, 23001);
    if (textB !== null && textB.length > 0) {
      textStr = new TextDecoder("utf-8").decode(textB);
    }
    const drawB = tlvFindInt(baseItems, 2e3);
    if (drawB !== null) {
      const props = tlvItemsInt(drawB);
      materialId = drawingMaterial(props);
      const layerB = tlvFindInt(props, 2002);
      if (layerB !== null && layerB.length > 0) {
        layer = String(parseVarInt(layerB, 0, layerB.length));
      }
      const flagsB = tlvFindInt(props, 2003);
      if (flagsB !== null && flagsB.length > 0) {
        hidden = (flagsB[0] & 1) !== 0;
      }
    }
  }
  const xaxisB = tlvFindInt(body, 23503);
  const normalB = tlvFindInt(body, 23504);
  const axisB = tlvFindInt(body, 23505);
  const offB = tlvFindInt(body, 23506);
  const planeX = xaxisB !== null && xaxisB.length === 24 ? [readF64(xaxisB, 0), readF64(xaxisB, 8), readF64(xaxisB, 16)] : null;
  const normal = normalB !== null && normalB.length === 24 ? [readF64(normalB, 0), readF64(normalB, 8), readF64(normalB, 16)] : null;
  const offset = offB !== null && offB.length === 8 ? readF64(offB, 0) : 0;
  let offsetVector = null;
  if (axisB !== null && axisB.length === 4 && planeX !== null && normal !== null) {
    const axis = readU32(axisB, 0);
    const pNorm = planeX;
    const x2 = normal;
    if (axis === 1) {
      offsetVector = [
        (pNorm[1] * x2[2] - pNorm[2] * x2[1]) * offset + 0,
        (pNorm[2] * x2[0] - pNorm[0] * x2[2]) * offset + 0,
        (pNorm[0] * x2[1] - pNorm[1] * x2[0]) * offset + 0
      ];
    } else if (axis === 2) {
      offsetVector = [
        -x2[0] * offset + 0,
        -x2[1] * offset + 0,
        -x2[2] * offset + 0
      ];
    }
  }
  return {
    a,
    b,
    planeX,
    normal,
    offset,
    offsetVector,
    layer,
    materialId,
    hidden,
    text: textStr
  };
}
function parseVffText(modelData, j, id2pos, resolvePath, resolveFace) {
  const size = readU32(modelData, j + 2);
  const fields = tlvItemsInt(modelData.subarray(j + 6, j + 6 + size));
  if (fields === null) return null;
  const valueB = tlvFindInt(fields, 22001);
  const connB = tlvFindInt(fields, 22004);
  if (valueB === null || connB === null) return null;
  const decoder = new TextDecoder("utf-8");
  const textStr = decoder.decode(valueB);
  const point = dimensionConnectionPoint(connB, id2pos, resolvePath, resolveFace);
  const lpB = tlvFindInt(fields, 22005);
  const labelPoint = lpB !== null && lpB.length === 24 ? [readF64(lpB, 0), readF64(lpB, 8), readF64(lpB, 16)] : null;
  const xB = tlvFindInt(fields, 22002);
  const yB = tlvFindInt(fields, 22003);
  const screenPosition = xB !== null && yB !== null && xB.length === 8 && yB.length === 8 ? [readF64(xB, 0), readF64(yB, 0)] : null;
  const ltB = tlvFindInt(fields, 22013);
  const leaderType = ltB !== null && ltB.length === 4 ? readU32(ltB, 0) : 2;
  const atB = tlvFindInt(fields, 22010);
  const arrowType = atB !== null && atB.length === 4 ? readU32(atB, 0) : 3;
  const dlB = tlvFindInt(fields, 22012);
  const displayLeader = dlB !== null && dlB.length === 1 ? dlB[0] !== 0 : true;
  let layer = "";
  let materialId = null;
  let hidden = false;
  const drawB = tlvFindInt(fields, 2e3);
  if (drawB !== null) {
    const props = tlvItemsInt(drawB);
    materialId = drawingMaterial(props);
    const layerB = tlvFindInt(props, 2002);
    if (layerB !== null && layerB.length > 0) {
      layer = String(parseVarInt(layerB, 0, layerB.length));
    }
    const flagsB = tlvFindInt(props, 2003);
    if (flagsB !== null && flagsB.length > 0) {
      hidden = (flagsB[0] & 1) !== 0;
    }
  }
  return {
    text: textStr,
    hidden,
    layer,
    materialId,
    point,
    labelPoint,
    leader: labelPoint ? [labelPoint[0], labelPoint[1], labelPoint[2]] : null,
    screenPosition,
    leaderType,
    arrowType,
    displayLeader
  };
}
function tlvHeadersRange(md, start, end) {
  const out = [];
  for (let p = start; p + 6 <= end; ) {
    const n = readU32(md, p + 2);
    if (n > end - p - 6) break;
    out.push({ offset: p, size: n });
    p += 6 + n;
  }
  return out;
}
function tagHexAt2(md, off) {
  const a = md[off].toString(16).toUpperCase().padStart(2, "0");
  const b = md[off + 1].toString(16).toUpperCase().padStart(2, "0");
  return a + b;
}
var DEF_ID_CONTAINERS = /* @__PURE__ */ new Set(["8813", "D007", "8913", "8A13", "8B13", "8C13", "8D13"]);
function entityIdFromTlvSpan(md, rec, recEnd, depth = 0) {
  if (depth > 24 || rec + 6 > recEnd) return null;
  const kids = tlvHeadersRange(md, rec + 6, recEnd);
  for (const k of kids) {
    const t = tagHexAt2(md, k.offset);
    try {
      if (t === "DE05" && k.size > 0 && k.size <= 8) {
        return parseVarInt(md, k.offset + 6, k.size);
      }
      if (t === "DC05" && k.size >= 6 && md[k.offset + 6] === 222 && md[k.offset + 7] === 5) {
        const z = readU32(md, k.offset + 8);
        if (z > 0 && z <= 8 && z <= k.size - 6) {
          return parseVarInt(md, k.offset + 12, z);
        }
      }
    } catch {
      continue;
    }
  }
  for (const k of kids) {
    const t = tagHexAt2(md, k.offset);
    if (!DEF_ID_CONTAINERS.has(t)) continue;
    const id = entityIdFromTlvSpan(md, k.offset, k.offset + 6 + k.size, depth + 1);
    if (id !== null) return id;
  }
  return null;
}
function scanDefinitionSpans(md, defs) {
  const spans = [];
  if (md.length < 6) return spans;
  let hs = tlvHeadersRange(md, 0, md.length);
  if (hs.length === 1 && md[hs[0].offset] === 244 && md[hs[0].offset + 1] === 1) {
    hs = tlvHeadersRange(md, hs[0].offset + 6, hs[0].offset + 6 + hs[0].size);
  }
  for (const h of hs) {
    if (tagHexAt2(md, h.offset) !== "F901") continue;
    let level = tlvHeadersRange(md, h.offset + 6, h.offset + 6 + h.size);
    let ok = true;
    for (const expected of ["7017", "7117"]) {
      const match = level.find((rec) => tagHexAt2(md, rec.offset) === expected);
      if (!match) {
        ok = false;
        break;
      }
      level = tlvHeadersRange(md, match.offset + 6, match.offset + 6 + match.size);
    }
    if (!ok) continue;
    for (const rec of level) {
      if (tagHexAt2(md, rec.offset) !== "7C15") continue;
      const id = entityIdFromTlvSpan(md, rec.offset, rec.offset + 6 + rec.size);
      if (id === null || !defs.has(id)) continue;
      spans.push({ begin: rec.offset, end: rec.offset + 6 + rec.size, id });
    }
  }
  return spans;
}
function owningDefinition(spans, off) {
  let best = null;
  let bestLen = Infinity;
  for (const s of spans) {
    if (off < s.begin || off >= s.end) continue;
    const len = s.end - s.begin;
    if (len < bestLen) {
      bestLen = len;
      best = s.id;
    }
  }
  return best;
}
function tlvHasNonEmptyTag(buf, begin, end, tag, depth = 0) {
  if (depth > 64) return false;
  let off = begin;
  while (off < end) {
    if (off + 6 > end) return false;
    const t = buf[off] | buf[off + 1] << 8;
    const ln2 = readU32(buf, off + 2);
    if (t === 0 || ln2 > end - off - 6) return false;
    off += 6 + ln2;
  }
  for (off = begin; off < end; ) {
    const t = buf[off] | buf[off + 1] << 8;
    const ln2 = readU32(buf, off + 2);
    if (t === tag && ln2 > 0 || tlvHasNonEmptyTag(buf, off + 6, off + 6 + ln2, tag, depth + 1)) return true;
    off += 6 + ln2;
  }
  return false;
}
var InstancePathResolver = class {
  constructor(rootBuilder, defsDict, maxVisits) {
    this.rootBuilder = rootBuilder;
    this.defsDict = defsDict;
    this.maxVisits = maxVisits;
    this.visits = 0;
    this.byPid = /* @__PURE__ */ new Map();
    this.resolved = /* @__PURE__ */ new Map();
    this.indexed = false;
    this.holdersOfPid = /* @__PURE__ */ new Map();
    this.parentsOfDef = /* @__PURE__ */ new Map();
  }
  builderFor(owner) {
    if (owner === null) return this.rootBuilder;
    const d = this.defsDict.get(owner);
    return d ? d.builder : null;
  }
  pidMap(owner, builder) {
    const key = owner === null ? "ROOT" : owner;
    let map = this.byPid.get(key);
    if (map !== void 0) return map;
    map = /* @__PURE__ */ new Map();
    for (const inst of builder.instances) {
      if (inst.persistentId) {
        map.set(inst.persistentId.toLowerCase(), inst);
      }
    }
    this.byPid.set(key, map);
    return map;
  }
  ensureIndex() {
    if (this.indexed) return;
    this.indexed = true;
    const owners = [null];
    for (const k of this.defsDict.keys()) {
      if (typeof k === "number") owners.push(k);
    }
    for (const defOwner of owners) {
      const builder = this.builderFor(defOwner);
      if (builder === null) continue;
      const seenPids = /* @__PURE__ */ new Set();
      const seenRefs = /* @__PURE__ */ new Set();
      for (const inst of builder.instances) {
        if (inst.persistentId) {
          const normPid = inst.persistentId.toLowerCase();
          if (!seenPids.has(normPid)) {
            seenPids.add(normPid);
            let list = this.holdersOfPid.get(normPid);
            if (list === void 0) {
              list = [];
              this.holdersOfPid.set(normPid, list);
            }
            list.push(defOwner);
          }
        }
        if (inst.refIdx != null && inst.refIdx >= 0 && this.defsDict.has(inst.refIdx) && !seenRefs.has(inst.refIdx)) {
          seenRefs.add(inst.refIdx);
          let parents = this.parentsOfDef.get(inst.refIdx);
          if (parents === void 0) {
            parents = [];
            this.parentsOfDef.set(inst.refIdx, parents);
          }
          parents.push(defOwner);
        }
      }
    }
  }
  walkExact(owner, builder, path, idx, parentXf, depth, queryState) {
    if (depth > 64 || builder === null || queryState.visits >= this.maxVisits) {
      return { matched: false, xf: null, leafDef: null };
    }
    const inst = this.pidMap(owner, builder).get(path[idx]);
    if (inst === void 0) return { matched: false, xf: null, leafDef: null };
    this.visits++;
    queryState.visits++;
    const here = inst.matrix && inst.matrix.length > 0 ? multiplyMatrices(parentXf, inst.matrix) : parentXf;
    if (idx + 1 === path.length) {
      return {
        matched: true,
        xf: here,
        leafDef: inst.refIdx != null && inst.refIdx >= 0 ? inst.refIdx : null
      };
    }
    if (inst.refIdx == null || inst.refIdx < 0) return { matched: false, xf: null, leafDef: null };
    const childBuilder = this.builderFor(inst.refIdx);
    if (childBuilder === null) return { matched: false, xf: null, leafDef: null };
    return this.walkExact(inst.refIdx, childBuilder, path, idx + 1, here, depth + 1, queryState);
  }
  resolvePathWithLeaf(owner, rawPath, fallbackOwner = null) {
    if (rawPath.length === 0) return { matched: false, xf: null, leafDef: null };
    const norm = rawPath.map((p) => p.toLowerCase());
    const cacheKey = `${owner === null ? "ROOT" : owner}:${fallbackOwner === null ? "NONE" : fallbackOwner}:${norm.join("/")}`;
    const cached = this.resolved.get(cacheKey);
    if (cached !== void 0) {
      return cached;
    }
    const queryState = { visits: 0 };
    const startBuilder = this.builderFor(owner);
    let res = this.walkExact(owner, startBuilder, norm, 0, null, 0, queryState);
    if (res.matched) {
      this.resolved.set(cacheKey, res);
      return res;
    }
    if (queryState.visits >= this.maxVisits) {
      return { matched: false, xf: null, leafDef: null };
    }
    this.ensureIndex();
    const validHolders = /* @__PURE__ */ new Set();
    let fbResult = null;
    const holders = this.holdersOfPid.get(norm[0]) ?? [];
    for (const holder of holders) {
      if (holder === owner) continue;
      if (queryState.visits >= this.maxVisits) break;
      const hRes = this.walkExact(holder, this.builderFor(holder), norm, 0, null, 0, queryState);
      if (hRes.matched) {
        validHolders.add(holder);
        if (fallbackOwner !== null && holder === fallbackOwner) {
          fbResult = hRes;
        }
      }
    }
    if (validHolders.size > 0 && queryState.visits < this.maxVisits) {
      const canReach = new Set(validHolders);
      const queue = [];
      for (const h of validHolders) {
        if (h !== null) queue.push(h);
      }
      for (let qi = 0; qi < queue.length; qi++) {
        const cur = queue[qi];
        const parents = this.parentsOfDef.get(cur) ?? [];
        for (const parentOwner of parents) {
          if (!canReach.has(parentOwner)) {
            canReach.add(parentOwner);
            if (parentOwner !== null) queue.push(parentOwner);
          }
        }
      }
      if (canReach.has(owner)) {
        const activeDefs = /* @__PURE__ */ new Set();
        if (owner !== null) activeDefs.add(owner);
        const failedMinDepth = /* @__PURE__ */ new Map();
        const walkToHolder = (curOwner, curBuilder, parentXf, depth) => {
          if (depth > 64 || curBuilder === null || queryState.visits >= this.maxVisits) {
            return { matched: false, xf: null, leafDef: null };
          }
          if (depth > 0 && validHolders.has(curOwner) && depth + norm.length <= 65) {
            const tail = this.walkExact(curOwner, curBuilder, norm, 0, parentXf, depth, queryState);
            if (tail.matched || queryState.visits >= this.maxVisits) return tail;
          }
          for (const inst of curBuilder.instances) {
            if (queryState.visits >= this.maxVisits) return { matched: false, xf: null, leafDef: null };
            const refIdx = inst.refIdx;
            if (refIdx == null || refIdx < 0 || !canReach.has(refIdx) || activeDefs.has(refIdx)) {
              continue;
            }
            const prevFail = failedMinDepth.get(refIdx);
            if (prevFail !== void 0 && depth + 1 >= prevFail) continue;
            const childBuilder = this.builderFor(refIdx);
            if (childBuilder === null) continue;
            this.visits++;
            queryState.visits++;
            const here = inst.matrix && inst.matrix.length > 0 ? multiplyMatrices(parentXf, inst.matrix) : parentXf;
            activeDefs.add(refIdx);
            const found = walkToHolder(refIdx, childBuilder, here, depth + 1);
            activeDefs.delete(refIdx);
            if (found.matched) return found;
            if (queryState.visits >= this.maxVisits) return { matched: false, xf: null, leafDef: null };
          }
          if (curOwner !== null) {
            const prev = failedMinDepth.get(curOwner);
            if (prev === void 0 || depth < prev) {
              failedMinDepth.set(curOwner, depth);
            }
          }
          return { matched: false, xf: null, leafDef: null };
        };
        res = walkToHolder(owner, startBuilder, null, 0);
      }
    }
    if (!res.matched && fallbackOwner !== null && fallbackOwner !== owner) {
      if (fbResult !== null) {
        res = fbResult;
      } else if (queryState.visits < this.maxVisits && validHolders.has(fallbackOwner)) {
        res = this.walkExact(fallbackOwner, this.builderFor(fallbackOwner), norm, 0, null, 0, queryState);
      }
    }
    if (queryState.visits < this.maxVisits) {
      this.resolved.set(cacheKey, res);
    }
    return res;
  }
  resolvePath(owner, rawPath, fallbackOwner = null) {
    const res = this.resolvePathWithLeaf(owner, rawPath, fallbackOwner);
    return res.matched ? res.xf : null;
  }
  resolveFacePoint(owner, faceId, c0, c1, c2, rawPath) {
    if (rawPath.length === 0) {
      return vffFaceUvPoint(this.builderFor(owner), faceId, c0, c1, c2);
    }
    const res = this.resolvePathWithLeaf(owner, rawPath);
    if (!res.matched || res.leafDef === null) return null;
    const local = vffFaceUvPoint(this.builderFor(res.leafDef), faceId, c0, c1, c2);
    if (local === null) return null;
    if (res.xf && res.xf.length > 0) {
      const pt = transformPoint(res.xf, local);
      if (!Number.isFinite(pt[0]) || !Number.isFinite(pt[1]) || !Number.isFinite(pt[2])) return null;
      return pt;
    }
    return local;
  }
};
function assignVffAnnotations(modelData, id2pos, rootBuilder, defsDict, worldDimensions, maxVisits = MAX_EXPANDED_INSTANCES) {
  let spans = null;
  const resolver = new InstancePathResolver(rootBuilder, defsDict, maxVisits);
  const n = modelData.length;
  for (let j = 0; j + 6 <= n; j++) {
    const b0 = modelData[j];
    const b1 = modelData[j + 1];
    if (!(b0 === 204 && b1 === 91 || b0 === 240 && b1 === 85)) continue;
    const ln2 = readU32(modelData, j + 2);
    if (ln2 < 40 || j + 6 + ln2 > n) continue;
    const isText = b0 === 240;
    if (!flatTlvHasFields(modelData, j + 6, j + 6 + ln2, isText ? 22001 : 23501, isText ? 22004 : 23502)) {
      continue;
    }
    if (spans === null) {
      spans = scanDefinitionSpans(modelData, defsDict);
    }
    const owner = owningDefinition(spans, j);
    const ownerResolver = (path) => resolver.resolvePath(owner, path);
    const targetBuilder = owner !== null ? defsDict.get(owner).builder : rootBuilder;
    if (isText) {
      const ownerFaceResolver = (faceId, c0, c1, c2, path) => resolver.resolveFacePoint(owner, faceId, c0, c1, c2, path);
      const txt = parseVffText(modelData, j, id2pos, ownerResolver, ownerFaceResolver);
      if (txt !== null) targetBuilder.texts.push(txt);
      continue;
    }
    const dim = parseOne5Bcc(modelData, j, id2pos, ownerResolver);
    if (dim !== null) {
      targetBuilder.dimensions.push({
        text: dim.text,
        hidden: dim.hidden ?? false,
        layer: dim.layer ?? "",
        materialId: dim.materialId ?? null,
        a: dim.a,
        b: dim.b,
        offset: dim.offset,
        planeX: dim.planeX,
        normal: dim.normal,
        offsetVector: dim.offsetVector ?? null
      });
    }
    if (worldDimensions !== void 0) {
      if (owner === null || !tlvHasNonEmptyTag(modelData, j + 6, j + 6 + ln2, 21502)) {
        if (dim !== null) {
          worldDimensions.push({ ...dim });
        }
      } else {
        const wdim = parseOne5Bcc(modelData, j, id2pos, (path) => resolver.resolvePath(null, path, owner));
        if (wdim !== null) {
          worldDimensions.push(wdim);
        }
      }
    }
  }
  return resolver.visits;
}
function findPageNode(top) {
  return findChildTag([top], "0702");
}
function parseViewCamera(fa01Payload) {
  let off = 0;
  while (off + 6 <= fa01Payload.length) {
    const tag = fa01Payload[off] | fa01Payload[off + 1] << 8;
    const ln2 = readU32(fa01Payload, off + 2);
    if (ln2 > fa01Payload.length - off - 6) break;
    if (tag === 13500) {
      const cam = tlvItemsInt(fa01Payload.subarray(off + 6, off + 6 + ln2));
      if (cam !== null) {
        const eyeB = tlvFindInt(cam, 13501);
        const tgtB = tlvFindInt(cam, 13502);
        if (eyeB !== null && eyeB.length === 24 && tgtB !== null && tgtB.length === 24) {
          const upB = tlvFindInt(cam, 13503);
          const fovB = tlvFindInt(cam, 13508);
          const flagB = tlvFindInt(cam, 13506);
          const heightB = tlvFindInt(cam, 13507);
          return {
            eye: [readF64(eyeB, 0), readF64(eyeB, 8), readF64(eyeB, 16)],
            target: [readF64(tgtB, 0), readF64(tgtB, 8), readF64(tgtB, 16)],
            up: upB !== null && upB.length === 24 ? [readF64(upB, 0), readF64(upB, 8), readF64(upB, 16)] : [0, 0, 1],
            fov: fovB !== null && fovB.length === 8 ? readF64(fovB, 0) : 35,
            parallel: flagB !== null && flagB.length > 0 && flagB[0] === 0,
            orthoHeight: heightB !== null && heightB.length === 8 ? readF64(heightB, 0) : 0
          };
        }
      }
    }
    off += 6 + ln2;
  }
  return null;
}
function parsePages(node) {
  const pages = [];
  if (node === null) return pages;
  function vec3(p) {
    return p !== null && p.length === 24 ? [readF64(p, 0), readF64(p, 8), readF64(p, 16)] : null;
  }
  function parseIdRuns(runs) {
    const ids = [];
    let off = 0;
    while (runs !== null && off + 1 <= runs.length) {
      const ln2 = runs[off];
      if (ln2 === 0 || off + 1 + ln2 > runs.length) break;
      ids.push(parseVarInt(runs, off + 1, ln2));
      off += 1 + ln2;
    }
    return ids;
  }
  const t60Items = tlvItemsInt(node.payload);
  if (t60Items === null) return pages;
  for (const it60 of t60Items) {
    if (it60.tag !== 28e3) continue;
    const t61Items = tlvItemsInt(it60.payload);
    if (t61Items === null) continue;
    const selectedId = tlvFindInt(t61Items, 28002);
    for (const it61 of t61Items) {
      if (it61.tag !== 28001) continue;
      const t48Items = tlvItemsInt(it61.payload);
      if (t48Items === null) continue;
      for (const it48 of t48Items) {
        if (it48.tag !== 29e3) continue;
        const items = tlvItemsInt(it48.payload);
        if (items === null) continue;
        const page = {
          name: "",
          eye: null,
          target: null,
          up: null,
          fov: 35,
          parallel: false,
          orthoHeight: 0,
          hiddenLayerIds: [],
          hiddenEntityIds: [],
          selected: false,
          captureFlags: null
        };
        const flags = tlvFindInt(items, 29001);
        if (flags !== null && flags.length === 4) {
          page.captureFlags = readU32(flags, 0);
        }
        const head = tlvItemsInt(tlvFindInt(items, 28500));
        const name = tlvFindInt(head, 28501);
        if (name !== null && name.length > 0) {
          page.name = new TextDecoder("utf-8").decode(name);
        }
        if (selectedId !== null) {
          const ids = tlvFindInt(head, 1500);
          const idBytes = ids !== null ? tlvFindInt(tlvItemsInt(ids), 1502) : null;
          page.selected = idBytes !== null && idBytes.length === selectedId.length && idBytes.every((b, idx) => b === selectedId[idx]);
        }
        const camWrap = tlvItemsInt(tlvFindInt(items, 29002));
        const cam = camWrap !== null ? tlvItemsInt(tlvFindInt(camWrap, 13500)) : null;
        if (cam !== null) {
          page.eye = vec3(tlvFindInt(cam, 13501));
          page.target = vec3(tlvFindInt(cam, 13502));
          page.up = vec3(tlvFindInt(cam, 13503));
          const fov = tlvFindInt(cam, 13508);
          if (fov !== null && fov.length === 8) page.fov = readF64(fov, 0);
          const flag = tlvFindInt(cam, 13506);
          page.parallel = flag !== null && flag.length > 0 && flag[0] === 0;
          const height = tlvFindInt(cam, 13507);
          if (height !== null && height.length === 8) page.orthoHeight = readF64(height, 0);
        }
        page.hiddenLayerIds = parseIdRuns(tlvFindInt(items, 29008));
        page.hiddenEntityIds = parseIdRuns(tlvFindInt(items, 29003));
        pages.push(page);
      }
    }
  }
  return pages;
}
var UINT16_INDEX_LIMIT = 65535;
var COMPONENT_TYPE_UNSIGNED_SHORT = 5123;
var COMPONENT_TYPE_UNSIGNED_INT = 5125;
function encodeIndices(indices) {
  let max2 = 0;
  for (let i2 = 0; i2 < indices.length; i2++) {
    if (indices[i2] > max2) max2 = indices[i2];
  }
  if (max2 <= UINT16_INDEX_LIMIT) {
    const narrowed = new Uint16Array(indices.length);
    narrowed.set(indices);
    return {
      componentType: COMPONENT_TYPE_UNSIGNED_SHORT,
      data: narrowed,
      bytesPerIndex: 2
    };
  }
  return {
    componentType: COMPONENT_TYPE_UNSIGNED_INT,
    data: indices,
    bytesPerIndex: 4
  };
}
function createGlb(json, binaryBuffer) {
  const jsonBytes = new TextEncoder().encode(JSON.stringify(json));
  const jsonBuffer = new Uint8Array(jsonBytes.length + 3 & ~3).fill(32);
  jsonBuffer.set(jsonBytes);
  let paddedBinaryBuffer = binaryBuffer;
  const binaryRemainder = binaryBuffer.length % 4;
  if (binaryRemainder !== 0) {
    const padLength = 4 - binaryRemainder;
    paddedBinaryBuffer = new Uint8Array(binaryBuffer.length + padLength);
    paddedBinaryBuffer.set(binaryBuffer);
  }
  const totalLength = 12 + 8 + jsonBuffer.length + 8 + paddedBinaryBuffer.length;
  const glb = new Uint8Array(totalLength);
  const view = new DataView(glb.buffer);
  view.setUint32(0, 1179937895, true);
  view.setUint32(4, 2, true);
  view.setUint32(8, totalLength, true);
  view.setUint32(12, jsonBuffer.length, true);
  view.setUint32(16, 1313821514, true);
  glb.set(jsonBuffer, 20);
  const binHeaderOffset = 20 + jsonBuffer.length;
  view.setUint32(binHeaderOffset, paddedBinaryBuffer.length, true);
  view.setUint32(binHeaderOffset + 4, 5130562, true);
  glb.set(paddedBinaryBuffer, binHeaderOffset + 8);
  return glb;
}
function toInstancedGLB(scene, options) {
  const resources = scene.meshResources || [];
  const rawMaterials = scene.gltfMaterials || [];
  const { textures: sceneTextures, materials } = resolveGltfTextures(
    scene.textures || [],
    rawMaterials,
    Boolean(options?.textures),
    options?.onLog,
    options?.imageCodec
  );
  const encodedIndices = /* @__PURE__ */ new Map();
  const encodedKey = (resId, primIdx) => `${resId}:${primIdx}`;
  let totalBinaryLength = 0;
  for (const res of resources) {
    for (let i2 = 0; i2 < res.primitives.length; i2++) {
      const prim = res.primitives[i2];
      const encoded = encodeIndices(prim.indices);
      encodedIndices.set(encodedKey(res.id, i2), encoded);
      totalBinaryLength += prim.positions.byteLength;
      totalBinaryLength += prim.normals.byteLength;
      totalBinaryLength += prim.uvs.byteLength;
      totalBinaryLength += encoded.data.byteLength;
      totalBinaryLength += (4 - totalBinaryLength % 4) % 4;
    }
  }
  const imagePlacements = [];
  for (const tex of sceneTextures) {
    totalBinaryLength += (4 - totalBinaryLength % 4) % 4;
    imagePlacements.push({ offset: totalBinaryLength, length: tex.data.length });
    totalBinaryLength += tex.data.length;
  }
  const binaryBuffer = new Uint8Array(totalBinaryLength);
  const bufferViews = [];
  const accessors = [];
  const gltfMeshes = [];
  const meshIndexById = /* @__PURE__ */ new Map();
  let byteOffset = 0;
  for (const res of resources) {
    const gltfPrimitives = [];
    for (let primIdx = 0; primIdx < res.primitives.length; primIdx++) {
      const prim = res.primitives[primIdx];
      const encoded = encodedIndices.get(encodedKey(res.id, primIdx));
      const posByteOffset = byteOffset;
      binaryBuffer.set(
        new Uint8Array(prim.positions.buffer, prim.positions.byteOffset, prim.positions.byteLength),
        posByteOffset
      );
      byteOffset += prim.positions.byteLength;
      const normByteOffset = byteOffset;
      binaryBuffer.set(
        new Uint8Array(prim.normals.buffer, prim.normals.byteOffset, prim.normals.byteLength),
        normByteOffset
      );
      byteOffset += prim.normals.byteLength;
      const uvByteOffset = byteOffset;
      binaryBuffer.set(
        new Uint8Array(prim.uvs.buffer, prim.uvs.byteOffset, prim.uvs.byteLength),
        uvByteOffset
      );
      byteOffset += prim.uvs.byteLength;
      const indByteOffset = byteOffset;
      binaryBuffer.set(
        new Uint8Array(encoded.data.buffer, encoded.data.byteOffset, encoded.data.byteLength),
        indByteOffset
      );
      byteOffset += encoded.data.byteLength;
      byteOffset += (4 - byteOffset % 4) % 4;
      const posBufferViewIdx = bufferViews.length;
      bufferViews.push({
        buffer: 0,
        byteOffset: posByteOffset,
        byteLength: prim.positions.byteLength,
        target: 34962
        // ARRAY_BUFFER
      });
      const normBufferViewIdx = bufferViews.length;
      bufferViews.push({
        buffer: 0,
        byteOffset: normByteOffset,
        byteLength: prim.normals.byteLength,
        target: 34962
      });
      const uvBufferViewIdx = bufferViews.length;
      bufferViews.push({
        buffer: 0,
        byteOffset: uvByteOffset,
        byteLength: prim.uvs.byteLength,
        target: 34962
      });
      const indBufferViewIdx = bufferViews.length;
      bufferViews.push({
        buffer: 0,
        byteOffset: indByteOffset,
        byteLength: encoded.data.byteLength,
        target: 34963
        // ELEMENT_ARRAY_BUFFER
      });
      let minX = Infinity, minY = Infinity, minZ = Infinity;
      let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
      for (let i2 = 0; i2 < prim.positions.length; i2 += 3) {
        const x2 = prim.positions[i2];
        const y = prim.positions[i2 + 1];
        const z = prim.positions[i2 + 2];
        if (x2 < minX) minX = x2;
        if (x2 > maxX) maxX = x2;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        if (z < minZ) minZ = z;
        if (z > maxZ) maxZ = z;
      }
      if (minX === Infinity) {
        minX = minY = minZ = 0;
        maxX = maxY = maxZ = 0;
      }
      const posAccessorIdx = accessors.length;
      accessors.push({
        bufferView: posBufferViewIdx,
        byteOffset: 0,
        componentType: 5126,
        // FLOAT
        count: prim.positions.length / 3,
        type: "VEC3",
        min: [minX, minY, minZ],
        max: [maxX, maxY, maxZ]
      });
      const normAccessorIdx = accessors.length;
      accessors.push({
        bufferView: normBufferViewIdx,
        byteOffset: 0,
        componentType: 5126,
        count: prim.normals.length / 3,
        type: "VEC3"
      });
      const uvAccessorIdx = accessors.length;
      accessors.push({
        bufferView: uvBufferViewIdx,
        byteOffset: 0,
        componentType: 5126,
        count: prim.uvs.length / 2,
        type: "VEC2"
      });
      const indAccessorIdx = accessors.length;
      accessors.push({
        bufferView: indBufferViewIdx,
        byteOffset: 0,
        componentType: encoded.componentType,
        count: prim.indices.length,
        type: "SCALAR"
      });
      gltfPrimitives.push({
        attributes: {
          POSITION: posAccessorIdx,
          NORMAL: normAccessorIdx,
          TEXCOORD_0: uvAccessorIdx
        },
        indices: indAccessorIdx,
        material: prim.materialIndex
      });
    }
    if (gltfPrimitives.length === 0) continue;
    meshIndexById.set(res.id, gltfMeshes.length);
    gltfMeshes.push({
      name: res.definitionName || res.id,
      primitives: gltfPrimitives
    });
  }
  const gltfNodes = [];
  const IDENTITY = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  const isIdentity = (m) => m.length === 16 && m.every((v, i2) => Math.abs(v - IDENTITY[i2]) < 1e-12);
  function emitNode(node) {
    const idx = gltfNodes.length;
    const gltfNode = {};
    if (node.name) gltfNode.name = node.name;
    else if (node.definitionName) gltfNode.name = node.definitionName;
    if (!isIdentity(node.matrix)) {
      gltfNode.matrix = node.matrix;
    }
    const meshIdx = node.meshResourceId !== void 0 ? meshIndexById.get(node.meshResourceId) : void 0;
    if (meshIdx !== void 0) {
      gltfNode.mesh = meshIdx;
    }
    gltfNodes.push(gltfNode);
    if (node.children.length > 0) {
      const childIndices = node.children.map(emitNode);
      gltfNodes[idx].children = childIndices;
    }
    return idx;
  }
  const rootIdx = emitNode(scene.sceneHierarchy);
  const gltfImages = [];
  const gltfTextures = [];
  for (let i2 = 0; i2 < sceneTextures.length; i2++) {
    const tex = sceneTextures[i2];
    const place = imagePlacements[i2];
    binaryBuffer.set(tex.data, place.offset);
    const viewIdx = bufferViews.length;
    bufferViews.push({ buffer: 0, byteOffset: place.offset, byteLength: place.length });
    gltfImages.push({ bufferView: viewIdx, mimeType: tex.mimeType });
    gltfTextures.push({ sampler: 0, source: gltfImages.length - 1 });
  }
  const gltfJson = {
    asset: {
      version: "2.0",
      generator: "OpenSKP TypeScript Instanced Exporter"
    },
    scene: 0,
    scenes: [{ nodes: [rootIdx] }],
    nodes: gltfNodes,
    meshes: gltfMeshes,
    materials,
    buffers: [{ byteLength: totalBinaryLength }],
    bufferViews,
    accessors,
    ...gltfImages.length > 0 ? {
      images: gltfImages,
      textures: gltfTextures,
      samplers: [{ wrapS: 10497, wrapT: 10497 }]
      // REPEAT / REPEAT
    } : {}
  };
  return createGlb(gltfJson, binaryBuffer);
}
function buildInstancedSceneFromParsed(parsed, options) {
  const t0 = Date.now();
  const { layerColors, layerIdToName, materialIdToName, materialsMap, materialsByFolder, defsDict, layerHidden } = parsed;
  emitLog(options, "info", `Building instanced scene: ${defsDict.size} definitions available`);
  const instanceCounter = { count: 0 };
  const getLayerColor = (name) => {
    const c = layerColors.get(name) || [136, 136, 136];
    return { r: c[0], g: c[1], b: c[2] };
  };
  const styleColors = unpaintedStyleColors(parsed.faceColors, options?.unpaintedFaces);
  const textures = [];
  const textureIndexFor = createTextureIndexFor(textures, options);
  const byteContentKey = createByteContentKeyer();
  const colorToMaterialIndex = /* @__PURE__ */ new Map();
  const gltfMaterials = [];
  function getMaterialIndex(color, doubleSided, textureIndex, transparency = 1, colorized = false, colorizeType = 0, materialName, avgRgb) {
    const effectiveColorized = colorized && textureIndex !== null;
    const effectiveColorizeType = effectiveColorized ? colorizeType : 0;
    const effectiveAvg = effectiveColorized && avgRgb ? avgRgb : null;
    const avgKey = effectiveAvg ? `${effectiveAvg[0]},${effectiveAvg[1]},${effectiveAvg[2]}` : "";
    const key = `${color.r},${color.g},${color.b},${doubleSided},${textureIndex ?? -1},${transparency},${effectiveColorized ? 1 : 0},${effectiveColorizeType},${avgKey}\0${materialName ?? ""}`;
    if (colorToMaterialIndex.has(key)) {
      return colorToMaterialIndex.get(key);
    }
    const idx = gltfMaterials.length;
    const pbr = {
      baseColorFactor: [color.r / 255, color.g / 255, color.b / 255, transparency],
      metallicFactor: 0,
      roughnessFactor: 0.8
    };
    if (textureIndex !== null) {
      pbr.baseColorTexture = { index: textureIndex };
    }
    const material = { pbrMetallicRoughness: pbr };
    if (materialName) material.name = materialName;
    if (effectiveColorized) {
      const skpExtras = {
        colorized: true,
        colorize_type: effectiveColorizeType
      };
      if (effectiveAvg) {
        skpExtras.avg_color = [effectiveAvg[0], effectiveAvg[1], effectiveAvg[2]];
      }
      material.extras = { sketchup: skpExtras };
    }
    if (doubleSided) material.doubleSided = true;
    if (transparency < 1) {
      material.alphaMode = "BLEND";
    } else if (textureIndex !== null) {
      material.alphaMode = "MASK";
    }
    gltfMaterials.push(material);
    colorToMaterialIndex.set(key, idx);
    return idx;
  }
  const meshResources = [];
  const resourceIdByKey = /* @__PURE__ */ new Map();
  const curveResources = [];
  const curveResourceIdByKey = /* @__PURE__ */ new Map();
  const preparedCurvesCache = /* @__PURE__ */ new Map();
  const includeCurveSets = options?.includeCurveSets !== false;
  const respectEdgeVis = options?.respectEdgeVisibility === true;
  const includeHidden = options?.includeHidden === true;
  const resolveFaceTagColor = (layerId) => {
    const fname = layerId ? layerIdToName.get(layerId) ?? "" : "";
    return fname && fname !== "Layer0" ? getLayerColor(fname) : null;
  };
  function resourceVariantKey(defId, inheritedMaterial, layer, summary) {
    const tex = inheritedMaterial?.texture;
    const tileW = tex && tex.width > 1e-9 ? tex.width : 1;
    const tileH = tex && tex.height > 1e-9 ? tex.height : 1;
    const texDataKey = tex && tex.data && tex.data.length > 0 ? String(byteContentKey(tex.data)) : "-";
    const rawAvg = tex?.avgColor;
    const avgPart = rawAvg && rawAvg.length >= 3 ? `${rawAvg[0]},${rawAvg[1]},${rawAvg[2]}` : "-";
    const texKey = tex ? `${texDataKey}:${tileW}x${tileH}:${avgPart}` : "-";
    const matOpacity = inheritedMaterial ? (inheritedMaterial.color.a ?? 255) / 255 * (inheritedMaterial.transparency ?? 1) : 1;
    const matKey = inheritedMaterial ? `${inheritedMaterial.name}|${inheritedMaterial.color.r},${inheritedMaterial.color.g},${inheritedMaterial.color.b}|${matOpacity}|${inheritedMaterial.colorized ? 1 : 0}:${inheritedMaterial.colorizeType}|${texKey}` : "-";
    if (!inheritedMaterial && !styleColors && !summary.hasUntaggedFace && summary.uniformLayer === null) {
      return `${String(defId)}|${matKey}|tags`;
    }
    const colorLayer = summary.uniformLayer ?? layer;
    const fallbackColor = inheritedMaterial ? inheritedMaterial.color : styleColors ? styleColors[0] : getLayerColor(colorLayer);
    const fallbackBackColor = inheritedMaterial ? inheritedMaterial.color : styleColors ? styleColors[1] : getLayerColor(colorLayer);
    const backPart = fallbackBackColor.r !== fallbackColor.r || fallbackBackColor.g !== fallbackColor.g || fallbackBackColor.b !== fallbackColor.b ? `/${fallbackBackColor.r},${fallbackBackColor.g},${fallbackBackColor.b}` : "";
    return `${String(defId)}|${matKey}|${fallbackColor.r},${fallbackColor.g},${fallbackColor.b}${backPart}`;
  }
  const faceLayerCache = /* @__PURE__ */ new Map();
  function getFaceLayerSummary(defId) {
    let hit = faceLayerCache.get(defId);
    if (hit !== void 0) return hit;
    const d = defsDict.get(defId);
    hit = d ? summarizeFaceLayers(d.builder, layerIdToName) : { uniformLayer: null, hasUntaggedFace: false };
    faceLayerCache.set(defId, hit);
    return hit;
  }
  function curveResourceFor(defId, layer, meshOrigin) {
    if (!includeCurveSets) return void 0;
    const d = defsDict.get(defId);
    if (!d) return void 0;
    const effectiveLayer = layer === "Layer0" ? getFaceLayerSummary(defId).uniformLayer ?? layer : layer;
    const key = `${String(defId)}|${effectiveLayer}`;
    if (curveResourceIdByKey.has(key)) return curveResourceIdByKey.get(key);
    let prepared = preparedCurvesCache.get(defId);
    if (prepared === void 0) {
      prepared = prepareDefinitionCurves(d.builder, layerIdToName, respectEdgeVis, includeHidden);
      preparedCurvesCache.set(defId, prepared);
    }
    if (prepared.runs.length === 0) {
      curveResourceIdByKey.set(key, void 0);
      return void 0;
    }
    const relative = (points) => points.map((p) => [
      round6(p[0] - meshOrigin[0]),
      round6(p[1] - meshOrigin[1]),
      round6(p[2] - meshOrigin[2])
    ]);
    const shifted = hasOrigin(meshOrigin);
    const curves = [];
    for (const run of prepared.runs) {
      const pts = new Array(run.localVerts.length);
      for (let i2 = 0; i2 < run.localVerts.length; i2++) {
        const v = run.localVerts[i2];
        pts[i2] = [
          round6(v[0] * INCHES_TO_M),
          round6(v[2] * INCHES_TO_M),
          round6(-v[1] * INCHES_TO_M)
        ];
      }
      const runLayer = run.explicitLayer ?? effectiveLayer;
      const arc = solveRunArc(
        d.builder,
        run.edgeIds,
        null,
        pts,
        run.closed,
        prepared.curveEdgeCounts
      );
      curves.push({
        pointsM: shifted ? relative(pts) : pts,
        closed: run.closed,
        layer: runLayer,
        arc: shifted && arc ? { ...arc, points: relative(arc.points) } : arc
      });
    }
    if (curves.length === 0) {
      curveResourceIdByKey.set(key, void 0);
      return void 0;
    }
    const id = `curve_${curveResources.length}`;
    curveResources.push({
      id,
      definitionId: defId,
      definitionName: d.name || "",
      curves,
      origin: meshOrigin
    });
    curveResourceIdByKey.set(key, id);
    return id;
  }
  function meshResourceFor(defId, inheritedMaterial, layer) {
    const d = defsDict.get(defId);
    if (!d || d.builder.faces.size === 0) return void 0;
    const summary = getFaceLayerSummary(defId);
    const colorLayer = !inheritedMaterial && !styleColors ? summary.uniformLayer ?? layer : layer;
    const key = resourceVariantKey(defId, inheritedMaterial, layer, summary);
    const hit = resourceIdByKey.get(key);
    if (hit !== void 0) return hit;
    const [fallbackColor, fallbackBackColor] = styleColors ?? [
      getLayerColor(colorLayer),
      getLayerColor(colorLayer)
    ];
    const faceGroups = buildLocalFaceGroups(d.builder, {
      resolveMaterial: (matId) => resolveMaterialFromMaps(matId, materialIdToName, materialsMap, materialsByFolder),
      textureIndexFor,
      inheritedMaterial,
      fallbackLayerColor: fallbackColor,
      fallbackBackColor,
      faceTagColor: !inheritedMaterial && !styleColors ? resolveFaceTagColor : void 0,
      definitionId: defId,
      includeHidden: options?.includeHidden === true,
      frontSideOnly: options?.frontSideOnly
    });
    const primitives = [];
    const scale = 0.0254;
    let loX = Infinity, loY = Infinity, loZ = Infinity;
    let hiX = -Infinity, hiY = -Infinity, hiZ = -Infinity;
    let seenVert = false;
    for (const group of faceGroups.values()) {
      if (group.localFaces.length === 0) continue;
      for (let i2 = 0; i2 < group.localVerts.length; i2++) {
        seenVert = true;
        const v = group.localVerts[i2];
        const x2 = v[0] * scale;
        const y = v[2] * scale;
        const z = -v[1] * scale;
        if (x2 < loX) loX = x2;
        if (x2 > hiX) hiX = x2;
        if (y < loY) loY = y;
        if (y > hiY) hiY = y;
        if (z < loZ) loZ = z;
        if (z > hiZ) hiZ = z;
      }
    }
    let resourceOrigin = [0, 0, 0];
    if (seenVert) {
      const cx = (loX + hiX) / 2;
      const cy = (loY + hiY) / 2;
      const cz = (loZ + hiZ) / 2;
      if (Math.max(Math.abs(cx), Math.abs(cy), Math.abs(cz)) > MESH_ORIGIN_THRESHOLD_M) {
        resourceOrigin = [roundHalfEven(cx), roundHalfEven(cy), roundHalfEven(cz)];
      }
    }
    const [rox, roy, roz] = resourceOrigin;
    for (const group of faceGroups.values()) {
      if (group.localFaces.length === 0) continue;
      const positions = new Float32Array(group.localVerts.length * 3);
      const normals = new Float32Array(group.localVerts.length * 3);
      const uvs = new Float32Array(group.localVerts.length * 2);
      for (let i2 = 0; i2 < group.localVerts.length; i2++) {
        const v = group.localVerts[i2];
        positions[i2 * 3] = v[0] * scale - rox;
        positions[i2 * 3 + 1] = v[2] * scale - roy;
        positions[i2 * 3 + 2] = -v[1] * scale - roz;
        uvs[i2 * 2] = group.localUvs[i2][0];
        uvs[i2 * 2 + 1] = group.localUvs[i2][1];
        const rawNorm = group.normalsAccum[i2];
        const normLen = Math.sqrt(rawNorm[0] ** 2 + rawNorm[1] ** 2 + rawNorm[2] ** 2);
        const n = normLen > 1e-6 ? [rawNorm[0] / normLen, rawNorm[1] / normLen, rawNorm[2] / normLen] : [0, 0, 1];
        normals[i2 * 3] = n[0];
        normals[i2 * 3 + 1] = n[2];
        normals[i2 * 3 + 2] = -n[1];
      }
      const indices = new Uint32Array(group.localFaces.length * 3);
      for (let i2 = 0; i2 < group.localFaces.length; i2++) {
        indices[i2 * 3] = group.localFaces[i2][0];
        indices[i2 * 3 + 1] = group.localFaces[i2][1];
        indices[i2 * 3 + 2] = group.localFaces[i2][2];
      }
      primitives.push({
        positions,
        normals,
        uvs,
        indices,
        backTriangles: new Uint32Array(group.backTriangles),
        materialIndex: getMaterialIndex(
          group.color,
          group.doubleSided,
          group.textureIndex,
          group.transparency,
          group.colorized,
          group.colorizeType,
          group.materialName,
          group.avgRgb
        ),
        unpaintedBack: group.unpaintedBack
      });
    }
    if (primitives.length === 0) return void 0;
    const id = `mesh_${meshResources.length}`;
    meshResources.push({
      id,
      definitionId: defId,
      definitionName: d.name || "",
      variantKey: key,
      primitives,
      origin: resourceOrigin
    });
    resourceOriginById.set(id, resourceOrigin);
    resourceIdByKey.set(key, id);
    return id;
  }
  const activeDefinitions = /* @__PURE__ */ new Set();
  function toGltfMatrix(raw) {
    const scale = 0.0254;
    const m = foldScale(raw);
    const a = m[0], b = m[1], c = m[2];
    const d = m[3], e = m[4], f = m[5];
    const g = m[6], h = m[7], i2 = m[8];
    const tx = m[9] ?? 0, ty = m[10] ?? 0, tz = m[11] ?? 0;
    const r00 = a, r01 = c, r02 = -b;
    const r10 = g, r11 = i2, r12 = -h;
    const r20 = -d, r21 = -f, r22 = e;
    return [
      r00,
      r10,
      r20,
      0,
      r01,
      r11,
      r21,
      0,
      r02,
      r12,
      r22,
      0,
      tx * scale,
      tz * scale,
      -ty * scale,
      1
    ];
  }
  const IDENTITY_GLTF = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  const resourceOriginById = /* @__PURE__ */ new Map();
  const mul4 = (a, b) => {
    const out = new Array(16).fill(0);
    for (let col = 0; col < 4; col++) {
      for (let row = 0; row < 4; row++) {
        let acc = 0;
        for (let k = 0; k < 4; k++) acc += a[k * 4 + row] * b[col * 4 + k];
        out[col * 4 + row] = acc;
      }
    }
    return out;
  };
  const translation4 = (t) => [
    1,
    0,
    0,
    0,
    0,
    1,
    0,
    0,
    0,
    0,
    1,
    0,
    t[0],
    t[1],
    t[2],
    1
  ];
  const hasOrigin = (o) => o[0] !== 0 || o[1] !== 0 || o[2] !== 0;
  function walk2(defId, currentMatrix, parentLayer, inheritedMaterial) {
    const d = defsDict.get(defId);
    if (!d) return [];
    const nodes = [];
    for (const inst of d.builder.instances) {
      const refIdx = inst.refIdx;
      const newMatrix = multiplyMatrices(currentMatrix, inst.matrix);
      let lName = parentLayer;
      let ownLayer;
      let instMaterial = inheritedMaterial;
      let properties = { ...inst.properties || {} };
      if (inst.layerId !== null && inst.layerId !== void 0) {
        ownLayer = layerIdToName.get(inst.layerId);
        lName = ownLayer || parentLayer;
      }
      if (inst.materialId !== null && inst.materialId !== void 0) {
        const matName = materialIdToName.get(inst.materialId);
        if (matName !== void 0) {
          const mat = materialsMap.get(matName) ?? materialsByFolder.get(matName);
          if (mat) {
            instMaterial = mat;
          }
        }
      }
      const d007 = inst.children.find((c) => c.tag === "D007");
      let attributeDicts = inst.attributeDicts ?? null;
      if (d007) {
        try {
          attributeDicts = extractAttributeDictionaries(d007, options);
          const dynamic = attributeDicts["dynamic_attributes"];
          properties = {};
          if (dynamic) {
            for (const key of Object.keys(dynamic)) {
              properties[key] = stringifyVffAttrValue(dynamic[key]);
            }
          }
        } catch (e) {
          properties = {};
          attributeDicts = null;
          emitLog(
            options,
            "debug",
            `Failed to extract dynamic properties for instance ${inst.name ?? ""} (refIdx=${refIdx}): ${e.message}`
          );
        }
      }
      instanceCounter.count++;
      if (instanceCounter.count % PROGRESS_INTERVAL === 0) {
        emitProgress(options, "build_scene", instanceCounter.count, instanceCounter.count);
        emitLog(options, "debug", `Processed ${instanceCounter.count} placed instances`);
      }
      if (activeDefinitions.has(refIdx)) {
        throw new SkpParseError("Recursive component definition", {
          stage: "build_scene",
          definitionId: refIdx
        });
      }
      activeDefinitions.add(refIdx);
      const children = walk2(refIdx, newMatrix, lName, instMaterial);
      activeDefinitions.delete(refIdx);
      const tx = (newMatrix[9] ?? 0) * 25.4;
      const ty = (newMatrix[10] ?? 0) * 25.4;
      const tz = (newMatrix[11] ?? 0) * 25.4;
      const childDefName = defsDict.get(refIdx)?.name || "";
      const defNameIsReal = !!childDefName && !isGenericDefinitionName(childDefName);
      const nameOverride = findNameOverride(attributeDicts);
      const instNameNonEmpty = !!inst.name;
      const fallbackName = instNameNonEmpty ? inst.name : defNameIsReal ? childDefName : `Component_${refIdx}`;
      const displayName = nameOverride ?? fallbackName;
      const nameIsGenerated = nameOverride === null && !instNameNonEmpty && !defNameIsReal;
      const attributeDictionaries = {};
      if (attributeDicts) {
        for (const dictName of Object.keys(attributeDicts)) {
          if (dictName === "dynamic_attributes" || dictName === "SU_InstanceSet") continue;
          const entries = attributeDicts[dictName];
          const stringified = {};
          for (const key of Object.keys(entries)) stringified[key] = stringifyVffAttrValue(entries[key]);
          attributeDictionaries[dictName] = stringified;
        }
      }
      const nodeLayer = lName === "Layer0" && children.length === 0 && defsDict.has(refIdx) ? getFaceLayerSummary(refIdx).uniformLayer ?? lName : lName;
      const meshRid = meshResourceFor(refIdx, instMaterial, lName);
      const meshOrigin = (meshRid !== void 0 ? resourceOriginById.get(meshRid) : void 0) ?? [0, 0, 0];
      let nodeMatrix = toGltfMatrix(inst.matrix);
      if (hasOrigin(meshOrigin)) {
        nodeMatrix = mul4(nodeMatrix, translation4(meshOrigin));
        if (children.length > 0) {
          const undo = translation4([-meshOrigin[0], -meshOrigin[1], -meshOrigin[2]]);
          for (const child of children) {
            child.matrix = mul4(undo, child.matrix);
          }
        }
      }
      nodes.push({
        name: displayName,
        nameIsGenerated,
        definitionName: childDefName,
        layer: nodeLayer,
        ...ownLayer ? { ownLayer } : {},
        matrix: nodeMatrix,
        positionMm: [
          Math.round(tx * 100) / 100,
          Math.round(ty * 100) / 100,
          Math.round(tz * 100) / 100
        ],
        properties,
        attributeDictionaries,
        guid: inst.refGuid || "",
        hidden: inst.hidden ?? false,
        meshResourceId: meshRid,
        ...(() => {
          const cid = curveResourceFor(refIdx, lName, meshOrigin);
          return cid !== void 0 ? { curveResourceId: cid } : {};
        })(),
        meshOrigin,
        children
      });
    }
    return nodes;
  }
  const identityMat = [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1];
  const rootChildren = walk2("ROOT", identityMat, "Layer0", void 0);
  const rootMeshResourceId = meshResourceFor("ROOT", void 0, "Layer0");
  const rootMeshOrigin = (rootMeshResourceId !== void 0 ? resourceOriginById.get(rootMeshResourceId) : void 0) ?? [0, 0, 0];
  const rootCurveResourceId = curveResourceFor("ROOT", "Layer0", rootMeshOrigin);
  if (hasOrigin(rootMeshOrigin) && rootChildren.length > 0) {
    const undo = translation4([-rootMeshOrigin[0], -rootMeshOrigin[1], -rootMeshOrigin[2]]);
    for (const child of rootChildren) {
      child.matrix = mul4(undo, child.matrix);
    }
  }
  const sceneHierarchy = {
    name: "ROOT",
    nameIsGenerated: false,
    definitionName: "ROOT_MODEL",
    layer: "Layer0",
    matrix: hasOrigin(rootMeshOrigin) ? translation4(rootMeshOrigin) : [...IDENTITY_GLTF],
    positionMm: [0, 0, 0],
    properties: {},
    attributeDictionaries: {},
    guid: "",
    hidden: false,
    meshResourceId: rootMeshResourceId,
    ...rootCurveResourceId !== void 0 ? { curveResourceId: rootCurveResourceId } : {},
    meshOrigin: rootMeshOrigin,
    children: rootChildren
  };
  const bMin = [Infinity, Infinity, Infinity];
  const bMax = [-Infinity, -Infinity, -Infinity];
  const resourceById = new Map(meshResources.map((r) => [r.id, r]));
  const localBoxCache = /* @__PURE__ */ new Map();
  const localBox = (id) => {
    const cached = localBoxCache.get(id);
    if (cached !== void 0) return cached;
    const res = resourceById.get(id);
    let box = null;
    if (res) {
      const lo = [Infinity, Infinity, Infinity];
      const hi = [-Infinity, -Infinity, -Infinity];
      for (const prim of res.primitives) {
        for (let i2 = 0; i2 < prim.positions.length; i2 += 3) {
          for (let k = 0; k < 3; k++) {
            const v = prim.positions[i2 + k];
            if (v < lo[k]) lo[k] = v;
            if (v > hi[k]) hi[k] = v;
          }
        }
      }
      if (Number.isFinite(lo[0])) box = { min: lo, max: hi };
    }
    localBoxCache.set(id, box);
    return box;
  };
  const accumulate = (node, parent) => {
    const world = mul4(parent, node.matrix);
    if (node.meshResourceId !== void 0) {
      const box = localBox(node.meshResourceId);
      if (box) {
        for (let c = 0; c < 8; c++) {
          const x2 = c & 1 ? box.max[0] : box.min[0];
          const y = c & 2 ? box.max[1] : box.min[1];
          const z = c & 4 ? box.max[2] : box.min[2];
          const wx = world[0] * x2 + world[4] * y + world[8] * z + world[12];
          const wy = world[1] * x2 + world[5] * y + world[9] * z + world[13];
          const wz = world[2] * x2 + world[6] * y + world[10] * z + world[14];
          if (wx < bMin[0]) bMin[0] = wx;
          if (wy < bMin[1]) bMin[1] = wy;
          if (wz < bMin[2]) bMin[2] = wz;
          if (wx > bMax[0]) bMax[0] = wx;
          if (wy > bMax[1]) bMax[1] = wy;
          if (wz > bMax[2]) bMax[2] = wz;
        }
      }
    }
    for (const child of node.children) accumulate(child, world);
  };
  accumulate(sceneHierarchy, [...IDENTITY_GLTF]);
  const bounds = Number.isFinite(bMin[0]) ? {
    min: [bMin[0], bMin[1], bMin[2]],
    max: [bMax[0], bMax[1], bMax[2]],
    size: [bMax[0] - bMin[0], bMax[1] - bMin[1], bMax[2] - bMin[2]],
    center: [(bMin[0] + bMax[0]) / 2, (bMin[1] + bMax[1]) / 2, (bMin[2] + bMax[2]) / 2]
  } : null;
  const bakedSceneTextures = bakeSceneTextures(
    textures,
    gltfMaterials,
    options?.onLog,
    options?.imageCodec
  );
  emitLog(
    options,
    "info",
    `Instanced scene build complete: ${instanceCounter.count} instances, ${meshResources.length} mesh resources (${((Date.now() - t0) / 1e3).toFixed(2)}s)`
  );
  return {
    sceneHierarchy,
    meshResources,
    curveResources,
    gltfMaterials: bakedSceneTextures.materials,
    textures: bakedSceneTextures.textures,
    bounds,
    layerHidden: Object.fromEntries(layerHidden),
    layerColors: Object.fromEntries(layerColors),
    unreadRootEntities: parsed.unreadRootEntities ?? 0,
    pages: buildPagesFromRaw(parsed)
  };
}
var ILLEGAL_LAYER_UNITS = new Set(
  Array.from('<>/\\"~:;?*=`|').map((c) => c.charCodeAt(0))
);
var BLANK_DOC = buildBlankV17();
var SCENE_THUMBNAIL_PNG = new Uint8Array([
  137,
  80,
  78,
  71,
  13,
  10,
  26,
  10,
  0,
  0,
  0,
  13,
  73,
  72,
  68,
  82,
  0,
  0,
  0,
  64,
  0,
  0,
  0,
  32,
  8,
  2,
  0,
  0,
  0,
  45,
  255,
  233,
  211,
  0,
  0,
  0,
  63,
  73,
  68,
  65,
  84,
  120,
  156,
  237,
  207,
  49,
  13,
  0,
  48,
  12,
  192,
  176,
  242,
  71,
  54,
  88,
  5,
  177,
  195,
  170,
  20,
  35,
  72,
  230,
  29,
  55,
  58,
  224,
  87,
  3,
  90,
  3,
  90,
  3,
  90,
  3,
  90,
  3,
  90,
  3,
  90,
  3,
  90,
  3,
  90,
  3,
  90,
  3,
  90,
  3,
  90,
  3,
  90,
  3,
  90,
  3,
  90,
  3,
  218,
  2,
  89,
  119,
  193,
  15,
  251,
  98,
  31,
  50,
  0,
  0,
  0,
  0,
  73,
  69,
  78,
  68,
  174,
  66,
  96,
  130
]);
var SCENE_AXES_HEADER = new Uint8Array([
  1,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  0,
  0,
  0,
  0,
  0
]);
var SCENE_TAIL_FLAGS = new Uint8Array([0, 0, 1, 1, 1]);
var DEFAULT_DIM_FONT_PAYLOAD = packSkFontBody();
var CCAMERA_SLOT = BLANK_DOC.ccameraSlot;
var ATTR_CONTAINER_SLOT = BLANK_DOC.attrContainerSlot;
var ATTRIBUTE_NAMED_SLOT = BLANK_DOC.attributeNamedSlot;
var THUMBNAIL_CAMERA_BODY = packCameraBody({
  eye: [0, 0, 1],
  target: [0, 0, 0],
  up: [0, 1, 0],
  clipNear: 0,
  clipFar: 0,
  perspective: true,
  fov: 35,
  orthoHeight: 1
});
var UTF8_ENCODER = new TextEncoder();
var UTF8_DECODER = new TextDecoder("utf-8", { fatal: false });
var UTF8_STRICT_DECODER = new TextDecoder("utf-8", { fatal: true });
function utf8Encode(text) {
  for (let i2 = 0; i2 < text.length; i2++) {
    const code = text.charCodeAt(i2);
    if (code >= 55296 && code <= 56319) {
      if (i2 + 1 >= text.length || text.charCodeAt(i2 + 1) < 56320 || text.charCodeAt(i2 + 1) > 57343) {
        throw new Error("string contains an unpaired UTF-16 surrogate");
      }
      i2++;
    } else if (code >= 56320 && code <= 57343) {
      throw new Error("string contains an unpaired UTF-16 surrogate");
    }
  }
  return UTF8_ENCODER.encode(text);
}
var ZIP_LOCAL = new Uint8Array([80, 75, 3, 4]);
var ZIP64_EXTRA = (() => {
  const buf = new Uint8Array(20);
  buf[0] = 1;
  buf[1] = 0;
  buf[2] = 16;
  buf[3] = 0;
  return buf;
})();
var VFF_TRAILER_PREFIX = new Uint8Array([86, 70, 70, 8, 0, 1, 0]);
var POLYNOMIAL = 3988292384;
var CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i2 = 0; i2 < 256; i2++) {
    let v = i2;
    for (let b = 0; b < 8; b++) {
      v = (v & 1) !== 0 ? (v >>> 1 ^ POLYNOMIAL) >>> 0 : v >>> 1;
    }
    table[i2] = v >>> 0;
  }
  return table;
})();
var UTF16_STRING_MARKER2 = new Uint8Array([255, 254, 255]);
var VFF_TRAILER_MAGIC = utf8Encode("VFF");
var DEFAULT_VFF_LAYER0_COLOR_RGB = [120, 120, 120];
var DEFAULT_VFF_CAMERA_UP = [-24 / 85, 32 / 85, 15 / 17];
var DEFAULT_VFF_THUMBNAIL_CAMERA_UP = [-24 / 85, 32 / 85, 15 / 17];
function packRgbaU32(r, g, b, a = 255) {
  return (r & 255 | (g & 255) << 8 | (b & 255) << 16 | (a & 255) << 24) >>> 0;
}
var VAL_BOOL = "bool";
var VAL_INT32 = "i32";
var VAL_UINT32 = "u32";
var VAL_FLOAT64 = "f64";
var DEFAULT_LAYER0_MATERIAL_SETTINGS = [
  ["type", VAL_INT32, 0],
  ["workflow", VAL_INT32, 0],
  ["colorRed", VAL_INT32, DEFAULT_VFF_LAYER0_COLOR_RGB[0]],
  ["colorGreen", VAL_INT32, DEFAULT_VFF_LAYER0_COLOR_RGB[1]],
  ["colorBlue", VAL_INT32, DEFAULT_VFF_LAYER0_COLOR_RGB[2]],
  ["colorizeType", VAL_INT32, 0],
  ["trans", VAL_FLOAT64, 1],
  ["useTrans", VAL_BOOL, false],
  ["pbrPromoState", VAL_INT32, 0],
  ["hasTexture", VAL_BOOL, false]
];
var DEFAULT_MATERIAL_PBR_SETTINGS = [
  ["enable_metalness", VAL_BOOL, false],
  ["enable_roughness", VAL_BOOL, false],
  ["enable_normal", VAL_BOOL, false],
  ["enable_occlusion", VAL_BOOL, false],
  ["metallicFactor", VAL_FLOAT64, 1],
  ["roughnessFactor", VAL_FLOAT64, 1],
  ["normalMapStyle", VAL_INT32, 1],
  ["normalScale", VAL_FLOAT64, 1],
  ["occlusionStrength", VAL_FLOAT64, 1],
  ["baseColorFactor", VAL_UINT32, packRgbaU32(255, 255, 255, 255)]
];
var MAX_PIXELS_BIG = BigInt(MAX_DECODE_TEXTURE_PIXELS);
var ZIGZAG = new Int32Array([
  0,
  1,
  8,
  16,
  9,
  2,
  3,
  10,
  17,
  24,
  32,
  25,
  18,
  11,
  4,
  5,
  12,
  19,
  26,
  33,
  40,
  48,
  41,
  34,
  27,
  20,
  13,
  6,
  7,
  14,
  21,
  28,
  35,
  42,
  49,
  56,
  57,
  50,
  43,
  36,
  29,
  22,
  15,
  23,
  30,
  37,
  44,
  51,
  58,
  59,
  52,
  45,
  38,
  31,
  39,
  46,
  53,
  60,
  61,
  54,
  47,
  55,
  62,
  63
]);
var T_VERTICES = 5001;
var T_EDGES = 5002;
var T_FACES = 5003;
var T_COMPONENTS = 5004;
var T_CURVES = 5014;
var T_ARC_CURVES = 5015;
var T_TEXTS = 5016;
var T_DIMENSIONS = 5017;
var T_SECTION_PLANES = 5011;
var T_GUIDE_LINES = 5009;
var T_GUIDE_POINTS = 5010;
var T_GROUPS = 5005;
var POOL_TAGS = [
  T_VERTICES,
  T_CURVES,
  T_ARC_CURVES,
  T_EDGES,
  T_FACES,
  T_COMPONENTS,
  T_GROUPS,
  T_GUIDE_LINES,
  T_GUIDE_POINTS,
  T_SECTION_PLANES,
  T_TEXTS,
  T_DIMENSIONS
];
var POOL_TAG_SET = new Set(POOL_TAGS);
var ZIP64_EXTRA2 = (() => {
  const b = new Uint8Array(20);
  b[0] = 1;
  b[2] = 16;
  return b;
})();
var UTF8_DECODER_FATAL = new TextDecoder("utf-8", { fatal: true });
var UTF8_DECODER_LOOSE = new TextDecoder("utf-8", { fatal: false });
var ZIP64_EXTRA3 = (() => {
  const b = new Uint8Array(20);
  b[0] = 1;
  b[2] = 16;
  return b;
})();
var UTF8_DECODER_FATAL2 = new TextDecoder("utf-8", { fatal: true });
var UTF8_DECODER_LOOSE2 = new TextDecoder("utf-8", { fatal: false });
function parseToRaw(buffer, options) {
  const t0 = Date.now();
  const data = toUint8ArrayView(buffer);
  emitLog(options, "info", `Parsing buffer (${data.length} bytes)`);
  if (!(data.length >= 4 && data[0] === 255 && data[1] === 254 && data[2] === 255 && data[3] === 14)) {
    throw new SkpParseError("Not a valid SketchUp file (bad header magic)", { stage: "header" });
  }
  if (isLegacy(data)) {
    emitLog(options, "debug", "Detected legacy MFC container; routing to legacy walker");
    return parseLegacyToRaw(data, options);
  }
  let contents;
  try {
    contents = extractSkpContents(data, options);
  } catch (e) {
    throw new SkpParseError(`Failed to extract SKP contents: ${e.message}`, {
      stage: "zip_extract",
      cause: e
    });
  }
  const version = contents.version;
  const modelData = contents.modelData;
  const materialFiles = contents.materialFiles;
  emitLog(options, "debug", `Detected version ${version} (VFF/ZIP container)`);
  const units = contents.metaData ? readMetaUnits(contents.metaData) : null;
  const layerColors = /* @__PURE__ */ new Map();
  const layerHidden = /* @__PURE__ */ new Map();
  const materialsMap = /* @__PURE__ */ new Map();
  const materialsByFolder = /* @__PURE__ */ new Map();
  const rawMaterialEntries = [];
  for (const [name, xmlBytes] of Object.entries(materialFiles)) {
    const lowerName = name.toLowerCase();
    if (lowerName.endsWith("material.xml") && lowerName.startsWith("materials/")) {
      try {
        const decoder = new TextDecoder("utf-8");
        const xmlText = decoder.decode(xmlBytes);
        const parsedMat = parseMaterialXml(xmlText);
        if (parsedMat) {
          const folderName = name.split("/")[1] || "";
          let texture = null;
          if (parsedMat.hasTexture) {
            const resolved = resolveTextureBytes(
              materialFiles,
              name,
              parsedMat.textureFilename,
              parsedMat.imagePaths,
              parsedMat.pbrPaths
            );
            texture = {
              filename: resolved.filename,
              width: parsedMat.xScale,
              height: parsedMat.yScale,
              data: resolved.data,
              ...parsedMat.avgColor !== null ? { avgColor: parsedMat.avgColor } : {}
            };
          }
          const matObj = {
            name: parsedMat.name,
            // The VFF material XML record has no alpha attribute - only a
            // separate transparency value (parsedMat.trans, above). Always
            // opaque here; real per-channel alpha only exists in the legacy
            // MFC record (see legacy.ts's own material color assignment).
            color: { r: parsedMat.r, g: parsedMat.g, b: parsedMat.b, a: 255 },
            transparency: parsedMat.trans,
            id: null,
            texture,
            colorized: parsedMat.colorized,
            colorizeType: parsedMat.colorizeType,
            attributeDictionaries: parsedMat.attributeDictionaries
          };
          rawMaterialEntries.push([
            folderName,
            matObj,
            [parsedMat.r, parsedMat.g, parsedMat.b]
          ]);
        }
      } catch (e) {
        emitLog(options, "debug", `Failed to parse material.xml ${name}: ${e.message}`);
      }
    }
  }
  const styles = [];
  for (const [name, xmlBytes] of Object.entries(materialFiles)) {
    if (name.startsWith("styles/") && name.endsWith("style.xml")) {
      try {
        const decoder = new TextDecoder("utf-8");
        const xmlText = decoder.decode(xmlBytes);
        const parsedStyle = parseStyleXml(xmlText);
        if (parsedStyle) {
          const folder = name.length > 17 ? name.slice(7, -10) : "";
          styles.push({
            name: parsedStyle.name,
            description: parsedStyle.description,
            frontColor: parsedStyle.frontColor,
            backColor: parsedStyle.backColor,
            items: parsedStyle.items,
            folder,
            active: false,
            workingCopy: false,
            modified: false
          });
        }
      } catch (e) {
        emitLog(options, "debug", `Failed to parse style.xml ${name}: ${e.message}`);
      }
    }
  }
  const layerIdToName = /* @__PURE__ */ new Map();
  const layerFolderToName = /* @__PURE__ */ new Map();
  const materialIdToName = /* @__PURE__ */ new Map();
  function collectMaterialIds(nodes) {
    for (const el of nodes) {
      if (el.tag === "C832") {
        const dc05 = findChildTag(el.children, "DC05");
        const nameNode = findChildTag(el.children, "CC32");
        if (dc05 && nameNode) {
          const payload = dc05.payload;
          let mId;
          if (payload.length >= 6 && payload[0] === 222 && payload[1] === 5) {
            const de05Len = readU32(payload, 2);
            mId = parseVarInt(payload, 6, de05Len);
          } else {
            mId = parseVarInt(payload, 0, payload.length);
          }
          let mName = "";
          try {
            const decoder = new TextDecoder("utf-8");
            mName = decoder.decode(nameNode.payload);
          } catch (e) {
            emitLog(options, "debug", `Failed to decode material name for id ${mId}: ${e.message}`);
          }
          materialIdToName.set(mId, mName);
        }
      }
      if (el.children && el.children.length > 0) {
        collectMaterialIds(el.children);
      }
    }
  }
  emitLog(options, "debug", `Parsed ${materialsMap.size} materials, ${styles.length} styles`);
  const defsDict = /* @__PURE__ */ new Map();
  const rootBuilder = new GeometryBuilder();
  const vertexPositions = /* @__PURE__ */ new Map();
  const layerStyles = /* @__PURE__ */ new Map();
  const lineStyles = /* @__PURE__ */ new Map();
  let pageNode = null;
  let camera = null;
  let currentStyle = { folder: "", workingCopy: "", modified: false };
  let modelAttributeDictionaries = {};
  function parseFlatRecords(buf) {
    const out = [];
    let p = 0;
    while (p + 6 <= buf.length) {
      const b0 = buf[p].toString(16).toUpperCase().padStart(2, "0");
      const b1 = buf[p + 1].toString(16).toUpperCase().padStart(2, "0");
      const sz = readU32(buf, p + 2);
      p += 6;
      if (sz > buf.length - p) break;
      out.push([b0 + b1, buf.subarray(p, p + sz)]);
      p += sz;
    }
    return out;
  }
  function parseCurrentStyleCatalog(catalog) {
    const findField = (entry, wanted) => {
      for (const [t, v] of parseFlatRecords(entry)) {
        if (t === wanted) return v;
      }
      return null;
    };
    const listed = [];
    let currentId = null;
    const out = { folder: "", workingCopy: "", modified: false };
    const utf8 = new TextDecoder("utf-8");
    for (const [tag, value] of parseFlatRecords(catalog)) {
      if (tag === "7969") {
        for (const [t, entry] of parseFlatRecords(value)) {
          if (t !== "6C6B") continue;
          const nm = findField(entry, "6F6B");
          const ids = findField(entry, "DC05");
          const eid = ids ? findField(ids, "DE05") : null;
          if (nm && eid) listed.push([eid, utf8.decode(nm)]);
        }
      } else if (tag === "7A69") {
        currentId = value;
      } else if (tag === "7C69") {
        out.modified = value.length > 0 && value[0] !== 0;
      } else if (tag === "7B69") {
        for (const [t, entry] of parseFlatRecords(value)) {
          if (t === "6C6B") {
            const nm = findField(entry, "6F6B");
            if (nm) out.workingCopy = utf8.decode(nm);
          }
        }
      }
    }
    if (currentId) {
      for (const [eid, fname] of listed) {
        if (eid.length === currentId.length && eid.every((b, idx) => b === currentId[idx])) {
          out.folder = fname;
        }
      }
    }
    return out;
  }
  for (const { index, total, node: el } of iterTopLevelLazy(modelData, 0, modelData.length)) {
    try {
      collectLayers([el], layerIdToName, options, layerHidden, layerStyles, layerFolderToName);
      collectLineStyles([el], lineStyles);
      collectMaterialIds([el]);
      collectDefs([el], defsDict, options);
      scanVertexPositions(el, vertexPositions);
      if (pageNode === null) {
        pageNode = findPageNode(el);
      }
      if (el.tag === "FA01") {
        const cam = parseViewCamera(el.payload);
        if (cam !== null) camera = cam;
      }
      if (el.tag === "0602") {
        for (const [t, catalog] of parseFlatRecords(el.payload)) {
          if (t === "7869") currentStyle = parseCurrentStyleCatalog(catalog);
        }
      }
      if (el.tag === "F601") {
        extractGeometryFromNodes(el.children, rootBuilder, options);
        modelAttributeDictionaries = entityAttributeDictionaries(el.children, options);
      }
    } catch (e) {
      throw new SkpParseError(`Failed while processing top-level record: ${e.message}`, {
        stage: "tlv_walk",
        recordIndex: index,
        totalRecords: total,
        tag: el.tag,
        cause: e
      });
    }
    if (index % PROGRESS_INTERVAL === 0 || index === total - 1) {
      emitProgress(options, "tlv_walk", index + 1, total);
      emitLog(options, "debug", `Processed ${index + 1}/${total} top-level records`);
    }
  }
  emitLog(
    options,
    "info",
    `Parse complete: ${defsDict.size} defs (${((Date.now() - t0) / 1e3).toFixed(2)}s)`
  );
  for (const s of styles) {
    s.active = currentStyle.folder.length > 0 && s.folder === currentStyle.folder;
    s.modified = s.active && currentStyle.modified;
    s.workingCopy = currentStyle.workingCopy.length > 0 && s.folder === currentStyle.workingCopy;
  }
  const layerLineStyles = /* @__PURE__ */ new Map();
  for (const [layerName, sid] of layerStyles.entries()) {
    const lsName = lineStyles.get(sid);
    if (lsName !== void 0) {
      layerLineStyles.set(layerName, lsName);
    }
  }
  const realMaterialFolders = new Set(materialIdToName.values());
  for (const [folderName, matObj, rgb] of rawMaterialEntries) {
    if ((layerFolderToName.has(folderName) || matObj.name.startsWith("Layer_")) && !realMaterialFolders.has(folderName)) {
      const tagName = layerFolderToName.get(folderName) ?? matObj.name.slice(6);
      layerColors.set(tagName, rgb);
      if (!layerHidden.has(tagName)) {
        layerHidden.set(tagName, false);
      }
    } else {
      materialsMap.set(matObj.name, matObj);
      if (folderName) {
        materialsByFolder.set(folderName, matObj);
      }
    }
  }
  if (!layerIdToName.has(1)) {
    layerIdToName.set(1, "Layer0");
  }
  if (!layerColors.has("Layer0")) {
    layerColors.set("Layer0", [136, 136, 136]);
  }
  if (!layerHidden.has("Layer0")) {
    layerHidden.set("Layer0", false);
  }
  const vffDimensions = [];
  assignVffAnnotations(modelData, vertexPositions, rootBuilder, defsDict, vffDimensions);
  defsDict.set("ROOT", {
    guid: "ROOT",
    name: "ROOT_MODEL",
    isImage: false,
    isGroup: false,
    alwaysFacesCamera: false,
    shadowsFaceSun: false,
    attributeDictionaries: modelAttributeDictionaries,
    builder: rootBuilder
  });
  return {
    version,
    units,
    layerColors,
    layerHidden,
    layerLineStyles,
    layerIdToName,
    pages: parsePages(pageNode),
    camera,
    dimensions: vffDimensions,
    materialIdToName,
    materialsMap,
    materialsByFolder,
    styles,
    faceColors: modelFaceColors2(modelData),
    colorByTag: modelColorByTag2(modelData),
    modelAttributeDictionaries,
    defsDict,
    unreadRootEntities: 0
  };
}
var FACE_FRONT_TAG = [92, 115, 4, 0, 0, 0];
var FACE_BACK_TAG = [93, 115, 4, 0, 0, 0];
function modelFaceColors2(modelData) {
  for (let at = 0; at + 20 <= modelData.length; at++) {
    if (modelData[at] === FACE_FRONT_TAG[0] && modelData[at + 1] === FACE_FRONT_TAG[1] && modelData[at + 2] === FACE_FRONT_TAG[2] && modelData[at + 3] === FACE_FRONT_TAG[3] && modelData[at + 4] === FACE_FRONT_TAG[4] && modelData[at + 5] === FACE_FRONT_TAG[5] && modelData[at + 10] === FACE_BACK_TAG[0] && modelData[at + 11] === FACE_BACK_TAG[1] && modelData[at + 12] === FACE_BACK_TAG[2] && modelData[at + 13] === FACE_BACK_TAG[3] && modelData[at + 14] === FACE_BACK_TAG[4] && modelData[at + 15] === FACE_BACK_TAG[5]) {
      return [
        [modelData[at + 6], modelData[at + 7], modelData[at + 8]],
        [modelData[at + 16], modelData[at + 17], modelData[at + 18]]
      ];
    }
  }
  return null;
}
function modelColorByTag2(modelData) {
  const view = new DataView(modelData.buffer, modelData.byteOffset, modelData.byteLength);
  for (let at = 0; at + 12 <= modelData.length; at++) {
    if (modelData[at] === 251 && modelData[at + 1] === 1 && modelData[at + 6] === 60 && modelData[at + 7] === 115) {
      const outerLen = view.getUint32(at + 2, true);
      const innerLen = view.getUint32(at + 8, true);
      if (outerLen >= 6 && outerLen - 6 === innerLen && at + 12 + innerLen <= modelData.length) {
        let p = at + 12;
        const end = p + innerLen;
        while (p + 6 <= end) {
          const tag = view.getUint16(p, true);
          const sz = view.getUint32(p + 2, true);
          p += 6;
          if (sz > end - p) break;
          if (tag === 29511 && sz === 1 && modelData[p] <= 1) {
            return modelData[p] === 1;
          }
          p += sz;
        }
      }
    }
  }
  return false;
}
export {
  buildInstancedSceneFromParsed,
  parseToRaw,
  toInstancedGLB
};
