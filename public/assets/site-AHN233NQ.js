function Ti(i){if(i===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return i}function Dd(i,t){i.prototype=Object.create(t.prototype),i.prototype.constructor=i,i.__proto__=t}var gn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Or={duration:.5,overwrite:!1,delay:0},$c,We,ge,zn=1e8,oe=1/zn,Bc=Math.PI*2,W0=Bc/4,X0=0,Id=Math.sqrt,$0=Math.cos,Y0=Math.sin,Be=function(t){return typeof t=="string"},Ee=function(t){return typeof t=="function"},Ai=function(t){return typeof t=="number"},Ko=function(t){return typeof t>"u"},li=function(t){return typeof t=="object"},mn=function(t){return t!==!1},Yc=function(){return typeof window<"u"},ko=function(t){return Ee(t)||Be(t)},Ld=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},nn=Array.isArray,Z0=/random\([^)]+\)/g,q0=/,\s*/g,wd=/(?:-?\.?\d|\.)+/gi,Zc=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ss=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Dc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,qc=/[+-]=-?[.\d]+/,j0=/[^,'"\[\]\s]+/gi,K0=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,ye,oi,zc,jc,Tn={},Wo={},Ud,Nd=function(t){return(Wo=Ws(t,Tn))&&sn},Qo=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Br=function(t,e){return!e&&console.warn(t)},Fd=function(t,e){return t&&(Tn[t]=e)&&Wo&&(Wo[t]=e)||Tn},zr=function(){return 0},Q0={suppressEvents:!0,isStart:!0,kill:!1},Ho={suppressEvents:!0,kill:!1},J0={suppressEvents:!0},Kc={},Wi=[],kc={},Od,fn={},Ic={},bd=30,Vo=[],Qc="",Jc=function(t){var e=t[0],n,s;if(li(e)||Ee(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(s=Vo.length;s--&&!Vo[s].targetTest(e););n=Vo[s]}for(s=t.length;s--;)t[s]&&(t[s]._gsap||(t[s]._gsap=new ih(t[s],n)))||t.splice(s,1);return t},Xi=function(t){return t._gsap||Jc(kn(t))[0]._gsap},th=function(t,e,n){return(n=t[e])&&Ee(n)?t[e]():Ko(n)&&t.getAttribute&&t.getAttribute(e)||n},cn=function(t,e){return(t=t.split(",")).forEach(e)||t},Ae=function(t){return Math.round(t*1e5)/1e5||0},xe=function(t){return Math.round(t*1e7)/1e7||0},Ms=function(t,e){var n=e.charAt(0),s=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+s:n==="-"?t-s:n==="*"?t*s:t/s},tg=function(t,e){for(var n=e.length,s=0;t.indexOf(e[s])<0&&++s<n;);return s<n},Xo=function(){var t=Wi.length,e=Wi.slice(0),n,s;for(kc={},Wi.length=0,n=0;n<t;n++)s=e[n],s&&s._lazy&&(s.render(s._lazy[0],s._lazy[1],!0)._lazy=0)},eh=function(t){return!!(t._initted||t._startAt||t.add)},Bd=function(t,e,n,s){Wi.length&&!We&&Xo(),t.render(e,n,s||!!(We&&e<0&&eh(t))),Wi.length&&!We&&Xo()},zd=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(j0).length<2?e:Be(t)?t.trim():t},kd=function(t){return t},En=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},eg=function(t){return function(e,n){for(var s in n)s in e||s==="duration"&&t||s==="ease"||(e[s]=n[s])}},Ws=function(t,e){for(var n in e)t[n]=e[n];return t},Td=function i(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=li(e[n])?i(t[n]||(t[n]={}),e[n]):e[n]);return t},$o=function(t,e){var n={},s;for(s in t)s in e||(n[s]=t[s]);return n},Ur=function(t){var e=t.parent||ye,n=t.keyframes?eg(nn(t.keyframes)):En;if(mn(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},ng=function(t,e){for(var n=t.length,s=n===e.length;s&&n--&&t[n]===e[n];);return n<0},Hd=function(t,e,n,s,r){n===void 0&&(n="_first"),s===void 0&&(s="_last");var o=t[s],a;if(r)for(a=e[r];o&&o[r]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[s]=e,e._prev=o,e.parent=e._dp=t,e},Jo=function(t,e,n,s){n===void 0&&(n="_first"),s===void 0&&(s="_last");var r=e._prev,o=e._next;r?r._next=o:t[n]===e&&(t[n]=o),o?o._prev=r:t[s]===e&&(t[s]=r),e._next=e._prev=e.parent=null},$i=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},vs=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},ig=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},Hc=function(t,e,n,s){return t._startAt&&(We?t._startAt.revert(Ho):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,s))},sg=function i(t){return!t||t._ts&&i(t.parent)},Ed=function(t){return t._repeat?Xs(t._tTime,t=t.duration()+t._rDelay)*t:0},Xs=function(t,e){var n=Math.floor(t=xe(t/e));return t&&n===t?n-1:n},Yo=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},ta=function(t){return t._end=xe(t._start+(t._tDur/Math.abs(t._ts||t._rts||oe)||0))},ea=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=xe(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),ta(t),n._dirty||vs(n,t)),t},Vd=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=Yo(t.rawTime(),e),(!e._dur||Gr(0,e.totalDuration(),n)-e._tTime>oe)&&e.render(n,!0)),vs(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-oe}},ai=function(t,e,n,s){return e.parent&&$i(e),e._start=xe((Ai(n)?n:!n&&Zo(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==ye?Bn(t,n,e):t._time)+e._delay),e._end=xe(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Hd(t,e,"_first","_last",t._sort?"_start":0),Zo(e)||(t._recent=e),s||Vd(t,e),t._ts<0&&ea(t,t._tTime),t},Gd=function(t,e){return(Tn.ScrollTrigger||Qo("scrollTrigger",e))&&Tn.ScrollTrigger.create(e,t)},Wd=function(t,e,n,s,r){if(oh(t,e,r),!t._initted)return 1;if(!n&&t._pt&&!We&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Od!==pn.frame)return Wi.push(t),t._lazy=[r,s],1},rg=function i(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||i(e))},Zo=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},og=function(t,e,n,s){var r=t.ratio,o=e<0||!e&&(!t._start&&rg(t)&&!(!t._initted&&Zo(t))||(t._ts<0||t._dp._ts<0)&&!Zo(t))?0:1,a=t._rDelay,l=0,c,h,u;if(a&&t._repeat&&(l=Gr(0,t._tDur,e),h=Xs(l,a),t._yoyo&&h&1&&(o=1-o),h!==Xs(t._tTime,a)&&(r=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==r||We||s||t._zTime===oe||!e&&t._zTime){if(!t._initted&&Wd(t,e,s,n,l))return;for(u=t._zTime,t._zTime=e||(n?oe:0),n||(n=e&&!u),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&Hc(t,e,n,!0),t._onUpdate&&!n&&bn(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&bn(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&$i(t,1),!n&&!We&&(bn(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},ag=function(t,e,n){var s;if(n>e)for(s=t._first;s&&s._start<=n;){if(s.data==="isPause"&&s._start>e)return s;s=s._next}else for(s=t._last;s&&s._start>=n;){if(s.data==="isPause"&&s._start<e)return s;s=s._prev}},$s=function(t,e,n,s){var r=t._repeat,o=xe(e)||0,a=t._tTime/t._tDur;return a&&!s&&(t._time*=o/t._dur),t._dur=o,t._tDur=r?r<0?1e10:xe(o*(r+1)+t._rDelay*r):o,a>0&&!s&&ea(t,t._tTime=t._tDur*a),t.parent&&ta(t),n||vs(t.parent,t),t},Ad=function(t){return t instanceof en?vs(t):$s(t,t._dur)},lg={_start:0,endTime:zr,totalDuration:zr},Bn=function i(t,e,n){var s=t.labels,r=t._recent||lg,o=t.duration()>=zn?r.endTime(!1):t._dur,a,l,c;return Be(e)&&(isNaN(e)||e in s)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?r:n).totalDuration()/100:1)):a<0?(e in s||(s[e]=o),s[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(nn(n)?n[0]:n).totalDuration()),a>1?i(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},Nr=function(t,e,n){var s=Ai(e[1]),r=(s?2:1)+(t<2?0:1),o=e[r],a,l;if(s&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=mn(l.vars.inherit)&&l.parent;o.immediateRender=mn(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[r-1]}return new Pe(e[0],o,e[r+1])},Yi=function(t,e){return t||t===0?e(t):e},Gr=function(t,e,n){return n<t?t:n>e?e:n},Xe=function(t,e){return!Be(t)||!(e=K0.exec(t))?"":e[1]},cg=function(t,e,n){return Yi(n,function(s){return Gr(t,e,s)})},Vc=[].slice,Xd=function(t,e){return t&&li(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&li(t[0]))&&!t.nodeType&&t!==oi},hg=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(s){var r;return Be(s)&&!e||Xd(s,1)?(r=n).push.apply(r,kn(s)):n.push(s)})||n},kn=function(t,e,n){return ge&&!e&&ge.selector?ge.selector(t):Be(t)&&!n&&(zc||!Ys())?Vc.call((e||jc).querySelectorAll(t),0):nn(t)?hg(t,n):Xd(t)?Vc.call(t,0):t?[t]:[]},Gc=function(t){return t=kn(t)[0]||Br("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return kn(e,n.querySelectorAll?n:n===t?Br("Invalid scope")||jc.createElement("div"):t)}},$d=function(t){return t.sort(function(){return .5-Math.random()})},Yd=function(t){if(Ee(t))return t;var e=li(t)?t:{each:t},n=xs(e.ease),s=e.from||0,r=parseFloat(e.base)||0,o={},a=s>0&&s<1,l=isNaN(s)||a,c=e.axis,h=s,u=s;return Be(s)?h=u={center:.5,edges:.5,end:1}[s]||0:!a&&l&&(h=s[0],u=s[1]),function(d,f,p){var _=(p||e).length,m=o[_],g,x,S,M,w,y,v,b,C;if(!m){if(C=e.grid==="auto"?0:(e.grid||[1,zn])[1],!C){for(v=-zn;v<(v=p[C++].getBoundingClientRect().left)&&C<_;);C<_&&C--}for(m=o[_]=[],g=l?Math.min(C,_)*h-.5:s%C,x=C===zn?0:l?_*u/C-.5:s/C|0,v=0,b=zn,y=0;y<_;y++)S=y%C-g,M=x-(y/C|0),m[y]=w=c?Math.abs(c==="y"?M:S):Id(S*S+M*M),w>v&&(v=w),w<b&&(b=w);s==="random"&&$d(m),m.max=v-b,m.min=b,m.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(C>_?_-1:c?c==="y"?_/C:C:Math.max(C,_/C))||0)*(s==="edges"?-1:1),m.b=_<0?r-_:r,m.u=Xe(e.amount||e.each)||0,n=n&&_<0?wg(n):n}return _=(m[d]-m.min)/m.max||0,xe(m.b+(n?n(_):_)*m.v)+m.u}},Wc=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var s=xe(Math.round(parseFloat(n)/t)*t*e);return(s-s%1)/e+(Ai(n)?0:Xe(n))}},Zd=function(t,e){var n=nn(t),s,r;return!n&&li(t)&&(s=n=t.radius||zn,t.values?(t=kn(t.values),(r=!Ai(t[0]))&&(s*=s)):t=Wc(t.increment)),Yi(e,n?Ee(t)?function(o){return r=t(o),Math.abs(r-o)<=s?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=zn,h=0,u=t.length,d,f;u--;)r?(d=t[u].x-a,f=t[u].y-l,d=d*d+f*f):d=Math.abs(t[u]-a),d<c&&(c=d,h=u);return h=!s||c<=s?t[h]:o,r||h===o||Ai(o)?h:h+Xe(o)}:Wc(t))},qd=function(t,e,n,s){return Yi(nn(t)?!e:n===!0?!!(n=0):!s,function(){return nn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(s=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*s)/s})},ug=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(s){return e.reduce(function(r,o){return o(r)},s)}},dg=function(t,e){return function(n){return t(parseFloat(n))+(e||Xe(n))}},fg=function(t,e,n){return Kd(t,e,0,1,n)},jd=function(t,e,n){return Yi(n,function(s){return t[~~e(s)]})},pg=function i(t,e,n){var s=e-t;return nn(t)?jd(t,i(0,t.length),e):Yi(n,function(r){return(s+(r-t)%s)%s+t})},mg=function i(t,e,n){var s=e-t,r=s*2;return nn(t)?jd(t,i(0,t.length-1),e):Yi(n,function(o){return o=(r+(o-t)%r)%r||0,t+(o>s?r-o:o)})},Zs=function(t){return t.replace(Z0,function(e){var n=e.indexOf("[")+1,s=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(q0);return qd(n?s:+s[0],n?0:+s[1],+s[2]||1e-5)})},Kd=function(t,e,n,s,r){var o=e-t,a=s-n;return Yi(r,function(l){return n+((l-t)/o*a||0)})},gg=function i(t,e,n,s){var r=isNaN(t+e)?0:function(f){return(1-f)*t+f*e};if(!r){var o=Be(t),a={},l,c,h,u,d;if(n===!0&&(s=1)&&(n=null),o)t={p:t},e={p:e};else if(nn(t)&&!nn(e)){for(h=[],u=t.length,d=u-2,c=1;c<u;c++)h.push(i(t[c-1],t[c]));u--,r=function(p){p*=u;var _=Math.min(d,~~p);return h[_](p-_)},n=e}else s||(t=Ws(nn(t)?[]:{},t));if(!h){for(l in e)sh.call(a,t,l,"get",e[l]);r=function(p){return ch(p,a)||(o?t.p:t)}}}return Yi(n,r)},Rd=function(t,e,n){var s=t.labels,r=zn,o,a,l;for(o in s)a=s[o]-e,a<0==!!n&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},bn=function(t,e,n){var s=t.vars,r=s[e],o=ge,a=t._ctx,l,c,h;if(r)return l=s[e+"Params"],c=s.callbackScope||t,n&&Wi.length&&Xo(),a&&(ge=a),h=l?r.apply(c,l):r.call(c),ge=o,h},Ir=function(t){return $i(t),t.scrollTrigger&&t.scrollTrigger.kill(!!We),t.progress()<1&&bn(t,"onInterrupt"),t},Gs,Qd=[],Jd=function(t){if(t)if(t=!t.name&&t.default||t,Yc()||t.headless){var e=t.name,n=Ee(t),s=e&&!n&&t.init?function(){this._props=[]}:t,r={init:zr,render:ch,add:sh,kill:Lg,modifier:Ig,rawVars:0},o={targetTest:0,get:0,getSetter:na,aliases:{},register:0};if(Ys(),t!==s){if(fn[e])return;En(s,En($o(t,r),o)),Ws(s.prototype,Ws(r,$o(t,o))),fn[s.prop=e]=s,t.targetTest&&(Vo.push(s),Kc[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}Fd(e,s),t.register&&t.register(sn,s,hn)}else Qd.push(t)},le=255,Lr={aqua:[0,le,le],lime:[0,le,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,le],navy:[0,0,128],white:[le,le,le],olive:[128,128,0],yellow:[le,le,0],orange:[le,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[le,0,0],pink:[le,192,203],cyan:[0,le,le],transparent:[le,le,le,0]},Lc=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*le+.5|0},tf=function(t,e,n){var s=t?Ai(t)?[t>>16,t>>8&le,t&le]:0:Lr.black,r,o,a,l,c,h,u,d,f,p;if(!s){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Lr[t])s=Lr[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+r+r+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return s=parseInt(t.substr(1,6),16),[s>>16,s>>8&le,s&le,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),s=[t>>16,t>>8&le,t&le]}else if(t.substr(0,3)==="hsl"){if(s=p=t.match(wd),!e)l=+s[0]%360/360,c=+s[1]/100,h=+s[2]/100,o=h<=.5?h*(c+1):h+c-h*c,r=h*2-o,s.length>3&&(s[3]*=1),s[0]=Lc(l+1/3,r,o),s[1]=Lc(l,r,o),s[2]=Lc(l-1/3,r,o);else if(~t.indexOf("="))return s=t.match(Zc),n&&s.length<4&&(s[3]=1),s}else s=t.match(wd)||Lr.transparent;s=s.map(Number)}return e&&!p&&(r=s[0]/le,o=s[1]/le,a=s[2]/le,u=Math.max(r,o,a),d=Math.min(r,o,a),h=(u+d)/2,u===d?l=c=0:(f=u-d,c=h>.5?f/(2-u-d):f/(u+d),l=u===r?(o-a)/f+(o<a?6:0):u===o?(a-r)/f+2:(r-o)/f+4,l*=60),s[0]=~~(l+.5),s[1]=~~(c*100+.5),s[2]=~~(h*100+.5)),n&&s.length<4&&(s[3]=1),s},ef=function(t){var e=[],n=[],s=-1;return t.split(Ei).forEach(function(r){var o=r.match(Ss)||[];e.push.apply(e,o),n.push(s+=o.length+1)}),e.c=n,e},Cd=function(t,e,n){var s="",r=(t+s).match(Ei),o=e?"hsla(":"rgba(",a=0,l,c,h,u;if(!r)return t;if(r=r.map(function(d){return(d=tf(d,e,1))&&o+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(h=ef(t),l=n.c,l.join(s)!==h.c.join(s)))for(c=t.replace(Ei,"1").split(Ss),u=c.length-1;a<u;a++)s+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(h.length?h:r.length?r:n).shift());if(!c)for(c=t.split(Ei),u=c.length-1;a<u;a++)s+=c[a]+r[a];return s+c[u]},Ei=(function(){var i="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Lr)i+="|"+t+"\\b";return new RegExp(i+")","gi")})(),_g=/hsl[a]?\(/,nh=function(t){var e=t.join(" "),n;if(Ei.lastIndex=0,Ei.test(e))return n=_g.test(e),t[1]=Cd(t[1],n),t[0]=Cd(t[0],n,ef(t[1])),!0},kr,pn=(function(){var i=Date.now,t=500,e=33,n=i(),s=n,r=1e3/240,o=r,a=[],l,c,h,u,d,f,p=function _(m){var g=i()-s,x=m===!0,S,M,w,y;if((g>t||g<0)&&(n+=g-e),s+=g,w=s-n,S=w-o,(S>0||x)&&(y=++u.frame,d=w-u.time*1e3,u.time=w=w/1e3,o+=S+(S>=r?0:r-S),M=1),x||(l=c(_)),M)for(f=0;f<a.length;f++)a[f](w,d,y,m)};return u={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return d/(1e3/(m||60))},wake:function(){Ud&&(!zc&&Yc()&&(oi=zc=window,jc=oi.document||{},Tn.gsap=sn,(oi.gsapVersions||(oi.gsapVersions=[])).push(sn.version),Nd(Wo||oi.GreenSockGlobals||!oi.gsap&&oi||{}),Qd.forEach(Jd)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&u.sleep(),c=h||function(m){return setTimeout(m,o-u.time*1e3+1|0)},kr=1,p(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),kr=0,c=zr},lagSmoothing:function(m,g){t=m||1/0,e=Math.min(g||33,t)},fps:function(m){r=1e3/(m||240),o=u.time*1e3+r},add:function(m,g,x){var S=g?function(M,w,y,v){m(M,w,y,v),u.remove(S)}:m;return u.remove(m),a[x?"unshift":"push"](S),Ys(),S},remove:function(m,g){~(g=a.indexOf(m))&&a.splice(g,1)&&f>=g&&f--},_listeners:a},u})(),Ys=function(){return!kr&&pn.wake()},Qt={},vg=/^[\d.\-M][\d.\-,\s]/,xg=/["']/g,yg=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),s=n[0],r=1,o=n.length,a,l,c;r<o;r++)l=n[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[s]=isNaN(c)?c.replace(xg,"").trim():+c,s=l.substr(a+1).trim();return e},Sg=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),s=t.indexOf("(",e);return t.substring(e,~s&&s<n?t.indexOf(")",n+1):n)},Mg=function(t){var e=(t+"").split("("),n=Qt[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[yg(e[1])]:Sg(t).split(",").map(zd)):Qt._CE&&vg.test(t)?Qt._CE("",t):n},wg=function(t){return function(e){return 1-t(1-e)}},xs=function(t,e){return t&&(Ee(t)?t:Qt[t]||Mg(t))||e},ws=function(t,e,n,s){n===void 0&&(n=function(l){return 1-e(1-l)}),s===void 0&&(s=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:n,easeInOut:s},o;return cn(t,function(a){Qt[a]=Tn[a]=r,Qt[o=a.toLowerCase()]=n;for(var l in r)Qt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Qt[a+"."+l]=r[l]}),r},nf=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Uc=function i(t,e,n){var s=e>=1?e:1,r=(n||(t?.3:.45))/(e<1?e:1),o=r/Bc*(Math.asin(1/s)||0),a=function(h){return h===1?1:s*Math.pow(2,-10*h)*Y0((h-o)*r)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:nf(a);return r=Bc/r,l.config=function(c,h){return i(t,c,h)},l},Nc=function i(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},s=t==="out"?n:t==="in"?function(r){return 1-n(1-r)}:nf(n);return s.config=function(r){return i(t,r)},s};cn("Linear,Quad,Cubic,Quart,Quint,Strong",function(i,t){var e=t<5?t+1:t;ws(i+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});Qt.Linear.easeNone=Qt.none=Qt.Linear.easeIn;ws("Elastic",Uc("in"),Uc("out"),Uc());(function(i,t){var e=1/t,n=2*e,s=2.5*e,r=function(a){return a<e?i*a*a:a<n?i*Math.pow(a-1.5/t,2)+.75:a<s?i*(a-=2.25/t)*a+.9375:i*Math.pow(a-2.625/t,2)+.984375};ws("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);ws("Expo",function(i){return Math.pow(2,10*(i-1))*i+i*i*i*i*i*i*(1-i)});ws("Circ",function(i){return-(Id(1-i*i)-1)});ws("Sine",function(i){return i===1?1:-$0(i*W0)+1});ws("Back",Nc("in"),Nc("out"),Nc());Qt.SteppedEase=Qt.steps=Tn.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,s=t+(e?0:1),r=e?1:0,o=1-oe;return function(a){return((s*Gr(0,o,a)|0)+r)*n}}};Or.ease=Qt["quad.out"];cn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(i){return Qc+=i+","+i+"Params,"});var ih=function(t,e){this.id=X0++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:th,this.set=e?e.getSetter:na},Hr=(function(){function i(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,$s(this,+e.duration,1,1),this.data=e.data,ge&&(this._ctx=ge,ge.data.push(this)),kr||pn.wake()}var t=i.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,$s(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,s){if(Ys(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(ea(this,n),!r._dp||r.parent||Vd(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&ai(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!s||this._initted&&Math.abs(this._zTime)===oe||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Bd(this,n,s)),this},t.time=function(n,s){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Ed(this))%(this._dur+this._rDelay)||(n?this._dur:0),s):this._time},t.totalProgress=function(n,s){return arguments.length?this.totalTime(this.totalDuration()*n,s):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,s){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Ed(this),s):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,s){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,s):this._repeat?Xs(this._tTime,r)+1:1},t.timeScale=function(n,s){if(!arguments.length)return this._rts===-oe?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?Yo(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-oe?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(Gr(-Math.abs(this._delay),a,r),s!==!1),ta(this),ig(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Ys(),this._ts=this._rts;var s=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==oe,o;if(r)for(this._tTime-=oe,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=s+oe){r=!1;break}o=o._next}this.totalTime(s,r)}return this},t.startTime=function(n){if(arguments.length){this._start=xe(n);var s=this.parent||this._dp;return s&&(s._sort||!this.parent)&&ai(s,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(mn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var s=this.parent||this._dp;return s?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Yo(s.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=J0);var s=We;return We=n,eh(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),We=s,this},t.globalTime=function(n){for(var s=this,r=arguments.length?n:s.rawTime();s;)r=s._start+r/(Math.abs(s._ts)||1),s=s._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Ad(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var s=this._time;return this._rDelay=n,Ad(this),s?this.time(s):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,s){return this.totalTime(Bn(this,n),mn(s))},t.restart=function(n,s){return this.play().totalTime(n?-this._delay:0,mn(s)),this._dur||(this._zTime=-oe),this},t.play=function(n,s){return n!=null&&this.seek(n,s),this.reversed(!1).paused(!1)},t.reverse=function(n,s){return n!=null&&this.seek(n||this.totalDuration(),s),this.reversed(!0).paused(!1)},t.pause=function(n,s){return n!=null&&this.seek(n,s),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-oe:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-oe,this},t.isActive=function(){var n=this.parent||this._dp,s=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=s&&r<this.endTime(!0)-oe)},t.eventCallback=function(n,s,r){var o=this.vars;return arguments.length>1?(s?(o[n]=s,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=s)):delete o[n],this):o[n]},t.then=function(n){var s=this,r=s._prom;return new Promise(function(o){var a=Ee(n)?n:kd,l=function(){var h=s.then;s.then=null,r&&r(),Ee(a)&&(a=a(s))&&(a.then||a===s)&&(s.then=h),o(a),s.then=h};s._initted&&s.totalProgress()===1&&s._ts>=0||!s._tTime&&s._ts<0?l():s._prom=l})},t.kill=function(){Ir(this)},i})();En(Hr.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-oe,_prom:0,_ps:!1,_rts:1});var en=(function(i){Dd(t,i);function t(n,s){var r;return n===void 0&&(n={}),r=i.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=mn(n.sortChildren),ye&&ai(n.parent||ye,Ti(r),s),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&Gd(Ti(r),n.scrollTrigger),r}var e=t.prototype;return e.to=function(s,r,o){return Nr(0,arguments,this),this},e.from=function(s,r,o){return Nr(1,arguments,this),this},e.fromTo=function(s,r,o,a){return Nr(2,arguments,this),this},e.set=function(s,r,o){return r.duration=0,r.parent=this,Ur(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Pe(s,r,Bn(this,o),1),this},e.call=function(s,r,o){return ai(this,Pe.delayedCall(0,s,r),o)},e.staggerTo=function(s,r,o,a,l,c,h){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new Pe(s,o,Bn(this,l)),this},e.staggerFrom=function(s,r,o,a,l,c,h){return o.runBackwards=1,Ur(o).immediateRender=mn(o.immediateRender),this.staggerTo(s,r,o,a,l,c,h)},e.staggerFromTo=function(s,r,o,a,l,c,h,u){return a.startAt=o,Ur(a).immediateRender=mn(a.immediateRender),this.staggerTo(s,r,a,l,c,h,u)},e.render=function(s,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=s<=0?0:xe(s),u=this._zTime<0!=s<0&&(this._initted||!c),d,f,p,_,m,g,x,S,M,w,y,v;if(this!==ye&&h>l&&s>=0&&(h=l),h!==this._tTime||o||u){if(a!==this._time&&c&&(h+=this._time-a,s+=this._time-a),d=h,M=this._start,S=this._ts,g=!S,u&&(c||(a=this._zTime),(s||!r)&&(this._zTime=s)),this._repeat){if(y=this._yoyo,m=c+this._rDelay,this._repeat<-1&&s<0)return this.totalTime(m*100+s,r,o);if(d=xe(h%m),h===l?(_=this._repeat,d=c):(w=xe(h/m),_=~~w,_&&_===w&&(d=c,_--),d>c&&(d=c)),w=Xs(this._tTime,m),!a&&this._tTime&&w!==_&&this._tTime-w*m-this._dur<=0&&(w=_),y&&_&1&&(d=c-d,v=1),_!==w&&!this._lock){var b=y&&w&1,C=b===(y&&_&1);if(_<w&&(b=!b),a=b?0:h%c?c:h,this._lock=1,this.render(a||(v?0:xe(_*m)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&bn(this,"onRepeat"),this.vars.repeatRefresh&&!v&&(this.invalidate()._lock=1,w=_),a&&a!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,C&&(this._lock=2,a=b?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!v&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(x=ag(this,xe(a),xe(d)),x&&(h-=d-(d=x._start))),this._tTime=h,this._time=d,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=s,a=0),!a&&h&&c&&!r&&!w&&(bn(this,"onStart"),this._tTime!==h))return this;if(d>=a&&s>=0)for(f=this._first;f;){if(p=f._next,(f._act||d>=f._start)&&f._ts&&x!==f){if(f.parent!==this)return this.render(s,r,o);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,r,o),d!==this._time||!this._ts&&!g){x=0,p&&(h+=this._zTime=-oe);break}}f=p}else{f=this._last;for(var A=s<0?s:d;f;){if(p=f._prev,(f._act||A<=f._end)&&f._ts&&x!==f){if(f.parent!==this)return this.render(s,r,o);if(f.render(f._ts>0?(A-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(A-f._start)*f._ts,r,o||We&&eh(f)),d!==this._time||!this._ts&&!g){x=0,p&&(h+=this._zTime=A?-oe:oe);break}}f=p}}if(x&&!r&&(this.pause(),x.render(d>=a?0:-oe)._zTime=d>=a?1:-1,this._ts))return this._start=M,ta(this),this.render(s,r,o);this._onUpdate&&!r&&bn(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(M===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((s||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&$i(this,1),!r&&!(s<0&&!a)&&(h||a||!l)&&(bn(this,h===l&&s>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(s,r){var o=this;if(Ai(r)||(r=Bn(this,r,s)),!(s instanceof Hr)){if(nn(s))return s.forEach(function(a){return o.add(a,r)}),this;if(Be(s))return this.addLabel(s,r);if(Ee(s))s=Pe.delayedCall(0,s);else return this}return this!==s?ai(this,s,r):this},e.getChildren=function(s,r,o,a){s===void 0&&(s=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-zn);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Pe?r&&l.push(c):(o&&l.push(c),s&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},e.getById=function(s){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===s)return r[o]},e.remove=function(s){return Be(s)?this.removeLabel(s):Ee(s)?this.killTweensOf(s):(s.parent===this&&Jo(this,s),s===this._recent&&(this._recent=this._last),vs(this))},e.totalTime=function(s,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=xe(pn.time-(this._ts>0?s/this._ts:(this.totalDuration()-s)/-this._ts))),i.prototype.totalTime.call(this,s,r),this._forcing=0,this):this._tTime},e.addLabel=function(s,r){return this.labels[s]=Bn(this,r),this},e.removeLabel=function(s){return delete this.labels[s],this},e.addPause=function(s,r,o){var a=Pe.delayedCall(0,r||zr,o);return a.data="isPause",this._hasPause=1,ai(this,a,Bn(this,s))},e.removePause=function(s){var r=this._first;for(s=Bn(this,s);r;)r._start===s&&r.data==="isPause"&&$i(r),r=r._next},e.killTweensOf=function(s,r,o){for(var a=this.getTweensOf(s,o),l=a.length;l--;)Gi!==a[l]&&a[l].kill(s,r);return this},e.getTweensOf=function(s,r){for(var o=[],a=kn(s),l=this._first,c=Ai(r),h;l;)l instanceof Pe?tg(l._targets,a)&&(c?(!Gi||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(h=l.getTweensOf(a,r)).length&&o.push.apply(o,h),l=l._next;return o},e.tweenTo=function(s,r){r=r||{};var o=this,a=Bn(o,s),l=r,c=l.startAt,h=l.onStart,u=l.onStartParams,d=l.immediateRender,f,p=Pe.to(o,En({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||oe,onStart:function(){if(o.pause(),!f){var m=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());p._dur!==m&&$s(p,m,0,1).render(p._time,!0,!0),f=1}h&&h.apply(p,u||[])}},r));return d?p.render(0):p},e.tweenFromTo=function(s,r,o){return this.tweenTo(r,En({startAt:{time:Bn(this,s)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(s){return s===void 0&&(s=this._time),Rd(this,Bn(this,s))},e.previousLabel=function(s){return s===void 0&&(s=this._time),Rd(this,Bn(this,s),1)},e.currentLabel=function(s){return arguments.length?this.seek(s,!0):this.previousLabel(this._time+oe)},e.shiftChildren=function(s,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(s=xe(s);a;)a._start>=o&&(a._start+=s,a._end+=s),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=s);return vs(this)},e.invalidate=function(s){var r=this._first;for(this._lock=0;r;)r.invalidate(s),r=r._next;return i.prototype.invalidate.call(this,s)},e.clear=function(s){s===void 0&&(s=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),s&&(this.labels={}),vs(this)},e.totalDuration=function(s){var r=0,o=this,a=o._last,l=zn,c,h,u;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-s:s));if(o._dirty){for(u=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,ai(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(r-=h,(!u&&!o._dp||u&&u.smoothChildTiming)&&(o._start+=xe(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;$s(o,o===ye&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(s){if(ye._ts&&(Bd(ye,Yo(s,ye)),Od=pn.frame),pn.frame>=bd){bd+=gn.autoSleep||120;var r=ye._first;if((!r||!r._ts)&&gn.autoSleep&&pn._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||pn.sleep()}}},t})(Hr);En(en.prototype,{_lock:0,_hasPause:0,_forcing:0});var bg=function(t,e,n,s,r,o,a){var l=new hn(this._pt,t,e,0,1,lh,null,r),c=0,h=0,u,d,f,p,_,m,g,x;for(l.b=n,l.e=s,n+="",s+="",(g=~s.indexOf("random("))&&(s=Zs(s)),o&&(x=[n,s],o(x,t,e),n=x[0],s=x[1]),d=n.match(Dc)||[];u=Dc.exec(s);)p=u[0],_=s.substring(c,u.index),f?f=(f+1)%5:_.substr(-5)==="rgba("&&(f=1),p!==d[h++]&&(m=parseFloat(d[h-1])||0,l._pt={_next:l._pt,p:_||h===1?_:",",s:m,c:p.charAt(1)==="="?Ms(m,p)-m:parseFloat(p)-m,m:f&&f<4?Math.round:0},c=Dc.lastIndex);return l.c=c<s.length?s.substring(c,s.length):"",l.fp=a,(qc.test(s)||g)&&(l.e=0),this._pt=l,l},sh=function(t,e,n,s,r,o,a,l,c,h){Ee(s)&&(s=s(r||0,t,o));var u=t[e],d=n!=="get"?n:Ee(u)?c?t[e.indexOf("set")||!Ee(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():u,f=Ee(u)?c?Cg:rf:ah,p;if(Be(s)&&(~s.indexOf("random(")&&(s=Zs(s)),s.charAt(1)==="="&&(p=Ms(d,s)+(Xe(d)||0),(p||p===0)&&(s=p))),!h||d!==s||Xc)return!isNaN(d*s)&&s!==""?(p=new hn(this._pt,t,e,+d||0,s-(d||0),typeof u=="boolean"?Dg:of,0,f),c&&(p.fp=c),a&&p.modifier(a,this,t),this._pt=p):(!u&&!(e in t)&&Qo(e,s),bg.call(this,t,e,d,s,f,l||gn.stringFilter,c))},Tg=function(t,e,n,s,r){if(Ee(t)&&(t=Fr(t,r,e,n,s)),!li(t)||t.style&&t.nodeType||nn(t)||Ld(t))return Be(t)?Fr(t,r,e,n,s):t;var o={},a;for(a in t)o[a]=Fr(t[a],r,e,n,s);return o},rh=function(t,e,n,s,r,o){var a,l,c,h;if(fn[t]&&(a=new fn[t]).init(r,a.rawVars?e[t]:Tg(e[t],s,r,o,n),n,s,o)!==!1&&(n._pt=l=new hn(n._pt,r,t,0,1,a.render,a,0,a.priority),n!==Gs))for(c=n._ptLookup[n._targets.indexOf(r)],h=a._props.length;h--;)c[a._props[h]]=l;return a},Gi,Xc,oh=function i(t,e,n){var s=t.vars,r=s.ease,o=s.startAt,a=s.immediateRender,l=s.lazy,c=s.onUpdate,h=s.runBackwards,u=s.yoyoEase,d=s.keyframes,f=s.autoRevert,p=t._dur,_=t._startAt,m=t._targets,g=t.parent,x=g&&g.data==="nested"?g.vars.targets:m,S=t._overwrite==="auto"&&!$c,M=t.timeline,w=s.easeReverse||u,y,v,b,C,A,U,B,I,P,L,z,F,Z;if(M&&(!d||!r)&&(r="none"),t._ease=xs(r,Or.ease),t._rEase=w&&(xs(w)||t._ease),t._from=!M&&!!s.runBackwards,t._from&&(t.ratio=1),!M||d&&!s.stagger){if(I=m[0]?Xi(m[0]).harness:0,F=I&&s[I.prop],y=$o(s,Kc),_&&(_._zTime<0&&_.progress(1),e<0&&h&&a&&!f?_.render(-1,!0):_.revert(h&&p?Ho:Q0),_._lazy=0),o){if($i(t._startAt=Pe.set(m,En({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!_&&mn(l),startAt:null,delay:0,onUpdate:c&&function(){return bn(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(We||!a&&!f)&&t._startAt.revert(Ho),a&&p&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&p&&!_){if(e&&(a=!1),b=En({overwrite:!1,data:"isFromStart",lazy:a&&!_&&mn(l),immediateRender:a,stagger:0,parent:g},y),F&&(b[I.prop]=F),$i(t._startAt=Pe.set(m,b)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(We?t._startAt.revert(Ho):t._startAt.render(-1,!0)),t._zTime=e,!a)i(t._startAt,oe,oe);else if(!e)return}for(t._pt=t._ptCache=0,l=p&&mn(l)||l&&!p,v=0;v<m.length;v++){if(A=m[v],B=A._gsap||Jc(m)[v]._gsap,t._ptLookup[v]=L={},kc[B.id]&&Wi.length&&Xo(),z=x===m?v:x.indexOf(A),I&&(P=new I).init(A,F||y,t,z,x)!==!1&&(t._pt=C=new hn(t._pt,A,P.name,0,1,P.render,P,0,P.priority),P._props.forEach(function($){L[$]=C}),P.priority&&(U=1)),!I||F)for(b in y)fn[b]&&(P=rh(b,y,t,z,A,x))?P.priority&&(U=1):L[b]=C=sh.call(t,A,b,"get",y[b],z,x,0,s.stringFilter);t._op&&t._op[v]&&t.kill(A,t._op[v]),S&&t._pt&&(Gi=t,ye.killTweensOf(A,L,t.globalTime(e)),Z=!t.parent,Gi=0),t._pt&&l&&(kc[B.id]=1)}U&&hh(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!Z,d&&e<=0&&M.render(zn,!0,!0)},Eg=function(t,e,n,s,r,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,u,d,f;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,f=t._targets.length;f--;){if(h=d[f][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return Xc=1,t.vars[e]="+=0",oh(t,a),Xc=0,l?Br(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(f=c.length;f--;)u=c[f],h=u._pt||u,h.s=(s||s===0)&&!r?s:h.s+(s||0)+o*h.c,h.c=n-h.s,u.e&&(u.e=Ae(n)+Xe(u.e)),u.b&&(u.b=h.s+Xe(u.b))},Ag=function(t,e){var n=t[0]?Xi(t[0]).harness:0,s=n&&n.aliases,r,o,a,l;if(!s)return e;r=Ws({},e);for(o in s)if(o in r)for(l=s[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},Rg=function(t,e,n,s){var r=e.ease||s||"power1.inOut",o,a;if(nn(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:r})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:r})},Fr=function(t,e,n,s,r){return Ee(t)?t.call(e,n,s,r):Be(t)&&~t.indexOf("random(")?Zs(t):t},qo=Qc+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",sf={};cn(qo+",id,stagger,delay,duration,paused,scrollTrigger",function(i){return sf[i]=1});qo=qo.split(",");var Pe=(function(i){Dd(t,i);function t(n,s,r,o){var a;typeof s=="number"&&(r.duration=s,s=r,r=null),a=i.call(this,o?s:Ur(s))||this;var l=a.vars,c=l.duration,h=l.delay,u=l.immediateRender,d=l.stagger,f=l.overwrite,p=l.keyframes,_=l.defaults,m=l.scrollTrigger,g=s.parent||ye,x=(nn(n)||Ld(n)?Ai(n[0]):"length"in s)?[n]:kn(n),S,M,w,y,v,b,C,A;if(a._targets=x.length?Jc(x):Br("GSAP target "+n+" not found. https://gsap.com",!gn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,p||d||ko(c)||ko(h)){s=a.vars;var U=s.easeReverse||s.yoyoEase;if(S=a.timeline=new en({data:"nested",defaults:_||{},targets:g&&g.data==="nested"?g.vars.targets:x}),S.kill(),S.parent=S._dp=Ti(a),S._start=0,d||ko(c)||ko(h)){if(y=x.length,C=d&&Yd(d),li(d))for(v in d)~qo.indexOf(v)&&(A||(A={}),A[v]=d[v]);for(M=0;M<y;M++)w=$o(s,sf),w.stagger=0,U&&(w.easeReverse=U),A&&Ws(w,A),b=x[M],w.duration=+Fr(c,Ti(a),M,b,x),w.delay=(+Fr(h,Ti(a),M,b,x)||0)-a._delay,!d&&y===1&&w.delay&&(a._delay=h=w.delay,a._start+=h,w.delay=0),S.to(b,w,C?C(M,b,x):0),S._ease=Qt.none;S.duration()?c=h=0:a.timeline=0}else if(p){Ur(En(S.vars.defaults,{ease:"none"})),S._ease=xs(p.ease||s.ease||"none");var B=0,I,P,L;if(nn(p))p.forEach(function(z){return S.to(x,z,">")}),S.duration();else{w={};for(v in p)v==="ease"||v==="easeEach"||Rg(v,p[v],w,p.easeEach);for(v in w)for(I=w[v].sort(function(z,F){return z.t-F.t}),B=0,M=0;M<I.length;M++)P=I[M],L={ease:P.e,duration:(P.t-(M?I[M-1].t:0))/100*c},L[v]=P.v,S.to(x,L,B),B+=L.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||a.duration(c=S.duration())}else a.timeline=0;return f===!0&&!$c&&(Gi=Ti(a),ye.killTweensOf(x),Gi=0),ai(g,Ti(a),r),s.reversed&&a.reverse(),s.paused&&a.paused(!0),(u||!c&&!p&&a._start===xe(g._time)&&mn(u)&&sg(Ti(a))&&g.data!=="nested")&&(a._tTime=-oe,a.render(Math.max(0,-h)||0)),m&&Gd(Ti(a),m),a}var e=t.prototype;return e.render=function(s,r,o){var a=this._time,l=this._tDur,c=this._dur,h=s<0,u=s>l-oe&&!h?l:s<oe?0:s,d,f,p,_,m,g,x,S;if(!c)og(this,s,r,o);else if(u!==this._tTime||!s||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(d=u,S=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(_*100+s,r,o);if(d=xe(u%_),u===l?(p=this._repeat,d=c):(m=xe(u/_),p=~~m,p&&p===m?(d=c,p--):d>c&&(d=c)),g=this._yoyo&&p&1,g&&(d=c-d),m=Xs(this._tTime,_),d===a&&!o&&this._initted&&p===m)return this._tTime=u,this;p!==m&&this.vars.repeatRefresh&&!g&&!this._lock&&d!==_&&this._initted&&(this._lock=o=1,this.render(xe(_*p),!0).invalidate()._lock=0)}if(!this._initted){if(Wd(this,h?s:d,o,r,u))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(s,r,o)}if(this._rEase){var M=d<a;if(M!==this._inv){var w=M?a:c-a;this._inv=M,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=w?(M?-1:1)/w:0,this._invScale=M?-this.ratio:1-this.ratio,this._invEase=M?this._rEase:this._ease}this.ratio=x=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=x=this._ease(d/c);if(this._from&&(this.ratio=x=1-x),this._tTime=u,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&u&&!r&&!m&&(bn(this,"onStart"),this._tTime!==u))return this;for(f=this._pt;f;)f.r(x,f.d),f=f._next;S&&S.render(s<0?s:S._dur*S._ease(d/this._dur),r,o)||this._startAt&&(this._zTime=s),this._onUpdate&&!r&&(h&&Hc(this,s,r,o),bn(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!r&&this.parent&&bn(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&Hc(this,s,!0,!0),(s||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&$i(this,1),!r&&!(h&&!a)&&(u||a||g)&&(bn(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(s){return(!s||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(s),i.prototype.invalidate.call(this,s)},e.resetTo=function(s,r,o,a,l){kr||pn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||oh(this,c),h=this._ease(c/this._dur),Eg(this,s,r,o,a,h,c,l)?this.resetTo(s,r,o,a,1):(ea(this,0),this.parent||Hd(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(s,r){if(r===void 0&&(r="all"),!s&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Ir(this):this.scrollTrigger&&this.scrollTrigger.kill(!!We),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(s,r,Gi&&Gi.vars.overwrite!==!0)._first||Ir(this),this.parent&&o!==this.timeline.totalDuration()&&$s(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=s?kn(s):a,c=this._ptLookup,h=this._pt,u,d,f,p,_,m,g;if((!r||r==="all")&&ng(a,l))return r==="all"&&(this._pt=0),Ir(this);for(u=this._op=this._op||[],r!=="all"&&(Be(r)&&(_={},cn(r,function(x){return _[x]=1}),r=_),r=Ag(a,r)),g=a.length;g--;)if(~l.indexOf(a[g])){d=c[g],r==="all"?(u[g]=r,p=d,f={}):(f=u[g]=u[g]||{},p=r);for(_ in p)m=d&&d[_],m&&((!("kill"in m.d)||m.d.kill(_)===!0)&&Jo(this,m,"_pt"),delete d[_]),f!=="all"&&(f[_]=1)}return this._initted&&!this._pt&&h&&Ir(this),this},t.to=function(s,r){return new t(s,r,arguments[2])},t.from=function(s,r){return Nr(1,arguments)},t.delayedCall=function(s,r,o,a){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:s,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(s,r,o){return Nr(2,arguments)},t.set=function(s,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(s,r)},t.killTweensOf=function(s,r,o){return ye.killTweensOf(s,r,o)},t})(Hr);En(Pe.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});cn("staggerTo,staggerFrom,staggerFromTo",function(i){Pe[i]=function(){var t=new en,e=Vc.call(arguments,0);return e.splice(i==="staggerFromTo"?5:4,0,0),t[i].apply(t,e)}});var ah=function(t,e,n){return t[e]=n},rf=function(t,e,n){return t[e](n)},Cg=function(t,e,n,s){return t[e](s.fp,n)},Pg=function(t,e,n){return t.setAttribute(e,n)},na=function(t,e){return Ee(t[e])?rf:Ko(t[e])&&t.setAttribute?Pg:ah},of=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},Dg=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},lh=function(t,e){var n=e._pt,s="";if(!t&&e.b)s=e.b;else if(t===1&&e.e)s=e.e;else{for(;n;)s=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+s,n=n._next;s+=e.c}e.set(e.t,e.p,s,e)},ch=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},Ig=function(t,e,n,s){for(var r=this._pt,o;r;)o=r._next,r.p===s&&r.modifier(t,e,n),r=o},Lg=function(t){for(var e=this._pt,n,s;e;)s=e._next,e.p===t&&!e.op||e.op===t?Jo(this,e,"_pt"):e.dep||(n=1),e=s;return!n},Ug=function(t,e,n,s){s.mSet(t,e,s.m.call(s.tween,n,s.mt),s)},hh=function(t){for(var e=t._pt,n,s,r,o;e;){for(n=e._next,s=r;s&&s.pr>e.pr;)s=s._next;(e._prev=s?s._prev:o)?e._prev._next=e:r=e,(e._next=s)?s._prev=e:o=e,e=n}t._pt=r},hn=(function(){function i(e,n,s,r,o,a,l,c,h){this.t=n,this.s=r,this.c=o,this.p=s,this.r=a||of,this.d=l||this,this.set=c||ah,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=i.prototype;return t.modifier=function(n,s,r){this.mSet=this.mSet||this.set,this.set=Ug,this.m=n,this.mt=r,this.tween=s},i})();cn(Qc+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(i){return Kc[i]=1});Tn.TweenMax=Tn.TweenLite=Pe;Tn.TimelineLite=Tn.TimelineMax=en;ye=new en({sortChildren:!1,defaults:Or,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});gn.stringFilter=nh;var ys=[],Go={},Ng=[],Pd=0,Fg=0,Fc=function(t){return(Go[t]||Ng).map(function(e){return e()})},Vr=function(){var t=Date.now(),e=[];t-Pd>2&&(Fc("matchMediaInit"),ys.forEach(function(n){var s=n.queries,r=n.conditions,o,a,l,c;for(a in s)o=oi.matchMedia(s[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),Fc("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(s){return n.add(null,s)})}),Pd=t,Fc("matchMedia"))},af=(function(){function i(e,n){this.selector=n&&Gc(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Fg++,e&&this.add(e)}var t=i.prototype;return t.add=function(n,s,r){Ee(n)&&(r=s,s=n,n=Ee);var o=this,a=function(){var c=ge,h=o.selector,u;return c&&c!==o&&c.data.push(o),r&&(o.selector=Gc(r)),ge=o,u=s.apply(o,arguments),Ee(u)&&o._r.push(u),ge=c,o.selector=h,o.isReverted=!1,u};return o.last=a,n===Ee?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var s=ge;ge=null,n(this),ge=s},t.getTweens=function(){var n=[];return this.data.forEach(function(s){return s instanceof i?n.push.apply(n,s.getTweens()):s instanceof Pe&&!(s.parent&&s.parent.data==="nested")&&n.push(s)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,s){var r=this;if(n?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof en?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Pe)&&c.revert&&c.revert(n);r._r.forEach(function(h){return h(n,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),s){for(var o=ys.length;o--;)ys[o].id===this.id&&ys.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Vr):a.removeEventListener("change",Vr)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},i})(),Og=(function(){function i(e){this.contexts=[],this.scope=e,ge&&ge.data.push(this)}var t=i.prototype;return t.add=function(n,s,r){li(n)||(n={matches:n});var o=new af(0,r||this.scope),a=o.conditions={},l,c,h;ge&&!o.selector&&(o.selector=ge.selector),this.contexts.push(o),s=o.add("onMatch",s),o.queries=n;for(c in n)c==="all"?h=1:(l=oi.matchMedia(n[c]),l&&(ys.indexOf(o)<0&&ys.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(Vr):l.addEventListener("change",Vr),(o._mqs||(o._mqs=[])).push(l)));return h&&s(o,function(u){return o.add(null,u)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(s){return s.kill(n,!0)})},i})(),jo={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(s){return Jd(s)})},timeline:function(t){return new en(t)},getTweensOf:function(t,e){return ye.getTweensOf(t,e)},getProperty:function(t,e,n,s){Be(t)&&(t=kn(t)[0]);var r=Xi(t||{}).get,o=n?kd:zd;return n==="native"&&(n=""),t&&(e?o((fn[e]&&fn[e].get||r)(t,e,n,s)):function(a,l,c){return o((fn[a]&&fn[a].get||r)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=kn(t),t.length>1){var s=t.map(function(h){return sn.quickSetter(h,e,n)}),r=s.length;return function(h){for(var u=r;u--;)s[u](h)}}t=t[0]||{};var o=fn[e],a=Xi(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(h){var u=new o;Gs._pt=0,u.init(t,n?h+n:h,Gs,0,[t]),u.render(1,u),Gs._pt&&ch(1,Gs)}:a.set(t,l);return o?c:function(h){return c(t,l,n?h+n:h,a,1)}},quickTo:function(t,e,n){var s,r=sn.to(t,En((s={},s[e]="+=0.1",s.paused=!0,s.stagger=0,s),n||{})),o=function(l,c,h){return r.resetTo(e,l,c,h)};return o.tween=r,o},isTweening:function(t){return ye.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=xs(t.ease,Or.ease)),Td(Or,t||{})},config:function(t){return Td(gn,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,s=t.plugins,r=t.defaults,o=t.extendTimeline;(s||"").split(",").forEach(function(a){return a&&!fn[a]&&!Tn[a]&&Br(e+" effect requires "+a+" plugin.")}),Ic[e]=function(a,l,c){return n(kn(a),En(l||{},r),c)},o&&(en.prototype[e]=function(a,l,c){return this.add(Ic[e](a,li(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){Qt[t]=xs(e)},parseEase:function(t,e){return arguments.length?xs(t,e):Qt},getById:function(t){return ye.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new en(t),s,r;for(n.smoothChildTiming=mn(t.smoothChildTiming),ye.remove(n),n._dp=0,n._time=n._tTime=ye._time,s=ye._first;s;)r=s._next,(e||!(!s._dur&&s instanceof Pe&&s.vars.onComplete===s._targets[0]))&&ai(n,s,s._start-s._delay),s=r;return ai(ye,n,0),n},context:function(t,e){return t?new af(t,e):ge},matchMedia:function(t){return new Og(t)},matchMediaRefresh:function(){return ys.forEach(function(t){var e=t.conditions,n,s;for(s in e)e[s]&&(e[s]=!1,n=1);n&&t.revert()})||Vr()},addEventListener:function(t,e){var n=Go[t]||(Go[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Go[t],s=n&&n.indexOf(e);s>=0&&n.splice(s,1)},utils:{wrap:pg,wrapYoyo:mg,distribute:Yd,random:qd,snap:Zd,normalize:fg,getUnit:Xe,clamp:cg,splitColor:tf,toArray:kn,selector:Gc,mapRange:Kd,pipe:ug,unitize:dg,interpolate:gg,shuffle:$d},install:Nd,effects:Ic,ticker:pn,updateRoot:en.updateRoot,plugins:fn,globalTimeline:ye,core:{PropTween:hn,globals:Fd,Tween:Pe,Timeline:en,Animation:Hr,getCache:Xi,_removeLinkedListItem:Jo,reverting:function(){return We},context:function(t){return t&&ge&&(ge.data.push(t),t._ctx=ge),ge},suppressOverwrites:function(t){return $c=t}}};cn("to,from,fromTo,delayedCall,set,killTweensOf",function(i){return jo[i]=Pe[i]});pn.add(en.updateRoot);Gs=jo.to({},{duration:0});var Bg=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},zg=function(t,e){var n=t._targets,s,r,o;for(s in e)for(r=n.length;r--;)o=t._ptLookup[r][s],o&&(o=o.d)&&(o._pt&&(o=Bg(o,s)),o&&o.modifier&&o.modifier(e[s],t,n[r],s))},Oc=function(t,e){return{name:t,headless:1,rawVars:1,init:function(s,r,o){o._onInit=function(a){var l,c;if(Be(r)&&(l={},cn(r,function(h){return l[h]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}zg(a,r)}}}},sn=jo.registerPlugin({name:"attr",init:function(t,e,n,s,r){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],s,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)We?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},Oc("roundProps",Wc),Oc("modifiers"),Oc("snap",Zd))||jo;Pe.version=en.version=sn.version="3.15.1";Ud=1;Yc()&&Ys();var kg=Qt.Power0,Hg=Qt.Power1,Vg=Qt.Power2,Gg=Qt.Power3,Wg=Qt.Power4,Xg=Qt.Linear,$g=Qt.Quad,Yg=Qt.Cubic,Zg=Qt.Quart,qg=Qt.Quint,jg=Qt.Strong,Kg=Qt.Elastic,Qg=Qt.Back,Jg=Qt.SteppedEase,t_=Qt.Bounce,e_=Qt.Sine,n_=Qt.Expo,i_=Qt.Circ;var lf,Zi,js,gh,As,s_,cf,_h,r_=function(){return typeof window<"u"},Ci={},Es=180/Math.PI,Ks=Math.PI/180,qs=Math.atan2,hf=1e8,vh=/([A-Z])/g,o_=/(left|right|width|margin|padding|x)/i,a_=/[\s,\(]\S/,ci={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},dh=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},l_=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},c_=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},h_=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},u_=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},vf=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},xf=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},d_=function(t,e,n){return t.style[e]=n},f_=function(t,e,n){return t.style.setProperty(e,n)},p_=function(t,e,n){return t._gsap[e]=n},m_=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},g_=function(t,e,n,s,r){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},__=function(t,e,n,s,r){var o=t._gsap;o[e]=n,o.renderTransform(r,o)},Se="transform",_n=Se+"Origin",v_=function i(t,e){var n=this,s=this.target,r=s.style,o=s._gsap;if(t in Ci&&r){if(this.tfm=this.tfm||{},t!=="transform")t=ci[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=Ri(s,a)}):this.tfm[t]=o.x?o[t]:Ri(s,t),t===_n&&(this.tfm.zOrigin=o.zOrigin);else return ci.transform.split(",").forEach(function(a){return i.call(n,a,e)});if(this.props.indexOf(Se)>=0)return;o.svg&&(this.svgo=s.getAttribute("data-svg-origin"),this.props.push(_n,e,"")),t=Se}(r||e)&&this.props.push(t,e,r[t])},yf=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},x_=function(){var t=this.props,e=this.target,n=e.style,s=e._gsap,r,o;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?e[t[r]](t[r+2]):e[t[r]]=t[r+2]:t[r+2]?n[t[r]]=t[r+2]:n.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(vh,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)s[o]=this.tfm[o];s.svg&&(s.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=_h(),(!r||!r.isStart)&&!n[Se]&&(yf(n),s.zOrigin&&n[_n]&&(n[_n]+=" "+s.zOrigin+"px",s.zOrigin=0,s.renderTransform()),s.uncache=1)}},Sf=function(t,e){var n={target:t,props:[],revert:x_,save:v_};return t._gsap||sn.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(s){return n.save(s)}),n},Mf,fh=function(t,e){var n=Zi.createElementNS?Zi.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Zi.createElement(t);return n&&n.style?n:Zi.createElement(t)},An=function i(t,e,n){var s=getComputedStyle(t);return s[e]||s.getPropertyValue(e.replace(vh,"-$1").toLowerCase())||s.getPropertyValue(e)||!n&&i(t,Qs(e)||e,1)||""},uf="O,Moz,ms,Ms,Webkit".split(","),Qs=function(t,e,n){var s=e||As,r=s.style,o=5;if(t in r&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(uf[o]+t in r););return o<0?null:(o===3?"ms":o>=0?uf[o]:"")+t},ph=function(){r_()&&window.document&&(lf=window,Zi=lf.document,js=Zi.documentElement,As=fh("div")||{style:{}},s_=fh("div"),Se=Qs(Se),_n=Se+"Origin",As.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Mf=!!Qs("perspective"),_h=sn.core.reverting,gh=1)},df=function(t){var e=t.ownerSVGElement,n=fh("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),s=t.cloneNode(!0),r;s.style.display="block",n.appendChild(s),js.appendChild(n);try{r=s.getBBox()}catch{}return n.removeChild(s),js.removeChild(n),r},ff=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},wf=function(t){var e,n;try{e=t.getBBox()}catch{e=df(t),n=1}return e&&(e.width||e.height)||n||(e=df(t)),e&&!e.width&&!e.x&&!e.y?{x:+ff(t,["x","cx","x1"])||0,y:+ff(t,["y","cy","y1"])||0,width:0,height:0}:e},bf=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&wf(t))},ji=function(t,e){if(e){var n=t.style,s;e in Ci&&e!==_n&&(e=Se),n.removeProperty?(s=e.substr(0,2),(s==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(s==="--"?e:e.replace(vh,"-$1").toLowerCase())):n.removeAttribute(e)}},qi=function(t,e,n,s,r,o){var a=new hn(t._pt,e,n,0,1,o?xf:vf);return t._pt=a,a.b=s,a.e=r,t._props.push(n),a},pf={deg:1,rad:1,turn:1},y_={grid:1,flex:1},Ki=function i(t,e,n,s){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",a=As.style,l=o_.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),u=100,d=s==="px",f=s==="%",p,_,m,g;if(s===o||!r||pf[s]||pf[o])return r;if(o!=="px"&&!d&&(r=i(t,e,n,"px")),g=t.getCTM&&bf(t),(f||o==="%")&&(Ci[e]||~e.indexOf("adius")))return p=g?t.getBBox()[l?"width":"height"]:t[h],Ae(f?r/p*u:r/100*p);if(a[l?"width":"height"]=u+(d?o:s),_=s!=="rem"&&~e.indexOf("adius")||s==="em"&&t.appendChild&&!c?t:t.parentNode,g&&(_=(t.ownerSVGElement||{}).parentNode),(!_||_===Zi||!_.appendChild)&&(_=Zi.body),m=_._gsap,m&&f&&m.width&&l&&m.time===pn.time&&!m.uncache)return Ae(r/m.width*u);if(f&&(e==="height"||e==="width")){var x=t.style[e];t.style[e]=u+s,p=t[h],x?t.style[e]=x:ji(t,e)}else(f||o==="%")&&!y_[An(_,"display")]&&(a.position=An(t,"position")),_===t&&(a.position="static"),_.appendChild(As),p=As[h],_.removeChild(As),a.position="absolute";return l&&f&&(m=Xi(_),m.time=pn.time,m.width=_[h]),Ae(d?p*r/u:p&&r?u/p*r:0)},Ri=function(t,e,n,s){var r;return gh||ph(),e in ci&&e!=="transform"&&(e=ci[e],~e.indexOf(",")&&(e=e.split(",")[0])),Ci[e]&&e!=="transform"?(r=$r(t,s),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:sa(An(t,_n))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||s||~(r+"").indexOf("calc("))&&(r=ia[e]&&ia[e](t,e,n)||An(t,e)||th(t,e)||(e==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?Ki(t,e,r,n)+n:r},S_=function(t,e,n,s){if(!n||n==="none"){var r=Qs(e,t,1),o=r&&An(t,r,1);o&&o!==n?(e=r,n=o):e==="borderColor"&&(n=An(t,"borderTopColor"))}var a=new hn(this._pt,t.style,e,0,1,lh),l=0,c=0,h,u,d,f,p,_,m,g,x,S,M,w;if(a.b=n,a.e=s,n+="",s+="",s.substring(0,6)==="var(--"&&(s=An(t,s.substring(4,s.indexOf(")")))),s==="auto"&&(_=t.style[e],t.style[e]=s,s=An(t,e)||s,_?t.style[e]=_:ji(t,e)),h=[n,s],nh(h),n=h[0],s=h[1],d=n.match(Ss)||[],w=s.match(Ss)||[],w.length){for(;u=Ss.exec(s);)m=u[0],x=s.substring(l,u.index),p?p=(p+1)%5:(x.substr(-5)==="rgba("||x.substr(-5)==="hsla(")&&(p=1),m!==(_=d[c++]||"")&&(f=parseFloat(_)||0,M=_.substr((f+"").length),m.charAt(1)==="="&&(m=Ms(f,m)+M),g=parseFloat(m),S=m.substr((g+"").length),l=Ss.lastIndex-S.length,S||(S=S||gn.units[e]||M,l===s.length&&(s+=S,a.e+=S)),M!==S&&(f=Ki(t,e,_,S)||0),a._pt={_next:a._pt,p:x||c===1?x:",",s:f,c:g-f,m:p&&p<4||e==="zIndex"?Math.round:0});a.c=l<s.length?s.substring(l,s.length):""}else a.r=e==="display"&&s==="none"?xf:vf;return qc.test(s)&&(a.e=0),this._pt=a,a},mf={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},M_=function(t){var e=t.split(" "),n=e[0],s=e[1]||"50%";return(n==="top"||n==="bottom"||s==="left"||s==="right")&&(t=n,n=s,s=t),e[0]=mf[n]||n,e[1]=mf[s]||s,e.join(" ")},w_=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,s=n.style,r=e.u,o=n._gsap,a,l,c;if(r==="all"||r===!0)s.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],Ci[a]&&(l=1,a=a==="transformOrigin"?_n:Se),ji(n,a);l&&(ji(n,Se),o&&(o.svg&&n.removeAttribute("transform"),s.scale=s.rotate=s.translate="none",$r(n,1),o.uncache=1,yf(s)))}},ia={clearProps:function(t,e,n,s,r){if(r.data!=="isFromStart"){var o=t._pt=new hn(t._pt,e,n,0,0,w_);return o.u=s,o.pr=-10,o.tween=r,t._props.push(n),1}}},Xr=[1,0,0,1,0,0],Tf={},Ef=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},gf=function(t){var e=An(t,Se);return Ef(e)?Xr:e.substr(7).match(Zc).map(Ae)},xh=function(t,e){var n=t._gsap||Xi(t),s=t.style,r=gf(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Xr:r):(r===Xr&&!t.offsetParent&&t!==js&&!n.svg&&(l=s.display,s.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,js.appendChild(t)),r=gf(t),l?s.display=l:ji(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):js.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},mh=function(t,e,n,s,r,o){var a=t._gsap,l=r||xh(t,!0),c=a.xOrigin||0,h=a.yOrigin||0,u=a.xOffset||0,d=a.yOffset||0,f=l[0],p=l[1],_=l[2],m=l[3],g=l[4],x=l[5],S=e.split(" "),M=parseFloat(S[0])||0,w=parseFloat(S[1])||0,y,v,b,C;n?l!==Xr&&(v=f*m-p*_)&&(b=M*(m/v)+w*(-_/v)+(_*x-m*g)/v,C=M*(-p/v)+w*(f/v)-(f*x-p*g)/v,M=b,w=C):(y=wf(t),M=y.x+(~S[0].indexOf("%")?M/100*y.width:M),w=y.y+(~(S[1]||S[0]).indexOf("%")?w/100*y.height:w)),s||s!==!1&&a.smooth?(g=M-c,x=w-h,a.xOffset=u+(g*f+x*_)-g,a.yOffset=d+(g*p+x*m)-x):a.xOffset=a.yOffset=0,a.xOrigin=M,a.yOrigin=w,a.smooth=!!s,a.origin=e,a.originIsAbsolute=!!n,t.style[_n]="0px 0px",o&&(qi(o,a,"xOrigin",c,M),qi(o,a,"yOrigin",h,w),qi(o,a,"xOffset",u,a.xOffset),qi(o,a,"yOffset",d,a.yOffset)),t.setAttribute("data-svg-origin",M+" "+w)},$r=function(t,e){var n=t._gsap||new ih(t);if("x"in n&&!e&&!n.uncache)return n;var s=t.style,r=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=An(t,_n)||"0",h,u,d,f,p,_,m,g,x,S,M,w,y,v,b,C,A,U,B,I,P,L,z,F,Z,$,tt,ft,mt,Vt,q,ot;return h=u=d=_=m=g=x=S=M=0,f=p=1,n.svg=!!(t.getCTM&&bf(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(s[Se]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Se]!=="none"?l[Se]:"")),s.scale=s.rotate=s.translate="none"),v=xh(t,n.svg),n.svg&&(n.uncache?(Z=t.getBBox(),c=n.xOrigin-Z.x+"px "+(n.yOrigin-Z.y)+"px",F=""):F=!e&&t.getAttribute("data-svg-origin"),mh(t,F||c,!!F||n.originIsAbsolute,n.smooth!==!1,v)),w=n.xOrigin||0,y=n.yOrigin||0,v!==Xr&&(U=v[0],B=v[1],I=v[2],P=v[3],h=L=v[4],u=z=v[5],v.length===6?(f=Math.sqrt(U*U+B*B),p=Math.sqrt(P*P+I*I),_=U||B?qs(B,U)*Es:0,x=I||P?qs(I,P)*Es+_:0,x&&(p*=Math.abs(Math.cos(x*Ks))),n.svg&&(h-=w-(w*U+y*I),u-=y-(w*B+y*P))):(ot=v[6],Vt=v[7],tt=v[8],ft=v[9],mt=v[10],q=v[11],h=v[12],u=v[13],d=v[14],b=qs(ot,mt),m=b*Es,b&&(C=Math.cos(-b),A=Math.sin(-b),F=L*C+tt*A,Z=z*C+ft*A,$=ot*C+mt*A,tt=L*-A+tt*C,ft=z*-A+ft*C,mt=ot*-A+mt*C,q=Vt*-A+q*C,L=F,z=Z,ot=$),b=qs(-I,mt),g=b*Es,b&&(C=Math.cos(-b),A=Math.sin(-b),F=U*C-tt*A,Z=B*C-ft*A,$=I*C-mt*A,q=P*A+q*C,U=F,B=Z,I=$),b=qs(B,U),_=b*Es,b&&(C=Math.cos(b),A=Math.sin(b),F=U*C+B*A,Z=L*C+z*A,B=B*C-U*A,z=z*C-L*A,U=F,L=Z),m&&Math.abs(m)+Math.abs(_)>359.9&&(m=_=0,g=180-g),f=Ae(Math.sqrt(U*U+B*B+I*I)),p=Ae(Math.sqrt(z*z+ot*ot)),b=qs(L,z),x=Math.abs(b)>2e-4?b*Es:0,M=q?1/(q<0?-q:q):0),n.svg&&(F=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!Ef(An(t,Se)),F&&t.setAttribute("transform",F))),Math.abs(x)>90&&Math.abs(x)<270&&(r?(f*=-1,x+=_<=0?180:-180,_+=_<=0?180:-180):(p*=-1,x+=x<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=u-((n.yPercent=u&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-u)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=Ae(f),n.scaleY=Ae(p),n.rotation=Ae(_)+a,n.rotationX=Ae(m)+a,n.rotationY=Ae(g)+a,n.skewX=x+a,n.skewY=S+a,n.transformPerspective=M+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(s[_n]=sa(c)),n.xOffset=n.yOffset=0,n.force3D=gn.force3D,n.renderTransform=n.svg?T_:Mf?Af:b_,n.uncache=0,n},sa=function(t){return(t=t.split(" "))[0]+" "+t[1]},uh=function(t,e,n){var s=Xe(e);return Ae(parseFloat(e)+parseFloat(Ki(t,"x",n+"px",s)))+s},b_=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Af(t,e)},bs="0deg",Wr="0px",Ts=") ",Af=function(t,e){var n=e||this,s=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,h=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,_=n.scaleY,m=n.transformPerspective,g=n.force3D,x=n.target,S=n.zOrigin,M="",w=g==="auto"&&t&&t!==1||g===!0;if(S&&(u!==bs||h!==bs)){var y=parseFloat(h)*Ks,v=Math.sin(y),b=Math.cos(y),C;y=parseFloat(u)*Ks,C=Math.cos(y),o=uh(x,o,v*C*-S),a=uh(x,a,-Math.sin(y)*-S),l=uh(x,l,b*C*-S+S)}m!==Wr&&(M+="perspective("+m+Ts),(s||r)&&(M+="translate("+s+"%, "+r+"%) "),(w||o!==Wr||a!==Wr||l!==Wr)&&(M+=l!==Wr||w?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Ts),c!==bs&&(M+="rotate("+c+Ts),h!==bs&&(M+="rotateY("+h+Ts),u!==bs&&(M+="rotateX("+u+Ts),(d!==bs||f!==bs)&&(M+="skew("+d+", "+f+Ts),(p!==1||_!==1)&&(M+="scale("+p+", "+_+Ts),x.style[Se]=M||"translate(0, 0)"},T_=function(t,e){var n=e||this,s=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,h=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,_=n.yOrigin,m=n.xOffset,g=n.yOffset,x=n.forceCSS,S=parseFloat(o),M=parseFloat(a),w,y,v,b,C;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=Ks,c*=Ks,w=Math.cos(l)*u,y=Math.sin(l)*u,v=Math.sin(l-c)*-d,b=Math.cos(l-c)*d,c&&(h*=Ks,C=Math.tan(c-h),C=Math.sqrt(1+C*C),v*=C,b*=C,h&&(C=Math.tan(h),C=Math.sqrt(1+C*C),w*=C,y*=C)),w=Ae(w),y=Ae(y),v=Ae(v),b=Ae(b)):(w=u,b=d,y=v=0),(S&&!~(o+"").indexOf("px")||M&&!~(a+"").indexOf("px"))&&(S=Ki(f,"x",o,"px"),M=Ki(f,"y",a,"px")),(p||_||m||g)&&(S=Ae(S+p-(p*w+_*v)+m),M=Ae(M+_-(p*y+_*b)+g)),(s||r)&&(C=f.getBBox(),S=Ae(S+s/100*C.width),M=Ae(M+r/100*C.height)),C="matrix("+w+","+y+","+v+","+b+","+S+","+M+")",f.setAttribute("transform",C),x&&(f.style[Se]=C)},E_=function(t,e,n,s,r){var o=360,a=Be(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?Es:1),c=l-s,h=s+c+"deg",u,d;return a&&(u=r.split("_")[1],u==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),u==="cw"&&c<0?c=(c+o*hf)%o-~~(c/o)*o:u==="ccw"&&c>0&&(c=(c-o*hf)%o-~~(c/o)*o)),t._pt=d=new hn(t._pt,e,n,s,c,l_),d.e=h,d.u="deg",t._props.push(n),d},_f=function(t,e){for(var n in e)t[n]=e[n];return t},A_=function(t,e,n){var s=_f({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,h,u,d,f,p;s.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Se]=e,a=$r(n,1),ji(n,Se),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Se],o[Se]=e,a=$r(n,1),o[Se]=c);for(l in Ci)c=s[l],h=a[l],c!==h&&r.indexOf(l)<0&&(f=Xe(c),p=Xe(h),u=f!==p?Ki(n,l,c,p):parseFloat(c),d=parseFloat(h),t._pt=new hn(t._pt,a,l,u,d-u,dh),t._pt.u=p||0,t._props.push(l));_f(a,s)};cn("padding,margin,Width,Radius",function(i,t){var e="Top",n="Right",s="Bottom",r="Left",o=(t<3?[e,n,s,r]:[e+r,e+n,s+n,s+r]).map(function(a){return t<2?i+a:"border"+a+i});ia[t>1?"border"+i:i]=function(a,l,c,h,u){var d,f;if(arguments.length<4)return d=o.map(function(p){return Ri(a,p,c)}),f=d.join(" "),f.split(d[0]).length===5?d[0]:f;d=(h+"").split(" "),f={},o.forEach(function(p,_){return f[p]=d[_]=d[_]||d[(_-1)/2|0]}),a.init(l,f,u)}});var yh={name:"css",register:ph,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,s,r){var o=this._props,a=t.style,l=n.vars.startAt,c,h,u,d,f,p,_,m,g,x,S,M,w,y,v,b,C;gh||ph(),this.styles=this.styles||Sf(t),b=this.styles.props,this.tween=n;for(_ in e)if(_!=="autoRound"&&(h=e[_],!(fn[_]&&rh(_,e,n,s,t,r)))){if(f=typeof h,p=ia[_],f==="function"&&(h=h.call(n,s,t,r),f=typeof h),f==="string"&&~h.indexOf("random(")&&(h=Zs(h)),p)p(this,t,_,h,n)&&(v=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(_)+"").trim(),h+="",Ei.lastIndex=0,Ei.test(c)||(m=Xe(c),g=Xe(h),g?m!==g&&(c=Ki(t,_,c,g)+g):m&&(h+=m)),this.add(a,"setProperty",c,h,s,r,0,0,_),o.push(_),b.push(_,0,a[_]);else if(f!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,s,t,r):l[_],Be(c)&&~c.indexOf("random(")&&(c=Zs(c)),Xe(c+"")||c==="auto"||(c+=gn.units[_]||Xe(Ri(t,_))||""),(c+"").charAt(1)==="="&&(c=Ri(t,_))):c=Ri(t,_),d=parseFloat(c),x=f==="string"&&h.charAt(1)==="="&&h.substr(0,2),x&&(h=h.substr(2)),u=parseFloat(h),_ in ci&&(_==="autoAlpha"&&(d===1&&Ri(t,"visibility")==="hidden"&&u&&(d=0),b.push("visibility",0,a.visibility),qi(this,a,"visibility",d?"inherit":"hidden",u?"inherit":"hidden",!u)),_!=="scale"&&_!=="transform"&&(_=ci[_],~_.indexOf(",")&&(_=_.split(",")[0]))),S=_ in Ci,S){if(this.styles.save(_),C=h,f==="string"&&h.substring(0,6)==="var(--"){if(h=An(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var A=t.style.perspective;t.style.perspective=h,h=An(t,"perspective"),A?t.style.perspective=A:ji(t,"perspective")}u=parseFloat(h)}if(M||(w=t._gsap,w.renderTransform&&!e.parseTransform||$r(t,e.parseTransform),y=e.smoothOrigin!==!1&&w.smooth,M=this._pt=new hn(this._pt,a,Se,0,1,w.renderTransform,w,0,-1),M.dep=1),_==="scale")this._pt=new hn(this._pt,w,"scaleY",w.scaleY,(x?Ms(w.scaleY,x+u):u)-w.scaleY||0,dh),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){b.push(_n,0,a[_n]),h=M_(h),w.svg?mh(t,h,0,y,0,this):(g=parseFloat(h.split(" ")[2])||0,g!==w.zOrigin&&qi(this,w,"zOrigin",w.zOrigin,g),qi(this,a,_,sa(c),sa(h)));continue}else if(_==="svgOrigin"){mh(t,h,1,y,0,this);continue}else if(_ in Tf){E_(this,w,_,d,x?Ms(d,x+h):h);continue}else if(_==="smoothOrigin"){qi(this,w,"smooth",w.smooth,h);continue}else if(_==="force3D"){w[_]=h;continue}else if(_==="transform"){A_(this,h,t);continue}}else _ in a||(_=Qs(_)||_);if(S||(u||u===0)&&(d||d===0)&&!a_.test(h)&&_ in a)m=(c+"").substr((d+"").length),u||(u=0),g=Xe(h)||(_ in gn.units?gn.units[_]:m),m!==g&&(d=Ki(t,_,c,g)),this._pt=new hn(this._pt,S?w:a,_,d,(x?Ms(d,x+u):u)-d,!S&&(g==="px"||_==="zIndex")&&e.autoRound!==!1?u_:dh),this._pt.u=g||0,S&&C!==h?(this._pt.b=c,this._pt.e=C,this._pt.r=h_):m!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=c_);else if(_ in a)S_.call(this,t,_,c,x?x+h:h);else if(_ in t)this.add(t,_,c||t[_],x?x+h:h,s,r);else if(_!=="parseTransform"){Qo(_,h);continue}S||(_ in a?b.push(_,0,a[_]):typeof t[_]=="function"?b.push(_,2,t[_]()):b.push(_,1,c||t[_])),o.push(_)}}v&&hh(this)},render:function(t,e){if(e.tween._time||!_h())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Ri,aliases:ci,getSetter:function(t,e,n){var s=ci[e];return s&&s.indexOf(",")<0&&(e=s),e in Ci&&e!==_n&&(t._gsap.x||Ri(t,"x"))?n&&cf===n?e==="scale"?m_:p_:(cf=n||{})&&(e==="scale"?g_:__):t.style&&!Ko(t.style[e])?d_:~e.indexOf("-")?f_:na(t,e)},core:{_removeProperty:ji,_getMatrix:xh}};sn.utils.checkPrefix=Qs;sn.core.getStyleSaver=Sf;(function(i,t,e,n){var s=cn(i+","+t+","+e,function(r){Ci[r]=1});cn(t,function(r){gn.units[r]="deg",Tf[r]=1}),ci[s[13]]=i+","+t,cn(n,function(r){var o=r.split(":");ci[o[1]]=s[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");cn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(i){gn.units[i]="px"});sn.registerPlugin(yh);var qn=sn.registerPlugin(yh)||sn,I1=qn.core.Tween;var Rf="1.3.32";function Lf(i,t,e){return Math.max(i,Math.min(t,e))}function R_(i,t,e){return(1-e)*i+e*t}function C_(i,t,e,n){return R_(i,t,1-Math.exp(-e*n))}function Cf(i,t){return(i%t+t)%t}var P_=.05,D_=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(i){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=i;let e=Lf(0,this.currentTime/this.duration,1);t=e>=1;let n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=C_(this.value,this.to,this.lerp*60,i),Math.abs(this.to-this.value)<P_&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(i,t,{lerp:e,duration:n,easing:s,onStart:r,onUpdate:o}){this.from=this.value=i,this.to=t,this.lerp=e,this.duration=n,this.easing=s,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=o}};function I_(i,t){let e;return function(...n){clearTimeout(e),e=setTimeout(()=>{e=void 0,i.apply(this,n)},t)}}var L_=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(i,t,{autoResize:e=!0,debounce:n=250}={}){this.wrapper=i,this.content=t,e&&(this.debouncedResize=I_(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Uf=class{events={};emit(i,...t){let e=this.events[i]||[];for(let n=0,s=e.length;n<s;n++)e[n]?.(...t)}on(i,t){return this.events[i]?this.events[i].push(t):this.events[i]=[t],()=>{this.events[i]=this.events[i]?.filter(e=>t!==e)}}off(i,t){this.events[i]=this.events[i]?.filter(e=>t!==e)}destroy(){this.events={}}},Pf=40,U_=.875,N_=new Set(["button","checkbox","image","reset","submit"]);function F_(i,t){return i instanceof HTMLElement?i.matches("button, summary")||i instanceof HTMLInputElement&&N_.has(i.type)?t===" ":i.isContentEditable||i.matches("input, textarea, select, video, audio, embed, object")||i.localName.includes("-")&&!i.shadowRoot:!1}function O_({key:i,shiftKey:t},e,n,s){if(t&&i!==" ")return;let r=e*U_;if(i==="ArrowUp")return{deltaX:0,deltaY:-40};if(i==="ArrowDown")return{deltaX:0,deltaY:Pf};if(i==="ArrowLeft")return{deltaX:-40,deltaY:0};if(i==="ArrowRight")return{deltaX:Pf,deltaY:0};if(i==="PageUp")return{deltaX:0,deltaY:-r};if(i==="PageDown")return{deltaX:0,deltaY:r};if(i===" ")return{deltaX:0,deltaY:t?-r:r};if(i==="Home")return{deltaX:0,deltaY:-n};if(i==="End")return{deltaX:0,deltaY:s-n}}var B_=100/6,Qi={passive:!1};function Df(i,t){return i===1?B_:i===2?t:1}var z_=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new Uf;constructor(i,t={wheelMultiplier:1,touchMultiplier:1}){this.element=i,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Qi),this.element.addEventListener("touchstart",this.onTouchStart,Qi),this.element.addEventListener("touchmove",this.onTouchMove,Qi),this.element.addEventListener("touchend",this.onTouchEnd,Qi)}on(i,t){return this.emitter.on(i,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Qi),this.element.removeEventListener("touchstart",this.onTouchStart,Qi),this.element.removeEventListener("touchmove",this.onTouchMove,Qi),this.element.removeEventListener("touchend",this.onTouchEnd,Qi)}onTouchStart=i=>{let{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:i})};onTouchMove=i=>{let{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i,n=-(t-this.touchStart.x)*this.options.touchMultiplier,s=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:s},this.emitter.emit("scroll",{deltaX:n,deltaY:s,event:i})};onTouchEnd=i=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:i})};onWheel=i=>{let{deltaMode:t}=i,{deltaX:e,deltaY:n}=i,s=Df(t,this.window.width),r=Df(t,this.window.height);e*=s,n*=r,e*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:n,event:i})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},If=i=>Math.min(1,1.001-2**(-10*i)),Yr=new WeakMap,Nf=class Ff{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;_pressedNode=null;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new D_;emitter=new Uf;dimensions;virtualScroll;static get(t){return Yr.get(t)}constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:s=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:h=.1,infinite:u=!1,orientation:d="vertical",gestureOrientation:f=d==="horizontal"?"both":"vertical",touchMultiplier:p=1,wheelMultiplier:_=1,autoResize:m=!0,prevent:g,virtualScroll:x,overscroll:S=!0,autoRaf:M=!1,anchors:w=!1,autoToggle:y=!1,allowNestedScroll:v=!1,__experimental__naiveDimensions:b=!1,naiveDimensions:C=b,stopInertiaOnNavigate:A=!1,respectReducedMotion:U=!0,smoothKeyboard:B=!1}={}){window.lenisVersion=Rf,window.lenis||(window.lenis={}),window.lenis.version=Rf,d==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l=="number"&&typeof c!="function"?c=If:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:s,syncTouch:r,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:h,infinite:u,gestureOrientation:f,orientation:d,touchMultiplier:p,wheelMultiplier:_,autoResize:m,prevent:g,virtualScroll:x,overscroll:S,autoRaf:M,anchors:w,autoToggle:y,allowNestedScroll:v,naiveDimensions:C,stopInertiaOnNavigate:A,respectReducedMotion:U,smoothKeyboard:B},this.dimensions=new L_(t,e,{autoResize:m}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new z_(n,{touchMultiplier:p,wheelMultiplier:_}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Yr.set(this.rootElement,this)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),Yr.get(this.rootElement)===this&&Yr.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}onScrollEnd=t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()};setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}onClick=t=>{let e=t.composedPath().flatMap(s=>{if(!(s instanceof HTMLAnchorElement&&s.href))return[];try{return[new URL(s.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){let s=e.find(r=>n.host===r.host&&n.pathname===r.pathname&&r.hash);if(s){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:o}=s,a=document.getElementById(o.slice(1))?o:o.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(a,r);return}}if(this.options.stopInertiaOnNavigate&&e.some(s=>n.host===s.host&&n.pathname!==s.pathname)){this.internalReset();return}};onPointerDown=t=>{t.button===1&&this.internalReset()};onPress=t=>{t.target instanceof Node&&(this._pressedNode=new WeakRef(t.target))};onKeyDownCapture=()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)};onKeyDown=t=>{if(t.defaultPrevented||t.isComposing||t.ctrlKey||t.altKey||t.metaKey)return;let e=t.composedPath();if(F_(e[0],t.key))return;let n=this._pressedNode?.deref();if(e[0]===document.body&&n?.isConnected){e=[];for(let r=n;r;r=r.parentNode??r.host??null)e.push(r)}if(!e.includes(this.rootElement)||this.prefersReducedMotion)return;let s=O_(t,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?Cf(this.targetScroll,this.limit):this.targetScroll,this.limit);s&&this.onVirtualScroll({...s,event:t},e)};isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let n=t.targetTouches[0]??t.changedTouches[0];if(!n)return!1;let s=e.getRangeAt(0).getClientRects();if(s.length===0)return!1;let r=s[0],o=s[s.length-1],a=40,l=Math.hypot(n.clientX-r.left,n.clientY-r.top)<=a,c=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||c}onVirtualScroll=(t,e=t.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:n,deltaY:s,event:r}=t;if(this.emitter.emit("virtual-scroll",{deltaX:n,deltaY:s,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let o=r.type.includes("touch"),a=r.type.includes("wheel"),l=r.type==="keydown";if(o&&this.isIos&&(r.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=r.type==="touchstart"||r.type==="touchmove";let c=n===0&&s===0;if(this.options.syncTouch&&o&&r.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let h=this.options.gestureOrientation==="vertical"&&s===0||this.options.gestureOrientation==="horizontal"&&n===0,u=this.options.allowNestedScroll==="smooth";if(c||h&&!u)return;let d=Math.abs(n)>=Math.abs(s)?"horizontal":"vertical";if(this._adopter&&d!==(this.isHorizontal?"horizontal":"vertical"))return;let f=e.slice(0,e.indexOf(this.rootElement)),p=this.options.prevent,_=y=>typeof p=="function"&&p?.(y)||y.hasAttribute?.("data-lenis-prevent")||d==="vertical"&&y.hasAttribute?.("data-lenis-prevent-vertical")||d==="horizontal"&&y.hasAttribute?.("data-lenis-prevent-horizontal")||o&&y.hasAttribute?.("data-lenis-prevent-touch")||a&&y.hasAttribute?.("data-lenis-prevent-wheel")||l&&y.hasAttribute?.("data-lenis-prevent-keyboard"),m=f.find(y=>y instanceof HTMLElement&&(_(y)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(y,{deltaX:n,deltaY:s})));if(m){u&&(a&&this.options.smoothWheel||o&&this.options.syncTouch)&&!f.slice(f.indexOf(m)).some(y=>y instanceof HTMLElement&&_(y))&&this.isNestedAdoptable(m)&&this.adoptNestedScroller(m,t);return}if(h)return;let g=this.options.syncTouch&&o||this.options.smoothWheel&&a||l,x=!g&&r.type==="touchmove"&&!r.cancelable;if(this.isStopped||this.isLocked&&!x){r.cancelable&&r.preventDefault();return}if(!g){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let S=s;this.options.gestureOrientation==="both"?S=Math.abs(s)>Math.abs(n)?s:n:this.options.gestureOrientation==="horizontal"&&(S=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?S:s)>0||this.animatedScroll===this.limit&&(this._adopter?S:s)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let M=o&&this.options.syncTouch,w=o&&r.type==="touchend";w&&(S=Math.sign(S)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+S,{programmatic:!1,...M?{lerp:w?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=e,n.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:n=!1,lock:s=!1,programmatic:r=!0,lerp:o=r?this.options.lerp:void 0,duration:a=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:h,force:u=!1,userData:d}={}){if(this.prefersReducedMotion&&(r?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!u)return;let f=t,p=e;if(typeof f=="string"&&["top","left","start","#"].includes(f))f=0;else if(typeof f=="string"&&["bottom","right","end"].includes(f))f=this.limit;else{let _=null;if(typeof f=="string"?(_=f.startsWith("#")?document.getElementById(f.slice(1)):document.querySelector(f),_||(f==="#top"?f=0:console.warn("Lenis: Target not found",f))):f instanceof Element&&(_=f),_){if(this.options.wrapper!==window){let w=this.rootElement.getBoundingClientRect();p-=this.isHorizontal?w.left:w.top}let m=_.getBoundingClientRect(),g=getComputedStyle(_),x=this.isHorizontal?Number.parseFloat(g.scrollMarginLeft):Number.parseFloat(g.scrollMarginTop),S=getComputedStyle(this.rootElement),M=this.isHorizontal?Number.parseFloat(S.scrollPaddingLeft):Number.parseFloat(S.scrollPaddingTop);f=(this.isHorizontal?m.left:m.top)+this.animatedScroll-(Number.isNaN(x)?0:x)-(Number.isNaN(M)?0:M)}}if(typeof f=="number"){if(f+=p,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let _=f-this.animatedScroll;_>this.limit/2?f-=this.limit:_<-this.limit/2&&(f+=this.limit)}}else f=Lf(0,f,this.limit);if(f===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=d??{},n){this.animatedScroll=this.targetScroll=f,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=f),typeof a=="number"&&typeof l!="function"?l=If:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,f,{duration:a,easing:l,lerp:o,onStart:()=>{s&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(_,m)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=_-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=_,this.setScroll(this.scroll),r&&(this.targetScroll=_),m||this.emit(),m&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(Yr.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){let n=getComputedStyle(t),s=["auto","overlay","scroll"].includes(n.overflowX)&&t.scrollWidth>t.clientWidth,r=["auto","overlay","scroll"].includes(n.overflowY)&&t.scrollHeight>t.clientHeight,o=s&&!r?"horizontal":"vertical",a=window.lenis?.horizontal,l=new Ff({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),e.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:n}){let s=Date.now();t._lenis||(t._lenis={});let r=t._lenis,o,a,l,c,h,u,d,f,p,_;if(s-(r.time??0)>2e3){r.time=Date.now();let v=window.getComputedStyle(t);if(r.computedStyle=v,o=["auto","overlay","scroll"].includes(v.overflowX),a=["auto","overlay","scroll"].includes(v.overflowY),h=["auto"].includes(v.overscrollBehaviorX),u=["auto"].includes(v.overscrollBehaviorY),r.hasOverflowX=o,r.hasOverflowY=a,!(o||a))return!1;d=t.scrollWidth,f=t.scrollHeight,p=t.clientWidth,_=t.clientHeight,l=d>p,c=f>_,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=d,r.scrollHeight=f,r.clientWidth=p,r.clientHeight=_,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=u}else l=r.isScrollableX,c=r.isScrollableY,o=r.hasOverflowX,a=r.hasOverflowY,d=r.scrollWidth,f=r.scrollHeight,p=r.clientWidth,_=r.clientHeight,h=r.hasOverscrollBehaviorX,u=r.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let m=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical",g,x,S,M,w,y;if(m==="horizontal")g=Math.round(t.scrollLeft),x=d-p,S=e,M=o,w=l,y=h;else if(m==="vertical")g=Math.round(t.scrollTop),x=f-_,S=n,M=a,w=c,y=u;else return!1;return!y&&(g>=x||g<=0)?!0:(S>0?g<x:g>0)&&M&&w}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?Cf(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};var ap=0,jh=1,lp=2;var mo=1,cp=2,wr=3,hs=0,un=1,xn=2,Fs=0,br=1,Kh=2,Qh=3,Jh=4,cl=5;var Os=100,hp=101,up=102,dp=103,fp=104,pp=200,hl=201,mp=202,gp=203,tu=204,go=205,_p=206,vp=207,xp=208,yp=209,Sp=210,Mp=211,wp=212,bp=213,Tp=214,Ia=0,La=1,Ua=2,fr=3,Na=4,Fa=5,Oa=6,Ba=7,eu=0,Ep=1,Ap=2,_i=0,nu=1,iu=2,su=3,ru=4,ou=5,au=6,_o=7;var lu=300,Bi=301,us=302,vo=303,xo=304,pr=1e3,di=1001,za=1002,Me=1003,ul=1004;var cu=1005;var qe=1006,Rp=1007;var Bs=1008;var Ln=1009,hu=1010,uu=1011,Tr=1012,dl=1013,ei=1014,yn=1015,ni=1016,fl=1017,pl=1018,zs=1020,du=35902,fu=35899,pu=1021,mu=1022,ii=1023,pi=1026,vi=1027,gu=1028,ml=1029,ds=1030,gl=1031;var _l=1033,yo=33776,So=33777,Mo=33778,wo=33779,vl=35840,xl=35841,yl=35842,Sl=35843,Ml=36196,wl=37492,bl=37496,Tl=37488,El=37489,bo=37490,Al=37491,Rl=37808,Cl=37809,Pl=37810,Dl=37811,Il=37812,Ll=37813,Ul=37814,Nl=37815,Fl=37816,Ol=37817,Bl=37818,zl=37819,kl=37820,Hl=37821,Vl=36492,Gl=36494,Wl=36495,Xl=36283,$l=36284,To=36285,Yl=36286;var Qr=2300,ka=2301,Pa=2302,Wh=2303,Xh=2400,$h=2401,Yh=2402;var Cp=3200;var _u=0,Pp=1,si="",$e="srgb",Jr="srgb-linear",to="linear",re="srgb";var Da=7680;var Dp=519,Ip=512,Lp=513,Up=514,vu=515,Np=516,Fp=517,xu=518,yu=519,Op=35044;var Su="300 es",Vn=2e3,eo=2001;function k_(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var H_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(H_.Float16Array=Float16Array);function V_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function no(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bp(){let i=no("canvas");return i.style.display="block",i}var Of={},mr=null;function Mu(...i){let t="THREE."+i.shift();mr?mr("log",t,...i):console.log(t,...i)}function zp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ot(...i){i=zp(i);let t="THREE."+i.shift();if(mr)mr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Nt(...i){i=zp(i);let t="THREE."+i.shift();if(mr)mr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function fi(...i){let t=i.join(" ");t in Of||(Of[t]=!0,Ot(...i))}function kp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Hp={[Ia]:Ia,[Ua]:Oa,[Na]:Na,[fr]:Fa,[La]:La,[Oa]:Ua,[Ba]:Ba,[Fa]:fr},mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sh=Math.PI/180,Ha=180/Math.PI;function Eo(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function qt(i,t,e){return Math.max(t,Math.min(e,i))}function G_(i,t){return(i%t+t)%t}function Mh(i,t,e){return(1-e)*i+e*t}function Zl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function wu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function W_(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=wu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function X_(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=wu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ht=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(u!==_||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*_;m<0&&(d=-d,f=-f,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let x=Math.acos(m),S=Math.sin(x);g=Math.sin(g*x)/S,a=Math.sin(a*x)/S,l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+_*a}else{l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+_*a;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wh.copy(this).projectOnVector(t),this.sub(wh)}reflect(t){return this.sub(wh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wh=new H,Bf=new vn,zt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=s[0],m=s[3],g=s[6],x=s[1],S=s[4],M=s[7],w=s[2],y=s[5],v=s[8];return r[0]=o*_+a*x+l*w,r[3]=o*m+a*S+l*y,r[6]=o*g+a*M+l*v,r[1]=c*_+h*x+u*w,r[4]=c*m+h*S+u*y,r[7]=c*g+h*M+u*v,r[2]=d*_+f*x+p*w,r[5]=d*m+f*S+p*y,r[8]=d*g+f*M+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bh.makeScale(t,e)),this}rotate(t){return fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bh.makeRotation(-t)),this}translate(t,e){return fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},bh=new zt,zf=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kf=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $_(){let i={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===re&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===re&&(s.r=dr(s.r),s.g=dr(s.g),s.b=dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===si?to:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Jr]:{primaries:t,whitePoint:n,transfer:to,toXYZ:zf,fromXYZ:kf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:n,transfer:re,toXYZ:zf,fromXYZ:kf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),i}var Kt=$_();function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Js,Va=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Js===void 0&&(Js=no("canvas")),Js.width=t.width,Js.height=t.height;let s=Js.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Js}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=no("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ni(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Y_=0,gr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Y_++}),this.uuid=Eo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Th(s[o].image)):r.push(Th(s[o]))}else r=Th(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Th(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Va.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var Z_=0,Eh=new H,je=class i extends mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=di,s=di,r=qe,o=Bs,a=ii,l=Ln,c=i.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Z_++}),this.uuid=Eo(),this.name="",this.source=new gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Eh).x}get height(){return this.source.getSize(Eh).y}get depth(){return this.source.getSize(Eh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pr:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pr:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=lu;je.DEFAULT_ANISOTROPY=1;var he=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=qt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(f+1)/2,w=(g+1)/2,y=(h+d)/4,v=(u+_)/4,b=(p+m)/4;return S>M&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=y/n,r=v/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=y/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=v/r,s=b/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(u-_)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga=class extends mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new je({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new gr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends Ga{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},io=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wa=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ie=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,p,_,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/tr.setFromMatrixColumn(t,0).length(),r=1/tr.setFromMatrixColumn(t,1).length(),o=1/tr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d+_*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,_=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(q_,t,j_)}lookAt(t,e,n){let s=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Ji.crossVectors(n,Rn),Ji.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Ji.crossVectors(n,Rn)),Ji.normalize(),ra.crossVectors(Rn,Ji),s[0]=Ji.x,s[4]=ra.x,s[8]=Rn.x,s[1]=Ji.y,s[5]=ra.y,s[9]=Rn.y,s[2]=Ji.z,s[6]=ra.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],m=n[10],g=n[14],x=n[3],S=n[7],M=n[11],w=n[15],y=s[0],v=s[4],b=s[8],C=s[12],A=s[1],U=s[5],B=s[9],I=s[13],P=s[2],L=s[6],z=s[10],F=s[14],Z=s[3],$=s[7],tt=s[11],ft=s[15];return r[0]=o*y+a*A+l*P+c*Z,r[4]=o*v+a*U+l*L+c*$,r[8]=o*b+a*B+l*z+c*tt,r[12]=o*C+a*I+l*F+c*ft,r[1]=h*y+u*A+d*P+f*Z,r[5]=h*v+u*U+d*L+f*$,r[9]=h*b+u*B+d*z+f*tt,r[13]=h*C+u*I+d*F+f*ft,r[2]=p*y+_*A+m*P+g*Z,r[6]=p*v+_*U+m*L+g*$,r[10]=p*b+_*B+m*z+g*tt,r[14]=p*C+_*I+m*F+g*ft,r[3]=x*y+S*A+M*P+w*Z,r[7]=x*v+S*U+M*L+w*$,r[11]=x*b+S*B+M*z+w*tt,r[15]=x*C+S*I+M*F+w*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],_=t[7],m=t[11],g=t[15],x=l*f-c*d,S=a*f-c*u,M=a*d-l*u,w=o*f-c*h,y=o*d-l*h,v=o*u-a*h;return e*(_*x-m*S+g*M)-n*(p*x-m*w+g*y)+s*(p*S-_*w+g*v)-r*(p*M-_*y+m*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],_=t[13],m=t[14],g=t[15],x=e*a-n*o,S=e*l-s*o,M=e*c-r*o,w=n*l-s*a,y=n*c-r*a,v=s*c-r*l,b=h*_-u*p,C=h*m-d*p,A=h*g-f*p,U=u*m-d*_,B=u*g-f*_,I=d*g-f*m,P=x*I-S*B+M*U+w*A-y*C+v*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/P;return t[0]=(a*I-l*B+c*U)*L,t[1]=(s*B-n*I-r*U)*L,t[2]=(_*v-m*y+g*w)*L,t[3]=(d*y-u*v-f*w)*L,t[4]=(l*A-o*I-c*C)*L,t[5]=(e*I-s*A+r*C)*L,t[6]=(m*M-p*v-g*S)*L,t[7]=(h*v-d*M+f*S)*L,t[8]=(o*B-a*A+c*b)*L,t[9]=(n*A-e*B-r*b)*L,t[10]=(p*y-_*M+g*x)*L,t[11]=(u*M-h*y-f*x)*L,t[12]=(a*C-o*U-l*b)*L,t[13]=(e*U-n*C+s*b)*L,t[14]=(_*S-p*w-m*x)*L,t[15]=(h*w-u*S+d*x)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,_=o*h,m=o*u,g=a*u,x=l*c,S=l*h,M=l*u,w=n.x,y=n.y,v=n.z;return s[0]=(1-(_+g))*w,s[1]=(f+M)*w,s[2]=(p-S)*w,s[3]=0,s[4]=(f-M)*y,s[5]=(1-(d+g))*y,s[6]=(m+x)*y,s[7]=0,s[8]=(p+S)*v,s[9]=(m-x)*v,s[10]=(1-(d+_))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=tr.set(s[0],s[1],s[2]).length(),a=tr.set(s[4],s[5],s[6]).length(),l=tr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),jn.copy(this);let c=1/o,h=1/a,u=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,e.setFromRotationMatrix(jn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Vn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===Vn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===eo)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Vn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===Vn)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===eo)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},tr=new H,jn=new ie,q_=new H(0,0,0),j_=new H(1,1,1),Ji=new H,ra=new H,Rn=new H,Hf=new ie,Vf=new vn,is=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vf.setFromEuler(this),this.setFromQuaternion(Vf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};is.DEFAULT_ORDER="XYZ";var so=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},K_=0,Gf=new H,er=new vn,Pi=new ie,oa=new H,Zr=new H,Q_=new H,J_=new vn,Wf=new H(1,0,0),Xf=new H(0,1,0),$f=new H(0,0,1),Yf={type:"added"},tv={type:"removed"},nr={type:"childadded",child:null},Ah={type:"childremoved",child:null},Rh=!0,Ch=!0,gi=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:K_++}),this.uuid=Eo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new is,n=new vn,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new zt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=Rh,this.matrixWorldAutoUpdate=Ch,this.matrixWorldNeedsUpdate=!1,this.layers=new so,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.multiply(er),this}rotateOnWorldAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.premultiply(er),this}rotateX(t){return this.rotateOnAxis(Wf,t)}rotateY(t){return this.rotateOnAxis(Xf,t)}rotateZ(t){return this.rotateOnAxis($f,t)}translateOnAxis(t,e){return Gf.copy(t).applyQuaternion(this.quaternion),this.position.add(Gf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wf,t)}translateY(t){return this.translateOnAxis(Xf,t)}translateZ(t){return this.translateOnAxis($f,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?oa.copy(t):oa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Zr,oa,this.up):Pi.lookAt(oa,Zr,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),er.setFromRotationMatrix(Pi),this.quaternion.premultiply(er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yf),nr.child=t,this.dispatchEvent(nr),nr.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tv),Ah.child=t,this.dispatchEvent(Ah),Ah.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yf),nr.child=t,this.dispatchEvent(nr),nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,Q_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,J_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ch}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ch=t}};gi.DEFAULT_UP=new H(0,1,0);var Pn=class extends gi{constructor(){super(),this.isGroup=!0,this.type="Group"}},ev={type:"move"},_r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ev)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Vp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function Ph(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var $t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=G_(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ph(o,r,t+1/3),this.g=Ph(o,r,t),this.b=Ph(o,r,t-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(t,e=$e){function n(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let n=Vp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=dr(t.r),this.g=dr(t.g),this.b=dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return Kt.workingToColorSpace(on.copy(this),t),Math.round(qt(on.r*255,0,255))*65536+Math.round(qt(on.g*255,0,255))*256+Math.round(qt(on.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(on.copy(this),e);let n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=$e){Kt.workingToColorSpace(on.copy(this),t);let e=on.r,n=on.g,s=on.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(Rs),Kn.s===0&&(Kn.h=Rs.h),Rs.s===0&&(Rs.h=Kn.h);let n=Mh(Kn.h,Rs.h,e),s=Mh(Kn.s,Rs.s,e),r=Mh(Kn.l,Rs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new $t;$t.NAMES=Vp;var Ls=class extends gi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new is,this.environmentIntensity=1,this.environmentRotation=new is,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qn=new H,Di=new H,Dh=new H,Ii=new H,ir=new H,sr=new H,Zf=new H,Ih=new H,Lh=new H,Uh=new H,Nh=new he,Fh=new he,Oh=new he,ro=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Qn.subVectors(t,e),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Qn.subVectors(s,e),Di.subVectors(n,e),Dh.subVectors(t,e);let o=Qn.dot(Qn),a=Qn.dot(Di),l=Qn.dot(Dh),c=Di.dot(Di),h=Di.dot(Dh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(o,Ii.y),l.addScaledVector(a,Ii.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Nh.setScalar(0),Fh.setScalar(0),Oh.setScalar(0),Nh.fromBufferAttribute(t,e),Fh.fromBufferAttribute(t,n),Oh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Nh,r.x),o.addScaledVector(Fh,r.y),o.addScaledVector(Oh,r.z),o}static isFrontFacing(t,e,n,s){return Qn.subVectors(n,e),Di.subVectors(t,e),Qn.cross(Di).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),Qn.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ir.subVectors(s,n),sr.subVectors(r,n),Ih.subVectors(t,n);let l=ir.dot(Ih),c=sr.dot(Ih);if(l<=0&&c<=0)return e.copy(n);Lh.subVectors(t,s);let h=ir.dot(Lh),u=sr.dot(Lh);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(ir,o);Uh.subVectors(t,r);let f=ir.dot(Uh),p=sr.dot(Uh);if(p>=0&&f<=p)return e.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(sr,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Zf.subVectors(r,s),a=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Zf,a);let g=1/(m+_+d);return o=_*g,a=d*g,e.copy(n).addScaledVector(ir,o).addScaledVector(sr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ss=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),aa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),aa.copy(n.boundingBox)),aa.applyMatrix4(t.matrixWorld),this.union(aa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(qr),la.subVectors(this.max,qr),rr.subVectors(t.a,qr),or.subVectors(t.b,qr),ar.subVectors(t.c,qr),!Bh(nv,rr,or,ar,la)))return!1;ts.subVectors(or,rr),es.subVectors(ar,or),Cs.subVectors(rr,ar);let e=[0,-ts.z,ts.y,0,-es.z,es.y,0,-Cs.z,Cs.y,ts.z,0,-ts.x,es.z,0,-es.x,Cs.z,0,-Cs.x,-ts.y,ts.x,0,-es.y,es.x,0,-Cs.y,Cs.x,0];return Bh(e,rr,or,ar,la)?(ca.crossVectors(ts,es),e=[ca.x,ca.y,ca.z],Bh(e,rr,or,ar,la)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Li=[new H,new H,new H,new H,new H,new H,new H,new H],Jn=new H,aa=new ss,rr=new H,or=new H,ar=new H,ts=new H,es=new H,Cs=new H,qr=new H,la=new H,ca=new H,Ps=new H,nv=[1,0,0,0,1,0,0,0,1];function Bh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ps.fromArray(i,r);let a=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),l=t.dot(Ps),c=e.dot(Ps),h=n.dot(Ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ie=new H,ha=new Ht,iv=0,Ze=class extends mi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:iv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Op,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=t!==void 0?wu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ha.fromBufferAttribute(this,e),ha.applyMatrix3(t),this.setXY(e,ha.x,ha.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):W_(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):X_(t,this.array)}};var vr=class extends Ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var xr=class extends Ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var se=class extends Ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},sv=new ss,jr=new H,zh=new H,yr=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):sv.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;jr.subVectors(t,this.center);let e=jr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(jr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(jr.copy(t.center).add(zh)),this.expandByPoint(jr.copy(t.center).sub(zh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},rv=0,Hn=new ie,kh=new gi,lr=new H,Cn=new ss,Kr=new ss,hi=new H,ua=new H,da=new H,Le=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rv++}),this.uuid=Eo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(k_(t)?xr:vr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return kh.lookAt(t),kh.updateMatrix(),this.applyMatrix4(kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(ua.addVectors(this.boundingBox.min,Cn.min),da.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(ua),this.boundingBox.expandByPoint(da)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Kr.setFromBufferAttribute(a),this.morphTargetsRelative?(ua.addVectors(Cn.min,Kr.min),da.addVectors(Cn.max,Kr.max),Cn.expandByPoint(ua),Cn.expandByPoint(da)):(Cn.expandByPoint(Kr.min),Cn.expandByPoint(Kr.max))}Cn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)hi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(hi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)hi.fromBufferAttribute(a,c),l&&(lr.fromBufferAttribute(t,c),hi.add(lr)),s=Math.max(s,n.distanceToSquared(hi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ze(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new H,l[C]=new H;let h=new H,u=new H,d=new H,f=new Ht,p=new Ht,_=new Ht,m=new H,g=new H;function x(C,A,U){c[C]=c[A]=c[U]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,U),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),_.fromBufferAttribute(r,U),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let B=1/(p.x*_.y-_.x*p.y);isFinite(B)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(B),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(B),a[C].add(m),a[A].add(m),a[U].add(m),l[C].add(g),l[A].add(g),l[U].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,A=S.length;C<A;++C){let U=S[C],B=U.start,I=U.count;for(let P=B,L=Math.min(t.count,B+I);P<L;P+=3)x(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let M=new H,w=new H,y=new H,v=new H;function b(C){y.fromBufferAttribute(s,C),v.copy(y);let A=a[C];M.copy(A),M.sub(y.multiplyScalar(y.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),w.crossVectors(v,A);let B=w.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,B)}for(let C=0,A=n.count;C<A;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,u=new H;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hi.fromBufferAttribute(t,e),hi.normalize(),t.setXYZ(e,hi.x,hi.y,hi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Ze(d,h,u)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Hh=new H,ov=new H,av=new zt,ti=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Hh.subVectors(n,e).cross(ov.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Hh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||av.getNormalMatrix(t),s=this.coplanarPoint(Hh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},lv=0,Us=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lv++}),this.uuid=Eo(),this.name="",this.type="Material",this.blending=br,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tu,this.blendDst=go,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Da,this.stencilZFail=Da,this.stencilZPass=Da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ti().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ht().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ui=new H,Vh=new H,fa=new H,pa=new H,Xa=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ui.copy(this.origin).addScaledVector(this.direction,e),Ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Vh.copy(t).add(e).multiplyScalar(.5),fa.copy(e).sub(t).normalize(),pa.copy(this.origin).sub(Vh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(fa),a=pa.dot(this.direction),l=-pa.dot(fa),c=pa.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Vh).addScaledVector(fa,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ui.subVectors(t.center,this.origin);let n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ui)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,_=e.y-o.y,m=e.z-o.z,g=n.x-o.x,x=n.y-o.y,S=n.z-o.z,M=Math.abs(l),w=Math.abs(c),y=Math.abs(h),v,b,C,A,U,B,I,P,L,z,F,Z;if(M>=w&&M>=y?(C=l,B=u,L=p,Z=g,l>=0?(v=c,b=h,A=d,U=f,I=_,P=m,z=x,F=S):(v=h,b=c,A=f,U=d,I=m,P=_,z=S,F=x)):w>=y?(C=c,B=d,L=_,Z=x,c>=0?(v=h,b=l,A=f,U=u,I=m,P=p,z=S,F=g):(v=l,b=h,A=u,U=f,I=p,P=m,z=g,F=S)):(C=h,B=f,L=m,Z=S,h>=0?(v=l,b=c,A=u,U=d,I=p,P=_,z=g,F=x):(v=c,b=l,A=d,U=u,I=_,P=p,z=x,F=g)),C===0)return null;let $=v/C,tt=b/C,ft=1/C,mt=A-$*B,Vt=U-tt*B,q=I-$*L,ot=P-tt*L,wt=z-$*Z,k=F-tt*Z,V=wt*ot-k*q,et=mt*k-Vt*wt,St=q*Vt-ot*mt;if(s){if(V<0||et<0||St<0)return null}else if((V<0||et<0||St<0)&&(V>0||et>0||St>0))return null;let vt=V+et+St;if(vt===0)return null;let Ct=ft*(V*B+et*L+St*Z);return(vt>0?Ct<0:Ct>0)?null:this.at(Ct/vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$a=class extends Us{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.combine=eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qf=new ie,Ds=new Xa,ma=new yr,jf=new H,ga=new H,_a=new H,va=new H,Kf=new H,Qf=new H,Jf=new H,xa=new Ht,ya=new Ht,Sa=new Ht,Gh=new he,Ma=new he,tp=new H,wa=new H,Re=class extends gi{constructor(t=new Le,e=new $a){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ma.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Gh.fromBufferAttribute(o[c],e),a?Ma.addScaledVector(Gh,u):Ma.addScaledVector(Gh.sub(n),u))}n.add(Ma)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(r),Ds.copy(t.ray).recast(t.near),!(ma.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(ma,jf)===null||Ds.origin.distanceToSquared(jf)>(t.far-t.near)**2))&&(qf.copy(r).invert(),Ds.copy(t.ray).applyMatrix4(qf),!(n.boundingBox!==null&&Ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ds)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=o[m.materialIndex],x=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=x,w=S;M<w;M+=3){let y=a.getX(M),v=a.getX(M+1),b=a.getX(M+2);s=ba(this,g,t,n,c,h,u,y,v,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let x=a.getX(m),S=a.getX(m+1),M=a.getX(m+2);s=ba(this,o,t,n,c,h,u,x,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=o[m.materialIndex],x=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=x,w=S;M<w;M+=3){let y=M,v=M+1,b=M+2;s=ba(this,g,t,n,c,h,u,y,v,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let x=m,S=m+1,M=m+2;s=ba(this,o,t,n,c,h,u,x,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function cv(i,t,e,n,s,r,o,a){let l;if(t.side===un?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===hs,a),l===null)return null;wa.copy(a),wa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(wa);return c<e.near||c>e.far?null:{distance:c,point:wa.clone(),object:i}}function ba(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ga),i.getVertexAttribute("position",l,_a),i.getVertexAttribute("position",c,va);let h=cv(i,t,e,n,ga,_a,va,tp);if(h){let u=new H;ro.getBarycoord(tp,ga,_a,va,u),s&&(i.getVertexAttribute("uv",a,xa),i.getVertexAttribute("uv",l,ya),i.getVertexAttribute("uv",c,Sa),h.uv=new Ht().addScaledVector(xa,u.x).addScaledVector(ya,u.y).addScaledVector(Sa,u.z)),r&&(i.getVertexAttribute("uv1",a,xa),i.getVertexAttribute("uv1",l,ya),i.getVertexAttribute("uv1",c,Sa),h.uv1=new Ht().addScaledVector(xa,u.x).addScaledVector(ya,u.y).addScaledVector(Sa,u.z)),o&&(i.getVertexAttribute("normal",a,Kf),i.getVertexAttribute("normal",l,Qf),i.getVertexAttribute("normal",c,Jf),h.normal=new H().addScaledVector(Kf,u.x).addScaledVector(Qf,u.y).addScaledVector(Jf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new H,materialIndex:0};ro.getNormal(ga,_a,va,d.normal),h.face=d,h.barycoord=u}return h}var Sr=class extends je{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Me,h=Me,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Is=new yr,hv=new Ht(.5,.5),Ta=new H,Ns=class{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,o=new ti){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],m=r[10],g=r[11],x=r[12],S=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-o,f-h,g-p,w-x).normalize(),s[1].setComponents(c+o,f+h,g+p,w+x).normalize(),s[2].setComponents(c+a,f+u,g+_,w+S).normalize(),s[3].setComponents(c-a,f-u,g-_,w-S).normalize(),n)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,f-d,g-m,w-M).normalize();else if(s[4].setComponents(c-l,f-d,g-m,w-M).normalize(),e===Vn)s[5].setComponents(c+l,f+d,g+m,w+M).normalize();else if(e===eo)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){Is.center.set(0,0,0);let e=hv.distanceTo(t.center);return Is.radius=.7071067811865476+e,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ta.x=s.normal.x>0?t.max.x:t.min.x,Ta.y=s.normal.y>0?t.max.y:t.min.y,Ta.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ep=new ie,Ya=class i{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ep.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ns),n[s].setFromProjectionMatrix(ep,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ns),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var oo=class extends je{constructor(t=[],e=Bi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ao=class extends je{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fi=class extends je{constructor(t,e,n=ei,s,r,o,a=Me,l=Me,c,h=pi,u=1){if(h!==pi&&h!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},lo=class extends Fi{constructor(t,e=ei,n=Bi,s,r,o=Me,a=Me,l,c=pi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},co=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},rs=class i extends Le{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function p(_,m,g,x,S,M,w,y,v,b,C){let A=M/v,U=w/b,B=M/2,I=w/2,P=y/2,L=v+1,z=b+1,F=0,Z=0,$=new H;for(let tt=0;tt<z;tt++){let ft=tt*U-I;for(let mt=0;mt<L;mt++){let Vt=mt*A-B;$[_]=Vt*x,$[m]=ft*S,$[g]=P,c.push($.x,$.y,$.z),$[_]=0,$[m]=0,$[g]=y>0?1:-1,h.push($.x,$.y,$.z),u.push(mt/v),u.push(1-tt/b),F+=1}}for(let tt=0;tt<b;tt++)for(let ft=0;ft<v;ft++){let mt=d+ft+L*tt,Vt=d+ft+L*(tt+1),q=d+(ft+1)+L*(tt+1),ot=d+(ft+1)+L*tt;l.push(mt,Vt,ot),l.push(Vt,q,ot),Z+=6}a.addGroup(f,Z,C),f+=Z,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ho=class i extends Le{constructor(t=[new Ht(0,-.5),new Ht(.5,0),new Ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=qt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new H,d=new Ht,f=new H,p=new H,_=new H,m=0,g=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,f.x=g*1,f.y=-m,f.z=g*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let x=0;x<=e;x++){let S=n+x*h*s,M=Math.sin(S),w=Math.cos(S);for(let y=0;y<=t.length-1;y++){u.x=t[y].x*M,u.y=t[y].y,u.z=t[y].x*w,o.push(u.x,u.y,u.z),d.x=x/e,d.y=y/(t.length-1),a.push(d.x,d.y);let v=l[3*y+0]*M,b=l[3*y+1],C=l[3*y+0]*w;c.push(v,b,C)}}for(let x=0;x<e;x++)for(let S=0;S<t.length-1;S++){let M=S+x*t.length,w=M,y=M+t.length,v=M+t.length+1,b=M+1;r.push(w,y,b),r.push(v,b,y)}this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("uv",new se(a,2)),this.setAttribute("normal",new se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Oi=class i extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let x=g*d-o;for(let S=0;S<c;S++){let M=S*u-r;p.push(M,-x,0),_.push(0,0,1),m.push(S/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){let S=x+c*g,M=x+c*(g+1),w=x+1+c*(g+1),y=x+1+c*g;f.push(S,M,y),f.push(M,w,y)}this.setIndex(f),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},uo=class i extends Le{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new H,p=new Ht;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let _=0;_<s;_++){let m=_*(n+1);for(let g=0;g<n;g++){let x=g+m,S=x,M=x+n+1,w=x+n+2,y=x+1;a.push(S,M,y),a.push(M,w,y)}}this.setIndex(a),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var os=class i extends Le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new H,d=new H,f=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let x=[],S=g/n,M=o+S*a,w=t*Math.cos(M),y=Math.sqrt(t*t-w*w),v=0;g===0&&o===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let C=b/e,A=s+C*r;u.x=-y*Math.cos(A),u.y=w,u.z=y*Math.sin(A),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(C+v,1-S),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){let S=h[g][x+1],M=h[g][x],w=h[g+1][x],y=h[g+1][x+1];(g!==0||o>0)&&f.push(S,M,y),(g!==n-1||l<Math.PI)&&f.push(M,w,y)}this.setIndex(f),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ks(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(np(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(np(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function an(i){let t={};for(let e=0;e<i.length;e++){let n=ks(i[e]);for(let s in n)t[s]=n[s]}return t}function np(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function uv(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var Gp={clone:ks,merge:an},dv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ue=class extends Us{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dv,this.fragmentShader=fv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=uv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new $t().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new he().fromArray(s.value);break;case"m3":this.uniforms[n].value=new zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ie().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Za=class extends Ue{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var qa=class extends Us{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ja=class extends Us{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function cr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ea(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var as=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ka=class extends as{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xh,endingEnd:Xh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case $h:r=t,a=2*e-n;break;case Yh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $h:o=t,l=2*n-e;break;case Yh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,g=-d*m+2*d*_-d*p,x=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,S=(-1-f)*m+(1.5+f)*_+.5*p,M=f*m-f*_;for(let w=0;w!==a;++w)r[w]=g*o[h+w]+x*o[c+w]+S*o[l+w]+M*o[u+w];return r}},Qa=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Ja=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},tl=class extends as{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],g=f*d+p*2,x=u[g],S=u[g+1],M=t*d+p*2,w=h[M],y=h[M+1],v=mv(n,e,x,w,s);r[p]=Wp(v,_,S,y,m)}return r}};function Wp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function pv(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function mv(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Wp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=pv(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var In=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=cr(e,this.TimeBufferType),this.values=cr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:cr(t.times,Array),values:cr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ea(t.settings)&&(n.settings={inTangents:cr(t.settings.inTangents,Array),outTangents:cr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new tl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qr:e=this.InterpolantFactoryMethodDiscrete;break;case ka:e=this.InterpolantFactoryMethodLinear;break;case Pa:e=this.InterpolantFactoryMethodSmooth;break;case Wh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ot("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qr;case this.InterpolantFactoryMethodLinear:return ka;case this.InterpolantFactoryMethodSmooth:return Pa;case this.InterpolantFactoryMethodBezier:return Wh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ea(this.settings)&&(ip(this.settings.inTangents,t),ip(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ea(this.settings)&&(sp(this.settings.inTangents,t),sp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Nt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Nt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&V_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Nt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[d+p]||_!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ea(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ip(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function sp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=ka;var ls=class extends In{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Qr;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};el.prototype.ValueTypeName="color";var nl=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};nl.prototype.ValueTypeName="number";var il=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)vn.slerpFlat(r,0,o,c-a,o,c,l);return r}},fo=class extends In{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new il(this.times,this.values,this.getValueSize(),t)}};fo.prototype.ValueTypeName="quaternion";fo.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends In{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Qr;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};sl.prototype.ValueTypeName="vector";var rl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xp=new rl,ol=class{constructor(t){this.manager=t!==void 0?t:Xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var Aa=new H,Ra=new vn,ui=new H,po=class extends gi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Aa,Ra,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ra,ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Aa,Ra,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ra,ui.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ns=new H,rp=new Ht,op=new Ht,Ye=class extends po{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ha*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ha*2*Math.atan(Math.tan(Sh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,rp,op),e.subVectors(op,rp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var al=class extends po{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var hr=-90,ur=1,Mr=class extends gi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ye(hr,ur,t,e);s.layers=this.layers,this.add(s);let r=new Ye(hr,ur,t,e);r.layers=this.layers,this.add(r);let o=new Ye(hr,ur,t,e);o.layers=this.layers,this.add(o);let a=new Ye(hr,ur,t,e);a.layers=this.layers,this.add(a);let l=new Ye(hr,ur,t,e);l.layers=this.layers,this.add(l);let c=new Ye(hr,ur,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===eo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ll=class extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Tu="\\[\\]\\.:\\/",gv=new RegExp("["+Tu+"]","g"),Eu="[^"+Tu+"]",_v="[^"+Tu.replace("\\.","")+"]",vv=/((?:WC+[\/:])*)/.source.replace("WC",Eu),xv=/(WCOD+)?/.source.replace("WCOD",_v),yv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eu),Sv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eu),Mv=new RegExp("^"+vv+xv+yv+Sv+"$"),wv=["material","materials","bones","map"],Ca=["__proto__","constructor","prototype"],Zh=class{constructor(t,e,n){let s=n||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},de=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gv,"")}static parseTrackName(t){let e=Mv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ca.includes(n)||Ca.includes(e.objectIndex)||Ca.includes(s)||Ca.includes(r)){Nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Nt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};de.Composite=Zh;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var z1=new Float32Array(1);var qh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Au(i,t,e,n){let s=bv(n);switch(e){case pu:return i*t;case gu:return i*t/s.components*s.byteLength;case ml:return i*t/s.components*s.byteLength;case ds:return i*t*2/s.components*s.byteLength;case gl:return i*t*2/s.components*s.byteLength;case mu:return i*t*3/s.components*s.byteLength;case ii:return i*t*4/s.components*s.byteLength;case _l:return i*t*4/s.components*s.byteLength;case yo:case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mo:case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:case Sl:return Math.max(i,16)*Math.max(t,8)/4;case vl:case yl:return Math.max(i,8)*Math.max(t,8)/2;case Ml:case wl:case Tl:case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bl:case bo:case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vl:case Gl:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xl:case $l:return Math.ceil(i/4)*Math.ceil(t/4)*8;case To:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bv(i){switch(i){case Ln:case hu:return{byteLength:1,components:1};case Tr:case uu:case ni:return{byteLength:2,components:1};case fl:case pl:return{byteLength:2,components:4};case ei:case dl:case yn:return{byteLength:4,components:1};case du:case fu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function fm(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Lv(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let _=d[f],m=d[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){let m=d[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Uv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Fv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ov=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Hv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Gv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$v=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Yv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Zv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,qv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,ix=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,sx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,rx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ox=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ax=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cx="gl_FragColor = linearToOutputTexel( gl_FragColor );",hx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ux=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,dx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,px=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,gx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Sx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Tx=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ex=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ax=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Px=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Dx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Ix=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ux=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Fx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ox=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Gx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$x=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,jx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Qx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ey=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ny=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,iy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ry=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ay=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ly=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,cy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,py=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,my=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,gy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,_y=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,vy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,xy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yy=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Sy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,My=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,wy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,by=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ty=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ey=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ay=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ry=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Iy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ly=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Uy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fy=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,By=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ky=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Hy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Vy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$y=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Yy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Zy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ky=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Qy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,tS=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,eS=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nS=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iS=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,sS=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rS=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,oS=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,aS=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,lS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cS=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hS=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,uS=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,dS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Yt={alphahash_fragment:Uv,alphahash_pars_fragment:Nv,alphamap_fragment:Fv,alphamap_pars_fragment:Ov,alphatest_fragment:Bv,alphatest_pars_fragment:zv,aomap_fragment:kv,aomap_pars_fragment:Hv,batching_pars_vertex:Vv,batching_vertex:Gv,begin_vertex:Wv,beginnormal_vertex:Xv,bsdfs:$v,iridescence_fragment:Yv,bumpmap_pars_fragment:Zv,clipping_planes_fragment:qv,clipping_planes_pars_fragment:jv,clipping_planes_pars_vertex:Kv,clipping_planes_vertex:Qv,color_fragment:Jv,color_pars_fragment:tx,color_pars_vertex:ex,color_vertex:nx,common:ix,defaultnormal_vertex:sx,displacementmap_pars_vertex:rx,displacementmap_vertex:ox,emissivemap_fragment:ax,emissivemap_pars_fragment:lx,colorspace_fragment:cx,colorspace_pars_fragment:hx,envmap_fragment:ux,envmap_common_pars_fragment:dx,envmap_pars_fragment:fx,envmap_pars_vertex:px,envmap_physical_pars_fragment:Tx,envmap_vertex:mx,fog_vertex:gx,fog_pars_vertex:_x,fog_fragment:vx,fog_pars_fragment:xx,gradientmap_pars_fragment:yx,lightmap_pars_fragment:Sx,lights_lambert_fragment:Mx,lights_lambert_pars_fragment:wx,lights_pars_begin:bx,lights_toon_fragment:Ex,lights_toon_pars_fragment:Ax,lights_phong_fragment:Rx,lights_phong_pars_fragment:Cx,lights_physical_fragment:Px,lights_physical_pars_fragment:Dx,lights_fragment_begin:Ix,lights_fragment_maps:Lx,lights_fragment_end:Ux,lightprobes_pars_fragment:Nx,logdepthbuf_fragment:Fx,logdepthbuf_pars_fragment:Ox,logdepthbuf_pars_vertex:Bx,logdepthbuf_vertex:zx,map_fragment:kx,map_pars_fragment:Hx,map_particle_fragment:Vx,map_particle_pars_fragment:Gx,metalnessmap_fragment:Wx,metalnessmap_pars_fragment:Xx,morphinstance_vertex:$x,morphcolor_vertex:Yx,morphnormal_vertex:Zx,morphtarget_pars_vertex:qx,morphtarget_vertex:jx,normal_fragment_begin:Kx,normal_fragment_maps:Qx,normal_pars_fragment:Jx,normal_pars_vertex:ty,normal_vertex:ey,normalmap_pars_fragment:ny,clearcoat_normal_fragment_begin:iy,clearcoat_normal_fragment_maps:sy,clearcoat_pars_fragment:ry,iridescence_pars_fragment:oy,opaque_fragment:ay,packing:ly,premultiplied_alpha_fragment:cy,project_vertex:hy,dithering_fragment:uy,dithering_pars_fragment:dy,roughnessmap_fragment:fy,roughnessmap_pars_fragment:py,shadowmap_pars_fragment:my,shadowmap_pars_vertex:gy,shadowmap_vertex:_y,shadowmask_pars_fragment:vy,skinbase_vertex:xy,skinning_pars_vertex:yy,skinning_vertex:Sy,skinnormal_vertex:My,specularmap_fragment:wy,specularmap_pars_fragment:by,tonemapping_fragment:Ty,tonemapping_pars_fragment:Ey,transmission_fragment:Ay,transmission_pars_fragment:Ry,uv_pars_fragment:Cy,uv_pars_vertex:Py,uv_vertex:Dy,worldpos_vertex:Iy,background_vert:Ly,background_frag:Uy,backgroundCube_vert:Ny,backgroundCube_frag:Fy,cube_vert:Oy,cube_frag:By,depth_vert:zy,depth_frag:ky,distance_vert:Hy,distance_frag:Vy,equirect_vert:Gy,equirect_frag:Wy,linedashed_vert:Xy,linedashed_frag:$y,meshbasic_vert:Yy,meshbasic_frag:Zy,meshlambert_vert:qy,meshlambert_frag:jy,meshmatcap_vert:Ky,meshmatcap_frag:Qy,meshnormal_vert:Jy,meshnormal_frag:tS,meshphong_vert:eS,meshphong_frag:nS,meshphysical_vert:iS,meshphysical_frag:sS,meshtoon_vert:rS,meshtoon_frag:oS,points_vert:aS,points_frag:lS,shadow_vert:cS,shadow_frag:hS,sprite_vert:uS,sprite_frag:dS},Co=class extends Dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new oo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new rs(5,5,5),r=new Ue({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Fs});r.uniforms.tEquirect.value=e;let o=new Re(s,r),a=e.minFilter;return e.minFilter===Bs&&(e.minFilter=qe),new Mr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Kl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Mr(1,10,null),this._boxMesh=new Re(new rs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Bi||t.mapping===us?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$p(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$p(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ql(i,t,e){return new Co(i,{minFilter:Bs,generateMipmaps:t,type:ni,colorSpace:Jr,depthBuffer:e})}function Ar(i,t,e){return new Ue({name:i,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:un,blending:Fs,depthTest:!1,depthWrite:!1})}function $p(i){return Ar(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Yp(i){return Ar(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fS=256,Zp=256,pS=512,Pu=class{constructor(t){this._cubeMapGenerator=new Kl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Zl(6/r),16),fS),a=Math.min(2*o,Zp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ql(o,!1,!1),n.texture.minFilter=qe);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=mS());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Bi||t.mapping===us?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Zl(s),Zp),pS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ql(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function mS(){return Ar("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var xt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},yi={basic:{uniforms:an([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:an([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:an([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:an([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:an([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new $t(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:an([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:an([xt.points,xt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:an([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:an([xt.common,xt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:an([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:an([xt.sprite,xt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:an([xt.common,xt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:an([xt.lights,xt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};yi.physical={uniforms:an([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var ql={r:0,b:0,g:0},gS=new ie,pm=new zt;pm.set(-1,0,0,0,1,0,0,0,1);function _S(i,t,e,n,s,r){let o=new $t(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function _(w){let y=w.isScene===!0?w.background:null;if(y&&y.isTexture){let v=y.mapping;(v===Bi||v===us||v===vo||v===xo)&&w.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(w):y=t.get(y)}return y}function m(w){let y=w.background,v=f.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(w,v));let b=w.backgroundBlurriness;if(v.texture!==y||v.version!==y.pmremVersion||v.blurriness!==b){let C=y.image;if(!(C&&(y.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new Pu(i)),v.renderTarget=p.fromTexture(y,b,v.renderTarget),v.texture!==y&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),y.addEventListener("dispose",v.onTextureDispose),v.texture=y),v.version=y.pmremVersion,v.blurriness=b}return v.renderTarget.texture}function g(w){let y=!1,v=_(w);v===null?S(o,a):v&&v.isColor&&(S(v,1),y=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(w,y){let v=_(y);v&&v.isCubeTexture?(c===void 0&&(c=new Re(new rs(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:ks(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gS.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(pm),c.material.toneMapped=Kt.getTransfer(v.colorSpace)!==re,(h!==v||u!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Re(new Oi(2,2),new Ue({name:"BackgroundMaterial",uniforms:ks(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(v.colorSpace)!==re,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function S(w,y){w.getRGB(ql,bu(i)),e.buffers.color.setClear(ql.r,ql.g,ql.b,y,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,y=1){o.set(w),a=y,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,S(o,a)},render:g,addToRenderList:x,dispose:M}}function vS(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(U,B,I,P,L){let z=!1,F=u(U,P,I,B);r!==F&&(r=F,c(r.object)),z=f(U,P,I,L),z&&p(U,P,I,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,M(U,B,I,P),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function u(U,B,I,P){let L=P.wireframe===!0,z=n[B.id];z===void 0&&(z={},n[B.id]=z);let F=U.isInstancedMesh===!0?U.id:0,Z=z[F];Z===void 0&&(Z={},z[F]=Z);let $=Z[I.id];$===void 0&&($={},Z[I.id]=$);let tt=$[L];return tt===void 0&&(tt=d(l()),$[L]=tt),tt}function d(U){let B=[],I=[],P=[];for(let L=0;L<e;L++)B[L]=0,I[L]=0,P[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:I,attributeDivisors:P,object:U,attributes:{},index:null}}function f(U,B,I,P){let L=r.attributes,z=B.attributes,F=0,Z=I.getAttributes();for(let $ in Z)if(Z[$].location>=0){let ft=L[$],mt=z[$];if(mt===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(mt=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(mt=U.instanceColor)),ft===void 0||ft.attribute!==mt||mt&&ft.data!==mt.data)return!0;F++}return r.attributesNum!==F||r.index!==P}function p(U,B,I,P){let L={},z=B.attributes,F=0,Z=I.getAttributes();for(let $ in Z)if(Z[$].location>=0){let ft=z[$];ft===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(ft=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(ft=U.instanceColor));let mt={};mt.attribute=ft,ft&&ft.data&&(mt.data=ft.data),L[$]=mt,F++}r.attributes=L,r.attributesNum=F,r.index=P}function _(){let U=r.newAttributes;for(let B=0,I=U.length;B<I;B++)U[B]=0}function m(U){g(U,0)}function g(U,B){let I=r.newAttributes,P=r.enabledAttributes,L=r.attributeDivisors;I[U]=1,P[U]===0&&(i.enableVertexAttribArray(U),P[U]=1),L[U]!==B&&(i.vertexAttribDivisor(U,B),L[U]=B)}function x(){let U=r.newAttributes,B=r.enabledAttributes;for(let I=0,P=B.length;I<P;I++)B[I]!==U[I]&&(i.disableVertexAttribArray(I),B[I]=0)}function S(U,B,I,P,L,z,F){F===!0?i.vertexAttribIPointer(U,B,I,L,z):i.vertexAttribPointer(U,B,I,P,L,z)}function M(U,B,I,P){_();let L=P.attributes,z=I.getAttributes(),F=B.defaultAttributeValues;for(let Z in z){let $=z[Z];if($.location>=0){let tt=L[Z];if(tt===void 0&&(Z==="instanceMatrix"&&U.instanceMatrix&&(tt=U.instanceMatrix),Z==="instanceColor"&&U.instanceColor&&(tt=U.instanceColor)),tt!==void 0){let ft=tt.normalized,mt=tt.itemSize,Vt=t.get(tt);if(Vt===void 0)continue;let q=Vt.buffer,ot=Vt.type,wt=Vt.bytesPerElement,k=ot===i.INT||ot===i.UNSIGNED_INT||tt.gpuType===dl;if(tt.isInterleavedBufferAttribute){let V=tt.data,et=V.isInterleavedBuffer===!0?V.stride:V.itemSize,St=tt.offset;if(V.isInstancedInterleavedBuffer||V.isInstancedBufferAttribute){for(let vt=0;vt<$.locationSize;vt++)g($.location+vt,V.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let vt=0;vt<$.locationSize;vt++)m($.location+vt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let vt=0;vt<$.locationSize;vt++)S($.location+vt,mt/$.locationSize,ot,ft,et*wt,(St+mt/$.locationSize*vt)*wt,k)}else{if(tt.isInstancedBufferAttribute){for(let V=0;V<$.locationSize;V++)g($.location+V,tt.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let V=0;V<$.locationSize;V++)m($.location+V);i.bindBuffer(i.ARRAY_BUFFER,q);for(let V=0;V<$.locationSize;V++)S($.location+V,mt/$.locationSize,ot,ft,mt*wt,mt/$.locationSize*V*wt,k)}}else if(F!==void 0){let ft=F[Z];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv($.location,ft);break;case 3:i.vertexAttrib3fv($.location,ft);break;case 4:i.vertexAttrib4fv($.location,ft);break;default:i.vertexAttrib1fv($.location,ft)}}}}x()}function w(){C();for(let U in n){let B=n[U];for(let I in B){let P=B[I];for(let L in P){let z=P[L];for(let F in z)h(z[F].object),delete z[F];delete P[L]}}delete n[U]}}function y(U){if(n[U.id]===void 0)return;let B=n[U.id];for(let I in B){let P=B[I];for(let L in P){let z=P[L];for(let F in z)h(z[F].object),delete z[F];delete P[L]}}delete n[U.id]}function v(U){for(let B in n){let I=n[B];for(let P in I){let L=I[P];if(L[U.id]===void 0)continue;let z=L[U.id];for(let F in z)h(z[F].object),delete z[F];delete L[U.id]}}}function b(U){for(let B in n){let I=n[B],P=U.isInstancedMesh===!0?U.id:0,L=I[P];if(L!==void 0){for(let z in L){let F=L[z];for(let Z in F)h(F[Z].object),delete F[Z];delete L[z]}delete I[P],Object.keys(I).length===0&&delete n[B]}}}function C(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function xS(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function yS(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==ii&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let b=v===ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Ln&&v!==yn&&!b&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ot("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:M,maxSamples:w,samples:y}}function SS(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ti,a=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,S=x*4,M=g.clippingState||null;l.value=M,M=h(p,d,S,f);for(let w=0;w!==S;++w)M[w]=e[w];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=f+_*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,M=f;S!==_;++S,M+=4)o.copy(u[S]).applyMatrix4(x,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var qp=256,MS=3,wS=20,mm=256,gm=16,bS=3,TS=new H,ES=new $t,Jl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=TS}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(ES));let m=new Mr(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(qp,Zl(t))}_fromTexture(t,e){t.mapping===Bi||t.mapping===us?this._setSize(t.image.length===0?qp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ql(t,!1,!1),n=Math.log2(t)-MS;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ql(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=AS(),this._integrationMaterial=RS());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/gm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-bS)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(mm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=CS());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function AS(){return Ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function RS(){return Ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function CS(){return Ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wS}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function PS(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===vo||f===xo)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Co(p.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===vo||f===xo,_=f===Bi||f===us;if(p||_){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Jl(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let x=d.image;return p&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new Jl(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===vo?d.mapping=Bi:f===xo&&(d.mapping=us),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function DS(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&fi("WebGLRenderer: "+n+" extension not supported."),s}}}function IS(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function u(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let x=_!==null?_.count:m.count-1,S=m.count>=65535?xr:vr,M=new S(Math.ceil(x/3)*6,1),w=M.array;if(_!==null){let v=_.array;g=_.version;for(let b=0,C=0;b<x;b+=3){let A=v[b+0],U=v[b+1],B=v[b+2];w[C++]=A,w[C++]=U,w[C++]=U,w[C++]=B,w[C++]=B,w[C++]=A}}else{g=m.version;for(let v=0,b=0;v<x;v+=3){let C=v+0,A=v+1,U=v+2;w[b++]=C,w[b++]=A,w[b++]=A,w[b++]=U,w[b++]=U,w[b++]=C}}M.version=g;let y=r.get(p);y&&t.remove(y),r.set(p,M)}function d(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function LS(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function US(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Nt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function NS(i,t,e){let n=new WeakMap,s=new he;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let C=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let M=a.attributes.position.count*S,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let y=new Float32Array(M*w*4*u),v=new io(y,M,w,u);v.type=yn,v.needsUpdate=!0;let b=S*4;for(let A=0;A<u;A++){let U=m[A],B=g[A],I=x[A],P=M*w*4*A;for(let L=0;L<U.count;L++){let z=L*b;f===!0&&(s.fromBufferAttribute(U,L),y[P+z+0]=s.x,y[P+z+1]=s.y,y[P+z+2]=s.z,y[P+z+3]=0),p===!0&&(s.fromBufferAttribute(B,L),y[P+z+4]=s.x,y[P+z+5]=s.y,y[P+z+6]=s.z,y[P+z+7]=0),_===!0&&(s.fromBufferAttribute(I,L),y[P+z+8]=s.x,y[P+z+9]=s.y,y[P+z+10]=s.z,y[P+z+11]=I.itemSize===4?s.w:1)}}d={count:u,texture:v,size:new Ht(M,w)},n.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function FS(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var OS={[nu]:"LINEAR_TONE_MAPPING",[iu]:"REINHARD_TONE_MAPPING",[su]:"CINEON_TONE_MAPPING",[ru]:"ACES_FILMIC_TONE_MAPPING",[au]:"AGX_TONE_MAPPING",[_o]:"NEUTRAL_TONE_MAPPING",[ou]:"CUSTOM_TONE_MAPPING"};function BS(i,t,e,n,s,r){let o=new Dn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Le;h.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new se([0,2,0,0,2,0],2));let u=new Za({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Re(h,u),f=new al(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,x=null,S=[],M=!1,w=performance.now();this.setSize=function(y,v){o.setSize(y,v),a!==null&&a.setSize(y,v),l!==null&&l.setSize(y,v);for(let b=0;b<S.length;b++){let C=S[b];C.setSize&&C.setSize(y,v)}},this.setEffects=function(y){S=y,M=S.length>0&&S[0].isRenderPass===!0;let v=o.width,b=o.height;S.length>0&&a===null&&(a=new Dn(v,b,{type:ni,depthBuffer:!1,stencilBuffer:!1}),l=new Dn(v,b,{type:ni,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&S.some(A=>A.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new Fi(v,b),r===!0&&(c.format=vi,c.type=zs)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let A=0;A<S.length;A++){let U=S[A];U.setSize&&U.setSize(v,b),C&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(y,v){if(m||y.toneMapping===_i&&S.length===0)return!1;if(x=v,v!==null){let b=v.width,C=v.height;(o.width!==b||o.height!==C)&&this.setSize(b,C)}return M===!1&&y.setRenderTarget(o),g=y.toneMapping,y.toneMapping=_i,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=g,m=!0;let v=performance.now(),b=(v-w)/1e3;w=v;let C=o,A=a;for(let U=0;U<S.length;U++){let B=S[U];B.enabled!==!1&&(B.render(y,A,C,b),B.needsSwap!==!1&&(C=A,A=A===a?l:a))}if(p!==y.outputColorSpace||_!==y.toneMapping){p=y.outputColorSpace,_=y.toneMapping,u.defines={},Kt.getTransfer(p)===re&&(u.defines.SRGB_TRANSFER="");let U=OS[_];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,y.setRenderTarget(x),y.render(d,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var _m=new je,vm=new Fi(1,1),xm=new lo(1),ym=new io,Sm=new Wa,Mm=new oo,jp=[],Kp=[],Qp=new Float32Array(16),Jp=new Float32Array(9),tm=new Float32Array(4);function Rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=jp[s];if(r===void 0&&(r=new Float32Array(s),jp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ec(i,t){let e=Kp[t];e===void 0&&(e=new Int32Array(t),Kp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zS(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function kS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function HS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function VS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function GS(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;tm.set(n),i.uniformMatrix2fv(this.addr,!1,tm),ke(e,n)}}function WS(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;Jp.set(n),i.uniformMatrix3fv(this.addr,!1,Jp),ke(e,n)}}function XS(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;Qp.set(n),i.uniformMatrix4fv(this.addr,!1,Qp),ke(e,n)}}function $S(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function YS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function ZS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function qS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function jS(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function KS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function QS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function JS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function nc(i){return i.version===0&&(i.compareFunction=yu,i.needsUpdate=!0),i}function tM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=nc(vm):r=_m,e.setTexture2D(t||r,s)}function eM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Sm,s)}function nM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=nc(xm):r=Mm,e.setTextureCube(t||r,s)}function iM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ym,s)}function sM(i){switch(i){case 5126:return zS;case 35664:return kS;case 35665:return HS;case 35666:return VS;case 35674:return GS;case 35675:return WS;case 35676:return XS;case 5124:case 35670:return $S;case 35667:case 35671:return YS;case 35668:case 35672:return ZS;case 35669:case 35673:return qS;case 5125:return jS;case 36294:return KS;case 36295:return QS;case 36296:return JS;case 35678:case 36198:case 36298:case 36306:case 35682:return tM;case 35679:case 36299:case 36307:return eM;case 35680:case 36300:case 36308:case 36293:return nM;case 36289:case 36303:case 36311:case 36292:return iM}}function rM(i,t){i.uniform1fv(this.addr,t)}function oM(i,t){let e=Rr(t,this.size,2);i.uniform2fv(this.addr,e)}function aM(i,t){let e=Rr(t,this.size,3);i.uniform3fv(this.addr,e)}function lM(i,t){let e=Rr(t,this.size,4);i.uniform4fv(this.addr,e)}function cM(i,t){let e=Rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function hM(i,t){let e=Rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function uM(i,t){let e=Rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function dM(i,t){i.uniform1iv(this.addr,t)}function fM(i,t){i.uniform2iv(this.addr,t)}function pM(i,t){i.uniform3iv(this.addr,t)}function mM(i,t){i.uniform4iv(this.addr,t)}function gM(i,t){i.uniform1uiv(this.addr,t)}function _M(i,t){i.uniform2uiv(this.addr,t)}function vM(i,t){i.uniform3uiv(this.addr,t)}function xM(i,t){i.uniform4uiv(this.addr,t)}function yM(i,t,e){let n=this.cache,s=t.length,r=ec(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=nc(vm):o=_m;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function SM(i,t,e){let n=this.cache,s=t.length,r=ec(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Sm,r[o])}function MM(i,t,e){let n=this.cache,s=t.length,r=ec(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=nc(xm):o=Mm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function wM(i,t,e){let n=this.cache,s=t.length,r=ec(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ym,r[o])}function bM(i){switch(i){case 5126:return rM;case 35664:return oM;case 35665:return aM;case 35666:return lM;case 35674:return cM;case 35675:return hM;case 35676:return uM;case 5124:case 35670:return dM;case 35667:case 35671:return fM;case 35668:case 35672:return pM;case 35669:case 35673:return mM;case 5125:return gM;case 36294:return _M;case 36295:return vM;case 36296:return xM;case 35678:case 36198:case 36298:case 36306:case 35682:return yM;case 35679:case 36299:case 36307:return SM;case 35680:case 36300:case 36308:case 36293:return MM;case 36289:case 36303:case 36311:case 36292:return wM}}var Du=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sM(e.type)}},Iu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bM(e.type)}},Lu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ru=/(\w+)(\])?(\[|\.)?/g;function em(i,t){i.seq.push(t),i.map[t.id]=t}function TM(i,t,e){let n=i.name,s=n.length;for(Ru.lastIndex=0;;){let r=Ru.exec(n),o=Ru.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){em(e,c===void 0?new Du(a,i,t):new Iu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Lu(a),em(e,u)),e=u}}}var Er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);TM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function nm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var EM=37297,AM=0;function RM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var im=new zt;function CM(i){Kt._getMatrix(im,Kt.workingColorSpace,i);let t=`mat3( ${im.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case to:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function sm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+RM(i.getShaderSource(t),a)}else return r}function PM(i,t){let e=CM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var DM={[nu]:"Linear",[iu]:"Reinhard",[su]:"Cineon",[ru]:"ACESFilmic",[au]:"AgX",[_o]:"Neutral",[ou]:"Custom"};function IM(i,t){let e=DM[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jl=new H;function LM(){Kt.getLuminanceCoefficients(jl);let i=jl.x.toFixed(4),t=jl.y.toFixed(4),e=jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function UM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ro).join(`
`)}function NM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function FM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ro(i){return i!==""}function rm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function om(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var OM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uu(i){return i.replace(OM,BM)}function BM(i,t){let e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Uu(e)}var zM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function am(i){return i.replace(zM,kM)}function kM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lm(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var HM={[mo]:"SHADOWMAP_TYPE_PCF",[wr]:"SHADOWMAP_TYPE_VSM"};function VM(i){return HM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var GM={[us]:"ENVMAP_MODE_REFRACTION"};function WM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":GM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var XM={[eu]:"ENVMAP_BLENDING_MULTIPLY",[Ep]:"ENVMAP_BLENDING_MIX",[Ap]:"ENVMAP_BLENDING_ADD"};function $M(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":XM[i.combine]||"ENVMAP_BLENDING_NONE"}function YM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=VM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=WM(e),u=$M(e),d=UM(e),f=NM(r),p=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ro).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ro).join(`
`),m.length>0&&(m+=`
`)):(_=[lm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ro).join(`
`),m=[lm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?Yt.tonemapping_pars_fragment:"",e.toneMapping!==_i?IM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,PM("linearToOutputTexel",e.outputColorSpace),LM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ro).join(`
`)),o=Uu(o),o=rm(o,e),o=om(o,e),a=Uu(a),a=rm(a,e),a=om(a,e),o=am(o),a=am(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Su?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+_+o,S=g+m+a,M=nm(s,s.VERTEX_SHADER,x),w=nm(s,s.FRAGMENT_SHADER,S);s.attachShader(p,M),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(A){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(w)||"",P=U.trim(),L=B.trim(),z=I.trim(),F=!0,Z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,w);else{let $=sm(s,M,"vertex"),tt=sm(s,w,"fragment");Nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+$+`
`+tt)}else P!==""?Ot("WebGLProgram: Program Info Log:",P):(L===""||z==="")&&(Z=!1);Z&&(A.diagnostics={runnable:F,programLog:P,vertexShader:{log:L,prefix:_},fragmentShader:{log:z,prefix:m}})}s.deleteShader(M),s.deleteShader(w),v=new Er(s,p),b=FM(s,p)}let v;this.getUniforms=function(){return v===void 0&&y(this),v};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,EM)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=AM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=w,this}var ZM=0,Nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Fu(t),e.set(t,n)),n}},Fu=class{constructor(t){this.id=ZM++,this.code=t,this.usedTimes=0}};function qM(i){return i===ds||i===bo||i===To}function jM(i,t,e,n,s,r){let o=new so,a=new Nu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,b,C,A,U,B){let I=A.fog,P=U.geometry,L=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,F=t.get(v.envMap||L,z),Z=d[v.type],$=n.precision;v.precision!==null&&($=n.getMaxPrecision(v.precision),$!==v.precision&&Ot("WebGLProgram.getParameters:",v.precision,"not supported, using",$,"instead."));let tt=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ft=tt!==void 0?tt.length:0,mt=0;P.morphAttributes.position!==void 0&&(mt=1),P.morphAttributes.normal!==void 0&&(mt=2),P.morphAttributes.color!==void 0&&(mt=3);let Vt,q,ot,wt;if(Z){let _t=yi[Z];Vt=_t.vertexShader,q=_t.fragmentShader}else{Vt=v.vertexShader,q=v.fragmentShader;let _t=a.getVertexShaderStage(v),Xt=a.getFragmentShaderStage(v);a.update(v,_t,Xt),ot=_t.id,wt=Xt.id}let k=i.getRenderTarget(),V=i.state.buffers.depth.getReversed(),et=U.isInstancedMesh===!0,St=U.isBatchedMesh===!0,vt=!!v.map,Ct=!!v.matcap,Wt=!!F,It=Wt&&F.isPMREMTexture===!0,be=!!v.aoMap,Jt=!!v.lightMap,dn=!!v.bumpMap&&v.wireframe===!1,fe=!!v.normalMap,$n=!!v.displacementMap,Ge=!!v.emissiveMap,wn=!!v.metalnessMap,Nn=!!v.roughnessMap,Fn=v.anisotropy>0,O=v.clearcoat>0,On=v.diffuseRoughness>0,pe=v.dispersion>0,me=v.retroreflectivity>0,ct=v.iridescence>0,Fe=v.sheen>0,Lt=v.transmission>0,kt=Fn&&!!v.anisotropyMap,R=O&&!!v.clearcoatMap,T=O&&!!v.clearcoatNormalMap,G=O&&!!v.clearcoatRoughnessMap,nt=On&&!!v.diffuseRoughnessMap,J=ct&&!!v.iridescenceMap,at=ct&&!!v.iridescenceThicknessMap,ht=Fe&&!!v.sheenColorMap,K=Fe&&!!v.sheenRoughnessMap,Q=!!v.specularMap,lt=!!v.specularColorMap,bt=!!v.specularIntensityMap,D=Lt&&!!v.transmissionMap,j=Lt&&!!v.thicknessMap,it=!!v.gradientMap,rt=!!v.alphaMap,pt=v.alphaTest>0,gt=!!v.alphaHash,Ut=!!v.extensions,st=_i;v.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(st=i.toneMapping);let Gt=It?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Rt={shaderID:Z,shaderType:v.type,shaderName:v.name,vertexShader:Vt,fragmentShader:q,defines:v.defines,customVertexShaderID:ot,customFragmentShaderID:wt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:$,batching:St,batchingColor:St&&U._colorsTexture!==null,instancing:et,instancingColor:et&&U.instanceColor!==null,instancingMorph:et&&U.morphTexture!==null,outputColorSpace:k===null?i.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:vt,matcap:Ct,envMap:Wt,envMapMode:Wt&&F.mapping,envMapPMREM:It,envMapMaxLod:It?Gt.length-1:null,envMapSize:It?Gt[0].width:null,aoMap:be,lightMap:Jt,bumpMap:dn,normalMap:fe,displacementMap:$n,emissiveMap:Ge,normalMapObjectSpace:fe&&v.normalMapType===Pp,normalMapTangentSpace:fe&&v.normalMapType===_u,packedNormalMap:fe&&v.normalMapType===_u&&qM(v.normalMap.format),metalnessMap:wn,roughnessMap:Nn,anisotropy:Fn,anisotropyMap:kt,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:G,diffuseRoughness:On,diffuseRoughnessMap:nt,dispersion:pe,retroreflection:me,iridescence:ct,iridescenceMap:J,iridescenceThicknessMap:at,sheen:Fe,sheenColorMap:ht,sheenRoughnessMap:K,specularMap:Q,specularColorMap:lt,specularIntensityMap:bt,transmission:Lt,transmissionMap:D,thicknessMap:j,gradientMap:it,opaque:v.transparent===!1&&v.blending===br&&v.alphaToCoverage===!1,alphaMap:rt,alphaTest:pt,alphaHash:gt,combine:v.combine,mapUv:vt&&f(v.map.channel),aoMapUv:be&&f(v.aoMap.channel),lightMapUv:Jt&&f(v.lightMap.channel),bumpMapUv:dn&&f(v.bumpMap.channel),normalMapUv:fe&&f(v.normalMap.channel),displacementMapUv:$n&&f(v.displacementMap.channel),emissiveMapUv:Ge&&f(v.emissiveMap.channel),metalnessMapUv:wn&&f(v.metalnessMap.channel),roughnessMapUv:Nn&&f(v.roughnessMap.channel),anisotropyMapUv:kt&&f(v.anisotropyMap.channel),clearcoatMapUv:R&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:J&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:at&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(v.sheenRoughnessMap.channel),specularMapUv:Q&&f(v.specularMap.channel),specularColorMapUv:lt&&f(v.specularColorMap.channel),specularIntensityMapUv:bt&&f(v.specularIntensityMap.channel),transmissionMapUv:D&&f(v.transmissionMap.channel),thicknessMapUv:j&&f(v.thicknessMap.channel),alphaMapUv:rt&&f(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(fe||Fn),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!P.attributes.uv&&(vt||rt),fog:!!I,useFog:v.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&fe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:V,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:mt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:vt&&v.map.isVideoTexture===!0&&Kt.getTransfer(v.map.colorSpace)===re,decodeVideoTextureEmissive:Ge&&v.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(v.emissiveMap.colorSpace)===re,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===xn,flipSided:v.side===un,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ut&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&v.extensions.multiDraw===!0||St)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function _(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)b.push(C),b.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(m(b,v),g(b,v)),b.push(v.customProgramCacheKey),b.join()}function m(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function g(v,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function x(v){let b=d[v.type],C;if(b){let A=yi[b];C=Gp.clone(A.uniforms)}else C=v.uniforms;return C}function S(v,b){let C=h.get(b);return C!==void 0?++C.usedTimes:(C=new YM(i,b,v,s),c.push(C),h.set(b,C)),C}function M(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){a.remove(v)}function y(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:x,acquireProgram:S,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:y}}function KM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function QM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function cm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function hm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,_,m,g){let x=i[t];return x===void 0?(x={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},i[t]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=p,x.materialVariant=o(d),x.groupOrder=_,x.renderOrder=d.renderOrder,x.z=m,x.group=g),t++,x}function l(d,f,p,_,m,g,x){x.reversedDepth===!0&&(m=-m);let S=a(d,f,p,_,m,g);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(d,f,p,_,m,g){let x=a(d,f,p,_,m,g);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function h(d,f){e.length>1&&e.sort(d||QM),n.length>1&&n.sort(f||cm),s.length>1&&s.sort(f||cm)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function JM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new hm,i.set(n,[o])):s>=r.length?(o=new hm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function tw(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new $t};break;case"SpotLight":e={position:new H,direction:new H,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function ew(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var nw=0;function iw(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function sw(i){let t=new tw,e=ew(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new ie,o=new ie;function a(c){let h=0,u=0,d=0,f=0,p=0,_=0,m=0,g=0,x=0,S=0,M=0,w=0,y=0,v=0,b=0,C=0;c.sort(iw);for(let U=0,B=c.length;U<B;U++){let I=c[U],P=I.color,L=I.intensity,z=I.distance,F=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ds?F=I.shadow.map.texture:F=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=P.r*L,u+=P.g*L,d+=P.b*L;else if(I.isSunLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,tt=e.get(I);tt.shadowIntensity=$.intensity,tt.shadowBias=$.bias,tt.shadowNormalBias=$.normalBias,tt.shadowRadius=$.radius,tt.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[p]=tt,n.sunShadowMap[p]=F;let ft=$.getViewportCount();for(let mt=0;mt<ft;mt++)n.sunShadowMatrix[_+mt]=$.getMatrix(mt),n.sunShadowCascade[_+mt]=$._cascadeData[mt];_+=ft,p++}n.sun[f]=Z,f++}else if(I.isDirectionalLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,tt=e.get(I);tt.shadowIntensity=$.intensity,tt.shadowBias=$.bias,tt.shadowNormalBias=$.normalBias,tt.shadowRadius=$.radius,tt.shadowMapSize=$.mapSize,n.directionalShadow[m]=tt,n.directionalShadowMap[m]=F,n.directionalShadowMatrix[m]=I.shadow.matrix,w++}n.directional[m]=Z,m++}else if(I.isSpotLight){let Z=t.get(I);Z.position.setFromMatrixPosition(I.matrixWorld),Z.color.copy(P).multiplyScalar(L),Z.distance=z,Z.coneCos=Math.cos(I.angle),Z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Z.decay=I.decay,n.spot[x]=Z;let $=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,$.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[x]=$.matrix,I.castShadow){let tt=e.get(I);tt.shadowIntensity=$.intensity,tt.shadowBias=$.bias,tt.shadowNormalBias=$.normalBias,tt.shadowRadius=$.radius,tt.shadowMapSize=$.mapSize,n.spotShadow[x]=tt,n.spotShadowMap[x]=F,v++}x++}else if(I.isRectAreaLight){let Z=t.get(I);Z.color.copy(P).multiplyScalar(L),Z.halfWidth.set(I.width*.5,0,0),Z.halfHeight.set(0,I.height*.5,0),n.rectArea[S]=Z,S++}else if(I.isPointLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),Z.distance=I.distance,Z.decay=I.decay,I.castShadow){let $=I.shadow,tt=e.get(I);tt.shadowIntensity=$.intensity,tt.shadowBias=$.bias,tt.shadowNormalBias=$.normalBias,tt.shadowRadius=$.radius,tt.shadowMapSize=$.mapSize,tt.shadowCameraNear=$.camera.near,tt.shadowCameraFar=$.camera.far,n.pointShadow[g]=tt,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=I.shadow.matrix,y++}n.point[g]=Z,g++}else if(I.isHemisphereLight){let Z=t.get(I);Z.skyColor.copy(I.color).multiplyScalar(L),Z.groundColor.copy(I.groundColor).multiplyScalar(L),n.hemi[M]=Z,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==S||A.hemiLength!==M||A.numSunShadows!==p||A.numDirectionalShadows!==w||A.numPointShadows!==y||A.numSpotShadows!==v||A.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=m,n.spot.length=x,n.rectArea.length=S,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,A.sunLength=f,A.directionalLength=m,A.pointLength=g,A.spotLength=x,A.rectAreaLength=S,A.hemiLength=M,A.numSunShadows=p,A.numDirectionalShadows=w,A.numPointShadows=y,A.numSpotShadows=v,A.numSpotMaps=b,n.version=nw++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){let M=c[x];if(M.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),d++}else if(M.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function um(i){let t=new sw(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function rw(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new um(i),t.set(s,[a])):r>=o.length?(a=new um(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ow=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,aw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,lw=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],cw=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],dm=new ie,Ao=new H,Cu=new H;function hw(i,t,e){let n=new Ns,s=new Ht,r=new Ht,o=new he,a=new qa,l=new ja,c={},h=e.maxTextureSize,u={[hs]:un,[un]:hs,[xn]:xn},d=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:ow,fragmentShader:aw}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Le;p.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Re(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mo;let g=this.type;this.render=function(y,v,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===cp&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mo);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Fs),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let I=g!==this.type;I&&v.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(L=>L.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,L=y.length;P<L;P++){let z=y[P],F=z.shadow;if(F===void 0){Ot("WebGLShadowMap:",z,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let Z=F.getFrameExtents();s.multiply(Z),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,F.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=$,F.map===null||I===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===wr){if(z.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Dn(s.x,s.y,{format:ds,type:ni,minFilter:qe,magFilter:qe,generateMipmaps:!1}),F.map.texture.name=z.name+".shadowMap",F.map.depthTexture=new Fi(s.x,s.y,yn),F.map.depthTexture.name=z.name+".shadowMapDepth",F.map.depthTexture.format=pi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Me,F.map.depthTexture.magFilter=Me}else z.isPointLight?(F.map=new Co(s.x),F.map.depthTexture=new lo(s.x,ei)):(F.map=new Dn(s.x,s.y),F.map.depthTexture=new Fi(s.x,s.y,ei)),F.map.depthTexture.name=z.name+".shadowMap",F.map.depthTexture.format=pi,this.type===mo?(F.map.depthTexture.compareFunction=$?xu:vu,F.map.depthTexture.minFilter=qe,F.map.depthTexture.magFilter=qe):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Me,F.map.depthTexture.magFilter=Me);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let tt=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();z.isPointLight!==!0&&F.updateMatrices(z,b);let ft=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:b.layers;for(let mt=0;mt<tt;mt++){let Vt=F.getCamera(mt);if(z.isPointLight){let q=F.camera,ot=F.matrix,wt=z.distance||q.far;wt!==q.far&&(q.far=wt,q.updateProjectionMatrix()),Ao.setFromMatrixPosition(z.matrixWorld),q.position.copy(Ao),Cu.copy(q.position),Cu.add(lw[mt]),q.up.copy(cw[mt]),q.lookAt(Cu),q.updateMatrixWorld(),ot.makeTranslation(-Ao.x,-Ao.y,-Ao.z),dm.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),F._frustum.setFromProjectionMatrix(dm,q.coordinateSystem,q.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,mt),i.clear();else{mt===0&&(i.setRenderTarget(F.map),i.clear());let q=F.getViewport(mt);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),B.viewport(o)}n=F.getFrustum(mt),M(v,b,Vt,z,ft,this.type)}F.isPointLightShadow!==!0&&this.type===wr&&x(F,b),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,A,U)};function x(y,v){let b=t.update(_);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new Dn(s.x,s.y,{format:ds,type:ni}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(v,null,b,d,_,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(v,null,b,f,_,null)}function S(y,v,b,C){let A=null,U=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(U!==void 0)A=U;else if(A=b.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let B=A.uuid,I=v.uuid,P=c[B];P===void 0&&(P={},c[B]=P);let L=P[I];L===void 0&&(L=A.clone(),P[I]=L,v.addEventListener("dispose",w)),A=L}if(A.visible=v.visible,A.wireframe=v.wireframe,C===wr?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:u[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let B=i.properties.get(A);B.light=b}return A}function M(y,v,b,C,A,U){if(y.visible===!1)return;if(y.layers.test(A)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&U===wr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);let P=t.update(y),L=y.material;if(Array.isArray(L)){let z=P.groups;for(let F=0,Z=z.length;F<Z;F++){let $=z[F],tt=L[$.materialIndex];if(tt&&tt.visible){let ft=S(y,tt,C,U);y.onBeforeShadow(i,y,v,b,P,ft,$),i.renderBufferDirect(b,null,P,ft,y,$),y.onAfterShadow(i,y,v,b,P,ft,$)}}}else if(L.visible){let z=S(y,L,C,U);y.onBeforeShadow(i,y,v,b,P,z,null),i.renderBufferDirect(b,null,P,z,y,null),y.onAfterShadow(i,y,v,b,P,z,null)}}let I=y.children;for(let P=0,L=I.length;P<L;P++)M(I[P],v,b,C,A,U)}function w(y){y.target.removeEventListener("dispose",w);for(let b in c){let C=c[b],A=y.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function uw(i,t){function e(){let D=!1,j=new he,it=null,rt=new he(0,0,0,0);return{setMask:function(pt){it!==pt&&!D&&(i.colorMask(pt,pt,pt,pt),it=pt)},setLocked:function(pt){D=pt},setClear:function(pt,gt,Ut,st,Gt){Gt===!0&&(pt*=st,gt*=st,Ut*=st),j.set(pt,gt,Ut,st),rt.equals(j)===!1&&(i.clearColor(pt,gt,Ut,st),rt.copy(j))},reset:function(){D=!1,it=null,rt.set(-1,0,0,0)}}}function n(){let D=!1,j=!1,it=null,rt=null,pt=null;return{setReversed:function(gt){if(j!==gt){let Ut=t.get("EXT_clip_control");gt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),j=gt;let st=pt;pt=null,this.setClear(st)}},getReversed:function(){return j},setTest:function(gt){gt?V(i.DEPTH_TEST):et(i.DEPTH_TEST)},setMask:function(gt){it!==gt&&!D&&(i.depthMask(gt),it=gt)},setFunc:function(gt){if(j&&(gt=Hp[gt]),rt!==gt){switch(gt){case Ia:i.depthFunc(i.NEVER);break;case La:i.depthFunc(i.ALWAYS);break;case Ua:i.depthFunc(i.LESS);break;case fr:i.depthFunc(i.LEQUAL);break;case Na:i.depthFunc(i.EQUAL);break;case Fa:i.depthFunc(i.GEQUAL);break;case Oa:i.depthFunc(i.GREATER);break;case Ba:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=gt}},setLocked:function(gt){D=gt},setClear:function(gt){pt!==gt&&(pt=gt,j&&(gt=1-gt),i.clearDepth(gt))},reset:function(){D=!1,it=null,rt=null,pt=null,j=!1}}}function s(){let D=!1,j=null,it=null,rt=null,pt=null,gt=null,Ut=null,st=null,Gt=null;return{setTest:function(Rt){D||(Rt?V(i.STENCIL_TEST):et(i.STENCIL_TEST))},setMask:function(Rt){j!==Rt&&!D&&(i.stencilMask(Rt),j=Rt)},setFunc:function(Rt,_t,Xt){(it!==Rt||rt!==_t||pt!==Xt)&&(i.stencilFunc(Rt,_t,Xt),it=Rt,rt=_t,pt=Xt)},setOp:function(Rt,_t,Xt){(gt!==Rt||Ut!==_t||st!==Xt)&&(i.stencilOp(Rt,_t,Xt),gt=Rt,Ut=_t,st=Xt)},setLocked:function(Rt){D=Rt},setClear:function(Rt){Gt!==Rt&&(i.clearStencil(Rt),Gt=Rt)},reset:function(){D=!1,j=null,it=null,rt=null,pt=null,gt=null,Ut=null,st=null,Gt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,m=!1,g=null,x=null,S=null,M=null,w=null,y=null,v=null,b=new $t(0,0,0),C=0,A=!1,U=null,B=null,I=null,P=null,L=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,Z=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec($)[1]),F=Z>=1):$.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),F=Z>=2);let tt=null,ft={},mt=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),q=new he().fromArray(mt),ot=new he().fromArray(Vt);function wt(D,j,it,rt){let pt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(D,gt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<it;Ut++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(j+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return gt}let k={};k[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(i.DEPTH_TEST),o.setFunc(fr),fe(!1),$n(jh),V(i.CULL_FACE),Jt(Fs);function V(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function et(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function St(D,j){return D===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===j&&d[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),d[i.DRAW_FRAMEBUFFER]=j,d[i.READ_FRAMEBUFFER]=j,!0):d[D]===j?!1:(i.bindFramebuffer(D,j),d[D]=j,!0)}function vt(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),d[D]||null}function Ct(D,j){let it=p,rt=!1;if(D){it=f.get(j),it===void 0&&(it=[],f.set(j,it));let pt=D.textures;if(it.length!==pt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Ut=pt.length;gt<Ut;gt++)it[gt]=i.COLOR_ATTACHMENT0+gt;it.length=pt.length,rt=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,rt=!0);rt&&i.drawBuffers(it)}function Wt(D){return _!==D?(i.useProgram(D),_=D,!0):!1}let It={[Os]:i.FUNC_ADD,[hp]:i.FUNC_SUBTRACT,[up]:i.FUNC_REVERSE_SUBTRACT};It[dp]=i.MIN,It[fp]=i.MAX;let be={[pp]:i.ZERO,[hl]:i.ONE,[mp]:i.SRC_COLOR,[tu]:i.SRC_ALPHA,[Sp]:i.SRC_ALPHA_SATURATE,[xp]:i.DST_COLOR,[_p]:i.DST_ALPHA,[gp]:i.ONE_MINUS_SRC_COLOR,[go]:i.ONE_MINUS_SRC_ALPHA,[yp]:i.ONE_MINUS_DST_COLOR,[vp]:i.ONE_MINUS_DST_ALPHA,[Mp]:i.CONSTANT_COLOR,[wp]:i.ONE_MINUS_CONSTANT_COLOR,[bp]:i.CONSTANT_ALPHA,[Tp]:i.ONE_MINUS_CONSTANT_ALPHA};function Jt(D,j,it,rt,pt,gt,Ut,st,Gt,Rt){if(D===Fs){m===!0&&(et(i.BLEND),m=!1);return}if(m===!1&&(V(i.BLEND),m=!0),D!==cl){if(D!==g||Rt!==A){if((x!==Os||w!==Os)&&(i.blendEquation(i.FUNC_ADD),x=Os,w=Os),Rt)switch(D){case br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kh:i.blendFunc(i.ONE,i.ONE);break;case Qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Nt("WebGLState: Invalid blending: ",D);break}else switch(D){case br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Qh:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jh:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",D);break}S=null,M=null,y=null,v=null,b.set(0,0,0),C=0,g=D,A=Rt}return}pt=pt||j,gt=gt||it,Ut=Ut||rt,(j!==x||pt!==w)&&(i.blendEquationSeparate(It[j],It[pt]),x=j,w=pt),(it!==S||rt!==M||gt!==y||Ut!==v)&&(i.blendFuncSeparate(be[it],be[rt],be[gt],be[Ut]),S=it,M=rt,y=gt,v=Ut),(st.equals(b)===!1||Gt!==C)&&(i.blendColor(st.r,st.g,st.b,Gt),b.copy(st),C=Gt),g=D,A=!1}function dn(D,j){D.side===xn?et(i.CULL_FACE):V(i.CULL_FACE);let it=D.side===un;j&&(it=!it),fe(it),D.blending===br&&D.transparent===!1?Jt(Fs):Jt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let rt=D.stencilWrite;a.setTest(rt),rt&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),wn(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):et(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(D){U!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),U=D)}function $n(D){D!==ap?(V(i.CULL_FACE),D!==B&&(D===jh?i.cullFace(i.BACK):D===lp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):et(i.CULL_FACE),B=D}function Ge(D){D!==I&&(F&&i.lineWidth(D),I=D)}function wn(D,j,it){D?(V(i.POLYGON_OFFSET_FILL),(P!==j||L!==it)&&(P=j,L=it,o.getReversed()&&(j=-j,it=-it),i.polygonOffset(j,it))):et(i.POLYGON_OFFSET_FILL)}function Nn(D){D?V(i.SCISSOR_TEST):et(i.SCISSOR_TEST)}function Fn(D){D===void 0&&(D=i.TEXTURE0+z-1),tt!==D&&(i.activeTexture(D),tt=D)}function O(D,j,it){it===void 0&&(tt===null?it=i.TEXTURE0+z-1:it=tt);let rt=ft[it];rt===void 0&&(rt={type:void 0,texture:void 0},ft[it]=rt),(rt.type!==D||rt.texture!==j)&&(tt!==it&&(i.activeTexture(it),tt=it),i.bindTexture(D,j||k[D]),rt.type=D,rt.texture=j)}function On(){let D=ft[tt];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function pe(){try{i.compressedTexImage2D(...arguments)}catch(D){Nt("WebGLState:",D)}}function me(){try{i.compressedTexImage3D(...arguments)}catch(D){Nt("WebGLState:",D)}}function ct(){try{i.texSubImage2D(...arguments)}catch(D){Nt("WebGLState:",D)}}function Fe(){try{i.texSubImage3D(...arguments)}catch(D){Nt("WebGLState:",D)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Nt("WebGLState:",D)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Nt("WebGLState:",D)}}function R(){try{i.texStorage2D(...arguments)}catch(D){Nt("WebGLState:",D)}}function T(){try{i.texStorage3D(...arguments)}catch(D){Nt("WebGLState:",D)}}function G(){try{i.texImage2D(...arguments)}catch(D){Nt("WebGLState:",D)}}function nt(){try{i.texImage3D(...arguments)}catch(D){Nt("WebGLState:",D)}}function J(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function at(D,j){u[D]!==j&&(i.pixelStorei(D,j),u[D]=j)}function ht(D){q.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),q.copy(D))}function K(D){ot.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ot.copy(D))}function Q(D,j){let it=c.get(j);it===void 0&&(it=new WeakMap,c.set(j,it));let rt=it.get(D);rt===void 0&&(rt=i.getUniformBlockIndex(j,D.name),i.uniformBlockBinding(j,rt,rt),it.set(D,rt))}function lt(D,j,it){let pt=c.get(j).get(D);l[pt]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,pt,it),l[pt]=it)}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,ft={},d={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,x=null,S=null,M=null,w=null,y=null,v=null,b=new $t(0,0,0),C=0,A=!1,U=null,B=null,I=null,P=null,L=null,q.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:et,bindFramebuffer:St,getBoundFramebuffer:vt,drawBuffers:Ct,useProgram:Wt,setBlending:Jt,setMaterial:dn,setFlipSided:fe,setCullFace:$n,setLineWidth:Ge,setPolygonOffset:wn,setScissorTest:Nn,activeTexture:Fn,bindTexture:O,unbindTexture:On,compressedTexImage2D:pe,compressedTexImage3D:me,texImage2D:G,texImage3D:nt,pixelStorei:at,getParameter:J,updateUBOMapping:Q,uniformBlockBinding:lt,texStorage2D:R,texStorage3D:T,texSubImage2D:ct,texSubImage3D:Fe,compressedTexSubImage2D:Lt,compressedTexSubImage3D:kt,scissor:ht,viewport:K,reset:bt}}function dw(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ht,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return m?new OffscreenCanvas(R,T):no("canvas")}function x(R,T,G){let nt=1,J=kt(R);if((J.width>G||J.height>G)&&(nt=G/Math.max(J.width,J.height)),nt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let at=Math.floor(nt*J.width),ht=Math.floor(nt*J.height);d===void 0&&(d=g(at,ht));let K=T?g(at,ht):d;return K.width=at,K.height=ht,K.getContext("2d").drawImage(R,0,0,at,ht),Ot("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+at+"x"+ht+")."),K}else return"data"in R&&Ot("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),R;return R}function S(R){return R.type===yn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){i.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,T,G,nt,J,at=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ht;nt&&(ht=t.get("EXT_texture_norm16"),ht||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=T;if(T===i.RED&&(G===i.FLOAT&&(K=i.R32F),G===i.HALF_FLOAT&&(K=i.R16F),G===i.UNSIGNED_BYTE&&(K=i.R8),G===i.UNSIGNED_SHORT&&ht&&(K=ht.R16_EXT),G===i.SHORT&&ht&&(K=ht.R16_SNORM_EXT)),T===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.R8UI),G===i.UNSIGNED_SHORT&&(K=i.R16UI),G===i.UNSIGNED_INT&&(K=i.R32UI),G===i.BYTE&&(K=i.R8I),G===i.SHORT&&(K=i.R16I),G===i.INT&&(K=i.R32I)),T===i.RG&&(G===i.FLOAT&&(K=i.RG32F),G===i.HALF_FLOAT&&(K=i.RG16F),G===i.UNSIGNED_BYTE&&(K=i.RG8),G===i.UNSIGNED_SHORT&&ht&&(K=ht.RG16_EXT),G===i.SHORT&&ht&&(K=ht.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RG8UI),G===i.UNSIGNED_SHORT&&(K=i.RG16UI),G===i.UNSIGNED_INT&&(K=i.RG32UI),G===i.BYTE&&(K=i.RG8I),G===i.SHORT&&(K=i.RG16I),G===i.INT&&(K=i.RG32I)),T===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGB8UI),G===i.UNSIGNED_SHORT&&(K=i.RGB16UI),G===i.UNSIGNED_INT&&(K=i.RGB32UI),G===i.BYTE&&(K=i.RGB8I),G===i.SHORT&&(K=i.RGB16I),G===i.INT&&(K=i.RGB32I)),T===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),G===i.UNSIGNED_INT&&(K=i.RGBA32UI),G===i.BYTE&&(K=i.RGBA8I),G===i.SHORT&&(K=i.RGBA16I),G===i.INT&&(K=i.RGBA32I)),T===i.RGB&&(G===i.UNSIGNED_SHORT&&ht&&(K=ht.RGB16_EXT),G===i.SHORT&&ht&&(K=ht.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),T===i.RGBA){let Q=at?to:Kt.getTransfer(J);G===i.FLOAT&&(K=i.RGBA32F),G===i.HALF_FLOAT&&(K=i.RGBA16F),G===i.UNSIGNED_BYTE&&(K=Q===re?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&ht&&(K=ht.RGBA16_EXT),G===i.SHORT&&ht&&(K=ht.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(R,T){let G;return R?T===null||T===ei||T===zs?G=i.DEPTH24_STENCIL8:T===yn?G=i.DEPTH32F_STENCIL8:T===Tr&&(G=i.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ei||T===zs?G=i.DEPTH_COMPONENT24:T===yn?G=i.DEPTH_COMPONENT32F:T===Tr&&(G=i.DEPTH_COMPONENT16),G}function b(R,T){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==Me&&R.minFilter!==qe?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function C(R){let T=new WeakRef(R);n.get(R).__ref=T,p.add(T),_.register(R,T,T)}function A(R){let T=n.get(R).__ref;T!==void 0&&(p.delete(T),_.unregister(T))}function U(R){I(R.target)}function B(R){P(R.target)}function I(R){R.removeEventListener("dispose",U),A(R),z(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function P(R){R.removeEventListener("dispose",B),A(R),Z(R)}function L(){for(let R of p){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?P(T):I(T))}p.clear(),u.clear()}function z(R){let T=n.get(R);if(T.__webglInit===void 0)return;let G=R.source,nt=f.get(G);if(nt){let J=nt[T.__cacheKey];J.usedTimes--,J.usedTimes===0&&F(R),Object.keys(nt).length===0&&f.delete(G)}n.remove(R)}function F(R){let T=n.get(R);i.deleteTexture(T.__webglTexture);let G=R.source,nt=f.get(G);delete nt[T.__cacheKey],o.memory.textures--}function Z(R){let T=n.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&I(G),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let at=0;at<T.__webglFramebuffer[J].length;at++)i.deleteFramebuffer(T.__webglFramebuffer[J][at]);else i.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)i.deleteFramebuffer(T.__webglFramebuffer[J]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let nt=R.textures;for(let J=0,at=nt.length;J<at;J++){let ht=n.get(nt[J]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),o.memory.textures--),n.remove(nt[J])}n.remove(R)}let $=0;function tt(){$=0}function ft(){return $}function mt(R){$=R}function Vt(){let R=$;return R>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,R}function q(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function ot(R,T){let G=n.get(R);if(R.isVideoTexture&&Fe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let nt=R.image;if(nt===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{Jt(G,R,T);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+T)}function wt(R,T){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Jt(G,R,T);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+T)}function k(R,T){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Jt(G,R,T);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+T)}function V(R,T){let G=n.get(R);if(R.version>0&&G.__version!==R.version){dn(G,R,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+T)}let et={[pr]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[za]:i.MIRRORED_REPEAT},St={[Me]:i.NEAREST,[ul]:i.NEAREST_MIPMAP_NEAREST,[cu]:i.NEAREST_MIPMAP_LINEAR,[qe]:i.LINEAR,[Rp]:i.LINEAR_MIPMAP_NEAREST,[Bs]:i.LINEAR_MIPMAP_LINEAR},vt={[Ip]:i.NEVER,[yu]:i.ALWAYS,[Lp]:i.LESS,[vu]:i.LEQUAL,[Up]:i.EQUAL,[xu]:i.GEQUAL,[Np]:i.GREATER,[Fp]:i.NOTEQUAL};function Ct(R,T){let G=T.magFilter,nt=T.minFilter;if(T.type===yn&&T.format!==pi&&T.format!==vi&&t.has("OES_texture_float_linear")===!1&&((G!==Me||nt!==Me&&nt!==ul)&&fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Me,nt=nt!==Me&&nt!==qe&&T.mipmaps.length>0?ul:Me),i.texParameteri(R,i.TEXTURE_WRAP_S,et[T.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,et[T.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,et[T.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,St[G]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,St[nt]),T.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,vt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Me||T.minFilter!==cu&&T.minFilter!==Bs||T.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Wt(R,T){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",U),C(T));let nt=T.source,J=f.get(nt);J===void 0&&(J={},f.set(nt,J));let at=q(T);if(at!==R.__cacheKey){J[at]===void 0&&(J[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),J[at].usedTimes++;let ht=J[R.__cacheKey];ht!==void 0&&(J[R.__cacheKey].usedTimes--,ht.usedTimes===0&&F(T)),R.__cacheKey=at,R.__webglTexture=J[at].texture}return G}function It(R,T,G){return Math.floor(Math.floor(R/G)/T)}function be(R,T,G,nt){let at=R.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,G,nt,T.data);else{at.sort((bt,D)=>bt.start-D.start);let ht=0;for(let bt=1;bt<at.length;bt++){let D=at[ht],j=at[bt],it=D.start+D.count,rt=It(j.start,T.width,4),pt=It(D.start,T.width,4);j.start<=it+1&&rt===pt&&It(j.start+j.count-1,T.width,4)===rt?D.count=Math.max(D.count,j.start+j.count-D.start):(++ht,at[ht]=j)}at.length=ht+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let bt=0,D=at.length;bt<D;bt++){let j=at[bt],it=Math.floor(j.start/4),rt=Math.ceil(j.count/4),pt=it%T.width,gt=Math.floor(it/T.width),Ut=rt,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt),e.texSubImage2D(i.TEXTURE_2D,0,pt,gt,Ut,st,G,nt,T.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function Jt(R,T,G){let nt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(nt=i.TEXTURE_3D);let J=Wt(R,T),at=T.source;e.bindTexture(nt,R.__webglTexture,i.TEXTURE0+G);let ht=n.get(at);if(at.version!==ht.__version||J===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let st=Kt.getPrimaries(Kt.workingColorSpace),Gt=T.colorSpace===si?null:Kt.getPrimaries(T.colorSpace),Rt=T.colorSpace===si||st===Gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let Q=x(T.image,!1,s.maxTextureSize);Q=Lt(T,Q);let lt=r.convert(T.format,T.colorSpace),bt=r.convert(T.type),D=y(T.internalFormat,lt,bt,T.normalized,T.colorSpace,T.isVideoTexture);Ct(nt,T);let j,it=T.mipmaps,rt=T.isVideoTexture!==!0,pt=ht.__version===void 0||J===!0,gt=at.dataReady,Ut=b(T,Q);if(T.isDepthTexture)D=v(T.format===vi,T.type),pt&&(rt?e.texStorage2D(i.TEXTURE_2D,1,D,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,D,Q.width,Q.height,0,lt,bt,null));else if(T.isDataTexture)if(it.length>0){rt&&pt&&e.texStorage2D(i.TEXTURE_2D,Ut,D,it[0].width,it[0].height);for(let st=0,Gt=it.length;st<Gt;st++)j=it[st],rt?gt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,j.width,j.height,lt,bt,j.data):e.texImage2D(i.TEXTURE_2D,st,D,j.width,j.height,0,lt,bt,j.data);T.generateMipmaps=!1}else rt?(pt&&e.texStorage2D(i.TEXTURE_2D,Ut,D,Q.width,Q.height),gt&&be(T,Q,lt,bt)):e.texImage2D(i.TEXTURE_2D,0,D,Q.width,Q.height,0,lt,bt,Q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){rt&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,D,it[0].width,it[0].height,Q.depth);for(let st=0,Gt=it.length;st<Gt;st++)if(j=it[st],T.format!==ii)if(lt!==null)if(rt){if(gt)if(T.layerUpdates.size>0){let Rt=Au(j.width,j.height,T.format,T.type);for(let _t of T.layerUpdates){let Xt=j.data.subarray(_t*Rt/j.data.BYTES_PER_ELEMENT,(_t+1)*Rt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,_t,j.width,j.height,1,lt,Xt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,j.width,j.height,Q.depth,lt,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,D,j.width,j.height,Q.depth,0,j.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,j.width,j.height,Q.depth,lt,bt,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,D,j.width,j.height,Q.depth,0,lt,bt,j.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{rt&&pt&&e.texStorage2D(i.TEXTURE_2D,Ut,D,it[0].width,it[0].height);for(let st=0,Gt=it.length;st<Gt;st++)j=it[st],T.format!==ii?lt!==null?rt?gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,j.width,j.height,lt,j.data):e.compressedTexImage2D(i.TEXTURE_2D,st,D,j.width,j.height,0,j.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?gt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,j.width,j.height,lt,bt,j.data):e.texImage2D(i.TEXTURE_2D,st,D,j.width,j.height,0,lt,bt,j.data)}else if(T.isDataArrayTexture)if(rt){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,D,Q.width,Q.height,Q.depth),gt)if(T.layerUpdates.size>0){let st=Au(Q.width,Q.height,T.format,T.type);for(let Gt of T.layerUpdates){let Rt=Q.data.subarray(Gt*st/Q.data.BYTES_PER_ELEMENT,(Gt+1)*st/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Gt,Q.width,Q.height,1,lt,bt,Rt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,lt,bt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,Q.width,Q.height,Q.depth,0,lt,bt,Q.data);else if(T.isData3DTexture)rt?(pt&&e.texStorage3D(i.TEXTURE_3D,Ut,D,Q.width,Q.height,Q.depth),gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,lt,bt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,D,Q.width,Q.height,Q.depth,0,lt,bt,Q.data);else if(T.isFramebufferTexture){if(pt)if(rt)e.texStorage2D(i.TEXTURE_2D,Ut,D,Q.width,Q.height);else{let st=Q.width,Gt=Q.height;for(let Rt=0;Rt<Ut;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,D,st,Gt,0,lt,bt,null),st>>=1,Gt>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let st=i.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==st){st.appendChild(Q),u.add(T),st.onpaint=Xt=>{let De=Xt.changedElements;for(let Yn of u)De.includes(Yn.image)&&(Yn.needsUpdate=!0)},st.requestPaint();return}let Gt;try{Gt=st.getElementImageDefaultSize(Q)}catch(Xt){if(Xt.name!=="InvalidStateError")throw Xt;st.requestPaint();return}let Rt=Math.ceil(Gt.width),_t=Math.ceil(Gt.height);if(Rt===0||_t===0)return;(pt||R.__width!==Rt||R.__height!==_t)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Rt,_t,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Rt,R.__height=_t),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Rt,height:_t}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(it.length>0){if(rt&&pt){let st=kt(it[0]);e.texStorage2D(i.TEXTURE_2D,Ut,D,st.width,st.height)}for(let st=0,Gt=it.length;st<Gt;st++)j=it[st],rt?gt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,lt,bt,j):e.texImage2D(i.TEXTURE_2D,st,D,lt,bt,j);T.generateMipmaps=!1}else if(rt){if(pt){let st=kt(Q);e.texStorage2D(i.TEXTURE_2D,Ut,D,st.width,st.height)}gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,bt,Q)}else e.texImage2D(i.TEXTURE_2D,0,D,lt,bt,Q);S(T)&&T.mipmapsAutoUpdate===!0&&M(nt),ht.__version=at.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function dn(R,T,G){if(T.image.length!==6)return;let nt=Wt(R,T),J=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);let at=n.get(J);if(J.version!==at.__version||nt===!0){e.activeTexture(i.TEXTURE0+G);let ht=Kt.getPrimaries(Kt.workingColorSpace),K=T.colorSpace===si?null:Kt.getPrimaries(T.colorSpace),Q=T.colorSpace===si||ht===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let lt=T.isCompressedTexture||T.image[0].isCompressedTexture,bt=T.image[0]&&T.image[0].isDataTexture,D=[];for(let _t=0;_t<6;_t++)!lt&&!bt?D[_t]=x(T.image[_t],!0,s.maxCubemapSize):D[_t]=bt?T.image[_t].image:T.image[_t],D[_t]=Lt(T,D[_t]);let j=D[0],it=r.convert(T.format,T.colorSpace),rt=r.convert(T.type),pt=y(T.internalFormat,it,rt,T.normalized,T.colorSpace),gt=T.isVideoTexture!==!0,Ut=at.__version===void 0||nt===!0,st=J.dataReady,Gt=b(T,j);Ct(i.TEXTURE_CUBE_MAP,T);let Rt;if(T.isDepthTexture){if(pt=v(T.format===vi,T.type),Ut)if(gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,pt,j.width,j.height);else for(let _t=0;_t<6;_t++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,pt,j.width,j.height,0,it,rt,null)}else if(lt){gt&&Ut&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,pt,j.width,j.height);for(let _t=0;_t<6;_t++){Rt=D[_t].mipmaps;for(let Xt=0;Xt<Rt.length;Xt++){let De=Rt[Xt];T.format!==ii?it!==null?gt?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt,0,0,De.width,De.height,it,De.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt,pt,De.width,De.height,0,De.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt,0,0,De.width,De.height,it,rt,De.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt,pt,De.width,De.height,0,it,rt,De.data)}}}else{if(Rt=T.mipmaps,gt&&Ut){Rt.length>0&&Gt++;let _t=kt(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,pt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(bt){gt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,D[_t].width,D[_t].height,it,rt,D[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,pt,D[_t].width,D[_t].height,0,it,rt,D[_t].data);for(let Xt=0;Xt<Rt.length;Xt++){let Yn=Rt[Xt].image[_t].image;gt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt+1,0,0,Yn.width,Yn.height,it,rt,Yn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt+1,pt,Yn.width,Yn.height,0,it,rt,Yn.data)}}else{gt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,it,rt,D[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,pt,it,rt,D[_t]);for(let Xt=0;Xt<Rt.length;Xt++){let De=Rt[Xt];gt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt+1,0,0,it,rt,De.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt+1,pt,it,rt,De.image[_t])}}}S(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),at.__version=J.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function fe(R,T,G,nt,J,at){let ht=r.convert(G.format,G.colorSpace),K=r.convert(G.type),Q=y(G.internalFormat,ht,K,G.normalized,G.colorSpace),lt=n.get(T),bt=n.get(G);if(bt.__renderTarget=T,!lt.__hasExternalTextures){let D=Math.max(1,T.width>>at),j=Math.max(1,T.height>>at);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,at,Q,D,j,T.depth,0,ht,K,null):e.texImage2D(J,at,Q,D,j,0,ht,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ct(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,J,bt.__webglTexture,0,me(T)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,J,bt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $n(R,T,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),T.depthBuffer){let nt=T.depthTexture,J=nt&&nt.isDepthTexture?nt.type:null,at=v(T.stencilBuffer,J),ht=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(T),at,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(T),at,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,at,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,R)}else{let nt=T.textures;for(let J=0;J<nt.length;J++){let at=nt[J],ht=r.convert(at.format,at.colorSpace),K=r.convert(at.type),Q=y(at.internalFormat,ht,K,at.normalized,at.colorSpace);ct(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(T),Q,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(T),Q,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Q,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(R,T,G){let nt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(T.depthTexture);J.__renderTarget=T;let at=nt?T.depthTexture.image[0]:T.depthTexture.image;(!J.__webglTexture||at.width!==T.width||at.height!==T.height)&&(at.width=T.width,at.height=T.height,T.depthTexture.needsUpdate=!0),nt?V(T.depthTexture,0):ot(T.depthTexture,0);let ht=J.__webglTexture,K=me(T),Q=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,lt=T.depthTexture.format===vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===pi)ct(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,Q,ht,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,lt,Q,ht,0);else if(T.depthTexture.format===vi)ct(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,Q,ht,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,lt,Q,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wn(R){let T=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let nt=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),nt){let J=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,nt.removeEventListener("dispose",J)};nt.addEventListener("dispose",J),T.__depthDisposeCallback=J}T.__boundDepthTexture=nt}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(G)for(let nt=0;nt<6;nt++)Ge(T.__webglFramebuffer[nt],R,nt);else R.texture.mipmaps.length>0?Ge(T.__webglFramebuffer[0],R,0):Ge(T.__webglFramebuffer,R,0);else if(G){T.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[nt]),T.__webglDepthbuffer[nt]===void 0)T.__webglDepthbuffer[nt]=i.createRenderbuffer(),$n(T.__webglDepthbuffer[nt],R,!1);else{let J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=T.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,at)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),$n(T.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nn(R,T,G){let nt=n.get(R);T!==void 0&&fe(nt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&wn(R)}function Fn(R){let T=R.texture,G=n.get(R),nt=n.get(T);R.addEventListener("dispose",B),C(R);let J=R.textures,at=R.isWebGLCubeRenderTarget===!0,ht=J.length>1;if(ht||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=T.version,o.memory.textures++),at){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(T.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let Q=0;Q<T.mipmaps.length;Q++)G.__webglFramebuffer[K][Q]=i.createFramebuffer()}else G.__webglFramebuffer[K]=i.createFramebuffer()}else{if(T.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<T.mipmaps.length;K++)G.__webglFramebuffer[K]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(ht)for(let K=0,Q=J.length;K<Q;K++){let lt=n.get(J[K]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&ct(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<J.length;K++){let Q=J[K];G.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[K]);let lt=r.convert(Q.format,Q.colorSpace),bt=r.convert(Q.type),D=y(Q.internalFormat,lt,bt,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),j=me(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,D,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,G.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),$n(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),Ct(i.TEXTURE_CUBE_MAP,T);for(let K=0;K<6;K++)if(T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)fe(G.__webglFramebuffer[K][Q],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else fe(G.__webglFramebuffer[K],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);S(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let K=0,Q=J.length;K<Q;K++){let lt=J[K],bt=n.get(lt),D=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(D=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,bt.__webglTexture),Ct(D,lt),fe(G.__webglFramebuffer,R,lt,i.COLOR_ATTACHMENT0+K,D,0),S(lt)&&M(D)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,nt.__webglTexture),Ct(K,T),T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)fe(G.__webglFramebuffer[Q],R,T,i.COLOR_ATTACHMENT0,K,Q);else fe(G.__webglFramebuffer,R,T,i.COLOR_ATTACHMENT0,K,0);S(T)?M(K):T.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&wn(R)}function O(R){let T=R.textures;for(let G=0,nt=T.length;G<nt;G++){let J=T[G];if(S(J)&&J.mipmapsAutoUpdate===!0){let at=w(R),ht=n.get(J).__webglTexture;e.bindTexture(at,ht),M(at),e.unbindTexture()}}}let On=[];function pe(R){if(R.samples>0){if(ct(R)===!1){let T=R.textures,G=R.width,nt=R.height,J=i.COLOR_BUFFER_BIT,at=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(R),K=T.length>1;if(K)for(let lt=0;lt<T.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let lt=0;lt<T.length;lt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let bt=n.get(T[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,bt,0)}i.blitFramebuffer(0,0,G,nt,0,0,G,nt,J,i.NEAREST),l===!0&&(On.length=0,On.push(i.COLOR_ATTACHMENT0+lt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&On.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,On))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let lt=0;lt<T.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let bt=n.get(T[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let T=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function me(R){return Math.min(s.maxSamples,R.samples)}function ct(R){let T=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Fe(R){let T=o.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function Lt(R,T){let G=R.colorSpace,nt=R.format,J=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Jr&&G!==si&&(Kt.getTransfer(G)===re?(nt!==ii||J!==Ln)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",G)),T}function kt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Vt,this.resetTextureUnits=tt,this.getTextureUnits=ft,this.setTextureUnits=mt,this.setTexture2D=ot,this.setTexture2DArray=wt,this.setTexture3D=k,this.setTextureCube=V,this.rebindTextures=Nn,this.setupRenderTarget=Fn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=wn,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ct,this.dispose=L}function fw(i,t){function e(n,s=si){let r,o=Kt.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===du)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hu)return i.BYTE;if(n===uu)return i.SHORT;if(n===Tr)return i.UNSIGNED_SHORT;if(n===dl)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===ni)return i.HALF_FLOAT;if(n===pu)return i.ALPHA;if(n===mu)return i.RGB;if(n===ii)return i.RGBA;if(n===pi)return i.DEPTH_COMPONENT;if(n===vi)return i.DEPTH_STENCIL;if(n===gu)return i.RED;if(n===ml)return i.RED_INTEGER;if(n===ds)return i.RG;if(n===gl)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===yo||n===So||n===Mo||n===wo)if(o===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vl||n===xl||n===yl||n===Sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ml||n===wl||n===bl||n===Tl||n===El||n===bo||n===Al)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ml||n===wl)return o===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tl)return r.COMPRESSED_R11_EAC;if(n===El)return r.COMPRESSED_SIGNED_R11_EAC;if(n===bo)return r.COMPRESSED_RG11_EAC;if(n===Al)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rl||n===Cl||n===Pl||n===Dl||n===Il||n===Ll||n===Ul||n===Nl||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ul)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ol)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vl||n===Gl||n===Wl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vl)return o===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xl||n===$l||n===To||n===Yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===To)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var pw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mw=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new co(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ue({vertexShader:pw,fragmentShader:mw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new Oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bu=class extends mi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new Ou,g={},x=e.getContextAttributes(),S=null,M=null,w=[],y=[],v=new Ht,b=null,C=null,A=new Ye;A.viewport=new he;let U=new Ye;U.viewport=new he;let B=[A,U],I=new ll,P=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ot=w[q];return ot===void 0&&(ot=new _r,w[q]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(q){let ot=w[q];return ot===void 0&&(ot=new _r,w[q]=ot),ot.getGripSpace()},this.getHand=function(q){let ot=w[q];return ot===void 0&&(ot=new _r,w[q]=ot),ot.getHandSpace()};function z(q){let ot=y.indexOf(q.inputSource);if(ot===-1)return;let wt=w[ot];wt!==void 0&&(wt.update(q.inputSource,q.frame,c||o),wt.dispatchEvent({type:q.type,data:q.inputSource}))}function F(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",Z);for(let q=0;q<w.length;q++){let ot=y[q];ot!==null&&(y[q]=null,w[q].disconnect(ot))}P=null,L=null,m.reset();for(let q in g)delete g[q];if(t.setRenderTarget(S),f=null,d=null,u=null,s=null,M=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),C!==null){let q=C.camera;q.fov=C.fov,q.zoom=C.zoom,q.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",F),s.addEventListener("inputsourceschange",Z),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,k=null,V=null;x.depth&&(V=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=x.stencil?vi:pi,k=x.stencil?zs:ei);let et={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(et),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Dn(d.textureWidth,d.textureHeight,{format:ii,type:Ln,depthTexture:new Fi(d.textureWidth,d.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let wt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Dn(f.framebufferWidth,f.framebufferHeight,{format:ii,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Vt.setContext(s),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(q){for(let ot=0;ot<q.removed.length;ot++){let wt=q.removed[ot],k=y.indexOf(wt);k>=0&&(y[k]=null,w[k].disconnect(wt))}for(let ot=0;ot<q.added.length;ot++){let wt=q.added[ot],k=y.indexOf(wt);if(k===-1){for(let et=0;et<w.length;et++)if(et>=y.length){y.push(wt),k=et;break}else if(y[et]===null){y[et]=wt,k=et;break}if(k===-1)break}let V=w[k];V&&V.connect(wt)}}function $(q,ot){ot===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ot.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ot=q.near,wt=q.far;m.texture!==null&&(m.depthNear>0&&(ot=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),I.near=U.near=A.near=ot,I.far=U.far=A.far=wt,(P!==I.near||L!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),P=I.near,L=I.far),I.layers.mask=q.layers.mask|6,A.layers.mask=I.layers.mask&-5,U.layers.mask=I.layers.mask&-3;let k=q.parent,V=I.cameras;$(I,k);for(let et=0;et<V.length;et++)$(V[et],k);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&q.isPerspectiveCamera&&(C={camera:q,fov:q.fov,zoom:q.zoom}),tt(q,I,k)};function tt(q,ot,wt){wt===null?q.matrix.copy(ot.matrixWorld):(q.matrix.copy(wt.matrixWorld),q.matrix.invert(),q.matrix.multiply(ot.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ot.projectionMatrix),q.projectionMatrixInverse.copy(ot.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ha*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(q){return g[q]};let ft=null;function mt(q,ot){if(h=ot.getViewerPose(c||o),p=ot,h!==null){let wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let k=!1;wt.length!==I.cameras.length&&(I.cameras.length=0,k=!0);for(let vt=0;vt<wt.length;vt++){let Ct=wt[vt],Wt=null;if(f!==null)Wt=f.getViewport(Ct);else{let be=u.getViewSubImage(d,Ct);Wt=be.viewport,vt===0&&(t.setRenderTargetTextures(M,be.colorTexture,be.depthStencilTexture),t.setRenderTarget(M))}let It=B[vt];It===void 0&&(It=new Ye,It.layers.enable(vt),It.viewport=new he,B[vt]=It),It.matrix.fromArray(Ct.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(Ct.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),vt===0&&(I.matrix.copy(It.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),k===!0&&I.cameras.push(It)}let V=s.enabledFeatures;if(V&&V.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let vt=u.getDepthInformation(wt[0]);vt&&vt.isValid&&vt.texture&&m.init(vt,s.renderState)}if(V&&V.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let vt=0;vt<wt.length;vt++){let Ct=wt[vt].camera;if(Ct){let Wt=g[Ct];Wt||(Wt=new co,g[Ct]=Wt);let It=u.getCameraImage(Ct);Wt.sourceTexture=It}}}}for(let wt=0;wt<w.length;wt++){let k=y[wt],V=w[wt];k!==null&&V!==void 0&&V.update(k,ot,c||o)}ft&&ft(q,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),p=null}let Vt=new fm;Vt.setAnimationLoop(mt),this.setAnimationLoop=function(q){ft=q},this.dispose=function(){}}},gw=new ie,wm=new zt;wm.set(-1,0,0,0,1,0,0,0,1);function _w(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,bu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,S,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,x,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===un&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===un&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=t.get(g),S=x.envMap,M=x.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(gw.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(wm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===un&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vw(i,t,e,n){let s={},r={};function o(x,S){let M=S.program;n.uniformBlockBinding(x,M,s[x.id])}function a(x,S){let M=s[x.id];M===void 0&&(p(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",m));let w=S.program;n.updateUBOMapping(x,w);let y=t.render.frame;r[x.id]!==y&&(c(x),r[x.id]=y)}function l(x){let S=i.createBuffer(),M=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(x){let S=s[x.id],M=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let y=0,v=M.length;y<v;y++){let b=M[y];if(Array.isArray(b))for(let C=0,A=b.length;C<A;C++)h(b[C],y,C,w);else h(b,y,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,S,M,w){if(d(x,S,M,w)===!0){let y=x.__offset,v=x.value;if(Array.isArray(v)){let b=0;for(let C=0;C<v.length;C++){let A=v[C],U=_(A,!0);u(A,x.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,x.__data)}}function u(x,S,M){typeof x=="number"||typeof x=="boolean"?S[M]=x:x.isMatrix3?(S[M]=x.elements[0],S[M+1]=x.elements[1],S[M+2]=x.elements[2],S[M+3]=0,S[M+4]=x.elements[3],S[M+5]=x.elements[4],S[M+6]=x.elements[5],S[M+7]=0,S[M+8]=x.elements[6],S[M+9]=x.elements[7],S[M+10]=x.elements[8],S[M+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-M),M):x.toArray(S,M)}function d(x,S,M,w){let y=x.value,v=S+"_"+M;if(Array.isArray(y)){w[v]===void 0&&(w[v]=[]);let b=w[v],C=!1;for(let A=0;A<y.length;A++)f(y[A],b,A)===!0&&(C=!0);return C}return f(y,w,v)}function f(x,S,M){if(S[M]===void 0)return typeof x=="number"||typeof x=="boolean"?S[M]=x:ArrayBuffer.isView(x)?S[M]=x.slice():S[M]=x.clone(),!0;{let w=S[M];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return S[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function p(x){let S=x.uniforms,M=0,w=16;for(let v=0,b=S.length;v<b;v++){let C=Array.isArray(S[v])?S[v]:[S[v]];for(let A=0,U=C.length;A<U;A++){let B=C[A],I=Array.isArray(B.value)?B.value:[B.value],P=Array.isArray(S[v])||Array.isArray(B.value),L=M;for(let F=0,Z=I.length;F<Z;F++){let $=I[F],tt=_($,P),ft=M%w,mt=ft%tt.boundary,Vt=ft+mt;M+=mt,Vt!==0&&w-Vt<tt.storage&&(M+=w-Vt),F===0&&(L=M),M+=tt.storage}let z=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new z((M-L)/Float32Array.BYTES_PER_ELEMENT),B.__offset=L}}let y=M%w;return y>0&&(M+=w-y),x.__size=M,x.__cache={},this}function _(x,S){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(x){let S=x.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:g}}var xw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function yw(){return xi===null&&(xi=new Sr(xw,16,16,ds,ni),xi.name="DFG_LUT",xi.minFilter=qe,xi.magFilter=qe,xi.wrapS=di,xi.wrapT=di,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var tc=class{constructor(t={}){let{canvas:e=Bp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ln}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=f,m=new Set([_l,gl,ml]),g=new Set([Ln,ei,Tr,zs,fl,pl]),x=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,y=null,v=[],b=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,U=!1,B=null,I=null,P=null,L=null;this._outputColorSpace=$e;let z=0,F=0,Z=null,$=-1,tt=null,ft=new he,mt=new he,Vt=null,q=new $t(0),ot=0,wt=e.width,k=e.height,V=1,et=null,St=null,vt=new he(0,0,wt,k),Ct=new he(0,0,wt,k),Wt=!1,It=new Ns,be=new Ya,Jt=!1,dn=!1,fe=new ie,$n=new H,Ge=new he,wn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nn=!1;function Fn(){return Z===null?V:1}let O=n;function On(E,N){return e.getContext(E,N)}let pe,me,ct,Fe,Lt,kt,R,T,G,nt,J,at,ht,K,Q,lt,bt,D,j,it,rt,pt,gt;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),O===null){let N="webgl2";if(O=On(N,E),O===null)throw On(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ut()}catch(E){throw e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Nt("WebGLRenderer: "+E.message),E}function Ut(){pe=new DS(O),pe.init(),rt=new fw(O,pe),me=new yS(O,pe,t,rt),ct=new uw(O,pe),me.reversedDepthBuffer&&d&&ct.buffers.depth.setReversed(!0),I=O.createFramebuffer(),P=O.createFramebuffer(),L=O.createFramebuffer(),Fe=new US(O),Lt=new KM,kt=new dw(O,pe,ct,Lt,me,rt,Fe),R=new PS(A),T=new Lv(O),pt=new vS(O,T),G=new IS(O,T,Fe,pt),nt=new FS(O,G,T,pt,Fe),D=new NS(O,me,kt),Q=new SS(Lt),J=new jM(A,R,pe,me,pt,Q),at=new _w(A,Lt),ht=new JM,K=new rw(pe),bt=new _S(A,R,ct,nt,p,l),lt=new hw(A,nt,me),gt=new vw(O,Fe,me,ct),j=new xS(O,pe,Fe),it=new LS(O,pe,Fe),Fe.programs=J.programs,A.capabilities=me,A.extensions=pe,A.properties=Lt,A.renderLists=ht,A.shadowMap=lt,A.state=ct,A.info=Fe}_!==Ln&&(C=new BS(_,e.width,e.height,a,s,r));let st=new Bu(A,O);this.xr=st,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=pe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=pe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E===void 0||E===V||(V=E,this.setSize(wt,k,!1))},this.getSize=function(E){return E.set(wt,k)},this.setSize=function(E,N,Y=!0){if(st.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=E,k=N,e.width=Math.floor(E*V),e.height=Math.floor(N*V),Y===!0&&(e.style.width=E+"px",e.style.height=N+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(wt*V,k*V).floor()},this.setDrawingBufferSize=function(E,N,Y){wt=E,k=N,V=Y,e.width=Math.floor(E*Y),e.height=Math.floor(N*Y),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,N)},this.setEffects=function(E){if(_===Ln){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let N=0;N<E.length;N++)if(E[N].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ft)},this.getViewport=function(E){return E.copy(vt)},this.setViewport=function(E,N,Y,W){E.isVector4?vt.set(E.x,E.y,E.z,E.w):vt.set(E,N,Y,W),ct.viewport(ft.copy(vt).multiplyScalar(Fn()).round())},this.getScissor=function(E){return E.copy(Ct)},this.setScissor=function(E,N,Y,W){E.isVector4?Ct.set(E.x,E.y,E.z,E.w):Ct.set(E,N,Y,W),ct.scissor(mt.copy(Ct).multiplyScalar(Fn()).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(E){ct.setScissorTest(Wt=E)},this.setOpaqueSort=function(E){et=E},this.setTransparentSort=function(E){St=E},this.getClearColor=function(E){return E.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,Y=!0){let W=0;if(E){let X=!1;if(Z!==null){let ut=Z.texture.format;X=m.has(ut)}if(X){let ut=Z.texture.type,Tt=g.has(ut),dt=bt.getClearColor(),Mt=bt.getClearAlpha(),Pt=dt.r,Ft=dt.g,jt=dt.b;Tt?(x[0]=Pt,x[1]=Ft,x[2]=jt,x[3]=Mt,O.clearBufferuiv(O.COLOR,0,x)):(S[0]=Pt,S[1]=Ft,S[2]=jt,S[3]=Mt,O.clearBufferiv(O.COLOR,0,S))}else W|=O.COLOR_BUFFER_BIT}N&&(W|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),B=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),C!==null&&C.dispose(),bt.dispose(),ht.dispose(),K.dispose(),kt.dispose(),Lt.dispose(),R.dispose(),nt.dispose(),G.dispose(),pt.dispose(),gt.dispose(),J.dispose(),st.dispose(),st.removeEventListener("sessionstart",fd),st.removeEventListener("sessionend",pd),ms.stop()};function Gt(E){E.preventDefault(),Mu("WebGLRenderer: Context Lost."),U=!0}function Rt(){Mu("WebGLRenderer: Context Restored."),U=!1;let E=Fe.autoReset,N=lt.enabled,Y=lt.autoUpdate,W=lt.needsUpdate,X=lt.type;Ut(),Fe.autoReset=E,lt.enabled=N,lt.autoUpdate=Y,lt.needsUpdate=W,lt.type=X}function _t(E){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Xt(E){let N=E.target;N.removeEventListener("dispose",Xt),De(N)}function De(E){Yn(E),Lt.remove(E)}function Yn(E){let N=Lt.get(E).programs;N!==void 0&&(N.forEach(function(Y){J.releaseProgram(Y)}),(E.isShaderMaterial||E.isNodeMaterial)&&J.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,Y,W,X,ut){N===null&&(N=wn);let Tt=X.isMesh&&X.matrixWorld.determinantAffine()<0,dt=H0(E,N,Y,W,X);ct.setMaterial(W,Tt);let Mt=Y.index,Pt=1;if(W.wireframe===!0){if(Mt=G.getWireframeAttribute(Y),Mt===void 0)return;Pt=2}let Ft=Y.drawRange,jt=Y.attributes.position,At=Ft.start*Pt,Zt=(Ft.start+Ft.count)*Pt;ut!==null&&(At=Math.max(At,ut.start*Pt),Zt=Math.min(Zt,(ut.start+ut.count)*Pt)),Mt!==null?(At=Math.max(At,0),Zt=Math.min(Zt,Mt.count)):jt!=null&&(At=Math.max(At,0),Zt=Math.min(Zt,jt.count));let Te=Zt-At;if(Te<0||Te===1/0)return;pt.setup(X,W,dt,Y,Mt);let ce,ae=j;if(Mt!==null&&(ce=T.get(Mt),ae=it,ae.setIndex(ce)),X.isMesh)W.wireframe===!0?(ct.setLineWidth(W.wireframeLinewidth*Fn()),ae.setMode(O.LINES)):ae.setMode(O.TRIANGLES);else if(X.isLine){let Je=W.linewidth;Je===void 0&&(Je=1),ct.setLineWidth(Je*Fn()),X.isLineSegments?ae.setMode(O.LINES):X.isLineLoop?ae.setMode(O.LINE_LOOP):ae.setMode(O.LINE_STRIP)}else X.isPoints?ae.setMode(O.POINTS):X.isSprite&&ae.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))ae.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Je=X._multiDrawStarts,Et=X._multiDrawCounts,ln=X._multiDrawCount,ne=Mt?T.get(Mt).bytesPerElement:1,gs=Lt.get(W).currentProgram.getUniforms();for(let tn=0;tn<ln;tn++)gs.setValue(O,"_gl_DrawID",tn),ae.render(Je[tn]/ne,Et[tn])}else if(X.isInstancedMesh)ae.renderInstances(At,Te,X.count);else if(Y.isInstancedBufferGeometry){let Je=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Et=Math.min(Y.instanceCount,Je);ae.renderInstances(At,Te,Et)}else ae.render(At,Te)};function dd(E,N,Y,W){B!==null&&E.isNodeMaterial&&B.setObject(W,E),Jt===!0&&Q.setState(E,Y,!1),E.transparent===!0&&E.side===xn&&E.forceSinglePass===!1?(E.side=un,E.needsUpdate=!0,Dr(E,N,W),E.side=hs,E.needsUpdate=!0,Dr(E,N,W),E.side=xn):Dr(E,N,W)}this.compile=function(E,N,Y=null){Y===null&&(Y=E),B!==null&&B.renderStart(E,N,Y),y=K.get(Y),y.init(N),b.push(y),Y.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(y.pushLight(X),X.castShadow&&y.pushShadow(X))}),E!==Y&&E.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(y.pushLight(X),X.castShadow&&y.pushShadow(X))}),y.setupLights(),B!==null&&B.updateLights(y.state.lightsArray),dn=this.localClippingEnabled,Jt=Q.init(this.clippingPlanes,dn),Jt===!0&&Q.setGlobalState(this.clippingPlanes,N),B!==null&&lt.render(y.state.shadowsArray,Y,N);let W=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ut=X.material;if(ut)if(Array.isArray(ut))for(let Tt=0;Tt<ut.length;Tt++){let dt=ut[Tt];dd(dt,Y,N,X),W.add(dt)}else dd(ut,Y,N,X),W.add(ut)}),y=b.pop(),B!==null&&B.renderEnd(),W},this.compileAsync=function(E,N,Y=null){let W=this.compile(E,N,Y);return new Promise(X=>{function ut(){if(W.forEach(function(Tt){let Mt=Lt.get(Tt).currentProgram;(Mt===void 0||Mt.isReady())&&W.delete(Tt)}),W.size===0){X(E);return}setTimeout(ut,10)}pe.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Cc=null;function z0(E){Cc&&Cc(E)}function fd(){ms.stop()}function pd(){ms.start()}let ms=new fm;ms.setAnimationLoop(z0),typeof self<"u"&&ms.setContext(self),this.setAnimationLoop=function(E){Cc=E,st.setAnimationLoop(E),E===null?ms.stop():ms.start()},st.addEventListener("sessionstart",fd),st.addEventListener("sessionend",pd),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;B!==null&&B.renderStart(E,N);let Y=st.enabled===!0&&st.isPresenting===!0,W=C!==null&&(Z===null||Y)&&C.begin(A,Z);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(N),N=st.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,N,Z),y=K.get(E,b.length),y.init(N),y.state.textureUnits=kt.getTextureUnits(),b.push(y),fe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?be.setFromArrayCamera(N):It.setFromProjectionMatrix(fe,Vn,N.reversedDepth),dn=this.localClippingEnabled,Jt=Q.init(this.clippingPlanes,dn),w=ht.get(E,v.length),w.init(),v.push(w),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Tt=A.xr.getDepthSensingMesh();Tt!==null&&Pc(Tt,N,-1/0,A.sortObjects)}Pc(E,N,0,A.sortObjects),w.finish(),B!==null&&B.updateLights(y.state.lightsArray),A.sortObjects===!0&&w.sort(et,St),Nn=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Nn&&bt.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),Jt===!0&&Q.beginShadows();let X=y.state.shadowsArray;if(lt.render(X,E,N),Jt===!0&&Q.endShadows(),(W&&C.hasRenderPass())===!1){let Tt=w.opaque,dt=w.transmissive;if(y.setupLights(),N.isArrayCamera){let Mt=N.cameras;if(dt.length>0)for(let Pt=0,Ft=Mt.length;Pt<Ft;Pt++){let jt=Mt[Pt];gd(Tt,dt,E,jt)}Nn&&bt.render(E);for(let Pt=0,Ft=Mt.length;Pt<Ft;Pt++){let jt=Mt[Pt];md(w,E,jt,jt.viewport)}}else dt.length>0&&gd(Tt,dt,E,N),Nn&&bt.render(E),md(w,E,N)}Z!==null&&F===0&&(kt.updateMultisampleRenderTarget(Z),kt.updateRenderTargetMipmap(Z)),W&&C.end(A),E.isScene===!0&&E.onAfterRender(A,E,N),pt.resetDefaultState(),$=-1,tt=null,b.pop(),b.length>0?(y=b[b.length-1],kt.setTextureUnits(y.state.textureUnits),Jt===!0&&Q.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,B!==null&&B.renderEnd()};function Pc(E,N,Y,W){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)y.pushLight(E),E.castShadow&&y.pushShadow(E);else if(E.isSprite){let Tt=N.isArrayCamera?be:It;if(!E.frustumCulled||E.intersectsFrustum(Tt)){W&&Ge.setFromMatrixPosition(E.matrixWorld).applyMatrix4(fe);let dt=nt.update(E),Mt=E.material;Mt.visible&&w.push(E,dt,Mt,Y,Ge.z,null,N)}}else if(E.isMesh||E.isLine||E.isPoints){let Tt=N.isArrayCamera?be:It;if(!E.frustumCulled||E.intersectsFrustum(Tt)){let dt=nt.update(E),Mt=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ge.copy(E.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Ge.copy(dt.boundingSphere.center)),Ge.applyMatrix4(E.matrixWorld).applyMatrix4(fe)),Array.isArray(Mt)){let Pt=dt.groups;for(let Ft=0,jt=Pt.length;Ft<jt;Ft++){let At=Pt[Ft],Zt=Mt[At.materialIndex];Zt&&Zt.visible&&w.push(E,dt,Zt,Y,Ge.z,At,N)}}else Mt.visible&&w.push(E,dt,Mt,Y,Ge.z,null,N)}}}let ut=E.children;for(let Tt=0,dt=ut.length;Tt<dt;Tt++)Pc(ut[Tt],N,Y,W)}function md(E,N,Y,W){let{opaque:X,transmissive:ut,transparent:Tt}=E;y.setupLightsView(Y),Jt===!0&&Q.setGlobalState(A.clippingPlanes,Y),W&&ct.viewport(ft.copy(W)),X.length>0&&Bo(X,N,Y),ut.length>0&&Bo(ut,N,Y),Tt.length>0&&Bo(Tt,N,Y),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function gd(E,N,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[W.id]===void 0){let At=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[W.id]=new Dn(1,1,{generateMipmaps:!0,type:At?ni:Ln,minFilter:Bs,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let ut=y.state.transmissionRenderTarget[W.id],Tt=W.viewport||ft;ut.setSize(Tt.z*A.transmissionResolutionScale,Tt.w*A.transmissionResolutionScale);let dt=A.getRenderTarget(),Mt=A.getActiveCubeFace(),Pt=A.getActiveMipmapLevel();A.setRenderTarget(ut),A.getClearColor(q),ot=A.getClearAlpha(),ot<1&&A.setClearColor(16777215,.5),A.clear(),Nn&&bt.render(Y);let Ft=A.toneMapping;A.toneMapping=_i;let jt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),y.setupLightsView(W),Jt===!0&&Q.setGlobalState(A.clippingPlanes,W),Bo(E,Y,W),kt.updateMultisampleRenderTarget(ut),kt.updateRenderTargetMipmap(ut),pe.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Zt=0,Te=N.length;Zt<Te;Zt++){let ce=N[Zt],{object:ae,geometry:Je,material:Et,group:ln}=ce;if(Et.side===xn&&ae.layers.test(W.layers)){let ne=Et.side;Et.side=un,Et.needsUpdate=!0,_d(ae,Y,W,Je,Et,ln),Et.side=ne,Et.needsUpdate=!0,At=!0}}At===!0&&(kt.updateMultisampleRenderTarget(ut),kt.updateRenderTargetMipmap(ut))}A.setRenderTarget(dt,Mt,Pt),A.setClearColor(q,ot),jt!==void 0&&(W.viewport=jt),A.toneMapping=Ft}function Bo(E,N,Y){let W=N.isScene===!0?N.overrideMaterial:null;for(let X=0,ut=E.length;X<ut;X++){let Tt=E[X],{object:dt,geometry:Mt,group:Pt}=Tt,Ft=Tt.material;Ft.allowOverride===!0&&W!==null&&(Ft=W),dt.layers.test(Y.layers)&&_d(dt,N,Y,Mt,Ft,Pt)}}function _d(E,N,Y,W,X,ut){B!==null&&X.isNodeMaterial&&B.setObject(E,X),E.onBeforeRender(A,N,Y,W,X,ut),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(A,N,Y,W,E,ut),X.transparent===!0&&X.side===xn&&X.forceSinglePass===!1?(X.side=un,X.needsUpdate=!0,A.renderBufferDirect(Y,N,W,X,E,ut),X.side=hs,X.needsUpdate=!0,A.renderBufferDirect(Y,N,W,X,E,ut),X.side=xn):A.renderBufferDirect(Y,N,W,X,E,ut),E.onAfterRender(A,N,Y,W,X,ut)}function vd(E){let N=0;for(let Y of E)Y.texture!==null&&N++;return N}function Dr(E,N,Y){N.isScene!==!0&&(N=wn);let W=Lt.get(E),X=y.state.lights,ut=y.state.shadowsArray,Tt=X.state.version,dt=J.getParameters(E,X.state,ut,N,Y,y.state.lightProbeGridArray),Mt=J.getProgramCacheKey(dt),Pt=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?N.environment:null,W.fog=N.fog;let Ft=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;W.envMap=R.get(E.envMap||W.environment,Ft),W.envMapRotation=W.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Pt===void 0&&(E.addEventListener("dispose",Xt),Pt=new Map,W.programs=Pt,W.programVariants=new Map);let jt=Pt.get(Mt);if(jt!==void 0){if(W.currentProgram===jt&&W.lightsStateVersion===Tt)return yd(E,dt),jt}else dt.uniforms=J.getUniforms(E),B!==null&&E.isNodeMaterial&&B.build(E,Y,dt),E.onBeforeCompile(dt,A),jt=J.acquireProgram(dt,Mt),Pt.set(Mt,jt),W.uniforms=dt.uniforms;let At=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(At.clippingPlanes=Q.uniform),yd(E,dt),W.needsLights=G0(E),W.lightsStateVersion=Tt,W.needsLights&&(At.ambientLightColor.value=X.state.ambient,At.sunLights.value=X.state.sun,At.sunLightShadows.value=X.state.sunShadow,At.directionalLights.value=X.state.directional,At.directionalLightShadows.value=X.state.directionalShadow,At.spotLights.value=X.state.spot,At.spotLightShadows.value=X.state.spotShadow,At.rectAreaLights.value=X.state.rectArea,At.ltc_1.value=X.state.rectAreaLTC1,At.ltc_2.value=X.state.rectAreaLTC2,At.pointLights.value=X.state.point,At.pointLightShadows.value=X.state.pointShadow,At.hemisphereLights.value=X.state.hemi,At.sunShadowMatrix.value=X.state.sunShadowMatrix,At.sunShadowCascade.value=X.state.sunShadowCascade,At.directionalShadowMatrix.value=X.state.directionalShadowMatrix,At.spotLightMatrix.value=X.state.spotLightMatrix,At.spotLightMap.value=X.state.spotLightMap,At.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=vd(y.state.lightProbeGridArray),W.currentProgram=jt,W.uniformsList=null,jt}function k0(E,N,Y,W,X){let ut=Lt.get(E),Tt=ut.currentProgram.id+","+W+","+X,dt=ut.programVariants.get(Tt);return dt===void 0?(dt=Dr(E,N,Y),ut.programVariants.set(Tt,dt)):(ut.currentProgram=dt,ut.uniformsList=null,ut.outputColorSpace=W,ut.toneMapping=X),dt}function xd(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=Er.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function yd(E,N){let Y=Lt.get(E);Y.outputColorSpace=N.outputColorSpace,Y.batching=N.batching,Y.batchingColor=N.batchingColor,Y.instancing=N.instancing,Y.instancingColor=N.instancingColor,Y.instancingMorph=N.instancingMorph,Y.skinning=N.skinning,Y.morphTargets=N.morphTargets,Y.morphNormals=N.morphNormals,Y.morphColors=N.morphColors,Y.morphTargetsCount=N.morphTargetsCount,Y.numClippingPlanes=N.numClippingPlanes,Y.numIntersection=N.numClipIntersection,Y.vertexAlphas=N.vertexAlphas,Y.vertexTangents=N.vertexTangents,Y.toneMapping=N.toneMapping}function H0(E,N,Y,W,X){N.isScene!==!0&&(N=wn),kt.resetTextureUnits();let ut=N.fog,Tt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?N.environment:null,dt=Z===null?A.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Kt.workingColorSpace,Mt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Pt=R.get(W.envMap||Tt,Mt),Ft=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,jt=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),At=!!Y.morphAttributes.position,Zt=!!Y.morphAttributes.normal,Te=!!Y.morphAttributes.color,ce=_i;W.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ce=A.toneMapping);let ae=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Je=ae!==void 0?ae.length:0,Et=Lt.get(W),ln=y.state.lights;if(Jt===!0&&(dn===!0||E!==tt)){let ue=E===tt&&W.id===$;Q.setState(W,E,ue)}let ne=!1,gs=!1;W.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==ln.state.version||X.isBatchedMesh&&Et.batching===!1||!X.isBatchedMesh&&Et.batching===!0||X.isBatchedMesh&&Et.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Et.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Et.instancing===!1||!X.isInstancedMesh&&Et.instancing===!0||X.isSkinnedMesh&&Et.skinning===!1||!X.isSkinnedMesh&&Et.skinning===!0||X.isInstancedMesh&&Et.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Et.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Et.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Et.instancingMorph===!1&&X.morphTexture!==null||Et.envMap!==Pt||W.fog===!0&&Et.fog!==ut||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==Q.numPlanes||Et.numIntersection!==Q.numIntersection)||Et.vertexAlphas!==Ft||Et.vertexTangents!==jt||Et.morphTargets!==At||Et.morphNormals!==Zt||Et.morphColors!==Te||Et.morphTargetsCount!==Je||Et.numLightProbeGrids!==vd(y.state.lightProbeGridArray)?ne=!0:(Et.outputColorSpace!==dt||Et.toneMapping!==ce)&&(gs=!0):(ne=!0,Et.__version=W.version);let tn=Et.currentProgram;(ne===!0||gs===!0)&&(tn=gs===!0?k0(W,N,X,dt,ce):Dr(W,N,X),B&&W.isNodeMaterial&&B.onUpdateProgram(W,tn,Et));let zo=!1,Vi=!1,_s=!1,te=tn.getUniforms(),Ve=Et.uniforms;if(ct.useProgram(tn.program)&&(zo=!0,Vi=!0,_s=!0),W.id!==$&&($=W.id,Vi=!0),zo||tt!==E){ct.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),te.setValue(O,"projectionMatrix",E.projectionMatrix),te.setValue(O,"viewMatrix",E.matrixWorldInverse);let Oe=te.map.cameraPosition;Oe!==void 0&&Oe.setValue(O,$n.setFromMatrixPosition(E.matrixWorld)),me.logarithmicDepthBuffer&&te.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&te.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),tt!==E&&(tt=E,Vi=!0,_s=!0)}if(Et.needsLights&&(ln.state.sunShadowMap.length>0&&te.setValue(O,"sunShadowMap",ln.state.sunShadowMap,kt),ln.state.directionalShadowMap.length>0&&te.setValue(O,"directionalShadowMap",ln.state.directionalShadowMap,kt),ln.state.spotShadowMap.length>0&&te.setValue(O,"spotShadowMap",ln.state.spotShadowMap,kt),ln.state.pointShadowMap.length>0&&te.setValue(O,"pointShadowMap",ln.state.pointShadowMap,kt)),X.isSkinnedMesh){te.setOptional(O,X,"bindMatrix"),te.setOptional(O,X,"bindMatrixInverse");let ue=X.skeleton;ue&&(ue.boneTexture===null&&ue.computeBoneTexture(),te.setValue(O,"boneTexture",ue.boneTexture,kt))}X.isBatchedMesh&&(te.setOptional(O,X,"batchingTexture"),te.setValue(O,"batchingTexture",X._matricesTexture,kt),te.setOptional(O,X,"batchingIdTexture"),te.setValue(O,"batchingIdTexture",X._indirectTexture,kt),te.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&te.setValue(O,"batchingColorTexture",X._colorsTexture,kt));let Zn=Y.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&D.update(X,Y,tn),(Vi||Et.receiveShadow!==X.receiveShadow)&&(Et.receiveShadow=X.receiveShadow,te.setValue(O,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&N.environment!==null&&(Ve.envMapIntensity.value=N.environmentIntensity),Ve.dfgLUT!==void 0&&(Ve.dfgLUT.value=yw()),Vi){if(te.setValue(O,"toneMappingExposure",A.toneMappingExposure),Et.needsLights&&V0(Ve,_s),ut&&W.fog===!0&&at.refreshFogUniforms(Ve,ut),at.refreshMaterialUniforms(Ve,W,V,k,y.state.transmissionRenderTarget[E.id]),Et.needsLights&&Et.numLightProbeGrids>0){let ue=M,Oe=0;for(let ri of y.state.lightProbeGridArray)ri.texture!==null&&(ue.textures[Oe]=ri.texture,ue.min[Oe]=ri.boundingBox.min,ue.max[Oe]=ri.boundingBox.max,ue.resolution[Oe]=ri.resolution,ue.intensity[Oe]=ri.intensity,Oe++);for(let ri in ue)ue[ri].length=Oe;Ve.probesSH.value=ue.textures,Ve.probesMin.value=ue.min,Ve.probesMax.value=ue.max,Ve.probesResolution.value=ue.resolution,Ve.probesIntensity.value=ue.intensity}Er.upload(O,xd(Et),Ve,kt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Er.upload(O,xd(Et),Ve,kt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&te.setValue(O,"center",X.center),te.setValue(O,"modelViewMatrix",X.modelViewMatrix),te.setValue(O,"normalMatrix",X.normalMatrix),te.setValue(O,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let ue=W.uniformsGroups;for(let Oe=0,ri=ue.length;Oe<ri;Oe++){let Md=ue[Oe];gt.update(Md,tn),gt.bind(Md,tn)}}return tn}function V0(E,N){E.ambientLightColor.needsUpdate=N,E.sunLights.needsUpdate=N,E.sunLightShadows.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function G0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(E,N,Y){let W=Lt.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Lt.get(E.texture).__webglTexture=N,Lt.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){let Y=Lt.get(E);Y.__webglFramebuffer=N,Y.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,Y=0){Z=E,z=N,F=Y;let W=null,X=!1,ut=!1;if(E){let dt=Lt.get(E);if(dt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(O.FRAMEBUFFER,dt.__webglFramebuffer),ft.copy(E.viewport),mt.copy(E.scissor),Vt=E.scissorTest,ct.viewport(ft),ct.scissor(mt),ct.setScissorTest(Vt),$=-1;return}else if(dt.__webglFramebuffer===void 0)kt.setupRenderTarget(E);else if(dt.__hasExternalTextures)kt.rebindTextures(E,Lt.get(E.texture).__webglTexture,Lt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ft=E.depthTexture;if(dt.__boundDepthTexture!==Ft){if(Ft!==null&&Lt.has(Ft)&&(E.width!==Ft.image.width||E.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(E)}}let Mt=E.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(ut=!0);let Pt=Lt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Pt[N])?W=Pt[N][Y]:W=Pt[N],X=!0):E.samples>0&&kt.useMultisampledRTT(E)===!1?W=Lt.get(E).__webglMultisampledFramebuffer:Array.isArray(Pt)?W=Pt[Y]:W=Pt,ft.copy(E.viewport),mt.copy(E.scissor),Vt=E.scissorTest}else ft.copy(vt).multiplyScalar(V).round(),mt.copy(Ct).multiplyScalar(V).round(),Vt=Wt;if(Y!==0&&(W=I),ct.bindFramebuffer(O.FRAMEBUFFER,W)&&ct.drawBuffers(E,W),ct.viewport(ft),ct.scissor(mt),ct.setScissorTest(Vt),X){let dt=Lt.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,dt.__webglTexture,Y)}else if(ut){let dt=N;for(let Mt=0;Mt<E.textures.length;Mt++){let Pt=Lt.get(E.textures[Mt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Mt,Pt.__webglTexture,Y,dt)}}else if(E!==null&&Y!==0){let dt=Lt.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,dt.__webglTexture,Y)}$=-1};function Sd(E){let N=Lt.get(E);return(N.__readFormat!==E.format||N.__readType!==E.type)&&(N.__readFormat=E.format,N.__readType=E.type,N.__formatReadable=me.textureFormatReadable(E.format),N.__typeReadable=me.textureTypeReadable(E.type)),N}this.readRenderTargetPixels=function(E,N,Y,W,X,ut,Tt,dt=0){if(!(E&&E.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Tt!==void 0&&(Mt=Mt[Tt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Pt=ct.getBoundFramebuffer(O.READ_FRAMEBUFFER);ct.bindFramebuffer(O.READ_FRAMEBUFFER,Mt);try{let Ft=E.textures[dt],jt=Ft.format,At=Ft.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+dt);let Zt=Sd(Ft);if(Zt.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-W&&Y>=0&&Y<=E.height-X&&O.readPixels(N,Y,W,X,rt.convert(jt),rt.convert(At),ut)}finally{ct.bindFramebuffer(O.READ_FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(E,N,Y,W,X,ut,Tt,dt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Tt!==void 0&&(Mt=Mt[Tt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(N>=0&&N<=E.width-W&&Y>=0&&Y<=E.height-X){let Pt=ct.getBoundFramebuffer(O.READ_FRAMEBUFFER);ct.bindFramebuffer(O.READ_FRAMEBUFFER,Mt);let Ft=E.textures[dt],jt=Ft.format,At=Ft.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+dt);let Zt=Sd(Ft);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Te),O.bufferData(O.PIXEL_PACK_BUFFER,ut.byteLength,O.STREAM_READ),O.readPixels(N,Y,W,X,rt.convert(jt),rt.convert(At),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(O.READ_FRAMEBUFFER,Pt);let ce=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await kp(O,ce,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Te),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ut),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Te),O.deleteSync(ce),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,Y=0){let W=Math.pow(2,-Y),X=Math.floor(E.image.width*W),ut=Math.floor(E.image.height*W),Tt=N!==null?N.x:0,dt=N!==null?N.y:0;kt.setTexture2D(E,0),ct.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,Tt,dt,X,ut),ct.unbindTexture()},this.copyTextureToTexture=function(E,N,Y=null,W=null,X=0,ut=0){let Tt,dt,Mt,Pt,Ft,jt,At,Zt,Te,ce=E.isCompressedTexture?E.mipmaps[ut]:E.image;if(Y!==null)Tt=Y.max.x-Y.min.x,dt=Y.max.y-Y.min.y,Mt=Y.isBox3?Y.max.z-Y.min.z:1,Pt=Y.min.x,Ft=Y.min.y,jt=Y.isBox3?Y.min.z:0;else{let te=Math.pow(2,-X);Tt=Math.floor(E.width*te),dt=Math.floor(E.height*te),E.isDataArrayTexture?Mt=ce.depth:E.isData3DTexture?Mt=Math.floor(ce.depth*te):Mt=1,Pt=0,Ft=0,jt=0}W!==null?(At=W.x,Zt=W.y,Te=W.z):(At=0,Zt=0,Te=0);let ae=rt.convert(N.format),Je=rt.convert(N.type),Et;N.isData3DTexture?(kt.setTexture3D(N,0),Et=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(kt.setTexture2DArray(N,0),Et=O.TEXTURE_2D_ARRAY):(kt.setTexture2D(N,0),Et=O.TEXTURE_2D),ct.activeTexture(O.TEXTURE0),ct.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),ct.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ct.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let ln=ct.getParameter(O.UNPACK_ROW_LENGTH),ne=ct.getParameter(O.UNPACK_IMAGE_HEIGHT),gs=ct.getParameter(O.UNPACK_SKIP_PIXELS),tn=ct.getParameter(O.UNPACK_SKIP_ROWS),zo=ct.getParameter(O.UNPACK_SKIP_IMAGES);ct.pixelStorei(O.UNPACK_ROW_LENGTH,ce.width),ct.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ce.height),ct.pixelStorei(O.UNPACK_SKIP_PIXELS,Pt),ct.pixelStorei(O.UNPACK_SKIP_ROWS,Ft),ct.pixelStorei(O.UNPACK_SKIP_IMAGES,jt);let Vi=E.isDataArrayTexture||E.isData3DTexture,_s=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){let te=Lt.get(E),Ve=Lt.get(N),Zn=Lt.get(te.__renderTarget),ue=Lt.get(Ve.__renderTarget);ct.bindFramebuffer(O.READ_FRAMEBUFFER,Zn.__webglFramebuffer),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let Oe=0;Oe<Mt;Oe++)Vi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Lt.get(E).__webglTexture,X,jt+Oe),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Lt.get(N).__webglTexture,ut,Te+Oe)),O.blitFramebuffer(Pt,Ft,Pt+Tt,Ft+dt,At,Zt,At+Tt,Zt+dt,O.DEPTH_BUFFER_BIT,O.NEAREST);ct.bindFramebuffer(O.READ_FRAMEBUFFER,null),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||Lt.has(E)){let te=Lt.get(E),Ve=Lt.get(N);ct.bindFramebuffer(O.READ_FRAMEBUFFER,P),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,L);for(let Zn=0;Zn<Mt;Zn++)Vi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,te.__webglTexture,X,jt+Zn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,te.__webglTexture,X),_s?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ve.__webglTexture,ut,Te+Zn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ve.__webglTexture,ut),X!==0?O.blitFramebuffer(Pt,Ft,Pt+Tt,Ft+dt,At,Zt,At+Tt,Zt+dt,O.COLOR_BUFFER_BIT,O.NEAREST):_s?O.copyTexSubImage3D(Et,ut,At,Zt,Te+Zn,Pt,Ft,Tt,dt):O.copyTexSubImage2D(Et,ut,At,Zt,Pt,Ft,Tt,dt);ct.bindFramebuffer(O.READ_FRAMEBUFFER,null),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else _s?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Et,ut,At,Zt,Te,Tt,dt,Mt,ae,Je,ce.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Et,ut,At,Zt,Te,ce.width,ce.height,Mt,ae,ce.data):O.texSubImage3D(Et,ut,At,Zt,Te,Tt,dt,Mt,ae,Je,ce):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ut,At,Zt,Tt,dt,ae,Je,ce.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ut,At,Zt,ce.width,ce.height,ae,ce.data):O.texSubImage2D(O.TEXTURE_2D,ut,At,Zt,Tt,dt,ae,Je,ce);ct.pixelStorei(O.UNPACK_ROW_LENGTH,ln),ct.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ne),ct.pixelStorei(O.UNPACK_SKIP_PIXELS,gs),ct.pixelStorei(O.UNPACK_SKIP_ROWS,tn),ct.pixelStorei(O.UNPACK_SKIP_IMAGES,zo),ut===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(Et),ct.unbindTexture()},this.initRenderTarget=function(E){Lt.get(E).__webglFramebuffer===void 0&&kt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?kt.setTextureCube(E,0):E.isData3DTexture?kt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?kt.setTexture2DArray(E,0):kt.setTexture2D(E,0),ct.unbindTexture()},this.resetState=function(){z=0,F=0,Z=null,ct.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};function ic(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Le;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Tm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let p=Tm(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Tm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?yn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ze(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let _=h.getComponent(d,p);a.setComponent(d+u,p,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Sw=new Float64Array(1),xA=new Int32Array(Sw.buffer);var sc=.53,Cr=-5.1,zu=5.1,rc="#523320",Mw="#C4921F",oc="#E2B547",ww="#F4EDE3",Am=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Gn=(i,t,e)=>i+(t-i)*e,ku=(i,t,e)=>{let n=Am((e-i)/(t-i));return n*n*(3-2*n)},Vu=i=>{if(i>3.4){let t=(i-3.4)/1.7;return{r:sc*Math.pow(Math.max(0,1-Math.pow(t,2.1)),.62),y:-.12*t*t}}if(i<-1.9){let t=(-1.9-i)/3.2;return{r:Math.max(.045,sc*Math.pow(Math.max(0,1-Math.pow(t,1.9)),.85)),y:.4*Math.pow(t,1.8)}}return{r:sc,y:0}},fs=(i,t)=>{let{r:e,y:n}=Vu(i);return Math.acos(Am((t-n)/e,-1,1))/Math.PI};function Gu(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new ao(n);return s.colorSpace=$e,s.anisotropy=8,s}function bw(){let i=[],e=[],n=[],s=[];for(let a=0;a<=26;a++)i.push(zu-1.7*Math.pow(a/26,2));for(let a=3;a>-1.8;a-=.6)i.push(a);for(let a=0;a<=22;a++)i.push(-1.9-3.2*a/22);i.forEach(a=>{let{r:l,y:c}=Vu(a);for(let h=0;h<=72;h++){let u=h/72*Math.PI*2;e.push(a,c-Math.cos(u)*l,Math.sin(u)*l),n.push((a-Cr)/(zu-Cr),h/72)}});for(let a=0;a<i.length-1;a++)for(let l=0;l<72;l++){let c=a*73+l,h=c+72+1;s.push(c,c+1,h,h,c+1,h+1)}let r=new Le;r.setAttribute("position",new se(e,3)),r.setAttribute("uv",new se(n,2)),r.setIndex(s),r.computeVertexNormals();let o=r.attributes.normal;for(let a=0;a<i.length;a++){let l=a*73,c=l+72,h=new H(o.getX(l)+o.getX(c),o.getY(l)+o.getY(c),o.getZ(l)+o.getZ(c)).normalize();o.setXYZ(l,h.x,h.y,h.z),o.setXYZ(c,h.x,h.y,h.z)}return r}var Tw=()=>Gu(2048,1024,(i,t,e)=>{let n=r=>(r-Cr)/(zu-Cr)*t,s=e/2;i.fillStyle="#fdfcf9",i.fillRect(0,0,t,e);for(let r of[1,-1]){let o=p=>s+r*p*s,a=p=>{i.beginPath(),p.forEach(([_,m],g)=>g?i.lineTo(n(_),o(m)):i.moveTo(n(_),o(m)))},l=i.createLinearGradient(0,o(.62),0,o(1));l.addColorStop(0,"#d9d2c600"),l.addColorStop(.3,"#d3ccc0"),l.addColorStop(1,"#b7afa3"),i.fillStyle=l,i.fillRect(0,Math.min(o(.62),o(1)),t,.38*s);let c=i.createRadialGradient(0,0,0,0,0,1);c.addColorStop(0,"#5a4c3e88"),c.addColorStop(1,"#5a4c3e00"),i.save(),i.translate(n(.5),o(.66)),i.scale(330,105),i.fillStyle=c,i.fillRect(-1,-1,2,2),i.restore();let h=p=>{let _=[];for(let m=0;m<=30;m++){let g=m/30;_.push([-2.55-1.15*Math.pow(1-g,1.7)+p,g])}return _};for(let[p,_]of[[.34,oc],[.2,"#fdfcf9"],[.13,Mw],[0,rc]])a([...h(p),[Cr,1],[Cr,0]]),i.closePath(),i.fillStyle=_,i.fill();i.strokeStyle="#8d8b8824",i.lineWidth=1.2;for(let p=-2.2;p<4;p+=.71)a([[p,0],[p,1]]),i.stroke();for(let p of[.2,.33,.62,.8])a([[-2.6,p],[3.9,p]]),i.stroke();let u=(p,_,m,g)=>{let x=fs(p,g),S=fs(p,m),M=n(p-_/2),w=Math.min(o(x),o(S)),y=Math.abs(o(S)-o(x));i.strokeStyle="#77716a",i.lineWidth=2.2,i.beginPath(),i.roundRect(M,w,_/10.2*t,y,9),i.stroke(),i.fillStyle="#2a2320",i.beginPath();let v=o(fs(p,Gn(m,g,.76)));i.roundRect(n(p)-5,v-7,10,14,4),i.fill()};u(3.55,.24,-.16,.34),u(-2.42,.22,-.13,.35);for(let p of[.62,.36])u(p,.15,-.02,.27);for(let p=3.26;p>-2.24;p-=.142){if(Math.abs(p-.62)<.09||Math.abs(p-.36)<.09)continue;let _=o(fs(p,.13));i.fillStyle="#cfcac2",i.beginPath(),i.roundRect(n(p)-7.6,_-13.5,15.2,27,7.6),i.fill(),i.fillStyle="#1d1a1c",i.beginPath(),i.roundRect(n(p)-5.4,_-10.5,10.8,21,5.4),i.fill(),i.fillStyle="#7d93a02e",i.fillRect(n(p)-3.5,_-r*8-2,7,4)}let d=[],f=[];for(let p=0;p<=40;p++){let _=Gn(4.1,4.76,p/40),{r:m,y:g}=Vu(_);if(g+m<.19)break;let S=ku(4.1,4.2,_);d.push([_,fs(_,Gn(.27,.335,S))]),f.push([_,fs(_,Gn(.21,.185,ku(4.1,4.5,_)))])}a([...d,...f.reverse()]),i.closePath(),i.fillStyle="#16171b",i.fill(),i.strokeStyle="#6d6862",i.lineWidth=2,i.stroke(),i.strokeStyle="#e9e5dd",i.lineWidth=3.4;for(let[p,_]of[[4.27,4.25],[4.44,4.47]])a([[p,fs(p,.35)],[_,fs(_,.17)]]),i.stroke();i.strokeStyle="#8d8b8866",i.lineWidth=1.6,a([[4.82,0],[4.82,1]]),i.stroke()}i.fillStyle="#e9e5dd",i.fillRect(n(4.4),s-2.4,n(4.8)-n(4.4),4.8);for(let r of[1,-1]){i.save(),i.translate(n(1.72),s+r*s*.3),r<0&&i.rotate(Math.PI);let o=t/10.2,a=e/(Math.PI*2*sc);i.scale(1,a/o),i.fillStyle=rc,i.textAlign="center",i.textBaseline="middle",i.font=`600 ${.34*o}px Cinzel, serif`,i.fillText("AL-ESSAWI",0,0),i.restore()}});function ac(i,{flip:t=!1,lowerU:e=.97,upperU:n=.92,camber:s=.018,cap:r=!0}={}){let a=[],l=[],c=[],h=(p,_)=>5*_*(.2969*Math.sqrt(p)-.126*p-.3516*p*p+.2843*p**3-.1036*p**4);i.forEach(p=>{for(let _=0;_<34;_++){let m=_<=16,g=m?16-_:_-16-1,x=Math.pow(g/16,1.7),S=(m?1:-1)*h(x,p.t)+s*4*x*(1-x);a.push(p.x-x*p.c,p.p[0]+p.up[0]*S*p.c,p.p[1]+p.up[1]*S*p.c),l.push(m?x*n:e,p.v)}});for(let p=0;p<i.length-1;p++)for(let _=0;_<33;_++){let m=p*34+_,g=m+34;t?c.push(m,m+1,g,g,m+1,g+1):c.push(m,g,m+1,g,g+1,m+1)}if(r){let p=(i.length-1)*34;for(let _=0;_<16;_++){let m=p+_,g=p+34-1-_;t?c.push(m,m+1,g,g,m+1,g-1):c.push(m,g,m+1,g,g-1,m+1)}}let d=new Le;d.setAttribute("position",new se(a,3)),d.setAttribute("uv",new se(l,2)),d.setIndex(c),d.computeVertexNormals();let f=d.attributes.normal;for(let p=0;p<i.length;p++){let _=p*34+16,m=_+1,g=new H(f.getX(_)+f.getX(m),f.getY(_)+f.getY(m),f.getZ(_)+f.getZ(m)).normalize();f.setXYZ(_,g.x,g.y,g.z),f.setXYZ(m,g.x,g.y,g.z)}return d}var _e={root:.28,kink:1.86,tip:4.72},Po=i=>-.27+(i-_e.root)*.088+.1*Math.pow(i/_e.tip,2.2),lc=i=>1.72-(i-_e.root)*.505,cc=i=>i<_e.kink?Gn(2.52,1.74,(i-_e.root)/(_e.kink-_e.root)):Gn(1.74,.64,(i-_e.kink)/(_e.tip-_e.kink));function Em(i){let t=[];for(let a of[_e.root,.7,1.2,_e.kink,2.5,3.2,3.9,4.4,_e.tip])t.push({x:lc(a),c:cc(a),p:[Po(a),i*a],up:[1,0],t:Gn(.135,.098,a/_e.tip),v:(a-_e.root)/(_e.tip-_e.root)*.8});let e=_e.tip,n=Po(e),s=.17,r=lc(e),o=cc(e);for(let a=1;a<=13;a++){let l=a/13,c=.075;s=Gn(.17,1.3,ku(0,.5,l)),e+=Math.cos(s)*c,n+=Math.sin(s)*c,t.push({x:r-.05-.62*Math.pow(l,1.25),c:Gn(o,.24,Math.pow(l,.8)),p:[n,i*e],up:[Math.cos(s),-i*Math.sin(s)],t:.095,v:.8+.2*l})}return ac(t,{flip:i<0})}var Ew=()=>Gu(1024,1024,(i,t,e)=>{let n=d=>d*.92*t,s=d=>e-d*.8*e,r=(d,f,p=2,_="#7f7d7a")=>{i.strokeStyle=_,i.lineWidth=p,i.beginPath(),i.moveTo(n(d[0]),s(d[1])),i.lineTo(n(f[0]),s(f[1])),i.stroke()};i.fillStyle="#cfcfcc",i.fillRect(0,0,t,e),i.fillStyle="#b4b0a9",i.fillRect(.94*t,0,.06*t,e);let o=d=>cc(d*(_e.tip-_e.root)+_e.root),a=7,l=()=>(a=a*16807%2147483647)/2147483647;for(let d=0;d<1;d+=.0555)for(let f=.13;f<.7;f+=.19){let p=l();i.fillStyle=p>.5?`rgba(255,255,255,${(p-.5)*.2})`:`rgba(70,64,58,${(.5-p)*.12})`,i.fillRect(n(f),s(d+.0555),n(.19),.0555*.8*e)}let c=i.createLinearGradient(0,0,n(.13),0);c.addColorStop(0,"#f4f4f2"),c.addColorStop(.6,"#dddcd9"),c.addColorStop(1,"#c4c3c0"),i.fillStyle=c,i.fillRect(0,s(1),n(.125),.8*e),r([.127,.03],[.127,1],3,"#5d5a57");for(let d of[.07,.29,.46,.63,.8,.97])r([0,d],[.127,d],2.4,"#6b6865");for(let d=.0555;d<1;d+=.111)r([.13,d],[.68,d],1.2,"#8f8d8a88");for(let d of[.32,.51])r([d,0],[d,1],1.2,"#8f8d8a77");for(let[d,f]of[[.1,.22],[.36,.46],[.47,.57],[.58,.68],[.69,.78]])i.fillStyle="#c3c2bf",i.fillRect(n(.6),s(f),n(.125),(f-d)*.8*e),i.strokeStyle="#5f5c59",i.lineWidth=2.6,i.strokeRect(n(.6),s(f),n(.125),(f-d)*.8*e);i.fillStyle="#d6d5d2",i.fillRect(n(.735),s(.97),n(.265),.96*.8*e),r([.735,.01],[.735,.8],5,"#4b4845"),r([.765,.8],[.765,.965],4,"#4b4845");for(let d of[.345,.795,.965])r([.735,d],[1,d],4.4,"#4b4845");r([.86,.01],[.86,.79],1.4,"#8f8d8a"),i.setLineDash([10,8]),r([.2,.02],[.2,.36],2,"#9a2f1c88"),r([.57,.02],[.57,.36],2,"#9a2f1c88"),i.setLineDash([]),i.strokeStyle="#8b8985",i.lineWidth=1.6;for(let[d,f]of[[.4,.24],[.42,.52],[.42,.7],[.25,.42],[.25,.6]])i.beginPath(),i.ellipse(n(d),s(f),9/o(f)*1.4,5,0,0,7),i.stroke();let h=i.createLinearGradient(0,s(0),0,s(.09));h.addColorStop(0,"#4a423a99"),h.addColorStop(1,"#4a423a00"),i.fillStyle=h,i.fillRect(0,s(.09),t,.09*.8*e);let u=.13*e;i.fillStyle="#e9e7e3",i.fillRect(0,u,t,e*.07),i.fillStyle=rc,i.fillRect(0,0,t,u),i.fillStyle=oc,i.fillRect(0,u-8,t,8)}),zi={x0:-5.15,w:2.3,y0:.3,h:2};function Aw(){let i=[];for(let[r,o,a]of[[-.06,-2.45,2.25],[.05,-2.92,1.82],[.16,-3.15,1.6],[1,-4.36,.62]])i.push({x:o,c:a,p:[.44+r*1.68,0],up:[0,1],t:.095,v:0});let t=ac(i,{flip:!0,camber:0}),e=t.attributes.position,n=t.attributes.uv,s=t.attributes.normal;for(let r=0;r<e.count;r++){let o=(e.getX(r)-zi.x0)/zi.w,a=e.getZ(r)>0||Math.abs(e.getZ(r))<1e-6&&s.getZ(r)>0;n.setXY(r,a?o*.5:.5+(1-o)*.5,(e.getY(r)-zi.y0)/zi.h)}return t}var Rw=i=>Gu(1024,446,(t,e,n)=>{let s=e/2/zi.w;t.fillStyle=rc,t.fillRect(0,0,e,n);for(let r of[0,1]){t.save(),t.beginPath(),t.rect(r*e/2,0,e/2,n),t.clip();let o=c=>r?e-(c-zi.x0)*s:(c-zi.x0)*s,a=c=>n-(c-zi.y0)/zi.h*n;t.beginPath(),t.moveTo(o(-2.33),a(.3)),t.lineTo(o(-4.49),a(2.2)),t.lineTo(o(-4.56),a(2.2)),t.lineTo(o(-2.4),a(.3)),t.closePath(),t.fillStyle=oc,t.fill(),t.strokeStyle="#2b180d99",t.lineWidth=2,t.beginPath(),t.moveTo(o(-4.22),a(.5)),t.lineTo(o(-4.76),a(2.1)),t.stroke();let l=.8*s/242.4;t.translate(o(-4.29)-.4*s,a(1.16)-.264*s),t.scale(l,l),t.translate(-6.8,-47),i.forEach((c,h)=>{t.fillStyle=h?oc:ww,t.fill(new Path2D(c))}),t.restore()}}),Hu=class{constructor(){this.paint=[],this.metal=[]}add(t,e,{m:n=null,metal:s=!1}={}){t=t.index?t.toNonIndexed():t,t.deleteAttribute("uv"),n&&t.applyMatrix4(n);let r=new $t(e),o=t.attributes.position.count,a=new Float32Array(o*3);for(let l=0;l<o;l++)r.toArray(a,l*3);return t.setAttribute("color",new Ze(a,3)),this[s?"metal":"paint"].push(t),this}turn(t,e,n,s,r={}){return this.add(new ho(t.map(([o,a])=>new Ht(Math.max(o,1e-4),-a)).reverse(),e),n,{...r,m:new ie().makeTranslation(...s).multiply(new ie().makeRotationZ(-Math.PI/2))})}ball(t,e,n,s=0){return this.add(new os(1,20,14),t,{m:new ie().compose(new H(...e),new vn().setFromAxisAngle(new H(0,0,1),s),new H(...n))})}};function Rm(i,t){let e=new Pn,n=new Hu,s=(o,a)=>i({map:o,rough:a}),r=(o,a)=>{let l=new Re(o,a);return e.add(l),l};r(bw(),s(Tw(),.27)),r(ic([Em(1),Em(-1)]),s(Ew(),.4)),r(Aw(),s(Rw(t),.55)),n.ball("#d8d1c5",[.42,-.36,0],[2.05,.27,.47]);for(let o of[1,-1]){let a=[0,.35,1].map(S=>({x:Gn(-3.72,-4.62,S),c:Gn(1.12,.44,S),p:[.33+S*.14,o*Gn(.08,1.72,S)],up:[1,0],t:.095,v:0}));n.add(ac(a,{flip:o<0,camber:0}),"#efece6");let l=1.74,c=Po(l)-.45,h=2.12,u=[h,c,o*l];n.turn([[.232,.13],[.243,.05],[.262,.008],[.276,0],[.29,.012],[.303,.055],[.309,.1]],40,"#ffffff",u,{metal:!0}),n.turn([[.309,.1],[.318,.24],[.32,.42],[.311,.68],[.288,.93],[.262,1.1],[.252,1.1],[.25,1]],40,"#f6f3ed",u),n.turn([[.232,.3],[.232,.13]],32,"#4d4a48",u),n.turn([[1e-4,.27],[.07,.3],[.232,.3]],32,"#201d1d",u),n.turn([[1e-4,.13],[.03,.155],[.058,.215],[.068,.29]],20,"#7c7875",u);for(let S=0;S<18;S++){let M=S/18*Math.PI*2;n.add(new rs(.012,.165,.034),S%2?"#5a5755":"#454240",{m:new ie().makeTranslation(h-.285,c+Math.cos(M)*.15,o*l+Math.sin(M)*.15).multiply(new ie().makeRotationX(M)).multiply(new ie().makeRotationY(.7))})}n.turn([[.195,.98],[.192,1.12],[.165,1.32],[.132,1.44],[.124,1.44],[.12,1.36]],32,"#b9b2a8",u,{metal:!0}),n.turn([[.12,1.38],[.085,1.5],[.03,1.66],[1e-4,1.7]],24,"#8c857c",u,{metal:!0}),n.turn([[.25,1.06],[.19,1.06]],32,"#2a2624",u);let d=[],f=o*l,p=[[.2,.27],[.62,.39],[1.4,.5],[2.05,.5]].map(([S,M])=>[h-S,c+M]),_=[[.2,.24],[.62,.22],[1.4,.1],[2.05,.42]].map(([S,M])=>[h-S,c+M]),m=[.012,.045,.045,.012],g=(S,M,w,y)=>d.push(...S,...M,...w,...w,...M,...y);for(let S=0;S<3;S++){for(let M of[1,-1]){let w=[...p[S],f+M*m[S]],y=[...p[S+1],f+M*m[S+1]],v=[..._[S],f+M*m[S]],b=[..._[S+1],f+M*m[S+1]];M>0?g(w,y,v,b):g(w,v,y,b)}g([...p[S],f+m[S]],[...p[S],f-m[S]],[...p[S+1],f+m[S+1]],[...p[S+1],f-m[S+1]])}let x=new Le;x.setAttribute("position",new se(d,3)),x.computeVertexNormals(),n.add(x,"#ece8e0");for(let S of[1.12,2.35,3.25])n.ball("#c9c6c0",[lc(S)-cc(S)+.12,Po(S)-.075,o*S],[.46-S*.035,.052,.04],-.05);n.ball(o>0?"#1f8a4c":"#b3261e",[lc(_e.tip)-.06,Po(_e.tip)+.012,o*(_e.tip+.04)],[.05,.016,.03])}for(let[o,a]of[[2.1,.12],[-1.15,.1]])n.add(ac([0,1].map(l=>({x:o-l*.07,c:.15-l*.07,p:[.52+l*a,0],up:[0,1],t:.09,v:0})),{flip:!0,camber:0}),"#f1eee8");return n.ball("#2a2320",[-5.08,.4,0],[.03,.036,.036]),r(ic(n.paint),i({rough:.3})),r(ic(n.metal),i({rough:.16,metal:1,env:1.1})),e}var Cm="assets/earth-albedo-ZX7BUTPQ.webp";var Pm="assets/earth-elevation-DM77RB77.webp";var Dm="assets/earth-clouds-R5FLV7V7.webp";var Im="assets/clouds-far-MVDBBESF.webp";var Lm="assets/clouds-1-7H54SPZC.webp";var Um="assets/clouds-2-5CXMAG6D.webp";var Nm="assets/clouds-3-4F2DWLPJ.webp";var Fm="assets/m-cairo-GBDTLKFV.webp";var Om="assets/m-cairo-depth-AMHLPA6S.webp";var Bm="assets/m-rome-SMPIHVSN.webp";var zm="assets/m-rome-depth-AGMCNFWW.webp";var km="assets/m-paris-NFAFBWQF.webp";var Hm="assets/m-paris-depth-JLT5L4AU.webp";var Vm="assets/m-london-RM6GBAUR.webp";var Gm="assets/m-london-depth-BK7DYJBX.webp";var Wm="assets/m-beijing-365OCNDA.webp";var Xm="assets/m-beijing-depth-HUQPR36O.webp";var Do=10,Wu=Math.PI*2,Io=Math.PI/180,$m=28,$w=1/Math.tan(15*Io)/2,ki=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),hc=(i,t,e)=>i+(t-i)*e,Yw=()=>new Promise(i=>setTimeout(i)),Ym=()=>new Promise(i=>requestAnimationFrame(()=>setTimeout(i))),Si=(i,t,e)=>{let n=ki((e-i)/(t-i));return n*n*(3-2*n)},Zw=45,$u={cairo:{img:Fm,dep:Om,x:[-275,330],y:[-34,164],eye:40,wide:1.28,tall:.62,line:.12},rome:{img:Bm,dep:zm,x:[-126,118],y:[-14,66],eye:30,wide:.94,narrow:1.2,tall:.6,line:.13},paris:{img:km,dep:Hm,x:[-92,92],y:[-14,336],eye:92,wide:.9,tall:.62,line:.15},london:{img:Vm,dep:Gm,x:[-17,52],y:[-6,110],eye:33,wide:.95,tall:.62,line:.15},beijing:{img:Wm,dep:Xm,x:[-52,52],y:[-5,47],eye:14.5,wide:.8,narrow:1.05,tall:.6,line:.13}},s3=Object.keys($u),Zm=[{img:Im,top:-.095,tall:.32,D:430,drift:4e-4,rise:0,order:-10},{img:Lm,top:.005,tall:.32,D:88,drift:.0011,rise:1,order:2},{img:Um,top:.045,tall:.43,D:66,drift:.0016,rise:.6,order:4},{img:Nm,top:.26,tall:.25,D:46,drift:.0024,rise:.3,order:7}],Xu=(i,t,e)=>{let n=(t+180)*Io,s=(90-i)*Io;return new H(-Math.cos(n)*Math.sin(s),Math.cos(s),Math.sin(n)*Math.sin(s)).multiplyScalar(e)},uc=[30.04,31.24];function qw(i){let n=document.createElement("canvas"),s=n.getContext("2d");n.width=840,n.height=1100;let r=l=>{s.beginPath(),s.roundRect(l,l,840-l*2,1100-l*2,[(840-l*2)*.42])},o=(l,c,h,u,...d)=>{let f=s.createLinearGradient(l,c,h,u);return d.forEach(([p,_])=>f.addColorStop(p,_)),f};r(4),s.fillStyle=o(0,0,840,1100*.4,[0,"#FFFBF2"],[.45,"#EFE5D5"],[1,"#CBBDA5"]),s.fill(),r(26),s.strokeStyle=o(0,0,840,1100,[0,"#CDBFA8"],[1,"#FFFDF7"]),s.lineWidth=7,s.stroke(),r(66),s.save(),s.clip();let a=Math.max(840/i.width,1100/i.height);s.drawImage(i,(840-i.width*a)/2,(1100-i.height*a)/2,i.width*a,i.height*a),s.fillStyle=o(0,0,840*.8,1100*.7,[.3,"#ffffff00"],[.42,"#ffffff30"],[.52,"#ffffff10"],[.525,"#ffffff00"]),s.fillRect(0,0,840,1100),s.restore();for(let l=0;l<7;l++)r(66+l*2),s.strokeStyle=`rgba(58,36,20,${.26-l*.034})`,s.lineWidth=5,s.stroke();return r(62),s.strokeStyle="#C4921F",s.lineWidth=3,s.stroke(),n}var jw={vertexShader:"attribute vec3 color; varying vec2 vUv; varying vec3 vC,vN,vP; void main(){ vUv=uv; vC=color; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`uniform sampler2D map; uniform vec3 base; uniform float tex,rough,metal,env; varying vec2 vUv; varying vec3 vC,vN,vP;
    const vec3 SUN=vec3(-.5933,.5439,.5933), KEY=vec3(-.5185,.6049,.6049), KEYC=vec3(2.,1.63,1.168), WARM=vec3(1.,.86,.6);
    vec3 matte(vec3 n){ return vec3(.697,.722,.737)+n.y*vec3(-.115,-.021,.065)-n.y*n.y*vec3(.151,.112,.06)+.295*max(dot(n,SUN),0.)*WARM; } // what a dull surface gathers from all of it
    vec3 sky(vec3 d,float w){ float y=d.y, s=sqrt(.0022+w*w*1.7), n=1./(1./60.+w*w*2./(1.0001-w*w)); vec3 c=mix(vec3(1.,.95,.86),vec3(.34,.55,.76),smoothstep(-.02-w,.75+w,y)); c=mix(c,vec3(.66,.63,.62),smoothstep(w,-.55-w,y));
      return c*(.95+.3*(.047/s)*exp(-(y-.02)*(y-.02)/(2.*s*s)))+WARM*9.*(n+1.)/61.*pow(max(dot(d,SUN),0.),n); } // w: how much the surface blurs it
    void main(){ vec3 c=base*vC*mix(vec3(1.),texture2D(map,vUv).rgb,tex), N=normalize(vN), V=normalize(cameraPosition-vP), H=normalize(KEY+V), q=max(abs(dFdx(N)),abs(dFdy(N)));
      float r=min(max(rough,.0525)+max(q.x,max(q.y,q.z)),1.), a=r*r, a2=a*a, nl=max(dot(N,KEY),0.), nv=max(dot(N,V),.001), nh=max(dot(N,H),0.), vh=max(dot(V,H),0.);
      vec3 f0=mix(vec3(.04),c,metal), dif=c*(1.-metal), hemi=mix(vec3(.232,.198,.161),vec3(.247,.295,.331),.5*N.y+.5);
      float g=nh*nh*(a2-1.)+1., D=a2/(3.14159*g*g), G=.5/max(nl*sqrt(a2+(1.-a2)*nv*nv)+nv*sqrt(a2+(1.-a2)*nl*nl),1e-5);
      vec4 k=r*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04); vec2 ab=vec2(-1.04,1.04)*(min(k.x*k.x,exp2(-9.28*nv))*k.x+k.y)+k.zw;
      vec3 o=dif*((nl*KEYC+hemi)*.3183+matte(N)*env)+nl*KEYC*D*G*(f0+(1.-f0)*pow(1.-vh,5.))+sky(reflect(-V,N),a)*env*(f0*ab.x+ab.y); gl_FragColor=vec4(o,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`},qm=({map:i=null,base:t="#fff",rough:e=.34,metal:n=.02,env:s=.8}={})=>new Ue({...jw,uniforms:{map:{value:i},tex:{value:i?1:0},base:{value:new $t(t)},rough:{value:e},metal:{value:n},env:{value:s}}}),Kw=(async()=>{try{let i=document.createElement("canvas"),t=i.getContext("2d",{willReadFrequently:!0});i.width=1,i.height=2,t.fillRect(0,0,1,1);let e=await createImageBitmap(i,{imageOrientation:"flipY"});return t.clearRect(0,0,1,2),t.drawImage(e,0,0),t.getImageData(0,0,1,1).data[3]===0}catch{return!1}})();async function jm(i){for(let t=1;;t++){let e=new AbortController,n,s=()=>{clearTimeout(n),n=setTimeout(()=>e.abort(new Error("stalled")),9e3)};try{s();let r=await fetch(i,{signal:e.signal}),o=[];if(!r.ok)throw new Error("HTTP "+r.status);for(let a=r.body.getReader();;){let{done:l,value:c}=await a.read();if(l)return new Blob(o,{type:r.headers.get("content-type")??""});o.push(c),s()}}catch(r){if(t===3)throw r;await new Promise(o=>setTimeout(o,500*t))}finally{clearTimeout(n)}}}async function dc(i,t=!1){let e=typeof i=="string"?await jm(i):i;if(await Kw)return createImageBitmap(e,{imageOrientation:"flipY",premultiplyAlpha:t?"premultiply":"none",colorSpaceConversion:"none"});let n=e instanceof Blob?await createImageBitmap(e):e,s=document.createElement("canvas"),r=s.getContext("2d");return s.width=n.width,s.height=n.height,r.translate(0,s.height),r.scale(1,-1),r.drawImage(n,0,0),s.turned=!0,s}var Km=()=>{let i=Promise.all([dc(Cm),dc(Pm),dc(Dm)]);return i.catch(()=>{}),i},fc=class{constructor(t,e,n){this.canvas=t,this.symbolPaths=e,this.stops=n,this.fade=1,this.skyReady=!1,this.renderer=new tc({canvas:t,alpha:!0,antialias:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.autoClear=!1,this.renderer.toneMapping=_o,this.renderer.toneMappingExposure=.92,this.maxDpr=Math.min(window.devicePixelRatio||1,1.5),this.dpr=this.maxDpr,this.t=0,this.drag=0,this.head=.55,this.v=0,this.lastStop=null,this.w=1,this.h=1}async tex(t,{srgb:e=!0,aniso:n=1,repeat:s=!1,pre:r=!1,mips:o=!0}={}){let a=t instanceof ImageBitmap||t.turned?t:await dc(t,r),l=this.renderer.capabilities.getMaxAnisotropy(),c=new je(a);return c.flipY=!1,c.premultiplyAlpha=r&&!!a.turned,c.colorSpace=e?$e:si,c.anisotropy=Math.min(n,l),s&&(c.wrapS=pr),o||(c.generateMipmaps=!1,c.minFilter=qe),c.needsUpdate=!0,c}async load(t,e=()=>{}){let n={srgb:!1},[s,r,o]=await t,a=await Promise.all([this.tex(s,{aniso:4,repeat:!0}),this.tex(r,{...n,repeat:!0}),this.tex(o,{...n,repeat:!0})]);e(.7);for(let l of a)this.renderer.initTexture(l),await Yw();e(.85),this.buildEarth(...a),this.resize();try{await this.renderer.compileAsync(this.space,this.cam)}catch{}}async loadSky(){let t={srgb:!1},e={srgb:!1,pre:!0},n=(...h)=>{let u=new Sr(new Uint8Array(h),1,1);return u.needsUpdate=!0,u},s=n(128,128,128,255),r=n(0,0,0,0),o=(h,u)=>h.catch(d=>(console.warn("picture not loaded",d),u)),a=async h=>{if(h.image)try{let p=await jm(h.image),_=await createImageBitmap(p),m=await this.tex(h.cut?p:qw(_),e),g=h.cut?_.width/_.height:840/1100;return _.close(),{o:{x:[-50*g,50*g],y:[0,100],eye:h.cut?24:31,wide:h.cut?.94:.8,narrow:h.cut?1.1:.8,tall:.6,line:.13},map:m,dep:s}}catch(p){console.warn("photo not loaded",h.image,p)}let u=$u[h.scene]??$u.cairo,[d,f]=await Promise.all([o(this.tex(u.img,e),r),o(this.tex(u.dep,t),s)]);return{o:u,map:d,dep:f}},[l,c]=await Promise.all([Promise.all(this.stops.map(a)),Promise.all(Zm.map(h=>o(this.tex(h.img,{...e,repeat:!0,mips:!1}),r)))]);for(let h of[...c,...l.flatMap(u=>[u.map,u.dep])])this.renderer.initTexture(h),await Ym();this.buildVoyage(c,l),await Ym();try{await Promise.all([this.renderer.compileAsync(this.skyScene,this.vcam),this.renderer.compileAsync(this.flight,this.wcam)])}catch{}this.skyReady=!0,this.fade=0}buildEarth(t,e,n){let s=this.space=new Ls;this.cam=new Ye($m,1,.1,400);let r=new H(-.62,.58,.62).normalize(),o=this.globe=new Pn;s.add(o),this.earthU={map:{value:t},elev:{value:e},clouds:{value:n},sun:{value:r},drift:{value:0},logo:{value:0}};let a=new Re(new os(Do,128,88),new Ue({uniforms:this.earthU,vertexShader:"varying vec2 vUv; varying vec3 vN,vE,vP; void main(){ vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vE=normalize(mat3(modelMatrix)*vec3(normal.z,0.,-normal.x)+1e-5); vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`uniform sampler2D map,elev,clouds; uniform vec3 sun; uniform float drift,logo; varying vec2 vUv; varying vec3 vN,vE,vP;
        void main(){ vec3 N=normalize(vN), E=normalize(vE), U=cross(N,E), V=normalize(cameraPosition-vP); vec2 px=vec2(1./1024.,1./512.);
          float e=texture2D(elev,vUv).r, ex=texture2D(elev,vUv+vec2(px.x,0.)).r, ey=texture2D(elev,vUv+vec2(0.,px.y)).r;
          vec3 n=normalize(N-(E*(ex-e)+U*(ey-e))*5.5); float d=dot(n,sun), g=dot(N,sun), day=smoothstep(-.45,.5,g);
          vec2 cu=vUv+vec2(drift,0.); vec2 par=vec2(dot(V,E),dot(V,U))/max(dot(V,N),.25)*.0035; float cl=smoothstep(.10,.80,texture2D(clouds,cu-par).r); float cs=smoothstep(.12,.8,texture2D(clouds,cu+vec2(dot(sun,E),dot(sun,U))*.006).r);
          vec3 alb=texture2D(map,vUv).rgb; alb=mix(vec3(dot(alb,vec3(.3,.59,.11))),alb,.86);
          vec3 amb=mix(vec3(.40,.47,.52),vec3(.56,.60,.60),day); vec3 c=alb*(amb+vec3(1.,.95,.86)*max(d,0.)*.90*(1.-cs*.42));
          float water=1.-smoothstep(.0,.018,e); vec3 H=normalize(sun+V); float sp=pow(max(dot(N,H),0.),90.)*.55+pow(max(dot(N,H),0.),14.)*.13; c+=vec3(1.,.90,.68)*sp*water*(1.-cl);
          vec3 cc=mix(vec3(.62,.70,.76),vec3(1.0,.985,.95),smoothstep(-.35,.65,g+(cl-cs)*.35)); c=mix(c,cc,cl*.93);
          float f=pow(1.-max(dot(N,V),0.),2.6); c=mix(c,mix(vec3(.66,.78,.84),vec3(.95,.97,.95),day),f*.86);
          vec3 flat_=mix(vec3(.086,.033,.0144),vec3(.90,.84,.76),smoothstep(.01,.03,e)*.0); c=mix(c,flat_,pow(logo,1.7));
          gl_FragColor=vec4(c,1.);
          #include <colorspace_fragment>
        }`}));o.add(a);let l=new Re(new Oi(Do*3.2,Do*3.2),new Ue({transparent:!0,depthWrite:!1,uniforms:{o:{value:1},sun:this.earthU.sun},vertexShader:"varying vec2 p;void main(){p=position.xy/10.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float o;varying vec2 p;void main(){float r=length(p);float s=.55+.45*dot(p/max(r,.001),normalize(vec2(-.62,.58)));float a=exp(-max(r-.985,0.)*13.)*.95+exp(-max(r-.985,0.)*3.4)*.32;a*=smoothstep(1.6,1.15,r)*mix(.45,1.,s);gl_FragColor=vec4(mix(vec3(.80,.90,.93),vec3(1.,.985,.94),s),a*o);}"}));l.renderOrder=-2,this.air=l,s.add(l);let c=[uc,...this.stops.filter(x=>Number.isFinite(x.lat)&&Number.isFinite(x.lon)&&Math.hypot(x.lat-uc[0],x.lon-uc[1])>1.5).map(x=>[x.lat,x.lon])],h=[],u=[],d=[],f=72,p=6,_=Xu(...uc,1);c.slice(1).forEach((x,S)=>{let M=Xu(...x,1),w=_.angleTo(M),y=h.length/3;for(let v=0;v<=f;v++){let b=v/f,C=P=>_.clone().multiplyScalar(Math.sin((1-P)*w)).addScaledVector(M,Math.sin(P*w)).divideScalar(Math.sin(w)).multiplyScalar(Do*(1.006+Math.sin(P*Math.PI)*(.05+w*.055))),A=C(b),U=C(Math.min(1,b+.01)).sub(C(Math.max(0,b-.01))).normalize(),B=new H().crossVectors(U,A).normalize(),I=new H().crossVectors(B,U);for(let P=0;P<p;P++){let L=P/p*Wu,z=A.clone().addScaledVector(B,Math.cos(L)*.034).addScaledVector(I,Math.sin(L)*.034);h.push(z.x,z.y,z.z),u.push(b,S)}}for(let v=0;v<f;v++)for(let b=0;b<p;b++){let C=y+v*p+b,A=y+v*p+(b+1)%p;d.push(C,A,C+p,A,A+p,C+p)}});let m=new Le;m.setAttribute("position",new se(h,3)),m.setAttribute("a",new se(u,2)),m.setIndex(d),this.routeU={gap:{value:.88/Math.max(4,c.length-1)},grow:{value:0},time:{value:0},o:{value:1}},c.length>1&&o.add(new Re(m,new Ue({transparent:!0,side:xn,uniforms:this.routeU,vertexShader:"attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float grow,time,o,gap;varying vec2 v;void main(){float g=clamp(grow*1.9-v.y*gap,0.,1.);if(v.x>g)discard;float p=fract(time*.16+v.y*.27);float s=smoothstep(.16,0.,abs(v.x-p*1.3));gl_FragColor=vec4(mix(vec3(.80,.56,.12),vec3(1.,.93,.70),s),o);}"})));let g=qm({base:"#D8A23A",rough:.24,metal:1,env:1.15});this.pins=c.map(x=>{let S=new Pn,M=Xu(...x,Do*1.006);S.position.copy(M),S.quaternion.setFromUnitVectors(new H(0,0,1),M.clone().normalize());let w=new Re(new os(.115,20,14),g),y=new Re(new uo(.19,.225,40),new Ue({transparent:!0,depthWrite:!1,uniforms:{o:{value:0}},vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float o;void main(){gl_FragColor=vec4(.77,.57,.12,o);}"}));return S.add(w,y),o.add(S),{g:S,ring:y}}),this.buildRibbon(s),this.plane=Rm(qm,this.symbolPaths),s.add(this.plane)}buildRibbon(t){let n=new Float32Array(964),s=[];for(let l=0;l<=240;l++)for(let c=0;c<2;c++){let h=(l*2+c)*2;n[h]=l/240,n[h+1]=c?1:-1}for(let l=0;l<240;l++){let c=l*2;s.push(c,c+1,c+2,c+1,c+3,c+2)}let r=new Le;r.setAttribute("position",new Ze(new Float32Array(1446),3)),r.setAttribute("a",new Ze(n,2)),r.setIndex(s),this.ribbonU={head:{value:0},len:{value:5},rad:{value:13},w:{value:.3},far0:{value:50},time:{value:0}},this.orbit=new Pn;let o=new Re(r,new Ue({side:xn,transparent:!0,uniforms:this.ribbonU,vertexShader:"attribute vec2 a; uniform float head,len,rad,w,far0; varying float vT,vS,vA; void main(){ float t=a.x, an=head-.16-t*len; vec3 r=vec3(cos(an),sin(an),0.); float p=pow(1.-t,.9)*smoothstep(-.02,.34,t); vec3 d=normalize(vec3(r.xy*.42,1.)); vT=t; vS=a.y; vA=an; vec4 q=modelViewMatrix*vec4(r*rad,1.); float near=clamp((-q.z-far0)/(rad*2.)+.5,0.,1.); gl_Position=projectionMatrix*(q+vec4(mat3(modelViewMatrix)*d*a.y*w*p*mix(.5,1.15,near),0.)); }",fragmentShader:"uniform float time; varying float vT,vS,vA; void main(){ float k=.5+.5*sin(vA*1.6+vS*.7+3.9); vec3 c=mix(vec3(.74,.52,.13),vec3(.86,.65,.22),smoothstep(0.,.55,k)); c=mix(c,vec3(1.,.90,.62),smoothstep(.62,1.,k)); float sh=fract(vT-time*.13); c=mix(c,vec3(1.,.97,.86),smoothstep(.05,0.,abs(sh-.5))*.8); gl_FragColor=vec4(c,smoothstep(1.,.55,vT)); }"}));o.frustumCulled=!1,this.orbit.add(o),t.add(this.orbit);let a=(l,c,h,u)=>new vn().setFromAxisAngle(new H(l,c,h),u);this.orbit.quaternion.copy(a(0,0,1,.34)).multiply(a(1,0,0,1.08)).multiply(a(0,1,0,Math.PI))}buildVoyage(t,e){let n=this.skyScene=new Ls;this.vcam=new Ye(30,1,1,400),this.quad=new Oi(1,1);let s={transparent:!0,depthWrite:!1,blending:cl,blendSrc:hl,blendDst:go};this.air2={hy:{value:0},asp:{value:1},tint:{value:new $t(1,1,1)}},this.low=e.map(()=>0),this.layers=Zm.map((o,a)=>{let l={...this.air2,map:{value:t[a]},box:{value:new Ht(o.top,o.tall)},off:{value:0}},c=new Re(this.quad,new Ue({...s,uniforms:l,vertexShader:"uniform float hy,asp,off; uniform vec2 box; varying vec2 v; void main(){ v=vec2(position.x*asp/2.6+off,uv.y); gl_Position=vec4(position.x*2.,hy-2.*(box.x+box.y*(1.-uv.y)),.9995,1.); }",fragmentShader:"uniform sampler2D map; uniform vec3 tint; varying vec2 v; void main(){ vec4 c=texture2D(map,v); gl_FragColor=vec4(c.rgb*tint,c.a); }"}));return c.frustumCulled=!1,c.renderOrder=o.order,n.add(c),{...o,m:c,u:l}}),this.sights=e.map(({o,map:a,dep:l})=>{let c={map:{value:a},dep:{value:l},par:{value:new Ht},haze:{value:0},line:{value:0},soft:{value:1},hz:{value:new $t},sweep:{value:1}},h=new Re(this.quad,new Ue({...s,uniforms:c,vertexShader:"varying vec2 vUv;varying vec3 w;void main(){vUv=uv;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`uniform sampler2D map,dep; uniform vec2 par; uniform float haze,line,soft,sweep; uniform vec3 hz; varying vec2 vUv; varying vec3 w;
          void main(){ float z=texture2D(dep,vUv).r-.5; vec4 c=texture2D(map,vUv+par*z); float e=line+soft*.35*(sin(w.x*.31)*.5+sin(w.x*.83+1.3)*.3+sin(w.x*.12+4.)*.6); float a=smoothstep(e,e+soft,w.y);
            float fog=clamp(haze+.55*(1.-smoothstep(e,e+soft*3.4,w.y)),0.,1.); float s=smoothstep(.16,0.,abs(vUv.x*.8+vUv.y*.5-sweep)); vec3 col=c.rgb*(1.+s*.32); col=mix(col,hz*c.a,fog); a*=1.-haze*.35; gl_FragColor=vec4(col,c.a)*a; }`}));return h.renderOrder=0,n.add(h),{o,m:h,u:c}}),this.flight=new Ls,this.jet=this.plane.clone(),n.add(this.jet),this.wing=this.plane.clone(),this.wing.position.set(0,0,0),this.wing.scale.setScalar(1),this.wing.visible=!0,this.flight.add(this.wing),this.wcam=new Ye(72,1,.02,60);let r=new Oi(1,1);r.translate(-.5,0,0),this.trailU={o:{value:1}},this.trail=new Re(r,new Ue({transparent:!0,depthWrite:!1,side:xn,uniforms:this.trailU,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float o;varying vec2 v;void main(){float a=pow(v.x,1.6)*smoothstep(.5,.1,abs(v.y-.5));gl_FragColor=vec4(mix(vec3(1.),vec3(.93,.74,.34),smoothstep(.55,1.,v.x)*.8),a*o);}"})),this.trail.renderOrder=1,n.add(this.trail)}resize(){this.w=this.canvas.clientWidth||innerWidth,this.h=this.canvas.clientHeight||innerHeight,this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(this.w,this.h,!1)}setDpr(t){t=ki(t,.75,this.maxDpr),Math.abs(t-this.dpr)>.04&&(this.dpr=t,this.resize())}update(t,e){if(this.t+=e,this.renderer.clear(),t.scene!=="sky")return this.drawEarth(t,e);this.skyReady&&(this.fade=Math.min(1,this.fade+e*1.8),this.drawSky(t,e))}drawEarth(t,e){let n=this.t,s=this.earthU,r=this.cam;this.lastStop=null,t.held||(this.drag*=Math.pow(.55,e)),this.globe.rotation.y=-(90+Zw)*Io+t.spin+this.drag+(t.idle?Math.sin(n*.11)*.09:0),s.drift.value=n*6e-4,s.logo.value=t.logo,this.routeU.grow.value=t.grow,this.routeU.time.value=n,this.routeU.o.value=(1-Si(0,.5,t.logo))*Si(.25,.9,t.trail),this.pins.forEach((g,x)=>{let S=Si(0,1,ki(t.grow*2-(x?.5+x*.64/Math.max(4,this.pins.length-1):0)))*(1-Si(0,.6,t.logo))*Si(.25,.9,t.trail);g.g.visible=S>.01,g.g.scale.setScalar(Math.max(.001,S));let M=(n*.45+x*.21)%1;g.ring.scale.setScalar(1+M*1.9),g.ring.material.uniforms.o.value=.9*(1-M)}),this.head+=e*t.idle*hc(1.15,.15,Si(-.05,.55,Math.sin(this.head)));let o=t.pin===void 0?this.head:hc(this.head,Math.round((this.head-t.pinHead)/Wu)*Wu+t.pinHead,t.pin),a=13.1,l=this.ribbonU;l.head.value=o,l.rad.value=a,l.len.value=Math.max(.001,4.7*t.trail),l.w.value=.17*Si(0,.1,t.trail)*hc(.45,1,t.trail),l.time.value=n,this.orbit.visible=t.trail>.01;let c=this.orbit.quaternion,h=new H(-Math.sin(o),Math.cos(o),0).applyQuaternion(c),u=new H(Math.cos(o),Math.sin(o),0).applyQuaternion(c),d=new H(0,0,1).applyQuaternion(c);d.addScaledVector(u,.25).normalize();let f=new H().crossVectors(h,d).normalize();d.crossVectors(f,h),this.plane.position.copy(u).multiplyScalar(a),this.plane.quaternion.setFromRotationMatrix(new ie().makeBasis(h,d,f)),this.plane.rotateX(-.2+Math.sin(n*.6)*.05),this.plane.scale.setScalar(.24*t.planeScale),this.plane.visible=t.planeScale>.01;let p=this.h/2/(Math.tan($m*Io/2)*t.u),_=t.el+t.py*.05,m=t.px*.06;l.far0.value=p,r.aspect=this.w/this.h,r.near=Math.max(.5,p-40),r.far=p+60,r.updateProjectionMatrix(),r.position.set(Math.sin(m)*Math.cos(_)*p,Math.sin(_)*p,Math.cos(m)*Math.cos(_)*p),r.lookAt(0,0,0),r.projectionMatrix.elements[8]=-(t.cx*2-1),r.projectionMatrix.elements[9]=-(1-t.cy*2),r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),this.air.quaternion.copy(r.quaternion),this.air.material.uniforms.o.value=t.air??1,this.renderer.render(this.space,r)}drawSky(t,e){let n=this.t,s=this.w,r=this.h,o=s/r,a=this.vcam,l=y=>y/$w,c=Math.max(o*1.12,1),h=-t.stop*c*l(100),u=this.lastStop===null||e<=0?0:(t.stop-this.lastStop)/Math.max(e,.001);this.lastStop=t.stop,this.v+=(ki(u,-1.6,1.6)-this.v)*(1-Math.pow(.02,e));let d=Math.sin(Math.PI*Math.abs(t.stop-Math.round(t.stop)))*1.4,f=1-t.horizon*2;a.aspect=o,a.updateProjectionMatrix(),a.projectionMatrix.elements[8]=-((t.shift??.5)*2-1),a.projectionMatrix.elements[9]=-f,a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),a.position.set(h+t.px*1.6,d-t.py*.9,0),this.air2.hy.value=f,this.air2.asp.value=o,this.air2.tint.value.setRGB(...t.tint),this.wind=(this.wind??0)+e*t.idle,this.sights.forEach(({o:y,m:v,u:b},C)=>{let A=t.stop-C,U=y.x[1]-y.x[0],B=y.y[1]-y.y[0],I=y.y[1]-y.eye,P=Math.min((o<1?y.narrow??y.wide:y.wide)*Math.min(o*t.room,1.75)/U,y.tall*t.tall/I)*l(100),L=Math.min(y.line,(y.eye-y.y[0])*P/l(100)*.66);if(this.low[C]=y.line-L,v.visible=Math.abs(A)<1&&t.sights>.001,!v.visible)return;let z=C===0?t.sights:1;v.scale.set(U*P,B*P,1);let F=-C*c*l(100);v.position.set(F,((y.y[0]+y.y[1])/2-y.eye)*P-(1-z)*(I+20)*P*.9-Si(.2,.9,Math.abs(A))*3,-100),b.par.value.set(ki(A*.9+t.px*.35,-1,1)*.055,t.py*.012),b.haze.value=ki(Si(.12,.85,Math.abs(A))*.75+(1-z)*.6),b.line.value=-L*l(100),b.soft.value=.05*(.4+.6*L/y.line)*l(100),b.hz.value.setRGB(...t.tint).multiply(Qw),b.sweep.value=-.3+Si(.55,0,Math.abs(A))*2});let p=ki(t.stop,0,this.low.length-1),_=Math.floor(p),m=hc(this.low[_],this.low[Math.min(_+1,this.low.length-1)],p-_);this.layers.forEach(y=>{y.u.off.value=a.position.x/l(y.D)/2.6+.5-this.wind*y.drift,y.u.box.value.x=y.top+a.position.y/l(y.D)-m*y.rise});let g=this.jet,x=this.v,S=t.jet[0]-x*.13,M=t.jet[1]+Math.sin(n*.8)*.006-Math.abs(x)*.02,w=62;if(g.visible=this.trail.visible=t.jetScale>.01,g.visible){g.position.set(a.position.x+(S-(t.shift??.5))*o*l(w),a.position.y+(t.horizon-M)*l(w),-w),g.rotation.set(0,Math.PI-.32,0,"YXZ"),g.rotateZ(.05+ki(Math.abs(x),0,1)*.04),g.rotateX(.16-x*.3+Math.sin(n*.7)*.03);let y=t.jetSize*l(w)/10;g.scale.setScalar(y*t.jetScale),this.trail.position.copy(g.position).add(new H(4.9*y,.1*y,-1.4*y)),this.trail.rotation.set(0,Math.PI-.32,.05),this.trail.scale.set((.1+Math.abs(x)*.5)*o*l(w),.75*y,1),this.trailU.o.value=ki(.25+Math.abs(x)*.9)*t.jetScale}if(this.renderer.render(this.skyScene,a),t.wing>.001){let y=this.wcam;y.aspect=o,y.updateProjectionMatrix(),y.projectionMatrix.elements[8]=-((t.shift??.5)*2-1),y.projectionMatrix.elements[9]=-f,y.projectionMatrixInverse.copy(y.projectionMatrix).invert(),this.wing.rotation.set(Math.sin(n*.5)*.012,0,Math.sin(n*.37)*.006),y.position.set(-1.42-t.exit*1.2,.62+t.exit*1.6,.66+t.exit*3.4),y.lookAt(y.position.x+.1,y.position.y,y.position.z+6),this.renderer.clearDepth(),this.renderer.render(this.flight,y)}}},Qw=new $t(.975,.945,.885);var Lo="https://mwlhoangeqhekdecroem.supabase.co",Qm="sb_publishable_gNlRI99a7UtoXZHZAftaLg_6km-Nz8q",Mi=i=>/^https:\/\//.test(i)?i:`${Lo}/storage/v1/object/public/media/${i}`;var Wn=(i,t)=>`${i}${t}`,pc={meta:{title:"\u0627\u0644\u0639\u0633\u0648\u064A \u062A\u0631\u0627\u0641\u0644 \u0623\u0628\u0631\u0648\u062F | \u0633\u0641\u0631\u0643 \u0648\u062F\u0631\u0627\u0633\u062A\u0643 \u0628\u0631\u0651\u0647",description:"\u0627\u0644\u0639\u0633\u0648\u064A \u062A\u0631\u0627\u0641\u0644 \u0623\u0628\u0631\u0648\u062F: \u062F\u0631\u0627\u0633\u0629 \u0648\u0633\u0641\u0631 \u0648\u062A\u0623\u0634\u064A\u0631\u0627\u062A \u0644\u0623\u0648\u0631\u0648\u0628\u0627 \u0648\u0627\u0644\u0635\u064A\u0646. \u0645\u0639\u0627\u0646\u0627 \u0645\u0646 \u0623\u0648\u0644 \u062E\u0637\u0648\u0629."},contact:{whatsapp:"01035127122",phones:["01035127122","01035123523"],email:"",address:"",facebook:"",instagram:"",tiktok:"",youtube:""},nav:{services:"\u062E\u062F\u0645\u0627\u062A\u0646\u0627",destinations:"\u0627\u0644\u0648\u062C\u0647\u0627\u062A",steps:"\u062E\u0637 \u0627\u0644\u0633\u064A\u0631",reviews:"\u0622\u0631\u0627\u0621 \u0627\u0644\u0639\u0645\u0644\u0627\u0621",contact:"\u0643\u0644\u0651\u0645\u0646\u0627",cta:"\u0627\u0628\u062F\u0623 \u0631\u062D\u0644\u062A\u0643",menu:"\u0627\u0644\u0642\u0627\u0626\u0645\u0629",close:"\u0627\u0642\u0641\u0644"},hero:{title:"\u0633\u0641\u0631\u0643 \u0648\u062F\u0631\u0627\u0633\u062A\u0643 \u0628\u0631\u0651\u0647",text:"\u062F\u0631\u0627\u0633\u0629 \u0648\u0633\u0641\u0631 \u0648\u062A\u0623\u0634\u064A\u0631\u0627\u062A \u0644\u0623\u0648\u0631\u0648\u0628\u0627 \u0648\u0627\u0644\u0635\u064A\u0646\u060C \u0648\u0645\u0639\u0627\u0646\u0627 \u0645\u0646 \u0623\u0648\u0644 \u062E\u0637\u0648\u0629.",cta:"\u0627\u0628\u062F\u0623 \u0631\u062D\u0644\u062A\u0643",cta2:"\u0634\u0648\u0641 \u0627\u0644\u0648\u062C\u0647\u0627\u062A",hint:`\u0627\u0646\u0632\u0644 \u0648\u0627\u0628\u062F\u0623 \u0627\u0644\u0631\u062D\u0644\u0629\u060C
\u0623\u0648 \u0644\u0650\u0641 \u0627\u0644\u0623\u0631\u0636 \u0628\u0625\u064A\u062F\u0643`,hintTouch:"\u0627\u0646\u0632\u0644 \u0648\u0627\u0628\u062F\u0623 \u0627\u0644\u0631\u062D\u0644\u0629"},passport:{title:"\u0648\u0631\u0642\u0643 \u0639\u0644\u064A\u0646\u0627",text:"\u0643\u0644 \u0635\u0641\u062D\u0629 \u0641\u064A \u0627\u0644\u0628\u0627\u0633\u0628\u0648\u0631 \u062F\u0647 \u062E\u062F\u0645\u0629 \u0628\u0646\u062E\u0644\u0651\u0635\u0647\u0627 \u0645\u0639\u0627\u0643\u060C \u062E\u062A\u0645 \u0648\u0631\u0627 \u062E\u062A\u0645.",cover:"PASSPORT",items:[{id:Wn("p",1),title:"\u062F\u0631\u0627\u0633\u0629 \u0628\u0631\u0651\u0647",text:"\u0646\u062E\u062A\u0627\u0631 \u0645\u0639\u0627\u0643 \u0627\u0644\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629 \u0641\u064A \u0623\u0648\u0631\u0648\u0628\u0627 \u0623\u0648 \u0627\u0644\u0635\u064A\u0646\u060C \u0648\u0646\u062C\u0647\u0651\u0632 \u0623\u0648\u0631\u0627\u0642 \u0627\u0644\u062A\u0642\u062F\u064A\u0645 \u0633\u0648\u0627.",icon:"cap",art:{type:"none",a:"",b:"",image:""},stamps:[{shape:"circle",color:"teal",main:"\u062F\u0631\u0627\u0633\u0629",top:"STUDY ABROAD",bottom:"AL-ESSAWI TRAVEL"}]},{id:Wn("p",2),title:"\u062A\u0623\u0634\u064A\u0631\u0627\u062A",text:"\u0646\u0631\u0627\u062C\u0639 \u0645\u0644\u0641\u0643 \u0648\u0631\u0642\u0629 \u0648\u0631\u0642\u0629 \u0642\u0628\u0644 \u0645\u0627 \u064A\u062A\u0642\u062F\u0651\u0645\u060C \u0648\u0646\u0642\u0648\u0644\u0643 \u0627\u0644\u0646\u0627\u0642\u0635 \u0645\u0646 \u0628\u062F\u0631\u064A.",icon:"file",art:{type:"visa",a:"VISA",b:"V<EGY<AL<ESSAWI<<TRAVEL<ABROAD<<<<",image:""},stamps:[{shape:"rect",color:"brown",main:"\u062A\u0623\u0634\u064A\u0631\u0629",top:"VISA FILE",bottom:""}]},{id:Wn("p",3),title:"\u0633\u0641\u0631 \u0648\u0631\u062D\u0644\u0627\u062A",text:"\u0646\u0631\u062A\u0651\u0628 \u0644\u0643 \u0627\u0644\u0631\u062D\u0644\u0629 \u0645\u0646 \u0627\u0644\u062D\u062C\u0632 \u0644\u062D\u062F \u0645\u0627 \u062A\u0648\u0635\u0644\u060C \u0648\u0625\u0646\u062A \u0634\u0627\u064A\u0644 \u0634\u0646\u0637\u062A\u0643 \u0648\u0628\u0633.",icon:"bag",art:{type:"ticket",a:"\u0627\u0644\u0642\u0627\u0647\u0631\u0629",b:"\u0648\u062C\u0647\u062A\u0643",image:""},stamps:[{shape:"oval",color:"teal",main:"\u0633\u0641\u0631",top:"DEPARTURE",bottom:"FROM CAIRO"}]}]},cabin:{line1:"\u0627\u0631\u0628\u0637 \u0627\u0644\u062D\u0632\u0627\u0645",line2:"\u0648\u0628\u064F\u0635 \u0645\u0646 \u0627\u0644\u0634\u0628\u0627\u0643"},destinations:{title:"\u0648\u062C\u0647\u062A\u0643 \u0627\u0644\u062C\u0627\u064A\u0629",items:[{id:Wn("d",1),on:!0,city:"\u0627\u0644\u0642\u0627\u0647\u0631\u0629",country:"\u0645\u0635\u0631",code:"CAI",text:"\u0643\u0644 \u0631\u062D\u0644\u0629 \u0643\u0628\u064A\u0631\u0629 \u0628\u062A\u0628\u062F\u0623 \u0645\u0646 \u0628\u064A\u062A\u0643. \u062C\u0647\u0651\u0632 \u0634\u0646\u0637\u062A\u0643\u060C \u0648\u0627\u0644\u0628\u0627\u0642\u064A \u0639\u0644\u064A\u0646\u0627.",scene:"cairo",image:"",cut:!1,sky:"gold",lat:30.04,lon:31.24},{id:Wn("d",2),on:!0,city:"\u0631\u0648\u0645\u0627",country:"\u0625\u064A\u0637\u0627\u0644\u064A\u0627",code:"FCO",text:"\u0645\u062F\u064A\u0646\u0629 \u0639\u0645\u0631\u0647\u0627 \u0622\u0644\u0627\u0641 \u0627\u0644\u0633\u0646\u064A\u0646\u060C \u0648\u062C\u0627\u0645\u0639\u0627\u062A \u0639\u0645\u0631\u0647\u0627 \u0645\u0626\u0627\u062A.",scene:"rome",image:"",cut:!1,sky:"peach",lat:41.9,lon:12.5},{id:Wn("d",3),on:!0,city:"\u0628\u0627\u0631\u064A\u0633",country:"\u0641\u0631\u0646\u0633\u0627",code:"CDG",text:"\u0645\u062D\u0627\u0636\u0631\u062A\u0643 \u0627\u0644\u0635\u0628\u062D\u060C \u0648\u0645\u0630\u0627\u0643\u0631\u062A\u0643 \u0628\u0627\u0644\u0644\u064A\u0644 \u0642\u062F\u0627\u0645 \u0627\u0644\u0628\u0631\u062C.",scene:"paris",image:"",cut:!1,sky:"rose",lat:48.86,lon:2.35},{id:Wn("d",4),on:!0,city:"\u0644\u0646\u062F\u0646",country:"\u0628\u0631\u064A\u0637\u0627\u0646\u064A\u0627",code:"LHR",text:"\u0645\u0646 \u0628\u0643\u0631\u0629 \u0647\u062A\u0638\u0628\u0637 \u0633\u0627\u0639\u062A\u0643 \u0639\u0644\u0649 \u0628\u064A\u062C \u0628\u0646.",scene:"london",image:"",cut:!1,sky:"blue",lat:51.5,lon:-.12},{id:Wn("d",5),on:!0,city:"\u0628\u0643\u064A\u0646",country:"\u0627\u0644\u0635\u064A\u0646",code:"PEK",text:"\u0627\u0644\u0646\u0627\u062D\u064A\u0629 \u0627\u0644\u062A\u0627\u0646\u064A\u0629 \u0645\u0646 \u0627\u0644\u0639\u0627\u0644\u0645\u060C \u0648\u0623\u0642\u0631\u0628 \u0645\u0645\u0627 \u062A\u062A\u062E\u064A\u0651\u0644.",scene:"beijing",image:"",cut:!1,sky:"sage",lat:39.9,lon:116.4}]},steps:{title:"\u062E\u0637 \u0633\u064A\u0631 \u0631\u062D\u0644\u062A\u0643",text:"\u0623\u0631\u0628\u0639 \u0645\u062D\u0637\u0627\u062A \u0628\u064A\u0646\u0643 \u0648\u0628\u064A\u0646 \u0627\u0644\u0637\u064A\u0627\u0631\u0629\u060C \u0648\u0625\u062D\u0646\u0627 \u0645\u0639\u0627\u0643 \u0641\u064A \u0643\u0644 \u0648\u0627\u062D\u062F\u0629.",wait:"\u0641\u064A \u0627\u0644\u0627\u0646\u062A\u0638\u0627\u0631",items:[{id:Wn("s",1),title:"\u0646\u062A\u0643\u0644\u0651\u0645",text:"\u062A\u0642\u0648\u0644\u0646\u0627 \u0631\u0627\u064A\u062D \u0641\u064A\u0646 \u0648\u0644\u064A\u0647\u060C \u0648\u0646\u062D\u062F\u062F \u0633\u0648\u0627 \u0627\u0644\u0648\u062C\u0647\u0629 \u0648\u0627\u0644\u0633\u0643\u0629 \u0627\u0644\u0623\u0646\u0633\u0628 \u0644\u064A\u0643.",status:"\u062A\u0645"},{id:Wn("s",2),title:"\u0646\u062C\u0647\u0651\u0632 \u0648\u0631\u0642\u0643",text:"\u0642\u0627\u064A\u0645\u0629 \u0648\u0627\u0636\u062D\u0629 \u0628\u0643\u0644 \u0648\u0631\u0642\u0629 \u0645\u0637\u0644\u0648\u0628\u0629\u060C \u0648\u0646\u0631\u0627\u062C\u0639\u0647\u0627 \u0645\u0639\u0627\u0643 \u0648\u0627\u062D\u062F\u0629 \u0648\u0627\u062D\u062F\u0629.",status:"\u062A\u0645"},{id:Wn("s",3),title:"\u0646\u0642\u062F\u0651\u0645 \u0627\u0644\u0637\u0644\u0628",text:"\u0645\u0644\u0641\u0643 \u064A\u062A\u0642\u062F\u0651\u0645 \u0643\u0627\u0645\u0644 \u0648\u0645\u062A\u0631\u062A\u0651\u0628\u060C \u0648\u0646\u062A\u0627\u0628\u0639\u0647 \u0645\u0639\u0627\u0643 \u0644\u062D\u062F \u0627\u0644\u0631\u062F.",status:"\u0627\u062A\u0642\u062F\u0651\u0645"},{id:Wn("s",4),title:"\u062A\u0633\u0627\u0641\u0631",text:"\u0634\u0646\u0637\u062A\u0643 \u0641\u064A \u0625\u064A\u062F\u0643\u060C \u0648\u0628\u0637\u0627\u0642\u0629 \u0635\u0639\u0648\u062F\u0643 \u062C\u0627\u0647\u0632\u0629.",status:"\u0625\u0642\u0644\u0627\u0639"}]},reviews:{title:"\u0628\u0639\u062A\u0648\u0644\u0646\u0627 \u0645\u0646 \u0647\u0646\u0627\u0643",text:"\u0635\u0648\u0631 \u0648\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A \u0648\u0643\u0644\u0627\u0645 \u0645\u0646 \u0646\u0627\u0633 \u0633\u0627\u0641\u0631\u062A \u0645\u0639\u0627\u0646\u0627.",play:"\u0634\u063A\u0651\u0644 \u0627\u0644\u0641\u064A\u062F\u064A\u0648",more:"\u0634\u0648\u0641 \u0627\u0644\u0635\u0648\u0631",prev:"\u0627\u0644\u0643\u0627\u0631\u062A \u0627\u0644\u0644\u064A \u0642\u0628\u0644\u0647",next:"\u0627\u0644\u0643\u0627\u0631\u062A \u0627\u0644\u0644\u064A \u0628\u0639\u062F\u0647",close:"\u0627\u0642\u0641\u0644"},apply:{title:"\u0642\u062F\u0651\u0645 \u0639\u0644\u0649 \u0631\u062D\u0644\u062A\u0643",text:"\u0627\u0645\u0644\u0627 \u0627\u0644\u0637\u0644\u0628 \u062F\u0647 \u0648\u0647\u064A\u0648\u0635\u0644\u0646\u0627 \u0639\u0644\u0649 \u0637\u0648\u0644\u060C \u0648\u0647\u0646\u0643\u0644\u0651\u0645\u0643 \u0646\u0643\u0645\u0651\u0644 \u0645\u0639\u0627\u0643.",next:"\u0627\u0644\u0644\u064A \u0628\u0639\u062F\u0647",back:"\u0631\u062C\u0648\u0639",submit:"\u0627\u0628\u0639\u062A \u0627\u0644\u0637\u0644\u0628",sending:"\u0628\u0646\u0628\u0639\u062A \u0637\u0644\u0628\u0643\u2026",optional:"\u0627\u062E\u062A\u064A\u0627\u0631\u064A",yes:"\u0623\u064A\u0648\u0647",no:"\u0644\u0623",pick:"\u0627\u062E\u062A\u0627\u0631 \u0645\u0646 \u0627\u0644\u0642\u0627\u064A\u0645\u0629",addFile:"\u0636\u064A\u0641 \u0645\u0644\u0641",fileNote:"\u0635\u0648\u0631 \u0623\u0648 PDF \u0623\u0648 Word\u060C \u0644\u062D\u062F 10 \u0645\u064A\u062C\u0627 \u0644\u0644\u0645\u0644\u0641.",privacy:"\u0628\u064A\u0627\u0646\u0627\u062A\u0643 \u0628\u062A\u0648\u0635\u0644 \u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u0639\u0633\u0648\u064A \u062A\u0631\u0627\u0641\u0644 \u0628\u0633.",steps:[{id:"who",title:"\u0628\u064A\u0627\u0646\u0627\u062A\u0643",fields:[{id:"name",type:"text",role:"name",label:"\u0627\u0633\u0645\u0643 \u0628\u0627\u0644\u0643\u0627\u0645\u0644",placeholder:"\u0645\u062B\u0644\u064B\u0627: \u0643\u0631\u064A\u0645 \u062D\u0633\u0646",help:"",required:!0},{id:"phone",type:"phone",role:"phone",label:"\u0631\u0642\u0645 \u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644",placeholder:"01xxxxxxxxx",help:"\u064A\u0641\u0636\u0651\u0644 \u064A\u0643\u0648\u0646 \u0639\u0644\u064A\u0647 \u0648\u0627\u062A\u0633\u0627\u0628.",required:!0},{id:"email",type:"email",label:"\u0627\u0644\u0625\u064A\u0645\u064A\u0644",placeholder:"name@example.com",help:"",required:!1},{id:"gov",type:"text",label:"\u0633\u0627\u0643\u0646 \u0641\u064A \u0645\u062D\u0627\u0641\u0638\u0629 \u0625\u064A\u0647\u061F",placeholder:"\u0645\u062B\u0644\u064B\u0627: \u0627\u0644\u062C\u064A\u0632\u0629",help:"",required:!1}]},{id:"trip",title:"\u0631\u062D\u0644\u062A\u0643",fields:[{id:"to",type:"choice",role:"to",label:"\u0631\u0627\u064A\u062D \u0641\u064A\u0646\u061F",options:["\u0623\u0648\u0631\u0648\u0628\u0627","\u0627\u0644\u0635\u064A\u0646","\u0644\u0633\u0647 \u0628\u0641\u0643\u0651\u0631"],en:{\u0623\u0648\u0631\u0648\u0628\u0627:"EUROPE",\u0627\u0644\u0635\u064A\u0646:"CHINA","\u0644\u0633\u0647 \u0628\u0641\u0643\u0651\u0631":"ANYWHERE"},help:"",required:!0},{id:"service",type:"choice",role:"service",label:"\u0645\u062D\u062A\u0627\u062C \u0625\u064A\u0647\u061F",options:["\u062F\u0631\u0627\u0633\u0629","\u062A\u0623\u0634\u064A\u0631\u0629","\u0631\u062D\u0644\u0629"],help:"",required:!0},{id:"when",type:"select",label:"\u0646\u0627\u0648\u064A \u062A\u0633\u0627\u0641\u0631 \u0625\u0645\u062A\u0649\u061F",options:["\u0641\u064A \u0623\u0642\u0631\u0628 \u0648\u0642\u062A","\u062E\u0644\u0627\u0644 3 \u0634\u0647\u0648\u0631","\u062E\u0644\u0627\u0644 6 \u0634\u0647\u0648\u0631","\u0627\u0644\u0633\u0646\u0629 \u0627\u0644\u062C\u0627\u064A\u0629","\u0644\u0633\u0647 \u0645\u0634 \u0639\u0627\u0631\u0641"],help:"",required:!0},{id:"passport",type:"yesno",label:"\u0645\u0639\u0627\u0643 \u0628\u0627\u0633\u0628\u0648\u0631 \u0633\u0627\u0631\u064A\u061F",help:"",required:!0}]},{id:"more",title:"\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644",fields:[{id:"degree",type:"select",label:"\u0622\u062E\u0631 \u0634\u0647\u0627\u062F\u0629 \u0645\u0639\u0627\u0643",options:["\u062B\u0627\u0646\u0648\u064A\u0629 \u0639\u0627\u0645\u0629","\u062F\u0628\u0644\u0648\u0645 \u0623\u0648 \u0645\u0639\u0647\u062F","\u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0648\u0633 \u0623\u0648 \u0644\u064A\u0633\u0627\u0646\u0633","\u0645\u0627\u062C\u0633\u062A\u064A\u0631","\u0644\u0633\u0647 \u0628\u062F\u0631\u0633"],help:"",required:!0,showIf:{field:"service",is:["\u062F\u0631\u0627\u0633\u0629"]}},{id:"major",type:"text",label:"\u0639\u0627\u0648\u0632 \u062A\u062F\u0631\u0633 \u0625\u064A\u0647\u061F",placeholder:"\u0645\u062B\u0644\u064B\u0627: \u0647\u0646\u062F\u0633\u0629\u060C \u0637\u0628\u060C \u0625\u062F\u0627\u0631\u0629 \u0623\u0639\u0645\u0627\u0644",help:"",required:!1,showIf:{field:"service",is:["\u062F\u0631\u0627\u0633\u0629"]}},{id:"english",type:"choice",label:"\u0645\u0633\u062A\u0648\u0627\u0643 \u0641\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",options:["\u0645\u0628\u062A\u062F\u0626","\u0645\u062A\u0648\u0633\u0637","\u0643\u0648\u064A\u0633","\u0645\u0639\u0627\u064A\u0627 \u0634\u0647\u0627\u062F\u0629"],help:"",required:!1,showIf:{field:"service",is:["\u062F\u0631\u0627\u0633\u0629"]}},{id:"before",type:"yesno",label:"\u0633\u0627\u0641\u0631\u062A \u0628\u0631\u0651\u0647 \u0642\u0628\u0644 \u0643\u062F\u0647\u061F",help:"",required:!1,showIf:{field:"service",is:["\u062A\u0623\u0634\u064A\u0631\u0629","\u0631\u062D\u0644\u0629"]}},{id:"people",type:"number",label:"\u0643\u0627\u0645 \u0648\u0627\u062D\u062F \u0647\u064A\u0633\u0627\u0641\u0631\u061F",placeholder:"1",help:"",required:!1,showIf:{field:"service",is:["\u062A\u0623\u0634\u064A\u0631\u0629","\u0631\u062D\u0644\u0629"]}},{id:"notes",type:"area",label:"\u062D\u0627\u062C\u0629 \u0639\u0627\u0648\u0632 \u062A\u0642\u0648\u0644\u0647\u0627\u0644\u0646\u0627\u061F",placeholder:"\u0623\u064A \u0633\u0624\u0627\u0644 \u0623\u0648 \u062A\u0641\u0627\u0635\u064A\u0644 \u062A\u0633\u0627\u0639\u062F\u0646\u0627 \u0646\u062E\u062F\u0645\u0643 \u0623\u062D\u0633\u0646",help:"",required:!1}]}],errors:{required:"\u0627\u0644\u0633\u0624\u0627\u0644 \u062F\u0647 \u0645\u062D\u062A\u0627\u062C \u0625\u062C\u0627\u0628\u0629.",choose:"\u0627\u062E\u062A\u0627\u0631 \u0625\u062C\u0627\u0628\u0629 \u0639\u0634\u0627\u0646 \u0646\u0643\u0645\u0651\u0644.",phone:"\u0627\u0643\u062A\u0628 \u0627\u0644\u0631\u0642\u0645 \u0643\u0627\u0645\u0644\u060C \u0645\u062B\u0644\u064B\u0627 01012345678.",email:"\u0627\u0644\u0625\u064A\u0645\u064A\u0644 \u062F\u0647 \u0646\u0627\u0642\u0635\u060C \u0631\u0627\u062C\u0639\u0647 \u062A\u0627\u0646\u064A.",number:"\u0627\u0643\u062A\u0628 \u0631\u0642\u0645 \u0628\u0633.",file:"\u0627\u062E\u062A\u0627\u0631 \u0645\u0644\u0641 \u0635\u0648\u0631\u0629 \u0623\u0648 PDF \u0623\u0648 Word\u060C \u0623\u0642\u0644 \u0645\u0646 10 \u0645\u064A\u062C\u0627.",big:"\u0627\u0644\u0645\u0644\u0641\u0627\u062A \u0645\u0639 \u0628\u0639\u0636 \u0623\u0643\u0628\u0631 \u0645\u0646 20 \u0645\u064A\u062C\u0627. \u0634\u064A\u0644 \u0645\u0644\u0641 \u0648\u0627\u0628\u0639\u062A\u0647 \u0644\u0646\u0627 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628.",offline:"\u0627\u0644\u0637\u0644\u0628 \u0645\u0627\u062A\u0628\u0639\u062A\u0634. \u0627\u062A\u0623\u0643\u062F \u0645\u0646 \u0627\u0644\u0646\u062A \u0648\u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A\u060C \u0623\u0648 \u0627\u0628\u0639\u062A\u0647 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628.",slow:"\u0628\u0639\u062A\u0651 \u0643\u0630\u0627 \u0637\u0644\u0628 \u0648\u0631\u0627 \u0628\u0639\u0636. \u0627\u0633\u062A\u0646\u0649 \u0634\u0648\u064A\u0629\u060C \u0623\u0648 \u0643\u0644\u0651\u0645\u0646\u0627 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628.",byWhatsapp:"\u0627\u0628\u0639\u062A\u0647 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628"},done:{title:"\u0637\u0644\u0628\u0643 \u0648\u0635\u0644",text:"\u0627\u062D\u062A\u0641\u0638 \u0628\u0631\u0642\u0645 \u0627\u0644\u0637\u0644\u0628\u060C \u0648\u0647\u0646\u0643\u0644\u0651\u0645\u0643 \u0639\u0644\u0649 \u0631\u0642\u0645\u0643 \u0641\u064A \u0623\u0642\u0631\u0628 \u0648\u0642\u062A.",ref:"\u0631\u0642\u0645 \u0627\u0644\u0637\u0644\u0628",whatsapp:"\u062A\u0627\u0628\u0639 \u0645\u0639\u0627\u0646\u0627 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628",again:"\u0627\u0628\u0639\u062A \u0637\u0644\u0628 \u062A\u0627\u0646\u064A",message:"\u0623\u0647\u0644\u064B\u0627 \u0627\u0644\u0639\u0633\u0648\u064A \u062A\u0631\u0627\u0641\u0644\u060C \u0623\u0646\u0627 {\u0627\u0644\u0627\u0633\u0645} \u0648\u0628\u0639\u062A\u0651 \u0637\u0644\u0628 \u0631\u0642\u0645 {\u0627\u0644\u0631\u0642\u0645}."},ticket:{title:"\u0628\u0637\u0627\u0642\u0629 \u0635\u0639\u0648\u062F",from:"\u0645\u0646",to:"\u0625\u0644\u0649",city:"\u0627\u0644\u0642\u0627\u0647\u0631\u0629",cityEn:"CAIRO",passenger:"\u0627\u0644\u0645\u0633\u0627\u0641\u0631",kind:"\u0646\u0648\u0639 \u0627\u0644\u0631\u062D\u0644\u0629",nameEmpty:"\u0627\u0633\u0645\u0643 \u0647\u0646\u0627",toEmpty:"\u0648\u062C\u0647\u062A\u0643",kindEmpty:"\u0644\u0633\u0647 \u0647\u062A\u062E\u062A\u0627\u0631"}},end:{title:"\u0631\u062D\u0644\u062A\u0643 \u062A\u0628\u062F\u0623 \u0645\u0646 \u0647\u0646\u0627",text:"\u0633\u0641\u0631\u0643 \u0648\u062F\u0631\u0627\u0633\u062A\u0643 \u0628\u0631\u0651\u0647.. \u0645\u0639\u0627\u0646\u0627 \u0645\u0646 \u0623\u0648\u0644 \u062E\u0637\u0648\u0629",cta:"\u0643\u0644\u0651\u0645\u0646\u0627 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628",footer:"\u0627\u0644\u0639\u0633\u0648\u064A \u062A\u0631\u0627\u0641\u0644 \u0623\u0628\u0631\u0648\u062F",top:"\u0627\u0631\u062C\u0639 \u0644\u0623\u0648\u0644 \u0627\u0644\u0631\u062D\u0644\u0629"},misc:{skip:"\u0631\u0648\u062D \u0644\u0644\u0645\u062D\u062A\u0648\u0649 \u0639\u0644\u0649 \u0637\u0648\u0644",preview:"\u062F\u064A \u0645\u0639\u0627\u064A\u0646\u0629. \u0627\u0644\u062A\u0639\u062F\u064A\u0644\u0627\u062A \u0644\u0633\u0647 \u0645\u0627\u062A\u0646\u0634\u0631\u062A\u0634 \u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0642\u0639.",previewSend:"\u062F\u064A \u0645\u0639\u0627\u064A\u0646\u0629\u060C \u0641\u0627\u0644\u0637\u0644\u0628 \u0645\u0627\u062A\u0628\u0639\u062A\u0634. \u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u0645\u0646\u0634\u0648\u0631 \u0647\u064A\u0648\u0635\u0644\u0643 \u0641\u064A \u0635\u0641\u062D\u0629 \u0627\u0644\u0637\u0644\u0628\u0627\u062A."}},Yu=i=>i&&typeof i=="object"&&!Array.isArray(i);function Jm(i,t){if(!Yu(i))return t??i;let e={};for(let n of new Set([...Object.keys(i),...Object.keys(t??{})]))e[n]=Yu(i[n])?Jm(i[n],Yu(t?.[n])?t[n]:{}):t?.[n]??i[n];return e}function Uo(i){let t=Jm(pc,i),e=(n,s)=>Array.isArray(n)&&n.length?n:s;return t.passport.items=e(t.passport.items,pc.passport.items).slice(0,10).map(n=>({icon:"bag",...n,art:{type:"none",a:"",b:"",image:"",...n.art},stamps:(n.stamps??[]).slice(0,3)})),t.destinations.all=t.destinations.items,t.destinations.items=e((t.destinations.items??[]).filter(n=>n.on!==!1&&n.city),pc.destinations.items).slice(0,14),t.steps.items=e(t.steps.items,[]),t.apply.steps=e((t.apply.steps??[]).filter(n=>n.fields?.length),pc.apply.steps),t.contact.phones=(t.contact.phones??[]).filter(Boolean),t}var Zu=i=>{let t=String(i??"").replace(/[٠-٩]/g,e=>e.charCodeAt(0)-1632).replace(/[^\d+]/g,"");return t.startsWith("+")?t.slice(1):t.startsWith("00")?t.slice(2):/^0\d{9,10}$/.test(t)?"2"+t:t},No=(i,t)=>`https://wa.me/${Zu(i)}${t?`?text=${encodeURIComponent(t)}`:""}`;var t0="essawi:content",e0=(i,t)=>new Promise(e=>setTimeout(e,i,t)),n0=i=>fetch(`${Lo}/rest/v1/${i}`,{headers:{apikey:Qm}}).then(t=>t.ok?t.json():Promise.reject(new Error("HTTP "+t.status))),i0=i=>{try{return JSON.parse(localStorage.getItem(i))}catch{return null}},Fo=new URLSearchParams(location.search).has("preview"),s0=Fo?Promise.resolve(i0("essawi:draft")):n0("site_content?select=data&id=eq.1").then(i=>i[0]?.data??null).then(i=>{if(i)try{localStorage.setItem(t0,JSON.stringify(i))}catch{}return i});s0.catch(()=>{});async function r0(){let i=Fo?null:i0(t0),t=await Promise.race([s0.catch(()=>null),e0(i?1600:4e3,null)]);if(t)return Uo(t);if(i)return Uo(i);try{return Uo(await(await fetch("content.json")).json())}catch{return Uo(null)}}var o0=()=>Promise.race([n0("reviews?select=id,name,detail,quote,media&published=eq.true&order=position.asc,created_at.desc&limit=60").catch(()=>[]),e0(9e3,[])]);var yt=i=>String(i??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),_c=(i,t)=>t.split(".").reduce((e,n)=>e?.[n],i),u0=i=>String(i??"").trim().split(/\s+/).map(t=>`<span class="w"><span>${yt(t)}</span></span>`).join(" "),gc={cap:["\u0634\u0647\u0627\u062F\u0629",'<path d="M60 14 12 34l48 20 48-20zM32 43v18c8 8 48 8 56 0V43M108 34v24M104 66l4-8 4 8z"/>'],file:["\u0648\u0631\u0642",'<path d="M26 10h46l18 18v44H26zM72 10v18h18M38 40h40M38 50h40M38 60h22"/><circle cx="82" cy="60" r="12"/><path d="m76 60 5 5 8-9"/>'],bag:["\u0634\u0646\u0637\u0629",'<path d="M36 27h48a5 5 0 0 1 5 5v32a5 5 0 0 1-5 5H36a5 5 0 0 1-5-5V32a5 5 0 0 1 5-5zM49 27V16a4 4 0 0 1 4-4h14a4 4 0 0 1 4 4v11M45 27v42M75 27v42M39 69v5M81 69v5"/>'],plane:["\u0637\u064A\u0627\u0631\u0629",'<path d="M20 72h80M24 46l9-3 13 8 26-9-24-24 10-3 34 20 14-5c6-2 11 0 12 3s-2 6-8 8L42 64l-9 1z"/>'],hotel:["\u0641\u0646\u062F\u0642",'<path d="M18 71h84M30 71V14h60v57M52 71V56h16v15M42 26h7M57 26h7M71 26h7M42 41h7M57 41h7M71 41h7"/>'],globe:["\u0643\u0648\u0643\u0628",'<circle cx="60" cy="40" r="29"/><path d="M31 40h58M36 25h48M36 55h48M60 11c10 8 15 18 15 29s-5 21-15 29c-10-8-15-18-15-29s5-21 15-29z"/>'],work:["\u0634\u063A\u0644",'<path d="M24 26h72a3 3 0 0 1 3 3v36a3 3 0 0 1-3 3H24a3 3 0 0 1-3-3V29a3 3 0 0 1 3-3zM47 26v-8a4 4 0 0 1 4-4h18a4 4 0 0 1 4 4v8M21 44h32M67 44h32M53 39h14v11H53z"/>'],card:["\u0625\u0642\u0627\u0645\u0629",'<path d="M22 16h76a4 4 0 0 1 4 4v40a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4V20a4 4 0 0 1 4-4zM30 54c2-9 22-9 24 0M66 32h24M66 42h24M66 52h14"/><circle cx="42" cy="35" r="7"/>'],shield:["\u062A\u0623\u0645\u064A\u0646",'<path d="M60 9l29 10v19c0 18-13 27-29 34-16-7-29-16-29-34V19zM47 40l9 9 18-19"/>'],camera:["\u0633\u064A\u0627\u062D\u0629",'<path d="M24 25h17l6-10h26l6 10h17a3 3 0 0 1 3 3v36a3 3 0 0 1-3 3H24a3 3 0 0 1-3-3V28a3 3 0 0 1 3-3z"/><circle cx="60" cy="45" r="13"/><circle cx="60" cy="45" r="6"/>'],bus:["\u0645\u0648\u0627\u0635\u0644\u0627\u062A",'<path d="M26 14h68a5 5 0 0 1 5 5v41H21V19a5 5 0 0 1 5-5zM21 40h78M47 14v26M73 14v26M21 51h8M91 51h8"/><circle cx="40" cy="62" r="7"/><circle cx="80" cy="62" r="7"/>'],heart:["\u0634\u0647\u0631 \u0639\u0633\u0644",'<path d="M60 68C28 48 27 31 36 21c8-9 20-5 24 5 4-10 16-14 24-5 9 10 8 27-24 47z"/>'],kaaba:["\u0639\u0645\u0631\u0629",'<path d="M60 10l31 11v38L60 71 29 59V21zM29 21l31 11 31-11M60 32v39M29 32l31 11 31-11"/>'],book:["\u0644\u063A\u0627\u062A",'<path d="M60 22c-9-7-22-9-38-8v46c16-1 29 1 38 8 9-7 22-9 38-8V14c-16-1-29 1-38 8zM60 22v46M31 27c8 0 14 1 20 4M31 38c8 0 14 1 20 4M89 27c-8 0-14 1-20 4M89 38c-8 0-14 1-20 4"/>']},Jw=i=>`<svg class="ico" viewBox="0 0 120 80" aria-hidden="true">${(gc[i]??gc.bag)[1]}</svg>`,t1=/[\u0600-\u06FF]/,e1=0,d0=(i,t,e,n,s,r="")=>{let o=t1.test(i),a=o?0:2.4,l=Math.max(1,i.length),c=Math.min(n,s/(l*(o?.46:.74+a/n)));return`<text ${o?'font-family="Amiri" font-weight="700" direction="rtl"':'font-family="Cinzel" font-weight="600" direction="ltr"'} font-size="${c.toFixed(1)}" letter-spacing="${o?0:(a*c/n).toFixed(2)}" text-anchor="middle" ${r||`x="${t}" y="${e}"`}>`},mc=(i,t,e,n,s)=>i?`${d0(i,t,e,n,s)}${yt(i)}</text>`:"",qu=(i,t,e,n,s)=>`<text font-family="Amiri" font-weight="700" text-anchor="middle" x="${t}" y="${e}" font-size="${Math.min(n,s/(Math.max(1,i.length)*.44)).toFixed(1)}">${yt(i)}</text>`;function n1({shape:i,main:t="",top:e="",bottom:n=""},s){let r=++e1,o=(h,u,d)=>s?`<path d="${s}" transform="translate(${h} ${u}) scale(${d}) translate(-207 -86)" fill="currentColor"/>`:"",a=(h,u,d)=>`<path id="arc${r}${h}" d="M${100-u} 100a${u} ${u} 0 0 ${d} ${2*u} 0" fill="none"/>`,l=(h,u,d,f)=>u?`${d0(u,0,0,d,f,"data-r")}<textPath href="#arc${r}${h}" startOffset="50%">${yt(u)}</textPath></text>`:"",c=(h,u,d)=>`<svg viewBox="0 0 ${h}" aria-hidden="true"><g fill="none" stroke="currentColor">${u}<g fill="currentColor" stroke="none">${d}</g></g></svg>`;return i==="rect"?c("220 130",`<path d="M16 4h188l12 12v98l-12 12H16L4 114V16z" stroke-width="5"/>${e?'<path d="M14 40h192" stroke-width="2.5"/>':""}${n?'<path d="M14 101h192" stroke-width="2"/>':""}`,mc(e,110,29,17,184)+qu(t,110,e?n?86:94:n?74:82,n&&e?42:50,186)+mc(n,110,118,12,184)):i==="oval"?c("230 150",'<ellipse cx="115" cy="75" rx="111" ry="71" stroke-width="5"/><ellipse cx="115" cy="75" rx="101" ry="61" stroke-width="2"/>',qu(t,86,94,52,112)+o(162,70,.95)+mc(e,115,42,13,120)+mc(n,115,118,13,120)):c("200 200",`<defs>${a(1,76,1)}${a(2,85,0)}</defs><circle cx="100" cy="100" r="96" stroke-width="5"/><circle cx="100" cy="100" r="67" stroke-width="2.5"/><path d="M62 134h76" stroke-width="2.5"/>`,l(1,e,16.5,205)+l(2,n,13.5,215)+qu(t,100,116,44,118)+o(100,60,.52))}var a0={teal:"#255A5E",brown:"#7B3F22",gold:"#8F6612",navy:"#2F4A6B"},l0={wide:{plain:[[[2.6,7,13.2]],[[1.3,2.4,10.6],[6.9,13.8,10.4]],[[1,1.6,9.4],[8.4,8.8,9.2],[2,16,9.8]]],art:[[[3.6,13.6,12]],[[1,13.2,9.4],[8.4,16.4,9.2]],[[.8,12.8,8.2],[9.4,13.4,8],[4.8,19.2,7.6]]]},tall:{plain:[[[5.4,.5,11]],[[1.4,1.4,9.8],[11.2,3.4,9.4]],[[.8,1.2,7.8],[7.2,5.4,7.6],[13.8,1.4,7.6]]],art:[[[1.2,3.4,9.6]],[[.5,.8,7.4],[1.6,7.6,7.4]],[[.3,.4,6.2],[2.2,5,6.2],[.4,9.6,6.2]]]}},i1={circle:1,rect:130/220,oval:150/230},s1=[-13,9,-7],r1=i=>`<img src="${yt(i)}" alt="" loading="lazy" decoding="async">`;function o1(i,t){return i.type==="visa"?`<div class="visa"><span class="visa-en">${yt(i.a)}</span><span class="ph"></span><span class="ln"></span><span class="ln"></span><span class="ln s"></span><span class="mrz">${yt(i.b)}</span></div>`:i.type==="ticket"?`<div class="stub" style="--fit:${Math.min(1,12/Math.max(1,`${i.a}${i.b}`.length)).toFixed(2)}"><b>${yt(i.a)}</b><svg viewBox="0 0 60 20" aria-hidden="true"><path d="M58 10H8M14 4 6 10l8 6"/></svg><b>${yt(i.b)}</b><i></i></div>`:i.type==="image"&&i.image?`<div class="snap">${r1(t(i.image))}</div>`:""}function c0(i,t,e,n){let s=o1(i.art,n),r=s?"art":"plain",o=Math.max(1,i.stamps.length),a=i.stamps.map((l,c)=>{let h=l0.wide[r][o-1][c],u=l0.tall[r][o-1][c],d=i1[l.shape]??1,f=p=>(1-d)*p[2]*.4;return`<div class="stamp" data-stamp style="--l:${h[0]}em;--t:${(h[1]+f(h)).toFixed(2)}em;--w:${h[2]}em;--ml:${u[0]}em;--mt:${(u[1]+f(u)).toFixed(2)}em;--mw:${u[2]}em;--r:${s1[c]}deg;color:${a0[l.color]??a0.teal}">${n1(l,e)}</div>`}).join("");return`<div class="stamp-area">${s}${a}</div><span class="no">${t}</span>`}var h0=(i,t)=>`<div class="copy">${Jw(i.icon)}<h3>${yt(i.title)}</h3><p>${yt(i.text)}</p></div><span class="no">${t}</span>`;function f0(i,{plane:t,media:e,logo:n}){let s=i.passport.items,r=s.length,o=`<div class="page base left" data-page="${r-1}">${c0(s[r-1],r*2,t,e)}</div>`;for(let a=r-1;a>0;a--)o+=`<div class="leaf" data-leaf="${a}"><div class="page left front" data-page="${a-1}">${c0(s[a-1],a*2,t,e)}</div><div class="page right back">${h0(s[a],a*2+1)}</div></div>`;return o+`<div class="leaf cover" data-leaf="0"><div class="page left front leather">${n}<span class="pp">${yt(i.passport.cover)}</span></div><div class="page right back">${h0(s[0],1)}</div></div>`}var vc={gold:["\u062F\u0647\u0628\u064A",[1,.985,.95]],peach:["\u062E\u0648\u062E\u064A",[1,.97,.94]],rose:["\u0648\u0631\u062F\u064A",[1,.962,.955]],blue:["\u0623\u0632\u0631\u0642",[.955,.985,1]],sage:["\u0623\u062E\u0636\u0631 \u0647\u0627\u062F\u064A",[.985,.995,.965]]},p0=i=>'<i class="s0"></i>'+i.destinations.items.map(t=>`<i class="sky-${t.sky in vc?t.sky:"gold"}"></i>`).join(""),m0=i=>i.destinations.items.map(t=>`<span>${yt(t.city)}</span>`).join(""),g0=i=>i.destinations.items.map(t=>`<article class="tag"><p class="code" aria-hidden="true"><b>${yt(t.code)}</b><i></i></p><h3>${yt(t.city)}</h3><p class="land">${yt(t.country)}</p><p class="say">${yt(t.text)}</p></article>`).join(""),_0=i=>'<li class="fill" aria-hidden="true"></li>'+i.destinations.items.map((t,e)=>`<li><button type="button" data-stop="${e}"><span>${yt(t.city)}</span></button></li>`).join(""),ju=(i,t)=>`<div class="flap ${i}" data-w="${yt(t)}" aria-hidden="true">${["a","b","c","d"].map(e=>`<i class="${e}"><s>${yt(t)}</s></i>`).join("")}</div>`,v0=(i,t)=>i.steps.items.map((e,n)=>`<div class="brow">${ju("num",n+1)}<h3 class="sr">${yt(e.title)}</h3>${ju("name"+(e.title.length>13?" long":""),t?e.title:" ")}<p>${yt(e.text)}</p>${ju("st"+(e.status.length>11?" long":"")+(t?" done":""),t?e.status:i.steps.wait)}</div>`).join(""),x0=(i,t)=>i.contact.phones.map(e=>`<a href="tel:+${yt(t(e))}"><bdi>${yt(e)}</bdi></a>`).join(""),a1={facebook:["\u0641\u064A\u0633\u0628\u0648\u0643","M14 8h3V4h-3c-3 0-5 2-5 5v2H6v4h3v9h4v-9h3l1-4h-4V9c0-.6.4-1 1-1z"],instagram:["\u0625\u0646\u0633\u062A\u062C\u0631\u0627\u0645","M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3zm4 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm4.8-3.3a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"],tiktok:["\u062A\u064A\u0643 \u062A\u0648\u0643","M13 3h3c.2 2.2 1.6 3.8 4 4v3c-1.500 0-2.900-.5-4-1.300V15a6 6 0 1 1-6-6h.8v3.200A2.800 2.800 0 1 0 13 15z"],youtube:["\u064A\u0648\u062A\u064A\u0648\u0628","M21.600 7.200a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 0 0 2.400 7.200C2 8.800 2 12 2 12s0 3.200.4 4.800c.2.900.9 1.600 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800zM10 15V9l5.200 3z"]},y0=i=>Object.entries(a1).filter(([t])=>/^https?:\/\//.test(i.contact[t]??"")).map(([t,[e,n]])=>`<a href="${yt(i.contact[t])}" target="_blank" rel="noopener" aria-label="${e}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${n}"/></svg></a>`).join("");var Qu=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Ku=(i,t,e)=>i+(t-i)*e,xc=(i,t,e)=>{let n=Qu((e-i)/(t-i));return n*n*(3-2*n)};function S0(i,{calm:t,plane:e}){let n=p=>document.querySelector(p),s=n(".passport"),r=n(".services-text"),o=i.passport.items.length;n(".services").style.setProperty("--n",o),s.innerHTML=f0(i,{plane:e,media:Mi,logo:n("#cover-logo").innerHTML});let a=Array.from({length:o},(p,_)=>s.querySelector(`[data-leaf="${_}"]`)),l=a.map((p,_)=>[...s.querySelectorAll(`[data-page="${_}"] [data-stamp]`)]),c=.87/o,h=Math.min(.16,c*.52),u=a.map((p,_)=>[.1+_*c,.1+_*c+h]),d=l.flatMap((p,_)=>p.map((m,g)=>({node:m,at:u[_][1]+.022+g*Math.min(.05,c*.14),on:!1}))),f=()=>{t||s.parentElement.animate([{transform:"none"},{transform:"translate3d(0,9px,0) rotate(.5deg)",offset:.22},{transform:"translate3d(0,-3px,0) rotate(-.25deg)",offset:.55},{transform:"none"}],{duration:300,delay:215,easing:"ease-out"})};return{n:o,at:p=>Qu(u[Qu(p,0,o-1)][1]+.06+.1*c),update(p,_,m){if(_<-1.1||p>1.4)return;let g=xc(-.85,.12,_),x=xc(...u[0],p),S=t?A=>Math.round(A):A=>A,M=(1-S(x))*25,w=1-x,y=Ku(52,Ku(6,12,x),g),v=Ku(-26,w*-7,g),b=w*14*g;s.style.transform=`translate3d(${m?0:M}%,${(m?-M:0)+(1-g)*45}%,0) rotateX(${y}deg) rotateY(${m?0:-b}deg) rotateZ(${m?v*.4:v}deg)`,a.forEach((A,U)=>{let B=180*S(xc(...u[U],p));A.style.transform=`rotate${m?"X":"Y"}(${B}deg) translateZ(${(o-U)*.8}px)`});for(let A of d){let U=p>A.at;U!==A.on&&(A.on=U,A.node.classList.toggle("hit",U),U&&f())}let C=xc(-.45,.05,_);r.style.opacity=C,r.style.transform=`translate3d(0,${(1-C)*50}px,0)`}}}var M0=i=>new Promise(t=>setTimeout(t,i));async function w0(i,t,e){let[n,s,r,o]=i.children,a=i.dataset.w;i.dataset.w=t,n.firstChild.textContent=t,r.firstChild.textContent=a,o.firstChild.textContent=t,await r.animate([{transform:"rotateX(0)"},{transform:"rotateX(-90deg)"}],{duration:e,easing:"ease-in",fill:"none"}).finished,r.style.visibility="hidden",await o.animate([{transform:"rotateX(90deg)"},{transform:"rotateX(0)"}],{duration:e,easing:"ease-out"}).finished,s.firstChild.textContent=t,r.firstChild.textContent=t,r.style.visibility=""}function b0(i,{calm:t}){let e=document.querySelector(".board"),n=[...i.destinations.items.map(o=>o.city).filter(o=>o.length<9),"\u0635\u0639\u0648\u062F","\u0628\u0648\u0627\u0628\u0629","\u0648\u0635\u0648\u0644"],s=async(o,a,l,c)=>{for(let h=0;h<l;h++)await w0(o,n[(c+h*3)%n.length],62+h*9);await w0(o,a,130)};if(e.innerHTML=v0(i,t),t)return;let r=new IntersectionObserver(o=>o.forEach(async a=>{if(!a.isIntersecting)return;r.unobserve(a.target);let l=[...e.children].indexOf(a.target),c=i.steps.items[l],h=a.target.querySelector(".st");await M0(l%4*170),await s(a.target.querySelector(".name"),c.title,5,l*2),await M0(420),await s(h,c.status,2,l+3),h.classList.add("done")}),{threshold:.6,rootMargin:"0px 0px -12% 0px"});[...e.children].forEach(o=>r.observe(o))}var T0=i=>/^[\w-]{11}$/.test(i)?i:"",l1=i=>i.type==="youtube"?`https://i.ytimg.com/vi/${T0(i.id)}/hqdefault.jpg`:i.type==="video"?i.poster?Mi(i.poster):"":Mi(i.path),Ju=i=>i.type!=="image";function c1(i,t){let e=(i.media??[])[0],n=(i.media??[]).length,s=(i.quote??"").trim(),r=s?s.length<70?" big":s.length<230?"":" small":"",o=e?l1(e):"",a=e?`<button type="button" class="pic${Ju(e)?" film":""}" aria-label="${yt(Ju(e)?t.play:t.more)}: ${yt(i.name)}">${o?`<img src="${yt(o)}" alt="" loading="lazy" decoding="async" draggable="false">`:""}${Ju(e)?'<i class="play"><svg viewBox="0 0 24 24"><path d="M8 5.500v13l11-6.500z"/></svg></i>':""}${n>1?`<b class="many"><bdi>${n}</bdi></b>`:""}</button>`:"";return`<article class="post${e?"":" letter"}" role="listitem"><div class="sheet">${a}<div class="note"><div class="franked" aria-hidden="true"><svg class="wave" viewBox="0 0 120 40"><path d="M0 6c15-8 25 8 40 0s25 8 40 0 25 8 40 0M0 16c15-8 25 8 40 0s25 8 40 0 25 8 40 0M0 26c15-8 25 8 40 0s25 8 40 0 25 8 40 0M0 36c15-8 25 8 40 0s25 8 40 0 25 8 40 0"/></svg><span class="postage"><svg viewBox="0 0 120 80">${gc.plane[1]}</svg></span></div>
    ${s?`<blockquote class="q${r}">${yt(s)}</blockquote>`:""}<footer><b>${yt(i.name)}</b>${i.detail?`<span>${yt(i.detail)}</span>`:""}</footer></div></div></article>`}function E0(i,t,{calm:e,pause:n=()=>{},resume:s=()=>{}}){let r=P=>document.querySelector(P),o=r("#reviews"),a=r(".rail"),l=t.reviews;if(!i.length)return!1;a.innerHTML=i.map(P=>c1(P,l)).join(""),o.hidden=!1,document.querySelectorAll('a[href="#reviews"]').forEach(P=>{P.hidden=!1});let c=[...a.children],h=r(".rail-nav");h.hidden=c.length<2;let u=P=>P.offsetLeft+P.offsetWidth/2-a.scrollLeft-a.clientWidth/2,d=()=>c.reduce((P,L,z)=>Math.abs(u(L))<Math.abs(u(c[P]))?z:P,0),f=P=>a.scrollBy({left:u(c[Math.max(0,Math.min(c.length-1,P))]),behavior:e?"auto":"smooth"}),[p,_]=[r(".go.prev"),r(".go.next")];p.onclick=()=>f(d()-1),_.onclick=()=>f(d()+1);let m=0,g=()=>{m=0;let P=d();if(p.disabled=P===0,_.disabled=P===c.length-1,e)return;let L=c[0].offsetWidth;for(let z of c){let F=Math.max(-1.6,Math.min(1.6,u(z)/L));z.firstElementChild.style.transform=`perspective(1600px) translate3d(0,${Math.abs(F)*1.6}rem,0) rotateY(${-F*13}deg) rotateZ(${F*2.2}deg) scale(${1-Math.abs(F)*.07})`}},x=()=>{m||=requestAnimationFrame(g)};a.addEventListener("scroll",x,{passive:!0}),addEventListener("resize",x),g(),a.addEventListener("wheel",P=>{Math.abs(P.deltaX)>Math.abs(P.deltaY)&&P.stopPropagation()},{passive:!0}),a.addEventListener("keydown",P=>{if(P.target!==a)return;let L=P.key==="ArrowLeft"?1:P.key==="ArrowRight"?-1:0;L&&(P.preventDefault(),f(d()+L))});let S=null,M=0,w;if(a.addEventListener("pointerdown",P=>{P.pointerType!=="mouse"||P.button||(S={x:P.clientX,left:a.scrollLeft,t:performance.now(),at:d()},M=0,clearTimeout(w))}),addEventListener("pointermove",P=>{if(!S)return;let L=P.clientX-S.x;M=Math.max(M,Math.abs(L)),M>5&&(a.classList.add("held"),a.scrollLeft=S.left-L)}),addEventListener("pointerup",P=>{if(!S)return;let L=P.clientX-S.x,z=performance.now()-S.t<350,F=S.at;if(S=null,setTimeout(()=>{M=0},60),M<=5)return;let Z=d();Z===F&&z&&Math.abs(L)>40&&(Z+=L>0?1:-1),f(Z),clearTimeout(w),w=setTimeout(()=>a.classList.remove("held"),e?0:700)}),!e){c.forEach(L=>{L.style.opacity=0});let P=new IntersectionObserver(L=>{if(!L.some(F=>F.isIntersecting))return;P.disconnect();let z=d();c.forEach((F,Z)=>{let $=Math.min(3,Math.abs(Z-z));F.style.opacity="",$<3&&F.animate([{opacity:0,translate:"-38vw 6rem",rotate:"-14deg"},{opacity:1,offset:.4},{opacity:1,translate:"0 0",rotate:"0deg"}],{duration:1100,delay:$*130,easing:"cubic-bezier(.16,1,.3,1)",fill:"backwards"})})},{threshold:.25});P.observe(a)}let y=r(".viewer"),v=r(".shot"),b=r(".dots"),C=[],A=0,U=P=>{A=(P+C.length)%C.length;let L=C[A];v.innerHTML=L.type==="youtube"?`<iframe src="https://www.youtube-nocookie.com/embed/${T0(L.id)}?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen title="${yt(l.play)}"></iframe>`:L.type==="video"?`<video src="${yt(Mi(L.path))}" ${L.poster?`poster="${yt(Mi(L.poster))}"`:""} controls autoplay playsinline></video>`:`<img src="${yt(Mi(L.path))}" alt="">`,b.innerHTML=C.length>1?C.map((z,F)=>`<button type="button" data-k="${F}" aria-label="${F+1}" ${F===A?'aria-current="true"':""}></button>`).join(""):""},B=P=>{C=i[P].media,U(0),y.showModal(),n()},I=()=>{y.open&&y.close()};return a.addEventListener("click",P=>{if(M>5)return;let L=P.target.closest(".pic");if(!L)return;let z=c.indexOf(L.closest(".post"));Math.abs(u(c[z]))>c[z].offsetWidth*.5?f(z):B(z)}),y.addEventListener("click",P=>{let L=P.target.closest("[data-k]");L?U(+L.dataset.k):(P.target===y||P.target.closest(".shut")||P.target===v)&&I()}),y.addEventListener("keydown",P=>{C.length>1&&P.target.tagName!=="VIDEO"&&(P.key==="ArrowLeft"&&U(A+1),P.key==="ArrowRight"&&U(A-1))}),y.addEventListener("close",()=>{v.innerHTML="",s()}),!0}var td={"image/jpeg":"jpg","image/png":"png","image/webp":"webp","image/heic":"heic","application/pdf":"pdf","application/msword":"doc","application/vnd.openxmlformats-officedocument.wordprocessingml.document":"docx"},yc=i=>String(i??"").replace(/[٠-٩]/g,t=>t.charCodeAt(0)-1632).replace(/[۰-۹]/g,t=>t.charCodeAt(0)-1776),A0=i=>(i?.steps??[]).flatMap(t=>t.fields??[]);function ps(i,t,e,n=0){let s=i.showIf;if(!s?.field||!s.is?.length||n>8)return!0;let r=e.find(a=>a.id===s.field);if(!r)return!0;if(!ps(r,t,e,n+1))return!1;let o=t[s.field];return s.is.some(a=>Array.isArray(o)?o.includes(a):o===a)}var ed=i=>[i?.yes||"\u0623\u064A\u0648\u0647",i?.no||"\u0644\u0623"];function R0(i,t,e){let n=i.type==="yesno"?ed(e):i.options??[];if(i.type==="multi"){let r=(Array.isArray(t)?t:[]).filter((o,a,l)=>n.includes(o)&&l.indexOf(o)===a);return!r.length&&i.required?{error:"choose"}:{value:r}}if(["choice","select","yesno"].includes(i.type)){let r=typeof t=="string"&&n.includes(t)?t:"";return!r&&i.required?{error:"choose"}:{value:r}}let s=typeof t=="string"||typeof t=="number"?String(t).trim():"";return s?i.type==="phone"?(s=yc(s).replace(/[^\d+]/g,""),/^\+?\d{8,15}$/.test(s)?{value:s}:{error:"phone"}):i.type==="email"?s.length<=160&&/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)?{value:s}:{error:"email"}:i.type==="number"?(s=yc(s),/^-?\d{1,12}([.,]\d{1,4})?$/.test(s)?{value:s}:{error:"number"}):i.type==="date"?/^\d{4}-\d{2}-\d{2}$/.test(s)&&!Number.isNaN(Date.parse(s))?{value:s}:{error:"required"}:{value:s.slice(0,i.type==="area"?2e3:200)}:i.required?{error:i.type==="file"?"file":"required"}:{value:""}}var nd="essawi:form",f1="M12 2c.900 0 1.500 1 1.500 2.300V9.200l7.500 4.700v2l-7.500-2.400v4.700l2.100 1.600v1.500L12 20.300l-3.600 1v-1.500l2.100-1.600v-4.700L3 15.900v-2l7.500-4.700V4.300C10.500 3 11.100 2 12 2z",Hi={input:(i,t,e)=>`<input id="${t}" name="${yt(i.id)}" ${e} maxlength="200" placeholder="${yt(i.placeholder)}">`,text:(i,t)=>Hi.input(i,t,`type="text" ${i.role==="name"?'autocomplete="name"':""}`),phone:(i,t)=>Hi.input(i,t,'type="tel" inputmode="tel" autocomplete="tel" dir="ltr" class="ltr"'),email:(i,t)=>Hi.input(i,t,'type="email" inputmode="email" autocomplete="email" dir="ltr" class="ltr"'),number:(i,t)=>Hi.input(i,t,'type="text" inputmode="numeric" class="short"'),date:(i,t)=>`<input id="${t}" name="${yt(i.id)}" type="date" class="short">`,area:(i,t)=>`<textarea id="${t}" name="${yt(i.id)}" rows="3" maxlength="2000" placeholder="${yt(i.placeholder)}"></textarea>`,chips:(i,t,e)=>`<div class="opts">${e.map(n=>`<label><input type="${t}" name="${yt(i.id)}" value="${yt(n)}"><span>${yt(n)}</span></label>`).join("")}</div>`,choice:i=>Hi.chips(i,"radio",i.options??[]),multi:i=>Hi.chips(i,"checkbox",i.options??[]),yesno:(i,t,e)=>Hi.chips(i,"radio",ed(e)),select:(i,t,e)=>`<div class="pick"><select id="${t}" name="${yt(i.id)}"><option value="">${yt(e.pick)}</option>${(i.options??[]).map(n=>`<option>${yt(n)}</option>`).join("")}</select></div>`,file:(i,t,e)=>`<div class="files"><ul></ul><label class="add"><input id="${t}" name="${yt(i.id)}" type="file" multiple accept="${Object.keys(td).join()}"><span>${yt(e.addFile)}</span></label><small>${yt(e.fileNote)}</small></div>`},Sc=new Set(["choice","multi","yesno"]);function p1(i,t){let e=`q-${yt(i.id)}`,n=i.required?"":` <em>${yt(t.optional)}</em>`,s=i.help?`<small class="help" id="${e}-h">${yt(i.help)}</small>`:"",r=(Hi[i.type]??Hi.text)(i,e,t),o=`${Sc.has(i.type)?`<legend>${yt(i.label)}${n}</legend>`:`<label for="${e}">${yt(i.label)}${n}</label>`}${s}${r}<p class="err" id="${e}-e" role="alert"></p>`;return Sc.has(i.type)?`<fieldset class="q" data-q="${yt(i.id)}">${o}</fieldset>`:`<div class="q${i.type==="number"||i.type==="date"?" half":""}" data-q="${yt(i.id)}">${o}</div>`}async function m1(i){if(!/^image\/(jpeg|png|webp)$/.test(i.type)||i.size<15e5)return i;try{let t=await createImageBitmap(i),e=Math.min(1,2200/Math.max(t.width,t.height)),n=document.createElement("canvas");n.width=t.width*e,n.height=t.height*e,n.getContext("2d").drawImage(t,0,0,n.width,n.height);let s=await new Promise(r=>n.toBlob(r,"image/jpeg",.86));return s&&s.size<i.size?new File([s],i.name.replace(/\.\w+$/,".jpg"),{type:"image/jpeg"}):i}catch{return i}}function C0(i,{calm:t,preview:e=!1,onResize:n=()=>{}}){let s=(k,V=document)=>V.querySelector(k),r=i.apply,o=s(".form"),a=r.steps,l=A0(r),c=new Map,h=k=>l.find(V=>V.role===k),u={},d=0,f=!1,p=null;try{let k=JSON.parse(sessionStorage.getItem(nd));k?.answers&&(u=k.answers)}catch{}let _=()=>{try{sessionStorage.setItem(nd,JSON.stringify({answers:u}))}catch{}};o.innerHTML=`${a.length>1?`<ol class="legs"><li class="fill" aria-hidden="true"></li><li class="craft" aria-hidden="true"><svg viewBox="-4 -4 32 32"><path d="${f1}"/></svg></li>${a.map((k,V)=>`<li><button type="button" data-leg="${V}"><span>${yt(k.title)}</span></button></li>`).join("")}</ol>`:""}
    <div class="panes">${a.map((k,V)=>`<section class="pane" data-pane="${V}" aria-label="${yt(k.title)}" ${V?"hidden":""}>${k.fields.map(et=>p1(et,r)).join("")}</section>`).join("")}</div>
    <input class="hp" name="site" tabindex="-1" autocomplete="off" aria-hidden="true"><div class="fail" role="alert"></div>
    <div class="acts"><button type="submit" class="btn next"></button><button type="button" class="btn ghost back">${yt(r.back)}</button></div><p class="privacy">${yt(r.privacy)}</p>`;let m=[...o.querySelectorAll(".pane")],g=[...o.querySelectorAll("[data-leg]")],x=s(".next",o),S=s(".back",o),M=s(".fail",o),w=k=>o.querySelector(`[data-q="${CSS.escape(k)}"]`),y=k=>[...w(k.id).querySelectorAll("input,select,textarea")];for(let k of l){let V=u[k.id];if(!(V===void 0||k.type==="file"))for(let et of y(k))et.type==="radio"||et.type==="checkbox"?et.checked=Array.isArray(V)?V.includes(et.value):V===et.value:et.value=V}let v=()=>{u={};for(let k of l){if(k.type==="file")continue;let V=y(k);u[k.id]=k.type==="multi"?V.filter(et=>et.checked).map(et=>et.value):Sc.has(k.type)?V.find(et=>et.checked)?.value??"":V[0].value}return u},b=k=>a[k].fields.filter(V=>ps(V,u,l)),C=()=>a.map((k,V)=>V).filter(k=>b(k).length),A=s(".ticket"),U=s(".t-stub"),B=s(".t-main"),I=r.ticket,P=k=>{let V=7;for(let St of k)V=V*31+St.charCodeAt(0)>>>0;let et="";for(let St=0;St<38;St++)V=V*1103515245+12345>>>0,et+=`<i style="flex-grow:${1+(V>>>16)%4};opacity:${(V>>>20)%3?1:0}"></i>`;s(".bars").innerHTML=et},L=(k,V,et=!0)=>{let St=s(k);St.textContent!==V&&(St.textContent=V,et&&!t&&St.animate([{transform:"translateY(.35em)",opacity:0},{transform:"none",opacity:1}],{duration:320,easing:"cubic-bezier(.22,1,.36,1)"}))},z=()=>{let k=vt=>{let Ct=h(vt);return Ct&&ps(Ct,u,l)?[].concat(u[Ct.id]??"").join("\u060C "):""},V=k("name").trim(),et=k("to"),St=k("service");L("#t-name",V||I.nameEmpty,!1),L("#t-name2",V||I.nameEmpty,!1),L("#t-to",et||I.toEmpty),L("#t-en",h("to")?.en?.[et]??""),L("#t-svc",St||I.kindEmpty),L("#t-l2",p?r.done.ref:I.to,!1),L("#t-to2",p??(et||I.toEmpty)),s("#t-to2").classList.toggle("ref",!!p),s("#t-to").classList.toggle("long",(et||I.toEmpty).length>6),P((p??"")+V+et+St)},F=()=>{let k=C(),V=k.indexOf(d),et=V===k.length-1;x.textContent=et?r.submit:r.next,S.hidden=V<=0,g.forEach((vt,Ct)=>{vt.parentElement.hidden=!k.includes(Ct),Ct===d?vt.setAttribute("aria-current","step"):vt.removeAttribute("aria-current"),vt.classList.toggle("past",k.indexOf(Ct)<V),vt.disabled=k.indexOf(Ct)>V});let St=k.length>1?V/(k.length-1):1;o.style.setProperty("--k",St)},Z=()=>{v();for(let k of l)w(k.id).hidden=!ps(k,u,l);z(),F(),_()},$=(k,V)=>{let et=w(k.id),St=s(".err",et),vt=y(k)[0];St.textContent=V?r.errors[V]??r.errors.required:"",et.classList.toggle("bad",!!V);for(let Ct of y(k))V?(Ct.setAttribute("aria-invalid","true"),Ct.setAttribute("aria-describedby",St.id)):(Ct.removeAttribute("aria-invalid"),k.help&&!Sc.has(k.type)?Ct.setAttribute("aria-describedby",`q-${k.id}-h`):Ct.removeAttribute("aria-describedby"));return vt},tt=k=>k.type==="file"?k.required&&!c.get(k.id)?.length?"file":"":R0(k,u[k.id],r).error??"",ft=k=>{let V=null;for(let et of b(k)){let St=tt(et),vt=$(et,St);St&&(V??=vt)}return V?.focus({preventScroll:!1}),!V},mt=k=>{if(k===d)return;let V=m[d],et=m[k],St=k>d?1:-1;d=k,V.hidden=!0,et.hidden=!1,F(),M.innerHTML="",t||et.animate([{opacity:0,transform:`translate3d(${St*-2.6}rem,0,0)`},{opacity:1,transform:"none"}],{duration:480,easing:"cubic-bezier(.16,1,.3,1)"}),n(),s(".desk").getBoundingClientRect().top<-40&&s(".desk").scrollIntoView({block:"start",behavior:t?"auto":"smooth"}),y(b(k)[0])[0]?.focus({preventScroll:!0})},Vt=()=>l.filter(k=>k.type!=="file"&&ps(k,u,l)&&u[k.id]?.length).map(k=>`${k.label}: ${[].concat(u[k.id]).join("\u060C ")}`).join(`
`),q=k=>{M.innerHTML=`<p>${yt(r.errors[k])}</p><a href="${yt(No(i.contact.whatsapp,Vt()))}" target="_blank" rel="noopener">${yt(r.errors.byWhatsapp)}</a>`,n()};async function ot(){if(f)return;if(e){M.innerHTML=`<p>${yt(i.misc.previewSend)}</p>`;return}f=!0,x.disabled=!0,x.textContent=r.sending,o.setAttribute("aria-busy","true"),M.innerHTML="";let k=null,V=null;try{let et=new FormData;et.append("payload",JSON.stringify({answers:u,site:s(".hp",o).value}));for(let St of l)if(St.type==="file"&&ps(St,u,l))for(let vt of c.get(St.id)??[])et.append(`file_${St.id}`,vt,vt.name);k=await fetch(`${Lo}/functions/v1/apply`,{method:"POST",body:et,signal:AbortSignal.timeout?.(9e4)}),V=await k.json()}catch(et){console.warn("send",et)}if(f=!1,x.disabled=!1,o.removeAttribute("aria-busy"),F(),k?.ok&&V?.ref)return wt(V.ref);if(V?.error==="invalid"&&V.fields){let et=l.find(St=>V.fields[St.id]);if(et){mt(a.findIndex(St=>St.fields.includes(et)));for(let St of l)V.fields[St.id]&&$(St,V.fields[St.id]);return}}q(["slow","big"].includes(V?.error)?V.error:"offline")}function wt(k){p=k;let V=String(u[h("name")?.id]??"").trim(),et=r.done.message.replaceAll("{\u0627\u0644\u0627\u0633\u0645}",V).replaceAll("{\u0627\u0644\u0631\u0642\u0645}",k);try{sessionStorage.removeItem(nd)}catch{}let St=document.createElement("div");if(St.className="sent-card",St.innerHTML=`<h3 tabindex="-1">${yt(r.done.title)}</h3><p>${yt(r.done.text)}</p><p class="ref"><span>${yt(r.done.ref)}</span><bdi>${yt(k)}</bdi></p><div class="acts"><a class="btn" href="${yt(No(i.contact.whatsapp,et))}" target="_blank" rel="noopener">${yt(r.done.whatsapp)}</a><button type="button" class="btn ghost">${yt(r.done.again)}</button></div>`,o.hidden=!0,o.after(St),s(".desk").classList.add("sent"),n(),s("h3",St).focus({preventScroll:!0}),St.getBoundingClientRect().top<80&&s(".desk").scrollIntoView({block:"start",behavior:t?"auto":"smooth"}),s("button",St).onclick=()=>{St.remove(),s(".desk").classList.remove("sent"),p=null,c.clear(),o.reset(),o.querySelectorAll(".files ul").forEach(Ct=>{Ct.innerHTML=""}),o.hidden=!1,m.forEach((Ct,Wt)=>{Ct.hidden=Wt>0}),d=0,Z(),n()},t)return z();B.animate([{transform:"none"},{transform:"translate3d(1.2em,-.5em,0) rotate(1.2deg)"}],{duration:520,easing:"cubic-bezier(.22,1,.36,1)",fill:"forwards"}),U.animate([{transform:"none",opacity:1},{transform:"rotate(-5deg)",opacity:1,offset:.24,easing:"cubic-bezier(.5,0,.9,.5)"},{transform:"translate3d(-4em,34em,0) rotate(-32deg)",opacity:0}],{duration:1150,easing:"cubic-bezier(.22,1,.36,1)",fill:"forwards"}).finished.then(()=>{z();for(let Ct of[B,U]){let Wt=Ct.getAnimations();Ct.animate([{transform:"translate3d(0,-1.6em,0)",opacity:Ct===U?0:1},{transform:"none",opacity:1}],{duration:700,easing:"cubic-bezier(.22,1,.36,1)"}),Wt.forEach(It=>It.cancel())}})}if(o.addEventListener("input",k=>{let V=l.find(et=>et.id===k.target.name);V?.type==="number"&&/[٠-٩]/.test(k.target.value)&&(k.target.value=yc(k.target.value)),Z(),V&&w(V.id).classList.contains("bad")&&$(V,tt(V)),k.target.tagName==="TEXTAREA"&&(k.target.style.height="auto",k.target.style.height=Math.min(420,k.target.scrollHeight+2)+"px")}),o.addEventListener("change",async k=>{if(k.target.type!=="file")return;let V=l.find(Wt=>Wt.id===k.target.name),et=s("ul",w(V.id)),St=c.get(V.id)??[],vt="";c.set(V.id,St);for(let Wt of[...k.target.files]){let It=await m1(Wt),be=l.filter(Jt=>Jt.type==="file"&&ps(Jt,u,l)).flatMap(Jt=>c.get(Jt.id)??[]).reduce((Jt,dn)=>Jt+dn.size,0);!(It.type in td)||It.size>10485760||St.length>=4?vt||="file":be+It.size>20971520?vt="big":St.push(It)}k.target.value="";let Ct=()=>{et.innerHTML=St.map((Wt,It)=>`<li><span>${yt(Wt.name)}</span><button type="button" data-drop="${It}" aria-label="\u0634\u064A\u0644 ${yt(Wt.name)}">\xD7</button></li>`).join(""),n()};et.onclick=Wt=>{let It=Wt.target.closest("[data-drop]");It&&(St.splice(+It.dataset.drop,1),Ct())},Ct(),$(V,vt)}),o.addEventListener("submit",k=>{if(k.preventDefault(),v(),!ft(d))return;let V=C(),et=V.indexOf(d);et<V.length-1?mt(V[et+1]):ot()}),o.addEventListener("keydown",k=>{k.key==="Enter"&&k.target.tagName==="INPUT"&&["radio","checkbox","file"].includes(k.target.type)&&k.preventDefault()}),S.onclick=()=>{let k=C(),V=k.indexOf(d);V>0&&mt(k[V-1])},g.forEach((k,V)=>k.addEventListener("click",()=>{V<d&&mt(V)})),Z(),requestAnimationFrame(()=>o.classList.add("ready")),!t&&matchMedia("(hover: hover)").matches){let k=s(".ticket-space"),V=0,et=0,St=0,vt=0,Ct=0,Wt=()=>{St+=(V-St)*.1,vt+=(et-vt)*.1,A.style.transform=`rotateY(${St*13}deg) rotateX(${-vt*11}deg)`,Ct=Math.abs(V-St)+Math.abs(et-vt)>.002?requestAnimationFrame(Wt):0},It=()=>{Ct||=requestAnimationFrame(Wt)};k.addEventListener("pointermove",be=>{let Jt=k.getBoundingClientRect();V=(be.clientX-Jt.left)/Jt.width-.5,et=(be.clientY-Jt.top)/Jt.height-.5,It()}),k.addEventListener("pointerleave",()=>{V=et=0,It()})}}var Bt=(i,t=document)=>t.querySelector(i),bi=(i,t=document)=>[...t.querySelectorAll(i)],Mn=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Hs=(i,t,e)=>i+(t-i)*e,ee=(i,t,e)=>{let n=Mn((e-i)/(t-i));return n*n*(3-2*n)},Xn=matchMedia("(prefers-reduced-motion: reduce)").matches,L0=bi(".intro-logo path").map(i=>i.getAttribute("d")),g1,Un,rd,Dt,Ce=null,Rc,wc,od;function _1(i){g1=i,Un=i.destinations.items.length,rd=i.destinations.items.map(e=>(vc[e.sky]??vc.gold)[1]),document.title=i.meta.title,Bt("meta[name=description]").content=i.meta.description;for(let e of bi("[data-t]")){let n=_c(i,e.dataset.t)??"";e.textContent!==n&&(e.textContent=n)}for(let e of bi("[data-w]"))e.innerHTML=u0(_c(i,e.dataset.w));for(let e of bi("[data-l]"))e.setAttribute("aria-label",_c(i,e.dataset.l)??"");Bt(".sky").innerHTML=p0(i),Bt(".cities").innerHTML=m0(i),Bt(".tags").innerHTML=g0(i),Bt(".route").innerHTML=_0(i);for(let[e,n]of[["solo",Un<2],["packed",Un>6],["crowd",Un>9]])Bt(".route").classList.toggle(e,n);Bt(".dest").style.setProperty("--n",Un),Bt(".bays").innerHTML=[-2,-1,0,1,2].map(e=>`<i class="bay${e>0?" plain":""}" style="--i:${e}"></i>`).join(""),Bt(".phones").innerHTML=x0(i,Zu),Bt(".nets").innerHTML=y0(i),Bt("#wa").href=No(i.contact.whatsapp),Bt("#wa").hidden=!i.contact.whatsapp;let t=[i.contact.address,i.contact.email].filter(Boolean);if(Bt(".where").hidden=!t.length,Bt(".where").innerHTML="",t.forEach(e=>{let n=document.createElement(e===i.contact.email?"a":"span");n.textContent=e,e===i.contact.email&&(n.href="mailto:"+e),Bt(".where").append(n)}),Fo){let e=document.createElement("p");e.className="ribbon",e.textContent=i.misc.preview,document.body.append(e)}Rc=S0(i,{calm:Xn,plane:L0[2]}),Dt={sky:bi(".sky i"),hero:Bt(".hero-word"),end:Bt(".end-word"),words:bi(".cities span"),tags:bi(".tag"),fill:Bt(".route .fill"),stops:bi(".route button"),route:Bt(".route"),destH:Bt(".dest h2"),cabin:Bt(".cabin"),shade:Bt(".win.main .shade"),win:Bt(".win.main"),t1:Bt(".t1"),t2:Bt(".t2"),belt:Bt(".belt"),canvas:Bt("#gl"),bar:Bt(".bar"),heroSide:Bt(".hero-side"),hint:Bt(".hint"),endLogo:Bt(".end-logo"),endMore:Bt(".end-more"),foot:Bt(".finale footer"),intro:Bt(".intro")},wc=Dt.endLogo.querySelectorAll("g > g")[0],od=Dt.endLogo.querySelectorAll("g > g")[1]}var Qe,Pr,we,ve,He={},Oo=[],P0,ad={x:.37,y:.5};function Ac(){Qe=innerWidth,we=innerHeight,ve=Qe<=860,Pr=Ce?(Ce.resize(),Ce.h):we,D0(Dt.hero,{wide:.72,cap:Math.min(Qe*.11,we*.22),phone:.164,lines:3}),D0(Dt.end,{wide:.72,cap:Qe*.104,phone:.175,lines:3}),ve&&Bt(".hero").style.setProperty("--hb",`${Dt.hero.offsetTop+Dt.hero.offsetHeight}px`);for(let s of bi("[data-sec]")){let r=s.offsetHeight;He[s.dataset.sec]={top:s.offsetTop,h:r,span:r-we}}He.steps={top:Bt("#steps").offsetTop},ad={x:Dt.win.offsetLeft/Qe,y:Dt.win.offsetTop/Pr},Dt.cabin.style.transformOrigin=`${Dt.win.offsetLeft}px ${Dt.win.offsetTop}px`;let i=ve?Qe*.92:Qe*.56,t=Ac.g??=document.createElement("canvas").getContext("2d"),e=we*(ve?.165:.125),n=we*(ve?.5:.505)-e;t.font="700 100px Amiri, Tajawal, serif",t.direction="rtl",Dt.words.forEach(s=>{let r=t.measureText(s.textContent),o=75+(r.fontBoundingBoxAscent-r.fontBoundingBoxDescent)/2-r.actualBoundingBoxAscent,a=r.actualBoundingBoxAscent+r.actualBoundingBoxDescent;s.k=Math.min(i/s.offsetWidth,n/a),s.w=s.offsetWidth*s.k,s.y=e-o*s.k}),v1()}function D0(i,{wide:t,cap:e,phone:n,lines:s}){let r=[...i.querySelectorAll(".w")],o=ve?Qe*n:e;if(!r.length)return;i.style.fontSize=`${o}px`;let a=r.reduce((d,f)=>d+f.offsetWidth,0)+o*.24*(r.length-1),l=Math.max(...r.map(d=>d.offsetWidth)),c=Qe*(ve?.88:t),h=!ve&&c/a<.6;i.style.whiteSpace=h?"normal":"",i.style.paddingInline=h?`${(Qe-c)/2}px`:"";let u=ve?Math.min(1,c/l):h?Math.min(.62,c*1.8/a):Math.min(1,c/a);ve&&a*u>c*s*.86&&(u*=c*s*.86/(a*u)),i.style.fontSize=`${o*Math.max(.28,u)}px`}function U0(i){let t=i.querySelector("path").getBoundingClientRect();return{x:t.left+t.width/2,y:t.top+t.height/2,r:t.width/2}}function N0(i){return{cx:i.x/Qe,cy:i.y/Pr,u:i.r/10.02,el:.02}}function v1(){let{hero:i,pass:t,win:e,end:n}=He,s={cx:.5,cy:.5,u:20,el:.1,spin:0,planeScale:1,trail:1,grow:1,logo:0,air:1},r=(d,f)=>({at:d,s:{...s,...f}}),o=ve?{u:Qe/11.6,cy:1.06,el:.12,planeScale:.95}:{u:Math.min(Pr*.057,Qe/27),cx:.475,cy:1.05,el:.12},a=ve?Qe/7.5:Pr/8.4,l={cx:ve?.5:.36,cy:(ve?.8:.72)+10*a/Pr,u:a,el:-.42,planeScale:0,trail:0},c=Bt(".finale .stick").getBoundingClientRect(),h=U0(Dt.endLogo);P0={x:h.x-c.left,y:h.y-c.top,r:h.r};let u={...o,...N0(P0),grow:0,planeScale:0,trail:0,air:0};Oo=[r(0,o),r(i.top+we*.08,o),r(t.top-we*.1,{...l,spin:.1}),r(t.top+t.span+we,{...l,spin:-.95}),r(e.top+we*.02,{...l,spin:-.95}),r(e.top+we*.03,{...o,cy:o.cy+.3}),r(n.top-we*.9,{...o,cy:o.cy+.3}),r(n.top+n.span*.06,o),r(n.top+n.span*.26,o),r(n.top+n.span*.33,{...o,planeScale:0,trail:0}),r(n.top+n.span*.6,{...u,logo:0}),r(n.top+n.span*.66,{...u,logo:1}),r(n.top+n.span+10,{...u,logo:1})]}function F0(i){let t=0;for(;t<Oo.length-2&&i>=Oo[t+1].at;)t++;let e=Oo[t],n=Oo[t+1],s=Mn((i-e.at)/Math.max(1,n.at-e.at)),r=Xn?Math.round(s):s*s*(3-2*s),o={scene:"earth"};for(let a in e.s)o[a]=a==="u"?e.s.u*Math.pow(n.s.u/e.s.u,r):Hs(e.s[a],n.s[a],a==="spin"?s:r);return o}var x1=i=>{let t=Mn(i*(Un-.3)-.25,0,Un-1),e=Math.floor(t),n=t-e;return Xn?Math.round(t):e+ee(.2,.84,n)},y1=i=>(i+.25)/(Un-.3)+(i===0?0:.012),S1=i=>{let t=Mn(Math.floor(i),0,Un-1),e=Math.min(t+1,Un-1),n=Mn(i-t);return rd[t].map((s,r)=>Hs(s,rd[e][r],n))};function M1(i,t,e){let{win:n,dest:s}=He,r=Mn((t-.56)/.36),o=ee(.5,1,r),a=e<=0?Hs(-.62,0,ee(n.top+n.span*.45,s.top,i)):x1(e),l=ee(n.top+n.span*.96,s.top+s.span*.03,i);return{scene:"sky",stop:a,horizon:Hs(ad.y+.02,ve?.56:.6,ee(.1,1,r)),shift:Hs(ad.x,ve?.5:.4,o),tint:S1(Math.max(0,a)),sights:ee(n.top+n.span*.74,s.top+s.span*.01,i),room:ve?1:.68,tall:ve?.66:.84,jet:[Hs(1.3,ve?.2:.13,l),ve?.115:.118],jetSize:ve?.13:.18,jetScale:l,wing:1-ee(.35,.8,r),winP:Mn(t/.6),exit:ee(.1,.8,r)}}var wi={x:0,y:0,tx:0,ty:0},Ne={k:0,on:!0,grow:0,trail:0,plane:0,logo:1},bc=0,ld=-1,cd=performance.now(),id=0,Mc=0,hd=null,Tc=!1,Ke=(i,t)=>{t=Math.round(t*500)/500,i._o!==t&&(i._o=t,i.style.opacity=t,i.style.visibility=t<=.004?"hidden":"visible")};function O0(i){let t=Math.min(.05,(i-cd)/1e3);cd=i;let e=window.scrollY,{hero:n,pass:s,win:r,dest:o,end:a}=He,l=(e-r.top)/r.span,c=(e-o.top)/o.span,h=e>=r.top&&e<He.steps.top+2;wi.x+=(wi.tx-wi.x)*.06,wi.y+=(wi.ty-wi.y)*.06;let u=Object.assign(h?M1(e,l,c):F0(e),{px:Xn?0:wi.x,py:Xn?0:wi.y,idle:Xn?0:1,held:Tc}),d=Mn((e-n.top)/we);Dt.hero.style.transform=`translate3d(0,${-e*.55}px,0)`,Ke(Dt.hero,1-ee(.3,.75,d));let f=1-ee(.05,.32,d),p=!Ne.on||Ne.ui;if(Ke(Dt.heroSide,p?f:0),Ke(Dt.hint,p?f:0),Rc.update((e-s.top)/s.span,(e-s.top)/we,ve),l>-.6&&l<1.4){let L=ee(.05,.36,l),z=Mn((l-.56)/.36),F=1+Math.pow(z,2.4)*7.5;Dt.shade.style.transform=`translate3d(0,${-L*91}%,0)`,Dt.cabin.style.transform=`scale(${F})`,Ke(Dt.cabin,1-ee(.9,.96,l));let Z=1-ee(.1,.2,l),$=ee(.2,.3,l)*(1-ee(.54,.64,l));Ke(Dt.t1,Z),Ke(Dt.t2,$),Dt.t1.style.transform=`translate3d(0,${-(1-Z)*26}px,0)`,Dt.t2.style.transform=`translate3d(0,${(1-ee(.2,.3,l))*26}px,0)`,Ke(Dt.belt,1-ee(.54,.64,l)),Dt.belt.classList.toggle("off",l>.2)}let _=Mn((e-(o.top-we*.55))/(we*.5)),m=_*(1-ee(.35,.95,(e-o.top-o.span)/we)),g=c<0?0:Mn(u.stop??0,0,Un-1);Dt.words.forEach((L,z)=>{let F=g-z,Z=m*(1-ee(.2,.62,Math.abs(F)));Ke(L,Z),!(Z<=.004)&&(L.style.transform=`translate3d(${(u.shift??.4)*Qe-L.w/2+F*Qe*.62}px,${L.y+(1-_)*70}px,0) scale(${L.k})`)});let x=h?1:0;Dt.sky.forEach((L,z)=>{z&&Ke(L,x*Mn(1-Math.abs(g-(z-1))))});let S=_*(1-ee(.05,.6,(e-o.top-o.span)/we));Ke(Dt.destH,S),Ke(Dt.route,S),Dt.fill.style.transform=`scaleX(${Un>1?Mn(g/(Un-1)):1})`;let M=_>.9&&c<1.2&&Math.abs(g-Math.round(g))<.34?Math.round(g):-1;M!==ld&&(ld=M,Dt.tags.forEach((L,z)=>L.classList.toggle("on",z===M)),Dt.stops.forEach((L,z)=>z===M?L.setAttribute("aria-current","step"):L.removeAttribute("aria-current")));let w=(e-a.top)/a.span,y=e>a.top-we;Ke(Dt.end,y?ee(-.32,-.05,w)*(1-ee(.3,.42,w)):0),y&&(Dt.end.style.transform=`translate3d(0,${(1-ee(-.4,.05,w))*60-ee(.28,.45,w)*90}px,0)`);let v=ee(.61,.66,w),b=ee(.64,.8,w),[C,A]=[wc.querySelectorAll("path")[1],wc.querySelectorAll("path")[2]];Ke(wc,v),C.style.clipPath=`inset(-5% ${100-b*105}% -5% -5%)`,A.style.opacity=ee(.72,.78,w),A.style.translate=`${-(1-ee(.7,.82,w))*60}px ${(1-ee(.7,.82,w))*22}px`;let U=ee(.7,.84,w);Ke(od,U),od.style.translate=`0 ${(1-U)*20}px`;let B=ee(.8,.94,w);if(Ke(Dt.endMore,B),Ke(Dt.foot,B),Dt.endMore.style.transform=`translate3d(0,${(1-B)*24}px,0)`,Ne.on&&hd&&!h){let L=N0(hd),z=Ne.k;u.u=L.u*Math.pow(u.u/L.u,z);for(let F of["cx","cy","el"])u[F]=Hs(L[F],u[F],z);u.spin+=(1-z)*1.7,u.grow*=Ne.grow,u.trail*=Ne.trail,u.logo=Math.max(u.logo,Ne.logo),u.air*=1-Ne.logo,u.planeScale*=Ne.plane}let I=e>=He.steps.top+2&&e+we<=a.top,P=!I&&v<1;if(Ce&&(Ke(Dt.canvas,P?(1-ee(.655,.69,w))*(h?Ce.skyReady?1:0:1):0),P&&(Ce.update(u,t),!Ne.on&&document.visibilityState==="visible"&&(Mc++,id+=t,Mc===45)))){let L=id/Mc*1e3;L>23&&Ce.setDpr(Ce.dpr*(L>32?.82:.9)),Mc=0,id=0}Dt.bar.classList.toggle("solid",e>He.steps.top-90&&e<a.top-40),Math.abs(e-bc)>3&&(Dt.bar.classList.toggle("away",e>bc&&e>we*.1),bc=e)}var Sn=null;function ud(i,t=1.6){Sn?Sn.scrollTo(i,{duration:t,easing:e=>e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2}):scrollTo(0,i)}function B0(i){if(i==="top")return 0;let t=document.getElementById(i);return t?i==="services"?He.pass.top+He.pass.span*Rc.at(0):i==="destinations"?He.dest.top+He.dest.span*.04:i==="contact"?He.end.top+He.end.span:t.offsetTop-(i==="book"?0:10)+(i==="steps"||i==="reviews"?we*.02:0)-(i==="reviews"&&ve?44:0):null}document.addEventListener("click",i=>{let t=i.target.closest('a[href^="#"]');if(!t)return;Vs.open&&(Vs.close(),Sn?.start());let e=t.getAttribute("href").slice(1),n=B0(e);if(n!==null&&(i.preventDefault(),ud(n,Math.min(3.2,1.1+Math.abs(n-scrollY)/9e3)),t.classList.contains("skip"))){let s=Bt("#services h2");s.tabIndex=-1,s.focus({preventScroll:!0})}});Bt(".route").addEventListener("click",i=>{let t=i.target.closest("[data-stop]");t&&ud(He.dest.top+He.dest.span*y1(+t.dataset.stop),1.8)});var Vs=Bt(".menu");Bt(".burger").addEventListener("click",()=>{Vs.showModal(),Sn?.stop()});Vs.addEventListener("click",i=>{(i.target===Vs||i.target.closest(".shut"))&&Vs.close()});Vs.addEventListener("close",()=>Sn?.start());addEventListener("pointermove",i=>{i.pointerType==="mouse"&&(wi.tx=i.clientX/Qe-.5,wi.ty=i.clientY/we-.5)},{passive:!0});{let i=Bt(".hero .stick"),t=null,e=0,n=0;i.addEventListener("pointerdown",r=>{r.target.closest("a")||(t=r.pointerId,e=r.clientX,n=0,Tc=!0,i.classList.add("drag"))}),addEventListener("pointermove",r=>{if(r.pointerId!==t||!Ce)return;let o=(r.clientX-e)*.0032;e=r.clientX,n=o,Ce.drag+=o});let s=r=>{if(r.pointerId===t)if(t=null,i.classList.remove("drag"),!Xn&&Ce){let o={v:Mn(n,-.08,.08)};qn.to(o,{v:0,duration:1.6,ease:"power2.out",onUpdate:()=>{Ce.drag+=o.v},onComplete:()=>{Tc=!1}})}else Tc=!1};addEventListener("pointerup",s),addEventListener("pointercancel",s)}var I0,sd=()=>{clearTimeout(I0),I0=setTimeout(Ac,120)},Ec=i=>{let t=Bt(".intro .load i");t&&(t.style.transform=`scaleX(${i})`)};async function w1(){let{pass:i,win:t,end:e}=He,n=(o,a)=>o.top+o.span*a,s=()=>new Promise(o=>requestAnimationFrame(()=>setTimeout(o))),r=[n(i,.03),n(i,Rc.at(0)),n(t,.4),He.steps.top,n(e,1),0];for(let o=0;o<r.length;o++)scrollTo(0,r[o]),O0(performance.now()),await s(),await s(),Ec(.75+.25*(o+1)/r.length);bc=0,ld=-1,Dt.bar.classList.remove("away","solid"),Ce&&(Ce.head=.55)}async function b1(){document.body.dataset.on="",Bt(".sorry").hidden=!0,history.scrollRestoration="manual";let i=location.hash.slice(1),t=Xn||i&&document.getElementById(i),e=t?null:qn.to(".intro-logo",{clipPath:"inset(0 0% 0 0)",duration:1.1,ease:"power3.inOut",delay:.1}),n=Km(),s=o0(),r=Promise.race([Promise.all([document.fonts.load("700 40px Amiri","\u0633\u0641\u0631\u0643"),document.fonts.load("500 20px Tajawal","\u0633\u0641\u0631\u0643"),document.fonts.load("700 40px Cinzel","AL")]),new Promise(f=>setTimeout(f,2500))]);Ec(.2);let[o]=await Promise.all([r0(),r]);_1(o),Ec(.45);try{Ce=new fc(Dt.canvas,L0,o.destinations.items.map(p=>({...p,image:p.scene==="photo"&&p.image?Mi(p.image):""})));let f=new Promise((p,_)=>setTimeout(_,25e3,new Error("the connection is too slow for the 3D")));f.catch(()=>{}),await Ce.load(Promise.race([n,f]),p=>Ec(.45+p*.3))}catch(f){console.warn("WebGL unavailable",f),Ce=null,document.body.classList.add("no-gl")}b0(o,{calm:Xn}),C0(o,{calm:Xn,preview:Fo,onResize:sd}),Ac(),s.then(f=>{E0(f,o,{calm:Xn,pause:()=>Sn?.stop(),resume:()=>Sn?.start()})&&Ac()}),Ce&&(hd=U0(Bt(".intro-logo")));let a=innerWidth;addEventListener("resize",()=>{innerWidth===a&&ve||(a=innerWidth,sd())}),new ResizeObserver(sd).observe(Bt("main")),e&&Ce&&(await e,await w1());let l=Ce?.loadSky().catch(f=>console.warn("clouds not loaded",f));t&&await l,Xn||(Sn=new Nf({lerp:.095,wheelMultiplier:.95,touchMultiplier:1.4})),Sn?.stop(),qn.ticker.lagSmoothing(0),cd=performance.now(),qn.ticker.add(()=>{let f=performance.now();Sn?.raf(f),O0(f)}),location.search.includes("debug")&&(window.__site={get world(){return Ce},sec:He,intro:Ne,goTo:ud,stateAt:F0});let c=bi(".hero-word .w > span"),h=[Bt(".bar")],u=()=>{Ne.on=!1,Dt.intro.remove(),document.body.classList.remove("loading"),Sn?.start()};if(t||!Ce){if(Object.assign(Ne,{k:1,grow:1,trail:1,plane:1,logo:0}),u(),i){let f=B0(i);f&&(Sn?Sn.scrollTo(f,{immediate:!0,force:!0}):scrollTo(0,f))}return}qn.set(c,{yPercent:130}),qn.set(h,{y:-90}),qn.set([Dt.heroSide.children,Dt.hint],{y:26}),qn.timeline().to(Dt.intro,{autoAlpha:0,duration:.4,ease:"none"},.15).to(Ne,{logo:0,duration:1,ease:"power2.inOut"},.2).to(Ne,{k:1,duration:2.3,ease:"expo.inOut"},.2).to(Ne,{trail:1,duration:2,ease:"power2.inOut"},1.25).to(Ne,{plane:1,duration:.9,ease:"power3.out"},1.25).to(c,{yPercent:0,duration:1.5,ease:"expo.out",stagger:.14},1.35).to(Ne,{grow:1,duration:2.6,ease:"power1.inOut"},1.9).to(h,{y:0,duration:.9,ease:"expo.out",clearProps:"transform"},1.9).add(()=>{document.body.classList.remove("loading"),Dt.intro.remove(),Sn?.start()},1.5).add(()=>{for(let f of[Dt.heroSide,Dt.hint])f._o=void 0;d()},2.1).add(()=>{Ne.on=!1},4.5);let d=()=>{Ne.ui=!0,qn.to([...Dt.heroSide.children,Dt.hint],{y:0,duration:1,ease:"expo.out",stagger:.08})}}b1();
