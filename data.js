/* =========================================================================
   MAPPATABE' - DATA, PENYIMPANAN LOKAL, SINKRONISASI SUPABASE & LOGIKA UJIAN
   SMP Negeri Satap 5 Rumbia | © 2026 appank159
   ========================================================================= */

/* Offline inline QR Code SVG generator (ISO/IEC 18004) */
(()=>{var d=(n,t)=>()=>(t||n((t={exports:{}}).exports,t),t.exports);var B=d(I=>{var rt,pe=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];I.getSymbolSize=function(t){if(!t)throw new Error('"version" cannot be null or undefined');if(t<1||t>40)throw new Error('"version" should be in range from 1 to 40');return t*4+17};I.getSymbolTotalCodewords=function(t){return pe[t]};I.getBCHDigit=function(n){let t=0;for(;n!==0;)t++,n>>>=1;return t};I.setToSJISFunction=function(t){if(typeof t!="function")throw new Error('"toSJISFunc" is not a valid function.');rt=t};I.isKanjiModeEnabled=function(){return typeof rt<"u"};I.toSJIS=function(t){return rt(t)}});var Y=d(w=>{w.L={bit:1};w.M={bit:0};w.Q={bit:3};w.H={bit:2};function we(n){if(typeof n!="string")throw new Error("Param is not a string");switch(n.toLowerCase()){case"l":case"low":return w.L;case"m":case"medium":return w.M;case"q":case"quartile":return w.Q;case"h":case"high":return w.H;default:throw new Error("Unknown EC Level: "+n)}}w.isValid=function(t){return t&&typeof t.bit<"u"&&t.bit>=0&&t.bit<4};w.from=function(t,e){if(w.isValid(t))return t;try{return we(t)}catch{return e}}});var It=d((un,Tt)=>{function Nt(){this.buffer=[],this.length=0}Nt.prototype={get:function(n){let t=Math.floor(n/8);return(this.buffer[t]>>>7-n%8&1)===1},put:function(n,t){for(let e=0;e<t;e++)this.putBit((n>>>t-e-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(n){let t=Math.floor(this.length/8);this.buffer.length<=t&&this.buffer.push(0),n&&(this.buffer[t]|=128>>>this.length%8),this.length++}};Tt.exports=Nt});var bt=d((cn,Mt)=>{function D(n){if(!n||n<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=n,this.data=new Uint8Array(n*n),this.reservedBit=new Uint8Array(n*n)}D.prototype.set=function(n,t,e,r){let o=n*this.size+t;this.data[o]=e,r&&(this.reservedBit[o]=!0)};D.prototype.get=function(n,t){return this.data[n*this.size+t]};D.prototype.xor=function(n,t,e){this.data[n*this.size+t]^=e};D.prototype.isReserved=function(n,t){return this.reservedBit[n*this.size+t]};Mt.exports=D});var Pt=d(v=>{var Ee=B().getSymbolSize;v.getRowColCoords=function(t){if(t===1)return[];let e=Math.floor(t/7)+2,r=Ee(t),o=r===145?26:Math.ceil((r-13)/(2*e-2))*2,i=[r-7];for(let s=1;s<e-1;s++)i[s]=i[s-1]-o;return i.push(6),i.reverse()};v.getPositions=function(t){let e=[],r=v.getRowColCoords(t),o=r.length;for(let i=0;i<o;i++)for(let s=0;s<o;s++)i===0&&s===0||i===0&&s===o-1||i===o-1&&s===0||e.push([r[i],r[s]]);return e}});var Lt=d(Rt=>{var Ce=B().getSymbolSize,St=7;Rt.getPositions=function(t){let e=Ce(t);return[[0,0],[e-St,0],[0,e-St]]}});var _t=d(g=>{g.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};var M={N1:3,N2:3,N3:40,N4:10};g.isValid=function(t){return t!=null&&t!==""&&!isNaN(t)&&t>=0&&t<=7};g.from=function(t){return g.isValid(t)?parseInt(t,10):void 0};g.getPenaltyN1=function(t){let e=t.size,r=0,o=0,i=0,s=null,u=null;for(let c=0;c<e;c++){o=i=0,s=u=null;for(let a=0;a<e;a++){let f=t.get(c,a);f===s?o++:(o>=5&&(r+=M.N1+(o-5)),s=f,o=1),f=t.get(a,c),f===u?i++:(i>=5&&(r+=M.N1+(i-5)),u=f,i=1)}o>=5&&(r+=M.N1+(o-5)),i>=5&&(r+=M.N1+(i-5))}return r};g.getPenaltyN2=function(t){let e=t.size,r=0;for(let o=0;o<e-1;o++)for(let i=0;i<e-1;i++){let s=t.get(o,i)+t.get(o,i+1)+t.get(o+1,i)+t.get(o+1,i+1);(s===4||s===0)&&r++}return r*M.N2};g.getPenaltyN3=function(t){let e=t.size,r=0,o=0,i=0;for(let s=0;s<e;s++){o=i=0;for(let u=0;u<e;u++)o=o<<1&2047|t.get(s,u),u>=10&&(o===1488||o===93)&&r++,i=i<<1&2047|t.get(u,s),u>=10&&(i===1488||i===93)&&r++}return r*M.N3};g.getPenaltyN4=function(t){let e=0,r=t.data.length;for(let i=0;i<r;i++)e+=t.data[i];return Math.abs(Math.ceil(e*100/r/5)-10)*M.N4};function me(n,t,e){switch(n){case g.Patterns.PATTERN000:return(t+e)%2===0;case g.Patterns.PATTERN001:return t%2===0;case g.Patterns.PATTERN010:return e%3===0;case g.Patterns.PATTERN011:return(t+e)%3===0;case g.Patterns.PATTERN100:return(Math.floor(t/2)+Math.floor(e/3))%2===0;case g.Patterns.PATTERN101:return t*e%2+t*e%3===0;case g.Patterns.PATTERN110:return(t*e%2+t*e%3)%2===0;case g.Patterns.PATTERN111:return(t*e%3+(t+e)%2)%2===0;default:throw new Error("bad maskPattern:"+n)}}g.applyMask=function(t,e){let r=e.size;for(let o=0;o<r;o++)for(let i=0;i<r;i++)e.isReserved(i,o)||e.xor(i,o,me(t,i,o))};g.getBestMask=function(t,e){let r=Object.keys(g.Patterns).length,o=0,i=1/0;for(let s=0;s<r;s++){e(s),g.applyMask(s,t);let u=g.getPenaltyN1(t)+g.getPenaltyN2(t)+g.getPenaltyN3(t)+g.getPenaltyN4(t);g.applyMask(s,t),u<i&&(i=u,o=s)}return o}});var it=d(ot=>{var A=Y(),G=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],Q=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];ot.getBlocksCount=function(t,e){switch(e){case A.L:return G[(t-1)*4+0];case A.M:return G[(t-1)*4+1];case A.Q:return G[(t-1)*4+2];case A.H:return G[(t-1)*4+3];default:return}};ot.getTotalCodewordsCount=function(t,e){switch(e){case A.L:return Q[(t-1)*4+0];case A.M:return Q[(t-1)*4+1];case A.Q:return Q[(t-1)*4+2];case A.H:return Q[(t-1)*4+3];default:return}}});var xt=d(j=>{var F=new Uint8Array(512),O=new Uint8Array(256);(function(){let t=1;for(let e=0;e<255;e++)F[e]=t,O[t]=e,t<<=1,t&256&&(t^=285);for(let e=255;e<512;e++)F[e]=F[e-255]})();j.log=function(t){if(t<1)throw new Error("log("+t+")");return O[t]};j.exp=function(t){return F[t]};j.mul=function(t,e){return t===0||e===0?0:F[O[t]+O[e]]}});var Ut=d(k=>{var st=xt();k.mul=function(t,e){let r=new Uint8Array(t.length+e.length-1);for(let o=0;o<t.length;o++)for(let i=0;i<e.length;i++)r[o+i]^=st.mul(t[o],e[i]);return r};k.mod=function(t,e){let r=new Uint8Array(t);for(;r.length-e.length>=0;){let o=r[0];for(let s=0;s<e.length;s++)r[s]^=st.mul(e[s],o);let i=0;for(;i<r.length&&r[i]===0;)i++;r=r.slice(i)}return r};k.generateECPolynomial=function(t){let e=new Uint8Array([1]);for(let r=0;r<t;r++)e=k.mul(e,new Uint8Array([1,st.exp(r)]));return e}});var Ft=d((pn,Dt)=>{var qt=Ut();function ut(n){this.genPoly=void 0,this.degree=n,this.degree&&this.initialize(this.degree)}ut.prototype.initialize=function(t){this.degree=t,this.genPoly=qt.generateECPolynomial(this.degree)};ut.prototype.encode=function(t){if(!this.genPoly)throw new Error("Encoder not initialized");let e=new Uint8Array(t.length+this.degree);e.set(t);let r=qt.mod(e,this.genPoly),o=this.degree-r.length;if(o>0){let i=new Uint8Array(this.degree);return i.set(r,o),i}return r};Dt.exports=ut});var ct=d(kt=>{kt.isValid=function(t){return!isNaN(t)&&t>=1&&t<=40}});var at=d(y=>{var Vt="[0-9]+",ye="[A-Z $%*+\\-./:]+",V="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";V=V.replace(/u/g,"\\u");var Be="(?:(?![A-Z0-9 $%*+\\-./:]|"+V+`)(?:.|[\r
]))+`;y.KANJI=new RegExp(V,"g");y.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g");y.BYTE=new RegExp(Be,"g");y.NUMERIC=new RegExp(Vt,"g");y.ALPHANUMERIC=new RegExp(ye,"g");var Ae=new RegExp("^"+V+"$"),Ne=new RegExp("^"+Vt+"$"),Te=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");y.testKanji=function(t){return Ae.test(t)};y.testNumeric=function(t){return Ne.test(t)};y.testAlphanumeric=function(t){return Te.test(t)}});var N=d(h=>{var Ie=ct(),lt=at();h.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]};h.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]};h.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]};h.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]};h.MIXED={bit:-1};h.getCharCountIndicator=function(t,e){if(!t.ccBits)throw new Error("Invalid mode: "+t);if(!Ie.isValid(e))throw new Error("Invalid version: "+e);return e>=1&&e<10?t.ccBits[0]:e<27?t.ccBits[1]:t.ccBits[2]};h.getBestModeForData=function(t){return lt.testNumeric(t)?h.NUMERIC:lt.testAlphanumeric(t)?h.ALPHANUMERIC:lt.testKanji(t)?h.KANJI:h.BYTE};h.toString=function(t){if(t&&t.id)return t.id;throw new Error("Invalid mode")};h.isValid=function(t){return t&&t.bit&&t.ccBits};function Me(n){if(typeof n!="string")throw new Error("Param is not a string");switch(n.toLowerCase()){case"numeric":return h.NUMERIC;case"alphanumeric":return h.ALPHANUMERIC;case"kanji":return h.KANJI;case"byte":return h.BYTE;default:throw new Error("Unknown mode: "+n)}}h.from=function(t,e){if(h.isValid(t))return t;try{return Me(t)}catch{return e}}});var Yt=d(b=>{var $=B(),be=it(),Ht=Y(),T=N(),ft=ct(),zt=7973,Kt=$.getBCHDigit(zt);function Pe(n,t,e){for(let r=1;r<=40;r++)if(t<=b.getCapacity(r,e,n))return r}function Jt(n,t){return T.getCharCountIndicator(n,t)+4}function Se(n,t){let e=0;return n.forEach(function(r){let o=Jt(r.mode,t);e+=o+r.getBitsLength()}),e}function Re(n,t){for(let e=1;e<=40;e++)if(Se(n,e)<=b.getCapacity(e,t,T.MIXED))return e}b.from=function(t,e){return ft.isValid(t)?parseInt(t,10):e};b.getCapacity=function(t,e,r){if(!ft.isValid(t))throw new Error("Invalid QR Code version");typeof r>"u"&&(r=T.BYTE);let o=$.getSymbolTotalCodewords(t),i=be.getTotalCodewordsCount(t,e),s=(o-i)*8;if(r===T.MIXED)return s;let u=s-Jt(r,t);switch(r){case T.NUMERIC:return Math.floor(u/10*3);case T.ALPHANUMERIC:return Math.floor(u/11*2);case T.KANJI:return Math.floor(u/13);case T.BYTE:default:return Math.floor(u/8)}};b.getBestVersionForData=function(t,e){let r,o=Ht.from(e,Ht.M);if(Array.isArray(t)){if(t.length>1)return Re(t,o);if(t.length===0)return 1;r=t[0]}else r=t;return Pe(r.mode,r.getLength(),o)};b.getEncodedBits=function(t){if(!ft.isValid(t)||t<7)throw new Error("Invalid QR Code version");let e=t<<12;for(;$.getBCHDigit(e)-Kt>=0;)e^=zt<<$.getBCHDigit(e)-Kt;return t<<12|e}});var Ot=d(Qt=>{var gt=B(),Gt=1335,Le=21522,vt=gt.getBCHDigit(Gt);Qt.getEncodedBits=function(t,e){let r=t.bit<<3|e,o=r<<10;for(;gt.getBCHDigit(o)-vt>=0;)o^=Gt<<gt.getBCHDigit(o)-vt;return(r<<10|o)^Le}});var $t=d((Bn,jt)=>{var _e=N();function L(n){this.mode=_e.NUMERIC,this.data=n.toString()}L.getBitsLength=function(t){return 10*Math.floor(t/3)+(t%3?t%3*3+1:0)};L.prototype.getLength=function(){return this.data.length};L.prototype.getBitsLength=function(){return L.getBitsLength(this.data.length)};L.prototype.write=function(t){let e,r,o;for(e=0;e+3<=this.data.length;e+=3)r=this.data.substr(e,3),o=parseInt(r,10),t.put(o,10);let i=this.data.length-e;i>0&&(r=this.data.substr(e),o=parseInt(r,10),t.put(o,i*3+1))};jt.exports=L});var Xt=d((An,Zt)=>{var xe=N(),dt=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function _(n){this.mode=xe.ALPHANUMERIC,this.data=n}_.getBitsLength=function(t){return 11*Math.floor(t/2)+6*(t%2)};_.prototype.getLength=function(){return this.data.length};_.prototype.getBitsLength=function(){return _.getBitsLength(this.data.length)};_.prototype.write=function(t){let e;for(e=0;e+2<=this.data.length;e+=2){let r=dt.indexOf(this.data[e])*45;r+=dt.indexOf(this.data[e+1]),t.put(r,11)}this.data.length%2&&t.put(dt.indexOf(this.data[e]),6)};Zt.exports=_});var te=d((Nn,Wt)=>{var Ue=N();function x(n){this.mode=Ue.BYTE,typeof n=="string"?this.data=new TextEncoder().encode(n):this.data=new Uint8Array(n)}x.getBitsLength=function(t){return t*8};x.prototype.getLength=function(){return this.data.length};x.prototype.getBitsLength=function(){return x.getBitsLength(this.data.length)};x.prototype.write=function(n){for(let t=0,e=this.data.length;t<e;t++)n.put(this.data[t],8)};Wt.exports=x});var ne=d((Tn,ee)=>{var qe=N(),De=B();function U(n){this.mode=qe.KANJI,this.data=n}U.getBitsLength=function(t){return t*13};U.prototype.getLength=function(){return this.data.length};U.prototype.getBitsLength=function(){return U.getBitsLength(this.data.length)};U.prototype.write=function(n){let t;for(t=0;t<this.data.length;t++){let e=De.toSJIS(this.data[t]);if(e>=33088&&e<=40956)e-=33088;else if(e>=57408&&e<=60351)e-=49472;else throw new Error("Invalid SJIS character: "+this.data[t]+`
Make sure your charset is UTF-8`);e=(e>>>8&255)*192+(e&255),n.put(e,13)}};ee.exports=U});var re=d((In,ht)=>{"use strict";var H={single_source_shortest_paths:function(n,t,e){var r={},o={};o[t]=0;var i=H.PriorityQueue.make();i.push(t,0);for(var s,u,c,a,f,E,p,J,P;!i.empty();){s=i.pop(),u=s.value,a=s.cost,f=n[u]||{};for(c in f)f.hasOwnProperty(c)&&(E=f[c],p=a+E,J=o[c],P=typeof o[c]>"u",(P||J>p)&&(o[c]=p,i.push(c,p),r[c]=u))}if(typeof e<"u"&&typeof o[e]>"u"){var S=["Could not find a path from ",t," to ",e,"."].join("");throw new Error(S)}return r},extract_shortest_path_from_predecessor_list:function(n,t){for(var e=[],r=t,o;r;)e.push(r),o=n[r],r=n[r];return e.reverse(),e},find_path:function(n,t,e){var r=H.single_source_shortest_paths(n,t,e);return H.extract_shortest_path_from_predecessor_list(r,e)},PriorityQueue:{make:function(n){var t=H.PriorityQueue,e={},r;n=n||{};for(r in t)t.hasOwnProperty(r)&&(e[r]=t[r]);return e.queue=[],e.sorter=n.sorter||t.default_sorter,e},default_sorter:function(n,t){return n.cost-t.cost},push:function(n,t){var e={value:n,cost:t};this.queue.push(e),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};typeof ht<"u"&&(ht.exports=H)});var fe=d(q=>{var l=N(),se=$t(),ue=Xt(),ce=te(),ae=ne(),K=at(),Z=B(),Fe=re();function oe(n){return unescape(encodeURIComponent(n)).length}function z(n,t,e){let r=[],o;for(;(o=n.exec(e))!==null;)r.push({data:o[0],index:o.index,mode:t,length:o[0].length});return r}function le(n){let t=z(K.NUMERIC,l.NUMERIC,n),e=z(K.ALPHANUMERIC,l.ALPHANUMERIC,n),r,o;return Z.isKanjiModeEnabled()?(r=z(K.BYTE,l.BYTE,n),o=z(K.KANJI,l.KANJI,n)):(r=z(K.BYTE_KANJI,l.BYTE,n),o=[]),t.concat(e,r,o).sort(function(s,u){return s.index-u.index}).map(function(s){return{data:s.data,mode:s.mode,length:s.length}})}function pt(n,t){switch(t){case l.NUMERIC:return se.getBitsLength(n);case l.ALPHANUMERIC:return ue.getBitsLength(n);case l.KANJI:return ae.getBitsLength(n);case l.BYTE:return ce.getBitsLength(n)}}function ke(n){return n.reduce(function(t,e){let r=t.length-1>=0?t[t.length-1]:null;return r&&r.mode===e.mode?(t[t.length-1].data+=e.data,t):(t.push(e),t)},[])}function Ve(n){let t=[];for(let e=0;e<n.length;e++){let r=n[e];switch(r.mode){case l.NUMERIC:t.push([r,{data:r.data,mode:l.ALPHANUMERIC,length:r.length},{data:r.data,mode:l.BYTE,length:r.length}]);break;case l.ALPHANUMERIC:t.push([r,{data:r.data,mode:l.BYTE,length:r.length}]);break;case l.KANJI:t.push([r,{data:r.data,mode:l.BYTE,length:oe(r.data)}]);break;case l.BYTE:t.push([{data:r.data,mode:l.BYTE,length:oe(r.data)}])}}return t}function He(n,t){let e={},r={start:{}},o=["start"];for(let i=0;i<n.length;i++){let s=n[i],u=[];for(let c=0;c<s.length;c++){let a=s[c],f=""+i+c;u.push(f),e[f]={node:a,lastCount:0},r[f]={};for(let E=0;E<o.length;E++){let p=o[E];e[p]&&e[p].node.mode===a.mode?(r[p][f]=pt(e[p].lastCount+a.length,a.mode)-pt(e[p].lastCount,a.mode),e[p].lastCount+=a.length):(e[p]&&(e[p].lastCount=a.length),r[p][f]=pt(a.length,a.mode)+4+l.getCharCountIndicator(a.mode,t))}}o=u}for(let i=0;i<o.length;i++)r[o[i]].end=0;return{map:r,table:e}}function ie(n,t){let e,r=l.getBestModeForData(n);if(e=l.from(t,r),e!==l.BYTE&&e.bit<r.bit)throw new Error('"'+n+'" cannot be encoded with mode '+l.toString(e)+`.
 Suggested mode is: `+l.toString(r));switch(e===l.KANJI&&!Z.isKanjiModeEnabled()&&(e=l.BYTE),e){case l.NUMERIC:return new se(n);case l.ALPHANUMERIC:return new ue(n);case l.KANJI:return new ae(n);case l.BYTE:return new ce(n)}}q.fromArray=function(t){return t.reduce(function(e,r){return typeof r=="string"?e.push(ie(r,null)):r.data&&e.push(ie(r.data,r.mode)),e},[])};q.fromString=function(t,e){let r=le(t,Z.isKanjiModeEnabled()),o=Ve(r),i=He(o,e),s=Fe.find_path(i.map,"start","end"),u=[];for(let c=1;c<s.length-1;c++)u.push(i.table[s[c]].node);return q.fromArray(ke(u))};q.rawSplit=function(t){return q.fromArray(le(t,Z.isKanjiModeEnabled()))}});var de=d(ge=>{var W=B(),wt=Y(),Ke=It(),ze=bt(),Je=Pt(),Ye=Lt(),mt=_t(),yt=it(),ve=Ft(),X=Yt(),Ge=Ot(),Qe=N(),Et=fe();function Oe(n,t){let e=n.size,r=Ye.getPositions(t);for(let o=0;o<r.length;o++){let i=r[o][0],s=r[o][1];for(let u=-1;u<=7;u++)if(!(i+u<=-1||e<=i+u))for(let c=-1;c<=7;c++)s+c<=-1||e<=s+c||(u>=0&&u<=6&&(c===0||c===6)||c>=0&&c<=6&&(u===0||u===6)||u>=2&&u<=4&&c>=2&&c<=4?n.set(i+u,s+c,!0,!0):n.set(i+u,s+c,!1,!0))}}function je(n){let t=n.size;for(let e=8;e<t-8;e++){let r=e%2===0;n.set(e,6,r,!0),n.set(6,e,r,!0)}}function $e(n,t){let e=Je.getPositions(t);for(let r=0;r<e.length;r++){let o=e[r][0],i=e[r][1];for(let s=-2;s<=2;s++)for(let u=-2;u<=2;u++)s===-2||s===2||u===-2||u===2||s===0&&u===0?n.set(o+s,i+u,!0,!0):n.set(o+s,i+u,!1,!0)}}function Ze(n,t){let e=n.size,r=X.getEncodedBits(t),o,i,s;for(let u=0;u<18;u++)o=Math.floor(u/3),i=u%3+e-8-3,s=(r>>u&1)===1,n.set(o,i,s,!0),n.set(i,o,s,!0)}function Ct(n,t,e){let r=n.size,o=Ge.getEncodedBits(t,e),i,s;for(i=0;i<15;i++)s=(o>>i&1)===1,i<6?n.set(i,8,s,!0):i<8?n.set(i+1,8,s,!0):n.set(r-15+i,8,s,!0),i<8?n.set(8,r-i-1,s,!0):i<9?n.set(8,15-i-1+1,s,!0):n.set(8,15-i-1,s,!0);n.set(r-8,8,1,!0)}function Xe(n,t){let e=n.size,r=-1,o=e-1,i=7,s=0;for(let u=e-1;u>0;u-=2)for(u===6&&u--;;){for(let c=0;c<2;c++)if(!n.isReserved(o,u-c)){let a=!1;s<t.length&&(a=(t[s]>>>i&1)===1),n.set(o,u-c,a),i--,i===-1&&(s++,i=7)}if(o+=r,o<0||e<=o){o-=r,r=-r;break}}}function We(n,t,e){let r=new Ke;e.forEach(function(c){r.put(c.mode.bit,4),r.put(c.getLength(),Qe.getCharCountIndicator(c.mode,n)),c.write(r)});let o=W.getSymbolTotalCodewords(n),i=yt.getTotalCodewordsCount(n,t),s=(o-i)*8;for(r.getLengthInBits()+4<=s&&r.put(0,4);r.getLengthInBits()%8!==0;)r.putBit(0);let u=(s-r.getLengthInBits())/8;for(let c=0;c<u;c++)r.put(c%2?17:236,8);return tn(r,n,t)}function tn(n,t,e){let r=W.getSymbolTotalCodewords(t),o=yt.getTotalCodewordsCount(t,e),i=r-o,s=yt.getBlocksCount(t,e),u=r%s,c=s-u,a=Math.floor(r/s),f=Math.floor(i/s),E=f+1,p=a-f,J=new ve(p),P=0,S=new Array(s),Bt=new Array(s),tt=0,he=new Uint8Array(n.buffer);for(let R=0;R<s;R++){let nt=R<c?f:E;S[R]=he.slice(P,P+nt),Bt[R]=J.encode(S[R]),P+=nt,tt=Math.max(tt,nt)}let et=new Uint8Array(r),At=0,C,m;for(C=0;C<tt;C++)for(m=0;m<s;m++)C<S[m].length&&(et[At++]=S[m][C]);for(C=0;C<p;C++)for(m=0;m<s;m++)et[At++]=Bt[m][C];return et}function en(n,t,e,r){let o;if(Array.isArray(n))o=Et.fromArray(n);else if(typeof n=="string"){let a=t;if(!a){let f=Et.rawSplit(n);a=X.getBestVersionForData(f,e)}o=Et.fromString(n,a||40)}else throw new Error("Invalid data");let i=X.getBestVersionForData(o,e);if(!i)throw new Error("The amount of data is too big to be stored in a QR Code");if(!t)t=i;else if(t<i)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+i+`.
`);let s=We(t,e,o),u=W.getSymbolSize(t),c=new ze(u);return Oe(c,t),je(c),$e(c,t),Ct(c,e,0),t>=7&&Ze(c,t),Xe(c,s),isNaN(r)&&(r=mt.getBestMask(c,Ct.bind(null,c,e))),mt.applyMask(r,c),Ct(c,e,r),{modules:c,version:t,errorCorrectionLevel:e,maskPattern:r,segments:o}}ge.create=function(t,e){if(typeof t>"u"||t==="")throw new Error("No input text");let r=wt.M,o,i;return typeof e<"u"&&(r=wt.from(e.errorCorrectionLevel,wt.M),o=X.from(e.version),i=mt.from(e.maskPattern),e.toSJISFunc&&W.setToSJISFunction(e.toSJISFunc)),en(t,o,r,i)}});var nn=de();window.generateCbtQrSvg=function(n,t){t===void 0&&(t=2);var e=String(n||"").trim();if(!e)return"";try{for(var r=nn.create(e,{errorCorrectionLevel:"M"}),o=r.modules.size,i=r.modules.data,s=o+t*2,u=[],c=0;c<o;c++)for(var a=0;a<o;)if(i[c*o+a]){for(var f=a;a<o&&i[c*o+a];)a++;u.push("M"+(f+t)+","+(c+t)+"h"+(a-f)+"v1h-"+(a-f)+"z")}else a++;return'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+s+" "+s+'" shape-rendering="crispEdges" role="img" aria-label="QR Code Link CBT" class="kp-qr-svg"><rect width="'+s+'" height="'+s+'" fill="#ffffff"/><path d="'+u.join("")+'" fill="#000000"/></svg>'}catch(E){return console.error("Gagal membuat QR Code:",E),""}};})();

        /* =========================================================================
           1. KONFIGURASI UJIAN, AKUN GURU & PENYIMPANAN DATA
           ========================================================================= */
        const DEFAULT_EXAM_CONFIG = {
            schoolName: "SMP Negeri Satap 5 Rumbia",
            title: "Penilaian Tengah Semester",
            subject: "Multi Mata Pelajaran",
            durationMinutes: 15,
            token: "UJIAN2026",
            cbtUrl: ""
        };

        const DEFAULT_TEACHERS = [
            { id: "guru-ipa", name: "Guru IPA", subject: "IPA", pin: "1111" },
            { id: "guru-mtk", name: "Guru Matematika", subject: "Matematika", pin: "2222" },
            { id: "guru-bind", name: "Guru Bahasa Indonesia", subject: "Bahasa Indonesia", pin: "3333" }
        ];

        let examConfig = { ...DEFAULT_EXAM_CONFIG };

        const STORAGE_KEYS = {
            ADMIN_PIN: "cbt_anbk_admin_pin_v1",
            TEACHERS: "cbt_anbk_teachers_v1",
            EXAM_CONFIG: "cbt_anbk_exam_config_v1",
            ROMBELS: "cbt_anbk_managed_rombels_v1",
            STUDENTS: "cbt_anbk_registered_students_v2",
            QUESTIONS: "cbt_anbk_questions_v5",
            RESULTS: "cbt_anbk_results_v1",
            SESSION: "cbt_anbk_active_session_v1",
            PROCTORS: "cbt_anbk_proctors_v1",
            ADMDOCS: "cbt_anbk_admdocs_v1"
        };

        /* ===== SUPABASE START ===== */
        const SB_URL = "https://odjlystznfuincznkgrq.supabase.co";
        const SB_KEY = "sb_publishable_-3ymhFW3N6XfDDQzU7XNfw_y2n9QE9D";
        const SB_AUTH_STORAGE_KEY = "cbt_sb_auth_v1";
        const SB_AKUN_DOMAIN = "@smpn5rumbia.local";   // nama pengguna "guru.ipa" = akun guru.ipa@smpn5rumbia.local
        const SB_ARRAYS = {
            [STORAGE_KEYS.TEACHERS]: { t: "teachers", pk: "id", ord: true, row: o => ({ id: o.id, name: o.name, subject: o.subject, data: o }) },
            [STORAGE_KEYS.STUDENTS]: { t: "students", pk: "nisn", ord: false, row: o => ({ nisn: o.nisn, name: o.name, rombel: o.className || "", data: o }) },
            [STORAGE_KEYS.QUESTIONS]: { t: "questions", pk: "id", ord: true, row: o => ({ id: o.id, teacher_id: o.teacherId, subject: o.subject, rombel: o.rombel, type: o.type, data: o }) },
            [STORAGE_KEYS.RESULTS]: { t: "results", pk: "id", ord: false, row: o => ({ id: o.id, nisn: o.nisn, subject: o.subject, score: o.score, data: o }) }
        };
        const SB_SETTINGS = [STORAGE_KEYS.EXAM_CONFIG, STORAGE_KEYS.ROMBELS, STORAGE_KEYS.PROCTORS, STORAGE_KEYS.ADMDOCS];
        const sbSeen = {};
        const sbTimers = {};
        let sbQueue = Promise.resolve();
        let sbAuthState = (function () {
            try {
                const raw = sessionStorage.getItem(SB_AUTH_STORAGE_KEY);
                return raw ? JSON.parse(raw) : null;
            } catch (e) { return null; }
        })();
        let sbRefreshPromise = null;

        function sbHasAuthSession() {
            return !!(sbAuthState && sbAuthState.access_token);
        }

        // Siapa yang sedang login: { peran: "admin"|"guru"|"proktor", ref, nama_pengguna } dari server.
        function sbMe() { return (sbAuthState && sbAuthState.me) || null; }

        function sbSaveAuthState(data, me) {
            if (!data || !data.access_token) return;
            const expiresIn = Number(data.expires_in) || 3600;
            sbAuthState = {
                access_token: data.access_token,
                refresh_token: data.refresh_token || (sbAuthState ? sbAuthState.refresh_token : ""),
                expires_at: Date.now() + (expiresIn * 1000),
                me: me || (sbAuthState ? sbAuthState.me : null)
            };
            try { sessionStorage.setItem(SB_AUTH_STORAGE_KEY, JSON.stringify(sbAuthState)); } catch (e) {}
        }

        function sbAuthLogout() {
            const token = sbAuthState && sbAuthState.access_token;
            sbAuthState = null;
            try { sessionStorage.removeItem(SB_AUTH_STORAGE_KEY); } catch (e) {}
            if (token) {
                fetch(SB_URL + "/auth/v1/logout", {
                    method: "POST",
                    keepalive: true,
                    headers: { apikey: SB_KEY, Authorization: "Bearer " + token }
                }).catch(() => {});
            }
        }

        function sbAuthHeaders(extra = {}) {
            const h = { apikey: SB_KEY, ...extra };
            if (sbAuthState && sbAuthState.access_token) {
                h.Authorization = "Bearer " + sbAuthState.access_token;
            } else if (String(SB_KEY).startsWith("eyJ")) {
                h.Authorization = "Bearer " + SB_KEY;
            }
            return h;
        }

        function sbAuthPesan(status, data) {
            if (status === 429) return "Terlalu banyak percobaan masuk. Tunggu beberapa menit, lalu coba lagi.";
            if (status >= 500) return "Server login sedang bermasalah. Coba lagi sebentar lagi.";
            const kode = String((data && (data.error_code || data.error || data.msg || data.message)) || "");
            if (status === 400 || /credential|grant/i.test(kode)) return "Nama pengguna atau kata sandi salah.";
            return "Login ditolak server (" + status + " " + kode + ").";
        }

        async function sbAuthToken(username, password) {
            const u = String(username || "").trim().toLowerCase().replace(/\s+/g, "");
            let r;
            try {
                r = await fetch(SB_URL + "/auth/v1/token?grant_type=password", {
                    method: "POST",
                    headers: { apikey: SB_KEY, "Content-Type": "application/json" },
                    body: JSON.stringify({ email: u.includes("@") ? u : u + SB_AKUN_DOMAIN, password: String(password || "") })
                });
            } catch (e) { throw new Error("Server tidak terjangkau. Periksa koneksi internet, lalu coba lagi."); }
            const data = await r.json().catch(() => ({}));
            if (!r.ok || !data.access_token) throw new Error(sbAuthPesan(r.status, data));
            return data;
        }

        async function sbAuthLogin(username, password) {
            const data = await sbAuthToken(username, password);
            sbAuthState = null;
            sbSaveAuthState(data);
            return data;
        }

        // Ganti kata sandi sendiri lewat layanan login resmi. Kata sandi lama diperiksa server lebih dulu.
        async function sbGantiSandiSendiri(lama, baru) {
            const me = sbMe();
            if (!me) throw new Error("Sesi login berakhir. Masuk ulang.");
            const data = await sbAuthToken(me.nama_pengguna, lama).catch(e => {
                throw new Error(/salah/.test(e.message) ? "Kata sandi saat ini tidak sesuai." : e.message);
            });
            sbSaveAuthState(data);
            const r = await fetch(SB_URL + "/auth/v1/user", {
                method: "PUT",
                headers: sbAuthHeaders({ "Content-Type": "application/json" }),
                body: JSON.stringify({ password: baru })
            }).catch(() => { throw new Error("Server tidak terjangkau. Coba lagi."); });
            if (!r.ok) {
                const d = await r.json().catch(() => ({}));
                const kode = String(d.error_code || d.msg || r.status);
                throw new Error(/same_password/.test(kode) ? "Kata sandi baru harus berbeda dari yang lama."
                    : /weak/.test(kode) ? "Kata sandi terlalu mudah ditebak. Gunakan yang lebih panjang."
                    : "Kata sandi belum dapat diganti (" + kode + ").");
            }
        }

        async function sbRefreshAuthToken() {
            if (!sbAuthState || !sbAuthState.refresh_token) return false;
            if (sbRefreshPromise) return sbRefreshPromise;
            sbRefreshPromise = (async () => {
                try {
                    const r = await fetch(SB_URL + "/auth/v1/token?grant_type=refresh_token", {
                        method: "POST",
                        headers: { apikey: SB_KEY, "Content-Type": "application/json" },
                        body: JSON.stringify({ refresh_token: sbAuthState.refresh_token })
                    });
                    const data = await r.json().catch(() => ({}));
                    if (!r.ok || !data.access_token) return false;
                    sbSaveAuthState(data);
                    return true;
                } catch (e) {
                    return false;
                } finally {
                    sbRefreshPromise = null;
                }
            })();
            return sbRefreshPromise;
        }

        async function sbEnsureFreshToken() {
            if (!sbAuthState || !sbAuthState.access_token) return;
            if (sbAuthState.expires_at && Date.now() > sbAuthState.expires_at - 60000) {
                await sbRefreshAuthToken();
            }
        }

        async function sbReq(path, opts = {}) {
            // Mapel aktif dicatat sebelum menunggu apa pun, supaya data tidak pernah terkirim atas nama mapel lain.
            const me0 = sbMe(), mapelAktif = me0 && me0.peran === "guru" && me0.utama && me0.ref !== me0.utama ? { "x-mapel": me0.ref } : {};
            await sbEnsureFreshToken();
            const doFetch = () => fetch(SB_URL + "/rest/v1/" + path, {
                ...opts,
                headers: sbAuthHeaders({ "Content-Type": "application/json", ...mapelAktif, ...(opts.headers || {}) })
            });
            let r = await doFetch();
            if (r.status === 401 && sbAuthState) {
                let refreshed = false;
                if (sbAuthState.refresh_token) {
                    refreshed = await sbRefreshAuthToken();
                    if (refreshed) r = await doFetch();
                }
                if (r.status === 401) {
                    sbAuthState = null;
                    try { sessionStorage.removeItem(SB_AUTH_STORAGE_KEY); } catch (e) {}
                    const method = String((opts && opts.method) || "GET").toUpperCase();
                    if (method === "GET") r = await doFetch();
                }
            }
            try { const d = Date.parse(r.headers.get("Date") || ""); if (isFinite(d)) window.__srvOffset = d - Date.now(); } catch (e) {}
            if (!r.ok) throw new Error(r.status + " " + (await r.text()));
            const txt = await r.text();
            return txt ? JSON.parse(txt) : null;
        }

        async function sbPullAll() {
            try {
                for (const [key, cfg] of Object.entries(SB_ARRAYS)) {
                    let all = [];
                    for (let from = 0; ; from += 1000) {
                        const rows = await sbReq(`${cfg.t}?select=data&order=${cfg.pk}.asc&limit=1000&offset=${from}`);
                        all = all.concat(rows || []);
                        if (!rows || rows.length < 1000) break;
                    }
                    let objs = all.map(r => r.data).filter(o => o && o[cfg.pk]);
                    if (cfg.ord) objs.sort((a, b) => (a._o || 0) - (b._o || 0));
                    sbSeen[key] = {};
                    if (objs.length) {
                        objs.forEach(o => { sbSeen[key][o[cfg.pk]] = JSON.stringify(o); });
                    }
                    localStorage.setItem(key, JSON.stringify(objs));
                }
                const st = (await sbReq("app_settings?select=key,value&key=in.(" + SB_SETTINGS.join(",") + ")")) || [];
                const remote = {};
                st.forEach(r => { if (r.value && typeof r.value.v === "string") remote[r.key] = r.value.v; });
                SB_SETTINGS.forEach(key => {
                    if (key in remote) localStorage.setItem(key, remote[key]);
                    else localStorage.removeItem(key);
                });
                const me = sbMe();
                if (me && me.peran === "guru") {
                    const nilai = await sbRpc("matabe_nilai_ambil");
                    localStorage.setItem("cbt_anbk_gradebook_v1", JSON.stringify(nilai ? { [me.ref]: nilai } : {}));
                }
                window.__sbLastError = "";
                window.__sbPullOk = true;
                return true;
            } catch (e) {
                console.error("Supabase pull gagal:", e);
                window.__sbLastError = (e && e.message) ? e.message : String(e);
                window.__sbPullOk = false;
                return false;
            }
        }

        /* ---------- MODE SISWA: data ujian hanya lewat fungsi server (tanpa kunci jawaban) ---------- */
        const SB_RAHASIA = [STORAGE_KEYS.ADMIN_PIN, STORAGE_KEYS.TEACHERS, STORAGE_KEYS.STUDENTS, STORAGE_KEYS.QUESTIONS, STORAGE_KEYS.RESULTS,
            STORAGE_KEYS.PROCTORS, STORAGE_KEYS.ROMBELS, STORAGE_KEYS.ADMDOCS, "cbt_anbk_gradebook_v1"];
        let publicInfo = null;

        async function sbRpc(name, args) {
            const ctl = new AbortController();
            const timer = setTimeout(() => ctl.abort(), 20000);
            try {
                return await sbReq("rpc/" + name, { method: "POST", body: JSON.stringify(args || {}), signal: ctl.signal });
            } finally { clearTimeout(timer); }
        }

        // Bersihkan soal, kunci, peserta, nilai, dan password yang mungkin tertinggal di perangkat ini.
        function sbPurgeLocal() {
            SB_RAHASIA.forEach(k => { try { localStorage.removeItem(k); } catch (e) {} });
        }

        async function sbLoadPublic() {
            try {
                publicInfo = await sbRpc("matabe_publik");
                window.__sbLastError = "";
                window.__sbPullOk = false;
                return true;
            } catch (e) {
                console.error("Informasi ujian gagal dimuat:", e);
                window.__sbLastError = (e && e.message) ? e.message : String(e);
                return false;
            }
        }

        function applyPublicInfo() {
            const info = publicInfo || {};
            examConfig = { ...DEFAULT_EXAM_CONFIG, ...(info.config || {}), token: "" };
            if (info.config) safeStorageSetLocal(STORAGE_KEYS.EXAM_CONFIG, JSON.stringify(info.config));
            teachers = []; proctors = [];
            questions = []; registeredStudents = []; examResults = []; managedRombels = [];
            applyExamConfigToUI();
            const nSoal = document.getElementById("examCountInfo"), banner = document.getElementById("registeredInfoBanner"), nSiswa = document.getElementById("registeredCountLabel");
            if (nSoal) nSoal.textContent = (info.jumlah_soal || 0) + " Butir Soal";
            if (banner) banner.classList.toggle("hidden", !info.jumlah_peserta);
            if (nSiswa) nSiswa.textContent = info.jumlah_peserta || 0;
        }

        // Login staf: server memeriksa kata sandi dan menentukan peran; data baru diunduh setelah itu.
        async function sbStaffLogin(username, password) {
            await sbAuthLogin(username, password);
            let me;
            try { me = await sbRpc("matabe_saya"); }
            catch (e) { sbStaffReset(); throw new Error("Data akun tidak dapat dimuat. Coba lagi."); }
            if (!me) {
                sbStaffReset();
                throw new Error("Akun ini belum terhubung ke guru atau proktor. Hubungi admin.");
            }
            me.utama = me.ref;
            sbAuthState.me = me;
            try { sessionStorage.setItem(SB_AUTH_STORAGE_KEY, JSON.stringify(sbAuthState)); } catch (e) {}
            if (!(await sbLoadStaff())) {
                const msg = window.__sbLastError || "data tidak dapat dimuat";
                sbStaffReset();
                throw new Error("Data tidak dapat dimuat (" + msg + "). Coba lagi.");
            }
            return me;
        }

        /* Guru dengan beberapa mapel: pindah mapel tanpa login ulang. Halaman dimuat ulang supaya data mapel lama tidak tersisa. */
        async function sbGantiMapel(ref) {
            const me = sbMe(), lama = me && me.ref;
            if (!me || me.peran !== "guru" || ref === lama || !(me.mapel || []).some(m => m.ref === ref)) return;
            openDialog({ title: "Membuka Mapel", message: "Mohon tunggu…" });
            if (!(await sbFlush())) { openDialog({ title: "Belum Bisa Pindah Mapel", message: "Sebagian perubahan belum tersimpan ke server. Periksa koneksi internet, lalu coba lagi." }); return; }
            const kini = sbMe(); if (!kini || kini.ref !== lama) return;
            const guru = activeTeacher; activeTeacher = null; kini.ref = ref;
            let cek = null; try { cek = await sbRpc("matabe_saya"); } catch (e) { console.error("Pindah mapel gagal:", e); }
            if (!sbAuthState) { location.reload(); return; }
            if (!cek || cek.aktif !== ref) { kini.ref = lama; activeTeacher = guru; openDialog({ title: "Belum Bisa Pindah Mapel", message: cek ? "Mapel ini tidak lagi terhubung ke akun Anda. Keluar, lalu masuk ulang." : "Server tidak terjangkau. Coba lagi." }); return; }
            kini.mapel = cek.mapel; sessionStorage.setItem(SB_AUTH_STORAGE_KEY, JSON.stringify(sbAuthState));
            sbPurgeLocal(); if (window.GradebookSync) GradebookSync.drop();
            location.reload();
        }

        // Unduh data sesuai peran. Proktor hanya menerima data ruangnya.
        async function sbLoadStaff() {
            const me = sbMe();
            if (!me) return false;
            if (me.peran === "proktor") {
                try { await Proktor.load(); return true; }
                catch (e) { window.__sbLastError = (e && e.message) || String(e); return false; }
            }
            if (!(await sbPullAll())) return false;
            loadAdminData();
            return true;
        }

        function openStaffPortal(tab) {
            const me = sbMe();
            if (!me) return false;
            if (me.peran === "admin") { enterAdminPortal(tab || "teachers"); return true; }
            if (me.peran === "proktor") { enterProktorPortal(Proktor.data()); return true; }
            const t = teachers.find(x => x.id === me.ref);
            if (!t) return false;
            enterTeacherPortal(t, tab || "bank");
            return true;
        }
        function sbStaffReset() {
            Object.keys(sbPending).forEach(k => { clearTimeout(sbTimers[k]); delete sbPending[k]; });
            sbFailed.clear();
            sbAuthLogout();
            sbPurgeLocal();
            window.__sbPullOk = false;
            applyPublicInfo();
        }

        const sbPending = {};
        const sbFailed = new Set();
        // Kirim semua perubahan yang masih menunggu. Mengembalikan true bila semuanya tersimpan.
        async function sbFlush() {
            const nilaiOk = window.GradebookSync ? await GradebookSync.flush() : true;
            Object.keys(sbPending).forEach(key => {
                clearTimeout(sbTimers[key]);
                const value = sbPending[key];
                delete sbPending[key];
                sbEnqueue(key, value);
            });
            await sbQueue;
            return nilaiOk && sbFailed.size === 0;
        }
        function sbEnqueue(key, value) {
            sbQueue = sbQueue.then(() => sbPush(key, value)).then(() => { sbFailed.delete(key); })
                .catch(e => { sbFailed.add(key); console.error("Supabase push gagal:", e); });
        }

        function sbSchedulePush(key, value) {
            clearTimeout(sbTimers[key]);
            sbPending[key] = value;
            const delay = key === STORAGE_KEYS.RESULTS ? 0 : 500;
            sbTimers[key] = setTimeout(() => {
                delete sbPending[key];
                sbEnqueue(key, value);
            }, delay);
        }

        async function sbPush(key, value) {
            const isAuthed = sbHasAuthSession();
            if (SB_SETTINGS.includes(key)) {
                if (!isAuthed) return;
                await sbReq("app_settings?on_conflict=key", {
                    method: "POST",
                    headers: { Prefer: "resolution=merge-duplicates" },
                    body: JSON.stringify({ key, value: { v: value } })
                });
                return;
            }
            const cfg = SB_ARRAYS[key];
            if (!cfg) return;
            if (!isAuthed) throw new Error("Sesi login server berakhir. Login ulang agar perubahan tersimpan.");
            let arr;
            try { arr = JSON.parse(value); } catch (e) { return; }
            if (!Array.isArray(arr)) return;
            const seen = sbSeen[key] || (sbSeen[key] = {});
            const now = {};
            const rows = [];
            const guruSaja = key === STORAGE_KEYS.TEACHERS && (sbMe() || {}).peran === "guru";
            arr.forEach((o, i) => {
                if (!o || !o[cfg.pk]) return;
                // Guru hanya memegang datanya sendiri, jadi urutan dari server dipertahankan.
                const urut = guruSaja && isFinite(Number(o._o)) ? Number(o._o) : i;
                const stored = cfg.ord ? { ...o, _o: urut } : o;
                const js = JSON.stringify(stored);
                now[o[cfg.pk]] = js;
                if (seen[o[cfg.pk]] !== js) rows.push(cfg.row(stored));
            });
            const preferHeader = "resolution=merge-duplicates";
            for (let i = 0; i < rows.length; i += 50) {
                await sbReq(`${cfg.t}?on_conflict=${cfg.pk}`, {
                    method: "POST",
                    headers: { Prefer: preferHeader },
                    body: JSON.stringify(rows.slice(i, i + 50))
                });
            }
            if (isAuthed) {
                const gone = Object.keys(seen).filter(id => !(id in now));
                for (let i = 0; i < gone.length; i += 50) {
                    const list = gone.slice(i, i + 50).map(x => '"' + String(x).replace(/"/g, "") + '"').join(",");
                    await sbReq(`${cfg.t}?${cfg.pk}=in.(${list})`, { method: "DELETE" });
                }
            }
            sbSeen[key] = now;
        }

        function safeStorageSet(key, value) {
            const ok = safeStorageSetLocal(key, value);
            if (SB_ARRAYS[key] || SB_SETTINGS.includes(key)) sbSchedulePush(key, value);
            return ok;
        }
        /* ===== SUPABASE END ===== */

        function safeStorageGet(key) {
            try {
                return localStorage.getItem(key);
            } catch (e) {
                return null;
            }
        }

        function safeStorageSetLocal(key, value) {
            try {
                localStorage.setItem(key, value);
                return true;
            } catch (e) {
                return false;
            }
        }

        /* =========================================================================
           2. BANK SOAL UJIAN BAWAAN (DENGAN MATA PELAJARAN & TARGET ROMBEL)
           ========================================================================= */
        const QUESTION_TYPES = {
            PG: {
                label: "Pilihan Ganda",
                badge: "bg-blue-50 border-blue-200 text-blue-800",
                border: "border-l-blue-600",
                studentHint: "Pilih satu jawaban yang paling tepat.",
                formHint: "Soal dengan 4 pilihan jawaban (A, B, C, D) dan satu kunci jawaban."
            },
            PGK: {
                label: "PG Kompleks",
                badge: "bg-indigo-50 border-indigo-200 text-indigo-800",
                border: "border-l-indigo-500",
                studentHint: "Pilih SEMUA jawaban yang benar (jawaban bisa lebih dari satu).",
                formHint: "Pilihan ganda kompleks (seperti TKA): ada 4 pilihan dan minimal 2 di antaranya benar. Siswa memilih semua jawaban yang benar. Nilai penuh hanya jika semua pilihan benar dan tidak ada yang salah."
            },
            BS: {
                label: "Benar / Salah",
                badge: "bg-teal-50 border-teal-200 text-teal-800",
                border: "border-l-teal-500",
                studentHint: "Tentukan apakah pernyataan berikut Benar atau Salah.",
                formHint: "Soal berupa pernyataan. Siswa hanya memilih Benar atau Salah."
            },
            JODOH: {
                label: "Menjodohkan",
                badge: "bg-purple-50 border-purple-200 text-purple-800",
                border: "border-l-purple-500",
                studentHint: "Pasangkan setiap pernyataan di kiri dengan pilihan yang sesuai di kanan (pilih hurufnya).",
                formHint: "Isi pasangan yang benar dan tambahkan jawaban pengecoh bila perlu. Urutan pilihan kanan akan diacak otomatis untuk siswa."
            },
            ISIAN: {
                label: "Isian Singkat",
                badge: "bg-cyan-50 border-cyan-200 text-cyan-800",
                border: "border-l-cyan-500",
                studentHint: "Ketik jawaban singkat Anda (angka, kata, atau istilah) pada kolom di bawah.",
                formHint: "Soal isian singkat (seperti TKA). Siswa mengetik jawaban singkat dan dinilai otomatis. Anda dapat mengisi beberapa jawaban yang diterima (variasi penulisan)."
            },
            ESSAY: {
                label: "Essay / Uraian",
                badge: "bg-amber-50 border-amber-200 text-amber-800",
                border: "border-l-amber-500",
                studentHint: "Tuliskan jawaban Anda dengan uraian yang jelas pada kolom di bawah.",
                formHint: "Soal uraian. Siswa mengetik jawaban bebas. Jawaban essay dinilai manual oleh guru dan tidak masuk skor otomatis."
            }
        };
        let draftPairs = [{ left: "", right: "" }, { left: "", right: "" }];
        let draftDistractors = [];

        // Soal contoh bawaan dikosongkan: bank soal hanya berisi soal yang diinput guru/admin.
        const DEFAULT_QUESTIONS = [];
        // Teks soal contoh lama, hanya dipakai untuk membersihkan target rombel VIII-A/VIII-B pada data lama.
        const LEGACY_DEMO_QUESTION_TEXTS = [
            "Perubahan wujud zat padat langsung menjadi gas tanpa melalui fase cair terlebih dahulu disebut ...",
            "Hasil dari 3/4 + 1/2 adalah ..."
        ];

        /* =========================================================================
           3. STATE & LOGIKA UTAMA CBT (3 LEVEL LOGIN + PEMISAH MAPEL & ROMBEL)
           ========================================================================= */
        let teachers = [];
        let proctors = [];
        let activeTeacher = null;
        let teacherRombelFilter = "ALL";
        let teacherLevelFilter = "ALL";

        function getRombelGradeLevel(rombel) {
            const r = normalizeRombelValue(rombel);
            if (!r) return "";
            const m = r.match(/^(IX|VIII|VII|9|8|7)(?:[^A-Z0-9]|$)/);
            if (!m) return "";
            if (m[1] === "7") return "VII";
            if (m[1] === "8") return "VIII";
            if (m[1] === "9") return "IX";
            return m[1];
        }

        function getGradeBadgeStyle(level) {
            if (level === "VII") return { label: "Kelas VII", cls: "bg-sky-50 border-sky-200 text-sky-800" };
            if (level === "VIII") return { label: "Kelas VIII", cls: "bg-violet-50 border-violet-200 text-violet-800" };
            if (level === "IX") return { label: "Kelas IX", cls: "bg-rose-50 border-rose-200 text-rose-800" };
            return { label: "Semua Tingkat", cls: "bg-slate-100 border-slate-200 text-slate-700" };
        }
        let managedRombels = [];
        let registeredStudents = [];
        let questions = [];
        let studentExamQuestions = [];
        let activeExamSubjectTab = "ALL";
        let pendingVerifiedStudent = null;
        let pendingExamTeacher = null;
        let activeExamTeacher = null;
        let teacherDraftRombels = [];
        let examResults = [];
        let examStartedAt = 0;
        let examEndAt = 0;
        let examFinished = false;
        let activeTeacherTab = "bank";
        const resultFilters = { t: { rombel: "ALL" }, a: { rombel: "ALL", subject: "ALL" } };
        let student = { nisn: "", name: "", className: "", birthPlace: "", birthDate: "" };
        let currentIndex = 0;
        let userAnswers = {};
        let doubtfulSet = {};
        let currentFontSize = "base";
        let remainingSeconds = DEFAULT_EXAM_CONFIG.durationMinutes * 60;
        let timerInterval = null;

        function openDialog({ title = "Informasi", message = "", showCancel = false, confirmText = "OK", onConfirm = null }) {
            const modal = document.getElementById("dialogModal");
            const titleEl = document.getElementById("dialogTitle");
            const msgEl = document.getElementById("dialogMessage");
            const cancelBtn = document.getElementById("dialogCancelBtn");
            const confirmBtn = document.getElementById("dialogConfirmBtn");

            if (!modal || !titleEl || !msgEl || !cancelBtn || !confirmBtn) return;

            titleEl.textContent = title;
            msgEl.textContent = message;
            confirmBtn.textContent = confirmText;

            if (showCancel) {
                cancelBtn.classList.remove("hidden");
            } else {
                cancelBtn.classList.add("hidden");
            }

            confirmBtn.onclick = function () {
                closeDialog();
                if (typeof onConfirm === "function") {
                    onConfirm();
                }
            };

            modal.classList.remove("hidden");
            modal.classList.add("flex");
        }

        function closeDialog() {
            const modal = document.getElementById("dialogModal");
            if (!modal) return;
            modal.classList.add("hidden");
            modal.classList.remove("flex");
        }


        /* ---------- TOKEN PER MAPEL ---------- */
        function normalizeToken(val) {
            return String(val || "").trim().replace(/\s+/g, "").toUpperCase();
        }

        function isTokenTaken(token, exceptId) {
            const t = normalizeToken(token);
            return teachers.some(x => x.id !== exceptId && normalizeToken(x.token) === t);
        }

        function generateExamToken(subject, exceptId) {
            const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
            const prefix = String(subject || "UJI").replace(/[^A-Za-z]/g, "").toUpperCase().slice(0, 3) || "UJI";
            for (let attempt = 0; attempt < 50; attempt++) {
                let suffix = "";
                for (let i = 0; i < 4; i++) suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
                const candidate = prefix + suffix;
                if (!isTokenTaken(candidate, exceptId)) return candidate;
            }
            return prefix + Date.now().toString(36).toUpperCase().slice(-5);
        }

        function ensureTeacherDefaults() {
            let changed = false;
            teachers.forEach(t => {
                if (!t.token || isTokenTaken(t.token, t.id)) {
                    t.token = generateExamToken(t.subject, t.id);
                    changed = true;
                } else if (t.token !== normalizeToken(t.token)) {
                    t.token = normalizeToken(t.token);
                    changed = true;
                }
                if (!Array.isArray(t.allowedRombels)) { t.allowedRombels = []; changed = true; }
                if (typeof t.active !== "boolean") { t.active = true; changed = true; }
                if (!t.durationMinutes) { t.durationMinutes = examConfig.durationMinutes; changed = true; }
            });
            if (changed) safeStorageSet(STORAGE_KEYS.TEACHERS, JSON.stringify(teachers));
        }

        /* ---------- ID UNIK, PEMILIK SOAL, SESI UJIAN ---------- */
        function newEntityId(prefix) {
            return prefix + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
        }

        // Perbaikan bug: soal contoh bawaan dulu bertarget "VIII-A"/"VIII-B" sehingga rombel itu
        // selalu muncul lagi di daftar rombel. Data lama yang sudah tersimpan dikembalikan ke "Semua Rombel".
        function cleanupDemoQuestionRombels() {
            const demoTexts = new Set(LEGACY_DEMO_QUESTION_TEXTS.map(t => String(t).trim()));
            let changed = false;
            questions.forEach(q => {
                const r = normalizeRombelValue(q.rombel);
                if ((r === "VIII-A" || r === "VIII-B") && demoTexts.has(String(q.question || "").trim())) {
                    q.rombel = "";
                    changed = true;
                }
            });
            if (changed) safeStorageSet(STORAGE_KEYS.QUESTIONS, JSON.stringify(questions));
            return changed;
        }

        function migrateQuestions() {
            let changed = false;
            questions.forEach(q => {
                if (!q.id) { q.id = newEntityId("q"); changed = true; }
                const ownerExists = q.teacherId && teachers.some(t => t.id === q.teacherId);
                if (!ownerExists) {
                    const subj = normalizeSubjectName(q.subject);
                    const owner = teachers.find(t => normalizeSubjectName(t.subject) === subj);
                    if (owner && q.teacherId !== owner.id) { q.teacherId = owner.id; changed = true; }
                }
            });
            if (changed) safeStorageSet(STORAGE_KEYS.QUESTIONS, JSON.stringify(questions));
            return changed;
        }

        function answersByNumber() {
            const out = {};
            studentExamQuestions.forEach((entry, idx) => { if (userAnswers[idx]) out[idx + 1] = userAnswers[idx]; });
            return out;
        }
        function doubtsByNumber() {
            const out = {};
            studentExamQuestions.forEach((entry, idx) => { if (doubtfulSet[idx]) out[idx + 1] = true; });
            return out;
        }

        function writeExamSession(submitting) {
            safeStorageSetLocal(STORAGE_KEYS.SESSION, JSON.stringify({
                v: 2,
                sesi: examSessionId,
                answers: answersByNumber(),
                doubts: doubtsByNumber(),
                cur: currentIndex,
                violations: ExamGuard.count(),
                violationLog: ExamGuard.log(),
                kumpul: !!submitting,
                auto: ExamGuard.wasAuto()
            }));
        }

        function saveExamSession() {
            if (examFinished || !examSessionId || studentExamQuestions.length === 0 || ExamGuard.isLocked()) return;
            writeExamSession(false);
            ExamGuard.sync();
        }

        function clearExamSession() {
            try { localStorage.removeItem(STORAGE_KEYS.SESSION); } catch (e) { /* diabaikan */ }
        }

        function fillExamHeader() {
            const rombelDisp = normalizeRombelValue(student.className) || "-";
            document.getElementById("headerStudentName").textContent = student.name;
            document.getElementById("headerStudentClass").textContent = `NISN: ${student.nisn} • Rombel: ${rombelDisp}`;
            document.getElementById("mobileStudentName").textContent = `${student.name} (${student.nisn})`;
            document.getElementById("mobileStudentClass").textContent = `Rombel: ${rombelDisp}`;
            document.getElementById("examActiveStudentRombelLabel").textContent = rombelDisp;
            document.getElementById("examHeaderSubject").textContent = normalizeSubjectName(activeExamTeacher.subject);
        }

        async function tryResumeExamSession() {
            let session = null;
            try {
                const raw = safeStorageGet(STORAGE_KEYS.SESSION);
                session = raw ? JSON.parse(raw) : null;
            } catch (e) { session = null; }
            if (!session) return;
            if (session.v !== 2 || !session.sesi) { clearExamSession(); return; }

            let p;
            try {
                const claim = await ExamGuard.claim();
                if (!claim.ok) { openDialog({ title: "Sesi Ujian Sedang Aktif", message: claim.message }); return; }
                p = await sbRpc("matabe_lanjut", { p_sesi: session.sesi, p_tab: ExamGuard.tabId });
            } catch (e) {
                openDialog({
                    title: "Koneksi Terputus",
                    message: "Ujian Anda belum dapat dilanjutkan karena server tidak terjangkau. Jawaban tetap tersimpan di perangkat ini. Periksa koneksi internet, lalu coba lagi.",
                    confirmText: "Coba Lagi",
                    onConfirm: tryResumeExamSession
                });
                return;
            }
            if (!p.ok) {
                if (p.hasil) { clearExamSession(); openDialog({ title: "Ujian Sudah Dikumpulkan", message: "Jawaban Anda sudah diterima server. Hasilnya akan diinformasikan oleh guru mapel." }); return; }
                if (p.hilang) { clearExamSession(); openDialog({ title: "Sesi Ujian Tidak Ditemukan", message: "Ujian ini sudah dilanjutkan di perangkat lain atau diulang oleh guru. Masukkan NISN dan token untuk melanjutkan." }); return; }
                openDialog({ title: p.judul || "Sesi Ujian", message: p.pesan || "Sesi ujian tidak dapat dilanjutkan." });
                return;
            }

            openExamPayload(p, session);
            if (session.kumpul || Date.now() >= examEndAt) {
                finishExam(!!session.auto);
                if (!session.kumpul) openDialog({
                    title: "Waktu Ujian Habis",
                    message: "Waktu ujian berakhir saat halaman tertutup. Jawaban terakhir Anda dikumpulkan otomatis."
                });
                return;
            }
            showView("viewExam");
            renderQuestion(Math.min(Math.max(Number(session.cur) || 0, 0), studentExamQuestions.length - 1));
            startTimer();
            ExamGuard.begin({ reload: true }) ? null : openDialog({
                title: "Ujian Dilanjutkan",
                message: "Sesi ujian sebelumnya dipulihkan. Jawaban Anda tersimpan dan waktu tetap berjalan sesuai jadwal."
            });
        }

        // Pasang soal dari server. Soal tidak memuat kunci jawaban dan ID aslinya disembunyikan.
        function openExamPayload(p, local) {
            examSessionId = p.sesi;
            setExamClock(p);
            examStartedAt = Number(p.mulai) - examClockOffset;
            activeExamTeacher = p.guru;
            student = {
                nisn: p.siswa.nisn, name: p.siswa.name || "", className: p.siswa.className || "",
                birthPlace: p.siswa.birthPlace || "-", birthDate: p.siswa.birthDate || "-"
            };
            studentExamQuestions = (p.soal || []).map((q, i) => ({
                q: { ...q, pairs: (q.kiri || []).map(left => ({ left, right: "" })) },
                bankIdx: i
            }));
            const answers = { ...(p.jawaban || {}), ...((local && local.answers) || {}) };
            const doubts = { ...(p.ragu || {}), ...((local && local.doubts) || {}) };
            userAnswers = {};
            doubtfulSet = {};
            studentExamQuestions.forEach((entry, idx) => {
                if (answers[idx + 1]) userAnswers[idx] = answers[idx + 1];
                if (doubts[idx + 1]) doubtfulSet[idx] = true;
            });
            const srvV = Number(p.pelanggaran) || 0, locV = Number(local && local.violations) || 0;
            ExamGuard.load(Math.max(srvV, locV), locV > srvV ? local.violationLog : p.log);
            examFinished = false;
            activeExamSubjectTab = "ALL";
            fillExamHeader();
        }

        // Batas waktu mengikuti jam server, bukan jam perangkat siswa.
        let examSessionId = "";
        let examClockOffset = 0;
        function setExamClock(p) {
            if (!p || !p.sekarang || !p.selesai) return;
            examClockOffset = Number(p.sekarang) - Date.now();
            examEndAt = Number(p.selesai) - examClockOffset;
        }



        function normalizeSubjectName(subj) {
            const cleaned = String(subj || "").trim().replace(/\s+/g, " ");
            return cleaned || "Umum";
        }

        function normalizeRombelValue(val) {
            const cleaned = String(val || "").trim().replace(/\s+/g, " ");
            if (!cleaned) return "";
            const lower = cleaned.toLowerCase();
            if (lower === "semua" || lower === "semua rombel" || lower === "semua kelas" || lower === "all") {
                return "";
            }
            return cleaned.toUpperCase();
        }

        function getKnownRombels() {
            const set = new Set();
            managedRombels.forEach(r => {
                const norm = normalizeRombelValue(r);
                if (norm) set.add(norm);
            });
            registeredStudents.forEach(s => {
                const r = normalizeRombelValue(s.className);
                if (r) set.add(r);
            });
            questions.forEach(q => {
                const r = normalizeRombelValue(q.rombel);
                if (r) set.add(r);
            });
            return Array.from(set).sort();
        }

        function syncRombelSuggestions() {
            const list = getKnownRombels();
            const sel = document.getElementById("inputQuestionRombel");
            if (sel) {
                const cur = sel.value;
                sel.innerHTML = '<option value="">— Pilih rombel / kelas —</option>' + list.map(r => `<option value="${escapeHtml(r)}">${escapeHtml(r)}</option>`).join("");
                sel.value = cur;
            }
            const tabBadge = document.getElementById("tabRombelCountBadge");
            if (tabBadge) tabBadge.textContent = list.length;
        }

        function getQuestionsForStudentRombel(studentRombel, teacher) {
            const targetRombel = normalizeRombelValue(studentRombel);
            const targetTeacherId = teacher ? teacher.id : "";
            return questions
                .map((q, bankIdx) => ({ q: normalizeQuestionRecord(q), bankIdx }))
                .filter(({ q }) => !targetTeacherId || q.teacherId === targetTeacherId)
                .filter(({ q }) => {
                    const qRombel = normalizeRombelValue(q.rombel);
                    if (!qRombel) return true;
                    return targetRombel && qRombel === targetRombel;
                });
        }

        function getUniqueSubjects(sourceList = questions) {
            const set = new Set();
            sourceList.forEach(entry => {
                const subj = entry && entry.q ? entry.q.subject : entry.subject;
                set.add(normalizeSubjectName(subj));
            });
            return Array.from(set);
        }

        function seededOrder(n, seedStr) {
            let h = 7;
            const seed = String(seedStr || "");
            for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
            const rnd = () => { h = (h * 1664525 + 1013904223) >>> 0; return h / 4294967296; };
            const idx = Array.from({ length: n }, (_, i) => i);
            for (let i = n - 1; i > 0; i--) {
                const j = Math.floor(rnd() * (i + 1));
                [idx[i], idx[j]] = [idx[j], idx[i]];
            }
            if (n > 1 && idx.every((v, i) => v === i)) idx.push(idx.shift());
            return idx;
        }

        // Urutan kolom kanan (pasangan benar + pengecoh, diacak tetap per soal) + kunci huruf untuk tiap pernyataan kiri
        function getMatchingLayout(q) {
            // Soal di sisi siswa: pilihan sudah diacak server, pasangan benarnya tidak dikirim.
            if (Array.isArray(q.kanan)) return { order: q.kanan.map((_, i) => i), keyLetters: [], rightPool: q.kanan };
            const nPairs = q.pairs.length;
            const distractors = Array.isArray(q.distractors) ? q.distractors : [];
            const rightPool = [
                ...q.pairs.map(p => p.right),
                ...distractors
            ];
            const totalRight = rightPool.length;
            const order = seededOrder(totalRight, q.id || q.question);
            const keyLetters = new Array(nPairs);
            order.forEach((orig, pos) => {
                if (orig < nPairs) {
                    keyLetters[orig] = String.fromCharCode(65 + pos);
                }
            });
            return { order, keyLetters, rightPool };
        }

        // ----- PG Kompleks & Isian Singkat -----
        function parseMultiKey(val) {
            const src = Array.isArray(val) ? val.join("") : String(val || "");
            const found = new Set(src.toUpperCase().match(/[A-D]/g) || []);
            return ["A", "B", "C", "D"].filter(l => found.has(l));
        }

        function parseFillAnswers(val) {
            const src = Array.isArray(val) ? val.join("|") : String(val || "");
            const seen = new Set();
            return src.split(/\||\r?\n/).map(x => x.trim().replace(/\s+/g, " ")).filter(x => {
                if (!x) return false;
                const k = x.toLowerCase();
                if (seen.has(k)) return false;
                seen.add(k);
                return true;
            });
        }

        function normalizeFillText(v) {
            return String(v == null ? "" : v).replace(/[\u2018\u2019\u02BC\u02BB\u02B9`\u00B4]/g, "'").normalize("NFKC").trim().toLowerCase().replace(/\s+/g, " ").replace(/[.\s]+$/, "");
        }

        function fillNumber(v) {
            const t = normalizeFillText(v).replace(/\s/g, "");
            if (!/^[-+]?(\d+([.,]\d+)?|[.,]\d+)$/.test(t)) return null;
            return parseFloat(t.replace(",", "."));
        }

        function isFillCorrect(chosen, key) {
            const c = normalizeFillText(chosen);
            if (!c) return false;
            const cn = fillNumber(chosen);
            return parseFillAnswers(key).some(k => {
                if (normalizeFillText(k) === c) return true;
                const kn = fillNumber(k);
                return cn !== null && kn !== null && Math.abs(cn - kn) < 1e-9;
            });
        }

        function isChosenCorrect(type, chosen, key) {
            if (!chosen) return false;
            if (type === "ISIAN") return isFillCorrect(chosen, key);
            if (type === "PGK") {
                const a = parseMultiKey(chosen), b = parseMultiKey(key);
                return b.length > 0 && a.length === b.length && a.every((l, i) => l === b[i]);
            }
            return String(chosen) === String(key);
        }

        function isKeyLetter(q, letter) {
            return q.type === "PGK" ? parseMultiKey(q.answer).includes(letter) : q.answer === letter;
        }

        function getAnswerKey(q) {
            return q.type === "JODOH" ? getMatchingLayout(q).keyLetters.join("|") : q.answer;
        }

        function evaluateAnswer(q, ans) {
            if (!ans) return "empty";
            if (q.type === "ESSAY") return "essay";
            if (q.type === "JODOH") {
                const key = getMatchingLayout(q).keyLetters;
                const got = String(ans).split("|");
                return key.length > 0 && key.every((k, i) => got[i] === k) ? "correct" : "wrong";
            }
            return isChosenCorrect(q.type, ans, q.answer) ? "correct" : "wrong";
        }

        function isValidQuestion(q) {
            if (!q || !q.question) return false;
            if (q.type === "JODOH") return q.pairs.length >= 1 && q.pairs.length + (q.distractors || []).length >= 2;
            if (q.type === "BS" || q.type === "ESSAY") return true;
            if (q.type === "ISIAN") return parseFillAnswers(q.answer).length > 0;
            if (q.type === "PGK" && parseMultiKey(q.answer).length < 2) return false;
            return !!(q.options.A && q.options.B && q.options.C && q.options.D);
        }

        function normalizeWeight(v) {
            if (v === undefined || v === null || String(v).trim() === "") return 1;
            const w = parseFloat(String(v).replace(",", "."));
            return isFinite(w) && w >= 0 ? Math.round(w * 100) / 100 : 1;
        }

        function normalizeQuestionRecord(q) {
            const optImgs = q.optionImages || {};
            const rawType = String(q.type || q.tipe || "PG").toUpperCase();
            const type = QUESTION_TYPES[rawType] ? rawType : "PG";
            const pairs = Array.isArray(q.pairs)
                ? q.pairs.map(p => ({
                    left: String((p && p.left) || "").trim(),
                    right: String((p && p.right) || "").trim()
                })).filter(p => p.left && p.right).slice(0, 8)
                : [];
            const distractors = Array.isArray(q.distractors)
                ? q.distractors.map(d => String(d || "").trim()).filter(Boolean).slice(0, 8)
                : [];
            const blankImgs = { A: "", B: "", C: "", D: "" };

            let options, optionImages, answer;
            if (type === "BS") {
                options = { A: "Benar", B: "Salah", C: "", D: "" };
                optionImages = blankImgs;
                answer = String(q.answer || "").toUpperCase() === "B" ? "B" : "A";
            } else if (type === "JODOH") {
                options = { A: "", B: "", C: "", D: "" };
                optionImages = blankImgs;
                answer = "";
            } else if (type === "ESSAY") {
                options = { A: "", B: "", C: "", D: "" };
                optionImages = blankImgs;
                answer = String(q.answer || "").trim();
            } else if (type === "ISIAN") {
                options = { A: "", B: "", C: "", D: "" };
                optionImages = blankImgs;
                answer = parseFillAnswers(q.answer).join("|");
            } else {
                options = {
                    A: String((q.options && q.options.A) || "").trim(),
                    B: String((q.options && q.options.B) || "").trim(),
                    C: String((q.options && q.options.C) || "").trim(),
                    D: String((q.options && q.options.D) || "").trim()
                };
                optionImages = {
                    A: String(optImgs.A || "").trim(),
                    B: String(optImgs.B || "").trim(),
                    C: String(optImgs.C || "").trim(),
                    D: String(optImgs.D || "").trim()
                };
                answer = type === "PGK"
                    ? parseMultiKey(q.answer).join("|")
                    : (["A", "B", "C", "D"].includes(String(q.answer || "").toUpperCase())
                        ? String(q.answer).toUpperCase()
                        : "A");
            }

            return {
                id: String(q.id || "").trim(),
                teacherId: String(q.teacherId || "").trim(),
                subject: normalizeSubjectName(q.subject || q.mapel || examConfig.subject),
                rombel: normalizeRombelValue(q.rombel || q.kelas || q.targetRombel || ""),
                question: String(q.question || "").trim(),
                image: String(q.image || "").trim(),
                type,
                pairs: type === "JODOH" ? pairs : [],
                distractors: type === "JODOH" ? distractors : [],
                options,
                optionImages,
                answer,
                weight: normalizeWeight(q.weight !== undefined ? q.weight : q.bobot)
            };
        }

        function loadAdminData() {
            try {
                const savedTeachers = safeStorageGet(STORAGE_KEYS.TEACHERS);
                teachers = savedTeachers ? JSON.parse(savedTeachers) : JSON.parse(JSON.stringify(DEFAULT_TEACHERS));

                const savedConfig = safeStorageGet(STORAGE_KEYS.EXAM_CONFIG);
                examConfig = savedConfig
                    ? { ...DEFAULT_EXAM_CONFIG, ...JSON.parse(savedConfig) }
                    : { ...DEFAULT_EXAM_CONFIG };

                try { const sp = safeStorageGet(STORAGE_KEYS.PROCTORS); proctors = sp ? JSON.parse(sp) : []; } catch (e) { proctors = []; }

                const savedRombels = safeStorageGet(STORAGE_KEYS.ROMBELS);
                managedRombels = savedRombels
                    ? JSON.parse(savedRombels).map(normalizeRombelValue).filter(Boolean)
                    : [];

                const savedStudents = safeStorageGet(STORAGE_KEYS.STUDENTS);
                registeredStudents = savedStudents ? JSON.parse(savedStudents) : [];

                const savedResults = safeStorageGet(STORAGE_KEYS.RESULTS);
                examResults = savedResults ? JSON.parse(savedResults) : [];

                const savedQuestions = safeStorageGet(STORAGE_KEYS.QUESTIONS);
                questions = savedQuestions
                    ? JSON.parse(savedQuestions).map(normalizeQuestionRecord)
                    : JSON.parse(JSON.stringify(DEFAULT_QUESTIONS));
            } catch (e) {
                teachers = JSON.parse(JSON.stringify(DEFAULT_TEACHERS));
                examConfig = { ...DEFAULT_EXAM_CONFIG };
                managedRombels = [];
                registeredStudents = [];
                examResults = [];
                questions = JSON.parse(JSON.stringify(DEFAULT_QUESTIONS));
            }
            if (examConfig.schoolName === "SMP NEGERI NUSANTARA") examConfig.schoolName = DEFAULT_EXAM_CONFIG.schoolName;
            ensureTeacherDefaults();
            migrateQuestions();
            cleanupDemoQuestionRombels();
            applyExamConfigToUI();
            updateRegisteredBanner();
            syncQuestionCountUI();
            syncRombelSuggestions();
        }

        function renderStartSubjectChips() {
            const container = document.getElementById("startSubjectChips");
            if (!container) return;
            const subjects = getUniqueSubjects(questions);
            if (subjects.length === 0) {
                container.innerHTML = "";
                return;
            }
            container.innerHTML = subjects.map(subj => {
                const count = questions.filter(q => normalizeSubjectName(q.subject) === subj).length;
                return `<span class="px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20 text-[11px] font-semibold text-blue-100">${escapeHtml(subj)} (${count})</span>`;
            }).join("");
        }

        function applyExamConfigToUI() {
            document.getElementById("portalSchoolName").textContent = examConfig.schoolName;
            document.getElementById("examHeaderSchool").textContent = examConfig.schoolName;
            document.getElementById("resultSchoolName").textContent = examConfig.schoolName;

            document.getElementById("examTitleSchool").textContent = "di " + examConfig.schoolName;
            document.title = "MAPPATABE' - Manajemen Perangkat Pembelajaran dan Asesmen Berbasis Elektronik " + examConfig.schoolName;
            document.getElementById("examHeaderTitle").textContent = examConfig.title;

            document.getElementById("examSubjectDisplay").textContent = "Mata Pelajaran: " + examConfig.subject;
            document.getElementById("examHeaderSubject").textContent = examConfig.subject;

            document.getElementById("examDurationInfo").textContent = "Sesuai Mapel";
            renderStartSubjectChips();
        }

        function saveTeachersToStorage() {
            safeStorageSet(STORAGE_KEYS.TEACHERS, JSON.stringify(teachers));
            renderTeachersTable();
        }

        function saveRegisteredStudents() {
            safeStorageSet(STORAGE_KEYS.STUDENTS, JSON.stringify(registeredStudents));
            updateRegisteredBanner();
            renderRegisteredStudentsTable();
            syncRombelSuggestions();
        }

        function saveQuestionsToStorage() {
            questions.forEach(q => { if (!q.id) q.id = newEntityId("q"); });
            const saved = safeStorageSet(STORAGE_KEYS.QUESTIONS, JSON.stringify(questions));
            if (!saved) {
                openDialog({
                    title: "Penyimpanan Penuh",
                    message: "Ukuran gambar terlalu besar untuk penyimpanan browser. Hapus beberapa gambar atau gunakan resolusi lebih kecil."
                });
            }
            syncQuestionCountUI();
            syncRombelSuggestions();
            renderStartSubjectChips();
            renderTeacherQuestionsList();
            const adminQPanel = document.getElementById("adminPanel-questions");
            if (adminQPanel && !adminQPanel.classList.contains("hidden")) {
                renderAdminQuestions();
            }
        }

        function syncQuestionCountUI() {
            const info = document.getElementById("examCountInfo");
            if (info) info.textContent = questions.length + " Butir Soal";
            const tabBadge = document.getElementById("tabQuestionCountBadge");
            if (tabBadge) tabBadge.textContent = questions.length;
        }

        function updateRegisteredBanner() {
            const banner = document.getElementById("registeredInfoBanner");
            const countLabel = document.getElementById("registeredCountLabel");
            const tabBadge = document.getElementById("tabStudentCountBadge");
            if (tabBadge) tabBadge.textContent = registeredStudents.length;
            if (registeredStudents.length > 0) {
                banner.classList.remove("hidden");
                countLabel.textContent = registeredStudents.length;
            } else {
                banner.classList.add("hidden");
            }
        }

        window.addEventListener("beforeunload", function (e) {
            // Staf: ingatkan bila masih ada perubahan yang belum tersimpan ke server.
            if (Object.keys(sbPending).length || sbFailed.size || (window.GradebookSync && GradebookSync.pending())) {
                e.preventDefault();
                e.returnValue = "";
                return;
            }
            const examView = document.getElementById("viewExam");
            if ((!examFinished || examSubmitting) && examSessionId && examView && !examView.classList.contains("hidden")) {
                e.preventDefault();
                e.returnValue = "";
            }
        });

        // Pasang nama sekolah dari cache browser seketika (tanpa menunggu database), agar tidak ada kilatan teks lain
        (function applyCachedSchoolName() {
            try {
                const cached = safeStorageGet(STORAGE_KEYS.EXAM_CONFIG);
                if (!cached) return;
                examConfig = { ...DEFAULT_EXAM_CONFIG, ...JSON.parse(cached) };
                if (examConfig.schoolName === "SMP NEGERI NUSANTARA") examConfig.schoolName = DEFAULT_EXAM_CONFIG.schoolName;
                applyExamConfigToUI();
            } catch (e) { /* diabaikan: nanti diterapkan lagi setelah data dimuat */ }
        })();

        window.onload = async function() {
            let ok = false, staffOk = false;
            if (sbHasAuthSession()) {
                staffOk = await sbLoadStaff();
                if (staffOk) {
                    if (window.StaffSession && StaffSession.restore()) return;
                    sbStaffReset();
                }
            }
            if (!staffOk && !sbHasAuthSession()) sbPurgeLocal();
            if (window.StaffSession) StaffSession.hideNotice();
            ok = await sbLoadPublic();
            applyPublicInfo();
            try {
                const params = new URLSearchParams(location.search);
                const prefillNisn = (params.get("nisn") || "").trim();
                const nisnEl = document.getElementById("studentNisnInput");
                if (prefillNisn && nisnEl && !nisnEl.value) {
                    nisnEl.value = prefillNisn;
                    const tokenEl = document.getElementById("examTokenInput");
                    if (tokenEl) setTimeout(() => tokenEl.focus(), 80);
                }
            } catch (e) { /* diabaikan */ }
            if (!ok) {
                const detail = window.__sbLastError ? (" Penyebab: " + window.__sbLastError) : "";
                openDialog({
                    title: "Database Tidak Terhubung",
                    message: "Aplikasi tidak dapat terhubung ke server ujian. Periksa koneksi internet, lalu muat ulang halaman." + detail,
                    confirmText: "Muat Ulang",
                    onConfirm: () => location.reload()
                });
                return;
            }
            // Alamat khusus staf: .../guru/ mengarah ke halaman ini dengan #guru
            if (/^#(guru|staf|proktor|admin)$/i.test(location.hash) && !safeStorageGet(STORAGE_KEYS.SESSION)) openStaffLoginModal();
            tryResumeExamSession();
        };

        function showView(viewId) {
            document.body.classList.remove("soal-terbuka");
            ["viewStart", "viewExam", "viewResult", "viewTeacher", "viewAdmin", "viewProktor"].forEach(id => {
                const el = document.getElementById(id);
                if (id === viewId) {
                    el.classList.remove("hidden");
                    el.classList.add("flex");
                } else {
                    el.classList.add("hidden");
                    el.classList.remove("flex");
                }
            });
            window.scrollTo(0, 0);
        }

        function normalizeText(str) {
            return String(str || "").trim().replace(/\s+/g, " ").toLowerCase();
        }

        /* =========================================================================
           4. LOGIN SISWA & PENYARINGAN SOAL SESUAI ROMBEL
           ========================================================================= */
        async function verifyStudentToken(event) {
            event.preventDefault();
            const nisnVal = document.getElementById("studentNisnInput").value.trim();
            const tokenVal = document.getElementById("examTokenInput").value.trim().toUpperCase();
            const btn = document.querySelector("#stepVerifyForm button[type=submit]");
            if (btn && btn.disabled) return;
            if (btn) btn.disabled = true;
            let h;
            try {
                h = await sbRpc("matabe_cek", { p_nisn: nisnVal, p_token: tokenVal });
            } catch (e) {
                openDialog({ title: "Koneksi Terputus", message: "Server ujian tidak terjangkau. Periksa koneksi internet, lalu coba lagi." });
                return;
            } finally { if (btn) btn.disabled = false; }
            if (!h.ok) { openDialog({ title: h.judul, message: h.pesan }); return; }

            pendingVerifiedStudent = h.siswa;
            pendingExamTeacher = { nisn: nisnVal, token: tokenVal };
            document.getElementById("confirmBioSubject").textContent = h.mapel;
            document.getElementById("confirmBioDuration").textContent = h.menit + " Menit • " + h.jumlah + " soal";
            document.getElementById("confirmBioName").textContent = h.siswa.name || "-";
            document.getElementById("confirmBioNisn").textContent = h.siswa.nisn || "-";
            document.getElementById("confirmBioClass").textContent = h.siswa.className || "-";
            document.getElementById("confirmBioBirthPlace").textContent = h.siswa.birthPlace || "-";
            document.getElementById("confirmBioBirthDate").textContent = h.siswa.birthDate || "-";

            document.getElementById("stepVerifyForm").classList.add("hidden");
            document.getElementById("stepBiodataConfirm").classList.remove("hidden");
        }

        function backToStepVerify() {
            pendingVerifiedStudent = null;
            pendingExamTeacher = null;
            document.getElementById("stepBiodataConfirm").classList.add("hidden");
            document.getElementById("stepVerifyForm").classList.remove("hidden");
        }

        let examLaunching = false;

        async function launchVerifiedExam() {
            if (!pendingVerifiedStudent || !pendingExamTeacher || examLaunching) return;
            examLaunching = true;
            ExamGuard.enterFullscreen();
            const gagal = (title, message) => { ExamGuard.exitFullscreen(); openDialog({ title, message }); };
            try {
                const claim = await ExamGuard.claim();
                if (!claim.ok) return gagal("Sesi Ujian Sedang Aktif", claim.message);
                const p = await sbRpc("matabe_mulai", { p_nisn: pendingExamTeacher.nisn, p_token: pendingExamTeacher.token, p_tab: ExamGuard.tabId });
                if (!p.ok) return gagal(p.judul, p.pesan);
                openExamPayload(p, null);
                const lanjutan = Object.keys(userAnswers).length > 0;
                showView("viewExam");
                renderQuestion(Math.min(Math.max((Number(p.posisi) || 1) - 1, 0), studentExamQuestions.length - 1));
                startTimer();
                ExamGuard.begin({});
                if (lanjutan) openDialog({ title: "Ujian Dilanjutkan", message: "Jawaban Anda sebelumnya dipulihkan dari server. Waktu tetap berjalan sejak ujian pertama kali dimulai." });
            } catch (e) {
                console.error(e);
                gagal("Koneksi Terputus", "Ujian belum dapat dimulai karena server tidak terjangkau. Periksa koneksi internet, lalu coba lagi.");
            } finally { examLaunching = false; }
        }



        /* =========================================================================
           5. LOGIN GURU MAPEL & ADMIN
           ========================================================================= */
        function openStaffLoginModal() {
            const modal = document.getElementById("staffLoginModal");
            if (!modal) return;
            document.getElementById("staffPassInput").value = "";
            staffLoginError("");
            modal.classList.remove("hidden");
            modal.classList.add("flex");
            setTimeout(() => document.getElementById("staffUserInput").focus(), 50);
        }

        function staffLoginError(msg) {
            const el = document.getElementById("staffLoginError");
            el.textContent = msg;
            el.classList.toggle("hidden", !msg);
        }

        function closeStaffLoginModal() {
            const modal = document.getElementById("staffLoginModal");
            if (!modal) return;
            modal.classList.add("hidden");
            modal.classList.remove("flex");
        }



        async function verifyStaffLogin(event) {
            event.preventDefault();
            const user = document.getElementById("staffUserInput").value.trim();
            const pass = document.getElementById("staffPassInput").value;
            const btn = document.getElementById("staffLoginBtn");
            if (btn.disabled) return;
            if (!user || !pass) { staffLoginError("Isi nama pengguna dan kata sandi."); return; }
            btn.disabled = true;
            btn.textContent = "Memeriksa…";
            staffLoginError("");
            try {
                await sbStaffLogin(user, pass);
                if (!openStaffPortal()) { sbStaffReset(); throw new Error("Akun ini belum terhubung ke guru atau proktor. Hubungi admin."); }
                document.getElementById("staffPassInput").value = "";
                closeStaffLoginModal();
                if (location.hash) history.replaceState(null, "", location.pathname + location.search);
            } catch (err) {
                staffLoginError(err.message);
            } finally {
                btn.disabled = false;
                btn.textContent = "Masuk";
            }
        }

        function gambarPilihMapel() {
            const me = sbMe() || {}, l = me.mapel || [], main = document.querySelector("#viewTeacher main > div");
            let w = document.getElementById("pilihMapel");
            if (l.length < 2) { if (w) w.remove(); return; }
            if (!w) { w = document.createElement("div"); w.id = "pilihMapel"; w.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:16px"; w.setAttribute("role", "group"); w.setAttribute("aria-label", "Mapel yang dibuka"); main.prepend(w); w.addEventListener("click", e => { const b = e.target.closest("button"); if (b) sbGantiMapel(b.dataset.ref); }); }
            w.innerHTML = '<span style="font-size:14px;font-weight:600;color:#475569">Mapel:</span>' + l.map(m => { const on = m.ref === me.ref; return `<button type="button" data-ref="${escapeHtml(m.ref)}" aria-pressed="${on}" style="min-height:44px;padding:0 16px;border-radius:999px;font-size:15px;font-weight:700;border:1px solid ${on ? "#0f1e3d" : "#94a3b8"};background:${on ? "#0f1e3d" : "#fff"};color:${on ? "#fff" : "#0f172a"}">${escapeHtml(normalizeSubjectName(m.mapel))}</button>`; }).join("");
        }

        function enterTeacherPortal(found, tab) {
            activeTeacher = found;
            teacherRombelFilter = "ALL";
            teacherLevelFilter = "ALL";

            const subj = normalizeSubjectName(activeTeacher.subject);
            document.getElementById("teacherHeaderName").textContent = activeTeacher.name;
            document.getElementById("teacherHeaderSubjectBadge").textContent = "Guru " + subj;
            document.querySelectorAll(".js-guru").forEach(e => { e.textContent = activeTeacher.name; });
            document.getElementById("teacherInfoSubjectLabel").textContent = subj;
            gambarPilihMapel();

            syncRombelSuggestions();
            renderTeacherExamSettings();
            renderTeacherQuestionsList();
            switchTeacherTab(tab || "bank");
            showView("viewTeacher");
            if (window.StaffSession) StaffSession.save({ tab: tab || "bank" });
        }



        function enterAdminPortal(tab) {
            activeTeacher = null;
            populateExamConfigForm();
            renderTeachersTable();
            renderRegisteredStudentsTable();
            renderAdminRombelsTable();
            Akun.refresh();
            switchAdminTab(tab || "teachers");
            showView("viewAdmin");
            if (window.StaffSession) StaffSession.save({ tab: tab || "teachers" });
        }

        async function logoutStaffPortal() {
            const tersimpan = await sbFlush();
            if (!tersimpan && !confirm("Sebagian perubahan belum tersimpan ke server karena koneksi bermasalah. Jika keluar sekarang, perubahan itu hilang. Tetap keluar?")) return;
            activeTeacher = null;
            if (window.Monitor) Monitor.hide();
            if (window.StaffSession) StaffSession.clear();
            sbAuthLogout();
            sbPurgeLocal();
            Object.keys(sbPending).forEach(k => { clearTimeout(sbTimers[k]); delete sbPending[k]; });
            sbFailed.clear();
            if (window.GradebookSync) GradebookSync.drop();
            location.reload();   // buang seluruh data staf dari memori halaman
        }

        /* =========================================================================
           6. PORTAL GURU MAPEL (BANK SOAL MAPELNYA + TARGET ROMBEL)
           ========================================================================= */
        function getActiveTeacherSubject() {
            return activeTeacher ? normalizeSubjectName(activeTeacher.subject) : "Umum";
        }


        /* ---------- PENGATURAN UJIAN MAPEL (GURU) ---------- */
        function renderTeacherExamSettings() {
            if (!activeTeacher) return;
            document.getElementById("teacherSettingSubjectLabel").textContent = getActiveTeacherSubject();
            document.getElementById("teacherTokenInput").value = activeTeacher.token || "";
            document.getElementById("teacherDurationInput").value = activeTeacher.durationMinutes || examConfig.durationMinutes;
            document.getElementById("teacherActiveSelect").value = activeTeacher.active ? "1" : "0";
            teacherDraftRombels = (activeTeacher.allowedRombels || []).map(normalizeRombelValue).filter(Boolean);
            renderTeacherAllowedRombels();
            renderTeacherStatusBadge();
        }

        function renderTeacherStatusBadge() {
            const badge = document.getElementById("teacherExamStatusBadge");
            if (!badge || !activeTeacher) return;
            if (activeTeacher.active) {
                badge.textContent = "Ujian Dibuka";
                badge.className = "text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200";
            } else {
                badge.textContent = "Ujian Ditutup";
                badge.className = "text-xs font-bold px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200";
            }
        }

        function renderTeacherAllowedRombels() {
            const box = document.getElementById("teacherAllowedRombelChips");
            if (!box) return;
            const selected = teacherDraftRombels.map(r => `
                <button type="button" onclick="toggleDraftRombel('${encodeURIComponent(r).replace(/'/g, "%27")}')"
                        class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-emerald-600 text-white hover:bg-emerald-700 transition" title="Klik untuk menghapus">
                    ${escapeHtml(r)} ✕
                </button>`);
            const suggestions = getKnownRombels().filter(r => !teacherDraftRombels.includes(r)).map(r => `
                <button type="button" onclick="toggleDraftRombel('${encodeURIComponent(r).replace(/'/g, "%27")}')"
                        class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200 transition" title="Klik untuk menambahkan">
                    + ${escapeHtml(r)}
                </button>`);
            const status = teacherDraftRombels.length === 0
                ? `<span class="text-[11px] font-semibold text-slate-500 self-center mr-1">Semua kelas diizinkan</span>`
                : "";
            box.innerHTML = status + selected.join("") + suggestions.join("");
        }

        function toggleDraftRombel(encoded) {
            const r = normalizeRombelValue(decodeURIComponent(encoded));
            if (!r) return;
            const i = teacherDraftRombels.indexOf(r);
            if (i === -1) teacherDraftRombels.push(r);
            else teacherDraftRombels.splice(i, 1);
            teacherDraftRombels.sort();
            renderTeacherAllowedRombels();
        }

        function regenerateTeacherToken() {
            if (!activeTeacher) return;
            document.getElementById("teacherTokenInput").value = generateExamToken(activeTeacher.subject, activeTeacher.id);
        }

        async function saveTeacherExamSettings(event) {
            event.preventDefault();
            if (!activeTeacher) return;

            const token = normalizeToken(document.getElementById("teacherTokenInput").value);
            const duration = parseInt(document.getElementById("teacherDurationInput").value, 10);

            if (token.length < 4) {
                openDialog({ title: "Token Terlalu Pendek", message: "Token minimal 4 karakter (huruf/angka)." });
                return;
            }
            let bebas = true;
            try { bebas = await sbRpc("matabe_token_bebas", { p_token: token }); }
            catch (e) { openDialog({ title: "Belum Tersimpan", message: "Server tidak terjangkau. Periksa koneksi internet, lalu simpan lagi." }); return; }
            if (!bebas) {
                openDialog({ title: "Token Sudah Dipakai", message: `Token "${token}" sudah dipakai guru/mapel lain. Gunakan token berbeda atau klik tombol Acak.` });
                return;
            }
            if (!duration || duration < 1 || duration > 300) {
                openDialog({ title: "Durasi Tidak Valid", message: "Durasi ujian harus antara 1 sampai 300 menit." });
                return;
            }

            activeTeacher.token = token;
            activeTeacher.durationMinutes = duration;
            activeTeacher.active = document.getElementById("teacherActiveSelect").value === "1";
            activeTeacher.allowedRombels = Array.from(new Set(teacherDraftRombels)).sort();
            saveTeachersToStorage();
            renderTeacherExamSettings();
            if (!(await sbFlush())) { openDialog({ title: "Belum Tersimpan", message: "Pengaturan belum sampai ke server. Periksa koneksi internet, lalu simpan lagi." }); return; }

            const kelas = activeTeacher.allowedRombels.length ? activeTeacher.allowedRombels.join(", ") : "semua kelas";
            openDialog({
                title: "Pengaturan Mapel Disimpan",
                message: `Token ${token} untuk ${getActiveTeacherSubject()} aktif (${duration} menit, ${activeTeacher.active ? "dibuka" : "ditutup"}) dan berlaku untuk ${kelas}.`
            });
        }

        /* ---------- HASIL UJIAN (GURU & ADMIN) ---------- */
        function formatDateTimeId(ts) {
            try {
                return new Date(ts).toLocaleString("id-ID", { dateStyle: "short", timeStyle: "short" });
            } catch (e) { return "-"; }
        }

        function formatDurationSec(sec) {
            const s = Math.max(0, Math.round(sec || 0));
            return Math.floor(s / 60) + "m " + String(s % 60).padStart(2, "0") + "d";
        }

        function getScopedResults(p) {
            if (p === "t") {
                return activeTeacher ? examResults.filter(r => r.teacherId === activeTeacher.id) : [];
            }
            return examResults.slice();
        }

        function getFilteredResults(p) {
            const f = resultFilters[p];
            return getScopedResults(p)
                .filter(r => f.rombel === "ALL" || r.className === f.rombel)
                .filter(r => p !== "a" || f.subject === "ALL" || r.subject === f.subject)
                .sort((a, b) => (b.finishedAt || 0) - (a.finishedAt || 0));
        }

        function setResultFilter(p, key, encodedVal) {
            resultFilters[p][key] = decodeURIComponent(encodedVal);
            renderResultsPanel(p);
        }

        function saveExamResultsStore() {
            if (!safeStorageSet(STORAGE_KEYS.RESULTS, JSON.stringify(examResults))) {
                openDialog({ title: "Gagal Menyimpan", message: "Perubahan data hasil ujian tidak dapat disimpan ke browser." });
            }
        }

        function renderResultsPanel(p) {
            const box = document.getElementById(p === "t" ? "teacherPanel-results" : "adminPanel-results");
            if (!box) return;

            const scoped = getScopedResults(p);
            const f = resultFilters[p];
            const rombels = Array.from(new Set(scoped.map(r => r.className).filter(Boolean))).sort();
            const subjects = Array.from(new Set(scoped.map(r => r.subject))).sort();
            if (f.rombel !== "ALL" && !rombels.includes(f.rombel)) f.rombel = "ALL";
            if (p === "a" && f.subject !== "ALL" && !subjects.includes(f.subject)) f.subject = "ALL";

            const rows = getFilteredResults(p);
            const scores = rows.map(r => r.score);
            const avg = scores.length ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1) : "-";
            const maxS = scores.length ? Math.max(...scores) : "-";
            const minS = scores.length ? Math.min(...scores) : "-";

            const card = (label, value, cls) => `
                <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4">
                    <span class="block text-[11px] font-bold uppercase tracking-wider text-slate-400">${label}</span>
                    <span class="font-heading text-2xl font-extrabold ${cls} mt-1 block">${value}</span>
                </div>`;

            const opts = (arr, current) =>
                `<option value="ALL"${current === "ALL" ? " selected" : ""}>Semua</option>` +
                arr.map(v => `<option value="${encodeURIComponent(v)}"${current === v ? " selected" : ""}>${escapeHtml(v)}</option>`).join("");

            const selCls = "px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 text-xs font-semibold text-slate-800 outline-none focus:border-blue-600";

            const bodyRows = rows.length === 0
                ? `<tr><td colspan="${p === "a" ? 11 : 10}" class="py-10 px-4 text-center text-xs text-slate-400">Belum ada hasil ujian untuk filter ini.</td></tr>`
                : rows.map((r, i) => {
                    const sc = r.score >= 75 ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : r.score >= 50 ? "bg-amber-50 text-amber-800 border-amber-200"
                        : "bg-rose-50 text-rose-700 border-rose-200";
                    const cs = calcResultScore(r);
                    return `
                    <tr class="hover:bg-slate-50/80 transition">
                        <td class="py-3 px-3.5 text-xs font-semibold text-slate-400">${i + 1}</td>
                        <td class="py-3 px-3.5 font-mono text-xs font-bold text-blue-800">${escapeHtml(r.nisn)}</td>
                        <td class="py-3 px-3.5">
                            <button type="button" onclick="openGradeModal('${p}', '${escapeHtml(r.id)}')" title="Klik untuk melihat jawaban & memberi nilai"
                                    class="font-semibold text-blue-800 hover:text-blue-950 hover:underline text-left">${escapeHtml(r.name)}</button>
                        </td>
                        <td class="py-3 px-3.5"><span class="px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-xs font-bold text-slate-700">${escapeHtml(r.className || "-")}</span></td>
                        ${p === "a" ? `<td class="py-3 px-3.5 text-xs font-semibold text-indigo-800">${escapeHtml(r.subject)}</td>` : ""}
                        <td class="py-3 px-3.5">
                            <span class="px-2.5 py-0.5 rounded-md border text-xs font-extrabold ${sc}">${escapeHtml(String(r.score))}</span>
                            ${cs.pending > 0 ? `<span class="block text-[10px] font-bold text-amber-700 mt-1">Essay belum dinilai (${cs.pending})</span>` : (r.gradedAt ? `<span class="block text-[10px] font-semibold text-emerald-700 mt-1">Sudah dinilai guru</span>` : "")}
                        </td>
                        <td class="py-3 px-3.5 text-xs text-slate-600">${r.correct} / ${r.wrong} / ${r.empty}</td>
                        <td class="py-3 px-3.5 text-xs text-slate-600">${escapeHtml(formatDurationSec(r.durationSec))}</td>
                        <td class="py-3 px-3.5">${ExamGuard.badge(r)}</td>
                        <td class="py-3 px-3.5 text-xs text-slate-600 whitespace-nowrap">${escapeHtml(formatDateTimeId(r.finishedAt))}</td>
                        <td class="py-3 px-3.5 text-right whitespace-nowrap">
                            <button type="button" onclick="openGradeModal('${p}', '${escapeHtml(r.id)}')" title="Lihat jawaban & beri nilai"
                                    class="px-2.5 py-1 rounded-lg text-[11px] font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 transition mr-1">Nilai</button>
                            <button type="button" onclick="confirmDeleteResult('${p}', '${escapeHtml(r.id)}')" title="Hapus hasil (siswa bisa mengulang)"
                                    class="px-2.5 py-1 rounded-lg text-[11px] font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 transition">Hapus</button>
                        </td>
                    </tr>`;
                }).join("");

            box.innerHTML = `
                <div class="space-y-5">
                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        ${card("Peserta Selesai", rows.length, "text-slate-900")}
                        ${card("Rata-rata", avg, "text-blue-700")}
                        ${card("Tertinggi", maxS, "text-emerald-700")}
                        ${card("Terendah", minS, "text-rose-700")}
                    </div>

                    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                        <div class="flex flex-wrap items-center gap-2">
                            <span class="text-xs font-bold uppercase tracking-wider text-slate-500">Filter:</span>
                            ${p === "a" ? `<select onchange="setResultFilter('a', 'subject', this.value)" class="${selCls}" title="Mapel">${opts(subjects, f.subject)}</select>` : ""}
                            <select onchange="setResultFilter('${p}', 'rombel', this.value)" class="${selCls}" title="Rombel">${opts(rombels, f.rombel)}</select>
                        </div>
                        <div class="flex flex-wrap items-center gap-2">
                            <button type="button" onclick="exportResultsCSV('${p}')" class="px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition">Ekspor CSV (Excel)</button>
                            <button type="button" onclick="confirmClearResults('${p}')" class="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-xs font-semibold text-rose-700 transition">Hapus Semua Hasil</button>
                        </div>
                    </div>

                    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        <div class="overflow-x-auto">
                            <table class="w-full text-left border-collapse">
                                <thead class="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                                    <tr>
                                        <th class="py-3 px-3.5 w-10">No</th>
                                        <th class="py-3 px-3.5">NISN</th>
                                        <th class="py-3 px-3.5">Nama</th>
                                        <th class="py-3 px-3.5">Rombel</th>
                                        ${p === "a" ? `<th class="py-3 px-3.5">Mapel</th>` : ""}
                                        <th class="py-3 px-3.5">Nilai</th>
                                        <th class="py-3 px-3.5">B / S / K</th>
                                        <th class="py-3 px-3.5">Durasi</th>
                                        <th class="py-3 px-3.5">Pelanggaran</th>
                                        <th class="py-3 px-3.5">Selesai</th>
                                        <th class="py-3 px-3.5 text-right">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-slate-100 text-xs sm:text-sm">${bodyRows}</tbody>
                            </table>
                        </div>
                    </div>
                    <p class="text-[11px] text-slate-500">B / S / K = Benar / Salah / Kosong. Menghapus hasil seorang siswa membuka kembali kesempatannya mengerjakan ujian.</p>
                </div>`;
        }

        /* ---------- PENILAIAN GURU: BOBOT, SKOR MANUAL, NILAI AKHIR ---------- */
        const round2 = n => Math.round(n * 100) / 100;

        function resolveAnswerMeta(a) {
            const raw = questions.find(x => x.id === a.qId);
            const q = raw ? normalizeQuestionRecord(raw) : null;
            const type = a.type || (q ? q.type : "PG");
            const w = parseFloat(a.weight);
            const weight = (a.weight !== undefined && a.weight !== null && isFinite(w) && w >= 0) ? w : (q ? q.weight : 1);
            return { q, type, weight };
        }

        // Poin otomatis soal objektif (null untuk essay karena harus dinilai guru)
        function autoPoints(a, meta) {
            if (meta.type === "ESSAY") return null;
            return isChosenCorrect(meta.type, a.chosen, a.key) ? meta.weight : 0;
        }

        function effectivePoints(a, meta) {
            if (a.awarded !== undefined && a.awarded !== null && a.awarded !== "" && isFinite(Number(a.awarded))) {
                return Math.min(Math.max(Number(a.awarded), 0), meta.weight);
            }
            return autoPoints(a, meta);
        }

        // Nilai akhir 0-100 = total poin / total bobot. Essay yang belum dinilai tidak ikut dihitung.
        function calcResultScore(r) {
            if (!Array.isArray(r.answers) || r.answers.length === 0) {
                return { score: r.score || 0, earned: 0, max: 0, pending: 0 };
            }
            let earned = 0, max = 0, pending = 0;
            r.answers.forEach(a => {
                const meta = resolveAnswerMeta(a);
                const pts = effectivePoints(a, meta);
                if (pts === null) { pending++; return; }
                earned += pts;
                max += meta.weight;
            });
            return { score: max > 0 ? Math.round((earned / max) * 100) : 0, earned: round2(earned), max: round2(max), pending };
        }

        let gradeCtx = null;
        let gradeDraft = [];

        function draftPoints(a, meta, v) {
            const n = parseFloat(v);
            if (v === "" || v === undefined || !isFinite(n)) return autoPoints(a, meta);
            return Math.min(Math.max(n, 0), meta.weight);
        }

        function openGradeModal(p, id) {
            const r = examResults.find(x => x.id === id);
            if (!r) return;
            if (p === "t" && (!activeTeacher || r.teacherId !== activeTeacher.id)) return;
            gradeCtx = { p, id };
            gradeDraft = (r.answers || []).map(a => {
                const meta = resolveAnswerMeta(a);
                const pts = effectivePoints(a, meta);
                return pts === null ? "" : String(round2(pts));
            });
            renderGradeModal();
            const modal = document.getElementById("gradeModal");
            modal.classList.remove("hidden");
            modal.classList.add("flex");
            document.getElementById("gradeModalBody").scrollTop = 0;
        }

        function closeGradeModal() {
            const modal = document.getElementById("gradeModal");
            if (modal) { modal.classList.add("hidden"); modal.classList.remove("flex"); }
            gradeCtx = null;
        }

        function gradeOptionRow(letter, text, isKey, isChosen) {
            let cls = "bg-white border-slate-200 text-slate-600";
            let badge = "";
            if (isKey && isChosen) { cls = "bg-emerald-50 border-emerald-400 text-emerald-950 font-semibold"; badge = `<span class="ml-auto text-[10px] font-bold uppercase text-emerald-700">Kunci • Dipilih siswa</span>`; }
            else if (isKey) { cls = "bg-emerald-50/60 border-emerald-300 text-emerald-950"; badge = `<span class="ml-auto text-[10px] font-bold uppercase text-emerald-700">Kunci</span>`; }
            else if (isChosen) { cls = "bg-rose-50 border-rose-400 text-rose-950 font-semibold"; badge = `<span class="ml-auto text-[10px] font-bold uppercase text-rose-700">Dipilih siswa</span>`; }
            return `<div class="flex items-center gap-2 p-2.5 rounded-xl border text-xs ${cls}">
                        <span class="w-5 h-5 rounded-full bg-white border border-slate-300 text-slate-600 flex items-center justify-center text-[11px] font-bold shrink-0">${escapeHtml(letter)}</span>
                        <span>${escapeHtml(text)}</span>${badge}
                    </div>`;
        }

        function gradeAnswerBody(a, meta) {
            const q = meta.q;
            const chosen = String(a.chosen || "");
            if (meta.type === "ESSAY") {
                const guide = (q && q.answer) ? escapeHtml(q.answer).replace(/\n/g, "<br>") : `<em class="text-slate-400">Tidak ada pedoman.</em>`;
                return `
                    <div class="p-3 rounded-xl border border-slate-200 bg-white">
                        <span class="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Jawaban Siswa</span>
                        <div class="text-sm text-slate-800 whitespace-pre-wrap break-words">${chosen ? escapeHtml(chosen) : `<em class="text-slate-400">Tidak dijawab.</em>`}</div>
                    </div>
                    <div class="p-3 rounded-xl border border-amber-200 bg-amber-50/60 text-xs text-amber-950">
                        <span class="block text-[10px] font-bold uppercase tracking-wider text-amber-700 mb-1">Pedoman Penilaian</span>${guide}
                    </div>`;
            }
            if (!q) {
                return `<p class="text-xs text-slate-500">Soal sudah dihapus dari bank soal. Jawaban siswa: <strong>${escapeHtml(chosen || "-")}</strong> • Kunci: <strong>${escapeHtml(String(a.key || "-"))}</strong></p>`;
            }
            if (meta.type === "ISIAN") {
                const ok = isFillCorrect(chosen, a.key);
                const accepted = parseFillAnswers(a.key).map(escapeHtml).join(" <span class='text-slate-400'>/</span> ");
                return `
                    <div class="p-3 rounded-xl border ${chosen ? (ok ? "border-emerald-300 bg-emerald-50/60" : "border-rose-300 bg-rose-50/60") : "border-slate-200 bg-white"}">
                        <span class="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Jawaban Siswa</span>
                        <div class="text-sm font-semibold text-slate-800 break-words">${chosen ? escapeHtml(chosen) : `<em class="text-slate-400">Tidak dijawab.</em>`}</div>
                    </div>
                    <div class="p-3 rounded-xl border border-emerald-200 bg-emerald-50/50 text-xs text-emerald-950">
                        <span class="block text-[10px] font-bold uppercase tracking-wider text-emerald-700 mb-1">Jawaban yang Diterima</span>${accepted || "-"}
                    </div>`;
            }
            if (meta.type === "PGK") {
                const keyL = parseMultiKey(a.key), gotL = parseMultiKey(chosen);
                return `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">` +
                    ["A", "B", "C", "D"].map(l => gradeOptionRow(l, q.options[l] || "", keyL.includes(l), gotL.includes(l))).join("") + `</div>`;
            }
            if (meta.type === "BS") {
                return `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">` +
                    ["A", "B"].map(l => gradeOptionRow(l === "A" ? "✓" : "✕", l === "A" ? "Benar" : "Salah", String(a.key) === l, chosen === l)).join("") + `</div>`;
            }
            if (meta.type === "JODOH") {
                const layout = getMatchingLayout(q);
                const got = chosen.split("|");
                return `<div class="space-y-1.5">` + q.pairs.map((pr, i) => {
                    const letter = got[i] || "";
                    const pos = letter ? letter.charCodeAt(0) - 65 : -1;
                    const studentText = pos >= 0 && layout.order[pos] !== undefined ? layout.rightPool[layout.order[pos]] : "";
                    const ok = letter && letter === layout.keyLetters[i];
                    return `<div class="grid grid-cols-1 sm:grid-cols-[1.5rem_1fr_1fr_1fr] gap-2 items-center p-2.5 rounded-xl border text-xs ${ok ? "bg-emerald-50/70 border-emerald-300" : "bg-white border-slate-200"}">
                                <span class="w-5 h-5 rounded-full bg-purple-600 text-white flex items-center justify-center text-[11px] font-bold">${i + 1}</span>
                                <span class="text-slate-800">${escapeHtml(pr.left)}</span>
                                <span class="${ok ? "text-emerald-800" : "text-rose-700"} font-semibold">${studentText ? escapeHtml(letter + ". " + studentText) : "<em class='text-slate-400'>Kosong</em>"}</span>
                                <span class="text-emerald-800">Kunci: ${escapeHtml(layout.keyLetters[i] + ". " + pr.right)}</span>
                            </div>`;
                }).join("") + `</div>`;
            }
            return `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">` +
                ["A", "B", "C", "D"].map(l => gradeOptionRow(l, q.options[l] || "", q.answer === l, chosen === l)).join("") + `</div>`;
        }

        function renderGradeModal() {
            const r = gradeCtx && examResults.find(x => x.id === gradeCtx.id);
            if (!r) return;
            document.getElementById("gradeModalTitle").textContent = r.name;
            document.getElementById("gradeModalSub").textContent =
                `NISN ${r.nisn} • Rombel ${r.className || "-"} • ${r.subject} • Selesai ${formatDateTimeId(r.finishedAt)}`;
            const body = document.getElementById("gradeModalBody");

            if (!Array.isArray(r.answers) || r.answers.length === 0) {
                body.innerHTML = `<div class="p-8 text-center text-sm text-slate-500">Rincian jawaban tidak tersimpan untuk hasil ujian ini, sehingga tidak bisa dinilai ulang.</div>`;
                updateGradePreview();
                return;
            }

            body.innerHTML = ExamGuard.logHtml(r) + r.answers.map((a, i) => {
                const meta = resolveAnswerMeta(a);
                const tm = QUESTION_TYPES[meta.type] || QUESTION_TYPES.PG;
                const auto = autoPoints(a, meta);
                let verdict;
                if (meta.type === "ESSAY") verdict = `<span class="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 text-[11px] font-bold">Dinilai manual</span>`;
                else if (!a.chosen) verdict = `<span class="px-2 py-0.5 rounded-md bg-slate-200 text-slate-700 text-[11px] font-bold">Kosong</span>`;
                else if (auto > 0) verdict = `<span class="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[11px] font-bold">Benar</span>`;
                else verdict = `<span class="px-2 py-0.5 rounded-md bg-rose-100 text-rose-800 text-[11px] font-bold">Salah</span>`;
                const qText = meta.q ? escapeHtml(meta.q.question) : "<em class='text-slate-400'>(teks soal tidak tersedia)</em>";
                const img = meta.q && meta.q.image ? `<img src="${escapeHtml(meta.q.image)}" alt="Gambar Soal" class="max-h-40 w-auto rounded-xl border border-slate-200 bg-white object-contain mt-2">` : "";
                const hint = meta.type === "ESSAY" ? "Isi skor 0 – " + meta.weight : "Kosongkan = otomatis (" + round2(auto || 0) + ")";
                return `
                <div class="bg-white rounded-2xl border border-slate-200 border-l-4 ${tm.border} shadow-sm p-4">
                    <div class="flex flex-wrap items-center gap-2 mb-2">
                        <span class="w-7 h-7 rounded-lg bg-slate-900 text-white text-xs font-bold flex items-center justify-center">${i + 1}</span>
                        <span class="px-2 py-0.5 rounded-md border text-[11px] font-bold ${tm.badge}">${tm.label}</span>
                        ${verdict}
                        <span class="px-2 py-0.5 rounded-md bg-yellow-50 border border-yellow-200 text-yellow-800 text-[11px] font-bold">Bobot: ${meta.weight}</span>
                    </div>
                    <p class="text-sm font-medium text-slate-800 leading-relaxed">${qText}</p>
                    ${img}
                    <div class="mt-3 space-y-2">${gradeAnswerBody(a, meta)}</div>
                    <div class="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
                        <label for="gradePts-${i}" class="text-xs font-bold text-slate-700">Skor:</label>
                        <input type="number" id="gradePts-${i}" min="0" max="${meta.weight}" step="0.5" value="${escapeHtml(gradeDraft[i])}"
                               oninput="onGradeInput(${i}, this)" placeholder="${meta.type === "ESSAY" ? "Belum dinilai" : "Otomatis"}"
                               class="w-28 px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-bold text-slate-900 focus:border-blue-600 outline-none">
                        <span class="text-xs font-semibold text-slate-500">/ ${meta.weight}</span>
                        <div class="flex flex-wrap items-center gap-1.5 ml-1">
                            <button type="button" onclick="setGradePts(${i}, '0')" class="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold transition">0</button>
                            ${meta.type === "ESSAY" ? `<button type="button" onclick="setGradePts(${i}, '${round2(meta.weight / 2)}')" class="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 text-[11px] font-bold transition">½</button>` : ""}
                            <button type="button" onclick="setGradePts(${i}, '${meta.weight}')" class="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-[11px] font-bold transition">Penuh</button>
                        </div>
                        <span class="text-[11px] text-slate-400 w-full sm:w-auto sm:ml-auto">${escapeHtml(hint)}</span>
                    </div>
                </div>`;
            }).join("");
            updateGradePreview();
        }

        function setGradePts(i, val) {
            const el = document.getElementById("gradePts-" + i);
            if (el) el.value = val;
            gradeDraft[i] = String(val);
            updateGradePreview();
        }

        function onGradeInput(i, el) {
            gradeDraft[i] = el.value;
            const max = parseFloat(el.max);
            const n = parseFloat(el.value);
            el.classList.toggle("border-rose-500", isFinite(n) && (n > max || n < 0));
            updateGradePreview();
        }

        function updateGradePreview() {
            const r = gradeCtx && examResults.find(x => x.id === gradeCtx.id);
            if (!r) return;
            let earned = 0, max = 0, pending = 0;
            (r.answers || []).forEach((a, i) => {
                const meta = resolveAnswerMeta(a);
                const pts = draftPoints(a, meta, gradeDraft[i]);
                if (pts === null) { pending++; return; }
                earned += pts;
                max += meta.weight;
            });
            const score = max > 0 ? Math.round((earned / max) * 100) : 0;
            document.getElementById("gradePreviewScore").textContent = score;
            document.getElementById("gradePreviewDetail").textContent =
                `${round2(earned)} dari ${round2(max)} poin` + (pending > 0 ? ` • ${pending} essay belum dinilai (belum dihitung)` : "");
        }

        function saveGrade() {
            const r = gradeCtx && examResults.find(x => x.id === gradeCtx.id);
            if (!r) return;
            if (!Array.isArray(r.answers) || r.answers.length === 0) { closeGradeModal(); return; }
            const p = gradeCtx.p;
            r.answers.forEach((a, i) => {
                const meta = resolveAnswerMeta(a);
                a.type = meta.type;
                a.weight = meta.weight;
                const v = gradeDraft[i];
                const n = parseFloat(v);
                if (v === "" || v === undefined || !isFinite(n)) { delete a.awarded; return; }
                const pts = round2(Math.min(Math.max(n, 0), meta.weight));
                if (meta.type !== "ESSAY" && pts === autoPoints(a, meta)) delete a.awarded;
                else a.awarded = pts;
            });
            const cs = calcResultScore(r);
            r.score = cs.score;
            r.gradedAt = Date.now();
            r.gradedBy = activeTeacher ? activeTeacher.name : "Admin";
            closeGradeModal();
            saveExamResultsStore();
            renderResultsPanel(p);
            openDialog({
                title: "Penilaian Disimpan",
                message: `Nilai akhir ${r.name} sekarang ${r.score} (${cs.earned} dari ${cs.max} poin).` +
                    (cs.pending > 0 ? ` Masih ada ${cs.pending} soal essay yang belum dinilai dan belum dihitung.` : "")
            });
        }

        function confirmDeleteResult(p, id) {
            const r = examResults.find(x => x.id === id);
            if (!r) return;
            if (p === "t" && (!activeTeacher || r.teacherId !== activeTeacher.id)) return;
            openDialog({
                title: "Hapus Hasil Ujian?",
                message: `Hasil ${r.name} (${r.nisn}) untuk ${r.subject} akan dihapus dan siswa dapat mengerjakan ulang.`,
                showCancel: true,
                confirmText: "Ya, Hapus",
                onConfirm: () => {
                    examResults = examResults.filter(x => x.id !== id);
                    saveExamResultsStore();
                    renderResultsPanel(p);
                }
            });
        }

        function confirmClearResults(p) {
            const ids = new Set(getScopedResults(p).map(r => r.id));
            if (ids.size === 0) return;
            openDialog({
                title: "Hapus Semua Hasil?",
                message: `${ids.size} data hasil ujian ${p === "t" ? "mapel Anda " : ""}akan dihapus permanen dan siswa dapat mengerjakan ulang.`,
                showCancel: true,
                confirmText: "Ya, Hapus Semua",
                onConfirm: () => {
                    examResults = examResults.filter(r => !ids.has(r.id));
                    saveExamResultsStore();
                    renderResultsPanel(p);
                }
            });
        }

        function exportResultsCSV(p) {
            const rows = getFilteredResults(p);
            if (rows.length === 0) {
                openDialog({ title: "Tidak Ada Data", message: "Belum ada hasil ujian yang bisa diekspor untuk filter ini." });
                return;
            }
            const esc = v => '"' + String(v === undefined || v === null ? "" : v).replace(/"/g, '""') + '"';
            const header = ["No", "NISN", "Nama", "Rombel", "Mapel", "Guru", "Nilai", "Benar", "Salah", "Kosong", "Jumlah Soal", "Essay Belum Dinilai", "Durasi (menit)", "Selesai", "Pelanggaran", "Dikumpulkan Otomatis"];
            const lines = [header.map(esc).join(";")];
            rows.forEach((r, i) => {
                lines.push([
                    i + 1, '="' + r.nisn + '"', r.name, r.className, r.subject, r.teacherName,
                    r.score, r.correct, r.wrong, r.empty, r.total, calcResultScore(r).pending,
                    ((r.durationSec || 0) / 60).toFixed(1), formatDateTimeId(r.finishedAt),
                    r.violations === undefined ? "" : r.violations, r.autoSubmitted ? "Ya" : ""
                ].map(esc).join(";"));
            });
            const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            const label = p === "t" ? getActiveTeacherSubject() : "semua_mapel";
            link.download = "hasil_ujian_" + label.toLowerCase().replace(/\s+/g, "_") + ".csv";
            link.click();
            URL.revokeObjectURL(url);
        }

        function switchTeacherTab(tab) {
            activeTeacherTab = tab;
            ["bank", "results"].forEach(t => {
                const btn = document.getElementById("teacherTabBtn-" + t);
                const panel = document.getElementById("teacherPanel-" + t);
                if (!btn || !panel) return;
                if (t === tab) {
                    btn.className = "nav-item active";
                    panel.classList.remove("hidden");
                } else {
                    btn.className = "nav-item";
                    panel.classList.add("hidden");
                }
            });
            if (tab === "results") renderResultsPanel("t");
        }

        function selectTeacherLevelFilter(val) {
            teacherLevelFilter = decodeURIComponent(val);
            teacherRombelFilter = "ALL";
            renderTeacherQuestionsList();
        }

        function selectTeacherRombelFilter(val) {
            teacherRombelFilter = decodeURIComponent(val);
            renderTeacherQuestionsList();
        }

        function renderTeacherLevelFilterChips(subjectEntries) {
            const container = document.getElementById("teacherLevelFilterChips");
            if (!container) return;

            const levels = [
                { key: "ALL", label: "Semua Kelas", activeCls: "bg-blue-700 text-white", idleCls: "bg-slate-100 text-slate-700 hover:bg-slate-200" },
                { key: "VII", label: "Kelas VII", activeCls: "bg-sky-700 text-white", idleCls: "bg-sky-50 border border-sky-200 text-sky-800 hover:bg-sky-100" },
                { key: "VIII", label: "Kelas VIII", activeCls: "bg-violet-700 text-white", idleCls: "bg-violet-50 border border-violet-200 text-violet-800 hover:bg-violet-100" },
                { key: "IX", label: "Kelas IX", activeCls: "bg-rose-700 text-white", idleCls: "bg-rose-50 border border-rose-200 text-rose-800 hover:bg-rose-100" },
                { key: "__ALL_LEVEL__", label: "Belum Ditentukan", activeCls: "bg-emerald-700 text-white", idleCls: "bg-emerald-50 border border-emerald-200 text-emerald-800 hover:bg-emerald-100" }
            ];

            container.innerHTML = levels.map(lv => {
                const count = subjectEntries.filter(({ q }) => {
                    const gl = getRombelGradeLevel(q.rombel);
                    if (lv.key === "ALL") return true;
                    if (lv.key === "__ALL_LEVEL__") return !gl;
                    return gl === lv.key;
                }).length;
                if (lv.key === "__ALL_LEVEL__" && count === 0 && teacherLevelFilter !== lv.key) return "";
                const isActive = teacherLevelFilter === lv.key;
                return `<button type="button" onclick="selectTeacherLevelFilter('${lv.key}')"
                        class="px-3 py-1 rounded-lg text-[11px] font-bold transition ${isActive ? lv.activeCls : lv.idleCls}">
                    ${lv.label} (${count})
                </button>`;
            }).join("");
        }

        function renderTeacherRombelFilterChips(subjectEntries) {
            const container = document.getElementById("teacherRombelFilterChips");
            if (!container) return;

            const rombelSet = new Set();
            let hasAllRombelQ = false;
            subjectEntries.forEach(({ q }) => {
                const r = normalizeRombelValue(q.rombel);
                if (r) rombelSet.add(r);
                else hasAllRombelQ = true;
            });

            const chips = [
                `<button type="button" onclick="selectTeacherRombelFilter('ALL')"
                        class="px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                            teacherRombelFilter === "ALL"
                                ? "bg-blue-700 text-white"
                                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                        }">Semua (${subjectEntries.length})</button>`
            ];

            if (hasAllRombelQ) {
                const c = subjectEntries.filter(({ q }) => !normalizeRombelValue(q.rombel)).length;
                chips.push(`
                    <button type="button" onclick="selectTeacherRombelFilter('__ALL_ROMBEL__')"
                            class="px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                                teacherRombelFilter === "__ALL_ROMBEL__"
                                    ? "bg-emerald-700 text-white"
                                    : "bg-emerald-50 border border-emerald-200 text-emerald-800 hover:bg-emerald-100"
                            }">Belum Ditentukan (${c})</button>
                `);
            }

            Array.from(rombelSet).sort().forEach(r => {
                const c = subjectEntries.filter(({ q }) => normalizeRombelValue(q.rombel) === r).length;
                const esc = encodeURIComponent(r).replace(/'/g, "%27");
                chips.push(`
                    <button type="button" onclick="selectTeacherRombelFilter('${esc}')"
                            class="px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                                teacherRombelFilter === r
                                    ? "bg-amber-600 text-white"
                                    : "bg-amber-50 border border-amber-200 text-amber-900 hover:bg-amber-100"
                            }">${escapeHtml(r)} (${c})</button>
                `);
            });

            container.innerHTML = chips.join("");
        }

        function renderTeacherQuestionsList() {
            const container = document.getElementById("teacherQuestionsContainer");
            if (!container) return;

            const subj = getActiveTeacherSubject();
            const subjectEntries = questions
                .map((q, idx) => ({ q: normalizeQuestionRecord(q), idx }))
                .filter(entry => entry.q.teacherId === (activeTeacher ? activeTeacher.id : "__none__"));

            renderTeacherLevelFilterChips(subjectEntries);

            const levelFilteredEntries = subjectEntries.filter(({ q }) => {
                if (teacherLevelFilter === "ALL") return true;
                const gl = getRombelGradeLevel(q.rombel);
                if (teacherLevelFilter === "__ALL_LEVEL__") return !gl;
                return gl === teacherLevelFilter;
            });

            renderTeacherRombelFilterChips(levelFilteredEntries);

            const filteredEntries = levelFilteredEntries.filter(({ q }) => {
                if (teacherRombelFilter === "ALL") return true;
                const r = normalizeRombelValue(q.rombel);
                if (teacherRombelFilter === "__ALL_ROMBEL__") return !r;
                return r === teacherRombelFilter;
            });

            const infoEl = document.getElementById("teacherQuestionTotalInfo");
            if (infoEl) {
                const cnt = { PG: 0, PGK: 0, BS: 0, JODOH: 0, ISIAN: 0, ESSAY: 0 };
                subjectEntries.forEach(({ q }) => { cnt[q.type] = (cnt[q.type] || 0) + 1; });
                infoEl.textContent = `Menampilkan ${filteredEntries.length} dari ${subjectEntries.length} Soal ${subj}  •  Pilihan Ganda: ${cnt.PG}  •  PG Kompleks: ${cnt.PGK}  •  Benar/Salah: ${cnt.BS}  •  Menjodohkan: ${cnt.JODOH}  •  Isian: ${cnt.ISIAN}  •  Essay: ${cnt.ESSAY}`;
            }

            if (filteredEntries.length === 0) {
                container.innerHTML = `
                    <div class="bg-white rounded-2xl border border-slate-200 p-10 text-center">
                        <p class="text-sm font-semibold text-slate-700">Belum ada soal untuk filter ini pada mapel <strong>${escapeHtml(subj)}</strong>.</p>
                        <p class="text-xs text-slate-500 mt-1 mb-4">Klik "Tambah Soal" untuk membuat soal baru dan menentukan target rombelnya.</p>
                        <button type="button" onclick="openQuestionModal()" class="px-4 py-2 rounded-xl bg-blue-700 text-white text-xs font-semibold">
                            + Tambah Soal ${escapeHtml(subj)}
                        </button>
                    </div>
                `;
                return;
            }

            container.innerHTML = filteredEntries.map(({ q, idx }, pos) => {
                const optImgs = q.optionImages || {};
                const hasOptImg = ["A", "B", "C", "D"].some(l => !!optImgs[l]);
                const rombelLabel = q.rombel ? `Rombel: ${q.rombel}` : "Semua Rombel";
                const gradeLevel = getRombelGradeLevel(q.rombel);
                const gradeBadge = getGradeBadgeStyle(gradeLevel);
                const meta = QUESTION_TYPES[q.type] || QUESTION_TYPES.PG;

                let keyLabel;
                if (q.type === "BS") keyLabel = `Kunci: ${q.answer === "A" ? "Benar" : "Salah"}`;
                else if (q.type === "JODOH") keyLabel = q.distractors && q.distractors.length > 0
                    ? `${q.pairs.length} Pasangan • ${q.distractors.length} Pengecoh (${q.pairs.length + q.distractors.length} Pilihan)`
                    : `${q.pairs.length} Pasangan`;
                else if (q.type === "ESSAY") keyLabel = "Dinilai manual";
                else if (q.type === "PGK") keyLabel = `Kunci: ${parseMultiKey(q.answer).join(", ")}`;
                else if (q.type === "ISIAN") keyLabel = `Kunci: ${parseFillAnswers(q.answer).join(" / ")}`;
                else keyLabel = `Kunci: ${q.answer}`;

                let bodyHtml;
                if (q.type === "ISIAN") {
                    bodyHtml = `
                        <div class="p-3 rounded-xl border border-cyan-200 bg-cyan-50/60 text-xs text-cyan-950 flex flex-wrap items-center gap-1.5">
                            <span class="text-[10px] font-bold uppercase tracking-wider text-cyan-700 mr-1">Jawaban diterima:</span>
                            ${parseFillAnswers(q.answer).map(x => `<span class="px-2 py-0.5 rounded-md bg-white border border-cyan-300 font-semibold">${escapeHtml(x)}</span>`).join("")}
                        </div>`;
                } else if (q.type === "ESSAY") {
                    bodyHtml = `
                        <div class="p-3 rounded-xl border border-amber-200 bg-amber-50/60 text-xs text-amber-950">
                            <span class="block text-[10px] font-bold uppercase tracking-wider text-amber-700 mb-1">Pedoman Penilaian</span>
                            ${q.answer ? escapeHtml(q.answer).replace(/\n/g, "<br>") : "<em class='text-slate-500'>Tidak ada pedoman diisi.</em>"}
                        </div>`;
                } else if (q.type === "BS") {
                    bodyHtml = `
                        <div class="grid grid-cols-2 gap-2.5 text-xs max-w-md">
                            ${["A", "B"].map(letter => {
                                const isKey = q.answer === letter;
                                const label = letter === "A" ? "Benar" : "Salah";
                                return `
                                    <div class="p-2.5 rounded-xl border flex items-center gap-2 ${
                                        isKey ? "bg-emerald-50/80 border-emerald-300 text-emerald-950 font-semibold" : "bg-slate-50 border-slate-200 text-slate-500"
                                    }">
                                        <span class="w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${
                                            isKey ? "bg-emerald-600 text-white" : "bg-white border border-slate-300 text-slate-500"
                                        }">${letter === "A" ? "✓" : "✕"}</span>
                                        <span>${label}</span>
                                        ${isKey ? `<span class="ml-auto text-[10px] font-bold uppercase text-emerald-700">Kunci</span>` : ""}
                                    </div>`;
                            }).join("")}
                        </div>`;
                } else if (q.type === "JODOH") {
                    const distractorHtml = (q.distractors && q.distractors.length > 0)
                        ? `<div class="mt-2 p-2.5 rounded-xl border border-amber-200 bg-amber-50/70 flex flex-wrap items-center gap-1.5">
                               <span class="text-[10px] font-bold uppercase tracking-wider text-amber-800 mr-1">Jawaban Pengecoh:</span>
                               ${q.distractors.map(d => `<span class="px-2 py-0.5 rounded-md bg-white border border-amber-300 text-amber-900 font-semibold">${escapeHtml(d)}</span>`).join("")}
                           </div>`
                        : "";
                    bodyHtml = `
                        <div class="space-y-1.5 text-xs">
                            <div class="grid grid-cols-[1.5rem_1fr_1.5rem_1fr] gap-2 px-2.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                <span></span><span>Pernyataan (kiri)</span><span></span><span>Pasangan benar (kanan)</span>
                            </div>
                            ${q.pairs.map((p, i) => `
                                <div class="grid grid-cols-[1.5rem_1fr_1.5rem_1fr] gap-2 items-center p-2.5 rounded-xl border bg-slate-50 border-slate-200">
                                    <span class="w-5 h-5 rounded-full bg-purple-600 text-white flex items-center justify-center text-[11px] font-bold">${i + 1}</span>
                                    <span class="text-slate-700">${escapeHtml(p.left)}</span>
                                    <span class="text-purple-500 font-bold text-center">⇄</span>
                                    <span class="font-semibold text-emerald-800">${escapeHtml(p.right)}</span>
                                </div>`).join("")}
                            ${distractorHtml}
                        </div>`;
                } else {
                    bodyHtml = `
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                            ${["A", "B", "C", "D"].map(letter => {
                                const isKey = isKeyLetter(q, letter);
                                const optImg = optImgs[letter] || "";
                                return `
                                    <div class="p-2.5 rounded-xl border flex flex-col gap-2 ${
                                        isKey
                                            ? "bg-emerald-50/80 border-emerald-300 text-emerald-950 font-semibold"
                                            : "bg-slate-50 border-slate-200 text-slate-600"
                                    }">
                                        <div class="flex items-center gap-2">
                                            <span class="w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${
                                                isKey ? "bg-emerald-600 text-white" : "bg-white border border-slate-300 text-slate-600"
                                            }">${letter}</span>
                                            <span>${escapeHtml(q.options[letter] || "")}</span>
                                        </div>
                                        ${optImg ? `
                                            <div class="pl-7">
                                                <img src="${escapeHtml(optImg)}" alt="Gambar Opsi ${letter}" class="max-h-24 w-auto rounded-lg border border-slate-200 bg-white object-contain">
                                            </div>
                                        ` : ""}
                                    </div>
                                `;
                            }).join("")}
                        </div>`;
                }

                return `
                    <div class="bg-white rounded-2xl border border-slate-200 border-l-4 ${meta.border} shadow-sm p-5">
                        <div class="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
                            <div class="flex flex-wrap items-center gap-2">
                                <span class="w-9 h-9 rounded-xl bg-slate-900 text-white font-heading font-extrabold text-sm flex items-center justify-center" title="Nomor soal">
                                    ${pos + 1}
                                </span>
                                <span class="px-2.5 py-1 rounded-lg border font-bold text-xs ${meta.badge}">
                                    ${meta.label}
                                </span>
                                <span class="text-[11px] text-slate-400 font-semibold">Bank #${idx + 1}</span>
                                <span class="px-2.5 py-1 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-800 font-bold text-xs">
                                    ${escapeHtml(q.subject)}
                                </span>
                                <span class="px-2.5 py-1 rounded-lg font-bold text-xs border ${gradeBadge.cls}">
                                    ${escapeHtml(gradeBadge.label)}
                                </span>
                                <span class="px-2.5 py-1 rounded-lg font-bold text-xs border ${
                                    q.rombel
                                        ? "bg-amber-50 border-amber-200 text-amber-900"
                                        : "bg-slate-100 border-slate-200 text-slate-700"
                                }">
                                    ${escapeHtml(rombelLabel)}
                                </span>
                                <span class="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold text-xs">
                                    ${escapeHtml(keyLabel)}
                                </span>
                                <span class="px-2.5 py-1 rounded-lg bg-yellow-50 border border-yellow-200 text-yellow-800 font-bold text-xs">Bobot: ${q.weight}</span>
                                ${q.image ? `<span class="px-2.5 py-1 rounded-lg bg-blue-50 border border-blue-200 text-blue-800 font-semibold text-xs">Gambar Soal</span>` : ""}
                                ${hasOptImg ? `<span class="px-2.5 py-1 rounded-lg bg-purple-50 border border-purple-200 text-purple-800 font-semibold text-xs">Gambar Opsi</span>` : ""}
                            </div>
                            <div class="flex items-center gap-1.5">
                                <button type="button" onclick="openQuestionModal(${idx})"
                                        class="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 text-xs font-semibold transition flex items-center gap-1">
                                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                                    </svg>
                                    <span>Edit</span>
                                </button>
                                <button type="button" onclick="confirmDeleteQuestion(${idx})"
                                        class="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-rose-50 text-slate-700 hover:text-rose-700 text-xs font-semibold transition flex items-center gap-1">
                                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                    </svg>
                                    <span>Hapus</span>
                                </button>
                            </div>
                        </div>

                        <p class="text-sm font-medium text-slate-800 leading-relaxed mb-3">${escapeHtml(q.question)}</p>

                        ${q.image ? `
                            <div class="mb-3.5">
                                <img src="${escapeHtml(q.image)}" alt="Gambar Soal" class="max-h-48 w-auto rounded-xl border border-slate-200 bg-slate-50 object-contain">
                            </div>
                        ` : ""}

                        ${bodyHtml}
                    </div>
                `;
            }).join("");
        }

        function typeBtnClass(active, t) {
            const base = "px-3.5 py-2 rounded-xl border-2 text-xs font-bold transition flex items-center gap-1.5 ";
            const colors = {
                PG: ["border-blue-600 bg-blue-50 text-blue-800", "hover:border-blue-300"],
                PGK: ["border-indigo-500 bg-indigo-50 text-indigo-800", "hover:border-indigo-300"],
                BS: ["border-teal-500 bg-teal-50 text-teal-800", "hover:border-teal-300"],
                JODOH: ["border-purple-500 bg-purple-50 text-purple-800", "hover:border-purple-300"],
                ISIAN: ["border-cyan-500 bg-cyan-50 text-cyan-800", "hover:border-cyan-300"],
                ESSAY: ["border-amber-500 bg-amber-50 text-amber-800", "hover:border-amber-300"]
            };
            return base + (active ? colors[t][0] : "border-slate-200 bg-white text-slate-600 " + colors[t][1]);
        }

        function setQuestionType(type) {
            type = QUESTION_TYPES[type] ? type : "PG";
            document.getElementById("inputQuestionType").value = type;
            ["PG", "PGK", "BS", "JODOH", "ISIAN", "ESSAY"].forEach(t => {
                const sec = document.getElementById("qSection" + t);
                if (t === "PGK") {
                    const pgSec = document.getElementById("qSectionPG");
                    if (pgSec) pgSec.classList.toggle("hidden", !(type === "PG" || type === "PGK"));
                } else if (sec) sec.classList.toggle("hidden", t === "PG" ? !(type === "PG" || type === "PGK") : t !== type);
                const btn = document.getElementById("qTypeBtn" + t);
                if (btn) btn.className = typeBtnClass(t === type, t);
            });
            ["A", "B", "C", "D"].forEach(l => {
                const el = document.getElementById("inputOption" + l);
                if (el) el.required = type === "PG" || type === "PGK";
            });
            const hint = document.getElementById("qTypeHint");
            if (hint) hint.textContent = QUESTION_TYPES[type].formHint;
            const label = document.getElementById("inputQuestionTextLabel");
            const ta = document.getElementById("inputQuestionText");
            const keySingle = document.getElementById("qKeySingle");
            const keyMulti = document.getElementById("qKeyMulti");
            if (keySingle) keySingle.classList.toggle("hidden", type === "PGK");
            if (keyMulti) keyMulti.classList.toggle("hidden", type !== "PGK");
            if (label && ta) {
                if (type === "ISIAN") {
                    label.textContent = "Teks Pertanyaan Isian";
                    ta.placeholder = "Contoh: Hasil dari 12 + 8 adalah ...";
                } else if (type === "PGK") {
                    label.textContent = "Teks Pertanyaan (pilih semua jawaban yang benar)";
                    ta.placeholder = "Contoh: Manakah yang termasuk bilangan prima? (pilih lebih dari satu)";
                } else if (type === "ESSAY") {
                    label.textContent = "Teks Pertanyaan Essay";
                    ta.placeholder = "Tuliskan pertanyaan uraian di sini...";
                } else if (type === "BS") {
                    label.textContent = "Teks Pernyataan";
                    ta.placeholder = "Tuliskan pernyataan yang akan dinilai Benar atau Salah...";
                } else if (type === "JODOH") {
                    label.textContent = "Petunjuk / Perintah Soal";
                    ta.placeholder = "Contoh: Pasangkan negara berikut dengan ibu kotanya!";
                } else {
                    label.textContent = "Teks Pertanyaan";
                    ta.placeholder = "Tuliskan butir pertanyaan di sini...";
                }
            }
            if (type === "JODOH") {
                renderPairsEditor();
                renderDistractorsEditor();
            }
        }

        function renderPairsEditor() {
            const box = document.getElementById("qPairsContainer");
            if (!box) return;
            box.innerHTML = draftPairs.map((p, i) => `
                <div class="flex items-center gap-2">
                    <span class="w-6 h-6 rounded-full bg-purple-600 text-white text-[11px] font-bold flex items-center justify-center shrink-0">${i + 1}</span>
                    <input type="text" value="${escapeHtml(p.left)}" oninput="draftPairs[${i}].left = this.value" placeholder="Pernyataan (kolom kiri)"
                           class="flex-1 min-w-0 px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm focus:border-purple-600 outline-none transition">
                    <span class="text-purple-500 font-bold shrink-0">⇄</span>
                    <input type="text" value="${escapeHtml(p.right)}" oninput="draftPairs[${i}].right = this.value" placeholder="Pasangan benar (kolom kanan)"
                           class="flex-1 min-w-0 px-3 py-2 rounded-lg border border-emerald-300 bg-emerald-50/50 text-sm focus:border-emerald-600 outline-none transition">
                    <button type="button" onclick="removePair(${i})" ${draftPairs.length <= 1 ? "disabled" : ""}
                            class="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 disabled:opacity-30 disabled:pointer-events-none shrink-0" title="Hapus pasangan">✕</button>
                </div>
            `).join("");
            const addBtn = document.getElementById("btnAddPair");
            if (addBtn) addBtn.disabled = draftPairs.length >= 8;
        }

        function addPair() {
            if (draftPairs.length >= 8) return;
            draftPairs.push({ left: "", right: "" });
            renderPairsEditor();
        }

        function removePair(i) {
            if (draftPairs.length <= 1) return;
            draftPairs.splice(i, 1);
            renderPairsEditor();
        }

        function renderDistractorsEditor() {
            const box = document.getElementById("qDistractorsContainer");
            if (!box) return;
            if (draftDistractors.length === 0) {
                box.innerHTML = `<p class="text-[11px] text-slate-400 italic">Belum ada jawaban pengecoh. Klik "+ Tambah Pengecoh" jika ingin menambah pilihan pengecoh.</p>`;
            } else {
                box.innerHTML = draftDistractors.map((val, i) => `
                    <div class="flex items-center gap-2">
                        <span class="px-2 py-1 rounded-md bg-amber-100 border border-amber-300 text-amber-900 text-[10px] font-bold shrink-0">Pengecoh ${i + 1}</span>
                        <input type="text" value="${escapeHtml(val)}" oninput="draftDistractors[${i}] = this.value" placeholder="Teks pilihan jawaban pengecoh (kolom kanan)"
                               class="flex-1 min-w-0 px-3 py-2 rounded-lg border border-amber-300 bg-amber-50/40 text-sm focus:bg-white focus:border-amber-600 outline-none transition">
                        <button type="button" onclick="removeDistractor(${i})"
                                class="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 shrink-0" title="Hapus pengecoh">✕</button>
                    </div>
                `).join("");
            }
            const addBtn = document.getElementById("btnAddDistractor");
            if (addBtn) addBtn.disabled = draftDistractors.length >= 8;
        }

        function addDistractor() {
            if (draftDistractors.length >= 8) return;
            draftDistractors.push("");
            renderDistractorsEditor();
        }

        function removeDistractor(i) {
            draftDistractors.splice(i, 1);
            renderDistractorsEditor();
        }

        // true saat admin membuka form edit soal milik guru mana pun
        let questionModalAdminMode = false;

        function openAdminQuestionEdit(id) {
            const idx = questions.findIndex(q => q.id === id);
            if (idx < 0) return;
            questionModalAdminMode = true;
            openQuestionModal(idx);
            if (document.getElementById("questionFormModal").classList.contains("hidden")) questionModalAdminMode = false;
        }

        function openQuestionModal(editIndex = -1) {
            if (!activeTeacher && !questionModalAdminMode) return;
            syncRombelSuggestions();
            const subj = questionModalAdminMode && questions[editIndex]
                ? normalizeSubjectName(questions[editIndex].subject)
                : getActiveTeacherSubject();
            const modal = document.getElementById("questionFormModal");
            const titleEl = document.getElementById("questionModalTitle");
            document.getElementById("questionModalSubjectSubtitle").textContent = `Mata pelajaran: ${subj}`;
            document.getElementById("inputQuestionSubject").value = subj;
            document.getElementById("editQuestionIndex").value = editIndex;
            document.getElementById("questionImageFileInput").value = "";
            ["A", "B", "C", "D"].forEach(l => {
                const fEl = document.getElementById("optionImageFile" + l);
                if (fEl) fEl.value = "";
            });

            if (editIndex >= 0 && questions[editIndex]) {
                const q = normalizeQuestionRecord(questions[editIndex]);
                if (!questionModalAdminMode && q.teacherId !== activeTeacher.id) {
                    openDialog({
                        title: "Akses Ditolak",
                        message: "Soal ini dibuat oleh guru lain sehingga tidak bisa Anda ubah."
                    });
                    return;
                }
                titleEl.textContent = `Edit Soal ${QUESTION_TYPES[q.type].label} (${subj})`;
                {
                    const selR = document.getElementById("inputQuestionRombel");
                    const curR = normalizeRombelValue(q.rombel);
                    if (curR && ![...selR.options].some(o => o.value === curR)) {
                        selR.insertAdjacentHTML("beforeend", `<option value="${escapeHtml(curR)}">${escapeHtml(curR)}</option>`);
                    }
                    selR.value = curR;
                }
                document.getElementById("inputQuestionWeight").value = q.weight;
                document.getElementById("inputQuestionText").value = q.question;
                document.getElementById("inputOptionA").value = q.options.A;
                document.getElementById("inputOptionB").value = q.options.B;
                document.getElementById("inputOptionC").value = q.options.C;
                document.getElementById("inputOptionD").value = q.options.D;
                document.getElementById("inputQuestionAnswer").value = q.type === "PG" ? q.answer : "A";
                {
                    const pk = q.type === "PGK" ? parseMultiKey(q.answer) : [];
                    document.querySelectorAll(".qKeyPgkChk").forEach(c => { c.checked = pk.includes(c.value); });
                    document.getElementById("inputFillKey").value = q.type === "ISIAN" ? parseFillAnswers(q.answer).join("\n") : "";
                }
                document.getElementById("inputQuestionAnswerBS").value = q.type === "BS" ? q.answer : "A";
                document.getElementById("inputEssayKey").value = q.type === "ESSAY" ? q.answer : "";
                draftPairs = q.pairs.length >= 1
                    ? q.pairs.map(p => ({ left: p.left, right: p.right }))
                    : [{ left: "", right: "" }, { left: "", right: "" }];
                draftDistractors = Array.isArray(q.distractors) ? [...q.distractors] : [];
                setQuestionImagePreview(q.image || "");
                ["A", "B", "C", "D"].forEach(l => setOptionImagePreview(l, q.optionImages[l] || ""));
                setQuestionType(q.type);
            } else {
                titleEl.textContent = `Tambah Soal (${subj})`;
                const presetRombel = (teacherRombelFilter !== "ALL" && teacherRombelFilter !== "__ALL_ROMBEL__")
                    ? teacherRombelFilter
                    : ((teacherLevelFilter === "VII" || teacherLevelFilter === "VIII" || teacherLevelFilter === "IX")
                        ? (getKnownRombels().find(r => getRombelGradeLevel(r) === teacherLevelFilter) || `${teacherLevelFilter}-A`)
                        : "");
                document.getElementById("inputQuestionRombel").value = presetRombel;
                document.getElementById("inputQuestionWeight").value = 1;
                document.getElementById("inputQuestionText").value = "";
                document.getElementById("inputOptionA").value = "";
                document.getElementById("inputOptionB").value = "";
                document.getElementById("inputOptionC").value = "";
                document.getElementById("inputOptionD").value = "";
                document.getElementById("inputQuestionAnswer").value = "A";
                document.getElementById("inputQuestionAnswerBS").value = "A";
                document.getElementById("inputEssayKey").value = "";
                document.getElementById("inputFillKey").value = "";
                document.querySelectorAll(".qKeyPgkChk").forEach(c => { c.checked = false; });
                draftPairs = [{ left: "", right: "" }, { left: "", right: "" }];
                draftDistractors = [];
                setQuestionImagePreview("");
                ["A", "B", "C", "D"].forEach(l => setOptionImagePreview(l, ""));
                setQuestionType("PG");
            }

            modal.classList.remove("hidden");
            modal.classList.add("flex");
            modal.scrollTop = 0;
            const innerCard = modal.firstElementChild;
            if (innerCard) innerCard.scrollTop = 0;
            setTimeout(() => document.getElementById("inputQuestionText").focus({ preventScroll: true }), 50);
        }

        function closeQuestionModal() {
            questionModalAdminMode = false;
            const modal = document.getElementById("questionFormModal");
            modal.classList.add("hidden");
            modal.classList.remove("flex");
        }

        function saveQuestionForm(event) {
            event.preventDefault();
            if (!activeTeacher && !questionModalAdminMode) return;
            const editIndex = parseInt(document.getElementById("editQuestionIndex").value, 10);
            const editing = editIndex >= 0 && questions[editIndex];
            if (questionModalAdminMode && !editing) return;
            const subj = questionModalAdminMode ? normalizeSubjectName(questions[editIndex].subject) : getActiveTeacherSubject();
            const ownerId = questionModalAdminMode ? questions[editIndex].teacherId : activeTeacher.id;
            const type = document.getElementById("inputQuestionType").value || "PG";

            if (!normalizeRombelValue(document.getElementById("inputQuestionRombel").value)) {
                openDialog({
                    title: "Sasaran Kelas Belum Ditentukan",
                    message: "Pilih Target Rombel / Kelas terlebih dahulu agar soal ini tidak muncul di kelas yang salah."
                });
                return;
            }

            const raw = {
                id: editing ? questions[editIndex].id : "",
                teacherId: ownerId,
                subject: subj,
                rombel: document.getElementById("inputQuestionRombel").value,
                question: document.getElementById("inputQuestionText").value.trim(),
                image: document.getElementById("inputQuestionImageData").value || "",
                type,
                weight: document.getElementById("inputQuestionWeight").value
            };

            if (type === "PG" || type === "PGK") {
                raw.options = {
                    A: document.getElementById("inputOptionA").value.trim(),
                    B: document.getElementById("inputOptionB").value.trim(),
                    C: document.getElementById("inputOptionC").value.trim(),
                    D: document.getElementById("inputOptionD").value.trim()
                };
                raw.optionImages = {
                    A: document.getElementById("inputOptionImageA").value || "",
                    B: document.getElementById("inputOptionImageB").value || "",
                    C: document.getElementById("inputOptionImageC").value || "",
                    D: document.getElementById("inputOptionImageD").value || ""
                };
                raw.answer = type === "PGK"
                    ? Array.from(document.querySelectorAll(".qKeyPgkChk:checked")).map(c => c.value).join("|")
                    : document.getElementById("inputQuestionAnswer").value.toUpperCase();
            } else if (type === "ISIAN") {
                raw.answer = document.getElementById("inputFillKey").value;
            } else if (type === "BS") {
                raw.answer = document.getElementById("inputQuestionAnswerBS").value.toUpperCase();
            } else if (type === "ESSAY") {
                raw.answer = document.getElementById("inputEssayKey").value.trim();
            } else {
                raw.pairs = draftPairs.map(p => ({ left: (p.left || "").trim(), right: (p.right || "").trim() }));
                // Menjodohkan satu nomor: pernyataan kiri sama dengan teks soal, jadi ikut berubah saat teks soal diubah.
                const lama = editing ? questions[editIndex] : null, p1 = raw.pairs.filter(p => p.left && p.right);
                if (lama && p1.length === 1 && Array.isArray(lama.pairs) && lama.pairs.length === 1 && lama.pairs[0].left === lama.question && p1[0].left === lama.question) p1[0].left = raw.question;
                raw.distractors = draftDistractors.map(d => String(d || "").trim()).filter(Boolean);
            }

            const questionObj = normalizeQuestionRecord(raw);

            if (type === "JODOH" && !isValidQuestion(questionObj)) {
                openDialog({
                    title: "Pasangan Belum Lengkap",
                    message: "Isi kedua sisi (kiri & kanan) pasangannya. Jika hanya ada satu pasangan, tambahkan paling sedikit satu jawaban pengecoh."
                });
                return;
            }
            if (type === "PGK" && parseMultiKey(questionObj.answer).length < 2) {
                openDialog({
                    title: "Kunci PG Kompleks Belum Lengkap",
                    message: "Soal PG Kompleks harus memiliki minimal 2 jawaban benar. Centang semua pilihan yang benar, atau gunakan tipe Pilihan Ganda jika hanya ada satu jawaban benar."
                });
                return;
            }
            if (type === "ISIAN" && parseFillAnswers(questionObj.answer).length === 0) {
                openDialog({
                    title: "Jawaban Isian Belum Diisi",
                    message: "Isi minimal satu jawaban yang diterima untuk soal isian singkat."
                });
                return;
            }
            if (!isValidQuestion(questionObj)) return;

            if (editIndex >= 0 && questions[editIndex]) {
                if (!questionModalAdminMode && questions[editIndex].teacherId !== activeTeacher.id) return;
                questions[editIndex] = questionObj;
            } else {
                questions.push(questionObj);
            }

            saveQuestionsToStorage();
            closeQuestionModal();
        }

        let cardsRombel = "ALL";
        let cardsIncludeNisn = false;

        function getDefaultCbtUrl() {
            if (/^https?:/.test(location.protocol)) {
                return location.origin + location.pathname;
            }
            return "";
        }

        function normalizeCbtUrlInput(raw) {
            const val = String(raw || "").trim();
            if (!val) return "";
            if (/^https?:\/\//i.test(val)) return val;
            return "https://" + val;
        }

        function getCbtQrBaseUrl() {
            const custom = String(examConfig.cbtUrl || "").trim();
            if (custom) return custom;
            return getDefaultCbtUrl();
        }

        // QR kartu menuju /ujian/: membuka aplikasi Android bila terpasang, atau menawarkan unduhan bila belum.
        function qrAplikasi(base) {
            try {
                const u = new URL(base);
                if (!/(^|\.)github\.io$/i.test(u.hostname) || /\/ujian\/$/.test(u.pathname)) return base;
                u.pathname = u.pathname.replace(/index\.html$/i, "").replace(/\/*$/, "/") + "ujian/";
                return u.toString();
            } catch (e) { return base; }
        }
        function buildStudentQrUrl(nisn) {
            const base = qrAplikasi(getCbtQrBaseUrl());
            if (!base) return "";
            if (!cardsIncludeNisn || !nisn) return base;
            try {
                const u = new URL(base);
                u.searchParams.set("nisn", String(nisn).trim());
                return u.toString();
            } catch (e) {
                const sep = base.includes("?") ? "&" : "?";
                return base + sep + "nisn=" + encodeURIComponent(String(nisn).trim());
            }
        }

        function renderQrSvgForCard(url) {
            if (!url) {
                return `<div class="kp-qr-empty">Isi Link CBT di atas untuk QR</div>`;
            }
            if (typeof window.generateCbtQrSvg === "function") {
                const svg = window.generateCbtQrSvg(url, 2);
                if (svg) return svg;
            }
            return `<div class="kp-qr-empty">Memuat QR...</div>`;
        }

        function saveCardsCbtUrl() {
            const input = document.getElementById("cardsCbtUrlInput");
            if (!input) return;
            const raw = input.value.trim();
            if (raw) {
                const normalized = normalizeCbtUrlInput(raw);
                try {
                    const parsed = new URL(normalized);
                    if (!/^https?:$/.test(parsed.protocol)) throw new Error("invalid");
                    examConfig.cbtUrl = normalized;
                } catch (e) {
                    openDialog({
                        title: "Link CBT Tidak Valid",
                        message: "Masukkan alamat web yang valid, misalnya https://cbt.sekolah.sch.id"
                    });
                    return;
                }
            } else {
                examConfig.cbtUrl = "";
            }
            safeStorageSet(STORAGE_KEYS.EXAM_CONFIG, JSON.stringify(examConfig));
            const settingEl = document.getElementById("settingCbtUrl");
            if (settingEl) settingEl.value = examConfig.cbtUrl;
            renderCardsPanel();
        }

        function resetCardsCbtUrl() {
            examConfig.cbtUrl = "";
            safeStorageSet(STORAGE_KEYS.EXAM_CONFIG, JSON.stringify(examConfig));
            const settingEl = document.getElementById("settingCbtUrl");
            if (settingEl) settingEl.value = "";
            renderCardsPanel();
        }

        function toggleCardsIncludeNisn(checked) {
            cardsIncludeNisn = !!checked;
            renderCardsPanel();
        }

        function copyCardsCbtUrl() {
            const url = getCbtQrBaseUrl();
            if (!url) {
                openDialog({ title: "Link Belum Tersedia", message: "Isi Link CBT terlebih dahulu." });
                return;
            }
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(url).then(() => {
                    const btn = document.getElementById("copyCbtUrlBtn");
                    if (btn) {
                        const prev = btn.textContent;
                        btn.textContent = "Tersalin!";
                        setTimeout(() => { btn.textContent = prev; }, 1600);
                    }
                }).catch(() => {});
            }
        }

        function getCardStudents() {
            return registeredStudents
                .map(st => ({ ...st, className: normalizeRombelValue(st.className) }))
                .filter(st => cardsRombel === "ALL" || st.className === cardsRombel)
                .sort((a, b) => (a.className || "").localeCompare(b.className || "", "id") || String(a.name).localeCompare(String(b.name), "id"));
        }

        function buildCardsHtml(list) {
            const baseUrl = getCbtQrBaseUrl();
            const displayUrl = baseUrl.replace(/^https?:\/\//i, "").replace(/\/$/, "");
            const school = escapeHtml(examConfig.schoolName || "");
            const title = escapeHtml(examConfig.title || "");
            const sharedQrSvg = !cardsIncludeNisn ? renderQrSvgForCard(qrAplikasi(baseUrl)) : "";
            return list.map(st => {
                const ttl = [st.birthPlace, st.birthDate].filter(v => v && v !== "-").join(", ");
                const qrHtml = cardsIncludeNisn ? renderQrSvgForCard(buildStudentQrUrl(st.nisn)) : sharedQrSvg;
                return `
                    <div class="kp-card">
                        <div>
                            <div class="kp-school">${school}</div>
                            <div class="kp-title">KARTU PESERTA &bull; ${title}</div>
                        </div>
                        <div class="kp-body">
                            <div class="kp-info">
                                <div class="kp-label">NISN (untuk login ujian)</div>
                                <div class="kp-nisn">${escapeHtml(st.nisn)}</div>
                                <div class="kp-name">${escapeHtml(st.name)}</div>
                                <div class="kp-meta">Rombel: <strong>${escapeHtml(st.className || "-")}</strong>${ttl ? "<br>" + escapeHtml(ttl) : ""}</div>
                            </div>
                            <div class="kp-qr-wrap">
                                ${qrHtml}
                                <span class="kp-qr-cap">Pindai untuk ujian</span>
                            </div>
                        </div>
                        <div class="kp-foot">Scan QR / buka link CBT, masukkan NISN &amp; token dari pengawas.${displayUrl ? "<br>" + escapeHtml(displayUrl) : ""}</div>
                    </div>`;
            }).join("");
        }

        function renderCardsPanel() {
            const box = document.getElementById("adminPanel-cards");
            if (!box) return;
            const rombels = Array.from(new Set(registeredStudents.map(st => normalizeRombelValue(st.className)).filter(Boolean)))
                .sort((a, b) => a.localeCompare(b, "id"));
            if (cardsRombel !== "ALL" && !rombels.includes(cardsRombel)) cardsRombel = "ALL";
            const list = getCardStudents();
            const opts = `<option value="ALL">Semua Rombel (${registeredStudents.length} siswa)</option>` + rombels.map(r => {
                const n = registeredStudents.filter(st => normalizeRombelValue(st.className) === r).length;
                return `<option value="${escapeHtml(r)}"${cardsRombel === r ? " selected" : ""}>${escapeHtml(r)} (${n})</option>`;
            }).join("");
            const currentUrl = getCbtQrBaseUrl();
            const isCustom = !!String(examConfig.cbtUrl || "").trim();

            box.innerHTML = `
                <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div class="p-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h3 class="font-heading text-base font-bold text-slate-900">Kartu Peserta Ujian &amp; QR Code Link CBT</h3>
                            <p class="text-[11px] text-slate-500">Setiap kartu dilengkapi QR Code langsung ke halaman CBT. Satu halaman A4 memuat 8 kartu. Token ujian tidak dicetak, dibagikan oleh pengawas.</p>
                        </div>
                        <div class="flex flex-wrap items-center gap-2">
                            <select onchange="setCardsRombel(this.value)" class="px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 text-xs font-semibold text-slate-800 outline-none focus:border-blue-600">${opts}</select>
                            <button type="button" onclick="printCards()" ${list.length === 0 ? "disabled" : ""}
                                    class="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold transition disabled:opacity-40 disabled:pointer-events-none">Cetak ${list.length} Kartu</button>
                        </div>
                    </div>

                    <div class="px-4 py-3 border-b border-slate-200 bg-blue-50/40 space-y-2.5">
                        <div class="flex flex-wrap items-center gap-2">
                            <label for="cardsCbtUrlInput" class="text-[11px] font-bold uppercase tracking-wider text-slate-600 shrink-0">Link CBT (QR):</label>
                            <input type="url" id="cardsCbtUrlInput" value="${escapeHtml(currentUrl)}" placeholder="https://cbt.sekolah.sch.id"
                                   onkeydown="if(event.key==='Enter'){event.preventDefault();saveCardsCbtUrl();}"
                                   class="flex-1 min-w-[220px] px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono text-slate-800 focus:border-blue-600 outline-none">
                            <button type="button" onclick="saveCardsCbtUrl()" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold transition">Terapkan Link</button>
                            <button type="button" id="copyCbtUrlBtn" onclick="copyCardsCbtUrl()" class="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition">Salin</button>
                            ${isCustom ? `<button type="button" onclick="resetCardsCbtUrl()" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition">Reset Otomatis</button>` : ""}
                        </div>
                        <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
                            <label class="inline-flex items-center gap-2 cursor-pointer select-none font-medium">
                                <input type="checkbox" onchange="toggleCardsIncludeNisn(this.checked)" ${cardsIncludeNisn ? "checked" : ""} class="rounded border-slate-300 accent-blue-700">
                                <span>Sertakan NISN otomatis di link QR (saat dipindai, kolom NISN siswa langsung terisi)</span>
                            </label>
                            <span class="text-slate-400">${isCustom ? "Menggunakan link khusus" : (currentUrl ? "Otomatis dari alamat halaman ini" : "Buka via HTTPS atau isi link CBT di atas")}</span>
                        </div>
                    </div>

                    <div class="p-4 max-h-[62vh] overflow-y-auto bg-slate-50">
                        ${list.length === 0
                            ? `<div class="p-8 text-center text-sm text-slate-500">Belum ada data siswa. Tambahkan siswa di tab Data Siswa terlebih dahulu.</div>`
                            : `<div class="kp-grid">${buildCardsHtml(list)}</div>`}
                    </div>
                </div>`;
        }

        function setCardsRombel(val) {
            cardsRombel = val;
            renderCardsPanel();
        }

        function printCards() {
            const list = getCardStudents();
            if (list.length === 0) return;
            document.getElementById("printCardsArea").innerHTML = `<div class="kp-grid">${buildCardsHtml(list)}</div>`;
            window.print();
        }

        /* ---------- BANK SOAL ADMIN: PENGELOMPOKAN KELAS & MAPEL ---------- */
        const adminQState = {
            groupBy: "class-subject", // "class-subject" | "subject-class" | "flat"
            level: "ALL",             // "ALL" | "VII" | "VIII" | "IX" | "__ALL_LEVEL__"
            rombel: "ALL",            // "ALL" | "__ALL_ROMBEL__" | rombel name
            subject: "ALL",           // "ALL" | subject name
            teacherId: "ALL",         // "ALL" | teacher id
            type: "ALL",              // "ALL" | "PG" | "BS" | "JODOH" | "ESSAY"
            search: ""
        };
        const adminQCollapsed = {};
        const adminQExpanded = {};

        function setAdminQState(key, val) {
            adminQState[key] = val;
            if (key === "level") adminQState.rombel = "ALL";
            renderAdminQuestions();
        }

        function setAdminQSearch(val) {
            adminQState.search = String(val || "");
            renderAdminQuestions(true);
        }

        function resetAdminQFilters() {
            adminQState.level = "ALL";
            adminQState.rombel = "ALL";
            adminQState.subject = "ALL";
            adminQState.teacherId = "ALL";
            adminQState.type = "ALL";
            adminQState.search = "";
            renderAdminQuestions();
        }

        function toggleAdminQGroup(encodedKey) {
            const k = decodeURIComponent(encodedKey);
            adminQCollapsed[k] = !adminQCollapsed[k];
            renderAdminQuestions();
        }

        function setAllAdminQGroupsCollapsed(flag) {
            const entries = getFilteredAdminQuestions();
            const keys = collectAdminQGroupKeys(entries);
            keys.forEach(k => { adminQCollapsed[k] = !!flag; });
            renderAdminQuestions();
        }

        function toggleAdminQDetail(id) {
            adminQExpanded[id] = !adminQExpanded[id];
            renderAdminQuestions();
        }

        function getAdminQGradeKey(rombel) {
            const gl = getRombelGradeLevel(rombel);
            return gl || "__ALL_LEVEL__";
        }

        function getAdminQGradeMeta(key) {
            if (key === "VII") return { label: "Kelas VII", order: 1, cls: "bg-sky-50 border-sky-200 text-sky-900", pill: "bg-sky-600 text-white" };
            if (key === "VIII") return { label: "Kelas VIII", order: 2, cls: "bg-violet-50 border-violet-200 text-violet-900", pill: "bg-violet-600 text-white" };
            if (key === "IX") return { label: "Kelas IX", order: 3, cls: "bg-rose-50 border-rose-200 text-rose-900", pill: "bg-rose-600 text-white" };
            return { label: "Sasaran Kelas Belum Ditentukan", order: 4, cls: "bg-emerald-50 border-emerald-200 text-emerald-900", pill: "bg-emerald-600 text-white" };
        }

        function getFilteredAdminQuestions() {
            const needle = normalizeText(adminQState.search);
            return questions
                .map(q => normalizeQuestionRecord(q))
                .filter(q => {
                    if (adminQState.level !== "ALL" && getAdminQGradeKey(q.rombel) !== adminQState.level) return false;
                    if (adminQState.rombel !== "ALL") {
                        const r = normalizeRombelValue(q.rombel);
                        if (adminQState.rombel === "__ALL_ROMBEL__") { if (r) return false; }
                        else if (r !== adminQState.rombel) return false;
                    }
                    if (adminQState.subject !== "ALL" && normalizeSubjectName(q.subject) !== adminQState.subject) return false;
                    if (adminQState.teacherId !== "ALL" && q.teacherId !== adminQState.teacherId) return false;
                    if (adminQState.type !== "ALL" && q.type !== adminQState.type) return false;
                    if (needle) {
                        const hay = normalizeText(q.question + " " + q.subject + " " + (q.rombel || ""));
                        if (!hay.includes(needle)) return false;
                    }
                    return true;
                });
        }

        function collectAdminQGroupKeys(entries) {
            const set = new Set();
            entries.forEach(q => {
                const gk = getAdminQGradeKey(q.rombel);
                const sk = normalizeSubjectName(q.subject);
                if (adminQState.groupBy === "class-subject") {
                    set.add("L|" + gk);
                    set.add("LS|" + gk + "|" + sk);
                } else if (adminQState.groupBy === "subject-class") {
                    set.add("S|" + sk);
                    set.add("SL|" + sk + "|" + gk);
                }
            });
            return Array.from(set);
        }

        function hasActiveAdminQFilter() {
            return adminQState.level !== "ALL" ||
                adminQState.rombel !== "ALL" ||
                adminQState.subject !== "ALL" ||
                adminQState.teacherId !== "ALL" ||
                adminQState.type !== "ALL" ||
                adminQState.search.trim() !== "";
        }

        function formatTypeBreakdown(list) {
            const c = { PG: 0, PGK: 0, BS: 0, JODOH: 0, ISIAN: 0, ESSAY: 0 };
            list.forEach(q => { c[q.type] = (c[q.type] || 0) + 1; });
            const parts = [];
            if (c.PG) parts.push(`PG: ${c.PG}`);
            if (c.PGK) parts.push(`PGK: ${c.PGK}`);
            if (c.BS) parts.push(`BS: ${c.BS}`);
            if (c.JODOH) parts.push(`Jodoh: ${c.JODOH}`);
            if (c.ISIAN) parts.push(`Isian: ${c.ISIAN}`);
            if (c.ESSAY) parts.push(`Essay: ${c.ESSAY}`);
            return parts.join(" • ");
        }

        function renderAdminQuestionDetailHtml(q) {
            const imgHtml = q.image
                ? `<div class="mt-2"><img src="${escapeHtml(q.image)}" alt="Gambar Soal" class="max-h-40 w-auto rounded-lg border border-slate-200 bg-white object-contain"></div>`
                : "";
            if (q.type === "BS") {
                return `${imgHtml}<div class="mt-2 flex flex-wrap gap-2 text-xs">
                    <span class="px-2.5 py-1 rounded-lg border ${q.answer === "A" ? "bg-emerald-50 border-emerald-300 text-emerald-800 font-bold" : "bg-slate-50 border-slate-200 text-slate-500"}">✓ Benar${q.answer === "A" ? " (Kunci)" : ""}</span>
                    <span class="px-2.5 py-1 rounded-lg border ${q.answer === "B" ? "bg-emerald-50 border-emerald-300 text-emerald-800 font-bold" : "bg-slate-50 border-slate-200 text-slate-500"}">✕ Salah${q.answer === "B" ? " (Kunci)" : ""}</span>
                </div>`;
            }
            if (q.type === "ISIAN") {
                return `${imgHtml}<div class="mt-2 p-2.5 rounded-lg border border-cyan-200 bg-cyan-50/70 text-xs text-cyan-950 flex flex-wrap items-center gap-1.5">
                    <span class="font-bold text-cyan-800">Jawaban diterima:</span> ${parseFillAnswers(q.answer).map(x => `<span class="px-2 py-0.5 rounded-md bg-white border border-cyan-300 font-semibold">${escapeHtml(x)}</span>`).join("")}
                </div>`;
            }
            if (q.type === "ESSAY") {
                return `${imgHtml}<div class="mt-2 p-2.5 rounded-lg border border-amber-200 bg-amber-50/70 text-xs text-amber-950">
                    <span class="font-bold text-amber-800">Pedoman:</span> ${q.answer ? escapeHtml(q.answer).replace(/\n/g, "<br>") : "<em class='text-slate-500'>Tidak diisi</em>"}
                </div>`;
            }
            if (q.type === "JODOH") {
                const dist = (q.distractors && q.distractors.length)
                    ? `<div class="mt-1.5 text-[11px] text-amber-900"><strong>Pengecoh:</strong> ${q.distractors.map(escapeHtml).join(", ")}</div>`
                    : "";
                return `${imgHtml}<div class="mt-2 space-y-1 text-xs">
                    ${q.pairs.map((p, idx) => `<div class="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 flex flex-wrap items-center gap-1.5">
                        <span class="font-bold text-purple-700">${idx + 1}.</span>
                        <span>${escapeHtml(p.left)}</span>
                        <span class="text-purple-500 font-bold">⇄</span>
                        <span class="font-semibold text-emerald-800">${escapeHtml(p.right)}</span>
                    </div>`).join("")}
                    ${dist}
                </div>`;
            }
            return `${imgHtml}<div class="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                ${["A", "B", "C", "D"].map(l => {
                    const isKey = isKeyLetter(q, l);
                    const optImg = (q.optionImages && q.optionImages[l]) || "";
                    return `<div class="px-2.5 py-1.5 rounded-lg border ${isKey ? "bg-emerald-50 border-emerald-300 text-emerald-950 font-semibold" : "bg-slate-50 border-slate-200 text-slate-600"}">
                        <span class="font-bold mr-1">${l}.</span>${escapeHtml(q.options[l] || "")}${isKey ? ` <span class="text-[10px] font-bold text-emerald-700">(Kunci)</span>` : ""}
                        ${optImg ? `<img src="${escapeHtml(optImg)}" alt="Opsi ${l}" class="mt-1 max-h-16 rounded border border-slate-200 bg-white">` : ""}
                    </div>`;
                }).join("")}
            </div>`;
        }

        function renderAdminQuestionRowHtml(q, num, teacherNameFn) {
            const meta = QUESTION_TYPES[q.type] || QUESTION_TYPES.PG;
            const isOpen = !!adminQExpanded[q.id];
            const preview = !isOpen && q.question.length > 150 ? q.question.slice(0, 150) + "..." : q.question;
            const gb = getGradeBadgeStyle(getRombelGradeLevel(q.rombel));
            const rombelBadge = q.rombel
                ? `<span class="px-2 py-0.5 rounded-md bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-bold">${escapeHtml(q.rombel)}</span>`
                : `<span class="px-2 py-0.5 rounded-md bg-rose-50 border border-rose-300 text-rose-700 text-[11px] font-bold">⚠ Sasaran belum ditentukan</span>`;
            const safeId = escapeHtml(q.id);
            return `
                <div class="flex items-start gap-3 p-3.5 border-t border-slate-100 first:border-t-0 hover:bg-slate-50/60 transition">
                    <span class="w-7 h-7 rounded-lg bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">${num}</span>
                    <div class="flex-1 min-w-0">
                        <div class="flex flex-wrap items-center gap-1.5 mb-1">
                            <span class="px-2 py-0.5 rounded-md border text-[11px] font-bold ${meta.badge}">${meta.label}</span>
                            <span class="px-2 py-0.5 rounded-md bg-indigo-50 border border-indigo-200 text-indigo-800 text-[11px] font-bold">${escapeHtml(q.subject)}</span>
                            <span class="px-2 py-0.5 rounded-md border text-[11px] font-bold ${gb.cls}">${escapeHtml(gb.label)}</span>
                            ${rombelBadge}
                            <span class="px-1.5 py-0.5 rounded-md bg-yellow-50 border border-yellow-200 text-yellow-800 text-[10px] font-bold">Bobot ${q.weight}</span>
                            ${q.image ? `<span class="px-1.5 py-0.5 rounded-md bg-blue-50 border border-blue-200 text-blue-700 text-[10px] font-semibold">Gambar</span>` : ""}
                            <span class="text-[11px] text-slate-500">&bull; ${escapeHtml(teacherNameFn(q.teacherId))}</span>
                        </div>
                        <p class="text-sm text-slate-800 leading-snug break-words">${escapeHtml(preview)}</p>
                        ${isOpen ? renderAdminQuestionDetailHtml(q) : ""}
                    </div>
                    <div class="flex items-center gap-1 shrink-0">
                        <button type="button" onclick="toggleAdminQDetail('${safeId}')"
                                class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 text-xs font-semibold transition">${isOpen ? "Tutup" : "Detail"}</button>
                        <button type="button" onclick="openAdminQuestionEdit('${safeId}')"
                                class="px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold transition">Edit</button>
                        <button type="button" onclick="confirmAdminDeleteQuestion('${safeId}')"
                                class="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition">Hapus</button>
                    </div>
                </div>`;
        }

        function renderAdminQuestions(preserveSearchFocus) {
            const box = document.getElementById("adminPanel-questions");
            if (!box) return;
            const prevFocusEl = preserveSearchFocus ? document.getElementById("adminQSearchInput") : null;
            const selStart = prevFocusEl ? prevFocusEl.selectionStart : null;

            const teacherName = id => {
                const t = teachers.find(x => x.id === id);
                return t ? t.name : "(akun guru sudah dihapus)";
            };

            const allEntries = questions.map(q => normalizeQuestionRecord(q));
            const allSubjects = Array.from(new Set(allEntries.map(q => normalizeSubjectName(q.subject)))).sort((a, b) => a.localeCompare(b, "id"));
            if (adminQState.subject !== "ALL" && !allSubjects.includes(adminQState.subject)) adminQState.subject = "ALL";
            if (adminQState.teacherId !== "ALL" && !teachers.some(t => t.id === adminQState.teacherId)) adminQState.teacherId = "ALL";

            const rombelPool = allEntries.filter(q => adminQState.level === "ALL" || getAdminQGradeKey(q.rombel) === adminQState.level);
            const allRombels = Array.from(new Set(rombelPool.map(q => normalizeRombelValue(q.rombel)).filter(Boolean))).sort((a, b) => a.localeCompare(b, "id"));
            const hasLintasRombel = rombelPool.some(q => !normalizeRombelValue(q.rombel));
            if (adminQState.rombel !== "ALL" && adminQState.rombel !== "__ALL_ROMBEL__" && !allRombels.includes(adminQState.rombel)) {
                adminQState.rombel = "ALL";
            }

            const shown = getFilteredAdminQuestions();
            const filtered = hasActiveAdminQFilter();

            const levelDefs = [
                { key: "ALL", label: "Semua Kelas", on: "bg-blue-700 text-white border-blue-700", off: "bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200" },
                { key: "VII", label: "Kelas VII", on: "bg-sky-700 text-white border-sky-700", off: "bg-sky-50 text-sky-800 border-sky-200 hover:bg-sky-100" },
                { key: "VIII", label: "Kelas VIII", on: "bg-violet-700 text-white border-violet-700", off: "bg-violet-50 text-violet-800 border-violet-200 hover:bg-violet-100" },
                { key: "IX", label: "Kelas IX", on: "bg-rose-700 text-white border-rose-700", off: "bg-rose-50 text-rose-800 border-rose-200 hover:bg-rose-100" },
                { key: "__ALL_LEVEL__", label: "Belum Ditentukan", on: "bg-emerald-700 text-white border-emerald-700", off: "bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100" }
            ];
            const levelChipsHtml = levelDefs.map(lv => {
                const n = allEntries.filter(q => lv.key === "ALL" || getAdminQGradeKey(q.rombel) === lv.key).length;
                if (lv.key === "__ALL_LEVEL__" && n === 0 && adminQState.level !== lv.key) return "";
                const active = adminQState.level === lv.key;
                return `<button type="button" onclick="setAdminQState('level','${lv.key}')"
                        class="px-3 py-1 rounded-lg border text-[11px] font-bold transition ${active ? lv.on : lv.off}">${lv.label} (${n})</button>`;
            }).join("");

            const subjectOpts = `<option value="ALL">Semua Mapel (${allSubjects.length})</option>` + allSubjects.map(s => {
                const n = allEntries.filter(q => normalizeSubjectName(q.subject) === s).length;
                return `<option value="${escapeHtml(s)}"${adminQState.subject === s ? " selected" : ""}>${escapeHtml(s)} (${n})</option>`;
            }).join("");

            const rombelOpts = `<option value="ALL">Semua Rombel</option>` +
                (hasLintasRombel ? `<option value="__ALL_ROMBEL__"${adminQState.rombel === "__ALL_ROMBEL__" ? " selected" : ""}>Belum Ditentukan (${rombelPool.filter(q => !normalizeRombelValue(q.rombel)).length})</option>` : "") +
                allRombels.map(r => {
                    const n = rombelPool.filter(q => normalizeRombelValue(q.rombel) === r).length;
                    return `<option value="${escapeHtml(r)}"${adminQState.rombel === r ? " selected" : ""}>${escapeHtml(r)} (${n})</option>`;
                }).join("");

            const teacherOpts = `<option value="ALL">Semua Guru (${allEntries.length})</option>` + teachers.map(t => {
                const n = allEntries.filter(q => q.teacherId === t.id).length;
                return `<option value="${escapeHtml(t.id)}"${adminQState.teacherId === t.id ? " selected" : ""}>${escapeHtml(t.name)} — ${escapeHtml(t.subject)} (${n})</option>`;
            }).join("");

            const typeOpts = [
                ["ALL", "Semua Tipe"],
                ["PG", "Pilihan Ganda"],
                ["PGK", "PG Kompleks"],
                ["BS", "Benar / Salah"],
                ["JODOH", "Menjodohkan"],
                ["ISIAN", "Isian Singkat"],
                ["ESSAY", "Essay / Uraian"]
            ].map(([k, l]) => `<option value="${k}"${adminQState.type === k ? " selected" : ""}>${l}</option>`).join("");

            const grpBtn = (mode, label) => {
                const on = adminQState.groupBy === mode;
                return `<button type="button" onclick="setAdminQState('groupBy','${mode}')"
                        class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition ${on ? "bg-white text-blue-700 shadow-sm" : "text-slate-600 hover:text-slate-900"}">${label}</button>`;
            };

            const chevSvg = collapsed => `<svg class="w-4 h-4 shrink-0 transition-transform ${collapsed ? "-rotate-90" : ""}" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"></path></svg>`;

            let contentHtml = "";
            if (shown.length === 0) {
                contentHtml = `
                    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-10 text-center">
                        <p class="text-sm font-semibold text-slate-700">${allEntries.length === 0 ? "Belum ada soal di bank soal." : "Tidak ada soal yang cocok dengan filter ini."}</p>
                        ${filtered ? `<button type="button" onclick="resetAdminQFilters()" class="mt-3 px-4 py-2 rounded-xl bg-blue-700 text-white text-xs font-semibold">Reset Filter</button>` : ""}
                    </div>`;
            } else if (adminQState.groupBy === "class-subject") {
                const byClass = {};
                shown.forEach(q => {
                    const gk = getAdminQGradeKey(q.rombel);
                    if (!byClass[gk]) byClass[gk] = [];
                    byClass[gk].push(q);
                });
                const classKeys = Object.keys(byClass).sort((a, b) => getAdminQGradeMeta(a).order - getAdminQGradeMeta(b).order);

                contentHtml = `<div class="space-y-4">` + classKeys.map(gk => {
                    const cList = byClass[gk];
                    const cm = getAdminQGradeMeta(gk);
                    const cKey = "L|" + gk;
                    const cClosed = !!adminQCollapsed[cKey];
                    const bySubj = {};
                    cList.forEach(q => {
                        const sk = normalizeSubjectName(q.subject);
                        if (!bySubj[sk]) bySubj[sk] = [];
                        bySubj[sk].push(q);
                    });
                    const subjKeys = Object.keys(bySubj).sort((a, b) => a.localeCompare(b, "id"));

                    const subHtml = cClosed ? "" : `<div class="p-3 sm:p-4 space-y-3 bg-slate-50/70">` + subjKeys.map(sk => {
                        const sList = bySubj[sk].slice().sort((a, b) => (a.rombel || "").localeCompare(b.rombel || "", "id"));
                        const sKey = "LS|" + gk + "|" + sk;
                        const sClosed = !!adminQCollapsed[sKey];
                        const rombelsInSubj = Array.from(new Set(sList.map(q => q.rombel || "Semua Rombel"))).sort();
                        return `
                            <div class="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
                                <button type="button" onclick="toggleAdminQGroup('${encodeURIComponent(sKey).replace(/'/g, "%27")}')"
                                        class="w-full px-4 py-2.5 bg-indigo-50/70 hover:bg-indigo-50 border-b border-indigo-100 flex flex-wrap items-center justify-between gap-2 text-left transition">
                                    <div class="flex flex-wrap items-center gap-2">
                                        <span class="text-indigo-700">${chevSvg(sClosed)}</span>
                                        <span class="font-heading text-sm font-bold text-indigo-950">${escapeHtml(sk)}</span>
                                        <span class="px-2 py-0.5 rounded-full bg-indigo-600 text-white text-[11px] font-bold">${sList.length} soal</span>
                                        ${rombelsInSubj.map(rb => `<span class="px-2 py-0.5 rounded-md bg-white border border-indigo-200 text-indigo-800 text-[10px] font-semibold">${escapeHtml(rb)}</span>`).join("")}
                                    </div>
                                    <span class="text-[11px] font-semibold text-indigo-700/80">${escapeHtml(formatTypeBreakdown(sList))}</span>
                                </button>
                                ${sClosed ? "" : `<div>${sList.map((q, idx) => renderAdminQuestionRowHtml(q, idx + 1, teacherName)).join("")}</div>`}
                            </div>`;
                    }).join("") + `</div>`;

                    return `
                        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                            <button type="button" onclick="toggleAdminQGroup('${encodeURIComponent(cKey).replace(/'/g, "%27")}')"
                                    class="w-full px-4 sm:px-5 py-3.5 border-b ${cClosed ? "border-transparent" : "border-slate-200"} ${cm.cls} flex flex-wrap items-center justify-between gap-2 text-left transition">
                                <div class="flex flex-wrap items-center gap-2.5">
                                    ${chevSvg(cClosed)}
                                    <span class="font-heading text-base font-extrabold">${escapeHtml(cm.label)}</span>
                                    <span class="px-2.5 py-0.5 rounded-full text-xs font-bold ${cm.pill}">${cList.length} soal</span>
                                    <span class="text-xs font-semibold opacity-80">&bull; ${subjKeys.length} mapel</span>
                                </div>
                                <span class="text-[11px] font-bold opacity-80">${escapeHtml(formatTypeBreakdown(cList))}</span>
                            </button>
                            ${subHtml}
                        </div>`;
                }).join("") + `</div>`;
            } else if (adminQState.groupBy === "subject-class") {
                const bySubj = {};
                shown.forEach(q => {
                    const sk = normalizeSubjectName(q.subject);
                    if (!bySubj[sk]) bySubj[sk] = [];
                    bySubj[sk].push(q);
                });
                const subjKeys = Object.keys(bySubj).sort((a, b) => a.localeCompare(b, "id"));

                contentHtml = `<div class="space-y-4">` + subjKeys.map(sk => {
                    const sList = bySubj[sk];
                    const sKey = "S|" + sk;
                    const sClosed = !!adminQCollapsed[sKey];
                    const byClass = {};
                    sList.forEach(q => {
                        const gk = getAdminQGradeKey(q.rombel);
                        if (!byClass[gk]) byClass[gk] = [];
                        byClass[gk].push(q);
                    });
                    const classKeys = Object.keys(byClass).sort((a, b) => getAdminQGradeMeta(a).order - getAdminQGradeMeta(b).order);

                    const subHtml = sClosed ? "" : `<div class="p-3 sm:p-4 space-y-3 bg-slate-50/70">` + classKeys.map(gk => {
                        const cList = byClass[gk].slice().sort((a, b) => (a.rombel || "").localeCompare(b.rombel || "", "id"));
                        const cm = getAdminQGradeMeta(gk);
                        const cKey = "SL|" + sk + "|" + gk;
                        const cClosed = !!adminQCollapsed[cKey];
                        return `
                            <div class="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
                                <button type="button" onclick="toggleAdminQGroup('${encodeURIComponent(cKey).replace(/'/g, "%27")}')"
                                        class="w-full px-4 py-2.5 ${cm.cls} border-b border-slate-200/70 flex flex-wrap items-center justify-between gap-2 text-left transition">
                                    <div class="flex flex-wrap items-center gap-2">
                                        ${chevSvg(cClosed)}
                                        <span class="font-heading text-sm font-bold">${escapeHtml(cm.label)}</span>
                                        <span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${cm.pill}">${cList.length} soal</span>
                                    </div>
                                    <span class="text-[11px] font-semibold opacity-80">${escapeHtml(formatTypeBreakdown(cList))}</span>
                                </button>
                                ${cClosed ? "" : `<div>${cList.map((q, idx) => renderAdminQuestionRowHtml(q, idx + 1, teacherName)).join("")}</div>`}
                            </div>`;
                    }).join("") + `</div>`;

                    return `
                        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                            <button type="button" onclick="toggleAdminQGroup('${encodeURIComponent(sKey).replace(/'/g, "%27")}')"
                                    class="w-full px-4 sm:px-5 py-3.5 border-b ${sClosed ? "border-transparent" : "border-slate-200"} bg-indigo-50 text-indigo-950 flex flex-wrap items-center justify-between gap-2 text-left transition">
                                <div class="flex flex-wrap items-center gap-2.5">
                                    ${chevSvg(sClosed)}
                                    <span class="font-heading text-base font-extrabold">${escapeHtml(sk)}</span>
                                    <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-700 text-white">${sList.length} soal</span>
                                    <span class="text-xs font-semibold text-indigo-800">&bull; ${classKeys.length} kelompok kelas</span>
                                </div>
                                <span class="text-[11px] font-bold text-indigo-800">${escapeHtml(formatTypeBreakdown(sList))}</span>
                            </button>
                            ${subHtml}
                        </div>`;
                }).join("") + `</div>`;
            } else {
                contentHtml = `
                    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        ${shown.map((q, idx) => renderAdminQuestionRowHtml(q, idx + 1, teacherName)).join("")}
                    </div>`;
            }

            const selCls = "px-2.5 py-1.5 rounded-lg border border-slate-300 bg-slate-50 text-xs font-semibold text-slate-800 outline-none focus:border-blue-600";
            const clearLabel = filtered ? `Hapus Soal Terfilter (${shown.length})` : `Hapus Semua Soal (${allEntries.length})`;
            const showCollapseBtns = adminQState.groupBy !== "flat" && shown.length > 0;

            box.innerHTML = `
                <div class="space-y-4">
                    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 space-y-3.5">
                        <div class="flex flex-wrap items-start justify-between gap-3">
                            <div>
                                <h3 class="font-heading text-base font-bold text-slate-900">Bank Soal Semua Guru</h3>
                                <p class="text-[11px] text-slate-500 mt-0.5">Dikelompokkan berdasarkan kelas &amp; mata pelajaran. Menampilkan <strong>${shown.length}</strong> dari <strong>${allEntries.length}</strong> soal${shown.length ? ` (${escapeHtml(formatTypeBreakdown(shown))})` : ""}.</p>
                            </div>
                            <div class="flex flex-wrap items-center gap-2">
                                <div class="inline-flex p-0.5 rounded-xl bg-slate-100 border border-slate-200">
                                    ${grpBtn("class-subject", "Kelas → Mapel")}
                                    ${grpBtn("subject-class", "Mapel → Kelas")}
                                    ${grpBtn("flat", "Daftar")}
                                </div>
                                ${showCollapseBtns ? `
                                    <button type="button" onclick="setAllAdminQGroupsCollapsed(false)" class="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[11px] font-semibold text-slate-700 transition">Buka Semua</button>
                                    <button type="button" onclick="setAllAdminQGroupsCollapsed(true)" class="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[11px] font-semibold text-slate-700 transition">Tutup Semua</button>
                                ` : ""}
                                <button type="button" onclick="confirmAdminClearQuestions()" ${shown.length === 0 ? "disabled" : ""}
                                        class="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition disabled:opacity-40 disabled:pointer-events-none">${clearLabel}</button>
                            </div>
                        </div>

                        <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-1.5">
                            <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500 mr-1">Kelas:</span>
                            ${levelChipsHtml}
                        </div>

                        <div class="flex flex-wrap items-center gap-2">
                            <select onchange="setAdminQState('subject', this.value)" title="Filter Mapel" class="${selCls}">${subjectOpts}</select>
                            <select onchange="setAdminQState('rombel', this.value)" title="Filter Rombel" class="${selCls}">${rombelOpts}</select>
                            <select onchange="setAdminQState('teacherId', this.value)" title="Filter Guru" class="${selCls}">${teacherOpts}</select>
                            <select onchange="setAdminQState('type', this.value)" title="Filter Tipe Soal" class="${selCls}">${typeOpts}</select>
                            <div class="relative flex-1 min-w-[170px]">
                                <svg class="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                                <input type="text" id="adminQSearchInput" value="${escapeHtml(adminQState.search)}" oninput="setAdminQSearch(this.value)" placeholder="Cari isi soal..."
                                       class="w-full pl-8 pr-3 py-1.5 rounded-lg border border-slate-300 bg-slate-50 text-xs text-slate-800 focus:bg-white focus:border-blue-600 outline-none">
                            </div>
                            ${filtered ? `<button type="button" onclick="resetAdminQFilters()" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-semibold transition">Reset Filter</button>` : ""}
                        </div>
                    </div>

                    ${contentHtml}
                </div>`;

            if (preserveSearchFocus) {
                const nextEl = document.getElementById("adminQSearchInput");
                if (nextEl) {
                    nextEl.focus();
                    if (selStart !== null) {
                        try { nextEl.setSelectionRange(selStart, selStart); } catch (e) {}
                    }
                }
            }
        }

        function confirmAdminDeleteQuestion(id) {
            const target = questions.find(q => q.id === id);
            if (!target) return;
            openDialog({
                title: "Hapus Soal?",
                message: `Butir soal ini (${target.subject}${target.rombel ? " - " + target.rombel : ""}) akan dihapus permanen dari bank soal.`,
                showCancel: true,
                confirmText: "Ya, Hapus",
                onConfirm: () => {
                    questions = questions.filter(q => q.id !== id);
                    saveQuestionsToStorage();
                    renderAdminQuestions();
                }
            });
        }

        function confirmAdminClearQuestions() {
            const filtered = hasActiveAdminQFilter();
            const targets = getFilteredAdminQuestions();
            if (targets.length === 0) return;
            const targetIds = new Set(targets.map(q => q.id));
            openDialog({
                title: filtered ? "Hapus Soal Terfilter?" : "Hapus SEMUA Soal?",
                message: filtered
                    ? `${targets.length} butir soal yang sesuai filter saat ini akan dihapus permanen. Soal lain di luar filter tidak terhapus.`
                    : `${targets.length} butir soal milik semua guru akan dihapus permanen.`,
                showCancel: true,
                confirmText: "Ya, Hapus",
                onConfirm: () => {
                    questions = filtered ? questions.filter(q => !targetIds.has(q.id)) : [];
                    saveQuestionsToStorage();
                    renderAdminQuestions();
                }
            });
        }

        function confirmDeleteQuestion(index) {
            if (!activeTeacher) return;
            const subj = getActiveTeacherSubject();
            const target = questions[index];
            if (!target || target.teacherId !== activeTeacher.id) return;

            openDialog({
                title: "Hapus Soal?",
                message: `Butir soal mapel ${subj} ini akan dihapus permanen dari bank soal.`,
                showCancel: true,
                confirmText: "Ya, Hapus",
                onConfirm: () => {
                    questions.splice(index, 1);
                    saveQuestionsToStorage();
                }
            });
        }

        function confirmClearTeacherSubjectQuestions() {
            if (!activeTeacher) return;
            const subj = getActiveTeacherSubject();
            const count = questions.filter(q => q.teacherId === activeTeacher.id).length;
            if (count === 0) return;

            openDialog({
                title: `Hapus Semua Soal ${subj}?`,
                message: `${count} butir soal milik akun Anda (${subj}) akan dihapus. Soal guru lain tidak akan terhapus.`,
                showCancel: true,
                confirmText: "Ya, Hapus Semua Soal Saya",
                onConfirm: () => {
                    questions = questions.filter(q => q.teacherId !== activeTeacher.id);
                    saveQuestionsToStorage();
                }
            });
        }

        function downloadQuestionTemplateCSV(templateType = "PG") {
            const subj = getActiveTeacherSubject();
            const safeSubj = subj.toLowerCase().replace(/\s+/g, "_");
            let csvContent = "";
            let fileName = "";

            if (templateType === "BS") {
                csvContent =
                    "tipe,pertanyaan,kunci,rombel\n" +
                    `"BS","Contoh pernyataan Benar/Salah ${subj} untuk Kelas VII (VII-A) ...","Benar","VII-A"\n` +
                    `"BS","Contoh pernyataan Benar/Salah ${subj} untuk Kelas VIII (VIII-A) ...","Salah","VIII-A"\n` +
                    `"BS","Contoh pernyataan Benar/Salah ${subj} untuk Kelas IX (IX-A) ...","Benar","IX-A"\n`;
                fileName = `template_benar_salah_${safeSubj}.csv`;
            } else if (templateType === "JODOH") {
                csvContent =
                    "tipe,pertanyaan,pasangan,pengecoh,rombel\n" +
                    `"JODOH","Pasangkan pernyataan kiri dengan jawaban kanan (${subj} Kelas VII)!","Kiri 1=Kanan 1|Kiri 2=Kanan 2|Kiri 3=Kanan 3|Kiri 4=Kanan 4|Kiri 5=Kanan 5","Pengecoh 1|Pengecoh 2","VII-A"\n` +
                    `"JODOH","Pasangkan pernyataan kiri dengan jawaban kanan (${subj} Kelas VIII)!","Istilah A=Arti A|Istilah B=Arti B|Istilah C=Arti C","Pengecoh X|Pengecoh Y","VIII-A"\n` +
                    `"JODOH","Pasangkan pernyataan kiri dengan jawaban kanan (${subj} Kelas IX)!","Konsep 1=Penjelasan 1|Konsep 2=Penjelasan 2","Pengecoh Z","IX-A"\n`;
                fileName = `template_menjodohkan_${safeSubj}.csv`;
            } else if (templateType === "PGK") {
                csvContent =
                    "tipe,pertanyaan,a,b,c,d,kunci,rombel,bobot\n" +
                    `"PGK","Contoh PG Kompleks ${subj} (pilih semua jawaban yang benar) ...","Pilihan A","Pilihan B","Pilihan C","Pilihan D","A|C","VII-A","2"\n` +
                    `"PGK","Contoh PG Kompleks ${subj} dengan tiga jawaban benar ...","Pilihan A","Pilihan B","Pilihan C","Pilihan D","A|B|D","VIII-A","2"\n`;
                fileName = `template_pg_kompleks_${safeSubj}.csv`;
            } else if (templateType === "ISIAN") {
                csvContent =
                    "tipe,pertanyaan,kunci,rombel,bobot\n" +
                    `"ISIAN","Hasil dari 12 + 8 adalah ...","20|dua puluh","VII-A","1"\n` +
                    `"ISIAN","Ibu kota negara Indonesia adalah ...","Jakarta","VIII-A","1"\n`;
                fileName = `template_isian_singkat_${safeSubj}.csv`;
            } else if (templateType === "ESSAY") {
                csvContent =
                    "tipe,pertanyaan,pedoman_jawaban,rombel,bobot\n" +
                    `"ESSAY","Jelaskan secara singkat materi ${subj} untuk Kelas VII!","Poin 1: ...; Poin 2: ...","VII-A","5"\n` +
                    `"ESSAY","Uraikan langkah penyelesaian soal ${subj} untuk Kelas VIII!","Langkah 1: ...; Langkah 2: ...","VIII-A","5"\n` +
                    `"ESSAY","Analisislah permasalahan ${subj} untuk Kelas IX!","Kriteria jawaban lengkap dan runtut.","IX-A","10"\n`;
                fileName = `template_essay_${safeSubj}.csv`;
            } else {
                csvContent =
                    "tipe,pertanyaan,a,b,c,d,kunci,rombel\n" +
                    `"PG","Contoh soal Pilihan Ganda ${subj} khusus Kelas VII (VII-A) ...","Pilihan A","Pilihan B","Pilihan C","Pilihan D","A","VII-A"\n` +
                    `"PG","Contoh soal Pilihan Ganda ${subj} khusus Kelas VIII (VIII-A) ...","Pilihan A","Pilihan B","Pilihan C","Pilihan D","B","VIII-A"\n` +
                    `"PG","Contoh soal Pilihan Ganda ${subj} khusus Kelas IX (IX-A) ...","Pilihan A","Pilihan B","Pilihan C","Pilihan D","C","IX-A"\n`;
                fileName = `template_pilihan_ganda_${safeSubj}.csv`;
            }

            const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = fileName;
            link.click();
            URL.revokeObjectURL(url);
        }

        function exportQuestionsJSON() {
            if (!activeTeacher) return;
            const subj = getActiveTeacherSubject();
            const mine = questions.filter(q => q.teacherId === activeTeacher.id);
            if (mine.length === 0) {
                openDialog({
                    title: "Soal Mapel Kosong",
                    message: `Tidak ada soal untuk mapel ${subj} yang bisa diekspor.`
                });
                return;
            }
            const dataStr = JSON.stringify(mine, null, 2);
            const blob = new Blob([dataStr], { type: "application/json" });
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = `bank_soal_${subj.toLowerCase().replace(/\s+/g, "_")}.json`;
            link.click();
            URL.revokeObjectURL(url);
        }

        // "Kiri 1=Kanan 1|Kiri 2=Kanan 2" -> [{left, right}, ...]
        function parsePairsString(str) {
            return String(str || "").split("|").map(part => {
                const k = part.indexOf("=");
                if (k < 0) return null;
                return { left: part.slice(0, k).trim(), right: part.slice(k + 1).trim() };
            }).filter(p => p && p.left && p.right);
        }

        // Kunci Benar/Salah dari kata (CSV) atau huruf A/B (hasil ekspor aplikasi ini)
        function parseBsAnswer(raw, fromLetters) {
            const v = String(raw || "").trim().toLowerCase();
            if (fromLetters) return v === "b" ? "B" : "A";
            if (["salah", "false", "s", "tidak"].includes(v)) return "B";
            return "A";
        }

        function handleQuestionFileUpload(event) {
            const file = event.target.files[0];
            if (!file || !activeTeacher) return;
            const subj = getActiveTeacherSubject();

            const reader = new FileReader();
            reader.onload = function(e) {
                try {
                    const content = e.target.result.trim();
                    let importedQuestions = [];
                    // Kunci kosong dulu diam-diam dianggap A. Sekarang ditolak dengan nomor barisnya.
                    const tanpaKunci = [];
                    const kunciSah = (tipe, raw) => {
                        const v = String(raw == null ? "" : raw).trim().toUpperCase();
                        if (tipe === "BS") return ["BENAR", "SALAH", "B", "S", "A", "TRUE", "FALSE", "TIDAK"].includes(v);
                        return tipe === "PG" ? ["A", "B", "C", "D"].includes(v) : true;
                    };

                    if (file.name.toLowerCase().endsWith(".json")) {
                        const jsonData = JSON.parse(content);
                        if (!Array.isArray(jsonData)) throw new Error("Format JSON bank soal harus berupa array.");

                        importedQuestions = jsonData.map((item, no) => {
                            if (!kunciSah(String(item.type || item.tipe || "PG").trim().toUpperCase(), item.answer || item.kunci || item.jawaban)) tanpaKunci.push(no + 1);
                            const qText = String(item.question || item.pertanyaan || item.soal || "").trim();
                            const imgData = String(item.image || item.gambar || "").trim();
                            const opts = item.options || {};
                            const optImgs = item.optionImages || {};
                            const optA = String(opts.A || opts.a || item.a || item.A || "").trim();
                            const optB = String(opts.B || opts.b || item.b || item.B || "").trim();
                            const optC = String(opts.C || opts.c || item.c || item.C || "").trim();
                            const optD = String(opts.D || opts.d || item.d || item.D || "").trim();
                            const rawAns = item.answer || item.kunci || item.jawaban || ((String(item.type || item.tipe || "PG").trim().toUpperCase() === "ISIAN") ? "" : "A");
                            const rombelVal = item.rombel || item.kelas || item.targetRombel || "";
                            const typeVal = String(item.type || item.tipe || "PG").trim().toUpperCase();

                            let pairs = [];
                            const rawPairs = item.pairs || item.pasangan;
                            if (Array.isArray(rawPairs)) {
                                pairs = rawPairs.map(p => typeof p === "string"
                                    ? (parsePairsString(p)[0] || null)
                                    : { left: String(p.left || p.kiri || "").trim(), right: String(p.right || p.kanan || "").trim() }
                                ).filter(Boolean);
                            } else if (typeof rawPairs === "string") {
                                pairs = parsePairsString(rawPairs);
                            }
                            const rawDist = item.distractors || item.pengecoh;
                            const distractors = Array.isArray(rawDist)
                                ? rawDist.map(d => String(d || "").trim()).filter(Boolean)
                                : (typeof rawDist === "string" ? rawDist.split("|").map(s => s.trim()).filter(Boolean) : []);

                            const ans = typeVal === "BS"
                                ? parseBsAnswer(rawAns, !!item.options)
                                : (typeVal === "ISIAN"
                                    ? parseFillAnswers(rawAns).join("|")
                                    : (typeVal === "PGK"
                                        ? parseMultiKey(rawAns).join("|")
                                        : String(rawAns).trim().toUpperCase()));

                            return normalizeQuestionRecord({
                                subject: subj,
                                rombel: rombelVal,
                                question: qText,
                                image: imgData,
                                weight: item.weight !== undefined ? item.weight : item.bobot,
                                type: typeVal,
                                pairs,
                                distractors,
                                options: { A: optA, B: optB, C: optC, D: optD },
                                optionImages: {
                                    A: String(optImgs.A || optImgs.a || "").trim(),
                                    B: String(optImgs.B || optImgs.b || "").trim(),
                                    C: String(optImgs.C || optImgs.c || "").trim(),
                                    D: String(optImgs.D || optImgs.d || "").trim()
                                },
                                answer: ans
                            });
                        }).filter(isValidQuestion);
                    } else {
                        const lines = content.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
                        if (lines.length === 0) throw new Error("File CSV kosong.");

                        const delimiter = detectCsvDelimiter(lines);
                        const firstCols = parseDelimitedLine(lines[0], delimiter).map(c => c.toLowerCase());
                        const hasHeader = firstCols.some(c =>
                            c.includes("pertanyaan") || c.includes("question") || c.includes("soal")
                        );

                        const startRow = hasHeader ? 1 : 0;
                        let qIdx = 0, aIdx = 1, bIdx = 2, cIdx = 3, dIdx = 4, ansIdx = 5, rombelIdx = 6, typeIdx = 7, pairIdx = 8, distIdx = 9, weightIdx = -1;

                        if (hasHeader) {
                            const fQ = firstCols.findIndex(c => c.includes("pertanyaan") || c.includes("question") || c.includes("soal"));
                            const fA = firstCols.findIndex(c => c === "a" || c === "opsi a" || c === "pilihan a");
                            const fB = firstCols.findIndex(c => c === "b" || c === "opsi b" || c === "pilihan b");
                            const fC = firstCols.findIndex(c => c === "c" || c === "opsi c" || c === "pilihan c");
                            const fD = firstCols.findIndex(c => c === "d" || c === "opsi d" || c === "pilihan d");
                            const fAns = firstCols.findIndex(c => c.includes("kunci") || c.includes("answer") || c.includes("jawaban") || c.includes("pedoman"));
                            const fRombel = firstCols.findIndex(c => c.includes("rombel") || c.includes("kelas"));
                            const fType = firstCols.findIndex(c => c === "tipe" || c === "jenis" || c === "type");
                            const fPair = firstCols.findIndex(c => c.includes("pasangan") || c.includes("pairs"));
                            const fDist = firstCols.findIndex(c => c.includes("pengecoh") || c.includes("distractor"));

                            qIdx = fQ;
                            aIdx = fA;
                            bIdx = fB;
                            cIdx = fC;
                            dIdx = fD;
                            ansIdx = fAns;
                            rombelIdx = fRombel;
                            typeIdx = fType;
                            pairIdx = fPair;
                            distIdx = fDist;
                            weightIdx = firstCols.findIndex(c => c.includes("bobot") || c.includes("weight") || c.includes("skor"));
                        }

                        for (let i = startRow; i < lines.length; i++) {
                            const cols = parseDelimitedLine(lines[i], delimiter);
                            const qText = qIdx >= 0 ? (cols[qIdx] || "").trim() : "";
                            const optA = aIdx >= 0 ? (cols[aIdx] || "").trim() : "";
                            const optB = bIdx >= 0 ? (cols[bIdx] || "").trim() : "";
                            const optC = cIdx >= 0 ? (cols[cIdx] || "").trim() : "";
                            const optD = dIdx >= 0 ? (cols[dIdx] || "").trim() : "";
                            const rawAns = ansIdx >= 0 ? (cols[ansIdx] || "").trim() : "";
                            const rombelVal = rombelIdx >= 0 ? (cols[rombelIdx] || "").trim() : "";
                            const typeVal = ((typeIdx >= 0 ? cols[typeIdx] : "") || "PG").trim().toUpperCase();
                            const pairsRaw = pairIdx >= 0 ? (cols[pairIdx] || "").trim() : "";
                            const distRaw = distIdx >= 0 ? (cols[distIdx] || "").trim() : "";
                            const weightRaw = weightIdx >= 0 ? (cols[weightIdx] || "").trim() : "";

                            if (qText && !kunciSah(typeVal, rawAns)) tanpaKunci.push(i + 1 - startRow);

                            const finalAns = typeVal === "BS"
                                ? parseBsAnswer(rawAns || "Benar", false)
                                : (typeVal === "ESSAY" || typeVal === "ISIAN" ? rawAns : (rawAns || "A").toUpperCase());

                            const rec = normalizeQuestionRecord({
                                subject: subj,
                                rombel: rombelVal,
                                question: qText,
                                image: "",
                                weight: weightRaw,
                                type: typeVal,
                                pairs: parsePairsString(pairsRaw),
                                distractors: distRaw ? distRaw.split("|").map(s => s.trim()).filter(Boolean) : [],
                                options: { A: optA, B: optB, C: optC, D: optD },
                                optionImages: { A: "", B: "", C: "", D: "" },
                                answer: finalAns
                            });
                            if (isValidQuestion(rec)) importedQuestions.push(rec);
                        }
                    }

                    if (tanpaKunci.length > 0) {
                        throw new Error(`Kunci kosong atau tidak dikenal pada soal ke-${tanpaKunci.slice(0, 15).join(", ")}${tanpaKunci.length > 15 ? ", dan lainnya" : ""}. Lengkapi kuncinya, lalu unggah ulang.`);
                    }
                    importedQuestions = importedQuestions.map(q => ({ ...q, teacherId: activeTeacher.id }));

                    const noTargetCount = importedQuestions.filter(q => !normalizeRombelValue(q.rombel)).length;
                    if (noTargetCount > 0) {
                        throw new Error(`${noTargetCount} dari ${importedQuestions.length} soal belum memiliki sasaran rombel/kelas. Isi kolom rombel pada setiap soal (mis. VII, VIII, IXA sesuai daftar rombel), lalu impor ulang.`);
                    }

                    if (importedQuestions.length === 0) {
                        throw new Error("Tidak ditemukan butir soal yang valid. Pilihan ganda: pertanyaan, A, B, C, D dan kunci wajib terisi. Benar/Salah: pertanyaan dan kunci. Menjodohkan: pertanyaan dan minimal 2 pasangan, atau 1 pasangan dengan pengecoh (format kiri=kanan dipisah |).");
                    }

                    openDialog({
                        title: `Impor ${importedQuestions.length} Soal (${subj})`,
                        message: `Tambahkan ${importedQuestions.length} soal ini ke bank soal mata pelajaran ${subj}?`,
                        showCancel: true,
                        confirmText: "Tambahkan Soal",
                        onConfirm: () => {
                            questions = questions.concat(importedQuestions);
                            saveQuestionsToStorage();
                        }
                    });
                } catch (err) {
                    openDialog({
                        title: "Gagal Mengimpor Bank Soal",
                        message: err.message || "Pastikan format file CSV atau JSON bank soal sudah sesuai."
                    });
                } finally {
                    event.target.value = "";
                }
            };
            reader.readAsText(file);
        }

        /* =========================================================================
           7. PORTAL ADMIN (KELOLA AKUN GURU PER MAPEL, DATA SISWA & PENGATURAN)
           ========================================================================= */
        function switchAdminTab(tabName) {
            const tabs = ["teachers", "students", "rombels", "proctors", "docs", "cards", "questions", "results", "settings", "backup"];
            if (tabName === "backup" && window.BackupManager) window.BackupManager.refresh();
            if (tabName === "docs" && window.renderAdminDocs) window.renderAdminDocs();
            if (tabName === "proctors" && window.renderAdminProctors) window.renderAdminProctors();
            if (tabName === "cards") renderCardsPanel();
            if (tabName === "questions") renderAdminQuestions();
            if (tabName === "results") renderResultsPanel("a");
            if (tabName === "rombels") renderAdminRombelsTable();
            tabs.forEach(t => {
                const btn = document.getElementById("adminTabBtn-" + t);
                const panel = document.getElementById("adminPanel-" + t);
                if (t === tabName) {
                    btn.className = "nav-item active";
                    panel.classList.remove("hidden");
                } else {
                    btn.className = "nav-item";
                    panel.classList.add("hidden");
                }
            });
        }

        function addTeacherAccount(event) {
            event.preventDefault();
            const nameInput = document.getElementById("newTeacherName");
            const subjInput = document.getElementById("newTeacherSubject");

            const name = nameInput.value.trim();
            const subject = normalizeSubjectName(subjInput.value);
            if (!name || !subject) return;

            const id = "guru-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6);
            teachers.push({
                id, name, subject,
                token: generateExamToken(subject),
                durationMinutes: examConfig.durationMinutes,
                allowedRombels: [],
                active: true
            });
            migrateQuestions();
            saveTeachersToStorage();

            nameInput.value = "";
            subjInput.value = "";
            Akun.open("guru", id);
        }



        function downloadTeacherTemplateCSV() {
            const csvContent =
                "nama,mapel\n" +
                "Ibu Rina Wijaya,Matematika\n" +
                "Pak Budi Santoso,IPA\n" +
                "Pak Budi Santoso,Bahasa Makassar\n";
            const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = "template_akun_guru_cbt.csv";
            link.click();
            URL.revokeObjectURL(url);
        }

        function handleTeacherFileUpload(event) {
            const input = event.target;
            const file = input.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = function(e) {
                try {
                    const content = String(e.target.result || "").replace(/^\uFEFF/, "").trim();
                    let rows = [];

                    if (file.name.toLowerCase().endsWith(".json")) {
                        const jsonData = JSON.parse(content);
                        if (!Array.isArray(jsonData)) throw new Error("Format JSON harus berupa array.");
                        rows = jsonData.map(it => ({
                            name: String(it.nama || it.name || "").trim(),
                            subject: String(it.mapel || it.subject || "").trim()
                        }));
                    } else {
                        const lines = content.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
                        if (lines.length === 0) throw new Error("File kosong.");
                        const delimiter = detectCsvDelimiter(lines);
                        const first = parseDelimitedLine(lines[0], delimiter).map(c => c.toLowerCase());
                        const hasHeader = first.some(c => c.includes("nama") || c.includes("guru") || c.includes("mapel") || c.includes("pin") || c.includes("password"));
                        let nameIdx = 0, subjIdx = 1;
                        if (hasHeader) {
                            const fName = first.findIndex(c => c.includes("nama") || c.includes("guru") || c.includes("name"));
                            const fSubj = first.findIndex(c => c.includes("mapel") || c.includes("pelajaran") || c.includes("subject"));
                            if (fName !== -1) nameIdx = fName;
                            if (fSubj !== -1) subjIdx = fSubj;
                        }
                        for (let i = hasHeader ? 1 : 0; i < lines.length; i++) {
                            const cols = parseDelimitedLine(lines[i], delimiter);
                            rows.push({
                                name: (cols[nameIdx] || "").trim(),
                                subject: (cols[subjIdx] || "").trim()
                            });
                        }
                    }

                    let added = 0, updated = 0, skipped = 0;
                    rows.forEach(r => {
                        const subject = normalizeSubjectName(r.subject);
                        if (!r.name || !subject) { skipped++; return; }
                        const existing = teachers.find(t =>
                            normalizeText(t.name) === normalizeText(r.name) &&
                            normalizeSubjectName(t.subject) === subject
                        );
                        if (existing) {
                            updated++;
                        } else {
                            teachers.push({
                                id: "guru-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
                                name: r.name, subject,
                                token: generateExamToken(subject),
                                durationMinutes: examConfig.durationMinutes,
                                allowedRombels: [],
                                active: true
                            });
                            added++;
                        }
                    });

                    if (added === 0 && updated === 0) {
                        throw new Error("Tidak ada data guru valid. Pastikan kolom nama dan mapel terisi.");
                    }

                    migrateQuestions();
                    saveTeachersToStorage();
                    openDialog({
                        title: "Upload Data Guru Berhasil",
                        message: `${added} guru baru ditambahkan, ${updated} sudah terdaftar` +
                                 (skipped > 0 ? `, dan ${skipped} baris dilewati karena data tidak lengkap.` : ".") +
                                 ` Total guru: ${teachers.length}. Klik "Buat akun yang belum ada" untuk membuat nama pengguna dan kata sandinya.`
                    });
                } catch (err) {
                    openDialog({
                        title: "Gagal Membaca File",
                        message: err.message || "Pastikan format file CSV atau JSON sudah sesuai template."
                    });
                }
                input.value = "";
            };
            reader.readAsText(file);
        }

        function removeTeacherAccount(teacherId) {
            if (teachers.length <= 1) {
                openDialog({
                    title: "Tidak Dapat Menghapus",
                    message: "Minimal harus ada 1 akun guru mapel yang tersisa."
                });
                return;
            }
            const t = teachers.find(x => x.id === teacherId);
            if (!t) return;
            const ownedCount = questions.filter(q => q.teacherId === t.id).length;
            openDialog({
                title: "Hapus Akun Guru?",
                message: `Akun "${t.name}" (${t.subject}) akan dihapus.` +
                    (ownedCount > 0 ? ` Guru ini memiliki ${ownedCount} butir soal yang akan tetap tersimpan dan dialihkan ke guru mapel yang sama bila ada.` : ""),
                showCancel: true,
                confirmText: "Ya, Hapus",
                onConfirm: () => {
                    Akun.remove("guru", teacherId);
                    teachers = teachers.filter(x => x.id !== teacherId);
                    migrateQuestions();
                    saveTeachersToStorage();
                    const orphanCount = questions.filter(q => !teachers.some(g => g.id === q.teacherId)).length;
                    if (orphanCount > 0) {
                        openDialog({
                            title: "Soal Tanpa Pemilik",
                            message: `${orphanCount} butir soal milik guru yang dihapus belum punya pemilik karena tidak ada guru lain untuk mapel yang sama. Soal tetap tersimpan dan otomatis dialihkan saat akun guru mapel tersebut dibuat.`
                        });
                    }
                }
            });
        }

        /* ---------- EDIT AKUN GURU (ADMIN) ---------- */
        let editTeacherId = null;
        let editTeacherDraftRombels = [];
        let adminTeacherSearch = "";
        let adminTeacherSubjectFilter = "ALL";

        function setAdminTeacherSearch(val) {
            adminTeacherSearch = String(val || "");
            renderTeachersTable();
        }

        function setAdminTeacherSubjectFilter(val) {
            adminTeacherSubjectFilter = val || "ALL";
            renderTeachersTable();
        }

        function openEditTeacherModal(teacherId) {
            const t = teachers.find(x => x.id === teacherId);
            if (!t) {
                openDialog({ title: "Akun Tidak Ditemukan", message: "Akun guru tidak ditemukan. Silakan muat ulang halaman." });
                return;
            }
            syncRombelSuggestions();
            editTeacherId = t.id;
            editTeacherDraftRombels = (t.allowedRombels || []).map(normalizeRombelValue).filter(Boolean);

            const qCount = questions.filter(q => q.teacherId === t.id).length;
            document.getElementById("editTeacherModalTitle").textContent = "Edit Akun Guru";
            document.getElementById("editTeacherModalSub").textContent = `${t.name} • ${t.subject} (${qCount} soal)`;
            document.getElementById("editTeacherNameInput").value = t.name || "";
            document.getElementById("editTeacherSubjectInput").value = t.subject || "";
            document.getElementById("editTeacherTokenInput").value = t.token || "";
            document.getElementById("editTeacherDurationInput").value = t.durationMinutes || examConfig.durationMinutes;
            document.getElementById("editTeacherActiveSelect").value = t.active ? "1" : "0";
            document.getElementById("editTeacherAddRombelInput").value = "";
            document.getElementById("editTeacherSubjectNote").textContent = qCount > 0
                ? `Guru ini memiliki ${qCount} soal. Jika mapel diubah, label mapel pada seluruh soal tersebut otomatis diperbarui.`
                : "Setiap akun guru terikat ke satu mata pelajaran.";

            const err = document.getElementById("editTeacherModalError");
            err.classList.add("hidden");
            err.textContent = "";

            renderEditTeacherRombels();

            const modal = document.getElementById("editTeacherModal");
            modal.classList.remove("hidden");
            modal.classList.add("flex");
            setTimeout(() => {
                const f = document.getElementById("editTeacherNameInput");
                if (f) f.focus();
            }, 50);
        }

        function closeEditTeacherModal() {
            const modal = document.getElementById("editTeacherModal");
            if (!modal) return;
            modal.classList.add("hidden");
            modal.classList.remove("flex");
            editTeacherId = null;
            editTeacherDraftRombels = [];
        }

        function renderEditTeacherRombels() {
            const box = document.getElementById("editTeacherRombelChips");
            if (!box) return;
            const selected = editTeacherDraftRombels.map(r => `
                <button type="button" onclick="toggleEditTeacherRombel('${encodeURIComponent(r).replace(/'/g, "%27")}')"
                        class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-emerald-600 text-white hover:bg-emerald-700 transition" title="Klik untuk menghapus">
                    ${escapeHtml(r)} ✕
                </button>`);
            const suggestions = getKnownRombels().filter(r => !editTeacherDraftRombels.includes(r)).map(r => `
                <button type="button" onclick="toggleEditTeacherRombel('${encodeURIComponent(r).replace(/'/g, "%27")}')"
                        class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200 transition" title="Klik untuk menambahkan">
                    + ${escapeHtml(r)}
                </button>`);
            const status = editTeacherDraftRombels.length === 0
                ? `<span class="text-[11px] font-semibold text-slate-500 self-center mr-1">Semua kelas diizinkan</span>`
                : "";
            box.innerHTML = status + selected.join("") + suggestions.join("");
        }

        function toggleEditTeacherRombel(encoded) {
            const r = normalizeRombelValue(decodeURIComponent(encoded));
            if (!r) return;
            const i = editTeacherDraftRombels.indexOf(r);
            if (i === -1) editTeacherDraftRombels.push(r);
            else editTeacherDraftRombels.splice(i, 1);
            editTeacherDraftRombels.sort();
            renderEditTeacherRombels();
        }

        function addEditTeacherRombel() {
            const input = document.getElementById("editTeacherAddRombelInput");
            const r = normalizeRombelValue(input.value);
            if (!r) return;
            if (!editTeacherDraftRombels.includes(r)) {
                editTeacherDraftRombels.push(r);
                editTeacherDraftRombels.sort();
            }
            input.value = "";
            renderEditTeacherRombels();
        }



        function fillRandomEditToken() {
            const subj = document.getElementById("editTeacherSubjectInput").value || "UJI";
            document.getElementById("editTeacherTokenInput").value = generateExamToken(subj, editTeacherId);
        }

        function showEditTeacherError(msg) {
            const err = document.getElementById("editTeacherModalError");
            err.textContent = msg;
            err.classList.remove("hidden");
        }

        function submitEditTeacherModal(event) {
            event.preventDefault();
            if (!editTeacherId) return;
            const t = teachers.find(x => x.id === editTeacherId);
            if (!t) { closeEditTeacherModal(); return; }

            const pendingRombel = normalizeRombelValue(document.getElementById("editTeacherAddRombelInput").value);
            if (pendingRombel && !editTeacherDraftRombels.includes(pendingRombel)) {
                editTeacherDraftRombels.push(pendingRombel);
            }

            const name = document.getElementById("editTeacherNameInput").value.trim();
            const subject = normalizeSubjectName(document.getElementById("editTeacherSubjectInput").value);
            const token = normalizeToken(document.getElementById("editTeacherTokenInput").value);
            const durationMinutes = parseInt(document.getElementById("editTeacherDurationInput").value, 10);
            const active = document.getElementById("editTeacherActiveSelect").value === "1";

            if (!name) { showEditTeacherError("Nama guru wajib diisi."); return; }
            if (!document.getElementById("editTeacherSubjectInput").value.trim()) { showEditTeacherError("Mata pelajaran wajib diisi."); return; }
            if (token.length < 4) { showEditTeacherError("Token mapel minimal 4 karakter."); return; }
            if (isTokenTaken(token, t.id)) {
                showEditTeacherError(`Token "${token}" sudah digunakan guru lain. Pilih token lain atau klik Acak.`);
                return;
            }
            if (!durationMinutes || durationMinutes < 1 || durationMinutes > 300) {
                showEditTeacherError("Durasi ujian harus antara 1 sampai 300 menit.");
                return;
            }

            const dup = teachers.find(x => x.id !== t.id &&
                normalizeText(x.name) === normalizeText(name) &&
                normalizeText(x.subject) === normalizeText(subject));
            if (dup) {
                showEditTeacherError(`Akun "${name}" untuk mapel "${subject}" sudah terdaftar.`);
                return;
            }

            const oldSubject = normalizeSubjectName(t.subject);
            t.name = name;
            t.subject = subject;
            t.token = token;
            t.durationMinutes = durationMinutes;
            t.active = active;
            t.allowedRombels = Array.from(new Set(editTeacherDraftRombels)).sort();

            let updatedQuestions = 0;
            if (oldSubject !== subject) {
                questions.forEach(q => {
                    if (q.teacherId === t.id) {
                        q.subject = subject;
                        updatedQuestions++;
                    }
                });
                if (updatedQuestions > 0) saveQuestionsToStorage();
            }

            saveTeachersToStorage();
            closeEditTeacherModal();

            openDialog({
                title: "Akun Guru Diperbarui",
                message: `Data akun ${t.name} (${t.subject}) berhasil disimpan.` +
                    (updatedQuestions > 0 ? ` Label mapel pada ${updatedQuestions} soal ikut diperbarui.` : "")
            });
        }

        /* ---------- AKUN LOGIN GURU & PROKTOR ----------
           Kata sandi disimpan server dalam bentuk teracak dan tidak bisa dibaca lagi, termasuk oleh admin. */
        window.Akun = (function () {
            const $ = id => document.getElementById(id);
            let daftar = null;      // null = belum dimuat
            let ctx = null, sibuk = false, terakhir = [];

            const kunci = (peran, ref) => peran + "|" + ref;
            const cari = (peran, ref) => (daftar || {})[kunci(peran, ref)] || null;
            const orang = (peran, ref) => (peran === "guru" ? teachers : proctors).find(x => x.id === ref) || null;
            const ket = (peran, o) => peran === "guru" ? o.subject : (o.room || "Proktor");
            const pesan = e => {
                const m = String((e && e.message) || e);
                try { return JSON.parse(m.replace(/^\d+\s/, "")).message || m; } catch (x) { return /fetch|abort|network/i.test(m) ? "Server tidak terjangkau. Coba lagi." : m; }
            };

            async function refresh() {
                if ((sbMe() || {}).peran !== "admin") return;
                try {
                    const l = await sbRpc("matabe_akun_daftar");
                    daftar = {};
                    l.forEach(a => { daftar[kunci(a.peran, a.ref)] = a; });
                } catch (e) { console.error("Daftar akun gagal dimuat:", e); }
                gambar();
            }
            const intiNama = v => String(v || "").split(",")[0].toUpperCase().replace(/\b(DRS|DRA|DR|IR|PROF|HJ|H)\b\.?/g, " ").replace(/[^A-Z ]/g, " ").replace(/\s+/g, " ").trim();
            // Mapel lain dari guru yang sama yang sudah punya login sendiri. Yang urutannya lebih awal menjadi login utama.
            function kembar(ref) {
                const o = orang("guru", ref); if (!o || !intiNama(o.name)) return null;
                const l = teachers.filter(t => t.id !== ref && intiNama(t.name) === intiNama(o.name) && cari("guru", t.id) && !cari("guru", t.id).induk);
                if (!l.length) return null;
                return cari("guru", ref) && teachers.indexOf(l[0]) > teachers.indexOf(o) ? null : l[0];
            }
            function hubung(ref, induk, judul, isi) {
                openDialog({ title: judul, message: isi, showCancel: true, confirmText: "Ya, lanjutkan", onConfirm: async () => {
                    openDialog({ title: "Menyimpan", message: "Mohon tunggu…" });
                    try {
                        if (!(await sbFlush())) throw new Error("Data belum tersimpan ke server. Periksa koneksi internet, lalu coba lagi.");
                        await sbRpc("matabe_akun_hubung", { p_ref: ref, p_induk: induk }); await refresh();
                        openDialog({ title: induk ? "Login Disatukan" : "Login Dipisahkan", message: induk ? "Guru memakai satu nama pengguna dan bisa memilih mapel setelah masuk. Jika sedang masuk, minta keluar lalu masuk lagi." : "Mapel ini sekarang belum punya akun login. Buat akunnya bila diperlukan." });
                    } catch (e) { openDialog({ title: "Belum Berhasil", message: /PGRST202|^404/.test(String(e && e.message)) ? "Jalankan tahap6_multi_mapel.sql di Supabase lebih dulu." : pesan(e) }); }
                } });
            }
            function satukan(ref, induk) {
                const o = orang("guru", ref), u = orang("guru", induk), a = cari("guru", ref); if (!o || !u) return;
                hubung(ref, induk, "Satukan Login?", o.name + " akan membuka " + o.subject + " dan " + u.subject + " dengan nama pengguna " + cari("guru", induk).nama_pengguna + "." + (a ? " Akun " + a.nama_pengguna + " dihapus dan tidak bisa dipakai lagi." : "") + " Soal, token, dan nilai tetap terpisah.");
            }
            function pisah(ref) { const o = orang("guru", ref); if (o) hubung(ref, "", "Pisahkan Login?", o.subject + " tidak lagi bisa dibuka dari akun ini. Soal dan nilainya tidak dihapus."); }
            function gambar() {
                renderTeachersTable();
                if (window.renderAdminProctors) renderAdminProctors();
                const b = $("akunSemuaBtn");
                if (b) {
                    const n = daftar ? belum().length : 0;
                    b.disabled = !n;
                    b.textContent = n ? "Buat akun yang belum ada (" + n + ")" : "Semua sudah punya akun";
                }
            }
            function cell(peran, ref) {
                if (!daftar) return '<span class="text-slate-400">…</span>';
                const a = cari(peran, ref);
                const calon = peran === "guru" && !(a && a.induk) ? kembar(ref) : null, satu = calon ? '<button type="button" onclick="Akun.satukan(\'' + escapeHtml(ref) + "', '" + escapeHtml(calon.id) + '\')" class="block mt-1.5 px-2.5 py-1.5 rounded-lg border border-blue-300 bg-white hover:bg-blue-50 text-[11px] font-bold text-blue-800">Satukan login</button>' : "";
                if (a && a.induk) return '<span class="font-semibold text-slate-800 block">' + escapeHtml(a.nama_pengguna) + '</span><span class="text-[11px] text-slate-500">Satu login dengan ' + escapeHtml((orang("guru", a.induk) || {}).subject || "mapel lain") + '</span><button type="button" onclick="Akun.pisah(\'' + escapeHtml(ref) + '\')" class="block mt-1.5 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[11px] font-bold text-slate-700">Pisahkan</button>';
                if (!a) return '<span class="px-2 py-0.5 rounded-md border text-[11px] font-bold bg-amber-50 border-amber-200 text-amber-800">Belum ada akun</span>' + satu;
                return '<span class="font-semibold text-slate-800 block">' + escapeHtml(a.nama_pengguna) + '</span><span class="text-[11px] text-slate-500">' +
                    (a.terakhir ? "Masuk " + escapeHtml(formatDateTimeId(a.terakhir)) : "Belum pernah masuk") + '</span><button type="button" onclick="Akun.reset(\'' + peran + "', '" + escapeHtml(ref) + '\')" title="Untuk yang lupa kata sandi atau kartunya hilang" class="block mt-1.5 px-2.5 py-1.5 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-xs font-semibold text-amber-900 whitespace-nowrap">Sandi baru</button>' + satu;
            }

            // 4 huruf dan 4 angka, misalnya "kmpt4827". Tanpa huruf atau angka yang mirip (l, o, 0, 1).
            function angka(n) { const b = new Uint32Array(1), maks = Math.floor(4294967296 / n) * n; do crypto.getRandomValues(b); while (b[0] >= maks); return b[0] % n; }
            function acak() {
                const ambil = (dari, n) => Array.from({ length: n }, () => dari[angka(dari.length)]).join("");
                return ambil("bcdfghjkmnpqrstvwxyz", 4) + ambil("23456789", 4);
            }
            const SINGKAT = [[/agama islam/, "pai"], [/agama kristen/, "pak"], [/bahasa indonesia/, "bindo"], [/bahasa inggris/, "bing"], [/bahasa (daerah|makassar)/, "bdaerah"], [/pancasila|kewarganegaraan|ppkn|pkn/, "ppkn"], [/jasmani|pjok/, "pjok"], [/seni/, "seni"], [/ilmu pengetahuan alam/, "ipa"], [/ilmu pengetahuan sosial/, "ips"], [/bimbingan/, "bk"]];
            function usul(peran, o, terpakai) {
                const teks = String(peran === "guru" ? o.subject : (o.room || o.name)).toLowerCase().normalize("NFKD"), s = peran === "guru" && SINGKAT.find(x => x[0].test(teks));
                const kata = teks.split(/[^a-z0-9]+/).filter(Boolean);
                let slug = s ? s[1] : kata.join("");
                if (slug.length > 14) slug = kata.length > 2 ? kata.filter(k => k !== "dan").map(k => k[0]).join("") : slug.slice(0, 14);
                slug = slug || "akun";
                const dipakai = n => terpakai.has(n) || Object.keys(daftar || {}).some(k => daftar[k].nama_pengguna === n);
                const dasar = peran + "." + slug;
                let n = dasar;
                for (let i = 2; dipakai(n); i++) n = dasar + i;
                terpakai.add(n);
                return n;
            }
            function belum() {
                return teachers.map(o => ["guru", o]).concat(proctors.map(o => ["proktor", o])).filter(([p, o]) => !cari(p, o.id));
            }

            /* ---- jendela satu akun ---- */
            function tampil(judul, sub, diri) {
                $("pinModalTitle").textContent = judul;
                $("pinModalSub").textContent = sub;
                $("pinUserWrap").classList.toggle("hidden", diri);
                $("pinOldWrap").classList.toggle("hidden", !diri);
                $("pinConfirmWrap").classList.toggle("hidden", !diri);
                $("pinRandomBtn").classList.toggle("hidden", diri);
                ["pinUserInput", "pinOldInput", "pinNewInput", "pinConfirmInput"].forEach(id => { $(id).value = ""; });
                $("pinShowToggle").checked = !diri;
                lihat(!diri);
                galat("");
                $("pinModal").classList.remove("hidden");
                $("pinModal").classList.add("flex");
            }
            function open(peran, ref) {
                if ((cari(peran, ref) || {}).induk) ref = cari(peran, ref).induk;
                const o = orang(peran, ref);
                if (!o) return;
                const a = cari(peran, ref);
                ctx = { peran, ref };
                tampil(a ? "Ubah akun login" : "Buat akun login", o.name + ", " + ket(peran, o), false);
                $("pinUserInput").value = a ? a.nama_pengguna : usul(peran, o, new Set());
                $("pinNewInput").value = a ? "" : acak();
                $("pinNewInput").placeholder = a ? "Kosongkan jika tidak diganti" : "";
                $("pinNewInput").focus();
            }
            function openSelf() {
                const me = sbMe();
                if (!me) return;
                ctx = { diri: true };
                tampil("Ganti kata sandi saya", "Nama pengguna: " + me.nama_pengguna, true);
                $("pinNewInput").placeholder = "";
                $("pinOldInput").focus();
            }
            function close() {
                if (!ctx || sibuk) return;
                $("pinModal").classList.add("hidden");
                $("pinModal").classList.remove("flex");
                ["pinOldInput", "pinNewInput", "pinConfirmInput"].forEach(id => { $(id).value = ""; });
                ctx = null;
            }
            function lihat(v) { ["pinOldInput", "pinNewInput", "pinConfirmInput"].forEach(id => { $(id).type = v ? "text" : "password"; }); }
            function galat(m) { const e = $("pinModalError"); e.textContent = m; e.classList.toggle("hidden", !m); }
            function isiAcak() { $("pinNewInput").value = acak(); $("pinShowToggle").checked = true; lihat(true); }

            async function submit(event) {
                event.preventDefault();
                if (!ctx || sibuk) return;
                const c = ctx, baru = $("pinNewInput").value, a = c.diri ? null : cari(c.peran, c.ref);
                if (baru !== baru.trim()) { galat("Kata sandi tidak boleh diawali atau diakhiri spasi."); return; }
                if ((c.diri || !a || baru) && baru.length < 8) { galat("Kata sandi minimal 8 karakter."); return; }
                if (c.diri && baru !== $("pinConfirmInput").value) { galat("Ulangi kata sandi baru dengan tulisan yang sama."); return; }
                const btn = $("pinSaveBtn");
                sibuk = true; btn.disabled = true; galat("");
                try {
                    if (c.diri) {
                        await sbGantiSandiSendiri($("pinOldInput").value, baru);
                        sibuk = false; close();
                        openDialog({ title: "Kata Sandi Diganti", message: "Gunakan kata sandi baru saat masuk berikutnya." });
                    } else {
                        if (!(await sbFlush())) throw new Error("Data belum tersimpan ke server. Periksa koneksi internet, lalu coba lagi.");
                        const h = await sbRpc("matabe_akun_simpan", { p_peran: c.peran, p_ref: c.ref, p_nama: $("pinUserInput").value, p_sandi: baru });
                        const o = orang(c.peran, c.ref);
                        sibuk = false; close();
                        await refresh();
                        if (baru) hasil([{ nama: o.name, ket: ket(c.peran, o), pengguna: h.nama_pengguna, sandi: baru }]);
                    }
                } catch (e) { galat(pesan(e)); }
                finally { sibuk = false; btn.disabled = false; }
            }

            async function remove(peran, ref) {
                const a = cari(peran, ref); if (!a) return;
                delete daftar[kunci(peran, ref)];
                try { await (a.induk ? sbRpc("matabe_akun_hubung", { p_ref: ref, p_induk: "" }) : sbRpc("matabe_akun_hapus", { p_peran: peran, p_ref: ref })); if (!a.induk) refresh(); }
                catch (e) { openDialog({ title: "Akun Belum Terhapus", message: "Data dihapus, tetapi akun loginnya belum: " + pesan(e) }); }
            }

            /* ---- buat atau ganti kata sandi untuk banyak akun ---- */
            async function proses(list, btn, kerja) {
                if (sibuk || !daftar || !list.length) return;
                sibuk = true; btn.disabled = true;
                const jadi = [], gagal = [], terpakai = new Set();
                try {
                    if (!(await sbFlush())) throw new Error("Data belum tersimpan ke server. Periksa koneksi internet, lalu coba lagi.");
                    for (const [p, o] of list) {
                        btn.textContent = kerja + " " + (jadi.length + gagal.length + 1) + " dari " + list.length + "…";
                        const sandi = acak(), a = cari(p, o.id);
                        try {
                            const h = await sbRpc("matabe_akun_simpan", { p_peran: p, p_ref: o.id, p_nama: a ? a.nama_pengguna : usul(p, o, terpakai), p_sandi: sandi });
                            jadi.push({ nama: o.name, ket: ket(p, o), pengguna: h.nama_pengguna, sandi });
                        } catch (e) { gagal.push(o.name + ": " + pesan(e)); }
                    }
                } catch (e) { gagal.push(pesan(e)); }
                sibuk = false;
                tutupKartu();
                await refresh();
                if (jadi.length) hasil(jadi, gagal);
                else openDialog({ title: "Kata Sandi Belum Dibuat", message: gagal.join(" ") });
            }
            function createAll() { return proses(daftar ? belum() : [], $("akunSemuaBtn"), "Membuat akun"); }

            /* ---- guru lupa kata sandi atau kartunya hilang ---- */
            function reset(peran, ref) {
                const o = orang(peran, ref), a = cari(peran, ref);
                if (!o || !daftar) return;
                if (!a) { open(peran, ref); return; }
                openDialog({
                    title: "Buat Kata Sandi Baru?",
                    message: o.name + " (" + a.nama_pengguna + ") akan mendapat kata sandi baru dan kartu baru. Kata sandi lama langsung tidak berlaku.",
                    showCancel: true, confirmText: "Buat sandi baru",
                    onConfirm: async () => {
                        openDialog({ title: "Membuat Kata Sandi", message: "Mohon tunggu…" });
                        await proses([[peran, o]], $("akunSemuaBtn"), "Membuat sandi");
                        if (terakhir.length) closeDialog();
                    }
                });
            }

            /* ---- kartu login untuk beberapa akun sekaligus ---- */
            function semuaOrang() { return teachers.filter(o => !(cari("guru", o.id) || {}).induk).map(o => ["guru", o]).concat(proctors.map(o => ["proktor", o])); }
            function kartu() {
                if (!daftar) { openDialog({ title: "Daftar Akun Belum Dimuat", message: "Periksa koneksi internet, lalu muat ulang halaman." }); return; }
                $("kartuAkunBody").innerHTML = semuaOrang().map(([p, o], i) => {
                    const a = cari(p, o.id), st = !a ? "Belum punya akun" : a.terakhir ? "Masuk " + formatDateTimeId(a.terakhir) : "Belum pernah masuk";
                    return '<label class="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-slate-50"><input type="checkbox" data-i="' + i + '" data-aman="' + (!a || !a.terakhir ? 1 : 0) + '" class="w-5 h-5 accent-blue-700"><span class="flex-1 min-w-0"><span class="block font-semibold text-slate-900">' +
                        escapeHtml(o.name) + '</span><span class="text-sm text-slate-600">' + escapeHtml(ket(p, o) + (a ? ", " + a.nama_pengguna : "")) + '</span></span><span class="text-sm text-slate-600 text-right">' + escapeHtml(st) + "</span></label>";
                }).join("") || '<p class="p-4 text-sm text-slate-600">Belum ada data guru.</p>';
                pilih("aman");
                $("kartuAkunModal").classList.remove("hidden");
                $("kartuAkunModal").classList.add("flex");
            }
            const centang = () => [...$("kartuAkunBody").querySelectorAll("input")];
            function pilih(mode) { centang().forEach(c => { c.checked = mode === "semua" || (mode === "aman" && c.dataset.aman === "1"); }); hitungKartu(); }
            function hitungKartu() {
                const c = centang().filter(x => x.checked), aktif = c.filter(x => x.dataset.aman === "0").length, b = $("kartuAkunBtn");
                b.disabled = !c.length; b.textContent = "Buat " + c.length + " kartu";
                $("kartuAkunInfo").textContent = aktif ? aktif + " akun yang dipilih sudah pernah dipakai. Kata sandi lamanya langsung tidak berlaku." : "";
            }
            function tutupKartu() { if (sibuk) return; $("kartuAkunModal").classList.add("hidden"); $("kartuAkunModal").classList.remove("flex"); }
            function buatKartu() {
                const s = semuaOrang();
                return proses(centang().filter(x => x.checked).map(x => s[+x.dataset.i]), $("kartuAkunBtn"), "Membuat kartu");
            }

            /* ---- kata sandi baru, tampil satu kali ---- */
            function hasil(list, gagal) {
                terakhir = list;
                $("akunHasilBody").innerHTML = list.map((x, i) => '<tr><td class="py-2.5 px-3"><span class="font-semibold text-slate-900 block">' + escapeHtml(x.nama) + '</span><span class="text-xs text-slate-500">' + escapeHtml(x.ket) +
                    '</span></td><td class="py-2.5 px-3 font-semibold">' + escapeHtml(x.pengguna) + '</td><td class="py-2.5 px-3 font-mono font-bold text-blue-800 select-all whitespace-nowrap">' + escapeHtml(x.sandi) +
                    '</td><td class="py-2.5 px-3 text-right"><button type="button" onclick="Akun.salin(' + i + ', this)" class="px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-800 whitespace-nowrap">Salin pesan</button></td></tr>').join("");
                const g = $("akunHasilGagal");
                g.textContent = gagal && gagal.length ? "Belum berhasil: " + gagal.join(" ") : "";
                g.classList.toggle("hidden", !g.textContent);
                $("akunHasilModal").classList.remove("hidden");
                $("akunHasilModal").classList.add("flex");
            }
            function closeResult() {
                $("akunHasilModal").classList.add("hidden");
                $("akunHasilModal").classList.remove("flex");
                $("akunHasilBody").innerHTML = "";
                terakhir = [];
                const pa = $("printCardsArea");
                if (pa && pa.dataset.akun) { pa.innerHTML = ""; delete pa.dataset.akun; }
            }
            function alamat() { return location.origin + location.pathname.replace(/index\.html$/, "") + "guru/"; }
            function print() {
                const pa = $("printCardsArea");
                if (!pa || !terakhir.length) return;
                pa.dataset.akun = "1";
                const qr = renderQrSvgForCard(alamat());
                pa.innerHTML = '<div class="kp-grid">' + terakhir.map(x => '<div class="kp-card ka-kartu"><div class="ka-atas"><img src="logo.png?v=1" alt=""><div><b>MAPPATABE\'</b><span>' + escapeHtml(examConfig.schoolName) + '</span></div></div>' +
                    '<div class="kp-body"><div class="kp-info"><div class="kp-name">' + escapeHtml(x.nama) + '</div><div class="kp-meta">' + escapeHtml(x.ket) + '</div><div class="kp-label">Nama pengguna</div><div class="ka-isi">' + escapeHtml(x.pengguna) +
                    '</div><div class="kp-label">Kata sandi</div><div class="ka-isi">' + escapeHtml(x.sandi) + '</div></div><div class="kp-qr-wrap">' + qr + '<div class="kp-qr-cap">Halaman masuk</div></div></div>' +
                    '<div class="kp-foot">' + escapeHtml(alamat().replace(/^https?:\/\//, "")) + "<br>Rahasia. Jika hilang, minta kartu baru ke operator.</div></div>").join("") + "</div>";
                const img = [...pa.querySelectorAll("img")];
                Promise.race([Promise.all(img.map(i => i.decode().catch(() => { i.remove(); }))), new Promise(r => setTimeout(r, 2500))]).then(() => window.print());
            }
            function salin(i, btn) {
                const x = terakhir[i]; if (!x) return;
                const t = "Akun MAPPATABE' untuk " + x.nama + " (" + x.ket + ")\n\nNama pengguna: " + x.pengguna + "\nKata sandi: " + x.sandi + "\nHalaman masuk: " + alamat() + "\n\nJangan dibagikan ke orang lain. Kata sandi bisa diganti lewat menu Ganti kata sandi.";
                const ok = () => { btn.textContent = "Tersalin"; setTimeout(() => { btn.textContent = "Salin pesan"; }, 2000); };
                const manual = () => { const a = document.createElement("textarea"); a.value = t; $("akunHasilModal").appendChild(a); a.select(); try { document.execCommand("copy") ? ok() : 0; } finally { a.remove(); } };
                navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(t).then(ok, manual) : manual();
            }
            function csv() {
                const q = v => { const t = String(v == null ? "" : v).replace(/^([=+\-@])/, "'$1"); return '"' + t.replace(/"/g, '""') + '"'; };
                const isi = "\ufeffnama,mapel_atau_ruang,nama_pengguna,kata_sandi\n" + terakhir.map(x => [x.nama, x.ket, x.pengguna, x.sandi].map(q).join(",")).join("\n") + "\n";
                const url = URL.createObjectURL(new Blob([isi], { type: "text/csv;charset=utf-8;" })), a = document.createElement("a");
                a.href = url; a.download = "akun_mappatabe.csv"; document.body.appendChild(a); a.click(); a.remove();
                setTimeout(() => URL.revokeObjectURL(url), 1000);
            }
            return { satukan, pisah, refresh, cell, reset, kartu, pilih, hitungKartu, tutupKartu, buatKartu, salin, open, openSelf, close, submit, remove, createAll, togglePass: lihat, random: isiAcak, print, csv, closeResult };
        })();

        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape") {
                Akun.close();
                if (editTeacherId) closeEditTeacherModal();
                if (renameRombelOldName) closeRenameRombelModal();
            }
        });

        function renderTeachersTable() {
            const tbody = document.getElementById("teachersTableBody");
            const badge = document.getElementById("adminTeacherCountBadge");
            const tabBadge = document.getElementById("tabTeacherCountBadge");
            const subjSelect = document.getElementById("adminTeacherSubjectFilter");
            if (tabBadge) tabBadge.textContent = teachers.length;

            const allSubjects = Array.from(new Set(teachers.map(t => normalizeSubjectName(t.subject)))).sort((a, b) => a.localeCompare(b, "id"));
            if (adminTeacherSubjectFilter !== "ALL" && !allSubjects.includes(adminTeacherSubjectFilter)) {
                adminTeacherSubjectFilter = "ALL";
            }
            if (subjSelect) {
                subjSelect.innerHTML = `<option value="ALL">Semua Mapel (${allSubjects.length})</option>` +
                    allSubjects.map(s => `<option value="${escapeHtml(s)}"${adminTeacherSubjectFilter === s ? " selected" : ""}>${escapeHtml(s)}</option>`).join("");
            }

            const needle = normalizeText(adminTeacherSearch);
            const shown = teachers.filter(t => {
                if (adminTeacherSubjectFilter !== "ALL" && normalizeSubjectName(t.subject) !== adminTeacherSubjectFilter) return false;
                if (needle) {
                    const hay = normalizeText(`${t.name} ${t.subject} ${t.token || ""}`);
                    if (!hay.includes(needle)) return false;
                }
                return true;
            });

            if (badge) {
                badge.textContent = shown.length === teachers.length
                    ? `${teachers.length} Guru`
                    : `${shown.length} / ${teachers.length} Guru`;
            }

            if (!tbody) return;
            if (teachers.length === 0) {
                tbody.innerHTML = `<tr><td colspan="6" class="py-8 px-4 text-center text-xs text-slate-400">Belum ada akun guru mapel.</td></tr>`;
                return;
            }
            if (shown.length === 0) {
                tbody.innerHTML = `<tr><td colspan="6" class="py-8 px-4 text-center text-xs text-slate-400">Tidak ada akun guru yang cocok dengan filter pencarian.</td></tr>`;
                return;
            }

            tbody.innerHTML = shown.map(t => {
                const safeId = escapeHtml(t.id);
                const qCount = questions.filter(q => q.teacherId === t.id).length;
                return `
                <tr class="hover:bg-slate-50/80 transition">
                    <td class="py-3 px-4">
                        <span class="font-semibold text-slate-800 block">${escapeHtml(t.name)}</span>
                        <span class="text-[10px] text-slate-400">${qCount} soal</span>
                    </td>
                    <td class="py-3 px-4">
                        <span class="px-2.5 py-0.5 rounded-md bg-indigo-50 border border-indigo-200 text-xs font-bold text-indigo-800">${escapeHtml(t.subject)}</span>
                    </td>
                    <td class="py-3 px-4 text-xs">${Akun.cell("guru", t.id)}</td>
                    <td class="py-3 px-4 font-mono text-xs font-bold text-blue-800 tracking-wider">${escapeHtml(t.token || "-")}</td>
                    <td class="py-3 px-4">
                        <span class="px-2 py-0.5 rounded-md text-[11px] font-bold border ${t.active ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-rose-50 border-rose-200 text-rose-700"}">${t.active ? "Dibuka" : "Ditutup"}</span>
                        <span class="block text-[11px] text-slate-400 mt-0.5">${(t.allowedRombels && t.allowedRombels.length) ? escapeHtml(t.allowedRombels.join(", ")) : "Semua kelas"} • ${escapeHtml(String(t.durationMinutes || examConfig.durationMinutes))} mnt</span>
                    </td>
                    <td class="py-3 px-4 text-right whitespace-nowrap">
                        <button type="button" onclick="openEditTeacherModal('${safeId}')" title="Edit Akun Guru"
                                class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 transition mr-1">
                            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                            </svg>
                            <span>Edit</span>
                        </button>
                        <button type="button" onclick="Akun.open('guru', '${safeId}')" title="Ubah nama pengguna atau isi kata sandi sendiri"
                                class="p-1.5 rounded-lg text-slate-400 hover:text-blue-700 hover:bg-blue-50 transition align-middle">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"></path>
                            </svg>
                        </button>
                        <button type="button" onclick="removeTeacherAccount('${safeId}')" title="Hapus Akun Guru"
                                class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition align-middle">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                            </svg>
                        </button>
                    </td>
                </tr>`;
            }).join("");
        }

        function saveManagedRombels() {
            managedRombels = Array.from(new Set(managedRombels.map(normalizeRombelValue).filter(Boolean))).sort();
            safeStorageSet(STORAGE_KEYS.ROMBELS, JSON.stringify(managedRombels));
            syncRombelSuggestions();
            renderAdminRombelsTable();
        }

        function addAdminRombel(event) {
            event.preventDefault();
            const input = document.getElementById("newAdminRombelInput");
            const val = normalizeRombelValue(input.value);
            if (!val) {
                openDialog({
                    title: "Nama Rombel Tidak Valid",
                    message: "Masukkan nama rombel yang spesifik, misalnya VII-A atau VIII-B."
                });
                return;
            }
            const allExisting = getKnownRombels();
            if (allExisting.includes(val)) {
                openDialog({
                    title: "Rombel Sudah Ada",
                    message: `Rombel "${val}" sudah terdaftar dalam sistem.`
                });
                return;
            }
            managedRombels.push(val);
            saveManagedRombels();
            input.value = "";
        }

        function syncRombelsFromData() {
            const combined = getKnownRombels();
            managedRombels = combined;
            saveManagedRombels();
            openDialog({
                title: "Sinkronisasi Selesai",
                message: `${managedRombels.length} rombel berhasil disinkronkan dari data siswa dan bank soal.`
            });
        }

        let renameRombelOldName = "";

        function renameAdminRombel(encodedOldName) {
            const oldName = normalizeRombelValue(decodeURIComponent(encodedOldName));
            if (!oldName) return;
            renameRombelOldName = oldName;
            document.getElementById("renameRombelTitle").textContent = `Ubah Nama Rombel "${oldName}"`;
            const inp = document.getElementById("renameRombelInput");
            inp.value = oldName;
            const err = document.getElementById("renameRombelError");
            err.classList.add("hidden");
            err.textContent = "";
            const modal = document.getElementById("renameRombelModal");
            modal.classList.remove("hidden");
            modal.classList.add("flex");
            setTimeout(() => { inp.focus(); inp.select(); }, 50);
        }

        function closeRenameRombelModal() {
            const modal = document.getElementById("renameRombelModal");
            if (!modal) return;
            modal.classList.add("hidden");
            modal.classList.remove("flex");
            renameRombelOldName = "";
        }

        function submitRenameRombelModal(event) {
            event.preventDefault();
            const oldName = renameRombelOldName;
            if (!oldName) { closeRenameRombelModal(); return; }
            const newName = normalizeRombelValue(document.getElementById("renameRombelInput").value);
            if (!newName) {
                const err = document.getElementById("renameRombelError");
                err.textContent = "Masukkan nama rombel yang valid (mis. VIII-A).";
                err.classList.remove("hidden");
                return;
            }
            if (newName === oldName) { closeRenameRombelModal(); return; }

            managedRombels = managedRombels.filter(r => r !== oldName);
            if (!managedRombels.includes(newName)) managedRombels.push(newName);

            let studentChanged = false;
            registeredStudents.forEach(s => {
                if (normalizeRombelValue(s.className) === oldName) {
                    s.className = newName;
                    studentChanged = true;
                }
            });
            if (studentChanged) saveRegisteredStudents();

            let questionChanged = false;
            questions.forEach(q => {
                if (normalizeRombelValue(q.rombel) === oldName) {
                    q.rombel = newName;
                    questionChanged = true;
                }
            });
            if (questionChanged) {
                safeStorageSet(STORAGE_KEYS.QUESTIONS, JSON.stringify(questions));
            }

            let teacherChanged = false;
            teachers.forEach(t => {
                if (Array.isArray(t.allowedRombels) && t.allowedRombels.includes(oldName)) {
                    t.allowedRombels = Array.from(new Set(t.allowedRombels.map(r => r === oldName ? newName : r))).sort();
                    teacherChanged = true;
                }
            });
            if (teacherChanged) saveTeachersToStorage();

            saveManagedRombels();
            closeRenameRombelModal();
        }

        function removeAdminRombel(encodedName) {
            const name = normalizeRombelValue(decodeURIComponent(encodedName));
            if (!name) return;
            const studentCount = registeredStudents.filter(s => normalizeRombelValue(s.className) === name).length;
            const questionCount = questions.filter(q => normalizeRombelValue(q.rombel) === name).length;

            if (studentCount === 0 && questionCount > 0) {
                openDialog({
                    title: "Hapus Rombel?",
                    message: `Rombel "${name}" hanya dipakai oleh ${questionCount} soal (tidak ada siswa). Jika dihapus, target soal tersebut diubah menjadi "Semua Rombel".`,
                    showCancel: true,
                    confirmText: "Ya, Hapus",
                    onConfirm: () => {
                        questions.forEach(q => { if (normalizeRombelValue(q.rombel) === name) q.rombel = ""; });
                        safeStorageSet(STORAGE_KEYS.QUESTIONS, JSON.stringify(questions));
                        managedRombels = managedRombels.filter(r => r !== name);
                        saveManagedRombels();
                    }
                });
                return;
            }

            if (studentCount > 0 || questionCount > 0) {
                openDialog({
                    title: "Rombel Masih Digunakan",
                    message: `Rombel "${name}" masih dipakai oleh ${studentCount} siswa dan ${questionCount} soal. Ubah nama rombel atau pindahkan datanya terlebih dahulu sebelum menghapus.`
                });
                return;
            }

            openDialog({
                title: "Hapus Rombel?",
                message: `Rombel "${name}" akan dihapus dari daftar pilihan rombel.`,
                showCancel: true,
                confirmText: "Ya, Hapus",
                onConfirm: () => {
                    managedRombels = managedRombels.filter(r => r !== name);
                    saveManagedRombels();
                }
            });
        }

        function renderAdminRombelsTable() {
            const tbody = document.getElementById("adminRombelsTableBody");
            const badge = document.getElementById("adminRombelCountBadge");
            const list = getKnownRombels();
            const tabBadge = document.getElementById("tabRombelCountBadge");
            if (badge) badge.textContent = `${list.length} Rombel`;
            if (tabBadge) tabBadge.textContent = list.length;
            if (!tbody) return;

            if (list.length === 0) {
                tbody.innerHTML = `<tr><td colspan="5" class="py-8 px-4 text-center text-xs text-slate-400">Belum ada rombel terdaftar. Tambahkan nama rombel di formulir sebelah kiri.</td></tr>`;
                return;
            }

            tbody.innerHTML = list.map((r, idx) => {
                const studentCount = registeredStudents.filter(s => normalizeRombelValue(s.className) === r).length;
                const questionCount = questions.filter(q => normalizeRombelValue(q.rombel) === r).length;
                const esc = encodeURIComponent(r).replace(/'/g, "%27");
                return `
                    <tr class="hover:bg-slate-50/80 transition">
                        <td class="py-3 px-4 text-xs font-semibold text-slate-400">${idx + 1}</td>
                        <td class="py-3 px-4">
                            <span class="px-2.5 py-0.5 rounded-md bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900">${escapeHtml(r)}</span>
                        </td>
                        <td class="py-3 px-4 text-xs font-semibold text-slate-700">${studentCount} siswa</td>
                        <td class="py-3 px-4 text-xs font-semibold text-slate-700">${questionCount} soal</td>
                        <td class="py-3 px-4 text-right whitespace-nowrap">
                            <button type="button" onclick="renameAdminRombel('${esc}')" title="Ubah Nama Rombel"
                                    class="px-2.5 py-1 rounded-lg text-[11px] font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 transition mr-1">
                                Ubah
                            </button>
                            <button type="button" onclick="removeAdminRombel('${esc}')" title="Hapus Rombel"
                                    class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition align-middle">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                </svg>
                            </button>
                        </td>
                    </tr>
                `;
            }).join("");
        }

        function populateExamConfigForm() {
            document.getElementById("settingSchoolName").value = examConfig.schoolName;
            document.getElementById("settingExamTitle").value = examConfig.title;
            document.getElementById("settingExamSubject").value = examConfig.subject;
            document.getElementById("settingExamDuration").value = examConfig.durationMinutes;
            const urlEl = document.getElementById("settingCbtUrl");
            if (urlEl) urlEl.value = examConfig.cbtUrl || "";
        }

        function saveExamConfigForm(event) {
            event.preventDefault();
            const schoolName = document.getElementById("settingSchoolName").value.trim();
            const title = document.getElementById("settingExamTitle").value.trim();
            const subject = document.getElementById("settingExamSubject").value.trim();
            const durationMinutes = parseInt(document.getElementById("settingExamDuration").value, 10) || 15;
            const urlEl = document.getElementById("settingCbtUrl");
            const rawCbtUrl = urlEl ? urlEl.value.trim() : (examConfig.cbtUrl || "");

            if (!schoolName || !title || !subject) return;

            let cbtUrl = "";
            if (rawCbtUrl) {
                const normalized = normalizeCbtUrlInput(rawCbtUrl);
                try {
                    const parsed = new URL(normalized);
                    if (!/^https?:$/.test(parsed.protocol)) throw new Error("invalid");
                    cbtUrl = normalized;
                } catch (e) {
                    openDialog({
                        title: "Link CBT Tidak Valid",
                        message: "Masukkan alamat URL yang valid (diawali https:// atau http://), atau kosongkan untuk otomatis."
                    });
                    return;
                }
            }

            examConfig = { ...examConfig, schoolName, title, subject, durationMinutes, cbtUrl };

            safeStorageSet(STORAGE_KEYS.EXAM_CONFIG, JSON.stringify(examConfig));

            applyExamConfigToUI();
            openDialog({
                title: "Pengaturan Disimpan",
                message: "Konfigurasi ujian berhasil diperbarui. Token ujian diatur per mapel oleh masing-masing guru."
            });
        }

        function downloadStudentTemplateCSV() {
            const csvContent =
                "nisn,nama,kelas,tempat_lahir,tanggal_lahir\n" +
                "0091234561,Ahmad Fauzan,VIII-A,Makassar,14 Maret 2011\n" +
                "0091234562,Siti Aminah,VIII-A,Gowa,22 Juli 2011\n" +
                "0091234563,Budi Santoso,VIII-B,Jeneponto,05 November 2010\n" +
                "0091234564,Dewi Lestari,VIII-B,Bantaeng,19 Januari 2011\n";
            const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = "template_biodata_siswa_cbt.csv";
            link.click();
            URL.revokeObjectURL(url);
        }

        function detectCsvDelimiter(lines) {
            const sample = lines.slice(0, 5).join("\n");
            const semicolons = (sample.match(/;/g) || []).length;
            const commas = (sample.match(/,/g) || []).length;
            return semicolons > commas ? ";" : ",";
        }

        function parseDelimitedLine(line, delimiter) {
            const result = [];
            let current = "";
            let inQuotes = false;
            for (let i = 0; i < line.length; i++) {
                const char = line[i];
                if (char === '"') {
                    if (inQuotes && line[i + 1] === '"') {
                        current += '"';
                        i++;
                    } else {
                        inQuotes = !inQuotes;
                    }
                } else if (char === delimiter && !inQuotes) {
                    result.push(current.trim());
                    current = "";
                } else {
                    current += char;
                }
            }
            result.push(current.trim());
            return result;
        }

        function handleStudentFileUpload(event) {
            const file = event.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = function(e) {
                try {
                    const content = e.target.result.trim();
                    let parsedList = [];

                    if (file.name.toLowerCase().endsWith(".json")) {
                        const jsonData = JSON.parse(content);
                        if (!Array.isArray(jsonData)) throw new Error("Format JSON harus berupa array.");
                        parsedList = jsonData.map(item => ({
                            nisn: String(item.nisn || item.NISN || "").trim(),
                            name: String(item.nama || item.name || "").trim(),
                            className: normalizeRombelValue(item.kelas || item.rombel || item.class || item.className || ""),
                            birthPlace: String(item.tempat_lahir || item.birthPlace || item.tempatLahir || "-").trim(),
                            birthDate: String(item.tanggal_lahir || item.birthDate || item.tanggalLahir || "-").trim()
                        })).filter(s => s.nisn && s.name);
                    } else {
                        const lines = content.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
                        if (lines.length === 0) throw new Error("File kosong.");

                        const delimiter = detectCsvDelimiter(lines);
                        const firstCols = parseDelimitedLine(lines[0], delimiter).map(c => c.toLowerCase());
                        const hasHeader = firstCols.some(c =>
                            c.includes("nisn") || c.includes("nama") || c.includes("name")
                        );

                        const startRow = hasHeader ? 1 : 0;
                        let nisnIdx = 0, nameIdx = 1, classIdx = 2, birthPlaceIdx = 3, birthDateIdx = 4;

                        if (hasHeader) {
                            const fNisn = firstCols.findIndex(c => c.includes("nisn"));
                            const fName = firstCols.findIndex(c => c.includes("nama") || c.includes("name"));
                            const fClass = firstCols.findIndex(c => c.includes("kelas") || c.includes("rombel") || c.includes("class"));
                            const fPlace = firstCols.findIndex(c => c.includes("tempat"));
                            const fDate = firstCols.findIndex(c => c.includes("tanggal") || c.includes("tgl"));

                            if (fNisn !== -1) nisnIdx = fNisn;
                            if (fName !== -1) nameIdx = fName;
                            if (fClass !== -1) classIdx = fClass;
                            if (fPlace !== -1) birthPlaceIdx = fPlace;
                            if (fDate !== -1) birthDateIdx = fDate;
                        }

                        for (let i = startRow; i < lines.length; i++) {
                            const cols = parseDelimitedLine(lines[i], delimiter);
                            const nisn = (cols[nisnIdx] || "").trim();
                            const name = (cols[nameIdx] || "").trim();
                            const className = normalizeRombelValue((cols[classIdx] || "").trim());
                            const birthPlace = (cols[birthPlaceIdx] || "-").trim();
                            const birthDate = (cols[birthDateIdx] || "-").trim();

                            if (nisn && name) {
                                parsedList.push({ nisn, name, className, birthPlace, birthDate });
                            }
                        }
                    }

                    if (parsedList.length === 0) {
                        throw new Error("Tidak ada data siswa valid yang ditemukan. Pastikan minimal kolom NISN dan Nama terisi.");
                    }

                    let addedCount = 0;
                    let updatedCount = 0;
                    parsedList.forEach(item => {
                        const existingIndex = registeredStudents.findIndex(
                            s => normalizeText(s.nisn) === normalizeText(item.nisn)
                        );
                        if (existingIndex === -1) {
                            registeredStudents.push(item);
                            addedCount++;
                        } else {
                            registeredStudents[existingIndex] = item;
                            updatedCount++;
                        }
                    });

                    saveRegisteredStudents();
                    openDialog({
                        title: "Upload Biodata Siswa Berhasil",
                        message: `${addedCount} siswa baru ditambahkan dan ${updatedCount} data diperbarui. Total peserta terdaftar: ${registeredStudents.length} siswa.`
                    });
                } catch (err) {
                    openDialog({
                        title: "Gagal Membaca File",
                        message: err.message || "Pastikan format file CSV atau JSON sudah sesuai template."
                    });
                } finally {
                    event.target.value = "";
                }
            };
            reader.readAsText(file);
        }

        function addSingleStudent(event) {
            event.preventDefault();
            const nisnInput = document.getElementById("manualStudentNisn");
            const nameInput = document.getElementById("manualStudentName");
            const classInput = document.getElementById("manualStudentClass");
            const birthPlaceInput = document.getElementById("manualStudentBirthPlace");
            const birthDateInput = document.getElementById("manualStudentBirthDate");

            const nisn = nisnInput.value.trim();
            const name = nameInput.value.trim();
            const className = normalizeRombelValue(classInput.value);
            const birthPlace = birthPlaceInput.value.trim();
            const birthDate = birthDateInput.value.trim();

            if (!nisn || !name || !className) return;

            const exists = registeredStudents.some(
                s => normalizeText(s.nisn) === normalizeText(nisn)
            );

            if (exists) {
                openDialog({
                    title: "NISN Sudah Terdaftar",
                    message: `Peserta dengan NISN "${nisn}" sudah ada dalam daftar.`
                });
                return;
            }

            registeredStudents.push({ nisn, name, className, birthPlace, birthDate });
            saveRegisteredStudents();

            nisnInput.value = "";
            nameInput.value = "";
            classInput.value = "";
            birthPlaceInput.value = "";
            birthDateInput.value = "";
        }

        /* ---------- FILTER PER KELAS & DATA SISWA (ADMIN) ---------- */
        let adminStudentClassFilter = "ALL";
        let adminStudentSearch = "";

        function setAdminStudentClassFilter(val) {
            adminStudentClassFilter = decodeURIComponent(val || "ALL");
            renderRegisteredStudentsTable();
        }

        function setAdminStudentSearch(val) {
            adminStudentSearch = String(val || "");
            renderRegisteredStudentsTable();
        }

        function resetAdminStudentFilter() {
            adminStudentClassFilter = "ALL";
            adminStudentSearch = "";
            const inp = document.getElementById("adminStudentSearchInput");
            if (inp) inp.value = "";
            renderRegisteredStudentsTable();
        }

        function getFilteredRegisteredStudents() {
            const needle = normalizeText(adminStudentSearch);
            return registeredStudents
                .filter(s => {
                    const cls = normalizeRombelValue(s.className);
                    if (adminStudentClassFilter === "__EMPTY__") {
                        if (cls) return false;
                    } else if (adminStudentClassFilter !== "ALL") {
                        if (cls !== adminStudentClassFilter) return false;
                    }
                    if (needle) {
                        const hay = normalizeText(`${s.nisn} ${s.name} ${cls}`);
                        if (!hay.includes(needle)) return false;
                    }
                    return true;
                })
                .sort((a, b) =>
                    normalizeRombelValue(a.className).localeCompare(normalizeRombelValue(b.className), "id") ||
                    String(a.name || "").localeCompare(String(b.name || ""), "id")
                );
        }

        function removeRegisteredStudent(encodedNisn) {
            const targetNisn = decodeURIComponent(encodedNisn);
            const target = registeredStudents.find(s => normalizeText(s.nisn) === normalizeText(targetNisn));
            if (!target) return;
            openDialog({
                title: "Hapus Data Siswa?",
                message: `Siswa "${target.name}" (NISN: ${target.nisn}, Kelas: ${normalizeRombelValue(target.className) || "-"}) akan dihapus dari daftar peserta ujian.`,
                showCancel: true,
                confirmText: "Ya, Hapus",
                onConfirm: () => {
                    registeredStudents = registeredStudents.filter(s => normalizeText(s.nisn) !== normalizeText(targetNisn));
                    saveRegisteredStudents();
                }
            });
        }

        function confirmClearStudents() {
            if (registeredStudents.length === 0) return;
            const isClassFiltered = adminStudentClassFilter !== "ALL";
            const classLabel = adminStudentClassFilter === "__EMPTY__" ? "Tanpa Kelas" : adminStudentClassFilter;
            const targets = isClassFiltered
                ? registeredStudents.filter(s => {
                    const cls = normalizeRombelValue(s.className);
                    return adminStudentClassFilter === "__EMPTY__" ? !cls : cls === adminStudentClassFilter;
                })
                : registeredStudents;
            if (targets.length === 0) return;

            openDialog({
                title: isClassFiltered ? `Hapus Semua Siswa Kelas ${classLabel}?` : "Hapus Semua Data Siswa?",
                message: isClassFiltered
                    ? `${targets.length} siswa pada kelas ${classLabel} akan dihapus. Siswa dari kelas lain tetap aman.`
                    : `Seluruh ${targets.length} siswa terdaftar akan dihapus. Siswa tidak akan bisa login sebelum data diunggah kembali.`,
                showCancel: true,
                confirmText: isClassFiltered ? `Ya, Hapus Kelas ${classLabel}` : "Ya, Hapus Semua",
                onConfirm: () => {
                    if (isClassFiltered) {
                        registeredStudents = registeredStudents.filter(s => {
                            const cls = normalizeRombelValue(s.className);
                            return adminStudentClassFilter === "__EMPTY__" ? !!cls : cls !== adminStudentClassFilter;
                        });
                        adminStudentClassFilter = "ALL";
                    } else {
                        registeredStudents = [];
                    }
                    saveRegisteredStudents();
                }
            });
        }

        function renderRegisteredStudentsTable() {
            const tbody = document.getElementById("registeredStudentsTableBody");
            const badge = document.getElementById("adminStudentCountBadge");
            const tabBadge = document.getElementById("tabStudentCountBadge");
            const selectEl = document.getElementById("adminStudentClassSelect");
            const chipsEl = document.getElementById("adminStudentClassChips");
            const resetBtn = document.getElementById("adminStudentFilterResetBtn");
            const clearBtn = document.getElementById("adminClearStudentsBtn");
            if (tabBadge) tabBadge.textContent = registeredStudents.length;

            const classCounts = {};
            let emptyCount = 0;
            registeredStudents.forEach(s => {
                const cls = normalizeRombelValue(s.className);
                if (cls) classCounts[cls] = (classCounts[cls] || 0) + 1;
                else emptyCount++;
            });
            const classList = Object.keys(classCounts).sort((a, b) => a.localeCompare(b, "id"));

            if (adminStudentClassFilter !== "ALL") {
                if (adminStudentClassFilter === "__EMPTY__" && emptyCount === 0) adminStudentClassFilter = "ALL";
                else if (adminStudentClassFilter !== "__EMPTY__" && !classList.includes(adminStudentClassFilter)) adminStudentClassFilter = "ALL";
            }

            if (selectEl) {
                selectEl.innerHTML =
                    `<option value="ALL"${adminStudentClassFilter === "ALL" ? " selected" : ""}>Semua Kelas (${registeredStudents.length})</option>` +
                    classList.map(r => `<option value="${encodeURIComponent(r)}"${adminStudentClassFilter === r ? " selected" : ""}>${escapeHtml(r)} (${classCounts[r]})</option>`).join("") +
                    (emptyCount > 0 ? `<option value="__EMPTY__"${adminStudentClassFilter === "__EMPTY__" ? " selected" : ""}>Tanpa Kelas (${emptyCount})</option>` : "");
            }

            if (chipsEl) {
                if (classList.length === 0 && emptyCount === 0) {
                    chipsEl.innerHTML = "";
                } else {
                    const chipHtml = (val, label, count) => {
                        const on = adminStudentClassFilter === val;
                        const escVal = encodeURIComponent(val).replace(/'/g, "%27");
                        return `<button type="button" onclick="setAdminStudentClassFilter('${escVal}')"
                                class="px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${
                                    on
                                        ? "bg-blue-700 border-blue-700 text-white"
                                        : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-800"
                                }">${escapeHtml(label)} <span class="${on ? "text-blue-100" : "text-slate-400"}">(${count})</span></button>`;
                    };
                    chipsEl.innerHTML =
                        chipHtml("ALL", "Semua", registeredStudents.length) +
                        classList.map(r => chipHtml(r, r, classCounts[r])).join("") +
                        (emptyCount > 0 ? chipHtml("__EMPTY__", "Tanpa Kelas", emptyCount) : "");
                }
            }

            const shown = getFilteredRegisteredStudents();
            const isFiltered = adminStudentClassFilter !== "ALL" || adminStudentSearch.trim() !== "";
            if (resetBtn) resetBtn.classList.toggle("hidden", !isFiltered);

            if (badge) {
                badge.textContent = isFiltered
                    ? `${shown.length} / ${registeredStudents.length} Siswa`
                    : `${registeredStudents.length} Siswa`;
            }

            if (clearBtn) {
                if (adminStudentClassFilter !== "ALL") {
                    const lbl = adminStudentClassFilter === "__EMPTY__" ? "Tanpa Kelas" : adminStudentClassFilter;
                    clearBtn.textContent = `Hapus ${lbl}`;
                } else {
                    clearBtn.textContent = "Hapus Semua";
                }
            }

            if (registeredStudents.length === 0) {
                tbody.innerHTML = `
                    <tr>
                        <td colspan="6" class="py-10 px-4 text-center text-xs text-slate-400">
                            Belum ada siswa yang didaftarkan. Silakan unggah file Excel Dapodik / CSV / JSON biodata siswa atau tambahkan secara manual.
                        </td>
                    </tr>
                `;
                return;
            }

            if (shown.length === 0) {
                tbody.innerHTML = `
                    <tr>
                        <td colspan="6" class="py-10 px-4 text-center text-xs text-slate-400">
                            Tidak ada siswa yang sesuai dengan filter kelas atau kata kunci pencarian.
                        </td>
                    </tr>
                `;
                return;
            }

            tbody.innerHTML = shown.map((s, idx) => {
                const escNisn = encodeURIComponent(String(s.nisn || "")).replace(/'/g, "%27");
                const cls = normalizeRombelValue(s.className);
                const gb = getGradeBadgeStyle(getRombelGradeLevel(cls));
                return `
                <tr class="hover:bg-slate-50/80 transition">
                    <td class="py-3 px-3.5 text-xs font-semibold text-slate-400">${idx + 1}</td>
                    <td class="py-3 px-3.5 font-mono text-xs font-bold text-blue-800">${escapeHtml(s.nisn)}</td>
                    <td class="py-3 px-3.5 font-semibold text-slate-800">${escapeHtml(s.name)}</td>
                    <td class="py-3 px-3.5">
                        <span class="px-2 py-0.5 rounded-md border text-xs font-bold ${cls ? gb.cls : "bg-slate-100 border-slate-200 text-slate-500"}">${escapeHtml(cls || "-")}</span>
                    </td>
                    <td class="py-3 px-3.5 text-xs text-slate-600">${escapeHtml(s.birthPlace || "-")}, ${escapeHtml(s.birthDate || "-")}</td>
                    <td class="py-3 px-3.5 text-right">
                        <button type="button" onclick="removeRegisteredStudent('${escNisn}')" title="Hapus Siswa"
                                class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                            </svg>
                        </button>
                    </td>
                </tr>`;
            }).join("");
        }

        // --- KOMPRESI & UPLOAD GAMBAR SOAL + OPSI A-D ---
        function compressImageFile(file, maxWidth = 640, quality = 0.75) {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const img = new Image();
                    img.onload = function() {
                        let width = img.width;
                        let height = img.height;

                        if (width > maxWidth) {
                            height = Math.round((height * maxWidth) / width);
                            width = maxWidth;
                        }

                        const canvas = document.createElement("canvas");
                        canvas.width = width;
                        canvas.height = height;
                        const ctx = canvas.getContext("2d");
                        ctx.drawImage(img, 0, 0, width, height);

                        const mimeType = file.type === "image/png" ? "image/png" : "image/jpeg";
                        const dataUrl = mimeType === "image/png"
                            ? canvas.toDataURL("image/png")
                            : canvas.toDataURL("image/jpeg", quality);
                        resolve(dataUrl);
                    };
                    img.onerror = () => reject(new Error("Gagal memuat file gambar."));
                    img.src = e.target.result;
                };
                reader.onerror = () => reject(new Error("Gagal membaca file gambar."));
                reader.readAsDataURL(file);
            });
        }

        function setQuestionImagePreview(dataUrl) {
            document.getElementById("inputQuestionImageData").value = dataUrl || "";
            const previewBox = document.getElementById("questionImagePreviewBox");
            const previewImg = document.getElementById("questionImagePreviewImg");
            const removeBtn = document.getElementById("removeQuestionImageBtn");

            if (dataUrl) {
                previewImg.src = dataUrl;
                previewBox.classList.remove("hidden");
                removeBtn.classList.remove("hidden");
            } else {
                previewImg.src = "";
                previewBox.classList.add("hidden");
                removeBtn.classList.add("hidden");
            }
        }

        async function handleQuestionImageUpload(event) {
            const file = event.target.files[0];
            if (!file) return;

            if (!file.type.startsWith("image/")) {
                openDialog({
                    title: "Format File Tidak Didukung",
                    message: "Silakan pilih file gambar (JPG, PNG, atau WEBP)."
                });
                event.target.value = "";
                return;
            }

            try {
                const compressedDataUrl = await compressImageFile(file, 640, 0.75);
                setQuestionImagePreview(compressedDataUrl);
            } catch (err) {
                openDialog({
                    title: "Gagal Memproses Gambar",
                    message: err.message || "Terjadi kesalahan saat mengolah gambar."
                });
            } finally {
                event.target.value = "";
            }
        }

        function removeQuestionImage() {
            setQuestionImagePreview("");
            const fileInput = document.getElementById("questionImageFileInput");
            if (fileInput) fileInput.value = "";
        }

        function setOptionImagePreview(letter, dataUrl) {
            const hiddenEl = document.getElementById("inputOptionImage" + letter);
            const previewBox = document.getElementById("optionImagePreviewBox" + letter);
            const previewImg = document.getElementById("optionImagePreviewImg" + letter);
            const removeBtn = document.getElementById("removeOptionImageBtn" + letter);

            if (!hiddenEl || !previewBox || !previewImg || !removeBtn) return;

            hiddenEl.value = dataUrl || "";
            if (dataUrl) {
                previewImg.src = dataUrl;
                previewBox.classList.remove("hidden");
                removeBtn.classList.remove("hidden");
            } else {
                previewImg.src = "";
                previewBox.classList.add("hidden");
                removeBtn.classList.add("hidden");
            }
        }

        async function handleOptionImageUpload(event, letter) {
            const file = event.target.files[0];
            if (!file) return;

            if (!file.type.startsWith("image/")) {
                openDialog({
                    title: "Format File Tidak Didukung",
                    message: `Silakan pilih file gambar (JPG, PNG, atau WEBP) untuk Pilihan ${letter}.`
                });
                event.target.value = "";
                return;
            }

            try {
                const compressedDataUrl = await compressImageFile(file, 480, 0.75);
                setOptionImagePreview(letter, compressedDataUrl);
            } catch (err) {
                openDialog({
                    title: "Gagal Memproses Gambar Opsi",
                    message: err.message || "Terjadi kesalahan saat mengolah gambar pilihan."
                });
            } finally {
                event.target.value = "";
            }
        }

        function removeOptionImage(letter) {
            setOptionImagePreview(letter, "");
            const fileInput = document.getElementById("optionImageFile" + letter);
            if (fileInput) fileInput.value = "";
        }

        function escapeHtml(str) {
            return String(str)
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")
                .replace(/"/g, "&quot;")
                .replace(/'/g, "&#039;");
        }

        /* =========================================================================
           8. TIMER & LOGIKA RUANG UJIAN ANBK (SESUAI ROMBEL SISWA)
           ========================================================================= */
        function startTimer() {
            remainingSeconds = Math.max(0, Math.ceil((examEndAt - Date.now()) / 1000));
            updateTimerUI();
            if (timerInterval) clearInterval(timerInterval);

            timerInterval = setInterval(() => {
                remainingSeconds = Math.max(0, Math.ceil((examEndAt - Date.now()) / 1000));
                updateTimerUI();

                if (remainingSeconds <= 0) {
                    clearInterval(timerInterval);
                    finishExam();
                    openDialog({
                        title: "Waktu Ujian Habis",
                        message: "Alokasi waktu pengerjaan telah berakhir. Jawaban Anda dikumpulkan secara otomatis."
                    });
                }
            }, 1000);
        }

        function updateTimerUI() {
            const safeSeconds = Math.max(0, remainingSeconds);
            const mins = Math.floor(safeSeconds / 60);
            const secs = safeSeconds % 60;
            const formatted = String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");

            document.getElementById("timerText").textContent = formatted;
            const timerBox = document.getElementById("timerBox");

            if (safeSeconds < 300) {
                timerBox.className = "flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-rose-600 border border-rose-400 text-white shadow-md timer-warning";
            } else {
                timerBox.className = "flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-blue-800/80 border border-blue-400/30 text-white shadow-inner";
            }
        }

        function setFontSize(size) {
            currentFontSize = size;

            ["sm", "base", "lg"].forEach(s => {
                const btn = document.getElementById("fontBtn-" + s);
                if (s === size) {
                    btn.className = "px-2.5 py-1 rounded-md text-xs font-bold bg-blue-100 text-blue-800 transition";
                } else {
                    btn.className = "px-2.5 py-1 rounded-md text-xs font-bold text-slate-600 hover:bg-slate-100 transition";
                }
            });

            renderQuestion(currentIndex);
        }

        function selectExamSubjectTab(subj) {
            subj = decodeURIComponent(subj);
            activeExamSubjectTab = subj;
            if (subj !== "ALL") {
                const currentQSubj = studentExamQuestions[currentIndex]?.q?.subject;
                if (currentQSubj !== subj) {
                    const firstIdx = studentExamQuestions.findIndex(entry => entry.q.subject === subj);
                    if (firstIdx !== -1) {
                        renderQuestion(firstIdx);
                        return;
                    }
                }
            }
            renderQuestionGrid();
        }

        function renderExamSubjectTabs() {
            const tabsEl = document.getElementById("examSubjectTabs");
            if (!tabsEl) return;

            const subjects = getUniqueSubjects(studentExamQuestions);
            const allBtn = `
                <button type="button" onclick="selectExamSubjectTab('ALL')"
                        class="px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                            activeExamSubjectTab === "ALL"
                                ? "bg-blue-700 text-white"
                                : "bg-white border border-slate-300 text-slate-700 hover:bg-slate-100"
                        }">
                    Semua (${studentExamQuestions.length})
                </button>
            `;

            const subjBtns = subjects.map(subj => {
                const count = studentExamQuestions.filter(entry => entry.q.subject === subj).length;
                const isActive = activeExamSubjectTab === subj;
                return `
                    <button type="button" onclick="selectExamSubjectTab('${encodeURIComponent(subj).replace(/'/g, "%27")}')"
                            class="px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                                isActive
                                    ? "bg-indigo-700 text-white"
                                    : "bg-indigo-50 border border-indigo-200 text-indigo-800 hover:bg-indigo-100"
                            }">
                        ${escapeHtml(subj)} (${count})
                    </button>
                `;
            }).join("");

            tabsEl.innerHTML = allBtn + subjBtns;
        }

        function renderQuestion(index) {
            renderQuestionCore(index);
            saveExamSession();
        }

        function renderQuestionCore(index) {
            currentIndex = index;
            const entry = studentExamQuestions[index];
            if (!entry) return;
            const item = entry.q;
            const selected = userAnswers[index];
            const isDoubt = !!doubtfulSet[index];
            const meta = QUESTION_TYPES[item.type] || QUESTION_TYPES.PG;

            document.getElementById("questionNumberBadge").textContent = index + 1;
            document.getElementById("questionTotalLabel").textContent = "dari " + studentExamQuestions.length;
            document.getElementById("questionSubjectBadge").textContent = "Mapel: " + item.subject;
            document.getElementById("questionRombelBadge").textContent = item.rombel ? "Rombel: " + item.rombel : "Semua Rombel";
            const typeBadge = document.getElementById("questionTypeBadge");
            typeBadge.textContent = meta.label;
            typeBadge.className = `inline-flex items-center px-2.5 py-1 rounded-lg border text-xs font-bold ${meta.badge}`;

            const qTextEl = document.getElementById("questionText");
            const qSizeClass = currentFontSize === "sm" ? "text-sm" : currentFontSize === "lg" ? "text-lg sm:text-xl" : "text-base sm:text-[17px]";
            qTextEl.className = `${qSizeClass} text-slate-800 font-medium leading-relaxed ${item.image ? "mb-4" : "mb-4"}`;
            qTextEl.innerHTML = `<span class="font-heading font-extrabold text-blue-700 mr-2">${index + 1}.</span>${escapeHtml(item.question)}`;

            const imgWrapper = document.getElementById("examQuestionImageWrapper");
            const imgEl = document.getElementById("examQuestionImage");
            if (item.image) {
                imgEl.src = item.image;
                imgWrapper.classList.remove("hidden");
            } else {
                imgEl.src = "";
                imgWrapper.classList.add("hidden");
            }

            const optSizeClass = currentFontSize === "sm" ? "text-xs sm:text-sm" : currentFontSize === "lg" ? "text-base sm:text-lg" : "text-sm sm:text-base";

            const container = document.getElementById("optionsContainer");
            container.innerHTML = "";

            const hint = document.createElement("p");
            hint.className = "text-xs font-semibold text-slate-500 mb-1";
            hint.textContent = meta.studentHint;
            container.appendChild(hint);

            if (item.type === "ESSAY") {
                const ta = document.createElement("textarea");
                ta.rows = 8;
                ta.value = selected || "";
                ta.placeholder = "Ketik jawaban Anda di sini...";
                ta.className = `w-full px-4 py-3 rounded-xl border-2 border-slate-200 bg-white ${optSizeClass} text-slate-800 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none transition`;
                ta.oninput = () => setEssayAnswer(ta.value);
                container.appendChild(ta);
            } else if (item.type === "ISIAN") {
                const inp = document.createElement("input");
                inp.type = "text";
                inp.value = selected || "";
                inp.maxLength = 120;
                inp.autocomplete = "off";
                inp.setAttribute("autocapitalize", "off");
                inp.spellcheck = false;
                inp.placeholder = "Ketik jawaban singkat Anda...";
                inp.className = `w-full sm:max-w-md px-4 py-3 rounded-xl border-2 border-slate-200 bg-white ${optSizeClass} font-semibold text-slate-800 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none transition`;
                inp.oninput = () => setEssayAnswer(inp.value);
                container.appendChild(inp);
            } else if (item.type === "PGK") {
                const chosenSet = new Set(parseMultiKey(selected));
                ["A", "B", "C", "D"].forEach(letter => {
                    const isSelected = chosenSet.has(letter);
                    const optImg = item.optionImages[letter] || "";
                    const btn = document.createElement("button");
                    btn.type = "button";
                    btn.onclick = () => toggleMultiOption(letter);
                    btn.className = `w-full text-left p-3.5 sm:p-4 rounded-xl border-2 transition flex items-start gap-3.5 group ${
                        isSelected
                            ? "border-indigo-600 bg-indigo-50/80 text-indigo-950 shadow-sm"
                            : "border-slate-200 bg-white hover:border-indigo-400 hover:bg-slate-50 text-slate-700"
                    }`;
                    btn.innerHTML = `
                        <span class="w-7 h-7 rounded-md flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 transition ${
                            isSelected ? "bg-indigo-600 text-white shadow-sm" : "bg-white text-transparent border-2 border-slate-300"
                        }">✓</span>
                        <div class="flex-1 space-y-2">
                            <span class="block ${optSizeClass} ${isSelected ? "font-semibold" : "font-normal"} leading-snug"><span class="font-bold mr-1.5">${letter}.</span>${escapeHtml(item.options[letter])}</span>
                            ${optImg ? `<img src="${escapeHtml(optImg)}" alt="Gambar Pilihan ${letter}" class="max-h-32 w-auto rounded-lg border border-slate-200 bg-white object-contain">` : ""}
                        </div>
                    `;
                    container.appendChild(btn);
                });
            } else if (item.type === "BS") {
                const grid = document.createElement("div");
                grid.className = "grid grid-cols-1 sm:grid-cols-2 gap-3";
                ["A", "B"].forEach(letter => {
                    const isSelected = selected === letter;
                    const isTrue = letter === "A";
                    const btn = document.createElement("button");
                    btn.type = "button";
                    btn.onclick = () => selectOption(letter);
                    btn.className = `w-full p-4 rounded-xl border-2 transition flex items-center justify-center gap-3 font-bold ${optSizeClass} ${
                        isSelected
                            ? (isTrue ? "border-emerald-600 bg-emerald-50 text-emerald-900 shadow-sm" : "border-rose-600 bg-rose-50 text-rose-900 shadow-sm")
                            : "border-slate-200 bg-white hover:border-blue-400 hover:bg-slate-50 text-slate-700"
                    }`;
                    btn.innerHTML = `
                        <span class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                            isSelected
                                ? (isTrue ? "bg-emerald-600 text-white" : "bg-rose-600 text-white")
                                : "bg-slate-100 text-slate-600 border border-slate-300"
                        }">${isTrue ? "✓" : "✕"}</span>
                        <span>${isTrue ? "Benar" : "Salah"}</span>`;
                    grid.appendChild(btn);
                });
                container.appendChild(grid);
            } else if (item.type === "JODOH" && item.pairs.length === 1) {
                // Satu pernyataan per nomor: pilihannya langsung ditekan.
                const layout = getMatchingLayout(item);
                hint.textContent = "Pilih pasangan yang tepat.";
                if (item.pairs[0].left !== item.question) {
                    const kiri = document.createElement("p");
                    kiri.className = `${optSizeClass} text-slate-800 font-medium`;
                    kiri.textContent = item.pairs[0].left;
                    container.insertBefore(kiri, hint);
                }
                layout.order.forEach((orig, pos) => {
                    const letter = String.fromCharCode(65 + pos), isSelected = selected === letter;
                    const btn = document.createElement("button");
                    btn.type = "button";
                    btn.onclick = () => { setMatchAnswer(0, letter); renderQuestionCore(currentIndex); };
                    btn.className = `w-full text-left p-3.5 sm:p-4 rounded-xl border-2 transition flex items-start gap-3.5 group ${
                        isSelected
                            ? "border-blue-700 bg-blue-50/80 text-blue-950 shadow-sm"
                            : "border-slate-200 bg-white hover:border-blue-400 hover:bg-slate-50 text-slate-700"
                    }`;
                    btn.innerHTML = `
                        <span class="w-8 h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold shrink-0 mt-0.5 transition ${
                            isSelected
                                ? "bg-blue-700 text-white shadow-sm"
                                : "bg-slate-100 text-slate-600 border border-slate-300 group-hover:border-blue-400 group-hover:text-blue-700"
                        }">${letter}</span>
                        <span class="block flex-1 ${optSizeClass} ${isSelected ? "font-semibold" : "font-normal"} leading-snug self-center">${escapeHtml(layout.rightPool[orig])}</span>`;
                    container.appendChild(btn);
                });
            } else if (item.type === "JODOH") {
                const layout = getMatchingLayout(item);
                const letters = layout.order.map((_, pos) => String.fromCharCode(65 + pos));
                const got = String(selected || "").split("|");

                const wrap = document.createElement("div");
                wrap.className = "grid grid-cols-1 lg:grid-cols-2 gap-4";
                wrap.innerHTML = `
                    <div class="space-y-2.5">
                        ${item.pairs.map((p, i) => `
                            <div class="flex items-start gap-3 p-3 rounded-xl border-2 ${got[i] ? "border-blue-300 bg-blue-50/60" : "border-slate-200 bg-white"}">
                                <span class="w-7 h-7 rounded-full bg-purple-600 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">${i + 1}</span>
                                <div class="flex-1 space-y-2">
                                    <span class="block ${optSizeClass} text-slate-800 leading-snug">${escapeHtml(p.left)}</span>
                                    <select onchange="setMatchAnswer(${i}, this.value)"
                                            class="w-full sm:w-56 px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-800 focus:border-blue-600 outline-none">
                                        <option value="">— Pilih pasangan —</option>
                                        ${letters.map(l => `<option value="${l}"${got[i] === l ? " selected" : ""}>${l}</option>`).join("")}
                                    </select>
                                </div>
                            </div>`).join("")}
                    </div>
                    <div class="p-3.5 rounded-xl border border-purple-200 bg-purple-50/50 h-fit">
                        <span class="block text-[11px] font-bold uppercase tracking-wider text-purple-800 mb-2">Pilihan Pasangan (${layout.rightPool.length} Pilihan)</span>
                        <div class="space-y-2">
                            ${layout.order.map((orig, pos) => `
                                <div class="flex items-start gap-2.5">
                                    <span class="w-6 h-6 rounded-full bg-white border border-purple-300 text-purple-800 flex items-center justify-center text-[11px] font-bold shrink-0">${letters[pos]}</span>
                                    <span class="${optSizeClass} text-slate-800 leading-snug">${escapeHtml(layout.rightPool[orig])}</span>
                                </div>`).join("")}
                        </div>
                    </div>`;
                container.appendChild(wrap);
            } else {
                ["A", "B", "C", "D"].forEach(letter => {
                    const isSelected = selected === letter;
                    const optImg = item.optionImages[letter] || "";
                    const btn = document.createElement("button");
                    btn.type = "button";
                    btn.onclick = () => selectOption(letter);

                    btn.className = `w-full text-left p-3.5 sm:p-4 rounded-xl border-2 transition flex items-start gap-3.5 group ${
                        isSelected
                            ? "border-blue-700 bg-blue-50/80 text-blue-950 shadow-sm"
                            : "border-slate-200 bg-white hover:border-blue-400 hover:bg-slate-50 text-slate-700"
                    }`;

                    btn.innerHTML = `
                        <span class="w-8 h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold shrink-0 mt-0.5 transition ${
                            isSelected
                                ? "bg-blue-700 text-white shadow-sm"
                                : "bg-slate-100 text-slate-600 border border-slate-300 group-hover:border-blue-400 group-hover:text-blue-700"
                        }">${letter}</span>
                        <div class="flex-1 space-y-2">
                            <span class="block ${optSizeClass} ${isSelected ? "font-semibold" : "font-normal"} leading-snug">${escapeHtml(item.options[letter])}</span>
                            ${optImg ? `<img src="${escapeHtml(optImg)}" alt="Gambar Pilihan ${letter}" class="max-h-32 w-auto rounded-lg border border-slate-200 bg-white object-contain">` : ""}
                        </div>
                    `;
                    container.appendChild(btn);
                });
            }

            const doubtIcon = document.getElementById("doubtCheckboxIcon");
            if (isDoubt) {
                doubtIcon.innerHTML = `<svg class="w-3.5 h-3.5 text-amber-700" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path></svg>`;
            } else {
                doubtIcon.innerHTML = "";
            }

            document.getElementById("btnPrev").disabled = index === 0;
            const btnNext = document.getElementById("btnNext");
            const btnFinish = document.getElementById("btnFinish");

            if (index === studentExamQuestions.length - 1) {
                btnNext.classList.add("hidden");
                btnFinish.classList.remove("hidden");
            } else {
                btnNext.classList.remove("hidden");
                btnFinish.classList.add("hidden");
            }

            renderQuestionGrid();
        }

        function setMatchAnswer(i, val) {
            const entry = studentExamQuestions[currentIndex];
            if (!entry) return;
            const n = entry.q.pairs.length;
            const arr = String(userAnswers[currentIndex] || "").split("|");
            while (arr.length < n) arr.push("");
            arr[i] = val;
            const trimmed = arr.slice(0, n);
            if (trimmed.every(v => !v)) delete userAnswers[currentIndex];
            else userAnswers[currentIndex] = trimmed.join("|");
            saveExamSession();
            renderQuestionGrid();
        }

        function setEssayAnswer(val) {
            if (String(val).trim()) userAnswers[currentIndex] = val;
            else delete userAnswers[currentIndex];
            saveExamSession();
            renderQuestionGrid();
        }

        function toggleMultiOption(letter) {
            const cur = new Set(parseMultiKey(userAnswers[currentIndex]));
            if (cur.has(letter)) cur.delete(letter); else cur.add(letter);
            const val = ["A", "B", "C", "D"].filter(l => cur.has(l)).join("|");
            if (val) userAnswers[currentIndex] = val; else delete userAnswers[currentIndex];
            renderQuestion(currentIndex);
        }

        function selectOption(letter) {
            userAnswers[currentIndex] = letter;
            renderQuestion(currentIndex);
        }

        function toggleDoubt() {
            doubtfulSet[currentIndex] = !doubtfulSet[currentIndex];
            renderQuestion(currentIndex);
        }

        function prevQuestion() {
            if (currentIndex > 0) renderQuestion(currentIndex - 1);
        }

        function nextQuestion() {
            if (currentIndex < studentExamQuestions.length - 1) renderQuestion(currentIndex + 1);
        }

        function renderQuestionGrid() {
            renderExamSubjectTabs();
            const grid = document.getElementById("questionGrid");
            grid.innerHTML = "";

            const answeredCount = Object.keys(userAnswers).length;
            document.getElementById("answeredSummaryBadge").textContent = `${answeredCount} / ${studentExamQuestions.length} Terjawab`;

            const visibleItems = studentExamQuestions
                .map((entry, idx) => ({ entry, idx }))
                .filter(({ entry }) => activeExamSubjectTab === "ALL" || entry.q.subject === activeExamSubjectTab);

            visibleItems.forEach(({ idx }) => {
                const isAnswered = !!userAnswers[idx];
                const isDoubt = !!doubtfulSet[idx];
                const isCurrent = idx === currentIndex;

                const btn = document.createElement("button");
                btn.type = "button";
                btn.textContent = idx + 1;
                btn.onclick = () => renderQuestion(idx);

                let btnClass = "h-10 rounded-xl text-xs font-bold transition flex items-center justify-center relative ";

                if (isDoubt) {
                    btnClass += "bg-amber-400 text-slate-900 hover:bg-amber-500 ";
                } else if (isAnswered) {
                    btnClass += "bg-blue-700 text-white hover:bg-blue-800 ";
                } else {
                    btnClass += "bg-white text-slate-700 border border-slate-300 hover:border-blue-500 ";
                }

                if (isCurrent) {
                    btnClass += "ring-2 ring-slate-900 ring-offset-2 ";
                }

                btn.className = btnClass;
                grid.appendChild(btn);
            });
        }

        function confirmFinish() {
            const total = studentExamQuestions.length;
            const answeredCount = Object.keys(userAnswers).length;
            const emptyCount = total - answeredCount;
            const doubtCount = Object.values(doubtfulSet).filter(Boolean).length;

            let summary = `Anda telah menjawab ${answeredCount} dari ${total} soal.`;
            if (emptyCount > 0) {
                summary += ` Masih ada ${emptyCount} soal belum dijawab.`;
            }
            if (doubtCount > 0) {
                summary += ` Terdapat ${doubtCount} soal ditandai ragu-ragu.`;
            }
            summary += " Apakah Anda yakin ingin mengakhiri ujian dan mengumpulkan jawaban?";

            openDialog({
                title: "Konfirmasi Selesai Ujian",
                message: summary,
                showCancel: true,
                confirmText: "Ya, Selesai",
                onConfirm: () => finishExam(false)
            });
        }

        let examSubmitting = false;
        function finishExam(auto) {
            if (examFinished) return;
            examFinished = true;
            examSubmitting = true;
            if (timerInterval) clearInterval(timerInterval);
            writeExamSession(true);
            submitExam(auto === true || ExamGuard.wasAuto());
        }

        // Kirim jawaban sampai diterima server. Nilai dihitung di server.
        async function submitExam(auto) {
            const payload = {
                p_sesi: examSessionId, p_tab: ExamGuard.tabId, p_jawaban: answersByNumber(),
                p_pelanggaran: ExamGuard.count(), p_log: ExamGuard.log(), p_auto: auto
            };
            submitOverlay("Mengirim jawaban Anda ke server…", "");
            for (let coba = 1; ; coba++) {
                let h = null;
                try { h = await sbRpc("matabe_kumpul", payload); } catch (e) { console.warn("Pengumpulan gagal:", e); }
                if (h) {
                    submitOverlay(null);
                    examSubmitting = false;
                    ExamGuard.stop();
                    clearExamSession();
                    examSessionId = "";
                    if (h.ok) showExamResult();
                    else { showView("viewStart"); backToStepVerify(); openDialog({ title: "Jawaban Tidak Diterima", message: h.pesan }); }
                    return;
                }
                submitOverlay("Jawaban BELUM terkirim", "Koneksi internet terputus. Jangan tutup halaman ini. Jawaban aman di perangkat dan dikirim ulang otomatis (percobaan ke-" + (coba + 1) + ").");
                await new Promise(res => setTimeout(res, Math.min(3000 + coba * 1000, 10000)));
            }
        }

        function submitOverlay(title, message) {
            let o = document.getElementById("submitOverlay");
            if (title === null) { if (o) o.remove(); return; }
            if (!o) {
                o = document.createElement("div");
                o.id = "submitOverlay";
                o.className = "fixed inset-0 flex items-center justify-center bg-slate-950/90 p-4";
                o.style.zIndex = "90";
                o.setAttribute("role", "alert");
                o.innerHTML = '<div class="max-w-md w-full bg-white rounded-2xl shadow-2xl p-6 text-center"><h3 class="font-heading text-lg font-bold text-slate-900"></h3><p class="mt-2 text-sm text-slate-600 leading-relaxed"></p></div>';
                document.body.appendChild(o);
            }
            o.querySelector("h3").textContent = title;
            o.querySelector("p").textContent = message || "";
        }

        function showExamResult() {
            const rombelDisp = normalizeRombelValue(student.className) || "-";
            document.getElementById("resultName").textContent = student.name;
            document.getElementById("resultClass").textContent = `NISN: ${student.nisn} • Rombel: ${rombelDisp}`;
            // Nilai tidak dikirim ke perangkat siswa; hasil diinformasikan oleh guru mapel.
            showView("viewResult");
        }

        function resetExam() {
            clearExamSession();
            activeExamTeacher = null;
            if (timerInterval) clearInterval(timerInterval);
            studentExamQuestions = [];
            document.getElementById("studentNisnInput").value = "";
            document.getElementById("examTokenInput").value = "";
            backToStepVerify();
            showView("viewStart");
        }

/* =========================================================================
   MODUL NILAI GURU: Nilai Harian, PTS, PAS/Semester, Presensi + Nilai Akhir Rapor
   Modul ini digabung langsung di bawah script utama index.html.
   Bergantung pada fungsi/variabel global aplikasi: activeTeacher, registeredStudents,
   examResults, getKnownRombels, normalizeRombelValue, escapeHtml, openDialog,
   safeStorageGet, safeStorageSetLocal, sbReq, SB_SETTINGS.
   ========================================================================= */
(function () {
    "use strict";

    const GK = "cbt_anbk_gradebook_v1";
    const TYPES = {
        H:   { label: "Harian", cls: "bg-blue-50 border-blue-200 text-blue-800" },
        PTS: { label: "PTS",    cls: "bg-amber-50 border-amber-200 text-amber-800" },
        PAS: { label: "PAS",    cls: "bg-purple-50 border-purple-200 text-purple-800" }
    };
    const ui = { rombel: "" };
    let saveTimer = null;
    let statusTimer = null;
    let waiting = null;   // nilai yang belum diterima server
    window.GradebookSync = {
        pending: () => !!waiting,
        drop: () => { clearTimeout(saveTimer); waiting = null; },
        flush: async () => {
            clearTimeout(saveTimer);
            if (waiting) await syncMine(waiting.tid, waiting.snapshot);
            return !waiting;
        }
    };

    // Daftarkan kunci agar ikut disinkronkan ke Supabase (tabel app_settings)
    if (typeof SB_SETTINGS !== "undefined" && !SB_SETTINGS.includes(GK)) SB_SETTINGS.push(GK);

    const $ = id => document.getElementById(id);
    const r1 = n => Math.round(n * 10) / 10;

    /* ---------- DATA ---------- */
    function allData() {
        try { return JSON.parse(safeStorageGet(GK) || "{}") || {}; } catch (e) { return {}; }
    }

    function myData() {
        const d = allData()[activeTeacher.id] || {};
        return {
            sem: d.sem || "Ganjil",
            ta: d.ta || defaultYear(),
            kkm: d.kkm !== undefined ? d.kkm : 75,
            wH: d.wH !== undefined ? d.wH : 40,
            wPTS: d.wPTS !== undefined ? d.wPTS : 20,
            wPAS: d.wPAS !== undefined ? d.wPAS : 40,
            // Presensi: bobot 0 berarti tidak ikut dihitung. Sakit dan izin: "lewat", "separuh", atau "absen".
            wPRS: d.wPRS !== undefined ? d.wPRS : 0,
            prsS: d.prsS || "lewat",
            prsI: d.prsI || "lewat",
            comps: Array.isArray(d.comps) ? d.comps : [],
            scores: d.scores && typeof d.scores === "object" ? d.scores : {}
        };
    }

    function defaultYear() {
        const n = new Date();
        const y = n.getMonth() >= 6 ? n.getFullYear() : n.getFullYear() - 1;
        return y + "/" + (y + 1);
    }

    let cur = null; // salinan kerja data guru aktif

    function load() { cur = myData(); return cur; }

    function persist() {
        const tid = activeTeacher.id;
        const snapshot = JSON.parse(JSON.stringify(cur));
        const all = allData();
        all[tid] = snapshot;
        safeStorageSetLocal(GK, JSON.stringify(all));
        setStatus("Menyimpan...");
        clearTimeout(saveTimer);
        waiting = { tid, snapshot };
        saveTimer = setTimeout(() => syncMine(tid, snapshot), 800);
    }

    // Gabungkan hanya data milik guru ini ke data guru lain di server agar tidak saling menimpa
    async function syncMine(tid, snapshot) {
        if (typeof sbHasAuthSession === "function" && !sbHasAuthSession()) {
            setStatus("Tersimpan di browser saja (login ulang server guru agar sinkron ke Supabase)", true);
            return;
        }
        try {
            if ((sbMe() || {}).peran === "guru") {
                await sbRpc("matabe_nilai_simpan", { p_data: snapshot });
                if (waiting && waiting.snapshot === snapshot) waiting = null;
                setStatus("Tersimpan ke database");
                return;
            }
            let remote = {};
            const rows = await sbReq("app_settings?select=value&key=eq." + GK);
            if (rows && rows[0] && rows[0].value && typeof rows[0].value.v === "string") {
                try { remote = JSON.parse(rows[0].value.v) || {}; } catch (e) { remote = {}; }
            }
            remote[tid] = snapshot;
            const str = JSON.stringify(remote);
            safeStorageSetLocal(GK, str);
            await sbReq("app_settings?on_conflict=key", {
                method: "POST",
                headers: { Prefer: "resolution=merge-duplicates" },
                body: JSON.stringify({ key: GK, value: { v: str } })
            });
            if (waiting && waiting.snapshot === snapshot) waiting = null;
            setStatus("Tersimpan ke database");
        } catch (e) {
            console.error("Sinkron nilai gagal:", e);
            const reason = (e && e.message) ? String(e.message).slice(0, 140) : "database tidak terjangkau";
            setStatus("Gagal simpan ke Supabase: " + reason, true);
        }
    }

    function setStatus(msg, warn) {
        const el = $("gbStatus");
        if (!el) return;
        el.textContent = msg;
        el.className = "text-[11px] font-semibold " + (warn ? "text-rose-600" : "text-emerald-700");
        clearTimeout(statusTimer);
        statusTimer = setTimeout(() => { if (el) el.textContent = ""; }, warn ? 12000 : 4000);
    }

    /* ---------- HELPER KELAS / SISWA ---------- */
    function rombelList() {
        const set = new Set(getKnownRombels());
        (activeTeacher.allowedRombels || []).forEach(r => { const n = normalizeRombelValue(r); if (n) set.add(n); });
        return Array.from(set).sort((a, b) => a.localeCompare(b, "id"));
    }

    function studentsOf(rombel) {
        return registeredStudents
            .filter(s => normalizeRombelValue(s.className) === rombel)
            .sort((a, b) => String(a.name).localeCompare(String(b.name), "id"));
    }

    function visibleComps() {
        return cur.comps.filter(c => c.rombel === ui.rombel && c.sem === cur.sem);
    }

    /* ---------- PERHITUNGAN ---------- */
    function avgOf(nisn, comps) {
        const vals = comps.map(c => (cur.scores[nisn] || {})[c.id])
            .filter(v => v !== undefined && v !== null && v !== "" && isFinite(Number(v)))
            .map(Number);
        return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
    }

    /* ---------- PRESENSI SEBAGAI KOMPONEN NILAI ----------
       Diambil dari menu Presensi siswa milik guru ini: kelas yang dipilih, sepanjang semester yang dipilih. */
    const PRS_CARA = [["lewat", "Tidak dihitung"], ["separuh", "Dihitung setengah"], ["absen", "Dihitung tidak hadir"]];
    let prs = { kunci: "", hari: null, gagal: false, belumAda: false }, prsUrut = 0;
    const pakaiPrs = () => (Number(cur.wPRS) || 0) > 0;
    const prsBelumSiap = () => pakaiPrs() && !prs.hari;

    function prsRentang() {
        const m = String(cur.ta).match(/\d{4}/), y = m ? Number(m[0]) : Number(defaultYear().slice(0, 4));
        return cur.sem === "Genap" ? [(y + 1) + "-01-01", (y + 1) + "-06-30"] : [y + "-07-01", y + "-12-31"];
    }

    // Isian presensi di perangkat ini yang belum sampai ke server
    function prsTertunda(tid, rombel, a, z) {
        let d = {};
        const hasil = {};
        try { d = JSON.parse(localStorage.getItem("matabe_presensi_v1_" + tid) || "{}") || {}; } catch (e) { d = {}; }
        Object.keys(d).forEach(k => {
            const i = k.lastIndexOf("|"), t = k.slice(i + 1);
            if (k.slice(0, i) === rombel && t >= a && t <= z && d[k] && d[k].u) hasil[t] = d[k].u;
        });
        return hasil;
    }

    async function muatPrs(paksa) {
        if (!pakaiPrs() || !ui.rombel) return;
        const tid = activeTeacher.id, rombel = ui.rombel, [a, z] = prsRentang(), kunci = [tid, rombel, a].join("|");
        if (prs.kunci === kunci && !paksa) return;
        if (prs.kunci !== kunci) prs = { kunci, hari: null };
        prs.gagal = prs.belumAda = false;
        const no = ++prsUrut, sebelum = prsTertunda(tid, rombel, a, z);
        try {
            const r = await sbRpc("matabe_presensi_ambil", { p_rombel: rombel, p_dari: a, p_sampai: z });
            if (no !== prsUrut) return;
            const per = {};
            ((r && r.isi) || []).forEach(x => { per[x.tanggal] = Object.assign({}, x.data); });
            [sebelum, prsTertunda(tid, rombel, a, z)].forEach(o => Object.keys(o).forEach(t => { per[t] = Object.assign(per[t] || {}, o[t]); }));
            prs.hari = Object.keys(per).map(t => per[t]).filter(h => Object.keys(h).some(n => h[n]));
        } catch (e) {
            if (no !== prsUrut) return;
            console.error("Presensi untuk nilai gagal dimuat:", e);
            prs.gagal = true;
            prs.belumAda = /PGRST202|^404/.test(String((e && e.message) || e));
        }
        segarkanPrs();
    }

    function prsDari(nisn) {
        if (!prs.hari) return null;
        const cara = { S: cur.prsS, I: cur.prsI };
        let hadir = 0, n = 0;
        prs.hari.forEach(h => {
            const v = h[nisn];
            if (v === "H" || v === "HP") { hadir++; n++; }
            else if (v === "A") n++;
            else if (cara[v] === "separuh") { hadir += 0.5; n++; }
            else if (cara[v] === "absen") n++;
        });
        return n ? hadir * 100 / n : null;
    }

    function prsInfo() {
        if (!pakaiPrs()) return `<p class="text-[11px] text-slate-500 mt-1.5">Bobot presensi masih 0, jadi kehadiran belum ikut dihitung. Untuk memakainya, isi bobotnya (misalnya 10) lalu kurangi bobot lain supaya totalnya 100%.</p>`;
        const pilih = (k, l) => `<label class="flex items-center gap-1.5 text-xs font-semibold text-slate-700">${l}
            <select data-set="${k}" class="px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 text-sm font-semibold text-slate-800">${PRS_CARA.map(([v, t]) => `<option value="${v}"${cur[k] === v ? " selected" : ""}>${t}</option>`).join("")}</select></label>`;
        const sem = `semester ${escapeHtml(cur.sem.toLowerCase())} ${escapeHtml(cur.ta)}`;
        let ket;
        if (prs.gagal) ket = `<p class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-800">${prs.belumAda ? "Presensi belum aktif di server. Admin perlu menjalankan tahap5_presensi.sql." : prs.hari ? "Presensi terbaru belum bisa dimuat. Yang dipakai adalah data yang terakhir terbaca." : "Presensi belum bisa dimuat, jadi nilai akhir belum ditampilkan. Periksa koneksi internet."} <button type="button" data-act="prsulang" class="underline">Coba lagi</button></p>`;
        else if (!prs.hari) ket = `<p class="text-[11px] text-slate-500">Memuat presensi...</p>`;
        else if (!prs.hari.length) ket = `<p class="text-[11px] text-slate-500">Belum ada presensi kelas ${escapeHtml(ui.rombel)} pada ${sem}, jadi bobot ini belum berpengaruh. Isi di menu Presensi siswa.</p>`;
        else ket = `<p class="text-[11px] text-slate-500">Nilai presensi = jumlah hadir ÷ jumlah pertemuan yang dihitung × 100. Diambil dari ${prs.hari.length} tanggal di menu Presensi siswa, kelas ${escapeHtml(ui.rombel)}, ${sem}.</p>`;
        return `<div class="mt-3 pt-3 border-t border-slate-100 space-y-2"><div class="flex flex-wrap items-center gap-3">${pilih("prsS", "Sakit")}${pilih("prsI", "Izin")}</div>${ket}</div>`;
    }

    // Perbarui angka di layar tanpa menggambar ulang tabel, supaya guru yang sedang mengetik tidak terganggu
    function segarkanPrs() {
        const el = $("gbPrs");
        if (!el || !activeTeacher || !cur) return;
        el.innerHTML = prsInfo();
        studentsOf(ui.rombel).forEach(s => refreshRow(s.nisn, true));
        updateFoot();
    }

    function calc(nisn, comps) {
        const g = {
            H: avgOf(nisn, comps.filter(c => c.type === "H")),
            PTS: avgOf(nisn, comps.filter(c => c.type === "PTS")),
            PAS: avgOf(nisn, comps.filter(c => c.type === "PAS")),
            PRS: pakaiPrs() ? prsDari(nisn) : null
        };
        // Kehadiran saja tidak cukup untuk jadi nilai akhir, dan nilai tidak ditampilkan sebelum presensi terbaca.
        const w = { H: Number(cur.wH) || 0, PTS: Number(cur.wPTS) || 0, PAS: Number(cur.wPAS) || 0, PRS: Number(cur.wPRS) || 0 };
        if (prsBelumSiap() || !["H", "PTS", "PAS"].some(k => g[k] !== null && w[k] > 0)) return { ...g, final: null };
        let sum = 0, wsum = 0;
        ["H", "PTS", "PAS", "PRS"].forEach(k => { if (g[k] !== null && w[k] > 0) { sum += g[k] * w[k]; wsum += w[k]; } });
        return { ...g, final: wsum > 0 ? sum / wsum : null };
    }

    const fmt = v => v === null ? "-" : String(r1(v));
    const finalCell = v => v === null ? "-" : String(Math.round(v));

    function finalClass(v) {
        if (v === null) return "text-slate-400";
        return Math.round(v) >= Number(cur.kkm) ? "text-emerald-700" : "text-rose-700";
    }

    /* ---------- RENDER ---------- */
    function render(paksa) {
        const box = $("teacherPanel-grades");
        if (!box || !activeTeacher) return;
        load();
        const rl = rombelList();
        if (!ui.rombel || !rl.includes(ui.rombel)) ui.rombel = rl[0] || "";
        const subj = normalizeSubjectName(activeTeacher.subject);
        const comps = visibleComps();
        const students = studentsOf(ui.rombel);
        const inp = "px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 text-sm font-semibold text-slate-800 focus:bg-white focus:border-blue-600 outline-none";
        const wTotal = (Number(cur.wH) || 0) + (Number(cur.wPTS) || 0) + (Number(cur.wPAS) || 0) + (Number(cur.wPRS) || 0);
        const denganPrs = pakaiPrs();
        muatPrs(paksa === true);
        const [rH, rPTS, rPAS] = denganPrs ? ["gb-r4", "gb-r3", "gb-r2"] : ["gb-r3", "gb-r2", "gb-r1"];

        const head = comps.map(c => `
            <th class="py-2 px-2 min-w-[128px] align-top border-l border-slate-200">
                <div class="flex flex-wrap items-center justify-between gap-1">
                    <span class="px-1.5 py-0.5 rounded border text-[10px] font-bold ${TYPES[c.type].cls}">${TYPES[c.type].label}</span>
                    <span class="flex items-center gap-0.5">
                        <button type="button" data-act="cbt" data-cid="${c.id}" title="Tarik nilai dari hasil ujian CBT" class="px-1 rounded text-[10px] font-bold text-emerald-700 hover:bg-emerald-50">CBT</button>
                        <button type="button" data-act="edit" data-cid="${c.id}" title="Edit nama &amp; jenis kolom (nilai tidak hilang)" class="px-1 rounded text-[10px] font-bold text-blue-700 hover:bg-blue-50">Edit</button>
                        <button type="button" data-act="clrcol" data-cid="${c.id}" title="Kosongkan semua nilai di kolom ini (kolom tetap ada)" class="px-1 rounded text-[10px] font-bold text-amber-700 hover:bg-amber-50">Kosong</button>
                        <button type="button" data-act="del" data-cid="${c.id}" title="Hapus kolom" class="px-1 rounded text-[11px] text-rose-600 hover:bg-rose-50">✕</button>
                    </span>
                </div>
                <div class="mt-1 text-[11px] font-bold normal-case tracking-normal text-slate-700 break-words">${escapeHtml(c.name)}</div>
            </th>`).join("");

        const rows = students.length === 0
            ? `<tr><td colspan="${comps.length + 8}" class="py-10 text-center text-xs text-slate-400">Belum ada siswa pada rombel ini. Tambahkan siswa lewat portal Admin.</td></tr>`
            : students.map((s, i) => {
                const k = calc(s.nisn, comps);
                const cells = comps.map(c => {
                    const v = (cur.scores[s.nisn] || {})[c.id];
                    return `<td class="p-1 border-l border-slate-100">
                        <input type="number" min="0" max="100" step="any" inputmode="decimal" value="${v === undefined || v === null ? "" : escapeHtml(String(v))}"
                               data-nisn="${escapeHtml(s.nisn)}" data-cid="${c.id}" data-row="${i}"
                               class="gb-in w-full min-w-[72px] px-2 py-1.5 rounded-lg border border-slate-200 bg-white text-sm text-center font-semibold focus:border-blue-600 outline-none"></td>`;
                }).join("");
                return `<tr data-nisn="${escapeHtml(s.nisn)}" class="hover:bg-slate-50/70">
                    <td class="py-2 px-2.5 text-xs font-semibold text-slate-400 gb-s gb-l0">${i + 1}</td>
                    <td class="py-1.5 px-2 font-semibold text-slate-800 gb-s gb-l1" title="${escapeHtml(s.name)}"><span class="gb-name">${escapeHtml(s.name)}</span></td>
                    <td class="py-2 px-2.5 whitespace-nowrap"><div class="flex items-center gap-2"><span class="font-mono text-xs font-bold text-blue-800">${escapeHtml(s.nisn)}</span><button type="button" data-act="clrrow" data-nisn="${escapeHtml(s.nisn)}" title="Kosongkan semua nilai siswa ini" class="px-1.5 py-0.5 rounded text-[10px] font-bold text-amber-700 bg-amber-50 hover:bg-amber-100">Kosong</button></div></td>
                    ${cells}
                    <td class="py-2 px-2.5 text-center text-xs font-bold text-blue-800 gb-s ${rH} c-H">${fmt(k.H)}</td>
                    <td class="py-2 px-2.5 text-center text-xs font-bold text-amber-800 gb-s ${rPTS} c-PTS">${fmt(k.PTS)}</td>
                    <td class="py-2 px-2.5 text-center text-xs font-bold text-purple-800 gb-s ${rPAS} c-PAS">${fmt(k.PAS)}</td>
                    ${denganPrs ? `<td class="py-2 px-2.5 text-center text-xs font-bold text-slate-700 gb-s gb-r1 c-PRS">${fmt(k.PRS)}</td>` : ""}
                    <td class="py-2 px-2.5 text-center font-heading text-base font-extrabold gb-s gb-r0 c-F ${finalClass(k.final)}">${finalCell(k.final)}</td>
                </tr>`;
            }).join("");

        box.innerHTML = `
        <div class="space-y-5">
            <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 space-y-4">
                <div class="flex flex-wrap items-start justify-between gap-2">
                    <div>
                        <h3 class="font-heading text-sm font-bold text-slate-900">Nilai Harian, PTS &amp; Semester — ${escapeHtml(subj)}</h3>
                        <p class="text-[11px] text-slate-500 mt-0.5">Input nilai per rombel sebagai bahan rekap sebelum dimasukkan ke rapor. Nilai tersimpan otomatis.</p>
                    </div>
                    <span id="gbStatus" class="text-[11px] font-semibold text-emerald-700"></span>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div><label class="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">Rombel</label>
                        <select data-set="rombel" class="${inp} w-full">${rl.length ? rl.map(r => `<option value="${escapeHtml(r)}"${r === ui.rombel ? " selected" : ""}>${escapeHtml(r)}</option>`).join("") : `<option value="">(belum ada rombel)</option>`}</select></div>
                    <div><label class="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">Semester</label>
                        <select data-set="sem" class="${inp} w-full"><option${cur.sem === "Ganjil" ? " selected" : ""}>Ganjil</option><option${cur.sem === "Genap" ? " selected" : ""}>Genap</option></select></div>
                    <div><label class="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">Tahun Ajaran</label>
                        <input type="text" data-set="ta" value="${escapeHtml(cur.ta)}" class="${inp} w-full"></div>
                    <div><label class="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">KKM</label>
                        <input type="number" min="0" max="100" data-set="kkm" value="${escapeHtml(String(cur.kkm))}" class="${inp} w-full"></div>
                </div>
                <div class="pt-3 border-t border-slate-100">
                    <span class="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">Bobot Nilai Akhir (%)</span>
                    <div class="flex flex-wrap items-center gap-3">
                        ${[["wH", "Harian"], ["wPTS", "PTS"], ["wPAS", "PAS"], ["wPRS", "Presensi"]].map(([k, l]) => `
                        <label class="flex items-center gap-1.5 text-xs font-semibold text-slate-700">${l}
                            <input type="number" min="0" max="100" data-set="${k}" value="${escapeHtml(String(cur[k]))}" class="${inp} w-20 text-center"></label>`).join("")}
                        <span class="text-[11px] font-bold ${wTotal === 100 ? "text-emerald-700" : "text-amber-700"}">Total: ${wTotal}%${wTotal === 100 ? "" : " (disarankan 100%; nilai akhir tetap dinormalkan)"}</span>
                    </div>
                    <p class="text-[11px] text-slate-500 mt-1.5">Nilai akhir = rata-rata tiap kelompok × bobot. Kelompok yang belum punya nilai tidak ikut dihitung.</p>
                    <div id="gbPrs">${prsInfo()}</div>
                </div>
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5">
                <span class="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">Tambah Kolom Penilaian (${escapeHtml(cur.sem)})</span>
                <div class="flex flex-wrap items-end gap-2.5">
                    <input type="text" id="gbNewName" placeholder="Mis. Tugas 1, Ulangan Harian 1" class="${inp} flex-1 min-w-[200px]">
                    <select id="gbNewType" class="${inp}">
                        <option value="H">Nilai Harian</option><option value="PTS">PTS</option><option value="PAS">PAS / Semester</option>
                    </select>
                    <label class="flex items-center gap-1.5 text-xs font-semibold text-slate-700"><input type="checkbox" id="gbNewAll" class="rounded"> Buat di semua rombel</label>
                    <button type="button" data-act="addcol" class="px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold shadow-sm transition">+ Tambah Kolom</button>
                </div>
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div class="px-4 py-3 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
                    <span class="text-xs font-bold text-slate-700">Rombel ${escapeHtml(ui.rombel || "-")} • ${students.length} siswa • ${comps.length} kolom nilai</span>
                    <div class="flex flex-wrap gap-2">
                        <button type="button" data-act="tpl" class="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition">1. Unduh Template Excel</button>
                        <label class="px-3 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold cursor-pointer transition">2. Impor Nilai dari Excel
                            <input type="file" id="gbImportFile" accept=".xlsx,.xls,.csv,.txt" class="hidden"></label>
                        <button type="button" data-act="csv" class="px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition">Ekspor Rekap + Nilai Akhir</button>
                        <button type="button" data-act="clrall" class="px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs font-semibold transition">Kosongkan Nilai...</button>
                        <button type="button" data-act="print" class="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold transition">Cetak Rekap</button>
                    </div>
                </div>
                <div class="px-4 py-3 bg-emerald-50/70 border-b border-emerald-100 text-[12px] text-emerald-900 leading-relaxed">
                    <strong>Input cepat lewat Excel:</strong> <strong>1.</strong> Unduh Template Excel &rarr; <strong>2.</strong> isi nilai di Excel lalu simpan &rarr; <strong>3.</strong> klik Impor Nilai dari Excel.
                    <span class="text-emerald-800/80">Kolom bernama PTS = nilai PTS, kolom bernama PAS = nilai semester, kolom lain = nilai harian.</span>
                </div>
                <div class="overflow-auto" style="max-height:70vh">
                    <table class="w-full text-left border-collapse">
                        <thead class="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                            <tr>
                                <th class="py-2 px-2.5 gb-s gb-l0">No</th><th class="py-2 px-2.5 gb-s gb-l1">Nama</th><th class="py-2 px-2.5">NISN</th>
                                ${head}
                                <th class="py-2 px-2.5 text-center gb-s ${rH}">Rata H</th>
                                <th class="py-2 px-2.5 text-center gb-s ${rPTS}">PTS</th>
                                <th class="py-2 px-2.5 text-center gb-s ${rPAS}">PAS</th>
                                ${denganPrs ? `<th class="py-2 px-2.5 text-center gb-s gb-r1" title="Nilai presensi">Hadir</th>` : ""}
                                <th class="py-2 px-2.5 text-center gb-s gb-r0">Nilai Akhir</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100">${rows}</tbody>
                    </table>
                </div>
                <div id="gbFoot" class="px-4 py-3 border-t border-slate-100 bg-slate-50 text-xs font-semibold text-slate-600"></div>
            </div>
            ${comps.length === 0 ? `<p class="text-[11px] text-slate-500">Belum ada kolom penilaian untuk rombel &amp; semester ini. Tambahkan kolom di atas, lalu isi nilainya. Tombol <strong>CBT</strong> pada kepala kolom menarik skor ujian CBT siswa.</p>` : ""}
        </div>`;
        updateFoot();
    }

    function updateFoot() {
        const el = $("gbFoot");
        if (!el) return;
        const comps = visibleComps();
        const finals = studentsOf(ui.rombel).map(s => calc(s.nisn, comps).final).filter(v => v !== null).map(Math.round);
        if (!finals.length) { el.textContent = "Belum ada nilai akhir yang bisa dihitung."; return; }
        const avg = finals.reduce((a, b) => a + b, 0) / finals.length;
        const below = finals.filter(v => v < Number(cur.kkm)).length;
        el.textContent = `Rata-rata kelas: ${r1(avg)} • Tertinggi: ${Math.max(...finals)} • Terendah: ${Math.min(...finals)} • Di bawah KKM (${cur.kkm}): ${below} siswa`;
    }

    function refreshRow(nisn, tanpaKaki) {
        const tr = document.querySelector(`#teacherPanel-grades tr[data-nisn="${CSS.escape(nisn)}"]`);
        if (!tr) return;
        const k = calc(nisn, visibleComps());
        tr.querySelector(".c-H").textContent = fmt(k.H);
        tr.querySelector(".c-PTS").textContent = fmt(k.PTS);
        tr.querySelector(".c-PAS").textContent = fmt(k.PAS);
        if (tr.querySelector(".c-PRS")) tr.querySelector(".c-PRS").textContent = fmt(k.PRS);
        const f = tr.querySelector(".c-F");
        f.textContent = finalCell(k.final);
        f.className = "py-2 px-2.5 text-center font-heading text-base font-extrabold gb-s gb-r0 c-F " + finalClass(k.final);
        if (!tanpaKaki) updateFoot();
    }

    /* ---------- AKSI ---------- */
    function addColumn() {
        const name = $("gbNewName").value.trim();
        const type = $("gbNewType").value;
        const all = $("gbNewAll").checked;
        if (!name) { openDialog({ title: "Nama Kolom Kosong", message: "Isi nama kolom penilaian terlebih dahulu." }); return; }
        if (!ui.rombel) { openDialog({ title: "Rombel Belum Ada", message: "Belum ada rombel. Minta admin menambahkan rombel dan data siswa." }); return; }
        const targets = all ? rombelList() : [ui.rombel];
        targets.forEach(r => cur.comps.push({ id: newEntityId("n"), name, type, rombel: r, sem: cur.sem }));
        persist();
        render();
    }

    let editCid = null;

    function editColumn(cid) {
        const c = cur.comps.find(x => x.id === cid);
        if (!c) return;
        editCid = cid;
        $("gbEditName").value = c.name;
        $("gbEditType").value = c.type;
        $("gbEditSem").value = c.sem;
        const filled = studentsOf(c.rombel).filter(st => (cur.scores[st.nisn] || {})[cid] !== undefined).length;
        $("gbEditInfo").textContent = `Kolom ini sudah berisi nilai ${filled} siswa. Mengubah nama, jenis, atau semester tidak menghapus nilai tersebut.`;
        const m = $("gbEditModal");
        m.classList.remove("hidden");
        m.classList.add("flex");
        setTimeout(() => $("gbEditName").focus(), 50);
    }

    function closeEditModal() {
        const m = $("gbEditModal");
        if (!m) return;
        m.classList.add("hidden");
        m.classList.remove("flex");
        editCid = null;
    }

    function saveEditColumn(e) {
        e.preventDefault();
        const c = cur.comps.find(x => x.id === editCid);
        const name = $("gbEditName").value.trim();
        if (!c || !name) return;
        c.name = name;
        c.type = $("gbEditType").value;
        c.sem = $("gbEditSem").value;
        closeEditModal();
        persist();
        render();
    }

    /* ---------- KOSONGKAN NILAI ---------- */
    function clearCount(comps, students) {
        let n = 0;
        students.forEach(st => comps.forEach(c => {
            const v = (cur.scores[st.nisn] || {})[c.id];
            if (v !== undefined && v !== null && v !== "") n++;
        }));
        return n;
    }

    function doClear(comps, students) {
        students.forEach(st => {
            const row = cur.scores[st.nisn];
            if (!row) return;
            comps.forEach(c => { delete row[c.id]; });
            if (!Object.keys(row).length) delete cur.scores[st.nisn];
        });
        persist();
        render();
    }

    function confirmClear(comps, students, what) {
        const n = clearCount(comps, students);
        if (!n) { openDialog({ title: "Tidak Ada Nilai", message: `${what} belum berisi nilai.` }); return; }
        openDialog({
            title: "Kosongkan Nilai?",
            message: `${n} nilai pada ${what} akan dikosongkan. Kolom tetap ada, hanya nilainya yang dihapus. Tindakan ini tidak dapat dibatalkan.`,
            showCancel: true, confirmText: "Ya, Kosongkan",
            onConfirm: () => doClear(comps, students)
        });
    }

    function clearColumn(cid) {
        const c = cur.comps.find(x => x.id === cid);
        if (c) confirmClear([c], studentsOf(ui.rombel), `kolom "${c.name}"`);
    }

    function clearStudent(nisn) {
        const st = studentsOf(ui.rombel).find(x => x.nisn === nisn);
        if (st) confirmClear(visibleComps(), [st], `siswa ${st.name}`);
    }

    function clearScopeComps() {
        const v = $("gbClearScope").value;
        const comps = visibleComps();
        return v === "ALL" ? comps : comps.filter(c => c.type === v);
    }

    function updateClearInfo() {
        const n = clearCount(clearScopeComps(), studentsOf(ui.rombel));
        $("gbClearInfo").textContent = n
            ? `${n} nilai siswa rombel ${ui.rombel} (semester ${cur.sem}) akan dikosongkan. Kolom tetap ada.`
            : "Tidak ada nilai pada pilihan ini.";
        $("gbClearGo").disabled = n === 0;
    }

    function openClearModal() {
        if (!ui.rombel) return;
        $("gbClearScope").value = "ALL";
        updateClearInfo();
        const m = $("gbClearModal");
        m.classList.remove("hidden");
        m.classList.add("flex");
    }

    function closeClearModal() {
        const m = $("gbClearModal");
        if (!m) return;
        m.classList.add("hidden");
        m.classList.remove("flex");
    }

    function injectClearModal() {
        if ($("gbClearModal")) return;
        const m = document.createElement("div");
        m.id = "gbClearModal";
        m.className = "fixed inset-0 z-50 hidden items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4";
        m.innerHTML = `
        <div class="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 border border-slate-200 space-y-4">
            <div>
                <h3 class="font-heading text-base font-bold text-slate-900">Kosongkan Nilai</h3>
                <p class="text-[11px] text-slate-500 mt-1">Pilih jenis nilai yang ingin dikosongkan. Untuk satu kolom atau satu siswa saja, gunakan tombol <strong>Kosong</strong> di kepala kolom atau di baris siswa.</p>
            </div>
            <div>
                <label class="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Nilai yang dikosongkan</label>
                <select id="gbClearScope" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm font-semibold focus:bg-white focus:border-blue-600 outline-none">
                    <option value="ALL">Semua nilai (harian, PTS, PAS)</option>
                    <option value="H">Nilai harian saja</option>
                    <option value="PTS">Nilai PTS saja</option>
                    <option value="PAS">Nilai PAS / semester saja</option>
                </select>
            </div>
            <p id="gbClearInfo" class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-800"></p>
            <div class="flex justify-end gap-2 pt-1">
                <button type="button" id="gbClearCancel" class="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition">Batal</button>
                <button type="button" id="gbClearGo" class="px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 shadow-sm transition disabled:opacity-40 disabled:pointer-events-none">Kosongkan Nilai</button>
            </div>
        </div>`;
        document.body.appendChild(m);
        $("gbClearScope").addEventListener("change", updateClearInfo);
        $("gbClearCancel").addEventListener("click", closeClearModal);
        $("gbClearGo").addEventListener("click", () => {
            const comps = clearScopeComps();
            closeClearModal();
            doClear(comps, studentsOf(ui.rombel));
        });
        m.addEventListener("click", ev => { if (ev.target === m) closeClearModal(); });
    }

    function deleteColumn(cid) {
        const c = cur.comps.find(x => x.id === cid);
        if (!c) return;
        openDialog({
            title: "Hapus Kolom Nilai?",
            message: `Kolom "${c.name}" beserta seluruh nilai siswa di dalamnya akan dihapus.`,
            showCancel: true, confirmText: "Ya, Hapus",
            onConfirm: () => {
                cur.comps = cur.comps.filter(x => x.id !== cid);
                Object.keys(cur.scores).forEach(n => { if (cur.scores[n]) delete cur.scores[n][cid]; });
                persist();
                render();
            }
        });
    }

    function pullFromCbt(cid) {
        const c = cur.comps.find(x => x.id === cid);
        if (!c) return;
        const mine = examResults.filter(r => r.teacherId === activeTeacher.id);
        const latest = {};
        mine.forEach(r => {
            const k = normalizeText(r.nisn);
            if (!latest[k] || (r.finishedAt || 0) > (latest[k].finishedAt || 0)) latest[k] = r;
        });
        const students = studentsOf(ui.rombel).filter(s => latest[normalizeText(s.nisn)]);
        if (!students.length) {
            openDialog({ title: "Belum Ada Hasil CBT", message: `Belum ada siswa rombel ${ui.rombel} yang menyelesaikan ujian CBT mapel Anda.` });
            return;
        }
        openDialog({
            title: "Tarik Nilai dari CBT?",
            message: `Nilai ujian CBT ${students.length} siswa akan mengisi kolom "${c.name}" (nilai yang sudah ada pada siswa tersebut ditimpa).`,
            showCancel: true, confirmText: "Ya, Tarik Nilai",
            onConfirm: () => {
                students.forEach(s => {
                    if (!cur.scores[s.nisn]) cur.scores[s.nisn] = {};
                    cur.scores[s.nisn][cid] = latest[normalizeText(s.nisn)].score;
                });
                persist();
                render();
            }
        });
    }

    function exportCsv() {
        const comps = visibleComps();
        const students = studentsOf(ui.rombel);
        if (!students.length) { openDialog({ title: "Tidak Ada Data", message: "Belum ada siswa untuk diekspor." }); return; }
        if (prsBelumSiap()) { openDialog({ title: "Presensi Belum Terbaca", message: "Bobot presensi dipakai, tetapi data presensinya belum termuat. Tunggu sebentar atau tekan Coba lagi, supaya nilai akhirnya tidak keliru." }); return; }
        const esc = v => '"' + String(v === undefined || v === null ? "" : v).replace(/"/g, '""') + '"';
        const header = ["No", "NISN", "Nama", "Rombel", ...comps.map(c => `${c.name} (${TYPES[c.type].label})`), "Rata Harian", "PTS", "PAS", ...(pakaiPrs() ? ["Presensi"] : []), "Nilai Akhir"];
        const lines = [header.map(esc).join(";")];
        students.forEach((s, i) => {
            const k = calc(s.nisn, comps);
            lines.push([
                i + 1, '="' + s.nisn + '"', s.name, ui.rombel,
                ...comps.map(c => (cur.scores[s.nisn] || {})[c.id]),
                k.H === null ? "" : r1(k.H), k.PTS === null ? "" : r1(k.PTS), k.PAS === null ? "" : r1(k.PAS),
                ...(pakaiPrs() ? [k.PRS === null ? "" : r1(k.PRS)] : []),
                k.final === null ? "" : Math.round(k.final)
            ].map(esc).join(";"));
        });
        const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `nilai_${normalizeSubjectName(activeTeacher.subject).toLowerCase().replace(/\s+/g, "_")}_${ui.rombel}_${cur.sem.toLowerCase()}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    }

    const SYSTEM_HEADERS = ["no", "nisn", "nama", "nama siswa", "rombel", "kelas", "rata harian", "rata h", "rata-rata", "rata rata", "nilai akhir", "nilai"];
    const XLSX_URL = "aset/xlsx.full.min.js";
    let xlsxPromise = null;

    function loadXlsx() {
        if (window.XLSX) return Promise.resolve(window.XLSX);
        if (!xlsxPromise) {
            xlsxPromise = new Promise((resolve, reject) => {
                const sc = document.createElement("script");
                sc.src = XLSX_URL;
                sc.onload = () => resolve(window.XLSX);
                sc.onerror = () => { xlsxPromise = null; reject(new Error("Pustaka Excel tidak dapat dimuat")); };
                document.head.appendChild(sc);
            });
        }
        return xlsxPromise;
    }

    function cleanNisn(v) {
        return String(v === undefined || v === null ? "" : v).replace(/^\s*=/, "").replace(/["'\s]/g, "");
    }
    const nisnKey = v => cleanNisn(v).replace(/^0+/, "");

    // Tebak jenis nilai dari nama kolom: PTS / PAS, selain itu nilai harian
    function guessType(name) {
        const n = String(name).toLowerCase();
        if (/\b(pts|uts)\b|tengah/.test(n)) return "PTS";
        if (/\b(pas|pat|uas|sas|sat)\b|semester/.test(n)) return "PAS";
        return "H";
    }

    function templateRows() {
        const comps = visibleComps();
        const heads = comps.length ? comps.map(c => c.name) : ["Harian 1", "Harian 2", "Harian 3", "PTS", "PAS"];
        const rows = [["NISN", "Nama Siswa", ...heads]];
        studentsOf(ui.rombel).forEach(st => {
            const vals = comps.length ? comps.map(c => { const v = (cur.scores[st.nisn] || {})[c.id]; return v === undefined ? "" : v; }) : heads.map(() => "");
            rows.push([String(st.nisn), st.name, ...vals]);
        });
        return { rows, heads };
    }

    function templateFileBase() {
        return `template_nilai_${normalizeSubjectName(activeTeacher.subject).toLowerCase().replace(/\s+/g, "_")}_${ui.rombel}_${cur.sem.toLowerCase()}`;
    }

    function downloadTemplate() {
        if (!studentsOf(ui.rombel).length) { openDialog({ title: "Tidak Ada Siswa", message: "Belum ada siswa pada rombel ini, sehingga template tidak bisa dibuat." }); return; }
        const { rows, heads } = templateRows();
        loadXlsx().then(X => {
            const ws = X.utils.aoa_to_sheet(rows);
            ws["!cols"] = [{ wch: 14 }, { wch: 30 }, ...heads.map(() => ({ wch: 13 }))];
            const guide = X.utils.aoa_to_sheet([
                ["CARA MENGISI"],
                [`Mapel: ${normalizeSubjectName(activeTeacher.subject)}  |  Rombel: ${ui.rombel}  |  Semester: ${cur.sem}`],
                [""],
                ["1. Isi nilai (angka 0 - 100) pada sheet \"Nilai\". Sel yang dikosongkan tidak mengubah nilai lama."],
                ["2. Jangan ubah kolom NISN."],
                ["3. Judul kolom boleh diganti atau ditambah, misalnya: Tugas 1, UH 1, Harian 4."],
                ["4. Kolom bernama PTS dianggap nilai PTS, kolom bernama PAS dianggap nilai semester, kolom lainnya nilai harian."],
                ["5. Simpan file, lalu di aplikasi klik \"Impor Nilai dari Excel\"."]
            ]);
            guide["!cols"] = [{ wch: 110 }];
            const wb = X.utils.book_new();
            X.utils.book_append_sheet(wb, ws, "Nilai");
            X.utils.book_append_sheet(wb, guide, "Petunjuk");
            X.writeFile(wb, templateFileBase() + ".xlsx");
        }).catch(() => {
            // Cadangan bila pustaka Excel tidak bisa dimuat (offline): unduh CSV
            const esc = v => '"' + String(v === undefined || v === null ? "" : v).replace(/"/g, '""') + '"';
            const lines = rows.map((r, i) => r.map((v, j) => esc(i > 0 && j === 0 ? '="' + v + '"' : v)).join(";"));
            const blob = new Blob(["﻿" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = templateFileBase() + ".csv";
            a.click();
            URL.revokeObjectURL(url);
            openDialog({ title: "Template Diunduh sebagai CSV", message: "Pustaka Excel tidak dapat dimuat (periksa koneksi internet), jadi template diunduh dalam format CSV. File tetap bisa dibuka di Excel dan diimpor kembali." });
        });
    }

    function csvToRows(content) {
        const lines = content.replace(/^﻿/, "").split(/\r?\n/).map(l => l.trim()).filter(Boolean);
        if (!lines.length) return [];
        let delim = detectCsvDelimiter(lines);
        const tabs = (lines[0].match(/\t/g) || []).length;
        if (tabs > (lines[0].match(new RegExp("\\" + delim, "g")) || []).length) delim = "\t";
        return lines.map(l => parseDelimitedLine(l, delim));
    }

    function importFile(input) {
        const file = input.files[0];
        if (!file) return;
        const done = () => { input.value = ""; };
        const fail = err => { openDialog({ title: "Gagal Membaca File", message: (err && err.message) || "Gunakan file template dari tombol Unduh Template Excel." }); done(); };
        const isExcel = /\.xlsx?$/i.test(file.name);
        const reader = new FileReader();
        reader.onerror = () => fail(new Error("File tidak dapat dibaca."));
        if (isExcel) {
            reader.onload = ev => {
                loadXlsx().then(X => {
                    const wb = X.read(ev.target.result, { type: "array" });
                    const name = wb.SheetNames.find(n => n.toLowerCase() === "nilai") || wb.SheetNames[0];
                    const rows = X.utils.sheet_to_json(wb.Sheets[name], { header: 1, defval: "", raw: true });
                    planFromRows(rows);
                    done();
                }).catch(fail);
            };
            reader.readAsArrayBuffer(file);
        } else {
            reader.onload = ev => {
                try { planFromRows(csvToRows(String(ev.target.result || ""))); done(); } catch (err) { fail(err); }
            };
            reader.readAsText(file);
        }
    }

    function planFromRows(rows) {
        try { buildPlan(rows); } catch (err) {
            openDialog({ title: "Gagal Membaca File", message: err.message || "Gunakan file template dari tombol Unduh Template Excel." });
        }
    }

    function buildPlan(rows) {
        if (!rows || rows.length < 2) throw new Error("File kosong atau hanya berisi judul kolom.");
        const head = rows[0].map(h => String(h === undefined || h === null ? "" : h).trim());
        const nisnIdx = head.findIndex(h => h.toLowerCase().replace(/\s/g, "") === "nisn");
        if (nisnIdx < 0) throw new Error("Kolom NISN tidak ditemukan. Gunakan template dari tombol \"Unduh Template Excel\" dan jangan hapus kolom NISN.");

        const comps = visibleComps();
        const cols = [];
        const recapStartIdx = head.findIndex(h => ["rata harian", "rata h"].includes(h.toLowerCase()));
        head.forEach((h, idx) => {
            if (idx === nisnIdx || !h) return;
            if (recapStartIdx >= 0 && idx >= recapStartIdx) return;
            if (SYSTEM_HEADERS.includes(h.toLowerCase())) return;
            const m = h.match(/^(.*?)\s*\((harian|pts|pas)[^)]*\)\s*$/i); // dukung template lama
            const name = (m ? m[1] : h).trim();
            if (!name) return;
            const explicit = m ? (m[2].toLowerCase() === "harian" ? "H" : m[2].toUpperCase()) : null;
            const same = comps.filter(c => c.name.trim().toLowerCase() === name.toLowerCase());
            const comp = same.find(c => c.type === explicit) || same[0] || null;
            if (comp) cols.push({ idx, comp, used: false });
            else cols.push({ idx, comp: { name, type: explicit || guessType(name), isNew: true }, used: false });
        });
        if (!cols.length) throw new Error("Tidak ada kolom nilai pada file. Tambahkan kolom nilai di sebelah kanan kolom Nama Siswa.");

        const inRombel = {};
        studentsOf(ui.rombel).forEach(st => { inRombel[nisnKey(st.nisn)] = st; });
        const known = {};
        registeredStudents.forEach(st => { known[nisnKey(st.nisn)] = true; });
        const entries = [];
        const matched = new Set();
        let invalid = 0, otherRombel = 0, unknown = 0, overwrite = 0;
        for (let i = 1; i < rows.length; i++) {
            const row = rows[i];
            const key = nisnKey(row[nisnIdx]);
            if (!key) continue;
            const st = inRombel[key];
            if (!st) { if (known[key]) otherRombel++; else unknown++; continue; }
            cols.forEach(c => {
                const raw = String(row[c.idx] === undefined || row[c.idx] === null ? "" : row[c.idx]).trim().replace(",", ".");
                if (raw === "") return;
                const n = Number(raw);
                if (!isFinite(n) || n < 0 || n > 100) { invalid++; return; }
                const prev = c.comp.id ? (cur.scores[st.nisn] || {})[c.comp.id] : undefined;
                if (prev !== undefined && Number(prev) !== n) overwrite++;
                c.used = true;
                matched.add(st.nisn);
                entries.push({ nisn: st.nisn, col: c, n });
            });
        }
        if (!entries.length) throw new Error("Tidak ada nilai yang bisa diimpor. Pastikan nilai berupa angka 0 - 100 dan NISN sesuai siswa rombel " + ui.rombel + ".");

        const created = cols.filter(c => c.used && c.comp.isNew).map(c => `${c.comp.name} (${TYPES[c.comp.type].label})`);
        const info = [`Siap diimpor: ${entries.length} nilai untuk ${matched.size} siswa rombel ${ui.rombel}.`];
        if (created.length) info.push(`Kolom baru yang akan dibuat: ${created.join(", ")}.`);
        if (overwrite) info.push(`${overwrite} nilai lama akan diganti.`);
        if (invalid) info.push(`${invalid} sel dilewati karena bukan angka 0 - 100.`);
        if (otherRombel) info.push(`${otherRombel} baris dilewati karena siswanya bukan rombel ${ui.rombel}.`);
        if (unknown) info.push(`${unknown} baris dilewati karena NISN tidak terdaftar.`);

        openDialog({
            title: "Konfirmasi Impor Nilai",
            message: info.join(" "),
            showCancel: true, confirmText: "Ya, Impor Nilai",
            onConfirm: () => {
                cols.forEach(c => {
                    if (c.used && c.comp.isNew) {
                        const nc = { id: newEntityId("n"), name: c.comp.name, type: c.comp.type, rombel: ui.rombel, sem: cur.sem };
                        cur.comps.push(nc);
                        c.comp = nc;
                    }
                });
                entries.forEach(en => {
                    if (!cur.scores[en.nisn]) cur.scores[en.nisn] = {};
                    cur.scores[en.nisn][en.col.comp.id] = en.n;
                });
                persist();
                render();
            }
        });
    }

    function printRecap() {
        const comps = visibleComps();
        const students = studentsOf(ui.rombel);
        if (!students.length) return;
        if (prsBelumSiap()) { openDialog({ title: "Presensi Belum Terbaca", message: "Bobot presensi dipakai, tetapi data presensinya belum termuat. Tunggu sebentar atau tekan Coba lagi, supaya nilai akhirnya tidak keliru." }); return; }
        const th = "border:1px solid #475569;padding:4px 6px;font-size:11px;background:#e2e8f0;";
        const td = "border:1px solid #475569;padding:4px 6px;font-size:11px;";
        const body = students.map((s, i) => {
            const k = calc(s.nisn, comps);
            return `<tr><td style="${td}text-align:center">${i + 1}</td><td style="${td}">${escapeHtml(s.nisn)}</td><td style="${td}">${escapeHtml(s.name)}</td>` +
                comps.map(c => `<td style="${td}text-align:center">${escapeHtml(String((cur.scores[s.nisn] || {})[c.id] ?? ""))}</td>`).join("") +
                `<td style="${td}text-align:center">${fmt(k.H)}</td><td style="${td}text-align:center">${fmt(k.PTS)}</td><td style="${td}text-align:center">${fmt(k.PAS)}</td>` +
                (pakaiPrs() ? `<td style="${td}text-align:center">${fmt(k.PRS)}</td>` : "") +
                `<td style="${td}text-align:center;font-weight:bold">${finalCell(k.final)}</td></tr>`;
        }).join("");
        $("printCardsArea").innerHTML = `
            <div style="font-family:Inter,sans-serif;color:#0f172a">
                <h2 style="margin:0;font-size:15px">REKAP NILAI ${escapeHtml(normalizeSubjectName(activeTeacher.subject).toUpperCase())}</h2>
                <p style="margin:2px 0 8px;font-size:11px">${escapeHtml(examConfig.schoolName)} • Rombel ${escapeHtml(ui.rombel)} • Semester ${escapeHtml(cur.sem)} • TA ${escapeHtml(cur.ta)} • KKM ${escapeHtml(String(cur.kkm))} • Guru: ${escapeHtml(activeTeacher.name)}${pakaiPrs() ? `<br>Bobot: harian ${cur.wH}, PTS ${cur.wPTS}, PAS ${cur.wPAS}, presensi ${cur.wPRS}` : ""}</p>
                <table style="border-collapse:collapse;width:100%"><thead><tr>
                    <th style="${th}">No</th><th style="${th}">NISN</th><th style="${th}">Nama</th>
                    ${comps.map(c => `<th style="${th}">${escapeHtml(c.name)}<br>(${TYPES[c.type].label})</th>`).join("")}
                    <th style="${th}">Rata H</th><th style="${th}">PTS</th><th style="${th}">PAS</th>${pakaiPrs() ? `<th style="${th}">Presensi</th>` : ""}<th style="${th}">Nilai Akhir</th>
                </tr></thead><tbody>${body}</tbody></table>
            </div>`;
        window.print();
    }

    /* ---------- EVENT (delegasi) ---------- */
    function onInput(e) {
        const el = e.target;
        if (!el.classList || !el.classList.contains("gb-in")) return;
        const nisn = el.dataset.nisn, cid = el.dataset.cid;
        let v = el.value;
        if (v !== "") {
            let n = parseFloat(v);
            if (!isFinite(n)) return;
            el.classList.toggle("border-rose-500", n < 0 || n > 100);
            n = Math.min(Math.max(n, 0), 100);
            v = n;
        } else el.classList.remove("border-rose-500");
        if (!cur.scores[nisn]) cur.scores[nisn] = {};
        if (v === "") delete cur.scores[nisn][cid]; else cur.scores[nisn][cid] = v;
        persist();
        refreshRow(nisn);
    }

    function onKeydown(e) {
        const el = e.target;
        if (!el.classList || !el.classList.contains("gb-in")) return;
        if (e.key === "Enter" || e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            const delta = e.key === "ArrowUp" ? -1 : 1;
            const next = document.querySelector(`#teacherPanel-grades .gb-in[data-cid="${el.dataset.cid}"][data-row="${Number(el.dataset.row) + delta}"]`);
            if (next) { next.focus(); next.select(); }
        }
    }

    function onClick(e) {
        const b = e.target.closest("[data-act]");
        if (!b) return;
        const cid = b.dataset.cid;
        switch (b.dataset.act) {
            case "addcol": addColumn(); break;
            case "edit": editColumn(cid); break;
            case "clrcol": clearColumn(cid); break;
            case "clrrow": clearStudent(b.dataset.nisn); break;
            case "clrall": openClearModal(); break;
            case "del": deleteColumn(cid); break;
            case "cbt": pullFromCbt(cid); break;
            case "tpl": downloadTemplate(); break;
            case "csv": exportCsv(); break;
            case "print": printRecap(); break;
            case "prsulang": muatPrs(true); segarkanPrs(); break;
        }
    }

    function onChange(e) {
        if (e.target.id === "gbImportFile") { importFile(e.target); return; }
        const key = e.target.dataset && e.target.dataset.set;
        if (!key) return;
        const v = e.target.value;
        if (key === "rombel") { ui.rombel = v; render(); return; }
        if (["sem", "ta", "prsS", "prsI"].includes(key)) cur[key] = v.trim() || cur[key];
        else {
            const n = parseFloat(v);
            cur[key] = isFinite(n) ? Math.min(Math.max(n, 0), 100) : cur[key];
        }
        persist();
        render();
    }

    /* ---------- PEMASANGAN KE PORTAL GURU ---------- */
    function injectStyle() {
        if (document.getElementById("gbStyle")) return;
        const st = document.createElement("style");
        st.id = "gbStyle";
        st.textContent = `
#teacherPanel-grades thead th{position:sticky;top:0;z-index:2;background:#f8fafc}
#teacherPanel-grades .gb-s{position:sticky;background:#fff;z-index:1}
#teacherPanel-grades thead .gb-s{background:#f8fafc;z-index:4}
#teacherPanel-grades .gb-l0{left:0;min-width:32px;width:32px;padding-left:6px!important;padding-right:4px!important}
#teacherPanel-grades .gb-l1{left:32px;min-width:112px;width:112px;max-width:112px;box-shadow:2px 0 0 #e2e8f0}
#teacherPanel-grades .gb-name{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;
  font-size:12px;line-height:1.25;white-space:normal;word-break:break-word}
#teacherPanel-grades .gb-r0{right:0;min-width:58px;width:58px;border-left:2px solid #cbd5e1}
#teacherPanel-grades .gb-r1{right:56px;min-width:46px;width:46px}
#teacherPanel-grades .gb-r2{right:102px;min-width:46px;width:46px}
#teacherPanel-grades .gb-r3{right:148px;min-width:46px;width:46px;box-shadow:-2px 0 0 #e2e8f0}
#teacherPanel-grades .gb-r4{right:194px;min-width:46px;width:46px;box-shadow:-2px 0 0 #e2e8f0}
#teacherPanel-grades .gb-r4~.gb-r3{box-shadow:none}
#teacherPanel-grades .gb-r0,#teacherPanel-grades .gb-r1,#teacherPanel-grades .gb-r2,#teacherPanel-grades .gb-r3,#teacherPanel-grades .gb-r4{padding-left:3px!important;padding-right:3px!important;white-space:normal!important}
#teacherPanel-grades thead .gb-r0,#teacherPanel-grades thead .gb-r1,#teacherPanel-grades thead .gb-r2,#teacherPanel-grades thead .gb-r3,#teacherPanel-grades thead .gb-r4{padding-left:4px!important;padding-right:4px!important;line-height:1.1}
@media (max-width:767px){
  #teacherPanel-grades .gb-l0{display:none}
  #teacherPanel-grades .gb-l1{left:0;min-width:92px;width:92px;max-width:92px}
  /* Layar kecil: kolom rata-rata/nilai akhir ikut bergulir agar kolom TH, PTS, SAS tidak tertutup */
  #teacherPanel-grades .gb-r0,#teacherPanel-grades .gb-r1,#teacherPanel-grades .gb-r2,#teacherPanel-grades .gb-r3,#teacherPanel-grades .gb-r4{position:static}
}`;
        document.head.appendChild(st);
    }

    function injectEditModal() {
        if ($("gbEditModal")) return;
        const m = document.createElement("div");
        m.id = "gbEditModal";
        m.className = "fixed inset-0 z-50 hidden items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4";
        m.innerHTML = `
        <form id="gbEditForm" class="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 border border-slate-200 space-y-4">
            <div>
                <h3 class="font-heading text-base font-bold text-slate-900">Edit Kolom Penilaian</h3>
                <p id="gbEditInfo" class="text-[11px] text-slate-500 mt-1"></p>
            </div>
            <div>
                <label class="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Nama Kolom</label>
                <input type="text" id="gbEditName" required class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm font-semibold focus:bg-white focus:border-blue-600 outline-none">
            </div>
            <div class="grid grid-cols-2 gap-3">
                <div>
                    <label class="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Jenis Nilai</label>
                    <select id="gbEditType" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm font-semibold focus:bg-white focus:border-blue-600 outline-none">
                        <option value="H">Nilai Harian</option><option value="PTS">PTS</option><option value="PAS">PAS / Semester</option>
                    </select>
                </div>
                <div>
                    <label class="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Semester</label>
                    <select id="gbEditSem" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm font-semibold focus:bg-white focus:border-blue-600 outline-none">
                        <option>Ganjil</option><option>Genap</option>
                    </select>
                </div>
            </div>
            <div class="flex justify-end gap-2 pt-1">
                <button type="button" id="gbEditCancel" class="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition">Batal</button>
                <button type="submit" class="px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 shadow-sm transition">Simpan Perubahan</button>
            </div>
        </form>`;
        document.body.appendChild(m);
        $("gbEditForm").addEventListener("submit", saveEditColumn);
        $("gbEditCancel").addEventListener("click", closeEditModal);
        m.addEventListener("click", ev => { if (ev.target === m) closeEditModal(); });
    }

    function install() {
        injectStyle();
        injectEditModal();
        injectClearModal();
        const nav = document.querySelector('nav[aria-label="Menu Guru"]');
        const resultsPanel = $("teacherPanel-results");
        if (!nav || !resultsPanel || $("teacherTabBtn-grades")) return;

        const btn = document.createElement("button");
        btn.type = "button";
        btn.id = "teacherTabBtn-grades";
        btn.className = "nav-item";
        btn.title = "Nilai Harian & Rapor";
        btn.setAttribute("onclick", "switchTeacherTab('grades')");
        btn.innerHTML = `<svg class="nav-ico" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg><span class="pjg">Nilai harian dan rapor</span><span class="pdk">Nilai</span>`;
        nav.insertBefore(btn, nav.querySelector('.nav-sep'));

        const panel = document.createElement("div");
        panel.id = "teacherPanel-grades";
        panel.className = "hidden";
        resultsPanel.after(panel);

        panel.addEventListener("click", onClick);
        panel.addEventListener("input", onInput);
        panel.addEventListener("change", onChange);
        panel.addEventListener("keydown", onKeydown);

        // Ganti switchTeacherTab agar mengenali tab ke-3
        window.switchTeacherTab = function (tab) {
            activeTeacherTab = tab;
            ["bank", "results", "grades"].forEach(t => {
                const bt = document.getElementById("teacherTabBtn-" + t);
                const pn = document.getElementById("teacherPanel-" + t);
                if (!bt || !pn) return;
                bt.className = t === tab ? "nav-item active" : "nav-item";
                pn.classList.toggle("hidden", t !== tab);
            });
            if (tab === "results") renderResultsPanel("t");
            if (tab === "grades") render(true);
        };
    }

    install();
})();

/* =========================================================================
   MODUL IMPOR LANGSUNG FILE EXCEL DAPODIK (Peserta Didik & Guru)
   - Siswa : ambil NISN, Nama, Tempat/Tanggal Lahir, Rombel (data lain diabaikan)
   - Guru  : ambil Nama saja; mapel & akun dibuat admin pada layar pratinjau
   Dipasang setelah script utama index.html. Mengganti handleStudentFileUpload
   dan handleTeacherFileUpload; file CSV/JSON tetap ditangani cara lama.
   ========================================================================= */
(function () {
    "use strict";

    const XLSX_URL = "aset/xlsx.full.min.js";
    const BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    const $ = id => document.getElementById(id);
    const isExcel = f => /\.xlsx?$/i.test(f.name);
    let xlsxPromise = null;

    function loadXlsx() {
        if (window.XLSX) return Promise.resolve(window.XLSX);
        if (!xlsxPromise) {
            xlsxPromise = new Promise((resolve, reject) => {
                const sc = document.createElement("script");
                sc.src = XLSX_URL;
                sc.onload = () => resolve(window.XLSX);
                sc.onerror = () => { xlsxPromise = null; reject(new Error("Pustaka Excel tidak dapat dimuat. Periksa koneksi internet lalu coba lagi.")); };
                document.head.appendChild(sc);
            });
        }
        return xlsxPromise;
    }

    function readRows(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onerror = () => reject(new Error("File tidak dapat dibaca."));
            reader.onload = ev => {
                loadXlsx().then(X => {
                    const wb = X.read(ev.target.result, { type: "array" });
                    const ws = wb.Sheets[wb.SheetNames[0]];
                    resolve(X.utils.sheet_to_json(ws, { header: 1, defval: "", raw: true }));
                }).catch(reject);
            };
            reader.readAsArrayBuffer(file);
        });
    }

    const txt = v => String(v === undefined || v === null ? "" : v).replace(/\s+/g, " ").trim();

    // Cari baris judul kolom (Dapodik menaruh judul laporan di beberapa baris teratas)
    function findHeaderRow(rows, needAll, needAny) {
        for (let i = 0; i < Math.min(rows.length, 25); i++) {
            const cells = rows[i].map(c => txt(c).toLowerCase());
            if (needAll.every(k => cells.includes(k)) && (!needAny || needAny.some(k => cells.includes(k)))) return i;
        }
        return -1;
    }

    function colIndex(header, pred) {
        return header.findIndex(h => pred(txt(h).toLowerCase()));
    }

    function formatTanggal(v) {
        const s = txt(v);
        const m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
        if (m) return `${parseInt(m[3], 10)} ${BULAN[parseInt(m[2], 10) - 1] || m[2]} ${m[1]}`;
        return s || "-";
    }

    // "KELAS 9 A" -> "IX-A", "KELAS 8" -> "VIII"
    function dapodikRombel(raw) {
        const s = txt(raw).toUpperCase();
        if (!s) return "";
        const m = s.match(/^(?:KELAS\s*)?(VIII|VII|IX|7|8|9)\s*[-\s]?\s*([A-Z0-9]{1,2})?$/);
        if (!m) return normalizeRombelValue(s);
        const roman = { "7": "VII", "8": "VIII", "9": "IX" }[m[1]] || m[1];
        return m[2] ? `${roman}-${m[2]}` : roman;
    }

    function nisnOf(v) {
        if (typeof v === "number") return String(v).padStart(10, "0");
        return txt(v).replace(/\D/g, "") || txt(v);
    }

    function fail(err) {
        openDialog({ title: "Gagal Membaca File Dapodik", message: (err && err.message) || "Pastikan file adalah hasil ekspor daftar peserta didik / daftar guru dari Dapodik." });
    }

    /* ---------------------------- SISWA ---------------------------- */
    function importStudents(file) {
        readRows(file).then(rows => {
            const h = findHeaderRow(rows, ["nama", "nisn"]);
            if (h < 0) throw new Error("Judul kolom Nama dan NISN tidak ditemukan. Gunakan file \"Daftar Peserta Didik\" hasil ekspor Dapodik.");
            const head = rows[h];
            const iName = colIndex(head, x => x === "nama");
            const iNisn = colIndex(head, x => x === "nisn");
            const iPlace = colIndex(head, x => x === "tempat lahir");
            const iDate = colIndex(head, x => x === "tanggal lahir");
            const iRombel = colIndex(head, x => x.startsWith("rombel"));
            if (iRombel < 0) throw new Error("Kolom \"Rombel Saat Ini\" tidak ditemukan pada file.");

            const list = [];
            let skipped = 0;
            const mapping = {};
            rows.slice(h + 1).forEach(r => {
                const name = txt(r[iName]);
                if (!name) return;
                const nisn = nisnOf(r[iNisn]);
                if (!nisn) { skipped++; return; }
                const rawRombel = txt(r[iRombel]);
                const className = dapodikRombel(rawRombel);
                mapping[rawRombel + "→" + className] = (mapping[rawRombel + "→" + className] || 0) + 1;
                list.push({
                    nisn, name, className,
                    birthPlace: txt(r[iPlace]) || "-",
                    birthDate: formatTanggal(r[iDate])
                });
            });
            if (!list.length) throw new Error("Tidak ada siswa dengan NISN yang bisa dibaca dari file ini.");

            let added = 0, updated = 0;
            list.forEach(it => {
                registeredStudents.some(s => normalizeText(s.nisn) === normalizeText(it.nisn)) ? updated++ : added++;
            });
            const map = Object.keys(mapping).map(k => {
                const [a, b] = k.split("→");
                return `${a || "(kosong)"} → ${b || "(kosong)"} (${mapping[k]} siswa)`;
            }).join("; ");

            openDialog({
                title: "Impor Data Siswa dari Dapodik",
                message: `${list.length} siswa dibaca: ${added} baru, ${updated} diperbarui (berdasarkan NISN).` +
                    (skipped ? ` ${skipped} baris dilewati karena NISN kosong.` : "") +
                    ` Penyesuaian nama rombel: ${map}. Lanjutkan impor?`,
                showCancel: true, confirmText: "Ya, Impor Siswa",
                onConfirm: () => {
                    list.forEach(it => {
                        const i = registeredStudents.findIndex(s => normalizeText(s.nisn) === normalizeText(it.nisn));
                        if (i === -1) registeredStudents.push(it); else registeredStudents[i] = it;
                    });
                    saveRegisteredStudents();
                    openDialog({ title: "Impor Siswa Berhasil", message: `Total siswa terdaftar sekarang: ${registeredStudents.length}.` });
                }
            });
        }).catch(fail);
    }

    /* ----------------------------- GURU ----------------------------- */
    let tRows = [];



    function importTeachers(file) {
        readRows(file).then(rows => {
            const h = findHeaderRow(rows, ["nama"], ["nuptk", "nip", "jenis ptk"]);
            if (h < 0) throw new Error("Judul kolom Nama tidak ditemukan. Gunakan file \"Daftar Guru\" hasil ekspor Dapodik.");
            const iName = colIndex(rows[h], x => x === "nama");
            const names = [];
            rows.slice(h + 1).forEach(r => {
                const n = txt(r[iName]);
                if (n && !names.includes(n)) names.push(n);
            });
            if (!names.length) throw new Error("Tidak ada nama guru yang bisa dibaca dari file ini.");
            tRows = [];
            names.forEach(n => {
                const existing = teachers.filter(t => normalizeText(t.name) === normalizeText(n));
                tRows.push({ name: n, subject: "", include: existing.length === 0, existing: existing.map(t => t.subject).join(", ") });
            });
            openTeacherPreview();
        }).catch(fail);
    }

    function ensureSubjectSuggestions() {
        const dl = $("adminSubjectSuggestions");
        if (!dl) return;
        ["PAI dan Budi Pekerti", "PJOK", "Seni Budaya", "Informatika", "Prakarya", "Bahasa Makassar", "BK / Bimbingan Konseling"].forEach(s => {
            if (!Array.from(dl.options).some(o => o.value === s)) {
                const o = document.createElement("option");
                o.value = s;
                dl.appendChild(o);
            }
        });
    }

    function injectTeacherModal() {
        if ($("dpTeacherModal")) return;
        const m = document.createElement("div");
        m.id = "dpTeacherModal";
        m.className = "fixed inset-0 z-50 hidden items-start justify-center bg-slate-900/60 backdrop-blur-sm p-3 sm:p-5 overflow-y-auto";
        m.innerHTML = `
        <div class="bg-white rounded-2xl shadow-2xl max-w-3xl w-full my-2 sm:my-6 border border-slate-200 flex flex-col">
            <div class="px-5 sm:px-6 py-4 border-b border-slate-200">
                <h3 class="font-heading text-base font-bold text-slate-900">Impor Akun Guru dari Dapodik</h3>
                <p class="text-[11px] text-slate-500 mt-1">Dapodik tidak memuat mapel yang diampu. Isi <strong>mapel</strong> tiap guru di bawah ini. Guru yang mengampu dua mapel: klik <strong>+ Mapel</strong> untuk menambah baris. Hapus centang untuk melewati seorang guru.</p>
            </div>
            <div class="px-3 sm:px-5 py-3 overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead class="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        <tr><th class="py-2 px-2 w-8"></th><th class="py-2 px-2">Nama Guru</th><th class="py-2 px-2">Mapel</th><th class="py-2 px-2 w-28"></th></tr>
                    </thead>
                    <tbody id="dpTeacherBody" class="divide-y divide-slate-100 text-sm"></tbody>
                </table>
            </div>
            <div class="px-5 sm:px-6 py-3.5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-slate-50 rounded-b-2xl">
                <span id="dpTeacherInfo" class="text-xs font-semibold text-slate-600"></span>
                <div class="flex gap-2">
                    <button type="button" id="dpTeacherCancel" class="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition">Batal</button>
                    <button type="button" id="dpTeacherSave" class="px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 shadow-sm transition">Simpan Akun Guru</button>
                </div>
            </div>
        </div>`;
        document.body.appendChild(m);
        const body = $("dpTeacherBody");
        body.addEventListener("input", e => {
            const tr = e.target.closest("tr[data-i]");
            if (!tr) return;
            const r = tRows[Number(tr.dataset.i)];
            const f = e.target.dataset.f;
            if (f === "subject") r.subject = e.target.value;
            updateTeacherInfo();
        });
        body.addEventListener("change", e => {
            const tr = e.target.closest("tr[data-i]");
            if (tr && e.target.dataset.f === "include") { tRows[Number(tr.dataset.i)].include = e.target.checked; updateTeacherInfo(); }
        });
        body.addEventListener("click", e => {
            const b = e.target.closest("[data-act]");
            const tr = e.target.closest("tr[data-i]");
            if (!b || !tr) return;
            const i = Number(tr.dataset.i);
            if (b.dataset.act === "dup") tRows.splice(i + 1, 0, { name: tRows[i].name, subject: "", include: true, existing: "", extra: true });
            if (b.dataset.act === "del") tRows.splice(i, 1);
            renderTeacherRows();
        });
        $("dpTeacherCancel").addEventListener("click", closeTeacherPreview);
        $("dpTeacherSave").addEventListener("click", saveTeacherRows);
    }

    function renderTeacherRows() {
        const body = $("dpTeacherBody");
        const inp = "w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-sm focus:border-blue-600 outline-none";
        body.innerHTML = tRows.map((r, i) => `
            <tr data-i="${i}">
                <td class="py-2 px-2"><input type="checkbox" data-f="include" ${r.include ? "checked" : ""} class="rounded"></td>
                <td class="py-2 px-2 font-semibold text-slate-800">${escapeHtml(r.name)}${r.existing ? `<span class="block text-[10px] font-semibold text-amber-700">Sudah punya akun: ${escapeHtml(r.existing)}</span>` : ""}</td>
                <td class="py-2 px-2"><input type="text" data-f="subject" list="adminSubjectSuggestions" value="${escapeHtml(r.subject)}" placeholder="Mis. Matematika" class="${inp}"></td>
                <td class="py-2 px-2 whitespace-nowrap text-right">
                    <button type="button" data-act="dup" class="px-2 py-1 rounded-lg text-[11px] font-bold text-blue-700 bg-blue-50 hover:bg-blue-100">+ Mapel</button>
                    <button type="button" data-act="del" title="Hapus baris" class="px-1.5 py-1 rounded-lg text-[11px] text-rose-600 hover:bg-rose-50">✕</button>
                </td>
            </tr>`).join("");
        updateTeacherInfo();
    }

    function updateTeacherInfo() {
        const inc = tRows.filter(r => r.include);
        const ready = inc.filter(r => txt(r.subject)).length;
        $("dpTeacherInfo").textContent = `${inc.length} akun dipilih, ${ready} sudah ada mapelnya.`;
    }

    function openTeacherPreview() {
        injectTeacherModal();
        ensureSubjectSuggestions();
        renderTeacherRows();
        const m = $("dpTeacherModal");
        m.classList.remove("hidden");
        m.classList.add("flex");
    }

    function closeTeacherPreview() {
        const m = $("dpTeacherModal");
        if (!m) return;
        m.classList.add("hidden");
        m.classList.remove("flex");
    }

    function saveTeacherRows() {
        const inc = tRows.filter(r => r.include);
        if (!inc.length) { openDialog({ title: "Tidak Ada Guru Dipilih", message: "Centang minimal satu guru untuk dibuatkan akun." }); return; }
        const seen = new Set();
        for (const r of inc) {
            const subject = normalizeSubjectName(r.subject);
            if (!txt(r.subject)) { openDialog({ title: "Mapel Belum Diisi", message: `Isi mapel untuk ${r.name}, atau hapus centangnya jika dilewati.` }); return; }
            const key = normalizeText(r.name) + "|" + normalizeText(subject);
            if (seen.has(key) || teachers.some(t => normalizeText(t.name) + "|" + normalizeText(t.subject) === key)) {
                openDialog({ title: "Akun Ganda", message: `${r.name} dengan mapel ${subject} sudah ada. Ubah mapelnya atau hapus baris ini.` });
                return;
            }
            seen.add(key);
        }
        inc.forEach(r => {
            const subject = normalizeSubjectName(r.subject);
            teachers.push({
                id: "guru-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
                name: r.name, subject,
                token: generateExamToken(subject),
                durationMinutes: examConfig.durationMinutes,
                allowedRombels: [],
                active: true
            });
        });
        migrateQuestions();
        saveTeachersToStorage();
        closeTeacherPreview();
        openDialog({ title: "Akun Guru Dibuat", message: `${inc.length} akun guru ditambahkan. Klik "Buat akun yang belum ada" untuk membuat nama pengguna dan kata sandinya.` });
    }

    /* ------------------------ PEMASANGAN ------------------------ */
    const origStudent = window.handleStudentFileUpload;
    const origTeacher = window.handleTeacherFileUpload;

    window.handleStudentFileUpload = function (event) {
        const file = event.target.files[0];
        if (file && isExcel(file)) { importStudents(file); event.target.value = ""; return; }
        return origStudent.call(this, event);
    };

    window.handleTeacherFileUpload = function (event) {
        const file = event.target.files[0];
        if (file && isExcel(file)) { importTeachers(file); event.target.value = ""; return; }
        return origTeacher.call(this, event);
    };

    function adjustAdminUI() {
        const sIn = $("studentFileInput");
        const tIn = $("teacherFileInput");
        if (sIn) sIn.accept = ".csv,.json,.txt,.xlsx,.xls";
        if (tIn) tIn.accept = ".csv,.json,.txt,.xlsx,.xls";
        document.querySelectorAll("#adminPanel-students p").forEach(p => {
            if (p.textContent.includes("Pilih file CSV atau JSON")) p.innerHTML = "Pilih file <strong>Excel Dapodik</strong> (Daftar Peserta Didik), CSV, atau JSON";
        });
        document.querySelectorAll("#adminPanel-teachers p").forEach(p => {
            if (p.textContent.includes("Tambah banyak akun guru sekaligus")) {
                p.innerHTML = "Tambah banyak akun sekaligus dari file <strong>Excel Dapodik (Daftar Guru)</strong>, CSV, atau JSON. Untuk file Dapodik, mapel diisi pada layar pratinjau.";
            }
        });
    }

    adjustAdminUI();
})();

/* ===== Menu kiri: bisa diminimalkan (ingat pilihan terakhir) ===== */
(function () {
    var KEY = "sideMenuCollapsed";
    function isCollapsed() { try { return localStorage.getItem(KEY) === "1"; } catch (e) { return false; } }
    function apply(collapsed) {
        document.querySelectorAll("aside.side-aside").forEach(function (a) {
            a.classList.toggle("side-collapsed", collapsed);
            a.querySelectorAll(".nav-item").forEach(function (b) {
                if (!b.title) {
                    var t = b.querySelector("span");
                    if (t) b.title = t.textContent.trim();
                }
            });
        });
    }
    window.toggleSideMenu = function () {
        var next = !document.querySelector("aside.side-aside.side-collapsed");
        try { localStorage.setItem(KEY, next ? "1" : "0"); } catch (e) {}
        apply(next);
    };
    apply(isCollapsed());
})();

/* =========================================================================
   MODUL PENJAGA UJIAN
   - Deteksi pindah tab / jendela / keluar layar penuh (3 kali peringatan, mulai yang ke-4 ujian dihentikan dan perlu PIN proktor; hitungan tidak direset)
   - Blok salin, tempel, klik kanan, dan pintasan DevTools / cetak selama ujian
   - Satu sesi aktif per siswa (antar tab di browser yang sama + antar perangkat via Supabase)
   ========================================================================= */
window.ExamGuard = (function () {
    "use strict";
    var LIMIT = 3;          // peringatan yang ditoleransi; mulai yang ke-4 ujian dihentikan sampai proktor memasukkan PIN
    var HB_MS = 20000;      // interval detak sesi
    var el = function (id) { return document.getElementById(id); };
    var docEl = document.documentElement;
    // Aplikasi Android MAPPATABE': layar dikunci oleh aplikasi, jadi layar penuh milik browser tidak dipakai.
    var APP = window.MatabeApp && typeof window.MatabeApp.kunci === "function" ? window.MatabeApp : null;
    var kunciTimer = null;
    var fsOK = !APP && !!(docEl.requestFullscreen || docEl.webkitRequestFullscreen);

    var count = 0, log = [], auto = false;
    var started = false, pending = false, locked = false, ignoreUntil = 0;
    var hbTimer = null, pwNeeded = false;

    var tabId = (function () {
        try {
            var v = sessionStorage.getItem("cbt_tab_id");
            if (!v) { v = Math.random().toString(36).slice(2) + Date.now().toString(36); sessionStorage.setItem("cbt_tab_id", v); }
            return v;
        } catch (e) { return Math.random().toString(36).slice(2); }
    })();

    function active() {
        var v = el("viewExam");
        return started && !locked && !examFinished && !!activeExamTeacher && !!v && !v.classList.contains("hidden");
    }

    /* ---------- Layar penuh ---------- */
    function inFs() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
    function enterFs() {
        if (APP) return;
        try {
            var f = docEl.requestFullscreen || docEl.webkitRequestFullscreen;
            if (f) {
                var r = f.call(docEl);
                // Kunci tombol Esc: browser lalu mewajibkan Esc ditahan (bukan sekali tekan) untuk keluar dari layar penuh
                var lockEsc = function () {
                    try {
                        if (navigator.keyboard && navigator.keyboard.lock) navigator.keyboard.lock(["Escape"]).catch(function () {});
                    } catch (e) {}
                };
                if (r && r.then) r.then(lockEsc, function () {}); else lockEsc();
            }
        } catch (e) {}
    }
    function exitFs() {
        try {
            try { if (navigator.keyboard && navigator.keyboard.unlock) navigator.keyboard.unlock(); } catch (e) {}
            if (inFs()) {
                var f = document.exitFullscreen || document.webkitExitFullscreen;
                var r = f.call(document);
                if (r && r.catch) r.catch(function () {});
            }
        } catch (e) {}
    }

    /* ---------- Lapisan peringatan ---------- */
    function buildOverlay() {
        if (el("guardOverlay")) return;
        var o = document.createElement("div");
        o.id = "guardOverlay";
        o.className = "fixed inset-0 hidden items-center justify-center bg-slate-950/95 p-4";
        o.style.zIndex = "70";
        o.innerHTML =
            '<div class="max-w-md w-full bg-white rounded-2xl shadow-2xl border border-slate-200 p-6 text-center">' +
            '<div class="mx-auto w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mb-3">' +
            '<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"></path></svg></div>' +
            '<h3 id="guardTitle" class="font-heading text-lg font-bold text-slate-900"></h3>' +
            '<p id="guardMsg" class="mt-2 text-sm text-slate-600 leading-relaxed"></p>' +
            '<p id="guardMeta" class="mt-3 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-900"></p>' +
            '<div id="guardPwWrap" class="hidden mt-4 text-left">' +
            '<label for="guardPw" class="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">PIN Proktor Ruang (berganti tiap 5 menit)</label>' +
            '<input type="password" id="guardPw" autocomplete="off" placeholder="Minta proktor memasukkan PIN" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm tracking-widest focus:bg-white focus:border-blue-600 outline-none">' +
            '<p id="guardPwErr" class="hidden mt-1.5 text-xs font-semibold text-rose-600"></p></div>' +
            '<button type="button" id="guardBtn" class="mt-5 w-full py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold transition"></button>' +
            '<button type="button" id="guardKumpul" class="hidden mt-3 w-full py-3 rounded-xl border border-slate-300 bg-white text-slate-700 text-sm font-semibold"></button>' +
            '</div>';
        document.body.appendChild(o);
        el("guardBtn").addEventListener("click", resume);
        // Dipakai bila proktor tidak mengizinkan siswa melanjutkan. Perlu ditekan dua kali.
        el("guardKumpul").addEventListener("click", function () {
            if (unlocking || examFinished) return;
            if (!this.dataset.yakin) { this.dataset.yakin = "1"; this.textContent = "Tekan sekali lagi untuk mengakhiri ujian"; return; }
            log.push({ t: Date.now(), r: "Ujian diakhiri dari layar terkunci" });
            finishExam(true);
        });
        el("guardPw").addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); resume(); } });
    }

    function showOverlay(kind, reason, needPw) {
        buildOverlay();
        var t = el("guardTitle"), m = el("guardMsg"), x = el("guardMeta"), b = el("guardBtn");
        var meta = "", btn = "Kembali ke Ujian";
        if (kind === "violation") {
            t.textContent = "Peringatan: Pelanggaran ke-" + count + " dari " + LIMIT;
            m.textContent = reason + ". Dilarang meninggalkan halaman ujian. Waktu ujian tetap berjalan.";
            meta = count >= LIMIT
                ? "Ini peringatan terakhir. Pada pelanggaran berikutnya ujian dihentikan dan hanya bisa dilanjutkan dengan PIN proktor."
                : "Sisa toleransi: " + (LIMIT - count) + " kali. Setelah itu ujian dihentikan dan perlu PIN proktor.";
        } else if (kind === "fullscreen") {
            t.textContent = "Lanjutkan Ujian";
            m.textContent = "Ujian harus dikerjakan dalam mode layar penuh. Klik tombol di bawah untuk melanjutkan.";
            btn = "Masuk Layar Penuh & Lanjutkan";
        } else if (kind === "kunci") {
            t.textContent = "Kunci Layar Dulu";
            m.textContent = "Ujian dikerjakan dengan layar terkunci pada aplikasi ini. Tekan tombol di bawah, lalu pilih OK atau Mengerti saat HP bertanya. Kunci terbuka sendiri setelah ujian dikumpulkan.";
            btn = "Kunci Layar & Lanjutkan";
        } else {
            t.textContent = "Sesi Ujian Dipindahkan";
            m.textContent = "Ujian dengan NISN ini dibuka di tab atau perangkat lain, sehingga sesi di halaman ini dihentikan. Tutup halaman ini dan lanjutkan di sesi yang aktif.";
            btn = "";
        }
        x.textContent = meta;
        x.classList.toggle("hidden", !meta);
        b.textContent = btn;
        b.classList.toggle("hidden", !btn);
        pwNeeded = kind === "violation" && !!needPw;
        var pw = el("guardPwWrap"), pwIn = el("guardPw"), pwErr = el("guardPwErr");
        pw.classList.toggle("hidden", !pwNeeded);
        pwErr.classList.add("hidden");
        pwIn.value = "";
        var k = el("guardKumpul");
        k.classList.toggle("hidden", !pwNeeded);
        k.textContent = "Kumpulkan jawaban sekarang";
        k.dataset.yakin = "";
        if (pwNeeded) {
            t.textContent = "Ujian Dihentikan: Pelanggaran ke-" + count;
            m.textContent = reason + ". Panggil proktor. Ujian hanya bisa dilanjutkan dengan PIN proktor, dan waktu tetap berjalan.";
            x.textContent = "Jawaban Anda tetap tersimpan. Jumlah pelanggaran tidak dihapus, jadi pelanggaran berikutnya langsung menghentikan ujian lagi.";
            x.classList.remove("hidden");
            b.textContent = "Lanjutkan Ujian";
        }
        var o = el("guardOverlay");
        o.classList.remove("hidden");
        o.classList.add("flex");
        if (pwNeeded) setTimeout(function () { pwIn.focus(); }, 50);
    }

    function hideOverlay() {
        var o = el("guardOverlay");
        if (!o) return;
        o.classList.add("hidden");
        o.classList.remove("flex");
    }

    var unlocking = false;
    async function resume() {
        if (locked || unlocking) return;
        if (pwNeeded) {
            var input = el("guardPw"), err = el("guardPwErr"), btn = el("guardBtn");
            var val = input ? input.value.trim() : "", pesan = "";
            if (val === "") pesan = "PIN belum diisi.";
            else {
                unlocking = true; btn.disabled = true;
                try {
                    var h = await sbRpc("matabe_buka_kunci", { p_sesi: examSessionId, p_tab: tabId, p_pin: val });
                    if (!h.ok) pesan = h.pesan;
                } catch (e) { pesan = "Server tidak terjangkau. Periksa koneksi internet, lalu coba lagi."; }
                unlocking = false; btn.disabled = false;
            }
            if (pesan) {
                err.textContent = pesan;
                err.classList.remove("hidden");
                input.value = "";
                input.focus();
                return;
            }
        }
        pwNeeded = false;
        if (APP && !APP.terkunci()) {
            showOverlay("kunci");
            APP.kunci();
            clearInterval(kunciTimer);
            kunciTimer = setInterval(function () { if (APP.terkunci()) lanjut(); }, 400);
            return;
        }
        lanjut();
    }

    function lanjut() {
        clearInterval(kunciTimer);
        kunciTimer = null;
        if (fsOK && !inFs()) enterFs();
        pending = false;
        ignoreUntil = Date.now() + 1500;
        hideOverlay();
    }

    function updateBadge(hide) {
        var b = el("guardBadge");
        if (!b) {
            var tb = el("timerBox");
            if (!tb || !tb.parentNode) return;
            b = document.createElement("div");
            b.id = "guardBadge";
            tb.parentNode.insertBefore(b, tb);
        }
        b.style.display = hide ? "none" : "";
        b.className = "px-3 py-1.5 rounded-xl text-[11px] font-bold border " +
            (count === 0 ? "bg-white/10 border-white/20 text-blue-100"
                : count >= LIMIT ? "bg-rose-600 border-rose-400 text-white"
                : "bg-amber-400 border-amber-300 text-slate-900");
        b.textContent = "Pelanggaran " + count + "/" + LIMIT;
    }

    /* Dipanggil aplikasi Android saat siswa melepas kunci layar di tengah ujian. */
    function lepasKunci() {
        if (!active()) return;
        var alasan = "Anda melepas kunci layar aplikasi ujian";
        if (!pending) { violation(alasan, true); return; }
        // Sudah dihitung sebagai satu pelanggaran (misalnya pindah aplikasi): cukup dicatat. Layar dikunci lagi saat siswa melanjutkan.
        log.push({ t: Date.now(), r: alasan });
        setTimeout(beat, 200);
    }

    /* ---------- Pelanggaran ---------- */
    function violation(reason, force) {
        if (!active() || pending) return false;
        if (!force && Date.now() < ignoreUntil) return false;
        count++;
        log.push({ t: Date.now(), r: reason });
        updateBadge();
        saveExamSession();
        setTimeout(beat, 200);
        pending = true;
        showOverlay("violation", reason, count > LIMIT);
        return false;
    }

    document.addEventListener("visibilitychange", function () {
        if (document.hidden) violation("Anda berpindah tab atau membuka aplikasi lain");
    });
    window.addEventListener("blur", function () {
        violation("Jendela ujian kehilangan fokus (membuka jendela atau aplikasi lain)");
    });
    function onFsChange() {
        if (!inFs()) violation("Anda keluar dari mode layar penuh");
    }
    document.addEventListener("fullscreenchange", onFsChange);
    document.addEventListener("webkitfullscreenchange", onFsChange);

    /* ---------- Blok aksi pendukung menyontek ---------- */
    ["contextmenu", "copy", "cut", "paste", "dragstart"].forEach(function (ev) {
        document.addEventListener(ev, function (e) { if (active()) e.preventDefault(); }, true);
    });
    document.addEventListener("keydown", function (e) {
        if (!active()) return;
        var c = e.ctrlKey || e.metaKey, code = e.code;
        var block = code === "F12" ||
            (c && e.shiftKey && (code === "KeyI" || code === "KeyJ" || code === "KeyC")) ||
            (c && (code === "KeyU" || code === "KeyS" || code === "KeyP")) ||
            (e.metaKey && e.altKey && (code === "KeyI" || code === "KeyJ" || code === "KeyC" || code === "KeyU"));
        if (block) { e.preventDefault(); e.stopPropagation(); }
    }, true);

    /* ---------- Satu sesi aktif ---------- */
    var bc = null;
    try { bc = ("BroadcastChannel" in window) ? new BroadcastChannel("cbt-exam-guard") : null; } catch (e) { bc = null; }
    if (bc) {
        bc.addEventListener("message", function (e) {
            if (e.data === "ping" && started && !locked && !examFinished) bc.postMessage("pong");
        });
    }

    function otherTabAlive() {
        return new Promise(function (resolve) {
            if (!bc) { resolve(false); return; }
            var alive = false;
            var h = function (e) { if (e.data === "pong") alive = true; };
            bc.addEventListener("message", h);
            bc.postMessage("ping");
            setTimeout(function () { bc.removeEventListener("message", h); resolve(alive); }, 400);
        });
    }

    // Pemeriksaan antar-perangkat dilakukan server saat matabe_mulai / matabe_lanjut.
    async function claim() {
        if (await otherTabAlive()) {
            return { ok: false, message: "Ujian ini sedang terbuka di tab atau jendela lain pada browser ini. Gunakan satu tab saja: tutup tab lain tersebut, lalu coba lagi." };
        }
        return { ok: true };
    }

    /* Detak: menyimpan jawaban ke server, memperbarui monitor, dan menyamakan jam. */
    var beating = false, syncTimer = null;
    async function beat() {
        if (!started || locked || beating || examFinished || !examSessionId) return;
        beating = true;
        try {
            var h = await sbRpc("matabe_detak", {
                p_sesi: examSessionId, p_tab: tabId, p_jawaban: answersByNumber(), p_ragu: doubtsByNumber(),
                p_posisi: currentIndex + 1, p_pelanggaran: count, p_log: log
            });
            if (examFinished) return;
            if (h.ok) setExamClock(h);
            else lockOut();
        } catch (e) { /* koneksi putus sesaat: jawaban tetap tersimpan di perangkat dan dikirim pada detak berikutnya */ }
        finally { beating = false; }
    }
    function sync() {
        if (!started || syncTimer) return;
        syncTimer = setTimeout(function () { syncTimer = null; beat(); }, 2500);
    }

    function lockOut() {
        locked = true;
        clearInterval(hbTimer);
        hbTimer = null;
        if (typeof timerInterval !== "undefined" && timerInterval) clearInterval(timerInterval);
        showOverlay("locked");
    }

    /* ---------- Siklus hidup ---------- */
    function load(c, l) {
        count = Number(c) || 0;
        log = Array.isArray(l) ? l.slice() : [];
        auto = false;
        pending = false;
    }

    function begin(opts) {
        started = true;
        pending = false;
        locked = false;
        ignoreUntil = Date.now() + 1500;
        document.body.classList.add("exam-active");
        var pa = el("printCardsArea");
        if (pa) pa.innerHTML = "";
        updateBadge();
        clearInterval(hbTimer);
        hbTimer = setInterval(beat, HB_MS);
        setTimeout(beat, 300);
        if (APP) APP.mulai();
        if (opts && opts.reload) return violation("Halaman ujian dimuat ulang atau ditutup sementara", true);
        if (count > LIMIT) {
            // Masuk lagi (misalnya dari HP lain) sesudah batas terlampaui: tetap perlu PIN, hitungan tidak ditambah.
            pending = true;
            showOverlay("violation", "Batas pelanggaran sudah terlampaui sebelumnya", true);
            return false;
        }
        if (APP && !APP.terkunci()) { pending = true; showOverlay("kunci"); }
        if (fsOK && !inFs()) { pending = true; showOverlay("fullscreen"); }
        return false;
    }

    function stop() {
        started = false;
        pending = false;
        pwNeeded = false;
        clearInterval(kunciTimer);
        kunciTimer = null;
        if (APP) APP.selesai();
        clearInterval(hbTimer);
        hbTimer = null;
        document.body.classList.remove("exam-active");
        hideOverlay();
        updateBadge(true);
        exitFs();
        clearTimeout(syncTimer);
        syncTimer = null;
        locked = false;
    }

    /* ---------- Tampilan untuk guru ---------- */
    function badge(r) {
        if (r.violations === undefined) return '<span class="text-xs text-slate-400">-</span>';
        var n = Number(r.violations) || 0;
        var cls = n === 0 ? "bg-slate-100 border-slate-200 text-slate-600"
            : (n > LIMIT || r.autoSubmitted) ? "bg-rose-50 border-rose-200 text-rose-700"
            : "bg-amber-50 border-amber-200 text-amber-800";
        var tip = (r.violationLog || []).map(function (v) { return formatDateTimeId(v.t) + " - " + v.r; }).join("\n");
        return '<span title="' + escapeHtml(tip) + '" class="px-2 py-0.5 rounded-md border text-xs font-bold ' + cls + '">' + n + '</span>' +
            (r.autoSubmitted ? '<span class="block text-[10px] font-bold text-rose-700 mt-1">Auto-kumpul</span>' : "");
    }

    function logHtml(r) {
        var n = Number(r.violations) || 0;
        if (!n && !r.autoSubmitted) return "";
        var items = (r.violationLog || []).map(function (v) {
            return "<li>" + escapeHtml(formatDateTimeId(v.t)) + " - " + escapeHtml(v.r) + "</li>";
        }).join("");
        return '<div class="p-4 rounded-2xl border border-rose-200 bg-rose-50 text-xs text-rose-900">' +
            '<span class="block font-bold mb-1">Pelanggaran ujian: ' + n + ' kali' + (r.autoSubmitted ? " (dikumpulkan otomatis)" : "") + '</span>' +
            '<ul class="list-disc pl-4 space-y-0.5">' + items + '</ul></div>';
    }

    return {
        claim: claim, load: load, begin: begin, stop: stop, sync: sync, tabId: tabId,
        count: function () { return count; },
        log: function () { return log.slice(); },
        wasAuto: function () { return auto; },
        isLocked: function () { return locked; },
        enterFullscreen: enterFs, exitFullscreen: exitFs, lepasKunci: lepasKunci,
        badge: badge, logHtml: logHtml
    };
})();

/* =========================================================================
   MODUL SESI STAF & MONITOR PENGERJAAN
   - Login guru/admin bertahan saat halaman di-refresh (per tab), hilang saat tombol Keluar ditekan
   - Menu "Monitor Pengerjaan": siapa sedang mengerjakan, terputus, selesai, dan belum mulai
   ========================================================================= */
window.StaffSession = (function () {
    "use strict";
    var KEY = "cbt_staff_session_v1";   // disimpan di sessionStorage: bertahan saat refresh, hilang saat tab ditutup
    var $ = function (id) { return document.getElementById(id); };

    function read() {
        try { var v = sessionStorage.getItem(KEY); return v ? JSON.parse(v) : null; } catch (e) { return null; }
    }
    function write(o) { try { sessionStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
    function unhide() { document.documentElement.classList.remove("staff-restoring"); }

    function save(o) { write(o); }
    function clear() { try { sessionStorage.removeItem(KEY); } catch (e) {} unhide(); }
    function setTab(tab) { var s = read(); if (s) { s.tab = tab; write(s); } }

    function restore() {
        var s = read();
        if (!s) { unhide(); return false; }
        if (typeof sbHasAuthSession === "function" && !sbHasAuthSession()) { clear(); return false; }
        try {
            if (!openStaffPortal(s.tab)) { clear(); return false; }
            unhide();
            return true;
        } catch (e) {
            console.error("Gagal memulihkan sesi staf:", e);
            clear();
            return false;
        }
    }

    setTimeout(unhide, 10000);  // pengaman: halaman login tidak tertahan tersembunyi
    return { save: save, clear: clear, setTab: setTab, restore: restore, hideNotice: function () { if (!(typeof sbHasAuthSession === "function" && sbHasAuthSession())) clear(); else unhide(); } };
})();

window.Monitor = (function () {
    "use strict";
    var POLL_MS = 10000;          // pembaruan otomatis
    var ALIVE_MS = 75000;         // tanpa sinyal lebih dari ini = Terputus
    var MAX_AGE = 24 * 3600 * 1000;
    var ORDER = { working: 0, lost: 1, todo: 2, done: 3 };
    var $ = function (id) { return document.getElementById(id); };
    var esc = function (x) { return escapeHtml(String(x === undefined || x === null ? "" : x)); };

    var scope = null, timer = null, busy = false, snap = null, err = "", sig = "", updated = 0;
    var F = { p: { subject: "ALL", rombel: "ALL", status: "ALL" }, a: { subject: "ALL", rombel: "ALL", status: "ALL" }, t: { rombel: "ALL", status: "ALL" } };

    function boxEl() { return scope ? $(scope === "t" ? "teacherPanel-monitor" : scope === "p" ? "proktorPanel-monitor" : "adminPanel-monitor") : null; }

    function teachersInScope() {
        if (scope === "t") return activeTeacher ? [activeTeacher] : [];
        var f = F[scope].subject;
        return f === "ALL" ? teachers.slice() : teachers.filter(function (t) { return t.id === f; });
    }

    /* ---------- Ambil data ---------- */
    async function getJson(path) {
        if (typeof sbEnsureFreshToken === "function") await sbEnsureFreshToken();
        var r = await fetch(SB_URL + "/rest/v1/" + path, { headers: sbAuthHeaders() });
        if (!r.ok) throw new Error(path.split("?")[0] + " " + r.status);
        return { data: await r.json(), date: r.headers.get("Date") };
    }

    async function load() {
        if (scope === "p") {
            var h = await Proktor.refresh();
            return { live: h.live || [], now: Number(h.sekarang), results: h.hasil || [] };
        }
        var live = await getJson("app_settings?select=key,value&key=like.live-*");
        var d = Date.parse(live.date || "");
        var out = { live: live.data || [], now: isFinite(d) ? d : Date.now(), results: null };

        var ts = teachersInScope();
        var filt = ts.length === 1 ? "&" + encodeURIComponent("data->>teacherId") + "=eq." + encodeURIComponent(ts[0].id) : "";
        var sel = "id,nisn,score,subject,teacherId:data->>teacherId,name:data->>name,className:data->>className," +
                  "finishedAt:data->>finishedAt,violations:data->>violations,auto:data->>autoSubmitted";
        try {
            var all = [];
            for (var off = 0; off < 10000; off += 1000) {
                var r = await getJson("results?select=" + encodeURIComponent(sel) + filt + "&order=id.asc&limit=1000&offset=" + off);
                all = all.concat(r.data || []);
                if (!r.data || r.data.length < 1000) break;
            }
            out.results = all;
        } catch (e) { out.results = null; }
        return out;
    }

    /* ---------- Susun baris ---------- */
    function compute(rem) {
        var ts = teachersInScope(), byT = {};
        ts.forEach(function (t) { byT[t.id] = t; });
        var map = {};

        var res = rem.results || examResults.map(function (r) {
            return { nisn: r.nisn, score: r.score, subject: r.subject, teacherId: r.teacherId, name: r.name,
                     className: r.className, finishedAt: r.finishedAt, violations: r.violations, auto: r.autoSubmitted };
        });
        var pOk = function (cls) {
            if (scope !== "p") return true;
            var pr = window.Proktor && Proktor.current();
            var rs = pr ? (pr.rombels || []).map(normalizeRombelValue) : [];
            return rs.indexOf(normalizeRombelValue(cls)) >= 0;
        };
        res.forEach(function (r) {
            if (!byT[r.teacherId] || !pOk(r.className)) return;
            map[r.nisn + "|" + r.teacherId] = {
                st: "done", nisn: String(r.nisn), name: r.name || "", cls: r.className || "", tid: r.teacherId,
                score: r.score, fin: Number(r.finishedAt) || 0,
                vio: (r.violations === undefined || r.violations === null) ? null : Number(r.violations),
                auto: r.auto === true || r.auto === "true"
            };
        });

        (rem.live || []).forEach(function (row) {
            var v = row && row.value;
            if (!v || !v.nisn || !v.startedAt || !byT[v.teacherId]) return;
            if (!pOk(v.cls || (registeredStudents.find(function (x) { return String(x.nisn) === String(v.nisn); }) || {}).className)) return;
            var k = v.nisn + "|" + v.teacherId;
            if (map[k]) return;
            if (rem.now - Number(v.startedAt) > MAX_AGE) return;
            var age = rem.now - Number(v.hb || 0);
            map[k] = {
                st: age <= ALIVE_MS ? "working" : "lost", nisn: String(v.nisn), name: v.name || "", cls: v.cls || "",
                tid: v.teacherId, ans: Number(v.answered) || 0, total: Number(v.total) || 0, vio: Number(v.violations) || 0,
                endAt: Number(v.endAt) || 0, age: age
            };
        });

        var single = ts.length === 1;
        if (single) {
            var t = ts[0];
            var allowed = (t.allowedRombels || []).map(normalizeRombelValue).filter(Boolean);
            registeredStudents.forEach(function (s) {
                var cls = normalizeRombelValue(s.className);
                if (allowed.length && allowed.indexOf(cls) < 0) return;
                if (!pOk(cls)) return;
                var k = String(s.nisn) + "|" + t.id;
                if (!map[k]) map[k] = { st: "todo", nisn: String(s.nisn), name: s.name, cls: cls, tid: t.id };
            });
        }

        var byNisn = {};
        registeredStudents.forEach(function (s) { byNisn[String(s.nisn)] = s; });
        var rows = Object.keys(map).map(function (k) {
            var o = map[k], s = byNisn[o.nisn];
            if (!o.name && s) o.name = s.name;
            if (!o.cls && s) o.cls = normalizeRombelValue(s.className);
            o.subject = byT[o.tid] ? normalizeSubjectName(byT[o.tid].subject) : "";
            return o;
        });
        rows.sort(function (a, b) {
            return (ORDER[a.st] - ORDER[b.st]) || String(a.cls).localeCompare(String(b.cls)) || String(a.name).localeCompare(String(b.name));
        });
        return { rows: rows, single: single, now: rem.now };
    }

    /* ---------- Tampilan ---------- */
    function ago(ms) {
        var s = Math.max(0, Math.round(ms / 1000));
        if (s < 15) return "baru saja";
        if (s < 60) return s + " dtk lalu";
        if (s < 3600) return Math.round(s / 60) + " mnt lalu";
        return Math.round(s / 3600) + " jam lalu";
    }

    var BADGE = {
        working: ["Mengerjakan", "bg-emerald-50 border-emerald-200 text-emerald-700"],
        lost: ["Terputus", "bg-amber-50 border-amber-200 text-amber-800"],
        done: ["Selesai", "bg-blue-50 border-blue-200 text-blue-700"],
        todo: ["Belum mulai", "bg-slate-100 border-slate-200 text-slate-600"]
    };

    function vioBadge(n, auto) {
        if (n === null || n === undefined) return '<span class="text-xs text-slate-400">-</span>';
        var cls = n === 0 ? "bg-slate-100 border-slate-200 text-slate-600" : (n > 3 || auto) ? "bg-rose-50 border-rose-200 text-rose-700" : "bg-amber-50 border-amber-200 text-amber-800";
        return '<span class="px-2 py-0.5 rounded-md border text-xs font-bold ' + cls + '">' + n + "</span>" +
            (auto ? '<span class="block text-[10px] font-bold text-rose-700 mt-1">Auto-kumpul</span>' : "");
    }

    function rowHtml(r, i, now, admin) {
        var b = BADGE[r.st], prog = "-", info = "-";
        if (r.st === "working" || r.st === "lost") {
            var pct = r.total ? Math.round(r.ans * 100 / r.total) : 0;
            prog = '<div class="min-w-[110px]"><div class="flex items-center justify-between text-[11px] font-bold text-slate-700 mb-1"><span>' + r.ans + " / " + r.total +
                '</span><span class="text-slate-400">' + pct + '%</span></div><div class="h-1.5 rounded-full bg-slate-100 overflow-hidden"><div class="h-full rounded-full ' +
                (r.st === "working" ? "bg-emerald-500" : "bg-amber-400") + '" style="width:' + pct + '%"></div></div></div>';
            if (r.st === "working") {
                var left = r.endAt ? r.endAt - now : 0;
                info = r.endAt ? (left > 0 ? "Sisa " + Math.ceil(left / 60000) + " menit" : "Waktu habis") : "-";
            } else {
                info = "Terakhir aktif " + ago(r.age);
            }
        } else if (r.st === "done") {
            info = [scope === "p" ? "" : "Nilai " + esc(r.score), r.fin ? esc(formatDateTimeId(r.fin)) : ""].filter(Boolean).join(" • ") || "-";
        }
        var vio = (r.st === "working" || r.st === "lost") ? vioBadge(r.vio, false) : (r.st === "done" ? vioBadge(r.vio, r.auto) : '<span class="text-xs text-slate-400">-</span>');
        return '<tr class="hover:bg-slate-50/80 transition">' +
            '<td data-k="no" class="py-3 px-3.5 text-xs font-semibold text-slate-400">' + (i + 1) + "</td>" +
            '<td data-k="nisn" class="py-3 px-3.5 font-mono text-xs font-bold text-blue-800">' + esc(r.nisn) + "</td>" +
            '<td data-k="nama" class="py-3 px-3.5 font-semibold text-slate-800">' + esc(r.name || "-") + "</td>" +
            '<td data-k="rombel" class="py-3 px-3.5"><span class="px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-xs font-bold text-slate-700">' + esc(r.cls || "-") + "</span></td>" +
            (admin ? '<td data-k="mapel" class="py-3 px-3.5 text-xs font-semibold text-indigo-800">' + esc(r.subject) + "</td>" : "") +
            '<td data-k="status" class="py-3 px-3.5"><span class="px-2.5 py-0.5 rounded-md border text-xs font-bold ' + b[1] + '">' + b[0] + "</span></td>" +
            '<td data-k="progres" class="py-3 px-3.5">' + prog + "</td>" +
            '<td data-k="info" class="py-3 px-3.5 text-xs text-slate-600 whitespace-nowrap">' + info + "</td>" +
            '<td data-k="langgar" class="py-3 px-3.5">' + vio + "</td></tr>";
    }

    function draw(force) {
        var b = boxEl();
        if (!b) return;
        var admin = scope !== "t", f = F[scope];

        if (scope === "t" && !activeTeacher) { b.innerHTML = '<p class="text-xs text-slate-400 p-4">Akun guru tidak aktif.</p>'; return; }
        if (!snap) { b.innerHTML = '<div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 text-center text-sm text-slate-500">Memuat data pengerjaan…</div>'; return; }

        var c = compute(snap);
        var rombels = Array.from(new Set(c.rows.map(function (r) { return r.cls; }).filter(Boolean))).sort();
        if (f.rombel !== "ALL" && rombels.indexOf(f.rombel) < 0) f.rombel = "ALL";
        var byRombel = c.rows.filter(function (r) { return f.rombel === "ALL" || r.cls === f.rombel; });
        var cnt = { working: 0, lost: 0, todo: 0, done: 0 };
        byRombel.forEach(function (r) { cnt[r.st]++; });
        var shown = byRombel.filter(function (r) { return f.status === "ALL" || r.st === f.status; });

        var key = JSON.stringify([shown, cnt, f, err, c.single]);
        if (!force && key === sig) { setUpdated(); return; }
        sig = key;

        var selCls = "px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 text-xs font-semibold text-slate-800 outline-none focus:border-blue-600";
        var card = function (label, val, cls) {
            return '<div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4"><span class="block text-[11px] font-bold uppercase tracking-wider text-slate-400">' + label +
                '</span><span class="font-heading text-2xl font-extrabold ' + cls + ' mt-1 block">' + val + "</span></div>";
        };
        var chip = function (st, label, n) {
            var on = f.status === st;
            return '<button type="button" onclick="Monitor.setFilter(\'status\',\'' + st + '\')" class="px-3 py-1.5 rounded-lg border text-xs font-bold transition ' +
                (on ? "bg-blue-700 border-blue-700 text-white" : "bg-white border-slate-300 text-slate-700 hover:bg-slate-50") + '">' + label +
                (n === null ? "" : ' <span class="' + (on ? "text-blue-100" : "text-slate-400") + '">' + n + "</span>") + "</button>";
        };

        var subjOpts = "";
        if (admin) {
            subjOpts = '<select onchange="Monitor.setFilter(\'subject\',this.value)" class="' + selCls + '" title="Mapel"><option value="ALL"' + (f.subject === "ALL" ? " selected" : "") + ">Semua mapel</option>" +
                teachers.map(function (t) { return '<option value="' + esc(t.id) + '"' + (f.subject === t.id ? " selected" : "") + ">" + esc(normalizeSubjectName(t.subject)) + " - " + esc(t.name) + "</option>"; }).join("") + "</select>";
        }
        var rombelOpts = '<select onchange="Monitor.setFilter(\'rombel\',this.value)" class="' + selCls + '" title="Rombel"><option value="ALL"' + (f.rombel === "ALL" ? " selected" : "") + ">Semua rombel</option>" +
            rombels.map(function (r) { return '<option value="' + esc(encodeURIComponent(r)) + '"' + (f.rombel === r ? " selected" : "") + ">" + esc(r) + "</option>"; }).join("") + "</select>";

        var body = shown.length === 0
            ? '<tr><td colspan="' + (admin ? 9 : 8) + '" class="py-10 px-4 text-center text-xs text-slate-400">' +
              (c.rows.length === 0 ? (admin && !c.single ? "Belum ada siswa yang memulai ujian. Pilih satu mapel untuk melihat juga siswa yang belum mulai." : "Belum ada data pengerjaan.") : "Tidak ada siswa untuk filter ini.") + "</td></tr>"
            : shown.map(function (r, i) { return rowHtml(r, i, c.now, admin); }).join("");

        var errBox = err ? '<div class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-800">Tidak dapat mengambil data langsung dari database (' + esc(err) + "). Menampilkan data yang tersedia di browser ini; pembaruan akan dicoba lagi otomatis.</div>" : "";

        b.innerHTML = '<div class="space-y-5">' + errBox +
            '<div class="mon-kartu grid grid-cols-2 sm:grid-cols-4 gap-3">' +
            card("Sedang Mengerjakan", cnt.working, "text-emerald-700") + card("Terputus", cnt.lost, "text-amber-700") +
            card("Selesai", cnt.done, "text-blue-700") + card("Belum Mulai", c.single ? cnt.todo : "-", "text-slate-700") + "</div>" +
            '<div class="bg-white rounded-2xl border border-slate-200 shadow-sm px-4 py-3 flex flex-wrap items-center justify-between gap-3">' +
            '<div class="flex flex-wrap items-center gap-2"><span class="text-xs font-bold uppercase tracking-wider text-slate-500">Filter:</span>' + subjOpts + rombelOpts + "</div>" +
            '<div class="flex flex-wrap items-center gap-2"><span id="monUpdated" class="text-[11px] text-slate-500"></span>' +
            '<button type="button" onclick="Monitor.refresh()" class="px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition">Segarkan</button></div></div>' +
            '<div class="flex flex-wrap items-center gap-2">' + chip("ALL", "Semua", byRombel.length) + chip("working", "Mengerjakan", cnt.working) + chip("lost", "Terputus", cnt.lost) +
            (c.single ? chip("todo", "Belum mulai", cnt.todo) : "") + chip("done", "Selesai", cnt.done) + "</div>" +
            '<div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"><div class="overflow-x-auto"><table class="mon-tabel w-full text-left border-collapse">' +
            '<thead class="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500"><tr>' +
            '<th class="py-3 px-3.5 w-10">No</th><th class="py-3 px-3.5">NISN</th><th class="py-3 px-3.5">Nama</th><th class="py-3 px-3.5">Rombel</th>' +
            (admin ? '<th class="py-3 px-3.5">Mapel</th>' : "") +
            '<th class="py-3 px-3.5">Status</th><th class="py-3 px-3.5">Progres Jawaban</th><th class="py-3 px-3.5">Keterangan</th><th class="py-3 px-3.5">Pelanggaran</th></tr></thead>' +
            '<tbody class="divide-y divide-slate-100 text-xs sm:text-sm">' + body + "</tbody></table></div></div>" +
            '<p class="text-[11px] text-slate-500">Data diperbarui otomatis tiap ' + (POLL_MS / 1000) + ' detik. "Terputus" berarti tidak ada sinyal dari perangkat siswa lebih dari ' + (ALIVE_MS / 1000) +
            ' detik (internet putus, perangkat mati, atau browser ditutup); siswa bisa melanjutkan dengan login ulang di perangkat yang sama. "Belum mulai" dihitung dari data siswa dan rombel yang diizinkan untuk mapel tersebut.</p></div>';
        setUpdated();
    }

    function setUpdated() {
        var e = $("monUpdated");
        if (e && updated) e.textContent = "Diperbarui " + new Date(updated).toLocaleTimeString("id-ID");
    }

    /* ---------- Siklus ---------- */
    async function refresh() {
        if (busy || !scope) return;
        busy = true;
        var sc = scope;
        try {
            var r = await load();
            if (sc !== scope) return;
            snap = r;
            err = "";
        } catch (e) {
            if (sc !== scope) return;
            err = String((e && e.message) || e);
            if (!snap) snap = { live: [], now: Date.now(), results: null };
        } finally {
            busy = false;
        }
        updated = Date.now();
        draw(false);
    }

    function show(sc) {
        scope = sc;
        snap = null;
        err = "";
        sig = "";
        draw(true);
        refresh();
        clearInterval(timer);
        timer = setInterval(function () {
            var b = boxEl();
            if (!b || b.classList.contains("hidden")) { hide(); return; }
            if (!document.hidden) refresh();
        }, POLL_MS);
    }

    function hide() {
        clearInterval(timer);
        timer = null;
        scope = null;
    }

    function setFilter(key, val) {
        if (!scope) return;
        F[scope][key] = decodeURIComponent(val);
        if (key === "subject") {
            F[scope].rombel = "ALL";
            snap = null;
            draw(true);
            refresh();
            return;
        }
        draw(true);
    }

    document.addEventListener("visibilitychange", function () { if (!document.hidden && scope) refresh(); });

    return { show: show, hide: hide, refresh: refresh, setFilter: setFilter };
})();

/* ---------- Tab Monitor pada menu guru & admin + ingat tab terakhir ---------- */
(function () {
    "use strict";
    var $ = function (id) { return document.getElementById(id); };

    var baseT = window.switchTeacherTab;
    window.switchTeacherTab = function (tab) {
        var mb = $("teacherTabBtn-monitor"), mp = $("teacherPanel-monitor");
        if (tab === "monitor") {
            activeTeacherTab = "monitor";
            ["bank", "results", "grades"].forEach(function (t) {
                var b = $("teacherTabBtn-" + t), p = $("teacherPanel-" + t);
                if (b) b.className = "nav-item";
                if (p) p.classList.add("hidden");
            });
            if (mb) mb.className = "nav-item active";
            if (mp) mp.classList.remove("hidden");
            Monitor.show("t");
        } else {
            if (mb) mb.className = "nav-item";
            if (mp) mp.classList.add("hidden");
            Monitor.hide();
            baseT(tab);
        }
        StaffSession.setTab(tab);
    };

    var baseA = window.switchAdminTab;
    window.switchAdminTab = function (tab) {
        var mb = $("adminTabBtn-monitor"), mp = $("adminPanel-monitor");
        if (tab === "monitor") {
            ["teachers", "students", "rombels", "proctors", "docs", "cards", "questions", "results", "settings", "backup"].forEach(function (t) {
                var b = $("adminTabBtn-" + t), p = $("adminPanel-" + t);
                if (b) b.className = "nav-item";
                if (p) p.classList.add("hidden");
            });
            if (mb) mb.className = "nav-item active";
            if (mp) mp.classList.remove("hidden");
            Monitor.show("a");
        } else {
            if (mb) mb.className = "nav-item";
            if (mp) mp.classList.add("hidden");
            Monitor.hide();
            baseA(tab);
        }
        StaffSession.setTab(tab);
    };
})();

/* Aturan pengerjaan: tampil setelah siswa memastikan datanya benar, sebelum layar penuh & ujian dimulai */
(function () {
    "use strict";
    var $ = function (id) { return document.getElementById(id); };
    var modal = $("examRulesModal"), chk = $("examRulesAgree"), go = $("examRulesGo"), back = $("examRulesBack");
    if (!modal || !chk || !go || !back) return;

    function close() { modal.classList.add("hidden"); modal.classList.remove("flex"); }
    window.openExamRulesModal = function () {
        chk.checked = false; go.disabled = true;
        var b = modal.querySelector(".rules-body"); if (b) b.scrollTop = 0;
        modal.classList.remove("hidden"); modal.classList.add("flex");
        setTimeout(function () { try { chk.focus(); } catch (e) {} }, 60);
    };
    chk.addEventListener("change", function () { go.disabled = !chk.checked; });
    back.addEventListener("click", close);
    go.addEventListener("click", function () {
        if (!chk.checked) return;
        close();
        launchVerifiedExam(); /* dipanggil langsung dari klik agar layar penuh diizinkan browser */
    });
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !modal.classList.contains("hidden")) close();
    });
})();

/* Menu admin di HP: tanda bisa digeser (pudar di tepi) + menu aktif otomatis ke tengah */
(function () {
    "use strict";
    var view = document.getElementById("viewAdmin");
    if (!view) return;
    var navs = view.querySelectorAll(".side-nav");
    function fade(n) {
        var max = n.scrollWidth - n.clientWidth, f = "none";
        if (max > 4) {
            var l = n.scrollLeft > 4, r = n.scrollLeft < max - 4;
            f = l && r ? "lr" : r ? "r" : l ? "l" : "none";
        }
        n.setAttribute("data-fade", f);
    }
    function center(n) {
        var a = n.querySelector(".nav-item.active");
        if (!a || n.scrollWidth <= n.clientWidth) return;
        var nr = n.getBoundingClientRect(), ar = a.getBoundingClientRect();
        n.scrollBy({ left: ar.left - nr.left - (nr.width - ar.width) / 2, behavior: "smooth" });
    }
    Array.prototype.forEach.call(navs, function (n) {
        n.addEventListener("scroll", function () { fade(n); }, { passive: true });
        n.addEventListener("click", function () { setTimeout(function () { center(n); fade(n); }, 30); });
    });
    function refresh() { Array.prototype.forEach.call(navs, function (n) { fade(n); center(n); }); }
    window.addEventListener("resize", function () { Array.prototype.forEach.call(navs, fade); });
    if (window.MutationObserver) {
        new MutationObserver(function () { if (!view.classList.contains("hidden")) setTimeout(refresh, 60); })
            .observe(view, { attributes: true, attributeFilter: ["class"] });
    }
})();

/* =========================================================================
   PROKTOR RUANG: login, PIN buka-kunci siswa berganti tiap 5 menit, manajemen akun (admin)
   ========================================================================= */
(function () {
    "use strict";
    var $ = function (id) { return document.getElementById(id); };
    var current = null, ticker = null;

    /* Data ruang dari server: PIN sudah dihitung server, jadi kunci pembuat PIN tidak pernah dikirim. */
    var ruang = null, habis = 0, muat = null;
    async function load() {
        var h = await sbRpc("matabe_ruang", { p_lengkap: true });
        terima(h);
        teachers = (h.guru || []).map(function (t) { return Object.assign({ allowedRombels: [] }, t); });
        registeredStudents = h.siswa || [];
        questions = []; examResults = [];
    }
    function terima(h) { ruang = h; current = h.proktor; habis = Date.now() + Number(h.sisa); }
    async function segarkan() {
        var h = await sbRpc("matabe_ruang", { p_lengkap: false });
        terima(h);
        return h;
    }
    /* ---------- Portal proktor ---------- */
    function tick() {
        if (!current) return;
        var pe = $("proktorLivePin"), ce = $("proktorPinCountdown");
        if (!pe) return;
        var left = Math.max(0, Math.ceil((habis - Date.now()) / 1000));
        pe.textContent = left > 0 ? ruang.pin : "······";
        if (left <= 0 && !muat) muat = segarkan().catch(function () {}).then(function () { setTimeout(function () { muat = null; }, 1500); });
        var m = Math.floor(left / 60), s = left % 60;
        ce.textContent = (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
    }
    window.enterProktorPortal = function (p) {
        current = p;
        activeTeacher = null;
        var info = $("proktorHeaderInfo");
        if (info) info.textContent = [p.name, p.room, "kelas " + ((p.rombels || []).join(", ") || "-")].filter(Boolean).join(", ");
        showView("viewProktor");
        if (window.StaffSession) StaffSession.save({ tab: "monitor" });
        clearInterval(ticker);
        tick();
        ticker = setInterval(tick, 1000);
        Monitor.show("p");
    };
    var baseLogout = window.logoutStaffPortal;
    window.logoutStaffPortal = function () {
        clearInterval(ticker); ticker = null; current = null;
        baseLogout();
    };

    /* ---------- Admin: kelola proktor ---------- */
    var editId = null;
    function persist() { safeStorageSet(STORAGE_KEYS.PROCTORS, JSON.stringify(proctors)); }
    function uid() {
        var a = new Uint8Array(8); crypto.getRandomValues(a);
        return Array.prototype.map.call(a, function (x) { return ("0" + x.toString(16)).slice(-2); }).join("");
    }
    function render() {
        var box = $("adminPanel-proctors");
        if (!box) return;
        var e = proctors.find(function (p) { return p.id === editId; }) || { name: "", room: "", rombels: [] };
        var chosen = (e.rombels || []).map(normalizeRombelValue);
        var chips = getKnownRombels().map(function (r) {
            return '<label class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer">' +
                '<input type="checkbox" class="pxRombel" value="' + escapeHtml(r) + '"' + (chosen.indexOf(r) >= 0 ? " checked" : "") + "> " + escapeHtml(r) + "</label>";
        }).join("") || '<span class="text-xs text-slate-400">Belum ada rombel. Buat di tab Rombel.</span>';
        var inp = "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm focus:bg-white focus:border-blue-600 outline-none";
        var lbl = "block text-xs font-semibold text-slate-600 mb-1";
        var rows = proctors.map(function (p) {
            return '<tr class="hover:bg-slate-50/80"><td class="py-3 px-3.5 font-semibold text-slate-800">' + escapeHtml(p.name) + '</td>' +
                '<td class="py-3 px-3.5 text-xs text-slate-600">' + escapeHtml(p.room || "-") + '</td>' +
                '<td class="py-3 px-3.5 text-xs text-slate-700">' + escapeHtml((p.rombels || []).join(", ") || "-") + '</td>' +
                '<td class="py-3 px-3.5 text-xs">' + Akun.cell("proktor", p.id) + '</td>' +
                '<td class="py-3 px-3.5 whitespace-nowrap"><button type="button" onclick="Akun.open(\'proktor\', \'' + p.id + '\')" class="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-xs font-semibold text-blue-700">Akun</button> <button type="button" onclick="PxAdmin.edit(\'' + p.id + '\')" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700">Ubah</button> ' +
                '<button type="button" onclick="PxAdmin.del(\'' + p.id + '\')" class="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-xs font-semibold text-rose-700">Hapus</button></td></tr>';
        }).join("") || '<tr><td colspan="5" class="py-8 text-center text-xs text-slate-400">Belum ada akun proktor.</td></tr>';
        box.innerHTML = '<div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">' +
            '<div class="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-5"><h2 class="font-heading text-base font-bold text-slate-900 mb-1">' + (editId ? "Ubah Akun Proktor" : "Tambah Akun Proktor") + '</h2>' +
            '<p class="text-xs text-slate-500 mb-4">Proktor memantau ujian di rombel yang ditugaskan, dan memegang PIN buka-kunci siswa yang berganti tiap 5 menit.</p>' +
            '<form onsubmit="PxAdmin.save(event)" class="space-y-3">' +
            '<div><label class="' + lbl + '">Nama Proktor</label><input id="pxName" required class="' + inp + '" value="' + escapeHtml(e.name) + '"></div>' +
            '<div><label class="' + lbl + '">Ruang (opsional)</label><input id="pxRoom" class="' + inp + '" placeholder="mis. Ruang 1" value="' + escapeHtml(e.room || "") + '"></div>' +
            '<div><label class="' + lbl + '">Rombel yang diawasi</label><div class="flex flex-wrap gap-1.5">' + chips + '</div></div>' +
            '<div class="flex gap-2 pt-1"><button type="submit" class="px-5 py-2 rounded-xl text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800">' + (editId ? "Simpan" : "Tambah") + '</button>' +
            (editId ? '<button type="button" onclick="PxAdmin.cancel()" class="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200">Batal</button>' : "") + '</div></form></div>' +
            '<div class="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"><div class="overflow-x-auto"><table class="w-full text-left border-collapse">' +
            '<thead class="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500"><tr><th class="py-3 px-3.5">Nama</th><th class="py-3 px-3.5">Ruang</th><th class="py-3 px-3.5">Rombel</th><th class="py-3 px-3.5">Akun login</th><th class="py-3 px-3.5">Aksi</th></tr></thead>' +
            '<tbody class="divide-y divide-slate-100">' + rows + '</tbody></table></div>' +
            '<p class="text-[11px] text-slate-500 p-4 border-t border-slate-100">PIN buka-kunci siswa tidak ditampilkan di sini; hanya terlihat di Portal Proktor dan otomatis berganti tiap 5 menit. Nama pengguna dan kata sandi proktor diatur lewat tombol Akun.</p></div></div>';
    }
    window.renderAdminProctors = render;
    window.PxAdmin = {
        edit: function (id) { editId = id; render(); },
        cancel: function () { editId = null; render(); },
        del: function (id) {
            var p = proctors.find(function (x) { return x.id === id; });
            if (!p || !confirm("Hapus akun proktor " + p.name + "?")) return;
            Akun.remove("proktor", id);
            proctors = proctors.filter(function (x) { return x.id !== id; });
            persist(); if (editId === id) editId = null; render();
        },
        save: function (ev) {
            ev.preventDefault();
            var name = $("pxName").value.trim(), room = $("pxRoom").value.trim();
            var rombels = Array.prototype.map.call(document.querySelectorAll(".pxRombel:checked"), function (c) { return c.value; });
            if (!name) { openDialog({ title: "Data Belum Lengkap", message: "Nama wajib diisi." }); return; }
            var ex = proctors.find(function (p) { return p.id === editId; });
            if (ex) { ex.name = name; ex.room = room; ex.rombels = rombels; }
            else { ex = { id: "px" + uid(), name: name, room: room, rombels: rombels, secret: uid() + uid() }; proctors.push(ex); }
            var baru = !editId;
            editId = null; persist(); render();
            if (baru) Akun.open("proktor", ex.id);
        }
    };

    window.Proktor = {
        current: function () { return current; },
        data: function () { return current; },
        load: load,
        refresh: segarkan,
        count: function () { return proctors.length; }
    };
})();

/* =========================================================================
   ADMINISTRASI UJIAN (admin): kop surat & logo, SK/susunan panitia, ruang & jadwal,
   SOP ujian, daftar hadir, berita acara. Semua tersimpan & tersinkron (app_settings).
   ========================================================================= */
(function () {
    "use strict";
    var KEY = STORAGE_KEYS.ADMDOCS;
    var $ = function (id) { return document.getElementById(id); };
    var e = function (x) { return escapeHtml(String(x === undefined || x === null ? "" : x)); };
    var D = null, sub = "kop", timer = null;

    var SOP_DEF = {
        peserta: "Peserta hadir 15 menit sebelum ujian dimulai dan duduk sesuai ruang & nomor yang ditentukan.\nPeserta membawa kartu peserta dan perangkat yang sudah diisi daya penuh.\nPeserta login dengan NISN dan token yang diberikan proktor/pengawas; token tidak boleh dibagikan.\nSelama ujian layar harus tetap penuh; dilarang membuka tab/aplikasi lain, menekan tombol Esc, atau berpindah layar.\nPelanggaran lebih dari 3 kali menyebabkan ujian dihentikan dan hanya dapat dilanjutkan dengan PIN proktor; jumlah pelanggaran tidak dihapus.\nJika ujian dihentikan, peserta mengangkat tangan dan menunggu proktor memasukkan PIN buka-kunci.\nDilarang bekerja sama, menyontek, atau memotret/menyalin soal.\nPeserta menekan tombol Kumpulkan setelah selesai dan menunggu izin pengawas sebelum meninggalkan ruang.",
        pengawas: "Pengawas/proktor tiba 30 menit sebelum ujian, memeriksa perangkat dan kehadiran peserta.\nPengawas membagikan token ujian pada saat ujian dimulai, bukan sebelumnya.\nPengawas memantau layar Monitor Pengerjaan dan mencatat peserta yang bermasalah.\nPIN buka-kunci hanya dimasukkan oleh proktor setelah memastikan penyebab layar terkunci; PIN tidak diberitahukan kepada peserta.\nPengawas mengisi daftar hadir dan berita acara pelaksanaan ujian.\nPengawas tidak membantu menjawab soal atau meninggalkan ruang tanpa digantikan.",
        teknis: "Cek koneksi internet dan perangkat sebelum ujian; sediakan perangkat cadangan.\nJika koneksi putus, peserta login ulang di perangkat yang sama; jawaban sebelumnya tetap tersimpan.\nJika perangkat rusak, proktor memindahkan peserta ke perangkat cadangan dan mencatat di berita acara.\nPerpanjangan waktu hanya atas persetujuan ketua panitia dan dicatat di berita acara.\nSetelah ujian, proktor memastikan seluruh peserta berstatus Selesai di Monitor Pengerjaan sebelum ruang ditutup."
    };
    var PANITIA_DEF = [
        ["Penanggung Jawab", "Menjamin kelancaran dan keamanan pelaksanaan ujian"],
        ["Ketua", "Mengoordinasikan seluruh kegiatan ujian"],
        ["Sekretaris", "Administrasi, surat-menyurat, berita acara"],
        ["Bendahara", "Pengelolaan anggaran ujian"],
        ["Seksi Soal & Penilaian", "Penyusunan bank soal, kunci, dan pengolahan nilai"],
        ["Seksi Teknis / Proktor", "Server, jaringan, akun peserta, dan perangkat"],
        ["Seksi Pengawas Ruang", "Jadwal dan pelaksanaan pengawasan ruang"],
        ["Seksi Keamanan & Ketertiban", "Keamanan lingkungan ujian"],
        ["Seksi Konsumsi & Perlengkapan", "Konsumsi dan perlengkapan ujian"]
    ];

    function defaults() {
        return {
            kop: { l1: "PEMERINTAH KABUPATEN", l2: "DINAS PENDIDIKAN DAN KEBUDAYAAN", l3: (examConfig.schoolName || "").toUpperCase(),
                   alamat: "", kontak: "", npsn: "", logoL: "", logoR: "", kota: "", kepsek: "", nipKepsek: "" },
            ujian: { nama: examConfig.title || "", tahun: "", semester: "Ganjil", mulai: "", selesai: "" },
            sk: { nomor: "", tanggal: "", tentang: "Panitia Pelaksana Ujian", menimbang: "", mengingat: "", ketua: "", nipKetua: "" },
            panitia: PANITIA_DEF.map(function (r) { return { jabatan: r[0], nama: "", tugas: r[1] }; }),
            ruang: [], jadwal: [], sop: SOP_DEF, hadir: { rombel: "", ruang: "", mapel: "", tanggal: "", waktu: "", pengawas: "", nipPengawas: "" }
        };
    }
    function load() {
        var base = defaults(), saved = {};
        try { saved = JSON.parse(safeStorageGet(KEY) || "{}") || {}; } catch (x) { saved = {}; }
        Object.keys(base).forEach(function (k) {
            if (Array.isArray(base[k])) base[k] = Array.isArray(saved[k]) ? saved[k] : base[k];
            else if (typeof base[k] === "object") base[k] = Object.assign({}, base[k], saved[k] || {});
        });
        D = base;
    }
    function save() { clearTimeout(timer); timer = setTimeout(function () { safeStorageSet(KEY, JSON.stringify(D)); }, 400); }
    function setPath(p, v) {
        var a = p.split("."), o = D;
        for (var i = 0; i < a.length - 1; i++) o = o[a[i]];
        o[a[a.length - 1]] = v;
    }
    function tgl(d) {
        if (!d) return "...............";
        var x = new Date(d + "T00:00:00");
        return isNaN(x) ? d : x.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    }
    function hari(d) { var x = new Date(d + "T00:00:00"); return isNaN(x) ? "" : x.toLocaleDateString("id-ID", { weekday: "long" }); }
    function names() {
        var s = {};
        teachers.forEach(function (t) { if (t.name) s[t.name] = 1; });
        proctors.forEach(function (t) { if (t.name) s[t.name] = 1; });
        return Object.keys(s);
    }

    /* ---------- komponen form ---------- */
    var IN = "w-full px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 text-sm focus:bg-white focus:border-blue-600 outline-none";
    var LB = "block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1";
    function field(p, label, type, extra) {
        var v = p.split(".").reduce(function (o, k) { return o ? o[k] : ""; }, D);
        return '<div><label class="' + LB + '">' + label + '</label><input type="' + (type || "text") + '" data-p="' + p + '" value="' + e(v) + '" class="' + IN + '" ' + (extra || "") + "></div>";
    }
    function area(p, label, rows) {
        var v = p.split(".").reduce(function (o, k) { return o ? o[k] : ""; }, D);
        return '<div><label class="' + LB + '">' + label + '</label><textarea data-p="' + p + '" rows="' + (rows || 4) + '" class="' + IN + '">' + e(v) + "</textarea></div>";
    }
    var card = function (inner) { return '<div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">' + inner + "</div>"; };
    var btn = function (label, act, cls) { return '<button type="button" data-act="' + act + '" class="px-4 py-2 rounded-xl text-xs font-semibold ' + (cls || "bg-slate-100 hover:bg-slate-200 text-slate-700") + '">' + label + "</button>"; };
    var primary = "bg-blue-700 hover:bg-blue-800 text-white";

    /* ---------- kop surat ---------- */
    function kopHtml() {
        var k = D.kop;
        var img = function (s) { return s ? '<img src="' + s + '" style="height:78px;max-width:90px;object-fit:contain">' : '<div style="width:78px"></div>'; };
        return '<table style="width:100%;border-collapse:collapse;border-bottom:3px double #000;padding-bottom:6px;margin-bottom:12px"><tr>' +
            '<td style="width:95px;text-align:left;vertical-align:middle">' + img(k.logoL) + "</td>" +
            '<td style="text-align:center;vertical-align:middle;line-height:1.3">' +
            (k.l1 ? '<div style="font-size:13pt">' + e(k.l1) + "</div>" : "") + (k.l2 ? '<div style="font-size:13pt">' + e(k.l2) + "</div>" : "") +
            '<div style="font-size:16pt;font-weight:bold">' + e(k.l3) + "</div>" +
            (k.alamat ? '<div style="font-size:9.5pt">' + e(k.alamat) + "</div>" : "") +
            (k.kontak || k.npsn ? '<div style="font-size:9.5pt">' + e([k.npsn ? "NPSN: " + k.npsn : "", k.kontak].filter(Boolean).join(" | ")) + "</div>" : "") +
            '</td><td style="width:95px;text-align:right;vertical-align:middle">' + img(k.logoR) + "</td></tr></table>";
    }
    function ttd(jabatan, nama, nip, kotaTgl) {
        return '<div style="float:right;width:260px;text-align:left;margin-top:24px;page-break-inside:avoid">' +
            (kotaTgl !== false ? "<div>" + e(D.kop.kota || "...............") + ", " + tgl(D.sk.tanggal) + "</div>" : "") +
            "<div>" + e(jabatan) + ",</div><div style=\"height:70px\"></div><div style=\"font-weight:bold;text-decoration:underline\">" + e(nama || "...............................") + "</div>" +
            (nip !== undefined ? "<div>NIP. " + e(nip || "...............") + "</div>" : "") + "</div><div style=\"clear:both\"></div>";
    }
    function printDoc(title, body, landscape) {
        var f = document.createElement("iframe");
        f.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0";
        document.body.appendChild(f);
        var d = f.contentWindow.document;
        d.open();
        d.write('<!doctype html><html><head><meta charset="utf-8"><title>' + e(title) + "</title><style>@page{size:A4 " + (landscape ? "landscape" : "portrait") + ";margin:15mm}" +
            "body{font-family:'Times New Roman',serif;font-size:12pt;color:#000}table.t{width:100%;border-collapse:collapse}table.t th,table.t td{border:1px solid #000;padding:4px 6px;font-size:11pt;vertical-align:top}" +
            "table.t th{background:#eee}h2{text-align:center;margin:6px 0 2px;font-size:14pt;text-transform:uppercase}ol li{margin-bottom:4px;text-align:justify}</style></head><body>" +
            kopHtml() + body + "</body></html>");
        d.close();
        setTimeout(function () { try { f.contentWindow.focus(); f.contentWindow.print(); } catch (x) { alert("Gagal membuka dialog cetak."); } setTimeout(function () { f.remove(); }, 60000); }, 400);
    }

    /* ---------- sub-menu ---------- */
    var SUBS = [["kop", "Kop Surat & Identitas"], ["sk", "SK & Panitia"], ["jadwal", "Ruang & Jadwal"], ["sop", "SOP Ujian"], ["hadir", "Daftar Hadir"], ["ba", "Berita Acara"]];

    function vKop() {
        return card('<h3 class="font-heading font-bold text-slate-900">Kop Surat, Logo & Identitas</h3>' +
            '<div class="grid sm:grid-cols-2 gap-4">' + field("kop.l1", "Baris 1 (mis. Pemerintah Kabupaten …)") + field("kop.l2", "Baris 2 (mis. Dinas Pendidikan …)") +
            field("kop.l3", "Nama Sekolah (baris 3, tebal)") + field("kop.npsn", "NPSN") +
            '<div class="sm:col-span-2">' + field("kop.alamat", "Alamat Sekolah") + "</div>" + field("kop.kontak", "Telepon / Email / Website") + field("kop.kota", "Kota / Tempat Penandatanganan") +
            field("kop.kepsek", "Nama Kepala Sekolah") + field("kop.nipKepsek", "NIP Kepala Sekolah") + "</div>" +
            '<div class="grid sm:grid-cols-2 gap-4"><div><label class="' + LB + '">Logo Kiri (Pemda / Dinas)</label>' + logoBox("logoL") + '</div><div><label class="' + LB + '">Logo Kanan (Sekolah, opsional)</label>' + logoBox("logoR") + "</div></div>" +
            '<h3 class="font-heading font-bold text-slate-900 pt-2 border-t border-slate-100">Identitas Ujian</h3>' +
            '<div class="grid sm:grid-cols-2 gap-4">' + field("ujian.nama", "Nama Ujian (mis. Penilaian Akhir Semester)") + field("ujian.tahun", "Tahun Pelajaran (mis. 2026/2027)") +
            '<div><label class="' + LB + '">Semester</label><select data-p="ujian.semester" class="' + IN + '"><option' + (D.ujian.semester === "Ganjil" ? " selected" : "") + '>Ganjil</option><option' + (D.ujian.semester === "Genap" ? " selected" : "") + ">Genap</option></select></div><div></div>" +
            field("ujian.mulai", "Tanggal Mulai", "date") + field("ujian.selesai", "Tanggal Selesai", "date") + "</div>" +
            '<div><span class="' + LB + '">Pratinjau Kop</span><div id="admKopPrev" class="border border-slate-200 rounded-xl p-3 bg-white overflow-x-auto">' + kopHtml() + "</div></div>");
    }
    function logoBox(k) {
        var s = D.kop[k];
        return '<div class="flex items-center gap-3"><div class="w-20 h-20 rounded-xl border border-dashed border-slate-300 flex items-center justify-center overflow-hidden bg-slate-50">' +
            (s ? '<img src="' + s + '" class="max-h-full max-w-full">' : '<span class="text-[10px] text-slate-400">Belum ada</span>') + "</div><div class=\"space-y-1.5\">" +
            '<input type="file" accept="image/*" data-logo="' + k + '" class="text-xs block">' + (s ? btn("Hapus logo", "rmlogo:" + k, "bg-rose-50 text-rose-700 hover:bg-rose-100") : "") + "</div></div>";
    }
    function vSk() {
        var rows = D.panitia.map(function (r, i) {
            return '<tr><td class="p-1"><input data-p="panitia.' + i + '.jabatan" value="' + e(r.jabatan) + '" class="' + IN + '"></td>' +
                '<td class="p-1"><input list="admNames" data-p="panitia.' + i + '.nama" value="' + e(r.nama) + '" class="' + IN + '" placeholder="Pilih / ketik nama"></td>' +
                '<td class="p-1"><input data-p="panitia.' + i + '.tugas" value="' + e(r.tugas) + '" class="' + IN + '"></td>' +
                '<td class="p-1">' + btn("✕", "delpan:" + i, "bg-rose-50 text-rose-700") + "</td></tr>";
        }).join("");
        return card('<h3 class="font-heading font-bold text-slate-900">SK Panitia & Susunan Panitia</h3>' +
            '<div class="grid sm:grid-cols-2 gap-4">' + field("sk.nomor", "Nomor SK") + field("sk.tanggal", "Tanggal SK", "date") + '<div class="sm:col-span-2">' + field("sk.tentang", "Tentang") + "</div>" +
            field("sk.ketua", "Penandatangan (Kepala Sekolah)") + field("sk.nipKetua", "NIP Penandatangan") + "</div>" +
            area("sk.menimbang", "MENIMBANG (satu poin per baris; kosongkan untuk isi bawaan)", 3) + area("sk.mengingat", "MENGINGAT (satu poin per baris; kosongkan untuk isi bawaan)", 3) +
            '<datalist id="admNames">' + names().map(function (n) { return '<option value="' + e(n) + '">'; }).join("") + "</datalist>" +
            '<div class="overflow-x-auto"><table class="w-full"><thead class="text-[11px] uppercase text-slate-500 text-left"><tr><th class="p-1">Jabatan</th><th class="p-1">Nama</th><th class="p-1">Tugas</th><th></th></tr></thead><tbody>' + rows + "</tbody></table></div>" +
            '<div class="flex flex-wrap gap-2">' + btn("+ Tambah Anggota", "addpan") + btn("Cetak SK Panitia", "printsk", primary) + btn("Cetak Susunan Saja", "printpan") + "</div>");
    }
    function vJadwal() {
        var rooms = D.ruang.map(function (r, i) {
            return '<tr><td class="p-1"><input data-p="ruang.' + i + '.nama" value="' + e(r.nama) + '" class="' + IN + '" placeholder="Ruang 1"></td>' +
                '<td class="p-1"><input type="number" data-p="ruang.' + i + '.kapasitas" value="' + e(r.kapasitas) + '" class="' + IN + '"></td>' +
                '<td class="p-1"><input data-p="ruang.' + i + '.rombel" value="' + e(r.rombel) + '" class="' + IN + '" placeholder="VII-A, VII-B"></td>' +
                '<td class="p-1">' + btn("✕", "delrg:" + i, "bg-rose-50 text-rose-700") + "</td></tr>";
        }).join("");
        var subj = Array.from(new Set(teachers.map(function (t) { return normalizeSubjectName(t.subject); })));
        var jad = D.jadwal.map(function (r, i) {
            return '<tr><td class="p-1"><input type="date" data-p="jadwal.' + i + '.tanggal" value="' + e(r.tanggal) + '" class="' + IN + '"></td>' +
                '<td class="p-1"><input data-p="jadwal.' + i + '.waktu" value="' + e(r.waktu) + '" class="' + IN + '" placeholder="07.30-09.00"></td>' +
                '<td class="p-1"><input list="admSubj" data-p="jadwal.' + i + '.mapel" value="' + e(r.mapel) + '" class="' + IN + '"></td>' +
                '<td class="p-1"><input data-p="jadwal.' + i + '.kelas" value="' + e(r.kelas) + '" class="' + IN + '" placeholder="VII"></td>' +
                '<td class="p-1"><input list="admRooms" data-p="jadwal.' + i + '.ruang" value="' + e(r.ruang) + '" class="' + IN + '"></td>' +
                '<td class="p-1"><input list="admNames" data-p="jadwal.' + i + '.pengawas" value="' + e(r.pengawas) + '" class="' + IN + '"></td>' +
                '<td class="p-1">' + btn("✕", "deljd:" + i, "bg-rose-50 text-rose-700") + "</td></tr>";
        }).join("");
        return card('<h3 class="font-heading font-bold text-slate-900">Ruang Ujian</h3>' +
            '<datalist id="admNames">' + names().map(function (n) { return '<option value="' + e(n) + '">'; }).join("") + "</datalist>" +
            '<datalist id="admSubj">' + subj.map(function (n) { return '<option value="' + e(n) + '">'; }).join("") + "</datalist>" +
            '<datalist id="admRooms">' + D.ruang.map(function (r) { return '<option value="' + e(r.nama) + '">'; }).join("") + "</datalist>" +
            '<div class="overflow-x-auto"><table class="w-full"><thead class="text-[11px] uppercase text-slate-500 text-left"><tr><th class="p-1">Nama Ruang</th><th class="p-1">Kapasitas</th><th class="p-1">Rombel</th><th></th></tr></thead><tbody>' + rooms + "</tbody></table></div>" +
            btn("+ Tambah Ruang", "addrg") +
            '<h3 class="font-heading font-bold text-slate-900 pt-3 border-t border-slate-100">Jadwal Ujian & Pengawas Ruang</h3>' +
            '<div class="overflow-x-auto"><table class="w-full min-w-[760px]"><thead class="text-[11px] uppercase text-slate-500 text-left"><tr><th class="p-1">Tanggal</th><th class="p-1">Waktu</th><th class="p-1">Mapel</th><th class="p-1">Kelas</th><th class="p-1">Ruang</th><th class="p-1">Pengawas</th><th></th></tr></thead><tbody>' + jad + "</tbody></table></div>" +
            '<div class="flex flex-wrap gap-2">' + btn("+ Tambah Jadwal", "addjd") + btn("Cetak Jadwal Ujian", "printjd", primary) + btn("Cetak Jadwal Pengawas", "printpw") + "</div>");
    }
    function vSop() {
        return card('<h3 class="font-heading font-bold text-slate-900">SOP Ujian</h3><p class="text-xs text-slate-500">Satu poin per baris. Isi bawaan bisa diubah sesuai kebijakan sekolah.</p>' +
            area("sop.peserta", "SOP Peserta", 8) + area("sop.pengawas", "SOP Pengawas / Proktor", 6) + area("sop.teknis", "SOP Teknis & Gangguan", 5) +
            '<div class="flex flex-wrap gap-2">' + btn("Pulihkan Isi Bawaan", "sopdef") + btn("Cetak SOP Ujian", "printsop", primary) + "</div>");
    }
    function vHadir() {
        var h = D.hadir;
        var rombels = getKnownRombels();
        return card('<h3 class="font-heading font-bold text-slate-900">Daftar Hadir Siswa</h3><p class="text-xs text-slate-500">Daftar siswa diambil dari Data Siswa. Cetak per rombel untuk ditandatangani peserta.</p>' +
            '<div class="grid sm:grid-cols-2 gap-4"><div><label class="' + LB + '">Rombel</label><select data-p="hadir.rombel" class="' + IN + '"><option value="">— pilih rombel —</option>' +
            rombels.map(function (r) { return '<option' + (h.rombel === r ? " selected" : "") + ">" + e(r) + "</option>"; }).join("") + "</select></div>" +
            field("hadir.ruang", "Ruang") + field("hadir.mapel", "Mata Pelajaran") + field("hadir.tanggal", "Tanggal", "date") + field("hadir.waktu", "Waktu (mis. 07.30-09.00)") +
            '<div><label class="' + LB + '">Pengawas</label><input list="admNames" data-p="hadir.pengawas" value="' + e(h.pengawas) + '" class="' + IN + '"><datalist id="admNames">' + names().map(function (n) { return '<option value="' + e(n) + '">'; }).join("") + "</datalist></div>" +
            field("hadir.nipPengawas", "NIP Pengawas") + "</div>" + btn("Cetak Daftar Hadir", "printhadir", primary));
    }
    function vBa() {
        return card('<h3 class="font-heading font-bold text-slate-900">Berita Acara Pelaksanaan Ujian</h3><p class="text-xs text-slate-500">Memakai data ruang, mapel, tanggal, dan pengawas dari tab Daftar Hadir. Jumlah peserta otomatis dari rombel terpilih; kolom hadir/tidak hadir dan catatan diisi tangan saat cetak.</p>' +
            btn("Cetak Berita Acara", "printba", primary));
    }

    /* ---------- cetak ---------- */
    function ujianLine() {
        var u = D.ujian;
        return e((u.nama || "Ujian").toUpperCase()) + (u.semester ? " SEMESTER " + e(u.semester.toUpperCase()) : "") + (u.tahun ? "<br>TAHUN PELAJARAN " + e(u.tahun) : "");
    }
    function lines(t) { return String(t || "").split("\n").map(function (x) { return x.trim(); }).filter(Boolean); }
    function olist(t) { return "<ol>" + lines(t).map(function (x) { return "<li>" + e(x) + "</li>"; }).join("") + "</ol>"; }
    function panTable() {
        return '<table class="t"><tr><th style="width:30px">No</th><th>Jabatan</th><th>Nama</th><th>Tugas</th></tr>' +
            D.panitia.map(function (r, i) { return "<tr><td>" + (i + 1) + "</td><td>" + e(r.jabatan) + "</td><td>" + e(r.nama) + "</td><td>" + e(r.tugas) + "</td></tr>"; }).join("") + "</table>";
    }
    function studentsOf(r) {
        return registeredStudents.filter(function (s) { return normalizeRombelValue(s.className) === normalizeRombelValue(r); })
            .sort(function (a, b) { return String(a.name).localeCompare(String(b.name)); });
    }
    var act = {
        printsk: function () {
            var s = D.sk, mt = lines(s.menimbang), mg = lines(s.mengingat);
            if (!mt.length) mt = ["bahwa untuk kelancaran pelaksanaan " + (D.ujian.nama || "ujian") + " perlu dibentuk panitia pelaksana;", "bahwa nama-nama yang tercantum dalam keputusan ini dipandang mampu dan memenuhi syarat untuk melaksanakan tugas tersebut."];
            if (!mg.length) mg = ["Undang-Undang Nomor 20 Tahun 2003 tentang Sistem Pendidikan Nasional;", "Peraturan Pemerintah Nomor 57 Tahun 2021 tentang Standar Nasional Pendidikan."];
            var lst = function (a, p) { return '<table style="width:100%"><tr><td style="width:110px;vertical-align:top;font-weight:bold">' + p + '</td><td style="width:14px;vertical-align:top">:</td><td><ol style="margin:0;padding-left:20px">' + a.map(function (x) { return "<li>" + e(x) + "</li>"; }).join("") + "</ol></td></tr></table>"; };
            printDoc("SK Panitia", '<div style="text-align:center"><div style="font-weight:bold">KEPUTUSAN KEPALA ' + e((D.kop.l3 || "SEKOLAH")) + '</div><div>Nomor: ' + e(s.nomor || "..............") + '</div><div style="font-weight:bold;margin-top:6px">TENTANG<br>' + e((s.tentang || "").toUpperCase()) + "<br>" + ujianLine() + '</div><div style="margin-top:6px;font-weight:bold">KEPALA ' + e(D.kop.l3) + "</div></div><br>" +
                lst(mt, "Menimbang") + "<br>" + lst(mg, "Mengingat") +
                '<p style="text-align:center;font-weight:bold;margin:10px 0 4px">MEMUTUSKAN</p><p><b>Menetapkan:</b></p>' +
                "<p><b>KESATU</b> : Menunjuk dan mengangkat nama-nama pada lampiran keputusan ini sebagai " + e(s.tentang) + " " + e(D.ujian.nama) + (D.ujian.tahun ? " Tahun Pelajaran " + e(D.ujian.tahun) : "") + ".</p>" +
                "<p><b>KEDUA</b> : Panitia bertugas melaksanakan kegiatan ujian sesuai tugas masing-masing dan melaporkan hasilnya kepada Kepala Sekolah.</p>" +
                "<p><b>KETIGA</b> : Segala biaya yang timbul akibat keputusan ini dibebankan pada anggaran yang sah.</p>" +
                "<p><b>KEEMPAT</b> : Keputusan ini berlaku sejak tanggal ditetapkan.</p>" +
                ttd("Kepala Sekolah", s.ketua || D.kop.kepsek, s.nipKetua || D.kop.nipKepsek) +
                '<div style="page-break-before:always"></div><div style="font-size:11pt">Lampiran Keputusan Kepala ' + e(D.kop.l3) + "<br>Nomor : " + e(s.nomor || "..............") + "<br>Tanggal : " + tgl(s.tanggal) + "</div><h2>SUSUNAN PANITIA</h2>" + panTable() +
                ttd("Kepala Sekolah", s.ketua || D.kop.kepsek, s.nipKetua || D.kop.nipKepsek));
        },
        printpan: function () { printDoc("Susunan Panitia", "<h2>SUSUNAN PANITIA<br>" + ujianLine() + "</h2><br>" + panTable() + ttd("Kepala Sekolah", D.sk.ketua || D.kop.kepsek, D.sk.nipKetua || D.kop.nipKepsek)); },
        printjd: function () {
            var rows = D.jadwal.slice().sort(function (a, b) { return String(a.tanggal).localeCompare(String(b.tanggal)) || String(a.waktu).localeCompare(String(b.waktu)); });
            printDoc("Jadwal Ujian", "<h2>JADWAL " + ujianLine() + '</h2><br><table class="t"><tr><th>No</th><th>Hari / Tanggal</th><th>Waktu</th><th>Mata Pelajaran</th><th>Kelas</th><th>Ruang</th></tr>' +
                rows.map(function (r, i) { return "<tr><td>" + (i + 1) + "</td><td>" + e(r.tanggal ? hari(r.tanggal) + ", " + tgl(r.tanggal) : "") + "</td><td>" + e(r.waktu) + "</td><td>" + e(r.mapel) + "</td><td>" + e(r.kelas) + "</td><td>" + e(r.ruang) + "</td></tr>"; }).join("") + "</table>" +
                ttd("Ketua Panitia", (D.panitia[1] || {}).nama, ""), true);
        },
        printpw: function () {
            var rows = D.jadwal.slice().sort(function (a, b) { return String(a.tanggal).localeCompare(String(b.tanggal)) || String(a.ruang).localeCompare(String(b.ruang)); });
            printDoc("Jadwal Pengawas", "<h2>JADWAL PENGAWAS RUANG<br>" + ujianLine() + '</h2><br><table class="t"><tr><th>No</th><th>Hari / Tanggal</th><th>Waktu</th><th>Ruang</th><th>Mata Pelajaran</th><th>Pengawas</th><th>Paraf</th></tr>' +
                rows.map(function (r, i) { return "<tr><td>" + (i + 1) + "</td><td>" + e(r.tanggal ? hari(r.tanggal) + ", " + tgl(r.tanggal) : "") + "</td><td>" + e(r.waktu) + "</td><td>" + e(r.ruang) + "</td><td>" + e(r.mapel) + "</td><td>" + e(r.pengawas) + '</td><td style="width:70px"></td></tr>'; }).join("") + "</table>" +
                ttd("Ketua Panitia", (D.panitia[1] || {}).nama, ""), true);
        },
        printsop: function () {
            printDoc("SOP Ujian", "<h2>STANDAR OPERASIONAL PROSEDUR (SOP)<br>" + ujianLine() + "</h2><h3>A. Peserta</h3>" + olist(D.sop.peserta) + "<h3>B. Pengawas / Proktor</h3>" + olist(D.sop.pengawas) + "<h3>C. Teknis & Gangguan</h3>" + olist(D.sop.teknis) +
                ttd("Kepala Sekolah", D.kop.kepsek, D.kop.nipKepsek));
        },
        printhadir: function () {
            var h = D.hadir;
            if (!h.rombel) { alert("Pilih rombel terlebih dahulu."); return; }
            var st = studentsOf(h.rombel), half = Math.ceil(st.length / 2) || 1, rows = "";
            for (var i = 0; i < half; i++) {
                var a = st[i], b = st[i + half];
                var cell = function (s, n) { return s ? "<td>" + n + "</td><td>" + e(s.nisn) + "</td><td>" + e(s.name) + '</td><td style="width:70px"></td>' : "<td></td><td></td><td></td><td></td>"; };
                rows += "<tr>" + cell(a, i + 1) + cell(b, i + 1 + half) + "</tr>";
            }
            printDoc("Daftar Hadir", "<h2>DAFTAR HADIR PESERTA<br>" + ujianLine() + '</h2><table style="font-size:11pt;margin:8px 0"><tr><td>Rombel</td><td>: ' + e(h.rombel) + "</td><td style=\"padding-left:30px\">Mata Pelajaran</td><td>: " + e(h.mapel) + "</td></tr><tr><td>Ruang</td><td>: " + e(h.ruang) +
                "</td><td style=\"padding-left:30px\">Hari/Tanggal</td><td>: " + e(h.tanggal ? hari(h.tanggal) + ", " + tgl(h.tanggal) : "") + " " + e(h.waktu) + '</td></tr></table><table class="t"><tr><th>No</th><th>NISN</th><th>Nama</th><th>TTD</th><th>No</th><th>NISN</th><th>Nama</th><th>TTD</th></tr>' + rows + "</table>" +
                '<p style="font-size:11pt">Jumlah peserta: ' + st.length + " &nbsp; Hadir: ........ &nbsp; Tidak hadir: ........</p>" + ttd("Pengawas Ruang", h.pengawas, h.nipPengawas, false), true);
        },
        printba: function () {
            var h = D.hadir, n = h.rombel ? studentsOf(h.rombel).length : "........";
            printDoc("Berita Acara", "<h2>BERITA ACARA PELAKSANAAN<br>" + ujianLine() + "</h2><br><p>Pada hari ini <b>" + e(h.tanggal ? hari(h.tanggal) : "...............") + "</b> tanggal <b>" + e(tgl(h.tanggal)) + "</b>, pukul " + e(h.waktu || "...............") +
                ", bertempat di " + e(D.kop.l3) + " ruang <b>" + e(h.ruang || "...............") + "</b>, telah dilaksanakan ujian mata pelajaran <b>" + e(h.mapel || "...............") + "</b> untuk rombel <b>" + e(h.rombel || "...............") + "</b>.</p>" +
                "<table style=\"width:100%\"><tr><td style=\"width:260px\">Jumlah peserta terdaftar</td><td>: " + n + " orang</td></tr><tr><td>Jumlah peserta hadir</td><td>: ........ orang</td></tr><tr><td>Peserta tidak hadir</td><td>: ........ orang (nama/alasan: ....................................................)</td></tr>" +
                "<tr><td>Peserta terkena pelanggaran / auto-kumpul</td><td>: ........ orang</td></tr></table><p>Catatan selama pelaksanaan ujian (gangguan teknis, pelanggaran, dll):</p>" +
                "<div style=\"border-bottom:1px dotted #000;height:26px\"></div>".repeat(5) + "<p>Demikian berita acara ini dibuat dengan sebenarnya.</p>" +
                '<table style="width:100%;margin-top:20px"><tr><td style="width:50%;vertical-align:top">Proktor,<div style="height:70px"></div>(...............................)</td><td style="vertical-align:top">' + e(D.kop.kota || "...............") + ", " + e(tgl(h.tanggal)) + "<br>Pengawas Ruang,<div style=\"height:70px\"></div><b><u>" + e(h.pengawas || "...............................") + "</u></b><br>NIP. " + e(h.nipPengawas || "...............") + "</td></tr></table>");
        },
        addpan: function () { D.panitia.push({ jabatan: "", nama: "", tugas: "" }); },
        addrg: function () { D.ruang.push({ nama: "Ruang " + (D.ruang.length + 1), kapasitas: "", rombel: "" }); },
        addjd: function () { D.jadwal.push({ tanggal: "", waktu: "", mapel: "", kelas: "", ruang: "", pengawas: "" }); },
        sopdef: function () { if (confirm("Pulihkan isi SOP ke bawaan?")) D.sop = Object.assign({}, SOP_DEF); }
    };

    function render() {
        var box = $("adminPanel-docs");
        if (!box) return;
        if (!D) load();
        var body = { kop: vKop, sk: vSk, jadwal: vJadwal, sop: vSop, hadir: vHadir, ba: vBa }[sub]();
        box.innerHTML = '<div class="max-w-5xl mx-auto space-y-4"><div class="flex flex-wrap gap-2">' + SUBS.map(function (s) {
            return '<button type="button" data-sub="' + s[0] + '" class="px-3.5 py-2 rounded-xl text-xs font-bold border transition ' + (sub === s[0] ? "bg-blue-700 border-blue-700 text-white" : "bg-white border-slate-300 text-slate-700 hover:bg-slate-50") + '">' + s[1] + "</button>";
        }).join("") + "</div>" + body + "</div>";
    }
    window.renderAdminDocs = function () { load(); render(); };

    function resizeLogo(file, cb) {
        var fr = new FileReader();
        fr.onload = function () {
            var im = new Image();
            im.onload = function () {
                var sc = Math.min(1, 300 / Math.max(im.width, im.height)), c = document.createElement("canvas");
                c.width = Math.round(im.width * sc); c.height = Math.round(im.height * sc);
                c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
                cb(c.toDataURL("image/png"));
            };
            im.onerror = function () { alert("File gambar tidak dapat dibaca."); };
            im.src = fr.result;
        };
        fr.readAsDataURL(file);
    }

    document.addEventListener("input", function (ev) {
        var t = ev.target;
        if (!t.closest || !t.closest("#adminPanel-docs") || !t.dataset.p) return;
        setPath(t.dataset.p, t.value); save();
        var pv = $("admKopPrev"); if (pv && t.dataset.p.indexOf("kop.") === 0) pv.innerHTML = kopHtml();
    });
    document.addEventListener("change", function (ev) {
        var t = ev.target;
        if (!t.closest || !t.closest("#adminPanel-docs")) return;
        if (t.dataset.logo && t.files && t.files[0]) { resizeLogo(t.files[0], function (u) { D.kop[t.dataset.logo] = u; save(); render(); }); }
        else if (t.dataset.p && t.tagName === "SELECT") { setPath(t.dataset.p, t.value); save(); }
    });
    document.addEventListener("click", function (ev) {
        var b = ev.target.closest && ev.target.closest("#adminPanel-docs [data-act], #adminPanel-docs [data-sub]");
        if (!b) return;
        if (b.dataset.sub) { sub = b.dataset.sub; render(); return; }
        var a = b.dataset.act.split(":"), i = Number(a[1]);
        if (a[0] === "delpan") D.panitia.splice(i, 1);
        else if (a[0] === "delrg") D.ruang.splice(i, 1);
        else if (a[0] === "deljd") D.jadwal.splice(i, 1);
        else if (a[0] === "rmlogo") D.kop[a[1]] = "";
        else if (act[a[0]]) { act[a[0]](); if (a[0].indexOf("print") === 0) return; }
        save(); render();
    });
})();

/* =========================================================================
   MODUL BACKUP & RESTORE DATA LENGKAP (LOKAL + SINKRON SUPABASE)
   Menyalin seluruh data browser & Supabase ke satu file .json, serta
   memulihkan kembali ke browser dan server Supabase dengan pratinjau.
   ========================================================================= */
window.BackupManager = (function () {
    "use strict";

    var LAST_KEY = "cbt_last_backup_meta_v1";
    var EXCLUDE = [
        typeof STORAGE_KEYS !== "undefined" ? STORAGE_KEYS.SESSION : "cbt_anbk_active_session_v1",
        LAST_KEY
    ];
    var pending = null;
    var busy = false;

    function getBackupKeys() {
        var set = {};
        if (typeof STORAGE_KEYS !== "undefined") {
            Object.keys(STORAGE_KEYS).forEach(function (k) {
                var v = STORAGE_KEYS[k];
                if (v && EXCLUDE.indexOf(v) === -1) set[v] = true;
            });
        }
        if (typeof SB_ARRAYS !== "undefined") {
            Object.keys(SB_ARRAYS).forEach(function (k) { set[k] = true; });
        }
        if (typeof SB_SETTINGS !== "undefined" && Array.isArray(SB_SETTINGS)) {
            SB_SETTINGS.forEach(function (k) { set[k] = true; });
        }
        try {
            for (var i = 0; i < localStorage.length; i++) {
                var key = localStorage.key(i);
                if (key && /^cbt_/i.test(key) && EXCLUDE.indexOf(key) === -1) set[key] = true;
            }
        } catch (e) {}
        return Object.keys(set).sort();
    }

    function parseSafe(raw, fb) {
        if (raw === null || raw === undefined || raw === "") return fb;
        try { return JSON.parse(raw); } catch (e) { return fb; }
    }

    function collectRaw() {
        var map = {};
        getBackupKeys().forEach(function (k) {
            var v = typeof safeStorageGet === "function" ? safeStorageGet(k) : localStorage.getItem(k);
            if (v !== null && v !== undefined) map[k] = v;
        });
        return map;
    }

    function statsOf(rawMap) {
        var K = typeof STORAGE_KEYS !== "undefined" ? STORAGE_KEYS : {};
        var len = function (k) {
            var a = parseSafe(rawMap[k], []);
            return Array.isArray(a) ? a.length : 0;
        };
        var gb = parseSafe(rawMap["cbt_anbk_gradebook_v1"], {});
        var adm = parseSafe(rawMap[K.ADMDOCS || "cbt_anbk_admdocs_v1"], null);
        return {
            teachers: len(K.TEACHERS || "cbt_anbk_teachers_v1"),
            students: len(K.STUDENTS || "cbt_anbk_registered_students_v2"),
            questions: len(K.QUESTIONS || "cbt_anbk_questions_v5"),
            results: len(K.RESULTS || "cbt_anbk_results_v1"),
            rombels: len(K.ROMBELS || "cbt_anbk_managed_rombels_v1"),
            proctors: len(K.PROCTORS || "cbt_anbk_proctors_v1"),
            gradebook: (gb && typeof gb === "object") ? Object.keys(gb).length : 0,
            admdocs: !!(adm && typeof adm === "object" && Object.keys(adm).length),
            totalKeys: Object.keys(rawMap).length
        };
    }

    function fmtSize(b) {
        if (b < 1024) return b + " B";
        if (b < 1048576) return (b / 1024).toFixed(1) + " KB";
        return (b / 1048576).toFixed(2) + " MB";
    }

    function fmtDate(iso) {
        try {
            return new Date(iso).toLocaleString("id-ID", {
                day: "2-digit", month: "short", year: "numeric",
                hour: "2-digit", minute: "2-digit"
            });
        } catch (e) { return iso || "-"; }
    }

    function renderGrid(id, st) {
        var el = document.getElementById(id);
        if (!el) return;
        var rows = [
            ["Akun Guru", st.teachers],
            ["Data Siswa", st.students],
            ["Bank Soal", st.questions],
            ["Hasil Ujian", st.results],
            ["Rombel", st.rombels],
            ["Proktor", st.proctors],
            ["Nilai Rapor", st.gradebook + " guru"],
            ["Adm. Ujian", st.admdocs ? "Tersedia" : "Kosong"]
        ];
        el.innerHTML = rows.map(function (r) {
            return '<div class="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">' +
                '<div class="text-[11px] text-slate-500">' + r[0] + '</div>' +
                '<div class="text-sm font-bold text-slate-800">' + r[1] + '</div></div>';
        }).join("");
    }

    function setStatus(msg, err) {
        var box = document.getElementById("brStatusBox");
        if (!box) return;
        box.className = "rounded-xl border px-4 py-3 text-xs font-medium " +
            (err ? "bg-rose-50 border-rose-200 text-rose-700" : "bg-emerald-50 border-emerald-200 text-emerald-800");
        box.textContent = msg;
        box.classList.remove("hidden");
    }

    function clearStatus() {
        var box = document.getElementById("brStatusBox");
        if (box) box.classList.add("hidden");
    }

    function refresh() {
        var raw = collectRaw();
        var st = statsOf(raw);
        renderGrid("brCurrentStats", st);
        var sizeEl = document.getElementById("brEstSize");
        if (sizeEl) sizeEl.textContent = fmtSize(new Blob([JSON.stringify(raw)]).size) + " (" + st.totalKeys + " kelompok data)";

        var badge = document.getElementById("brSbBadge");
        if (badge) {
            var ok = typeof sbHasAuthSession === "function" && sbHasAuthSession();
            badge.textContent = ok ? "Supabase: Terhubung" : "Supabase: Mode Lokal";
            badge.className = "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold " +
                (ok ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800");
        }

        var lastEl = document.getElementById("brLastBackup");
        if (lastEl) {
            var last = parseSafe(localStorage.getItem(LAST_KEY), null);
            lastEl.textContent = last && last.at
                ? "Backup terakhir: " + fmtDate(last.at) + " (" + last.file + ")"
                : "Belum pernah backup manual di perangkat ini.";
        }
    }

    async function download() {
        if (busy) return;
        busy = true;
        clearStatus();
        var btn = document.getElementById("brDownloadBtn");
        var pullChk = document.getElementById("brPullFirstChk");
        var prevTxt = btn ? btn.textContent : "";
        try {
            if (btn) { btn.disabled = true; btn.textContent = "Menyiapkan backup..."; }
            var pulled = false;
            if (pullChk && pullChk.checked && typeof sbPullAll === "function") {
                if (btn) btn.textContent = "Menarik data terbaru dari Supabase...";
                pulled = await sbPullAll();
            }
            var raw = collectRaw();
            var st = statsOf(raw);
            var now = new Date();
            var p = function (n) { return String(n).padStart(2, "0"); };
            var fname = "backup_matabe_" + now.getFullYear() + "-" + p(now.getMonth() + 1) + "-" +
                p(now.getDate()) + "_" + p(now.getHours()) + p(now.getMinutes()) + ".json";

            var payload = {
                app: "MATABE_CBT_SMPN5_RUMBIA",
                backupVersion: 1,
                createdAt: now.toISOString(),
                syncedFromSupabaseBeforeBackup: !!pulled,
                counts: st,
                raw: raw
            };
            var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
            var url = URL.createObjectURL(blob);
            var a = document.createElement("a");
            a.href = url;
            a.download = fname;
            document.body.appendChild(a);
            a.click();
            setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(url); }, 300);

            try { localStorage.setItem(LAST_KEY, JSON.stringify({ at: now.toISOString(), file: fname, size: blob.size })); } catch (e) {}
            refresh();
            setStatus("Backup selesai diunduh: " + fname + " (" + fmtSize(blob.size) + ")" + (pulled ? " — tersinkron dari Supabase." : " — dari data lokal."), false);
        } catch (err) {
            setStatus("Gagal membuat backup: " + (err && err.message ? err.message : String(err)), true);
        } finally {
            busy = false;
            if (btn) { btn.disabled = false; btn.textContent = prevTxt; }
        }
    }

    function previewFile(file) {
        clearStatus();
        pending = null;
        var prev = document.getElementById("brRestorePreview");
        var btn = document.getElementById("brApplyRestoreBtn");
        if (prev) prev.classList.add("hidden");
        if (btn) btn.disabled = true;
        if (!file) return;

        var fr = new FileReader();
        fr.onload = function (ev) {
            try {
                var data = JSON.parse(String(ev.target.result || ""));
                if (!data || data.app !== "MATABE_CBT_SMPN5_RUMBIA" || !data.raw || typeof data.raw !== "object") {
                    throw new Error("Format file bukan backup MAPPATABE'.");
                }
                if (!Object.keys(data.raw).length) {
                    throw new Error("File backup kosong.");
                }
                pending = data;
                var st = statsOf(data.raw);
                renderGrid("brBackupStats", st);
                var meta = document.getElementById("brBackupMeta");
                if (meta) meta.textContent = file.name + " • " + fmtDate(data.createdAt) + " • " + st.totalKeys + " kelompok data";
                if (prev) prev.classList.remove("hidden");
                if (btn) btn.disabled = false;
            } catch (err) {
                setStatus("File tidak valid: " + (err && err.message ? err.message : String(err)), true);
            }
        };
        fr.onerror = function () {
            setStatus("Gagal membaca file backup.", true);
        };
        fr.readAsText(file, "utf-8");
    }

    async function restore() {
        if (busy || !pending || !pending.raw) return;
        var syncChk = document.getElementById("brSyncSupabaseChk");
        var fullMode = document.getElementById("brModeFull");
        var wantSync = !!(syncChk && syncChk.checked);
        var isFull = !!(fullMode && fullMode.checked);

        if (!window.confirm(
            "Pulihkan data dari file backup ini?\n\n" +
            (isFull ? "Mode PEMULIHAN PENUH: data di luar backup akan dihapus." : "Mode AMAN: data di backup ditimpa tanpa menghapus data lain di Supabase.")
        )) return;

        busy = true;
        clearStatus();
        var btn = document.getElementById("brApplyRestoreBtn");
        var prevTxt = btn ? btn.textContent : "";
        try {
            if (btn) { btn.disabled = true; btn.textContent = "Memulihkan data..."; }
            var canSync = wantSync && typeof sbHasAuthSession === "function" && sbHasAuthSession() && typeof sbPush === "function";
            if (canSync && isFull && typeof sbPullAll === "function") {
                if (btn) btn.textContent = "Menyelaraskan daftar data server...";
                await sbPullAll();
            }

            delete pending.raw[STORAGE_KEYS.ADMIN_PIN];
            [STORAGE_KEYS.TEACHERS, STORAGE_KEYS.PROCTORS].forEach(function (k) {
                var arr = parseSafe(pending.raw[k], null);
                if (Array.isArray(arr)) { arr.forEach(function (o) { if (o) delete o.pin; }); pending.raw[k] = JSON.stringify(arr); }
            });
            var keys = Object.keys(pending.raw).filter(function (k) { return EXCLUDE.indexOf(k) === -1; });
            for (var i = 0; i < keys.length; i++) {
                var k = keys[i];
                var v = typeof pending.raw[k] === "string" ? pending.raw[k] : JSON.stringify(pending.raw[k]);
                if (typeof safeStorageSetLocal === "function") safeStorageSetLocal(k, v);
                else localStorage.setItem(k, v);
            }

            var synced = 0, failed = [];
            if (canSync) {
                for (var j = 0; j < keys.length; j++) {
                    var key = keys[j];
                    var isArr = typeof SB_ARRAYS !== "undefined" && !!SB_ARRAYS[key];
                    var isSet = typeof SB_SETTINGS !== "undefined" && SB_SETTINGS.indexOf(key) !== -1;
                    if (!isArr && !isSet) continue;
                    if (btn) btn.textContent = "Sinkron Supabase (" + (j + 1) + "/" + keys.length + ")...";
                    try {
                        if (isArr && !isFull && typeof sbSeen !== "undefined") sbSeen[key] = {};
                        var val = typeof pending.raw[key] === "string" ? pending.raw[key] : JSON.stringify(pending.raw[key]);
                        await sbPush(key, val);
                        synced++;
                    } catch (e) { failed.push(key); }
                }
            }

            if (failed.length) {
                setStatus("Data lokal dipulihkan, tetapi gagal sinkron ke Supabase untuk: " + failed.join(", "), true);
            } else {
                setStatus("Pemulihan berhasil (" + keys.length + " kelompok data" + (canSync ? ", " + synced + " tersinkron ke Supabase" : "") + "). Memuat ulang halaman...", false);
                setTimeout(function () { window.location.reload(); }, 1300);
            }
        } catch (err) {
            setStatus("Gagal memulihkan data: " + (err && err.message ? err.message : String(err)), true);
        } finally {
            busy = false;
            if (btn) { btn.disabled = false; btn.textContent = prevTxt; }
        }
    }

    return { refresh: refresh, download: download, previewFile: previewFile, restore: restore };
})();

/* ===== Tombol ambil siswa dari LONTARA (admin > Data siswa) ===== */
(function () {
    "use strict";
    var inp = document.getElementById("studentFileInput"), kartu = inp && inp.closest(".bg-white.rounded-2xl"); if (!kartu) return;
    var k = document.createElement("div"); k.className = kartu.className;
    k.innerHTML = '<h3 class="font-heading text-sm font-bold text-slate-900 mb-3">Samakan dengan LONTARA</h3><p class="text-xs text-slate-500 leading-relaxed">Ambil daftar siswa aktif dari Buku Induk LONTARA, lalu bandingkan sebelum disimpan. SILIMA memakai sumber yang sama.</p><button type="button" class="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold cursor-pointer shadow-sm transition">Ambil dari LONTARA</button>';
    kartu.before(k);
    function buka(b, mode) {
        if (window.Lontara) { Lontara.mulai(mode); return; }
        var s = document.createElement("script"); b.disabled = true; s.src = "aset/lontara.js?v=2";
        s.onload = function () { b.disabled = false; Lontara.mulai(mode); };
        s.onerror = function () { b.disabled = false; s.remove(); openDialog({ title: "Gagal Dimuat", message: "Periksa koneksi internet, lalu coba lagi." }); };
        document.head.append(s);
    }
    k.querySelector("button").onclick = function () { buka(this, "siswa"); };
    var pg = document.getElementById("adminPanel-teachers"), kg = pg && pg.querySelector(".bg-white.rounded-2xl"); if (!kg) return;
    var d = document.createElement("div"); d.className = "mb-5 pb-5 border-b border-slate-200";
    d.innerHTML = '<h3 class="font-heading text-sm font-bold text-slate-900 mb-3">Cocokkan dengan LONTARA</h3><p class="text-xs text-slate-500 leading-relaxed">Periksa guru, mapel, dan kelasnya memakai data pembelajaran LONTARA. Mapel yang sudah punya guru di sini tidak diganti.</p><button type="button" class="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold cursor-pointer shadow-sm transition">Ambil dari LONTARA</button>';
    kg.prepend(d); d.querySelector("button").onclick = function () { buka(this, "guru"); };
})();

/* ===== Menu Perangkat Ajar (guru). Berkasnya baru dimuat saat menu dibuka. ===== */
(function () {
    "use strict";
    var $ = function (id) { return document.getElementById(id); }, V = "9", janji = null, tuju = "";
    var nav = document.querySelector('nav[aria-label="Menu Guru"]'), akhir = $("teacherPanel-monitor");
    if (!nav || !akhir) return;
    var btn = document.createElement("button");
    btn.type = "button"; btn.id = "teacherTabBtn-modul"; btn.className = "nav-item";
    btn.setAttribute("onclick", "switchTeacherTab('modul')");
    btn.innerHTML = '<svg class="nav-ico" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.5C10.5 5.4 8.3 5 5 5v13c3.3 0 5.5.4 7 1.5 1.5-1.1 3.700-1.5 7-1.5V5c-3.3 0-5.5.4-7 1.5zm0 0v13"/></svg><span class="pjg">Perangkat ajar</span><span class="pdk">Ajar</span>';
    nav.insertBefore(btn, nav.querySelector(".nav-sep"));
    var LANGKAH = window.LANGKAH_AJAR = [["cp", "CP"], ["tp", "TP"], ["hari", "Hari efektif"], ["atp", "ATP"], ["kktp", "KKTP"], ["prota", "Prota"], ["promes", "Promes"], ["modul", "Modul ajar"], ["koku", "Kokurikuler"], ["kisi", "Kisi-kisi soal"], ["soal", "Buat soal dengan AI"]];
    var sub = document.createElement("div"); sub.className = "sub-ajar"; sub.hidden = true; sub.setAttribute("role", "group"); sub.setAttribute("aria-label", "Langkah perangkat ajar");
    sub.innerHTML = LANGKAH.map(function (l, i) { return '<button type="button" data-tab="' + l[0] + '"><i>' + (i + 1) + "</i>" + l[1] + "</button>"; }).join("");
    btn.after(sub);
    sub.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; if (window.ModulAjar) ModulAjar.buka(b.dataset.tab); else { tuju = b.dataset.tab; tandai(tuju); } });
    function tandai(k) { sub.querySelectorAll("button").forEach(function (b) { if (b.dataset.tab === k) { b.setAttribute("aria-current", "step"); if (!sub.hidden && b.offsetParent) b.scrollIntoView({ block: "nearest" }); } else b.removeAttribute("aria-current"); }); }
    document.addEventListener("langkah-ajar", function (e) { tandai(e.detail); });
    var gaya = document.createElement("style");
    gaya.textContent = ".sub-ajar{display:none}@media(min-width:1024px){.sub-ajar:not([hidden]){display:grid;gap:2px;margin:2px 0 6px 22px;padding-left:10px;border-left:1px solid #34456d}.side-collapsed .sub-ajar{display:none!important}.sub-ajar button{display:flex;align-items:center;gap:10px;min-height:36px;padding:4px 10px;border:0;border-radius:8px;background:transparent;color:#cbd5e1;font-size:14px;font-weight:500;text-align:left;cursor:pointer}.sub-ajar button:not([aria-current]):hover{background:rgba(255,255,255,.08);color:#fff}.sub-ajar i{font-style:normal;font-size:13px;font-weight:700;min-width:18px;text-align:right;color:#94a3b8}.sub-ajar [aria-current]{background:#1d4ed8;color:#fff;font-weight:700}.sub-ajar [aria-current] i{color:#fff}}";
    document.head.append(gaya);
    var panel = document.createElement("div"), isi = document.createElement("div");
    panel.id = "teacherPanel-modul"; panel.className = "hidden"; panel.append(isi); akhir.after(panel);

    function skrip(src) {
        return new Promise(function (ok, gagal) {
            var s = document.createElement("script"); s.src = src + "?v=" + V; s.async = false; s.onload = ok;
            s.onerror = function () { s.remove(); gagal(new Error(src)); }; document.head.append(s);
        });
    }
    function muat() {
        if (!janji) janji = Promise.all([skrip("aset/modul-kurikulum.js"), skrip("aset/modul-isi.js"), skrip("aset/modul-perangkat.js")]).then(function () { return skrip("aset/modul.js"); }).catch(function (e) { janji = null; throw e; });
        return janji;
    }
    window.MuatAjar = skrip;
    var asli = window.switchTeacherTab;
    window.switchTeacherTab = function (tab) {
        asli.apply(this, arguments);
        btn.className = tab === "modul" ? "nav-item active" : "nav-item";
        panel.classList.toggle("hidden", tab !== "modul"); sub.hidden = tab !== "modul";
        if (tab !== "modul") return;
        if (!window.ModulAjar) isi.textContent = "Memuat perangkat ajar…";
        muat().then(function () { if (isi.textContent === "Memuat perangkat ajar…") isi.textContent = ""; ModulAjar.tampil(isi, tuju); tuju = ""; })
            .catch(function (e) { console.error(e); isi.textContent = "Perangkat ajar gagal dimuat. Periksa koneksi internet, lalu buka menu ini lagi."; });
    };
})();

/* ===== Menu Presensi (guru) ===== */
(function () {
    "use strict";
    var nav = document.querySelector('nav[aria-label="Menu Guru"]'), nilai = document.getElementById("teacherTabBtn-grades") || document.getElementById("teacherTabBtn-results"), akhir = document.getElementById("teacherPanel-modul"), janji = null;
    if (!nav || !akhir || !window.MuatAjar) return;
    var btn = document.createElement("button"); btn.type = "button"; btn.id = "teacherTabBtn-presensi"; btn.className = "nav-item"; btn.setAttribute("onclick", "switchTeacherTab('presensi')");
    btn.innerHTML = '<svg class="nav-ico" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H6a1 1 0 00-1 1v13a1 1 0 001 1h12a1 1 0 001-1V6a1 1 0 00-1-1h-3M9 4h6v3H9zM8.5 13.5l2.5 2.5 4.5-5"/></svg><span class="pjg">Presensi siswa</span><span class="pdk">Hadir</span>';
    nav.insertBefore(btn, nilai);
    var panel = document.createElement("div"), isi = document.createElement("div"); panel.id = "teacherPanel-presensi"; panel.className = "hidden"; panel.append(isi); akhir.after(panel);
    var asli = window.switchTeacherTab;
    window.switchTeacherTab = function (tab) {
        asli.apply(this, arguments);
        btn.className = tab === "presensi" ? "nav-item active" : "nav-item"; panel.classList.toggle("hidden", tab !== "presensi");
        if (tab !== "presensi") return;
        if (!window.Presensi) isi.textContent = "Memuat presensi…";
        if (!janji) janji = (window.PERANGKAT ? Promise.resolve() : MuatAjar("aset/modul-perangkat.js")).then(function () { return MuatAjar("aset/presensi.js"); }).catch(function (e) { janji = null; throw e; });
        janji.then(function () { if (isi.textContent === "Memuat presensi…") isi.textContent = ""; Presensi.tampil(isi); }).catch(function (e) { console.error(e); isi.textContent = "Presensi gagal dimuat. Periksa koneksi internet, lalu buka menu ini lagi."; });
    };
})();

/* ===== Judul halaman portal & daftar soal di HP ===== */
(function () {
    var JUDUL = {
        t: { bank: "Bank soal", monitor: "Monitor ujian", results: "Hasil ujian", grades: "Nilai harian dan rapor", modul: "Perangkat ajar", presensi: "Presensi siswa" },
        a: { teachers: "Akun guru", students: "Data siswa", rombels: "Rombel dan kelas", proctors: "Proktor ruang", docs: "Administrasi ujian", cards: "Kartu peserta",
             questions: "Bank soal", monitor: "Monitor ujian", results: "Hasil ujian", settings: "Pengaturan", backup: "Backup dan restore" }
    };
    function pasang(nama, view, daftar) {
        var asli = window[nama];
        window[nama] = function (tab) {
            var hasil = asli.apply(this, arguments);
            var t = daftar[tab] || "";
            if (nama === "switchTeacherTab" && activeTeacher && tab !== "grades") t += " " + normalizeSubjectName(activeTeacher.subject);
            document.querySelectorAll("#" + view + " .js-judul").forEach(function (e) { e.textContent = t; });
            return hasil;
        };
    }
    pasang("switchTeacherTab", "viewTeacher", JUDUL.t);
    pasang("switchAdminTab", "viewAdmin", JUDUL.a);
    document.getElementById("questionGrid").addEventListener("click", function (e) { if (e.target.closest("button")) document.body.classList.remove("soal-terbuka"); });
    document.addEventListener("click", function (e) {
        document.querySelectorAll("details.staf-menu[open]").forEach(function (d) { if (!d.contains(e.target) || e.target.closest(".staf-menu button")) d.open = false; });
    });
})();
