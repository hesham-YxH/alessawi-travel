function Ti(i){if(i===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return i}function Id(i,t){i.prototype=Object.create(t.prototype),i.prototype.constructor=i,i.__proto__=t}var Sn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Br={duration:.5,overwrite:!1,delay:0},$c,$e,xe,kn=1e8,oe=1/kn,zc=Math.PI*2,sg=zc/4,rg=0,Ld=Math.sqrt,ag=Math.cos,og=Math.sin,ke=function(t){return typeof t=="string"},Ee=function(t){return typeof t=="function"},Ai=function(t){return typeof t=="number"},Ka=function(t){return typeof t>"u"},li=function(t){return typeof t=="object"},yn=function(t){return t!==!1},Zc=function(){return typeof window<"u"},Ha=function(t){return Ee(t)||ke(t)},Nd=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},an=Array.isArray,lg=/random\([^)]+\)/g,cg=/,\s*/g,Td=/(?:-?\.?\d|\.)+/gi,qc=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ss=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Uc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,jc=/[+-]=-?[.\d]+/,hg=/[^,'"\[\]\s]+/gi,ug=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Me,ai,kc,Jc,Cn={},Xa={},Fd,Od=function(t){return(Xa=Xs(t,Cn))&&on},Qa=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},zr=function(t,e){return!e&&console.warn(t)},Bd=function(t,e){return t&&(Cn[t]=e)&&Xa&&(Xa[t]=e)||Cn},kr=function(){return 0},dg={suppressEvents:!0,isStart:!0,kill:!1},Va={suppressEvents:!0,kill:!1},fg={suppressEvents:!0},Kc={},Wi=[],Hc={},zd,xn={},Ic={},Ed=30,Ga=[],Qc="",th=function(t){var e=t[0],n,s;if(li(e)||Ee(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(s=Ga.length;s--&&!Ga[s].targetTest(e););n=Ga[s]}for(s=t.length;s--;)t[s]&&(t[s]._gsap||(t[s]._gsap=new sh(t[s],n)))||t.splice(s,1);return t},Xi=function(t){return t._gsap||th(Hn(t))[0]._gsap},eh=function(t,e,n){return(n=t[e])&&Ee(n)?t[e]():Ka(n)&&t.getAttribute&&t.getAttribute(e)||n},fn=function(t,e){return(t=t.split(",")).forEach(e)||t},Ae=function(t){return Math.round(t*1e5)/1e5||0},Se=function(t){return Math.round(t*1e7)/1e7||0},Ms=function(t,e){var n=e.charAt(0),s=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+s:n==="-"?t-s:n==="*"?t*s:t/s},pg=function(t,e){for(var n=e.length,s=0;t.indexOf(e[s])<0&&++s<n;);return s<n},Ya=function(){var t=Wi.length,e=Wi.slice(0),n,s;for(Hc={},Wi.length=0,n=0;n<t;n++)s=e[n],s&&s._lazy&&(s.render(s._lazy[0],s._lazy[1],!0)._lazy=0)},nh=function(t){return!!(t._initted||t._startAt||t.add)},kd=function(t,e,n,s){Wi.length&&!$e&&Ya(),t.render(e,n,s||!!($e&&e<0&&nh(t))),Wi.length&&!$e&&Ya()},Hd=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(hg).length<2?e:ke(t)?t.trim():t},Vd=function(t){return t},Pn=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},mg=function(t){return function(e,n){for(var s in n)s in e||s==="duration"&&t||s==="ease"||(e[s]=n[s])}},Xs=function(t,e){for(var n in e)t[n]=e[n];return t},Ad=function i(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=li(e[n])?i(t[n]||(t[n]={}),e[n]):e[n]);return t},$a=function(t,e){var n={},s;for(s in t)s in e||(n[s]=t[s]);return n},Nr=function(t){var e=t.parent||Me,n=t.keyframes?mg(an(t.keyframes)):Pn;if(yn(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},gg=function(t,e){for(var n=t.length,s=n===e.length;s&&n--&&t[n]===e[n];);return n<0},Gd=function(t,e,n,s,r){n===void 0&&(n="_first"),s===void 0&&(s="_last");var a=t[s],o;if(r)for(o=e[r];a&&a[r]>o;)a=a._prev;return a?(e._next=a._next,a._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[s]=e,e._prev=a,e.parent=e._dp=t,e},to=function(t,e,n,s){n===void 0&&(n="_first"),s===void 0&&(s="_last");var r=e._prev,a=e._next;r?r._next=a:t[n]===e&&(t[n]=a),a?a._prev=r:t[s]===e&&(t[s]=r),e._next=e._prev=e.parent=null},Yi=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},xs=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},_g=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},Vc=function(t,e,n,s){return t._startAt&&($e?t._startAt.revert(Va):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,s))},xg=function i(t){return!t||t._ts&&i(t.parent)},Rd=function(t){return t._repeat?Ys(t._tTime,t=t.duration()+t._rDelay)*t:0},Ys=function(t,e){var n=Math.floor(t=Se(t/e));return t&&n===t?n-1:n},Za=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},eo=function(t){return t._end=Se(t._start+(t._tDur/Math.abs(t._ts||t._rts||oe)||0))},no=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=Se(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),eo(t),n._dirty||xs(n,t)),t},Wd=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=Za(t.rawTime(),e),(!e._dur||Wr(0,e.totalDuration(),n)-e._tTime>oe)&&e.render(n,!0)),xs(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-oe}},oi=function(t,e,n,s){return e.parent&&Yi(e),e._start=Se((Ai(n)?n:!n&&qa(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==Me?zn(t,n,e):t._time)+e._delay),e._end=Se(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Gd(t,e,"_first","_last",t._sort?"_start":0),qa(e)||(t._recent=e),s||Wd(t,e),t._ts<0&&no(t,t._tTime),t},Xd=function(t,e){return(Cn.ScrollTrigger||Qa("scrollTrigger",e))&&Cn.ScrollTrigger.create(e,t)},Yd=function(t,e,n,s,r){if(oh(t,e,r),!t._initted)return 1;if(!n&&t._pt&&!$e&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&zd!==vn.frame)return Wi.push(t),t._lazy=[r,s],1},vg=function i(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||i(e))},qa=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},yg=function(t,e,n,s){var r=t.ratio,a=e<0||!e&&(!t._start&&vg(t)&&!(!t._initted&&qa(t))||(t._ts<0||t._dp._ts<0)&&!qa(t))?0:1,o=t._rDelay,l=0,c,h,u;if(o&&t._repeat&&(l=Wr(0,t._tDur,e),h=Ys(l,o),t._yoyo&&h&1&&(a=1-a),h!==Ys(t._tTime,o)&&(r=1-a,t.vars.repeatRefresh&&t._initted&&t.invalidate())),a!==r||$e||s||t._zTime===oe||!e&&t._zTime){if(!t._initted&&Yd(t,e,s,n,l))return;for(u=t._zTime,t._zTime=e||(n?oe:0),n||(n=e&&!u),t.ratio=a,t._from&&(a=1-a),t._time=0,t._tTime=l,c=t._pt;c;)c.r(a,c.d),c=c._next;e<0&&Vc(t,e,n,!0),t._onUpdate&&!n&&Rn(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&Rn(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===a&&(a&&Yi(t,1),!n&&!$e&&(Rn(t,a?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},Sg=function(t,e,n){var s;if(n>e)for(s=t._first;s&&s._start<=n;){if(s.data==="isPause"&&s._start>e)return s;s=s._next}else for(s=t._last;s&&s._start>=n;){if(s.data==="isPause"&&s._start<e)return s;s=s._prev}},$s=function(t,e,n,s){var r=t._repeat,a=Se(e)||0,o=t._tTime/t._tDur;return o&&!s&&(t._time*=a/t._dur),t._dur=a,t._tDur=r?r<0?1e10:Se(a*(r+1)+t._rDelay*r):a,o>0&&!s&&no(t,t._tTime=t._tDur*o),t.parent&&eo(t),n||xs(t.parent,t),t},Cd=function(t){return t instanceof rn?xs(t):$s(t,t._dur)},Mg={_start:0,endTime:kr,totalDuration:kr},zn=function i(t,e,n){var s=t.labels,r=t._recent||Mg,a=t.duration()>=kn?r.endTime(!1):t._dur,o,l,c;return ke(e)&&(isNaN(e)||e in s)?(l=e.charAt(0),c=e.substr(-1)==="%",o=e.indexOf("="),l==="<"||l===">"?(o>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(o<0?r:n).totalDuration()/100:1)):o<0?(e in s||(s[e]=a),s[e]):(l=parseFloat(e.charAt(o-1)+e.substr(o+1)),c&&n&&(l=l/100*(an(n)?n[0]:n).totalDuration()),o>1?i(t,e.substr(0,o-1),n)+l:a+l)):e==null?a:+e},Fr=function(t,e,n){var s=Ai(e[1]),r=(s?2:1)+(t<2?0:1),a=e[r],o,l;if(s&&(a.duration=e[1]),a.parent=n,t){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=yn(l.vars.inherit)&&l.parent;a.immediateRender=yn(o.immediateRender),t<2?a.runBackwards=1:a.startAt=e[r-1]}return new Ue(e[0],a,e[r+1])},$i=function(t,e){return t||t===0?e(t):e},Wr=function(t,e,n){return n<t?t:n>e?e:n},Ze=function(t,e){return!ke(t)||!(e=ug.exec(t))?"":e[1]},bg=function(t,e,n){return $i(n,function(s){return Wr(t,e,s)})},Gc=[].slice,$d=function(t,e){return t&&li(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&li(t[0]))&&!t.nodeType&&t!==ai},wg=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(s){var r;return ke(s)&&!e||$d(s,1)?(r=n).push.apply(r,Hn(s)):n.push(s)})||n},Hn=function(t,e,n){return xe&&!e&&xe.selector?xe.selector(t):ke(t)&&!n&&(kc||!Zs())?Gc.call((e||Jc).querySelectorAll(t),0):an(t)?wg(t,n):$d(t)?Gc.call(t,0):t?[t]:[]},Wc=function(t){return t=Hn(t)[0]||zr("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return Hn(e,n.querySelectorAll?n:n===t?zr("Invalid scope")||Jc.createElement("div"):t)}},Zd=function(t){return t.sort(function(){return .5-Math.random()})},qd=function(t){if(Ee(t))return t;var e=li(t)?t:{each:t},n=vs(e.ease),s=e.from||0,r=parseFloat(e.base)||0,a={},o=s>0&&s<1,l=isNaN(s)||o,c=e.axis,h=s,u=s;return ke(s)?h=u={center:.5,edges:.5,end:1}[s]||0:!o&&l&&(h=s[0],u=s[1]),function(d,f,p){var g=(p||e).length,m=a[g],_,v,S,M,b,y,x,w,P;if(!m){if(P=e.grid==="auto"?0:(e.grid||[1,kn])[1],!P){for(x=-kn;x<(x=p[P++].getBoundingClientRect().left)&&P<g;);P<g&&P--}for(m=a[g]=[],_=l?Math.min(P,g)*h-.5:s%P,v=P===kn?0:l?g*u/P-.5:s/P|0,x=0,w=kn,y=0;y<g;y++)S=y%P-_,M=v-(y/P|0),m[y]=b=c?Math.abs(c==="y"?M:S):Ld(S*S+M*M),b>x&&(x=b),b<w&&(w=b);s==="random"&&Zd(m),m.max=x-w,m.min=w,m.v=g=(parseFloat(e.amount)||parseFloat(e.each)*(P>g?g-1:c?c==="y"?g/P:P:Math.max(P,g/P))||0)*(s==="edges"?-1:1),m.b=g<0?r-g:r,m.u=Ze(e.amount||e.each)||0,n=n&&g<0?Og(n):n}return g=(m[d]-m.min)/m.max||0,Se(m.b+(n?n(g):g)*m.v)+m.u}},Xc=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var s=Se(Math.round(parseFloat(n)/t)*t*e);return(s-s%1)/e+(Ai(n)?0:Ze(n))}},jd=function(t,e){var n=an(t),s,r;return!n&&li(t)&&(s=n=t.radius||kn,t.values?(t=Hn(t.values),(r=!Ai(t[0]))&&(s*=s)):t=Xc(t.increment)),$i(e,n?Ee(t)?function(a){return r=t(a),Math.abs(r-a)<=s?r:a}:function(a){for(var o=parseFloat(r?a.x:a),l=parseFloat(r?a.y:0),c=kn,h=0,u=t.length,d,f;u--;)r?(d=t[u].x-o,f=t[u].y-l,d=d*d+f*f):d=Math.abs(t[u]-o),d<c&&(c=d,h=u);return h=!s||c<=s?t[h]:a,r||h===a||Ai(a)?h:h+Ze(a)}:Xc(t))},Jd=function(t,e,n,s){return $i(an(t)?!e:n===!0?!!(n=0):!s,function(){return an(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(s=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*s)/s})},Tg=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(s){return e.reduce(function(r,a){return a(r)},s)}},Eg=function(t,e){return function(n){return t(parseFloat(n))+(e||Ze(n))}},Ag=function(t,e,n){return Qd(t,e,0,1,n)},Kd=function(t,e,n){return $i(n,function(s){return t[~~e(s)]})},Rg=function i(t,e,n){var s=e-t;return an(t)?Kd(t,i(0,t.length),e):$i(n,function(r){return(s+(r-t)%s)%s+t})},Cg=function i(t,e,n){var s=e-t,r=s*2;return an(t)?Kd(t,i(0,t.length-1),e):$i(n,function(a){return a=(r+(a-t)%r)%r||0,t+(a>s?r-a:a)})},qs=function(t){return t.replace(lg,function(e){var n=e.indexOf("[")+1,s=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(cg);return Jd(n?s:+s[0],n?0:+s[1],+s[2]||1e-5)})},Qd=function(t,e,n,s,r){var a=e-t,o=s-n;return $i(r,function(l){return n+((l-t)/a*o||0)})},Pg=function i(t,e,n,s){var r=isNaN(t+e)?0:function(f){return(1-f)*t+f*e};if(!r){var a=ke(t),o={},l,c,h,u,d;if(n===!0&&(s=1)&&(n=null),a)t={p:t},e={p:e};else if(an(t)&&!an(e)){for(h=[],u=t.length,d=u-2,c=1;c<u;c++)h.push(i(t[c-1],t[c]));u--,r=function(p){p*=u;var g=Math.min(d,~~p);return h[g](p-g)},n=e}else s||(t=Xs(an(t)?[]:{},t));if(!h){for(l in e)rh.call(o,t,l,"get",e[l]);r=function(p){return hh(p,o)||(a?t.p:t)}}}return $i(n,r)},Pd=function(t,e,n){var s=t.labels,r=kn,a,o,l;for(a in s)o=s[a]-e,o<0==!!n&&o&&r>(o=Math.abs(o))&&(l=a,r=o);return l},Rn=function(t,e,n){var s=t.vars,r=s[e],a=xe,o=t._ctx,l,c,h;if(r)return l=s[e+"Params"],c=s.callbackScope||t,n&&Wi.length&&Ya(),o&&(xe=o),h=l?r.apply(c,l):r.call(c),xe=a,h},Ir=function(t){return Yi(t),t.scrollTrigger&&t.scrollTrigger.kill(!!$e),t.progress()<1&&Rn(t,"onInterrupt"),t},Ws,tf=[],ef=function(t){if(t)if(t=!t.name&&t.default||t,Zc()||t.headless){var e=t.name,n=Ee(t),s=e&&!n&&t.init?function(){this._props=[]}:t,r={init:kr,render:hh,add:rh,kill:$g,modifier:Yg,rawVars:0},a={targetTest:0,get:0,getSetter:io,aliases:{},register:0};if(Zs(),t!==s){if(xn[e])return;Pn(s,Pn($a(t,r),a)),Xs(s.prototype,Xs(r,$a(t,a))),xn[s.prop=e]=s,t.targetTest&&(Ga.push(s),Kc[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}Bd(e,s),t.register&&t.register(on,s,pn)}else tf.push(t)},ue=255,Lr={aqua:[0,ue,ue],lime:[0,ue,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,ue],navy:[0,0,128],white:[ue,ue,ue],olive:[128,128,0],yellow:[ue,ue,0],orange:[ue,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[ue,0,0],pink:[ue,192,203],cyan:[0,ue,ue],transparent:[ue,ue,ue,0]},Lc=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*ue+.5|0},nf=function(t,e,n){var s=t?Ai(t)?[t>>16,t>>8&ue,t&ue]:0:Lr.black,r,a,o,l,c,h,u,d,f,p;if(!s){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Lr[t])s=Lr[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),a=t.charAt(2),o=t.charAt(3),t="#"+r+r+a+a+o+o+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return s=parseInt(t.substr(1,6),16),[s>>16,s>>8&ue,s&ue,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),s=[t>>16,t>>8&ue,t&ue]}else if(t.substr(0,3)==="hsl"){if(s=p=t.match(Td),!e)l=+s[0]%360/360,c=+s[1]/100,h=+s[2]/100,a=h<=.5?h*(c+1):h+c-h*c,r=h*2-a,s.length>3&&(s[3]*=1),s[0]=Lc(l+1/3,r,a),s[1]=Lc(l,r,a),s[2]=Lc(l-1/3,r,a);else if(~t.indexOf("="))return s=t.match(qc),n&&s.length<4&&(s[3]=1),s}else s=t.match(Td)||Lr.transparent;s=s.map(Number)}return e&&!p&&(r=s[0]/ue,a=s[1]/ue,o=s[2]/ue,u=Math.max(r,a,o),d=Math.min(r,a,o),h=(u+d)/2,u===d?l=c=0:(f=u-d,c=h>.5?f/(2-u-d):f/(u+d),l=u===r?(a-o)/f+(a<o?6:0):u===a?(o-r)/f+2:(r-a)/f+4,l*=60),s[0]=~~(l+.5),s[1]=~~(c*100+.5),s[2]=~~(h*100+.5)),n&&s.length<4&&(s[3]=1),s},sf=function(t){var e=[],n=[],s=-1;return t.split(Ei).forEach(function(r){var a=r.match(Ss)||[];e.push.apply(e,a),n.push(s+=a.length+1)}),e.c=n,e},Dd=function(t,e,n){var s="",r=(t+s).match(Ei),a=e?"hsla(":"rgba(",o=0,l,c,h,u;if(!r)return t;if(r=r.map(function(d){return(d=nf(d,e,1))&&a+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(h=sf(t),l=n.c,l.join(s)!==h.c.join(s)))for(c=t.replace(Ei,"1").split(Ss),u=c.length-1;o<u;o++)s+=c[o]+(~l.indexOf(o)?r.shift()||a+"0,0,0,0)":(h.length?h:r.length?r:n).shift());if(!c)for(c=t.split(Ei),u=c.length-1;o<u;o++)s+=c[o]+r[o];return s+c[u]},Ei=(function(){var i="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Lr)i+="|"+t+"\\b";return new RegExp(i+")","gi")})(),Dg=/hsl[a]?\(/,ih=function(t){var e=t.join(" "),n;if(Ei.lastIndex=0,Ei.test(e))return n=Dg.test(e),t[1]=Dd(t[1],n),t[0]=Dd(t[0],n,sf(t[1])),!0},Hr,vn=(function(){var i=Date.now,t=500,e=33,n=i(),s=n,r=1e3/240,a=r,o=[],l,c,h,u,d,f,p=function g(m){var _=i()-s,v=m===!0,S,M,b,y;if((_>t||_<0)&&(n+=_-e),s+=_,b=s-n,S=b-a,(S>0||v)&&(y=++u.frame,d=b-u.time*1e3,u.time=b=b/1e3,a+=S+(S>=r?0:r-S),M=1),v||(l=c(g)),M)for(f=0;f<o.length;f++)o[f](b,d,y,m)};return u={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return d/(1e3/(m||60))},wake:function(){Fd&&(!kc&&Zc()&&(ai=kc=window,Jc=ai.document||{},Cn.gsap=on,(ai.gsapVersions||(ai.gsapVersions=[])).push(on.version),Od(Xa||ai.GreenSockGlobals||!ai.gsap&&ai||{}),tf.forEach(ef)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&u.sleep(),c=h||function(m){return setTimeout(m,a-u.time*1e3+1|0)},Hr=1,p(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),Hr=0,c=kr},lagSmoothing:function(m,_){t=m||1/0,e=Math.min(_||33,t)},fps:function(m){r=1e3/(m||240),a=u.time*1e3+r},add:function(m,_,v){var S=_?function(M,b,y,x){m(M,b,y,x),u.remove(S)}:m;return u.remove(m),o[v?"unshift":"push"](S),Zs(),S},remove:function(m,_){~(_=o.indexOf(m))&&o.splice(_,1)&&f>=_&&f--},_listeners:o},u})(),Zs=function(){return!Hr&&vn.wake()},Qt={},Ug=/^[\d.\-M][\d.\-,\s]/,Ig=/["']/g,Lg=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),s=n[0],r=1,a=n.length,o,l,c;r<a;r++)l=n[r],o=r!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),e[s]=isNaN(c)?c.replace(Ig,"").trim():+c,s=l.substr(o+1).trim();return e},Ng=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),s=t.indexOf("(",e);return t.substring(e,~s&&s<n?t.indexOf(")",n+1):n)},Fg=function(t){var e=(t+"").split("("),n=Qt[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[Lg(e[1])]:Ng(t).split(",").map(Hd)):Qt._CE&&Ug.test(t)?Qt._CE("",t):n},Og=function(t){return function(e){return 1-t(1-e)}},vs=function(t,e){return t&&(Ee(t)?t:Qt[t]||Fg(t))||e},bs=function(t,e,n,s){n===void 0&&(n=function(l){return 1-e(1-l)}),s===void 0&&(s=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:n,easeInOut:s},a;return fn(t,function(o){Qt[o]=Cn[o]=r,Qt[a=o.toLowerCase()]=n;for(var l in r)Qt[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Qt[o+"."+l]=r[l]}),r},rf=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Nc=function i(t,e,n){var s=e>=1?e:1,r=(n||(t?.3:.45))/(e<1?e:1),a=r/zc*(Math.asin(1/s)||0),o=function(h){return h===1?1:s*Math.pow(2,-10*h)*og((h-a)*r)+1},l=t==="out"?o:t==="in"?function(c){return 1-o(1-c)}:rf(o);return r=zc/r,l.config=function(c,h){return i(t,c,h)},l},Fc=function i(t,e){e===void 0&&(e=1.70158);var n=function(a){return a?--a*a*((e+1)*a+e)+1:0},s=t==="out"?n:t==="in"?function(r){return 1-n(1-r)}:rf(n);return s.config=function(r){return i(t,r)},s};fn("Linear,Quad,Cubic,Quart,Quint,Strong",function(i,t){var e=t<5?t+1:t;bs(i+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});Qt.Linear.easeNone=Qt.none=Qt.Linear.easeIn;bs("Elastic",Nc("in"),Nc("out"),Nc());(function(i,t){var e=1/t,n=2*e,s=2.5*e,r=function(o){return o<e?i*o*o:o<n?i*Math.pow(o-1.5/t,2)+.75:o<s?i*(o-=2.25/t)*o+.9375:i*Math.pow(o-2.625/t,2)+.984375};bs("Bounce",function(a){return 1-r(1-a)},r)})(7.5625,2.75);bs("Expo",function(i){return Math.pow(2,10*(i-1))*i+i*i*i*i*i*i*(1-i)});bs("Circ",function(i){return-(Ld(1-i*i)-1)});bs("Sine",function(i){return i===1?1:-ag(i*sg)+1});bs("Back",Fc("in"),Fc("out"),Fc());Qt.SteppedEase=Qt.steps=Cn.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,s=t+(e?0:1),r=e?1:0,a=1-oe;return function(o){return((s*Wr(0,a,o)|0)+r)*n}}};Br.ease=Qt["quad.out"];fn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(i){return Qc+=i+","+i+"Params,"});var sh=function(t,e){this.id=rg++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:eh,this.set=e?e.getSetter:io},Vr=(function(){function i(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,$s(this,+e.duration,1,1),this.data=e.data,xe&&(this._ctx=xe,xe.data.push(this)),Hr||vn.wake()}var t=i.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,$s(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,s){if(Zs(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(no(this,n),!r._dp||r.parent||Wd(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&oi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!s||this._initted&&Math.abs(this._zTime)===oe||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),kd(this,n,s)),this},t.time=function(n,s){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Rd(this))%(this._dur+this._rDelay)||(n?this._dur:0),s):this._time},t.totalProgress=function(n,s){return arguments.length?this.totalTime(this.totalDuration()*n,s):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,s){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Rd(this),s):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,s){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,s):this._repeat?Ys(this._tTime,r)+1:1},t.timeScale=function(n,s){if(!arguments.length)return this._rts===-oe?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?Za(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-oe?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||r>0&&r<o)&&this.totalTime(Wr(-Math.abs(this._delay),o,r),s!==!1),eo(this),_g(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Zs(),this._ts=this._rts;var s=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==oe,a;if(r)for(this._tTime-=oe,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=s+oe){r=!1;break}a=a._next}this.totalTime(s,r)}return this},t.startTime=function(n){if(arguments.length){this._start=Se(n);var s=this.parent||this._dp;return s&&(s._sort||!this.parent)&&oi(s,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(yn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var s=this.parent||this._dp;return s?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Za(s.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=fg);var s=$e;return $e=n,nh(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),$e=s,this},t.globalTime=function(n){for(var s=this,r=arguments.length?n:s.rawTime();s;)r=s._start+r/(Math.abs(s._ts)||1),s=s._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Cd(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var s=this._time;return this._rDelay=n,Cd(this),s?this.time(s):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,s){return this.totalTime(zn(this,n),yn(s))},t.restart=function(n,s){return this.play().totalTime(n?-this._delay:0,yn(s)),this._dur||(this._zTime=-oe),this},t.play=function(n,s){return n!=null&&this.seek(n,s),this.reversed(!1).paused(!1)},t.reverse=function(n,s){return n!=null&&this.seek(n||this.totalDuration(),s),this.reversed(!0).paused(!1)},t.pause=function(n,s){return n!=null&&this.seek(n,s),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-oe:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-oe,this},t.isActive=function(){var n=this.parent||this._dp,s=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=s&&r<this.endTime(!0)-oe)},t.eventCallback=function(n,s,r){var a=this.vars;return arguments.length>1?(s?(a[n]=s,r&&(a[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=s)):delete a[n],this):a[n]},t.then=function(n){var s=this,r=s._prom;return new Promise(function(a){var o=Ee(n)?n:Vd,l=function(){var h=s.then;s.then=null,r&&r(),Ee(o)&&(o=o(s))&&(o.then||o===s)&&(s.then=h),a(o),s.then=h};s._initted&&s.totalProgress()===1&&s._ts>=0||!s._tTime&&s._ts<0?l():s._prom=l})},t.kill=function(){Ir(this)},i})();Pn(Vr.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-oe,_prom:0,_ps:!1,_rts:1});var rn=(function(i){Id(t,i);function t(n,s){var r;return n===void 0&&(n={}),r=i.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=yn(n.sortChildren),Me&&oi(n.parent||Me,Ti(r),s),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&Xd(Ti(r),n.scrollTrigger),r}var e=t.prototype;return e.to=function(s,r,a){return Fr(0,arguments,this),this},e.from=function(s,r,a){return Fr(1,arguments,this),this},e.fromTo=function(s,r,a,o){return Fr(2,arguments,this),this},e.set=function(s,r,a){return r.duration=0,r.parent=this,Nr(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Ue(s,r,zn(this,a),1),this},e.call=function(s,r,a){return oi(this,Ue.delayedCall(0,s,r),a)},e.staggerTo=function(s,r,a,o,l,c,h){return a.duration=r,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=h,a.parent=this,new Ue(s,a,zn(this,l)),this},e.staggerFrom=function(s,r,a,o,l,c,h){return a.runBackwards=1,Nr(a).immediateRender=yn(a.immediateRender),this.staggerTo(s,r,a,o,l,c,h)},e.staggerFromTo=function(s,r,a,o,l,c,h,u){return o.startAt=a,Nr(o).immediateRender=yn(o.immediateRender),this.staggerTo(s,r,o,l,c,h,u)},e.render=function(s,r,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=s<=0?0:Se(s),u=this._zTime<0!=s<0&&(this._initted||!c),d,f,p,g,m,_,v,S,M,b,y,x;if(this!==Me&&h>l&&s>=0&&(h=l),h!==this._tTime||a||u){if(o!==this._time&&c&&(h+=this._time-o,s+=this._time-o),d=h,M=this._start,S=this._ts,_=!S,u&&(c||(o=this._zTime),(s||!r)&&(this._zTime=s)),this._repeat){if(y=this._yoyo,m=c+this._rDelay,this._repeat<-1&&s<0)return this.totalTime(m*100+s,r,a);if(d=Se(h%m),h===l?(g=this._repeat,d=c):(b=Se(h/m),g=~~b,g&&g===b&&(d=c,g--),d>c&&(d=c)),b=Ys(this._tTime,m),!o&&this._tTime&&b!==g&&this._tTime-b*m-this._dur<=0&&(b=g),y&&g&1&&(d=c-d,x=1),g!==b&&!this._lock){var w=y&&b&1,P=w===(y&&g&1);if(g<b&&(w=!w),o=w?0:h%c?c:h,this._lock=1,this.render(o||(x?0:Se(g*m)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&Rn(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,b=g),o&&o!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,P&&(this._lock=2,o=w?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=Sg(this,Se(o),Se(d)),v&&(h-=d-(d=v._start))),this._tTime=h,this._time=d,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=s,o=0),!o&&h&&c&&!r&&!b&&(Rn(this,"onStart"),this._tTime!==h))return this;if(d>=o&&s>=0)for(f=this._first;f;){if(p=f._next,(f._act||d>=f._start)&&f._ts&&v!==f){if(f.parent!==this)return this.render(s,r,a);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,r,a),d!==this._time||!this._ts&&!_){v=0,p&&(h+=this._zTime=-oe);break}}f=p}else{f=this._last;for(var C=s<0?s:d;f;){if(p=f._prev,(f._act||C<=f._end)&&f._ts&&v!==f){if(f.parent!==this)return this.render(s,r,a);if(f.render(f._ts>0?(C-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(C-f._start)*f._ts,r,a||$e&&nh(f)),d!==this._time||!this._ts&&!_){v=0,p&&(h+=this._zTime=C?-oe:oe);break}}f=p}}if(v&&!r&&(this.pause(),v.render(d>=o?0:-oe)._zTime=d>=o?1:-1,this._ts))return this._start=M,eo(this),this.render(s,r,a);this._onUpdate&&!r&&Rn(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&o)&&(M===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((s||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Yi(this,1),!r&&!(s<0&&!o)&&(h||o||!l)&&(Rn(this,h===l&&s>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(s,r){var a=this;if(Ai(r)||(r=zn(this,r,s)),!(s instanceof Vr)){if(an(s))return s.forEach(function(o){return a.add(o,r)}),this;if(ke(s))return this.addLabel(s,r);if(Ee(s))s=Ue.delayedCall(0,s);else return this}return this!==s?oi(this,s,r):this},e.getChildren=function(s,r,a,o){s===void 0&&(s=!0),r===void 0&&(r=!0),a===void 0&&(a=!0),o===void 0&&(o=-kn);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof Ue?r&&l.push(c):(a&&l.push(c),s&&l.push.apply(l,c.getChildren(!0,r,a)))),c=c._next;return l},e.getById=function(s){for(var r=this.getChildren(1,1,1),a=r.length;a--;)if(r[a].vars.id===s)return r[a]},e.remove=function(s){return ke(s)?this.removeLabel(s):Ee(s)?this.killTweensOf(s):(s.parent===this&&to(this,s),s===this._recent&&(this._recent=this._last),xs(this))},e.totalTime=function(s,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Se(vn.time-(this._ts>0?s/this._ts:(this.totalDuration()-s)/-this._ts))),i.prototype.totalTime.call(this,s,r),this._forcing=0,this):this._tTime},e.addLabel=function(s,r){return this.labels[s]=zn(this,r),this},e.removeLabel=function(s){return delete this.labels[s],this},e.addPause=function(s,r,a){var o=Ue.delayedCall(0,r||kr,a);return o.data="isPause",this._hasPause=1,oi(this,o,zn(this,s))},e.removePause=function(s){var r=this._first;for(s=zn(this,s);r;)r._start===s&&r.data==="isPause"&&Yi(r),r=r._next},e.killTweensOf=function(s,r,a){for(var o=this.getTweensOf(s,a),l=o.length;l--;)Gi!==o[l]&&o[l].kill(s,r);return this},e.getTweensOf=function(s,r){for(var a=[],o=Hn(s),l=this._first,c=Ai(r),h;l;)l instanceof Ue?pg(l._targets,o)&&(c?(!Gi||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&a.push(l):(h=l.getTweensOf(o,r)).length&&a.push.apply(a,h),l=l._next;return a},e.tweenTo=function(s,r){r=r||{};var a=this,o=zn(a,s),l=r,c=l.startAt,h=l.onStart,u=l.onStartParams,d=l.immediateRender,f,p=Ue.to(a,Pn({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||oe,onStart:function(){if(a.pause(),!f){var m=r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());p._dur!==m&&$s(p,m,0,1).render(p._time,!0,!0),f=1}h&&h.apply(p,u||[])}},r));return d?p.render(0):p},e.tweenFromTo=function(s,r,a){return this.tweenTo(r,Pn({startAt:{time:zn(this,s)}},a))},e.recent=function(){return this._recent},e.nextLabel=function(s){return s===void 0&&(s=this._time),Pd(this,zn(this,s))},e.previousLabel=function(s){return s===void 0&&(s=this._time),Pd(this,zn(this,s),1)},e.currentLabel=function(s){return arguments.length?this.seek(s,!0):this.previousLabel(this._time+oe)},e.shiftChildren=function(s,r,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(s=Se(s);o;)o._start>=a&&(o._start+=s,o._end+=s),o=o._next;if(r)for(c in l)l[c]>=a&&(l[c]+=s);return xs(this)},e.invalidate=function(s){var r=this._first;for(this._lock=0;r;)r.invalidate(s),r=r._next;return i.prototype.invalidate.call(this,s)},e.clear=function(s){s===void 0&&(s=!0);for(var r=this._first,a;r;)a=r._next,this.remove(r),r=a;return this._dp&&(this._time=this._tTime=this._pTime=0),s&&(this.labels={}),xs(this)},e.totalDuration=function(s){var r=0,a=this,o=a._last,l=kn,c,h,u;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-s:s));if(a._dirty){for(u=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),h=o._start,h>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,oi(a,o,h-o._delay,1)._lock=0):l=h,h<0&&o._ts&&(r-=h,(!u&&!a._dp||u&&u.smoothChildTiming)&&(a._start+=Se(h/a._ts),a._time-=h,a._tTime-=h),a.shiftChildren(-h,!1,-1/0),l=0),o._end>r&&o._ts&&(r=o._end),o=c;$s(a,a===Me&&a._time>r?a._time:r,1,1),a._dirty=0}return a._tDur},t.updateRoot=function(s){if(Me._ts&&(kd(Me,Za(s,Me)),zd=vn.frame),vn.frame>=Ed){Ed+=Sn.autoSleep||120;var r=Me._first;if((!r||!r._ts)&&Sn.autoSleep&&vn._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||vn.sleep()}}},t})(Vr);Pn(rn.prototype,{_lock:0,_hasPause:0,_forcing:0});var Bg=function(t,e,n,s,r,a,o){var l=new pn(this._pt,t,e,0,1,ch,null,r),c=0,h=0,u,d,f,p,g,m,_,v;for(l.b=n,l.e=s,n+="",s+="",(_=~s.indexOf("random("))&&(s=qs(s)),a&&(v=[n,s],a(v,t,e),n=v[0],s=v[1]),d=n.match(Uc)||[];u=Uc.exec(s);)p=u[0],g=s.substring(c,u.index),f?f=(f+1)%5:g.substr(-5)==="rgba("&&(f=1),p!==d[h++]&&(m=parseFloat(d[h-1])||0,l._pt={_next:l._pt,p:g||h===1?g:",",s:m,c:p.charAt(1)==="="?Ms(m,p)-m:parseFloat(p)-m,m:f&&f<4?Math.round:0},c=Uc.lastIndex);return l.c=c<s.length?s.substring(c,s.length):"",l.fp=o,(jc.test(s)||_)&&(l.e=0),this._pt=l,l},rh=function(t,e,n,s,r,a,o,l,c,h){Ee(s)&&(s=s(r||0,t,a));var u=t[e],d=n!=="get"?n:Ee(u)?c?t[e.indexOf("set")||!Ee(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():u,f=Ee(u)?c?Gg:of:lh,p;if(ke(s)&&(~s.indexOf("random(")&&(s=qs(s)),s.charAt(1)==="="&&(p=Ms(d,s)+(Ze(d)||0),(p||p===0)&&(s=p))),!h||d!==s||Yc)return!isNaN(d*s)&&s!==""?(p=new pn(this._pt,t,e,+d||0,s-(d||0),typeof u=="boolean"?Xg:lf,0,f),c&&(p.fp=c),o&&p.modifier(o,this,t),this._pt=p):(!u&&!(e in t)&&Qa(e,s),Bg.call(this,t,e,d,s,f,l||Sn.stringFilter,c))},zg=function(t,e,n,s,r){if(Ee(t)&&(t=Or(t,r,e,n,s)),!li(t)||t.style&&t.nodeType||an(t)||Nd(t))return ke(t)?Or(t,r,e,n,s):t;var a={},o;for(o in t)a[o]=Or(t[o],r,e,n,s);return a},ah=function(t,e,n,s,r,a){var o,l,c,h;if(xn[t]&&(o=new xn[t]).init(r,o.rawVars?e[t]:zg(e[t],s,r,a,n),n,s,a)!==!1&&(n._pt=l=new pn(n._pt,r,t,0,1,o.render,o,0,o.priority),n!==Ws))for(c=n._ptLookup[n._targets.indexOf(r)],h=o._props.length;h--;)c[o._props[h]]=l;return o},Gi,Yc,oh=function i(t,e,n){var s=t.vars,r=s.ease,a=s.startAt,o=s.immediateRender,l=s.lazy,c=s.onUpdate,h=s.runBackwards,u=s.yoyoEase,d=s.keyframes,f=s.autoRevert,p=t._dur,g=t._startAt,m=t._targets,_=t.parent,v=_&&_.data==="nested"?_.vars.targets:m,S=t._overwrite==="auto"&&!$c,M=t.timeline,b=s.easeReverse||u,y,x,w,P,C,N,B,I,D,L,z,O,Y;if(M&&(!d||!r)&&(r="none"),t._ease=vs(r,Br.ease),t._rEase=b&&(vs(b)||t._ease),t._from=!M&&!!s.runBackwards,t._from&&(t.ratio=1),!M||d&&!s.stagger){if(I=m[0]?Xi(m[0]).harness:0,O=I&&s[I.prop],y=$a(s,Kc),g&&(g._zTime<0&&g.progress(1),e<0&&h&&o&&!f?g.render(-1,!0):g.revert(h&&p?Va:dg),g._lazy=0),a){if(Yi(t._startAt=Ue.set(m,Pn({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!g&&yn(l),startAt:null,delay:0,onUpdate:c&&function(){return Rn(t,"onUpdate")},stagger:0},a))),t._startAt._dp=0,t._startAt._sat=t,e<0&&($e||!o&&!f)&&t._startAt.revert(Va),o&&p&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&p&&!g){if(e&&(o=!1),w=Pn({overwrite:!1,data:"isFromStart",lazy:o&&!g&&yn(l),immediateRender:o,stagger:0,parent:_},y),O&&(w[I.prop]=O),Yi(t._startAt=Ue.set(m,w)),t._startAt._dp=0,t._startAt._sat=t,e<0&&($e?t._startAt.revert(Va):t._startAt.render(-1,!0)),t._zTime=e,!o)i(t._startAt,oe,oe);else if(!e)return}for(t._pt=t._ptCache=0,l=p&&yn(l)||l&&!p,x=0;x<m.length;x++){if(C=m[x],B=C._gsap||th(m)[x]._gsap,t._ptLookup[x]=L={},Hc[B.id]&&Wi.length&&Ya(),z=v===m?x:v.indexOf(C),I&&(D=new I).init(C,O||y,t,z,v)!==!1&&(t._pt=P=new pn(t._pt,C,D.name,0,1,D.render,D,0,D.priority),D._props.forEach(function(W){L[W]=P}),D.priority&&(N=1)),!I||O)for(w in y)xn[w]&&(D=ah(w,y,t,z,C,v))?D.priority&&(N=1):L[w]=P=rh.call(t,C,w,"get",y[w],z,v,0,s.stringFilter);t._op&&t._op[x]&&t.kill(C,t._op[x]),S&&t._pt&&(Gi=t,Me.killTweensOf(C,L,t.globalTime(e)),Y=!t.parent,Gi=0),t._pt&&l&&(Hc[B.id]=1)}N&&uh(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!Y,d&&e<=0&&M.render(kn,!0,!0)},kg=function(t,e,n,s,r,a,o,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,u,d,f;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,f=t._targets.length;f--;){if(h=d[f][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return Yc=1,t.vars[e]="+=0",oh(t,o),Yc=0,l?zr(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(f=c.length;f--;)u=c[f],h=u._pt||u,h.s=(s||s===0)&&!r?s:h.s+(s||0)+a*h.c,h.c=n-h.s,u.e&&(u.e=Ae(n)+Ze(u.e)),u.b&&(u.b=h.s+Ze(u.b))},Hg=function(t,e){var n=t[0]?Xi(t[0]).harness:0,s=n&&n.aliases,r,a,o,l;if(!s)return e;r=Xs({},e);for(a in s)if(a in r)for(l=s[a].split(","),o=l.length;o--;)r[l[o]]=r[a];return r},Vg=function(t,e,n,s){var r=e.ease||s||"power1.inOut",a,o;if(an(e))o=n[t]||(n[t]=[]),e.forEach(function(l,c){return o.push({t:c/(e.length-1)*100,v:l,e:r})});else for(a in e)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(t),v:e[a],e:r})},Or=function(t,e,n,s,r){return Ee(t)?t.call(e,n,s,r):ke(t)&&~t.indexOf("random(")?qs(t):t},ja=Qc+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",af={};fn(ja+",id,stagger,delay,duration,paused,scrollTrigger",function(i){return af[i]=1});ja=ja.split(",");var Ue=(function(i){Id(t,i);function t(n,s,r,a){var o;typeof s=="number"&&(r.duration=s,s=r,r=null),o=i.call(this,a?s:Nr(s))||this;var l=o.vars,c=l.duration,h=l.delay,u=l.immediateRender,d=l.stagger,f=l.overwrite,p=l.keyframes,g=l.defaults,m=l.scrollTrigger,_=s.parent||Me,v=(an(n)||Nd(n)?Ai(n[0]):"length"in s)?[n]:Hn(n),S,M,b,y,x,w,P,C;if(o._targets=v.length?th(v):zr("GSAP target "+n+" not found. https://gsap.com",!Sn.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=f,p||d||Ha(c)||Ha(h)){s=o.vars;var N=s.easeReverse||s.yoyoEase;if(S=o.timeline=new rn({data:"nested",defaults:g||{},targets:_&&_.data==="nested"?_.vars.targets:v}),S.kill(),S.parent=S._dp=Ti(o),S._start=0,d||Ha(c)||Ha(h)){if(y=v.length,P=d&&qd(d),li(d))for(x in d)~ja.indexOf(x)&&(C||(C={}),C[x]=d[x]);for(M=0;M<y;M++)b=$a(s,af),b.stagger=0,N&&(b.easeReverse=N),C&&Xs(b,C),w=v[M],b.duration=+Or(c,Ti(o),M,w,v),b.delay=(+Or(h,Ti(o),M,w,v)||0)-o._delay,!d&&y===1&&b.delay&&(o._delay=h=b.delay,o._start+=h,b.delay=0),S.to(w,b,P?P(M,w,v):0),S._ease=Qt.none;S.duration()?c=h=0:o.timeline=0}else if(p){Nr(Pn(S.vars.defaults,{ease:"none"})),S._ease=vs(p.ease||s.ease||"none");var B=0,I,D,L;if(an(p))p.forEach(function(z){return S.to(v,z,">")}),S.duration();else{b={};for(x in p)x==="ease"||x==="easeEach"||Vg(x,p[x],b,p.easeEach);for(x in b)for(I=b[x].sort(function(z,O){return z.t-O.t}),B=0,M=0;M<I.length;M++)D=I[M],L={ease:D.e,duration:(D.t-(M?I[M-1].t:0))/100*c},L[x]=D.v,S.to(v,L,B),B+=L.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||o.duration(c=S.duration())}else o.timeline=0;return f===!0&&!$c&&(Gi=Ti(o),Me.killTweensOf(v),Gi=0),oi(_,Ti(o),r),s.reversed&&o.reverse(),s.paused&&o.paused(!0),(u||!c&&!p&&o._start===Se(_._time)&&yn(u)&&xg(Ti(o))&&_.data!=="nested")&&(o._tTime=-oe,o.render(Math.max(0,-h)||0)),m&&Xd(Ti(o),m),o}var e=t.prototype;return e.render=function(s,r,a){var o=this._time,l=this._tDur,c=this._dur,h=s<0,u=s>l-oe&&!h?l:s<oe?0:s,d,f,p,g,m,_,v,S;if(!c)yg(this,s,r,a);else if(u!==this._tTime||!s||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(d=u,S=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(g*100+s,r,a);if(d=Se(u%g),u===l?(p=this._repeat,d=c):(m=Se(u/g),p=~~m,p&&p===m?(d=c,p--):d>c&&(d=c)),_=this._yoyo&&p&1,_&&(d=c-d),m=Ys(this._tTime,g),d===o&&!a&&this._initted&&p===m)return this._tTime=u,this;p!==m&&this.vars.repeatRefresh&&!_&&!this._lock&&d!==g&&this._initted&&(this._lock=a=1,this.render(Se(g*p),!0).invalidate()._lock=0)}if(!this._initted){if(Yd(this,h?s:d,a,r,u))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(s,r,a)}if(this._rEase){var M=d<o;if(M!==this._inv){var b=M?o:c-o;this._inv=M,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=b?(M?-1:1)/b:0,this._invScale=M?-this.ratio:1-this.ratio,this._invEase=M?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(d/c);if(this._from&&(this.ratio=v=1-v),this._tTime=u,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&u&&!r&&!m&&(Rn(this,"onStart"),this._tTime!==u))return this;for(f=this._pt;f;)f.r(v,f.d),f=f._next;S&&S.render(s<0?s:S._dur*S._ease(d/this._dur),r,a)||this._startAt&&(this._zTime=s),this._onUpdate&&!r&&(h&&Vc(this,s,r,a),Rn(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!r&&this.parent&&Rn(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&Vc(this,s,!0,!0),(s||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&Yi(this,1),!r&&!(h&&!o)&&(u||o||_)&&(Rn(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(s){return(!s||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(s),i.prototype.invalidate.call(this,s)},e.resetTo=function(s,r,a,o,l){Hr||vn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||oh(this,c),h=this._ease(c/this._dur),kg(this,s,r,a,o,h,c,l)?this.resetTo(s,r,a,o,1):(no(this,0),this.parent||Gd(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(s,r){if(r===void 0&&(r="all"),!s&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Ir(this):this.scrollTrigger&&this.scrollTrigger.kill(!!$e),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(s,r,Gi&&Gi.vars.overwrite!==!0)._first||Ir(this),this.parent&&a!==this.timeline.totalDuration()&&$s(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=s?Hn(s):o,c=this._ptLookup,h=this._pt,u,d,f,p,g,m,_;if((!r||r==="all")&&gg(o,l))return r==="all"&&(this._pt=0),Ir(this);for(u=this._op=this._op||[],r!=="all"&&(ke(r)&&(g={},fn(r,function(v){return g[v]=1}),r=g),r=Hg(o,r)),_=o.length;_--;)if(~l.indexOf(o[_])){d=c[_],r==="all"?(u[_]=r,p=d,f={}):(f=u[_]=u[_]||{},p=r);for(g in p)m=d&&d[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&to(this,m,"_pt"),delete d[g]),f!=="all"&&(f[g]=1)}return this._initted&&!this._pt&&h&&Ir(this),this},t.to=function(s,r){return new t(s,r,arguments[2])},t.from=function(s,r){return Fr(1,arguments)},t.delayedCall=function(s,r,a,o){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:s,onComplete:r,onReverseComplete:r,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},t.fromTo=function(s,r,a){return Fr(2,arguments)},t.set=function(s,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(s,r)},t.killTweensOf=function(s,r,a){return Me.killTweensOf(s,r,a)},t})(Vr);Pn(Ue.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});fn("staggerTo,staggerFrom,staggerFromTo",function(i){Ue[i]=function(){var t=new rn,e=Gc.call(arguments,0);return e.splice(i==="staggerFromTo"?5:4,0,0),t[i].apply(t,e)}});var lh=function(t,e,n){return t[e]=n},of=function(t,e,n){return t[e](n)},Gg=function(t,e,n,s){return t[e](s.fp,n)},Wg=function(t,e,n){return t.setAttribute(e,n)},io=function(t,e){return Ee(t[e])?of:Ka(t[e])&&t.setAttribute?Wg:lh},lf=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},Xg=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},ch=function(t,e){var n=e._pt,s="";if(!t&&e.b)s=e.b;else if(t===1&&e.e)s=e.e;else{for(;n;)s=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+s,n=n._next;s+=e.c}e.set(e.t,e.p,s,e)},hh=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},Yg=function(t,e,n,s){for(var r=this._pt,a;r;)a=r._next,r.p===s&&r.modifier(t,e,n),r=a},$g=function(t){for(var e=this._pt,n,s;e;)s=e._next,e.p===t&&!e.op||e.op===t?to(this,e,"_pt"):e.dep||(n=1),e=s;return!n},Zg=function(t,e,n,s){s.mSet(t,e,s.m.call(s.tween,n,s.mt),s)},uh=function(t){for(var e=t._pt,n,s,r,a;e;){for(n=e._next,s=r;s&&s.pr>e.pr;)s=s._next;(e._prev=s?s._prev:a)?e._prev._next=e:r=e,(e._next=s)?s._prev=e:a=e,e=n}t._pt=r},pn=(function(){function i(e,n,s,r,a,o,l,c,h){this.t=n,this.s=r,this.c=a,this.p=s,this.r=o||lf,this.d=l||this,this.set=c||lh,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=i.prototype;return t.modifier=function(n,s,r){this.mSet=this.mSet||this.set,this.set=Zg,this.m=n,this.mt=r,this.tween=s},i})();fn(Qc+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(i){return Kc[i]=1});Cn.TweenMax=Cn.TweenLite=Ue;Cn.TimelineLite=Cn.TimelineMax=rn;Me=new rn({sortChildren:!1,defaults:Br,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Sn.stringFilter=ih;var ys=[],Wa={},qg=[],Ud=0,jg=0,Oc=function(t){return(Wa[t]||qg).map(function(e){return e()})},Gr=function(){var t=Date.now(),e=[];t-Ud>2&&(Oc("matchMediaInit"),ys.forEach(function(n){var s=n.queries,r=n.conditions,a,o,l,c;for(o in s)a=ai.matchMedia(s[o]).matches,a&&(l=1),a!==r[o]&&(r[o]=a,c=1);c&&(n.revert(),l&&e.push(n))}),Oc("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(s){return n.add(null,s)})}),Ud=t,Oc("matchMedia"))},cf=(function(){function i(e,n){this.selector=n&&Wc(n),this.data=[],this._r=[],this.isReverted=!1,this.id=jg++,e&&this.add(e)}var t=i.prototype;return t.add=function(n,s,r){Ee(n)&&(r=s,s=n,n=Ee);var a=this,o=function(){var c=xe,h=a.selector,u;return c&&c!==a&&c.data.push(a),r&&(a.selector=Wc(r)),xe=a,u=s.apply(a,arguments),Ee(u)&&a._r.push(u),xe=c,a.selector=h,a.isReverted=!1,u};return a.last=o,n===Ee?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},t.ignore=function(n){var s=xe;xe=null,n(this),xe=s},t.getTweens=function(){var n=[];return this.data.forEach(function(s){return s instanceof i?n.push.apply(n,s.getTweens()):s instanceof Ue&&!(s.parent&&s.parent.data==="nested")&&n.push(s)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,s){var r=this;if(n?(function(){for(var o=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return o.splice(o.indexOf(h),1)}));for(o.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof rn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Ue)&&c.revert&&c.revert(n);r._r.forEach(function(h){return h(n,r)}),r.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),s){for(var a=ys.length;a--;)ys[a].id===this.id&&ys.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(Gr):o.removeEventListener("change",Gr)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},i})(),Jg=(function(){function i(e){this.contexts=[],this.scope=e,xe&&xe.data.push(this)}var t=i.prototype;return t.add=function(n,s,r){li(n)||(n={matches:n});var a=new cf(0,r||this.scope),o=a.conditions={},l,c,h;xe&&!a.selector&&(a.selector=xe.selector),this.contexts.push(a),s=a.add("onMatch",s),a.queries=n;for(c in n)c==="all"?h=1:(l=ai.matchMedia(n[c]),l&&(ys.indexOf(a)<0&&ys.push(a),(o[c]=l.matches)&&(h=1),l.addListener?l.addListener(Gr):l.addEventListener("change",Gr),(a._mqs||(a._mqs=[])).push(l)));return h&&s(a,function(u){return a.add(null,u)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(s){return s.kill(n,!0)})},i})(),Ja={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(s){return ef(s)})},timeline:function(t){return new rn(t)},getTweensOf:function(t,e){return Me.getTweensOf(t,e)},getProperty:function(t,e,n,s){ke(t)&&(t=Hn(t)[0]);var r=Xi(t||{}).get,a=n?Vd:Hd;return n==="native"&&(n=""),t&&(e?a((xn[e]&&xn[e].get||r)(t,e,n,s)):function(o,l,c){return a((xn[o]&&xn[o].get||r)(t,o,l,c))})},quickSetter:function(t,e,n){if(t=Hn(t),t.length>1){var s=t.map(function(h){return on.quickSetter(h,e,n)}),r=s.length;return function(h){for(var u=r;u--;)s[u](h)}}t=t[0]||{};var a=xn[e],o=Xi(t),l=o.harness&&(o.harness.aliases||{})[e]||e,c=a?function(h){var u=new a;Ws._pt=0,u.init(t,n?h+n:h,Ws,0,[t]),u.render(1,u),Ws._pt&&hh(1,Ws)}:o.set(t,l);return a?c:function(h){return c(t,l,n?h+n:h,o,1)}},quickTo:function(t,e,n){var s,r=on.to(t,Pn((s={},s[e]="+=0.1",s.paused=!0,s.stagger=0,s),n||{})),a=function(l,c,h){return r.resetTo(e,l,c,h)};return a.tween=r,a},isTweening:function(t){return Me.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=vs(t.ease,Br.ease)),Ad(Br,t||{})},config:function(t){return Ad(Sn,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,s=t.plugins,r=t.defaults,a=t.extendTimeline;(s||"").split(",").forEach(function(o){return o&&!xn[o]&&!Cn[o]&&zr(e+" effect requires "+o+" plugin.")}),Ic[e]=function(o,l,c){return n(Hn(o),Pn(l||{},r),c)},a&&(rn.prototype[e]=function(o,l,c){return this.add(Ic[e](o,li(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){Qt[t]=vs(e)},parseEase:function(t,e){return arguments.length?vs(t,e):Qt},getById:function(t){return Me.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new rn(t),s,r;for(n.smoothChildTiming=yn(t.smoothChildTiming),Me.remove(n),n._dp=0,n._time=n._tTime=Me._time,s=Me._first;s;)r=s._next,(e||!(!s._dur&&s instanceof Ue&&s.vars.onComplete===s._targets[0]))&&oi(n,s,s._start-s._delay),s=r;return oi(Me,n,0),n},context:function(t,e){return t?new cf(t,e):xe},matchMedia:function(t){return new Jg(t)},matchMediaRefresh:function(){return ys.forEach(function(t){var e=t.conditions,n,s;for(s in e)e[s]&&(e[s]=!1,n=1);n&&t.revert()})||Gr()},addEventListener:function(t,e){var n=Wa[t]||(Wa[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Wa[t],s=n&&n.indexOf(e);s>=0&&n.splice(s,1)},utils:{wrap:Rg,wrapYoyo:Cg,distribute:qd,random:Jd,snap:jd,normalize:Ag,getUnit:Ze,clamp:bg,splitColor:nf,toArray:Hn,selector:Wc,mapRange:Qd,pipe:Tg,unitize:Eg,interpolate:Pg,shuffle:Zd},install:Od,effects:Ic,ticker:vn,updateRoot:rn.updateRoot,plugins:xn,globalTimeline:Me,core:{PropTween:pn,globals:Bd,Tween:Ue,Timeline:rn,Animation:Vr,getCache:Xi,_removeLinkedListItem:to,reverting:function(){return $e},context:function(t){return t&&xe&&(xe.data.push(t),t._ctx=xe),xe},suppressOverwrites:function(t){return $c=t}}};fn("to,from,fromTo,delayedCall,set,killTweensOf",function(i){return Ja[i]=Ue[i]});vn.add(rn.updateRoot);Ws=Ja.to({},{duration:0});var Kg=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},Qg=function(t,e){var n=t._targets,s,r,a;for(s in e)for(r=n.length;r--;)a=t._ptLookup[r][s],a&&(a=a.d)&&(a._pt&&(a=Kg(a,s)),a&&a.modifier&&a.modifier(e[s],t,n[r],s))},Bc=function(t,e){return{name:t,headless:1,rawVars:1,init:function(s,r,a){a._onInit=function(o){var l,c;if(ke(r)&&(l={},fn(r,function(h){return l[h]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}Qg(o,r)}}}},on=Ja.registerPlugin({name:"attr",init:function(t,e,n,s,r){var a,o,l;this.tween=n;for(a in e)l=t.getAttribute(a)||"",o=this.add(t,"setAttribute",(l||0)+"",e[a],s,r,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(t,e){for(var n=e._pt;n;)$e?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},Bc("roundProps",Xc),Bc("modifiers"),Bc("snap",jd))||Ja;Ue.version=rn.version=on.version="3.15.1";Fd=1;Zc()&&Zs();var t_=Qt.Power0,e_=Qt.Power1,n_=Qt.Power2,i_=Qt.Power3,s_=Qt.Power4,r_=Qt.Linear,a_=Qt.Quad,o_=Qt.Cubic,l_=Qt.Quart,c_=Qt.Quint,h_=Qt.Strong,u_=Qt.Elastic,d_=Qt.Back,f_=Qt.SteppedEase,p_=Qt.Bounce,m_=Qt.Sine,g_=Qt.Expo,__=Qt.Circ;var hf,Zi,Js,_h,As,x_,uf,xh,v_=function(){return typeof window<"u"},Ci={},Es=180/Math.PI,Ks=Math.PI/180,js=Math.atan2,df=1e8,vh=/([A-Z])/g,y_=/(left|right|width|margin|padding|x)/i,S_=/[\s,\(]\S/,ci={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},fh=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},M_=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},b_=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},w_=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},T_=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},yf=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Sf=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},E_=function(t,e,n){return t.style[e]=n},A_=function(t,e,n){return t.style.setProperty(e,n)},R_=function(t,e,n){return t._gsap[e]=n},C_=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},P_=function(t,e,n,s,r){var a=t._gsap;a.scaleX=a.scaleY=n,a.renderTransform(r,a)},D_=function(t,e,n,s,r){var a=t._gsap;a[e]=n,a.renderTransform(r,a)},be="transform",Mn=be+"Origin",U_=function i(t,e){var n=this,s=this.target,r=s.style,a=s._gsap;if(t in Ci&&r){if(this.tfm=this.tfm||{},t!=="transform")t=ci[t]||t,~t.indexOf(",")?t.split(",").forEach(function(o){return n.tfm[o]=Ri(s,o)}):this.tfm[t]=a.x?a[t]:Ri(s,t),t===Mn&&(this.tfm.zOrigin=a.zOrigin);else return ci.transform.split(",").forEach(function(o){return i.call(n,o,e)});if(this.props.indexOf(be)>=0)return;a.svg&&(this.svgo=s.getAttribute("data-svg-origin"),this.props.push(Mn,e,"")),t=be}(r||e)&&this.props.push(t,e,r[t])},Mf=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},I_=function(){var t=this.props,e=this.target,n=e.style,s=e._gsap,r,a;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?e[t[r]](t[r+2]):e[t[r]]=t[r+2]:t[r+2]?n[t[r]]=t[r+2]:n.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(vh,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)s[a]=this.tfm[a];s.svg&&(s.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=xh(),(!r||!r.isStart)&&!n[be]&&(Mf(n),s.zOrigin&&n[Mn]&&(n[Mn]+=" "+s.zOrigin+"px",s.zOrigin=0,s.renderTransform()),s.uncache=1)}},bf=function(t,e){var n={target:t,props:[],revert:I_,save:U_};return t._gsap||on.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(s){return n.save(s)}),n},wf,ph=function(t,e){var n=Zi.createElementNS?Zi.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Zi.createElement(t);return n&&n.style?n:Zi.createElement(t)},Dn=function i(t,e,n){var s=getComputedStyle(t);return s[e]||s.getPropertyValue(e.replace(vh,"-$1").toLowerCase())||s.getPropertyValue(e)||!n&&i(t,Qs(e)||e,1)||""},ff="O,Moz,ms,Ms,Webkit".split(","),Qs=function(t,e,n){var s=e||As,r=s.style,a=5;if(t in r&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);a--&&!(ff[a]+t in r););return a<0?null:(a===3?"ms":a>=0?ff[a]:"")+t},mh=function(){v_()&&window.document&&(hf=window,Zi=hf.document,Js=Zi.documentElement,As=ph("div")||{style:{}},x_=ph("div"),be=Qs(be),Mn=be+"Origin",As.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",wf=!!Qs("perspective"),xh=on.core.reverting,_h=1)},pf=function(t){var e=t.ownerSVGElement,n=ph("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),s=t.cloneNode(!0),r;s.style.display="block",n.appendChild(s),Js.appendChild(n);try{r=s.getBBox()}catch{}return n.removeChild(s),Js.removeChild(n),r},mf=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},Tf=function(t){var e,n;try{e=t.getBBox()}catch{e=pf(t),n=1}return e&&(e.width||e.height)||n||(e=pf(t)),e&&!e.width&&!e.x&&!e.y?{x:+mf(t,["x","cx","x1"])||0,y:+mf(t,["y","cy","y1"])||0,width:0,height:0}:e},Ef=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Tf(t))},ji=function(t,e){if(e){var n=t.style,s;e in Ci&&e!==Mn&&(e=be),n.removeProperty?(s=e.substr(0,2),(s==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(s==="--"?e:e.replace(vh,"-$1").toLowerCase())):n.removeAttribute(e)}},qi=function(t,e,n,s,r,a){var o=new pn(t._pt,e,n,0,1,a?Sf:yf);return t._pt=o,o.b=s,o.e=r,t._props.push(n),o},gf={deg:1,rad:1,turn:1},L_={grid:1,flex:1},Ji=function i(t,e,n,s){var r=parseFloat(n)||0,a=(n+"").trim().substr((r+"").length)||"px",o=As.style,l=y_.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),u=100,d=s==="px",f=s==="%",p,g,m,_;if(s===a||!r||gf[s]||gf[a])return r;if(a!=="px"&&!d&&(r=i(t,e,n,"px")),_=t.getCTM&&Ef(t),(f||a==="%")&&(Ci[e]||~e.indexOf("adius")))return p=_?t.getBBox()[l?"width":"height"]:t[h],Ae(f?r/p*u:r/100*p);if(o[l?"width":"height"]=u+(d?a:s),g=s!=="rem"&&~e.indexOf("adius")||s==="em"&&t.appendChild&&!c?t:t.parentNode,_&&(g=(t.ownerSVGElement||{}).parentNode),(!g||g===Zi||!g.appendChild)&&(g=Zi.body),m=g._gsap,m&&f&&m.width&&l&&m.time===vn.time&&!m.uncache)return Ae(r/m.width*u);if(f&&(e==="height"||e==="width")){var v=t.style[e];t.style[e]=u+s,p=t[h],v?t.style[e]=v:ji(t,e)}else(f||a==="%")&&!L_[Dn(g,"display")]&&(o.position=Dn(t,"position")),g===t&&(o.position="static"),g.appendChild(As),p=As[h],g.removeChild(As),o.position="absolute";return l&&f&&(m=Xi(g),m.time=vn.time,m.width=g[h]),Ae(d?p*r/u:p&&r?u/p*r:0)},Ri=function(t,e,n,s){var r;return _h||mh(),e in ci&&e!=="transform"&&(e=ci[e],~e.indexOf(",")&&(e=e.split(",")[0])),Ci[e]&&e!=="transform"?(r=$r(t,s),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:ro(Dn(t,Mn))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||s||~(r+"").indexOf("calc("))&&(r=so[e]&&so[e](t,e,n)||Dn(t,e)||eh(t,e)||(e==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?Ji(t,e,r,n)+n:r},N_=function(t,e,n,s){if(!n||n==="none"){var r=Qs(e,t,1),a=r&&Dn(t,r,1);a&&a!==n?(e=r,n=a):e==="borderColor"&&(n=Dn(t,"borderTopColor"))}var o=new pn(this._pt,t.style,e,0,1,ch),l=0,c=0,h,u,d,f,p,g,m,_,v,S,M,b;if(o.b=n,o.e=s,n+="",s+="",s.substring(0,6)==="var(--"&&(s=Dn(t,s.substring(4,s.indexOf(")")))),s==="auto"&&(g=t.style[e],t.style[e]=s,s=Dn(t,e)||s,g?t.style[e]=g:ji(t,e)),h=[n,s],ih(h),n=h[0],s=h[1],d=n.match(Ss)||[],b=s.match(Ss)||[],b.length){for(;u=Ss.exec(s);)m=u[0],v=s.substring(l,u.index),p?p=(p+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(p=1),m!==(g=d[c++]||"")&&(f=parseFloat(g)||0,M=g.substr((f+"").length),m.charAt(1)==="="&&(m=Ms(f,m)+M),_=parseFloat(m),S=m.substr((_+"").length),l=Ss.lastIndex-S.length,S||(S=S||Sn.units[e]||M,l===s.length&&(s+=S,o.e+=S)),M!==S&&(f=Ji(t,e,g,S)||0),o._pt={_next:o._pt,p:v||c===1?v:",",s:f,c:_-f,m:p&&p<4||e==="zIndex"?Math.round:0});o.c=l<s.length?s.substring(l,s.length):""}else o.r=e==="display"&&s==="none"?Sf:yf;return jc.test(s)&&(o.e=0),this._pt=o,o},_f={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},F_=function(t){var e=t.split(" "),n=e[0],s=e[1]||"50%";return(n==="top"||n==="bottom"||s==="left"||s==="right")&&(t=n,n=s,s=t),e[0]=_f[n]||n,e[1]=_f[s]||s,e.join(" ")},O_=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,s=n.style,r=e.u,a=n._gsap,o,l,c;if(r==="all"||r===!0)s.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)o=r[c],Ci[o]&&(l=1,o=o==="transformOrigin"?Mn:be),ji(n,o);l&&(ji(n,be),a&&(a.svg&&n.removeAttribute("transform"),s.scale=s.rotate=s.translate="none",$r(n,1),a.uncache=1,Mf(s)))}},so={clearProps:function(t,e,n,s,r){if(r.data!=="isFromStart"){var a=t._pt=new pn(t._pt,e,n,0,0,O_);return a.u=s,a.pr=-10,a.tween=r,t._props.push(n),1}}},Yr=[1,0,0,1,0,0],Af={},Rf=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},xf=function(t){var e=Dn(t,be);return Rf(e)?Yr:e.substr(7).match(qc).map(Ae)},yh=function(t,e){var n=t._gsap||Xi(t),s=t.style,r=xf(t),a,o,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Yr:r):(r===Yr&&!t.offsetParent&&t!==Js&&!n.svg&&(l=s.display,s.display="block",a=t.parentNode,(!a||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,o=t.nextElementSibling,Js.appendChild(t)),r=xf(t),l?s.display=l:ji(t,"display"),c&&(o?a.insertBefore(t,o):a?a.appendChild(t):Js.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},gh=function(t,e,n,s,r,a){var o=t._gsap,l=r||yh(t,!0),c=o.xOrigin||0,h=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=l[0],p=l[1],g=l[2],m=l[3],_=l[4],v=l[5],S=e.split(" "),M=parseFloat(S[0])||0,b=parseFloat(S[1])||0,y,x,w,P;n?l!==Yr&&(x=f*m-p*g)&&(w=M*(m/x)+b*(-g/x)+(g*v-m*_)/x,P=M*(-p/x)+b*(f/x)-(f*v-p*_)/x,M=w,b=P):(y=Tf(t),M=y.x+(~S[0].indexOf("%")?M/100*y.width:M),b=y.y+(~(S[1]||S[0]).indexOf("%")?b/100*y.height:b)),s||s!==!1&&o.smooth?(_=M-c,v=b-h,o.xOffset=u+(_*f+v*g)-_,o.yOffset=d+(_*p+v*m)-v):o.xOffset=o.yOffset=0,o.xOrigin=M,o.yOrigin=b,o.smooth=!!s,o.origin=e,o.originIsAbsolute=!!n,t.style[Mn]="0px 0px",a&&(qi(a,o,"xOrigin",c,M),qi(a,o,"yOrigin",h,b),qi(a,o,"xOffset",u,o.xOffset),qi(a,o,"yOffset",d,o.yOffset)),t.setAttribute("data-svg-origin",M+" "+b)},$r=function(t,e){var n=t._gsap||new sh(t);if("x"in n&&!e&&!n.uncache)return n;var s=t.style,r=n.scaleX<0,a="px",o="deg",l=getComputedStyle(t),c=Dn(t,Mn)||"0",h,u,d,f,p,g,m,_,v,S,M,b,y,x,w,P,C,N,B,I,D,L,z,O,Y,W,tt,ut,mt,Gt,$,lt;return h=u=d=g=m=_=v=S=M=0,f=p=1,n.svg=!!(t.getCTM&&Ef(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(s[be]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[be]!=="none"?l[be]:"")),s.scale=s.rotate=s.translate="none"),x=yh(t,n.svg),n.svg&&(n.uncache?(Y=t.getBBox(),c=n.xOrigin-Y.x+"px "+(n.yOrigin-Y.y)+"px",O=""):O=!e&&t.getAttribute("data-svg-origin"),gh(t,O||c,!!O||n.originIsAbsolute,n.smooth!==!1,x)),b=n.xOrigin||0,y=n.yOrigin||0,x!==Yr&&(N=x[0],B=x[1],I=x[2],D=x[3],h=L=x[4],u=z=x[5],x.length===6?(f=Math.sqrt(N*N+B*B),p=Math.sqrt(D*D+I*I),g=N||B?js(B,N)*Es:0,v=I||D?js(I,D)*Es+g:0,v&&(p*=Math.abs(Math.cos(v*Ks))),n.svg&&(h-=b-(b*N+y*I),u-=y-(b*B+y*D))):(lt=x[6],Gt=x[7],tt=x[8],ut=x[9],mt=x[10],$=x[11],h=x[12],u=x[13],d=x[14],w=js(lt,mt),m=w*Es,w&&(P=Math.cos(-w),C=Math.sin(-w),O=L*P+tt*C,Y=z*P+ut*C,W=lt*P+mt*C,tt=L*-C+tt*P,ut=z*-C+ut*P,mt=lt*-C+mt*P,$=Gt*-C+$*P,L=O,z=Y,lt=W),w=js(-I,mt),_=w*Es,w&&(P=Math.cos(-w),C=Math.sin(-w),O=N*P-tt*C,Y=B*P-ut*C,W=I*P-mt*C,$=D*C+$*P,N=O,B=Y,I=W),w=js(B,N),g=w*Es,w&&(P=Math.cos(w),C=Math.sin(w),O=N*P+B*C,Y=L*P+z*C,B=B*P-N*C,z=z*P-L*C,N=O,L=Y),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,_=180-_),f=Ae(Math.sqrt(N*N+B*B+I*I)),p=Ae(Math.sqrt(z*z+lt*lt)),w=js(L,z),v=Math.abs(w)>2e-4?w*Es:0,M=$?1/($<0?-$:$):0),n.svg&&(O=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!Rf(Dn(t,be)),O&&t.setAttribute("transform",O))),Math.abs(v)>90&&Math.abs(v)<270&&(r?(f*=-1,v+=g<=0?180:-180,g+=g<=0?180:-180):(p*=-1,v+=v<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+a,n.y=u-((n.yPercent=u&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-u)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+a,n.z=d+a,n.scaleX=Ae(f),n.scaleY=Ae(p),n.rotation=Ae(g)+o,n.rotationX=Ae(m)+o,n.rotationY=Ae(_)+o,n.skewX=v+o,n.skewY=S+o,n.transformPerspective=M+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(s[Mn]=ro(c)),n.xOffset=n.yOffset=0,n.force3D=Sn.force3D,n.renderTransform=n.svg?z_:wf?Cf:B_,n.uncache=0,n},ro=function(t){return(t=t.split(" "))[0]+" "+t[1]},dh=function(t,e,n){var s=Ze(e);return Ae(parseFloat(e)+parseFloat(Ji(t,"x",n+"px",s)))+s},B_=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Cf(t,e)},ws="0deg",Xr="0px",Ts=") ",Cf=function(t,e){var n=e||this,s=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,h=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,g=n.scaleY,m=n.transformPerspective,_=n.force3D,v=n.target,S=n.zOrigin,M="",b=_==="auto"&&t&&t!==1||_===!0;if(S&&(u!==ws||h!==ws)){var y=parseFloat(h)*Ks,x=Math.sin(y),w=Math.cos(y),P;y=parseFloat(u)*Ks,P=Math.cos(y),a=dh(v,a,x*P*-S),o=dh(v,o,-Math.sin(y)*-S),l=dh(v,l,w*P*-S+S)}m!==Xr&&(M+="perspective("+m+Ts),(s||r)&&(M+="translate("+s+"%, "+r+"%) "),(b||a!==Xr||o!==Xr||l!==Xr)&&(M+=l!==Xr||b?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+Ts),c!==ws&&(M+="rotate("+c+Ts),h!==ws&&(M+="rotateY("+h+Ts),u!==ws&&(M+="rotateX("+u+Ts),(d!==ws||f!==ws)&&(M+="skew("+d+", "+f+Ts),(p!==1||g!==1)&&(M+="scale("+p+", "+g+Ts),v.style[be]=M||"translate(0, 0)"},z_=function(t,e){var n=e||this,s=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,h=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,g=n.yOrigin,m=n.xOffset,_=n.yOffset,v=n.forceCSS,S=parseFloat(a),M=parseFloat(o),b,y,x,w,P;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=Ks,c*=Ks,b=Math.cos(l)*u,y=Math.sin(l)*u,x=Math.sin(l-c)*-d,w=Math.cos(l-c)*d,c&&(h*=Ks,P=Math.tan(c-h),P=Math.sqrt(1+P*P),x*=P,w*=P,h&&(P=Math.tan(h),P=Math.sqrt(1+P*P),b*=P,y*=P)),b=Ae(b),y=Ae(y),x=Ae(x),w=Ae(w)):(b=u,w=d,y=x=0),(S&&!~(a+"").indexOf("px")||M&&!~(o+"").indexOf("px"))&&(S=Ji(f,"x",a,"px"),M=Ji(f,"y",o,"px")),(p||g||m||_)&&(S=Ae(S+p-(p*b+g*x)+m),M=Ae(M+g-(p*y+g*w)+_)),(s||r)&&(P=f.getBBox(),S=Ae(S+s/100*P.width),M=Ae(M+r/100*P.height)),P="matrix("+b+","+y+","+x+","+w+","+S+","+M+")",f.setAttribute("transform",P),v&&(f.style[be]=P)},k_=function(t,e,n,s,r){var a=360,o=ke(r),l=parseFloat(r)*(o&&~r.indexOf("rad")?Es:1),c=l-s,h=s+c+"deg",u,d;return o&&(u=r.split("_")[1],u==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),u==="cw"&&c<0?c=(c+a*df)%a-~~(c/a)*a:u==="ccw"&&c>0&&(c=(c-a*df)%a-~~(c/a)*a)),t._pt=d=new pn(t._pt,e,n,s,c,M_),d.e=h,d.u="deg",t._props.push(n),d},vf=function(t,e){for(var n in e)t[n]=e[n];return t},H_=function(t,e,n){var s=vf({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,h,u,d,f,p;s.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[be]=e,o=$r(n,1),ji(n,be),n.setAttribute("transform",c)):(c=getComputedStyle(n)[be],a[be]=e,o=$r(n,1),a[be]=c);for(l in Ci)c=s[l],h=o[l],c!==h&&r.indexOf(l)<0&&(f=Ze(c),p=Ze(h),u=f!==p?Ji(n,l,c,p):parseFloat(c),d=parseFloat(h),t._pt=new pn(t._pt,o,l,u,d-u,fh),t._pt.u=p||0,t._props.push(l));vf(o,s)};fn("padding,margin,Width,Radius",function(i,t){var e="Top",n="Right",s="Bottom",r="Left",a=(t<3?[e,n,s,r]:[e+r,e+n,s+n,s+r]).map(function(o){return t<2?i+o:"border"+o+i});so[t>1?"border"+i:i]=function(o,l,c,h,u){var d,f;if(arguments.length<4)return d=a.map(function(p){return Ri(o,p,c)}),f=d.join(" "),f.split(d[0]).length===5?d[0]:f;d=(h+"").split(" "),f={},a.forEach(function(p,g){return f[p]=d[g]=d[g]||d[(g-1)/2|0]}),o.init(l,f,u)}});var Sh={name:"css",register:mh,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,s,r){var a=this._props,o=t.style,l=n.vars.startAt,c,h,u,d,f,p,g,m,_,v,S,M,b,y,x,w,P;_h||mh(),this.styles=this.styles||bf(t),w=this.styles.props,this.tween=n;for(g in e)if(g!=="autoRound"&&(h=e[g],!(xn[g]&&ah(g,e,n,s,t,r)))){if(f=typeof h,p=so[g],f==="function"&&(h=h.call(n,s,t,r),f=typeof h),f==="string"&&~h.indexOf("random(")&&(h=qs(h)),p)p(this,t,g,h,n)&&(x=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(g)+"").trim(),h+="",Ei.lastIndex=0,Ei.test(c)||(m=Ze(c),_=Ze(h),_?m!==_&&(c=Ji(t,g,c,_)+_):m&&(h+=m)),this.add(o,"setProperty",c,h,s,r,0,0,g),a.push(g),w.push(g,0,o[g]);else if(f!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,s,t,r):l[g],ke(c)&&~c.indexOf("random(")&&(c=qs(c)),Ze(c+"")||c==="auto"||(c+=Sn.units[g]||Ze(Ri(t,g))||""),(c+"").charAt(1)==="="&&(c=Ri(t,g))):c=Ri(t,g),d=parseFloat(c),v=f==="string"&&h.charAt(1)==="="&&h.substr(0,2),v&&(h=h.substr(2)),u=parseFloat(h),g in ci&&(g==="autoAlpha"&&(d===1&&Ri(t,"visibility")==="hidden"&&u&&(d=0),w.push("visibility",0,o.visibility),qi(this,o,"visibility",d?"inherit":"hidden",u?"inherit":"hidden",!u)),g!=="scale"&&g!=="transform"&&(g=ci[g],~g.indexOf(",")&&(g=g.split(",")[0]))),S=g in Ci,S){if(this.styles.save(g),P=h,f==="string"&&h.substring(0,6)==="var(--"){if(h=Dn(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var C=t.style.perspective;t.style.perspective=h,h=Dn(t,"perspective"),C?t.style.perspective=C:ji(t,"perspective")}u=parseFloat(h)}if(M||(b=t._gsap,b.renderTransform&&!e.parseTransform||$r(t,e.parseTransform),y=e.smoothOrigin!==!1&&b.smooth,M=this._pt=new pn(this._pt,o,be,0,1,b.renderTransform,b,0,-1),M.dep=1),g==="scale")this._pt=new pn(this._pt,b,"scaleY",b.scaleY,(v?Ms(b.scaleY,v+u):u)-b.scaleY||0,fh),this._pt.u=0,a.push("scaleY",g),g+="X";else if(g==="transformOrigin"){w.push(Mn,0,o[Mn]),h=F_(h),b.svg?gh(t,h,0,y,0,this):(_=parseFloat(h.split(" ")[2])||0,_!==b.zOrigin&&qi(this,b,"zOrigin",b.zOrigin,_),qi(this,o,g,ro(c),ro(h)));continue}else if(g==="svgOrigin"){gh(t,h,1,y,0,this);continue}else if(g in Af){k_(this,b,g,d,v?Ms(d,v+h):h);continue}else if(g==="smoothOrigin"){qi(this,b,"smooth",b.smooth,h);continue}else if(g==="force3D"){b[g]=h;continue}else if(g==="transform"){H_(this,h,t);continue}}else g in o||(g=Qs(g)||g);if(S||(u||u===0)&&(d||d===0)&&!S_.test(h)&&g in o)m=(c+"").substr((d+"").length),u||(u=0),_=Ze(h)||(g in Sn.units?Sn.units[g]:m),m!==_&&(d=Ji(t,g,c,_)),this._pt=new pn(this._pt,S?b:o,g,d,(v?Ms(d,v+u):u)-d,!S&&(_==="px"||g==="zIndex")&&e.autoRound!==!1?T_:fh),this._pt.u=_||0,S&&P!==h?(this._pt.b=c,this._pt.e=P,this._pt.r=w_):m!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=b_);else if(g in o)N_.call(this,t,g,c,v?v+h:h);else if(g in t)this.add(t,g,c||t[g],v?v+h:h,s,r);else if(g!=="parseTransform"){Qa(g,h);continue}S||(g in o?w.push(g,0,o[g]):typeof t[g]=="function"?w.push(g,2,t[g]()):w.push(g,1,c||t[g])),a.push(g)}}x&&uh(this)},render:function(t,e){if(e.tween._time||!xh())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Ri,aliases:ci,getSetter:function(t,e,n){var s=ci[e];return s&&s.indexOf(",")<0&&(e=s),e in Ci&&e!==Mn&&(t._gsap.x||Ri(t,"x"))?n&&uf===n?e==="scale"?C_:R_:(uf=n||{})&&(e==="scale"?P_:D_):t.style&&!Ka(t.style[e])?E_:~e.indexOf("-")?A_:io(t,e)},core:{_removeProperty:ji,_getMatrix:yh}};on.utils.checkPrefix=Qs;on.core.getStyleSaver=bf;(function(i,t,e,n){var s=fn(i+","+t+","+e,function(r){Ci[r]=1});fn(t,function(r){Sn.units[r]="deg",Af[r]=1}),ci[s[13]]=i+","+t,fn(n,function(r){var a=r.split(":");ci[a[1]]=s[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");fn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(i){Sn.units[i]="px"});on.registerPlugin(Sh);var qn=on.registerPlugin(Sh)||on,e1=qn.core.Tween;var Pf="1.3.32";function Nf(i,t,e){return Math.max(i,Math.min(t,e))}function V_(i,t,e){return(1-e)*i+e*t}function G_(i,t,e,n){return V_(i,t,1-Math.exp(-e*n))}function Df(i,t){return(i%t+t)%t}var W_=.05,X_=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(i){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=i;let e=Nf(0,this.currentTime/this.duration,1);t=e>=1;let n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=G_(this.value,this.to,this.lerp*60,i),Math.abs(this.to-this.value)<W_&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(i,t,{lerp:e,duration:n,easing:s,onStart:r,onUpdate:a}){this.from=this.value=i,this.to=t,this.lerp=e,this.duration=n,this.easing=s,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=a}};function Y_(i,t){let e;return function(...n){clearTimeout(e),e=setTimeout(()=>{e=void 0,i.apply(this,n)},t)}}var $_=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(i,t,{autoResize:e=!0,debounce:n=250}={}){this.wrapper=i,this.content=t,e&&(this.debouncedResize=Y_(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Ff=class{events={};emit(i,...t){let e=this.events[i]||[];for(let n=0,s=e.length;n<s;n++)e[n]?.(...t)}on(i,t){return this.events[i]?this.events[i].push(t):this.events[i]=[t],()=>{this.events[i]=this.events[i]?.filter(e=>t!==e)}}off(i,t){this.events[i]=this.events[i]?.filter(e=>t!==e)}destroy(){this.events={}}},Uf=40,Z_=.875,q_=new Set(["button","checkbox","image","reset","submit"]);function j_(i,t){return i instanceof HTMLElement?i.matches("button, summary")||i instanceof HTMLInputElement&&q_.has(i.type)?t===" ":i.isContentEditable||i.matches("input, textarea, select, video, audio, embed, object")||i.localName.includes("-")&&!i.shadowRoot:!1}function J_({key:i,shiftKey:t},e,n,s){if(t&&i!==" ")return;let r=e*Z_;if(i==="ArrowUp")return{deltaX:0,deltaY:-40};if(i==="ArrowDown")return{deltaX:0,deltaY:Uf};if(i==="ArrowLeft")return{deltaX:-40,deltaY:0};if(i==="ArrowRight")return{deltaX:Uf,deltaY:0};if(i==="PageUp")return{deltaX:0,deltaY:-r};if(i==="PageDown")return{deltaX:0,deltaY:r};if(i===" ")return{deltaX:0,deltaY:t?-r:r};if(i==="Home")return{deltaX:0,deltaY:-n};if(i==="End")return{deltaX:0,deltaY:s-n}}var K_=100/6,Ki={passive:!1};function If(i,t){return i===1?K_:i===2?t:1}var Q_=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new Ff;constructor(i,t={wheelMultiplier:1,touchMultiplier:1}){this.element=i,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Ki),this.element.addEventListener("touchstart",this.onTouchStart,Ki),this.element.addEventListener("touchmove",this.onTouchMove,Ki),this.element.addEventListener("touchend",this.onTouchEnd,Ki)}on(i,t){return this.emitter.on(i,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Ki),this.element.removeEventListener("touchstart",this.onTouchStart,Ki),this.element.removeEventListener("touchmove",this.onTouchMove,Ki),this.element.removeEventListener("touchend",this.onTouchEnd,Ki)}onTouchStart=i=>{let{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:i})};onTouchMove=i=>{let{clientX:t,clientY:e}=i.targetTouches?i.targetTouches[0]:i,n=-(t-this.touchStart.x)*this.options.touchMultiplier,s=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:s},this.emitter.emit("scroll",{deltaX:n,deltaY:s,event:i})};onTouchEnd=i=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:i})};onWheel=i=>{let{deltaMode:t}=i,{deltaX:e,deltaY:n}=i,s=If(t,this.window.width),r=If(t,this.window.height);e*=s,n*=r,e*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:n,event:i})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},Lf=i=>Math.min(1,1.001-2**(-10*i)),Zr=new WeakMap,Of=class Bf{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;_pressedNode=null;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new X_;emitter=new Ff;dimensions;virtualScroll;static get(t){return Zr.get(t)}constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:s=!0,syncTouch:r=!1,syncTouchLerp:a=.075,touchInertiaExponent:o=1.7,duration:l,easing:c,lerp:h=.1,infinite:u=!1,orientation:d="vertical",gestureOrientation:f=d==="horizontal"?"both":"vertical",touchMultiplier:p=1,wheelMultiplier:g=1,autoResize:m=!0,prevent:_,virtualScroll:v,overscroll:S=!0,autoRaf:M=!1,anchors:b=!1,autoToggle:y=!1,allowNestedScroll:x=!1,__experimental__naiveDimensions:w=!1,naiveDimensions:P=w,stopInertiaOnNavigate:C=!1,respectReducedMotion:N=!0,smoothKeyboard:B=!1}={}){window.lenisVersion=Pf,window.lenis||(window.lenis={}),window.lenis.version=Pf,d==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l=="number"&&typeof c!="function"?c=Lf:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:s,syncTouch:r,syncTouchLerp:a,touchInertiaExponent:o,duration:l,easing:c,lerp:h,infinite:u,gestureOrientation:f,orientation:d,touchMultiplier:p,wheelMultiplier:g,autoResize:m,prevent:_,virtualScroll:v,overscroll:S,autoRaf:M,anchors:b,autoToggle:y,allowNestedScroll:x,naiveDimensions:P,stopInertiaOnNavigate:C,respectReducedMotion:N,smoothKeyboard:B},this.dimensions=new $_(t,e,{autoResize:m}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new Q_(n,{touchMultiplier:p,wheelMultiplier:g}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Zr.set(this.rootElement,this)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),Zr.get(this.rootElement)===this&&Zr.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}onScrollEnd=t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()};setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}onClick=t=>{let e=t.composedPath().flatMap(s=>{if(!(s instanceof HTMLAnchorElement&&s.href))return[];try{return[new URL(s.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){let s=e.find(r=>n.host===r.host&&n.pathname===r.pathname&&r.hash);if(s){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:a}=s,o=document.getElementById(a.slice(1))?a:a.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(o,r);return}}if(this.options.stopInertiaOnNavigate&&e.some(s=>n.host===s.host&&n.pathname!==s.pathname)){this.internalReset();return}};onPointerDown=t=>{t.button===1&&this.internalReset()};onPress=t=>{t.target instanceof Node&&(this._pressedNode=new WeakRef(t.target))};onKeyDownCapture=()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)};onKeyDown=t=>{if(t.defaultPrevented||t.isComposing||t.ctrlKey||t.altKey||t.metaKey)return;let e=t.composedPath();if(j_(e[0],t.key))return;let n=this._pressedNode?.deref();if(e[0]===document.body&&n?.isConnected){e=[];for(let r=n;r;r=r.parentNode??r.host??null)e.push(r)}if(!e.includes(this.rootElement)||this.prefersReducedMotion)return;let s=J_(t,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?Df(this.targetScroll,this.limit):this.targetScroll,this.limit);s&&this.onVirtualScroll({...s,event:t},e)};isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let n=t.targetTouches[0]??t.changedTouches[0];if(!n)return!1;let s=e.getRangeAt(0).getClientRects();if(s.length===0)return!1;let r=s[0],a=s[s.length-1],o=40,l=Math.hypot(n.clientX-r.left,n.clientY-r.top)<=o,c=Math.hypot(n.clientX-a.right,n.clientY-a.bottom)<=o;return l||c}onVirtualScroll=(t,e=t.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:n,deltaY:s,event:r}=t;if(this.emitter.emit("virtual-scroll",{deltaX:n,deltaY:s,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let a=r.type.includes("touch"),o=r.type.includes("wheel"),l=r.type==="keydown";if(a&&this.isIos&&(r.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=r.type==="touchstart"||r.type==="touchmove";let c=n===0&&s===0;if(this.options.syncTouch&&a&&r.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let h=this.options.gestureOrientation==="vertical"&&s===0||this.options.gestureOrientation==="horizontal"&&n===0,u=this.options.allowNestedScroll==="smooth";if(c||h&&!u)return;let d=Math.abs(n)>=Math.abs(s)?"horizontal":"vertical";if(this._adopter&&d!==(this.isHorizontal?"horizontal":"vertical"))return;let f=e.slice(0,e.indexOf(this.rootElement)),p=this.options.prevent,g=y=>typeof p=="function"&&p?.(y)||y.hasAttribute?.("data-lenis-prevent")||d==="vertical"&&y.hasAttribute?.("data-lenis-prevent-vertical")||d==="horizontal"&&y.hasAttribute?.("data-lenis-prevent-horizontal")||a&&y.hasAttribute?.("data-lenis-prevent-touch")||o&&y.hasAttribute?.("data-lenis-prevent-wheel")||l&&y.hasAttribute?.("data-lenis-prevent-keyboard"),m=f.find(y=>y instanceof HTMLElement&&(g(y)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(y,{deltaX:n,deltaY:s})));if(m){u&&(o&&this.options.smoothWheel||a&&this.options.syncTouch)&&!f.slice(f.indexOf(m)).some(y=>y instanceof HTMLElement&&g(y))&&this.isNestedAdoptable(m)&&this.adoptNestedScroller(m,t);return}if(h)return;let _=this.options.syncTouch&&a||this.options.smoothWheel&&o||l,v=!_&&r.type==="touchmove"&&!r.cancelable;if(this.isStopped||this.isLocked&&!v){r.cancelable&&r.preventDefault();return}if(!_){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let S=s;this.options.gestureOrientation==="both"?S=Math.abs(s)>Math.abs(n)?s:n:this.options.gestureOrientation==="horizontal"&&(S=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?S:s)>0||this.animatedScroll===this.limit&&(this._adopter?S:s)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let M=a&&this.options.syncTouch,b=a&&r.type==="touchend";b&&(S=Math.sign(S)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+S,{programmatic:!1,...M?{lerp:b?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=e,n.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:n=!1,lock:s=!1,programmatic:r=!0,lerp:a=r?this.options.lerp:void 0,duration:o=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:h,force:u=!1,userData:d}={}){if(this.prefersReducedMotion&&(r?n=!0:(a=1,o=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!u)return;let f=t,p=e;if(typeof f=="string"&&["top","left","start","#"].includes(f))f=0;else if(typeof f=="string"&&["bottom","right","end"].includes(f))f=this.limit;else{let g=null;if(typeof f=="string"?(g=f.startsWith("#")?document.getElementById(f.slice(1)):document.querySelector(f),g||(f==="#top"?f=0:console.warn("Lenis: Target not found",f))):f instanceof Element&&(g=f),g){if(this.options.wrapper!==window){let b=this.rootElement.getBoundingClientRect();p-=this.isHorizontal?b.left:b.top}let m=g.getBoundingClientRect(),_=getComputedStyle(g),v=this.isHorizontal?Number.parseFloat(_.scrollMarginLeft):Number.parseFloat(_.scrollMarginTop),S=getComputedStyle(this.rootElement),M=this.isHorizontal?Number.parseFloat(S.scrollPaddingLeft):Number.parseFloat(S.scrollPaddingTop);f=(this.isHorizontal?m.left:m.top)+this.animatedScroll-(Number.isNaN(v)?0:v)-(Number.isNaN(M)?0:M)}}if(typeof f=="number"){if(f+=p,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let g=f-this.animatedScroll;g>this.limit/2?f-=this.limit:g<-this.limit/2&&(f+=this.limit)}}else f=Nf(0,f,this.limit);if(f===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=d??{},n){this.animatedScroll=this.targetScroll=f,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=f),typeof o=="number"&&typeof l!="function"?l=Lf:typeof l=="function"&&typeof o!="number"&&(o=1),this.animate.fromTo(this.animatedScroll,f,{duration:o,easing:l,lerp:a,onStart:()=>{s&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(g,m)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=g-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=g,this.setScroll(this.scroll),r&&(this.targetScroll=g),m||this.emit(),m&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(Zr.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){let n=getComputedStyle(t),s=["auto","overlay","scroll"].includes(n.overflowX)&&t.scrollWidth>t.clientWidth,r=["auto","overlay","scroll"].includes(n.overflowY)&&t.scrollHeight>t.clientHeight,a=s&&!r?"horizontal":"vertical",o=window.lenis?.horizontal,l=new Bf({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:a,gestureOrientation:a,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=o),this.nestedInstances.add(l),e.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:n}){let s=Date.now();t._lenis||(t._lenis={});let r=t._lenis,a,o,l,c,h,u,d,f,p,g;if(s-(r.time??0)>2e3){r.time=Date.now();let x=window.getComputedStyle(t);if(r.computedStyle=x,a=["auto","overlay","scroll"].includes(x.overflowX),o=["auto","overlay","scroll"].includes(x.overflowY),h=["auto"].includes(x.overscrollBehaviorX),u=["auto"].includes(x.overscrollBehaviorY),r.hasOverflowX=a,r.hasOverflowY=o,!(a||o))return!1;d=t.scrollWidth,f=t.scrollHeight,p=t.clientWidth,g=t.clientHeight,l=d>p,c=f>g,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=d,r.scrollHeight=f,r.clientWidth=p,r.clientHeight=g,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=u}else l=r.isScrollableX,c=r.isScrollableY,a=r.hasOverflowX,o=r.hasOverflowY,d=r.scrollWidth,f=r.scrollHeight,p=r.clientWidth,g=r.clientHeight,h=r.hasOverscrollBehaviorX,u=r.hasOverscrollBehaviorY;if(!(a&&l||o&&c))return!1;let m=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical",_,v,S,M,b,y;if(m==="horizontal")_=Math.round(t.scrollLeft),v=d-p,S=e,M=a,b=l,y=h;else if(m==="vertical")_=Math.round(t.scrollTop),v=f-g,S=n,M=o,b=c,y=u;else return!1;return!y&&(_>=v||_<=0)?!0:(S>0?_<v:_>0)&&M&&b}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?Df(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};var cp=0,Jh=1,hp=2;var ma=1,up=2,wr=3,hs=0,mn=1,wn=2,Fs=0,Tr=1,Kh=2,Qh=3,tu=4,ul=5;var Os=100,dp=101,fp=102,pp=103,mp=104,gp=200,dl=201,_p=202,xp=203,eu=204,ga=205,vp=206,yp=207,Sp=208,Mp=209,bp=210,wp=211,Tp=212,Ep=213,Ap=214,Lo=0,No=1,Fo=2,pr=3,Oo=4,Bo=5,zo=6,ko=7,nu=0,Rp=1,Cp=2,_i=0,iu=1,su=2,ru=3,au=4,ou=5,lu=6,_a=7;var cu=300,Bi=301,us=302,xa=303,va=304,mr=1e3,di=1001,Ho=1002,we=1003,fl=1004;var hu=1005;var Ke=1006,Pp=1007;var Bs=1008;var On=1009,uu=1010,du=1011,Er=1012,pl=1013,ei=1014,Tn=1015,ni=1016,ml=1017,gl=1018,zs=1020,fu=35902,pu=35899,mu=1021,gu=1022,ii=1023,pi=1026,xi=1027,_u=1028,_l=1029,ds=1030,xl=1031;var vl=1033,ya=33776,Sa=33777,Ma=33778,ba=33779,yl=35840,Sl=35841,Ml=35842,bl=35843,wl=36196,Tl=37492,El=37496,Al=37488,Rl=37489,wa=37490,Cl=37491,Pl=37808,Dl=37809,Ul=37810,Il=37811,Ll=37812,Nl=37813,Fl=37814,Ol=37815,Bl=37816,zl=37817,kl=37818,Hl=37819,Vl=37820,Gl=37821,Wl=36492,Xl=36494,Yl=36495,$l=36283,Zl=36284,Ta=36285,ql=36286;var Qr=2300,Vo=2301,Uo=2302,Xh=2303,Yh=2400,$h=2401,Zh=2402;var Dp=3200;var xu=0,Up=1,si="",qe="srgb",ta="srgb-linear",ea="linear",ae="srgb";var Io=7680;var Ip=519,Lp=512,Np=513,Fp=514,vu=515,Op=516,Bp=517,yu=518,Su=519,zp=35044;var Mu="300 es",Gn=2e3,na=2001;function tx(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var ex={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ex.Float16Array=Float16Array);function nx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kp(){let i=ia("canvas");return i.style.display="block",i}var zf={},gr=null;function bu(...i){let t="THREE."+i.shift();gr?gr("log",t,...i):console.log(t,...i)}function Hp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function zt(...i){i=Hp(i);let t="THREE."+i.shift();if(gr)gr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ft(...i){i=Hp(i);let t="THREE."+i.shift();if(gr)gr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function fi(...i){let t=i.join(" ");t in zf||(zf[t]=!0,zt(...i))}function Vp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Gp={[Lo]:Lo,[Fo]:zo,[Oo]:Oo,[pr]:Bo,[No]:No,[zo]:Fo,[ko]:ko,[Bo]:pr},mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mh=Math.PI/180,Go=180/Math.PI;function Ea(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function jt(i,t,e){return Math.max(t,Math.min(e,i))}function ix(i,t){return(i%t+t)%t}function bh(i,t,e){return(1-e)*i+e*t}function jl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function wu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sx(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=wu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function rx(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=wu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Vt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],g=r[a+3];if(u!==g||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*g;m<0&&(d=-d,f=-f,p=-p,g=-g,m=-m);let _=1-o;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);_=Math.sin(_*v)/S,o=Math.sin(o*v)/S,l=l*_+d*o,c=c*_+f*o,h=h*_+p*o,u=u*_+g*o}else{l=l*_+d*o,c=c*_+f*o,h=h*_+p*o,u=u*_+g*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wh.copy(this).projectOnVector(t),this.sub(wh)}reflect(t){return this.sub(wh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wh=new k,kf=new bn,Ht=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],g=s[0],m=s[3],_=s[6],v=s[1],S=s[4],M=s[7],b=s[2],y=s[5],x=s[8];return r[0]=a*g+o*v+l*b,r[3]=a*m+o*S+l*y,r[6]=a*_+o*M+l*x,r[1]=c*g+h*v+u*b,r[4]=c*m+h*S+u*y,r[7]=c*_+h*M+u*x,r[2]=d*g+f*v+p*b,r[5]=d*m+f*S+p*y,r[8]=d*_+f*M+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=u*g,t[1]=(s*c-h*n)*g,t[2]=(o*n-s*a)*g,t[3]=d*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=f*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Th.makeScale(t,e)),this}rotate(t){return fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Th.makeRotation(-t)),this}translate(t,e){return fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Th.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Th=new Ht,Hf=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vf=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ax(){let i={enabled:!0,workingColorSpace:ta,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ae&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ae&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===si?ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ta]:{primaries:t,whitePoint:n,transfer:ea,toXYZ:Hf,fromXYZ:Vf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:Hf,fromXYZ:Vf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),i}var Kt=ax();function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var tr,Wo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{tr===void 0&&(tr=ia("canvas")),tr.width=t.width,tr.height=t.height;let s=tr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=tr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ia("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ni(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ox=0,_r=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=Ea(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Eh(s[a].image)):r.push(Eh(s[a]))}else r=Eh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Eh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var lx=0,Ah=new k,Qe=class i extends mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=di,s=di,r=Ke,a=Bs,o=ii,l=On,c=i.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lx++}),this.uuid=Ea(),this.name="",this.source=new _r(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mr:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case Ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mr:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case Ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=cu;Qe.DEFAULT_ANISOTROPY=1;var fe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=jt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],g=l[2],m=l[6],_=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(f+1)/2,b=(_+1)/2,y=(h+d)/4,x=(u+g)/4,w=(p+m)/4;return S>M&&S>b?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=y/n,r=x/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=y/s,r=w/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=w/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-g)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xo=class extends mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Qe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new _r(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends Xo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},sa=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yo=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var se=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,g,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,g,m){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=u,_[14]=d,_[3]=f,_[7]=p,_[11]=g,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/er.setFromMatrixColumn(t,0).length(),r=1/er.setFromMatrixColumn(t,1).length(),a=1/er.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,g=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-g*c,e[9]=-o*l,e[2]=g-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,g=c*u;e[0]=d+g*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=g+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,g=c*u;e[0]=d-g*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=g-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,g=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,g=o*c;e[0]=l*h,e[4]=g-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-g*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,g=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cx,t,hx)}lookAt(t,e,n){let s=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Qi.crossVectors(n,Un),Qi.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Qi.crossVectors(n,Un)),Qi.normalize(),ao.crossVectors(Un,Qi),s[0]=Qi.x,s[4]=ao.x,s[8]=Un.x,s[1]=Qi.y,s[5]=ao.y,s[9]=Un.y,s[2]=Qi.z,s[6]=ao.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],g=n[6],m=n[10],_=n[14],v=n[3],S=n[7],M=n[11],b=n[15],y=s[0],x=s[4],w=s[8],P=s[12],C=s[1],N=s[5],B=s[9],I=s[13],D=s[2],L=s[6],z=s[10],O=s[14],Y=s[3],W=s[7],tt=s[11],ut=s[15];return r[0]=a*y+o*C+l*D+c*Y,r[4]=a*x+o*N+l*L+c*W,r[8]=a*w+o*B+l*z+c*tt,r[12]=a*P+o*I+l*O+c*ut,r[1]=h*y+u*C+d*D+f*Y,r[5]=h*x+u*N+d*L+f*W,r[9]=h*w+u*B+d*z+f*tt,r[13]=h*P+u*I+d*O+f*ut,r[2]=p*y+g*C+m*D+_*Y,r[6]=p*x+g*N+m*L+_*W,r[10]=p*w+g*B+m*z+_*tt,r[14]=p*P+g*I+m*O+_*ut,r[3]=v*y+S*C+M*D+b*Y,r[7]=v*x+S*N+M*L+b*W,r[11]=v*w+S*B+M*z+b*tt,r[15]=v*P+S*I+M*O+b*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],g=t[7],m=t[11],_=t[15],v=l*f-c*d,S=o*f-c*u,M=o*d-l*u,b=a*f-c*h,y=a*d-l*h,x=a*u-o*h;return e*(g*v-m*S+_*M)-n*(p*v-m*b+_*y)+s*(p*S-g*b+_*x)-r*(p*M-g*y+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],g=t[13],m=t[14],_=t[15],v=e*o-n*a,S=e*l-s*a,M=e*c-r*a,b=n*l-s*o,y=n*c-r*o,x=s*c-r*l,w=h*g-u*p,P=h*m-d*p,C=h*_-f*p,N=u*m-d*g,B=u*_-f*g,I=d*_-f*m,D=v*I-S*B+M*N+b*C-y*P+x*w;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/D;return t[0]=(o*I-l*B+c*N)*L,t[1]=(s*B-n*I-r*N)*L,t[2]=(g*x-m*y+_*b)*L,t[3]=(d*y-u*x-f*b)*L,t[4]=(l*C-a*I-c*P)*L,t[5]=(e*I-s*C+r*P)*L,t[6]=(m*M-p*x-_*S)*L,t[7]=(h*x-d*M+f*S)*L,t[8]=(a*B-o*C+c*w)*L,t[9]=(n*C-e*B-r*w)*L,t[10]=(p*y-g*M+_*v)*L,t[11]=(u*M-h*y-f*v)*L,t[12]=(o*P-a*N-l*w)*L,t[13]=(e*N-n*P+s*w)*L,t[14]=(g*S-p*b-m*v)*L,t[15]=(h*b-u*S+d*v)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,g=a*h,m=a*u,_=o*u,v=l*c,S=l*h,M=l*u,b=n.x,y=n.y,x=n.z;return s[0]=(1-(g+_))*b,s[1]=(f+M)*b,s[2]=(p-S)*b,s[3]=0,s[4]=(f-M)*y,s[5]=(1-(d+_))*y,s[6]=(m+v)*y,s[7]=0,s[8]=(p+S)*x,s[9]=(m-v)*x,s[10]=(1-(d+g))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=er.set(s[0],s[1],s[2]).length(),o=er.set(s[4],s[5],s[6]).length(),l=er.set(s[8],s[9],s[10]).length();r<0&&(a=-a),jn.copy(this);let c=1/a,h=1/o,u=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,e.setFromRotationMatrix(jn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Gn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,g;if(l)p=r/(a-r),g=a*r/(a-r);else if(o===Gn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===na)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Gn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,g;if(l)p=1/(a-r),g=a/(a-r);else if(o===Gn)p=-2/(a-r),g=-(a+r)/(a-r);else if(o===na)p=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},er=new k,jn=new se,cx=new k(0,0,0),hx=new k(1,1,1),Qi=new k,ao=new k,Un=new k,Gf=new se,Wf=new bn,is=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wf.setFromEuler(this),this.setFromQuaternion(Wf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};is.DEFAULT_ORDER="XYZ";var ra=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ux=0,Xf=new k,nr=new bn,Pi=new se,oo=new k,qr=new k,dx=new k,fx=new bn,Yf=new k(1,0,0),$f=new k(0,1,0),Zf=new k(0,0,1),qf={type:"added"},px={type:"removed"},ir={type:"childadded",child:null},Rh={type:"childremoved",child:null},Ch=!0,Ph=!0,gi=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=Ea(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new is,n=new bn,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new Ht}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=Ch,this.matrixWorldAutoUpdate=Ph,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis(Yf,t)}rotateY(t){return this.rotateOnAxis($f,t)}rotateZ(t){return this.rotateOnAxis(Zf,t)}translateOnAxis(t,e){return Xf.copy(t).applyQuaternion(this.quaternion),this.position.add(Xf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yf,t)}translateY(t){return this.translateOnAxis($f,t)}translateZ(t){return this.translateOnAxis(Zf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?oo.copy(t):oo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(qr,oo,this.up):Pi.lookAt(oo,qr,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(Pi),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qf),ir.child=t,this.dispatchEvent(ir),ir.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(px),Rh.child=t,this.dispatchEvent(Rh),Rh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qf),ir.child=t,this.dispatchEvent(ir),ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,t,dx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,fx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ch}static set DEFAULT_MATRIX_AUTO_UPDATE(t){fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ch=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ph}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ph=t}};gi.DEFAULT_UP=new k(0,1,0);var Ln=class extends gi{constructor(){super(),this.isGroup=!0,this.type="Group"}},mx={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),_=this._getHandJoint(c,g);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ln;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function Dh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var $t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=ix(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Dh(a,r,t+1/3),this.g=Dh(a,r,t),this.b=Dh(a,r,t-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=Wp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=fr(t.r),this.g=fr(t.g),this.b=fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return Kt.workingToColorSpace(cn.copy(this),t),Math.round(jt(cn.r*255,0,255))*65536+Math.round(jt(cn.g*255,0,255))*256+Math.round(jt(cn.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(cn.copy(this),e);let n=cn.r,s=cn.g,r=cn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=qe){Kt.workingToColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,s=cn.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL(Rs),Jn.s===0&&(Jn.h=Rs.h),Rs.s===0&&(Rs.h=Jn.h);let n=bh(Jn.h,Rs.h,e),s=bh(Jn.s,Rs.s,e),r=bh(Jn.l,Rs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new $t;$t.NAMES=Wp;var Is=class extends gi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new is,this.environmentIntensity=1,this.environmentRotation=new is,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Kn=new k,Di=new k,Uh=new k,Ui=new k,sr=new k,rr=new k,jf=new k,Ih=new k,Lh=new k,Nh=new k,Fh=new fe,Oh=new fe,Bh=new fe,aa=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Kn.subVectors(t,e),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Kn.subVectors(s,e),Di.subVectors(n,e),Uh.subVectors(t,e);let a=Kn.dot(Kn),o=Kn.dot(Di),l=Kn.dot(Uh),c=Di.dot(Di),h=Di.dot(Uh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(a,Ui.y),l.addScaledVector(o,Ui.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Fh.setScalar(0),Oh.setScalar(0),Bh.setScalar(0),Fh.fromBufferAttribute(t,e),Oh.fromBufferAttribute(t,n),Bh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Fh,r.x),a.addScaledVector(Oh,r.y),a.addScaledVector(Bh,r.z),a}static isFrontFacing(t,e,n,s){return Kn.subVectors(n,e),Di.subVectors(t,e),Kn.cross(Di).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),Kn.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;sr.subVectors(s,n),rr.subVectors(r,n),Ih.subVectors(t,n);let l=sr.dot(Ih),c=rr.dot(Ih);if(l<=0&&c<=0)return e.copy(n);Lh.subVectors(t,s);let h=sr.dot(Lh),u=rr.dot(Lh);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(sr,a);Nh.subVectors(t,r);let f=sr.dot(Nh),p=rr.dot(Nh);if(p>=0&&f<=p)return e.copy(r);let g=f*c-l*p;if(g<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(rr,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return jf.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(jf,o);let _=1/(m+g+d);return a=g*_,o=d*_,e.copy(n).addScaledVector(sr,a).addScaledVector(rr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ss=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lo.copy(n.boundingBox)),lo.applyMatrix4(t.matrixWorld),this.union(lo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(jr),co.subVectors(this.max,jr),ar.subVectors(t.a,jr),or.subVectors(t.b,jr),lr.subVectors(t.c,jr),!zh(gx,ar,or,lr,co)))return!1;ts.subVectors(or,ar),es.subVectors(lr,or),Cs.subVectors(ar,lr);let e=[0,-ts.z,ts.y,0,-es.z,es.y,0,-Cs.z,Cs.y,ts.z,0,-ts.x,es.z,0,-es.x,Cs.z,0,-Cs.x,-ts.y,ts.x,0,-es.y,es.x,0,-Cs.y,Cs.x,0];return zh(e,ar,or,lr,co)?(ho.crossVectors(ts,es),e=[ho.x,ho.y,ho.z],zh(e,ar,or,lr,co)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ii=[new k,new k,new k,new k,new k,new k,new k,new k],Qn=new k,lo=new ss,ar=new k,or=new k,lr=new k,ts=new k,es=new k,Cs=new k,jr=new k,co=new k,ho=new k,Ps=new k,gx=[1,0,0,0,1,0,0,0,1];function zh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ps.fromArray(i,r);let o=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),l=t.dot(Ps),c=e.dot(Ps),h=n.dot(Ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Le=new k,uo=new Vt,_x=0,Je=class extends mi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_x++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zp,this.updateRanges=[],this.gpuType=Tn,this.version=0,this._normalizationScale=t!==void 0?wu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)uo.fromBufferAttribute(this,e),uo.applyMatrix3(t),this.setXY(e,uo.x,uo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sx(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):rx(t,this.array)}};var vr=class extends Je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var yr=class extends Je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var re=class extends Je{constructor(t,e,n){super(new Float32Array(t),e,n)}},xx=new ss,Jr=new k,kh=new k,Sr=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jr.subVectors(t,this.center);let e=Jr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Jr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jr.copy(t.center).add(kh)),this.expandByPoint(Jr.copy(t.center).sub(kh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vx=0,Vn=new se,Hh=new gi,cr=new k,In=new ss,Kr=new ss,hi=new k,fo=new k,po=new k,Ne=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vx++}),this.uuid=Ea(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tx(t)?yr:vr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return Hh.lookAt(t),Hh.updateMatrix(),this.applyMatrix4(Hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(fo.addVectors(this.boundingBox.min,In.min),po.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(fo),this.boundingBox.expandByPoint(po)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Kr.setFromBufferAttribute(o),this.morphTargetsRelative?(fo.addVectors(In.min,Kr.min),po.addVectors(In.max,Kr.max),In.expandByPoint(fo),In.expandByPoint(po)):(In.expandByPoint(Kr.min),In.expandByPoint(Kr.max))}In.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)hi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(hi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)hi.fromBufferAttribute(o,c),l&&(cr.fromBufferAttribute(t,c),hi.add(cr)),s=Math.max(s,n.distanceToSquared(hi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Je(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new k,l[P]=new k;let h=new k,u=new k,d=new k,f=new Vt,p=new Vt,g=new Vt,m=new k,_=new k;function v(P,C,N){c[P]=c[C]=c[N]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,N),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,C),g.fromBufferAttribute(r,N),u.sub(h),d.sub(h),p.sub(f),g.sub(f);let B=1/(p.x*g.y-g.x*p.y);isFinite(B)&&(m.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(B),_.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(B),o[P].add(m),o[C].add(m),o[N].add(m),l[P].add(_),l[C].add(_),l[N].add(_))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,C=S.length;P<C;++P){let N=S[P],B=N.start,I=N.count;for(let D=B,L=Math.min(t.count,B+I);D<L;D+=3)v(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let M=new k,b=new k,y=new k,x=new k;function w(P){y.fromBufferAttribute(s,P),x.copy(y);let C=o[P];M.copy(C),M.sub(y.multiplyScalar(y.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),b.crossVectors(x,C);let B=b.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,B)}for(let P=0,C=n.count;P<C;++P)c[P]&&w(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hi.fromBufferAttribute(t,e),hi.normalize(),t.setXYZ(e,hi.x,hi.y,hi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*h;for(let _=0;_<h;_++)d[p++]=c[f++]}return new Je(d,h,u)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vh=new k,yx=new k,Sx=new Ht,ti=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Vh.subVectors(n,e).cross(yx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Vh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Sx.getNormalMatrix(t),s=this.coplanarPoint(Vh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Mx=0,Ls=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=Ea(),this.name="",this.type="Material",this.blending=Tr,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eu,this.blendDst=ga,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ip,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Io,this.stencilZFail=Io,this.stencilZPass=Io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ti().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Li=new k,Gh=new k,mo=new k,go=new k,$o=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Gh.copy(t).add(e).multiplyScalar(.5),mo.copy(e).sub(t).normalize(),go.copy(this.origin).sub(Gh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(mo),o=go.dot(this.direction),l=-go.dot(mo),c=go.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let g=1/h;u*=g,d*=g,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Gh).addScaledVector(mo,d),f}intersectSphere(t,e){if(t.radius<0)return null;Li.subVectors(t.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,g=e.y-a.y,m=e.z-a.z,_=n.x-a.x,v=n.y-a.y,S=n.z-a.z,M=Math.abs(l),b=Math.abs(c),y=Math.abs(h),x,w,P,C,N,B,I,D,L,z,O,Y;if(M>=b&&M>=y?(P=l,B=u,L=p,Y=_,l>=0?(x=c,w=h,C=d,N=f,I=g,D=m,z=v,O=S):(x=h,w=c,C=f,N=d,I=m,D=g,z=S,O=v)):b>=y?(P=c,B=d,L=g,Y=v,c>=0?(x=h,w=l,C=f,N=u,I=m,D=p,z=S,O=_):(x=l,w=h,C=u,N=f,I=p,D=m,z=_,O=S)):(P=h,B=f,L=m,Y=S,h>=0?(x=l,w=c,C=u,N=d,I=p,D=g,z=_,O=v):(x=c,w=l,C=d,N=u,I=g,D=p,z=v,O=_)),P===0)return null;let W=x/P,tt=w/P,ut=1/P,mt=C-W*B,Gt=N-tt*B,$=I-W*L,lt=D-tt*L,wt=z-W*Y,Dt=O-tt*Y,_t=wt*lt-Dt*$,Ot=mt*Dt-Gt*wt,ge=$*Gt-lt*mt;if(s){if(_t<0||Ot<0||ge<0)return null}else if((_t<0||Ot<0||ge<0)&&(_t>0||Ot>0||ge>0))return null;let Et=_t+Ot+ge;if(Et===0)return null;let te=ut*(_t*B+Ot*L+ge*Y);return(Et>0?te<0:te>0)?null:this.at(te/Et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zo=class extends Ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.combine=nu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Jf=new se,Ds=new $o,_o=new Sr,Kf=new k,xo=new k,vo=new k,yo=new k,Qf=new k,tp=new k,ep=new k,So=new Vt,Mo=new Vt,bo=new Vt,Wh=new fe,wo=new fe,np=new k,To=new k,Re=class extends gi{constructor(t=new Ne,e=new Zo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){wo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Wh.fromBufferAttribute(a[c],e),o?wo.addScaledVector(Wh,u):wo.addScaledVector(Wh.sub(n),u))}n.add(wo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(r),Ds.copy(t.ray).recast(t.near),!(_o.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(_o,Kf)===null||Ds.origin.distanceToSquared(Kf)>(t.far-t.near)**2))&&(Jf.copy(r).invert(),Ds.copy(t.ray).applyMatrix4(Jf),!(n.boundingBox!==null&&Ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ds)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=d.length;p<g;p++){let m=d[p],_=a[m.materialIndex],v=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,b=S;M<b;M+=3){let y=o.getX(M),x=o.getX(M+1),w=o.getX(M+2);s=Eo(this,_,t,n,c,h,u,y,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=p,_=g;m<_;m+=3){let v=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);s=Eo(this,a,t,n,c,h,u,v,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,g=d.length;p<g;p++){let m=d[p],_=a[m.materialIndex],v=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,b=S;M<b;M+=3){let y=M,x=M+1,w=M+2;s=Eo(this,_,t,n,c,h,u,y,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=p,_=g;m<_;m+=3){let v=m,S=m+1,M=m+2;s=Eo(this,a,t,n,c,h,u,v,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function bx(i,t,e,n,s,r,a,o){let l;if(t.side===mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===hs,o),l===null)return null;To.copy(o),To.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(To);return c<e.near||c>e.far?null:{distance:c,point:To.clone(),object:i}}function Eo(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,xo),i.getVertexAttribute("position",l,vo),i.getVertexAttribute("position",c,yo);let h=bx(i,t,e,n,xo,vo,yo,np);if(h){let u=new k;aa.getBarycoord(np,xo,vo,yo,u),s&&(i.getVertexAttribute("uv",o,So),i.getVertexAttribute("uv",l,Mo),i.getVertexAttribute("uv",c,bo),h.uv=new Vt().addScaledVector(So,u.x).addScaledVector(Mo,u.y).addScaledVector(bo,u.z)),r&&(i.getVertexAttribute("uv1",o,So),i.getVertexAttribute("uv1",l,Mo),i.getVertexAttribute("uv1",c,bo),h.uv1=new Vt().addScaledVector(So,u.x).addScaledVector(Mo,u.y).addScaledVector(bo,u.z)),a&&(i.getVertexAttribute("normal",o,Qf),i.getVertexAttribute("normal",l,tp),i.getVertexAttribute("normal",c,ep),h.normal=new k().addScaledVector(Qf,u.x).addScaledVector(tp,u.y).addScaledVector(ep,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new k,materialIndex:0};aa.getNormal(xo,vo,yo,d.normal),h.face=d,h.barycoord=u}return h}var Mr=class extends Qe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=we,h=we,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Us=new Sr,wx=new Vt(.5,.5),Ao=new k,Ns=class{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,a=new ti){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],g=r[9],m=r[10],_=r[11],v=r[12],S=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-a,f-h,_-p,b-v).normalize(),s[1].setComponents(c+a,f+h,_+p,b+v).normalize(),s[2].setComponents(c+o,f+u,_+g,b+S).normalize(),s[3].setComponents(c-o,f-u,_-g,b-S).normalize(),n)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,f-d,_-m,b-M).normalize();else if(s[4].setComponents(c-l,f-d,_-m,b-M).normalize(),e===Gn)s[5].setComponents(c+l,f+d,_+m,b+M).normalize();else if(e===na)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(t){Us.center.set(0,0,0);let e=wx.distanceTo(t.center);return Us.radius=.7071067811865476+e,Us.applyMatrix4(t.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ao.x=s.normal.x>0?t.max.x:t.min.x,Ao.y=s.normal.y>0?t.max.y:t.min.y,Ao.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ao)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ip=new se,qo=class i{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ip.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ns),n[s].setFromProjectionMatrix(ip,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ns),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var oa=class extends Qe{constructor(t=[],e=Bi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},la=class extends Qe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fi=class extends Qe{constructor(t,e,n=ei,s,r,a,o=we,l=we,c,h=pi,u=1){if(h!==pi&&h!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _r(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ca=class extends Fi{constructor(t,e=ei,n=Bi,s,r,a=we,o=we,l,c=pi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ha=class extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},rs=class i extends Ne{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function p(g,m,_,v,S,M,b,y,x,w,P){let C=M/x,N=b/w,B=M/2,I=b/2,D=y/2,L=x+1,z=w+1,O=0,Y=0,W=new k;for(let tt=0;tt<z;tt++){let ut=tt*N-I;for(let mt=0;mt<L;mt++){let Gt=mt*C-B;W[g]=Gt*v,W[m]=ut*S,W[_]=D,c.push(W.x,W.y,W.z),W[g]=0,W[m]=0,W[_]=y>0?1:-1,h.push(W.x,W.y,W.z),u.push(mt/x),u.push(1-tt/w),O+=1}}for(let tt=0;tt<w;tt++)for(let ut=0;ut<x;ut++){let mt=d+ut+L*tt,Gt=d+ut+L*(tt+1),$=d+(ut+1)+L*(tt+1),lt=d+(ut+1)+L*tt;l.push(mt,Gt,lt),l.push(Gt,$,lt),Y+=6}o.addGroup(f,Y,P),f+=Y,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ua=class i extends Ne{constructor(t=[new Vt(0,-.5),new Vt(.5,0),new Vt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=jt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new k,d=new Vt,f=new k,p=new k,g=new k,m=0,_=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,_=t[v+1].y-t[v].y,f.x=_*1,f.y=-m,f.z=_*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:m=t[v+1].x-t[v].x,_=t[v+1].y-t[v].y,f.x=_*1,f.y=-m,f.z=_*0,p.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(p)}for(let v=0;v<=e;v++){let S=n+v*h*s,M=Math.sin(S),b=Math.cos(S);for(let y=0;y<=t.length-1;y++){u.x=t[y].x*M,u.y=t[y].y,u.z=t[y].x*b,a.push(u.x,u.y,u.z),d.x=v/e,d.y=y/(t.length-1),o.push(d.x,d.y);let x=l[3*y+0]*M,w=l[3*y+1],P=l[3*y+0]*b;c.push(x,w,P)}}for(let v=0;v<e;v++)for(let S=0;S<t.length-1;S++){let M=S+v*t.length,b=M,y=M+t.length,x=M+t.length+1,w=M+1;r.push(b,y,w),r.push(x,w,y)}this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("uv",new re(o,2)),this.setAttribute("normal",new re(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Oi=class i extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],g=[],m=[];for(let _=0;_<h;_++){let v=_*d-a;for(let S=0;S<c;S++){let M=S*u-r;p.push(M,-v,0),g.push(0,0,1),m.push(S/o),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let v=0;v<o;v++){let S=v+c*_,M=v+c*(_+1),b=v+1+c*(_+1),y=v+1+c*_;f.push(S,M,y),f.push(M,b,y)}this.setIndex(f),this.setAttribute("position",new re(p,3)),this.setAttribute("normal",new re(g,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},da=class i extends Ne{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new k,p=new Vt;for(let g=0;g<=s;g++){for(let m=0;m<=n;m++){let _=r+m/n*a;f.x=u*Math.cos(_),f.y=u*Math.sin(_),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let g=0;g<s;g++){let m=g*(n+1);for(let _=0;_<n;_++){let v=_+m,S=v,M=v+n+1,b=v+n+2,y=v+1;o.push(S,M,y),o.push(M,b,y)}}this.setIndex(o),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var as=class i extends Ne{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new k,d=new k,f=[],p=[],g=[],m=[];for(let _=0;_<=n;_++){let v=[],S=_/n,M=a+S*o,b=t*Math.cos(M),y=Math.sqrt(t*t-b*b),x=0;_===0&&a===0?x=.5/e:_===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let P=w/e,C=s+P*r;u.x=-y*Math.cos(C),u.y=b,u.z=y*Math.sin(C),p.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(P+x,1-S),v.push(c++)}h.push(v)}for(let _=0;_<n;_++)for(let v=0;v<e;v++){let S=h[_][v+1],M=h[_][v],b=h[_+1][v],y=h[_+1][v+1];(_!==0||a>0)&&f.push(S,M,y),(_!==n-1||l<Math.PI)&&f.push(M,b,y)}this.setIndex(f),this.setAttribute("position",new re(p,3)),this.setAttribute("normal",new re(g,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ks(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(sp(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(sp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function hn(i){let t={};for(let e=0;e<i.length;e++){let n=ks(i[e]);for(let s in n)t[s]=n[s]}return t}function sp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Tx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Tu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var Xp={clone:ks,merge:hn},Ex=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ax=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fe=class extends Ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ex,this.fragmentShader=Ax,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=Tx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new $t().setHex(s.value);break;case"v2":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},jo=class extends Fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Jo=class extends Ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ko=class extends Ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function hr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ro(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var os=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qo=class extends os{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yh,endingEnd:Yh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $h:r=t,o=2*e-n;break;case Zh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $h:a=t,l=2*n-e;break;case Zh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),g=p*p,m=g*p,_=-d*m+2*d*g-d*p,v=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*p+1,S=(-1-f)*m+(1.5+f)*g+.5*p,M=f*m-f*g;for(let b=0;b!==o;++b)r[b]=_*a[h+b]+v*a[c+b]+S*a[l+b]+M*a[u+b];return r}},tl=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},el=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},nl=class extends os{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),g=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*g+a[l+m]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let g=a[c+p],m=a[l+p],_=f*d+p*2,v=u[_],S=u[_+1],M=t*d+p*2,b=h[M],y=h[M+1],x=Cx(n,e,v,b,s);r[p]=Yp(x,g,S,y,m)}return r}};function Yp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Rx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Cx(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Yp(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Rx(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=hr(e,this.TimeBufferType),this.values=hr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:hr(t.times,Array),values:hr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ro(t.settings)&&(n.settings={inTangents:hr(t.settings.inTangents,Array),outTangents:hr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new el(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new nl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qr:e=this.InterpolantFactoryMethodDiscrete;break;case Vo:e=this.InterpolantFactoryMethodLinear;break;case Uo:e=this.InterpolantFactoryMethodSmooth;break;case Xh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qr;case this.InterpolantFactoryMethodLinear:return Vo;case this.InterpolantFactoryMethodSmooth:return Uo;case this.InterpolantFactoryMethodBezier:return Xh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ro(this.settings)&&(rp(this.settings.inTangents,t),rp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ro(this.settings)&&(ap(this.settings.inTangents,t),ap(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ft("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&nx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Uo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let g=e[u+p];if(g!==e[d+p]||g!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ro(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function rp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ap(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Vo;var ls=class extends Fn{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Qr;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};il.prototype.ValueTypeName="color";var sl=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};sl.prototype.ValueTypeName="number";var rl=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)bn.slerpFlat(r,0,a,c-o,a,c,l);return r}},fa=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends Fn{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Qr;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};al.prototype.ValueTypeName="vector";var ol=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$p=new ol,ll=class{constructor(t){this.manager=t!==void 0?t:$p,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var Co=new k,Po=new bn,ui=new k,pa=class extends gi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Co,Po,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Co,Po,ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Co,Po,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Co,Po,ui.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ns=new k,op=new Vt,lp=new Vt,je=class extends pa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Go*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Mh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Go*2*Math.atan(Math.tan(Mh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,op,lp),e.subVectors(lp,op)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Mh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var cl=class extends pa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ur=-90,dr=1,br=class extends gi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new je(ur,dr,t,e);s.layers=this.layers,this.add(s);let r=new je(ur,dr,t,e);r.layers=this.layers,this.add(r);let a=new je(ur,dr,t,e);a.layers=this.layers,this.add(a);let o=new je(ur,dr,t,e);o.layers=this.layers,this.add(o);let l=new je(ur,dr,t,e);l.layers=this.layers,this.add(l);let c=new je(ur,dr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===na)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},hl=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Eu="\\[\\]\\.:\\/",Px=new RegExp("["+Eu+"]","g"),Au="[^"+Eu+"]",Dx="[^"+Eu.replace("\\.","")+"]",Ux=/((?:WC+[\/:])*)/.source.replace("WC",Au),Ix=/(WCOD+)?/.source.replace("WCOD",Dx),Lx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Au),Nx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Au),Fx=new RegExp("^"+Ux+Ix+Lx+Nx+"$"),Ox=["material","materials","bones","map"],Do=["__proto__","constructor","prototype"],qh=class{constructor(t,e,n){let s=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Px,"")}static parseTrackName(t){let e=Fx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ox.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Do.includes(n)||Do.includes(e.objectIndex)||Do.includes(s)||Do.includes(r)){Ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=qh;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var l1=new Float32Array(1);var jh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Ru(i,t,e,n){let s=Bx(n);switch(e){case mu:return i*t;case _u:return i*t/s.components*s.byteLength;case _l:return i*t/s.components*s.byteLength;case ds:return i*t*2/s.components*s.byteLength;case xl:return i*t*2/s.components*s.byteLength;case gu:return i*t*3/s.components*s.byteLength;case ii:return i*t*4/s.components*s.byteLength;case vl:return i*t*4/s.components*s.byteLength;case ya:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ma:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sl:case bl:return Math.max(i,16)*Math.max(t,8)/4;case yl:case Ml:return Math.max(i,8)*Math.max(t,8)/2;case wl:case Tl:case Al:case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case El:case wa:case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wl:case Xl:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $l:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ta:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bx(i){switch(i){case On:case uu:return{byteLength:1,components:1};case Er:case du:case ni:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case ei:case pl:case Tn:return{byteLength:4,components:1};case fu:case pu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function mm(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $x(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let g=d[f],m=d[p];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let m=d[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Zx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qx=`#ifdef USE_ALPHAHASH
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
#endif`,jx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tv=`#ifdef USE_AOMAP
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
#endif`,ev=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nv=`#ifdef USE_BATCHING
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
#endif`,iv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,av=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ov=`#ifdef USE_IRIDESCENCE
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
#endif`,lv=`#ifdef USE_BUMPMAP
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
#endif`,cv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_v=`#define PI 3.141592653589793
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
} // validated`,xv=`vec3 transformedNormal = objectNormal;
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
#endif`,vv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bv="gl_FragColor = linearToOutputTexel( gl_FragColor );",wv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tv=`#ifdef USE_ENVMAP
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
#endif`,Ev=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Av=`#ifdef USE_ENVMAP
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
#endif`,Rv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cv=`#ifdef USE_ENVMAP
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
#endif`,Pv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Iv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lv=`#ifdef USE_GRADIENTMAP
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
}`,Nv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zv=`#ifdef USE_ANISOTROPY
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
#endif`,kv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wv=`PhysicalMaterial material;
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
#endif`,Xv=`uniform sampler2D dfgLUT;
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
}`,Yv=`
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
#endif`,$v=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,jv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ty=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ey=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ny=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,iy=`#if defined( USE_POINTS_UV )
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
#endif`,sy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ry=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ay=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,oy=`#if defined( USE_MORPHCOLORS )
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
#endif`,ly=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cy=`#ifdef USE_MORPHTARGETS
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
#endif`,hy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,py=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,my=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gy=`#ifdef USE_NORMALMAP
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
#endif`,_y=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,My=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,by=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ty=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ey=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ay=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ry=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Py=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Uy=`float getShadowMask() {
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
}`,Iy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ly=`#ifdef USE_SKINNING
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
#endif`,Ny=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fy=`#ifdef USE_SKINNING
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
#endif`,Oy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,By=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ky=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hy=`#ifdef USE_TRANSMISSION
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
#endif`,Vy=`#ifdef USE_TRANSMISSION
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
#endif`,Gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$y=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zy=`uniform sampler2D t2D;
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
}`,qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jy=`uniform float backgroundBlurriness;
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
}`,Jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ky=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qy=`#include <common>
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
}`,tS=`#if DEPTH_PACKING == 3200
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
}`,eS=`#define DISTANCE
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
}`,nS=`#define DISTANCE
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
}`,iS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rS=`uniform float scale;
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
}`,aS=`uniform vec3 diffuse;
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
}`,oS=`#include <common>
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
}`,lS=`uniform vec3 diffuse;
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
}`,cS=`#define LAMBERT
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
}`,hS=`#define LAMBERT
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
}`,uS=`#define MATCAP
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
}`,dS=`#define MATCAP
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
}`,fS=`#define NORMAL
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
}`,pS=`#define NORMAL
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
}`,mS=`#define PHONG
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
}`,gS=`#define PHONG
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
}`,_S=`#define STANDARD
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
}`,xS=`#define STANDARD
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
}`,vS=`#define TOON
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
}`,yS=`#define TOON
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
}`,SS=`uniform float size;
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
}`,MS=`uniform vec3 diffuse;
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
}`,bS=`#include <common>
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
}`,wS=`uniform vec3 color;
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
}`,TS=`uniform float rotation;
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
}`,ES=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Zx,alphahash_pars_fragment:qx,alphamap_fragment:jx,alphamap_pars_fragment:Jx,alphatest_fragment:Kx,alphatest_pars_fragment:Qx,aomap_fragment:tv,aomap_pars_fragment:ev,batching_pars_vertex:nv,batching_vertex:iv,begin_vertex:sv,beginnormal_vertex:rv,bsdfs:av,iridescence_fragment:ov,bumpmap_pars_fragment:lv,clipping_planes_fragment:cv,clipping_planes_pars_fragment:hv,clipping_planes_pars_vertex:uv,clipping_planes_vertex:dv,color_fragment:fv,color_pars_fragment:pv,color_pars_vertex:mv,color_vertex:gv,common:_v,defaultnormal_vertex:xv,displacementmap_pars_vertex:vv,displacementmap_vertex:yv,emissivemap_fragment:Sv,emissivemap_pars_fragment:Mv,colorspace_fragment:bv,colorspace_pars_fragment:wv,envmap_fragment:Tv,envmap_common_pars_fragment:Ev,envmap_pars_fragment:Av,envmap_pars_vertex:Rv,envmap_physical_pars_fragment:zv,envmap_vertex:Cv,fog_vertex:Pv,fog_pars_vertex:Dv,fog_fragment:Uv,fog_pars_fragment:Iv,gradientmap_pars_fragment:Lv,lightmap_pars_fragment:Nv,lights_lambert_fragment:Fv,lights_lambert_pars_fragment:Ov,lights_pars_begin:Bv,lights_toon_fragment:kv,lights_toon_pars_fragment:Hv,lights_phong_fragment:Vv,lights_phong_pars_fragment:Gv,lights_physical_fragment:Wv,lights_physical_pars_fragment:Xv,lights_fragment_begin:Yv,lights_fragment_maps:$v,lights_fragment_end:Zv,lightprobes_pars_fragment:qv,logdepthbuf_fragment:jv,logdepthbuf_pars_fragment:Jv,logdepthbuf_pars_vertex:Kv,logdepthbuf_vertex:Qv,map_fragment:ty,map_pars_fragment:ey,map_particle_fragment:ny,map_particle_pars_fragment:iy,metalnessmap_fragment:sy,metalnessmap_pars_fragment:ry,morphinstance_vertex:ay,morphcolor_vertex:oy,morphnormal_vertex:ly,morphtarget_pars_vertex:cy,morphtarget_vertex:hy,normal_fragment_begin:uy,normal_fragment_maps:dy,normal_pars_fragment:fy,normal_pars_vertex:py,normal_vertex:my,normalmap_pars_fragment:gy,clearcoat_normal_fragment_begin:_y,clearcoat_normal_fragment_maps:xy,clearcoat_pars_fragment:vy,iridescence_pars_fragment:yy,opaque_fragment:Sy,packing:My,premultiplied_alpha_fragment:by,project_vertex:wy,dithering_fragment:Ty,dithering_pars_fragment:Ey,roughnessmap_fragment:Ay,roughnessmap_pars_fragment:Ry,shadowmap_pars_fragment:Cy,shadowmap_pars_vertex:Py,shadowmap_vertex:Dy,shadowmask_pars_fragment:Uy,skinbase_vertex:Iy,skinning_pars_vertex:Ly,skinning_vertex:Ny,skinnormal_vertex:Fy,specularmap_fragment:Oy,specularmap_pars_fragment:By,tonemapping_fragment:zy,tonemapping_pars_fragment:ky,transmission_fragment:Hy,transmission_pars_fragment:Vy,uv_pars_fragment:Gy,uv_pars_vertex:Wy,uv_vertex:Xy,worldpos_vertex:Yy,background_vert:$y,background_frag:Zy,backgroundCube_vert:qy,backgroundCube_frag:jy,cube_vert:Jy,cube_frag:Ky,depth_vert:Qy,depth_frag:tS,distance_vert:eS,distance_frag:nS,equirect_vert:iS,equirect_frag:sS,linedashed_vert:rS,linedashed_frag:aS,meshbasic_vert:oS,meshbasic_frag:lS,meshlambert_vert:cS,meshlambert_frag:hS,meshmatcap_vert:uS,meshmatcap_frag:dS,meshnormal_vert:fS,meshnormal_frag:pS,meshphong_vert:mS,meshphong_frag:gS,meshphysical_vert:_S,meshphysical_frag:xS,meshtoon_vert:vS,meshtoon_frag:yS,points_vert:SS,points_frag:MS,shadow_vert:bS,shadow_frag:wS,sprite_vert:TS,sprite_frag:ES},Ca=class extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new oa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rs(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:Fs});r.uniforms.tEquirect.value=e;let a=new Re(s,r),o=e.minFilter;return e.minFilter===Bs&&(e.minFilter=Ke),new br(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ql=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new br(1,10,null),this._boxMesh=new Re(new rs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Bi||t.mapping===us?(this._cubemapMaterial===null&&(this._cubemapMaterial=qp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tc(i,t,e){return new Ca(i,{minFilter:Bs,generateMipmaps:t,type:ni,colorSpace:ta,depthBuffer:e})}function Rr(i,t,e){return new Fe({name:i,uniforms:t,vertexShader:Zt.cube_vert,fragmentShader:e,side:mn,blending:Fs,depthTest:!1,depthWrite:!1})}function Zp(i){return Rr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qp(i){return Rr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var AS=256,jp=256,RS=512,Du=class{constructor(t){this._cubeMapGenerator=new Ql(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(jl(6/r),16),AS),o=Math.min(2*a,jp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=tc(a,!1,!1),n.texture.minFilter=Ke);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=CS());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Bi||t.mapping===us?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(jl(s),jp),RS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function CS(){return Rr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},yi={basic:{uniforms:hn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:hn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:hn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:hn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:hn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new $t(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:hn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:hn([yt.points,yt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:hn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:hn([yt.common,yt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:hn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:hn([yt.sprite,yt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:hn([yt.common,yt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:hn([yt.lights,yt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};yi.physical={uniforms:hn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Jl={r:0,b:0,g:0},PS=new se,gm=new Ht;gm.set(-1,0,0,0,1,0,0,0,1);function DS(i,t,e,n,s,r){let a=new $t(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function g(b){let y=b.isScene===!0?b.background:null;if(y&&y.isTexture){let x=y.mapping;(x===Bi||x===us||x===xa||x===va)&&b.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(b):y=t.get(y)}return y}function m(b){let y=b.background,x=f.get(b);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(b,x));let w=b.backgroundBlurriness;if(x.texture!==y||x.version!==y.pmremVersion||x.blurriness!==w){let P=y.image;if(!(P&&(y.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new Du(i)),x.renderTarget=p.fromTexture(y,w,x.renderTarget),x.texture!==y&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),y.addEventListener("dispose",x.onTextureDispose),x.texture=y),x.version=y.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function _(b){let y=!1,x=g(b);x===null?S(a,o):x&&x.isColor&&(S(x,1),y=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(b,y){let x=g(y);x&&x.isCubeTexture?(c===void 0&&(c=new Re(new rs(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:ks(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(PS.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gm),c.material.toneMapped=Kt.getTransfer(x.colorSpace)!==ae,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Re(new Oi(2,2),new Fe({name:"BackgroundMaterial",uniforms:ks(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(x.colorSpace)!==ae,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function S(b,y){b.getRGB(Jl,Tu(i)),e.buffers.color.setClear(Jl.r,Jl.g,Jl.b,y,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),o=y,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,S(a,o)},render:_,addToRenderList:v,dispose:M}}function US(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(N,B,I,D,L){let z=!1,O=u(N,D,I,B);r!==O&&(r=O,c(r.object)),z=f(N,D,I,L),z&&p(N,D,I,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,M(N,B,I,D),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function u(N,B,I,D){let L=D.wireframe===!0,z=n[B.id];z===void 0&&(z={},n[B.id]=z);let O=N.isInstancedMesh===!0?N.id:0,Y=z[O];Y===void 0&&(Y={},z[O]=Y);let W=Y[I.id];W===void 0&&(W={},Y[I.id]=W);let tt=W[L];return tt===void 0&&(tt=d(l()),W[L]=tt),tt}function d(N){let B=[],I=[],D=[];for(let L=0;L<e;L++)B[L]=0,I[L]=0,D[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:I,attributeDivisors:D,object:N,attributes:{},index:null}}function f(N,B,I,D){let L=r.attributes,z=B.attributes,O=0,Y=I.getAttributes();for(let W in Y)if(Y[W].location>=0){let ut=L[W],mt=z[W];if(mt===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(mt=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(mt=N.instanceColor)),ut===void 0||ut.attribute!==mt||mt&&ut.data!==mt.data)return!0;O++}return r.attributesNum!==O||r.index!==D}function p(N,B,I,D){let L={},z=B.attributes,O=0,Y=I.getAttributes();for(let W in Y)if(Y[W].location>=0){let ut=z[W];ut===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(ut=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(ut=N.instanceColor));let mt={};mt.attribute=ut,ut&&ut.data&&(mt.data=ut.data),L[W]=mt,O++}r.attributes=L,r.attributesNum=O,r.index=D}function g(){let N=r.newAttributes;for(let B=0,I=N.length;B<I;B++)N[B]=0}function m(N){_(N,0)}function _(N,B){let I=r.newAttributes,D=r.enabledAttributes,L=r.attributeDivisors;I[N]=1,D[N]===0&&(i.enableVertexAttribArray(N),D[N]=1),L[N]!==B&&(i.vertexAttribDivisor(N,B),L[N]=B)}function v(){let N=r.newAttributes,B=r.enabledAttributes;for(let I=0,D=B.length;I<D;I++)B[I]!==N[I]&&(i.disableVertexAttribArray(I),B[I]=0)}function S(N,B,I,D,L,z,O){O===!0?i.vertexAttribIPointer(N,B,I,L,z):i.vertexAttribPointer(N,B,I,D,L,z)}function M(N,B,I,D){g();let L=D.attributes,z=I.getAttributes(),O=B.defaultAttributeValues;for(let Y in z){let W=z[Y];if(W.location>=0){let tt=L[Y];if(tt===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(tt=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(tt=N.instanceColor)),tt!==void 0){let ut=tt.normalized,mt=tt.itemSize,Gt=t.get(tt);if(Gt===void 0)continue;let $=Gt.buffer,lt=Gt.type,wt=Gt.bytesPerElement,Dt=lt===i.INT||lt===i.UNSIGNED_INT||tt.gpuType===pl;if(tt.isInterleavedBufferAttribute){let _t=tt.data,Ot=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,ge=tt.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Et=0;Et<W.locationSize;Et++)_(W.location+Et,_t.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Et=0;Et<W.locationSize;Et++)m(W.location+Et);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Et=0;Et<W.locationSize;Et++)S(W.location+Et,mt/W.locationSize,lt,ut,Ot*wt,(ge+mt/W.locationSize*Et)*wt,Dt)}else{if(tt.isInstancedBufferAttribute){for(let _t=0;_t<W.locationSize;_t++)_(W.location+_t,tt.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let _t=0;_t<W.locationSize;_t++)m(W.location+_t);i.bindBuffer(i.ARRAY_BUFFER,$);for(let _t=0;_t<W.locationSize;_t++)S(W.location+_t,mt/W.locationSize,lt,ut,mt*wt,mt/W.locationSize*_t*wt,Dt)}}else if(O!==void 0){let ut=O[Y];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(W.location,ut);break;case 3:i.vertexAttrib3fv(W.location,ut);break;case 4:i.vertexAttrib4fv(W.location,ut);break;default:i.vertexAttrib1fv(W.location,ut)}}}}v()}function b(){P();for(let N in n){let B=n[N];for(let I in B){let D=B[I];for(let L in D){let z=D[L];for(let O in z)h(z[O].object),delete z[O];delete D[L]}}delete n[N]}}function y(N){if(n[N.id]===void 0)return;let B=n[N.id];for(let I in B){let D=B[I];for(let L in D){let z=D[L];for(let O in z)h(z[O].object),delete z[O];delete D[L]}}delete n[N.id]}function x(N){for(let B in n){let I=n[B];for(let D in I){let L=I[D];if(L[N.id]===void 0)continue;let z=L[N.id];for(let O in z)h(z[O].object),delete z[O];delete L[N.id]}}}function w(N){for(let B in n){let I=n[B],D=N.isInstancedMesh===!0?N.id:0,L=I[D];if(L!==void 0){for(let z in L){let O=L[z];for(let Y in O)h(O[Y].object),delete O[Y];delete L[z]}delete I[D],Object.keys(I).length===0&&delete n[B]}}}function P(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:y,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function IS(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function LS(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ii&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==On&&x!==Tn&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:b,samples:y}}function NS(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ti,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,_=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,S=v*4,M=_.clippingState||null;l.value=M,M=h(p,d,S,f);for(let b=0;b!==S;++b)M[b]=e[b];_.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let _=f+g*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<_)&&(m=new Float32Array(_));for(let S=0,M=f;S!==g;++S,M+=4)a.copy(u[S]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}var Jp=256,FS=3,OS=20,_m=256,xm=16,BS=3,zS=new k,kS=new $t,ec=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ql(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=zS}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(kS));let m=new br(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Jp,jl(t))}_fromTexture(t,e){t.mapping===Bi||t.mapping===us?this._setSize(t.image.length===0?Jp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=tc(t,!1,!1),n=Math.log2(t)-FS;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=HS(),this._integrationMaterial=VS());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/xm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-BS)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(_m*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=GS());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function HS(){return Rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_m}u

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
	`)}function VS(){return Rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xm}},`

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
	`)}function GS(){return Rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${OS}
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
	`)}function WS(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===xa||f===va)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let g=new Ca(p.height);return g.fromEquirectangularTexture(i,d),t.set(d,g),d.addEventListener("dispose",c),o(g.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===xa||f===va,g=f===Bi||f===us;if(p||g){let m=e.get(d),_=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return n===null&&(n=new ec(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||g&&v&&l(v)?(n===null&&(n=new ec(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===xa?d.mapping=Bi:f===va&&(d.mapping=us),d}function l(d){let f=0,p=6;for(let g=0;g<p;g++)d[g]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function XS(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&fi("WebGLRenderer: "+n+" extension not supported."),s}}}function YS(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let g=r.get(p);g&&(t.remove(g),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,g){return s[g.id]!==void 0||(g.addEventListener("dispose",o),s[g.id]=new WeakRef(g),a.register(g,g.id,g),e.memory.geometries++),g}function h(p){let g=p.attributes;for(let m in g)t.update(g[m],i.ARRAY_BUFFER)}function u(p){let g=p.index,m=p.attributes.position,_=0;if(m===void 0)return;let v=g!==null?g.count:m.count-1,S=m.count>=65535?yr:vr,M=new S(Math.ceil(v/3)*6,1),b=M.array;if(g!==null){let x=g.array;_=g.version;for(let w=0,P=0;w<v;w+=3){let C=x[w+0],N=x[w+1],B=x[w+2];b[P++]=C,b[P++]=N,b[P++]=N,b[P++]=B,b[P++]=B,b[P++]=C}}else{_=m.version;for(let x=0,w=0;x<v;x+=3){let P=x+0,C=x+1,N=x+2;b[w++]=P,b[w++]=C,b[w++]=C,b[w++]=N,b[w++]=N,b[w++]=P}}M.version=_;let y=r.get(p);y&&t.remove(y),r.set(p,M)}function d(p){let g=r.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let g=s[p].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function $S(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let g=0;for(let m=0;m<f;m++)g+=d[m];e.update(g,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ZS(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function qS(i,t,e){let n=new WeakMap,s=new fe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let P=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),g===!0&&(S=3);let M=o.attributes.position.count*S,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let y=new Float32Array(M*b*4*u),x=new sa(y,M,b,u);x.type=Tn,x.needsUpdate=!0;let w=S*4;for(let C=0;C<u;C++){let N=m[C],B=_[C],I=v[C],D=M*b*4*C;for(let L=0;L<N.count;L++){let z=L*w;f===!0&&(s.fromBufferAttribute(N,L),y[D+z+0]=s.x,y[D+z+1]=s.y,y[D+z+2]=s.z,y[D+z+3]=0),p===!0&&(s.fromBufferAttribute(B,L),y[D+z+4]=s.x,y[D+z+5]=s.y,y[D+z+6]=s.z,y[D+z+7]=0),g===!0&&(s.fromBufferAttribute(I,L),y[D+z+8]=s.x,y[D+z+9]=s.y,y[D+z+10]=s.z,y[D+z+11]=I.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new Vt(M,b)},n.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function jS(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var JS={[iu]:"LINEAR_TONE_MAPPING",[su]:"REINHARD_TONE_MAPPING",[ru]:"CINEON_TONE_MAPPING",[au]:"ACES_FILMIC_TONE_MAPPING",[lu]:"AGX_TONE_MAPPING",[_a]:"NEUTRAL_TONE_MAPPING",[ou]:"CUSTOM_TONE_MAPPING"};function KS(i,t,e,n,s,r){let a=new Nn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ne;h.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new re([0,2,0,0,2,0],2));let u=new jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Re(h,u),f=new cl(-1,1,1,-1,0,1),p=null,g=null,m=!1,_,v=null,S=[],M=!1,b=performance.now();this.setSize=function(y,x){a.setSize(y,x),o!==null&&o.setSize(y,x),l!==null&&l.setSize(y,x);for(let w=0;w<S.length;w++){let P=S[w];P.setSize&&P.setSize(y,x)}},this.setEffects=function(y){S=y,M=S.length>0&&S[0].isRenderPass===!0;let x=a.width,w=a.height;S.length>0&&o===null&&(o=new Nn(x,w,{type:ni,depthBuffer:!1,stencilBuffer:!1}),l=new Nn(x,w,{type:ni,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&S.some(C=>C.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Fi(x,w),r===!0&&(c.format=xi,c.type=zs)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let C=0;C<S.length;C++){let N=S[C];N.setSize&&N.setSize(x,w),P&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(y,x){if(m||y.toneMapping===_i&&S.length===0)return!1;if(v=x,x!==null){let w=x.width,P=x.height;(a.width!==w||a.height!==P)&&this.setSize(w,P)}return M===!1&&y.setRenderTarget(a),_=y.toneMapping,y.toneMapping=_i,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=_,m=!0;let x=performance.now(),w=(x-b)/1e3;b=x;let P=a,C=o;for(let N=0;N<S.length;N++){let B=S[N];B.enabled!==!1&&(B.render(y,C,P,w),B.needsSwap!==!1&&(P=C,C=C===o?l:o))}if(p!==y.outputColorSpace||g!==y.toneMapping){p=y.outputColorSpace,g=y.toneMapping,u.defines={},Kt.getTransfer(p)===ae&&(u.defines.SRGB_TRANSFER="");let N=JS[g];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,y.setRenderTarget(v),y.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var vm=new Qe,ym=new Fi(1,1),Sm=new ca(1),Mm=new sa,bm=new Yo,wm=new oa,Kp=[],Qp=[],tm=new Float32Array(16),em=new Float32Array(9),nm=new Float32Array(4);function Cr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Kp[s];if(r===void 0&&(r=new Float32Array(s),Kp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ic(i,t){let e=Qp[t];e===void 0&&(e=new Int32Array(t),Qp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function QS(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function tM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function eM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function nM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function iM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;nm.set(n),i.uniformMatrix2fv(this.addr,!1,nm),Ve(e,n)}}function sM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;em.set(n),i.uniformMatrix3fv(this.addr,!1,em),Ve(e,n)}}function rM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;tm.set(n),i.uniformMatrix4fv(this.addr,!1,tm),Ve(e,n)}}function aM(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function oM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function lM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function cM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function hM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function uM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function dM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function fM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function sc(i){return i.version===0&&(i.compareFunction=Su,i.needsUpdate=!0),i}function pM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=sc(ym):r=vm,e.setTexture2D(t||r,s)}function mM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bm,s)}function gM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=sc(Sm):r=wm,e.setTextureCube(t||r,s)}function _M(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Mm,s)}function xM(i){switch(i){case 5126:return QS;case 35664:return tM;case 35665:return eM;case 35666:return nM;case 35674:return iM;case 35675:return sM;case 35676:return rM;case 5124:case 35670:return aM;case 35667:case 35671:return oM;case 35668:case 35672:return lM;case 35669:case 35673:return cM;case 5125:return hM;case 36294:return uM;case 36295:return dM;case 36296:return fM;case 35678:case 36198:case 36298:case 36306:case 35682:return pM;case 35679:case 36299:case 36307:return mM;case 35680:case 36300:case 36308:case 36293:return gM;case 36289:case 36303:case 36311:case 36292:return _M}}function vM(i,t){i.uniform1fv(this.addr,t)}function yM(i,t){let e=Cr(t,this.size,2);i.uniform2fv(this.addr,e)}function SM(i,t){let e=Cr(t,this.size,3);i.uniform3fv(this.addr,e)}function MM(i,t){let e=Cr(t,this.size,4);i.uniform4fv(this.addr,e)}function bM(i,t){let e=Cr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function wM(i,t){let e=Cr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function TM(i,t){let e=Cr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function EM(i,t){i.uniform1iv(this.addr,t)}function AM(i,t){i.uniform2iv(this.addr,t)}function RM(i,t){i.uniform3iv(this.addr,t)}function CM(i,t){i.uniform4iv(this.addr,t)}function PM(i,t){i.uniform1uiv(this.addr,t)}function DM(i,t){i.uniform2uiv(this.addr,t)}function UM(i,t){i.uniform3uiv(this.addr,t)}function IM(i,t){i.uniform4uiv(this.addr,t)}function LM(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=sc(ym):a=vm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function NM(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||bm,r[a])}function FM(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=sc(Sm):a=wm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function OM(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Mm,r[a])}function BM(i){switch(i){case 5126:return vM;case 35664:return yM;case 35665:return SM;case 35666:return MM;case 35674:return bM;case 35675:return wM;case 35676:return TM;case 5124:case 35670:return EM;case 35667:case 35671:return AM;case 35668:case 35672:return RM;case 35669:case 35673:return CM;case 5125:return PM;case 36294:return DM;case 36295:return UM;case 36296:return IM;case 35678:case 36198:case 36298:case 36306:case 35682:return LM;case 35679:case 36299:case 36307:return NM;case 35680:case 36300:case 36308:case 36293:return FM;case 36289:case 36303:case 36311:case 36292:return OM}}var Uu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=xM(e.type)}},Iu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=BM(e.type)}},Lu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Cu=/(\w+)(\])?(\[|\.)?/g;function im(i,t){i.seq.push(t),i.map[t.id]=t}function zM(i,t,e){let n=i.name,s=n.length;for(Cu.lastIndex=0;;){let r=Cu.exec(n),a=Cu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){im(e,c===void 0?new Uu(o,i,t):new Iu(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Lu(o),im(e,u)),e=u}}}var Ar=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);zM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function sm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var kM=37297,HM=0;function VM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var rm=new Ht;function GM(i){Kt._getMatrix(rm,Kt.workingColorSpace,i);let t=`mat3( ${rm.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case ea:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function am(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+VM(i.getShaderSource(t),o)}else return r}function WM(i,t){let e=GM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var XM={[iu]:"Linear",[su]:"Reinhard",[ru]:"Cineon",[au]:"ACESFilmic",[lu]:"AgX",[_a]:"Neutral",[ou]:"Custom"};function YM(i,t){let e=XM[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Kl=new k;function $M(){Kt.getLuminanceCoefficients(Kl);let i=Kl.x.toFixed(4),t=Kl.y.toFixed(4),e=Kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ZM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function qM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function jM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ra(i){return i!==""}function om(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function lm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var JM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nu(i){return i.replace(JM,KM)}function KM(i,t){let e=Zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nu(e)}var QM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cm(i){return i.replace(QM,tb)}function tb(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var eb={[ma]:"SHADOWMAP_TYPE_PCF",[wr]:"SHADOWMAP_TYPE_VSM"};function nb(i){return eb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ib={[us]:"ENVMAP_MODE_REFRACTION"};function sb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ib[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var rb={[nu]:"ENVMAP_BLENDING_MULTIPLY",[Rp]:"ENVMAP_BLENDING_MIX",[Cp]:"ENVMAP_BLENDING_ADD"};function ab(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":rb[i.combine]||"ENVMAP_BLENDING_NONE"}function ob(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=nb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=sb(e),u=ab(e),d=ZM(e),f=qM(r),p=s.createProgram(),g,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ra).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ra).join(`
`),m.length>0&&(m+=`
`)):(g=[hm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),m=[hm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?Zt.tonemapping_pars_fragment:"",e.toneMapping!==_i?YM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,WM("linearToOutputTexel",e.outputColorSpace),$M(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ra).join(`
`)),a=Nu(a),a=om(a,e),a=lm(a,e),o=Nu(o),o=om(o,e),o=lm(o,e),a=cm(a),o=cm(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+g+a,S=_+m+o,M=sm(s,s.VERTEX_SHADER,v),b=sm(s,s.FRAGMENT_SHADER,S);s.attachShader(p,M),s.attachShader(p,b),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(b)||"",D=N.trim(),L=B.trim(),z=I.trim(),O=!0,Y=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,b);else{let W=am(s,M,"vertex"),tt=am(s,b,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+W+`
`+tt)}else D!==""?zt("WebGLProgram: Program Info Log:",D):(L===""||z==="")&&(Y=!1);Y&&(C.diagnostics={runnable:O,programLog:D,vertexShader:{log:L,prefix:g},fragmentShader:{log:z,prefix:m}})}s.deleteShader(M),s.deleteShader(b),x=new Ar(s,p),w=jM(s,p)}let x;this.getUniforms=function(){return x===void 0&&y(this),x};let w;this.getAttributes=function(){return w===void 0&&y(this),w};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,kM)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=HM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=b,this}var lb=0,Fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ou(t),e.set(t,n)),n}},Ou=class{constructor(t){this.id=lb++,this.code=t,this.usedTimes=0}};function cb(i){return i===ds||i===wa||i===Ta}function hb(i,t,e,n,s,r){let a=new ra,o=new Fu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,w,P,C,N,B){let I=C.fog,D=N.geometry,L=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=t.get(x.envMap||L,z),Y=d[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&zt("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let tt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ut=tt!==void 0?tt.length:0,mt=0;D.morphAttributes.position!==void 0&&(mt=1),D.morphAttributes.normal!==void 0&&(mt=2),D.morphAttributes.color!==void 0&&(mt=3);let Gt,$,lt,wt;if(Y){let vt=yi[Y];Gt=vt.vertexShader,$=vt.fragmentShader}else{Gt=x.vertexShader,$=x.fragmentShader;let vt=o.getVertexShaderStage(x),Yt=o.getFragmentShaderStage(x);o.update(x,vt,Yt),lt=vt.id,wt=Yt.id}let Dt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Ot=N.isInstancedMesh===!0,ge=N.isBatchedMesh===!0,Et=!!x.map,te=!!x.matcap,le=!!O,Xt=le&&O.isPMREMTexture===!0,De=!!x.aoMap,_e=!!x.lightMap,en=!!x.bumpMap&&x.wireframe===!1,ce=!!x.normalMap,We=!!x.displacementMap,Be=!!x.emissiveMap,un=!!x.metalnessMap,gn=!!x.roughnessMap,_n=x.anisotropy>0,A=x.clearcoat>0,Z=x.diffuseRoughness>0,et=x.dispersion>0,rt=x.retroreflectivity>0,K=x.iridescence>0,Lt=x.sheen>0,Mt=x.transmission>0,bt=_n&&!!x.anisotropyMap,R=A&&!!x.clearcoatMap,T=A&&!!x.clearcoatNormalMap,H=A&&!!x.clearcoatRoughnessMap,nt=Z&&!!x.diffuseRoughnessMap,Q=K&&!!x.iridescenceMap,ct=K&&!!x.iridescenceThicknessMap,dt=Lt&&!!x.sheenColorMap,j=Lt&&!!x.sheenRoughnessMap,J=!!x.specularMap,ht=!!x.specularColorMap,Tt=!!x.specularIntensityMap,U=Mt&&!!x.transmissionMap,q=Mt&&!!x.thicknessMap,it=!!x.gradientMap,at=!!x.alphaMap,gt=x.alphaTest>0,xt=!!x.alphaHash,Nt=!!x.extensions,st=_i;x.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(st=i.toneMapping);let Wt=Xt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Pt={shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:Gt,fragmentShader:$,defines:x.defines,customVertexShaderID:lt,customFragmentShaderID:wt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:ge,batchingColor:ge&&N._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&N.instanceColor!==null,instancingMorph:Ot&&N.morphTexture!==null,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Et,matcap:te,envMap:le,envMapMode:le&&O.mapping,envMapPMREM:Xt,envMapMaxLod:Xt?Wt.length-1:null,envMapSize:Xt?Wt[0].width:null,aoMap:De,lightMap:_e,bumpMap:en,normalMap:ce,displacementMap:We,emissiveMap:Be,normalMapObjectSpace:ce&&x.normalMapType===Up,normalMapTangentSpace:ce&&x.normalMapType===xu,packedNormalMap:ce&&x.normalMapType===xu&&cb(x.normalMap.format),metalnessMap:un,roughnessMap:gn,anisotropy:_n,anisotropyMap:bt,clearcoat:A,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:H,diffuseRoughness:Z,diffuseRoughnessMap:nt,dispersion:et,retroreflection:rt,iridescence:K,iridescenceMap:Q,iridescenceThicknessMap:ct,sheen:Lt,sheenColorMap:dt,sheenRoughnessMap:j,specularMap:J,specularColorMap:ht,specularIntensityMap:Tt,transmission:Mt,transmissionMap:U,thicknessMap:q,gradientMap:it,opaque:x.transparent===!1&&x.blending===Tr&&x.alphaToCoverage===!1,alphaMap:at,alphaTest:gt,alphaHash:xt,combine:x.combine,mapUv:Et&&f(x.map.channel),aoMapUv:De&&f(x.aoMap.channel),lightMapUv:_e&&f(x.lightMap.channel),bumpMapUv:en&&f(x.bumpMap.channel),normalMapUv:ce&&f(x.normalMap.channel),displacementMapUv:We&&f(x.displacementMap.channel),emissiveMapUv:Be&&f(x.emissiveMap.channel),metalnessMapUv:un&&f(x.metalnessMap.channel),roughnessMapUv:gn&&f(x.roughnessMap.channel),anisotropyMapUv:bt&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(x.sheenRoughnessMap.channel),specularMapUv:J&&f(x.specularMap.channel),specularColorMapUv:ht&&f(x.specularColorMap.channel),specularIntensityMapUv:Tt&&f(x.specularIntensityMap.channel),transmissionMapUv:U&&f(x.transmissionMap.channel),thicknessMapUv:q&&f(x.thicknessMap.channel),alphaMapUv:at&&f(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ce||_n),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(Et||at),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&ce===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:mt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:Et&&x.map.isVideoTexture===!0&&Kt.getTransfer(x.map.colorSpace)===ae,decodeVideoTextureEmissive:Be&&x.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(x.emissiveMap.colorSpace)===ae,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===wn,flipSided:x.side===mn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Nt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&x.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function g(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)w.push(P),w.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(w,x),_(w,x)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function _(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let w=d[x.type],P;if(w){let C=yi[w];P=Xp.clone(C.uniforms)}else P=x.uniforms;return P}function S(x,w){let P=h.get(w);return P!==void 0?++P.usedTimes:(P=new ob(i,w,x,s),c.push(P),h.set(w,P)),P}function M(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function y(){o.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:y}}function ub(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function db(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function um(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,g,m,_){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:g,renderOrder:d.renderOrder,z:m,group:_},i[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=g,v.renderOrder=d.renderOrder,v.z=m,v.group=_),t++,v}function l(d,f,p,g,m,_,v){v.reversedDepth===!0&&(m=-m);let S=o(d,f,p,g,m,_);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(d,f,p,g,m,_){let v=o(d,f,p,g,m,_);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||db),n.length>1&&n.sort(f||um),s.length>1&&s.sort(f||um)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function fb(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new dm,i.set(n,[a])):s>=r.length?(a=new dm,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function pb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new $t};break;case"SpotLight":e={position:new k,direction:new k,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function mb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var gb=0;function _b(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function xb(i){let t=new pb,e=mb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new se,a=new se;function o(c){let h=0,u=0,d=0,f=0,p=0,g=0,m=0,_=0,v=0,S=0,M=0,b=0,y=0,x=0,w=0,P=0;c.sort(_b);for(let N=0,B=c.length;N<B;N++){let I=c[N],D=I.color,L=I.intensity,z=I.distance,O=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ds?O=I.shadow.map.texture:O=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=D.r*L,u+=D.g*L,d+=D.b*L;else if(I.isSunLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,tt=e.get(I);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=tt,n.sunShadowMap[p]=O;let ut=W.getViewportCount();for(let mt=0;mt<ut;mt++)n.sunShadowMatrix[g+mt]=W.getMatrix(mt),n.sunShadowCascade[g+mt]=W._cascadeData[mt];g+=ut,p++}n.sun[f]=Y,f++}else if(I.isDirectionalLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,tt=e.get(I);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize=W.mapSize,n.directionalShadow[m]=tt,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=I.shadow.matrix,b++}n.directional[m]=Y,m++}else if(I.isSpotLight){let Y=t.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(D).multiplyScalar(L),Y.distance=z,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,n.spot[v]=Y;let W=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,W.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[v]=W.matrix,I.castShadow){let tt=e.get(I);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize=W.mapSize,n.spotShadow[v]=tt,n.spotShadowMap[v]=O,x++}v++}else if(I.isRectAreaLight){let Y=t.get(I);Y.color.copy(D).multiplyScalar(L),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),n.rectArea[S]=Y,S++}else if(I.isPointLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){let W=I.shadow,tt=e.get(I);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize=W.mapSize,tt.shadowCameraNear=W.camera.near,tt.shadowCameraFar=W.camera.far,n.pointShadow[_]=tt,n.pointShadowMap[_]=O,n.pointShadowMatrix[_]=I.shadow.matrix,y++}n.point[_]=Y,_++}else if(I.isHemisphereLight){let Y=t.get(I);Y.skyColor.copy(I.color).multiplyScalar(L),Y.groundColor.copy(I.groundColor).multiplyScalar(L),n.hemi[M]=Y,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==_||C.spotLength!==v||C.rectAreaLength!==S||C.hemiLength!==M||C.numSunShadows!==p||C.numDirectionalShadows!==b||C.numPointShadows!==y||C.numSpotShadows!==x||C.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=S,n.point.length=_,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-P,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=P,C.sunLength=f,C.directionalLength=m,C.pointLength=_,C.spotLength=v,C.rectAreaLength=S,C.hemiLength=M,C.numSunShadows=p,C.numDirectionalShadows=b,C.numPointShadows=y,C.numSpotShadows=x,C.numSpotMaps=w,n.version=gb++)}function l(c,h){let u=0,d=0,f=0,p=0,g=0,m=0,_=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let M=c[v];if(M.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(_),u++}else if(M.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(_),d++}else if(M.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(_),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(_),p++}else if(M.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(_),a.identity(),r.copy(M.matrixWorld),r.premultiply(_),a.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(_),f++}else if(M.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(_),m++}}}return{setup:o,setupView:l,state:n}}function fm(i){let t=new xb(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function vb(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new fm(i),t.set(s,[o])):r>=a.length?(o=new fm(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var yb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sb=`uniform sampler2D shadow_pass;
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
}`,Mb=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],bb=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],pm=new se,Aa=new k,Pu=new k;function wb(i,t,e){let n=new Ns,s=new Vt,r=new Vt,a=new fe,o=new Jo,l=new Ko,c={},h=e.maxTextureSize,u={[hs]:mn,[mn]:hs,[wn]:wn},d=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:yb,fragmentShader:Sb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ne;p.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Re(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ma;let _=this.type;this.render=function(y,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===up&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ma);let P=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Fs),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let I=_!==this.type;I&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(L=>L.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,L=y.length;D<L;D++){let z=y[D],O=z.shadow;if(O===void 0){zt("WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let Y=O.getFrameExtents();s.multiply(Y),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,O.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=W,O.map===null||I===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===wr){if(z.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Nn(s.x,s.y,{format:ds,type:ni,minFilter:Ke,magFilter:Ke,generateMipmaps:!1}),O.map.texture.name=z.name+".shadowMap",O.map.depthTexture=new Fi(s.x,s.y,Tn),O.map.depthTexture.name=z.name+".shadowMapDepth",O.map.depthTexture.format=pi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=we,O.map.depthTexture.magFilter=we}else z.isPointLight?(O.map=new Ca(s.x),O.map.depthTexture=new ca(s.x,ei)):(O.map=new Nn(s.x,s.y),O.map.depthTexture=new Fi(s.x,s.y,ei)),O.map.depthTexture.name=z.name+".shadowMap",O.map.depthTexture.format=pi,this.type===ma?(O.map.depthTexture.compareFunction=W?yu:vu,O.map.depthTexture.minFilter=Ke,O.map.depthTexture.magFilter=Ke):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=we,O.map.depthTexture.magFilter=we);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let tt=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();z.isPointLight!==!0&&O.updateMatrices(z,w);let ut=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:w.layers;for(let mt=0;mt<tt;mt++){let Gt=O.getCamera(mt);if(z.isPointLight){let $=O.camera,lt=O.matrix,wt=z.distance||$.far;wt!==$.far&&($.far=wt,$.updateProjectionMatrix()),Aa.setFromMatrixPosition(z.matrixWorld),$.position.copy(Aa),Pu.copy($.position),Pu.add(Mb[mt]),$.up.copy(bb[mt]),$.lookAt(Pu),$.updateMatrixWorld(),lt.makeTranslation(-Aa.x,-Aa.y,-Aa.z),pm.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),O._frustum.setFromProjectionMatrix(pm,$.coordinateSystem,$.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,mt),i.clear();else{mt===0&&(i.setRenderTarget(O.map),i.clear());let $=O.getViewport(mt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),B.viewport(a)}n=O.getFrustum(mt),M(x,w,Gt,z,ut,this.type)}O.isPointLightShadow!==!0&&this.type===wr&&v(O,w),O.needsUpdate=!1}_=this.type,m.needsUpdate=!1,i.setRenderTarget(P,C,N)};function v(y,x){let w=t.update(g);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new Nn(s.x,s.y,{format:ds,type:ni}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(x,null,w,d,g,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(x,null,w,f,g,null)}function S(y,x,w,P){let C=null,N=w.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(N!==void 0)C=N;else if(C=w.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=C.uuid,I=x.uuid,D=c[B];D===void 0&&(D={},c[B]=D);let L=D[I];L===void 0&&(L=C.clone(),D[I]=L,x.addEventListener("dispose",b)),C=L}if(C.visible=x.visible,C.wireframe=x.wireframe,P===wr?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:u[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let B=i.properties.get(C);B.light=w}return C}function M(y,x,w,P,C,N){if(y.visible===!1)return;if(y.layers.test(C)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&N===wr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,y.matrixWorld);let D=t.update(y),L=y.material;if(Array.isArray(L)){let z=D.groups;for(let O=0,Y=z.length;O<Y;O++){let W=z[O],tt=L[W.materialIndex];if(tt&&tt.visible){let ut=S(y,tt,P,N);y.onBeforeShadow(i,y,x,w,D,ut,W),i.renderBufferDirect(w,null,D,ut,y,W),y.onAfterShadow(i,y,x,w,D,ut,W)}}}else if(L.visible){let z=S(y,L,P,N);y.onBeforeShadow(i,y,x,w,D,z,null),i.renderBufferDirect(w,null,D,z,y,null),y.onAfterShadow(i,y,x,w,D,z,null)}}let I=y.children;for(let D=0,L=I.length;D<L;D++)M(I[D],x,w,P,C,N)}function b(y){y.target.removeEventListener("dispose",b);for(let w in c){let P=c[w],C=y.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function Tb(i,t){function e(){let U=!1,q=new fe,it=null,at=new fe(0,0,0,0);return{setMask:function(gt){it!==gt&&!U&&(i.colorMask(gt,gt,gt,gt),it=gt)},setLocked:function(gt){U=gt},setClear:function(gt,xt,Nt,st,Wt){Wt===!0&&(gt*=st,xt*=st,Nt*=st),q.set(gt,xt,Nt,st),at.equals(q)===!1&&(i.clearColor(gt,xt,Nt,st),at.copy(q))},reset:function(){U=!1,it=null,at.set(-1,0,0,0)}}}function n(){let U=!1,q=!1,it=null,at=null,gt=null;return{setReversed:function(xt){if(q!==xt){let Nt=t.get("EXT_clip_control");xt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),q=xt;let st=gt;gt=null,this.setClear(st)}},getReversed:function(){return q},setTest:function(xt){xt?_t(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(xt){it!==xt&&!U&&(i.depthMask(xt),it=xt)},setFunc:function(xt){if(q&&(xt=Gp[xt]),at!==xt){switch(xt){case Lo:i.depthFunc(i.NEVER);break;case No:i.depthFunc(i.ALWAYS);break;case Fo:i.depthFunc(i.LESS);break;case pr:i.depthFunc(i.LEQUAL);break;case Oo:i.depthFunc(i.EQUAL);break;case Bo:i.depthFunc(i.GEQUAL);break;case zo:i.depthFunc(i.GREATER);break;case ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=xt}},setLocked:function(xt){U=xt},setClear:function(xt){gt!==xt&&(gt=xt,q&&(xt=1-xt),i.clearDepth(xt))},reset:function(){U=!1,it=null,at=null,gt=null,q=!1}}}function s(){let U=!1,q=null,it=null,at=null,gt=null,xt=null,Nt=null,st=null,Wt=null;return{setTest:function(Pt){U||(Pt?_t(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(Pt){q!==Pt&&!U&&(i.stencilMask(Pt),q=Pt)},setFunc:function(Pt,vt,Yt){(it!==Pt||at!==vt||gt!==Yt)&&(i.stencilFunc(Pt,vt,Yt),it=Pt,at=vt,gt=Yt)},setOp:function(Pt,vt,Yt){(xt!==Pt||Nt!==vt||st!==Yt)&&(i.stencilOp(Pt,vt,Yt),xt=Pt,Nt=vt,st=Yt)},setLocked:function(Pt){U=Pt},setClear:function(Pt){Wt!==Pt&&(i.clearStencil(Pt),Wt=Pt)},reset:function(){U=!1,q=null,it=null,at=null,gt=null,xt=null,Nt=null,st=null,Wt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],g=null,m=!1,_=null,v=null,S=null,M=null,b=null,y=null,x=null,w=new $t(0,0,0),P=0,C=!1,N=null,B=null,I=null,D=null,L=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Y=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=Y>=1):W.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=Y>=2);let tt=null,ut={},mt=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),$=new fe().fromArray(mt),lt=new fe().fromArray(Gt);function wt(U,q,it,at){let gt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(U,xt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<it;Nt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(q+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return xt}let Dt={};Dt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(i.DEPTH_TEST),a.setFunc(pr),ce(!1),We(Jh),_t(i.CULL_FACE),_e(Fs);function _t(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Ot(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function ge(U,q){return U===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===q&&d[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),d[i.DRAW_FRAMEBUFFER]=q,d[i.READ_FRAMEBUFFER]=q,!0):d[U]===q?!1:(i.bindFramebuffer(U,q),d[U]=q,!0)}function Et(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),d[U]||null}function te(U,q){let it=p,at=!1;if(U){it=f.get(q),it===void 0&&(it=[],f.set(q,it));let gt=U.textures;if(it.length!==gt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Nt=gt.length;xt<Nt;xt++)it[xt]=i.COLOR_ATTACHMENT0+xt;it.length=gt.length,at=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,at=!0);at&&i.drawBuffers(it)}function le(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let Xt={[Os]:i.FUNC_ADD,[dp]:i.FUNC_SUBTRACT,[fp]:i.FUNC_REVERSE_SUBTRACT};Xt[pp]=i.MIN,Xt[mp]=i.MAX;let De={[gp]:i.ZERO,[dl]:i.ONE,[_p]:i.SRC_COLOR,[eu]:i.SRC_ALPHA,[bp]:i.SRC_ALPHA_SATURATE,[Sp]:i.DST_COLOR,[vp]:i.DST_ALPHA,[xp]:i.ONE_MINUS_SRC_COLOR,[ga]:i.ONE_MINUS_SRC_ALPHA,[Mp]:i.ONE_MINUS_DST_COLOR,[yp]:i.ONE_MINUS_DST_ALPHA,[wp]:i.CONSTANT_COLOR,[Tp]:i.ONE_MINUS_CONSTANT_COLOR,[Ep]:i.CONSTANT_ALPHA,[Ap]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(U,q,it,at,gt,xt,Nt,st,Wt,Pt){if(U===Fs){m===!0&&(Ot(i.BLEND),m=!1);return}if(m===!1&&(_t(i.BLEND),m=!0),U!==ul){if(U!==_||Pt!==C){if((v!==Os||b!==Os)&&(i.blendEquation(i.FUNC_ADD),v=Os,b=Os),Pt)switch(U){case Tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kh:i.blendFunc(i.ONE,i.ONE);break;case Qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ft("WebGLState: Invalid blending: ",U);break}else switch(U){case Tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Qh:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tu:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",U);break}S=null,M=null,y=null,x=null,w.set(0,0,0),P=0,_=U,C=Pt}return}gt=gt||q,xt=xt||it,Nt=Nt||at,(q!==v||gt!==b)&&(i.blendEquationSeparate(Xt[q],Xt[gt]),v=q,b=gt),(it!==S||at!==M||xt!==y||Nt!==x)&&(i.blendFuncSeparate(De[it],De[at],De[xt],De[Nt]),S=it,M=at,y=xt,x=Nt),(st.equals(w)===!1||Wt!==P)&&(i.blendColor(st.r,st.g,st.b,Wt),w.copy(st),P=Wt),_=U,C=!1}function en(U,q){U.side===wn?Ot(i.CULL_FACE):_t(i.CULL_FACE);let it=U.side===mn;q&&(it=!it),ce(it),U.blending===Tr&&U.transparent===!1?_e(Fs):_e(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let at=U.stencilWrite;o.setTest(at),at&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),un(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(U){N!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),N=U)}function We(U){U!==cp?(_t(i.CULL_FACE),U!==B&&(U===Jh?i.cullFace(i.BACK):U===hp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),B=U}function Be(U){U!==I&&(O&&i.lineWidth(U),I=U)}function un(U,q,it){U?(_t(i.POLYGON_OFFSET_FILL),(D!==q||L!==it)&&(D=q,L=it,a.getReversed()&&(q=-q,it=-it),i.polygonOffset(q,it))):Ot(i.POLYGON_OFFSET_FILL)}function gn(U){U?_t(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function _n(U){U===void 0&&(U=i.TEXTURE0+z-1),tt!==U&&(i.activeTexture(U),tt=U)}function A(U,q,it){it===void 0&&(tt===null?it=i.TEXTURE0+z-1:it=tt);let at=ut[it];at===void 0&&(at={type:void 0,texture:void 0},ut[it]=at),(at.type!==U||at.texture!==q)&&(tt!==it&&(i.activeTexture(it),tt=it),i.bindTexture(U,q||Dt[U]),at.type=U,at.texture=q)}function Z(){let U=ut[tt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function et(){try{i.compressedTexImage2D(...arguments)}catch(U){Ft("WebGLState:",U)}}function rt(){try{i.compressedTexImage3D(...arguments)}catch(U){Ft("WebGLState:",U)}}function K(){try{i.texSubImage2D(...arguments)}catch(U){Ft("WebGLState:",U)}}function Lt(){try{i.texSubImage3D(...arguments)}catch(U){Ft("WebGLState:",U)}}function Mt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Ft("WebGLState:",U)}}function bt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Ft("WebGLState:",U)}}function R(){try{i.texStorage2D(...arguments)}catch(U){Ft("WebGLState:",U)}}function T(){try{i.texStorage3D(...arguments)}catch(U){Ft("WebGLState:",U)}}function H(){try{i.texImage2D(...arguments)}catch(U){Ft("WebGLState:",U)}}function nt(){try{i.texImage3D(...arguments)}catch(U){Ft("WebGLState:",U)}}function Q(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function ct(U,q){u[U]!==q&&(i.pixelStorei(U,q),u[U]=q)}function dt(U){$.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),$.copy(U))}function j(U){lt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),lt.copy(U))}function J(U,q){let it=c.get(q);it===void 0&&(it=new WeakMap,c.set(q,it));let at=it.get(U);at===void 0&&(at=i.getUniformBlockIndex(q,U.name),i.uniformBlockBinding(q,at,at),it.set(U,at))}function ht(U,q,it){let gt=c.get(q).get(U);l[gt]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,it),l[gt]=it)}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,ut={},d={},l={},f=new WeakMap,p=[],g=null,m=!1,_=null,v=null,S=null,M=null,b=null,y=null,x=null,w=new $t(0,0,0),P=0,C=!1,N=null,B=null,I=null,D=null,L=null,$.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:Ot,bindFramebuffer:ge,getBoundFramebuffer:Et,drawBuffers:te,useProgram:le,setBlending:_e,setMaterial:en,setFlipSided:ce,setCullFace:We,setLineWidth:Be,setPolygonOffset:un,setScissorTest:gn,activeTexture:_n,bindTexture:A,unbindTexture:Z,compressedTexImage2D:et,compressedTexImage3D:rt,texImage2D:H,texImage3D:nt,pixelStorei:ct,getParameter:Q,updateUBOMapping:J,uniformBlockBinding:ht,texStorage2D:R,texStorage3D:T,texSubImage2D:K,texSubImage3D:Lt,compressedTexSubImage2D:Mt,compressedTexSubImage3D:bt,scissor:dt,viewport:j,reset:Tt}}function Eb(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Vt,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,g=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,T){return m?new OffscreenCanvas(R,T):ia("canvas")}function v(R,T,H){let nt=1,Q=bt(R);if((Q.width>H||Q.height>H)&&(nt=H/Math.max(Q.width,Q.height)),nt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ct=Math.floor(nt*Q.width),dt=Math.floor(nt*Q.height);d===void 0&&(d=_(ct,dt));let j=T?_(ct,dt):d;return j.width=ct,j.height=dt,j.getContext("2d").drawImage(R,0,0,ct,dt),zt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ct+"x"+dt+")."),j}else return"data"in R&&zt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function S(R){return R.type===Tn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,T,H,nt,Q,ct=!1){if(R!==null){if(i[R]!==void 0)return i[R];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let dt;nt&&(dt=t.get("EXT_texture_norm16"),dt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===i.RED&&(H===i.FLOAT&&(j=i.R32F),H===i.HALF_FLOAT&&(j=i.R16F),H===i.UNSIGNED_BYTE&&(j=i.R8),H===i.UNSIGNED_SHORT&&dt&&(j=dt.R16_EXT),H===i.SHORT&&dt&&(j=dt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.R8UI),H===i.UNSIGNED_SHORT&&(j=i.R16UI),H===i.UNSIGNED_INT&&(j=i.R32UI),H===i.BYTE&&(j=i.R8I),H===i.SHORT&&(j=i.R16I),H===i.INT&&(j=i.R32I)),T===i.RG&&(H===i.FLOAT&&(j=i.RG32F),H===i.HALF_FLOAT&&(j=i.RG16F),H===i.UNSIGNED_BYTE&&(j=i.RG8),H===i.UNSIGNED_SHORT&&dt&&(j=dt.RG16_EXT),H===i.SHORT&&dt&&(j=dt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RG8UI),H===i.UNSIGNED_SHORT&&(j=i.RG16UI),H===i.UNSIGNED_INT&&(j=i.RG32UI),H===i.BYTE&&(j=i.RG8I),H===i.SHORT&&(j=i.RG16I),H===i.INT&&(j=i.RG32I)),T===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGB8UI),H===i.UNSIGNED_SHORT&&(j=i.RGB16UI),H===i.UNSIGNED_INT&&(j=i.RGB32UI),H===i.BYTE&&(j=i.RGB8I),H===i.SHORT&&(j=i.RGB16I),H===i.INT&&(j=i.RGB32I)),T===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),H===i.UNSIGNED_INT&&(j=i.RGBA32UI),H===i.BYTE&&(j=i.RGBA8I),H===i.SHORT&&(j=i.RGBA16I),H===i.INT&&(j=i.RGBA32I)),T===i.RGB&&(H===i.UNSIGNED_SHORT&&dt&&(j=dt.RGB16_EXT),H===i.SHORT&&dt&&(j=dt.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),T===i.RGBA){let J=ct?ea:Kt.getTransfer(Q);H===i.FLOAT&&(j=i.RGBA32F),H===i.HALF_FLOAT&&(j=i.RGBA16F),H===i.UNSIGNED_BYTE&&(j=J===ae?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&dt&&(j=dt.RGBA16_EXT),H===i.SHORT&&dt&&(j=dt.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(R,T){let H;return R?T===null||T===ei||T===zs?H=i.DEPTH24_STENCIL8:T===Tn?H=i.DEPTH32F_STENCIL8:T===Er&&(H=i.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ei||T===zs?H=i.DEPTH_COMPONENT24:T===Tn?H=i.DEPTH_COMPONENT32F:T===Er&&(H=i.DEPTH_COMPONENT16),H}function w(R,T){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==we&&R.minFilter!==Ke?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function P(R){let T=new WeakRef(R);n.get(R).__ref=T,p.add(T),g.register(R,T,T)}function C(R){let T=n.get(R).__ref;T!==void 0&&(p.delete(T),g.unregister(T))}function N(R){I(R.target)}function B(R){D(R.target)}function I(R){R.removeEventListener("dispose",N),C(R),z(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function D(R){R.removeEventListener("dispose",B),C(R),Y(R)}function L(){for(let R of p){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):I(T))}p.clear(),u.clear()}function z(R){let T=n.get(R);if(T.__webglInit===void 0)return;let H=R.source,nt=f.get(H);if(nt){let Q=nt[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&O(R),Object.keys(nt).length===0&&f.delete(H)}n.remove(R)}function O(R){let T=n.get(R);i.deleteTexture(T.__webglTexture);let H=R.source,nt=f.get(H);delete nt[T.__cacheKey],a.memory.textures--}function Y(R){let T=n.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let H=R.depthTexture;if(H&&H.renderTarget===R&&I(H),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let ct=0;ct<T.__webglFramebuffer[Q].length;ct++)i.deleteFramebuffer(T.__webglFramebuffer[Q][ct]);else i.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[Q]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let nt=R.textures;for(let Q=0,ct=nt.length;Q<ct;Q++){let dt=n.get(nt[Q]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),a.memory.textures--),n.remove(nt[Q])}n.remove(R)}let W=0;function tt(){W=0}function ut(){return W}function mt(R){W=R}function Gt(){let R=W;return R>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,R}function $(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function lt(R,T){let H=n.get(R);if(R.isVideoTexture&&Lt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let nt=R.image;if(nt===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(H,R,T);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+T)}function wt(R,T){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){_e(H,R,T);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+T)}function Dt(R,T){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){_e(H,R,T);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+T)}function _t(R,T){let H=n.get(R);if(R.version>0&&H.__version!==R.version){en(H,R,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+T)}let Ot={[mr]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[Ho]:i.MIRRORED_REPEAT},ge={[we]:i.NEAREST,[fl]:i.NEAREST_MIPMAP_NEAREST,[hu]:i.NEAREST_MIPMAP_LINEAR,[Ke]:i.LINEAR,[Pp]:i.LINEAR_MIPMAP_NEAREST,[Bs]:i.LINEAR_MIPMAP_LINEAR},Et={[Lp]:i.NEVER,[Su]:i.ALWAYS,[Np]:i.LESS,[vu]:i.LEQUAL,[Fp]:i.EQUAL,[yu]:i.GEQUAL,[Op]:i.GREATER,[Bp]:i.NOTEQUAL};function te(R,T){let H=T.magFilter,nt=T.minFilter;if(T.type===Tn&&T.format!==pi&&T.format!==xi&&t.has("OES_texture_float_linear")===!1&&((H!==we||nt!==we&&nt!==fl)&&fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=we,nt=nt!==we&&nt!==Ke&&T.mipmaps.length>0?fl:we),i.texParameteri(R,i.TEXTURE_WRAP_S,Ot[T.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ot[T.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ot[T.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ge[H]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ge[nt]),T.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Et[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===we||T.minFilter!==hu&&T.minFilter!==Bs||T.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function le(R,T){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",N),P(T));let nt=T.source,Q=f.get(nt);Q===void 0&&(Q={},f.set(nt,Q));let ct=$(T);if(ct!==R.__cacheKey){Q[ct]===void 0&&(Q[ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[ct].usedTimes++;let dt=Q[R.__cacheKey];dt!==void 0&&(Q[R.__cacheKey].usedTimes--,dt.usedTimes===0&&O(T)),R.__cacheKey=ct,R.__webglTexture=Q[ct].texture}return H}function Xt(R,T,H){return Math.floor(Math.floor(R/H)/T)}function De(R,T,H,nt){let ct=R.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,H,nt,T.data);else{ct.sort((Tt,U)=>Tt.start-U.start);let dt=0;for(let Tt=1;Tt<ct.length;Tt++){let U=ct[dt],q=ct[Tt],it=U.start+U.count,at=Xt(q.start,T.width,4),gt=Xt(U.start,T.width,4);q.start<=it+1&&at===gt&&Xt(q.start+q.count-1,T.width,4)===at?U.count=Math.max(U.count,q.start+q.count-U.start):(++dt,ct[dt]=q)}ct.length=dt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Tt=0,U=ct.length;Tt<U;Tt++){let q=ct[Tt],it=Math.floor(q.start/4),at=Math.ceil(q.count/4),gt=it%T.width,xt=Math.floor(it/T.width),Nt=at,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt),e.texSubImage2D(i.TEXTURE_2D,0,gt,xt,Nt,st,H,nt,T.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function _e(R,T,H){let nt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(nt=i.TEXTURE_3D);let Q=le(R,T),ct=T.source;e.bindTexture(nt,R.__webglTexture,i.TEXTURE0+H);let dt=n.get(ct);if(ct.version!==dt.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let st=Kt.getPrimaries(Kt.workingColorSpace),Wt=T.colorSpace===si?null:Kt.getPrimaries(T.colorSpace),Pt=T.colorSpace===si||st===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let J=v(T.image,!1,s.maxTextureSize);J=Mt(T,J);let ht=r.convert(T.format,T.colorSpace),Tt=r.convert(T.type),U=y(T.internalFormat,ht,Tt,T.normalized,T.colorSpace,T.isVideoTexture);te(nt,T);let q,it=T.mipmaps,at=T.isVideoTexture!==!0,gt=dt.__version===void 0||Q===!0,xt=ct.dataReady,Nt=w(T,J);if(T.isDepthTexture)U=x(T.format===xi,T.type),gt&&(at?e.texStorage2D(i.TEXTURE_2D,1,U,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,U,J.width,J.height,0,ht,Tt,null));else if(T.isDataTexture)if(it.length>0){at&&gt&&e.texStorage2D(i.TEXTURE_2D,Nt,U,it[0].width,it[0].height);for(let st=0,Wt=it.length;st<Wt;st++)q=it[st],at?xt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,q.width,q.height,ht,Tt,q.data):e.texImage2D(i.TEXTURE_2D,st,U,q.width,q.height,0,ht,Tt,q.data);T.generateMipmaps=!1}else at?(gt&&e.texStorage2D(i.TEXTURE_2D,Nt,U,J.width,J.height),xt&&De(T,J,ht,Tt)):e.texImage2D(i.TEXTURE_2D,0,U,J.width,J.height,0,ht,Tt,J.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){at&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,U,it[0].width,it[0].height,J.depth);for(let st=0,Wt=it.length;st<Wt;st++)if(q=it[st],T.format!==ii)if(ht!==null)if(at){if(xt)if(T.layerUpdates.size>0){let Pt=Ru(q.width,q.height,T.format,T.type);for(let vt of T.layerUpdates){let Yt=q.data.subarray(vt*Pt/q.data.BYTES_PER_ELEMENT,(vt+1)*Pt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,vt,q.width,q.height,1,ht,Yt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,q.width,q.height,J.depth,ht,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,U,q.width,q.height,J.depth,0,q.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,q.width,q.height,J.depth,ht,Tt,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,U,q.width,q.height,J.depth,0,ht,Tt,q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{at&&gt&&e.texStorage2D(i.TEXTURE_2D,Nt,U,it[0].width,it[0].height);for(let st=0,Wt=it.length;st<Wt;st++)q=it[st],T.format!==ii?ht!==null?at?xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,q.width,q.height,ht,q.data):e.compressedTexImage2D(i.TEXTURE_2D,st,U,q.width,q.height,0,q.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?xt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,q.width,q.height,ht,Tt,q.data):e.texImage2D(i.TEXTURE_2D,st,U,q.width,q.height,0,ht,Tt,q.data)}else if(T.isDataArrayTexture)if(at){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,U,J.width,J.height,J.depth),xt)if(T.layerUpdates.size>0){let st=Ru(J.width,J.height,T.format,T.type);for(let Wt of T.layerUpdates){let Pt=J.data.subarray(Wt*st/J.data.BYTES_PER_ELEMENT,(Wt+1)*st/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,J.width,J.height,1,ht,Tt,Pt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ht,Tt,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,J.width,J.height,J.depth,0,ht,Tt,J.data);else if(T.isData3DTexture)at?(gt&&e.texStorage3D(i.TEXTURE_3D,Nt,U,J.width,J.height,J.depth),xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ht,Tt,J.data)):e.texImage3D(i.TEXTURE_3D,0,U,J.width,J.height,J.depth,0,ht,Tt,J.data);else if(T.isFramebufferTexture){if(gt)if(at)e.texStorage2D(i.TEXTURE_2D,Nt,U,J.width,J.height);else{let st=J.width,Wt=J.height;for(let Pt=0;Pt<Nt;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,U,st,Wt,0,ht,Tt,null),st>>=1,Wt>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let st=i.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==st){st.appendChild(J),u.add(T),st.onpaint=Yt=>{let Ie=Yt.changedElements;for(let $n of u)Ie.includes($n.image)&&($n.needsUpdate=!0)},st.requestPaint();return}let Wt;try{Wt=st.getElementImageDefaultSize(J)}catch(Yt){if(Yt.name!=="InvalidStateError")throw Yt;st.requestPaint();return}let Pt=Math.ceil(Wt.width),vt=Math.ceil(Wt.height);if(Pt===0||vt===0)return;(gt||R.__width!==Pt||R.__height!==vt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Pt,vt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Pt,R.__height=vt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Pt,height:vt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(it.length>0){if(at&&gt){let st=bt(it[0]);e.texStorage2D(i.TEXTURE_2D,Nt,U,st.width,st.height)}for(let st=0,Wt=it.length;st<Wt;st++)q=it[st],at?xt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,ht,Tt,q):e.texImage2D(i.TEXTURE_2D,st,U,ht,Tt,q);T.generateMipmaps=!1}else if(at){if(gt){let st=bt(J);e.texStorage2D(i.TEXTURE_2D,Nt,U,st.width,st.height)}xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,Tt,J)}else e.texImage2D(i.TEXTURE_2D,0,U,ht,Tt,J);S(T)&&T.mipmapsAutoUpdate===!0&&M(nt),dt.__version=ct.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function en(R,T,H){if(T.image.length!==6)return;let nt=le(R,T),Q=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);let ct=n.get(Q);if(Q.version!==ct.__version||nt===!0){e.activeTexture(i.TEXTURE0+H);let dt=Kt.getPrimaries(Kt.workingColorSpace),j=T.colorSpace===si?null:Kt.getPrimaries(T.colorSpace),J=T.colorSpace===si||dt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ht=T.isCompressedTexture||T.image[0].isCompressedTexture,Tt=T.image[0]&&T.image[0].isDataTexture,U=[];for(let vt=0;vt<6;vt++)!ht&&!Tt?U[vt]=v(T.image[vt],!0,s.maxCubemapSize):U[vt]=Tt?T.image[vt].image:T.image[vt],U[vt]=Mt(T,U[vt]);let q=U[0],it=r.convert(T.format,T.colorSpace),at=r.convert(T.type),gt=y(T.internalFormat,it,at,T.normalized,T.colorSpace),xt=T.isVideoTexture!==!0,Nt=ct.__version===void 0||nt===!0,st=Q.dataReady,Wt=w(T,q);te(i.TEXTURE_CUBE_MAP,T);let Pt;if(T.isDepthTexture){if(gt=x(T.format===xi,T.type),Nt)if(xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,q.width,q.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,q.width,q.height,0,it,at,null)}else if(ht){xt&&Nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,gt,q.width,q.height);for(let vt=0;vt<6;vt++){Pt=U[vt].mipmaps;for(let Yt=0;Yt<Pt.length;Yt++){let Ie=Pt[Yt];T.format!==ii?it!==null?xt?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt,0,0,Ie.width,Ie.height,it,Ie.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt,gt,Ie.width,Ie.height,0,Ie.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt,0,0,Ie.width,Ie.height,it,at,Ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt,gt,Ie.width,Ie.height,0,it,at,Ie.data)}}}else{if(Pt=T.mipmaps,xt&&Nt){Pt.length>0&&Wt++;let vt=bt(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,gt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Tt){xt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,U[vt].width,U[vt].height,it,at,U[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,U[vt].width,U[vt].height,0,it,at,U[vt].data);for(let Yt=0;Yt<Pt.length;Yt++){let $n=Pt[Yt].image[vt].image;xt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt+1,0,0,$n.width,$n.height,it,at,$n.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt+1,gt,$n.width,$n.height,0,it,at,$n.data)}}else{xt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,it,at,U[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,it,at,U[vt]);for(let Yt=0;Yt<Pt.length;Yt++){let Ie=Pt[Yt];xt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt+1,0,0,it,at,Ie.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt+1,gt,it,at,Ie.image[vt])}}}S(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ct.__version=Q.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function ce(R,T,H,nt,Q,ct){let dt=r.convert(H.format,H.colorSpace),j=r.convert(H.type),J=y(H.internalFormat,dt,j,H.normalized,H.colorSpace),ht=n.get(T),Tt=n.get(H);if(Tt.__renderTarget=T,!ht.__hasExternalTextures){let U=Math.max(1,T.width>>ct),q=Math.max(1,T.height>>ct);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,ct,J,U,q,T.depth,0,dt,j,null):e.texImage2D(Q,ct,J,U,q,0,dt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),K(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,Q,Tt.__webglTexture,0,rt(T)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,Q,Tt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function We(R,T,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),T.depthBuffer){let nt=T.depthTexture,Q=nt&&nt.isDepthTexture?nt.type:null,ct=x(T.stencilBuffer,Q),dt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;K(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt(T),ct,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt(T),ct,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ct,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,R)}else{let nt=T.textures;for(let Q=0;Q<nt.length;Q++){let ct=nt[Q],dt=r.convert(ct.format,ct.colorSpace),j=r.convert(ct.type),J=y(ct.internalFormat,dt,j,ct.normalized,ct.colorSpace);K(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt(T),J,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt(T),J,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,J,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(R,T,H){let nt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(T.depthTexture);Q.__renderTarget=T;let ct=nt?T.depthTexture.image[0]:T.depthTexture.image;(!Q.__webglTexture||ct.width!==T.width||ct.height!==T.height)&&(ct.width=T.width,ct.height=T.height,T.depthTexture.needsUpdate=!0),nt?_t(T.depthTexture,0):lt(T.depthTexture,0);let dt=Q.__webglTexture,j=rt(T),J=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,ht=T.depthTexture.format===xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===pi)K(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,J,dt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ht,J,dt,0);else if(T.depthTexture.format===xi)K(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,J,dt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ht,J,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function un(R){let T=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let nt=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),nt){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,nt.removeEventListener("dispose",Q)};nt.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=nt}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let nt=0;nt<6;nt++)Be(T.__webglFramebuffer[nt],R,nt);else R.texture.mipmaps.length>0?Be(T.__webglFramebuffer[0],R,0):Be(T.__webglFramebuffer,R,0);else if(H){T.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[nt]),T.__webglDepthbuffer[nt]===void 0)T.__webglDepthbuffer[nt]=i.createRenderbuffer(),We(T.__webglDepthbuffer[nt],R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=T.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ct)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),We(T.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function gn(R,T,H){let nt=n.get(R);T!==void 0&&ce(nt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&un(R)}function _n(R){let T=R.texture,H=n.get(R),nt=n.get(T);R.addEventListener("dispose",B),P(R);let Q=R.textures,ct=R.isWebGLCubeRenderTarget===!0,dt=Q.length>1;if(dt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=T.version,a.memory.textures++),ct){H.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){H.__webglFramebuffer[j]=[];for(let J=0;J<T.mipmaps.length;J++)H.__webglFramebuffer[j][J]=i.createFramebuffer()}else H.__webglFramebuffer[j]=i.createFramebuffer()}else{if(T.mipmaps.length>0){H.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)H.__webglFramebuffer[j]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(dt)for(let j=0,J=Q.length;j<J;j++){let ht=n.get(Q[j]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&K(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let j=0;j<Q.length;j++){let J=Q[j];H.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[j]);let ht=r.convert(J.format,J.colorSpace),Tt=r.convert(J.type),U=y(J.internalFormat,ht,Tt,J.normalized,J.colorSpace,R.isXRRenderTarget===!0),q=rt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,U,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,H.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),We(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),te(i.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)ce(H.__webglFramebuffer[j][J],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,J);else ce(H.__webglFramebuffer[j],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);S(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let j=0,J=Q.length;j<J;j++){let ht=Q[j],Tt=n.get(ht),U=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(U=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,Tt.__webglTexture),te(U,ht),ce(H.__webglFramebuffer,R,ht,i.COLOR_ATTACHMENT0+j,U,0),S(ht)&&M(U)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,nt.__webglTexture),te(j,T),T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)ce(H.__webglFramebuffer[J],R,T,i.COLOR_ATTACHMENT0,j,J);else ce(H.__webglFramebuffer,R,T,i.COLOR_ATTACHMENT0,j,0);S(T)?M(j):T.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&un(R)}function A(R){let T=R.textures;for(let H=0,nt=T.length;H<nt;H++){let Q=T[H];if(S(Q)&&Q.mipmapsAutoUpdate===!0){let ct=b(R),dt=n.get(Q).__webglTexture;e.bindTexture(ct,dt),M(ct),e.unbindTexture()}}}let Z=[];function et(R){if(R.samples>0){if(K(R)===!1){let T=R.textures,H=R.width,nt=R.height,Q=i.COLOR_BUFFER_BIT,ct=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(R),j=T.length>1;if(j)for(let ht=0;ht<T.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ht=0;ht<T.length;ht++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let Tt=n.get(T[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Tt,0)}i.blitFramebuffer(0,0,H,nt,0,0,H,nt,Q,i.NEAREST),l===!0&&(Z.length=0,Z.push(i.COLOR_ATTACHMENT0+ht),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Z.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Z))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let ht=0;ht<T.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let Tt=n.get(T[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,Tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let T=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function rt(R){return Math.min(s.maxSamples,R.samples)}function K(R){let T=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Lt(R){let T=a.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function Mt(R,T){let H=R.colorSpace,nt=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==ta&&H!==si&&(Kt.getTransfer(H)===ae?(nt!==ii||Q!==On)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",H)),T}function bt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=tt,this.getTextureUnits=ut,this.setTextureUnits=mt,this.setTexture2D=lt,this.setTexture2DArray=wt,this.setTexture3D=Dt,this.setTextureCube=_t,this.rebindTextures=gn,this.setupRenderTarget=_n,this.updateRenderTargetMipmap=A,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=un,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=K,this.dispose=L}function Ab(i,t){function e(n,s=si){let r,a=Kt.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===uu)return i.BYTE;if(n===du)return i.SHORT;if(n===Er)return i.UNSIGNED_SHORT;if(n===pl)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===ni)return i.HALF_FLOAT;if(n===mu)return i.ALPHA;if(n===gu)return i.RGB;if(n===ii)return i.RGBA;if(n===pi)return i.DEPTH_COMPONENT;if(n===xi)return i.DEPTH_STENCIL;if(n===_u)return i.RED;if(n===_l)return i.RED_INTEGER;if(n===ds)return i.RG;if(n===xl)return i.RG_INTEGER;if(n===vl)return i.RGBA_INTEGER;if(n===ya||n===Sa||n===Ma||n===ba)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===Sl||n===Ml||n===bl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wl||n===Tl||n===El||n===Al||n===Rl||n===wa||n===Cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wl||n===Tl)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===El)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Al)return r.COMPRESSED_R11_EAC;if(n===Rl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wa)return r.COMPRESSED_RG11_EAC;if(n===Cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Pl||n===Dl||n===Ul||n===Il||n===Ll||n===Nl||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Hl||n===Vl||n===Gl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ul)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Il)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ll)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ol)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wl||n===Xl||n===Yl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wl)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$l||n===Zl||n===Ta||n===ql)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Rb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cb=`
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

}`,Bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ha(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fe({vertexShader:Rb,fragmentShader:Cb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new Oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zu=class extends mi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,g=typeof XRWebGLBinding<"u",m=new Bu,_={},v=e.getContextAttributes(),S=null,M=null,b=[],y=[],x=new Vt,w=null,P=null,C=new je;C.viewport=new fe;let N=new je;N.viewport=new fe;let B=[C,N],I=new hl,D=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let lt=b[$];return lt===void 0&&(lt=new xr,b[$]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function($){let lt=b[$];return lt===void 0&&(lt=new xr,b[$]=lt),lt.getGripSpace()},this.getHand=function($){let lt=b[$];return lt===void 0&&(lt=new xr,b[$]=lt),lt.getHandSpace()};function z($){let lt=y.indexOf($.inputSource);if(lt===-1)return;let wt=b[lt];wt!==void 0&&(wt.update($.inputSource,$.frame,c||a),wt.dispatchEvent({type:$.type,data:$.inputSource}))}function O(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",Y);for(let $=0;$<b.length;$++){let lt=y[$];lt!==null&&(y[$]=null,b[$].disconnect(lt))}D=null,L=null,m.reset();for(let $ in _)delete _[$];if(t.setRenderTarget(S),f=null,d=null,u=null,s=null,M=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),P!==null){let $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",O),s.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Dt=null,_t=null;v.depth&&(_t=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=v.stencil?xi:pi,Dt=v.stencil?zs:ei);let Ot={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ot),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Nn(d.textureWidth,d.textureHeight,{format:ii,type:On,depthTexture:new Fi(d.textureWidth,d.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let wt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Nn(f.framebufferWidth,f.framebufferHeight,{format:ii,type:On,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Gt.setContext(s),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y($){for(let lt=0;lt<$.removed.length;lt++){let wt=$.removed[lt],Dt=y.indexOf(wt);Dt>=0&&(y[Dt]=null,b[Dt].disconnect(wt))}for(let lt=0;lt<$.added.length;lt++){let wt=$.added[lt],Dt=y.indexOf(wt);if(Dt===-1){for(let Ot=0;Ot<b.length;Ot++)if(Ot>=y.length){y.push(wt),Dt=Ot;break}else if(y[Ot]===null){y[Ot]=wt,Dt=Ot;break}if(Dt===-1)break}let _t=b[Dt];_t&&_t.connect(wt)}}function W($,lt){lt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(lt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let lt=$.near,wt=$.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),I.near=N.near=C.near=lt,I.far=N.far=C.far=wt,(D!==I.near||L!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,L=I.far),I.layers.mask=$.layers.mask|6,C.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;let Dt=$.parent,_t=I.cameras;W(I,Dt);for(let Ot=0;Ot<_t.length;Ot++)W(_t[Ot],Dt);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),tt($,I,Dt)};function tt($,lt,wt){wt===null?$.matrix.copy(lt.matrixWorld):($.matrix.copy(wt.matrixWorld),$.matrix.invert(),$.matrix.multiply(lt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(lt.projectionMatrix),$.projectionMatrixInverse.copy(lt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Go*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function($){return _[$]};let ut=null;function mt($,lt){if(h=lt.getViewerPose(c||a),p=lt,h!==null){let wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Dt=!1;wt.length!==I.cameras.length&&(I.cameras.length=0,Dt=!0);for(let Et=0;Et<wt.length;Et++){let te=wt[Et],le=null;if(f!==null)le=f.getViewport(te);else{let De=u.getViewSubImage(d,te);le=De.viewport,Et===0&&(t.setRenderTargetTextures(M,De.colorTexture,De.depthStencilTexture),t.setRenderTarget(M))}let Xt=B[Et];Xt===void 0&&(Xt=new je,Xt.layers.enable(Et),Xt.viewport=new fe,B[Et]=Xt),Xt.matrix.fromArray(te.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(te.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(le.x,le.y,le.width,le.height),Et===0&&(I.matrix.copy(Xt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Dt===!0&&I.cameras.push(Xt)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let Et=u.getDepthInformation(wt[0]);Et&&Et.isValid&&Et.texture&&m.init(Et,s.renderState)}if(_t&&_t.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let Et=0;Et<wt.length;Et++){let te=wt[Et].camera;if(te){let le=_[te];le||(le=new ha,_[te]=le);let Xt=u.getCameraImage(te);le.sourceTexture=Xt}}}}for(let wt=0;wt<b.length;wt++){let Dt=y[wt],_t=b[wt];Dt!==null&&_t!==void 0&&_t.update(Dt,lt,c||a)}ut&&ut($,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),p=null}let Gt=new mm;Gt.setAnimationLoop(mt),this.setAnimationLoop=function($){ut=$},this.dispose=function(){}}},Pb=new se,Tm=new Ht;Tm.set(-1,0,0,0,1,0,0,0,1);function Db(i,t){function e(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,Tu(i)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function s(m,_,v,S,M){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(m,_):_.isMeshLambertMaterial?(r(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(m,_),u(m,_)):_.isMeshPhongMaterial?(r(m,_),h(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(m,_),d(m,_),_.isMeshPhysicalMaterial&&f(m,_,M)):_.isMeshMatcapMaterial?(r(m,_),p(m,_)):_.isMeshDepthMaterial?r(m,_):_.isMeshDistanceMaterial?(r(m,_),g(m,_)):_.isMeshNormalMaterial?r(m,_):_.isLineBasicMaterial?(a(m,_),_.isLineDashedMaterial&&o(m,_)):_.isPointsMaterial?l(m,_,v,S):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,e(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===mn&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,e(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===mn&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,e(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,e(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let v=t.get(_),S=v.envMap,M=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(Pb.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Tm),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,m.aoMapTransform))}function a(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform))}function o(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,v,S){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*v,m.scale.value=S*.5,_.map&&(m.map.value=_.map,e(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function h(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function u(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function d(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function f(m,_,v){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===mn&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,_){_.matcap&&(m.matcap.value=_.matcap)}function g(m,_){let v=t.get(_).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ub(i,t,e,n){let s={},r={};function a(v,S){let M=S.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,S){let M=s[v.id];M===void 0&&(p(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));let b=S.program;n.updateUBOMapping(v,b);let y=t.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function l(v){let S=i.createBuffer(),M=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],M=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let y=0,x=M.length;y<x;y++){let w=M[y];if(Array.isArray(w))for(let P=0,C=w.length;P<C;P++)h(w[P],y,P,b);else h(w,y,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,S,M,b){if(d(v,S,M,b)===!0){let y=v.__offset,x=v.value;if(Array.isArray(x)){let w=0;for(let P=0;P<x.length;P++){let C=x[P],N=g(C,!0);u(C,v.__data,w),w+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,v.__data)}}function u(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function d(v,S,M,b){let y=v.value,x=S+"_"+M;if(Array.isArray(y)){b[x]===void 0&&(b[x]=[]);let w=b[x],P=!1;for(let C=0;C<y.length;C++)f(y[C],w,C)===!0&&(P=!0);return P}return f(y,b,x)}function f(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{let b=S[M];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function p(v){let S=v.uniforms,M=0,b=16;for(let x=0,w=S.length;x<w;x++){let P=Array.isArray(S[x])?S[x]:[S[x]];for(let C=0,N=P.length;C<N;C++){let B=P[C],I=Array.isArray(B.value)?B.value:[B.value],D=Array.isArray(S[x])||Array.isArray(B.value),L=M;for(let O=0,Y=I.length;O<Y;O++){let W=I[O],tt=g(W,D),ut=M%b,mt=ut%tt.boundary,Gt=ut+mt;M+=mt,Gt!==0&&b-Gt<tt.storage&&(M+=b-Gt),O===0&&(L=M),M+=tt.storage}let z=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new z((M-L)/Float32Array.BYTES_PER_ELEMENT),B.__offset=L}}let y=M%b;return y>0&&(M+=b-y),v.__size=M,v.__cache={},this}function g(v,S){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let S=v.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function _(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:_}}var Ib=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function Lb(){return vi===null&&(vi=new Mr(Ib,16,16,ds,ni),vi.name="DFG_LUT",vi.minFilter=Ke,vi.magFilter=Ke,vi.wrapS=di,vi.wrapT=di,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var nc=class{constructor(t={}){let{canvas:e=kp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=On}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=f,m=new Set([vl,xl,_l]),_=new Set([On,ei,Er,zs,ml,gl]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,y=null,x=[],w=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,B=null,I=null,D=null,L=null;this._outputColorSpace=qe;let z=0,O=0,Y=null,W=-1,tt=null,ut=new fe,mt=new fe,Gt=null,$=new $t(0),lt=0,wt=e.width,Dt=e.height,_t=1,Ot=null,ge=null,Et=new fe(0,0,wt,Dt),te=new fe(0,0,wt,Dt),le=!1,Xt=new Ns,De=new qo,_e=!1,en=!1,ce=new se,We=new k,Be=new fe,un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gn=!1;function _n(){return Y===null?_t:1}let A=n;function Z(E,F){return e.getContext(E,F)}let et,rt,K,Lt,Mt,bt,R,T,H,nt,Q,ct,dt,j,J,ht,Tt,U,q,it,at,gt,xt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),A===null){let F="webgl2";if(A=Z(F,E),A===null)throw Z(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(E){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Ft("WebGLRenderer: "+E.message),E}function Nt(){et=new XS(A),et.init(),at=new Ab(A,et),rt=new LS(A,et,t,at),K=new Tb(A,et),rt.reversedDepthBuffer&&d&&K.buffers.depth.setReversed(!0),I=A.createFramebuffer(),D=A.createFramebuffer(),L=A.createFramebuffer(),Lt=new ZS(A),Mt=new ub,bt=new Eb(A,et,K,Mt,rt,at,Lt),R=new WS(C),T=new $x(A),gt=new US(A,T),H=new YS(A,T,Lt,gt),nt=new jS(A,H,T,gt,Lt),U=new qS(A,rt,bt),J=new NS(Mt),Q=new hb(C,R,et,rt,gt,J),ct=new Db(C,Mt),dt=new fb,j=new vb(et),Tt=new DS(C,R,K,nt,p,l),ht=new wb(C,nt,rt),xt=new Ub(A,Lt,rt,K),q=new IS(A,et,Lt),it=new $S(A,et,Lt),Lt.programs=Q.programs,C.capabilities=rt,C.extensions=et,C.properties=Mt,C.renderLists=dt,C.shadowMap=ht,C.state=K,C.info=Lt}g!==On&&(P=new KS(g,e.width,e.height,o,s,r));let st=new zu(C,A);this.xr=st,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let E=et.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=et.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(E){E===void 0||E===_t||(_t=E,this.setSize(wt,Dt,!1))},this.getSize=function(E){return E.set(wt,Dt)},this.setSize=function(E,F,X=!0){if(st.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=E,Dt=F,e.width=Math.floor(E*_t),e.height=Math.floor(F*_t),X===!0&&(e.style.width=E+"px",e.style.height=F+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(wt*_t,Dt*_t).floor()},this.setDrawingBufferSize=function(E,F,X){wt=E,Dt=F,_t=X,e.width=Math.floor(E*X),e.height=Math.floor(F*X),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(g===On){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ut)},this.getViewport=function(E){return E.copy(Et)},this.setViewport=function(E,F,X,V){E.isVector4?Et.set(E.x,E.y,E.z,E.w):Et.set(E,F,X,V),K.viewport(ut.copy(Et).multiplyScalar(_n()).round())},this.getScissor=function(E){return E.copy(te)},this.setScissor=function(E,F,X,V){E.isVector4?te.set(E.x,E.y,E.z,E.w):te.set(E,F,X,V),K.scissor(mt.copy(te).multiplyScalar(_n()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(E){K.setScissorTest(le=E)},this.setOpaqueSort=function(E){Ot=E},this.setTransparentSort=function(E){ge=E},this.getClearColor=function(E){return E.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,X=!0){let V=0;if(E){let G=!1;if(Y!==null){let ft=Y.texture.format;G=m.has(ft)}if(G){let ft=Y.texture.type,At=_.has(ft),pt=Tt.getClearColor(),St=Tt.getClearAlpha(),It=pt.r,Bt=pt.g,Jt=pt.b;At?(v[0]=It,v[1]=Bt,v[2]=Jt,v[3]=St,A.clearBufferuiv(A.COLOR,0,v)):(S[0]=It,S[1]=Bt,S[2]=Jt,S[3]=St,A.clearBufferiv(A.COLOR,0,S))}else V|=A.COLOR_BUFFER_BIT}F&&(V|=A.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&A.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),B=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),P!==null&&P.dispose(),Tt.dispose(),dt.dispose(),j.dispose(),bt.dispose(),Mt.dispose(),R.dispose(),nt.dispose(),H.dispose(),gt.dispose(),xt.dispose(),Q.dispose(),st.dispose(),st.removeEventListener("sessionstart",md),st.removeEventListener("sessionend",gd),ms.stop()};function Wt(E){E.preventDefault(),bu("WebGLRenderer: Context Lost."),N=!0}function Pt(){bu("WebGLRenderer: Context Restored."),N=!1;let E=Lt.autoReset,F=ht.enabled,X=ht.autoUpdate,V=ht.needsUpdate,G=ht.type;Nt(),Lt.autoReset=E,ht.enabled=F,ht.autoUpdate=X,ht.needsUpdate=V,ht.type=G}function vt(E){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Yt(E){let F=E.target;F.removeEventListener("dispose",Yt),Ie(F)}function Ie(E){$n(E),Mt.remove(E)}function $n(E){let F=Mt.get(E).programs;F!==void 0&&(F.forEach(function(X){Q.releaseProgram(X)}),(E.isShaderMaterial||E.isNodeMaterial)&&Q.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,X,V,G,ft){F===null&&(F=un);let At=G.isMesh&&G.matrixWorld.determinantAffine()<0,pt=eg(E,F,X,V,G);K.setMaterial(V,At);let St=X.index,It=1;if(V.wireframe===!0){if(St=H.getWireframeAttribute(X),St===void 0)return;It=2}let Bt=X.drawRange,Jt=X.attributes.position,Ct=Bt.start*It,qt=(Bt.start+Bt.count)*It;ft!==null&&(Ct=Math.max(Ct,ft.start*It),qt=Math.min(qt,(ft.start+ft.count)*It)),St!==null?(Ct=Math.max(Ct,0),qt=Math.min(qt,St.count)):Jt!=null&&(Ct=Math.max(Ct,0),qt=Math.min(qt,Jt.count));let Te=qt-Ct;if(Te<0||Te===1/0)return;gt.setup(G,V,pt,X,St);let de,he=q;if(St!==null&&(de=T.get(St),he=it,he.setIndex(de)),G.isMesh)V.wireframe===!0?(K.setLineWidth(V.wireframeLinewidth*_n()),he.setMode(A.LINES)):he.setMode(A.TRIANGLES);else if(G.isLine){let nn=V.linewidth;nn===void 0&&(nn=1),K.setLineWidth(nn*_n()),G.isLineSegments?he.setMode(A.LINES):G.isLineLoop?he.setMode(A.LINE_LOOP):he.setMode(A.LINE_STRIP)}else G.isPoints?he.setMode(A.POINTS):G.isSprite&&he.setMode(A.TRIANGLES);if(G.isBatchedMesh)if(et.get("WEBGL_multi_draw"))he.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let nn=G._multiDrawStarts,Rt=G._multiDrawCounts,dn=G._multiDrawCount,ie=St?T.get(St).bytesPerElement:1,gs=Mt.get(V).currentProgram.getUniforms();for(let sn=0;sn<dn;sn++)gs.setValue(A,"_gl_DrawID",sn),he.render(nn[sn]/ie,Rt[sn])}else if(G.isInstancedMesh)he.renderInstances(Ct,Te,G.count);else if(X.isInstancedBufferGeometry){let nn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Rt=Math.min(X.instanceCount,nn);he.renderInstances(Ct,Te,Rt)}else he.render(Ct,Te)};function pd(E,F,X,V){B!==null&&E.isNodeMaterial&&B.setObject(V,E),_e===!0&&J.setState(E,X,!1),E.transparent===!0&&E.side===wn&&E.forceSinglePass===!1?(E.side=mn,E.needsUpdate=!0,Ur(E,F,V),E.side=hs,E.needsUpdate=!0,Ur(E,F,V),E.side=wn):Ur(E,F,V)}this.compile=function(E,F,X=null){X===null&&(X=E),B!==null&&B.renderStart(E,F,X),y=j.get(X),y.init(F),w.push(y),X.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(y.pushLight(G),G.castShadow&&y.pushShadow(G))}),E!==X&&E.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(y.pushLight(G),G.castShadow&&y.pushShadow(G))}),y.setupLights(),B!==null&&B.updateLights(y.state.lightsArray),en=this.localClippingEnabled,_e=J.init(this.clippingPlanes,en),_e===!0&&J.setGlobalState(this.clippingPlanes,F),B!==null&&ht.render(y.state.shadowsArray,X,F);let V=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ft=G.material;if(ft)if(Array.isArray(ft))for(let At=0;At<ft.length;At++){let pt=ft[At];pd(pt,X,F,G),V.add(pt)}else pd(ft,X,F,G),V.add(ft)}),y=w.pop(),B!==null&&B.renderEnd(),V},this.compileAsync=function(E,F,X=null){let V=this.compile(E,F,X);return new Promise(G=>{function ft(){if(V.forEach(function(At){let St=Mt.get(At).currentProgram;(St===void 0||St.isReady())&&V.delete(At)}),V.size===0){G(E);return}setTimeout(ft,10)}et.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Pc=null;function Q0(E){Pc&&Pc(E)}function md(){ms.stop()}function gd(){ms.start()}let ms=new mm;ms.setAnimationLoop(Q0),typeof self<"u"&&ms.setContext(self),this.setAnimationLoop=function(E){Pc=E,st.setAnimationLoop(E),E===null?ms.stop():ms.start()},st.addEventListener("sessionstart",md),st.addEventListener("sessionend",gd),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;B!==null&&B.renderStart(E,F);let X=st.enabled===!0&&st.isPresenting===!0,V=P!==null&&(Y===null||X)&&P.begin(C,Y);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(F),F=st.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,F,Y),y=j.get(E,w.length),y.init(F),y.state.textureUnits=bt.getTextureUnits(),w.push(y),ce.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?De.setFromArrayCamera(F):Xt.setFromProjectionMatrix(ce,Gn,F.reversedDepth),en=this.localClippingEnabled,_e=J.init(this.clippingPlanes,en),b=dt.get(E,x.length),b.init(),x.push(b),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let At=C.xr.getDepthSensingMesh();At!==null&&Dc(At,F,-1/0,C.sortObjects)}Dc(E,F,0,C.sortObjects),b.finish(),B!==null&&B.updateLights(y.state.lightsArray),C.sortObjects===!0&&b.sort(Ot,ge),gn=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,gn&&Tt.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),_e===!0&&J.beginShadows();let G=y.state.shadowsArray;if(ht.render(G,E,F),_e===!0&&J.endShadows(),(V&&P.hasRenderPass())===!1){let At=b.opaque,pt=b.transmissive;if(y.setupLights(),F.isArrayCamera){let St=F.cameras;if(pt.length>0)for(let It=0,Bt=St.length;It<Bt;It++){let Jt=St[It];xd(At,pt,E,Jt)}gn&&Tt.render(E);for(let It=0,Bt=St.length;It<Bt;It++){let Jt=St[It];_d(b,E,Jt,Jt.viewport)}}else pt.length>0&&xd(At,pt,E,F),gn&&Tt.render(E),_d(b,E,F)}Y!==null&&O===0&&(bt.updateMultisampleRenderTarget(Y),bt.updateRenderTargetMipmap(Y)),V&&P.end(C),E.isScene===!0&&E.onAfterRender(C,E,F),gt.resetDefaultState(),W=-1,tt=null,w.pop(),w.length>0?(y=w[w.length-1],bt.setTextureUnits(y.state.textureUnits),_e===!0&&J.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,B!==null&&B.renderEnd()};function Dc(E,F,X,V){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)y.pushLight(E),E.castShadow&&y.pushShadow(E);else if(E.isSprite){let At=F.isArrayCamera?De:Xt;if(!E.frustumCulled||E.intersectsFrustum(At)){V&&Be.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ce);let pt=nt.update(E),St=E.material;St.visible&&b.push(E,pt,St,X,Be.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){let At=F.isArrayCamera?De:Xt;if(!E.frustumCulled||E.intersectsFrustum(At)){let pt=nt.update(E),St=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Be.copy(E.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Be.copy(pt.boundingSphere.center)),Be.applyMatrix4(E.matrixWorld).applyMatrix4(ce)),Array.isArray(St)){let It=pt.groups;for(let Bt=0,Jt=It.length;Bt<Jt;Bt++){let Ct=It[Bt],qt=St[Ct.materialIndex];qt&&qt.visible&&b.push(E,pt,qt,X,Be.z,Ct,F)}}else St.visible&&b.push(E,pt,St,X,Be.z,null,F)}}}let ft=E.children;for(let At=0,pt=ft.length;At<pt;At++)Dc(ft[At],F,X,V)}function _d(E,F,X,V){let{opaque:G,transmissive:ft,transparent:At}=E;y.setupLightsView(X),_e===!0&&J.setGlobalState(C.clippingPlanes,X),V&&K.viewport(ut.copy(V)),G.length>0&&za(G,F,X),ft.length>0&&za(ft,F,X),At.length>0&&za(At,F,X),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function xd(E,F,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[V.id]===void 0){let Ct=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[V.id]=new Nn(1,1,{generateMipmaps:!0,type:Ct?ni:On,minFilter:Bs,samples:Math.max(4,rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let ft=y.state.transmissionRenderTarget[V.id],At=V.viewport||ut;ft.setSize(At.z*C.transmissionResolutionScale,At.w*C.transmissionResolutionScale);let pt=C.getRenderTarget(),St=C.getActiveCubeFace(),It=C.getActiveMipmapLevel();C.setRenderTarget(ft),C.getClearColor($),lt=C.getClearAlpha(),lt<1&&C.setClearColor(16777215,.5),C.clear(),gn&&Tt.render(X);let Bt=C.toneMapping;C.toneMapping=_i;let Jt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),y.setupLightsView(V),_e===!0&&J.setGlobalState(C.clippingPlanes,V),za(E,X,V),bt.updateMultisampleRenderTarget(ft),bt.updateRenderTargetMipmap(ft),et.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let qt=0,Te=F.length;qt<Te;qt++){let de=F[qt],{object:he,geometry:nn,material:Rt,group:dn}=de;if(Rt.side===wn&&he.layers.test(V.layers)){let ie=Rt.side;Rt.side=mn,Rt.needsUpdate=!0,vd(he,X,V,nn,Rt,dn),Rt.side=ie,Rt.needsUpdate=!0,Ct=!0}}Ct===!0&&(bt.updateMultisampleRenderTarget(ft),bt.updateRenderTargetMipmap(ft))}C.setRenderTarget(pt,St,It),C.setClearColor($,lt),Jt!==void 0&&(V.viewport=Jt),C.toneMapping=Bt}function za(E,F,X){let V=F.isScene===!0?F.overrideMaterial:null;for(let G=0,ft=E.length;G<ft;G++){let At=E[G],{object:pt,geometry:St,group:It}=At,Bt=At.material;Bt.allowOverride===!0&&V!==null&&(Bt=V),pt.layers.test(X.layers)&&vd(pt,F,X,St,Bt,It)}}function vd(E,F,X,V,G,ft){B!==null&&G.isNodeMaterial&&B.setObject(E,G),E.onBeforeRender(C,F,X,V,G,ft),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(C,F,X,V,E,ft),G.transparent===!0&&G.side===wn&&G.forceSinglePass===!1?(G.side=mn,G.needsUpdate=!0,C.renderBufferDirect(X,F,V,G,E,ft),G.side=hs,G.needsUpdate=!0,C.renderBufferDirect(X,F,V,G,E,ft),G.side=wn):C.renderBufferDirect(X,F,V,G,E,ft),E.onAfterRender(C,F,X,V,G,ft)}function yd(E){let F=0;for(let X of E)X.texture!==null&&F++;return F}function Ur(E,F,X){F.isScene!==!0&&(F=un);let V=Mt.get(E),G=y.state.lights,ft=y.state.shadowsArray,At=G.state.version,pt=Q.getParameters(E,G.state,ft,F,X,y.state.lightProbeGridArray),St=Q.getProgramCacheKey(pt),It=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let Bt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=R.get(E.envMap||V.environment,Bt),V.envMapRotation=V.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,It===void 0&&(E.addEventListener("dispose",Yt),It=new Map,V.programs=It,V.programVariants=new Map);let Jt=It.get(St);if(Jt!==void 0){if(V.currentProgram===Jt&&V.lightsStateVersion===At)return Md(E,pt),Jt}else pt.uniforms=Q.getUniforms(E),B!==null&&E.isNodeMaterial&&B.build(E,X,pt),E.onBeforeCompile(pt,C),Jt=Q.acquireProgram(pt,St),It.set(St,Jt),V.uniforms=pt.uniforms;let Ct=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ct.clippingPlanes=J.uniform),Md(E,pt),V.needsLights=ig(E),V.lightsStateVersion=At,V.needsLights&&(Ct.ambientLightColor.value=G.state.ambient,Ct.sunLights.value=G.state.sun,Ct.sunLightShadows.value=G.state.sunShadow,Ct.directionalLights.value=G.state.directional,Ct.directionalLightShadows.value=G.state.directionalShadow,Ct.spotLights.value=G.state.spot,Ct.spotLightShadows.value=G.state.spotShadow,Ct.rectAreaLights.value=G.state.rectArea,Ct.ltc_1.value=G.state.rectAreaLTC1,Ct.ltc_2.value=G.state.rectAreaLTC2,Ct.pointLights.value=G.state.point,Ct.pointLightShadows.value=G.state.pointShadow,Ct.hemisphereLights.value=G.state.hemi,Ct.sunShadowMatrix.value=G.state.sunShadowMatrix,Ct.sunShadowCascade.value=G.state.sunShadowCascade,Ct.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ct.spotLightMatrix.value=G.state.spotLightMatrix,Ct.spotLightMap.value=G.state.spotLightMap,Ct.pointShadowMatrix.value=G.state.pointShadowMatrix),V.numLightProbeGrids=yd(y.state.lightProbeGridArray),V.currentProgram=Jt,V.uniformsList=null,Jt}function tg(E,F,X,V,G){let ft=Mt.get(E),At=ft.currentProgram.id+","+V+","+G,pt=ft.programVariants.get(At);return pt===void 0?(pt=Ur(E,F,X),ft.programVariants.set(At,pt)):(ft.currentProgram=pt,ft.uniformsList=null,ft.outputColorSpace=V,ft.toneMapping=G),pt}function Sd(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=Ar.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Md(E,F){let X=Mt.get(E);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function eg(E,F,X,V,G){F.isScene!==!0&&(F=un),bt.resetTextureUnits();let ft=F.fog,At=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,pt=Y===null?C.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Kt.workingColorSpace,St=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,It=R.get(V.envMap||At,St),Bt=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Jt=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ct=!!X.morphAttributes.position,qt=!!X.morphAttributes.normal,Te=!!X.morphAttributes.color,de=_i;V.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(de=C.toneMapping);let he=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,nn=he!==void 0?he.length:0,Rt=Mt.get(V),dn=y.state.lights;if(_e===!0&&(en===!0||E!==tt)){let pe=E===tt&&V.id===W;J.setState(V,E,pe)}let ie=!1,gs=!1;V.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==dn.state.version||G.isBatchedMesh&&Rt.batching===!1||!G.isBatchedMesh&&Rt.batching===!0||G.isBatchedMesh&&Rt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Rt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Rt.instancing===!1||!G.isInstancedMesh&&Rt.instancing===!0||G.isSkinnedMesh&&Rt.skinning===!1||!G.isSkinnedMesh&&Rt.skinning===!0||G.isInstancedMesh&&Rt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Rt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Rt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Rt.instancingMorph===!1&&G.morphTexture!==null||Rt.envMap!==It||V.fog===!0&&Rt.fog!==ft||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==J.numPlanes||Rt.numIntersection!==J.numIntersection)||Rt.vertexAlphas!==Bt||Rt.vertexTangents!==Jt||Rt.morphTargets!==Ct||Rt.morphNormals!==qt||Rt.morphColors!==Te||Rt.morphTargetsCount!==nn||Rt.numLightProbeGrids!==yd(y.state.lightProbeGridArray)?ie=!0:(Rt.outputColorSpace!==pt||Rt.toneMapping!==de)&&(gs=!0):(ie=!0,Rt.__version=V.version);let sn=Rt.currentProgram;(ie===!0||gs===!0)&&(sn=gs===!0?tg(V,F,G,pt,de):Ur(V,F,G),B&&V.isNodeMaterial&&B.onUpdateProgram(V,sn,Rt));let ka=!1,Vi=!1,_s=!1,ee=sn.getUniforms(),Xe=Rt.uniforms;if(K.useProgram(sn.program)&&(ka=!0,Vi=!0,_s=!0),V.id!==W&&(W=V.id,Vi=!0),ka||tt!==E){K.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ee.setValue(A,"projectionMatrix",E.projectionMatrix),ee.setValue(A,"viewMatrix",E.matrixWorldInverse);let ze=ee.map.cameraPosition;ze!==void 0&&ze.setValue(A,We.setFromMatrixPosition(E.matrixWorld)),rt.logarithmicDepthBuffer&&ee.setValue(A,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ee.setValue(A,"isOrthographic",E.isOrthographicCamera===!0),tt!==E&&(tt=E,Vi=!0,_s=!0)}if(Rt.needsLights&&(dn.state.sunShadowMap.length>0&&ee.setValue(A,"sunShadowMap",dn.state.sunShadowMap,bt),dn.state.directionalShadowMap.length>0&&ee.setValue(A,"directionalShadowMap",dn.state.directionalShadowMap,bt),dn.state.spotShadowMap.length>0&&ee.setValue(A,"spotShadowMap",dn.state.spotShadowMap,bt),dn.state.pointShadowMap.length>0&&ee.setValue(A,"pointShadowMap",dn.state.pointShadowMap,bt)),G.isSkinnedMesh){ee.setOptional(A,G,"bindMatrix"),ee.setOptional(A,G,"bindMatrixInverse");let pe=G.skeleton;pe&&(pe.boneTexture===null&&pe.computeBoneTexture(),ee.setValue(A,"boneTexture",pe.boneTexture,bt))}G.isBatchedMesh&&(ee.setOptional(A,G,"batchingTexture"),ee.setValue(A,"batchingTexture",G._matricesTexture,bt),ee.setOptional(A,G,"batchingIdTexture"),ee.setValue(A,"batchingIdTexture",G._indirectTexture,bt),ee.setOptional(A,G,"batchingColorTexture"),G._colorsTexture!==null&&ee.setValue(A,"batchingColorTexture",G._colorsTexture,bt));let Zn=X.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&U.update(G,X,sn),(Vi||Rt.receiveShadow!==G.receiveShadow)&&(Rt.receiveShadow=G.receiveShadow,ee.setValue(A,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(Xe.envMapIntensity.value=F.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=Lb()),Vi){if(ee.setValue(A,"toneMappingExposure",C.toneMappingExposure),Rt.needsLights&&ng(Xe,_s),ft&&V.fog===!0&&ct.refreshFogUniforms(Xe,ft),ct.refreshMaterialUniforms(Xe,V,_t,Dt,y.state.transmissionRenderTarget[E.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let pe=M,ze=0;for(let ri of y.state.lightProbeGridArray)ri.texture!==null&&(pe.textures[ze]=ri.texture,pe.min[ze]=ri.boundingBox.min,pe.max[ze]=ri.boundingBox.max,pe.resolution[ze]=ri.resolution,pe.intensity[ze]=ri.intensity,ze++);for(let ri in pe)pe[ri].length=ze;Xe.probesSH.value=pe.textures,Xe.probesMin.value=pe.min,Xe.probesMax.value=pe.max,Xe.probesResolution.value=pe.resolution,Xe.probesIntensity.value=pe.intensity}Ar.upload(A,Sd(Rt),Xe,bt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ar.upload(A,Sd(Rt),Xe,bt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ee.setValue(A,"center",G.center),ee.setValue(A,"modelViewMatrix",G.modelViewMatrix),ee.setValue(A,"normalMatrix",G.normalMatrix),ee.setValue(A,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let pe=V.uniformsGroups;for(let ze=0,ri=pe.length;ze<ri;ze++){let wd=pe[ze];xt.update(wd,sn),xt.bind(wd,sn)}}return sn}function ng(E,F){E.ambientLightColor.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function ig(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(E,F,X){let V=Mt.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Mt.get(E.texture).__webglTexture=F,Mt.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let X=Mt.get(E);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,X=0){Y=E,z=F,O=X;let V=null,G=!1,ft=!1;if(E){let pt=Mt.get(E);if(pt.__useDefaultFramebuffer!==void 0){K.bindFramebuffer(A.FRAMEBUFFER,pt.__webglFramebuffer),ut.copy(E.viewport),mt.copy(E.scissor),Gt=E.scissorTest,K.viewport(ut),K.scissor(mt),K.setScissorTest(Gt),W=-1;return}else if(pt.__webglFramebuffer===void 0)bt.setupRenderTarget(E);else if(pt.__hasExternalTextures)bt.rebindTextures(E,Mt.get(E.texture).__webglTexture,Mt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Bt=E.depthTexture;if(pt.__boundDepthTexture!==Bt){if(Bt!==null&&Mt.has(Bt)&&(E.width!==Bt.image.width||E.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");bt.setupDepthRenderbuffer(E)}}let St=E.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(ft=!0);let It=Mt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(It[F])?V=It[F][X]:V=It[F],G=!0):E.samples>0&&bt.useMultisampledRTT(E)===!1?V=Mt.get(E).__webglMultisampledFramebuffer:Array.isArray(It)?V=It[X]:V=It,ut.copy(E.viewport),mt.copy(E.scissor),Gt=E.scissorTest}else ut.copy(Et).multiplyScalar(_t).round(),mt.copy(te).multiplyScalar(_t).round(),Gt=le;if(X!==0&&(V=I),K.bindFramebuffer(A.FRAMEBUFFER,V)&&K.drawBuffers(E,V),K.viewport(ut),K.scissor(mt),K.setScissorTest(Gt),G){let pt=Mt.get(E.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+F,pt.__webglTexture,X)}else if(ft){let pt=F;for(let St=0;St<E.textures.length;St++){let It=Mt.get(E.textures[St]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+St,It.__webglTexture,X,pt)}}else if(E!==null&&X!==0){let pt=Mt.get(E.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,pt.__webglTexture,X)}W=-1};function bd(E){let F=Mt.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=rt.textureFormatReadable(E.format),F.__typeReadable=rt.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,X,V,G,ft,At,pt=0){if(!(E&&E.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&At!==void 0&&(St=St[At]),Array.isArray(St)&&(St=St[0]),St){let It=K.getBoundFramebuffer(A.READ_FRAMEBUFFER);K.bindFramebuffer(A.READ_FRAMEBUFFER,St);try{let Bt=E.textures[pt],Jt=Bt.format,Ct=Bt.type;E.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+pt);let qt=bd(Bt);if(qt.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-V&&X>=0&&X<=E.height-G&&A.readPixels(F,X,V,G,at.convert(Jt),at.convert(Ct),ft)}finally{K.bindFramebuffer(A.READ_FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(E,F,X,V,G,ft,At,pt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&At!==void 0&&(St=St[At]),Array.isArray(St)&&(St=St[0]),St)if(F>=0&&F<=E.width-V&&X>=0&&X<=E.height-G){let It=K.getBoundFramebuffer(A.READ_FRAMEBUFFER);K.bindFramebuffer(A.READ_FRAMEBUFFER,St);let Bt=E.textures[pt],Jt=Bt.format,Ct=Bt.type;E.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+pt);let qt=bd(Bt);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Te),A.bufferData(A.PIXEL_PACK_BUFFER,ft.byteLength,A.STREAM_READ),A.readPixels(F,X,V,G,at.convert(Jt),at.convert(Ct),0),A.bindBuffer(A.PIXEL_PACK_BUFFER,null),K.bindFramebuffer(A.READ_FRAMEBUFFER,It);let de=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Vp(A,de,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Te),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ft),A.bindBuffer(A.PIXEL_PACK_BUFFER,null),A.deleteBuffer(Te),A.deleteSync(de),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,X=0){let V=Math.pow(2,-X),G=Math.floor(E.image.width*V),ft=Math.floor(E.image.height*V),At=F!==null?F.x:0,pt=F!==null?F.y:0;bt.setTexture2D(E,0),K.activeTexture(A.TEXTURE0),A.copyTexSubImage2D(A.TEXTURE_2D,X,0,0,At,pt,G,ft),K.unbindTexture()},this.copyTextureToTexture=function(E,F,X=null,V=null,G=0,ft=0){let At,pt,St,It,Bt,Jt,Ct,qt,Te,de=E.isCompressedTexture?E.mipmaps[ft]:E.image;if(X!==null)At=X.max.x-X.min.x,pt=X.max.y-X.min.y,St=X.isBox3?X.max.z-X.min.z:1,It=X.min.x,Bt=X.min.y,Jt=X.isBox3?X.min.z:0;else{let ee=Math.pow(2,-G);At=Math.floor(E.width*ee),pt=Math.floor(E.height*ee),E.isDataArrayTexture?St=de.depth:E.isData3DTexture?St=Math.floor(de.depth*ee):St=1,It=0,Bt=0,Jt=0}V!==null?(Ct=V.x,qt=V.y,Te=V.z):(Ct=0,qt=0,Te=0);let he=at.convert(F.format),nn=at.convert(F.type),Rt;F.isData3DTexture?(bt.setTexture3D(F,0),Rt=A.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(bt.setTexture2DArray(F,0),Rt=A.TEXTURE_2D_ARRAY):(bt.setTexture2D(F,0),Rt=A.TEXTURE_2D),K.activeTexture(A.TEXTURE0),K.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,F.flipY),K.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),K.pixelStorei(A.UNPACK_ALIGNMENT,F.unpackAlignment);let dn=K.getParameter(A.UNPACK_ROW_LENGTH),ie=K.getParameter(A.UNPACK_IMAGE_HEIGHT),gs=K.getParameter(A.UNPACK_SKIP_PIXELS),sn=K.getParameter(A.UNPACK_SKIP_ROWS),ka=K.getParameter(A.UNPACK_SKIP_IMAGES);K.pixelStorei(A.UNPACK_ROW_LENGTH,de.width),K.pixelStorei(A.UNPACK_IMAGE_HEIGHT,de.height),K.pixelStorei(A.UNPACK_SKIP_PIXELS,It),K.pixelStorei(A.UNPACK_SKIP_ROWS,Bt),K.pixelStorei(A.UNPACK_SKIP_IMAGES,Jt);let Vi=E.isDataArrayTexture||E.isData3DTexture,_s=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let ee=Mt.get(E),Xe=Mt.get(F),Zn=Mt.get(ee.__renderTarget),pe=Mt.get(Xe.__renderTarget);K.bindFramebuffer(A.READ_FRAMEBUFFER,Zn.__webglFramebuffer),K.bindFramebuffer(A.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ze=0;ze<St;ze++)Vi&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Mt.get(E).__webglTexture,G,Jt+ze),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Mt.get(F).__webglTexture,ft,Te+ze)),A.blitFramebuffer(It,Bt,It+At,Bt+pt,Ct,qt,Ct+At,qt+pt,A.DEPTH_BUFFER_BIT,A.NEAREST);K.bindFramebuffer(A.READ_FRAMEBUFFER,null),K.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||Mt.has(E)){let ee=Mt.get(E),Xe=Mt.get(F);K.bindFramebuffer(A.READ_FRAMEBUFFER,D),K.bindFramebuffer(A.DRAW_FRAMEBUFFER,L);for(let Zn=0;Zn<St;Zn++)Vi?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ee.__webglTexture,G,Jt+Zn):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,ee.__webglTexture,G),_s?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Xe.__webglTexture,ft,Te+Zn):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Xe.__webglTexture,ft),G!==0?A.blitFramebuffer(It,Bt,It+At,Bt+pt,Ct,qt,Ct+At,qt+pt,A.COLOR_BUFFER_BIT,A.NEAREST):_s?A.copyTexSubImage3D(Rt,ft,Ct,qt,Te+Zn,It,Bt,At,pt):A.copyTexSubImage2D(Rt,ft,Ct,qt,It,Bt,At,pt);K.bindFramebuffer(A.READ_FRAMEBUFFER,null),K.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else _s?E.isDataTexture||E.isData3DTexture?A.texSubImage3D(Rt,ft,Ct,qt,Te,At,pt,St,he,nn,de.data):F.isCompressedArrayTexture?A.compressedTexSubImage3D(Rt,ft,Ct,qt,Te,de.width,de.height,St,he,de.data):A.texSubImage3D(Rt,ft,Ct,qt,Te,At,pt,St,he,nn,de):E.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,ft,Ct,qt,At,pt,he,nn,de.data):E.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,ft,Ct,qt,de.width,de.height,he,de.data):A.texSubImage2D(A.TEXTURE_2D,ft,Ct,qt,At,pt,he,nn,de);K.pixelStorei(A.UNPACK_ROW_LENGTH,dn),K.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ie),K.pixelStorei(A.UNPACK_SKIP_PIXELS,gs),K.pixelStorei(A.UNPACK_SKIP_ROWS,sn),K.pixelStorei(A.UNPACK_SKIP_IMAGES,ka),ft===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&A.generateMipmap(Rt),K.unbindTexture()},this.initRenderTarget=function(E){Mt.get(E).__webglFramebuffer===void 0&&bt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?bt.setTextureCube(E,0):E.isData3DTexture?bt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?bt.setTexture2DArray(E,0):bt.setTexture2D(E,0),K.unbindTexture()},this.resetState=function(){z=0,O=0,Y=null,K.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};function rc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ne;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Am(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let g=0;g<a[h].length;++g)f.push(a[h][g][d]);let p=Am(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Am(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Tn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Je(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let g=h.getComponent(d,p);o.setComponent(d+u,p,g)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Nb=new Float64Array(1),VA=new Int32Array(Nb.buffer);var ac=.53,Pr=-5.1,ku=5.1,oc="#523320",Fb="#C4921F",lc="#E2B547",Ob="#F4EDE3",Cm=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Wn=(i,t,e)=>i+(t-i)*e,Hu=(i,t,e)=>{let n=Cm((e-i)/(t-i));return n*n*(3-2*n)},Gu=i=>{if(i>3.4){let t=(i-3.4)/1.7;return{r:ac*Math.pow(Math.max(0,1-Math.pow(t,2.1)),.62),y:-.12*t*t}}if(i<-1.9){let t=(-1.9-i)/3.2;return{r:Math.max(.045,ac*Math.pow(Math.max(0,1-Math.pow(t,1.9)),.85)),y:.4*Math.pow(t,1.8)}}return{r:ac,y:0}},fs=(i,t)=>{let{r:e,y:n}=Gu(i);return Math.acos(Cm((t-n)/e,-1,1))/Math.PI};function Wu(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new la(n);return s.colorSpace=qe,s.anisotropy=8,s}function Bb(){let i=[],e=[],n=[],s=[];for(let o=0;o<=26;o++)i.push(ku-1.7*Math.pow(o/26,2));for(let o=3;o>-1.8;o-=.6)i.push(o);for(let o=0;o<=22;o++)i.push(-1.9-3.2*o/22);i.forEach(o=>{let{r:l,y:c}=Gu(o);for(let h=0;h<=72;h++){let u=h/72*Math.PI*2;e.push(o,c-Math.cos(u)*l,Math.sin(u)*l),n.push((o-Pr)/(ku-Pr),h/72)}});for(let o=0;o<i.length-1;o++)for(let l=0;l<72;l++){let c=o*73+l,h=c+72+1;s.push(c,c+1,h,h,c+1,h+1)}let r=new Ne;r.setAttribute("position",new re(e,3)),r.setAttribute("uv",new re(n,2)),r.setIndex(s),r.computeVertexNormals();let a=r.attributes.normal;for(let o=0;o<i.length;o++){let l=o*73,c=l+72,h=new k(a.getX(l)+a.getX(c),a.getY(l)+a.getY(c),a.getZ(l)+a.getZ(c)).normalize();a.setXYZ(l,h.x,h.y,h.z),a.setXYZ(c,h.x,h.y,h.z)}return r}var zb=()=>Wu(2048,1024,(i,t,e)=>{let n=r=>(r-Pr)/(ku-Pr)*t,s=e/2;i.fillStyle="#fdfcf9",i.fillRect(0,0,t,e);for(let r of[1,-1]){let a=p=>s+r*p*s,o=p=>{i.beginPath(),p.forEach(([g,m],_)=>_?i.lineTo(n(g),a(m)):i.moveTo(n(g),a(m)))},l=i.createLinearGradient(0,a(.62),0,a(1));l.addColorStop(0,"#d9d2c600"),l.addColorStop(.3,"#d3ccc0"),l.addColorStop(1,"#b7afa3"),i.fillStyle=l,i.fillRect(0,Math.min(a(.62),a(1)),t,.38*s);let c=i.createRadialGradient(0,0,0,0,0,1);c.addColorStop(0,"#5a4c3e88"),c.addColorStop(1,"#5a4c3e00"),i.save(),i.translate(n(.5),a(.66)),i.scale(330,105),i.fillStyle=c,i.fillRect(-1,-1,2,2),i.restore();let h=p=>{let g=[];for(let m=0;m<=30;m++){let _=m/30;g.push([-2.55-1.15*Math.pow(1-_,1.7)+p,_])}return g};for(let[p,g]of[[.34,lc],[.2,"#fdfcf9"],[.13,Fb],[0,oc]])o([...h(p),[Pr,1],[Pr,0]]),i.closePath(),i.fillStyle=g,i.fill();i.strokeStyle="#8d8b8824",i.lineWidth=1.2;for(let p=-2.2;p<4;p+=.71)o([[p,0],[p,1]]),i.stroke();for(let p of[.2,.33,.62,.8])o([[-2.6,p],[3.9,p]]),i.stroke();let u=(p,g,m,_)=>{let v=fs(p,_),S=fs(p,m),M=n(p-g/2),b=Math.min(a(v),a(S)),y=Math.abs(a(S)-a(v));i.strokeStyle="#77716a",i.lineWidth=2.2,i.beginPath(),i.roundRect(M,b,g/10.2*t,y,9),i.stroke(),i.fillStyle="#2a2320",i.beginPath();let x=a(fs(p,Wn(m,_,.76)));i.roundRect(n(p)-5,x-7,10,14,4),i.fill()};u(3.55,.24,-.16,.34),u(-2.42,.22,-.13,.35);for(let p of[.62,.36])u(p,.15,-.02,.27);for(let p=3.26;p>-2.24;p-=.142){if(Math.abs(p-.62)<.09||Math.abs(p-.36)<.09)continue;let g=a(fs(p,.13));i.fillStyle="#cfcac2",i.beginPath(),i.roundRect(n(p)-7.6,g-13.5,15.2,27,7.6),i.fill(),i.fillStyle="#1d1a1c",i.beginPath(),i.roundRect(n(p)-5.4,g-10.5,10.8,21,5.4),i.fill(),i.fillStyle="#7d93a02e",i.fillRect(n(p)-3.5,g-r*8-2,7,4)}let d=[],f=[];for(let p=0;p<=40;p++){let g=Wn(4.1,4.76,p/40),{r:m,y:_}=Gu(g);if(_+m<.19)break;let S=Hu(4.1,4.2,g);d.push([g,fs(g,Wn(.27,.335,S))]),f.push([g,fs(g,Wn(.21,.185,Hu(4.1,4.5,g)))])}o([...d,...f.reverse()]),i.closePath(),i.fillStyle="#16171b",i.fill(),i.strokeStyle="#6d6862",i.lineWidth=2,i.stroke(),i.strokeStyle="#e9e5dd",i.lineWidth=3.4;for(let[p,g]of[[4.27,4.25],[4.44,4.47]])o([[p,fs(p,.35)],[g,fs(g,.17)]]),i.stroke();i.strokeStyle="#8d8b8866",i.lineWidth=1.6,o([[4.82,0],[4.82,1]]),i.stroke()}i.fillStyle="#e9e5dd",i.fillRect(n(4.4),s-2.4,n(4.8)-n(4.4),4.8);for(let r of[1,-1]){i.save(),i.translate(n(1.72),s+r*s*.3),r<0&&i.rotate(Math.PI);let a=t/10.2,o=e/(Math.PI*2*ac);i.scale(1,o/a),i.fillStyle=oc,i.textAlign="center",i.textBaseline="middle",i.font=`600 ${.34*a}px Cinzel, serif`,i.fillText("AL-ESSAWI",0,0),i.restore()}});function cc(i,{flip:t=!1,lowerU:e=.97,upperU:n=.92,camber:s=.018,cap:r=!0}={}){let o=[],l=[],c=[],h=(p,g)=>5*g*(.2969*Math.sqrt(p)-.126*p-.3516*p*p+.2843*p**3-.1036*p**4);i.forEach(p=>{for(let g=0;g<34;g++){let m=g<=16,_=m?16-g:g-16-1,v=Math.pow(_/16,1.7),S=(m?1:-1)*h(v,p.t)+s*4*v*(1-v);o.push(p.x-v*p.c,p.p[0]+p.up[0]*S*p.c,p.p[1]+p.up[1]*S*p.c),l.push(m?v*n:e,p.v)}});for(let p=0;p<i.length-1;p++)for(let g=0;g<33;g++){let m=p*34+g,_=m+34;t?c.push(m,m+1,_,_,m+1,_+1):c.push(m,_,m+1,_,_+1,m+1)}if(r){let p=(i.length-1)*34;for(let g=0;g<16;g++){let m=p+g,_=p+34-1-g;t?c.push(m,m+1,_,_,m+1,_-1):c.push(m,_,m+1,_,_-1,m+1)}}let d=new Ne;d.setAttribute("position",new re(o,3)),d.setAttribute("uv",new re(l,2)),d.setIndex(c),d.computeVertexNormals();let f=d.attributes.normal;for(let p=0;p<i.length;p++){let g=p*34+16,m=g+1,_=new k(f.getX(g)+f.getX(m),f.getY(g)+f.getY(m),f.getZ(g)+f.getZ(m)).normalize();f.setXYZ(g,_.x,_.y,_.z),f.setXYZ(m,_.x,_.y,_.z)}return d}var ve={root:.28,kink:1.86,tip:4.72},Pa=i=>-.27+(i-ve.root)*.088+.1*Math.pow(i/ve.tip,2.2),hc=i=>1.72-(i-ve.root)*.505,uc=i=>i<ve.kink?Wn(2.52,1.74,(i-ve.root)/(ve.kink-ve.root)):Wn(1.74,.64,(i-ve.kink)/(ve.tip-ve.kink));function Rm(i){let t=[];for(let o of[ve.root,.7,1.2,ve.kink,2.5,3.2,3.9,4.4,ve.tip])t.push({x:hc(o),c:uc(o),p:[Pa(o),i*o],up:[1,0],t:Wn(.135,.098,o/ve.tip),v:(o-ve.root)/(ve.tip-ve.root)*.8});let e=ve.tip,n=Pa(e),s=.17,r=hc(e),a=uc(e);for(let o=1;o<=13;o++){let l=o/13,c=.075;s=Wn(.17,1.3,Hu(0,.5,l)),e+=Math.cos(s)*c,n+=Math.sin(s)*c,t.push({x:r-.05-.62*Math.pow(l,1.25),c:Wn(a,.24,Math.pow(l,.8)),p:[n,i*e],up:[Math.cos(s),-i*Math.sin(s)],t:.095,v:.8+.2*l})}return cc(t,{flip:i<0})}var kb=()=>Wu(1024,1024,(i,t,e)=>{let n=d=>d*.92*t,s=d=>e-d*.8*e,r=(d,f,p=2,g="#7f7d7a")=>{i.strokeStyle=g,i.lineWidth=p,i.beginPath(),i.moveTo(n(d[0]),s(d[1])),i.lineTo(n(f[0]),s(f[1])),i.stroke()};i.fillStyle="#cfcfcc",i.fillRect(0,0,t,e),i.fillStyle="#b4b0a9",i.fillRect(.94*t,0,.06*t,e);let a=d=>uc(d*(ve.tip-ve.root)+ve.root),o=7,l=()=>(o=o*16807%2147483647)/2147483647;for(let d=0;d<1;d+=.0555)for(let f=.13;f<.7;f+=.19){let p=l();i.fillStyle=p>.5?`rgba(255,255,255,${(p-.5)*.2})`:`rgba(70,64,58,${(.5-p)*.12})`,i.fillRect(n(f),s(d+.0555),n(.19),.0555*.8*e)}let c=i.createLinearGradient(0,0,n(.13),0);c.addColorStop(0,"#f4f4f2"),c.addColorStop(.6,"#dddcd9"),c.addColorStop(1,"#c4c3c0"),i.fillStyle=c,i.fillRect(0,s(1),n(.125),.8*e),r([.127,.03],[.127,1],3,"#5d5a57");for(let d of[.07,.29,.46,.63,.8,.97])r([0,d],[.127,d],2.4,"#6b6865");for(let d=.0555;d<1;d+=.111)r([.13,d],[.68,d],1.2,"#8f8d8a88");for(let d of[.32,.51])r([d,0],[d,1],1.2,"#8f8d8a77");for(let[d,f]of[[.1,.22],[.36,.46],[.47,.57],[.58,.68],[.69,.78]])i.fillStyle="#c3c2bf",i.fillRect(n(.6),s(f),n(.125),(f-d)*.8*e),i.strokeStyle="#5f5c59",i.lineWidth=2.6,i.strokeRect(n(.6),s(f),n(.125),(f-d)*.8*e);i.fillStyle="#d6d5d2",i.fillRect(n(.735),s(.97),n(.265),.96*.8*e),r([.735,.01],[.735,.8],5,"#4b4845"),r([.765,.8],[.765,.965],4,"#4b4845");for(let d of[.345,.795,.965])r([.735,d],[1,d],4.4,"#4b4845");r([.86,.01],[.86,.79],1.4,"#8f8d8a"),i.setLineDash([10,8]),r([.2,.02],[.2,.36],2,"#9a2f1c88"),r([.57,.02],[.57,.36],2,"#9a2f1c88"),i.setLineDash([]),i.strokeStyle="#8b8985",i.lineWidth=1.6;for(let[d,f]of[[.4,.24],[.42,.52],[.42,.7],[.25,.42],[.25,.6]])i.beginPath(),i.ellipse(n(d),s(f),9/a(f)*1.4,5,0,0,7),i.stroke();let h=i.createLinearGradient(0,s(0),0,s(.09));h.addColorStop(0,"#4a423a99"),h.addColorStop(1,"#4a423a00"),i.fillStyle=h,i.fillRect(0,s(.09),t,.09*.8*e);let u=.13*e;i.fillStyle="#e9e7e3",i.fillRect(0,u,t,e*.07),i.fillStyle=oc,i.fillRect(0,0,t,u),i.fillStyle=lc,i.fillRect(0,u-8,t,8)}),zi={x0:-5.15,w:2.3,y0:.3,h:2};function Hb(){let i=[];for(let[r,a,o]of[[-.06,-2.45,2.25],[.05,-2.92,1.82],[.16,-3.15,1.6],[1,-4.36,.62]])i.push({x:a,c:o,p:[.44+r*1.68,0],up:[0,1],t:.095,v:0});let t=cc(i,{flip:!0,camber:0}),e=t.attributes.position,n=t.attributes.uv,s=t.attributes.normal;for(let r=0;r<e.count;r++){let a=(e.getX(r)-zi.x0)/zi.w,o=e.getZ(r)>0||Math.abs(e.getZ(r))<1e-6&&s.getZ(r)>0;n.setXY(r,o?a*.5:.5+(1-a)*.5,(e.getY(r)-zi.y0)/zi.h)}return t}var Vb=i=>Wu(1024,446,(t,e,n)=>{let s=e/2/zi.w;t.fillStyle=oc,t.fillRect(0,0,e,n);for(let r of[0,1]){t.save(),t.beginPath(),t.rect(r*e/2,0,e/2,n),t.clip();let a=c=>r?e-(c-zi.x0)*s:(c-zi.x0)*s,o=c=>n-(c-zi.y0)/zi.h*n;t.beginPath(),t.moveTo(a(-2.33),o(.3)),t.lineTo(a(-4.49),o(2.2)),t.lineTo(a(-4.56),o(2.2)),t.lineTo(a(-2.4),o(.3)),t.closePath(),t.fillStyle=lc,t.fill(),t.strokeStyle="#2b180d99",t.lineWidth=2,t.beginPath(),t.moveTo(a(-4.22),o(.5)),t.lineTo(a(-4.76),o(2.1)),t.stroke();let l=.8*s/242.4;t.translate(a(-4.29)-.4*s,o(1.16)-.264*s),t.scale(l,l),t.translate(-6.8,-47),i.forEach((c,h)=>{t.fillStyle=h?lc:Ob,t.fill(new Path2D(c))}),t.restore()}}),Vu=class{constructor(){this.paint=[],this.metal=[]}add(t,e,{m:n=null,metal:s=!1}={}){t=t.index?t.toNonIndexed():t,t.deleteAttribute("uv"),n&&t.applyMatrix4(n);let r=new $t(e),a=t.attributes.position.count,o=new Float32Array(a*3);for(let l=0;l<a;l++)r.toArray(o,l*3);return t.setAttribute("color",new Je(o,3)),this[s?"metal":"paint"].push(t),this}turn(t,e,n,s,r={}){return this.add(new ua(t.map(([a,o])=>new Vt(Math.max(a,1e-4),-o)).reverse(),e),n,{...r,m:new se().makeTranslation(...s).multiply(new se().makeRotationZ(-Math.PI/2))})}ball(t,e,n,s=0){return this.add(new as(1,20,14),t,{m:new se().compose(new k(...e),new bn().setFromAxisAngle(new k(0,0,1),s),new k(...n))})}};function Pm(i,t){let e=new Ln,n=new Vu,s=(a,o)=>i({map:a,rough:o}),r=(a,o)=>{let l=new Re(a,o);return e.add(l),l};r(Bb(),s(zb(),.27)),r(rc([Rm(1),Rm(-1)]),s(kb(),.4)),r(Hb(),s(Vb(t),.55)),n.ball("#d8d1c5",[.42,-.36,0],[2.05,.27,.47]);for(let a of[1,-1]){let o=[0,.35,1].map(S=>({x:Wn(-3.72,-4.62,S),c:Wn(1.12,.44,S),p:[.33+S*.14,a*Wn(.08,1.72,S)],up:[1,0],t:.095,v:0}));n.add(cc(o,{flip:a<0,camber:0}),"#efece6");let l=1.74,c=Pa(l)-.45,h=2.12,u=[h,c,a*l];n.turn([[.232,.13],[.243,.05],[.262,.008],[.276,0],[.29,.012],[.303,.055],[.309,.1]],40,"#ffffff",u,{metal:!0}),n.turn([[.309,.1],[.318,.24],[.32,.42],[.311,.68],[.288,.93],[.262,1.1],[.252,1.1],[.25,1]],40,"#f6f3ed",u),n.turn([[.232,.3],[.232,.13]],32,"#4d4a48",u),n.turn([[1e-4,.27],[.07,.3],[.232,.3]],32,"#201d1d",u),n.turn([[1e-4,.13],[.03,.155],[.058,.215],[.068,.29]],20,"#7c7875",u);for(let S=0;S<18;S++){let M=S/18*Math.PI*2;n.add(new rs(.012,.165,.034),S%2?"#5a5755":"#454240",{m:new se().makeTranslation(h-.285,c+Math.cos(M)*.15,a*l+Math.sin(M)*.15).multiply(new se().makeRotationX(M)).multiply(new se().makeRotationY(.7))})}n.turn([[.195,.98],[.192,1.12],[.165,1.32],[.132,1.44],[.124,1.44],[.12,1.36]],32,"#b9b2a8",u,{metal:!0}),n.turn([[.12,1.38],[.085,1.5],[.03,1.66],[1e-4,1.7]],24,"#8c857c",u,{metal:!0}),n.turn([[.25,1.06],[.19,1.06]],32,"#2a2624",u);let d=[],f=a*l,p=[[.2,.27],[.62,.39],[1.4,.5],[2.05,.5]].map(([S,M])=>[h-S,c+M]),g=[[.2,.24],[.62,.22],[1.4,.1],[2.05,.42]].map(([S,M])=>[h-S,c+M]),m=[.012,.045,.045,.012],_=(S,M,b,y)=>d.push(...S,...M,...b,...b,...M,...y);for(let S=0;S<3;S++){for(let M of[1,-1]){let b=[...p[S],f+M*m[S]],y=[...p[S+1],f+M*m[S+1]],x=[...g[S],f+M*m[S]],w=[...g[S+1],f+M*m[S+1]];M>0?_(b,y,x,w):_(b,x,y,w)}_([...p[S],f+m[S]],[...p[S],f-m[S]],[...p[S+1],f+m[S+1]],[...p[S+1],f-m[S+1]])}let v=new Ne;v.setAttribute("position",new re(d,3)),v.computeVertexNormals(),n.add(v,"#ece8e0");for(let S of[1.12,2.35,3.25])n.ball("#c9c6c0",[hc(S)-uc(S)+.12,Pa(S)-.075,a*S],[.46-S*.035,.052,.04],-.05);n.ball(a>0?"#1f8a4c":"#b3261e",[hc(ve.tip)-.06,Pa(ve.tip)+.012,a*(ve.tip+.04)],[.05,.016,.03])}for(let[a,o]of[[2.1,.12],[-1.15,.1]])n.add(cc([0,1].map(l=>({x:a-l*.07,c:.15-l*.07,p:[.52+l*o,0],up:[0,1],t:.09,v:0})),{flip:!0,camber:0}),"#f1eee8");return n.ball("#2a2320",[-5.08,.4,0],[.03,.036,.036]),r(rc(n.paint),i({rough:.3})),r(rc(n.metal),i({rough:.16,metal:1,env:1.1})),e}var Dm="assets/earth-albedo-ZX7BUTPQ.webp";var Um="assets/earth-elevation-DM77RB77.webp";var Im="assets/earth-clouds-R5FLV7V7.webp";var Lm="assets/clouds-far-MVDBBESF.webp";var Nm="assets/clouds-1-7H54SPZC.webp";var Fm="assets/clouds-2-5CXMAG6D.webp";var Om="assets/clouds-3-4F2DWLPJ.webp";var Bm="assets/m-berlin-LG3CW5BB.webp";var zm="assets/m-berlin-depth-3NMSTR57.webp";var km="assets/m-moscow-2YTSJSD3.webp";var Hm="assets/m-moscow-depth-SZGTBIEB.webp";var Vm="assets/m-rome-SMPIHVSN.webp";var Gm="assets/m-rome-depth-AGMCNFWW.webp";var Wm="assets/m-newyork-5RDRW5RO.webp";var Xm="assets/m-newyork-depth-MWBSNQSA.webp";var Ym="assets/m-dubai-UY5QCYKT.webp";var $m="assets/m-dubai-depth-YTGZRY55.webp";var Zm="assets/m-cairo-GBDTLKFV.webp";var qm="assets/m-cairo-depth-AMHLPA6S.webp";var jm="assets/m-paris-NFAFBWQF.webp";var Jm="assets/m-paris-depth-JLT5L4AU.webp";var Km="assets/m-london-RM6GBAUR.webp";var Qm="assets/m-london-depth-BK7DYJBX.webp";var t0="assets/m-beijing-365OCNDA.webp";var e0="assets/m-beijing-depth-HUQPR36O.webp";var Da=10,Xu=Math.PI*2,Ua=Math.PI/180,n0=28,pw=1/Math.tan(15*Ua)/2,ki=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),dc=(i,t,e)=>i+(t-i)*e,mw=()=>new Promise(i=>setTimeout(i)),i0=()=>new Promise(i=>requestAnimationFrame(()=>setTimeout(i))),Si=(i,t,e)=>{let n=ki((e-i)/(t-i));return n*n*(3-2*n)},gw=14,$u={berlin:{img:Bm,dep:zm,x:[-34,34],y:[-2.5,30.5],eye:9,wide:.94,narrow:1.24,tall:.6,line:.13},moscow:{img:km,dep:Hm,x:[-33,33],y:[-2.5,66.5],eye:17,wide:.92,narrow:1.02,tall:.63,line:.14},rome:{img:Vm,dep:Gm,x:[-126,118],y:[-14,66],eye:30,wide:.94,narrow:1.2,tall:.6,line:.13},newyork:{img:Wm,dep:Xm,x:[-13,13],y:[-23,47.4],eye:4,wide:.9,tall:.64,line:.15},dubai:{img:Ym,dep:$m,x:[-250,250],y:[84,846],eye:250,wide:.94,narrow:1.04,tall:.64,line:.15},cairo:{img:Zm,dep:qm,x:[-275,330],y:[-34,164],eye:40,wide:1.28,tall:.62,line:.12},paris:{img:jm,dep:Jm,x:[-92,92],y:[-14,336],eye:92,wide:.9,tall:.62,line:.15},london:{img:Km,dep:Qm,x:[-17,52],y:[-6,110],eye:33,wide:.95,tall:.62,line:.15},beijing:{img:t0,dep:e0,x:[-52,52],y:[-5,47],eye:14.5,wide:.8,narrow:1.05,tall:.6,line:.13}},G3=Object.keys($u),s0=[{img:Lm,top:-.095,tall:.32,D:430,drift:4e-4,rise:0,order:-10},{img:Nm,top:.005,tall:.32,D:88,drift:.0011,rise:1,order:2},{img:Fm,top:.045,tall:.43,D:66,drift:.0016,rise:.6,order:4},{img:Om,top:.26,tall:.25,D:46,drift:.0024,rise:.3,order:7}],Yu=(i,t,e)=>{let n=(t+180)*Ua,s=(90-i)*Ua;return new k(-Math.cos(n)*Math.sin(s),Math.cos(s),Math.sin(n)*Math.sin(s)).multiplyScalar(e)},fc=[30.04,31.24];function _w(i){let n=document.createElement("canvas"),s=n.getContext("2d");n.width=840,n.height=1100;let r=l=>{s.beginPath(),s.roundRect(l,l,840-l*2,1100-l*2,[(840-l*2)*.42])},a=(l,c,h,u,...d)=>{let f=s.createLinearGradient(l,c,h,u);return d.forEach(([p,g])=>f.addColorStop(p,g)),f};r(4),s.fillStyle=a(0,0,840,1100*.4,[0,"#FFFBF2"],[.45,"#EFE5D5"],[1,"#CBBDA5"]),s.fill(),r(26),s.strokeStyle=a(0,0,840,1100,[0,"#CDBFA8"],[1,"#FFFDF7"]),s.lineWidth=7,s.stroke(),r(66),s.save(),s.clip();let o=Math.max(840/i.width,1100/i.height);s.drawImage(i,(840-i.width*o)/2,(1100-i.height*o)/2,i.width*o,i.height*o),s.fillStyle=a(0,0,840*.8,1100*.7,[.3,"#ffffff00"],[.42,"#ffffff30"],[.52,"#ffffff10"],[.525,"#ffffff00"]),s.fillRect(0,0,840,1100),s.restore();for(let l=0;l<7;l++)r(66+l*2),s.strokeStyle=`rgba(58,36,20,${.26-l*.034})`,s.lineWidth=5,s.stroke();return r(62),s.strokeStyle="#C4921F",s.lineWidth=3,s.stroke(),n}var xw={vertexShader:"attribute vec3 color; varying vec2 vUv; varying vec3 vC,vN,vP; void main(){ vUv=uv; vC=color; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`uniform sampler2D map; uniform vec3 base; uniform float tex,rough,metal,env; varying vec2 vUv; varying vec3 vC,vN,vP;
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
    }`},r0=({map:i=null,base:t="#fff",rough:e=.34,metal:n=.02,env:s=.8}={})=>new Fe({...xw,uniforms:{map:{value:i},tex:{value:i?1:0},base:{value:new $t(t)},rough:{value:e},metal:{value:n},env:{value:s}}}),vw=(async()=>{try{let i=document.createElement("canvas"),t=i.getContext("2d",{willReadFrequently:!0});i.width=1,i.height=2,t.fillRect(0,0,1,1);let e=await createImageBitmap(i,{imageOrientation:"flipY"});return t.clearRect(0,0,1,2),t.drawImage(e,0,0),t.getImageData(0,0,1,1).data[3]===0}catch{return!1}})();async function a0(i){for(let t=1;;t++){let e=new AbortController,n,s=()=>{clearTimeout(n),n=setTimeout(()=>e.abort(new Error("stalled")),9e3)};try{s();let r=await fetch(i,{signal:e.signal}),a=[];if(!r.ok)throw new Error("HTTP "+r.status);for(let o=r.body.getReader();;){let{done:l,value:c}=await o.read();if(l)return new Blob(a,{type:r.headers.get("content-type")??""});a.push(c),s()}}catch(r){if(t===3)throw r;await new Promise(a=>setTimeout(a,500*t))}finally{clearTimeout(n)}}}async function pc(i,t=!1){let e=typeof i=="string"?await a0(i):i;if(await vw)return createImageBitmap(e,{imageOrientation:"flipY",premultiplyAlpha:t?"premultiply":"none",colorSpaceConversion:"none"});let n=e instanceof Blob?await createImageBitmap(e):e,s=document.createElement("canvas"),r=s.getContext("2d");return s.width=n.width,s.height=n.height,r.translate(0,s.height),r.scale(1,-1),r.drawImage(n,0,0),s.turned=!0,s}var o0=()=>{let i=Promise.all([pc(Dm),pc(Um),pc(Im)]);return i.catch(()=>{}),i},mc=class{constructor(t,e,n){this.canvas=t,this.symbolPaths=e,this.stops=n,this.fade=1,this.skyReady=!1,this.renderer=new nc({canvas:t,alpha:!0,antialias:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.autoClear=!1,this.renderer.toneMapping=_a,this.renderer.toneMappingExposure=.92,this.maxDpr=Math.min(window.devicePixelRatio||1,1.5),this.dpr=this.maxDpr,this.t=0,this.drag=0,this.head=.55,this.v=0,this.lastStop=null,this.w=1,this.h=1}async tex(t,{srgb:e=!0,aniso:n=1,repeat:s=!1,pre:r=!1,mips:a=!0}={}){let o=t instanceof ImageBitmap||t.turned?t:await pc(t,r),l=this.renderer.capabilities.getMaxAnisotropy(),c=new Qe(o);return c.flipY=!1,c.premultiplyAlpha=r&&!!o.turned,c.colorSpace=e?qe:si,c.anisotropy=Math.min(n,l),s&&(c.wrapS=mr),a||(c.generateMipmaps=!1,c.minFilter=Ke),c.needsUpdate=!0,c}async load(t,e=()=>{}){let n={srgb:!1},[s,r,a]=await t,o=await Promise.all([this.tex(s,{aniso:4,repeat:!0}),this.tex(r,{...n,repeat:!0}),this.tex(a,{...n,repeat:!0})]);e(.7);for(let l of o)this.renderer.initTexture(l),await mw();e(.85),this.buildEarth(...o),this.resize();try{await this.renderer.compileAsync(this.space,this.cam)}catch{}}async loadSky(){let t={srgb:!1},e={srgb:!1,pre:!0},n=(...h)=>{let u=new Mr(new Uint8Array(h),1,1);return u.needsUpdate=!0,u},s=n(128,128,128,255),r=n(0,0,0,0),a=(h,u)=>h.catch(d=>(console.warn("picture not loaded",d),u)),o=async h=>{if(h.image)try{let p=await a0(h.image),g=await createImageBitmap(p),m=await this.tex(h.cut?p:_w(g),e),_=h.cut?g.width/g.height:840/1100;return g.close(),{o:{x:[-50*_,50*_],y:[0,100],eye:h.cut?24:31,wide:h.cut?.94:.8,narrow:h.cut?1.1:.8,tall:.6,line:.13},map:m,dep:s}}catch(p){console.warn("photo not loaded",h.image,p)}let u=$u[h.scene]??$u.cairo,[d,f]=await Promise.all([a(this.tex(u.img,e),r),a(this.tex(u.dep,t),s)]);return{o:u,map:d,dep:f}},[l,c]=await Promise.all([Promise.all(this.stops.map(o)),Promise.all(s0.map(h=>a(this.tex(h.img,{...e,repeat:!0,mips:!1}),r)))]);for(let h of[...c,...l.flatMap(u=>[u.map,u.dep])])this.renderer.initTexture(h),await i0();this.buildVoyage(c,l),await i0();try{await Promise.all([this.renderer.compileAsync(this.skyScene,this.vcam),this.renderer.compileAsync(this.flight,this.wcam)])}catch{}this.skyReady=!0,this.fade=0}buildEarth(t,e,n){let s=this.space=new Is;this.cam=new je(n0,1,.1,400);let r=new k(-.62,.58,.62).normalize(),a=this.globe=new Ln;s.add(a),this.earthU={map:{value:t},elev:{value:e},clouds:{value:n},sun:{value:r},drift:{value:0},logo:{value:0}};let o=new Re(new as(Da,128,88),new Fe({uniforms:this.earthU,vertexShader:"varying vec2 vUv; varying vec3 vN,vE,vP; void main(){ vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vE=normalize(mat3(modelMatrix)*vec3(normal.z,0.,-normal.x)+1e-5); vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`uniform sampler2D map,elev,clouds; uniform vec3 sun; uniform float drift,logo; varying vec2 vUv; varying vec3 vN,vE,vP;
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
        }`}));a.add(o);let l=new Re(new Oi(Da*3.2,Da*3.2),new Fe({transparent:!0,depthWrite:!1,uniforms:{o:{value:1},sun:this.earthU.sun},vertexShader:"varying vec2 p;void main(){p=position.xy/10.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float o;varying vec2 p;void main(){float r=length(p);float s=.55+.45*dot(p/max(r,.001),normalize(vec2(-.62,.58)));float a=exp(-max(r-.985,0.)*13.)*.95+exp(-max(r-.985,0.)*3.4)*.32;a*=smoothstep(1.6,1.15,r)*mix(.45,1.,s);gl_FragColor=vec4(mix(vec3(.80,.90,.93),vec3(1.,.985,.94),s),a*o);}"}));l.renderOrder=-2,this.air=l,s.add(l);let c=[fc,...this.stops.filter(v=>Number.isFinite(v.lat)&&Number.isFinite(v.lon)&&Math.hypot(v.lat-fc[0],v.lon-fc[1])>1.5).map(v=>[v.lat,v.lon])],h=[],u=[],d=[],f=72,p=6,g=Yu(...fc,1);c.slice(1).forEach((v,S)=>{let M=Yu(...v,1),b=g.angleTo(M),y=h.length/3;for(let x=0;x<=f;x++){let w=x/f,P=D=>g.clone().multiplyScalar(Math.sin((1-D)*b)).addScaledVector(M,Math.sin(D*b)).divideScalar(Math.sin(b)).multiplyScalar(Da*(1.006+Math.sin(D*Math.PI)*(.05+b*.055))),C=P(w),N=P(Math.min(1,w+.01)).sub(P(Math.max(0,w-.01))).normalize(),B=new k().crossVectors(N,C).normalize(),I=new k().crossVectors(B,N);for(let D=0;D<p;D++){let L=D/p*Xu,z=C.clone().addScaledVector(B,Math.cos(L)*.034).addScaledVector(I,Math.sin(L)*.034);h.push(z.x,z.y,z.z),u.push(w,S)}}for(let x=0;x<f;x++)for(let w=0;w<p;w++){let P=y+x*p+w,C=y+x*p+(w+1)%p;d.push(P,C,P+p,C,C+p,P+p)}});let m=new Ne;m.setAttribute("position",new re(h,3)),m.setAttribute("a",new re(u,2)),m.setIndex(d),this.routeU={gap:{value:.88/Math.max(4,c.length-1)},grow:{value:0},time:{value:0},o:{value:1}},c.length>1&&a.add(new Re(m,new Fe({transparent:!0,side:wn,uniforms:this.routeU,vertexShader:"attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float grow,time,o,gap;varying vec2 v;void main(){float g=clamp(grow*1.9-v.y*gap,0.,1.);if(v.x>g)discard;float p=fract(time*.16+v.y*.27);float s=smoothstep(.16,0.,abs(v.x-p*1.3));gl_FragColor=vec4(mix(vec3(.80,.56,.12),vec3(1.,.93,.70),s),o);}"})));let _=r0({base:"#D8A23A",rough:.24,metal:1,env:1.15});this.pins=c.map(v=>{let S=new Ln,M=Yu(...v,Da*1.006);S.position.copy(M),S.quaternion.setFromUnitVectors(new k(0,0,1),M.clone().normalize());let b=new Re(new as(.115,20,14),_),y=new Re(new da(.19,.225,40),new Fe({transparent:!0,depthWrite:!1,uniforms:{o:{value:0}},vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float o;void main(){gl_FragColor=vec4(.77,.57,.12,o);}"}));return S.add(b,y),a.add(S),{g:S,ring:y}}),this.buildRibbon(s),this.plane=Pm(r0,this.symbolPaths),s.add(this.plane)}buildRibbon(t){let n=new Float32Array(964),s=[];for(let l=0;l<=240;l++)for(let c=0;c<2;c++){let h=(l*2+c)*2;n[h]=l/240,n[h+1]=c?1:-1}for(let l=0;l<240;l++){let c=l*2;s.push(c,c+1,c+2,c+1,c+3,c+2)}let r=new Ne;r.setAttribute("position",new Je(new Float32Array(1446),3)),r.setAttribute("a",new Je(n,2)),r.setIndex(s),this.ribbonU={head:{value:0},len:{value:5},rad:{value:13},w:{value:.3},far0:{value:50},time:{value:0}},this.orbit=new Ln;let a=new Re(r,new Fe({side:wn,transparent:!0,uniforms:this.ribbonU,vertexShader:"attribute vec2 a; uniform float head,len,rad,w,far0; varying float vT,vS,vA; void main(){ float t=a.x, an=head-.16-t*len; vec3 r=vec3(cos(an),sin(an),0.); float p=pow(1.-t,.9)*smoothstep(-.02,.34,t); vec3 d=normalize(vec3(r.xy*.42,1.)); vT=t; vS=a.y; vA=an; vec4 q=modelViewMatrix*vec4(r*rad,1.); float near=clamp((-q.z-far0)/(rad*2.)+.5,0.,1.); gl_Position=projectionMatrix*(q+vec4(mat3(modelViewMatrix)*d*a.y*w*p*mix(.5,1.15,near),0.)); }",fragmentShader:"uniform float time; varying float vT,vS,vA; void main(){ float k=.5+.5*sin(vA*1.6+vS*.7+3.9); vec3 c=mix(vec3(.74,.52,.13),vec3(.86,.65,.22),smoothstep(0.,.55,k)); c=mix(c,vec3(1.,.90,.62),smoothstep(.62,1.,k)); float sh=fract(vT-time*.13); c=mix(c,vec3(1.,.97,.86),smoothstep(.05,0.,abs(sh-.5))*.8); gl_FragColor=vec4(c,smoothstep(1.,.55,vT)); }"}));a.frustumCulled=!1,this.orbit.add(a),t.add(this.orbit);let o=(l,c,h,u)=>new bn().setFromAxisAngle(new k(l,c,h),u);this.orbit.quaternion.copy(o(0,0,1,.34)).multiply(o(1,0,0,1.08)).multiply(o(0,1,0,Math.PI))}buildVoyage(t,e){let n=this.skyScene=new Is;this.vcam=new je(30,1,1,400),this.quad=new Oi(1,1);let s={transparent:!0,depthWrite:!1,blending:ul,blendSrc:dl,blendDst:ga};this.air2={hy:{value:0},asp:{value:1},tint:{value:new $t(1,1,1)}},this.low=e.map(()=>0),this.layers=s0.map((a,o)=>{let l={...this.air2,map:{value:t[o]},box:{value:new Vt(a.top,a.tall)},off:{value:0}},c=new Re(this.quad,new Fe({...s,uniforms:l,vertexShader:"uniform float hy,asp,off; uniform vec2 box; varying vec2 v; void main(){ v=vec2(position.x*asp/2.6+off,uv.y); gl_Position=vec4(position.x*2.,hy-2.*(box.x+box.y*(1.-uv.y)),.9995,1.); }",fragmentShader:"uniform sampler2D map; uniform vec3 tint; varying vec2 v; void main(){ vec4 c=texture2D(map,v); gl_FragColor=vec4(c.rgb*tint,c.a); }"}));return c.frustumCulled=!1,c.renderOrder=a.order,n.add(c),{...a,m:c,u:l}}),this.sights=e.map(({o:a,map:o,dep:l})=>{let c={map:{value:o},dep:{value:l},par:{value:new Vt},haze:{value:0},line:{value:0},soft:{value:1},hz:{value:new $t},sweep:{value:1}},h=new Re(this.quad,new Fe({...s,uniforms:c,vertexShader:"varying vec2 vUv;varying vec3 w;void main(){vUv=uv;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`uniform sampler2D map,dep; uniform vec2 par; uniform float haze,line,soft,sweep; uniform vec3 hz; varying vec2 vUv; varying vec3 w;
          void main(){ float z=texture2D(dep,vUv).r-.5; vec4 c=texture2D(map,vUv+par*z); float e=line+soft*.35*(sin(w.x*.31)*.5+sin(w.x*.83+1.3)*.3+sin(w.x*.12+4.)*.6); float a=smoothstep(e,e+soft,w.y);
            float fog=clamp(haze+.55*(1.-smoothstep(e,e+soft*3.4,w.y)),0.,1.); float s=smoothstep(.16,0.,abs(vUv.x*.8+vUv.y*.5-sweep)); vec3 col=c.rgb*(1.+s*.32); col=mix(col,hz*c.a,fog); a*=1.-haze*.35; gl_FragColor=vec4(col,c.a)*a; }`}));return h.renderOrder=0,n.add(h),{o:a,m:h,u:c}}),this.flight=new Is,this.jet=this.plane.clone(),n.add(this.jet),this.wing=this.plane.clone(),this.wing.position.set(0,0,0),this.wing.scale.setScalar(1),this.wing.visible=!0,this.flight.add(this.wing),this.wcam=new je(72,1,.02,60);let r=new Oi(1,1);r.translate(-.5,0,0),this.trailU={o:{value:1}},this.trail=new Re(r,new Fe({transparent:!0,depthWrite:!1,side:wn,uniforms:this.trailU,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float o;varying vec2 v;void main(){float a=pow(v.x,1.6)*smoothstep(.5,.1,abs(v.y-.5));gl_FragColor=vec4(mix(vec3(1.),vec3(.93,.74,.34),smoothstep(.55,1.,v.x)*.8),a*o);}"})),this.trail.renderOrder=1,n.add(this.trail)}resize(){this.w=this.canvas.clientWidth||innerWidth,this.h=this.canvas.clientHeight||innerHeight,this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(this.w,this.h,!1)}setDpr(t){t=ki(t,.75,this.maxDpr),Math.abs(t-this.dpr)>.04&&(this.dpr=t,this.resize())}update(t,e){if(this.t+=e,this.renderer.clear(),t.scene!=="sky")return this.drawEarth(t,e);this.skyReady&&(this.fade=Math.min(1,this.fade+e*1.8),this.drawSky(t,e))}drawEarth(t,e){let n=this.t,s=this.earthU,r=this.cam;this.lastStop=null,t.held||(this.drag*=Math.pow(.55,e)),this.globe.rotation.y=-(90+gw)*Ua+t.spin+this.drag+(t.idle?Math.sin(n*.11)*.09:0),s.drift.value=n*6e-4,s.logo.value=t.logo,this.routeU.grow.value=t.grow,this.routeU.time.value=n,this.routeU.o.value=(1-Si(0,.5,t.logo))*Si(.25,.9,t.trail),this.pins.forEach((_,v)=>{let S=Si(0,1,ki(t.grow*2-(v?.5+v*.64/Math.max(4,this.pins.length-1):0)))*(1-Si(0,.6,t.logo))*Si(.25,.9,t.trail);_.g.visible=S>.01,_.g.scale.setScalar(Math.max(.001,S));let M=(n*.45+v*.21)%1;_.ring.scale.setScalar(1+M*1.9),_.ring.material.uniforms.o.value=.9*(1-M)}),this.head+=e*t.idle*dc(1.15,.15,Si(-.05,.55,Math.sin(this.head)));let a=t.pin===void 0?this.head:dc(this.head,Math.round((this.head-t.pinHead)/Xu)*Xu+t.pinHead,t.pin),o=13.1,l=this.ribbonU;l.head.value=a,l.rad.value=o,l.len.value=Math.max(.001,4.7*t.trail),l.w.value=.17*Si(0,.1,t.trail)*dc(.45,1,t.trail),l.time.value=n,this.orbit.visible=t.trail>.01;let c=this.orbit.quaternion,h=new k(-Math.sin(a),Math.cos(a),0).applyQuaternion(c),u=new k(Math.cos(a),Math.sin(a),0).applyQuaternion(c),d=new k(0,0,1).applyQuaternion(c);d.addScaledVector(u,.25).normalize();let f=new k().crossVectors(h,d).normalize();d.crossVectors(f,h),this.plane.position.copy(u).multiplyScalar(o),this.plane.quaternion.setFromRotationMatrix(new se().makeBasis(h,d,f)),this.plane.rotateX(-.2+Math.sin(n*.6)*.05),this.plane.scale.setScalar(.24*t.planeScale),this.plane.visible=t.planeScale>.01;let p=this.h/2/(Math.tan(n0*Ua/2)*t.u),g=t.el+t.py*.05,m=t.px*.06;l.far0.value=p,r.aspect=this.w/this.h,r.near=Math.max(.5,p-40),r.far=p+60,r.updateProjectionMatrix(),r.position.set(Math.sin(m)*Math.cos(g)*p,Math.sin(g)*p,Math.cos(m)*Math.cos(g)*p),r.lookAt(0,0,0),r.projectionMatrix.elements[8]=-(t.cx*2-1),r.projectionMatrix.elements[9]=-(1-t.cy*2),r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),this.air.quaternion.copy(r.quaternion),this.air.material.uniforms.o.value=t.air??1,this.renderer.render(this.space,r)}drawSky(t,e){let n=this.t,s=this.w,r=this.h,a=s/r,o=this.vcam,l=y=>y/pw,c=Math.max(a*1.12,1),h=-t.stop*c*l(100),u=this.lastStop===null||e<=0?0:(t.stop-this.lastStop)/Math.max(e,.001);this.lastStop=t.stop,this.v+=(ki(u,-1.6,1.6)-this.v)*(1-Math.pow(.02,e));let d=Math.sin(Math.PI*Math.abs(t.stop-Math.round(t.stop)))*1.4,f=1-t.horizon*2;o.aspect=a,o.updateProjectionMatrix(),o.projectionMatrix.elements[8]=-((t.shift??.5)*2-1),o.projectionMatrix.elements[9]=-f,o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.position.set(h+t.px*1.6,d-t.py*.9,0),this.air2.hy.value=f,this.air2.asp.value=a,this.air2.tint.value.setRGB(...t.tint),this.wind=(this.wind??0)+e*t.idle,this.sights.forEach(({o:y,m:x,u:w},P)=>{let C=t.stop-P,N=y.x[1]-y.x[0],B=y.y[1]-y.y[0],I=y.y[1]-y.eye,D=Math.min((a<1?y.narrow??y.wide:y.wide)*Math.min(a*t.room,1.75)/N,y.tall*t.tall/I)*l(100),L=Math.min(y.line,(y.eye-y.y[0])*D/l(100)*.66);if(this.low[P]=y.line-L,x.visible=Math.abs(C)<1&&t.sights>.001,!x.visible)return;let z=P===0?t.sights:1;x.scale.set(N*D,B*D,1);let O=-P*c*l(100);x.position.set(O,((y.y[0]+y.y[1])/2-y.eye)*D-(1-z)*(I+20)*D*.9-Si(.2,.9,Math.abs(C))*3,-100),w.par.value.set(ki(C*.9+t.px*.35,-1,1)*.055,t.py*.012),w.haze.value=ki(Si(.12,.85,Math.abs(C))*.75+(1-z)*.6),w.line.value=-L*l(100),w.soft.value=.05*(.4+.6*L/y.line)*l(100),w.hz.value.setRGB(...t.tint).multiply(yw),w.sweep.value=-.3+Si(.55,0,Math.abs(C))*2});let p=ki(t.stop,0,this.low.length-1),g=Math.floor(p),m=dc(this.low[g],this.low[Math.min(g+1,this.low.length-1)],p-g);this.layers.forEach(y=>{y.u.off.value=o.position.x/l(y.D)/2.6+.5-this.wind*y.drift,y.u.box.value.x=y.top+o.position.y/l(y.D)-m*y.rise});let _=this.jet,v=this.v,S=t.jet[0]-v*.13,M=t.jet[1]+Math.sin(n*.8)*.006-Math.abs(v)*.02,b=62;if(_.visible=this.trail.visible=t.jetScale>.01,_.visible){_.position.set(o.position.x+(S-(t.shift??.5))*a*l(b),o.position.y+(t.horizon-M)*l(b),-b),_.rotation.set(0,Math.PI-.32,0,"YXZ"),_.rotateZ(.05+ki(Math.abs(v),0,1)*.04),_.rotateX(.16-v*.3+Math.sin(n*.7)*.03);let y=t.jetSize*l(b)/10;_.scale.setScalar(y*t.jetScale),this.trail.position.copy(_.position).add(new k(4.9*y,.1*y,-1.4*y)),this.trail.rotation.set(0,Math.PI-.32,.05),this.trail.scale.set((.1+Math.abs(v)*.5)*a*l(b),.75*y,1),this.trailU.o.value=ki(.25+Math.abs(v)*.9)*t.jetScale}if(this.renderer.render(this.skyScene,o),t.wing>.001){let y=this.wcam;y.aspect=a,y.updateProjectionMatrix(),y.projectionMatrix.elements[8]=-((t.shift??.5)*2-1),y.projectionMatrix.elements[9]=-f,y.projectionMatrixInverse.copy(y.projectionMatrix).invert(),this.wing.rotation.set(Math.sin(n*.5)*.012,0,Math.sin(n*.37)*.006),y.position.set(-1.42-t.exit*1.2,.62+t.exit*1.6,.66+t.exit*3.4),y.lookAt(y.position.x+.1,y.position.y,y.position.z+6),this.renderer.clearDepth(),this.renderer.render(this.flight,y)}}},yw=new $t(.975,.945,.885);var Ia="https://mwlhoangeqhekdecroem.supabase.co",l0="sb_publishable_gNlRI99a7UtoXZHZAftaLg_6km-Nz8q",Mi=i=>/^https:\/\//.test(i)?i:`${Ia}/storage/v1/object/public/media/${i}`;var Xn=(i,t)=>`${i}${t}`,gc={meta:{title:"\u0627\u0644\u0639\u0633\u0648\u064A \u062A\u0631\u0627\u0641\u0644 \u0623\u0628\u0631\u0648\u062F | \u0641\u0631\u0635\u0629 \u0639\u0645\u0631\u0643 \u0628\u0631\u0651\u0647",description:"\u062F\u0631\u0627\u0633\u0629 \u0648\u0633\u0641\u0631 \u0648\u062A\u0623\u0634\u064A\u0631\u0627\u062A \u0644\u0623\u0644\u0645\u0627\u0646\u064A\u0627 \u0648\u0631\u0648\u0633\u064A\u0627 \u0648\u0625\u064A\u0637\u0627\u0644\u064A\u0627 \u0648\u0623\u0645\u0631\u064A\u0643\u0627 \u0648\u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A \u0645\u0639 \u0627\u0644\u0639\u0633\u0648\u064A \u062A\u0631\u0627\u0641\u0644 \u0623\u0628\u0631\u0648\u062F. \u0642\u062F\u0651\u0645 \u0637\u0644\u0628\u0643\u060C \u0648\u0641\u0631\u064A\u0642\u0646\u0627 \u064A\u0631\u0627\u062C\u0639\u0647 \u0648\u064A\u0643\u0644\u0651\u0645\u0643."},contact:{whatsapp:"01035127122",phones:["01035127122","01035123523"],email:"",address:"",facebook:"",instagram:"",tiktok:"",youtube:""},nav:{services:"\u0627\u0644\u062F\u0631\u0627\u0633\u0629 \u0648\u0627\u0644\u0633\u0641\u0631",destinations:"\u0627\u0644\u0648\u062C\u0647\u0627\u062A",steps:"\u062E\u0637 \u0627\u0644\u0633\u064A\u0631",reviews:"\u0622\u0631\u0627\u0621 \u0627\u0644\u0639\u0645\u0644\u0627\u0621",contact:"\u0643\u0644\u0651\u0645\u0646\u0627",cta:"\u0642\u062F\u0651\u0645 \u0637\u0644\u0628\u0643",menu:"\u0627\u0644\u0642\u0627\u0626\u0645\u0629",close:"\u0627\u0642\u0641\u0644"},hero:{title:"\u0641\u0631\u0635\u0629 \u0639\u0645\u0631\u0643 \u0628\u0631\u0651\u0647",text:"\u0648\u0628\u0627\u0628\u0647\u0627 \u0639\u0646\u062F\u0646\u0627: \u062F\u0631\u0627\u0633\u0629 \u0648\u0633\u0641\u0631 \u0648\u062A\u0623\u0634\u064A\u0631\u0627\u062A \u0644\u0623\u0644\u0645\u0627\u0646\u064A\u0627 \u0648\u0631\u0648\u0633\u064A\u0627 \u0648\u0625\u064A\u0637\u0627\u0644\u064A\u0627 \u0648\u0623\u0645\u0631\u064A\u0643\u0627 \u0648\u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A.",cta:"\u0642\u062F\u0651\u0645 \u0637\u0644\u0628\u0643",cta2:"\u0634\u0648\u0641 \u0627\u0644\u0648\u062C\u0647\u0627\u062A",hint:`\u0627\u0646\u0632\u0644 \u0648\u0634\u0648\u0641 \u0627\u0644\u0637\u0631\u064A\u0642\u060C
\u0623\u0648 \u0644\u0650\u0641 \u0627\u0644\u0623\u0631\u0636 \u0628\u0625\u064A\u062F\u0643`,hintTouch:"\u0627\u0646\u0632\u0644 \u0648\u0634\u0648\u0641 \u0627\u0644\u0637\u0631\u064A\u0642"},passport:{title:"\u062E\u062A\u0645 \u0627\u0644\u0639\u0633\u0648\u064A \u064A\u0641\u062A\u062D \u0644\u0643 \u0627\u0644\u0639\u0627\u0644\u0645",text:"\u0643\u0644 \u0635\u0641\u062D\u0629 \u0647\u0646\u0627 \u062E\u0637\u0648\u0629 \u0635\u0639\u0628 \u062A\u0627\u062E\u062F\u0647\u0627 \u0644\u0648\u062D\u062F\u0643.",cover:"PASSPORT",items:[{id:Xn("p",1),title:"\u062F\u0631\u0627\u0633\u0629 \u0628\u0631\u0651\u0647",text:"\u0628\u0646\u0642\u064A\u0651\u0645 \u0645\u0644\u0641\u0643\u060C \u0648\u0646\u062D\u062F\u0651\u062F \u0627\u0644\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0644\u064A \u062A\u0633\u062A\u0627\u0647\u0644\u0647\u0627\u060C \u0648\u0646\u062C\u0647\u0651\u0632 \u0627\u0644\u062A\u0642\u062F\u064A\u0645.",icon:"cap",art:{type:"none",a:"",b:"",image:""},stamps:[{shape:"circle",color:"teal",main:"\u062F\u0631\u0627\u0633\u0629",top:"STUDY ABROAD",bottom:"AL-ESSAWI TRAVEL"}]},{id:Xn("p",2),title:"\u062A\u0623\u0634\u064A\u0631\u0627\u062A",text:"\u0645\u0644\u0641\u0643 \u0628\u064A\u0639\u062F\u0651\u064A \u0639\u0644\u0649 \u0645\u0631\u0627\u062C\u0639\u062A\u0646\u0627 \u0648\u0631\u0642\u0629 \u0648\u0631\u0642\u0629 \u0642\u0628\u0644 \u0645\u0627 \u064A\u062A\u0642\u062F\u0651\u0645.",icon:"file",art:{type:"visa",a:"VISA",b:"V<EGY<AL<ESSAWI<<TRAVEL<ABROAD<<<<",image:""},stamps:[{shape:"rect",color:"brown",main:"\u062A\u0623\u0634\u064A\u0631\u0629",top:"VISA FILE",bottom:""}]},{id:Xn("p",3),title:"\u0633\u0641\u0631 \u0648\u0631\u062D\u0644\u0627\u062A",text:"\u0645\u0646 \u0627\u0644\u062D\u062C\u0632 \u0644\u0644\u0648\u0635\u0648\u0644\u060C \u0631\u062D\u0644\u0629 \u0639\u0644\u0649 \u0645\u0633\u062A\u0648\u0649 \u064A\u0644\u064A\u0642 \u0628\u0627\u0633\u0645 \u0627\u0644\u0639\u0633\u0648\u064A.",icon:"bag",art:{type:"ticket",a:"\u0627\u0644\u0642\u0627\u0647\u0631\u0629",b:"\u0648\u062C\u0647\u062A\u0643",image:""},stamps:[{shape:"oval",color:"teal",main:"\u0633\u0641\u0631",top:"DEPARTURE",bottom:"FROM CAIRO"}]}]},cabin:{line1:"\u0627\u0631\u0628\u0637 \u0627\u0644\u062D\u0632\u0627\u0645",line2:"\u0648\u0628\u064F\u0635 \u0639\u0644\u0649 \u0627\u0644\u0644\u064A \u0645\u0633\u062A\u0646\u064A\u0643"},destinations:{title:"\u0648\u062C\u0647\u062A\u0643 \u0627\u0644\u062C\u0627\u064A\u0629",items:[{id:Xn("d",6),on:!0,country:"\u0623\u0644\u0645\u0627\u0646\u064A\u0627",city:"\u0628\u0631\u0644\u064A\u0646",code:"BER",text:"\u0623\u0644\u0645\u0627\u0646\u064A\u0627 \u0645\u0627\u0628\u062A\u0642\u0628\u0644\u0634 \u063A\u064A\u0631 \u0627\u0644\u0645\u0638\u0628\u0648\u0637. \u0648\u0625\u062D\u0646\u0627 \u0643\u0645\u0627\u0646.",scene:"berlin",image:"",cut:!1,sky:"gold",lat:52.52,lon:13.4},{id:Xn("d",7),on:!0,country:"\u0631\u0648\u0633\u064A\u0627",city:"\u0645\u0648\u0633\u0643\u0648",code:"SVO",text:"\u0627\u0644\u0634\u062A\u0627 \u0647\u0646\u0627\u0643 \u0642\u0627\u0633\u064A\u060C \u0648\u0627\u0644\u0634\u0647\u0627\u062F\u0629 \u062A\u0633\u062A\u0627\u0647\u0644.",scene:"moscow",image:"",cut:!1,sky:"blue",lat:55.76,lon:37.62},{id:Xn("d",2),on:!0,country:"\u0625\u064A\u0637\u0627\u0644\u064A\u0627",city:"\u0631\u0648\u0645\u0627",code:"FCO",text:"\u062C\u0627\u0645\u0639\u0627\u062A \u0628\u062A\u0639\u0644\u0651\u0645 \u0627\u0644\u0639\u0627\u0644\u0645 \u0645\u0646 \u0645\u0626\u0627\u062A \u0627\u0644\u0633\u0646\u064A\u0646. \u0644\u064A\u0643 \u0645\u0643\u0627\u0646 \u0641\u064A\u0647\u0627\u061F",scene:"rome",image:"",cut:!1,sky:"peach",lat:41.9,lon:12.5},{id:Xn("d",8),on:!0,country:"\u0623\u0645\u0631\u064A\u0643\u0627",city:"\u0646\u064A\u0648\u064A\u0648\u0631\u0643",code:"JFK",text:"\u0646\u0627\u0633 \u0643\u062A\u064A\u0631 \u0628\u062A\u062D\u0644\u0645 \u0628\u064A\u0647\u0627\u060C \u0648\u0642\u0644\u064A\u0644 \u0627\u0644\u0644\u064A \u0628\u064A\u0635\u062D\u0649 \u0641\u064A\u0647\u0627.",scene:"newyork",image:"",cut:!1,sky:"rose",lat:40.71,lon:-74.01},{id:Xn("d",9),on:!0,country:"\u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A",city:"\u062F\u0628\u064A",code:"DXB",text:"\u0628\u0644\u062F \u0628\u0646\u062A \u0623\u0639\u0644\u0649 \u0628\u0631\u062C \u0641\u064A \u0627\u0644\u0639\u0627\u0644\u0645. \u062A\u0639\u0627\u0644\u0649 \u0628\u0637\u0645\u0648\u062D \u0642\u062F\u0651\u0647.",scene:"dubai",image:"",cut:!1,sky:"sage",lat:25.2,lon:55.27}]},steps:{title:"\u062E\u0637 \u0633\u064A\u0631\u0643 \u0628\u064A\u0639\u062F\u0651\u064A \u0645\u0646 \u0639\u0646\u062F\u0646\u0627",text:"\u0623\u0631\u0628\u0639 \u0645\u062D\u0637\u0627\u062A \u0628\u064A\u0646\u0643 \u0648\u0628\u064A\u0646 \u0627\u0644\u0637\u064A\u0627\u0631\u0629\u060C \u0648\u0643\u0644 \u0645\u062D\u0637\u0629 \u0628\u062E\u062A\u0645\u0646\u0627.",wait:"\u0641\u064A \u0627\u0644\u0627\u0646\u062A\u0638\u0627\u0631",items:[{id:Xn("s",1),title:"\u0646\u0642\u064A\u0651\u0645 \u0637\u0644\u0628\u0643",text:"\u0627\u0628\u0639\u062A \u0637\u0644\u0628\u0643\u060C \u0648\u0641\u0631\u064A\u0642\u0646\u0627 \u064A\u062D\u062F\u062F \u0644\u0643 \u0627\u0644\u0648\u062C\u0647\u0629 \u0648\u0627\u0644\u0633\u0643\u0629.",status:"\u062A\u0645"},{id:Xn("s",2),title:"\u0646\u0628\u0646\u064A \u0645\u0644\u0641\u0643",text:"\u0628\u0646\u062D\u062F\u062F \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u0645\u0646\u0643 \u0628\u0627\u0644\u0648\u0631\u0642\u0629\u060C \u0648\u0646\u0631\u0627\u062C\u0639\u0647 \u0642\u0628\u0644 \u0645\u0627 \u064A\u062F\u062E\u0644 \u0627\u0644\u0645\u0644\u0641.",status:"\u062A\u0645"},{id:Xn("s",3),title:"\u0646\u0642\u062F\u0651\u0645 \u0627\u0644\u0645\u0644\u0641",text:"\u0628\u064A\u062A\u0642\u062F\u0651\u0645 \u0643\u0627\u0645\u0644 \u0648\u0645\u062A\u0631\u062A\u0651\u0628\u060C \u0648\u0646\u062A\u0627\u0628\u0639\u0647 \u0644\u062D\u062F \u0627\u0644\u0631\u062F.",status:"\u0627\u062A\u0642\u062F\u0651\u0645"},{id:Xn("s",4),title:"\u062A\u0633\u0627\u0641\u0631",text:"\u0634\u0646\u0637\u062A\u0643 \u0641\u064A \u0625\u064A\u062F\u0643\u060C \u0648\u0641\u0631\u0635\u0629 \u0639\u0645\u0631\u0643 \u0642\u062F\u0627\u0645\u0643.",status:"\u0625\u0642\u0644\u0627\u0639"}]},reviews:{title:"\u0642\u062F\u0651\u0645\u0648\u0627 \u0648\u0648\u0635\u0644\u0648\u0627",text:"\u0643\u0644\u0627\u0645 \u0648\u0635\u0648\u0631 \u0648\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A \u0645\u0646 \u0646\u0627\u0633 \u0633\u0627\u0641\u0631\u062A \u0645\u0639 \u0627\u0644\u0639\u0633\u0648\u064A.",play:"\u0634\u063A\u0651\u0644 \u0627\u0644\u0641\u064A\u062F\u064A\u0648",more:"\u0634\u0648\u0641 \u0627\u0644\u0635\u0648\u0631",prev:"\u0627\u0644\u0643\u0627\u0631\u062A \u0627\u0644\u0644\u064A \u0642\u0628\u0644\u0647",next:"\u0627\u0644\u0643\u0627\u0631\u062A \u0627\u0644\u0644\u064A \u0628\u0639\u062F\u0647",close:"\u0627\u0642\u0641\u0644"},apply:{title:"\u0642\u062F\u0651\u0645 \u0639\u0644\u0649 \u0641\u0631\u0635\u062A\u0643",text:"\u0641\u0631\u064A\u0642\u0646\u0627 \u0628\u064A\u0631\u0627\u062C\u0639 \u0637\u0644\u0628\u0643 \u0648\u0628\u064A\u0643\u0644\u0651\u0645\u0643. \u0627\u0645\u0644\u0627 \u0628\u064A\u0627\u0646\u0627\u062A\u0643 \u0628\u062F\u0642\u0629.",next:"\u0627\u0644\u0644\u064A \u0628\u0639\u062F\u0647",back:"\u0631\u062C\u0648\u0639",submit:"\u0642\u062F\u0651\u0645 \u0627\u0644\u0637\u0644\u0628",sending:"\u0628\u0646\u0633\u062A\u0644\u0645 \u0637\u0644\u0628\u0643\u2026",optional:"\u0627\u062E\u062A\u064A\u0627\u0631\u064A",yes:"\u0623\u064A\u0648\u0647",no:"\u0644\u0623",pick:"\u0627\u062E\u062A\u0627\u0631 \u0645\u0646 \u0627\u0644\u0642\u0627\u064A\u0645\u0629",addFile:"\u0636\u064A\u0641 \u0645\u0644\u0641",fileNote:"\u0635\u0648\u0631 \u0623\u0648 PDF \u0623\u0648 Word\u060C \u0644\u062D\u062F 10 \u0645\u064A\u062C\u0627 \u0644\u0644\u0645\u0644\u0641.",privacy:"\u0628\u064A\u0627\u0646\u0627\u062A\u0643 \u0628\u062A\u0648\u0635\u0644 \u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u0639\u0633\u0648\u064A \u062A\u0631\u0627\u0641\u0644 \u0628\u0633.",progress:"\u062E\u0637\u0648\u0629 {\u0631\u0642\u0645} \u0645\u0646 {\u0639\u062F\u062F}",branch:"\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644",day:"\u0627\u0644\u064A\u0648\u0645",month:"\u0627\u0644\u0634\u0647\u0631",year:"\u0627\u0644\u0633\u0646\u0629",check:{on:!0,title:"\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629",text:"\u0631\u0627\u062C\u0639 \u0628\u064A\u0627\u0646\u0627\u062A\u0643 \u0643\u0648\u064A\u0633. \u062F\u0647 \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0644\u064A \u0647\u064A\u0648\u0635\u0644 \u0644\u0641\u0631\u064A\u0642\u0646\u0627.",edit:"\u0639\u062F\u0651\u0644",again:"\u0643\u0645\u0651\u0644 \u0644\u0644\u0645\u0631\u0627\u062C\u0639\u0629",agree:"\u0623\u0642\u0631 \u0625\u0646 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u062F\u064A \u0643\u0644\u0647\u0627 \u0635\u062D\u064A\u062D\u0629\u060C \u0648\u0645\u0648\u0627\u0641\u0642 \u0625\u0646 \u0641\u0631\u064A\u0642 \u0627\u0644\u0639\u0633\u0648\u064A \u062A\u0631\u0627\u0641\u0644 \u064A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u062F\u0631\u0627\u0633\u0629 \u0637\u0644\u0628\u064A \u0648\u0627\u0644\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0627\u064A\u0627."},steps:[{id:"who",title:"\u0628\u064A\u0627\u0646\u0627\u062A\u0643",fields:[{id:"name",type:"text",role:"name",label:"\u0627\u0633\u0645\u0643 \u0631\u0628\u0627\u0639\u064A",placeholder:"\u0645\u062B\u0644\u064B\u0627: \u0643\u0631\u064A\u0645 \u062D\u0633\u0646 \u0645\u062D\u0645\u0648\u062F \u0639\u0644\u064A",help:"\u0632\u064A \u0645\u0627 \u0647\u0648 \u0645\u0643\u062A\u0648\u0628 \u0641\u064A \u0627\u0644\u0628\u0637\u0627\u0642\u0629.",required:!0},{id:"birth",type:"date",limit:"past",label:"\u062A\u0627\u0631\u064A\u062E \u0645\u064A\u0644\u0627\u062F\u0643",help:"",required:!0},{id:"born",type:"text",label:"\u0645\u062D\u0644 \u0627\u0644\u0645\u064A\u0644\u0627\u062F",placeholder:"\u0645\u062B\u0644\u064B\u0627: \u0637\u0646\u0637\u0627\u060C \u0627\u0644\u063A\u0631\u0628\u064A\u0629",help:"",required:!0},{id:"gender",type:"choice",label:"\u0627\u0644\u0646\u0648\u0639",options:["\u0630\u0643\u0631","\u0623\u0646\u062B\u0649"],help:"",required:!0},{id:"marital",type:"select",label:"\u0627\u0644\u062D\u0627\u0644\u0629 \u0627\u0644\u0627\u062C\u062A\u0645\u0627\u0639\u064A\u0629",options:["\u0623\u0639\u0632\u0628","\u0645\u062A\u0632\u0648\u062C","\u0645\u0637\u0644\u0642","\u0623\u0631\u0645\u0644"],help:"",required:!0},{id:"nation",type:"choice",label:"\u0627\u0644\u062C\u0646\u0633\u064A\u0629",options:["\u0645\u0635\u0631\u064A","\u062C\u0646\u0633\u064A\u0629 \u062A\u0627\u0646\u064A\u0629"],help:"",required:!0},{id:"nation2",type:"text",label:"\u0627\u0643\u062A\u0628 \u062C\u0646\u0633\u064A\u062A\u0643",placeholder:"\u0645\u062B\u0644\u064B\u0627: \u0633\u0648\u062F\u0627\u0646\u064A",help:"",required:!0,showIf:{field:"nation",is:["\u062C\u0646\u0633\u064A\u0629 \u062A\u0627\u0646\u064A\u0629"]}},{id:"army",type:"select",label:"\u0645\u0648\u0642\u0641\u0643 \u0645\u0646 \u0627\u0644\u062A\u062C\u0646\u064A\u062F",options:["\u0623\u062F\u064A\u062A \u0627\u0644\u062E\u062F\u0645\u0629","\u0625\u0639\u0641\u0627\u0621 \u0646\u0647\u0627\u0626\u064A","\u0625\u0639\u0641\u0627\u0621 \u0645\u0624\u0642\u062A","\u0645\u0624\u062C\u0644 \u0644\u0644\u062F\u0631\u0627\u0633\u0629","\u0644\u0633\u0647 \u0645\u0627\u062A\u062D\u062F\u062F\u0634","\u0645\u0634 \u0645\u0637\u0644\u0648\u0628 \u0645\u0646\u064A"],help:"",required:!0,showIf:{field:"gender",is:["\u0630\u0643\u0631"]}}]},{id:"contact",title:"\u0627\u0644\u062A\u0648\u0627\u0635\u0644",fields:[{id:"phone",type:"phone",role:"phone",label:"\u0631\u0642\u0645 \u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644",placeholder:"01xxxxxxxxx",help:"\u0631\u0642\u0645 \u0639\u0644\u064A\u0647 \u0648\u0627\u062A\u0633\u0627\u0628\u060C \u0647\u0646\u0643\u0644\u0651\u0645\u0643 \u0639\u0644\u064A\u0647.",required:!0},{id:"phone2",type:"phone",label:"\u0631\u0642\u0645 \u062A\u0627\u0646\u064A \u0644\u0644\u062A\u0648\u0627\u0635\u0644",placeholder:"01xxxxxxxxx",help:"",required:!1},{id:"email",type:"email",label:"\u0627\u0644\u0625\u064A\u0645\u064A\u0644",placeholder:"name@example.com",help:"",required:!0},{id:"gov",type:"select",label:"\u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0629",options:["\u0627\u0644\u0642\u0627\u0647\u0631\u0629","\u0627\u0644\u062C\u064A\u0632\u0629","\u0627\u0644\u0625\u0633\u0643\u0646\u062F\u0631\u064A\u0629","\u0627\u0644\u0642\u0644\u064A\u0648\u0628\u064A\u0629","\u0627\u0644\u062F\u0642\u0647\u0644\u064A\u0629","\u0627\u0644\u0634\u0631\u0642\u064A\u0629","\u0627\u0644\u063A\u0631\u0628\u064A\u0629","\u0627\u0644\u0645\u0646\u0648\u0641\u064A\u0629","\u0627\u0644\u0628\u062D\u064A\u0631\u0629","\u0643\u0641\u0631 \u0627\u0644\u0634\u064A\u062E","\u062F\u0645\u064A\u0627\u0637","\u0628\u0648\u0631\u0633\u0639\u064A\u062F","\u0627\u0644\u0625\u0633\u0645\u0627\u0639\u064A\u0644\u064A\u0629","\u0627\u0644\u0633\u0648\u064A\u0633","\u0627\u0644\u0641\u064A\u0648\u0645","\u0628\u0646\u064A \u0633\u0648\u064A\u0641","\u0627\u0644\u0645\u0646\u064A\u0627","\u0623\u0633\u064A\u0648\u0637","\u0633\u0648\u0647\u0627\u062C","\u0642\u0646\u0627","\u0627\u0644\u0623\u0642\u0635\u0631","\u0623\u0633\u0648\u0627\u0646","\u0627\u0644\u0628\u062D\u0631 \u0627\u0644\u0623\u062D\u0645\u0631","\u0645\u0637\u0631\u0648\u062D","\u0627\u0644\u0648\u0627\u062F\u064A \u0627\u0644\u062C\u062F\u064A\u062F","\u0634\u0645\u0627\u0644 \u0633\u064A\u0646\u0627\u0621","\u062C\u0646\u0648\u0628 \u0633\u064A\u0646\u0627\u0621","\u0628\u0631\u0651\u0647 \u0645\u0635\u0631"],help:"",required:!0},{id:"address",type:"text",label:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0628\u0627\u0644\u062A\u0641\u0635\u064A\u0644",placeholder:"\u0627\u0644\u0645\u0646\u0637\u0642\u0629\u060C \u0627\u0644\u0634\u0627\u0631\u0639\u060C \u0631\u0642\u0645 \u0627\u0644\u0639\u0645\u0627\u0631\u0629",help:"",required:!1},{id:"call",type:"select",label:"\u0646\u0643\u0644\u0651\u0645\u0643 \u0625\u0645\u062A\u0649\u061F",options:["\u0623\u064A \u0648\u0642\u062A","\u0627\u0644\u0635\u0628\u062D","\u0628\u0639\u062F \u0627\u0644\u0636\u0647\u0631","\u0628\u0627\u0644\u0644\u064A\u0644"],help:"",required:!1}]},{id:"goal",title:"\u0647\u062F\u0641\u0643",fields:[{id:"to",type:"choice",role:"to",label:"\u0639\u0627\u0648\u0632 \u062A\u0648\u0635\u0644 \u0641\u064A\u0646\u061F",options:["\u0623\u0644\u0645\u0627\u0646\u064A\u0627","\u0631\u0648\u0633\u064A\u0627","\u0625\u064A\u0637\u0627\u0644\u064A\u0627","\u0623\u0645\u0631\u064A\u0643\u0627","\u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A","\u062D\u0633\u0628 \u062A\u0631\u0634\u064A\u062D\u0643\u0645"],en:{\u0623\u0644\u0645\u0627\u0646\u064A\u0627:"GERMANY",\u0631\u0648\u0633\u064A\u0627:"RUSSIA",\u0625\u064A\u0637\u0627\u0644\u064A\u0627:"ITALY",\u0623\u0645\u0631\u064A\u0643\u0627:"USA",\u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A:"UAE","\u062D\u0633\u0628 \u062A\u0631\u0634\u064A\u062D\u0643\u0645":"OPEN"},help:"",required:!0},{id:"service",type:"choice",role:"service",label:"\u0628\u062A\u0642\u062F\u0651\u0645 \u0639\u0644\u0649 \u0625\u064A\u0647\u061F",options:["\u062F\u0631\u0627\u0633\u0629","\u062A\u0623\u0634\u064A\u0631\u0629","\u0631\u062D\u0644\u0629"],help:"",required:!0},{id:"when",type:"select",label:"\u062C\u0627\u0647\u0632 \u062A\u0633\u0627\u0641\u0631 \u0625\u0645\u062A\u0649\u061F",options:["\u0641\u064A \u0623\u0642\u0631\u0628 \u0648\u0642\u062A","\u062E\u0644\u0627\u0644 3 \u0634\u0647\u0648\u0631","\u062E\u0644\u0627\u0644 6 \u0634\u0647\u0648\u0631","\u062E\u0644\u0627\u0644 \u0633\u0646\u0629","\u0644\u0633\u0647 \u0645\u0627\u062D\u062F\u062F\u062A\u0634"],help:"",required:!0}]},{id:"study",title:"\u062F\u0631\u0627\u0633\u062A\u0643",showIf:{field:"service",is:["\u062F\u0631\u0627\u0633\u0629"]},fields:[{id:"level",type:"select",label:"\u0627\u0644\u062F\u0631\u062C\u0629 \u0627\u0644\u0644\u064A \u0639\u0627\u0648\u0632\u0647\u0627",options:["\u0643\u0648\u0631\u0633 \u0644\u063A\u0629","\u0633\u0646\u0629 \u062A\u062D\u0636\u064A\u0631\u064A\u0629","\u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0648\u0633","\u0645\u0627\u062C\u0633\u062A\u064A\u0631","\u062F\u0643\u062A\u0648\u0631\u0627\u0647","\u062A\u062F\u0631\u064A\u0628 \u0645\u0647\u0646\u064A"],help:"",required:!0},{id:"major",type:"text",label:"\u0627\u0644\u062A\u062E\u0635\u0635 \u0627\u0644\u0644\u064A \u0639\u0627\u0648\u0632\u0647",placeholder:"\u0645\u062B\u0644\u064B\u0627: \u0647\u0646\u062F\u0633\u0629 \u062D\u0627\u0633\u0628\u0627\u062A",help:"",required:!0},{id:"accepted",type:"yesno",label:"\u0645\u0639\u0627\u0643 \u0642\u0628\u0648\u0644 \u0645\u0646 \u062C\u0627\u0645\u0639\u0629 \u0628\u0631\u0651\u0647\u061F",help:"",required:!0},{id:"degree",type:"select",label:"\u0622\u062E\u0631 \u0634\u0647\u0627\u062F\u0629 \u0645\u0639\u0627\u0643",options:["\u062B\u0627\u0646\u0648\u064A\u0629 \u0639\u0627\u0645\u0629","\u062B\u0627\u0646\u0648\u064A\u0629 \u0623\u0632\u0647\u0631\u064A\u0629","\u0634\u0647\u0627\u062F\u0629 \u062F\u0648\u0644\u064A\u0629","\u062F\u0628\u0644\u0648\u0645 \u0623\u0648 \u0645\u0639\u0647\u062F","\u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0648\u0633 \u0623\u0648 \u0644\u064A\u0633\u0627\u0646\u0633","\u0645\u0627\u062C\u0633\u062A\u064A\u0631","\u0644\u0633\u0647 \u0628\u062F\u0631\u0633"],help:"",required:!0},{id:"school",type:"text",label:"\u0627\u0633\u0645 \u0627\u0644\u0645\u062F\u0631\u0633\u0629 \u0623\u0648 \u0627\u0644\u062C\u0627\u0645\u0639\u0629",placeholder:"\u0645\u062B\u0644\u064B\u0627: \u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0642\u0627\u0647\u0631\u0629\u060C \u0643\u0644\u064A\u0629 \u0627\u0644\u062A\u062C\u0627\u0631\u0629",help:"",required:!0},{id:"year",type:"number",label:"\u0633\u0646\u0629 \u0627\u0644\u062A\u062E\u0631\u062C",placeholder:"2025",help:"\u0623\u0648 \u0627\u0644\u0633\u0646\u0629 \u0627\u0644\u0645\u062A\u0648\u0642\u0639\u0629.",required:!0},{id:"grade",type:"text",label:"\u0627\u0644\u0645\u062C\u0645\u0648\u0639 \u0623\u0648 \u0627\u0644\u062A\u0642\u062F\u064A\u0631",placeholder:"\u0645\u062B\u0644\u064B\u0627: 88% \u0623\u0648 \u062C\u064A\u062F \u062C\u062F\u064B\u0627",help:"",required:!0},{id:"english",type:"choice",label:"\u0645\u0633\u062A\u0648\u0627\u0643 \u0641\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",options:["\u0645\u0628\u062A\u062F\u0626","\u0645\u062A\u0648\u0633\u0637","\u0643\u0648\u064A\u0633","\u0645\u0639\u0627\u064A\u0627 \u0634\u0647\u0627\u062F\u0629"],help:"",required:!0},{id:"english2",type:"text",label:"\u0627\u0644\u0634\u0647\u0627\u062F\u0629 \u0648\u062F\u0631\u062C\u062A\u0647\u0627",placeholder:"\u0645\u062B\u0644\u064B\u0627: IELTS 6.5",help:"",required:!0,showIf:{field:"english",is:["\u0645\u0639\u0627\u064A\u0627 \u0634\u0647\u0627\u062F\u0629"]}},{id:"langs",type:"multi",label:"\u0644\u063A\u0627\u062A \u062A\u0627\u0646\u064A\u0629 \u0628\u062A\u062A\u0643\u0644\u0645\u0647\u0627",options:["\u0623\u0644\u0645\u0627\u0646\u064A","\u0631\u0648\u0633\u064A","\u0625\u064A\u0637\u0627\u0644\u064A","\u0641\u0631\u0646\u0633\u0627\u0648\u064A"],help:"",required:!1},{id:"sponsor",type:"choice",label:"\u0645\u064A\u0646 \u0647\u064A\u062A\u062D\u0645\u0651\u0644 \u0627\u0644\u0645\u0635\u0627\u0631\u064A\u0641\u061F",options:["\u0623\u0646\u0627","\u0623\u0647\u0644\u064A","\u0645\u0646\u062D\u0629","\u062C\u0647\u0629 \u0634\u063A\u0644\u064A"],help:"",required:!0},{id:"parent",type:"text",label:"\u0627\u0633\u0645 \u0648\u0644\u064A \u0623\u0645\u0631\u0643",placeholder:"\u0645\u062B\u0644\u064B\u0627: \u062D\u0633\u0646 \u0645\u062D\u0645\u0648\u062F \u0639\u0644\u064A",help:"",required:!0,showIf:{field:"sponsor",is:["\u0623\u0647\u0644\u064A"]}},{id:"parentPhone",type:"phone",label:"\u0645\u0648\u0628\u0627\u064A\u0644 \u0648\u0644\u064A \u0623\u0645\u0631\u0643",placeholder:"01xxxxxxxxx",help:"",required:!0,showIf:{field:"sponsor",is:["\u0623\u0647\u0644\u064A"]}},{id:"fees",type:"select",label:"\u0645\u064A\u0632\u0627\u0646\u064A\u062A\u0643 \u0641\u064A \u0627\u0644\u0633\u0646\u0629",options:["\u0623\u0642\u0644 \u0645\u0646 200 \u0623\u0644\u0641 \u062C\u0646\u064A\u0647","\u0645\u0646 200 \u0644\u0640 500 \u0623\u0644\u0641 \u062C\u0646\u064A\u0647","\u0645\u0646 500 \u0623\u0644\u0641 \u0644\u0645\u0644\u064A\u0648\u0646 \u062C\u0646\u064A\u0647","\u0623\u0643\u062A\u0631 \u0645\u0646 \u0645\u0644\u064A\u0648\u0646 \u062C\u0646\u064A\u0647","\u0644\u0633\u0647 \u0645\u0627\u062D\u062F\u062F\u062A\u0634"],help:"\u0627\u0644\u0645\u0635\u0627\u0631\u064A\u0641 \u0648\u0627\u0644\u0645\u0639\u064A\u0634\u0629 \u0645\u0639 \u0628\u0639\u0636.",required:!0}]},{id:"visa",title:"\u062A\u0623\u0634\u064A\u0631\u062A\u0643",showIf:{field:"service",is:["\u062A\u0623\u0634\u064A\u0631\u0629"]},fields:[{id:"visaType",type:"select",label:"\u0646\u0648\u0639 \u0627\u0644\u062A\u0623\u0634\u064A\u0631\u0629",options:["\u0633\u064A\u0627\u062D\u0629","\u0632\u064A\u0627\u0631\u0629 \u0623\u0647\u0644 \u0623\u0648 \u0623\u0635\u062D\u0627\u0628","\u0634\u063A\u0644","\u0645\u0624\u062A\u0645\u0631 \u0623\u0648 \u0645\u0639\u0631\u0636","\u0639\u0644\u0627\u062C","\u062A\u0631\u0627\u0646\u0632\u064A\u062A"],help:"",required:!0},{id:"stay",type:"number",label:"\u0647\u062A\u0642\u0639\u062F \u0643\u0627\u0645 \u064A\u0648\u0645\u061F",placeholder:"15",help:"",required:!0},{id:"people",type:"number",label:"\u0643\u0627\u0645 \u0648\u0627\u062D\u062F \u0647\u064A\u0633\u0627\u0641\u0631\u061F",placeholder:"1",help:"",required:!0},{id:"people2",type:"text",label:"\u0645\u064A\u0646 \u0645\u0633\u0627\u0641\u0631 \u0645\u0639\u0627\u0643\u061F",placeholder:"\u0645\u062B\u0644\u064B\u0627: \u0632\u0648\u062C\u062A\u064A \u0648\u0637\u0641\u0644\u064A\u0646",help:"",required:!1},{id:"job",type:"select",label:"\u0634\u063A\u0644\u0643",options:["\u0645\u0648\u0638\u0641 \u062D\u0643\u0648\u0645\u0629","\u0645\u0648\u0638\u0641 \u0642\u0637\u0627\u0639 \u062E\u0627\u0635","\u0635\u0627\u062D\u0628 \u0634\u0631\u0643\u0629 \u0623\u0648 \u0646\u0634\u0627\u0637","\u0634\u063A\u0644 \u062D\u0631","\u0637\u0627\u0644\u0628","\u0631\u0628\u0629 \u0645\u0646\u0632\u0644","\u0639\u0644\u0649 \u0627\u0644\u0645\u0639\u0627\u0634","\u0645\u0634 \u0628\u0634\u062A\u063A\u0644"],help:"",required:!0},{id:"job2",type:"text",label:"\u0648\u0638\u064A\u0641\u062A\u0643 \u0648\u062C\u0647\u0629 \u0627\u0644\u0634\u063A\u0644",placeholder:"\u0645\u062B\u0644\u064B\u0627: \u0645\u062D\u0627\u0633\u0628 \u0641\u064A \u0628\u0646\u0643",help:"",required:!0,showIf:{field:"job",is:["\u0645\u0648\u0638\u0641 \u062D\u0643\u0648\u0645\u0629","\u0645\u0648\u0638\u0641 \u0642\u0637\u0627\u0639 \u062E\u0627\u0635","\u0635\u0627\u062D\u0628 \u0634\u0631\u0643\u0629 \u0623\u0648 \u0646\u0634\u0627\u0637","\u0634\u063A\u0644 \u062D\u0631"]}},{id:"income",type:"select",label:"\u062F\u062E\u0644\u0643 \u0641\u064A \u0627\u0644\u0634\u0647\u0631",options:["\u0623\u0642\u0644 \u0645\u0646 10 \u0622\u0644\u0627\u0641 \u062C\u0646\u064A\u0647","\u0645\u0646 10 \u0644\u0640 25 \u0623\u0644\u0641 \u062C\u0646\u064A\u0647","\u0645\u0646 25 \u0644\u0640 50 \u0623\u0644\u0641 \u062C\u0646\u064A\u0647","\u0623\u0643\u062A\u0631 \u0645\u0646 50 \u0623\u0644\u0641 \u062C\u0646\u064A\u0647"],help:"",required:!1},{id:"bank",type:"yesno",label:"\u0645\u0639\u0627\u0643 \u0643\u0634\u0641 \u062D\u0633\u0627\u0628 \u0628\u0646\u0643\u064A \u0644\u0622\u062E\u0631 6 \u0634\u0647\u0648\u0631\u061F",help:"",required:!0},{id:"ties",type:"multi",label:"\u0639\u0646\u062F\u0643 \u0625\u064A\u0647 \u0645\u0646 \u062F\u0648\u0644 \u0641\u064A \u0645\u0635\u0631\u061F",options:["\u0634\u063A\u0644 \u062B\u0627\u0628\u062A","\u0623\u0633\u0631\u0629","\u0639\u0642\u0627\u0631","\u0639\u0631\u0628\u064A\u0629","\u0633\u062C\u0644 \u062A\u062C\u0627\u0631\u064A"],help:"\u0628\u0646\u0642\u064A\u0651\u0645 \u0645\u0644\u0641\u0643 \u0639\u0644\u0649 \u0623\u0633\u0627\u0633\u0647\u0627.",required:!1},{id:"host",type:"yesno",label:"\u0644\u064A\u0643 \u062D\u062F \u0639\u0627\u064A\u0634 \u0641\u064A \u0627\u0644\u0628\u0644\u062F \u062F\u064A\u061F",help:"",required:!0},{id:"host2",type:"text",label:"\u064A\u0642\u0631\u0628 \u0644\u0643 \u0625\u064A\u0647\u060C \u0648\u0625\u0642\u0627\u0645\u062A\u0647 \u0646\u0648\u0639\u0647\u0627 \u0625\u064A\u0647\u061F",placeholder:"\u0645\u062B\u0644\u064B\u0627: \u0623\u062E\u0648\u064A\u0627\u060C \u0625\u0642\u0627\u0645\u0629 \u0639\u0645\u0644",help:"",required:!0,showIf:{field:"host",is:["\u0623\u064A\u0648\u0647"]}}]},{id:"trip",title:"\u0631\u062D\u0644\u062A\u0643",showIf:{field:"service",is:["\u0631\u062D\u0644\u0629"]},fields:[{id:"tripType",type:"select",label:"\u0646\u0648\u0639 \u0627\u0644\u0631\u062D\u0644\u0629",options:["\u0633\u064A\u0627\u062D\u0629","\u0634\u0647\u0631 \u0639\u0633\u0644","\u0639\u0627\u0626\u0644\u064A\u0629","\u0645\u0639 \u0623\u0635\u062D\u0627\u0628","\u0634\u063A\u0644 \u0623\u0648 \u0645\u0624\u062A\u0645\u0631"],help:"",required:!0},{id:"tripDate",type:"date",limit:"future",label:"\u064A\u0648\u0645 \u0627\u0644\u0633\u0641\u0631 \u0644\u0648 \u0645\u062D\u062F\u0651\u062F",help:"",required:!1},{id:"nights",type:"number",label:"\u0643\u0627\u0645 \u0644\u064A\u0644\u0629\u061F",placeholder:"7",help:"",required:!0},{id:"adults",type:"number",label:"\u0639\u062F\u062F \u0627\u0644\u0643\u0628\u0627\u0631",placeholder:"2",help:"",required:!0},{id:"kids",type:"text",label:"\u0627\u0644\u0623\u0637\u0641\u0627\u0644 \u0648\u0623\u0639\u0645\u0627\u0631\u0647\u0645",placeholder:"\u0645\u062B\u0644\u064B\u0627: 2\u060C 4 \u06489 \u0633\u0646\u064A\u0646",help:"",required:!1},{id:"hotel",type:"choice",label:"\u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u0641\u0646\u062F\u0642",options:["3 \u0646\u062C\u0648\u0645","4 \u0646\u062C\u0648\u0645","5 \u0646\u062C\u0648\u0645"],help:"",required:!0},{id:"needs",type:"multi",label:"\u0645\u062D\u062A\u0627\u062C \u0625\u064A\u0647 \u0641\u064A \u0627\u0644\u0631\u062D\u0644\u0629\u061F",options:["\u0637\u064A\u0631\u0627\u0646","\u0641\u0646\u062F\u0642","\u062A\u0623\u0634\u064A\u0631\u0629","\u0627\u0646\u062A\u0642\u0627\u0644\u0627\u062A","\u062C\u0648\u0644\u0627\u062A","\u062A\u0623\u0645\u064A\u0646 \u0633\u0641\u0631"],help:"",required:!0},{id:"budget",type:"select",label:"\u0627\u0644\u0645\u064A\u0632\u0627\u0646\u064A\u0629 \u0644\u0644\u0641\u0631\u062F",options:["\u0623\u0642\u0644 \u0645\u0646 50 \u0623\u0644\u0641 \u062C\u0646\u064A\u0647","\u0645\u0646 50 \u0644\u0640 100 \u0623\u0644\u0641 \u062C\u0646\u064A\u0647","\u0645\u0646 100 \u0644\u0640 200 \u0623\u0644\u0641 \u062C\u0646\u064A\u0647","\u0623\u0643\u062A\u0631 \u0645\u0646 200 \u0623\u0644\u0641 \u062C\u0646\u064A\u0647","\u0644\u0633\u0647 \u0645\u0627\u062D\u062F\u062F\u062A\u0634"],help:"",required:!0}]},{id:"pass",title:"\u0627\u0644\u0628\u0627\u0633\u0628\u0648\u0631",fields:[{id:"passport",type:"yesno",label:"\u0645\u0639\u0627\u0643 \u0628\u0627\u0633\u0628\u0648\u0631 \u0633\u0627\u0631\u064A\u061F",help:"",required:!0},{id:"passName",type:"text",only:"en",label:"\u0627\u0633\u0645\u0643 \u0628\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",placeholder:"KARIM HASSAN MAHMOUD ALI",help:"\u0628\u0627\u0644\u062D\u0631\u0641 \u0632\u064A \u0627\u0644\u0628\u0627\u0633\u0628\u0648\u0631.",required:!0,showIf:{field:"passport",is:["\u0623\u064A\u0648\u0647"]}},{id:"passNo",type:"text",only:"en",label:"\u0631\u0642\u0645 \u0627\u0644\u0628\u0627\u0633\u0628\u0648\u0631",placeholder:"A12345678",help:"",required:!0,showIf:{field:"passport",is:["\u0623\u064A\u0648\u0647"]}},{id:"passFrom",type:"date",limit:"past",label:"\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0625\u0635\u062F\u0627\u0631",help:"",required:!0,showIf:{field:"passport",is:["\u0623\u064A\u0648\u0647"]}},{id:"passEnd",type:"date",limit:"future",label:"\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0627\u0646\u062A\u0647\u0627\u0621",help:"",required:!0,showIf:{field:"passport",is:["\u0623\u064A\u0648\u0647"]}},{id:"before",type:"yesno",label:"\u0633\u0627\u0641\u0631\u062A \u0628\u0631\u0651\u0647 \u0645\u0635\u0631 \u0642\u0628\u0644 \u0643\u062F\u0647\u061F",help:"",required:!0},{id:"before2",type:"text",label:"\u0631\u0648\u062D\u062A \u0641\u064A\u0646\u060C \u0648\u0628\u062A\u0623\u0634\u064A\u0631\u0629 \u0625\u064A\u0647\u061F",placeholder:"\u0645\u062B\u0644\u064B\u0627: \u0625\u064A\u0637\u0627\u0644\u064A\u0627 2023\u060C \u0633\u064A\u0627\u062D\u0629",help:"",required:!0,showIf:{field:"before",is:["\u0623\u064A\u0648\u0647"]}},{id:"refused",type:"yesno",label:"\u0627\u062A\u0631\u0641\u0636\u062A \u0644\u0643 \u062A\u0623\u0634\u064A\u0631\u0629 \u0642\u0628\u0644 \u0643\u062F\u0647\u061F",help:"",required:!0},{id:"refused2",type:"text",label:"\u0645\u0646 \u0623\u0646\u0647\u064A \u0628\u0644\u062F\u060C \u0648\u0625\u0645\u062A\u0649\u061F",placeholder:"\u0645\u062B\u0644\u064B\u0627: \u0641\u0631\u0646\u0633\u0627\u060C 2024",help:"",required:!0,showIf:{field:"refused",is:["\u0623\u064A\u0648\u0647"]}}]},{id:"docs",title:"\u0645\u0633\u062A\u0646\u062F\u0627\u062A\u0643",fields:[{id:"docPass",type:"file",label:"\u0635\u0648\u0631\u0629 \u0627\u0644\u0628\u0627\u0633\u0628\u0648\u0631",help:"\u0635\u0641\u062D\u0629 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0643\u0627\u0645\u0644\u0629 \u0648\u0648\u0627\u0636\u062D\u0629.",required:!1,showIf:{field:"passport",is:["\u0623\u064A\u0648\u0647"]}},{id:"docPhoto",type:"file",label:"\u0635\u0648\u0631\u0629 \u0634\u062E\u0635\u064A\u0629",help:"\u062D\u062F\u064A\u062B\u0629\u060C \u0648\u062E\u0644\u0641\u064A\u062A\u0647\u0627 \u0628\u064A\u0636\u0627.",required:!1},{id:"docCert",type:"file",label:"\u0627\u0644\u0634\u0647\u0627\u062F\u0629 \u0648\u0628\u064A\u0627\u0646 \u0627\u0644\u062F\u0631\u062C\u0627\u062A",help:"",required:!1,showIf:{field:"service",is:["\u062F\u0631\u0627\u0633\u0629"]}},{id:"docMore",type:"file",label:"\u0645\u0633\u062A\u0646\u062F\u0627\u062A \u062A\u0627\u0646\u064A\u0629",help:"\u0623\u064A \u0648\u0631\u0642\u0629 \u062A\u0642\u0648\u0651\u064A \u0645\u0644\u0641\u0643\u060C \u0632\u064A \u062E\u0637\u0627\u0628 \u0627\u0644\u0634\u063A\u0644 \u0623\u0648 \u0627\u0644\u0633\u064A\u0631\u0629 \u0627\u0644\u0630\u0627\u062A\u064A\u0629.",required:!1},{id:"source",type:"select",label:"\u0639\u0631\u0641\u062A\u0646\u0627 \u0645\u0646\u064A\u0646\u061F",options:["\u0641\u064A\u0633\u0628\u0648\u0643","\u0625\u0646\u0633\u062A\u062C\u0631\u0627\u0645","\u062A\u064A\u0643 \u062A\u0648\u0643","\u062C\u0648\u062C\u0644","\u062A\u0631\u0634\u064A\u062D \u0645\u0646 \u062D\u062F","\u0645\u0643\u0627\u0646 \u062A\u0627\u0646\u064A"],help:"",required:!1},{id:"notes",type:"area",label:"\u062D\u0627\u062C\u0629 \u062A\u062D\u0628 \u062A\u0636\u064A\u0641\u0647\u0627 \u0644\u0637\u0644\u0628\u0643\u061F",placeholder:"\u0623\u064A \u062A\u0641\u0627\u0635\u064A\u0644 \u062A\u0642\u0648\u0651\u064A \u0637\u0644\u0628\u0643",help:"",required:!1}]}],errors:{required:"\u0627\u0644\u0633\u0624\u0627\u0644 \u062F\u0647 \u0645\u062D\u062A\u0627\u062C \u0625\u062C\u0627\u0628\u0629.",choose:"\u0627\u062E\u062A\u0627\u0631 \u0625\u062C\u0627\u0628\u0629 \u0639\u0634\u0627\u0646 \u062A\u0643\u0645\u0651\u0644.",phone:"\u0627\u0643\u062A\u0628 \u0627\u0644\u0631\u0642\u0645 \u0643\u0627\u0645\u0644\u060C \u0645\u062B\u0644\u064B\u0627 01012345678.",english:"\u0627\u0643\u062A\u0628\u0647\u0627 \u0628\u062D\u0631\u0648\u0641 \u0648\u0623\u0631\u0642\u0627\u0645 \u0625\u0646\u062C\u0644\u064A\u0632\u064A \u0628\u0633.",date:"\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u064A\u0648\u0645 \u0648\u0627\u0644\u0634\u0647\u0631 \u0648\u0627\u0644\u0633\u0646\u0629.",ahead:"\u0627\u0644\u062A\u0627\u0631\u064A\u062E \u062F\u0647 \u0644\u0633\u0647 \u0645\u0627\u062C\u0627\u0634\u060C \u0631\u0627\u062C\u0639\u0647.",passed:"\u0627\u0644\u062A\u0627\u0631\u064A\u062E \u062F\u0647 \u0641\u0627\u062A\u060C \u0631\u0627\u062C\u0639\u0647.",agree:"\u0644\u0627\u0632\u0645 \u062A\u0648\u0627\u0641\u0642 \u0639\u0644\u0649 \u0627\u0644\u0625\u0642\u0631\u0627\u0631 \u0639\u0634\u0627\u0646 \u0627\u0644\u0637\u0644\u0628 \u064A\u062A\u0642\u062F\u0651\u0645.",email:"\u0627\u0644\u0625\u064A\u0645\u064A\u0644 \u062F\u0647 \u0646\u0627\u0642\u0635\u060C \u0631\u0627\u062C\u0639\u0647 \u062A\u0627\u0646\u064A.",number:"\u0627\u0643\u062A\u0628 \u0631\u0642\u0645 \u0628\u0633.",file:"\u0627\u062E\u062A\u0627\u0631 \u0645\u0644\u0641 \u0635\u0648\u0631\u0629 \u0623\u0648 PDF \u0623\u0648 Word\u060C \u0623\u0642\u0644 \u0645\u0646 10 \u0645\u064A\u062C\u0627.",big:"\u0627\u0644\u0645\u0644\u0641\u0627\u062A \u0645\u0639 \u0628\u0639\u0636 \u0623\u0643\u0628\u0631 \u0645\u0646 20 \u0645\u064A\u062C\u0627. \u0634\u064A\u0644 \u0645\u0644\u0641 \u0648\u0627\u0628\u0639\u062A\u0647 \u0644\u0646\u0627 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628.",offline:"\u0627\u0644\u0637\u0644\u0628 \u0645\u0627\u062A\u0628\u0639\u062A\u0634. \u0627\u062A\u0623\u0643\u062F \u0645\u0646 \u0627\u0644\u0646\u062A \u0648\u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A\u060C \u0623\u0648 \u0627\u0628\u0639\u062A\u0647 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628.",slow:"\u0628\u0639\u062A\u0651 \u0643\u0630\u0627 \u0637\u0644\u0628 \u0648\u0631\u0627 \u0628\u0639\u0636. \u0627\u0633\u062A\u0646\u0649 \u0634\u0648\u064A\u0629\u060C \u0623\u0648 \u0643\u0644\u0651\u0645\u0646\u0627 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628.",byWhatsapp:"\u0627\u0628\u0639\u062A\u0647 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628"},done:{title:"\u0637\u0644\u0628\u0643 \u0639\u0644\u0649 \u0645\u0643\u062A\u0628\u0646\u0627",text:"\u0627\u062D\u062A\u0641\u0638 \u0628\u0631\u0642\u0645 \u0627\u0644\u0637\u0644\u0628. \u0641\u0631\u064A\u0642\u0646\u0627 \u0647\u064A\u0631\u0627\u062C\u0639\u0647 \u0648\u064A\u0643\u0644\u0651\u0645\u0643 \u0639\u0644\u0649 \u0631\u0642\u0645\u0643.",ref:"\u0631\u0642\u0645 \u0627\u0644\u0637\u0644\u0628",whatsapp:"\u062A\u0627\u0628\u0639 \u0637\u0644\u0628\u0643 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628",again:"\u0642\u062F\u0651\u0645 \u0637\u0644\u0628 \u062A\u0627\u0646\u064A",message:"\u0623\u0647\u0644\u064B\u0627 \u0627\u0644\u0639\u0633\u0648\u064A \u062A\u0631\u0627\u0641\u0644\u060C \u0623\u0646\u0627 {\u0627\u0644\u0627\u0633\u0645}\u060C \u0648\u0642\u062F\u0651\u0645\u062A \u0637\u0644\u0628 \u0631\u0642\u0645 {\u0627\u0644\u0631\u0642\u0645}."},ticket:{title:"\u0628\u0637\u0627\u0642\u0629 \u0635\u0639\u0648\u062F",from:"\u0645\u0646",to:"\u0625\u0644\u0649",city:"\u0627\u0644\u0642\u0627\u0647\u0631\u0629",cityEn:"CAIRO",passenger:"\u0627\u0644\u0645\u0633\u0627\u0641\u0631",kind:"\u0646\u0648\u0639 \u0627\u0644\u0631\u062D\u0644\u0629",nameEmpty:"\u0627\u0633\u0645\u0643 \u0647\u0646\u0627",toEmpty:"\u0648\u062C\u0647\u062A\u0643",kindEmpty:"\u0644\u0633\u0647 \u0647\u062A\u062E\u062A\u0627\u0631"}},end:{title:"\u0641\u0631\u0635\u0629 \u0627\u0644\u0639\u0645\u0631 \u0645\u0627\u0628\u062A\u0633\u062A\u0646\u0627\u0634",text:"\u0633\u0641\u0631\u0643 \u0648\u062F\u0631\u0627\u0633\u062A\u0643 \u0628\u0631\u0651\u0647.. \u0645\u0646 \u0623\u0648\u0644 \u062E\u0637\u0648\u0629",cta:"\u0643\u0644\u0651\u0645\u0646\u0627 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628",footer:"\u0627\u0644\u0639\u0633\u0648\u064A \u062A\u0631\u0627\u0641\u0644 \u0623\u0628\u0631\u0648\u062F",top:"\u0627\u0631\u062C\u0639 \u0644\u0623\u0648\u0644 \u0627\u0644\u0631\u062D\u0644\u0629"},misc:{skip:"\u0631\u0648\u062D \u0644\u0644\u0645\u062D\u062A\u0648\u0649 \u0639\u0644\u0649 \u0637\u0648\u0644",preview:"\u062F\u064A \u0645\u0639\u0627\u064A\u0646\u0629. \u0627\u0644\u062A\u0639\u062F\u064A\u0644\u0627\u062A \u0644\u0633\u0647 \u0645\u0627\u062A\u0646\u0634\u0631\u062A\u0634 \u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0642\u0639.",previewSend:"\u062F\u064A \u0645\u0639\u0627\u064A\u0646\u0629\u060C \u0641\u0627\u0644\u0637\u0644\u0628 \u0645\u0627\u062A\u0628\u0639\u062A\u0634. \u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u0645\u0646\u0634\u0648\u0631 \u0647\u064A\u0648\u0635\u0644\u0643 \u0641\u064A \u0635\u0641\u062D\u0629 \u0627\u0644\u0637\u0644\u0628\u0627\u062A."}},Zu=i=>i&&typeof i=="object"&&!Array.isArray(i);function c0(i,t){if(!Zu(i))return t??i;let e={};for(let n of new Set([...Object.keys(i),...Object.keys(t??{})]))e[n]=Zu(i[n])?c0(i[n],Zu(t?.[n])?t[n]:{}):t?.[n]??i[n];return e}var Hs=i=>i.country||i.city||"",h0=i=>(i.country&&i.city!==i.country?i.city:"")||"";function La(i){let t=c0(gc,i),e=(n,s)=>Array.isArray(n)&&n.length?n:s;return t.passport.items=e(t.passport.items,gc.passport.items).slice(0,10).map(n=>({icon:"bag",...n,art:{type:"none",a:"",b:"",image:"",...n.art},stamps:(n.stamps??[]).slice(0,3)})),t.destinations.all=t.destinations.items,t.destinations.items=e((t.destinations.items??[]).filter(n=>n.on!==!1&&Hs(n)),gc.destinations.items).slice(0,14),t.steps.items=e(t.steps.items,[]),t.apply.steps=e((t.apply.steps??[]).filter(n=>n.fields?.length),gc.apply.steps),t.contact.phones=(t.contact.phones??[]).filter(Boolean),t}var u0=i=>{let t=new Date(`${i}T12:00`);return Number.isNaN(+t)?String(i??""):t.toLocaleDateString("ar-EG-u-nu-latn",{day:"numeric",month:"long",year:"numeric"})},qu=i=>{let t=String(i??"").replace(/[٠-٩]/g,e=>e.charCodeAt(0)-1632).replace(/[^\d+]/g,"");return t.startsWith("+")?t.slice(1):t.startsWith("00")?t.slice(2):/^0\d{9,10}$/.test(t)?"2"+t:t},Na=(i,t)=>`https://wa.me/${qu(i)}${t?`?text=${encodeURIComponent(t)}`:""}`;var d0="essawi:content",f0=(i,t)=>new Promise(e=>setTimeout(e,i,t)),p0=i=>fetch(`${Ia}/rest/v1/${i}`,{headers:{apikey:l0}}).then(t=>t.ok?t.json():Promise.reject(new Error("HTTP "+t.status))),m0=i=>{try{return JSON.parse(localStorage.getItem(i))}catch{return null}},Fa=new URLSearchParams(location.search).has("preview"),g0=Fa?Promise.resolve(m0("essawi:draft")):p0("site_content?select=data&id=eq.1").then(i=>i[0]?.data??null).then(i=>{if(i)try{localStorage.setItem(d0,JSON.stringify(i))}catch{}return i});g0.catch(()=>{});async function _0(){let i=Fa?null:m0(d0),t=await Promise.race([g0.catch(()=>null),f0(i?1600:4e3,null)]);if(t)return La(t);if(i)return La(i);try{return La(await(await fetch("content.json")).json())}catch{return La(null)}}var x0=()=>Promise.race([p0("reviews?select=id,name,detail,quote,media&published=eq.true&order=position.asc,created_at.desc&limit=60").catch(()=>[]),f0(9e3,[])]);var ot=i=>String(i??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),vc=(i,t)=>t.split(".").reduce((e,n)=>e?.[n],i),b0=i=>String(i??"").trim().split(/\s+/).map(t=>`<span class="w"><span>${ot(t)}</span></span>`).join(" "),xc={cap:["\u0634\u0647\u0627\u062F\u0629",'<path d="M60 14 12 34l48 20 48-20zM32 43v18c8 8 48 8 56 0V43M108 34v24M104 66l4-8 4 8z"/>'],file:["\u0648\u0631\u0642",'<path d="M26 10h46l18 18v44H26zM72 10v18h18M38 40h40M38 50h40M38 60h22"/><circle cx="82" cy="60" r="12"/><path d="m76 60 5 5 8-9"/>'],bag:["\u0634\u0646\u0637\u0629",'<path d="M36 27h48a5 5 0 0 1 5 5v32a5 5 0 0 1-5 5H36a5 5 0 0 1-5-5V32a5 5 0 0 1 5-5zM49 27V16a4 4 0 0 1 4-4h14a4 4 0 0 1 4 4v11M45 27v42M75 27v42M39 69v5M81 69v5"/>'],plane:["\u0637\u064A\u0627\u0631\u0629",'<path d="M20 72h80M24 46l9-3 13 8 26-9-24-24 10-3 34 20 14-5c6-2 11 0 12 3s-2 6-8 8L42 64l-9 1z"/>'],hotel:["\u0641\u0646\u062F\u0642",'<path d="M18 71h84M30 71V14h60v57M52 71V56h16v15M42 26h7M57 26h7M71 26h7M42 41h7M57 41h7M71 41h7"/>'],globe:["\u0643\u0648\u0643\u0628",'<circle cx="60" cy="40" r="29"/><path d="M31 40h58M36 25h48M36 55h48M60 11c10 8 15 18 15 29s-5 21-15 29c-10-8-15-18-15-29s5-21 15-29z"/>'],work:["\u0634\u063A\u0644",'<path d="M24 26h72a3 3 0 0 1 3 3v36a3 3 0 0 1-3 3H24a3 3 0 0 1-3-3V29a3 3 0 0 1 3-3zM47 26v-8a4 4 0 0 1 4-4h18a4 4 0 0 1 4 4v8M21 44h32M67 44h32M53 39h14v11H53z"/>'],card:["\u0625\u0642\u0627\u0645\u0629",'<path d="M22 16h76a4 4 0 0 1 4 4v40a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4V20a4 4 0 0 1 4-4zM30 54c2-9 22-9 24 0M66 32h24M66 42h24M66 52h14"/><circle cx="42" cy="35" r="7"/>'],shield:["\u062A\u0623\u0645\u064A\u0646",'<path d="M60 9l29 10v19c0 18-13 27-29 34-16-7-29-16-29-34V19zM47 40l9 9 18-19"/>'],camera:["\u0633\u064A\u0627\u062D\u0629",'<path d="M24 25h17l6-10h26l6 10h17a3 3 0 0 1 3 3v36a3 3 0 0 1-3 3H24a3 3 0 0 1-3-3V28a3 3 0 0 1 3-3z"/><circle cx="60" cy="45" r="13"/><circle cx="60" cy="45" r="6"/>'],bus:["\u0645\u0648\u0627\u0635\u0644\u0627\u062A",'<path d="M26 14h68a5 5 0 0 1 5 5v41H21V19a5 5 0 0 1 5-5zM21 40h78M47 14v26M73 14v26M21 51h8M91 51h8"/><circle cx="40" cy="62" r="7"/><circle cx="80" cy="62" r="7"/>'],heart:["\u0634\u0647\u0631 \u0639\u0633\u0644",'<path d="M60 68C28 48 27 31 36 21c8-9 20-5 24 5 4-10 16-14 24-5 9 10 8 27-24 47z"/>'],kaaba:["\u0639\u0645\u0631\u0629",'<path d="M60 10l31 11v38L60 71 29 59V21zM29 21l31 11 31-11M60 32v39M29 32l31 11 31-11"/>'],book:["\u0644\u063A\u0627\u062A",'<path d="M60 22c-9-7-22-9-38-8v46c16-1 29 1 38 8 9-7 22-9 38-8V14c-16-1-29 1-38 8zM60 22v46M31 27c8 0 14 1 20 4M31 38c8 0 14 1 20 4M89 27c-8 0-14 1-20 4M89 38c-8 0-14 1-20 4"/>']},Sw=i=>`<svg class="ico" viewBox="0 0 120 80" aria-hidden="true">${(xc[i]??xc.bag)[1]}</svg>`,Mw=/[\u0600-\u06FF]/,bw=0,w0=(i,t,e,n,s,r="")=>{let a=Mw.test(i),o=a?0:2.4,l=Math.max(1,i.length),c=Math.min(n,s/(l*(a?.46:.74+o/n)));return`<text ${a?'font-family="Amiri" font-weight="700" direction="rtl"':'font-family="Cinzel" font-weight="600" direction="ltr"'} font-size="${c.toFixed(1)}" letter-spacing="${a?0:(o*c/n).toFixed(2)}" text-anchor="middle" ${r||`x="${t}" y="${e}"`}>`},_c=(i,t,e,n,s)=>i?`${w0(i,t,e,n,s)}${ot(i)}</text>`:"",ju=(i,t,e,n,s)=>`<text font-family="Amiri" font-weight="700" text-anchor="middle" x="${t}" y="${e}" font-size="${Math.min(n,s/(Math.max(1,i.length)*.44)).toFixed(1)}">${ot(i)}</text>`;function ww({shape:i,main:t="",top:e="",bottom:n=""},s){let r=++bw,a=(h,u,d)=>s?`<path d="${s}" transform="translate(${h} ${u}) scale(${d}) translate(-207 -86)" fill="currentColor"/>`:"",o=(h,u,d)=>`<path id="arc${r}${h}" d="M${100-u} 100a${u} ${u} 0 0 ${d} ${2*u} 0" fill="none"/>`,l=(h,u,d,f)=>u?`${w0(u,0,0,d,f,"data-r")}<textPath href="#arc${r}${h}" startOffset="50%">${ot(u)}</textPath></text>`:"",c=(h,u,d)=>`<svg viewBox="0 0 ${h}" aria-hidden="true"><g fill="none" stroke="currentColor">${u}<g fill="currentColor" stroke="none">${d}</g></g></svg>`;return i==="rect"?c("220 130",`<path d="M16 4h188l12 12v98l-12 12H16L4 114V16z" stroke-width="5"/>${e?'<path d="M14 40h192" stroke-width="2.5"/>':""}${n?'<path d="M14 101h192" stroke-width="2"/>':""}`,_c(e,110,29,17,184)+ju(t,110,e?n?86:94:n?74:82,n&&e?42:50,186)+_c(n,110,118,12,184)):i==="oval"?c("230 150",'<ellipse cx="115" cy="75" rx="111" ry="71" stroke-width="5"/><ellipse cx="115" cy="75" rx="101" ry="61" stroke-width="2"/>',ju(t,86,94,52,112)+a(162,70,.95)+_c(e,115,42,13,120)+_c(n,115,118,13,120)):c("200 200",`<defs>${o(1,76,1)}${o(2,85,0)}</defs><circle cx="100" cy="100" r="96" stroke-width="5"/><circle cx="100" cy="100" r="67" stroke-width="2.5"/><path d="M62 134h76" stroke-width="2.5"/>`,l(1,e,16.5,205)+l(2,n,13.5,215)+ju(t,100,116,44,118)+a(100,60,.52))}var v0={teal:"#255A5E",brown:"#7B3F22",gold:"#8F6612",navy:"#2F4A6B"},y0={wide:{plain:[[[2.6,7,13.2]],[[1.3,2.4,10.6],[6.9,13.8,10.4]],[[1,1.6,9.4],[8.4,8.8,9.2],[2,16,9.8]]],art:[[[3.6,13.6,12]],[[1,13.2,9.4],[8.4,16.4,9.2]],[[.8,12.8,8.2],[9.4,13.4,8],[4.8,19.2,7.6]]]},tall:{plain:[[[5.4,.5,11]],[[1.4,1.4,9.8],[11.2,3.4,9.4]],[[.8,1.2,7.8],[7.2,5.4,7.6],[13.8,1.4,7.6]]],art:[[[1.2,3.4,9.6]],[[.5,.8,7.4],[1.6,7.6,7.4]],[[.3,.4,6.2],[2.2,5,6.2],[.4,9.6,6.2]]]}},Tw={circle:1,rect:130/220,oval:150/230},Ew=[-13,9,-7],Aw=i=>`<img src="${ot(i)}" alt="" loading="lazy" decoding="async">`;function Rw(i,t){return i.type==="visa"?`<div class="visa"><span class="visa-en">${ot(i.a)}</span><span class="ph"></span><span class="ln"></span><span class="ln"></span><span class="ln s"></span><span class="mrz">${ot(i.b)}</span></div>`:i.type==="ticket"?`<div class="stub" style="--fit:${Math.min(1,12/Math.max(1,`${i.a}${i.b}`.length)).toFixed(2)}"><b>${ot(i.a)}</b><svg viewBox="0 0 60 20" aria-hidden="true"><path d="M58 10H8M14 4 6 10l8 6"/></svg><b>${ot(i.b)}</b><i></i></div>`:i.type==="image"&&i.image?`<div class="snap">${Aw(t(i.image))}</div>`:""}function S0(i,t,e,n){let s=Rw(i.art,n),r=s?"art":"plain",a=Math.max(1,i.stamps.length),o=i.stamps.map((l,c)=>{let h=y0.wide[r][a-1][c],u=y0.tall[r][a-1][c],d=Tw[l.shape]??1,f=p=>(1-d)*p[2]*.4;return`<div class="stamp" data-stamp style="--l:${h[0]}em;--t:${(h[1]+f(h)).toFixed(2)}em;--w:${h[2]}em;--ml:${u[0]}em;--mt:${(u[1]+f(u)).toFixed(2)}em;--mw:${u[2]}em;--r:${Ew[c]}deg;color:${v0[l.color]??v0.teal}">${ww(l,e)}</div>`}).join("");return`<div class="stamp-area">${s}${o}</div><span class="no">${t}</span>`}var M0=(i,t)=>`<div class="copy">${Sw(i.icon)}<h3>${ot(i.title)}</h3><p>${ot(i.text)}</p></div><span class="no">${t}</span>`;function T0(i,{plane:t,media:e,logo:n}){let s=i.passport.items,r=s.length,a=`<div class="page base left" data-page="${r-1}">${S0(s[r-1],r*2,t,e)}</div>`;for(let o=r-1;o>0;o--)a+=`<div class="leaf" data-leaf="${o}"><div class="page left front" data-page="${o-1}">${S0(s[o-1],o*2,t,e)}</div><div class="page right back">${M0(s[o],o*2+1)}</div></div>`;return a+`<div class="leaf cover" data-leaf="0"><div class="page left front leather">${n}<span class="pp">${ot(i.passport.cover)}</span></div><div class="page right back">${M0(s[0],1)}</div></div>`}var yc={gold:["\u062F\u0647\u0628\u064A",[1,.985,.95]],peach:["\u062E\u0648\u062E\u064A",[1,.97,.94]],rose:["\u0648\u0631\u062F\u064A",[1,.962,.955]],blue:["\u0623\u0632\u0631\u0642",[.955,.985,1]],sage:["\u0623\u062E\u0636\u0631 \u0647\u0627\u062F\u064A",[.985,.995,.965]]},E0=i=>'<i class="s0"></i>'+i.destinations.items.map(t=>`<i class="sky-${t.sky in yc?t.sky:"gold"}"></i>`).join(""),A0=i=>i.destinations.items.map(t=>`<span>${ot(Hs(t))}</span>`).join(""),R0=i=>i.destinations.items.map(t=>`<article class="tag"><p class="code" aria-hidden="true"><b>${ot(t.code)}</b><i></i></p><h3>${ot(Hs(t))}</h3><p class="land">${ot(h0(t))}</p><p class="say">${ot(t.text)}</p></article>`).join(""),C0=i=>'<li class="fill" aria-hidden="true"></li>'+i.destinations.items.map((t,e)=>`<li><button type="button" data-stop="${e}"><span>${ot(Hs(t))}</span></button></li>`).join(""),Ju=(i,t)=>`<div class="flap ${i}" data-w="${ot(t)}" aria-hidden="true">${["a","b","c","d"].map(e=>`<i class="${e}"><s>${ot(t)}</s></i>`).join("")}</div>`,P0=(i,t)=>i.steps.items.map((e,n)=>`<div class="brow">${Ju("num",n+1)}<h3 class="sr">${ot(e.title)}</h3>${Ju("name"+(e.title.length>13?" long":""),t?e.title:" ")}<p>${ot(e.text)}</p>${Ju("st"+(e.status.length>11?" long":"")+(t?" done":""),t?e.status:i.steps.wait)}</div>`).join(""),D0=(i,t)=>i.contact.phones.map(e=>`<a href="tel:+${ot(t(e))}"><bdi>${ot(e)}</bdi></a>`).join(""),Cw={facebook:["\u0641\u064A\u0633\u0628\u0648\u0643","M14 8h3V4h-3c-3 0-5 2-5 5v2H6v4h3v9h4v-9h3l1-4h-4V9c0-.6.4-1 1-1z"],instagram:["\u0625\u0646\u0633\u062A\u062C\u0631\u0627\u0645","M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3zm4 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm4.8-3.3a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"],tiktok:["\u062A\u064A\u0643 \u062A\u0648\u0643","M13 3h3c.2 2.2 1.6 3.8 4 4v3c-1.500 0-2.900-.5-4-1.300V15a6 6 0 1 1-6-6h.8v3.200A2.800 2.800 0 1 0 13 15z"],youtube:["\u064A\u0648\u062A\u064A\u0648\u0628","M21.600 7.200a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 0 0 2.400 7.200C2 8.800 2 12 2 12s0 3.200.4 4.800c.2.900.9 1.600 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800zM10 15V9l5.200 3z"]},U0=i=>Object.entries(Cw).filter(([t])=>/^https?:\/\//.test(i.contact[t]??"")).map(([t,[e,n]])=>`<a href="${ot(i.contact[t])}" target="_blank" rel="noopener" aria-label="${e}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${n}"/></svg></a>`).join("");var Qu=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Ku=(i,t,e)=>i+(t-i)*e,Sc=(i,t,e)=>{let n=Qu((e-i)/(t-i));return n*n*(3-2*n)};function I0(i,{calm:t,plane:e}){let n=p=>document.querySelector(p),s=n(".passport"),r=n(".services-text"),a=i.passport.items.length;n(".services").style.setProperty("--n",a),s.innerHTML=T0(i,{plane:e,media:Mi,logo:n("#cover-logo").innerHTML});let o=Array.from({length:a},(p,g)=>s.querySelector(`[data-leaf="${g}"]`)),l=o.map((p,g)=>[...s.querySelectorAll(`[data-page="${g}"] [data-stamp]`)]),c=.87/a,h=Math.min(.16,c*.52),u=o.map((p,g)=>[.1+g*c,.1+g*c+h]),d=l.flatMap((p,g)=>p.map((m,_)=>({node:m,at:u[g][1]+.022+_*Math.min(.05,c*.14),on:!1}))),f=()=>{t||s.parentElement.animate([{transform:"none"},{transform:"translate3d(0,9px,0) rotate(.5deg)",offset:.22},{transform:"translate3d(0,-3px,0) rotate(-.25deg)",offset:.55},{transform:"none"}],{duration:300,delay:215,easing:"ease-out"})};return{n:a,at:p=>Qu(u[Qu(p,0,a-1)][1]+.06+.1*c),update(p,g,m){if(g<-1.1||p>1.4)return;let _=Sc(-.85,.12,g),v=Sc(...u[0],p),S=t?C=>Math.round(C):C=>C,M=(1-S(v))*25,b=1-v,y=Ku(52,Ku(6,12,v),_),x=Ku(-26,b*-7,_),w=b*14*_;s.style.transform=`translate3d(${m?0:M}%,${(m?-M:0)+(1-_)*45}%,0) rotateX(${y}deg) rotateY(${m?0:-w}deg) rotateZ(${m?x*.4:x}deg)`,o.forEach((C,N)=>{let B=180*S(Sc(...u[N],p));C.style.transform=`rotate${m?"X":"Y"}(${B}deg) translateZ(${(a-N)*.8}px)`});for(let C of d){let N=p>C.at;N!==C.on&&(C.on=N,C.node.classList.toggle("hit",N),N&&f())}let P=Sc(-.45,.05,g);r.style.opacity=P,r.style.transform=`translate3d(0,${(1-P)*50}px,0)`}}}var L0=i=>new Promise(t=>setTimeout(t,i));async function N0(i,t,e){let[n,s,r,a]=i.children,o=i.dataset.w;i.dataset.w=t,n.firstChild.textContent=t,r.firstChild.textContent=o,a.firstChild.textContent=t,await r.animate([{transform:"rotateX(0)"},{transform:"rotateX(-90deg)"}],{duration:e,easing:"ease-in",fill:"none"}).finished,r.style.visibility="hidden",await a.animate([{transform:"rotateX(90deg)"},{transform:"rotateX(0)"}],{duration:e,easing:"ease-out"}).finished,s.firstChild.textContent=t,r.firstChild.textContent=t,r.style.visibility=""}function F0(i,{calm:t}){let e=document.querySelector(".board"),n=[...i.destinations.items.map(Hs).filter(a=>a.length<9),"\u0635\u0639\u0648\u062F","\u0628\u0648\u0627\u0628\u0629","\u0648\u0635\u0648\u0644"],s=async(a,o,l,c)=>{for(let h=0;h<l;h++)await N0(a,n[(c+h*3)%n.length],62+h*9);await N0(a,o,130)};if(e.innerHTML=P0(i,t),t)return;let r=new IntersectionObserver(a=>a.forEach(async o=>{if(!o.isIntersecting)return;r.unobserve(o.target);let l=[...e.children].indexOf(o.target),c=i.steps.items[l],h=o.target.querySelector(".st");await L0(l%4*170),await s(o.target.querySelector(".name"),c.title,5,l*2),await L0(420),await s(h,c.status,2,l+3),h.classList.add("done")}),{threshold:.6,rootMargin:"0px 0px -12% 0px"});[...e.children].forEach(a=>r.observe(a))}var O0=i=>/^[\w-]{11}$/.test(i)?i:"",Pw=i=>i.type==="youtube"?`https://i.ytimg.com/vi/${O0(i.id)}/hqdefault.jpg`:i.type==="video"?i.poster?Mi(i.poster):"":Mi(i.path),td=i=>i.type!=="image";function Dw(i,t){let e=(i.media??[])[0],n=(i.media??[]).length,s=(i.quote??"").trim(),r=s?s.length<70?" big":s.length<230?"":" small":"",a=e?Pw(e):"",o=e?`<button type="button" class="pic${td(e)?" film":""}" aria-label="${ot(td(e)?t.play:t.more)}: ${ot(i.name)}">${a?`<img src="${ot(a)}" alt="" loading="lazy" decoding="async" draggable="false">`:""}${td(e)?'<i class="play"><svg viewBox="0 0 24 24"><path d="M8 5.500v13l11-6.500z"/></svg></i>':""}${n>1?`<b class="many"><bdi>${n}</bdi></b>`:""}</button>`:"";return`<article class="post${e?"":" letter"}" role="listitem"><div class="sheet">${o}<div class="note"><div class="franked" aria-hidden="true"><svg class="wave" viewBox="0 0 120 40"><path d="M0 6c15-8 25 8 40 0s25 8 40 0 25 8 40 0M0 16c15-8 25 8 40 0s25 8 40 0 25 8 40 0M0 26c15-8 25 8 40 0s25 8 40 0 25 8 40 0M0 36c15-8 25 8 40 0s25 8 40 0 25 8 40 0"/></svg><span class="postage"><svg viewBox="0 0 120 80">${xc.plane[1]}</svg></span></div>
    ${s?`<blockquote class="q${r}">${ot(s)}</blockquote>`:""}<footer><b>${ot(i.name)}</b>${i.detail?`<span>${ot(i.detail)}</span>`:""}</footer></div></div></article>`}function B0(i,t,{calm:e,pause:n=()=>{},resume:s=()=>{}}){let r=D=>document.querySelector(D),a=r("#reviews"),o=r(".rail"),l=t.reviews;if(!i.length)return!1;o.innerHTML=i.map(D=>Dw(D,l)).join(""),a.hidden=!1,document.querySelectorAll('a[href="#reviews"]').forEach(D=>{D.hidden=!1});let c=[...o.children],h=r(".rail-nav");h.hidden=c.length<2;let u=D=>D.offsetLeft+D.offsetWidth/2-o.scrollLeft-o.clientWidth/2,d=()=>c.reduce((D,L,z)=>Math.abs(u(L))<Math.abs(u(c[D]))?z:D,0),f=D=>o.scrollBy({left:u(c[Math.max(0,Math.min(c.length-1,D))]),behavior:e?"auto":"smooth"}),[p,g]=[r(".go.prev"),r(".go.next")];p.onclick=()=>f(d()-1),g.onclick=()=>f(d()+1);let m=0,_=()=>{m=0;let D=d();if(p.disabled=D===0,g.disabled=D===c.length-1,e)return;let L=c[0].offsetWidth;for(let z of c){let O=Math.max(-1.6,Math.min(1.6,u(z)/L));z.firstElementChild.style.transform=`perspective(1600px) translate3d(0,${Math.abs(O)*1.6}rem,0) rotateY(${-O*13}deg) rotateZ(${O*2.2}deg) scale(${1-Math.abs(O)*.07})`}},v=()=>{m||=requestAnimationFrame(_)};o.addEventListener("scroll",v,{passive:!0}),addEventListener("resize",v),_(),o.addEventListener("wheel",D=>{Math.abs(D.deltaX)>Math.abs(D.deltaY)&&D.stopPropagation()},{passive:!0}),o.addEventListener("keydown",D=>{if(D.target!==o)return;let L=D.key==="ArrowLeft"?1:D.key==="ArrowRight"?-1:0;L&&(D.preventDefault(),f(d()+L))});let S=null,M=0,b;if(o.addEventListener("pointerdown",D=>{D.pointerType!=="mouse"||D.button||(S={x:D.clientX,left:o.scrollLeft,t:performance.now(),at:d()},M=0,clearTimeout(b))}),addEventListener("pointermove",D=>{if(!S)return;let L=D.clientX-S.x;M=Math.max(M,Math.abs(L)),M>5&&(o.classList.add("held"),o.scrollLeft=S.left-L)}),addEventListener("pointerup",D=>{if(!S)return;let L=D.clientX-S.x,z=performance.now()-S.t<350,O=S.at;if(S=null,setTimeout(()=>{M=0},60),M<=5)return;let Y=d();Y===O&&z&&Math.abs(L)>40&&(Y+=L>0?1:-1),f(Y),clearTimeout(b),b=setTimeout(()=>o.classList.remove("held"),e?0:700)}),!e){c.forEach(L=>{L.style.opacity=0});let D=new IntersectionObserver(L=>{if(!L.some(O=>O.isIntersecting))return;D.disconnect();let z=d();c.forEach((O,Y)=>{let W=Math.min(3,Math.abs(Y-z));O.style.opacity="",W<3&&O.animate([{opacity:0,translate:"-38vw 6rem",rotate:"-14deg"},{opacity:1,offset:.4},{opacity:1,translate:"0 0",rotate:"0deg"}],{duration:1100,delay:W*130,easing:"cubic-bezier(.16,1,.3,1)",fill:"backwards"})})},{threshold:.25});D.observe(o)}let y=r(".viewer"),x=r(".shot"),w=r(".dots"),P=[],C=0,N=D=>{C=(D+P.length)%P.length;let L=P[C];x.innerHTML=L.type==="youtube"?`<iframe src="https://www.youtube-nocookie.com/embed/${O0(L.id)}?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen title="${ot(l.play)}"></iframe>`:L.type==="video"?`<video src="${ot(Mi(L.path))}" ${L.poster?`poster="${ot(Mi(L.poster))}"`:""} controls autoplay playsinline></video>`:`<img src="${ot(Mi(L.path))}" alt="">`,w.innerHTML=P.length>1?P.map((z,O)=>`<button type="button" data-k="${O}" aria-label="${O+1}" ${O===C?'aria-current="true"':""}></button>`).join(""):""},B=D=>{P=i[D].media,N(0),y.showModal(),n()},I=()=>{y.open&&y.close()};return o.addEventListener("click",D=>{if(M>5)return;let L=D.target.closest(".pic");if(!L)return;let z=c.indexOf(L.closest(".post"));Math.abs(u(c[z]))>c[z].offsetWidth*.5?f(z):B(z)}),y.addEventListener("click",D=>{let L=D.target.closest("[data-k]");L?N(+L.dataset.k):(D.target===y||D.target.closest(".shut")||D.target===x)&&I()}),y.addEventListener("keydown",D=>{P.length>1&&D.target.tagName!=="VIDEO"&&(D.key==="ArrowLeft"&&N(C+1),D.key==="ArrowRight"&&N(C-1))}),y.addEventListener("close",()=>{x.innerHTML="",s()}),!0}var ed={"image/jpeg":"jpg","image/png":"png","image/webp":"webp","image/heic":"heic","application/pdf":"pdf","application/msword":"doc","application/vnd.openxmlformats-officedocument.wordprocessingml.document":"docx"},Oa=i=>String(i??"").replace(/[٠-٩]/g,t=>t.charCodeAt(0)-1632).replace(/[۰-۹]/g,t=>t.charCodeAt(0)-1776),k0=new WeakMap,H0=i=>(i?.steps??[]).flatMap(t=>(t.fields??[]).map(e=>(k0.set(e,t),e)));function ps(i,t,e,n=0){return n>8?!0:[k0.get(i)?.showIf,i.showIf].every(s=>{if(!s?.field||!s.is?.length)return!0;let r=e.find(o=>o.id===s.field);if(!r)return!0;if(!ps(r,t,e,n+1))return!1;let a=t[s.field];return s.is.some(o=>Array.isArray(a)?a.includes(o):a===o)})}var V0=i=>i?.check&&i.check.on!==!1?String(i.check.agree??"").trim():"",z0=()=>new Date().toISOString().slice(0,10),Mc=i=>[i?.yes||"\u0623\u064A\u0648\u0647",i?.no||"\u0644\u0623"];function nd(i,t,e){let n=i.type==="yesno"?Mc(e):i.options??[];if(i.type==="multi"){let r=(Array.isArray(t)?t:[]).filter((a,o,l)=>n.includes(a)&&l.indexOf(a)===o);return!r.length&&i.required?{error:"choose"}:{value:r}}if(["choice","select","yesno"].includes(i.type)){let r=typeof t=="string"&&n.includes(t)?t:"";return!r&&i.required?{error:"choose"}:{value:r}}let s=typeof t=="string"||typeof t=="number"?String(t).trim():"";return s?i.type==="phone"?(s=Oa(s).replace(/[^\d+]/g,""),(/^01/.test(s)?/^01[0125]\d{8}$/:/^\+?\d{8,15}$/).test(s)?{value:s}:{error:"phone"}):i.type==="email"?s.length<=160&&/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)?{value:s}:{error:"email"}:i.type==="number"?(s=Oa(s),/^\d{1,12}([.,]\d{1,4})?$/.test(s)?{value:s}:{error:"number"}):i.type==="date"?!/^(19|20|21)\d{2}-\d{2}-\d{2}$/.test(s)||new Date(`${s}T00:00:00Z`).getUTCDate()!==+s.slice(8)?{error:"date"}:i.limit==="past"&&s>z0()?{error:"ahead"}:i.limit==="future"&&s<z0()?{error:"passed"}:{value:s}:i.type==="text"&&i.only==="en"&&(s=Oa(s).replace(/\s+/g," ").toUpperCase(),!/^[\x20-\x7e]+$/.test(s)||!/[A-Z0-9]/.test(s))?{error:"english"}:{value:s.slice(0,i.type==="area"?2e3:200)}:i.required?{error:i.type==="file"?"file":"required"}:{value:""}}var id="essawi:form",Nw="M12 2c.900 0 1.500 1 1.500 2.300V9.200l7.500 4.700v2l-7.500-2.400v4.700l2.100 1.600v1.500L12 20.300l-3.600 1v-1.500l2.100-1.600v-4.700L3 15.900v-2l7.500-4.700V4.300C10.500 3 11.100 2 12 2z",Hi={input:(i,t,e)=>`<input id="${t}" name="${ot(i.id)}" ${e} maxlength="200" placeholder="${ot(i.placeholder)}">`,text:(i,t)=>Hi.input(i,t,i.only==="en"?'type="text" dir="ltr" class="ltr caps" autocapitalize="characters" autocomplete="off" spellcheck="false"':`type="text" ${i.role==="name"?'autocomplete="name"':""}`),phone:(i,t)=>Hi.input(i,t,'type="tel" inputmode="tel" autocomplete="'+(i.role?"tel":"off")+'" dir="ltr" class="ltr"'),email:(i,t)=>Hi.input(i,t,'type="email" inputmode="email" autocomplete="email" dir="ltr" class="ltr"'),number:(i,t)=>Hi.input(i,t,'type="text" inputmode="numeric"'),date:(i,t,e)=>{let n=new Date().getFullYear(),s=i.limit==="past",r=i.limit==="future",a=h=>String(h).padStart(2,"0"),o=Array.from({length:s?n-1919:r?16:n-1904},(h,u)=>s?n-u:r?n+u:n+15-u),l=Array.from({length:12},(h,u)=>[a(u+1),new Date(2024,u,15).toLocaleDateString("ar-EG",{month:"long"})]),c=(h,u,d)=>`<div class="pick"><select ${h==="day"?`id="${t}"`:""} name="${ot(i.id)}" data-part="${h}" aria-label="${ot(u)}" ${s?`autocomplete="bday-${h}"`:'autocomplete="off"'}><option value="">${ot(u)}</option>${d.map(([f,p])=>`<option value="${f}">${p}</option>`).join("")}</select></div>`;return`<div class="ymd">${c("day",e.day,Array.from({length:31},(h,u)=>[a(u+1),u+1]))}${c("month",e.month,l)}${c("year",e.year,o.map(h=>[h,h]))}</div>`},area:(i,t)=>`<textarea id="${t}" name="${ot(i.id)}" rows="3" maxlength="2000" placeholder="${ot(i.placeholder)}"></textarea>`,chips:(i,t,e)=>`<div class="opts">${e.map(n=>`<label><input type="${t}" name="${ot(i.id)}" value="${ot(n)}"><span>${ot(n)}</span></label>`).join("")}</div>`,choice:i=>Hi.chips(i,"radio",i.options??[]),multi:i=>Hi.chips(i,"checkbox",i.options??[]),yesno:(i,t,e)=>Hi.chips(i,"radio",Mc(e)),select:(i,t,e)=>`<div class="pick"><select id="${t}" name="${ot(i.id)}"><option value="">${ot(e.pick)}</option>${(i.options??[]).map(n=>`<option>${ot(n)}</option>`).join("")}</select></div>`,file:(i,t,e)=>`<label class="add"><input id="${t}" name="${ot(i.id)}" type="file" multiple accept="${Object.keys(ed).join()}"><span>${ot(e.addFile)}</span></label><ul></ul>`},sd=new Set(["choice","multi","yesno","date"]);function Fw(i,t){let e=(i.label??"").length,n=(i.placeholder??"").length,s=i.type==="yesno"?Mc(t):i.options??[];return i.type==="number"?" half num":["phone","email","select"].includes(i.type)?" half":i.type==="file"?" file":i.type==="text"?i.role!=="name"&&n&&n<=(i.only==="en"?14:24)&&e<=22?" half":"":["choice","yesno"].includes(i.type)&&e<=26&&s.reduce((r,a)=>r+a.length*8.5+54,0)<=250?" half":""}function Ow(i,t){let e=`q-${ot(i.id)}`,n=i.required?"":` <em>${ot(t.optional)}</em>`,s=i.help?`<small class="help" id="${e}-h">${ot(i.help)}</small>`:"",r=(Hi[i.type]??Hi.text)(i,e,t),a=`<p class="err" id="${e}-e" role="alert"></p>`,o=`q${Fw(i,t)}`;return sd.has(i.type)?`<fieldset class="${o}" data-q="${ot(i.id)}"><legend>${ot(i.label)}${n}</legend>${s}${r}${a}</fieldset>`:`<div class="${o}" data-q="${ot(i.id)}"><label for="${e}">${ot(i.label)}${n}</label>${i.type==="file"?s+r:r+s}${a}</div>`}async function Bw(i){if(!/^image\/(jpeg|png|webp)$/.test(i.type)||i.size<15e5)return i;try{let t=await createImageBitmap(i),e=Math.min(1,2200/Math.max(t.width,t.height)),n=document.createElement("canvas");n.width=t.width*e,n.height=t.height*e,n.getContext("2d").drawImage(t,0,0,n.width,n.height);let s=await new Promise(r=>n.toBlob(r,"image/jpeg",.86));return s&&s.size<i.size?new File([s],i.name.replace(/\.\w+$/,".jpg"),{type:"image/jpeg"}):i}catch{return i}}function G0(i,{calm:t,preview:e=!1,onResize:n=()=>{}}){let s=(A,Z=document)=>Z.querySelector(A),r=i.apply,a=s(".form"),o=r.steps,l=H0(r),c=new Map,h=A=>l.find(Z=>Z.role===A),u=r.check&&r.check.on!==!1?o.length:-1,d=V0(r),f=o.findIndex(A=>A.showIf?.field),p=l.find(A=>A.id===o[f]?.showIf.field),g=[...o.map(A=>A.title),...u>0?[r.check.title]:[]],m=matchMedia("(max-width: 860px)"),_=matchMedia("(hover: hover)"),v={},S=0,M=0,b=!1,y=!1,x=null;try{let A=JSON.parse(sessionStorage.getItem(id));A?.answers&&(v=A.answers,M=A.at??0)}catch{}let w=()=>{try{sessionStorage.setItem(id,JSON.stringify({answers:v,at:S}))}catch{}};a.innerHTML=`${g.length>1?`<ol class="legs"><li class="fill" aria-hidden="true"></li><li class="craft" aria-hidden="true"><svg viewBox="-4 -4 32 32"><path d="${Nw}"/></svg></li>${g.map((A,Z)=>`${Z===f?`<li class="tbd" hidden><button type="button" disabled><span>${ot(r.branch)}</span></button></li>`:""}<li><button type="button" data-leg="${Z}"><span>${ot(A)}</span></button></li>`).join("")}</ol><p class="now"><b></b><span></span></p>`:""}
    <div class="panes">${o.map((A,Z)=>`<section class="pane" data-pane="${Z}" tabindex="-1" aria-label="${ot(A.title)}" ${Z?"hidden":""}>${A.fields.map((et,rt)=>(rt===A.fields.findIndex(K=>K.type==="file")?`<p class="q note" data-note="${Z}">${ot(r.fileNote)}</p>`:"")+Ow(et,r)).join("")}</section>`).join("")}${u>0?`<section class="pane look" data-pane="${u}" tabindex="-1" aria-label="${ot(r.check.title)}" hidden><p>${ot(r.check.text)}</p><div class="sum"></div>${d?`<div class="q agree"><label><input type="checkbox" name="agree"><i></i><span>${ot(d)}</span></label><p class="err" id="q-agree-e" role="alert"></p></div>`:""}</section>`:""}</div>
    <input class="hp" name="site" tabindex="-1" autocomplete="off" aria-hidden="true"><div class="fail" role="alert"></div>
    <div class="acts"><button type="submit" class="btn next"></button><button type="button" class="btn ghost back">${ot(r.back)}</button></div><p class="privacy">${ot(r.privacy)}</p>`;let P=[...a.querySelectorAll(".pane")],C=[...a.querySelectorAll("[data-leg]")],N=s(".next",a),B=s(".back",a),I=s(".fail",a),D=A=>a.querySelector(`[data-q="${CSS.escape(A)}"]`),L=A=>[...D(A.id).querySelectorAll("input,select,textarea")];for(let A of l){let Z=v[A.id];if(!(Z===void 0||A.type==="file"))for(let et of L(A))et.type==="radio"||et.type==="checkbox"?et.checked=Array.isArray(Z)?Z.includes(et.value):Z===et.value:A.type==="date"?et.value=Z.split("-")[["year","month","day"].indexOf(et.dataset.part)]??"":et.value=Z}let z=()=>{v={};for(let A of l){if(A.type==="file")continue;let Z=L(A),et=rt=>Z.find(K=>K.dataset.part===rt).value;v[A.id]=A.type==="date"?Z.some(rt=>rt.value)?["year","month","day"].map(et).join("-"):"":A.type==="multi"?Z.filter(rt=>rt.checked).map(rt=>rt.value):sd.has(A.type)?Z.find(rt=>rt.checked)?.value??"":Z[0].value}return v},O=A=>(o[A]?.fields??[]).filter(Z=>ps(Z,v,l)),Y=()=>g.map((A,Z)=>Z).filter(A=>A===u||O(A).length),W=s(".ticket"),tt=s(".t-stub"),ut=s(".t-main"),mt=r.ticket,Gt=A=>{let Z=7;for(let rt of A)Z=Z*31+rt.charCodeAt(0)>>>0;let et="";for(let rt=0;rt<38;rt++)Z=Z*1103515245+12345>>>0,et+=`<i style="flex-grow:${1+(Z>>>16)%4};opacity:${(Z>>>20)%3?1:0}"></i>`;s(".bars").innerHTML=et},$=(A,Z,et=!0)=>{let rt=s(A);rt.textContent!==Z&&(rt.textContent=Z,et&&!t&&rt.animate([{transform:"translateY(.35em)",opacity:0},{transform:"none",opacity:1}],{duration:320,easing:"cubic-bezier(.22,1,.36,1)"}))},lt=()=>{let A=Lt=>{let Mt=h(Lt);return Mt&&ps(Mt,v,l)?[].concat(v[Mt.id]??"").join("\u060C "):""},Z=A("name").trim(),et=A("to"),rt=A("service");$("#t-name",Z||mt.nameEmpty,!1),$("#t-name2",Z||mt.nameEmpty,!1),$("#t-to",et||mt.toEmpty),$("#t-en",h("to")?.en?.[et]??""),$("#t-svc",rt||mt.kindEmpty),$("#t-l2",x?r.done.ref:mt.to,!1),$("#t-to2",x??(et||mt.toEmpty)),s("#t-to2").classList.toggle("ref",!!x);let K=s("#t-to");K.classList.remove("long"),K.classList.toggle("long",K.scrollWidth>K.clientWidth+1),Gt((x??"")+Z+et+rt)},wt=A=>{let Z=Object.fromEntries(L(A).map(rt=>[rt.dataset.part,rt])),et=Z.month.value?new Date(Date.UTC(Z.year.value||2024,Z.month.value,0)).getUTCDate():31;for(let rt of Z.day.options)rt.disabled=+rt.value>et;+Z.day.value>et&&(Z.day.value="")},Dt=()=>{let A=Y(),Z=A.indexOf(S),et=!!p&&!v[p.id]?.length&&S<=o.findIndex(bt=>bt.fields.includes(p)),rt=A.length+et,K=Z===A.length-1&&!(et&&p.required);N.textContent=K?r.submit:b?r.check.again:r.next,B.hidden=Z<=0,a.classList.toggle("tight",rt>(m.matches?4:7)),a.classList.toggle("seven",rt===7),f>=0&&(s(".tbd",a).hidden=!et);let Lt=s(".now",a);Lt&&(Lt.firstChild.textContent=g[S],Lt.lastChild.textContent=(r.progress??"").replaceAll("{\u0631\u0642\u0645}",Z+1).replaceAll("{\u0639\u062F\u062F}",rt)),C.forEach((bt,R)=>{bt.parentElement.hidden=!A.includes(R),R===S?bt.setAttribute("aria-current","step"):bt.removeAttribute("aria-current"),bt.classList.toggle("past",A.indexOf(R)<Z),bt.disabled=A.indexOf(R)>Z});let Mt=rt>1?Z/(rt-1):1;a.style.setProperty("--k",Mt)},_t=()=>{z();for(let A of l)D(A.id).hidden=!ps(A,v,l);for(let A of a.querySelectorAll("[data-note]"))A.hidden=!O(+A.dataset.note).some(Z=>Z.type==="file");lt(),Dt(),w()},Ot=(A,Z)=>{let et=D(A.id),rt=s(".err",et),K=A.type==="date"&&L(A).find(Lt=>!Lt.value)||L(A)[0];rt.textContent=Z?r.errors[Z]??r.errors.required:"",et.classList.toggle("bad",!!Z);for(let Lt of L(A))Z?(Lt.setAttribute("aria-invalid","true"),Lt.setAttribute("aria-describedby",rt.id)):(Lt.removeAttribute("aria-invalid"),A.help&&!sd.has(A.type)?Lt.setAttribute("aria-describedby",`q-${A.id}-h`):Lt.removeAttribute("aria-describedby"));return K},ge=A=>A.type==="file"?A.required&&!c.get(A.id)?.length?"file":"":nd(A,v[A.id],r).error??"",Et=s('[name="agree"]',a),te=A=>{let Z=Et.closest(".q"),et=s(".err",Z);et.textContent=A?r.errors.agree:"",Z.classList.toggle("bad",A),A?(Et.setAttribute("aria-invalid","true"),Et.setAttribute("aria-describedby",et.id)):(Et.removeAttribute("aria-invalid"),Et.removeAttribute("aria-describedby"))},le=A=>{let Z=null;for(let et of O(A)){let rt=ge(et),K=Ot(et,rt);rt&&(Z??=K)}return A===u&&Et&&(te(!Et.checked),Et.checked||(Z??=Et)),Z?.focus({preventScroll:!1}),!Z},Xt=()=>Y().find(A=>O(A).some(Z=>ge(Z))),De=A=>{let Z=nd(A,v[A.id],r).value??v[A.id];return A.type==="date"?u0(Z):[].concat(Z).join("\u060C ")},_e=A=>A.type==="file"?(c.get(A.id)??[]).map(Z=>`<bdi>${ot(Z.name)}</bdi>`).join(""):["phone","email"].includes(A.type)||A.only?`<bdi dir="ltr">${ot(De(A))}</bdi>`:ot(De(A)),en=A=>[].concat(v[A.id]??"").join("\u060C ").length,ce=()=>{s(".sum",a).innerHTML=Y().filter(A=>A!==u).map(A=>{let Z=O(A).filter(et=>et.type==="file"?c.get(et.id)?.length:v[et.id]?.length);return`<section><header><h3>${ot(g[A])}</h3><button type="button" data-fix="${A}" aria-label="${ot(`${r.check.edit} ${g[A]}`)}">${ot(r.check.edit)}</button></header><dl>${Z.map(et=>`<div class="${et.type==="area"||et.type==="file"||en(et)>26?"wide":en(et)>19||et.type==="email"&&en(et)>14?"long":""}"><dt>${ot(et.label)}</dt><dd>${_e(et)}</dd></div>`).join("")}</dl></section>`}).join("")},We=A=>{if(A===S)return;let Z=P[S],et=P[A],rt=A>S?1:-1;S=A,A===u&&(b=!1,ce()),Z.hidden=!0,et.hidden=!1,Dt(),w(),I.innerHTML="",t||et.animate([{opacity:0,transform:`translate3d(${rt*-2.6}rem,0,0)`},{opacity:1,transform:"none"}],{duration:480,easing:"cubic-bezier(.16,1,.3,1)"}),n(),s(".desk").getBoundingClientRect().top<-40&&s(".desk").scrollIntoView({block:"start",behavior:t?"auto":"smooth"}),(A!==u&&_.matches?L(O(A)[0])[0]:et).focus({preventScroll:!0})},Be=()=>{let A="";for(let Z of l){if(Z.type==="file"||!ps(Z,v,l)||!v[Z.id]?.length)continue;let et=`${A&&`
`}${Z.label}: ${De(Z)}`;if(encodeURIComponent(A+et).length>5200)break;A+=et}return A},un=A=>{I.innerHTML=`<p>${ot(r.errors[A])}</p><a href="${ot(Na(i.contact.whatsapp,Be()))}" target="_blank" rel="noopener">${ot(r.errors.byWhatsapp)}</a>`,n()};async function gn(){if(y)return;let A=Xt();if(A!==void 0)return We(A),void le(A);if(e){I.innerHTML=`<p>${ot(i.misc.previewSend)}</p>`;return}y=!0,N.disabled=!0,N.textContent=r.sending,a.setAttribute("aria-busy","true"),I.innerHTML="";let Z=null,et=null;try{let rt=new FormData;rt.append("payload",JSON.stringify({answers:v,agree:!!Et?.checked,site:s(".hp",a).value}));for(let K of l)if(K.type==="file"&&ps(K,v,l))for(let Lt of c.get(K.id)??[])rt.append(`file_${K.id}`,Lt,Lt.name);Z=await fetch(`${Ia}/functions/v1/apply`,{method:"POST",body:rt,signal:AbortSignal.timeout?.(9e4)}),et=await Z.json()}catch(rt){console.warn("send",rt)}if(y=!1,N.disabled=!1,a.removeAttribute("aria-busy"),Dt(),Z?.ok&&et?.ref)return _n(et.ref);if(et?.error==="invalid"&&et.fields){let rt=l.find(K=>et.fields[K.id]);if(rt){We(o.findIndex(K=>K.fields.includes(rt)));for(let K of l)et.fields[K.id]&&Ot(K,et.fields[K.id]);return}if(et.fields.agree&&Et)return te(!0)}un(["slow","big"].includes(et?.error)?et.error:"offline")}function _n(A){x=A;let Z=String(v[h("name")?.id]??"").trim(),et=r.done.message.replaceAll("{\u0627\u0644\u0627\u0633\u0645}",Z).replaceAll("{\u0627\u0644\u0631\u0642\u0645}",A);try{sessionStorage.removeItem(id)}catch{}let rt=document.createElement("div");if(rt.className="sent-card",rt.innerHTML=`<h3 tabindex="-1">${ot(r.done.title)}</h3><p>${ot(r.done.text)}</p><p class="ref"><span>${ot(r.done.ref)}</span><bdi>${ot(A)}</bdi></p><div class="acts"><a class="btn" href="${ot(Na(i.contact.whatsapp,et))}" target="_blank" rel="noopener">${ot(r.done.whatsapp)}</a><button type="button" class="btn ghost">${ot(r.done.again)}</button></div>`,a.hidden=!0,a.after(rt),s(".desk").classList.add("sent"),n(),s("h3",rt).focus({preventScroll:!0}),rt.getBoundingClientRect().top<80&&s(".desk").scrollIntoView({block:"start",behavior:t?"auto":"smooth"}),s("button",rt).onclick=()=>{rt.remove(),s(".desk").classList.remove("sent"),x=null,c.clear(),a.reset(),a.querySelectorAll(".file ul").forEach(Lt=>{Lt.innerHTML=""}),a.hidden=!1,P.forEach((Lt,Mt)=>{Lt.hidden=Mt>0}),S=0,b=!1,Et&&te(!1),_t(),n()},t)return lt();ut.animate([{transform:"none"},{transform:"translate3d(1.2em,-.5em,0) rotate(1.2deg)"}],{duration:520,easing:"cubic-bezier(.22,1,.36,1)",fill:"forwards"}),tt.animate([{transform:"none",opacity:1},{transform:"rotate(-5deg)",opacity:1,offset:.24,easing:"cubic-bezier(.5,0,.9,.5)"},{transform:"translate3d(-4em,34em,0) rotate(-32deg)",opacity:0}],{duration:1150,easing:"cubic-bezier(.22,1,.36,1)",fill:"forwards"}).finished.then(()=>{lt();for(let Lt of[ut,tt]){let Mt=Lt.getAnimations();Lt.animate([{transform:"translate3d(0,-1.6em,0)",opacity:Lt===tt?0:1},{transform:"none",opacity:1}],{duration:700,easing:"cubic-bezier(.22,1,.36,1)"}),Mt.forEach(bt=>bt.cancel())}})}if(a.addEventListener("input",A=>{if(A.target===Et)return void te(!1);let Z=l.find(et=>et.id===A.target.name);Z?.type==="number"&&/[٠-٩]/.test(A.target.value)&&(A.target.value=Oa(A.target.value)),Z?.type==="date"&&wt(Z),_t(),Z&&D(Z.id).classList.contains("bad")&&Ot(Z,ge(Z)),A.target.tagName==="TEXTAREA"&&(A.target.style.height="auto",A.target.style.height=Math.min(420,A.target.scrollHeight+2)+"px")}),a.addEventListener("change",async A=>{if(A.target.type!=="file")return;let Z=l.find(Mt=>Mt.id===A.target.name),et=s("ul",D(Z.id)),rt=c.get(Z.id)??[],K="";c.set(Z.id,rt);for(let Mt of[...A.target.files]){let bt=await Bw(Mt),R=l.filter(T=>T.type==="file"&&ps(T,v,l)).flatMap(T=>c.get(T.id)??[]).reduce((T,H)=>T+H.size,0);!(bt.type in ed)||bt.size>10485760||rt.length>=4?K||="file":R+bt.size>20971520?K="big":rt.push(bt)}A.target.value="";let Lt=()=>{et.innerHTML=rt.map((Mt,bt)=>`<li><span>${ot(Mt.name)}</span><button type="button" data-drop="${bt}" aria-label="\u0634\u064A\u0644 ${ot(Mt.name)}">\xD7</button></li>`).join(""),n()};et.onclick=Mt=>{let bt=Mt.target.closest("[data-drop]");bt&&(rt.splice(+bt.dataset.drop,1),Lt())},Lt(),Ot(Z,K)}),a.addEventListener("submit",A=>{if(A.preventDefault(),z(),!le(S))return;let Z=Y(),et=Z.indexOf(S);if(et===Z.length-1)return void gn();We(b?Xt()??u:Z[et+1])}),a.addEventListener("keydown",A=>{A.key==="Enter"&&A.target.tagName==="INPUT"&&["radio","checkbox","file"].includes(A.target.type)&&A.preventDefault()}),a.addEventListener("click",A=>{let Z=A.target.closest("[data-fix]");Z&&(b=!0,We(+Z.dataset.fix))}),B.onclick=()=>{let A=Y(),Z=A.indexOf(S);Z>0&&We(A[Z-1])},C.forEach((A,Z)=>A.addEventListener("click",()=>{Z<S&&(b||=S===u,We(Z))})),m.addEventListener("change",()=>{Dt(),n()}),z(),M){let A=Y(),Z=Xt()??A.at(-1);S=A.includes(M)?Math.min(M,Z):0,P.forEach((et,rt)=>{et.hidden=rt!==S}),S===u&&ce()}for(let A of l)A.type==="date"&&wt(A);if(_t(),requestAnimationFrame(()=>a.classList.add("ready")),!t&&matchMedia("(hover: hover)").matches){let A=s(".ticket-space"),Z=0,et=0,rt=0,K=0,Lt=0,Mt=()=>{rt+=(Z-rt)*.1,K+=(et-K)*.1,W.style.transform=`rotateY(${rt*13}deg) rotateX(${-K*11}deg)`,Lt=Math.abs(Z-rt)+Math.abs(et-K)>.002?requestAnimationFrame(Mt):0},bt=()=>{Lt||=requestAnimationFrame(Mt)};A.addEventListener("pointermove",R=>{let T=A.getBoundingClientRect();Z=(R.clientX-T.left)/T.width-.5,et=(R.clientY-T.top)/T.height-.5,bt()}),A.addEventListener("pointerleave",()=>{Z=et=0,bt()})}}var kt=(i,t=document)=>t.querySelector(i),wi=(i,t=document)=>[...t.querySelectorAll(i)],An=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Vs=(i,t,e)=>i+(t-i)*e,ne=(i,t,e)=>{let n=An((e-i)/(t-i));return n*n*(3-2*n)},Yn=matchMedia("(prefers-reduced-motion: reduce)").matches,$0=wi(".intro-logo path").map(i=>i.getAttribute("d")),zw,Bn,od,Ut,Ce=null,Cc,wc,ld;function kw(i){zw=i,Bn=i.destinations.items.length,od=i.destinations.items.map(e=>(yc[e.sky]??yc.gold)[1]),document.title=i.meta.title,kt("meta[name=description]").content=i.meta.description;for(let e of wi("[data-t]")){let n=vc(i,e.dataset.t)??"";e.textContent!==n&&(e.textContent=n)}for(let e of wi("[data-w]"))e.innerHTML=b0(vc(i,e.dataset.w));for(let e of wi("[data-l]"))e.setAttribute("aria-label",vc(i,e.dataset.l)??"");kt(".sky").innerHTML=E0(i),kt(".cities").innerHTML=A0(i),kt(".tags").innerHTML=R0(i),kt(".route").innerHTML=C0(i);for(let[e,n]of[["solo",Bn<2],["packed",Bn>6],["crowd",Bn>9]])kt(".route").classList.toggle(e,n);kt(".dest").style.setProperty("--n",Bn),kt(".bays").innerHTML=[-2,-1,0,1,2].map(e=>`<i class="bay${e>0?" plain":""}" style="--i:${e}"></i>`).join(""),kt(".phones").innerHTML=D0(i,qu),kt(".nets").innerHTML=U0(i),kt("#wa").href=Na(i.contact.whatsapp),kt("#wa").hidden=!i.contact.whatsapp;let t=[i.contact.address,i.contact.email].filter(Boolean);if(kt(".where").hidden=!t.length,kt(".where").innerHTML="",t.forEach(e=>{let n=document.createElement(e===i.contact.email?"a":"span");n.textContent=e,e===i.contact.email&&(n.href="mailto:"+e),kt(".where").append(n)}),Fa){let e=document.createElement("p");e.className="ribbon",e.textContent=i.misc.preview,document.body.append(e)}Cc=I0(i,{calm:Yn,plane:$0[2]}),Ut={sky:wi(".sky i"),hero:kt(".hero-word"),end:kt(".end-word"),words:wi(".cities span"),tags:wi(".tag"),fill:kt(".route .fill"),stops:wi(".route button"),route:kt(".route"),destH:kt(".dest h2"),cabin:kt(".cabin"),shade:kt(".win.main .shade"),win:kt(".win.main"),t1:kt(".t1"),t2:kt(".t2"),belt:kt(".belt"),canvas:kt("#gl"),bar:kt(".bar"),heroSide:kt(".hero-side"),hint:kt(".hint"),endLogo:kt(".end-logo"),endMore:kt(".end-more"),foot:kt(".finale footer"),intro:kt(".intro")},wc=Ut.endLogo.querySelectorAll("g > g")[0],ld=Ut.endLogo.querySelectorAll("g > g")[1]}var Ye,Dr,ye,Pe,Ge={},Ba=[],W0,cd={x:.37,y:.5};function Rc(){Ye=innerWidth,ye=innerHeight,Pe=Ye<=860,Dr=Ce?(Ce.resize(),Ce.h):ye,X0(Ut.hero,{wide:.72,cap:Math.min(Ye*.11,ye*.22),phone:.235,lines:3,tall:ye*1.06-Ye*.862-Ut.hero.offsetTop-Ut.heroSide.offsetHeight-26}),X0(Ut.end,{wide:.72,cap:Ye*.104,phone:.175,lines:3}),Pe&&kt(".hero").style.setProperty("--hb",`${Ut.hero.offsetTop+Ut.hero.offsetHeight}px`);for(let s of wi("[data-sec]")){let r=s.offsetHeight;Ge[s.dataset.sec]={top:s.offsetTop,h:r,span:r-ye}}Ge.steps={top:kt("#steps").offsetTop},cd={x:Ut.win.offsetLeft/Ye,y:Ut.win.offsetTop/Dr},Ut.cabin.style.transformOrigin=`${Ut.win.offsetLeft}px ${Ut.win.offsetTop}px`;let i=Pe?Ye*.92:Ye*.56,t=Rc.g??=document.createElement("canvas").getContext("2d"),e=ye*(Pe?.165:.125),n=ye*(Pe?.5:.505)-e;t.font="700 100px Amiri, Tajawal, serif",t.direction="rtl",Ut.words.forEach(s=>{let r=t.measureText(s.textContent),a=75+(r.fontBoundingBoxAscent-r.fontBoundingBoxDescent)/2-r.actualBoundingBoxAscent,o=r.actualBoundingBoxAscent+r.actualBoundingBoxDescent;s.k=Math.min(i/s.offsetWidth,n/o),s.w=s.offsetWidth*s.k,s.y=e-a*s.k}),Hw()}function X0(i,{wide:t,cap:e,phone:n,lines:s,tall:r=1/0}){let a=[...i.querySelectorAll(".w")],o=Pe?Ye*n:e;if(!a.length)return;i.style.fontSize=`${o}px`;let l=a.map(f=>f.offsetWidth),c=f=>f.reduce((p,g)=>p+g,o*.24*(f.length-1)),h=c(l),u=Ye*(Pe?.88:t);if(Pe){let f=(g,m)=>m<2||g.length<2?c(g):Math.min(c(g),...g.slice(1).map((_,v)=>Math.max(c(g.slice(0,v+1)),f(g.slice(v+1),m-1)))),p=Math.max(...Array.from({length:Math.min(s,a.length)},(g,m)=>Math.min(1,u/f(l,m+1),r/((m+1)*1.5*o))));i.style.fontSize=`${o*Math.max(.28,p)}px`;return}let d=u/h<.6;i.style.whiteSpace=d?"normal":"",i.style.paddingInline=d?`${(Ye-u)/2}px`:"",i.style.fontSize=`${o*Math.max(.28,d?Math.min(.62,u*1.8/h):Math.min(1,u/h))}px`}function Z0(i){let t=i.querySelector("path").getBoundingClientRect();return{x:t.left+t.width/2,y:t.top+t.height/2,r:t.width/2}}function q0(i){return{cx:i.x/Ye,cy:i.y/Dr,u:i.r/10.02,el:.02}}function Hw(){let{hero:i,pass:t,win:e,end:n}=Ge,s={cx:.5,cy:.5,u:20,el:.1,spin:0,planeScale:1,trail:1,grow:1,logo:0,air:1},r=(d,f)=>({at:d,s:{...s,...f}}),a=Pe?{u:Ye/11.6,cy:1.06,el:.12,planeScale:.95}:{u:Math.min(Dr*.057,Ye/27),cx:.475,cy:1.05,el:.12},o=Pe?Ye/7.5:Dr/8.4,l={cx:Pe?.5:.36,cy:(Pe?.8:.72)+10*o/Dr,u:o,el:-.42,planeScale:0,trail:0},c=kt(".finale .stick").getBoundingClientRect(),h=Z0(Ut.endLogo);W0={x:h.x-c.left,y:h.y-c.top,r:h.r};let u={...a,...q0(W0),grow:0,planeScale:0,trail:0,air:0};Ba=[r(0,a),r(i.top+ye*.08,a),r(t.top-ye*.1,{...l,spin:.1}),r(t.top+t.span+ye,{...l,spin:-.95}),r(e.top+ye*.02,{...l,spin:-.95}),r(e.top+ye*.03,{...a,cy:a.cy+.3}),r(n.top-ye*.9,{...a,cy:a.cy+.3}),r(n.top+n.span*.06,a),r(n.top+n.span*.26,a),r(n.top+n.span*.33,{...a,planeScale:0,trail:0}),r(n.top+n.span*.6,{...u,logo:0}),r(n.top+n.span*.66,{...u,logo:1}),r(n.top+n.span+10,{...u,logo:1})]}function j0(i){let t=0;for(;t<Ba.length-2&&i>=Ba[t+1].at;)t++;let e=Ba[t],n=Ba[t+1],s=An((i-e.at)/Math.max(1,n.at-e.at)),r=Yn?Math.round(s):s*s*(3-2*s),a={scene:"earth"};for(let o in e.s)a[o]=o==="u"?e.s.u*Math.pow(n.s.u/e.s.u,r):Vs(e.s[o],n.s[o],o==="spin"?s:r);return a}var Vw=i=>{let t=An(i*(Bn-.3)-.25,0,Bn-1),e=Math.floor(t),n=t-e;return Yn?Math.round(t):e+ne(.2,.84,n)},Gw=i=>(i+.25)/(Bn-.3)+(i===0?0:.012),Ww=i=>{let t=An(Math.floor(i),0,Bn-1),e=Math.min(t+1,Bn-1),n=An(i-t);return od[t].map((s,r)=>Vs(s,od[e][r],n))};function Xw(i,t,e){let{win:n,dest:s}=Ge,r=An((t-.56)/.36),a=ne(.5,1,r),o=e<=0?Vs(-.62,0,ne(n.top+n.span*.45,s.top,i)):Vw(e),l=ne(n.top+n.span*.96,s.top+s.span*.03,i);return{scene:"sky",stop:o,horizon:Vs(cd.y+.02,Pe?.56:.6,ne(.1,1,r)),shift:Vs(cd.x,Pe?.5:.4,a),tint:Ww(Math.max(0,o)),sights:ne(n.top+n.span*.74,s.top+s.span*.01,i),room:Pe?1:.68,tall:Pe?.66:.84,jet:[Vs(1.3,Pe?.2:.13,l),Pe?.115:.118],jetSize:Pe?.13:.18,jetScale:l,wing:1-ne(.35,.8,r),winP:An(t/.6),exit:ne(.1,.8,r)}}var bi={x:0,y:0,tx:0,ty:0},Oe={k:0,on:!0,grow:0,trail:0,plane:0,logo:1},Tc=0,hd=-1,ud=performance.now(),rd=0,bc=0,dd=null,Ec=!1,tn=(i,t)=>{t=Math.round(t*500)/500,i._o!==t&&(i._o=t,i.style.opacity=t,i.style.visibility=t<=.004?"hidden":"visible")};function J0(i){let t=Math.min(.05,(i-ud)/1e3);ud=i;let e=window.scrollY,{hero:n,pass:s,win:r,dest:a,end:o}=Ge,l=(e-r.top)/r.span,c=(e-a.top)/a.span,h=e>=r.top&&e<Ge.steps.top+2;bi.x+=(bi.tx-bi.x)*.06,bi.y+=(bi.ty-bi.y)*.06;let u=Object.assign(h?Xw(e,l,c):j0(e),{px:Yn?0:bi.x,py:Yn?0:bi.y,idle:Yn?0:1,held:Ec}),d=An((e-n.top)/ye);Ut.hero.style.transform=`translate3d(0,${-e*.55}px,0)`,tn(Ut.hero,1-ne(.3,.75,d));let f=1-ne(.05,.32,d),p=!Oe.on||Oe.ui;if(tn(Ut.heroSide,p?f:0),tn(Ut.hint,p?f:0),Cc.update((e-s.top)/s.span,(e-s.top)/ye,Pe),l>-.6&&l<1.4){let L=ne(.05,.36,l),z=An((l-.56)/.36),O=1+Math.pow(z,2.4)*7.5;Ut.shade.style.transform=`translate3d(0,${-L*91}%,0)`,Ut.cabin.style.transform=`scale(${O})`,tn(Ut.cabin,1-ne(.9,.96,l));let Y=1-ne(.1,.2,l),W=ne(.2,.3,l)*(1-ne(.54,.64,l));tn(Ut.t1,Y),tn(Ut.t2,W),Ut.t1.style.transform=`translate3d(0,${-(1-Y)*26}px,0)`,Ut.t2.style.transform=`translate3d(0,${(1-ne(.2,.3,l))*26}px,0)`,tn(Ut.belt,1-ne(.54,.64,l)),Ut.belt.classList.toggle("off",l>.2)}let g=An((e-(a.top-ye*.55))/(ye*.5)),m=g*(1-ne(.35,.95,(e-a.top-a.span)/ye)),_=c<0?0:An(u.stop??0,0,Bn-1);Ut.words.forEach((L,z)=>{let O=_-z,Y=m*(1-ne(.2,.62,Math.abs(O)));tn(L,Y),!(Y<=.004)&&(L.style.transform=`translate3d(${(u.shift??.4)*Ye-L.w/2+O*Ye*.62}px,${L.y+(1-g)*70}px,0) scale(${L.k})`)});let v=h?1:0;Ut.sky.forEach((L,z)=>{z&&tn(L,v*An(1-Math.abs(_-(z-1))))});let S=g*(1-ne(.05,.6,(e-a.top-a.span)/ye));tn(Ut.destH,S),tn(Ut.route,S),Ut.fill.style.transform=`scaleX(${Bn>1?An(_/(Bn-1)):1})`;let M=g>.9&&c<1.2&&Math.abs(_-Math.round(_))<.34?Math.round(_):-1;M!==hd&&(hd=M,Ut.tags.forEach((L,z)=>L.classList.toggle("on",z===M)),Ut.stops.forEach((L,z)=>z===M?L.setAttribute("aria-current","step"):L.removeAttribute("aria-current")));let b=(e-o.top)/o.span,y=e>o.top-ye;tn(Ut.end,y?ne(-.32,-.05,b)*(1-ne(.3,.42,b)):0),y&&(Ut.end.style.transform=`translate3d(0,${(1-ne(-.4,.05,b))*60-ne(.28,.45,b)*90}px,0)`);let x=ne(.61,.66,b),w=ne(.64,.8,b),[P,C]=[wc.querySelectorAll("path")[1],wc.querySelectorAll("path")[2]];tn(wc,x),P.style.clipPath=`inset(-5% ${100-w*105}% -5% -5%)`,C.style.opacity=ne(.72,.78,b),C.style.translate=`${-(1-ne(.7,.82,b))*60}px ${(1-ne(.7,.82,b))*22}px`;let N=ne(.7,.84,b);tn(ld,N),ld.style.translate=`0 ${(1-N)*20}px`;let B=ne(.8,.94,b);if(tn(Ut.endMore,B),tn(Ut.foot,B),Ut.endMore.style.transform=`translate3d(0,${(1-B)*24}px,0)`,Oe.on&&dd&&!h){let L=q0(dd),z=Oe.k;u.u=L.u*Math.pow(u.u/L.u,z);for(let O of["cx","cy","el"])u[O]=Vs(L[O],u[O],z);u.spin+=(1-z)*1.7,u.grow*=Oe.grow,u.trail*=Oe.trail,u.logo=Math.max(u.logo,Oe.logo),u.air*=1-Oe.logo,u.planeScale*=Oe.plane}let I=e>=Ge.steps.top+2&&e+ye<=o.top,D=!I&&x<1;if(Ce&&(tn(Ut.canvas,D?(1-ne(.655,.69,b))*(h?Ce.skyReady?1:0:1):0),D&&(Ce.update(u,t),!Oe.on&&document.visibilityState==="visible"&&(bc++,rd+=t,bc===45)))){let L=rd/bc*1e3;L>23&&Ce.setDpr(Ce.dpr*(L>32?.82:.9)),bc=0,rd=0}Ut.bar.classList.toggle("solid",e>Ge.steps.top-90&&e<o.top-40),Math.abs(e-Tc)>3&&(Ut.bar.classList.toggle("away",e>Tc&&e>ye*.1),Tc=e)}var En=null;function fd(i,t=1.6){En?En.scrollTo(i,{duration:t,easing:e=>e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2}):scrollTo(0,i)}function K0(i){if(i==="top")return 0;let t=document.getElementById(i);return t?i==="services"?Ge.pass.top+Ge.pass.span*Cc.at(0):i==="destinations"?Ge.dest.top+Ge.dest.span*.04:i==="contact"?Ge.end.top+Ge.end.span:t.offsetTop-(i==="book"?0:10)+(i==="steps"||i==="reviews"?ye*.02:0)-(i==="reviews"&&Pe?44:0):null}document.addEventListener("click",i=>{let t=i.target.closest('a[href^="#"]');if(!t)return;Gs.open&&(Gs.close(),En?.start());let e=t.getAttribute("href").slice(1),n=K0(e);if(n!==null&&(i.preventDefault(),fd(n,Math.min(3.2,1.1+Math.abs(n-scrollY)/9e3)),t.classList.contains("skip"))){let s=kt("#services h2");s.tabIndex=-1,s.focus({preventScroll:!0})}});kt(".route").addEventListener("click",i=>{let t=i.target.closest("[data-stop]");t&&fd(Ge.dest.top+Ge.dest.span*Gw(+t.dataset.stop),1.8)});var Gs=kt(".menu");kt(".burger").addEventListener("click",()=>{Gs.showModal(),En?.stop()});Gs.addEventListener("click",i=>{(i.target===Gs||i.target.closest(".shut"))&&Gs.close()});Gs.addEventListener("close",()=>En?.start());addEventListener("pointermove",i=>{i.pointerType==="mouse"&&(bi.tx=i.clientX/Ye-.5,bi.ty=i.clientY/ye-.5)},{passive:!0});{let i=kt(".hero .stick"),t=null,e=0,n=0;i.addEventListener("pointerdown",r=>{r.target.closest("a")||(t=r.pointerId,e=r.clientX,n=0,Ec=!0,i.classList.add("drag"))}),addEventListener("pointermove",r=>{if(r.pointerId!==t||!Ce)return;let a=(r.clientX-e)*.0032;e=r.clientX,n=a,Ce.drag+=a});let s=r=>{if(r.pointerId===t)if(t=null,i.classList.remove("drag"),!Yn&&Ce){let a={v:An(n,-.08,.08)};qn.to(a,{v:0,duration:1.6,ease:"power2.out",onUpdate:()=>{Ce.drag+=a.v},onComplete:()=>{Ec=!1}})}else Ec=!1};addEventListener("pointerup",s),addEventListener("pointercancel",s)}var Y0,ad=()=>{clearTimeout(Y0),Y0=setTimeout(Rc,120)},Ac=i=>{let t=kt(".intro .load i");t&&(t.style.transform=`scaleX(${i})`)};async function Yw(){let{pass:i,win:t,end:e}=Ge,n=(a,o)=>a.top+a.span*o,s=()=>new Promise(a=>requestAnimationFrame(()=>setTimeout(a))),r=[n(i,.03),n(i,Cc.at(0)),n(t,.4),Ge.steps.top,n(e,1),0];for(let a=0;a<r.length;a++)scrollTo(0,r[a]),J0(performance.now()),await s(),await s(),Ac(.75+.25*(a+1)/r.length);Tc=0,hd=-1,Ut.bar.classList.remove("away","solid"),Ce&&(Ce.head=.55)}async function $w(){document.body.dataset.on="",kt(".sorry").hidden=!0,history.scrollRestoration="manual";let i=location.hash.slice(1),t=Yn||i&&document.getElementById(i),e=t?null:qn.to(".intro-logo",{clipPath:"inset(0 0% 0 0)",duration:1.1,ease:"power3.inOut",delay:.1}),n=o0(),s=x0(),r=Promise.race([Promise.all([document.fonts.load("700 40px Amiri","\u0633\u0641\u0631\u0643"),document.fonts.load("500 20px Tajawal","\u0633\u0641\u0631\u0643"),document.fonts.load("700 40px Cinzel","AL")]),new Promise(f=>setTimeout(f,2500))]);Ac(.2);let[a]=await Promise.all([_0(),r]);kw(a),Ac(.45);try{Ce=new mc(Ut.canvas,$0,a.destinations.items.map(p=>({...p,image:p.scene==="photo"&&p.image?Mi(p.image):""})));let f=new Promise((p,g)=>setTimeout(g,25e3,new Error("the connection is too slow for the 3D")));f.catch(()=>{}),await Ce.load(Promise.race([n,f]),p=>Ac(.45+p*.3))}catch(f){console.warn("WebGL unavailable",f),Ce=null,document.body.classList.add("no-gl")}F0(a,{calm:Yn}),G0(a,{calm:Yn,preview:Fa,onResize:ad}),Rc(),s.then(f=>{B0(f,a,{calm:Yn,pause:()=>En?.stop(),resume:()=>En?.start()})&&Rc()}),Ce&&(dd=Z0(kt(".intro-logo")));let o=innerWidth;addEventListener("resize",()=>{innerWidth===o&&Pe||(o=innerWidth,ad())}),new ResizeObserver(ad).observe(kt("main")),e&&Ce&&(await e,await Yw());let l=Ce?.loadSky().catch(f=>console.warn("clouds not loaded",f));t&&await l,Yn||(En=new Of({lerp:.095,wheelMultiplier:.95,touchMultiplier:1.4})),En?.stop(),qn.ticker.lagSmoothing(0),ud=performance.now(),qn.ticker.add(()=>{let f=performance.now();En?.raf(f),J0(f)}),location.search.includes("debug")&&(window.__site={get world(){return Ce},sec:Ge,intro:Oe,goTo:fd,stateAt:j0});let c=wi(".hero-word .w > span"),h=[kt(".bar")],u=()=>{Oe.on=!1,Ut.intro.remove(),document.body.classList.remove("loading"),En?.start()};if(t||!Ce){if(Object.assign(Oe,{k:1,grow:1,trail:1,plane:1,logo:0}),u(),i){let f=K0(i);f&&(En?En.scrollTo(f,{immediate:!0,force:!0}):scrollTo(0,f))}return}qn.set(c,{yPercent:130}),qn.set(h,{y:-90}),qn.set([Ut.heroSide.children,Ut.hint],{y:26}),qn.timeline().to(Ut.intro,{autoAlpha:0,duration:.4,ease:"none"},.15).to(Oe,{logo:0,duration:1,ease:"power2.inOut"},.2).to(Oe,{k:1,duration:2.3,ease:"expo.inOut"},.2).to(Oe,{trail:1,duration:2,ease:"power2.inOut"},1.25).to(Oe,{plane:1,duration:.9,ease:"power3.out"},1.25).to(c,{yPercent:0,duration:1.5,ease:"expo.out",stagger:.14},1.35).to(Oe,{grow:1,duration:2.6,ease:"power1.inOut"},1.9).to(h,{y:0,duration:.9,ease:"expo.out",clearProps:"transform"},1.9).add(()=>{document.body.classList.remove("loading"),Ut.intro.remove(),En?.start()},1.5).add(()=>{for(let f of[Ut.heroSide,Ut.hint])f._o=void 0;d()},2.1).add(()=>{Oe.on=!1},4.5);let d=()=>{Oe.ui=!0,qn.to([...Ut.heroSide.children,Ut.hint],{y:0,duration:1,ease:"expo.out",stagger:.08})}}$w();
