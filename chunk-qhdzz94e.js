var WN="187";var ZN=0,q$=1,GN=2;var T2=1,EN=2,C0=3,B0=0,c3=1,A3=2,R5=0,l0=1,_$=2,P$=3,A$=4,p5=5;var J2=100,HN=101,UN=102,CN=103,BN=104,FN=200,W5=201,ON=202,RN=203,qN=204,l5=205,_N=206,PN=207,AN=208,VN=209,IN=210,kN=211,TN=212,zN=213,SN=214,wN=0,jN=1,vN=2,V$=3,fN=4,yN=5,bN=6,hN=7,xN=0,gN=1,uN=2,T5=0,I$=1,k$=2,T$=3,d0=4,z$=5,c0=6,S$=7;var n0=301,F0=302,nD=303,iD=304,L2=1000,d5=1001,mN=1002,q5=1003,pN=1004;var i0=1005;var L3=1006,oD=1007;var n3=1008;var C3=1009,lN=1010,dN=1011,o0=1012,w$=1013,Q2=1014,_5=1015,b3=1016,j$=1017,v$=1018,z2=1020,cN=35902,nN=35899,iN=1021,oN=1022,R3=1023,O0=1026,W2=1027,sN=1028,f$=1029,S2=1030,y$=1031;var b$=1033,sD=33776,aD=33777,rD=33778,tD=33779,h$=35840,x$=35841,g$=35842,u$=35843,m$=36196,p$=37492,l$=37496,d$=37488,c$=37489,eD=37490,n$=37491,i$=37808,o$=37809,s$=37810,a$=37811,r$=37812,t$=37813,e$=37814,DY=37815,$Y=37816,YY=37817,XY=37818,NY=37819,KY=37820,MY=37821,JY=36492,LY=36494,QY=36495,WY=36283,ZY=36284,D4=36285,GY=36286;var EY=0,aN=1,w2="",R0="srgb",HY="srgb-linear",UY="linear",M3="srgb";var rN=512,tN=513,eN=514,CY=515,D8=516,$8=517,BY=518,FY=519;var j2=35048;var OY="300 es",RY=2000;function cK(D){for(let $=D.length-1;$>=0;--$)if(D[$]>=65535)return!0;return!1}function nK(D){return ArrayBuffer.isView(D)&&!(D instanceof DataView)}function m0(D){return document.createElementNS("http://www.w3.org/1999/xhtml",D)}function Y8(){let D=m0("canvas");return D.style.display="block",D}var vX={},H0=null;function p0(...D){let $="THREE."+D.shift();if(H0)H0("log",$,...D);else console.log($,...D)}function X8(D){let $=D[0];if(typeof $==="string"&&$.startsWith("TSL:")){let Y=D[1];if(Y&&Y.isStackTrace)D[0]+=" "+Y.getLocation();else D[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return D}function P7(...D){D=X8(D);let $="THREE."+D.shift();if(H0)H0("warn",$,...D);else{let Y=D[0];if(Y&&Y.isStackTrace)console.warn(Y.getError($));else console.warn($,...D)}}function z7(...D){D=X8(D);let $="THREE."+D.shift();if(H0)H0("error",$,...D);else{let Y=D[0];if(Y&&Y.isStackTrace)console.error(Y.getError($));else console.error($,...D)}}function u0(...D){let $=D.join(" ");if($ in vX)return;vX[$]=!0,P7(...D)}function N8(D,$,Y){return new Promise(function(X,N){function K(){switch(D.clientWaitSync($,D.SYNC_FLUSH_COMMANDS_BIT,0)){case D.WAIT_FAILED:N();break;case D.TIMEOUT_EXPIRED:setTimeout(K,Y);break;default:X()}}setTimeout(K,Y)})}var K8={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class c5{addEventListener(D,$){if(this._listeners===void 0)this._listeners={};let Y=this._listeners;if(Y[D]===void 0)Y[D]=[];if(Y[D].indexOf($)===-1)Y[D].push($)}hasEventListener(D,$){let Y=this._listeners;if(Y===void 0)return!1;return Y[D]!==void 0&&Y[D].indexOf($)!==-1}removeEventListener(D,$){let Y=this._listeners;if(Y===void 0)return;let X=Y[D];if(X!==void 0){let N=X.indexOf($);if(N!==-1)X.splice(N,1)}}dispatchEvent(D){let $=this._listeners;if($===void 0)return;let Y=$[D.type];if(Y!==void 0){D.target=this;let X=Y.slice(0);for(let N=0,K=X.length;N<K;N++)X[N].call(this,D);D.target=null}}}var l3=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var r4=Math.PI/180,cD=180/Math.PI;function Z2(){let D=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Y=Math.random()*4294967295|0,X=Math.random()*4294967295|0;return(l3[D&255]+l3[D>>8&255]+l3[D>>16&255]+l3[D>>24&255]+"-"+l3[$&255]+l3[$>>8&255]+"-"+l3[$>>16&15|64]+l3[$>>24&255]+"-"+l3[Y&63|128]+l3[Y>>8&255]+"-"+l3[Y>>16&255]+l3[Y>>24&255]+l3[X&255]+l3[X>>8&255]+l3[X>>16&255]+l3[X>>24&255]).toLowerCase()}function s7(D,$,Y){return Math.max($,Math.min(Y,D))}function iK(D,$){return(D%$+$)%$}function t4(D,$,Y){return(1-Y)*D+Y*$}function M8(D){return Math.pow(2,Math.floor(Math.log(D)/Math.LN2))}function $4(D){switch(D.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function J8(D,$){if($.constructor===Float32Array)return D;let Y=$4($);if(Y===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(D/Y,-1)}function L8(D,$){if($.constructor===Float32Array)return D;let Y=$4($);if(Y===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(D*Y)}class f7{static{this.prototype.isVector2=!0}constructor(D=0,$=0){this.x=D,this.y=$}get width(){return this.x}set width(D){this.x=D}get height(){return this.y}set height(D){this.y=D}set(D,$){return this.x=D,this.y=$,this}setScalar(D){return this.x=D,this.y=D,this}setX(D){return this.x=D,this}setY(D){return this.y=D,this}setComponent(D,$){switch(D){case 0:this.x=$;break;case 1:this.y=$;break;default:throw Error("THREE.Vector2: index is out of range: "+D)}return this}getComponent(D){switch(D){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+D)}}clone(){return new this.constructor(this.x,this.y)}copy(D){return this.x=D.x,this.y=D.y,this}add(D){return this.x+=D.x,this.y+=D.y,this}addScalar(D){return this.x+=D,this.y+=D,this}addVectors(D,$){return this.x=D.x+$.x,this.y=D.y+$.y,this}addScaledVector(D,$){return this.x+=D.x*$,this.y+=D.y*$,this}sub(D){return this.x-=D.x,this.y-=D.y,this}subScalar(D){return this.x-=D,this.y-=D,this}subVectors(D,$){return this.x=D.x-$.x,this.y=D.y-$.y,this}multiply(D){return this.x*=D.x,this.y*=D.y,this}multiplyScalar(D){return this.x*=D,this.y*=D,this}divide(D){return this.x/=D.x,this.y/=D.y,this}divideScalar(D){return this.multiplyScalar(1/D)}applyMatrix3(D){let $=this.x,Y=this.y,X=D.elements;return this.x=X[0]*$+X[3]*Y+X[6],this.y=X[1]*$+X[4]*Y+X[7],this}min(D){return this.x=Math.min(this.x,D.x),this.y=Math.min(this.y,D.y),this}max(D){return this.x=Math.max(this.x,D.x),this.y=Math.max(this.y,D.y),this}clamp(D,$){return this.x=s7(this.x,D.x,$.x),this.y=s7(this.y,D.y,$.y),this}clampScalar(D,$){return this.x=s7(this.x,D,$),this.y=s7(this.y,D,$),this}clampLength(D,$){let Y=this.length();return this.divideScalar(Y||1).multiplyScalar(s7(Y,D,$))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(D){return this.x*D.x+this.y*D.y}cross(D){return this.x*D.y-this.y*D.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(D){let $=Math.sqrt(this.lengthSq()*D.lengthSq());if($===0)return Math.PI/2;let Y=this.dot(D)/$;return Math.acos(s7(Y,-1,1))}distanceTo(D){return Math.sqrt(this.distanceToSquared(D))}distanceToSquared(D){let $=this.x-D.x,Y=this.y-D.y;return $*$+Y*Y}manhattanDistanceTo(D){return Math.abs(this.x-D.x)+Math.abs(this.y-D.y)}setLength(D){return this.normalize().multiplyScalar(D)}lerp(D,$){return this.x+=(D.x-this.x)*$,this.y+=(D.y-this.y)*$,this}lerpVectors(D,$,Y){return this.x=D.x+($.x-D.x)*Y,this.y=D.y+($.y-D.y)*Y,this}equals(D){return D.x===this.x&&D.y===this.y}fromArray(D,$=0){return this.x=D[$],this.y=D[$+1],this}toArray(D=[],$=0){return D[$]=this.x,D[$+1]=this.y,D}fromBufferAttribute(D,$){return this.x=D.getX($),this.y=D.getY($),this}rotateAround(D,$){let Y=Math.cos($),X=Math.sin($),N=this.x-D.x,K=this.y-D.y;return this.x=N*Y-K*X+D.x,this.y=N*X+K*Y+D.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class N3{constructor(D=0,$=0,Y=0,X=1){this.isQuaternion=!0,this._x=D,this._y=$,this._z=Y,this._w=X}static slerpFlat(D,$,Y,X,N,K,M){let J=Y[X+0],L=Y[X+1],Q=Y[X+2],H=Y[X+3],Z=N[K+0],W=N[K+1],F=N[K+2],B=N[K+3];if(H!==B||J!==Z||L!==W||Q!==F){let O=J*Z+L*W+Q*F+H*B;if(O<0)Z=-Z,W=-W,F=-F,B=-B,O=-O;let U=1-M;if(O<0.9995){let E=Math.acos(O),R=Math.sin(E);U=Math.sin(U*E)/R,M=Math.sin(M*E)/R,J=J*U+Z*M,L=L*U+W*M,Q=Q*U+F*M,H=H*U+B*M}else{J=J*U+Z*M,L=L*U+W*M,Q=Q*U+F*M,H=H*U+B*M;let E=1/Math.sqrt(J*J+L*L+Q*Q+H*H);J*=E,L*=E,Q*=E,H*=E}}D[$]=J,D[$+1]=L,D[$+2]=Q,D[$+3]=H}static multiplyQuaternionsFlat(D,$,Y,X,N,K){let M=Y[X],J=Y[X+1],L=Y[X+2],Q=Y[X+3],H=N[K],Z=N[K+1],W=N[K+2],F=N[K+3];return D[$]=M*F+Q*H+J*W-L*Z,D[$+1]=J*F+Q*Z+L*H-M*W,D[$+2]=L*F+Q*W+M*Z-J*H,D[$+3]=Q*F-M*H-J*Z-L*W,D}get x(){return this._x}set x(D){this._x=D,this._onChangeCallback()}get y(){return this._y}set y(D){this._y=D,this._onChangeCallback()}get z(){return this._z}set z(D){this._z=D,this._onChangeCallback()}get w(){return this._w}set w(D){this._w=D,this._onChangeCallback()}set(D,$,Y,X){return this._x=D,this._y=$,this._z=Y,this._w=X,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(D){return this._x=D.x,this._y=D.y,this._z=D.z,this._w=D.w,this._onChangeCallback(),this}setFromEuler(D,$=!0){let{_x:Y,_y:X,_z:N,_order:K}=D,M=Math.cos,J=Math.sin,L=M(Y/2),Q=M(X/2),H=M(N/2),Z=J(Y/2),W=J(X/2),F=J(N/2);switch(K){case"XYZ":this._x=Z*Q*H+L*W*F,this._y=L*W*H-Z*Q*F,this._z=L*Q*F+Z*W*H,this._w=L*Q*H-Z*W*F;break;case"YXZ":this._x=Z*Q*H+L*W*F,this._y=L*W*H-Z*Q*F,this._z=L*Q*F-Z*W*H,this._w=L*Q*H+Z*W*F;break;case"ZXY":this._x=Z*Q*H-L*W*F,this._y=L*W*H+Z*Q*F,this._z=L*Q*F+Z*W*H,this._w=L*Q*H-Z*W*F;break;case"ZYX":this._x=Z*Q*H-L*W*F,this._y=L*W*H+Z*Q*F,this._z=L*Q*F-Z*W*H,this._w=L*Q*H+Z*W*F;break;case"YZX":this._x=Z*Q*H+L*W*F,this._y=L*W*H+Z*Q*F,this._z=L*Q*F-Z*W*H,this._w=L*Q*H-Z*W*F;break;case"XZY":this._x=Z*Q*H-L*W*F,this._y=L*W*H-Z*Q*F,this._z=L*Q*F+Z*W*H,this._w=L*Q*H+Z*W*F;break;default:P7("Quaternion: .setFromEuler() encountered an unknown order: "+K)}if($===!0)this._onChangeCallback();return this}setFromAxisAngle(D,$){let Y=$/2,X=Math.sin(Y);return this._x=D.x*X,this._y=D.y*X,this._z=D.z*X,this._w=Math.cos(Y),this._onChangeCallback(),this}setFromRotationMatrix(D){let $=D.elements,Y=$[0],X=$[4],N=$[8],K=$[1],M=$[5],J=$[9],L=$[2],Q=$[6],H=$[10],Z=Y+M+H;if(Z>0){let W=0.5/Math.sqrt(Z+1);this._w=0.25/W,this._x=(Q-J)*W,this._y=(N-L)*W,this._z=(K-X)*W}else if(Y>M&&Y>H){let W=2*Math.sqrt(1+Y-M-H);this._w=(Q-J)/W,this._x=0.25*W,this._y=(X+K)/W,this._z=(N+L)/W}else if(M>H){let W=2*Math.sqrt(1+M-Y-H);this._w=(N-L)/W,this._x=(X+K)/W,this._y=0.25*W,this._z=(J+Q)/W}else{let W=2*Math.sqrt(1+H-Y-M);this._w=(K-X)/W,this._x=(N+L)/W,this._y=(J+Q)/W,this._z=0.25*W}return this._onChangeCallback(),this}setFromUnitVectors(D,$){let Y=D.dot($)+1;if(Y<0.00000001)if(Y=0,Math.abs(D.x)>Math.abs(D.z))this._x=-D.y,this._y=D.x,this._z=0,this._w=Y;else this._x=0,this._y=-D.z,this._z=D.y,this._w=Y;else this._x=D.y*$.z-D.z*$.y,this._y=D.z*$.x-D.x*$.z,this._z=D.x*$.y-D.y*$.x,this._w=Y;return this.normalize()}angleTo(D){return 2*Math.acos(Math.abs(s7(this.dot(D),-1,1)))}rotateTowards(D,$){let Y=this.angleTo(D);if(Y===0)return this;let X=Math.min(1,$/Y);return this.slerp(D,X),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(D){return this._x*D._x+this._y*D._y+this._z*D._z+this._w*D._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let D=this.length();if(D===0)this._x=0,this._y=0,this._z=0,this._w=1;else D=1/D,this._x=this._x*D,this._y=this._y*D,this._z=this._z*D,this._w=this._w*D;return this._onChangeCallback(),this}multiply(D){return this.multiplyQuaternions(this,D)}premultiply(D){return this.multiplyQuaternions(D,this)}multiplyQuaternions(D,$){let{_x:Y,_y:X,_z:N,_w:K}=D,M=$._x,J=$._y,L=$._z,Q=$._w;return this._x=Y*Q+K*M+X*L-N*J,this._y=X*Q+K*J+N*M-Y*L,this._z=N*Q+K*L+Y*J-X*M,this._w=K*Q-Y*M-X*J-N*L,this._onChangeCallback(),this}slerp(D,$){let{_x:Y,_y:X,_z:N,_w:K}=D,M=this.dot(D);if(M<0)Y=-Y,X=-X,N=-N,K=-K,M=-M;let J=1-$;if(M<0.9995){let L=Math.acos(M),Q=Math.sin(L);J=Math.sin(J*L)/Q,$=Math.sin($*L)/Q,this._x=this._x*J+Y*$,this._y=this._y*J+X*$,this._z=this._z*J+N*$,this._w=this._w*J+K*$,this._onChangeCallback()}else this._x=this._x*J+Y*$,this._y=this._y*J+X*$,this._z=this._z*J+N*$,this._w=this._w*J+K*$,this.normalize();return this}slerpQuaternions(D,$,Y){return this.copy(D).slerp($,Y)}random(){let D=2*Math.PI*Math.random(),$=2*Math.PI*Math.random(),Y=Math.random(),X=Math.sqrt(1-Y),N=Math.sqrt(Y);return this.set(X*Math.sin(D),X*Math.cos(D),N*Math.sin($),N*Math.cos($))}equals(D){return D._x===this._x&&D._y===this._y&&D._z===this._z&&D._w===this._w}fromArray(D,$=0){return this._x=D[$],this._y=D[$+1],this._z=D[$+2],this._w=D[$+3],this._onChangeCallback(),this}toArray(D=[],$=0){return D[$]=this._x,D[$+1]=this._y,D[$+2]=this._z,D[$+3]=this._w,D}fromBufferAttribute(D,$){return this._x=D.getX($),this._y=D.getY($),this._z=D.getZ($),this._w=D.getW($),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(D){return this._onChangeCallback=D,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class n{static{this.prototype.isVector3=!0}constructor(D=0,$=0,Y=0){this.x=D,this.y=$,this.z=Y}set(D,$,Y){if(Y===void 0)Y=this.z;return this.x=D,this.y=$,this.z=Y,this}setScalar(D){return this.x=D,this.y=D,this.z=D,this}setX(D){return this.x=D,this}setY(D){return this.y=D,this}setZ(D){return this.z=D,this}setComponent(D,$){switch(D){case 0:this.x=$;break;case 1:this.y=$;break;case 2:this.z=$;break;default:throw Error("THREE.Vector3: index is out of range: "+D)}return this}getComponent(D){switch(D){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+D)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(D){return this.x=D.x,this.y=D.y,this.z=D.z,this}add(D){return this.x+=D.x,this.y+=D.y,this.z+=D.z,this}addScalar(D){return this.x+=D,this.y+=D,this.z+=D,this}addVectors(D,$){return this.x=D.x+$.x,this.y=D.y+$.y,this.z=D.z+$.z,this}addScaledVector(D,$){return this.x+=D.x*$,this.y+=D.y*$,this.z+=D.z*$,this}sub(D){return this.x-=D.x,this.y-=D.y,this.z-=D.z,this}subScalar(D){return this.x-=D,this.y-=D,this.z-=D,this}subVectors(D,$){return this.x=D.x-$.x,this.y=D.y-$.y,this.z=D.z-$.z,this}multiply(D){return this.x*=D.x,this.y*=D.y,this.z*=D.z,this}multiplyScalar(D){return this.x*=D,this.y*=D,this.z*=D,this}multiplyVectors(D,$){return this.x=D.x*$.x,this.y=D.y*$.y,this.z=D.z*$.z,this}applyEuler(D){return this.applyQuaternion(fX.setFromEuler(D))}applyAxisAngle(D,$){return this.applyQuaternion(fX.setFromAxisAngle(D,$))}applyMatrix3(D){let $=this.x,Y=this.y,X=this.z,N=D.elements;return this.x=N[0]*$+N[3]*Y+N[6]*X,this.y=N[1]*$+N[4]*Y+N[7]*X,this.z=N[2]*$+N[5]*Y+N[8]*X,this}applyNormalMatrix(D){return this.applyMatrix3(D).normalize()}applyMatrix4(D){let $=this.x,Y=this.y,X=this.z,N=D.elements,K=1/(N[3]*$+N[7]*Y+N[11]*X+N[15]);return this.x=(N[0]*$+N[4]*Y+N[8]*X+N[12])*K,this.y=(N[1]*$+N[5]*Y+N[9]*X+N[13])*K,this.z=(N[2]*$+N[6]*Y+N[10]*X+N[14])*K,this}applyQuaternion(D){let $=this.x,Y=this.y,X=this.z,N=D.x,K=D.y,M=D.z,J=D.w,L=2*(K*X-M*Y),Q=2*(M*$-N*X),H=2*(N*Y-K*$);return this.x=$+J*L+K*H-M*Q,this.y=Y+J*Q+M*L-N*H,this.z=X+J*H+N*Q-K*L,this}project(D){return this.applyMatrix4(D.matrixWorldInverse).applyMatrix4(D.projectionMatrix)}unproject(D){return this.applyMatrix4(D.projectionMatrixInverse).applyMatrix4(D.matrixWorld)}transformDirection(D){let $=this.x,Y=this.y,X=this.z,N=D.elements;return this.x=N[0]*$+N[4]*Y+N[8]*X,this.y=N[1]*$+N[5]*Y+N[9]*X,this.z=N[2]*$+N[6]*Y+N[10]*X,this.normalize()}divide(D){return this.x/=D.x,this.y/=D.y,this.z/=D.z,this}divideScalar(D){return this.multiplyScalar(1/D)}min(D){return this.x=Math.min(this.x,D.x),this.y=Math.min(this.y,D.y),this.z=Math.min(this.z,D.z),this}max(D){return this.x=Math.max(this.x,D.x),this.y=Math.max(this.y,D.y),this.z=Math.max(this.z,D.z),this}clamp(D,$){return this.x=s7(this.x,D.x,$.x),this.y=s7(this.y,D.y,$.y),this.z=s7(this.z,D.z,$.z),this}clampScalar(D,$){return this.x=s7(this.x,D,$),this.y=s7(this.y,D,$),this.z=s7(this.z,D,$),this}clampLength(D,$){let Y=this.length();return this.divideScalar(Y||1).multiplyScalar(s7(Y,D,$))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(D){return this.x*D.x+this.y*D.y+this.z*D.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(D){return this.normalize().multiplyScalar(D)}lerp(D,$){return this.x+=(D.x-this.x)*$,this.y+=(D.y-this.y)*$,this.z+=(D.z-this.z)*$,this}lerpVectors(D,$,Y){return this.x=D.x+($.x-D.x)*Y,this.y=D.y+($.y-D.y)*Y,this.z=D.z+($.z-D.z)*Y,this}cross(D){return this.crossVectors(this,D)}crossVectors(D,$){let{x:Y,y:X,z:N}=D,K=$.x,M=$.y,J=$.z;return this.x=X*J-N*M,this.y=N*K-Y*J,this.z=Y*M-X*K,this}projectOnVector(D){let $=D.lengthSq();if($===0)return this.set(0,0,0);let Y=D.dot(this)/$;return this.copy(D).multiplyScalar(Y)}projectOnPlane(D){return e4.copy(this).projectOnVector(D),this.sub(e4)}reflect(D){return this.sub(e4.copy(D).multiplyScalar(2*this.dot(D)))}angleTo(D){let $=Math.sqrt(this.lengthSq()*D.lengthSq());if($===0)return Math.PI/2;let Y=this.dot(D)/$;return Math.acos(s7(Y,-1,1))}distanceTo(D){return Math.sqrt(this.distanceToSquared(D))}distanceToSquared(D){let $=this.x-D.x,Y=this.y-D.y,X=this.z-D.z;return $*$+Y*Y+X*X}manhattanDistanceTo(D){return Math.abs(this.x-D.x)+Math.abs(this.y-D.y)+Math.abs(this.z-D.z)}setFromSpherical(D){return this.setFromSphericalCoords(D.radius,D.phi,D.theta)}setFromSphericalCoords(D,$,Y){let X=Math.sin($)*D;return this.x=X*Math.sin(Y),this.y=Math.cos($)*D,this.z=X*Math.cos(Y),this}setFromCylindrical(D){return this.setFromCylindricalCoords(D.radius,D.theta,D.y)}setFromCylindricalCoords(D,$,Y){return this.x=D*Math.sin($),this.y=Y,this.z=D*Math.cos($),this}setFromMatrixPosition(D){let $=D.elements;return this.x=$[12],this.y=$[13],this.z=$[14],this}setFromMatrixScale(D){let $=this.setFromMatrixColumn(D,0).length(),Y=this.setFromMatrixColumn(D,1).length(),X=this.setFromMatrixColumn(D,2).length();return this.x=$,this.y=Y,this.z=X,this}setFromMatrixColumn(D,$){return this.fromArray(D.elements,$*4)}setFromMatrix3Column(D,$){return this.fromArray(D.elements,$*3)}setFromEuler(D){return this.x=D._x,this.y=D._y,this.z=D._z,this}setFromColor(D){return this.x=D.r,this.y=D.g,this.z=D.b,this}equals(D){return D.x===this.x&&D.y===this.y&&D.z===this.z}fromArray(D,$=0){return this.x=D[$],this.y=D[$+1],this.z=D[$+2],this}toArray(D=[],$=0){return D[$]=this.x,D[$+1]=this.y,D[$+2]=this.z,D}fromBufferAttribute(D,$){return this.x=D.getX($),this.y=D.getY($),this.z=D.getZ($),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let D=Math.random()*Math.PI*2,$=Math.random()*2-1,Y=Math.sqrt(1-$*$);return this.x=Y*Math.cos(D),this.y=$,this.z=Y*Math.sin(D),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var e4=new n,fX=new N3;class y7{static{this.prototype.isMatrix3=!0}constructor(D,$,Y,X,N,K,M,J,L){if(this.elements=[1,0,0,0,1,0,0,0,1],D!==void 0)this.set(D,$,Y,X,N,K,M,J,L)}set(D,$,Y,X,N,K,M,J,L){let Q=this.elements;return Q[0]=D,Q[1]=X,Q[2]=M,Q[3]=$,Q[4]=N,Q[5]=J,Q[6]=Y,Q[7]=K,Q[8]=L,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(D){let $=this.elements,Y=D.elements;return $[0]=Y[0],$[1]=Y[1],$[2]=Y[2],$[3]=Y[3],$[4]=Y[4],$[5]=Y[5],$[6]=Y[6],$[7]=Y[7],$[8]=Y[8],this}extractBasis(D,$,Y){return D.setFromMatrix3Column(this,0),$.setFromMatrix3Column(this,1),Y.setFromMatrix3Column(this,2),this}setFromMatrix4(D){let $=D.elements;return this.set($[0],$[4],$[8],$[1],$[5],$[9],$[2],$[6],$[10]),this}multiply(D){return this.multiplyMatrices(this,D)}premultiply(D){return this.multiplyMatrices(D,this)}multiplyMatrices(D,$){let Y=D.elements,X=$.elements,N=this.elements,K=Y[0],M=Y[3],J=Y[6],L=Y[1],Q=Y[4],H=Y[7],Z=Y[2],W=Y[5],F=Y[8],B=X[0],O=X[3],U=X[6],E=X[1],R=X[4],q=X[7],C=X[2],I=X[5],_=X[8];return N[0]=K*B+M*E+J*C,N[3]=K*O+M*R+J*I,N[6]=K*U+M*q+J*_,N[1]=L*B+Q*E+H*C,N[4]=L*O+Q*R+H*I,N[7]=L*U+Q*q+H*_,N[2]=Z*B+W*E+F*C,N[5]=Z*O+W*R+F*I,N[8]=Z*U+W*q+F*_,this}multiplyScalar(D){let $=this.elements;return $[0]*=D,$[3]*=D,$[6]*=D,$[1]*=D,$[4]*=D,$[7]*=D,$[2]*=D,$[5]*=D,$[8]*=D,this}determinant(){let D=this.elements,$=D[0],Y=D[1],X=D[2],N=D[3],K=D[4],M=D[5],J=D[6],L=D[7],Q=D[8];return $*K*Q-$*M*L-Y*N*Q+Y*M*J+X*N*L-X*K*J}invert(){let D=this.elements,$=D[0],Y=D[1],X=D[2],N=D[3],K=D[4],M=D[5],J=D[6],L=D[7],Q=D[8],H=Q*K-M*L,Z=M*J-Q*N,W=L*N-K*J,F=$*H+Y*Z+X*W;if(F===0)return this.set(0,0,0,0,0,0,0,0,0);let B=1/F;return D[0]=H*B,D[1]=(X*L-Q*Y)*B,D[2]=(M*Y-X*K)*B,D[3]=Z*B,D[4]=(Q*$-X*J)*B,D[5]=(X*N-M*$)*B,D[6]=W*B,D[7]=(Y*J-L*$)*B,D[8]=(K*$-Y*N)*B,this}transpose(){let D,$=this.elements;return D=$[1],$[1]=$[3],$[3]=D,D=$[2],$[2]=$[6],$[6]=D,D=$[5],$[5]=$[7],$[7]=D,this}getNormalMatrix(D){return this.setFromMatrix4(D).invert().transpose()}transposeIntoArray(D){let $=this.elements;return D[0]=$[0],D[1]=$[3],D[2]=$[6],D[3]=$[1],D[4]=$[4],D[5]=$[7],D[6]=$[2],D[7]=$[5],D[8]=$[8],this}setUvTransform(D,$,Y,X,N,K,M){let J=Math.cos(N),L=Math.sin(N);return this.set(Y*J,Y*L,-Y*(J*K+L*M)+K+D,-X*L,X*J,-X*(-L*K+J*M)+M+$,0,0,1),this}scale(D,$){return u0("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(D$.makeScale(D,$)),this}rotate(D){return u0("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(D$.makeRotation(-D)),this}translate(D,$){return u0("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(D$.makeTranslation(D,$)),this}makeTranslation(D,$){if(D.isVector2)this.set(1,0,D.x,0,1,D.y,0,0,1);else this.set(1,0,D,0,1,$,0,0,1);return this}makeRotation(D){let $=Math.cos(D),Y=Math.sin(D);return this.set($,-Y,0,Y,$,0,0,0,1),this}makeScale(D,$){return this.set(D,0,0,0,$,0,0,0,1),this}equals(D){let $=this.elements,Y=D.elements;for(let X=0;X<9;X++)if($[X]!==Y[X])return!1;return!0}fromArray(D,$=0){for(let Y=0;Y<9;Y++)this.elements[Y]=D[Y+$];return this}toArray(D=[],$=0){let Y=this.elements;return D[$]=Y[0],D[$+1]=Y[1],D[$+2]=Y[2],D[$+3]=Y[3],D[$+4]=Y[4],D[$+5]=Y[5],D[$+6]=Y[6],D[$+7]=Y[7],D[$+8]=Y[8],D}clone(){return new this.constructor().fromArray(this.elements)}}var D$=new y7,yX=new y7().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),bX=new y7().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function oK(){let D={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(N,K,M){if(this.enabled===!1||K===M||!K||!M)return N;if(this.spaces[K].transfer==="srgb")N.r=u5(N.r),N.g=u5(N.g),N.b=u5(N.b);if(this.spaces[K].primaries!==this.spaces[M].primaries)N.applyMatrix3(this.spaces[K].toXYZ),N.applyMatrix3(this.spaces[M].fromXYZ);if(this.spaces[M].transfer==="srgb")N.r=E0(N.r),N.g=E0(N.g),N.b=E0(N.b);return N},workingToColorSpace:function(N,K){return this.convert(N,this.workingColorSpace,K)},colorSpaceToWorking:function(N,K){return this.convert(N,K,this.workingColorSpace)},getPrimaries:function(N){return this.spaces[N].primaries},getTransfer:function(N){if(N==="")return"linear";return this.spaces[N].transfer},getToneMappingMode:function(N){return this.spaces[N].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(N,K=this.workingColorSpace){return N.fromArray(this.spaces[K].luminanceCoefficients)},define:function(N){Object.assign(this.spaces,N)},_getMatrix:function(N,K,M){return N.copy(this.spaces[M].fromXYZ).multiply(this.spaces[K].toXYZ)},_getDrawingBufferColorSpace:function(N){return this.spaces[N].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(N=this.workingColorSpace){return this.spaces[N].workingColorSpaceConfig.unpackColorSpace}},$=[0.64,0.33,0.3,0.6,0.15,0.06],Y=[0.2126,0.7152,0.0722],X=[0.3127,0.329];return D.define({["srgb-linear"]:{primaries:$,whitePoint:X,transfer:"linear",toXYZ:yX,fromXYZ:bX,luminanceCoefficients:Y,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:$,whitePoint:X,transfer:"srgb",toXYZ:yX,fromXYZ:bX,luminanceCoefficients:Y,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),D}var n7=oK();function u5(D){return D<0.04045?D*0.0773993808:Math.pow(D*0.9478672986+0.0521327014,2.4)}function E0(D){return D<0.0031308?D*12.92:1.055*Math.pow(D,0.41666)-0.055}var e2;class qY{static getDataURL(D,$="image/png"){if(/^data:/i.test(D.src))return D.src;if(typeof HTMLCanvasElement>"u")return D.src;let Y;if(D instanceof HTMLCanvasElement)Y=D;else{if(e2===void 0)e2=m0("canvas");e2.width=D.width,e2.height=D.height;let X=e2.getContext("2d");if(D instanceof ImageData)X.putImageData(D,0,0);else X.drawImage(D,0,0,D.width,D.height);Y=e2}return Y.toDataURL($)}static sRGBToLinear(D){if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap){let $=m0("canvas");$.width=D.width,$.height=D.height;let Y=$.getContext("2d");Y.drawImage(D,0,0,D.width,D.height);let X=Y.getImageData(0,0,D.width,D.height),N=X.data;for(let K=0;K<N.length;K++)N[K]=u5(N[K]/255)*255;return Y.putImageData(X,0,0),$}else if(D.data){let $=D.data.slice(0);for(let Y=0;Y<$.length;Y++)if($ instanceof Uint8Array||$ instanceof Uint8ClampedArray)$[Y]=Math.floor(u5($[Y]/255)*255);else $[Y]=u5($[Y]);return{data:$,width:D.width,height:D.height}}else return P7("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),D}}var sK=0;class s0{constructor(D=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sK++}),this.uuid=Z2(),this.data=D,this.dataReady=!0,this.version=0}getSize(D){let $=this.data;if(typeof HTMLVideoElement<"u"&&$ instanceof HTMLVideoElement)D.set($.videoWidth,$.videoHeight,0);else if(typeof VideoFrame<"u"&&$ instanceof VideoFrame)D.set($.displayWidth,$.displayHeight,0);else if($!==null)D.set($.width||0,$.height||0,$.depth||0);else D.set(0,0,0);return D}set needsUpdate(D){if(D===!0)this.version++}toJSON(D){let $=D===void 0||typeof D==="string";if(!$&&D.images[this.uuid]!==void 0)return D.images[this.uuid];let Y={uuid:this.uuid,url:""},X=this.data;if(X!==null){let N;if(Array.isArray(X)){N=[];for(let K=0,M=X.length;K<M;K++)if(X[K].isDataTexture)N.push($$(X[K].image));else N.push($$(X[K]))}else N=$$(X);Y.url=N}if(!$)D.images[this.uuid]=Y;return Y}}function $$(D){if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap)return qY.getDataURL(D);else if(D.data)return{data:Array.from(D.data),width:D.width,height:D.height,type:D.data.constructor.name};else return P7("Texture: Unable to serialize Texture."),{}}var aK=0,Y$=new n;class y3 extends c5{constructor(D=y3.DEFAULT_IMAGE,$=y3.DEFAULT_MAPPING,Y=1001,X=1001,N=1006,K=1008,M=1023,J=1009,L=y3.DEFAULT_ANISOTROPY,Q=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:aK++}),this.uuid=Z2(),this.name="",this.source=new s0(D),this.mipmaps=[],this.mapping=$,this.channel=0,this.wrapS=Y,this.wrapT=X,this.magFilter=N,this.minFilter=K,this.anisotropy=L,this.format=M,this.internalFormat=null,this.type=J,this.offset=new f7(0,0),this.repeat=new f7(1,1),this.center=new f7(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new y7,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=Q,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=D&&D.depth&&D.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Y$).x}get height(){return this.source.getSize(Y$).y}get depth(){return this.source.getSize(Y$).z}get image(){return this.source.data}set image(D){this.source.data=D}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(D,$){this.updateRanges.push({start:D,count:$})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(D){return this.name=D.name,this.source=D.source,this.mipmaps=D.mipmaps.slice(0),this.mapping=D.mapping,this.channel=D.channel,this.wrapS=D.wrapS,this.wrapT=D.wrapT,this.magFilter=D.magFilter,this.minFilter=D.minFilter,this.anisotropy=D.anisotropy,this.format=D.format,this.internalFormat=D.internalFormat,this.type=D.type,this.normalized=D.normalized,this.offset.copy(D.offset),this.repeat.copy(D.repeat),this.center.copy(D.center),this.rotation=D.rotation,this.matrixAutoUpdate=D.matrixAutoUpdate,this.matrix.copy(D.matrix),this.generateMipmaps=D.generateMipmaps,this.mipmapsAutoUpdate=D.mipmapsAutoUpdate,this.premultiplyAlpha=D.premultiplyAlpha,this.flipY=D.flipY,this.unpackAlignment=D.unpackAlignment,this.colorSpace=D.colorSpace,this.renderTarget=D.renderTarget,this.isRenderTargetTexture=D.isRenderTargetTexture,this.isPMREMTexture=D.isPMREMTexture,this.isArrayTexture=D.isArrayTexture,this.userData=JSON.parse(JSON.stringify(D.userData)),this.needsUpdate=!0,this}setValues(D){for(let $ in D){let Y=D[$];if(Y===void 0){P7(`Texture.setValues(): parameter '${$}' has value of undefined.`);continue}let X=this[$];if(X===void 0){P7(`Texture.setValues(): property '${$}' does not exist.`);continue}if(X&&Y&&(X.isVector2&&Y.isVector2))X.copy(Y);else if(X&&Y&&(X.isVector3&&Y.isVector3))X.copy(Y);else if(X&&Y&&(X.isMatrix3&&Y.isMatrix3))X.copy(Y);else this[$]=Y}}toJSON(D){let $=D===void 0||typeof D==="string";if(!$&&D.textures[this.uuid]!==void 0)return D.textures[this.uuid];let Y={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(D).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Y.userData=this.userData;if(!$)D.textures[this.uuid]=Y;return Y}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(D){if(this.mapping!==300)return D;if(D.applyMatrix3(this.matrix),D.x<0||D.x>1)switch(this.wrapS){case 1000:D.x=D.x-Math.floor(D.x);break;case 1001:D.x=D.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(D.x)%2)===1)D.x=Math.ceil(D.x)-D.x;else D.x=D.x-Math.floor(D.x);break}if(D.y<0||D.y>1)switch(this.wrapT){case 1000:D.y=D.y-Math.floor(D.y);break;case 1001:D.y=D.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(D.y)%2)===1)D.y=Math.ceil(D.y)-D.y;else D.y=D.y-Math.floor(D.y);break}if(this.flipY)D.y=1-D.y;return D}set needsUpdate(D){if(D===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(D){if(D===!0)this.pmremVersion++}}y3.DEFAULT_IMAGE=null;y3.DEFAULT_MAPPING=300;y3.DEFAULT_ANISOTROPY=1;class X3{static{this.prototype.isVector4=!0}constructor(D=0,$=0,Y=0,X=1){this.x=D,this.y=$,this.z=Y,this.w=X}get width(){return this.z}set width(D){this.z=D}get height(){return this.w}set height(D){this.w=D}set(D,$,Y,X){return this.x=D,this.y=$,this.z=Y,this.w=X,this}setScalar(D){return this.x=D,this.y=D,this.z=D,this.w=D,this}setX(D){return this.x=D,this}setY(D){return this.y=D,this}setZ(D){return this.z=D,this}setW(D){return this.w=D,this}setComponent(D,$){switch(D){case 0:this.x=$;break;case 1:this.y=$;break;case 2:this.z=$;break;case 3:this.w=$;break;default:throw Error("THREE.Vector4: index is out of range: "+D)}return this}getComponent(D){switch(D){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+D)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(D){return this.x=D.x,this.y=D.y,this.z=D.z,this.w=D.w!==void 0?D.w:1,this}add(D){return this.x+=D.x,this.y+=D.y,this.z+=D.z,this.w+=D.w,this}addScalar(D){return this.x+=D,this.y+=D,this.z+=D,this.w+=D,this}addVectors(D,$){return this.x=D.x+$.x,this.y=D.y+$.y,this.z=D.z+$.z,this.w=D.w+$.w,this}addScaledVector(D,$){return this.x+=D.x*$,this.y+=D.y*$,this.z+=D.z*$,this.w+=D.w*$,this}sub(D){return this.x-=D.x,this.y-=D.y,this.z-=D.z,this.w-=D.w,this}subScalar(D){return this.x-=D,this.y-=D,this.z-=D,this.w-=D,this}subVectors(D,$){return this.x=D.x-$.x,this.y=D.y-$.y,this.z=D.z-$.z,this.w=D.w-$.w,this}multiply(D){return this.x*=D.x,this.y*=D.y,this.z*=D.z,this.w*=D.w,this}multiplyScalar(D){return this.x*=D,this.y*=D,this.z*=D,this.w*=D,this}applyMatrix4(D){let $=this.x,Y=this.y,X=this.z,N=this.w,K=D.elements;return this.x=K[0]*$+K[4]*Y+K[8]*X+K[12]*N,this.y=K[1]*$+K[5]*Y+K[9]*X+K[13]*N,this.z=K[2]*$+K[6]*Y+K[10]*X+K[14]*N,this.w=K[3]*$+K[7]*Y+K[11]*X+K[15]*N,this}divide(D){return this.x/=D.x,this.y/=D.y,this.z/=D.z,this.w/=D.w,this}divideScalar(D){return this.multiplyScalar(1/D)}setAxisAngleFromQuaternion(D){this.w=2*Math.acos(D.w);let $=Math.sqrt(1-D.w*D.w);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=D.x/$,this.y=D.y/$,this.z=D.z/$;return this}setAxisAngleFromRotationMatrix(D){let $,Y,X,N,K=0.01,M=0.1,J=D.elements,L=J[0],Q=J[4],H=J[8],Z=J[1],W=J[5],F=J[9],B=J[2],O=J[6],U=J[10];if(Math.abs(Q-Z)<0.01&&Math.abs(H-B)<0.01&&Math.abs(F-O)<0.01){if(Math.abs(Q+Z)<0.1&&Math.abs(H+B)<0.1&&Math.abs(F+O)<0.1&&Math.abs(L+W+U-3)<0.1)return this.set(1,0,0,0),this;$=Math.PI;let R=(L+1)/2,q=(W+1)/2,C=(U+1)/2,I=(Q+Z)/4,_=(H+B)/4,G=(F+O)/4;if(R>q&&R>C)if(R<0.01)Y=0,X=0.707106781,N=0.707106781;else Y=Math.sqrt(R),X=I/Y,N=_/Y;else if(q>C)if(q<0.01)Y=0.707106781,X=0,N=0.707106781;else X=Math.sqrt(q),Y=I/X,N=G/X;else if(C<0.01)Y=0.707106781,X=0.707106781,N=0;else N=Math.sqrt(C),Y=_/N,X=G/N;return this.set(Y,X,N,$),this}let E=Math.sqrt((O-F)*(O-F)+(H-B)*(H-B)+(Z-Q)*(Z-Q));if(Math.abs(E)<0.001)E=1;return this.x=(O-F)/E,this.y=(H-B)/E,this.z=(Z-Q)/E,this.w=Math.acos((L+W+U-1)/2),this}setFromMatrixPosition(D){let $=D.elements;return this.x=$[12],this.y=$[13],this.z=$[14],this.w=$[15],this}min(D){return this.x=Math.min(this.x,D.x),this.y=Math.min(this.y,D.y),this.z=Math.min(this.z,D.z),this.w=Math.min(this.w,D.w),this}max(D){return this.x=Math.max(this.x,D.x),this.y=Math.max(this.y,D.y),this.z=Math.max(this.z,D.z),this.w=Math.max(this.w,D.w),this}clamp(D,$){return this.x=s7(this.x,D.x,$.x),this.y=s7(this.y,D.y,$.y),this.z=s7(this.z,D.z,$.z),this.w=s7(this.w,D.w,$.w),this}clampScalar(D,$){return this.x=s7(this.x,D,$),this.y=s7(this.y,D,$),this.z=s7(this.z,D,$),this.w=s7(this.w,D,$),this}clampLength(D,$){let Y=this.length();return this.divideScalar(Y||1).multiplyScalar(s7(Y,D,$))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(D){return this.x*D.x+this.y*D.y+this.z*D.z+this.w*D.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(D){return this.normalize().multiplyScalar(D)}lerp(D,$){return this.x+=(D.x-this.x)*$,this.y+=(D.y-this.y)*$,this.z+=(D.z-this.z)*$,this.w+=(D.w-this.w)*$,this}lerpVectors(D,$,Y){return this.x=D.x+($.x-D.x)*Y,this.y=D.y+($.y-D.y)*Y,this.z=D.z+($.z-D.z)*Y,this.w=D.w+($.w-D.w)*Y,this}equals(D){return D.x===this.x&&D.y===this.y&&D.z===this.z&&D.w===this.w}fromArray(D,$=0){return this.x=D[$],this.y=D[$+1],this.z=D[$+2],this.w=D[$+3],this}toArray(D=[],$=0){return D[$]=this.x,D[$+1]=this.y,D[$+2]=this.z,D[$+3]=this.w,D}fromBufferAttribute(D,$){return this.x=D.getX($),this.y=D.getY($),this.z=D.getZ($),this.w=D.getW($),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _Y extends c5{constructor(D=1,$=1,Y={}){super();Y=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},Y),this.isRenderTarget=!0,this.width=D,this.height=$,this.depth=Y.depth,this.scissor=new X3(0,0,D,$),this.scissorTest=!1,this.viewport=new X3(0,0,D,$),this.textures=[];let X=Y.count;for(let N=0;N<X;N++)this.textures[N]=new y3({width:D,height:$,depth:Y.depth}),this.textures[N].isRenderTargetTexture=!0,this.textures[N].renderTarget=this;this._setTextureOptions(Y),this.depthBuffer=Y.depthBuffer,this.stencilBuffer=Y.stencilBuffer,this.resolveColorBuffer=Y.resolveColorBuffer,this.resolveDepthBuffer=Y.resolveDepthBuffer,this.resolveStencilBuffer=Y.resolveStencilBuffer,this.storeMultisampledColorBuffer=Y.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=Y.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=Y.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=Y.depthTexture,this.samples=Y.samples,this.multiview=Y.multiview,this.useArrayDepthTexture=Y.useArrayDepthTexture}_setTextureOptions(D={}){let $={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(D.mapping!==void 0)$.mapping=D.mapping;if(D.wrapS!==void 0)$.wrapS=D.wrapS;if(D.wrapT!==void 0)$.wrapT=D.wrapT;if(D.wrapR!==void 0)$.wrapR=D.wrapR;if(D.magFilter!==void 0)$.magFilter=D.magFilter;if(D.minFilter!==void 0)$.minFilter=D.minFilter;if(D.format!==void 0)$.format=D.format;if(D.type!==void 0)$.type=D.type;if(D.anisotropy!==void 0)$.anisotropy=D.anisotropy;if(D.colorSpace!==void 0)$.colorSpace=D.colorSpace;if(D.flipY!==void 0)$.flipY=D.flipY;if(D.generateMipmaps!==void 0)$.generateMipmaps=D.generateMipmaps;if(D.mipmapsAutoUpdate!==void 0)$.mipmapsAutoUpdate=D.mipmapsAutoUpdate;if(D.internalFormat!==void 0)$.internalFormat=D.internalFormat;for(let Y=0;Y<this.textures.length;Y++)this.textures[Y].setValues($)}get texture(){return this.textures[0]}set texture(D){this.textures[0]=D}set depthTexture(D){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(D!==null&&D.renderTarget===null)D.renderTarget=this;this._depthTexture=D}get depthTexture(){return this._depthTexture}setSize(D,$,Y=1){if(this.width!==D||this.height!==$||this.depth!==Y){this.width=D,this.height=$,this.depth=Y;for(let X=0,N=this.textures.length;X<N;X++)if(this.textures[X].image.width=D,this.textures[X].image.height=$,this.textures[X].image.depth=Y,this.textures[X].isData3DTexture!==!0)this.textures[X].isArrayTexture=this.textures[X].image.depth>1;this.dispose()}this.viewport.set(0,0,D,$),this.scissor.set(0,0,D,$)}clone(){return new this.constructor().copy(this)}copy(D){this.width=D.width,this.height=D.height,this.depth=D.depth,this.scissor.copy(D.scissor),this.scissorTest=D.scissorTest,this.viewport.copy(D.viewport),this.textures.length=0;for(let $=0,Y=D.textures.length;$<Y;$++){this.textures[$]=D.textures[$].clone(),this.textures[$].isRenderTargetTexture=!0,this.textures[$].renderTarget=this;let X=Object.assign({},D.textures[$].image);this.textures[$].source=new s0(X)}if(this.depthBuffer=D.depthBuffer,this.stencilBuffer=D.stencilBuffer,this.resolveColorBuffer=D.resolveColorBuffer,this.resolveDepthBuffer=D.resolveDepthBuffer,this.resolveStencilBuffer=D.resolveStencilBuffer,this.storeMultisampledColorBuffer=D.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=D.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=D.storeMultisampledStencilBuffer,D.depthTexture!==null)if(D.depthTexture.renderTarget===D){let $=D.depthTexture.clone();$.renderTarget=null,this.depthTexture=$}else this.depthTexture=D.depthTexture;else this.depthTexture=null;return this.samples=D.samples,this.multiview=D.multiview,this.useArrayDepthTexture=D.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class B3 extends _Y{constructor(D=1,$=1,Y={}){super(D,$,Y);this.isWebGLRenderTarget=!0}}class Y4 extends y3{constructor(D=null,$=1,Y=1,X=1){super(null);this.isDataArrayTexture=!0,this.image={data:D,width:$,height:Y,depth:X},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(D){return super.copy(D),this.wrapR=D.wrapR,this}addLayerUpdate(D){this.layerUpdates.add(D)}clearLayerUpdates(){this.layerUpdates.clear()}}class PY extends y3{constructor(D=null,$=1,Y=1,X=1){super(null);this.isData3DTexture=!0,this.image={data:D,width:$,height:Y,depth:X},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(D){return super.copy(D),this.wrapR=D.wrapR,this}}class A7{static{this.prototype.isMatrix4=!0}constructor(D,$,Y,X,N,K,M,J,L,Q,H,Z,W,F,B,O){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],D!==void 0)this.set(D,$,Y,X,N,K,M,J,L,Q,H,Z,W,F,B,O)}set(D,$,Y,X,N,K,M,J,L,Q,H,Z,W,F,B,O){let U=this.elements;return U[0]=D,U[4]=$,U[8]=Y,U[12]=X,U[1]=N,U[5]=K,U[9]=M,U[13]=J,U[2]=L,U[6]=Q,U[10]=H,U[14]=Z,U[3]=W,U[7]=F,U[11]=B,U[15]=O,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new A7().fromArray(this.elements)}copy(D){let $=this.elements,Y=D.elements;return $[0]=Y[0],$[1]=Y[1],$[2]=Y[2],$[3]=Y[3],$[4]=Y[4],$[5]=Y[5],$[6]=Y[6],$[7]=Y[7],$[8]=Y[8],$[9]=Y[9],$[10]=Y[10],$[11]=Y[11],$[12]=Y[12],$[13]=Y[13],$[14]=Y[14],$[15]=Y[15],this}copyPosition(D){let $=this.elements,Y=D.elements;return $[12]=Y[12],$[13]=Y[13],$[14]=Y[14],this}setFromMatrix3(D){let $=D.elements;return this.set($[0],$[3],$[6],0,$[1],$[4],$[7],0,$[2],$[5],$[8],0,0,0,0,1),this}extractBasis(D,$,Y){if(this.determinantAffine()===0)return D.set(1,0,0),$.set(0,1,0),Y.set(0,0,1),this;return D.setFromMatrixColumn(this,0),$.setFromMatrixColumn(this,1),Y.setFromMatrixColumn(this,2),this}makeBasis(D,$,Y){return this.set(D.x,$.x,Y.x,0,D.y,$.y,Y.y,0,D.z,$.z,Y.z,0,0,0,0,1),this}extractRotation(D){if(D.determinantAffine()===0)return this.identity();let $=this.elements,Y=D.elements,X=1/D0.setFromMatrixColumn(D,0).length(),N=1/D0.setFromMatrixColumn(D,1).length(),K=1/D0.setFromMatrixColumn(D,2).length();return $[0]=Y[0]*X,$[1]=Y[1]*X,$[2]=Y[2]*X,$[3]=0,$[4]=Y[4]*N,$[5]=Y[5]*N,$[6]=Y[6]*N,$[7]=0,$[8]=Y[8]*K,$[9]=Y[9]*K,$[10]=Y[10]*K,$[11]=0,$[12]=0,$[13]=0,$[14]=0,$[15]=1,this}makeRotationFromEuler(D){let $=this.elements,Y=D.x,X=D.y,N=D.z,K=Math.cos(Y),M=Math.sin(Y),J=Math.cos(X),L=Math.sin(X),Q=Math.cos(N),H=Math.sin(N);if(D.order==="XYZ"){let Z=K*Q,W=K*H,F=M*Q,B=M*H;$[0]=J*Q,$[4]=-J*H,$[8]=L,$[1]=W+F*L,$[5]=Z-B*L,$[9]=-M*J,$[2]=B-Z*L,$[6]=F+W*L,$[10]=K*J}else if(D.order==="YXZ"){let Z=J*Q,W=J*H,F=L*Q,B=L*H;$[0]=Z+B*M,$[4]=F*M-W,$[8]=K*L,$[1]=K*H,$[5]=K*Q,$[9]=-M,$[2]=W*M-F,$[6]=B+Z*M,$[10]=K*J}else if(D.order==="ZXY"){let Z=J*Q,W=J*H,F=L*Q,B=L*H;$[0]=Z-B*M,$[4]=-K*H,$[8]=F+W*M,$[1]=W+F*M,$[5]=K*Q,$[9]=B-Z*M,$[2]=-K*L,$[6]=M,$[10]=K*J}else if(D.order==="ZYX"){let Z=K*Q,W=K*H,F=M*Q,B=M*H;$[0]=J*Q,$[4]=F*L-W,$[8]=Z*L+B,$[1]=J*H,$[5]=B*L+Z,$[9]=W*L-F,$[2]=-L,$[6]=M*J,$[10]=K*J}else if(D.order==="YZX"){let Z=K*J,W=K*L,F=M*J,B=M*L;$[0]=J*Q,$[4]=B-Z*H,$[8]=F*H+W,$[1]=H,$[5]=K*Q,$[9]=-M*Q,$[2]=-L*Q,$[6]=W*H+F,$[10]=Z-B*H}else if(D.order==="XZY"){let Z=K*J,W=K*L,F=M*J,B=M*L;$[0]=J*Q,$[4]=-H,$[8]=L*Q,$[1]=Z*H+B,$[5]=K*Q,$[9]=W*H-F,$[2]=F*H-W,$[6]=M*Q,$[10]=B*H+Z}return $[3]=0,$[7]=0,$[11]=0,$[12]=0,$[13]=0,$[14]=0,$[15]=1,this}makeRotationFromQuaternion(D){return this.compose(rK,D,tK)}lookAt(D,$,Y){let X=this.elements;if(N5.subVectors(D,$),N5.lengthSq()===0)N5.z=1;if(N5.normalize(),$2.crossVectors(Y,N5),$2.lengthSq()===0){if(Math.abs(Y.z)===1)N5.x+=0.0001;else N5.z+=0.0001;N5.normalize(),$2.crossVectors(Y,N5)}return $2.normalize(),PD.crossVectors(N5,$2),X[0]=$2.x,X[4]=PD.x,X[8]=N5.x,X[1]=$2.y,X[5]=PD.y,X[9]=N5.y,X[2]=$2.z,X[6]=PD.z,X[10]=N5.z,this}multiply(D){return this.multiplyMatrices(this,D)}premultiply(D){return this.multiplyMatrices(D,this)}multiplyMatrices(D,$){let Y=D.elements,X=$.elements,N=this.elements,K=Y[0],M=Y[4],J=Y[8],L=Y[12],Q=Y[1],H=Y[5],Z=Y[9],W=Y[13],F=Y[2],B=Y[6],O=Y[10],U=Y[14],E=Y[3],R=Y[7],q=Y[11],C=Y[15],I=X[0],_=X[4],G=X[8],P=X[12],S=X[1],z=X[5],A=X[9],w=X[13],V=X[2],T=X[6],y=X[10],k=X[14],v=X[3],l=X[7],b=X[11],p=X[15];return N[0]=K*I+M*S+J*V+L*v,N[4]=K*_+M*z+J*T+L*l,N[8]=K*G+M*A+J*y+L*b,N[12]=K*P+M*w+J*k+L*p,N[1]=Q*I+H*S+Z*V+W*v,N[5]=Q*_+H*z+Z*T+W*l,N[9]=Q*G+H*A+Z*y+W*b,N[13]=Q*P+H*w+Z*k+W*p,N[2]=F*I+B*S+O*V+U*v,N[6]=F*_+B*z+O*T+U*l,N[10]=F*G+B*A+O*y+U*b,N[14]=F*P+B*w+O*k+U*p,N[3]=E*I+R*S+q*V+C*v,N[7]=E*_+R*z+q*T+C*l,N[11]=E*G+R*A+q*y+C*b,N[15]=E*P+R*w+q*k+C*p,this}multiplyScalar(D){let $=this.elements;return $[0]*=D,$[4]*=D,$[8]*=D,$[12]*=D,$[1]*=D,$[5]*=D,$[9]*=D,$[13]*=D,$[2]*=D,$[6]*=D,$[10]*=D,$[14]*=D,$[3]*=D,$[7]*=D,$[11]*=D,$[15]*=D,this}determinant(){let D=this.elements,$=D[0],Y=D[4],X=D[8],N=D[12],K=D[1],M=D[5],J=D[9],L=D[13],Q=D[2],H=D[6],Z=D[10],W=D[14],F=D[3],B=D[7],O=D[11],U=D[15],E=J*W-L*Z,R=M*W-L*H,q=M*Z-J*H,C=K*W-L*Q,I=K*Z-J*Q,_=K*H-M*Q;return $*(B*E-O*R+U*q)-Y*(F*E-O*C+U*I)+X*(F*R-B*C+U*_)-N*(F*q-B*I+O*_)}determinantAffine(){let D=this.elements,$=D[0],Y=D[4],X=D[8],N=D[1],K=D[5],M=D[9],J=D[2],L=D[6],Q=D[10];return $*(K*Q-M*L)-Y*(N*Q-M*J)+X*(N*L-K*J)}transpose(){let D=this.elements,$;return $=D[1],D[1]=D[4],D[4]=$,$=D[2],D[2]=D[8],D[8]=$,$=D[6],D[6]=D[9],D[9]=$,$=D[3],D[3]=D[12],D[12]=$,$=D[7],D[7]=D[13],D[13]=$,$=D[11],D[11]=D[14],D[14]=$,this}setPosition(D,$,Y){let X=this.elements;if(D.isVector3)X[12]=D.x,X[13]=D.y,X[14]=D.z;else X[12]=D,X[13]=$,X[14]=Y;return this}invert(){let D=this.elements,$=D[0],Y=D[1],X=D[2],N=D[3],K=D[4],M=D[5],J=D[6],L=D[7],Q=D[8],H=D[9],Z=D[10],W=D[11],F=D[12],B=D[13],O=D[14],U=D[15],E=$*M-Y*K,R=$*J-X*K,q=$*L-N*K,C=Y*J-X*M,I=Y*L-N*M,_=X*L-N*J,G=Q*B-H*F,P=Q*O-Z*F,S=Q*U-W*F,z=H*O-Z*B,A=H*U-W*B,w=Z*U-W*O,V=E*w-R*A+q*z+C*S-I*P+_*G;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/V;return D[0]=(M*w-J*A+L*z)*T,D[1]=(X*A-Y*w-N*z)*T,D[2]=(B*_-O*I+U*C)*T,D[3]=(Z*I-H*_-W*C)*T,D[4]=(J*S-K*w-L*P)*T,D[5]=($*w-X*S+N*P)*T,D[6]=(O*q-F*_-U*R)*T,D[7]=(Q*_-Z*q+W*R)*T,D[8]=(K*A-M*S+L*G)*T,D[9]=(Y*S-$*A-N*G)*T,D[10]=(F*I-B*q+U*E)*T,D[11]=(H*q-Q*I-W*E)*T,D[12]=(M*P-K*z-J*G)*T,D[13]=($*z-Y*P+X*G)*T,D[14]=(B*R-F*C-O*E)*T,D[15]=(Q*C-H*R+Z*E)*T,this}scale(D){let $=this.elements,Y=D.x,X=D.y,N=D.z;return $[0]*=Y,$[4]*=X,$[8]*=N,$[1]*=Y,$[5]*=X,$[9]*=N,$[2]*=Y,$[6]*=X,$[10]*=N,$[3]*=Y,$[7]*=X,$[11]*=N,this}getMaxScaleOnAxis(){let D=this.elements,$=D[0]*D[0]+D[1]*D[1]+D[2]*D[2],Y=D[4]*D[4]+D[5]*D[5]+D[6]*D[6],X=D[8]*D[8]+D[9]*D[9]+D[10]*D[10];return Math.sqrt(Math.max($,Y,X))}makeTranslation(D,$,Y){if(D.isVector3)this.set(1,0,0,D.x,0,1,0,D.y,0,0,1,D.z,0,0,0,1);else this.set(1,0,0,D,0,1,0,$,0,0,1,Y,0,0,0,1);return this}makeRotationX(D){let $=Math.cos(D),Y=Math.sin(D);return this.set(1,0,0,0,0,$,-Y,0,0,Y,$,0,0,0,0,1),this}makeRotationY(D){let $=Math.cos(D),Y=Math.sin(D);return this.set($,0,Y,0,0,1,0,0,-Y,0,$,0,0,0,0,1),this}makeRotationZ(D){let $=Math.cos(D),Y=Math.sin(D);return this.set($,-Y,0,0,Y,$,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(D,$){let Y=Math.cos($),X=Math.sin($),N=1-Y,K=D.x,M=D.y,J=D.z,L=N*K,Q=N*M;return this.set(L*K+Y,L*M-X*J,L*J+X*M,0,L*M+X*J,Q*M+Y,Q*J-X*K,0,L*J-X*M,Q*J+X*K,N*J*J+Y,0,0,0,0,1),this}makeScale(D,$,Y){return this.set(D,0,0,0,0,$,0,0,0,0,Y,0,0,0,0,1),this}makeShear(D,$,Y,X,N,K){return this.set(1,Y,N,0,D,1,K,0,$,X,1,0,0,0,0,1),this}compose(D,$,Y){let X=this.elements,N=$._x,K=$._y,M=$._z,J=$._w,L=N+N,Q=K+K,H=M+M,Z=N*L,W=N*Q,F=N*H,B=K*Q,O=K*H,U=M*H,E=J*L,R=J*Q,q=J*H,C=Y.x,I=Y.y,_=Y.z;return X[0]=(1-(B+U))*C,X[1]=(W+q)*C,X[2]=(F-R)*C,X[3]=0,X[4]=(W-q)*I,X[5]=(1-(Z+U))*I,X[6]=(O+E)*I,X[7]=0,X[8]=(F+R)*_,X[9]=(O-E)*_,X[10]=(1-(Z+B))*_,X[11]=0,X[12]=D.x,X[13]=D.y,X[14]=D.z,X[15]=1,this}decompose(D,$,Y){let X=this.elements;D.x=X[12],D.y=X[13],D.z=X[14];let N=this.determinantAffine();if(N===0)return Y.set(1,1,1),$.identity(),this;let K=D0.set(X[0],X[1],X[2]).length(),M=D0.set(X[4],X[5],X[6]).length(),J=D0.set(X[8],X[9],X[10]).length();if(N<0)K=-K;C5.copy(this);let L=1/K,Q=1/M,H=1/J;return C5.elements[0]*=L,C5.elements[1]*=L,C5.elements[2]*=L,C5.elements[4]*=Q,C5.elements[5]*=Q,C5.elements[6]*=Q,C5.elements[8]*=H,C5.elements[9]*=H,C5.elements[10]*=H,$.setFromRotationMatrix(C5),Y.x=K,Y.y=M,Y.z=J,this}makePerspective(D,$,Y,X,N,K,M=2000,J=!1){let L=this.elements,Q=2*N/($-D),H=2*N/(Y-X),Z=($+D)/($-D),W=(Y+X)/(Y-X),F,B;if(J)F=N/(K-N),B=K*N/(K-N);else if(M===2000)F=-(K+N)/(K-N),B=-2*K*N/(K-N);else if(M===2001)F=-K/(K-N),B=-K*N/(K-N);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+M);return L[0]=Q,L[4]=0,L[8]=Z,L[12]=0,L[1]=0,L[5]=H,L[9]=W,L[13]=0,L[2]=0,L[6]=0,L[10]=F,L[14]=B,L[3]=0,L[7]=0,L[11]=-1,L[15]=0,this}makeOrthographic(D,$,Y,X,N,K,M=2000,J=!1){let L=this.elements,Q=2/($-D),H=2/(Y-X),Z=-($+D)/($-D),W=-(Y+X)/(Y-X),F,B;if(J)F=1/(K-N),B=K/(K-N);else if(M===2000)F=-2/(K-N),B=-(K+N)/(K-N);else if(M===2001)F=-1/(K-N),B=-N/(K-N);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+M);return L[0]=Q,L[4]=0,L[8]=0,L[12]=Z,L[1]=0,L[5]=H,L[9]=0,L[13]=W,L[2]=0,L[6]=0,L[10]=F,L[14]=B,L[3]=0,L[7]=0,L[11]=0,L[15]=1,this}equals(D){let $=this.elements,Y=D.elements;for(let X=0;X<16;X++)if($[X]!==Y[X])return!1;return!0}fromArray(D,$=0){for(let Y=0;Y<16;Y++)this.elements[Y]=D[Y+$];return this}toArray(D=[],$=0){let Y=this.elements;return D[$]=Y[0],D[$+1]=Y[1],D[$+2]=Y[2],D[$+3]=Y[3],D[$+4]=Y[4],D[$+5]=Y[5],D[$+6]=Y[6],D[$+7]=Y[7],D[$+8]=Y[8],D[$+9]=Y[9],D[$+10]=Y[10],D[$+11]=Y[11],D[$+12]=Y[12],D[$+13]=Y[13],D[$+14]=Y[14],D[$+15]=Y[15],D}}var D0=new n,C5=new A7,rK=new n(0,0,0),tK=new n(1,1,1),$2=new n,PD=new n,N5=new n,hX=new A7,xX=new N3;class O5{constructor(D=0,$=0,Y=0,X=O5.DEFAULT_ORDER){this.isEuler=!0,this._x=D,this._y=$,this._z=Y,this._order=X}get x(){return this._x}set x(D){this._x=D,this._onChangeCallback()}get y(){return this._y}set y(D){this._y=D,this._onChangeCallback()}get z(){return this._z}set z(D){this._z=D,this._onChangeCallback()}get order(){return this._order}set order(D){this._order=D,this._onChangeCallback()}set(D,$,Y,X=this._order){return this._x=D,this._y=$,this._z=Y,this._order=X,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(D){return this._x=D._x,this._y=D._y,this._z=D._z,this._order=D._order,this._onChangeCallback(),this}setFromRotationMatrix(D,$=this._order,Y=!0){let X=D.elements,N=X[0],K=X[4],M=X[8],J=X[1],L=X[5],Q=X[9],H=X[2],Z=X[6],W=X[10];switch($){case"XYZ":if(this._y=Math.asin(s7(M,-1,1)),Math.abs(M)<0.9999999)this._x=Math.atan2(-Q,W),this._z=Math.atan2(-K,N);else this._x=Math.atan2(Z,L),this._z=0;break;case"YXZ":if(this._x=Math.asin(-s7(Q,-1,1)),Math.abs(Q)<0.9999999)this._y=Math.atan2(M,W),this._z=Math.atan2(J,L);else this._y=Math.atan2(-H,N),this._z=0;break;case"ZXY":if(this._x=Math.asin(s7(Z,-1,1)),Math.abs(Z)<0.9999999)this._y=Math.atan2(-H,W),this._z=Math.atan2(-K,L);else this._y=0,this._z=Math.atan2(J,N);break;case"ZYX":if(this._y=Math.asin(-s7(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(Z,W),this._z=Math.atan2(J,N);else this._x=0,this._z=Math.atan2(-K,L);break;case"YZX":if(this._z=Math.asin(s7(J,-1,1)),Math.abs(J)<0.9999999)this._x=Math.atan2(-Q,L),this._y=Math.atan2(-H,N);else this._x=0,this._y=Math.atan2(M,W);break;case"XZY":if(this._z=Math.asin(-s7(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(Z,L),this._y=Math.atan2(M,N);else this._x=Math.atan2(-Q,W),this._y=0;break;default:P7("Euler: .setFromRotationMatrix() encountered an unknown order: "+$)}if(this._order=$,Y===!0)this._onChangeCallback();return this}setFromQuaternion(D,$,Y){return hX.makeRotationFromQuaternion(D),this.setFromRotationMatrix(hX,$,Y)}setFromVector3(D,$=this._order){return this.set(D.x,D.y,D.z,$)}reorder(D){return xX.setFromEuler(this),this.setFromQuaternion(xX,D)}equals(D){return D._x===this._x&&D._y===this._y&&D._z===this._z&&D._order===this._order}fromArray(D){if(this._x=D[0],this._y=D[1],this._z=D[2],D[3]!==void 0)this._order=D[3];return this._onChangeCallback(),this}toArray(D=[],$=0){return D[$]=this._x,D[$+1]=this._y,D[$+2]=this._z,D[$+3]=this._order,D}_onChange(D){return this._onChangeCallback=D,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}O5.DEFAULT_ORDER="XYZ";class X4{constructor(){this.mask=1}set(D){this.mask=(1<<D|0)>>>0}enable(D){this.mask|=1<<D|0}enableAll(){this.mask=-1}toggle(D){this.mask^=1<<D|0}disable(D){this.mask&=~(1<<D|0)}disableAll(){this.mask=0}test(D){return(this.mask&D.mask)!==0}isEnabled(D){return(this.mask&(1<<D|0))!==0}}var eK=0,gX=new n,$0=new N3,y5=new A7,AD=new n,v0=new n,D9=new n,$9=new N3,uX=new n(1,0,0),mX=new n(0,1,0),pX=new n(0,0,1),lX={type:"added"},Y9={type:"removed"},Y0={type:"childadded",child:null},X$={type:"childremoved",child:null};class P3 extends c5{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:eK++}),this.uuid=Z2(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=P3.DEFAULT_UP.clone();let D=new n,$=new O5,Y=new N3,X=new n(1,1,1);function N(){Y.setFromEuler($,!1)}function K(){$.setFromQuaternion(Y,void 0,!1)}$._onChange(N),Y._onChange(K),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:D},rotation:{configurable:!0,enumerable:!0,value:$},quaternion:{configurable:!0,enumerable:!0,value:Y},scale:{configurable:!0,enumerable:!0,value:X},modelViewMatrix:{value:new A7},normalMatrix:{value:new y7}}),this.matrix=new A7,this.matrixWorld=new A7,this.matrixAutoUpdate=P3.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=P3.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new X4,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(D){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(D),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(D){return this.quaternion.premultiply(D),this}setRotationFromAxisAngle(D,$){this.quaternion.setFromAxisAngle(D,$)}setRotationFromEuler(D){this.quaternion.setFromEuler(D,!0)}setRotationFromMatrix(D){this.quaternion.setFromRotationMatrix(D)}setRotationFromQuaternion(D){this.quaternion.copy(D)}rotateOnAxis(D,$){return $0.setFromAxisAngle(D,$),this.quaternion.multiply($0),this}rotateOnWorldAxis(D,$){return $0.setFromAxisAngle(D,$),this.quaternion.premultiply($0),this}rotateX(D){return this.rotateOnAxis(uX,D)}rotateY(D){return this.rotateOnAxis(mX,D)}rotateZ(D){return this.rotateOnAxis(pX,D)}translateOnAxis(D,$){return gX.copy(D).applyQuaternion(this.quaternion),this.position.add(gX.multiplyScalar($)),this}translateX(D){return this.translateOnAxis(uX,D)}translateY(D){return this.translateOnAxis(mX,D)}translateZ(D){return this.translateOnAxis(pX,D)}localToWorld(D){return this.updateWorldMatrix(!0,!1),D.applyMatrix4(this.matrixWorld)}worldToLocal(D){return this.updateWorldMatrix(!0,!1),D.applyMatrix4(y5.copy(this.matrixWorld).invert())}lookAt(D,$,Y){if(D.isVector3)AD.copy(D);else AD.set(D,$,Y);let X=this.parent;if(this.updateWorldMatrix(!0,!1),v0.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)y5.lookAt(v0,AD,this.up);else y5.lookAt(AD,v0,this.up);if(this.quaternion.setFromRotationMatrix(y5),X)y5.extractRotation(X.matrixWorld),$0.setFromRotationMatrix(y5),this.quaternion.premultiply($0.invert())}add(D){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.add(arguments[$]);return this}if(D===this)return z7("Object3D.add: object can't be added as a child of itself.",D),this;if(D&&D.isObject3D)D.removeFromParent(),D.parent=this,this.children.push(D),D.dispatchEvent(lX),Y0.child=D,this.dispatchEvent(Y0),Y0.child=null;else z7("Object3D.add: object not an instance of THREE.Object3D.",D);return this}remove(D){if(arguments.length>1){for(let Y=0;Y<arguments.length;Y++)this.remove(arguments[Y]);return this}let $=this.children.indexOf(D);if($!==-1)D.parent=null,this.children.splice($,1),D.dispatchEvent(Y9),X$.child=D,this.dispatchEvent(X$),X$.child=null;return this}removeFromParent(){let D=this.parent;if(D!==null)D.remove(this);return this}clear(){return this.remove(...this.children)}attach(D){if(this.updateWorldMatrix(!0,!1),y5.copy(this.matrixWorld).invert(),D.parent!==null)D.parent.updateWorldMatrix(!0,!1),y5.multiply(D.parent.matrixWorld);return D.applyMatrix4(y5),D.removeFromParent(),D.parent=this,this.children.push(D),D.updateWorldMatrix(!1,!0),D.dispatchEvent(lX),Y0.child=D,this.dispatchEvent(Y0),Y0.child=null,this}getObjectById(D){return this.getObjectByProperty("id",D)}getObjectByName(D){return this.getObjectByProperty("name",D)}getObjectByProperty(D,$){if(this[D]===$)return this;for(let Y=0,X=this.children.length;Y<X;Y++){let K=this.children[Y].getObjectByProperty(D,$);if(K!==void 0)return K}return}getObjectsByProperty(D,$,Y=[]){if(this[D]===$)Y.push(this);let X=this.children;for(let N=0,K=X.length;N<K;N++)X[N].getObjectsByProperty(D,$,Y);return Y}getWorldPosition(D){return this.updateWorldMatrix(!0,!1),D.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(D){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(v0,D,D9),D}getWorldScale(D){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(v0,$9,D),D}getWorldDirection(D){this.updateWorldMatrix(!0,!1);let $=this.matrixWorld.elements;return D.set($[8],$[9],$[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(D){D(this);let $=this.children;for(let Y=0,X=$.length;Y<X;Y++)$[Y].traverse(D)}traverseVisible(D){if(this.visible===!1)return;D(this);let $=this.children;for(let Y=0,X=$.length;Y<X;Y++)$[Y].traverseVisible(D)}traverseAncestors(D){let $=this.parent;if($!==null)D($),$.traverseAncestors(D)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let D=this.pivot;if(D!==null){let{x:$,y:Y,z:X}=D,N=this.matrix.elements;N[12]+=$-N[0]*$-N[4]*Y-N[8]*X,N[13]+=Y-N[1]*$-N[5]*Y-N[9]*X,N[14]+=X-N[2]*$-N[6]*Y-N[10]*X}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(D){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||D){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,D=!0}let $=this.children;for(let Y=0,X=$.length;Y<X;Y++)$[Y].updateMatrixWorld(D)}updateWorldMatrix(D,$,Y=!1){let X=this.parent;if(D===!0&&X!==null)X.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||Y){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,Y=!0}if($===!0){let N=this.children;for(let K=0,M=N.length;K<M;K++)N[K].updateWorldMatrix(!1,!0,Y)}}toJSON(D){let $=D===void 0||typeof D==="string",Y={};if($)D={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Y.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let X={};if(X.uuid=this.uuid,X.type=this.type,X.name=this.name,X.castShadow=this.castShadow,X.receiveShadow=this.receiveShadow,X.visible=this.visible,X.frustumCulled=this.frustumCulled,X.renderOrder=this.renderOrder,X.static=this.static,X.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)X.userData=this.userData;if(X.layers=this.layers.mask,X.matrix=this.matrix.toArray(),X.up=this.up.toArray(),this.pivot!==null)X.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)X.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)X.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(X.type="InstancedMesh",X.count=this.count,X.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)X.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(X.type="BatchedMesh",X.perObjectFrustumCulled=this.perObjectFrustumCulled,X.sortObjects=this.sortObjects,X.drawRanges=this._drawRanges,X.reservedRanges=this._reservedRanges,X.geometryInfo=this._geometryInfo.map((M)=>({...M,boundingBox:M.boundingBox?M.boundingBox.toJSON():void 0,boundingSphere:M.boundingSphere?M.boundingSphere.toJSON():void 0})),X.instanceInfo=this._instanceInfo.map((M)=>({...M})),X.availableInstanceIds=this._availableInstanceIds.slice(),X.availableGeometryIds=this._availableGeometryIds.slice(),X.nextIndexStart=this._nextIndexStart,X.nextVertexStart=this._nextVertexStart,X.geometryCount=this._geometryCount,X.maxInstanceCount=this._maxInstanceCount,X.maxVertexCount=this._maxVertexCount,X.maxIndexCount=this._maxIndexCount,X.geometryInitialized=this._geometryInitialized,X.matricesTexture=this._matricesTexture.toJSON(D),X.indirectTexture=this._indirectTexture.toJSON(D),this._colorsTexture!==null)X.colorsTexture=this._colorsTexture.toJSON(D);if(this.boundingSphere!==null)X.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)X.boundingBox=this.boundingBox.toJSON()}function N(M,J){if(M[J.uuid]===void 0)M[J.uuid]=J.toJSON(D);return J.uuid}if(this.isScene){if(this.background){if(this.background.isColor)X.background=this.background.toJSON();else if(this.background.isTexture)X.background=this.background.toJSON(D).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)X.environment=this.environment.toJSON(D).uuid}else if(this.isMesh||this.isLine||this.isPoints){X.geometry=N(D.geometries,this.geometry);let M=this.geometry.parameters;if(M!==void 0&&M.shapes!==void 0){let J=M.shapes;if(Array.isArray(J))for(let L=0,Q=J.length;L<Q;L++){let H=J[L];N(D.shapes,H)}else N(D.shapes,J)}}if(this.isSkinnedMesh){if(X.bindMode=this.bindMode,X.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)N(D.skeletons,this.skeleton),X.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let M=[];for(let J=0,L=this.material.length;J<L;J++)M.push(N(D.materials,this.material[J]));X.material=M}else X.material=N(D.materials,this.material);if(this.children.length>0){X.children=[];for(let M=0;M<this.children.length;M++)X.children.push(this.children[M].toJSON(D).object)}if(this.animations.length>0){X.animations=[];for(let M=0;M<this.animations.length;M++){let J=this.animations[M];X.animations.push(N(D.animations,J))}}if($){let M=K(D.geometries),J=K(D.materials),L=K(D.textures),Q=K(D.images),H=K(D.shapes),Z=K(D.skeletons),W=K(D.animations),F=K(D.nodes);if(M.length>0)Y.geometries=M;if(J.length>0)Y.materials=J;if(L.length>0)Y.textures=L;if(Q.length>0)Y.images=Q;if(H.length>0)Y.shapes=H;if(Z.length>0)Y.skeletons=Z;if(W.length>0)Y.animations=W;if(F.length>0)Y.nodes=F}return Y.object=X,Y;function K(M){let J=[];for(let L in M){let Q=M[L];delete Q.metadata,J.push(Q)}return J}}clone(D){return new this.constructor().copy(this,D)}copy(D,$=!0){if(this.name=D.name,this.up.copy(D.up),this.position.copy(D.position),this.rotation.order=D.rotation.order,this.quaternion.copy(D.quaternion),this.scale.copy(D.scale),this.pivot=D.pivot!==null?D.pivot.clone():null,this.matrix.copy(D.matrix),this.matrixWorld.copy(D.matrixWorld),this.matrixAutoUpdate=D.matrixAutoUpdate,this.matrixWorldAutoUpdate=D.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=D.matrixWorldNeedsUpdate,this.layers.mask=D.layers.mask,this.visible=D.visible,this.castShadow=D.castShadow,this.receiveShadow=D.receiveShadow,this.frustumCulled=D.frustumCulled,this.renderOrder=D.renderOrder,this.static=D.static,this.animations=D.animations.slice(),this.userData=JSON.parse(JSON.stringify(D.userData)),$===!0)for(let Y=0;Y<D.children.length;Y++){let X=D.children[Y];this.add(X.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}P3.DEFAULT_UP=new n(0,1,0);P3.DEFAULT_MATRIX_AUTO_UPDATE=!0;P3.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class M2 extends P3{constructor(){super();this.isGroup=!0,this.type="Group"}}var X9={type:"move"};class a0{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new M2,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new M2,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new n,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new n;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new M2,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new n,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new n,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(D){if(this._targetRay!==null)this._targetRay.dispatchEvent(D);if(this._grip!==null)this._grip.dispatchEvent(D);if(this._hand!==null)this._hand.dispatchEvent(D);return this}connect(D){if(D&&D.hand){let $=this._hand;if($)for(let Y of D.hand.values())this._getHandJoint($,Y)}return this.dispatchEvent({type:"connected",data:D}),this}disconnect(D){if(this.dispatchEvent({type:"disconnected",data:D}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(D,$,Y){let X=null,N=null,K=null,M=this._targetRay,J=this._grip,L=this._hand;if(D&&$.session.visibilityState!=="visible-blurred"){if(L&&D.hand){K=!0;for(let B of D.hand.values()){let O=$.getJointPose(B,Y),U=this._getHandJoint(L,B);if(O!==null)U.matrix.fromArray(O.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.matrixWorldNeedsUpdate=!0,U.jointRadius=O.radius;U.visible=O!==null}let Q=L.joints["index-finger-tip"],H=L.joints["thumb-tip"],Z=Q.position.distanceTo(H.position),W=0.02,F=0.005;if(L.inputState.pinching&&Z>W+F)L.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:D.handedness,target:this});else if(!L.inputState.pinching&&Z<=W-F)L.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:D.handedness,target:this})}else if(J!==null&&D.gripSpace){if(N=$.getPose(D.gripSpace,Y),N!==null){if(J.matrix.fromArray(N.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.matrixWorldNeedsUpdate=!0,N.linearVelocity)J.hasLinearVelocity=!0,J.linearVelocity.copy(N.linearVelocity);else J.hasLinearVelocity=!1;if(N.angularVelocity)J.hasAngularVelocity=!0,J.angularVelocity.copy(N.angularVelocity);else J.hasAngularVelocity=!1;if(J.eventsEnabled)J.dispatchEvent({type:"gripUpdated",data:D,target:this})}}if(M!==null){if(X=$.getPose(D.targetRaySpace,Y),X===null&&N!==null)X=N;if(X!==null){if(M.matrix.fromArray(X.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.matrixWorldNeedsUpdate=!0,X.linearVelocity)M.hasLinearVelocity=!0,M.linearVelocity.copy(X.linearVelocity);else M.hasLinearVelocity=!1;if(X.angularVelocity)M.hasAngularVelocity=!0,M.angularVelocity.copy(X.angularVelocity);else M.hasAngularVelocity=!1;this.dispatchEvent(X9)}}}if(M!==null)M.visible=X!==null;if(J!==null)J.visible=N!==null;if(L!==null)L.visible=K!==null;return this}_getHandJoint(D,$){if(D.joints[$.jointName]===void 0){let Y=new M2;Y.matrixAutoUpdate=!1,Y.visible=!1,D.joints[$.jointName]=Y,D.add(Y)}return D.joints[$.jointName]}}var Q8={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Y2={h:0,s:0,l:0},VD={h:0,s:0,l:0};function N$(D,$,Y){if(Y<0)Y+=1;if(Y>1)Y-=1;if(Y<0.16666666666666666)return D+($-D)*6*Y;if(Y<0.5)return $;if(Y<0.6666666666666666)return D+($-D)*6*(0.6666666666666666-Y);return D}class O7{constructor(D,$,Y){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(D,$,Y)}set(D,$,Y){if($===void 0&&Y===void 0){let X=D;if(X&&X.isColor)this.copy(X);else if(typeof X==="number")this.setHex(X);else if(typeof X==="string")this.setStyle(X)}else this.setRGB(D,$,Y);return this}setScalar(D){return this.r=D,this.g=D,this.b=D,this}setHex(D,$="srgb"){return D=Math.floor(D),this.r=(D>>16&255)/255,this.g=(D>>8&255)/255,this.b=(D&255)/255,n7.colorSpaceToWorking(this,$),this}setRGB(D,$,Y,X=n7.workingColorSpace){return this.r=D,this.g=$,this.b=Y,n7.colorSpaceToWorking(this,X),this}setHSL(D,$,Y,X=n7.workingColorSpace){if(D=iK(D,1),$=s7($,0,1),Y=s7(Y,0,1),$===0)this.r=this.g=this.b=Y;else{let N=Y<=0.5?Y*(1+$):Y+$-Y*$,K=2*Y-N;this.r=N$(K,N,D+0.3333333333333333),this.g=N$(K,N,D),this.b=N$(K,N,D-0.3333333333333333)}return n7.colorSpaceToWorking(this,X),this}setStyle(D,$="srgb"){function Y(N){if(N===void 0)return;if(parseFloat(N)<1)P7("Color: Alpha component of "+D+" will be ignored.")}let X;if(X=/^(\w+)\(([^\)]*)\)/.exec(D)){let N,K=X[1],M=X[2];switch(K){case"rgb":case"rgba":if(N=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(M))return Y(N[4]),this.setRGB(Math.min(255,parseInt(N[1],10))/255,Math.min(255,parseInt(N[2],10))/255,Math.min(255,parseInt(N[3],10))/255,$);if(N=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(M))return Y(N[4]),this.setRGB(Math.min(100,parseFloat(N[1]))/100,Math.min(100,parseFloat(N[2]))/100,Math.min(100,parseFloat(N[3]))/100,$);break;case"hsl":case"hsla":if(N=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(M))return Y(N[4]),this.setHSL(parseFloat(N[1])/360,parseFloat(N[2])/100,parseFloat(N[3])/100,$);break;default:P7("Color: Unknown color model "+D)}}else if(X=/^\#([A-Fa-f\d]+)$/.exec(D)){let N=X[1],K=N.length;if(K===3)return this.setRGB(parseInt(N.charAt(0),16)/15,parseInt(N.charAt(1),16)/15,parseInt(N.charAt(2),16)/15,$);else if(K===6)return this.setHex(parseInt(N,16),$);else P7("Color: Invalid hex color "+D)}else if(D&&D.length>0)return this.setColorName(D,$);return this}setColorName(D,$="srgb"){let Y=Q8[D.toLowerCase()];if(Y!==void 0)this.setHex(Y,$);else P7("Color: Unknown color "+D);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(D){return this.r=D.r,this.g=D.g,this.b=D.b,this}copySRGBToLinear(D){return this.r=u5(D.r),this.g=u5(D.g),this.b=u5(D.b),this}copyLinearToSRGB(D){return this.r=E0(D.r),this.g=E0(D.g),this.b=E0(D.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(D="srgb"){return n7.workingToColorSpace(d3.copy(this),D),Math.round(s7(d3.r*255,0,255))*65536+Math.round(s7(d3.g*255,0,255))*256+Math.round(s7(d3.b*255,0,255))}getHexString(D="srgb"){return("000000"+this.getHex(D).toString(16)).slice(-6)}getHSL(D,$=n7.workingColorSpace){n7.workingToColorSpace(d3.copy(this),$);let{r:Y,g:X,b:N}=d3,K=Math.max(Y,X,N),M=Math.min(Y,X,N),J,L,Q=(M+K)/2;if(M===K)J=0,L=0;else{let H=K-M;switch(L=Q<=0.5?H/(K+M):H/(2-K-M),K){case Y:J=(X-N)/H+(X<N?6:0);break;case X:J=(N-Y)/H+2;break;case N:J=(Y-X)/H+4;break}J/=6}return D.h=J,D.s=L,D.l=Q,D}getRGB(D,$=n7.workingColorSpace){return n7.workingToColorSpace(d3.copy(this),$),D.r=d3.r,D.g=d3.g,D.b=d3.b,D}getStyle(D="srgb"){n7.workingToColorSpace(d3.copy(this),D);let{r:$,g:Y,b:X}=d3;if(D!=="srgb")return`color(${D} ${$.toFixed(3)} ${Y.toFixed(3)} ${X.toFixed(3)})`;return`rgb(${Math.round($*255)},${Math.round(Y*255)},${Math.round(X*255)})`}offsetHSL(D,$,Y){return this.getHSL(Y2),this.setHSL(Y2.h+D,Y2.s+$,Y2.l+Y)}add(D){return this.r+=D.r,this.g+=D.g,this.b+=D.b,this}addColors(D,$){return this.r=D.r+$.r,this.g=D.g+$.g,this.b=D.b+$.b,this}addScalar(D){return this.r+=D,this.g+=D,this.b+=D,this}sub(D){return this.r=Math.max(0,this.r-D.r),this.g=Math.max(0,this.g-D.g),this.b=Math.max(0,this.b-D.b),this}multiply(D){return this.r*=D.r,this.g*=D.g,this.b*=D.b,this}multiplyScalar(D){return this.r*=D,this.g*=D,this.b*=D,this}lerp(D,$){return this.r+=(D.r-this.r)*$,this.g+=(D.g-this.g)*$,this.b+=(D.b-this.b)*$,this}lerpColors(D,$,Y){return this.r=D.r+($.r-D.r)*Y,this.g=D.g+($.g-D.g)*Y,this.b=D.b+($.b-D.b)*Y,this}lerpHSL(D,$){this.getHSL(Y2),D.getHSL(VD);let Y=t4(Y2.h,VD.h,$),X=t4(Y2.s,VD.s,$),N=t4(Y2.l,VD.l,$);return this.setHSL(Y,X,N),this}setFromVector3(D){return this.r=D.x,this.g=D.y,this.b=D.z,this}applyMatrix3(D){let $=this.r,Y=this.g,X=this.b,N=D.elements;return this.r=N[0]*$+N[3]*Y+N[6]*X,this.g=N[1]*$+N[4]*Y+N[7]*X,this.b=N[2]*$+N[5]*Y+N[8]*X,this}equals(D){return D.r===this.r&&D.g===this.g&&D.b===this.b}fromArray(D,$=0){return this.r=D[$],this.g=D[$+1],this.b=D[$+2],this}toArray(D=[],$=0){return D[$]=this.r,D[$+1]=this.g,D[$+2]=this.b,D}fromBufferAttribute(D,$){return this.r=D.getX($),this.g=D.getY($),this.b=D.getZ($),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var d3=new O7;O7.NAMES=Q8;class r0{constructor(D,$=0.00025){this.isFogExp2=!0,this.name="",this.color=new O7(D),this.density=$}clone(){return new r0(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class v2 extends P3{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new O5,this.environmentIntensity=1,this.environmentRotation=new O5,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(D,$){return super.copy(D,$),this.background=D.background!==null?D.background.clone():null,this.environment=D.environment!==null?D.environment.clone():null,this.fog=D.fog!==null?D.fog.clone():null,this.backgroundBlurriness=D.backgroundBlurriness,this.backgroundIntensity=D.backgroundIntensity,this.backgroundRotation.copy(D.backgroundRotation),this.environmentIntensity=D.environmentIntensity,this.environmentRotation.copy(D.environmentRotation),this.overrideMaterial=D.overrideMaterial!==null?D.overrideMaterial.clone():null,this.matrixAutoUpdate=D.matrixAutoUpdate,this}toJSON(D){let $=super.toJSON(D);if(this.fog!==null)$.object.fog=this.fog.toJSON();return $.object.backgroundBlurriness=this.backgroundBlurriness,$.object.backgroundIntensity=this.backgroundIntensity,$.object.backgroundRotation=this.backgroundRotation.toArray(),$.object.environmentIntensity=this.environmentIntensity,$.object.environmentRotation=this.environmentRotation.toArray(),$}}var B5=new n,b5=new n,K$=new n,h5=new n,X0=new n,N0=new n,dX=new n,M$=new n,J$=new n,L$=new n,Q$=new X3,W$=new X3,Z$=new X3;class Q5{constructor(D=new n,$=new n,Y=new n){this.a=D,this.b=$,this.c=Y}static getNormal(D,$,Y,X){X.subVectors(Y,$),B5.subVectors(D,$),X.cross(B5);let N=X.lengthSq();if(N>0)return X.multiplyScalar(1/Math.sqrt(N));return X.set(0,0,0)}static getBarycoord(D,$,Y,X,N){B5.subVectors(X,$),b5.subVectors(Y,$),K$.subVectors(D,$);let K=B5.dot(B5),M=B5.dot(b5),J=B5.dot(K$),L=b5.dot(b5),Q=b5.dot(K$),H=K*L-M*M;if(H===0)return N.set(0,0,0),null;let Z=1/H,W=(L*J-M*Q)*Z,F=(K*Q-M*J)*Z;return N.set(1-W-F,F,W)}static containsPoint(D,$,Y,X){if(this.getBarycoord(D,$,Y,X,h5)===null)return!1;return h5.x>=0&&h5.y>=0&&h5.x+h5.y<=1}static getInterpolation(D,$,Y,X,N,K,M,J){if(this.getBarycoord(D,$,Y,X,h5)===null){if(J.x=0,J.y=0,"z"in J)J.z=0;if("w"in J)J.w=0;return null}return J.setScalar(0),J.addScaledVector(N,h5.x),J.addScaledVector(K,h5.y),J.addScaledVector(M,h5.z),J}static getInterpolatedAttribute(D,$,Y,X,N,K){return Q$.setScalar(0),W$.setScalar(0),Z$.setScalar(0),Q$.fromBufferAttribute(D,$),W$.fromBufferAttribute(D,Y),Z$.fromBufferAttribute(D,X),K.setScalar(0),K.addScaledVector(Q$,N.x),K.addScaledVector(W$,N.y),K.addScaledVector(Z$,N.z),K}static isFrontFacing(D,$,Y,X){return B5.subVectors(Y,$),b5.subVectors(D,$),B5.cross(b5).dot(X)<0}set(D,$,Y){return this.a.copy(D),this.b.copy($),this.c.copy(Y),this}setFromPointsAndIndices(D,$,Y,X){return this.a.copy(D[$]),this.b.copy(D[Y]),this.c.copy(D[X]),this}setFromAttributeAndIndices(D,$,Y,X){return this.a.fromBufferAttribute(D,$),this.b.fromBufferAttribute(D,Y),this.c.fromBufferAttribute(D,X),this}clone(){return new this.constructor().copy(this)}copy(D){return this.a.copy(D.a),this.b.copy(D.b),this.c.copy(D.c),this}getArea(){return B5.subVectors(this.c,this.b),b5.subVectors(this.a,this.b),B5.cross(b5).length()*0.5}getMidpoint(D){return D.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(D){return Q5.getNormal(this.a,this.b,this.c,D)}getPlane(D){return D.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(D,$){return Q5.getBarycoord(D,this.a,this.b,this.c,$)}getInterpolation(D,$,Y,X,N){return Q5.getInterpolation(D,this.a,this.b,this.c,$,Y,X,N)}containsPoint(D){return Q5.containsPoint(D,this.a,this.b,this.c)}isFrontFacing(D){return Q5.isFrontFacing(this.a,this.b,this.c,D)}intersectsBox(D){return D.intersectsTriangle(this)}closestPointToPoint(D,$){let Y=this.a,X=this.b,N=this.c,K,M;X0.subVectors(X,Y),N0.subVectors(N,Y),M$.subVectors(D,Y);let J=X0.dot(M$),L=N0.dot(M$);if(J<=0&&L<=0)return $.copy(Y);J$.subVectors(D,X);let Q=X0.dot(J$),H=N0.dot(J$);if(Q>=0&&H<=Q)return $.copy(X);let Z=J*H-Q*L;if(Z<=0&&J>=0&&Q<=0&&J-Q>0)return K=J/(J-Q),$.copy(Y).addScaledVector(X0,K);L$.subVectors(D,N);let W=X0.dot(L$),F=N0.dot(L$);if(F>=0&&W<=F)return $.copy(N);let B=W*L-J*F;if(B<=0&&L>=0&&F<=0)return M=L/(L-F),$.copy(Y).addScaledVector(N0,M);let O=Q*F-W*H;if(O<=0&&H-Q>=0&&W-F>=0)return dX.subVectors(N,X),M=(H-Q)/(H-Q+(W-F)),$.copy(X).addScaledVector(dX,M);let U=1/(O+B+Z);return K=B*U,M=Z*U,$.copy(Y).addScaledVector(X0,K).addScaledVector(N0,M)}equals(D){return D.a.equals(this.a)&&D.b.equals(this.b)&&D.c.equals(this.c)}}class z5{constructor(D=new n(1/0,1/0,1/0),$=new n(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=D,this.max=$}set(D,$){return this.min.copy(D),this.max.copy($),this}setFromArray(D){this.makeEmpty();for(let $=0,Y=D.length;$<Y;$+=3)this.expandByPoint(F5.fromArray(D,$));return this}setFromBufferAttribute(D){this.makeEmpty();for(let $=0,Y=D.count;$<Y;$++)this.expandByPoint(F5.fromBufferAttribute(D,$));return this}setFromPoints(D){this.makeEmpty();for(let $=0,Y=D.length;$<Y;$++)this.expandByPoint(D[$]);return this}setFromCenterAndSize(D,$){let Y=F5.copy($).multiplyScalar(0.5);return this.min.copy(D).sub(Y),this.max.copy(D).add(Y),this}setFromObject(D,$=!1){return this.makeEmpty(),this.expandByObject(D,$)}clone(){return new this.constructor().copy(this)}copy(D){return this.min.copy(D.min),this.max.copy(D.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(D){return this.isEmpty()?D.set(0,0,0):D.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(D){return this.isEmpty()?D.set(0,0,0):D.subVectors(this.max,this.min)}expandByPoint(D){return this.min.min(D),this.max.max(D),this}expandByVector(D){return this.min.sub(D),this.max.add(D),this}expandByScalar(D){return this.min.addScalar(-D),this.max.addScalar(D),this}expandByObject(D,$=!1){D.updateWorldMatrix(!1,!1);let Y=D.geometry;if(Y!==void 0){let N=Y.getAttribute("position");if($===!0&&N!==void 0&&D.isInstancedMesh!==!0&&D.isBatchedMesh!==!0)for(let K=0,M=N.count;K<M;K++){if(D.isMesh===!0)D.getVertexPosition(K,F5);else F5.fromBufferAttribute(N,K);F5.applyMatrix4(D.matrixWorld),this.expandByPoint(F5)}else{if(D.boundingBox!==void 0){if(D.boundingBox===null)D.computeBoundingBox();ID.copy(D.boundingBox)}else{if(Y.boundingBox===null)Y.computeBoundingBox();ID.copy(Y.boundingBox)}ID.applyMatrix4(D.matrixWorld),this.union(ID)}}let X=D.children;for(let N=0,K=X.length;N<K;N++)this.expandByObject(X[N],$);return this}containsPoint(D){return D.x>=this.min.x&&D.x<=this.max.x&&D.y>=this.min.y&&D.y<=this.max.y&&D.z>=this.min.z&&D.z<=this.max.z}containsBox(D){return this.min.x<=D.min.x&&D.max.x<=this.max.x&&this.min.y<=D.min.y&&D.max.y<=this.max.y&&this.min.z<=D.min.z&&D.max.z<=this.max.z}getParameter(D,$){return $.set((D.x-this.min.x)/(this.max.x-this.min.x),(D.y-this.min.y)/(this.max.y-this.min.y),(D.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(D){return D.max.x>=this.min.x&&D.min.x<=this.max.x&&D.max.y>=this.min.y&&D.min.y<=this.max.y&&D.max.z>=this.min.z&&D.min.z<=this.max.z}intersectsSphere(D){return this.clampPoint(D.center,F5),F5.distanceToSquared(D.center)<=D.radius*D.radius}intersectsPlane(D){let $,Y;if(D.normal.x>0)$=D.normal.x*this.min.x,Y=D.normal.x*this.max.x;else $=D.normal.x*this.max.x,Y=D.normal.x*this.min.x;if(D.normal.y>0)$+=D.normal.y*this.min.y,Y+=D.normal.y*this.max.y;else $+=D.normal.y*this.max.y,Y+=D.normal.y*this.min.y;if(D.normal.z>0)$+=D.normal.z*this.min.z,Y+=D.normal.z*this.max.z;else $+=D.normal.z*this.max.z,Y+=D.normal.z*this.min.z;return $<=-D.constant&&Y>=-D.constant}intersectsTriangle(D){if(this.isEmpty())return!1;this.getCenter(f0),kD.subVectors(this.max,f0),K0.subVectors(D.a,f0),M0.subVectors(D.b,f0),J0.subVectors(D.c,f0),X2.subVectors(M0,K0),N2.subVectors(J0,M0),A2.subVectors(K0,J0);let $=[0,-X2.z,X2.y,0,-N2.z,N2.y,0,-A2.z,A2.y,X2.z,0,-X2.x,N2.z,0,-N2.x,A2.z,0,-A2.x,-X2.y,X2.x,0,-N2.y,N2.x,0,-A2.y,A2.x,0];if(!G$($,K0,M0,J0,kD))return!1;if($=[1,0,0,0,1,0,0,0,1],!G$($,K0,M0,J0,kD))return!1;return TD.crossVectors(X2,N2),$=[TD.x,TD.y,TD.z],G$($,K0,M0,J0,kD)}clampPoint(D,$){return $.copy(D).clamp(this.min,this.max)}distanceToPoint(D){return this.clampPoint(D,F5).distanceTo(D)}getBoundingSphere(D){if(this.isEmpty())D.makeEmpty();else this.getCenter(D.center),D.radius=this.getSize(F5).length()*0.5;return D}intersect(D){if(this.min.max(D.min),this.max.min(D.max),this.isEmpty())this.makeEmpty();return this}union(D){return this.min.min(D.min),this.max.max(D.max),this}applyMatrix4(D){if(this.isEmpty())return this;return x5[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(D),x5[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(D),x5[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(D),x5[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(D),x5[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(D),x5[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(D),x5[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(D),x5[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(D),this.setFromPoints(x5),this}translate(D){return this.min.add(D),this.max.add(D),this}equals(D){return D.min.equals(this.min)&&D.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(D){return this.min.fromArray(D.min),this.max.fromArray(D.max),this}}var x5=[new n,new n,new n,new n,new n,new n,new n,new n],F5=new n,ID=new z5,K0=new n,M0=new n,J0=new n,X2=new n,N2=new n,A2=new n,f0=new n,kD=new n,TD=new n,V2=new n;function G$(D,$,Y,X,N){for(let K=0,M=D.length-3;K<=M;K+=3){V2.fromArray(D,K);let J=N.x*Math.abs(V2.x)+N.y*Math.abs(V2.y)+N.z*Math.abs(V2.z),L=$.dot(V2),Q=Y.dot(V2),H=X.dot(V2);if(Math.max(-Math.max(L,Q,H),Math.min(L,Q,H))>J)return!1}return!0}var F3=new n,zD=new f7,N9=0;class O3 extends c5{constructor(D,$,Y=!1){super();if(Array.isArray(D))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:N9++}),this.name="",this.array=D,this.itemSize=$,this.count=D!==void 0?D.length/$:0,this.normalized=Y,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=D!==void 0?$4(D):void 0}onUploadCallback(){}set needsUpdate(D){if(D===!0)this.version++}setUsage(D){return this.usage=D,this}addUpdateRange(D,$){this.updateRanges.push({start:D,count:$})}clearUpdateRanges(){this.updateRanges.length=0}copy(D){return this.name=D.name,this.array=new D.array.constructor(D.array),this.itemSize=D.itemSize,this.count=D.count,this.normalized=D.normalized,this.usage=D.usage,this.gpuType=D.gpuType,this._normalizationScale=D._normalizationScale,this}copyAt(D,$,Y){D*=this.itemSize,Y*=$.itemSize;for(let X=0,N=this.itemSize;X<N;X++)this.array[D+X]=$.array[Y+X];return this}copyArray(D){return this.array.set(D),this}applyMatrix3(D){if(this.itemSize===2)for(let $=0,Y=this.count;$<Y;$++)zD.fromBufferAttribute(this,$),zD.applyMatrix3(D),this.setXY($,zD.x,zD.y);else if(this.itemSize===3)for(let $=0,Y=this.count;$<Y;$++)F3.fromBufferAttribute(this,$),F3.applyMatrix3(D),this.setXYZ($,F3.x,F3.y,F3.z);return this}applyMatrix4(D){for(let $=0,Y=this.count;$<Y;$++)F3.fromBufferAttribute(this,$),F3.applyMatrix4(D),this.setXYZ($,F3.x,F3.y,F3.z);return this}applyNormalMatrix(D){for(let $=0,Y=this.count;$<Y;$++)F3.fromBufferAttribute(this,$),F3.applyNormalMatrix(D),this.setXYZ($,F3.x,F3.y,F3.z);return this}transformDirection(D){for(let $=0,Y=this.count;$<Y;$++)F3.fromBufferAttribute(this,$),F3.transformDirection(D),this.setXYZ($,F3.x,F3.y,F3.z);return this}set(D,$=0){return this.array.set(D,$),this}getComponent(D,$){let Y=this.array[D*this.itemSize+$];if(this.normalized)Y=this._denormalize(Y);return Y}setComponent(D,$,Y){if(this.normalized)Y=this._normalize(Y);return this.array[D*this.itemSize+$]=Y,this}getX(D){let $=this.array[D*this.itemSize];if(this.normalized)$=this._denormalize($);return $}setX(D,$){if(this.normalized)$=this._normalize($);return this.array[D*this.itemSize]=$,this}getY(D){let $=this.array[D*this.itemSize+1];if(this.normalized)$=this._denormalize($);return $}setY(D,$){if(this.normalized)$=this._normalize($);return this.array[D*this.itemSize+1]=$,this}getZ(D){let $=this.array[D*this.itemSize+2];if(this.normalized)$=this._denormalize($);return $}setZ(D,$){if(this.normalized)$=this._normalize($);return this.array[D*this.itemSize+2]=$,this}getW(D){let $=this.array[D*this.itemSize+3];if(this.normalized)$=this._denormalize($);return $}setW(D,$){if(this.normalized)$=this._normalize($);return this.array[D*this.itemSize+3]=$,this}setXY(D,$,Y){if(D*=this.itemSize,this.normalized)$=this._normalize($),Y=this._normalize(Y);return this.array[D+0]=$,this.array[D+1]=Y,this}setXYZ(D,$,Y,X){if(D*=this.itemSize,this.normalized)$=this._normalize($),Y=this._normalize(Y),X=this._normalize(X);return this.array[D+0]=$,this.array[D+1]=Y,this.array[D+2]=X,this}setXYZW(D,$,Y,X,N){if(D*=this.itemSize,this.normalized)$=this._normalize($),Y=this._normalize(Y),X=this._normalize(X),N=this._normalize(N);return this.array[D+0]=$,this.array[D+1]=Y,this.array[D+2]=X,this.array[D+3]=N,this}onUpload(D){return this.onUploadCallback=D,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let D={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return D.name=this.name,D.usage=this.usage,D.gpuType=this.gpuType,D}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(D){let $=this._normalizationScale;return $!==void 0?Math.max(D/$,-1):J8(D,this.array)}_normalize(D){let $=this._normalizationScale;return $!==void 0?Math.round(D*$):L8(D,this.array)}}class q0 extends O3{constructor(D,$,Y){super(new Uint16Array(D),$,Y)}}class N4 extends O3{constructor(D,$,Y){super(new Uint32Array(D),$,Y)}}class d7 extends O3{constructor(D,$,Y){super(new Float32Array(D),$,Y)}}var K9=new z5,y0=new n,E$=new n;class n5{constructor(D=new n,$=-1){this.isSphere=!0,this.center=D,this.radius=$}set(D,$){return this.center.copy(D),this.radius=$,this}setFromPoints(D,$){let Y=this.center;if($!==void 0)Y.copy($);else K9.setFromPoints(D).getCenter(Y);let X=0;for(let N=0,K=D.length;N<K;N++)X=Math.max(X,Y.distanceToSquared(D[N]));return this.radius=Math.sqrt(X),this}copy(D){return this.center.copy(D.center),this.radius=D.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(D){return D.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(D){return D.distanceTo(this.center)-this.radius}intersectsSphere(D){let $=this.radius+D.radius;return D.center.distanceToSquared(this.center)<=$*$}intersectsBox(D){return D.intersectsSphere(this)}intersectsPlane(D){return Math.abs(D.distanceToPoint(this.center))<=this.radius}clampPoint(D,$){let Y=this.center.distanceToSquared(D);if($.copy(D),Y>this.radius*this.radius)$.sub(this.center).normalize(),$.multiplyScalar(this.radius).add(this.center);return $}getBoundingBox(D){if(this.isEmpty())return D.makeEmpty(),D;return D.set(this.center,this.center),D.expandByScalar(this.radius),D}applyMatrix4(D){return this.center.applyMatrix4(D),this.radius=this.radius*D.getMaxScaleOnAxis(),this}translate(D){return this.center.add(D),this}expandByPoint(D){if(this.isEmpty())return this.center.copy(D),this.radius=0,this;y0.subVectors(D,this.center);let $=y0.lengthSq();if($>this.radius*this.radius){let Y=Math.sqrt($),X=(Y-this.radius)*0.5;this.center.addScaledVector(y0,X/Y),this.radius+=X}return this}union(D){if(D.isEmpty())return this;if(this.isEmpty())return this.copy(D),this;if(this.center.equals(D.center)===!0)this.radius=Math.max(this.radius,D.radius);else E$.subVectors(D.center,this.center).setLength(D.radius),this.expandByPoint(y0.copy(D.center).add(E$)),this.expandByPoint(y0.copy(D.center).sub(E$));return this}equals(D){return D.center.equals(this.center)&&D.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(D){return this.radius=D.radius,this.center.fromArray(D.center),this}}var M9=0,L5=new A7,H$=new P3,L0=new n,K5=new z5,b0=new z5,w3=new n;class Y3 extends c5{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:M9++}),this.uuid=Z2(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(D){if(Array.isArray(D))this.index=new((cK(D))?N4:q0)(D,1);else this.index=D;return this}setIndirect(D,$=0){return this.indirect=D,this.indirectOffset=$,this}getIndirect(){return this.indirect}getAttribute(D){return this.attributes[D]}setAttribute(D,$){return this.attributes[D]=$,this}deleteAttribute(D){return delete this.attributes[D],this}hasAttribute(D){return this.attributes[D]!==void 0}addGroup(D,$,Y=0){this.groups.push({start:D,count:$,materialIndex:Y})}clearGroups(){this.groups=[]}setDrawRange(D,$){this.drawRange.start=D,this.drawRange.count=$}applyMatrix4(D){let $=this.attributes.position;if($!==void 0)$.applyMatrix4(D),$.needsUpdate=!0;let Y=this.attributes.normal;if(Y!==void 0){let N=new y7().getNormalMatrix(D);Y.applyNormalMatrix(N),Y.needsUpdate=!0}let X=this.attributes.tangent;if(X!==void 0)X.transformDirection(D),X.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(D){return L5.makeRotationFromQuaternion(D),this.applyMatrix4(L5),this}rotateX(D){return L5.makeRotationX(D),this.applyMatrix4(L5),this}rotateY(D){return L5.makeRotationY(D),this.applyMatrix4(L5),this}rotateZ(D){return L5.makeRotationZ(D),this.applyMatrix4(L5),this}translate(D,$,Y){return L5.makeTranslation(D,$,Y),this.applyMatrix4(L5),this}scale(D,$,Y){return L5.makeScale(D,$,Y),this.applyMatrix4(L5),this}lookAt(D){return H$.lookAt(D),H$.updateMatrix(),this.applyMatrix4(H$.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(L0).negate(),this.translate(L0.x,L0.y,L0.z),this}setFromPoints(D){let $=this.getAttribute("position");if($===void 0){let Y=[];for(let X=0,N=D.length;X<N;X++){let K=D[X];Y.push(K.x,K.y,K.z||0)}this.setAttribute("position",new d7(Y,3))}else{let Y=Math.min(D.length,$.count);for(let X=0;X<Y;X++){let N=D[X];$.setXYZ(X,N.x,N.y,N.z||0)}if(D.length>$.count)P7("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");$.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new z5;let D=this.attributes.position,$=this.morphAttributes.position;if(D&&D.isGLBufferAttribute){z7("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new n(-1/0,-1/0,-1/0),new n(1/0,1/0,1/0));return}if(D!==void 0){if(this.boundingBox.setFromBufferAttribute(D),$)for(let Y=0,X=$.length;Y<X;Y++){let N=$[Y];if(K5.setFromBufferAttribute(N),this.morphTargetsRelative)w3.addVectors(this.boundingBox.min,K5.min),this.boundingBox.expandByPoint(w3),w3.addVectors(this.boundingBox.max,K5.max),this.boundingBox.expandByPoint(w3);else this.boundingBox.expandByPoint(K5.min),this.boundingBox.expandByPoint(K5.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))z7('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new n5;let D=this.attributes.position,$=this.morphAttributes.position;if(D&&D.isGLBufferAttribute){z7("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new n,1/0);return}if(D){let Y=this.boundingSphere.center;if(K5.setFromBufferAttribute(D),$)for(let N=0,K=$.length;N<K;N++){let M=$[N];if(b0.setFromBufferAttribute(M),this.morphTargetsRelative)w3.addVectors(K5.min,b0.min),K5.expandByPoint(w3),w3.addVectors(K5.max,b0.max),K5.expandByPoint(w3);else K5.expandByPoint(b0.min),K5.expandByPoint(b0.max)}K5.getCenter(Y);let X=0;for(let N=0,K=D.count;N<K;N++)w3.fromBufferAttribute(D,N),X=Math.max(X,Y.distanceToSquared(w3));if($)for(let N=0,K=$.length;N<K;N++){let M=$[N],J=this.morphTargetsRelative;for(let L=0,Q=M.count;L<Q;L++){if(w3.fromBufferAttribute(M,L),J)L0.fromBufferAttribute(D,L),w3.add(L0);X=Math.max(X,Y.distanceToSquared(w3))}}if(this.boundingSphere.radius=Math.sqrt(X),isNaN(this.boundingSphere.radius))z7('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let D=this.index,$=this.attributes;if(D===null||$.position===void 0||$.normal===void 0||$.uv===void 0){z7("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Y,normal:X,uv:N}=$,K=this.getAttribute("tangent");if(K===void 0||K.count!==Y.count)K=new O3(new Float32Array(4*Y.count),4),this.setAttribute("tangent",K);let M=[],J=[],L=new Uint8Array(Y.count);for(let P=0;P<Y.count;P++)M[P]=new n,J[P]=new n;let Q=new n,H=new n,Z=new n,W=new f7,F=new f7,B=new f7,O=new n,U=new n;function E(P,S,z){L[P]=L[S]=L[z]=1,Q.fromBufferAttribute(Y,P),H.fromBufferAttribute(Y,S),Z.fromBufferAttribute(Y,z),W.fromBufferAttribute(N,P),F.fromBufferAttribute(N,S),B.fromBufferAttribute(N,z),H.sub(Q),Z.sub(Q),F.sub(W),B.sub(W);let A=1/(F.x*B.y-B.x*F.y);if(!isFinite(A))return;O.copy(H).multiplyScalar(B.y).addScaledVector(Z,-F.y).multiplyScalar(A),U.copy(Z).multiplyScalar(F.x).addScaledVector(H,-B.x).multiplyScalar(A),M[P].add(O),M[S].add(O),M[z].add(O),J[P].add(U),J[S].add(U),J[z].add(U)}let R=this.groups;if(R.length===0)R=[{start:0,count:D.count}];for(let P=0,S=R.length;P<S;++P){let z=R[P],A=z.start,w=z.count;for(let V=A,T=A+w;V<T;V+=3)E(D.getX(V+0),D.getX(V+1),D.getX(V+2))}let q=new n,C=new n,I=new n,_=new n;function G(P){I.fromBufferAttribute(X,P),_.copy(I);let S=M[P];q.copy(S),q.sub(I.multiplyScalar(I.dot(S))).normalize(),C.crossVectors(_,S);let A=C.dot(J[P])<0?-1:1;K.setXYZW(P,q.x,q.y,q.z,A)}for(let P=0,S=Y.count;P<S;++P)if(L[P])G(P);this._transformed=!0}computeVertexNormals(){let D=this.index,$=this.getAttribute("position");if($!==void 0){let Y=this.getAttribute("normal");if(Y===void 0||Y.count!==$.count)Y=new O3(new Float32Array($.count*3),3),this.setAttribute("normal",Y);else for(let Z=0,W=Y.count;Z<W;Z++)Y.setXYZ(Z,0,0,0);let X=new n,N=new n,K=new n,M=new n,J=new n,L=new n,Q=new n,H=new n;if(D)for(let Z=0,W=D.count;Z<W;Z+=3){let F=D.getX(Z+0),B=D.getX(Z+1),O=D.getX(Z+2);X.fromBufferAttribute($,F),N.fromBufferAttribute($,B),K.fromBufferAttribute($,O),Q.subVectors(K,N),H.subVectors(X,N),Q.cross(H),M.fromBufferAttribute(Y,F),J.fromBufferAttribute(Y,B),L.fromBufferAttribute(Y,O),M.add(Q),J.add(Q),L.add(Q),Y.setXYZ(F,M.x,M.y,M.z),Y.setXYZ(B,J.x,J.y,J.z),Y.setXYZ(O,L.x,L.y,L.z)}else for(let Z=0,W=$.count;Z<W;Z+=3)X.fromBufferAttribute($,Z+0),N.fromBufferAttribute($,Z+1),K.fromBufferAttribute($,Z+2),Q.subVectors(K,N),H.subVectors(X,N),Q.cross(H),Y.setXYZ(Z+0,Q.x,Q.y,Q.z),Y.setXYZ(Z+1,Q.x,Q.y,Q.z),Y.setXYZ(Z+2,Q.x,Q.y,Q.z);this.normalizeNormals(),Y.needsUpdate=!0}}normalizeNormals(){let D=this.attributes.normal;for(let $=0,Y=D.count;$<Y;$++)w3.fromBufferAttribute(D,$),w3.normalize(),D.setXYZ($,w3.x,w3.y,w3.z)}toNonIndexed(){function D(M,J){let{array:L,itemSize:Q,normalized:H}=M,Z=new L.constructor(J.length*Q),W=0,F=0;for(let B=0,O=J.length;B<O;B++){if(M.isInterleavedBufferAttribute)W=J[B]*M.data.stride+M.offset;else W=J[B]*Q;for(let U=0;U<Q;U++)Z[F++]=L[W++]}return new O3(Z,Q,H)}if(this.index===null)return P7("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let $=new Y3,Y=this.index.array,X=this.attributes;for(let M in X){let J=X[M],L=D(J,Y);$.setAttribute(M,L)}let N=this.morphAttributes;for(let M in N){let J=[],L=N[M];for(let Q=0,H=L.length;Q<H;Q++){let Z=L[Q],W=D(Z,Y);J.push(W)}$.morphAttributes[M]=J}$.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;for(let M=0,J=K.length;M<J;M++){let L=K[M];$.addGroup(L.start,L.count,L.materialIndex)}return $}toJSON(){let D={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(D.uuid=this.uuid,D.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,D.name=this.name,Object.keys(this.userData).length>0)D.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let J=this.parameters;for(let L in J)if(J[L]!==void 0)D[L]=J[L];return D}D.data={attributes:{}};let $=this.index;if($!==null)D.data.index={type:$.array.constructor.name,array:Array.prototype.slice.call($.array)};let Y=this.attributes;for(let J in Y){let L=Y[J];D.data.attributes[J]=L.toJSON(D.data)}let X={},N=!1;for(let J in this.morphAttributes){let L=this.morphAttributes[J],Q=[];for(let H=0,Z=L.length;H<Z;H++){let W=L[H];Q.push(W.toJSON(D.data))}if(Q.length>0)X[J]=Q,N=!0}if(N)D.data.morphAttributes=X,D.data.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;if(K.length>0)D.data.groups=JSON.parse(JSON.stringify(K));let M=this.boundingSphere;if(M!==null)D.data.boundingSphere=M.toJSON();return D}clone(){return new this.constructor().copy(this)}copy(D){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let $={};this.name=D.name;let Y=D.index;if(Y!==null)this.setIndex(Y.clone());let X=D.attributes;for(let L in X){let Q=X[L];this.setAttribute(L,Q.clone($))}let N=D.morphAttributes;for(let L in N){let Q=[],H=N[L];for(let Z=0,W=H.length;Z<W;Z++)Q.push(H[Z].clone($));this.morphAttributes[L]=Q}this.morphTargetsRelative=D.morphTargetsRelative;let K=D.groups;for(let L=0,Q=K.length;L<Q;L++){let H=K[L];this.addGroup(H.start,H.count,H.materialIndex)}let M=D.boundingBox;if(M!==null)this.boundingBox=M.clone();let J=D.boundingSphere;if(J!==null)this.boundingSphere=J.clone();return this.drawRange.start=D.drawRange.start,this.drawRange.count=D.drawRange.count,this.userData=D.userData,this._transformed=D._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class AY{constructor(D,$){this.isInterleavedBuffer=!0,this.array=D,this.stride=$,this.count=D!==void 0?D.length/$:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Z2()}onUploadCallback(){}set needsUpdate(D){if(D===!0)this.version++}setUsage(D){return this.usage=D,this}addUpdateRange(D,$){this.updateRanges.push({start:D,count:$})}clearUpdateRanges(){this.updateRanges.length=0}copy(D){return this.array=new D.array.constructor(D.array),this.count=D.count,this.stride=D.stride,this.usage=D.usage,this}copyAt(D,$,Y){D*=this.stride,Y*=$.stride;for(let X=0,N=this.stride;X<N;X++)this.array[D+X]=$.array[Y+X];return this}set(D,$=0){return this.array.set(D,$),this}clone(D){if(D.arrayBuffers===void 0)D.arrayBuffers={};let $=cX(this.array);if(D.arrayBuffers[$]===void 0)D.arrayBuffers[$]=this.array.slice(0).buffer;let Y=new this.array.constructor(D.arrayBuffers[$]),X=new this.constructor(Y,this.stride);return X.setUsage(this.usage),X}onUpload(D){return this.onUploadCallback=D,this}toJSON(D){if(D.arrayBuffers===void 0)D.arrayBuffers={};let $=cX(this.array);if(D.arrayBuffers[$]===void 0)D.arrayBuffers[$]=Array.from(new Uint32Array(this.array.slice(0).buffer));let Y={uuid:this.uuid,buffer:$,type:this.array.constructor.name,stride:this.stride};return Y.usage=this.usage,Y}}function cX(D){if(D.buffer._uuid===void 0)D.buffer._uuid=Z2();if(D.byteOffset===0&&D.byteLength===D.buffer.byteLength)return D.buffer._uuid;return D.buffer._uuid+":"+D.byteOffset+":"+D.byteLength}var a3=new n;class G2{constructor(D,$,Y,X=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=D,this.itemSize=$,this.offset=Y,this.normalized=X,this._normalizationScale=D!==void 0?$4(D.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(D){this.data.needsUpdate=D}applyMatrix4(D){for(let $=0,Y=this.data.count;$<Y;$++)a3.fromBufferAttribute(this,$),a3.applyMatrix4(D),this.setXYZ($,a3.x,a3.y,a3.z);return this}applyNormalMatrix(D){for(let $=0,Y=this.count;$<Y;$++)a3.fromBufferAttribute(this,$),a3.applyNormalMatrix(D),this.setXYZ($,a3.x,a3.y,a3.z);return this}transformDirection(D){for(let $=0,Y=this.count;$<Y;$++)a3.fromBufferAttribute(this,$),a3.transformDirection(D),this.setXYZ($,a3.x,a3.y,a3.z);return this}getComponent(D,$){let Y=this.array[D*this.data.stride+this.offset+$];if(this.normalized)Y=this._denormalize(Y);return Y}setComponent(D,$,Y){if(this.normalized)Y=this._normalize(Y);return this.data.array[D*this.data.stride+this.offset+$]=Y,this}setX(D,$){if(this.normalized)$=this._normalize($);return this.data.array[D*this.data.stride+this.offset]=$,this}setY(D,$){if(this.normalized)$=this._normalize($);return this.data.array[D*this.data.stride+this.offset+1]=$,this}setZ(D,$){if(this.normalized)$=this._normalize($);return this.data.array[D*this.data.stride+this.offset+2]=$,this}setW(D,$){if(this.normalized)$=this._normalize($);return this.data.array[D*this.data.stride+this.offset+3]=$,this}getX(D){let $=this.data.array[D*this.data.stride+this.offset];if(this.normalized)$=this._denormalize($);return $}getY(D){let $=this.data.array[D*this.data.stride+this.offset+1];if(this.normalized)$=this._denormalize($);return $}getZ(D){let $=this.data.array[D*this.data.stride+this.offset+2];if(this.normalized)$=this._denormalize($);return $}getW(D){let $=this.data.array[D*this.data.stride+this.offset+3];if(this.normalized)$=this._denormalize($);return $}setXY(D,$,Y){if(D=D*this.data.stride+this.offset,this.normalized)$=this._normalize($),Y=this._normalize(Y);return this.data.array[D+0]=$,this.data.array[D+1]=Y,this}setXYZ(D,$,Y,X){if(D=D*this.data.stride+this.offset,this.normalized)$=this._normalize($),Y=this._normalize(Y),X=this._normalize(X);return this.data.array[D+0]=$,this.data.array[D+1]=Y,this.data.array[D+2]=X,this}setXYZW(D,$,Y,X,N){if(D=D*this.data.stride+this.offset,this.normalized)$=this._normalize($),Y=this._normalize(Y),X=this._normalize(X),N=this._normalize(N);return this.data.array[D+0]=$,this.data.array[D+1]=Y,this.data.array[D+2]=X,this.data.array[D+3]=N,this}clone(D){if(D===void 0){p0("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let $=[];for(let Y=0;Y<this.count;Y++){let X=Y*this.data.stride+this.offset;for(let N=0;N<this.itemSize;N++)$.push(this.data.array[X+N])}return new O3(new this.array.constructor($),this.itemSize,this.normalized)}else{if(D.interleavedBuffers===void 0)D.interleavedBuffers={};if(D.interleavedBuffers[this.data.uuid]===void 0)D.interleavedBuffers[this.data.uuid]=this.data.clone(D);return new G2(D.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(D){if(D===void 0){p0("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let $=[];for(let Y=0;Y<this.count;Y++){let X=Y*this.data.stride+this.offset;for(let N=0;N<this.itemSize;N++)$.push(this.data.array[X+N])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:$,normalized:this.normalized}}else{if(D.interleavedBuffers===void 0)D.interleavedBuffers={};if(D.interleavedBuffers[this.data.uuid]===void 0)D.interleavedBuffers[this.data.uuid]=this.data.toJSON(D);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(D){let $=this._normalizationScale;return $!==void 0?Math.max(D/$,-1):J8(D,this.data.array)}_normalize(D){let $=this._normalizationScale;return $!==void 0?Math.round(D*$):L8(D,this.data.array)}}var U$=new n,J9=new n,L9=new y7;class k5{constructor(D=new n(1,0,0),$=0){this.isPlane=!0,this.normal=D,this.constant=$}set(D,$){return this.normal.copy(D),this.constant=$,this}setComponents(D,$,Y,X){return this.normal.set(D,$,Y),this.constant=X,this}setFromNormalAndCoplanarPoint(D,$){return this.normal.copy(D),this.constant=-$.dot(this.normal),this}setFromCoplanarPoints(D,$,Y){let X=U$.subVectors(Y,$).cross(J9.subVectors(D,$)).normalize();return this.setFromNormalAndCoplanarPoint(X,D),this}copy(D){return this.normal.copy(D.normal),this.constant=D.constant,this}normalize(){let D=1/this.normal.length();return this.normal.multiplyScalar(D),this.constant*=D,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(D){return this.normal.dot(D)+this.constant}distanceToSphere(D){return this.distanceToPoint(D.center)-D.radius}projectPoint(D,$){return $.copy(D).addScaledVector(this.normal,-this.distanceToPoint(D))}intersectLine(D,$,Y=!0){let X=D.delta(U$),N=this.normal.dot(X);if(N===0){if(this.distanceToPoint(D.start)===0)return $.copy(D.start);return null}let K=-(D.start.dot(this.normal)+this.constant)/N;if(Y===!0&&(K<0||K>1))return null;return $.copy(D.start).addScaledVector(X,K)}intersectsLine(D){let $=this.distanceToPoint(D.start),Y=this.distanceToPoint(D.end);return $<0&&Y>0||Y<0&&$>0}intersectsBox(D){return D.intersectsPlane(this)}intersectsSphere(D){return D.intersectsPlane(this)}coplanarPoint(D){return D.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(D,$){let Y=$||L9.getNormalMatrix(D),X=this.coplanarPoint(U$).applyMatrix4(D),N=this.normal.applyMatrix3(Y).normalize();return this.constant=-X.dot(N),this}translate(D){return this.constant-=D.dot(this.normal),this}equals(D){return D.normal.equals(this.normal)&&D.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(D){return this.normal.fromArray(D.normal),this.constant=D.constant,this}}var Q9=0;class f2 extends c5{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Q9++}),this.uuid=Z2(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new O7(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(D){if(this._alphaTest>0!==D>0)this.version++;this._alphaTest=D}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(D){if(D===void 0)return;for(let $ in D){let Y=D[$];if(Y===void 0){P7(`Material: parameter '${$}' has value of undefined.`);continue}let X=this[$];if(X===void 0){P7(`Material: '${$}' is not a property of THREE.${this.type}.`);continue}if(X&&X.isColor)X.set(Y);else if(X&&X.isVector2&&(Y&&Y.isVector2)||X&&X.isEuler&&(Y&&Y.isEuler)||X&&X.isVector3&&(Y&&Y.isVector3))X.copy(Y);else this[$]=Y}}toJSON(D){let $=D===void 0||typeof D==="string";if($)D={textures:{},images:{}};let Y={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(Y.uuid=this.uuid,Y.type=this.type,Y.blending=this.blending,Y.side=this.side,Y.shadowSide=this.shadowSide,Y.vertexColors=this.vertexColors,Y.opacity=this.opacity,Y.transparent=this.transparent,Y.blendSrc=this.blendSrc,Y.blendDst=this.blendDst,Y.blendEquation=this.blendEquation,Y.blendSrcAlpha=this.blendSrcAlpha,Y.blendDstAlpha=this.blendDstAlpha,Y.blendEquationAlpha=this.blendEquationAlpha,Y.blendColor=this.blendColor.getHex(),Y.blendAlpha=this.blendAlpha,Y.depthFunc=this.depthFunc,Y.depthTest=this.depthTest,Y.depthWrite=this.depthWrite,Y.colorWrite=this.colorWrite,Y.clipIntersection=this.clipIntersection,Y.clipShadows=this.clipShadows,Y.stencilWriteMask=this.stencilWriteMask,Y.stencilFunc=this.stencilFunc,Y.stencilRef=this.stencilRef,Y.stencilFuncMask=this.stencilFuncMask,Y.stencilFail=this.stencilFail,Y.stencilZFail=this.stencilZFail,Y.stencilZPass=this.stencilZPass,Y.stencilWrite=this.stencilWrite,Y.polygonOffset=this.polygonOffset,Y.polygonOffsetFactor=this.polygonOffsetFactor,Y.polygonOffsetUnits=this.polygonOffsetUnits,Y.dithering=this.dithering,Y.alphaTest=this.alphaTest,Y.alphaHash=this.alphaHash,Y.alphaToCoverage=this.alphaToCoverage,Y.premultipliedAlpha=this.premultipliedAlpha,Y.forceSinglePass=this.forceSinglePass,Y.allowOverride=this.allowOverride,Y.visible=this.visible,Y.toneMapped=this.toneMapped,Y.name=this.name,this.color&&this.color.isColor)Y.color=this.color.getHex();if(this.roughness!==void 0)Y.roughness=this.roughness;if(this.metalness!==void 0)Y.metalness=this.metalness;if(this.sheen!==void 0)Y.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Y.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Y.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Y.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)Y.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Y.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Y.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Y.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Y.shininess=this.shininess;if(this.clearcoat!==void 0)Y.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Y.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)Y.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)Y.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(D).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Y.clearcoatMap=this.clearcoatMap.toJSON(D).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Y.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(D).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Y.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(D).uuid,Y.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)Y.sheenColorMap=this.sheenColorMap.toJSON(D).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)Y.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(D).uuid;if(this.dispersion!==void 0)Y.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)Y.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)Y.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Y.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)Y.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)Y.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Y.iridescenceMap=this.iridescenceMap.toJSON(D).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Y.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(D).uuid;if(this.anisotropy!==void 0)Y.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Y.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Y.anisotropyMap=this.anisotropyMap.toJSON(D).uuid;if(this.map&&this.map.isTexture)Y.map=this.map.toJSON(D).uuid;if(this.matcap&&this.matcap.isTexture)Y.matcap=this.matcap.toJSON(D).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Y.alphaMap=this.alphaMap.toJSON(D).uuid;if(this.lightMap&&this.lightMap.isTexture)Y.lightMap=this.lightMap.toJSON(D).uuid,Y.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Y.aoMap=this.aoMap.toJSON(D).uuid,Y.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Y.bumpMap=this.bumpMap.toJSON(D).uuid,Y.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Y.normalMap=this.normalMap.toJSON(D).uuid,Y.normalMapType=this.normalMapType,Y.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Y.displacementMap=this.displacementMap.toJSON(D).uuid,Y.displacementScale=this.displacementScale,Y.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Y.roughnessMap=this.roughnessMap.toJSON(D).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Y.metalnessMap=this.metalnessMap.toJSON(D).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Y.emissiveMap=this.emissiveMap.toJSON(D).uuid;if(this.specularMap&&this.specularMap.isTexture)Y.specularMap=this.specularMap.toJSON(D).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Y.specularIntensityMap=this.specularIntensityMap.toJSON(D).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Y.specularColorMap=this.specularColorMap.toJSON(D).uuid;if(this.envMap&&this.envMap.isTexture){if(Y.envMap=this.envMap.toJSON(D).uuid,this.combine!==void 0)Y.combine=this.combine}if(this.envMapRotation!==void 0)Y.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Y.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Y.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Y.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Y.gradientMap=this.gradientMap.toJSON(D).uuid;if(this.transmission!==void 0)Y.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Y.transmissionMap=this.transmissionMap.toJSON(D).uuid;if(this.thickness!==void 0)Y.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Y.thicknessMap=this.thicknessMap.toJSON(D).uuid;if(this.attenuationDistance!==void 0)Y.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Y.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Y.size=this.size;if(this.sizeAttenuation!==void 0)Y.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)Y.clippingPlanes=this.clippingPlanes.map((N)=>N.toJSON());if(this.rotation!==void 0)Y.rotation=this.rotation;if(this.depthPacking!==void 0)Y.depthPacking=this.depthPacking;if(this.linewidth!==void 0)Y.linewidth=this.linewidth;if(this.linecap!==void 0)Y.linecap=this.linecap;if(this.linejoin!==void 0)Y.linejoin=this.linejoin;if(this.dashSize!==void 0)Y.dashSize=this.dashSize;if(this.gapSize!==void 0)Y.gapSize=this.gapSize;if(this.scale!==void 0)Y.scale=this.scale;if(this.wireframe!==void 0)Y.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)Y.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)Y.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)Y.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)Y.flatShading=this.flatShading;if(this.fog!==void 0)Y.fog=this.fog;if(Object.keys(this.userData).length>0)Y.userData=this.userData;function X(N){let K=[];for(let M in N){let J=N[M];delete J.metadata,K.push(J)}return K}if($){let N=X(D.textures),K=X(D.images);if(N.length>0)Y.textures=N;if(K.length>0)Y.images=K}return Y}fromJSON(D,$){if(D.uuid!==void 0)this.uuid=D.uuid;if(D.name!==void 0)this.name=D.name;if(D.color!==void 0&&this.color!==void 0)this.color.setHex(D.color);if(D.roughness!==void 0)this.roughness=D.roughness;if(D.metalness!==void 0)this.metalness=D.metalness;if(D.sheen!==void 0)this.sheen=D.sheen;if(D.sheenColor!==void 0)this.sheenColor=new O7().setHex(D.sheenColor);if(D.sheenRoughness!==void 0)this.sheenRoughness=D.sheenRoughness;if(D.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(D.emissive);if(D.specular!==void 0&&this.specular!==void 0)this.specular.setHex(D.specular);if(D.specularIntensity!==void 0)this.specularIntensity=D.specularIntensity;if(D.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(D.specularColor);if(D.shininess!==void 0)this.shininess=D.shininess;if(D.clearcoat!==void 0)this.clearcoat=D.clearcoat;if(D.clearcoatRoughness!==void 0)this.clearcoatRoughness=D.clearcoatRoughness;if(D.diffuseRoughness!==void 0)this.diffuseRoughness=D.diffuseRoughness;if(D.dispersion!==void 0)this.dispersion=D.dispersion;if(D.retroreflectivity!==void 0)this.retroreflectivity=D.retroreflectivity;if(D.iridescence!==void 0)this.iridescence=D.iridescence;if(D.iridescenceIOR!==void 0)this.iridescenceIOR=D.iridescenceIOR;if(D.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=D.iridescenceThicknessMinimum;if(D.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=D.iridescenceThicknessMaximum;if(D.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=D.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=D.iridescenceThicknessRange[1];if(D.transmission!==void 0)this.transmission=D.transmission;if(D.thickness!==void 0)this.thickness=D.thickness;if(D.attenuationDistance!==void 0)this.attenuationDistance=D.attenuationDistance;if(D.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(D.attenuationColor);if(D.anisotropy!==void 0)this.anisotropy=D.anisotropy;if(D.anisotropyRotation!==void 0)this.anisotropyRotation=D.anisotropyRotation;if(D.fog!==void 0)this.fog=D.fog;if(D.flatShading!==void 0)this.flatShading=D.flatShading;if(D.blending!==void 0)this.blending=D.blending;if(D.combine!==void 0)this.combine=D.combine;if(D.side!==void 0)this.side=D.side;if(D.shadowSide!==void 0)this.shadowSide=D.shadowSide;if(D.opacity!==void 0)this.opacity=D.opacity;if(D.transparent!==void 0)this.transparent=D.transparent;if(D.alphaTest!==void 0)this.alphaTest=D.alphaTest;if(D.alphaHash!==void 0)this.alphaHash=D.alphaHash;if(D.depthFunc!==void 0)this.depthFunc=D.depthFunc;if(D.depthTest!==void 0)this.depthTest=D.depthTest;if(D.depthWrite!==void 0)this.depthWrite=D.depthWrite;if(D.colorWrite!==void 0)this.colorWrite=D.colorWrite;if(D.clippingPlanes!==void 0)this.clippingPlanes=D.clippingPlanes.map((Y)=>new k5().fromJSON(Y));if(D.clipIntersection!==void 0)this.clipIntersection=D.clipIntersection;if(D.clipShadows!==void 0)this.clipShadows=D.clipShadows;if(D.depthPacking!==void 0)this.depthPacking=D.depthPacking;if(D.blendSrc!==void 0)this.blendSrc=D.blendSrc;if(D.blendDst!==void 0)this.blendDst=D.blendDst;if(D.blendEquation!==void 0)this.blendEquation=D.blendEquation;if(D.blendSrcAlpha!==void 0)this.blendSrcAlpha=D.blendSrcAlpha;if(D.blendDstAlpha!==void 0)this.blendDstAlpha=D.blendDstAlpha;if(D.blendEquationAlpha!==void 0)this.blendEquationAlpha=D.blendEquationAlpha;if(D.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(D.blendColor);if(D.blendAlpha!==void 0)this.blendAlpha=D.blendAlpha;if(D.stencilWriteMask!==void 0)this.stencilWriteMask=D.stencilWriteMask;if(D.stencilFunc!==void 0)this.stencilFunc=D.stencilFunc;if(D.stencilRef!==void 0)this.stencilRef=D.stencilRef;if(D.stencilFuncMask!==void 0)this.stencilFuncMask=D.stencilFuncMask;if(D.stencilFail!==void 0)this.stencilFail=D.stencilFail;if(D.stencilZFail!==void 0)this.stencilZFail=D.stencilZFail;if(D.stencilZPass!==void 0)this.stencilZPass=D.stencilZPass;if(D.stencilWrite!==void 0)this.stencilWrite=D.stencilWrite;if(D.wireframe!==void 0)this.wireframe=D.wireframe;if(D.wireframeLinewidth!==void 0)this.wireframeLinewidth=D.wireframeLinewidth;if(D.wireframeLinecap!==void 0)this.wireframeLinecap=D.wireframeLinecap;if(D.wireframeLinejoin!==void 0)this.wireframeLinejoin=D.wireframeLinejoin;if(D.rotation!==void 0)this.rotation=D.rotation;if(D.linewidth!==void 0)this.linewidth=D.linewidth;if(D.linecap!==void 0)this.linecap=D.linecap;if(D.linejoin!==void 0)this.linejoin=D.linejoin;if(D.dashSize!==void 0)this.dashSize=D.dashSize;if(D.gapSize!==void 0)this.gapSize=D.gapSize;if(D.scale!==void 0)this.scale=D.scale;if(D.polygonOffset!==void 0)this.polygonOffset=D.polygonOffset;if(D.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=D.polygonOffsetFactor;if(D.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=D.polygonOffsetUnits;if(D.dithering!==void 0)this.dithering=D.dithering;if(D.alphaToCoverage!==void 0)this.alphaToCoverage=D.alphaToCoverage;if(D.premultipliedAlpha!==void 0)this.premultipliedAlpha=D.premultipliedAlpha;if(D.forceSinglePass!==void 0)this.forceSinglePass=D.forceSinglePass;if(D.allowOverride!==void 0)this.allowOverride=D.allowOverride;if(D.visible!==void 0)this.visible=D.visible;if(D.toneMapped!==void 0)this.toneMapped=D.toneMapped;if(D.userData!==void 0)this.userData=D.userData;if(D.vertexColors!==void 0)if(typeof D.vertexColors==="number")this.vertexColors=D.vertexColors>0;else this.vertexColors=D.vertexColors;if(D.size!==void 0)this.size=D.size;if(D.sizeAttenuation!==void 0)this.sizeAttenuation=D.sizeAttenuation;if(D.map!==void 0)this.map=$[D.map]||null;if(D.matcap!==void 0)this.matcap=$[D.matcap]||null;if(D.alphaMap!==void 0)this.alphaMap=$[D.alphaMap]||null;if(D.bumpMap!==void 0)this.bumpMap=$[D.bumpMap]||null;if(D.bumpScale!==void 0)this.bumpScale=D.bumpScale;if(D.normalMap!==void 0)this.normalMap=$[D.normalMap]||null;if(D.normalMapType!==void 0)this.normalMapType=D.normalMapType;if(D.normalScale!==void 0){let Y=D.normalScale;if(Array.isArray(Y)===!1)Y=[Y,Y];this.normalScale=new f7().fromArray(Y)}if(D.displacementMap!==void 0)this.displacementMap=$[D.displacementMap]||null;if(D.displacementScale!==void 0)this.displacementScale=D.displacementScale;if(D.displacementBias!==void 0)this.displacementBias=D.displacementBias;if(D.roughnessMap!==void 0)this.roughnessMap=$[D.roughnessMap]||null;if(D.metalnessMap!==void 0)this.metalnessMap=$[D.metalnessMap]||null;if(D.emissiveMap!==void 0)this.emissiveMap=$[D.emissiveMap]||null;if(D.emissiveIntensity!==void 0)this.emissiveIntensity=D.emissiveIntensity;if(D.specularMap!==void 0)this.specularMap=$[D.specularMap]||null;if(D.specularIntensityMap!==void 0)this.specularIntensityMap=$[D.specularIntensityMap]||null;if(D.specularColorMap!==void 0)this.specularColorMap=$[D.specularColorMap]||null;if(D.envMap!==void 0)this.envMap=$[D.envMap]||null;if(D.envMapRotation!==void 0)this.envMapRotation.fromArray(D.envMapRotation);if(D.envMapIntensity!==void 0)this.envMapIntensity=D.envMapIntensity;if(D.reflectivity!==void 0)this.reflectivity=D.reflectivity;if(D.refractionRatio!==void 0)this.refractionRatio=D.refractionRatio;if(D.lightMap!==void 0)this.lightMap=$[D.lightMap]||null;if(D.lightMapIntensity!==void 0)this.lightMapIntensity=D.lightMapIntensity;if(D.aoMap!==void 0)this.aoMap=$[D.aoMap]||null;if(D.aoMapIntensity!==void 0)this.aoMapIntensity=D.aoMapIntensity;if(D.gradientMap!==void 0)this.gradientMap=$[D.gradientMap]||null;if(D.clearcoatMap!==void 0)this.clearcoatMap=$[D.clearcoatMap]||null;if(D.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=$[D.clearcoatRoughnessMap]||null;if(D.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=$[D.clearcoatNormalMap]||null;if(D.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new f7().fromArray(D.clearcoatNormalScale);if(D.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=$[D.diffuseRoughnessMap]||null;if(D.iridescenceMap!==void 0)this.iridescenceMap=$[D.iridescenceMap]||null;if(D.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=$[D.iridescenceThicknessMap]||null;if(D.transmissionMap!==void 0)this.transmissionMap=$[D.transmissionMap]||null;if(D.thicknessMap!==void 0)this.thicknessMap=$[D.thicknessMap]||null;if(D.anisotropyMap!==void 0)this.anisotropyMap=$[D.anisotropyMap]||null;if(D.sheenColorMap!==void 0)this.sheenColorMap=$[D.sheenColorMap]||null;if(D.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=$[D.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(D){this.name=D.name,this.blending=D.blending,this.side=D.side,this.vertexColors=D.vertexColors,this.opacity=D.opacity,this.transparent=D.transparent,this.blendSrc=D.blendSrc,this.blendDst=D.blendDst,this.blendEquation=D.blendEquation,this.blendSrcAlpha=D.blendSrcAlpha,this.blendDstAlpha=D.blendDstAlpha,this.blendEquationAlpha=D.blendEquationAlpha,this.blendColor.copy(D.blendColor),this.blendAlpha=D.blendAlpha,this.depthFunc=D.depthFunc,this.depthTest=D.depthTest,this.depthWrite=D.depthWrite,this.stencilWriteMask=D.stencilWriteMask,this.stencilFunc=D.stencilFunc,this.stencilRef=D.stencilRef,this.stencilFuncMask=D.stencilFuncMask,this.stencilFail=D.stencilFail,this.stencilZFail=D.stencilZFail,this.stencilZPass=D.stencilZPass,this.stencilWrite=D.stencilWrite;let $=D.clippingPlanes,Y=null;if($!==null){let X=$.length;Y=Array(X);for(let N=0;N!==X;++N)Y[N]=$[N].clone()}return this.clippingPlanes=Y,this.clipIntersection=D.clipIntersection,this.clipShadows=D.clipShadows,this.shadowSide=D.shadowSide,this.colorWrite=D.colorWrite,this.precision=D.precision,this.polygonOffset=D.polygonOffset,this.polygonOffsetFactor=D.polygonOffsetFactor,this.polygonOffsetUnits=D.polygonOffsetUnits,this.dithering=D.dithering,this.alphaTest=D.alphaTest,this.alphaHash=D.alphaHash,this.alphaToCoverage=D.alphaToCoverage,this.premultipliedAlpha=D.premultipliedAlpha,this.forceSinglePass=D.forceSinglePass,this.allowOverride=D.allowOverride,this.visible=D.visible,this.toneMapped=D.toneMapped,this.userData=JSON.parse(JSON.stringify(D.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(D){if(D===!0)this.version++}}var g5=new n,C$=new n,SD=new n,wD=new n;class K4{constructor(D=new n,$=new n(0,0,-1)){this.origin=D,this.direction=$}set(D,$){return this.origin.copy(D),this.direction.copy($),this}copy(D){return this.origin.copy(D.origin),this.direction.copy(D.direction),this}at(D,$){return $.copy(this.origin).addScaledVector(this.direction,D)}lookAt(D){return this.direction.copy(D).sub(this.origin).normalize(),this}recast(D){return this.origin.copy(this.at(D,g5)),this}closestPointToPoint(D,$){$.subVectors(D,this.origin);let Y=$.dot(this.direction);if(Y<0)return $.copy(this.origin);return $.copy(this.origin).addScaledVector(this.direction,Y)}distanceToPoint(D){return Math.sqrt(this.distanceSqToPoint(D))}distanceSqToPoint(D){let $=g5.subVectors(D,this.origin).dot(this.direction);if($<0)return this.origin.distanceToSquared(D);return g5.copy(this.origin).addScaledVector(this.direction,$),g5.distanceToSquared(D)}distanceSqToSegment(D,$,Y,X){C$.copy(D).add($).multiplyScalar(0.5),SD.copy($).sub(D).normalize(),wD.copy(this.origin).sub(C$);let N=D.distanceTo($)*0.5,K=-this.direction.dot(SD),M=wD.dot(this.direction),J=-wD.dot(SD),L=wD.lengthSq(),Q=Math.abs(1-K*K),H,Z,W,F;if(Q>0)if(H=K*J-M,Z=K*M-J,F=N*Q,H>=0)if(Z>=-F)if(Z<=F){let B=1/Q;H*=B,Z*=B,W=H*(H+K*Z+2*M)+Z*(K*H+Z+2*J)+L}else Z=N,H=Math.max(0,-(K*Z+M)),W=-H*H+Z*(Z+2*J)+L;else Z=-N,H=Math.max(0,-(K*Z+M)),W=-H*H+Z*(Z+2*J)+L;else if(Z<=-F)H=Math.max(0,-(-K*N+M)),Z=H>0?-N:Math.min(Math.max(-N,-J),N),W=-H*H+Z*(Z+2*J)+L;else if(Z<=F)H=0,Z=Math.min(Math.max(-N,-J),N),W=Z*(Z+2*J)+L;else H=Math.max(0,-(K*N+M)),Z=H>0?N:Math.min(Math.max(-N,-J),N),W=-H*H+Z*(Z+2*J)+L;else Z=K>0?-N:N,H=Math.max(0,-(K*Z+M)),W=-H*H+Z*(Z+2*J)+L;if(Y)Y.copy(this.origin).addScaledVector(this.direction,H);if(X)X.copy(C$).addScaledVector(SD,Z);return W}intersectSphere(D,$){if(D.radius<0)return null;g5.subVectors(D.center,this.origin);let Y=g5.dot(this.direction),X=g5.dot(g5)-Y*Y,N=D.radius*D.radius;if(X>N)return null;let K=Math.sqrt(N-X),M=Y-K,J=Y+K;if(J<0)return null;if(M<0)return this.at(J,$);return this.at(M,$)}intersectsSphere(D){if(D.radius<0)return!1;return this.distanceSqToPoint(D.center)<=D.radius*D.radius}distanceToPlane(D){let $=D.normal.dot(this.direction);if($===0){if(D.distanceToPoint(this.origin)===0)return 0;return null}let Y=-(this.origin.dot(D.normal)+D.constant)/$;return Y>=0?Y:null}intersectPlane(D,$){let Y=this.distanceToPlane(D);if(Y===null)return null;return this.at(Y,$)}intersectsPlane(D){let $=D.distanceToPoint(this.origin);if($===0)return!0;if(D.normal.dot(this.direction)*$<0)return!0;return!1}intersectBox(D,$){let Y,X,N,K,M,J,L=1/this.direction.x,Q=1/this.direction.y,H=1/this.direction.z,Z=this.origin;if(L>=0)Y=(D.min.x-Z.x)*L,X=(D.max.x-Z.x)*L;else Y=(D.max.x-Z.x)*L,X=(D.min.x-Z.x)*L;if(Q>=0)N=(D.min.y-Z.y)*Q,K=(D.max.y-Z.y)*Q;else N=(D.max.y-Z.y)*Q,K=(D.min.y-Z.y)*Q;if(Y>K||N>X)return null;if(N>Y||isNaN(Y))Y=N;if(K<X||isNaN(X))X=K;if(H>=0)M=(D.min.z-Z.z)*H,J=(D.max.z-Z.z)*H;else M=(D.max.z-Z.z)*H,J=(D.min.z-Z.z)*H;if(Y>J||M>X)return null;if(M>Y||Y!==Y)Y=M;if(J<X||X!==X)X=J;if(X<0)return null;return this.at(Y>=0?Y:X,$)}intersectsBox(D){return this.intersectBox(D,g5)!==null}intersectTriangle(D,$,Y,X,N){let K=this.origin,M=this.direction,J=M.x,L=M.y,Q=M.z,H=D.x-K.x,Z=D.y-K.y,W=D.z-K.z,F=$.x-K.x,B=$.y-K.y,O=$.z-K.z,U=Y.x-K.x,E=Y.y-K.y,R=Y.z-K.z,q=Math.abs(J),C=Math.abs(L),I=Math.abs(Q),_,G,P,S,z,A,w,V,T,y,k,v;if(q>=C&&q>=I)if(P=J,A=H,T=F,v=U,J>=0)_=L,G=Q,S=Z,z=W,w=B,V=O,y=E,k=R;else _=Q,G=L,S=W,z=Z,w=O,V=B,y=R,k=E;else if(C>=I)if(P=L,A=Z,T=B,v=E,L>=0)_=Q,G=J,S=W,z=H,w=O,V=F,y=R,k=U;else _=J,G=Q,S=H,z=W,w=F,V=O,y=U,k=R;else if(P=Q,A=W,T=O,v=R,Q>=0)_=J,G=L,S=H,z=Z,w=F,V=B,y=U,k=E;else _=L,G=J,S=Z,z=H,w=B,V=F,y=E,k=U;if(P===0)return null;let l=_/P,b=G/P,p=1/P,d=S-l*A,g=z-b*A,m=w-l*T,a=V-b*T,c=y-l*v,f=k-b*v,E6=c*a-f*m,N6=d*f-g*c,W6=m*g-a*d;if(X){if(E6<0||N6<0||W6<0)return null}else if((E6<0||N6<0||W6<0)&&(E6>0||N6>0||W6>0))return null;let A6=E6+N6+W6;if(A6===0)return null;let h6=p*(E6*A+N6*T+W6*v);if(A6>0?h6<0:h6>0)return null;return this.at(h6/A6,N)}applyMatrix4(D){return this.origin.applyMatrix4(D),this.direction.transformDirection(D),this}equals(D){return D.origin.equals(this.origin)&&D.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class t0 extends f2{constructor(D){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new O7(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new O5,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(D)}copy(D){return super.copy(D),this.color.copy(D.color),this.map=D.map,this.lightMap=D.lightMap,this.lightMapIntensity=D.lightMapIntensity,this.aoMap=D.aoMap,this.aoMapIntensity=D.aoMapIntensity,this.specularMap=D.specularMap,this.alphaMap=D.alphaMap,this.envMap=D.envMap,this.envMapRotation.copy(D.envMapRotation),this.combine=D.combine,this.reflectivity=D.reflectivity,this.refractionRatio=D.refractionRatio,this.wireframe=D.wireframe,this.wireframeLinewidth=D.wireframeLinewidth,this.wireframeLinecap=D.wireframeLinecap,this.wireframeLinejoin=D.wireframeLinejoin,this.fog=D.fog,this}}var nX=new A7,I2=new K4,jD=new n5,iX=new n,vD=new n,fD=new n,yD=new n,B$=new n,bD=new n,oX=new n,hD=new n;class a7 extends P3{constructor(D=new Y3,$=new t0){super();this.isMesh=!0,this.type="Mesh",this.geometry=D,this.material=$,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(D,$){if(super.copy(D,$),D.morphTargetInfluences!==void 0)this.morphTargetInfluences=D.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(D.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},D.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(D.material)?D.material.slice():D.material,this.geometry=D.geometry,this}updateMorphTargets(){let $=this.geometry.morphAttributes,Y=Object.keys($);if(Y.length>0){let X=$[Y[0]];if(X!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let N=0,K=X.length;N<K;N++){let M=X[N].name||String(N);this.morphTargetInfluences.push(0),this.morphTargetDictionary[M]=N}}}}getVertexPosition(D,$){let Y=this.geometry,X=Y.attributes.position,N=Y.morphAttributes.position,K=Y.morphTargetsRelative;$.fromBufferAttribute(X,D);let M=this.morphTargetInfluences;if(N&&M){bD.set(0,0,0);for(let J=0,L=N.length;J<L;J++){let Q=M[J],H=N[J];if(Q===0)continue;if(B$.fromBufferAttribute(H,D),K)bD.addScaledVector(B$,Q);else bD.addScaledVector(B$.sub($),Q)}$.add(bD)}return $}intersectsFrustum(D){return D.intersectsObject(this)}raycast(D,$){let Y=this.geometry,X=this.material,N=this.matrixWorld;if(X===void 0)return;if(Y.boundingSphere===null)Y.computeBoundingSphere();if(jD.copy(Y.boundingSphere),jD.applyMatrix4(N),I2.copy(D.ray).recast(D.near),jD.containsPoint(I2.origin)===!1){if(I2.intersectSphere(jD,iX)===null)return;if(I2.origin.distanceToSquared(iX)>(D.far-D.near)**2)return}if(nX.copy(N).invert(),I2.copy(D.ray).applyMatrix4(nX),Y.boundingBox!==null){if(I2.intersectsBox(Y.boundingBox)===!1)return}this._computeIntersections(D,$,I2)}_computeIntersections(D,$,Y){let X,N=this.geometry,K=this.material,M=N.index,J=N.attributes.position,L=N.attributes.uv,Q=N.attributes.uv1,H=N.attributes.normal,Z=N.groups,W=N.drawRange;if(M!==null)if(Array.isArray(K))for(let F=0,B=Z.length;F<B;F++){let O=Z[F],U=K[O.materialIndex],E=Math.max(O.start,W.start),R=Math.min(M.count,Math.min(O.start+O.count,W.start+W.count));for(let q=E,C=R;q<C;q+=3){let I=M.getX(q),_=M.getX(q+1),G=M.getX(q+2);if(X=xD(this,U,D,Y,L,Q,H,I,_,G),X)X.faceIndex=Math.floor(q/3),X.face.materialIndex=O.materialIndex,$.push(X)}}else{let F=Math.max(0,W.start),B=Math.min(M.count,W.start+W.count);for(let O=F,U=B;O<U;O+=3){let E=M.getX(O),R=M.getX(O+1),q=M.getX(O+2);if(X=xD(this,K,D,Y,L,Q,H,E,R,q),X)X.faceIndex=Math.floor(O/3),$.push(X)}}else if(J!==void 0)if(Array.isArray(K))for(let F=0,B=Z.length;F<B;F++){let O=Z[F],U=K[O.materialIndex],E=Math.max(O.start,W.start),R=Math.min(J.count,Math.min(O.start+O.count,W.start+W.count));for(let q=E,C=R;q<C;q+=3){let I=q,_=q+1,G=q+2;if(X=xD(this,U,D,Y,L,Q,H,I,_,G),X)X.faceIndex=Math.floor(q/3),X.face.materialIndex=O.materialIndex,$.push(X)}}else{let F=Math.max(0,W.start),B=Math.min(J.count,W.start+W.count);for(let O=F,U=B;O<U;O+=3){let E=O,R=O+1,q=O+2;if(X=xD(this,K,D,Y,L,Q,H,E,R,q),X)X.faceIndex=Math.floor(O/3),$.push(X)}}}}function W9(D,$,Y,X,N,K,M,J){let L;if($.side===1)L=X.intersectTriangle(M,K,N,!0,J);else L=X.intersectTriangle(N,K,M,$.side===0,J);if(L===null)return null;hD.copy(J),hD.applyMatrix4(D.matrixWorld);let Q=Y.ray.origin.distanceTo(hD);if(Q<Y.near||Q>Y.far)return null;return{distance:Q,point:hD.clone(),object:D}}function xD(D,$,Y,X,N,K,M,J,L,Q){D.getVertexPosition(J,vD),D.getVertexPosition(L,fD),D.getVertexPosition(Q,yD);let H=W9(D,$,Y,X,vD,fD,yD,oX);if(H){let Z=new n;if(Q5.getBarycoord(oX,vD,fD,yD,Z),N)H.uv=Q5.getInterpolatedAttribute(N,J,L,Q,Z,new f7);if(K)H.uv1=Q5.getInterpolatedAttribute(K,J,L,Q,Z,new f7);if(M){if(H.normal=Q5.getInterpolatedAttribute(M,J,L,Q,Z,new n),H.normal.dot(X.direction)>0)H.normal.multiplyScalar(-1)}let W={a:J,b:L,c:Q,normal:new n,materialIndex:0};Q5.getNormal(vD,fD,yD,W.normal),H.face=W,H.barycoord=Z}return H}var h0=new X3,sX=new X3,aX=new X3,Z9=new X3,rX=new A7,gD=new n,F$=new n5,tX=new A7,O$=new K4;class M4 extends a7{constructor(D,$){super(D,$);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new A7,this.bindMatrixInverse=new A7,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let D=this.geometry;if(this.boundingBox===null)this.boundingBox=new z5;this.boundingBox.makeEmpty();let $=D.getAttribute("position");for(let Y=0;Y<$.count;Y++)this.getVertexPosition(Y,gD),this.boundingBox.expandByPoint(gD)}computeBoundingSphere(){let D=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new n5;this.boundingSphere.makeEmpty();let $=D.getAttribute("position");for(let Y=0;Y<$.count;Y++)this.getVertexPosition(Y,gD),this.boundingSphere.expandByPoint(gD)}copy(D,$){return super.copy(D,$),this.bindMode=D.bindMode,this.bindMatrix.copy(D.bindMatrix),this.bindMatrixInverse.copy(D.bindMatrixInverse),this.skeleton=D.skeleton,this.boundingBox=D.boundingBox!==null?D.boundingBox.clone():null,this.boundingSphere=D.boundingSphere!==null?D.boundingSphere.clone():null,this}raycast(D,$){let Y=this.material,X=this.matrixWorld;if(Y===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(F$.copy(this.boundingSphere),F$.applyMatrix4(X),D.ray.intersectsSphere(F$)===!1)return;if(tX.copy(X).invert(),O$.copy(D.ray).applyMatrix4(tX),this.boundingBox!==null){if(O$.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(D,$,O$)}getVertexPosition(D,$){return super.getVertexPosition(D,$),this.applyBoneTransform(D,$),$}bind(D,$){if(this.skeleton=D,$===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),$=this.matrixWorld;this.bindMatrix.copy($),this.bindMatrixInverse.copy($).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let D=new X3,$=this.geometry.attributes.skinWeight;for(let Y=0,X=$.count;Y<X;Y++){D.fromBufferAttribute($,Y);let N=1/D.manhattanLength();if(N!==1/0)D.multiplyScalar(N);else D.set(1,0,0,0);$.setXYZW(Y,D.x,D.y,D.z,D.w)}}updateMatrixWorld(D){if(super.updateMatrixWorld(D),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else P7("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(D,$){let Y=this.skeleton,X=this.geometry;if(sX.fromBufferAttribute(X.attributes.skinIndex,D),aX.fromBufferAttribute(X.attributes.skinWeight,D),$.isVector4)h0.copy($),$.set(0,0,0,0);else h0.set($.x,$.y,$.z,1),$.set(0,0,0);h0.applyMatrix4(this.bindMatrix);for(let N=0;N<4;N++){let K=aX.getComponent(N);if(K!==0){let M=sX.getComponent(N);rX.multiplyMatrices(Y.bones[M].matrixWorld,Y.boneInverses[M]),$.addScaledVector(Z9.copy(h0).applyMatrix4(rX),K)}}if($.isVector4)$.w=h0.w;return $.applyMatrix4(this.bindMatrixInverse)}}class e0 extends P3{constructor(){super();this.isBone=!0,this.type="Bone"}}class M5 extends y3{constructor(D=null,$=1,Y=1,X,N,K,M,J,L=1003,Q=1003,H,Z){super(null,K,M,J,L,Q,X,N,H,Z);this.isDataTexture=!0,this.image={data:D,width:$,height:Y},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var eX=new A7,G9=new A7;class DD{constructor(D=[],$=[]){this.uuid=Z2(),this.bones=D.slice(0),this.boneInverses=$,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let D=this.bones,$=this.boneInverses;if(this.boneMatrices=new Float32Array(D.length*16),$.length===0)this.calculateInverses();else if(D.length!==$.length){P7("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let Y=0,X=this.bones.length;Y<X;Y++)this.boneInverses.push(new A7)}}calculateInverses(){this.boneInverses.length=0;for(let D=0,$=this.bones.length;D<$;D++){let Y=new A7;if(this.bones[D])Y.copy(this.bones[D].matrixWorld).invert();this.boneInverses.push(Y)}}pose(){for(let D=0,$=this.bones.length;D<$;D++){let Y=this.bones[D];if(Y)Y.matrixWorld.copy(this.boneInverses[D]).invert()}for(let D=0,$=this.bones.length;D<$;D++){let Y=this.bones[D];if(Y){if(Y.parent&&Y.parent.isBone)Y.matrix.copy(Y.parent.matrixWorld).invert(),Y.matrix.multiply(Y.matrixWorld);else Y.matrix.copy(Y.matrixWorld);Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)}}}update(){let D=this.bones,$=this.boneInverses,Y=this.boneMatrices,X=this.boneTexture;for(let N=0,K=D.length;N<K;N++){let M=D[N]?D[N].matrixWorld:G9;eX.multiplyMatrices(M,$[N]),eX.toArray(Y,N*16)}if(X!==null)X.needsUpdate=!0}clone(){return new DD(this.bones,this.boneInverses)}computeBoneTexture(){let D=Math.sqrt(this.bones.length*4);D=Math.ceil(D/4)*4,D=Math.max(D,4);let $=new Float32Array(D*D*4);$.set(this.boneMatrices);let Y=new M5($,D,D,1023,1015);return Y.needsUpdate=!0,this.boneMatrices=$,this.boneTexture=Y,this}getBoneByName(D){for(let $=0,Y=this.bones.length;$<Y;$++){let X=this.bones[$];if(X.name===D)return X}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null;if(this.previousBoneTexture!==null)this.previousBoneTexture.dispose(),this.previousBoneTexture=null}fromJSON(D,$){this.uuid=D.uuid;for(let Y=0,X=D.bones.length;Y<X;Y++){let N=D.bones[Y],K=$[N];if(K===void 0)P7("Skeleton: No bone found with UUID:",N),K=new e0;this.bones.push(K),this.boneInverses.push(new A7().fromArray(D.boneInverses[Y]))}return this.init(),this}toJSON(){let D={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};D.uuid=this.uuid;let $=this.bones,Y=this.boneInverses;for(let X=0,N=$.length;X<N;X++){let K=$[X];D.bones.push(K.uuid);let M=Y[X];D.boneInverses.push(M.toArray())}return D}}class U0 extends O3{constructor(D,$,Y,X=1){super(D,$,Y);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=X}copy(D){return super.copy(D),this.meshPerAttribute=D.meshPerAttribute,this}toJSON(){let D=super.toJSON();return D.meshPerAttribute=this.meshPerAttribute,D.isInstancedBufferAttribute=!0,D}}var Q0=new A7,DN=new A7,uD=[],$N=new z5,E9=new A7,x0=new a7,g0=new n5;class J4 extends a7{constructor(D,$,Y){super(D,$);this.isInstancedMesh=!0,this.instanceMatrix=new U0(new Float32Array(Y*16),16),this.instanceColor=null,this.morphTexture=null,this.count=Y,this.boundingBox=null,this.boundingSphere=null;for(let X=0;X<Y;X++)this.setMatrixAt(X,E9)}computeBoundingBox(){let D=this.geometry,$=this.count;if(this.boundingBox===null)this.boundingBox=new z5;if(D.boundingBox===null)D.computeBoundingBox();this.boundingBox.makeEmpty();for(let Y=0;Y<$;Y++)this.getMatrixAt(Y,Q0),$N.copy(D.boundingBox).applyMatrix4(Q0),this.boundingBox.union($N)}computeBoundingSphere(){let D=this.geometry,$=this.count;if(this.boundingSphere===null)this.boundingSphere=new n5;if(D.boundingSphere===null)D.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let Y=0;Y<$;Y++)this.getMatrixAt(Y,Q0),g0.copy(D.boundingSphere).applyMatrix4(Q0),this.boundingSphere.union(g0)}copy(D,$){return super.copy(D,$),this.instanceMatrix.copy(D.instanceMatrix),this.morphTexture=D.morphTexture!==null?D.morphTexture.clone():null,this.instanceColor=D.instanceColor!==null?D.instanceColor.clone():null,this.count=D.count,this.boundingBox=D.boundingBox!==null?D.boundingBox.clone():null,this.boundingSphere=D.boundingSphere!==null?D.boundingSphere.clone():null,this}getColorAt(D,$){if(this.instanceColor===null)return $.setRGB(1,1,1);else return $.fromArray(this.instanceColor.array,D*3)}getMatrixAt(D,$){return $.fromArray(this.instanceMatrix.array,D*16)}getMorphAt(D,$){let Y=$.morphTargetInfluences,X=this.morphTexture.source.data.data,N=Y.length+1,K=D*N+1;for(let M=0;M<Y.length;M++)Y[M]=X[K+M]}raycast(D,$){let Y=this.matrixWorld,X=this.count;if(x0.geometry=this.geometry,x0.material=this.material,x0.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(g0.copy(this.boundingSphere),g0.applyMatrix4(Y),D.ray.intersectsSphere(g0)===!1)return;for(let N=0;N<X;N++){this.getMatrixAt(N,Q0),DN.multiplyMatrices(Y,Q0),x0.matrixWorld=DN,x0.raycast(D,uD);for(let K=0,M=uD.length;K<M;K++){let J=uD[K];J.instanceId=N,J.object=this,$.push(J)}uD.length=0}}setColorAt(D,$){if(this.instanceColor===null)this.instanceColor=new U0(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return $.toArray(this.instanceColor.array,D*3),this}setMatrixAt(D,$){return $.toArray(this.instanceMatrix.array,D*16),this}setMorphAt(D,$){let Y=$.morphTargetInfluences,X=Y.length+1;if(this.morphTexture===null)this.morphTexture=new M5(new Float32Array(X*this.count),X,this.count,1028,1015);let N=this.morphTexture.source.data.data,K=0;for(let L=0;L<Y.length;L++)K+=Y[L];let M=this.geometry.morphTargetsRelative?1:1-K,J=X*D;return N[J]=M,N.set(Y,J+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var k2=new n5,H9=new f7(0.5,0.5),mD=new n;class m5{constructor(D=new k5,$=new k5,Y=new k5,X=new k5,N=new k5,K=new k5){this.planes=[D,$,Y,X,N,K]}set(D,$,Y,X,N,K){let M=this.planes;return M[0].copy(D),M[1].copy($),M[2].copy(Y),M[3].copy(X),M[4].copy(N),M[5].copy(K),this}copy(D){let $=this.planes;for(let Y=0;Y<6;Y++)$[Y].copy(D.planes[Y]);return this}setFromProjectionMatrix(D,$=2000,Y=!1){let X=this.planes,N=D.elements,K=N[0],M=N[1],J=N[2],L=N[3],Q=N[4],H=N[5],Z=N[6],W=N[7],F=N[8],B=N[9],O=N[10],U=N[11],E=N[12],R=N[13],q=N[14],C=N[15];if(X[0].setComponents(L-K,W-Q,U-F,C-E).normalize(),X[1].setComponents(L+K,W+Q,U+F,C+E).normalize(),X[2].setComponents(L+M,W+H,U+B,C+R).normalize(),X[3].setComponents(L-M,W-H,U-B,C-R).normalize(),Y)X[4].setComponents(J,Z,O,q).normalize(),X[5].setComponents(L-J,W-Z,U-O,C-q).normalize();else if(X[4].setComponents(L-J,W-Z,U-O,C-q).normalize(),$===2000)X[5].setComponents(L+J,W+Z,U+O,C+q).normalize();else if($===2001)X[5].setComponents(J,Z,O,q).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+$);return this}intersectsObject(D){if(D.boundingSphere!==void 0){if(D.boundingSphere===null)D.computeBoundingSphere();k2.copy(D.boundingSphere).applyMatrix4(D.matrixWorld)}else{let $=D.geometry;if($.boundingSphere===null)$.computeBoundingSphere();k2.copy($.boundingSphere).applyMatrix4(D.matrixWorld)}return this.intersectsSphere(k2)}intersectsSprite(D){k2.center.set(0,0,0);let $=H9.distanceTo(D.center);return k2.radius=0.7071067811865476+$,k2.applyMatrix4(D.matrixWorld),this.intersectsSphere(k2)}intersectsSphere(D){let $=this.planes,Y=D.center,X=-D.radius;for(let N=0;N<6;N++)if($[N].distanceToPoint(Y)<X)return!1;return!0}intersectsBox(D){let $=this.planes;for(let Y=0;Y<6;Y++){let X=$[Y];if(mD.x=X.normal.x>0?D.max.x:D.min.x,mD.y=X.normal.y>0?D.max.y:D.min.y,mD.z=X.normal.z>0?D.max.z:D.min.z,X.distanceToPoint(mD)<0)return!1}return!0}containsPoint(D){let $=this.planes;for(let Y=0;Y<6;Y++)if($[Y].distanceToPoint(D)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var YN=new A7;class L4{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(D){let $=D.cameras,Y=this._frustums;for(let X=0;X<$.length;X++){let N=$[X];if(YN.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Y[X]===void 0)Y[X]=new m5;Y[X].setFromProjectionMatrix(YN,N.coordinateSystem,N.reversedDepth)}return this._count=$.length,this}getFrustum(D){return this._frustums[D]}intersectsObject(D){let $=this._frustums;for(let Y=0;Y<this._count;Y++)if($[Y].intersectsObject(D))return!0;return!1}intersectsSprite(D){let $=this._frustums;for(let Y=0;Y<this._count;Y++)if($[Y].intersectsSprite(D))return!0;return!1}intersectsSphere(D){let $=this._frustums;for(let Y=0;Y<this._count;Y++)if($[Y].intersectsSphere(D))return!0;return!1}intersectsBox(D){let $=this._frustums;for(let Y=0;Y<this._count;Y++)if($[Y].intersectsBox(D))return!0;return!1}containsPoint(D){let $=this._frustums;for(let Y=0;Y<this._count;Y++)if($[Y].containsPoint(D))return!0;return!1}copy(D){this.coordinateSystem=D.coordinateSystem;let $=this._frustums,Y=D._frustums;for(let X=0;X<D._count;X++){if($[X]===void 0)$[X]=new m5;$[X].copy(Y[X])}return this._count=D._count,this}clone(){return new L4().copy(this)}}class Q4 extends y3{constructor(D=[],$=301,Y,X,N,K,M,J,L,Q){super(D,$,Y,X,N,K,M,J,L,Q);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(D){this.image=D}}class $D extends y3{constructor(D,$,Y,X,N,K,M,J,L){super(D,$,Y,X,N,K,M,J,L);this.isCanvasTexture=!0,this.needsUpdate=!0}}class E2 extends y3{constructor(D,$,Y=1014,X,N,K,M=1003,J=1003,L,Q=1026,H=1){if(Q!==1026&&Q!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let Z={width:D,height:$,depth:H};super(Z,X,N,K,M,J,Q,Y,L);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(D){return super.copy(D),this.source=new s0(Object.assign({},D.image)),this.compareFunction=D.compareFunction,this}toJSON(D){let $=super.toJSON(D);return $.compareFunction=this.compareFunction,$}}class W4 extends E2{constructor(D,$=1014,Y=301,X,N,K=1003,M=1003,J,L=1026){let Q={width:D,height:D,depth:1},H=[Q,Q,Q,Q,Q,Q];super(D,D,$,Y,X,N,K,M,J,L);this.image=H,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(D){this.image=D}}class Z4 extends y3{constructor(D=null){super();this.sourceTexture=D,this.isExternalTexture=!0}copy(D){return super.copy(D),this.sourceTexture=D.sourceTexture,this}}class _0 extends Y3{constructor(D=1,$=1,Y=1,X=1,N=1,K=1){super();this.type="BoxGeometry",this.parameters={width:D,height:$,depth:Y,widthSegments:X,heightSegments:N,depthSegments:K};let M=this;X=Math.floor(X),N=Math.floor(N),K=Math.floor(K);let J=[],L=[],Q=[],H=[],Z=0,W=0;F("z","y","x",-1,-1,Y,$,D,K,N,0),F("z","y","x",1,-1,Y,$,-D,K,N,1),F("x","z","y",1,1,D,Y,$,X,K,2),F("x","z","y",1,-1,D,Y,-$,X,K,3),F("x","y","z",1,-1,D,$,Y,X,N,4),F("x","y","z",-1,-1,D,$,-Y,X,N,5),this.setIndex(J),this.setAttribute("position",new d7(L,3)),this.setAttribute("normal",new d7(Q,3)),this.setAttribute("uv",new d7(H,2));function F(B,O,U,E,R,q,C,I,_,G,P){let S=q/_,z=C/G,A=q/2,w=C/2,V=I/2,T=_+1,y=G+1,k=0,v=0,l=new n;for(let b=0;b<y;b++){let p=b*z-w;for(let d=0;d<T;d++){let g=d*S-A;l[B]=g*E,l[O]=p*R,l[U]=V,L.push(l.x,l.y,l.z),l[B]=0,l[O]=0,l[U]=I>0?1:-1,Q.push(l.x,l.y,l.z),H.push(d/_),H.push(1-b/G),k+=1}}for(let b=0;b<G;b++)for(let p=0;p<_;p++){let d=Z+p+T*b,g=Z+p+T*(b+1),m=Z+(p+1)+T*(b+1),a=Z+(p+1)+T*b;J.push(d,g,a),J.push(g,m,a),v+=6}M.addGroup(W,v,P),W+=v,Z+=k}}copy(D){return super.copy(D),this.parameters=Object.assign({},D.parameters),this}static fromJSON(D){return new _0(D.width,D.height,D.depth,D.widthSegments,D.heightSegments,D.depthSegments)}}class y2 extends Y3{constructor(D=1,$=1,Y=1,X=1){super();this.type="PlaneGeometry",this.parameters={width:D,height:$,widthSegments:Y,heightSegments:X};let N=D/2,K=$/2,M=Math.floor(Y),J=Math.floor(X),L=M+1,Q=J+1,H=D/M,Z=$/J,W=[],F=[],B=[],O=[];for(let U=0;U<Q;U++){let E=U*Z-K;for(let R=0;R<L;R++){let q=R*H-N;F.push(q,-E,0),B.push(0,0,1),O.push(R/M),O.push(1-U/J)}}for(let U=0;U<J;U++)for(let E=0;E<M;E++){let R=E+L*U,q=E+L*(U+1),C=E+1+L*(U+1),I=E+1+L*U;W.push(R,q,I),W.push(q,C,I)}this.setIndex(W),this.setAttribute("position",new d7(F,3)),this.setAttribute("normal",new d7(B,3)),this.setAttribute("uv",new d7(O,2))}copy(D){return super.copy(D),this.parameters=Object.assign({},D.parameters),this}static fromJSON(D){return new y2(D.width,D.height,D.widthSegments,D.heightSegments)}}class YD extends Y3{constructor(D=1,$=32,Y=16,X=0,N=Math.PI*2,K=0,M=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:D,widthSegments:$,heightSegments:Y,phiStart:X,phiLength:N,thetaStart:K,thetaLength:M},$=Math.max(3,Math.floor($)),Y=Math.max(2,Math.floor(Y));let J=Math.min(K+M,Math.PI),L=0,Q=[],H=new n,Z=new n,W=[],F=[],B=[],O=[];for(let U=0;U<=Y;U++){let E=[],R=U/Y,q=K+R*M,C=D*Math.cos(q),I=Math.sqrt(D*D-C*C),_=0;if(U===0&&K===0)_=0.5/$;else if(U===Y&&J===Math.PI)_=-0.5/$;for(let G=0;G<=$;G++){let P=G/$,S=X+P*N;H.x=-I*Math.cos(S),H.y=C,H.z=I*Math.sin(S),F.push(H.x,H.y,H.z),Z.copy(H).normalize(),B.push(Z.x,Z.y,Z.z),O.push(P+_,1-R),E.push(L++)}Q.push(E)}for(let U=0;U<Y;U++)for(let E=0;E<$;E++){let R=Q[U][E+1],q=Q[U][E],C=Q[U+1][E],I=Q[U+1][E+1];if(U!==0||K>0)W.push(R,q,I);if(U!==Y-1||J<Math.PI)W.push(q,C,I)}this.setIndex(W),this.setAttribute("position",new d7(F,3)),this.setAttribute("normal",new d7(B,3)),this.setAttribute("uv",new d7(O,2))}copy(D){return super.copy(D),this.parameters=Object.assign({},D.parameters),this}static fromJSON(D){return new YD(D.radius,D.widthSegments,D.heightSegments,D.phiStart,D.phiLength,D.thetaStart,D.thetaLength)}}function b2(D){let $={};for(let Y in D){$[Y]={};for(let X in D[Y]){let N=D[Y][X];if(XN(N))if(N.isRenderTargetTexture)P7("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),$[Y][X]=null;else $[Y][X]=N.clone();else if(Array.isArray(N))if(XN(N[0])){let K=[];for(let M=0,J=N.length;M<J;M++)K[M]=N[M].clone();$[Y][X]=K}else $[Y][X]=N.slice();else $[Y][X]=N}}return $}function i3(D){let $={};for(let Y=0;Y<D.length;Y++){let X=b2(D[Y]);for(let N in X)$[N]=X[N]}return $}function XN(D){return D&&(D.isColor||D.isMatrix3||D.isMatrix4||D.isVector2||D.isVector3||D.isVector4||D.isTexture||D.isQuaternion)}function U9(D){let $=[];for(let Y=0;Y<D.length;Y++)$.push(D[Y].clone());return $}function VY(D){let $=D.getRenderTarget();if($===null)return D.outputColorSpace;if($.isXRRenderTarget===!0)return $.texture.colorSpace;return n7.workingColorSpace}var W8={clone:b2,merge:i3},C9=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,B9=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class E3 extends f2{constructor(D){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=C9,this.fragmentShader=B9,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,D!==void 0)this.setValues(D)}copy(D){return super.copy(D),this.fragmentShader=D.fragmentShader,this.vertexShader=D.vertexShader,this.uniforms=b2(D.uniforms),this.uniformsGroups=U9(D.uniformsGroups),this.defines=Object.assign({},D.defines),this.wireframe=D.wireframe,this.wireframeLinewidth=D.wireframeLinewidth,this.fog=D.fog,this.lights=D.lights,this.clipping=D.clipping,this.extensions=Object.assign({},D.extensions),this.glslVersion=D.glslVersion,this.defaultAttributeValues=Object.assign({},D.defaultAttributeValues),this.index0AttributeName=D.index0AttributeName,this.uniformsNeedUpdate=D.uniformsNeedUpdate,this}toJSON(D){let $=super.toJSON(D);$.glslVersion=this.glslVersion,$.uniforms={};for(let X in this.uniforms){let K=this.uniforms[X].value;if(K&&K.isTexture)$.uniforms[X]={type:"t",value:K.toJSON(D).uuid};else if(K&&K.isColor)$.uniforms[X]={type:"c",value:K.getHex()};else if(K&&K.isVector2)$.uniforms[X]={type:"v2",value:K.toArray()};else if(K&&K.isVector3)$.uniforms[X]={type:"v3",value:K.toArray()};else if(K&&K.isVector4)$.uniforms[X]={type:"v4",value:K.toArray()};else if(K&&K.isMatrix3)$.uniforms[X]={type:"m3",value:K.toArray()};else if(K&&K.isMatrix4)$.uniforms[X]={type:"m4",value:K.toArray()};else $.uniforms[X]={value:K}}if(Object.keys(this.defines).length>0)$.defines=this.defines;$.vertexShader=this.vertexShader,$.fragmentShader=this.fragmentShader,$.lights=this.lights,$.clipping=this.clipping;let Y={};for(let X in this.extensions)if(this.extensions[X]===!0)Y[X]=!0;if(Object.keys(Y).length>0)$.extensions=Y;return $}fromJSON(D,$){if(super.fromJSON(D,$),D.uniforms!==void 0)for(let Y in D.uniforms){let X=D.uniforms[Y];switch(this.uniforms[Y]={},X.type){case"t":this.uniforms[Y].value=$[X.value]||null;break;case"c":this.uniforms[Y].value=new O7().setHex(X.value);break;case"v2":this.uniforms[Y].value=new f7().fromArray(X.value);break;case"v3":this.uniforms[Y].value=new n().fromArray(X.value);break;case"v4":this.uniforms[Y].value=new X3().fromArray(X.value);break;case"m3":this.uniforms[Y].value=new y7().fromArray(X.value);break;case"m4":this.uniforms[Y].value=new A7().fromArray(X.value);break;default:this.uniforms[Y].value=X.value}}if(D.defines!==void 0)this.defines=D.defines;if(D.vertexShader!==void 0)this.vertexShader=D.vertexShader;if(D.fragmentShader!==void 0)this.fragmentShader=D.fragmentShader;if(D.glslVersion!==void 0)this.glslVersion=D.glslVersion;if(D.extensions!==void 0)for(let Y in D.extensions)this.extensions[Y]=D.extensions[Y];if(D.lights!==void 0)this.lights=D.lights;if(D.clipping!==void 0)this.clipping=D.clipping;return this}}class IY extends E3{constructor(D){super(D);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Z5 extends f2{constructor(D){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new O7(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new O7(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new f7(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new O5,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(D)}copy(D){return super.copy(D),this.defines={STANDARD:""},this.color.copy(D.color),this.roughness=D.roughness,this.metalness=D.metalness,this.map=D.map,this.lightMap=D.lightMap,this.lightMapIntensity=D.lightMapIntensity,this.aoMap=D.aoMap,this.aoMapIntensity=D.aoMapIntensity,this.emissive.copy(D.emissive),this.emissiveMap=D.emissiveMap,this.emissiveIntensity=D.emissiveIntensity,this.bumpMap=D.bumpMap,this.bumpScale=D.bumpScale,this.normalMap=D.normalMap,this.normalMapType=D.normalMapType,this.normalScale.copy(D.normalScale),this.displacementMap=D.displacementMap,this.displacementScale=D.displacementScale,this.displacementBias=D.displacementBias,this.roughnessMap=D.roughnessMap,this.metalnessMap=D.metalnessMap,this.alphaMap=D.alphaMap,this.envMap=D.envMap,this.envMapRotation.copy(D.envMapRotation),this.envMapIntensity=D.envMapIntensity,this.wireframe=D.wireframe,this.wireframeLinewidth=D.wireframeLinewidth,this.wireframeLinecap=D.wireframeLinecap,this.wireframeLinejoin=D.wireframeLinejoin,this.flatShading=D.flatShading,this.fog=D.fog,this}}class kY extends f2{constructor(D){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(D)}copy(D){return super.copy(D),this.depthPacking=D.depthPacking,this.map=D.map,this.alphaMap=D.alphaMap,this.displacementMap=D.displacementMap,this.displacementScale=D.displacementScale,this.displacementBias=D.displacementBias,this.wireframe=D.wireframe,this.wireframeLinewidth=D.wireframeLinewidth,this}}class TY extends f2{constructor(D){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(D)}copy(D){return super.copy(D),this.map=D.map,this.alphaMap=D.alphaMap,this.displacementMap=D.displacementMap,this.displacementScale=D.displacementScale,this.displacementBias=D.displacementBias,this}}function W0(D,$){if(!D||D.constructor===$)return D;if(typeof $.BYTES_PER_ELEMENT==="number")return new $(D);return Array.prototype.slice.call(D)}function pD(D){return D!==void 0&&D.inTangents!==void 0&&D.outTangents!==void 0}class h2{constructor(D,$,Y,X){this.parameterPositions=D,this._cachedIndex=0,this.resultBuffer=X!==void 0?X:new $.constructor(Y),this.sampleValues=$,this.valueSize=Y,this.settings=null,this.DefaultSettings_={}}evaluate(D){let $=this.parameterPositions,Y=this._cachedIndex,X=$[Y],N=$[Y-1];Y:{D:{let K;$:{X:if(!(D<X)){for(let M=Y+2;;){if(X===void 0){if(D<N)break X;return Y=$.length,this._cachedIndex=Y,this.copySampleValue_(Y-1)}if(Y===M)break;if(N=X,X=$[++Y],D<X)break D}K=$.length;break $}if(!(D>=N)){let M=$[1];if(D<M)Y=2,N=M;for(let J=Y-2;;){if(N===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Y===J)break;if(X=N,N=$[--Y-1],D>=N)break D}K=Y,Y=0;break $}break Y}while(Y<K){let M=Y+K>>>1;if(D<$[M])K=M;else Y=M+1}if(X=$[Y],N=$[Y-1],N===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(X===void 0)return Y=$.length,this._cachedIndex=Y,this.copySampleValue_(Y-1)}this._cachedIndex=Y,this.intervalChanged_(Y,N,X)}return this.interpolate_(Y,N,D,X)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(D){let $=this.resultBuffer,Y=this.sampleValues,X=this.valueSize,N=D*X;for(let K=0;K!==X;++K)$[K]=Y[N+K];return $}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class zY extends h2{constructor(D,$,Y,X){super(D,$,Y,X);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(D,$,Y){let X=this.parameterPositions,N=D-2,K=D+1,M=X[N],J=X[K];if(M===void 0)switch(this.getSettings_().endingStart){case 2401:N=D,M=2*$-Y;break;case 2402:N=X.length-2,M=$+X[N]-X[N+1];break;default:N=D,M=Y}if(J===void 0)switch(this.getSettings_().endingEnd){case 2401:K=D,J=2*Y-$;break;case 2402:K=1,J=Y+X[1]-X[0];break;default:K=D-1,J=$}let L=(Y-$)*0.5,Q=this.valueSize;this._weightPrev=L/($-M),this._weightNext=L/(J-Y),this._offsetPrev=N*Q,this._offsetNext=K*Q}interpolate_(D,$,Y,X){let N=this.resultBuffer,K=this.sampleValues,M=this.valueSize,J=D*M,L=J-M,Q=this._offsetPrev,H=this._offsetNext,Z=this._weightPrev,W=this._weightNext,F=(Y-$)/(X-$),B=F*F,O=B*F,U=-Z*O+2*Z*B-Z*F,E=(1+Z)*O+(-1.5-2*Z)*B+(-0.5+Z)*F+1,R=(-1-W)*O+(1.5+W)*B+0.5*F,q=W*O-W*B;for(let C=0;C!==M;++C)N[C]=U*K[Q+C]+E*K[L+C]+R*K[J+C]+q*K[H+C];return N}}class SY extends h2{constructor(D,$,Y,X){super(D,$,Y,X)}interpolate_(D,$,Y,X){let N=this.resultBuffer,K=this.sampleValues,M=this.valueSize,J=D*M,L=J-M,Q=(Y-$)/(X-$),H=1-Q;for(let Z=0;Z!==M;++Z)N[Z]=K[L+Z]*H+K[J+Z]*Q;return N}}class wY extends h2{constructor(D,$,Y,X){super(D,$,Y,X)}interpolate_(D){return this.copySampleValue_(D-1)}}class jY extends h2{interpolate_(D,$,Y,X){let N=this.resultBuffer,K=this.sampleValues,M=this.valueSize,J=D*M,L=J-M,Q=this.inTangents,H=this.outTangents;if(!Q||!H){let F=(Y-$)/(X-$),B=1-F;for(let O=0;O!==M;++O)N[O]=K[L+O]*B+K[J+O]*F;return N}let Z=M*2,W=D-1;for(let F=0;F!==M;++F){let B=K[L+F],O=K[J+F],U=W*Z+F*2,E=H[U],R=H[U+1],q=D*Z+F*2,C=Q[q],I=Q[q+1],_=O9(Y,$,E,C,X);N[F]=Z8(_,B,R,I,O)}return N}}function Z8(D,$,Y,X,N){let K=1-D;return K*K*K*$+3*K*K*D*Y+3*K*D*D*X+D*D*D*N}function F9(D,$,Y,X,N){let K=1-D;return 3*K*K*(Y-$)+6*K*D*(X-Y)+3*D*D*(N-X)}function O9(D,$,Y,X,N){let K=(D-$)/(N-$);for(let M=0;M<8;M++){let J=Z8(K,$,Y,X,N)-D;if(Math.abs(J)<0.0000000001)break;let L=F9(K,$,Y,X,N);if(Math.abs(L)<0.0000000001)break;K=Math.max(0,Math.min(1,K-J/L))}return K}class G5{constructor(D,$,Y,X){if(D===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if($===void 0||$.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+D);this.name=D,this.times=W0($,this.TimeBufferType),this.values=W0(Y,this.ValueBufferType),this.setInterpolation(X||this.DefaultInterpolation)}static toJSON(D){let $=D.constructor,Y;if($.toJSON!==this.toJSON)Y=$.toJSON(D);else{Y={name:D.name,times:W0(D.times,Array),values:W0(D.values,Array)};let X=D.getInterpolation();if(X!==D.DefaultInterpolation)Y.interpolation=X;if(pD(D.settings))Y.settings={inTangents:W0(D.settings.inTangents,Array),outTangents:W0(D.settings.outTangents,Array)}}return Y.type=D.ValueTypeName,Y}InterpolantFactoryMethodDiscrete(D){return new wY(this.times,this.values,this.getValueSize(),D)}InterpolantFactoryMethodLinear(D){return new SY(this.times,this.values,this.getValueSize(),D)}InterpolantFactoryMethodSmooth(D){return new zY(this.times,this.values,this.getValueSize(),D)}InterpolantFactoryMethodBezier(D){let $=new jY(this.times,this.values,this.getValueSize(),D);if(this.settings)$.inTangents=this.settings.inTangents,$.outTangents=this.settings.outTangents;return $}setInterpolation(D){let $;switch(D){case 2300:$=this.InterpolantFactoryMethodDiscrete;break;case 2301:$=this.InterpolantFactoryMethodLinear;break;case 2302:$=this.InterpolantFactoryMethodSmooth;break;case 2303:$=this.InterpolantFactoryMethodBezier;break}if($===void 0){let Y="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(D!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(Y);return P7("KeyframeTrack:",Y),this}return this.createInterpolant=$,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(D){if(D!==0){let $=this.times;for(let Y=0,X=$.length;Y!==X;++Y)$[Y]+=D;if(pD(this.settings))NN(this.settings.inTangents,D),NN(this.settings.outTangents,D)}return this}scale(D){if(D!==1){let $=this.times;for(let Y=0,X=$.length;Y!==X;++Y)$[Y]*=D;if(pD(this.settings))KN(this.settings.inTangents,D),KN(this.settings.outTangents,D)}return this}trim(D,$){let Y=this.times,X=Y.length,N=0,K=X-1;while(N!==X&&Y[N]<D)++N;while(K!==-1&&Y[K]>$)--K;if(++K,N!==0||K!==X){if(N>=K)K=Math.max(K,1),N=K-1;let M=this.getValueSize();this.times=Y.slice(N,K),this.values=this.values.slice(N*M,K*M)}return this}validate(){let D=!0,$=this.getValueSize();if($-Math.floor($)!==0)z7("KeyframeTrack: Invalid value size in track.",this),D=!1;let Y=this.times,X=this.values,N=Y.length;if(N===0)z7("KeyframeTrack: Track is empty.",this),D=!1;let K=null;for(let M=0;M!==N;M++){let J=Y[M];if(typeof J==="number"&&isNaN(J)){z7("KeyframeTrack: Time is not a valid number.",this,M,J),D=!1;break}if(K!==null&&K>J){z7("KeyframeTrack: Out of order keys.",this,M,J,K),D=!1;break}K=J}if(X!==void 0){if(nK(X))for(let M=0,J=X.length;M!==J;++M){let L=X[M];if(isNaN(L)){z7("KeyframeTrack: Value is not a valid number.",this,M,L),D=!1;break}}}return D}optimize(){let D=this.times.slice(),$=this.values.slice(),Y=this.getValueSize(),X=this.getInterpolation()===2302,N=D.length-1,K=1;for(let M=1;M<N;++M){let J=!1,L=D[M],Q=D[M+1];if(L!==Q&&(M!==1||L!==D[0]))if(!X){let H=M*Y,Z=H-Y,W=H+Y;for(let F=0;F!==Y;++F){let B=$[H+F];if(B!==$[Z+F]||B!==$[W+F]){J=!0;break}}}else J=!0;if(J){if(M!==K){D[K]=D[M];let H=M*Y,Z=K*Y;for(let W=0;W!==Y;++W)$[Z+W]=$[H+W]}++K}}if(N>0){D[K]=D[N];for(let M=N*Y,J=K*Y,L=0;L!==Y;++L)$[J+L]=$[M+L];++K}if(K!==D.length)this.times=D.slice(0,K),this.values=$.slice(0,K*Y);else this.times=D,this.values=$;return this}clone(){let D=this.times.slice(),$=this.values.slice(),X=new this.constructor(this.name,D,$);if(X.createInterpolant=this.createInterpolant,pD(this.settings))X.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return X}}function NN(D,$){for(let Y=0,X=D.length;Y!==X;Y+=2)D[Y]+=$}function KN(D,$){for(let Y=0,X=D.length;Y!==X;Y+=2)D[Y]*=$}G5.prototype.ValueTypeName="";G5.prototype.TimeBufferType=Float32Array;G5.prototype.ValueBufferType=Float32Array;G5.prototype.DefaultInterpolation=2301;class x2 extends G5{constructor(D,$,Y){super(D,$,Y)}}x2.prototype.ValueTypeName="bool";x2.prototype.ValueBufferType=Array;x2.prototype.DefaultInterpolation=2300;x2.prototype.InterpolantFactoryMethodLinear=void 0;x2.prototype.InterpolantFactoryMethodSmooth=void 0;class vY extends G5{constructor(D,$,Y,X){super(D,$,Y,X)}}vY.prototype.ValueTypeName="color";class fY extends G5{constructor(D,$,Y,X){super(D,$,Y,X)}}fY.prototype.ValueTypeName="number";class yY extends h2{constructor(D,$,Y,X){super(D,$,Y,X)}interpolate_(D,$,Y,X){let N=this.resultBuffer,K=this.sampleValues,M=this.valueSize,J=(Y-$)/(X-$),L=D*M;for(let Q=L+M;L!==Q;L+=4)N3.slerpFlat(N,0,K,L-M,K,L,J);return N}}class G4 extends G5{constructor(D,$,Y,X){super(D,$,Y,X)}InterpolantFactoryMethodLinear(D){return new yY(this.times,this.values,this.getValueSize(),D)}}G4.prototype.ValueTypeName="quaternion";G4.prototype.InterpolantFactoryMethodSmooth=void 0;class g2 extends G5{constructor(D,$,Y){super(D,$,Y)}}g2.prototype.ValueTypeName="string";g2.prototype.ValueBufferType=Array;g2.prototype.DefaultInterpolation=2300;g2.prototype.InterpolantFactoryMethodLinear=void 0;g2.prototype.InterpolantFactoryMethodSmooth=void 0;class bY extends G5{constructor(D,$,Y,X){super(D,$,Y,X)}}bY.prototype.ValueTypeName="vector";class hY{constructor(D,$,Y){let X=this,N=!1,K=0,M=0,J=void 0,L=[];this.onStart=void 0,this.onLoad=D,this.onProgress=$,this.onError=Y,this._abortController=null,this.itemStart=function(Q){if(M++,N===!1){if(X.onStart!==void 0)X.onStart(Q,K,M)}N=!0},this.itemEnd=function(Q){if(K++,X.onProgress!==void 0)X.onProgress(Q,K,M);if(K===M){if(N=!1,X.onLoad!==void 0)X.onLoad()}},this.itemError=function(Q){if(X.onError!==void 0)X.onError(Q)},this.resolveURL=function(Q){if(Q=Q.normalize("NFC"),J)return J(Q);return Q},this.setURLModifier=function(Q){return J=Q,this},this.addHandler=function(Q,H){return L.push(Q,H),this},this.removeHandler=function(Q){let H=L.indexOf(Q);if(H!==-1)L.splice(H,2);return this},this.getHandler=function(Q){for(let H=0,Z=L.length;H<Z;H+=2){let W=L[H],F=L[H+1];if(W.global)W.lastIndex=0;if(W.test(Q))return F}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var G8=new hY;class xY{constructor(D){if(this.manager=D!==void 0?D:G8,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(D,$){let Y=this;return new Promise(function(X,N){Y.load(D,X,$,N)})}parse(){}setCrossOrigin(D){return this.crossOrigin=D,this}setWithCredentials(D){return this.withCredentials=D,this}setPath(D){return this.path=D,this}setResourcePath(D){return this.resourcePath=D,this}setRequestHeader(D){return this.requestHeader=D,this}setPriority(D){return this.priority=D,this}setCache(D){return this.cache=D,this}abort(){return this}}xY.DEFAULT_MATERIAL_NAME="__DEFAULT";class E4 extends P3{static registerNode(D){this.prototype._lightNode=D}constructor(D,$=1){super();this.isLight=!0,this.type="Light",this.color=new O7(D),this.intensity=$}copy(D,$){return super.copy(D,$),this.color.copy(D.color),this.intensity=D.intensity,this}toJSON(D){let $=super.toJSON(D);return $.object.color=this.color.getHex(),$.object.intensity=this.intensity,$}}class H4 extends E4{constructor(D,$,Y){super(D,Y);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(P3.DEFAULT_UP),this.updateMatrix(),this.groundColor=new O7($)}copy(D,$){return super.copy(D,$),this.groundColor.copy(D.groundColor),this}toJSON(D){let $=super.toJSON(D);return $.object.groundColor=this.groundColor.getHex(),$}}var R$=new A7,MN=new n,JN=new n;class gY{constructor(D){this.camera=D,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new f7(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new A7,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new m5,this._frameExtents=new f7(1,1),this._viewportCount=1,this._viewports=[new X3(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(D){let $=this.camera;MN.setFromMatrixPosition(D.matrixWorld),$.position.copy(MN),JN.setFromMatrixPosition(D.target.matrixWorld),$.lookAt(JN),$.updateMatrixWorld(),this._updateMatrix($,this.matrix,this._frustum)}_updateMatrix(D,$,Y,X){R$.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Y.setFromProjectionMatrix(R$,D.coordinateSystem,D.reversedDepth);let N=this._frameExtents,K=X?X.z/N.x:1,M=X?X.w/N.y:1,J=X?X.x/N.x:0,L=X?X.y/N.y:0;if(D.coordinateSystem===2001||D.reversedDepth)$.set(0.5*K,0,0,0.5*K+J,0,0.5*M,0,0.5*M+L,0,0,1,0,0,0,0,1);else $.set(0.5*K,0,0,0.5*K+J,0,0.5*M,0,0.5*M+L,0,0,0.5,0.5,0,0,0,1);$.multiply(R$)}getViewport(D){return this._viewports[D]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(D){return this.camera=D.camera.clone(),this.intensity=D.intensity,this.bias=D.bias,this.radius=D.radius,this.autoUpdate=D.autoUpdate,this.needsUpdate=D.needsUpdate,this.normalBias=D.normalBias,this.blurSamples=D.blurSamples,this.mapSize.copy(D.mapSize),this.mapType=D.mapType,this.biasNode=D.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let D={};return D.intensity=this.intensity,D.bias=this.bias,D.normalBias=this.normalBias,D.radius=this.radius,D.blurSamples=this.blurSamples,D.mapSize=this.mapSize.toArray(),D.mapType=this.mapType,D.camera=this.camera.toJSON(!1).object,delete D.camera.matrix,D}}var lD=new n,dD=new N3,I5=new n;class U4 extends P3{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new A7,this.projectionMatrix=new A7,this.projectionMatrixInverse=new A7,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(D,$){return super.copy(D,$),this.matrixWorldInverse.copy(D.matrixWorldInverse),this.projectionMatrix.copy(D.projectionMatrix),this.projectionMatrixInverse.copy(D.projectionMatrixInverse),this.coordinateSystem=D.coordinateSystem,this}getWorldDirection(D){return super.getWorldDirection(D).negate()}updateMatrixWorld(D){if(super.updateMatrixWorld(D),this.matrixWorld.decompose(lD,dD,I5),I5.x===1&&I5.y===1&&I5.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(lD,dD,I5.set(1,1,1)).invert()}updateWorldMatrix(D,$,Y=!1){if(super.updateWorldMatrix(D,$,Y),this.matrixWorld.decompose(lD,dD,I5),I5.x===1&&I5.y===1&&I5.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(lD,dD,I5.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var K2=new n,LN=new f7,QN=new f7;class $5 extends U4{constructor(D=50,$=1,Y=0.1,X=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=D,this.zoom=1,this.near=Y,this.far=X,this.focus=10,this.aspect=$,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(D,$){return super.copy(D,$),this.fov=D.fov,this.zoom=D.zoom,this.near=D.near,this.far=D.far,this.focus=D.focus,this.aspect=D.aspect,this.view=D.view===null?null:Object.assign({},D.view),this.filmGauge=D.filmGauge,this.filmOffset=D.filmOffset,this}setFocalLength(D){let $=0.5*this.getFilmHeight()/D;this.fov=cD*2*Math.atan($),this.updateProjectionMatrix()}getFocalLength(){let D=Math.tan(r4*0.5*this.fov);return 0.5*this.getFilmHeight()/D}getEffectiveFOV(){return cD*2*Math.atan(Math.tan(r4*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(D,$,Y){K2.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(K2.x,K2.y).multiplyScalar(-D/K2.z),K2.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Y.set(K2.x,K2.y).multiplyScalar(-D/K2.z)}getViewSize(D,$){return this.getViewBounds(D,LN,QN),$.subVectors(QN,LN)}setViewOffset(D,$,Y,X,N,K){if(this.aspect=D/$,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=D,this.view.fullHeight=$,this.view.offsetX=Y,this.view.offsetY=X,this.view.width=N,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let D=this.near,$=D*Math.tan(r4*0.5*this.fov)/this.zoom,Y=2*$,X=this.aspect*Y,N=-0.5*X,K=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:J,fullHeight:L}=K;N+=K.offsetX*X/J,$-=K.offsetY*Y/L,X*=K.width/J,Y*=K.height/L}let M=this.filmOffset;if(M!==0)N+=D*M/this.getFilmWidth();this.projectionMatrix.makePerspective(N,N+X,$,$-Y,D,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(D){let $=super.toJSON(D);if($.object.fov=this.fov,$.object.zoom=this.zoom,$.object.near=this.near,$.object.far=this.far,$.object.focus=this.focus,$.object.aspect=this.aspect,this.view!==null)$.object.view=Object.assign({},this.view);return $.object.filmGauge=this.filmGauge,$.object.filmOffset=this.filmOffset,$}}class H2 extends U4{constructor(D=-1,$=1,Y=1,X=-1,N=0.1,K=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=D,this.right=$,this.top=Y,this.bottom=X,this.near=N,this.far=K,this.updateProjectionMatrix()}copy(D,$){return super.copy(D,$),this.left=D.left,this.right=D.right,this.top=D.top,this.bottom=D.bottom,this.near=D.near,this.far=D.far,this.zoom=D.zoom,this.view=D.view===null?null:Object.assign({},D.view),this}setViewOffset(D,$,Y,X,N,K){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=D,this.view.fullHeight=$,this.view.offsetX=Y,this.view.offsetY=X,this.view.width=N,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let D=(this.right-this.left)/(2*this.zoom),$=(this.top-this.bottom)/(2*this.zoom),Y=(this.right+this.left)/2,X=(this.top+this.bottom)/2,N=Y-D,K=Y+D,M=X+$,J=X-$;if(this.view!==null&&this.view.enabled){let L=(this.right-this.left)/this.view.fullWidth/this.zoom,Q=(this.top-this.bottom)/this.view.fullHeight/this.zoom;N+=L*this.view.offsetX,K=N+L*this.view.width,M-=Q*this.view.offsetY,J=M-Q*this.view.height}this.projectionMatrix.makeOrthographic(N,K,M,J,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(D){let $=super.toJSON(D);if($.object.zoom=this.zoom,$.object.left=this.left,$.object.right=this.right,$.object.top=this.top,$.object.bottom=this.bottom,$.object.near=this.near,$.object.far=this.far,this.view!==null)$.object.view=Object.assign({},this.view);return $}}class E8 extends gY{constructor(){super(new H2(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class C4 extends E4{constructor(D,$){super(D,$);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(P3.DEFAULT_UP),this.updateMatrix(),this.target=new P3,this.shadow=new E8}dispose(){super.dispose(),this.shadow.dispose()}copy(D){return super.copy(D),this.target=D.target.clone(),this.shadow=D.shadow.clone(),this}toJSON(D){let $=super.toJSON(D);return $.object.shadow=this.shadow.toJSON(),$.object.target=this.target.uuid,$}}class B4 extends Y3{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(D){return super.copy(D),this.instanceCount=D.instanceCount,this}toJSON(){let D=super.toJSON();return D.instanceCount=this.instanceCount,D.isInstancedBufferGeometry=!0,D}}var Z0=-90,G0=1;class XD extends P3{constructor(D,$,Y){super();this.type="CubeCamera",this.renderTarget=Y,this.coordinateSystem=null,this.activeMipmapLevel=0;let X=new $5(Z0,G0,D,$);X.layers=this.layers,this.add(X);let N=new $5(Z0,G0,D,$);N.layers=this.layers,this.add(N);let K=new $5(Z0,G0,D,$);K.layers=this.layers,this.add(K);let M=new $5(Z0,G0,D,$);M.layers=this.layers,this.add(M);let J=new $5(Z0,G0,D,$);J.layers=this.layers,this.add(J);let L=new $5(Z0,G0,D,$);L.layers=this.layers,this.add(L)}updateCoordinateSystem(){let D=this.coordinateSystem,$=this.children.concat(),[Y,X,N,K,M,J]=$;for(let L of $)this.remove(L);if(D===2000)Y.up.set(0,1,0),Y.lookAt(1,0,0),X.up.set(0,1,0),X.lookAt(-1,0,0),N.up.set(0,0,-1),N.lookAt(0,1,0),K.up.set(0,0,1),K.lookAt(0,-1,0),M.up.set(0,1,0),M.lookAt(0,0,1),J.up.set(0,1,0),J.lookAt(0,0,-1);else if(D===2001)Y.up.set(0,-1,0),Y.lookAt(-1,0,0),X.up.set(0,-1,0),X.lookAt(1,0,0),N.up.set(0,0,1),N.lookAt(0,1,0),K.up.set(0,0,-1),K.lookAt(0,-1,0),M.up.set(0,-1,0),M.lookAt(0,0,1),J.up.set(0,-1,0),J.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+D);for(let L of $)this.add(L),L.updateMatrixWorld()}update(D,$){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Y,activeMipmapLevel:X}=this;if(this.coordinateSystem!==D.coordinateSystem)this.coordinateSystem=D.coordinateSystem,this.updateCoordinateSystem();let[N,K,M,J,L,Q]=this.children,H=D.getRenderTarget(),Z=D.getActiveCubeFace(),W=D.getActiveMipmapLevel(),F=D.xr.enabled;D.xr.enabled=!1;let B=Y.texture.mipmapsAutoUpdate;Y.texture.mipmapsAutoUpdate=!1;let O=!1;if(D.isWebGLRenderer===!0)O=D.state.buffers.depth.getReversed();else O=D.reversedDepthBuffer;if(D.setRenderTarget(Y,0,X),O&&D.autoClear===!1)D.clearDepth();if(D.render($,N),D.setRenderTarget(Y,1,X),O&&D.autoClear===!1)D.clearDepth();if(D.render($,K),D.setRenderTarget(Y,2,X),O&&D.autoClear===!1)D.clearDepth();if(D.render($,M),D.setRenderTarget(Y,3,X),O&&D.autoClear===!1)D.clearDepth();if(D.render($,J),D.setRenderTarget(Y,4,X),O&&D.autoClear===!1)D.clearDepth();if(D.render($,L),Y.texture.mipmapsAutoUpdate=B,D.setRenderTarget(Y,5,X),O&&D.autoClear===!1)D.clearDepth();D.render($,Q),D.setRenderTarget(H,Z,W),D.xr.enabled=F,Y.texture.needsPMREMUpdate=!0}}class uY extends $5{constructor(D=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=D,this.perCameraFrustumCulled=!1}}var mY="\\[\\]\\.:\\/",R9=new RegExp("["+mY+"]","g"),pY="[^"+mY+"]",q9="[^"+mY.replace("\\.","")+"]",_9=/((?:WC+[\/:])*)/.source.replace("WC",pY),P9=/(WCOD+)?/.source.replace("WCOD",q9),A9=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pY),V9=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pY),I9=new RegExp("^"+_9+P9+A9+V9+"$"),k9=["material","materials","bones","map"];class H8{constructor(D,$,Y){let X=Y||$3.parseTrackName($);this._targetGroup=D,this._bindings=D.subscribe_($,X)}getValue(D,$){this.bind();let Y=this._targetGroup.nCachedObjects_,X=this._bindings[Y];if(X!==void 0)X.getValue(D,$)}setValue(D,$){let Y=this._bindings;for(let X=this._targetGroup.nCachedObjects_,N=Y.length;X!==N;++X)Y[X].setValue(D,$)}bind(){let D=this._bindings;for(let $=this._targetGroup.nCachedObjects_,Y=D.length;$!==Y;++$)D[$].bind()}unbind(){let D=this._bindings;for(let $=this._targetGroup.nCachedObjects_,Y=D.length;$!==Y;++$)D[$].unbind()}}class $3{constructor(D,$,Y){this.path=$,this.parsedPath=Y||$3.parseTrackName($),this.node=$3.findNode(D,this.parsedPath.nodeName),this.rootNode=D,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(D,$,Y){if(!(D&&D.isAnimationObjectGroup))return new $3(D,$,Y);else return new $3.Composite(D,$,Y)}static sanitizeNodeName(D){return D.replace(/\s/g,"_").replace(R9,"")}static parseTrackName(D){let $=I9.exec(D);if($===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+D);let Y={nodeName:$[2],objectName:$[3],objectIndex:$[4],propertyName:$[5],propertyIndex:$[6]},X=Y.nodeName&&Y.nodeName.lastIndexOf(".");if(X!==void 0&&X!==-1){let N=Y.nodeName.substring(X+1);if(k9.indexOf(N)!==-1)Y.nodeName=Y.nodeName.substring(0,X),Y.objectName=N}if(Y.propertyName===null||Y.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+D);return Y}static findNode(D,$){if($===void 0||$===""||$==="."||$===-1||$===D.name||$===D.uuid)return D;if(D.skeleton){let Y=D.skeleton.getBoneByName($);if(Y!==void 0)return Y}if(D.children){let Y=function(N){for(let K=0;K<N.length;K++){let M=N[K];if(M.name===$||M.uuid===$)return M;let J=Y(M.children);if(J)return J}return null},X=Y(D.children);if(X)return X}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(D,$){D[$]=this.targetObject[this.propertyName]}_getValue_array(D,$){let Y=this.resolvedProperty;for(let X=0,N=Y.length;X!==N;++X)D[$++]=Y[X]}_getValue_arrayElement(D,$){D[$]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(D,$){this.resolvedProperty.toArray(D,$)}_setValue_direct(D,$){this.targetObject[this.propertyName]=D[$]}_setValue_direct_setNeedsUpdate(D,$){this.targetObject[this.propertyName]=D[$],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(D,$){this.targetObject[this.propertyName]=D[$],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(D,$){let Y=this.resolvedProperty;for(let X=0,N=Y.length;X!==N;++X)Y[X]=D[$++]}_setValue_array_setNeedsUpdate(D,$){let Y=this.resolvedProperty;for(let X=0,N=Y.length;X!==N;++X)Y[X]=D[$++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(D,$){let Y=this.resolvedProperty;for(let X=0,N=Y.length;X!==N;++X)Y[X]=D[$++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(D,$){this.resolvedProperty[this.propertyIndex]=D[$]}_setValue_arrayElement_setNeedsUpdate(D,$){this.resolvedProperty[this.propertyIndex]=D[$],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(D,$){this.resolvedProperty[this.propertyIndex]=D[$],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(D,$){this.resolvedProperty.fromArray(D,$)}_setValue_fromArray_setNeedsUpdate(D,$){this.resolvedProperty.fromArray(D,$),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(D,$){this.resolvedProperty.fromArray(D,$),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(D,$){this.bind(),this.getValue(D,$)}_setValue_unbound(D,$){this.bind(),this.setValue(D,$)}bind(){let D=this.node,$=this.parsedPath,Y=$.objectName,X=$.propertyName,N=$.propertyIndex;if(!D)D=$3.findNode(this.rootNode,$.nodeName),this.node=D;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!D){P7("PropertyBinding: No target node found for track: "+this.path+".");return}if(Y){let L=$.objectIndex;switch(Y){case"materials":if(!D.material){z7("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!D.material.materials){z7("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}D=D.material.materials;break;case"bones":if(!D.skeleton){z7("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}D=D.skeleton.bones;for(let Q=0;Q<D.length;Q++)if(D[Q].name===L){L=Q;break}break;case"map":if("map"in D){D=D.map;break}if(!D.material){z7("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!D.material.map){z7("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}D=D.material.map;break;default:if(D[Y]===void 0){z7("PropertyBinding: Can not bind to objectName of node undefined.",this);return}D=D[Y]}if(L!==void 0){if(D[L]===void 0){z7("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,D);return}D=D[L]}}let K=D[X];if(K===void 0){let L=$.nodeName;z7("PropertyBinding: Trying to update property for track: "+L+"."+X+" but it wasn't found.",D);return}let M=this.Versioning.None;if(this.targetObject=D,D.isMaterial===!0)M=this.Versioning.NeedsUpdate;else if(D.isObject3D===!0)M=this.Versioning.MatrixWorldNeedsUpdate;let J=this.BindingType.Direct;if(N!==void 0){if(X==="morphTargetInfluences"){if(!D.geometry){z7("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!D.geometry.morphAttributes){z7("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(D.morphTargetDictionary[N]!==void 0)N=D.morphTargetDictionary[N]}J=this.BindingType.ArrayElement,this.resolvedProperty=K,this.propertyIndex=N}else if(K.fromArray!==void 0&&K.toArray!==void 0)J=this.BindingType.HasFromToArray,this.resolvedProperty=K;else if(Array.isArray(K))J=this.BindingType.EntireArray,this.resolvedProperty=K;else this.propertyName=X;this.getValue=this.GetterByBindingType[J],this.setValue=this.SetterByBindingTypeAndVersioning[J][M]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}$3.Composite=H8;$3.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$3.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$3.prototype.GetterByBindingType=[$3.prototype._getValue_direct,$3.prototype._getValue_array,$3.prototype._getValue_arrayElement,$3.prototype._getValue_toArray];$3.prototype.SetterByBindingTypeAndVersioning=[[$3.prototype._setValue_direct,$3.prototype._setValue_direct_setNeedsUpdate,$3.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$3.prototype._setValue_array,$3.prototype._setValue_array_setNeedsUpdate,$3.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$3.prototype._setValue_arrayElement,$3.prototype._setValue_arrayElement_setNeedsUpdate,$3.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$3.prototype._setValue_fromArray,$3.prototype._setValue_fromArray_setNeedsUpdate,$3.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yG=new Float32Array(1);class F4 extends AY{constructor(D,$,Y=1){super(D,$);this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=Y}copy(D){return super.copy(D),this.meshPerAttribute=D.meshPerAttribute,this}clone(D){let $=super.clone(D);return $.meshPerAttribute=this.meshPerAttribute,$}toJSON(D){let $=super.toJSON(D);return $.isInstancedInterleavedBuffer=!0,$.meshPerAttribute=this.meshPerAttribute,$}}class U8{static{this.prototype.isMatrix2=!0}constructor(D,$,Y,X){if(this.elements=[1,0,0,1],D!==void 0)this.set(D,$,Y,X)}identity(){return this.set(1,0,0,1),this}fromArray(D,$=0){for(let Y=0;Y<4;Y++)this.elements[Y]=D[Y+$];return this}set(D,$,Y,X){let N=this.elements;return N[0]=D,N[2]=$,N[1]=Y,N[3]=X,this}}function lY(D,$,Y,X){let N=T9(X);switch(Y){case 1021:return D*$;case 1028:return D*$/N.components*N.byteLength;case 1029:return D*$/N.components*N.byteLength;case 1030:return D*$*2/N.components*N.byteLength;case 1031:return D*$*2/N.components*N.byteLength;case 1022:return D*$*3/N.components*N.byteLength;case 1023:return D*$*4/N.components*N.byteLength;case 1033:return D*$*4/N.components*N.byteLength;case 33776:case 33777:return Math.floor((D+3)/4)*Math.floor(($+3)/4)*8;case 33778:case 33779:return Math.floor((D+3)/4)*Math.floor(($+3)/4)*16;case 35841:case 35843:return Math.max(D,16)*Math.max($,8)/4;case 35840:case 35842:return Math.max(D,8)*Math.max($,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((D+3)/4)*Math.floor(($+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((D+3)/4)*Math.floor(($+3)/4)*16;case 37808:return Math.floor((D+3)/4)*Math.floor(($+3)/4)*16;case 37809:return Math.floor((D+4)/5)*Math.floor(($+3)/4)*16;case 37810:return Math.floor((D+4)/5)*Math.floor(($+4)/5)*16;case 37811:return Math.floor((D+5)/6)*Math.floor(($+4)/5)*16;case 37812:return Math.floor((D+5)/6)*Math.floor(($+5)/6)*16;case 37813:return Math.floor((D+7)/8)*Math.floor(($+4)/5)*16;case 37814:return Math.floor((D+7)/8)*Math.floor(($+5)/6)*16;case 37815:return Math.floor((D+7)/8)*Math.floor(($+7)/8)*16;case 37816:return Math.floor((D+9)/10)*Math.floor(($+4)/5)*16;case 37817:return Math.floor((D+9)/10)*Math.floor(($+5)/6)*16;case 37818:return Math.floor((D+9)/10)*Math.floor(($+7)/8)*16;case 37819:return Math.floor((D+9)/10)*Math.floor(($+9)/10)*16;case 37820:return Math.floor((D+11)/12)*Math.floor(($+9)/10)*16;case 37821:return Math.floor((D+11)/12)*Math.floor(($+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(D/4)*Math.ceil($/4)*16;case 36283:case 36284:return Math.ceil(D/4)*Math.ceil($/4)*8;case 36285:case 36286:return Math.ceil(D/4)*Math.ceil($/4)*16}throw Error(`Unable to determine texture byte length for ${Y} format.`)}function T9(D){switch(D){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${D}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)P7("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function h8(){let D=null,$=!1,Y=null,X=null;function N(K,M){X=D.requestAnimationFrame(N),Y(K,M)}return{start:function(){if($===!0)return;if(Y===null)return;if(D===null)return;X=D.requestAnimationFrame(N),$=!0},stop:function(){if(D!==null)D.cancelAnimationFrame(X);$=!1},setAnimationLoop:function(K){Y=K},setContext:function(K){D=K}}}function z9(D){let $=new WeakMap;function Y(J,L){let{array:Q,usage:H}=J,Z=Q.byteLength,W=D.createBuffer();D.bindBuffer(L,W),D.bufferData(L,Q,H),J.onUploadCallback();let F;if(Q instanceof Float32Array)F=D.FLOAT;else if(typeof Float16Array<"u"&&Q instanceof Float16Array)F=D.HALF_FLOAT;else if(Q instanceof Uint16Array)if(J.isFloat16BufferAttribute)F=D.HALF_FLOAT;else F=D.UNSIGNED_SHORT;else if(Q instanceof Int16Array)F=D.SHORT;else if(Q instanceof Uint32Array)F=D.UNSIGNED_INT;else if(Q instanceof Int32Array)F=D.INT;else if(Q instanceof Int8Array)F=D.BYTE;else if(Q instanceof Uint8Array)F=D.UNSIGNED_BYTE;else if(Q instanceof Uint8ClampedArray)F=D.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+Q);return{buffer:W,type:F,bytesPerElement:Q.BYTES_PER_ELEMENT,version:J.version,size:Z}}function X(J,L,Q){let{array:H,updateRanges:Z}=L;if(D.bindBuffer(Q,J),Z.length===0)D.bufferSubData(Q,0,H);else{Z.sort((F,B)=>F.start-B.start);let W=0;for(let F=1;F<Z.length;F++){let B=Z[W],O=Z[F];if(O.start<=B.start+B.count+1)B.count=Math.max(B.count,O.start+O.count-B.start);else++W,Z[W]=O}Z.length=W+1;for(let F=0,B=Z.length;F<B;F++){let O=Z[F];D.bufferSubData(Q,O.start*H.BYTES_PER_ELEMENT,H,O.start,O.count)}L.clearUpdateRanges()}L.onUploadCallback()}function N(J){if(J.isInterleavedBufferAttribute)J=J.data;return $.get(J)}function K(J){if(J.isInterleavedBufferAttribute)J=J.data;let L=$.get(J);if(L)D.deleteBuffer(L.buffer),$.delete(J)}function M(J,L){if(J.isInterleavedBufferAttribute)J=J.data;if(J.isGLBufferAttribute){let H=$.get(J);if(!H||H.version<J.version)$.set(J,{buffer:J.buffer,type:J.type,bytesPerElement:J.elementSize,version:J.version});return}let Q=$.get(J);if(Q===void 0)$.set(J,Y(J,L));else if(Q.version<J.version){if(Q.size!==J.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");X(Q.buffer,J,L),Q.version=J.version}}return{get:N,remove:K,update:M}}var S9=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w9=`#ifdef USE_ALPHAHASH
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
#endif`,j9=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v9=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f9=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y9=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,b9=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,h9=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x9=`#ifdef USE_BATCHING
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
#endif`,g9=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u9=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,m9=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p9=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,l9=`#ifdef USE_IRIDESCENCE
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
#endif`,d9=`#ifdef USE_BUMPMAP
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
#endif`,c9=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n9=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i9=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o9=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s9=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,a9=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,r9=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,t9=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,e9=`#define PI 3.141592653589793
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
} // validated`,DM=`vec3 transformedNormal = objectNormal;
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
#endif`,$M=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,YM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,XM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,NM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,KM="gl_FragColor = linearToOutputTexel( gl_FragColor );",MM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,JM=`#ifdef USE_ENVMAP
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
#endif`,LM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,QM=`#ifdef USE_ENVMAP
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
#endif`,WM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ZM=`#ifdef USE_ENVMAP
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
#endif`,GM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,EM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,HM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,UM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,CM=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,BM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,FM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,OM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,RM=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,qM=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,_M=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,PM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,AM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,VM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,IM=`PhysicalMaterial material;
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
#endif`,kM=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,TM=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,zM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,SM=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wM=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,jM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gM=`#if defined( USE_POINTS_UV )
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
#endif`,uM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lM=`#if defined( USE_MORPHCOLORS )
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
#endif`,dM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cM=`#ifdef USE_MORPHTARGETS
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
#endif`,nM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,oM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,aM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tM=`#ifdef USE_NORMALMAP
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
#endif`,eM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,DJ=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$J=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,YJ=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,XJ=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,NJ=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,KJ=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,MJ=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,JJ=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,LJ=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,QJ=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,WJ=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ZJ=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,GJ=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,EJ=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,HJ=`float getShadowMask() {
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
}`,UJ=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,CJ=`#ifdef USE_SKINNING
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
#endif`,BJ=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,FJ=`#ifdef USE_SKINNING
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
#endif`,OJ=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,RJ=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qJ=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_J=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,PJ=`#ifdef USE_TRANSMISSION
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
#endif`,AJ=`#ifdef USE_TRANSMISSION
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
#endif`,VJ=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IJ=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kJ=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TJ=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zJ=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,SJ=`uniform sampler2D t2D;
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
}`,wJ=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jJ=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vJ=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fJ=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yJ=`#include <common>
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
}`,bJ=`#if DEPTH_PACKING == 3200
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
}`,hJ=`#define DISTANCE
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
}`,xJ=`#define DISTANCE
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
}`,gJ=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uJ=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mJ=`uniform float scale;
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
}`,pJ=`uniform vec3 diffuse;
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
}`,lJ=`#include <common>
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
}`,dJ=`uniform vec3 diffuse;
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
}`,cJ=`#define LAMBERT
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
}`,nJ=`#define LAMBERT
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
}`,iJ=`#define MATCAP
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
}`,oJ=`#define MATCAP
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
}`,sJ=`#define NORMAL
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
}`,aJ=`#define NORMAL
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
}`,rJ=`#define PHONG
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
}`,tJ=`#define PHONG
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
}`,eJ=`#define STANDARD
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
}`,DL=`#define STANDARD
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
}`,$L=`#define TOON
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
}`,YL=`#define TOON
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
}`,XL=`uniform float size;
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
}`,NL=`uniform vec3 diffuse;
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
}`,KL=`#include <common>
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
}`,ML=`uniform vec3 color;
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
}`,JL=`uniform float rotation;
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
}`,LL=`uniform vec3 diffuse;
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
}`,m7={alphahash_fragment:S9,alphahash_pars_fragment:w9,alphamap_fragment:j9,alphamap_pars_fragment:v9,alphatest_fragment:f9,alphatest_pars_fragment:y9,aomap_fragment:b9,aomap_pars_fragment:h9,batching_pars_vertex:x9,batching_vertex:g9,begin_vertex:u9,beginnormal_vertex:m9,bsdfs:p9,iridescence_fragment:l9,bumpmap_pars_fragment:d9,clipping_planes_fragment:c9,clipping_planes_pars_fragment:n9,clipping_planes_pars_vertex:i9,clipping_planes_vertex:o9,color_fragment:s9,color_pars_fragment:a9,color_pars_vertex:r9,color_vertex:t9,common:e9,defaultnormal_vertex:DM,displacementmap_pars_vertex:$M,displacementmap_vertex:YM,emissivemap_fragment:XM,emissivemap_pars_fragment:NM,colorspace_fragment:KM,colorspace_pars_fragment:MM,envmap_fragment:JM,envmap_common_pars_fragment:LM,envmap_pars_fragment:QM,envmap_pars_vertex:WM,envmap_physical_pars_fragment:qM,envmap_vertex:ZM,fog_vertex:GM,fog_pars_vertex:EM,fog_fragment:HM,fog_pars_fragment:UM,gradientmap_pars_fragment:CM,lightmap_pars_fragment:BM,lights_lambert_fragment:FM,lights_lambert_pars_fragment:OM,lights_pars_begin:RM,lights_toon_fragment:_M,lights_toon_pars_fragment:PM,lights_phong_fragment:AM,lights_phong_pars_fragment:VM,lights_physical_fragment:IM,lights_physical_pars_fragment:kM,lights_fragment_begin:TM,lights_fragment_maps:zM,lights_fragment_end:SM,lightprobes_pars_fragment:wM,logdepthbuf_fragment:jM,logdepthbuf_pars_fragment:vM,logdepthbuf_pars_vertex:fM,logdepthbuf_vertex:yM,map_fragment:bM,map_pars_fragment:hM,map_particle_fragment:xM,map_particle_pars_fragment:gM,metalnessmap_fragment:uM,metalnessmap_pars_fragment:mM,morphinstance_vertex:pM,morphcolor_vertex:lM,morphnormal_vertex:dM,morphtarget_pars_vertex:cM,morphtarget_vertex:nM,normal_fragment_begin:iM,normal_fragment_maps:oM,normal_pars_fragment:sM,normal_pars_vertex:aM,normal_vertex:rM,normalmap_pars_fragment:tM,clearcoat_normal_fragment_begin:eM,clearcoat_normal_fragment_maps:DJ,clearcoat_pars_fragment:$J,iridescence_pars_fragment:YJ,opaque_fragment:XJ,packing:NJ,premultiplied_alpha_fragment:KJ,project_vertex:MJ,dithering_fragment:JJ,dithering_pars_fragment:LJ,roughnessmap_fragment:QJ,roughnessmap_pars_fragment:WJ,shadowmap_pars_fragment:ZJ,shadowmap_pars_vertex:GJ,shadowmap_vertex:EJ,shadowmask_pars_fragment:HJ,skinbase_vertex:UJ,skinning_pars_vertex:CJ,skinning_vertex:BJ,skinnormal_vertex:FJ,specularmap_fragment:OJ,specularmap_pars_fragment:RJ,tonemapping_fragment:qJ,tonemapping_pars_fragment:_J,transmission_fragment:PJ,transmission_pars_fragment:AJ,uv_pars_fragment:VJ,uv_pars_vertex:IJ,uv_vertex:kJ,worldpos_vertex:TJ,background_vert:zJ,background_frag:SJ,backgroundCube_vert:wJ,backgroundCube_frag:jJ,cube_vert:vJ,cube_frag:fJ,depth_vert:yJ,depth_frag:bJ,distance_vert:hJ,distance_frag:xJ,equirect_vert:gJ,equirect_frag:uJ,linedashed_vert:mJ,linedashed_frag:pJ,meshbasic_vert:lJ,meshbasic_frag:dJ,meshlambert_vert:cJ,meshlambert_frag:nJ,meshmatcap_vert:iJ,meshmatcap_frag:oJ,meshnormal_vert:sJ,meshnormal_frag:aJ,meshphong_vert:rJ,meshphong_frag:tJ,meshphysical_vert:eJ,meshphysical_frag:DL,meshtoon_vert:$L,meshtoon_frag:YL,points_vert:XL,points_frag:NL,shadow_vert:KL,shadow_frag:ML,sprite_vert:JL,sprite_frag:LL},Q7={common:{diffuse:{value:new O7(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new y7},alphaMap:{value:null},alphaMapTransform:{value:new y7},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new y7}},envmap:{envMap:{value:null},envMapRotation:{value:new y7},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new y7}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new y7}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new y7},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new y7},normalScale:{value:new f7(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new y7},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new y7}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new y7}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new y7}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new O7(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new O7(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new y7},alphaTest:{value:0},uvTransform:{value:new y7}},sprite:{diffuse:{value:new O7(16777215)},opacity:{value:1},center:{value:new f7(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new y7},alphaMap:{value:null},alphaMapTransform:{value:new y7},alphaTest:{value:0}}},w5={basic:{uniforms:i3([Q7.common,Q7.specularmap,Q7.envmap,Q7.aomap,Q7.lightmap,Q7.fog]),vertexShader:m7.meshbasic_vert,fragmentShader:m7.meshbasic_frag},lambert:{uniforms:i3([Q7.common,Q7.specularmap,Q7.envmap,Q7.aomap,Q7.lightmap,Q7.emissivemap,Q7.bumpmap,Q7.normalmap,Q7.displacementmap,Q7.fog,Q7.lights,{emissive:{value:new O7(0)},envMapIntensity:{value:1}}]),vertexShader:m7.meshlambert_vert,fragmentShader:m7.meshlambert_frag},phong:{uniforms:i3([Q7.common,Q7.specularmap,Q7.envmap,Q7.aomap,Q7.lightmap,Q7.emissivemap,Q7.bumpmap,Q7.normalmap,Q7.displacementmap,Q7.fog,Q7.lights,{emissive:{value:new O7(0)},specular:{value:new O7(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:m7.meshphong_vert,fragmentShader:m7.meshphong_frag},standard:{uniforms:i3([Q7.common,Q7.envmap,Q7.aomap,Q7.lightmap,Q7.emissivemap,Q7.bumpmap,Q7.normalmap,Q7.displacementmap,Q7.roughnessmap,Q7.metalnessmap,Q7.fog,Q7.lights,{emissive:{value:new O7(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:m7.meshphysical_vert,fragmentShader:m7.meshphysical_frag},toon:{uniforms:i3([Q7.common,Q7.aomap,Q7.lightmap,Q7.emissivemap,Q7.bumpmap,Q7.normalmap,Q7.displacementmap,Q7.gradientmap,Q7.fog,Q7.lights,{emissive:{value:new O7(0)}}]),vertexShader:m7.meshtoon_vert,fragmentShader:m7.meshtoon_frag},matcap:{uniforms:i3([Q7.common,Q7.bumpmap,Q7.normalmap,Q7.displacementmap,Q7.fog,{matcap:{value:null}}]),vertexShader:m7.meshmatcap_vert,fragmentShader:m7.meshmatcap_frag},points:{uniforms:i3([Q7.points,Q7.fog]),vertexShader:m7.points_vert,fragmentShader:m7.points_frag},dashed:{uniforms:i3([Q7.common,Q7.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:m7.linedashed_vert,fragmentShader:m7.linedashed_frag},depth:{uniforms:i3([Q7.common,Q7.displacementmap]),vertexShader:m7.depth_vert,fragmentShader:m7.depth_frag},normal:{uniforms:i3([Q7.common,Q7.bumpmap,Q7.normalmap,Q7.displacementmap,{opacity:{value:1}}]),vertexShader:m7.meshnormal_vert,fragmentShader:m7.meshnormal_frag},sprite:{uniforms:i3([Q7.sprite,Q7.fog]),vertexShader:m7.sprite_vert,fragmentShader:m7.sprite_frag},background:{uniforms:{uvTransform:{value:new y7},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:m7.background_vert,fragmentShader:m7.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new y7}},vertexShader:m7.backgroundCube_vert,fragmentShader:m7.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:m7.cube_vert,fragmentShader:m7.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:m7.equirect_vert,fragmentShader:m7.equirect_frag},distance:{uniforms:i3([Q7.common,Q7.displacementmap,{referencePosition:{value:new n},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:m7.distance_vert,fragmentShader:m7.distance_frag},shadow:{uniforms:i3([Q7.lights,Q7.fog,{color:{value:new O7(0)},opacity:{value:1}}]),vertexShader:m7.shadow_vert,fragmentShader:m7.shadow_frag}};w5.physical={uniforms:i3([w5.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new y7},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new y7},clearcoatNormalScale:{value:new f7(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new y7},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new y7},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new y7},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new y7},sheen:{value:0},sheenColor:{value:new O7(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new y7},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new y7},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new y7},transmissionSamplerSize:{value:new f7},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new y7},attenuationDistance:{value:0},attenuationColor:{value:new O7(0)},specularColor:{value:new O7(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new y7},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new y7},anisotropyVector:{value:new f7},anisotropyMap:{value:null},anisotropyMapTransform:{value:new y7}}]),vertexShader:m7.meshphysical_vert,fragmentShader:m7.meshphysical_frag};var O4={r:0,b:0,g:0},QL=new A7,x8=new y7;x8.set(-1,0,0,0,1,0,0,0,1);function WL(D,$,Y,X,N,K){let M=new O7(0),J=N===!0?0:1,L,Q,H=null,Z=0,W=null;function F(R){let q=R.isScene===!0?R.background:null;if(q&&q.isTexture){let C=R.backgroundBlurriness>0;q=$.get(q,C)}return q}function B(R){let q=!1,C=F(R);if(C===null)U(M,J);else if(C&&C.isColor)U(C,1),q=!0;let I=D.xr.getEnvironmentBlendMode();if(I==="additive")Y.buffers.color.setClear(0,0,0,1,K);else if(I==="alpha-blend")Y.buffers.color.setClear(0,0,0,0,K);if(D.autoClear||q)Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),D.clear(D.autoClearColor,D.autoClearDepth,D.autoClearStencil)}function O(R,q){let C=F(q);if(C&&C.isCubeTexture){if(Q===void 0)Q=new a7(new _0(1,1,1),new E3({name:"BackgroundCubeMaterial",uniforms:b2(w5.backgroundCube.uniforms),vertexShader:w5.backgroundCube.vertexShader,fragmentShader:w5.backgroundCube.fragmentShader,side:c3,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Q.geometry.deleteAttribute("normal"),Q.geometry.deleteAttribute("uv"),Q.onBeforeRender=function(I,_,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(Q.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),X.update(Q);if(Q.material.uniforms.envMap.value=C,Q.material.uniforms.backgroundBlurriness.value=q.backgroundBlurriness,Q.material.uniforms.backgroundIntensity.value=q.backgroundIntensity,Q.material.uniforms.backgroundRotation.value.setFromMatrix4(QL.makeRotationFromEuler(q.backgroundRotation)).transpose(),C.isRenderTargetTexture===!1)Q.material.uniforms.backgroundRotation.value.premultiply(x8);if(Q.material.toneMapped=n7.getTransfer(C.colorSpace)!==M3,H!==C||Z!==C.version||W!==D.toneMapping)Q.material.needsUpdate=!0,H=C,Z=C.version,W=D.toneMapping;Q.layers.enableAll(),R.unshift(Q,Q.geometry,Q.material,0,0,null)}else if(C&&C.isTexture){if(L===void 0)L=new a7(new y2(2,2),new E3({name:"BackgroundMaterial",uniforms:b2(w5.background.uniforms),vertexShader:w5.background.vertexShader,fragmentShader:w5.background.fragmentShader,side:B0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),L.geometry.deleteAttribute("normal"),Object.defineProperty(L.material,"map",{get:function(){return this.uniforms.t2D.value}}),X.update(L);if(L.material.uniforms.t2D.value=C,L.material.uniforms.backgroundIntensity.value=q.backgroundIntensity,L.material.toneMapped=n7.getTransfer(C.colorSpace)!==M3,C.matrixAutoUpdate===!0)C.updateMatrix();if(L.material.uniforms.uvTransform.value.copy(C.matrix),H!==C||Z!==C.version||W!==D.toneMapping)L.material.needsUpdate=!0,H=C,Z=C.version,W=D.toneMapping;L.layers.enableAll(),R.unshift(L,L.geometry,L.material,0,0,null)}}function U(R,q){R.getRGB(O4,VY(D)),Y.buffers.color.setClear(O4.r,O4.g,O4.b,q,K)}function E(){if(Q!==void 0)Q.geometry.dispose(),Q.material.dispose(),Q=void 0;if(L!==void 0)L.geometry.dispose(),L.material.dispose(),L=void 0}return{getClearColor:function(){return M},setClearColor:function(R,q=1){M.set(R),J=q,U(M,J)},getClearAlpha:function(){return J},setClearAlpha:function(R){J=R,U(M,J)},render:B,addToRenderList:O,dispose:E}}function ZL(D,$){let Y=D.getParameter(D.MAX_VERTEX_ATTRIBS),X={},N=W(null),K=N,M=!1;function J(A,w,V,T,y){let k=!1,v=Z(A,T,V,w);if(K!==v)K=v,Q(K.object);if(k=F(A,T,V,y),k)B(A,T,V,y);if(y!==null)$.update(y,D.ELEMENT_ARRAY_BUFFER);if(k||M){if(M=!1,C(A,w,V,T),y!==null)D.bindBuffer(D.ELEMENT_ARRAY_BUFFER,$.get(y).buffer)}}function L(){return D.createVertexArray()}function Q(A){return D.bindVertexArray(A)}function H(A){return D.deleteVertexArray(A)}function Z(A,w,V,T){let y=T.wireframe===!0,k=X[w.id];if(k===void 0)k={},X[w.id]=k;let v=A.isInstancedMesh===!0?A.id:0,l=k[v];if(l===void 0)l={},k[v]=l;let b=l[V.id];if(b===void 0)b={},l[V.id]=b;let p=b[y];if(p===void 0)p=W(L()),b[y]=p;return p}function W(A){let w=[],V=[],T=[];for(let y=0;y<Y;y++)w[y]=0,V[y]=0,T[y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:V,attributeDivisors:T,object:A,attributes:{},index:null}}function F(A,w,V,T){let y=K.attributes,k=w.attributes,v=0,l=V.getAttributes();for(let b in l)if(l[b].location>=0){let d=y[b],g=k[b];if(g===void 0){if(b==="instanceMatrix"&&A.instanceMatrix)g=A.instanceMatrix;if(b==="instanceColor"&&A.instanceColor)g=A.instanceColor}if(d===void 0)return!0;if(d.attribute!==g)return!0;if(g&&d.data!==g.data)return!0;v++}if(K.attributesNum!==v)return!0;if(K.index!==T)return!0;return!1}function B(A,w,V,T){let y={},k=w.attributes,v=0,l=V.getAttributes();for(let b in l)if(l[b].location>=0){let d=k[b];if(d===void 0){if(b==="instanceMatrix"&&A.instanceMatrix)d=A.instanceMatrix;if(b==="instanceColor"&&A.instanceColor)d=A.instanceColor}let g={};if(g.attribute=d,d&&d.data)g.data=d.data;y[b]=g,v++}K.attributes=y,K.attributesNum=v,K.index=T}function O(){let A=K.newAttributes;for(let w=0,V=A.length;w<V;w++)A[w]=0}function U(A){E(A,0)}function E(A,w){let{newAttributes:V,enabledAttributes:T,attributeDivisors:y}=K;if(V[A]=1,T[A]===0)D.enableVertexAttribArray(A),T[A]=1;if(y[A]!==w)D.vertexAttribDivisor(A,w),y[A]=w}function R(){let{newAttributes:A,enabledAttributes:w}=K;for(let V=0,T=w.length;V<T;V++)if(w[V]!==A[V])D.disableVertexAttribArray(V),w[V]=0}function q(A,w,V,T,y,k,v){if(v===!0)D.vertexAttribIPointer(A,w,V,y,k);else D.vertexAttribPointer(A,w,V,T,y,k)}function C(A,w,V,T){O();let y=T.attributes,k=V.getAttributes(),v=w.defaultAttributeValues;for(let l in k){let b=k[l];if(b.location>=0){let p=y[l];if(p===void 0){if(l==="instanceMatrix"&&A.instanceMatrix)p=A.instanceMatrix;if(l==="instanceColor"&&A.instanceColor)p=A.instanceColor}if(p!==void 0){let{normalized:d,itemSize:g}=p,m=$.get(p);if(m===void 0)continue;let{buffer:a,type:c,bytesPerElement:f}=m,E6=c===D.INT||c===D.UNSIGNED_INT||p.gpuType===w$;if(p.isInterleavedBufferAttribute){let N6=p.data,W6=N6.isInterleavedBuffer===!0?N6.stride:N6.itemSize,A6=p.offset;if(N6.isInstancedInterleavedBuffer||N6.isInstancedBufferAttribute){for(let h6=0;h6<b.locationSize;h6++)E(b.location+h6,N6.meshPerAttribute);if(A.isInstancedMesh!==!0&&T._maxInstanceCount===void 0)T._maxInstanceCount=N6.meshPerAttribute*N6.count}else for(let h6=0;h6<b.locationSize;h6++)U(b.location+h6);D.bindBuffer(D.ARRAY_BUFFER,a);for(let h6=0;h6<b.locationSize;h6++)q(b.location+h6,g/b.locationSize,c,d,W6*f,(A6+g/b.locationSize*h6)*f,E6)}else{if(p.isInstancedBufferAttribute){for(let N6=0;N6<b.locationSize;N6++)E(b.location+N6,p.meshPerAttribute);if(A.isInstancedMesh!==!0&&T._maxInstanceCount===void 0)T._maxInstanceCount=p.meshPerAttribute*p.count}else for(let N6=0;N6<b.locationSize;N6++)U(b.location+N6);D.bindBuffer(D.ARRAY_BUFFER,a);for(let N6=0;N6<b.locationSize;N6++)q(b.location+N6,g/b.locationSize,c,d,g*f,g/b.locationSize*N6*f,E6)}}else if(v!==void 0){let d=v[l];if(d!==void 0)switch(d.length){case 2:D.vertexAttrib2fv(b.location,d);break;case 3:D.vertexAttrib3fv(b.location,d);break;case 4:D.vertexAttrib4fv(b.location,d);break;default:D.vertexAttrib1fv(b.location,d)}}}}R()}function I(){S();for(let A in X){let w=X[A];for(let V in w){let T=w[V];for(let y in T){let k=T[y];for(let v in k)H(k[v].object),delete k[v];delete T[y]}}delete X[A]}}function _(A){if(X[A.id]===void 0)return;let w=X[A.id];for(let V in w){let T=w[V];for(let y in T){let k=T[y];for(let v in k)H(k[v].object),delete k[v];delete T[y]}}delete X[A.id]}function G(A){for(let w in X){let V=X[w];for(let T in V){let y=V[T];if(y[A.id]===void 0)continue;let k=y[A.id];for(let v in k)H(k[v].object),delete k[v];delete y[A.id]}}}function P(A){for(let w in X){let V=X[w],T=A.isInstancedMesh===!0?A.id:0,y=V[T];if(y===void 0)continue;for(let k in y){let v=y[k];for(let l in v)H(v[l].object),delete v[l];delete y[k]}if(delete V[T],Object.keys(V).length===0)delete X[w]}}function S(){if(z(),M=!0,K===N)return;K=N,Q(K.object)}function z(){N.geometry=null,N.program=null,N.wireframe=!1}return{setup:J,reset:S,resetDefaultState:z,dispose:I,releaseStatesOfGeometry:_,releaseStatesOfObject:P,releaseStatesOfProgram:G,initAttributes:O,enableAttribute:U,disableUnusedAttributes:R}}function GL(D,$,Y){let X;function N(L){X=L}function K(L,Q){D.drawArrays(X,L,Q),Y.update(Q,X,1)}function M(L,Q,H){if(H===0)return;D.drawArraysInstanced(X,L,Q,H),Y.update(Q,X,H)}function J(L,Q,H){if(H===0)return;$.get("WEBGL_multi_draw").multiDrawArraysWEBGL(X,L,0,Q,0,H);let W=0;for(let F=0;F<H;F++)W+=Q[F];Y.update(W,X,1)}this.setMode=N,this.render=K,this.renderInstances=M,this.renderMultiDraw=J}function EL(D,$,Y,X){let N;function K(){if(N!==void 0)return N;if($.has("EXT_texture_filter_anisotropic")===!0){let G=$.get("EXT_texture_filter_anisotropic");N=D.getParameter(G.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else N=0;return N}function M(G){if(G!==R3&&X.convert(G)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function J(G){let P=G===b3&&($.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float"));if(G!==C3&&G!==_5&&!P&&X.convert(G)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function L(G){if(G==="highp"){if(D.getShaderPrecisionFormat(D.VERTEX_SHADER,D.HIGH_FLOAT).precision>0&&D.getShaderPrecisionFormat(D.FRAGMENT_SHADER,D.HIGH_FLOAT).precision>0)return"highp";G="mediump"}if(G==="mediump"){if(D.getShaderPrecisionFormat(D.VERTEX_SHADER,D.MEDIUM_FLOAT).precision>0&&D.getShaderPrecisionFormat(D.FRAGMENT_SHADER,D.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let Q=Y.precision!==void 0?Y.precision:"highp",H=L(Q);if(H!==Q)P7("WebGLRenderer:",Q,"not supported, using",H,"instead."),Q=H;let Z=Y.reversedDepthBuffer===!0&&$.has("EXT_clip_control"),W=Y.logarithmicDepthBuffer===!0&&Z===!1;if(Y.reversedDepthBuffer===!0&&Z===!1)P7("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(Y.logarithmicDepthBuffer===!0&&Z===!0)P7("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let F=D.getParameter(D.MAX_TEXTURE_IMAGE_UNITS),B=D.getParameter(D.MAX_VERTEX_TEXTURE_IMAGE_UNITS),O=D.getParameter(D.MAX_TEXTURE_SIZE),U=D.getParameter(D.MAX_CUBE_MAP_TEXTURE_SIZE),E=D.getParameter(D.MAX_VERTEX_ATTRIBS),R=D.getParameter(D.MAX_VERTEX_UNIFORM_VECTORS),q=D.getParameter(D.MAX_VARYING_VECTORS),C=D.getParameter(D.MAX_FRAGMENT_UNIFORM_VECTORS),I=D.getParameter(D.MAX_SAMPLES),_=D.getParameter(D.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:K,getMaxPrecision:L,textureFormatReadable:M,textureTypeReadable:J,precision:Q,logarithmicDepthBuffer:W,reversedDepthBuffer:Z,maxTextures:F,maxVertexTextures:B,maxTextureSize:O,maxCubemapSize:U,maxAttributes:E,maxVertexUniforms:R,maxVaryings:q,maxFragmentUniforms:C,maxSamples:I,samples:_}}function HL(D){let $=this,Y=null,X=0,N=!1,K=!1,M=new k5,J=new y7,L={value:null,needsUpdate:!1};this.uniform=L,this.numPlanes=0,this.numIntersection=0,this.init=function(Z,W){let F=Z.length!==0||W||X!==0||N;return N=W,X=Z.length,F},this.beginShadows=function(){K=!0,H(null)},this.endShadows=function(){K=!1},this.setGlobalState=function(Z,W){Y=H(Z,W,0)},this.setState=function(Z,W,F){let{clippingPlanes:B,clipIntersection:O,clipShadows:U}=Z,E=D.get(Z);if(!N||B===null||B.length===0||K&&!U)if(K)H(null);else Q();else{let R=K?0:X,q=R*4,C=E.clippingState||null;L.value=C,C=H(B,W,q,F);for(let I=0;I!==q;++I)C[I]=Y[I];E.clippingState=C,this.numIntersection=O?this.numPlanes:0,this.numPlanes+=R}};function Q(){if(L.value!==Y)L.value=Y,L.needsUpdate=X>0;$.numPlanes=X,$.numIntersection=0}function H(Z,W,F,B){let O=Z!==null?Z.length:0,U=null;if(O!==0){if(U=L.value,B!==!0||U===null){let E=F+O*4,R=W.matrixWorldInverse;if(J.getNormalMatrix(R),U===null||U.length<E)U=new Float32Array(E);for(let q=0,C=F;q!==O;++q,C+=4)M.copy(Z[q]).applyMatrix4(R,J),M.normal.toArray(U,C),U[C+3]=M.constant}L.value=U,L.needsUpdate=!0}return $.numPlanes=O,$.numIntersection=0,U}}class _4 extends B3{constructor(D=1,$={}){super(D,D,$);this.isWebGLCubeRenderTarget=!0;let Y={width:D,height:D,depth:1},X=[Y,Y,Y,Y,Y,Y];this.texture=new Q4(X),this._setTextureOptions($),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(D,$){this.texture.type=$.type,this.texture.colorSpace=$.colorSpace,this.texture.generateMipmaps=$.generateMipmaps,this.texture.minFilter=$.minFilter,this.texture.magFilter=$.magFilter;let Y={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},X=new _0(5,5,5),N=new E3({name:"CubemapFromEquirect",uniforms:b2(Y.uniforms),vertexShader:Y.vertexShader,fragmentShader:Y.fragmentShader,side:c3,blending:R5});N.uniforms.tEquirect.value=$;let K=new a7(X,N),M=$.minFilter;if($.minFilter===n3)$.minFilter=L3;return new XD(1,10,this).update(D,K),$.minFilter=M,K.geometry.dispose(),K.material.dispose(),this}clear(D,$=!0,Y=!0,X=!0){let N=D.getRenderTarget();for(let K=0;K<6;K++)D.setRenderTarget(this,K),D.clear($,Y,X);D.setRenderTarget(N)}}var C8=256,UL=3,CL=20,g8=256,u8=16,BL=3,FL=new n,OL=new O7;class q4{constructor(D){this._renderer=D,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new XD(1,10,null),this._boxMesh=new a7(new _0(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(D,$=0,Y=0.1,X=100,N={}){let{size:K=256,position:M=FL}=N,J=this._renderer;this._setSize(K);let L=this._allocateTarget(),Q=this._getSourceTarget(!0);if($>0)Q.texture.mipmapsAutoUpdate=!1;let{autoClear:H,autoClearColor:Z,autoClearDepth:W,autoClearStencil:F}=J,B=D.background;if(J.autoClear=!0,J.autoClearColor=!0,J.autoClearDepth=!0,J.autoClearStencil=!0,B===null)D.background=J.getClearColor(OL);let O=new XD(Y,X,Q);if(O.position.copy(M),O.update(J,D),J.autoClear=H,J.autoClearColor=Z,J.autoClearDepth=W,J.autoClearStencil=F,D.background=B,$>0)Q.texture.mipmapsAutoUpdate=!0,this._blur(L,$);return this._applyPMREM(L),L}fromEquirectangular(D,$=null){return this._fromTexture(D,$)}fromCubemap(D,$=null){return this._fromTexture(D,$)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=O8(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=F8(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(D,$){return $>0?1-Math.sqrt(1-D/$):0}_setSize(D){this._cubeSize=Math.max(C8,M8(D))}_fromTexture(D,$){if(D.mapping===n0||D.mapping===F0)this._setSize(D.image.length===0?C8:D.image[0].width||D.image[0].image.width);else this._setSize(D.image.width/4);let Y=$||this._allocateTarget();return this._textureToCubemap(D),this._applyPMREM(Y),Y}_allocateTarget(){let D=this._cubeSize,$=B8(D,!1,!1),Y=Math.log2(D)-UL;for(let X=0;X<=Y;X++)$.texture.mipmaps.push({width:D>>X,height:D>>X});return $.texture.name="PMREM",$.texture.isPMREMTexture=!0,$}_getSourceTarget(D=!1){let $=this._cubeSize,Y=this._sourceTarget;if(Y===null||Y.width!==$||D&&Y.depthBuffer===!1){if(Y!==null)Y.dispose();this._sourceTarget=B8($,!0,D)}return this._sourceTarget}_compileMaterial(D){this._boxMesh.material=D,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(D,$,Y){let X=this._boxMesh,N=this._cubeCamera;X.material=Y,N.renderTarget=D,N.activeMipmapLevel=$;let K=D.width>>$;D.viewport.set(0,0,K,K),N.update(this._renderer,X),D.viewport.set(0,0,D.width,D.height)}_textureToCubemap(D){let $;if(D.mapping===n0||D.mapping===F0){if(this._cubemapMaterial===null)this._cubemapMaterial=O8();$=this._cubemapMaterial,$.uniforms.flipEnvMap.value=D.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=F8();$=this._equirectMaterial}$.uniforms.envMap.value=D,this._renderCube(this._getSourceTarget(),0,$)}_applyPMREM(D){if(this._ggxMaterial===null)this._ggxMaterial=RL(),this._integrationMaterial=qL();let $=this._cubeSize,Y=D.texture.mipmaps.length-1,X=this._ggxMaterial.uniforms;X.envMap.value=this._sourceTarget.texture;let N=this._integrationMaterial.uniforms;N.envMap.value=this._sourceTarget.texture,N.sourceLod.value=Math.log2($/u8);for(let K=0;K<=Y;K++){let M=q4.lodToRoughness(K,Y);if(K>Y-BL)N.roughness.value=M,this._renderCube(D,K,this._integrationMaterial);else{let J=M>0?Math.log2($)+0.5*Math.log2(6/(g8*Math.pow(M,4)))+0.5:0;X.roughness.value=M,X.lodBias.value=J,this._renderCube(D,K,this._ggxMaterial)}}}_blur(D,$){if(this._blurMaterial===null)this._blurMaterial=_L();let Y=this._blurMaterial,X=Y.uniforms,N=this._sourceTarget;X.sigma.value=Math.min($,Math.PI)/Math.SQRT2,X.envMap.value=N.texture,this._renderCube(D,0,Y),X.envMap.value=D.texture,this._renderCube(N,0,Y)}}function B8(D,$,Y){return new _4(D,{minFilter:n3,generateMipmaps:$,type:b3,colorSpace:HY,depthBuffer:Y})}function JD(D,$,Y){return new E3({name:D,uniforms:$,vertexShader:m7.cube_vert,fragmentShader:Y,side:c3,blending:R5,depthTest:!1,depthWrite:!1})}function RL(){return JD("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${g8}u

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
	`)}function qL(){return JD("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:u8}},`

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
	`)}function _L(){return JD("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${CL}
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
	`)}function F8(){return JD("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function O8(){return JD("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function PL(D){let $=new WeakMap,Y=new WeakMap,X=null;function N(W,F=!1){if(W===null||W===void 0)return null;if(F)return M(W);return K(W)}function K(W){if(W&&W.isTexture){let F=W.mapping;if(F===nD||F===iD)if($.has(W)){let B=$.get(W).texture;return J(B,W.mapping)}else{let B=W.image;if(B&&B.height>0){let O=new _4(B.height);return O.fromEquirectangularTexture(D,W),$.set(W,O),W.addEventListener("dispose",Q),J(O.texture,W.mapping)}else return null}}return W}function M(W){if(W&&W.isTexture&&W.isPMREMTexture!==!0){let F=W.mapping,B=F===nD||F===iD,O=F===n0||F===F0;if(B||O){let U=Y.get(W),E=U!==void 0?U.texture.pmremVersion:0;if(W.isRenderTargetTexture&&W.pmremVersion!==E){if(X===null)X=new q4(D);return U=B?X.fromEquirectangular(W,U):X.fromCubemap(W,U),U.texture.pmremVersion=W.pmremVersion,Y.set(W,U),U.texture}else if(U!==void 0)return U.texture;else{let R=W.image;if(B&&R&&R.height>0||O&&R&&L(R)){if(X===null)X=new q4(D);return U=B?X.fromEquirectangular(W):X.fromCubemap(W),U.texture.pmremVersion=W.pmremVersion,Y.set(W,U),W.addEventListener("dispose",H),U.texture}else return null}}}return W}function J(W,F){if(F===nD)W.mapping=n0;else if(F===iD)W.mapping=F0;return W}function L(W){let F=0,B=6;for(let O=0;O<B;O++)if(W[O]!==void 0)F++;return F===B}function Q(W){let F=W.target;F.removeEventListener("dispose",Q);let B=$.get(F);if(B!==void 0)$.delete(F),B.dispose()}function H(W){let F=W.target;F.removeEventListener("dispose",H);let B=Y.get(F);if(B!==void 0)Y.delete(F),B.dispose()}function Z(){if($=new WeakMap,Y=new WeakMap,X!==null)X.dispose(),X=null}return{get:N,dispose:Z}}function AL(D){let $={};function Y(X){if($[X]!==void 0)return $[X];let N=D.getExtension(X);return $[X]=N,N}return{has:function(X){return Y(X)!==null},init:function(){Y("EXT_color_buffer_float"),Y("WEBGL_clip_cull_distance"),Y("OES_texture_float_linear"),Y("EXT_color_buffer_half_float"),Y("WEBGL_multisampled_render_to_texture"),Y("WEBGL_render_shared_exponent")},get:function(X){let N=Y(X);if(N===null)u0("WebGLRenderer: "+X+" extension not supported.");return N}}}function VL(D,$,Y,X){let N={},K=new WeakMap,M=new FinalizationRegistry((B)=>delete N[B]);function J(B){L(B.target)}function L(B){if(B.index!==null)$.remove(B.index);for(let U in B.attributes)$.remove(B.attributes[U]);B.removeEventListener("dispose",J),delete N[B.id],M.unregister(B);let O=K.get(B);if(O)$.remove(O),K.delete(B);if(X.releaseStatesOfGeometry(B),B.isInstancedBufferGeometry===!0)delete B._maxInstanceCount;Y.memory.geometries--}function Q(B,O){if(N[O.id]!==void 0)return O;return O.addEventListener("dispose",J),N[O.id]=new WeakRef(O),M.register(O,O.id,O),Y.memory.geometries++,O}function H(B){let O=B.attributes;for(let U in O)$.update(O[U],D.ARRAY_BUFFER)}function Z(B){let O=B.index,U=B.attributes.position,E=0;if(U===void 0)return;let R=O!==null?O.array.length:U.array.length/3-1,C=new(U.count>=65535?N4:q0)(Math.ceil(R/3)*6,1),I=C.array;if(O!==null){let G=O.array;E=O.version;for(let P=0,S=0;P<R;P+=3){let z=G[P+0],A=G[P+1],w=G[P+2];I[S++]=z,I[S++]=A,I[S++]=A,I[S++]=w,I[S++]=w,I[S++]=z}}else{E=U.version;for(let G=0,P=0;G<R;G+=3){let S=G+0,z=G+1,A=G+2;I[P++]=S,I[P++]=z,I[P++]=z,I[P++]=A,I[P++]=A,I[P++]=S}}C.version=E;let _=K.get(B);if(_)$.remove(_);K.set(B,C)}function W(B){let O=K.get(B);if(O){let U=B.index;if(U!==null){if(O.version<U.version)Z(B)}}else Z(B);return K.get(B)}function F(){for(let B in N){let O=N[B].deref();if(O!==void 0)L(O)}}return{get:Q,update:H,getWireframeAttribute:W,dispose:F}}function IL(D,$,Y){let X;function N(Z){X=Z}let K,M;function J(Z){K=Z.type,M=Z.bytesPerElement}function L(Z,W){D.drawElements(X,W,K,Z*M),Y.update(W,X,1)}function Q(Z,W,F){if(F===0)return;D.drawElementsInstanced(X,W,K,Z*M,F),Y.update(W,X,F)}function H(Z,W,F){if(F===0)return;$.get("WEBGL_multi_draw").multiDrawElementsWEBGL(X,W,0,K,Z,0,F);let O=0;for(let U=0;U<F;U++)O+=W[U];Y.update(O,X,1)}this.setMode=N,this.setIndex=J,this.render=L,this.renderInstances=Q,this.renderMultiDraw=H}function kL(D){let $={geometries:0,textures:0},Y={frame:0,calls:0,triangles:0,points:0,lines:0};function X(K,M,J){switch(Y.calls++,M){case D.TRIANGLES:Y.triangles+=J*(K/3);break;case D.LINES:Y.lines+=J*(K/2);break;case D.LINE_STRIP:Y.lines+=J*(K-1);break;case D.LINE_LOOP:Y.lines+=J*K;break;case D.POINTS:Y.points+=J*K;break;default:z7("WebGLInfo: Unknown draw mode:",M);break}}function N(){Y.calls=0,Y.triangles=0,Y.points=0,Y.lines=0}return{memory:$,render:Y,programs:null,autoReset:!0,reset:N,update:X}}function TL(D,$,Y){let X=new WeakMap,N=new X3;function K(M,J,L){let Q=M.morphTargetInfluences,H=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Z=H!==void 0?H.length:0,W=X.get(J);if(W===void 0||W.count!==Z){let S=function(){G.dispose(),X.delete(J),J.removeEventListener("dispose",S)};if(W!==void 0)W.texture.dispose();let F=J.morphAttributes.position!==void 0,B=J.morphAttributes.normal!==void 0,O=J.morphAttributes.color!==void 0,U=J.morphAttributes.position||[],E=J.morphAttributes.normal||[],R=J.morphAttributes.color||[],q=0;if(F===!0)q=1;if(B===!0)q=2;if(O===!0)q=3;let C=J.attributes.position.count*q,I=1;if(C>$.maxTextureSize)I=Math.ceil(C/$.maxTextureSize),C=$.maxTextureSize;let _=new Float32Array(C*I*4*Z),G=new Y4(_,C,I,Z);G.type=_5,G.needsUpdate=!0;let P=q*4;for(let z=0;z<Z;z++){let A=U[z],w=E[z],V=R[z],T=C*I*4*z;for(let y=0;y<A.count;y++){let k=y*P;if(F===!0)N.fromBufferAttribute(A,y),_[T+k+0]=N.x,_[T+k+1]=N.y,_[T+k+2]=N.z,_[T+k+3]=0;if(B===!0)N.fromBufferAttribute(w,y),_[T+k+4]=N.x,_[T+k+5]=N.y,_[T+k+6]=N.z,_[T+k+7]=0;if(O===!0)N.fromBufferAttribute(V,y),_[T+k+8]=N.x,_[T+k+9]=N.y,_[T+k+10]=N.z,_[T+k+11]=V.itemSize===4?N.w:1}}W={count:Z,texture:G,size:new f7(C,I)},X.set(J,W),J.addEventListener("dispose",S)}if(M.isInstancedMesh===!0&&M.morphTexture!==null)L.getUniforms().setValue(D,"morphTexture",M.morphTexture,Y);else{let F=0;for(let O=0;O<Q.length;O++)F+=Q[O];let B=J.morphTargetsRelative?1:1-F;L.getUniforms().setValue(D,"morphTargetBaseInfluence",B),L.getUniforms().setValue(D,"morphTargetInfluences",Q)}L.getUniforms().setValue(D,"morphTargetsTexture",W.texture,Y),L.getUniforms().setValue(D,"morphTargetsTextureSize",W.size)}return{update:K}}function zL(D,$,Y,X,N){let K=new WeakMap;function M(Q){let H=N.render.frame,Z=Q.geometry,W=$.get(Q,Z);if(K.get(W)!==H)$.update(W),K.set(W,H);if(Q.isInstancedMesh){if(Q.hasEventListener("dispose",L)===!1)Q.addEventListener("dispose",L);if(K.get(Q)!==H){if(Y.update(Q.instanceMatrix,D.ARRAY_BUFFER),Q.instanceColor!==null)Y.update(Q.instanceColor,D.ARRAY_BUFFER);K.set(Q,H)}}if(Q.isSkinnedMesh){let F=Q.skeleton;if(K.get(F)!==H)F.update(),K.set(F,H)}return W}function J(){K=new WeakMap}function L(Q){let H=Q.target;if(H.removeEventListener("dispose",L),X.releaseStatesOfObject(H),Y.remove(H.instanceMatrix),H.instanceColor!==null)Y.remove(H.instanceColor)}return{update:M,dispose:J}}var SL={[I$]:"LINEAR_TONE_MAPPING",[k$]:"REINHARD_TONE_MAPPING",[T$]:"CINEON_TONE_MAPPING",[d0]:"ACES_FILMIC_TONE_MAPPING",[c0]:"AGX_TONE_MAPPING",[S$]:"NEUTRAL_TONE_MAPPING",[z$]:"CUSTOM_TONE_MAPPING"};function wL(D,$,Y,X,N,K){let M=new B3($,Y,{type:D,depthBuffer:N,stencilBuffer:K,samples:X?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),J=null,L=null,Q=null,H=new Y3;H.setAttribute("position",new d7([-1,3,0,-1,-1,0,3,-1,0],3)),H.setAttribute("uv",new d7([0,2,0,0,2,0],2));let Z=new IY({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),W=new a7(H,Z),F=new H2(-1,1,1,-1,0,1),B=null,O=null,U=!1,E,R=null,q=[],C=!1;this.setSize=function(I,_){if(M.setSize(I,_),J!==null)J.setSize(I,_);if(L!==null)L.setSize(I,_);for(let G=0;G<q.length;G++){let P=q[G];if(P.setSize)P.setSize(I,_)}},this.setEffects=function(I){q=I,C=q.length>0&&q[0].isRenderPass===!0;let{width:_,height:G}=M;if(q.length>0&&J===null)J=new B3(_,G,{type:b3,depthBuffer:!1,stencilBuffer:!1}),L=new B3(_,G,{type:b3,depthBuffer:!1,stencilBuffer:!1});let P=N===!0&&q.some((S)=>S.needsDepthTexture===!0);if(P!==(M.depthTexture!==null)){if(P===!0&&Q===null){if(Q=new E2(_,G),K===!0)Q.format=W2,Q.type=z2}M.dispose(),M.depthTexture=P?Q:null,M.resolveDepthBuffer=P,M.storeMultisampledDepthBuffer=P}for(let S=0;S<q.length;S++){let z=q[S];if(z.setSize)z.setSize(_,G);if(P&&z.needsDepthTexture===!0&&z.setDepthTexture)z.setDepthTexture(Q)}},this.begin=function(I,_){if(U)return!1;if(I.toneMapping===T5&&q.length===0)return!1;if(R=_,_!==null){let{width:G,height:P}=_;if(M.width!==G||M.height!==P)this.setSize(G,P)}if(C===!1)I.setRenderTarget(M);return E=I.toneMapping,I.toneMapping=T5,!0},this.hasRenderPass=function(){return C},this.end=function(I,_){I.toneMapping=E,U=!0;let G=M,P=J;for(let S=0;S<q.length;S++){let z=q[S];if(z.enabled===!1)continue;if(z.render(I,P,G,_),z.needsSwap!==!1)G=P,P=P===J?L:J}if(B!==I.outputColorSpace||O!==I.toneMapping){if(B=I.outputColorSpace,O=I.toneMapping,Z.defines={},n7.getTransfer(B)===M3)Z.defines.SRGB_TRANSFER="";let S=SL[O];if(S)Z.defines[S]="";Z.needsUpdate=!0}Z.uniforms.tDiffuse.value=G.texture,I.setRenderTarget(R),I.render(W,F),R=null,U=!1},this.isCompositing=function(){return U},this.dispose=function(){if(M.dispose(),J!==null)J.dispose();if(L!==null)L.dispose();H.dispose(),Z.dispose()}}var m8=new y3,p8=new E2(1,1),l8=new W4(1),d8=new Y4,c8=new PY,n8=new Q4,R8=[],q8=[],_8=new Float32Array(16),P8=new Float32Array(9),A8=new Float32Array(4);function P0(D,$,Y){let X=D[0];if(X<=0||X>0)return D;let N=$*Y,K=R8[N];if(K===void 0)K=new Float32Array(N),R8[N]=K;if($!==0){X.toArray(K,0);for(let M=1,J=0;M!==$;++M)J+=Y,D[M].toArray(K,J)}return K}function V3(D,$){if(D.length!==$.length)return!1;for(let Y=0,X=D.length;Y<X;Y++)if(D[Y]!==$[Y])return!1;return!0}function I3(D,$){for(let Y=0,X=$.length;Y<X;Y++)D[Y]=$[Y]}function P4(D,$){let Y=q8[$];if(Y===void 0)Y=new Int32Array($),q8[$]=Y;for(let X=0;X!==$;++X)Y[X]=D.allocateTextureUnit();return Y}function jL(D,$){let Y=this.cache;if(Y[0]===$)return;D.uniform1f(this.addr,$),Y[0]=$}function vL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y)D.uniform2f(this.addr,$.x,$.y),Y[0]=$.x,Y[1]=$.y}else{if(V3(Y,$))return;D.uniform2fv(this.addr,$),I3(Y,$)}}function fL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y||Y[2]!==$.z)D.uniform3f(this.addr,$.x,$.y,$.z),Y[0]=$.x,Y[1]=$.y,Y[2]=$.z}else if($.r!==void 0){if(Y[0]!==$.r||Y[1]!==$.g||Y[2]!==$.b)D.uniform3f(this.addr,$.r,$.g,$.b),Y[0]=$.r,Y[1]=$.g,Y[2]=$.b}else{if(V3(Y,$))return;D.uniform3fv(this.addr,$),I3(Y,$)}}function yL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y||Y[2]!==$.z||Y[3]!==$.w)D.uniform4f(this.addr,$.x,$.y,$.z,$.w),Y[0]=$.x,Y[1]=$.y,Y[2]=$.z,Y[3]=$.w}else{if(V3(Y,$))return;D.uniform4fv(this.addr,$),I3(Y,$)}}function bL(D,$){let Y=this.cache,X=$.elements;if(X===void 0){if(V3(Y,$))return;D.uniformMatrix2fv(this.addr,!1,$),I3(Y,$)}else{if(V3(Y,X))return;A8.set(X),D.uniformMatrix2fv(this.addr,!1,A8),I3(Y,X)}}function hL(D,$){let Y=this.cache,X=$.elements;if(X===void 0){if(V3(Y,$))return;D.uniformMatrix3fv(this.addr,!1,$),I3(Y,$)}else{if(V3(Y,X))return;P8.set(X),D.uniformMatrix3fv(this.addr,!1,P8),I3(Y,X)}}function xL(D,$){let Y=this.cache,X=$.elements;if(X===void 0){if(V3(Y,$))return;D.uniformMatrix4fv(this.addr,!1,$),I3(Y,$)}else{if(V3(Y,X))return;_8.set(X),D.uniformMatrix4fv(this.addr,!1,_8),I3(Y,X)}}function gL(D,$){let Y=this.cache;if(Y[0]===$)return;D.uniform1i(this.addr,$),Y[0]=$}function uL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y)D.uniform2i(this.addr,$.x,$.y),Y[0]=$.x,Y[1]=$.y}else{if(V3(Y,$))return;D.uniform2iv(this.addr,$),I3(Y,$)}}function mL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y||Y[2]!==$.z)D.uniform3i(this.addr,$.x,$.y,$.z),Y[0]=$.x,Y[1]=$.y,Y[2]=$.z}else{if(V3(Y,$))return;D.uniform3iv(this.addr,$),I3(Y,$)}}function pL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y||Y[2]!==$.z||Y[3]!==$.w)D.uniform4i(this.addr,$.x,$.y,$.z,$.w),Y[0]=$.x,Y[1]=$.y,Y[2]=$.z,Y[3]=$.w}else{if(V3(Y,$))return;D.uniform4iv(this.addr,$),I3(Y,$)}}function lL(D,$){let Y=this.cache;if(Y[0]===$)return;D.uniform1ui(this.addr,$),Y[0]=$}function dL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y)D.uniform2ui(this.addr,$.x,$.y),Y[0]=$.x,Y[1]=$.y}else{if(V3(Y,$))return;D.uniform2uiv(this.addr,$),I3(Y,$)}}function cL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y||Y[2]!==$.z)D.uniform3ui(this.addr,$.x,$.y,$.z),Y[0]=$.x,Y[1]=$.y,Y[2]=$.z}else{if(V3(Y,$))return;D.uniform3uiv(this.addr,$),I3(Y,$)}}function nL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y||Y[2]!==$.z||Y[3]!==$.w)D.uniform4ui(this.addr,$.x,$.y,$.z,$.w),Y[0]=$.x,Y[1]=$.y,Y[2]=$.z,Y[3]=$.w}else{if(V3(Y,$))return;D.uniform4uiv(this.addr,$),I3(Y,$)}}function A4(D){if(D.version===0)D.compareFunction=FY,D.needsUpdate=!0;return D}function iL(D,$,Y){let X=this.cache,N=Y.allocateTextureUnit();if(X[0]!==N)D.uniform1i(this.addr,N),X[0]=N;let K;if(this.type===D.SAMPLER_2D_SHADOW)K=A4(p8);else K=m8;Y.setTexture2D($||K,N)}function oL(D,$,Y){let X=this.cache,N=Y.allocateTextureUnit();if(X[0]!==N)D.uniform1i(this.addr,N),X[0]=N;Y.setTexture3D($||c8,N)}function sL(D,$,Y){let X=this.cache,N=Y.allocateTextureUnit();if(X[0]!==N)D.uniform1i(this.addr,N),X[0]=N;let K;if(this.type===D.SAMPLER_CUBE_SHADOW)K=A4(l8);else K=n8;Y.setTextureCube($||K,N)}function aL(D,$,Y){let X=this.cache,N=Y.allocateTextureUnit();if(X[0]!==N)D.uniform1i(this.addr,N),X[0]=N;Y.setTexture2DArray($||d8,N)}function rL(D){switch(D){case 5126:return jL;case 35664:return vL;case 35665:return fL;case 35666:return yL;case 35674:return bL;case 35675:return hL;case 35676:return xL;case 5124:case 35670:return gL;case 35667:case 35671:return uL;case 35668:case 35672:return mL;case 35669:case 35673:return pL;case 5125:return lL;case 36294:return dL;case 36295:return cL;case 36296:return nL;case 35678:case 36198:case 36298:case 36306:case 35682:return iL;case 35679:case 36299:case 36307:return oL;case 35680:case 36300:case 36308:case 36293:return sL;case 36289:case 36303:case 36311:case 36292:return aL}}function tL(D,$){D.uniform1fv(this.addr,$)}function eL(D,$){let Y=P0($,this.size,2);D.uniform2fv(this.addr,Y)}function DQ(D,$){let Y=P0($,this.size,3);D.uniform3fv(this.addr,Y)}function $Q(D,$){let Y=P0($,this.size,4);D.uniform4fv(this.addr,Y)}function YQ(D,$){let Y=P0($,this.size,4);D.uniformMatrix2fv(this.addr,!1,Y)}function XQ(D,$){let Y=P0($,this.size,9);D.uniformMatrix3fv(this.addr,!1,Y)}function NQ(D,$){let Y=P0($,this.size,16);D.uniformMatrix4fv(this.addr,!1,Y)}function KQ(D,$){D.uniform1iv(this.addr,$)}function MQ(D,$){D.uniform2iv(this.addr,$)}function JQ(D,$){D.uniform3iv(this.addr,$)}function LQ(D,$){D.uniform4iv(this.addr,$)}function QQ(D,$){D.uniform1uiv(this.addr,$)}function WQ(D,$){D.uniform2uiv(this.addr,$)}function ZQ(D,$){D.uniform3uiv(this.addr,$)}function GQ(D,$){D.uniform4uiv(this.addr,$)}function EQ(D,$,Y){let X=this.cache,N=$.length,K=P4(Y,N);if(!V3(X,K))D.uniform1iv(this.addr,K),I3(X,K);let M;if(this.type===D.SAMPLER_2D_SHADOW)M=A4(p8);else M=m8;for(let J=0;J!==N;++J)Y.setTexture2D($[J]||M,K[J])}function HQ(D,$,Y){let X=this.cache,N=$.length,K=P4(Y,N);if(!V3(X,K))D.uniform1iv(this.addr,K),I3(X,K);for(let M=0;M!==N;++M)Y.setTexture3D($[M]||c8,K[M])}function UQ(D,$,Y){let X=this.cache,N=$.length,K=P4(Y,N);if(!V3(X,K))D.uniform1iv(this.addr,K),I3(X,K);let M;if(this.type===D.SAMPLER_CUBE_SHADOW)M=A4(l8);else M=n8;for(let J=0;J!==N;++J)Y.setTextureCube($[J]||M,K[J])}function CQ(D,$,Y){let X=this.cache,N=$.length,K=P4(Y,N);if(!V3(X,K))D.uniform1iv(this.addr,K),I3(X,K);for(let M=0;M!==N;++M)Y.setTexture2DArray($[M]||d8,K[M])}function BQ(D){switch(D){case 5126:return tL;case 35664:return eL;case 35665:return DQ;case 35666:return $Q;case 35674:return YQ;case 35675:return XQ;case 35676:return NQ;case 5124:case 35670:return KQ;case 35667:case 35671:return MQ;case 35668:case 35672:return JQ;case 35669:case 35673:return LQ;case 5125:return QQ;case 36294:return WQ;case 36295:return ZQ;case 36296:return GQ;case 35678:case 36198:case 36298:case 36306:case 35682:return EQ;case 35679:case 36299:case 36307:return HQ;case 35680:case 36300:case 36308:case 36293:return UQ;case 36289:case 36303:case 36311:case 36292:return CQ}}class i8{constructor(D,$,Y){this.id=D,this.addr=Y,this.cache=[],this.type=$.type,this.setValue=rL($.type)}}class o8{constructor(D,$,Y){this.id=D,this.addr=Y,this.cache=[],this.type=$.type,this.size=$.size,this.setValue=BQ($.type)}}class s8{constructor(D){this.id=D,this.seq=[],this.map={}}setValue(D,$,Y){let X=this.seq;for(let N=0,K=X.length;N!==K;++N){let M=X[N];M.setValue(D,$[M.id],Y)}}}var dY=/(\w+)(\])?(\[|\.)?/g;function V8(D,$){D.seq.push($),D.map[$.id]=$}function FQ(D,$,Y){let X=D.name,N=X.length;dY.lastIndex=0;while(!0){let K=dY.exec(X),M=dY.lastIndex,J=K[1],L=K[2]==="]",Q=K[3];if(L)J=J|0;if(Q===void 0||Q==="["&&M+2===N){V8(Y,Q===void 0?new i8(J,D,$):new o8(J,D,$));break}else{let Z=Y.map[J];if(Z===void 0)Z=new s8(J),V8(Y,Z);Y=Z}}}class MD{constructor(D,$){this.seq=[],this.map={};let Y=D.getProgramParameter($,D.ACTIVE_UNIFORMS);for(let K=0;K<Y;++K){let M=D.getActiveUniform($,K),J=D.getUniformLocation($,M.name);FQ(M,J,this)}let X=[],N=[];for(let K of this.seq)if(K.type===D.SAMPLER_2D_SHADOW||K.type===D.SAMPLER_CUBE_SHADOW||K.type===D.SAMPLER_2D_ARRAY_SHADOW)X.push(K);else N.push(K);if(X.length>0)this.seq=X.concat(N)}setValue(D,$,Y,X){let N=this.map[$];if(N!==void 0)N.setValue(D,Y,X)}setOptional(D,$,Y){let X=$[Y];if(X!==void 0)this.setValue(D,Y,X)}static upload(D,$,Y,X){for(let N=0,K=$.length;N!==K;++N){let M=$[N],J=Y[M.id];if(J.needsUpdate!==!1)M.setValue(D,J.value,X)}}static seqWithValue(D,$){let Y=[];for(let X=0,N=D.length;X!==N;++X){let K=D[X];if(K.id in $)Y.push(K)}return Y}}function I8(D,$,Y){let X=D.createShader($);return D.shaderSource(X,Y),D.compileShader(X),X}var OQ=37297,RQ=0;function qQ(D,$){let Y=D.split(`
`),X=[],N=Math.max($-6,0),K=Math.min($+6,Y.length);for(let M=N;M<K;M++){let J=M+1;X.push(`${J===$?">":" "} ${J}: ${Y[M]}`)}return X.join(`
`)}var k8=new y7;function _Q(D){n7._getMatrix(k8,n7.workingColorSpace,D);let $=`mat3( ${k8.elements.map((Y)=>Y.toFixed(4))} )`;switch(n7.getTransfer(D)){case UY:return[$,"LinearTransferOETF"];case M3:return[$,"sRGBTransferOETF"];default:return P7("WebGLProgram: Unsupported color space: ",D),[$,"LinearTransferOETF"]}}function T8(D,$,Y){let X=D.getShaderParameter($,D.COMPILE_STATUS),K=(D.getShaderInfoLog($)||"").trim();if(X&&K==="")return"";let M=/ERROR: 0:(\d+)/.exec(K);if(M){let J=parseInt(M[1]);return Y.toUpperCase()+`

`+K+`

`+qQ(D.getShaderSource($),J)}else return K}function PQ(D,$){let Y=_Q($);return[`vec4 ${D}( vec4 value ) {`,`	return ${Y[1]}( vec4( ${Y[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var AQ={[I$]:"Linear",[k$]:"Reinhard",[T$]:"Cineon",[d0]:"ACESFilmic",[c0]:"AgX",[S$]:"Neutral",[z$]:"Custom"};function VQ(D,$){let Y=AQ[$];if(Y===void 0)return P7("WebGLProgram: Unsupported toneMapping:",$),"vec3 "+D+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+D+"( vec3 color ) { return "+Y+"ToneMapping( color ); }"}var R4=new n;function IQ(){n7.getLuminanceCoefficients(R4);let D=R4.x.toFixed(4),$=R4.y.toFixed(4),Y=R4.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${D}, ${$}, ${Y} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function kQ(D){return[D.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",D.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(KD).join(`
`)}function TQ(D){let $=[];for(let Y in D){let X=D[Y];if(X===!1)continue;$.push("#define "+Y+" "+X)}return $.join(`
`)}function zQ(D,$){let Y={},X=D.getProgramParameter($,D.ACTIVE_ATTRIBUTES);for(let N=0;N<X;N++){let K=D.getActiveAttrib($,N),M=K.name,J=1;if(K.type===D.FLOAT_MAT2)J=2;if(K.type===D.FLOAT_MAT3)J=3;if(K.type===D.FLOAT_MAT4)J=4;Y[M]={type:K.type,location:D.getAttribLocation($,M),locationSize:J}}return Y}function KD(D){return D!==""}function z8(D,$){let Y=$.numSpotLightShadows+$.numSpotLightMaps-$.numSpotLightShadowsWithMaps;return D.replace(/NUM_SUN_LIGHTS/g,$.numSunLights).replace(/NUM_DIR_LIGHTS/g,$.numDirLights).replace(/NUM_SPOT_LIGHTS/g,$.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,$.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Y).replace(/NUM_RECT_AREA_LIGHTS/g,$.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,$.numPointLights).replace(/NUM_HEMI_LIGHTS/g,$.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,$.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,$.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,$.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,$.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,$.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,$.numLightProbeGrids)}function S8(D,$){return D.replace(/NUM_CLIPPING_PLANES/g,$.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,$.numClippingPlanes-$.numClipIntersection)}var SQ=/^[ \t]*#include +<([\w\d./]+)>/gm;function nY(D){return D.replace(SQ,wQ)}function wQ(D,$){let Y=m7[$];if(Y===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+$+">");return nY(Y)}var jQ=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function w8(D){return D.replace(jQ,vQ)}function vQ(D,$,Y,X){let N="";for(let K=parseInt($);K<parseInt(Y);K++)N+=X.replace(/\[\s*i\s*\]/g,"[ "+K+" ]").replace(/UNROLLED_LOOP_INDEX/g,K);return N}function j8(D){let $=`precision ${D.precision} float;
	precision ${D.precision} int;
	precision ${D.precision} sampler2D;
	precision ${D.precision} samplerCube;
	precision ${D.precision} sampler3D;
	precision ${D.precision} sampler2DArray;
	precision ${D.precision} sampler2DShadow;
	precision ${D.precision} samplerCubeShadow;
	precision ${D.precision} sampler2DArrayShadow;
	precision ${D.precision} isampler2D;
	precision ${D.precision} isampler3D;
	precision ${D.precision} isamplerCube;
	precision ${D.precision} isampler2DArray;
	precision ${D.precision} usampler2D;
	precision ${D.precision} usampler3D;
	precision ${D.precision} usamplerCube;
	precision ${D.precision} usampler2DArray;
	`;if(D.precision==="highp")$+=`
#define HIGH_PRECISION`;else if(D.precision==="mediump")$+=`
#define MEDIUM_PRECISION`;else if(D.precision==="lowp")$+=`
#define LOW_PRECISION`;return $}var fQ={[T2]:"SHADOWMAP_TYPE_PCF",[C0]:"SHADOWMAP_TYPE_VSM"};function yQ(D){return fQ[D.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bQ={[F0]:"ENVMAP_MODE_REFRACTION"};function hQ(D){if(D.envMap===!1)return"ENVMAP_MODE_REFLECTION";return bQ[D.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xQ={[xN]:"ENVMAP_BLENDING_MULTIPLY",[gN]:"ENVMAP_BLENDING_MIX",[uN]:"ENVMAP_BLENDING_ADD"};function gQ(D){if(D.envMap===!1)return"ENVMAP_BLENDING_NONE";return xQ[D.combine]||"ENVMAP_BLENDING_NONE"}function uQ(D,$,Y,X){let N=D.getContext(),K=Y.defines,M=Y.vertexShader,J=Y.fragmentShader,L=yQ(Y),Q=Y.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",H=hQ(Y),Z=gQ(Y),W=kQ(Y),F=TQ(K),B=N.createProgram(),O,U,E=Y.glslVersion?"#version "+Y.glslVersion+`
`:"";if(Y.isRawShaderMaterial){if(O=["#define SHADER_TYPE "+Y.shaderType,"#define SHADER_NAME "+Y.shaderName,F].filter(KD).join(`
`),O.length>0)O+=`
`;if(U=["#define SHADER_TYPE "+Y.shaderType,"#define SHADER_NAME "+Y.shaderName,F].filter(KD).join(`
`),U.length>0)U+=`
`}else O=[j8(Y),"#define SHADER_TYPE "+Y.shaderType,"#define SHADER_NAME "+Y.shaderName,F,Y.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Y.batching?"#define USE_BATCHING":"",Y.batchingColor?"#define USE_BATCHING_COLOR":"",Y.instancing?"#define USE_INSTANCING":"",Y.instancingColor?"#define USE_INSTANCING_COLOR":"",Y.instancingMorph?"#define USE_INSTANCING_MORPH":"",Y.useFog&&Y.fog?"#define USE_FOG":"",Y.useFog&&Y.fogExp2?"#define FOG_EXP2":"",Y.map?"#define USE_MAP":"",Y.envMap?"#define USE_ENVMAP":"",Y.envMap?"#define "+H:"",Y.lightMap?"#define USE_LIGHTMAP":"",Y.aoMap?"#define USE_AOMAP":"",Y.bumpMap?"#define USE_BUMPMAP":"",Y.normalMap?"#define USE_NORMALMAP":"",Y.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Y.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Y.displacementMap?"#define USE_DISPLACEMENTMAP":"",Y.emissiveMap?"#define USE_EMISSIVEMAP":"",Y.anisotropy?"#define USE_ANISOTROPY":"",Y.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Y.clearcoatMap?"#define USE_CLEARCOATMAP":"",Y.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Y.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Y.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",Y.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Y.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Y.specularMap?"#define USE_SPECULARMAP":"",Y.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Y.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Y.roughnessMap?"#define USE_ROUGHNESSMAP":"",Y.metalnessMap?"#define USE_METALNESSMAP":"",Y.alphaMap?"#define USE_ALPHAMAP":"",Y.alphaHash?"#define USE_ALPHAHASH":"",Y.transmission?"#define USE_TRANSMISSION":"",Y.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Y.thicknessMap?"#define USE_THICKNESSMAP":"",Y.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Y.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Y.mapUv?"#define MAP_UV "+Y.mapUv:"",Y.alphaMapUv?"#define ALPHAMAP_UV "+Y.alphaMapUv:"",Y.lightMapUv?"#define LIGHTMAP_UV "+Y.lightMapUv:"",Y.aoMapUv?"#define AOMAP_UV "+Y.aoMapUv:"",Y.emissiveMapUv?"#define EMISSIVEMAP_UV "+Y.emissiveMapUv:"",Y.bumpMapUv?"#define BUMPMAP_UV "+Y.bumpMapUv:"",Y.normalMapUv?"#define NORMALMAP_UV "+Y.normalMapUv:"",Y.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Y.displacementMapUv:"",Y.metalnessMapUv?"#define METALNESSMAP_UV "+Y.metalnessMapUv:"",Y.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Y.roughnessMapUv:"",Y.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Y.anisotropyMapUv:"",Y.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Y.clearcoatMapUv:"",Y.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Y.clearcoatNormalMapUv:"",Y.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Y.clearcoatRoughnessMapUv:"",Y.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+Y.diffuseRoughnessMapUv:"",Y.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Y.iridescenceMapUv:"",Y.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Y.iridescenceThicknessMapUv:"",Y.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Y.sheenColorMapUv:"",Y.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Y.sheenRoughnessMapUv:"",Y.specularMapUv?"#define SPECULARMAP_UV "+Y.specularMapUv:"",Y.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Y.specularColorMapUv:"",Y.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Y.specularIntensityMapUv:"",Y.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Y.transmissionMapUv:"",Y.thicknessMapUv?"#define THICKNESSMAP_UV "+Y.thicknessMapUv:"",Y.vertexTangents&&Y.flatShading===!1?"#define USE_TANGENT":"",Y.vertexNormals?"#define HAS_NORMAL":"",Y.vertexColors?"#define USE_COLOR":"",Y.vertexAlphas?"#define USE_COLOR_ALPHA":"",Y.vertexUv1s?"#define USE_UV1":"",Y.vertexUv2s?"#define USE_UV2":"",Y.vertexUv3s?"#define USE_UV3":"",Y.pointsUvs?"#define USE_POINTS_UV":"",Y.flatShading?"#define FLAT_SHADED":"",Y.skinning?"#define USE_SKINNING":"",Y.morphTargets?"#define USE_MORPHTARGETS":"",Y.morphNormals&&Y.flatShading===!1?"#define USE_MORPHNORMALS":"",Y.morphColors?"#define USE_MORPHCOLORS":"",Y.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Y.morphTextureStride:"",Y.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Y.morphTargetsCount:"",Y.doubleSided?"#define DOUBLE_SIDED":"",Y.flipSided?"#define FLIP_SIDED":"",Y.shadowMapEnabled?"#define USE_SHADOWMAP":"",Y.shadowMapEnabled?"#define "+L:"",Y.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Y.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Y.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Y.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(KD).join(`
`),U=[j8(Y),"#define SHADER_TYPE "+Y.shaderType,"#define SHADER_NAME "+Y.shaderName,F,Y.useFog&&Y.fog?"#define USE_FOG":"",Y.useFog&&Y.fogExp2?"#define FOG_EXP2":"",Y.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Y.map?"#define USE_MAP":"",Y.matcap?"#define USE_MATCAP":"",Y.envMap?"#define USE_ENVMAP":"",Y.envMap?"#define "+Q:"",Y.envMap?"#define "+H:"",Y.envMap?"#define "+Z:"",Y.envMapPMREM?"#define ENVMAP_MAX_LOD "+Y.envMapMaxLod+".0":"",Y.envMapPMREM?"#define ENVMAP_SIZE "+Y.envMapSize+".0":"",Y.lightMap?"#define USE_LIGHTMAP":"",Y.aoMap?"#define USE_AOMAP":"",Y.bumpMap?"#define USE_BUMPMAP":"",Y.normalMap?"#define USE_NORMALMAP":"",Y.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Y.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Y.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",Y.emissiveMap?"#define USE_EMISSIVEMAP":"",Y.anisotropy?"#define USE_ANISOTROPY":"",Y.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Y.clearcoat?"#define USE_CLEARCOAT":"",Y.clearcoatMap?"#define USE_CLEARCOATMAP":"",Y.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Y.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Y.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",Y.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",Y.dispersion?"#define USE_DISPERSION":"",Y.retroreflection?"#define USE_RETROREFLECTION":"",Y.iridescence?"#define USE_IRIDESCENCE":"",Y.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Y.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Y.specularMap?"#define USE_SPECULARMAP":"",Y.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Y.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Y.roughnessMap?"#define USE_ROUGHNESSMAP":"",Y.metalnessMap?"#define USE_METALNESSMAP":"",Y.alphaMap?"#define USE_ALPHAMAP":"",Y.alphaTest?"#define USE_ALPHATEST":"",Y.alphaHash?"#define USE_ALPHAHASH":"",Y.sheen?"#define USE_SHEEN":"",Y.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Y.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Y.transmission?"#define USE_TRANSMISSION":"",Y.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Y.thicknessMap?"#define USE_THICKNESSMAP":"",Y.vertexTangents&&Y.flatShading===!1?"#define USE_TANGENT":"",Y.vertexColors||Y.instancingColor?"#define USE_COLOR":"",Y.vertexAlphas||Y.batchingColor?"#define USE_COLOR_ALPHA":"",Y.vertexUv1s?"#define USE_UV1":"",Y.vertexUv2s?"#define USE_UV2":"",Y.vertexUv3s?"#define USE_UV3":"",Y.pointsUvs?"#define USE_POINTS_UV":"",Y.gradientMap?"#define USE_GRADIENTMAP":"",Y.flatShading?"#define FLAT_SHADED":"",Y.doubleSided?"#define DOUBLE_SIDED":"",Y.flipSided?"#define FLIP_SIDED":"",Y.shadowMapEnabled?"#define USE_SHADOWMAP":"",Y.shadowMapEnabled?"#define "+L:"",Y.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Y.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Y.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Y.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Y.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Y.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Y.toneMapping!==T5?"#define TONE_MAPPING":"",Y.toneMapping!==T5?m7.tonemapping_pars_fragment:"",Y.toneMapping!==T5?VQ("toneMapping",Y.toneMapping):"",Y.dithering?"#define DITHERING":"",Y.opaque?"#define OPAQUE":"",m7.colorspace_pars_fragment,PQ("linearToOutputTexel",Y.outputColorSpace),IQ(),Y.useDepthPacking?"#define DEPTH_PACKING "+Y.depthPacking:"",`
`].filter(KD).join(`
`);if(M=nY(M),M=z8(M,Y),M=S8(M,Y),J=nY(J),J=z8(J,Y),J=S8(J,Y),M=w8(M),J=w8(J),Y.isRawShaderMaterial!==!0)E=`#version 300 es
`,O=[W,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+O,U=["#define varying in",Y.glslVersion===OY?"":"layout(location = 0) out highp vec4 pc_fragColor;",Y.glslVersion===OY?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+U;let R=E+O+M,q=E+U+J,C=I8(N,N.VERTEX_SHADER,R),I=I8(N,N.FRAGMENT_SHADER,q);if(N.attachShader(B,C),N.attachShader(B,I),Y.index0AttributeName!==void 0)N.bindAttribLocation(B,0,Y.index0AttributeName);else if(Y.hasPositionAttribute===!0)N.bindAttribLocation(B,0,"position");N.linkProgram(B);function _(z){if(D.debug.checkShaderErrors){let A=N.getProgramInfoLog(B)||"",w=N.getShaderInfoLog(C)||"",V=N.getShaderInfoLog(I)||"",T=A.trim(),y=w.trim(),k=V.trim(),v=!0,l=!0;if(N.getProgramParameter(B,N.LINK_STATUS)===!1)if(v=!1,typeof D.debug.onShaderError==="function")D.debug.onShaderError(N,B,C,I);else{let b=T8(N,C,"vertex"),p=T8(N,I,"fragment");z7("WebGLProgram: Shader Error "+N.getError()+" - VALIDATE_STATUS "+N.getProgramParameter(B,N.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+T+`
`+b+`
`+p)}else if(T!=="")P7("WebGLProgram: Program Info Log:",T);else if(y===""||k==="")l=!1;if(l)z.diagnostics={runnable:v,programLog:T,vertexShader:{log:y,prefix:O},fragmentShader:{log:k,prefix:U}}}N.deleteShader(C),N.deleteShader(I),G=new MD(N,B),P=zQ(N,B)}let G;this.getUniforms=function(){if(G===void 0)_(this);return G};let P;this.getAttributes=function(){if(P===void 0)_(this);return P};let S=Y.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(S===!1)S=N.getProgramParameter(B,OQ);return S},this.destroy=function(){X.releaseStatesOfProgram(this),N.deleteProgram(B),this.program=void 0},this.type=Y.shaderType,this.name=Y.shaderName,this.id=RQ++,this.cacheKey=$,this.usedTimes=1,this.program=B,this.vertexShader=C,this.fragmentShader=I,this}var mQ=0;class a8{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(D,$,Y){let X=this._getShaderCacheForMaterial(D);if(X.has($)===!1)X.add($),$.usedTimes++;if(X.has(Y)===!1)X.add(Y),Y.usedTimes++;return this}remove(D){let $=this.materialCache.get(D);for(let Y of $)if(Y.usedTimes--,Y.usedTimes===0)this.shaderCache.delete(Y.code);return this.materialCache.delete(D),this}getVertexShaderStage(D){return this._getShaderStage(D.vertexShader)}getFragmentShaderStage(D){return this._getShaderStage(D.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(D){let $=this.materialCache,Y=$.get(D);if(Y===void 0)Y=new Set,$.set(D,Y);return Y}_getShaderStage(D){let $=this.shaderCache,Y=$.get(D);if(Y===void 0)Y=new r8(D),$.set(D,Y);return Y}}class r8{constructor(D){this.id=mQ++,this.code=D,this.usedTimes=0}}function pQ(D){return D===S2||D===eD||D===D4}function lQ(D,$,Y,X,N,K){let M=new X4,J=new a8,L=new Set,Q=[],H=new Map,Z=X.logarithmicDepthBuffer,W={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function F(G){if(L.add(G),G===0)return"uv";return`uv${G}`}function B(G,P,S,z,A,w){let V=z.fog,T=A.geometry,y=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?z.environment:null,k=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,v=$.get(G.envMap||y,k),l=W[G.type],b=X.precision;if(G.precision!==null){if(b=X.getMaxPrecision(G.precision),b!==G.precision)P7("WebGLProgram.getParameters:",G.precision,"not supported, using",b,"instead.")}let p=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,d=p!==void 0?p.length:0,g=0;if(T.morphAttributes.position!==void 0)g=1;if(T.morphAttributes.normal!==void 0)g=2;if(T.morphAttributes.color!==void 0)g=3;let m,a,c,f;if(l){let t=w5[l];m=t.vertexShader,a=t.fragmentShader}else{m=G.vertexShader,a=G.fragmentShader;let t=J.getVertexShaderStage(G),o6=J.getFragmentShaderStage(G);J.update(G,t,o6),c=t.id,f=o6.id}let E6=D.getRenderTarget(),N6=D.state.buffers.depth.getReversed(),W6=A.isInstancedMesh===!0,A6=A.isBatchedMesh===!0,h6=!!G.map,v6=!!G.matcap,V6=!!v,g6=V6&&v.isPMREMTexture===!0,i=!!G.aoMap,Y6=!!G.lightMap,J6=!!G.bumpMap&&G.wireframe===!1,D6=!!G.normalMap,q6=!!G.displacementMap,R6=!!G.emissiveMap,s=!!G.metalnessMap,M6=!!G.roughnessMap,x=G.anisotropy>0,Q6=G.clearcoat>0,B6=G.diffuseRoughness>0,f6=G.dispersion>0,$6=G.retroreflectivity>0,P6=G.iridescence>0,U6=G.sheen>0,u6=G.transmission>0,a6=x&&!!G.anisotropyMap,u=Q6&&!!G.clearcoatMap,j=Q6&&!!G.clearcoatNormalMap,o=Q6&&!!G.clearcoatRoughnessMap,H6=B6&&!!G.diffuseRoughnessMap,L6=P6&&!!G.iridescenceMap,k6=P6&&!!G.iridescenceThicknessMap,T6=U6&&!!G.sheenColorMap,G6=U6&&!!G.sheenRoughnessMap,X6=!!G.specularMap,w6=!!G.specularColorMap,r=!!G.specularIntensityMap,F6=u6&&!!G.transmissionMap,Z6=u6&&!!G.thicknessMap,y6=!!G.gradientMap,m6=!!G.alphaMap,_6=G.alphaTest>0,x6=!!G.alphaHash,n6=!!G.extensions,c6=T5;if(G.toneMapped){if(E6===null||E6.isXRRenderTarget===!0)c6=D.toneMapping}let Y7=g6?v.isCompressedCubeTexture?v.image[0].mipmaps:v.mipmaps:null,E7={shaderID:l,shaderType:G.type,shaderName:G.name,vertexShader:m,fragmentShader:a,defines:G.defines,customVertexShaderID:c,customFragmentShaderID:f,isRawShaderMaterial:G.isRawShaderMaterial===!0,glslVersion:G.glslVersion,precision:b,batching:A6,batchingColor:A6&&A._colorsTexture!==null,instancing:W6,instancingColor:W6&&A.instanceColor!==null,instancingMorph:W6&&A.morphTexture!==null,outputColorSpace:E6===null?D.outputColorSpace:E6.isXRRenderTarget===!0?E6.texture.colorSpace:n7.workingColorSpace,alphaToCoverage:!!G.alphaToCoverage,map:h6,matcap:v6,envMap:V6,envMapMode:V6&&v.mapping,envMapPMREM:g6,envMapMaxLod:g6?Y7.length-1:null,envMapSize:g6?Y7[0].width:null,aoMap:i,lightMap:Y6,bumpMap:J6,normalMap:D6,displacementMap:q6,emissiveMap:R6,normalMapObjectSpace:D6&&G.normalMapType===aN,normalMapTangentSpace:D6&&G.normalMapType===EY,packedNormalMap:D6&&G.normalMapType===EY&&pQ(G.normalMap.format),metalnessMap:s,roughnessMap:M6,anisotropy:x,anisotropyMap:a6,clearcoat:Q6,clearcoatMap:u,clearcoatNormalMap:j,clearcoatRoughnessMap:o,diffuseRoughness:B6,diffuseRoughnessMap:H6,dispersion:f6,retroreflection:$6,iridescence:P6,iridescenceMap:L6,iridescenceThicknessMap:k6,sheen:U6,sheenColorMap:T6,sheenRoughnessMap:G6,specularMap:X6,specularColorMap:w6,specularIntensityMap:r,transmission:u6,transmissionMap:F6,thicknessMap:Z6,gradientMap:y6,opaque:G.transparent===!1&&G.blending===l0&&G.alphaToCoverage===!1,alphaMap:m6,alphaTest:_6,alphaHash:x6,combine:G.combine,mapUv:h6&&F(G.map.channel),aoMapUv:i&&F(G.aoMap.channel),lightMapUv:Y6&&F(G.lightMap.channel),bumpMapUv:J6&&F(G.bumpMap.channel),normalMapUv:D6&&F(G.normalMap.channel),displacementMapUv:q6&&F(G.displacementMap.channel),emissiveMapUv:R6&&F(G.emissiveMap.channel),metalnessMapUv:s&&F(G.metalnessMap.channel),roughnessMapUv:M6&&F(G.roughnessMap.channel),anisotropyMapUv:a6&&F(G.anisotropyMap.channel),clearcoatMapUv:u&&F(G.clearcoatMap.channel),clearcoatNormalMapUv:j&&F(G.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:o&&F(G.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:H6&&F(G.diffuseRoughnessMap.channel),iridescenceMapUv:L6&&F(G.iridescenceMap.channel),iridescenceThicknessMapUv:k6&&F(G.iridescenceThicknessMap.channel),sheenColorMapUv:T6&&F(G.sheenColorMap.channel),sheenRoughnessMapUv:G6&&F(G.sheenRoughnessMap.channel),specularMapUv:X6&&F(G.specularMap.channel),specularColorMapUv:w6&&F(G.specularColorMap.channel),specularIntensityMapUv:r&&F(G.specularIntensityMap.channel),transmissionMapUv:F6&&F(G.transmissionMap.channel),thicknessMapUv:Z6&&F(G.thicknessMap.channel),alphaMapUv:m6&&F(G.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(D6||x),vertexNormals:!!T.attributes.normal,vertexColors:G.vertexColors,vertexAlphas:G.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!T.attributes.uv&&(h6||m6),fog:!!V,useFog:G.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:G.wireframe===!1&&(G.flatShading===!0||T.attributes.normal===void 0&&D6===!1&&(G.isMeshLambertMaterial||G.isMeshPhongMaterial||G.isMeshStandardMaterial||G.isMeshPhysicalMaterial)),sizeAttenuation:G.sizeAttenuation===!0,logarithmicDepthBuffer:Z,reversedDepthBuffer:N6,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:d,morphTextureStride:g,numSunLights:P.sun.length,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numSunLightShadows:P.sunShadowMap.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:w.filter((t)=>t.texture!==null).length,numClippingPlanes:K.numPlanes,numClipIntersection:K.numIntersection,dithering:G.dithering,shadowMapEnabled:D.shadowMap.enabled&&S.length>0,shadowMapType:D.shadowMap.type,toneMapping:c6,decodeVideoTexture:h6&&G.map.isVideoTexture===!0&&n7.getTransfer(G.map.colorSpace)===M3,decodeVideoTextureEmissive:R6&&G.emissiveMap.isVideoTexture===!0&&n7.getTransfer(G.emissiveMap.colorSpace)===M3,premultipliedAlpha:G.premultipliedAlpha,doubleSided:G.side===A3,flipSided:G.side===c3,useDepthPacking:G.depthPacking>=0,depthPacking:G.depthPacking||0,index0AttributeName:G.index0AttributeName,extensionClipCullDistance:n6&&G.extensions.clipCullDistance===!0&&Y.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(n6&&G.extensions.multiDraw===!0||A6)&&Y.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Y.has("KHR_parallel_shader_compile"),customProgramCacheKey:G.customProgramCacheKey()};return E7.vertexUv1s=L.has(1),E7.vertexUv2s=L.has(2),E7.vertexUv3s=L.has(3),L.clear(),E7}function O(G){let P=[];if(G.shaderID)P.push(G.shaderID);else P.push(G.customVertexShaderID),P.push(G.customFragmentShaderID);if(G.defines!==void 0)for(let S in G.defines)P.push(S),P.push(G.defines[S]);if(G.isRawShaderMaterial===!1)U(P,G),E(P,G),P.push(D.outputColorSpace);return P.push(G.customProgramCacheKey),P.join()}function U(G,P){G.push(P.precision),G.push(P.outputColorSpace),G.push(P.envMapMode),G.push(P.envMapPMREM),G.push(P.envMapMaxLod),G.push(P.envMapSize),G.push(P.mapUv),G.push(P.alphaMapUv),G.push(P.lightMapUv),G.push(P.aoMapUv),G.push(P.bumpMapUv),G.push(P.normalMapUv),G.push(P.displacementMapUv),G.push(P.emissiveMapUv),G.push(P.metalnessMapUv),G.push(P.roughnessMapUv),G.push(P.anisotropyMapUv),G.push(P.clearcoatMapUv),G.push(P.clearcoatNormalMapUv),G.push(P.clearcoatRoughnessMapUv),G.push(P.diffuseRoughnessMapUv),G.push(P.iridescenceMapUv),G.push(P.iridescenceThicknessMapUv),G.push(P.sheenColorMapUv),G.push(P.sheenRoughnessMapUv),G.push(P.specularMapUv),G.push(P.specularColorMapUv),G.push(P.specularIntensityMapUv),G.push(P.transmissionMapUv),G.push(P.thicknessMapUv),G.push(P.combine),G.push(P.fogExp2),G.push(P.sizeAttenuation),G.push(P.morphTargetsCount),G.push(P.numSunLights),G.push(P.numDirLights),G.push(P.numPointLights),G.push(P.numSpotLights),G.push(P.numSpotLightMaps),G.push(P.numHemiLights),G.push(P.numRectAreaLights),G.push(P.numSunLightShadows),G.push(P.numDirLightShadows),G.push(P.numPointLightShadows),G.push(P.numSpotLightShadows),G.push(P.numSpotLightShadowsWithMaps),G.push(P.numLightProbes),G.push(P.numLightProbeGrids),G.push(P.shadowMapType),G.push(P.toneMapping),G.push(P.numClippingPlanes),G.push(P.numClipIntersection),G.push(P.depthPacking)}function E(G,P){if(M.disableAll(),P.instancing)M.enable(0);if(P.instancingColor)M.enable(1);if(P.instancingMorph)M.enable(2);if(P.matcap)M.enable(3);if(P.envMap)M.enable(4);if(P.normalMapObjectSpace)M.enable(5);if(P.normalMapTangentSpace)M.enable(6);if(P.clearcoat)M.enable(7);if(P.iridescence)M.enable(8);if(P.alphaTest)M.enable(9);if(P.vertexColors)M.enable(10);if(P.vertexAlphas)M.enable(11);if(P.vertexUv1s)M.enable(12);if(P.vertexUv2s)M.enable(13);if(P.vertexUv3s)M.enable(14);if(P.vertexTangents)M.enable(15);if(P.anisotropy)M.enable(16);if(P.alphaHash)M.enable(17);if(P.batching)M.enable(18);if(P.dispersion)M.enable(19);if(P.retroreflection)M.enable(24);if(P.diffuseRoughness)M.enable(25);if(P.batchingColor)M.enable(20);if(P.gradientMap)M.enable(21);if(P.packedNormalMap)M.enable(22);if(P.vertexNormals)M.enable(23);if(G.push(M.mask),M.disableAll(),P.fog)M.enable(0);if(P.useFog)M.enable(1);if(P.flatShading)M.enable(2);if(P.logarithmicDepthBuffer)M.enable(3);if(P.reversedDepthBuffer)M.enable(4);if(P.skinning)M.enable(5);if(P.morphTargets)M.enable(6);if(P.morphNormals)M.enable(7);if(P.morphColors)M.enable(8);if(P.premultipliedAlpha)M.enable(9);if(P.shadowMapEnabled)M.enable(10);if(P.doubleSided)M.enable(11);if(P.flipSided)M.enable(12);if(P.useDepthPacking)M.enable(13);if(P.dithering)M.enable(14);if(P.transmission)M.enable(15);if(P.sheen)M.enable(16);if(P.opaque)M.enable(17);if(P.pointsUvs)M.enable(18);if(P.decodeVideoTexture)M.enable(19);if(P.decodeVideoTextureEmissive)M.enable(20);if(P.alphaToCoverage)M.enable(21);if(P.numLightProbeGrids>0)M.enable(22);if(P.hasPositionAttribute)M.enable(23);G.push(M.mask)}function R(G){let P=W[G.type],S;if(P){let z=w5[P];S=W8.clone(z.uniforms)}else S=G.uniforms;return S}function q(G,P){let S=H.get(P);if(S!==void 0)++S.usedTimes;else S=new uQ(D,P,G,N),Q.push(S),H.set(P,S);return S}function C(G){if(--G.usedTimes===0){let P=Q.indexOf(G);Q[P]=Q[Q.length-1],Q.pop(),H.delete(G.cacheKey),G.destroy()}}function I(G){J.remove(G)}function _(){J.dispose()}return{getParameters:B,getProgramCacheKey:O,getUniforms:R,acquireProgram:q,releaseProgram:C,releaseShaderCache:I,programs:Q,dispose:_}}function dQ(){let D=new WeakMap;function $(M){return D.has(M)}function Y(M){let J=D.get(M);if(J===void 0)J={},D.set(M,J);return J}function X(M){D.delete(M)}function N(M,J,L){D.get(M)[J]=L}function K(){D=new WeakMap}return{has:$,get:Y,remove:X,update:N,dispose:K}}function cQ(D,$){if(D.groupOrder!==$.groupOrder)return D.groupOrder-$.groupOrder;else if(D.renderOrder!==$.renderOrder)return D.renderOrder-$.renderOrder;else if(D.material.id!==$.material.id)return D.material.id-$.material.id;else if(D.materialVariant!==$.materialVariant)return D.materialVariant-$.materialVariant;else if(D.z!==$.z)return D.z-$.z;else return D.id-$.id}function v8(D,$){if(D.groupOrder!==$.groupOrder)return D.groupOrder-$.groupOrder;else if(D.renderOrder!==$.renderOrder)return D.renderOrder-$.renderOrder;else if(D.z!==$.z)return $.z-D.z;else return D.id-$.id}function f8(){let D=[],$=0,Y=[],X=[],N=[];function K(){$=0,Y.length=0,X.length=0,N.length=0}function M(W){let F=0;if(W.isInstancedMesh)F+=2;if(W.isSkinnedMesh)F+=1;return F}function J(W,F,B,O,U,E){let R=D[$];if(R===void 0)R={id:W.id,object:W,geometry:F,material:B,materialVariant:M(W),groupOrder:O,renderOrder:W.renderOrder,z:U,group:E},D[$]=R;else R.id=W.id,R.object=W,R.geometry=F,R.material=B,R.materialVariant=M(W),R.groupOrder=O,R.renderOrder=W.renderOrder,R.z=U,R.group=E;return $++,R}function L(W,F,B,O,U,E,R){if(R.reversedDepth===!0)U=-U;let q=J(W,F,B,O,U,E);if(B.transmission>0)X.push(q);else if(B.transparent===!0)N.push(q);else Y.push(q)}function Q(W,F,B,O,U,E){let R=J(W,F,B,O,U,E);if(B.transmission>0)X.unshift(R);else if(B.transparent===!0)N.unshift(R);else Y.unshift(R)}function H(W,F){if(Y.length>1)Y.sort(W||cQ);if(X.length>1)X.sort(F||v8);if(N.length>1)N.sort(F||v8)}function Z(){for(let W=$,F=D.length;W<F;W++){let B=D[W];if(B.id===null)break;B.id=null,B.object=null,B.geometry=null,B.material=null,B.group=null}}return{opaque:Y,transmissive:X,transparent:N,init:K,push:L,unshift:Q,finish:Z,sort:H}}function nQ(){let D=new WeakMap;function $(X,N){let K=D.get(X),M;if(K===void 0)M=new f8,D.set(X,[M]);else if(N>=K.length)M=new f8,K.push(M);else M=K[N];return M}function Y(){D=new WeakMap}return{get:$,dispose:Y}}function iQ(){let D={};return{get:function($){if(D[$.id]!==void 0)return D[$.id];let Y;switch($.type){case"SunLight":case"DirectionalLight":Y={direction:new n,color:new O7};break;case"SpotLight":Y={position:new n,direction:new n,color:new O7,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Y={position:new n,color:new O7,distance:0,decay:0};break;case"HemisphereLight":Y={direction:new n,skyColor:new O7,groundColor:new O7};break;case"RectAreaLight":Y={color:new O7,position:new n,halfWidth:new n,halfHeight:new n};break}return D[$.id]=Y,Y}}}function oQ(){let D={};return{get:function($){if(D[$.id]!==void 0)return D[$.id];let Y;switch($.type){case"SunLight":case"DirectionalLight":Y={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new f7};break;case"SpotLight":Y={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new f7};break;case"PointLight":Y={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new f7,shadowCameraNear:1,shadowCameraFar:1000};break}return D[$.id]=Y,Y}}}var sQ=0;function aQ(D,$){return($.castShadow?2:0)-(D.castShadow?2:0)+($.map?1:0)-(D.map?1:0)}function rQ(D){let $=new iQ,Y=oQ(),X={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let Q=0;Q<9;Q++)X.probe.push(new n);let N=new n,K=new A7,M=new A7;function J(Q){let H=0,Z=0,W=0;for(let w=0;w<9;w++)X.probe[w].set(0,0,0);let F=0,B=0,O=0,U=0,E=0,R=0,q=0,C=0,I=0,_=0,G=0,P=0,S=0,z=0;Q.sort(aQ);for(let w=0,V=Q.length;w<V;w++){let T=Q[w],y=T.color,k=T.intensity,v=T.distance,l=null;if(T.shadow&&T.shadow.map)if(T.shadow.map.texture.format===S2)l=T.shadow.map.texture;else l=T.shadow.map.depthTexture||T.shadow.map.texture;if(T.isAmbientLight)H+=y.r*k,Z+=y.g*k,W+=y.b*k;else if(T.isLightProbe){for(let b=0;b<9;b++)X.probe[b].addScaledVector(T.sh.coefficients[b],k);z++}else if(T.isSunLight){let b=$.get(T);if(b.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let p=T.shadow,d=Y.get(T);d.shadowIntensity=p.intensity,d.shadowBias=p.bias,d.shadowNormalBias=p.normalBias,d.shadowRadius=p.radius,d.shadowMapSize.copy(p.mapSize).multiply(p.getFrameExtents()),X.sunShadow[B]=d,X.sunShadowMap[B]=l;let g=p.getViewportCount();for(let m=0;m<g;m++)X.sunShadowMatrix[O+m]=p.getMatrix(m),X.sunShadowCascade[O+m]=p._cascadeData[m];O+=g,B++}X.sun[F]=b,F++}else if(T.isDirectionalLight){let b=$.get(T);if(b.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let p=T.shadow,d=Y.get(T);d.shadowIntensity=p.intensity,d.shadowBias=p.bias,d.shadowNormalBias=p.normalBias,d.shadowRadius=p.radius,d.shadowMapSize=p.mapSize,X.directionalShadow[U]=d,X.directionalShadowMap[U]=l,X.directionalShadowMatrix[U]=T.shadow.matrix,I++}X.directional[U]=b,U++}else if(T.isSpotLight){let b=$.get(T);b.position.setFromMatrixPosition(T.matrixWorld),b.color.copy(y).multiplyScalar(k),b.distance=v,b.coneCos=Math.cos(T.angle),b.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),b.decay=T.decay,X.spot[R]=b;let p=T.shadow;if(T.map){if(X.spotLightMap[P]=T.map,P++,p.updateMatrices(T),T.castShadow)S++}if(X.spotLightMatrix[R]=p.matrix,T.castShadow){let d=Y.get(T);d.shadowIntensity=p.intensity,d.shadowBias=p.bias,d.shadowNormalBias=p.normalBias,d.shadowRadius=p.radius,d.shadowMapSize=p.mapSize,X.spotShadow[R]=d,X.spotShadowMap[R]=l,G++}R++}else if(T.isRectAreaLight){let b=$.get(T);b.color.copy(y).multiplyScalar(k),b.halfWidth.set(T.width*0.5,0,0),b.halfHeight.set(0,T.height*0.5,0),X.rectArea[q]=b,q++}else if(T.isPointLight){let b=$.get(T);if(b.color.copy(T.color).multiplyScalar(T.intensity),b.distance=T.distance,b.decay=T.decay,T.castShadow){let p=T.shadow,d=Y.get(T);d.shadowIntensity=p.intensity,d.shadowBias=p.bias,d.shadowNormalBias=p.normalBias,d.shadowRadius=p.radius,d.shadowMapSize=p.mapSize,d.shadowCameraNear=p.camera.near,d.shadowCameraFar=p.camera.far,X.pointShadow[E]=d,X.pointShadowMap[E]=l,X.pointShadowMatrix[E]=T.shadow.matrix,_++}X.point[E]=b,E++}else if(T.isHemisphereLight){let b=$.get(T);b.skyColor.copy(T.color).multiplyScalar(k),b.groundColor.copy(T.groundColor).multiplyScalar(k),X.hemi[C]=b,C++}}if(q>0)if(D.has("OES_texture_float_linear")===!0)X.rectAreaLTC1=Q7.LTC_FLOAT_1,X.rectAreaLTC2=Q7.LTC_FLOAT_2;else X.rectAreaLTC1=Q7.LTC_HALF_1,X.rectAreaLTC2=Q7.LTC_HALF_2;X.ambient[0]=H,X.ambient[1]=Z,X.ambient[2]=W;let A=X.hash;if(A.sunLength!==F||A.directionalLength!==U||A.pointLength!==E||A.spotLength!==R||A.rectAreaLength!==q||A.hemiLength!==C||A.numSunShadows!==B||A.numDirectionalShadows!==I||A.numPointShadows!==_||A.numSpotShadows!==G||A.numSpotMaps!==P||A.numLightProbes!==z)X.sun.length=F,X.directional.length=U,X.spot.length=R,X.rectArea.length=q,X.point.length=E,X.hemi.length=C,X.sunShadow.length=B,X.sunShadowMap.length=B,X.sunShadowMatrix.length=O,X.sunShadowCascade.length=O,X.directionalShadow.length=I,X.directionalShadowMap.length=I,X.directionalShadowMatrix.length=I,X.pointShadow.length=_,X.pointShadowMap.length=_,X.pointShadowMatrix.length=_,X.spotShadow.length=G,X.spotShadowMap.length=G,X.spotLightMatrix.length=G+P-S,X.spotLightMap.length=P,X.numSpotLightShadowsWithMaps=S,X.numLightProbes=z,A.sunLength=F,A.directionalLength=U,A.pointLength=E,A.spotLength=R,A.rectAreaLength=q,A.hemiLength=C,A.numSunShadows=B,A.numDirectionalShadows=I,A.numPointShadows=_,A.numSpotShadows=G,A.numSpotMaps=P,A.numLightProbes=z,X.version=sQ++}function L(Q,H){let Z=0,W=0,F=0,B=0,O=0,U=0,E=H.matrixWorldInverse;for(let R=0,q=Q.length;R<q;R++){let C=Q[R];if(C.isSunLight){let I=X.sun[Z];I.direction.setFromMatrixPosition(C.matrixWorld),I.direction.transformDirection(E),Z++}else if(C.isDirectionalLight){let I=X.directional[W];I.direction.setFromMatrixPosition(C.matrixWorld),N.setFromMatrixPosition(C.target.matrixWorld),I.direction.sub(N),I.direction.transformDirection(E),W++}else if(C.isSpotLight){let I=X.spot[B];I.position.setFromMatrixPosition(C.matrixWorld),I.position.applyMatrix4(E),I.direction.setFromMatrixPosition(C.matrixWorld),N.setFromMatrixPosition(C.target.matrixWorld),I.direction.sub(N),I.direction.transformDirection(E),B++}else if(C.isRectAreaLight){let I=X.rectArea[O];I.position.setFromMatrixPosition(C.matrixWorld),I.position.applyMatrix4(E),M.identity(),K.copy(C.matrixWorld),K.premultiply(E),M.extractRotation(K),I.halfWidth.set(C.width*0.5,0,0),I.halfHeight.set(0,C.height*0.5,0),I.halfWidth.applyMatrix4(M),I.halfHeight.applyMatrix4(M),O++}else if(C.isPointLight){let I=X.point[F];I.position.setFromMatrixPosition(C.matrixWorld),I.position.applyMatrix4(E),F++}else if(C.isHemisphereLight){let I=X.hemi[U];I.direction.setFromMatrixPosition(C.matrixWorld),I.direction.transformDirection(E),U++}}}return{setup:J,setupView:L,state:X}}function y8(D){let $=new rQ(D),Y=[],X=[],N=[];function K(Z){H.camera=Z,Y.length=0,X.length=0,N.length=0}function M(Z){if(Z.isLightProbeGrid)N.push(Z);else Y.push(Z)}function J(Z){X.push(Z)}function L(){$.setup(Y),N.sort((Z,W)=>Z.priority-W.priority||Z.id-W.id)}function Q(Z){$.setupView(Y,Z)}let H={lightsArray:Y,shadowsArray:X,lightProbeGridArray:N,camera:null,lights:$,transmissionRenderTarget:{},textureUnits:0};return{init:K,state:H,setupLights:L,setupLightsView:Q,pushLight:M,pushShadow:J}}function tQ(D){let $=new WeakMap;function Y(N,K=0){let M=$.get(N),J;if(M===void 0)J=new y8(D),$.set(N,[J]);else if(K>=M.length)J=new y8(D),M.push(J);else J=M[K];return J}function X(){$=new WeakMap}return{get:Y,dispose:X}}var eQ=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DW=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,$W=[new n(1,0,0),new n(-1,0,0),new n(0,1,0),new n(0,-1,0),new n(0,0,1),new n(0,0,-1)],YW=[new n(0,-1,0),new n(0,-1,0),new n(0,0,1),new n(0,0,-1),new n(0,-1,0),new n(0,-1,0)],b8=new A7,ND=new n,cY=new n;function XW(D,$,Y){let X=new m5,N=new f7,K=new f7,M=new X3,J=new kY,L=new TY,Q={},H=Y.maxTextureSize,Z={[B0]:c3,[c3]:B0,[A3]:A3},W=new E3({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new f7},radius:{value:4}},vertexShader:eQ,fragmentShader:DW}),F=W.clone();F.defines.HORIZONTAL_PASS=1;let B=new Y3;B.setAttribute("position",new O3(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let O=new a7(B,W),U=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=T2;let E=this.type;this.render=function(_,G,P){if(U.enabled===!1)return;if(U.autoUpdate===!1&&U.needsUpdate===!1)return;if(_.length===0)return;if(this.type===EN)P7("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=T2;let S=D.getRenderTarget(),z=D.getActiveCubeFace(),A=D.getActiveMipmapLevel(),w=D.state;if(w.setBlending(R5),w.buffers.depth.getReversed()===!0)w.buffers.color.setClear(0,0,0,0);else w.buffers.color.setClear(1,1,1,1);w.buffers.depth.setTest(!0),w.setScissorTest(!1);let V=E!==this.type;if(V)G.traverse(function(T){if(T.material)if(Array.isArray(T.material))T.material.forEach((y)=>y.needsUpdate=!0);else T.material.needsUpdate=!0});for(let T=0,y=_.length;T<y;T++){let k=_[T],v=k.shadow;if(v===void 0){P7("WebGLShadowMap:",k,"has no shadow.");continue}if(v.autoUpdate===!1&&v.needsUpdate===!1)continue;N.copy(v.mapSize);let l=v.getFrameExtents();if(N.multiply(l),K.copy(v.mapSize),N.x>H||N.y>H){if(N.x>H)K.x=Math.floor(H/l.x),N.x=K.x*l.x,v.mapSize.x=K.x;if(N.y>H)K.y=Math.floor(H/l.y),N.y=K.y*l.y,v.mapSize.y=K.y}let b=D.state.buffers.depth.getReversed();if(v.camera._reversedDepth=b,v.map===null||V===!0){if(v.map!==null){if(v.map.depthTexture!==null)v.map.depthTexture.dispose(),v.map.depthTexture=null;v.map.dispose()}if(this.type===C0){if(k.isPointLight){P7("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}v.map=new B3(N.x,N.y,{format:S2,type:b3,minFilter:L3,magFilter:L3,generateMipmaps:!1}),v.map.texture.name=k.name+".shadowMap",v.map.depthTexture=new E2(N.x,N.y,_5),v.map.depthTexture.name=k.name+".shadowMapDepth",v.map.depthTexture.format=O0,v.map.depthTexture.compareFunction=null,v.map.depthTexture.minFilter=q5,v.map.depthTexture.magFilter=q5}else{if(k.isPointLight)v.map=new _4(N.x),v.map.depthTexture=new W4(N.x,Q2);else v.map=new B3(N.x,N.y),v.map.depthTexture=new E2(N.x,N.y,Q2);if(v.map.depthTexture.name=k.name+".shadowMap",v.map.depthTexture.format=O0,this.type===T2)v.map.depthTexture.compareFunction=b?BY:CY,v.map.depthTexture.minFilter=L3,v.map.depthTexture.magFilter=L3;else v.map.depthTexture.compareFunction=null,v.map.depthTexture.minFilter=q5,v.map.depthTexture.magFilter=q5}v.camera.updateProjectionMatrix()}if(v.map.isWebGLCubeRenderTarget!==!0&&(v.map.width!==N.x||v.map.height!==N.y))v.map.setSize(N.x,N.y);let p=v.map.isWebGLCubeRenderTarget?6:v.getViewportCount();if(k.isPointLight!==!0)v.updateMatrices(k,P);let d=(v.camera.layers.mask&4294967294)!==0?v.camera.layers:P.layers;for(let g=0;g<p;g++){let m=v.getCamera(g);if(k.isPointLight){let{camera:a,matrix:c}=v,f=k.distance||a.far;if(f!==a.far)a.far=f,a.updateProjectionMatrix();ND.setFromMatrixPosition(k.matrixWorld),a.position.copy(ND),cY.copy(a.position),cY.add($W[g]),a.up.copy(YW[g]),a.lookAt(cY),a.updateMatrixWorld(),c.makeTranslation(-ND.x,-ND.y,-ND.z),b8.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),v._frustum.setFromProjectionMatrix(b8,a.coordinateSystem,a.reversedDepth)}if(v.map.isWebGLCubeRenderTarget)D.setRenderTarget(v.map,g),D.clear();else{if(g===0)D.setRenderTarget(v.map),D.clear();let a=v.getViewport(g);M.set(K.x*a.x,K.y*a.y,K.x*a.z,K.y*a.w),w.viewport(M)}X=v.getFrustum(g),C(G,P,m,k,d,this.type)}if(v.isPointLightShadow!==!0&&this.type===C0)R(v,P);v.needsUpdate=!1}E=this.type,U.needsUpdate=!1,D.setRenderTarget(S,z,A)};function R(_,G){let P=$.update(O);if(W.defines.VSM_SAMPLES!==_.blurSamples)W.defines.VSM_SAMPLES=_.blurSamples,F.defines.VSM_SAMPLES=_.blurSamples,W.needsUpdate=!0,F.needsUpdate=!0;if(_.mapPass===null)_.mapPass=new B3(N.x,N.y,{format:S2,type:b3});else if(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)_.mapPass.setSize(_.map.width,_.map.height);W.uniforms.shadow_pass.value=_.map.depthTexture,W.uniforms.resolution.value.set(_.map.width,_.map.height),W.uniforms.radius.value=_.radius,D.setRenderTarget(_.mapPass),D.clear(),D.renderBufferDirect(G,null,P,W,O,null),F.uniforms.shadow_pass.value=_.mapPass.texture,F.uniforms.resolution.value.set(_.map.width,_.map.height),F.uniforms.radius.value=_.radius,D.setRenderTarget(_.map),D.clear(),D.renderBufferDirect(G,null,P,F,O,null)}function q(_,G,P,S){let z=null,A=P.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(A!==void 0)z=A;else if(z=P.isPointLight===!0?L:J,D.localClippingEnabled&&G.clipShadows===!0&&Array.isArray(G.clippingPlanes)&&G.clippingPlanes.length!==0||G.displacementMap&&G.displacementScale!==0||G.alphaMap&&G.alphaTest>0||G.map&&G.alphaTest>0||G.alphaToCoverage===!0){let w=z.uuid,V=G.uuid,T=Q[w];if(T===void 0)T={},Q[w]=T;let y=T[V];if(y===void 0)y=z.clone(),T[V]=y,G.addEventListener("dispose",I);z=y}if(z.visible=G.visible,z.wireframe=G.wireframe,S===C0)z.side=G.shadowSide!==null?G.shadowSide:G.side;else z.side=G.shadowSide!==null?G.shadowSide:Z[G.side];if(z.alphaMap=G.alphaMap,z.alphaTest=G.alphaToCoverage===!0?0.5:G.alphaTest,z.map=G.map,z.clipShadows=G.clipShadows,z.clippingPlanes=G.clippingPlanes,z.clipIntersection=G.clipIntersection,z.displacementMap=G.displacementMap,z.displacementScale=G.displacementScale,z.displacementBias=G.displacementBias,z.wireframeLinewidth=G.wireframeLinewidth,z.linewidth=G.linewidth,P.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let w=D.properties.get(z);w.light=P}return z}function C(_,G,P,S,z,A){if(_.visible===!1)return;if(_.layers.test(z)&&(_.isMesh||_.isLine||_.isPoints)){if((_.castShadow||_.receiveShadow&&A===C0)&&(!_.frustumCulled||_.intersectsFrustum(X))){_.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,_.matrixWorld);let T=$.update(_),y=_.material;if(Array.isArray(y)){let k=T.groups;for(let v=0,l=k.length;v<l;v++){let b=k[v],p=y[b.materialIndex];if(p&&p.visible){let d=q(_,p,S,A);_.onBeforeShadow(D,_,G,P,T,d,b),D.renderBufferDirect(P,null,T,d,_,b),_.onAfterShadow(D,_,G,P,T,d,b)}}}else if(y.visible){let k=q(_,y,S,A);_.onBeforeShadow(D,_,G,P,T,k,null),D.renderBufferDirect(P,null,T,k,_,null),_.onAfterShadow(D,_,G,P,T,k,null)}}}let V=_.children;for(let T=0,y=V.length;T<y;T++)C(V[T],G,P,S,z,A)}function I(_){_.target.removeEventListener("dispose",I);for(let P in Q){let S=Q[P],z=_.target.uuid;if(z in S)S[z].dispose(),delete S[z]}}}function NW(D,$){function Y(){let r=!1,F6=new X3,Z6=null,y6=new X3(0,0,0,0);return{setMask:function(m6){if(Z6!==m6&&!r)D.colorMask(m6,m6,m6,m6),Z6=m6},setLocked:function(m6){r=m6},setClear:function(m6,_6,x6,n6,c6){if(c6===!0)m6*=n6,_6*=n6,x6*=n6;if(F6.set(m6,_6,x6,n6),y6.equals(F6)===!1)D.clearColor(m6,_6,x6,n6),y6.copy(F6)},reset:function(){r=!1,Z6=null,y6.set(-1,0,0,0)}}}function X(){let r=!1,F6=!1,Z6=null,y6=null,m6=null;return{setReversed:function(_6){if(F6!==_6){let x6=$.get("EXT_clip_control");if(_6)x6.clipControlEXT(x6.LOWER_LEFT_EXT,x6.ZERO_TO_ONE_EXT);else x6.clipControlEXT(x6.LOWER_LEFT_EXT,x6.NEGATIVE_ONE_TO_ONE_EXT);F6=_6;let n6=m6;m6=null,this.setClear(n6)}},getReversed:function(){return F6},setTest:function(_6){if(_6)N6(D.DEPTH_TEST);else W6(D.DEPTH_TEST)},setMask:function(_6){if(Z6!==_6&&!r)D.depthMask(_6),Z6=_6},setFunc:function(_6){if(F6)_6=K8[_6];if(y6!==_6){switch(_6){case wN:D.depthFunc(D.NEVER);break;case jN:D.depthFunc(D.ALWAYS);break;case vN:D.depthFunc(D.LESS);break;case V$:D.depthFunc(D.LEQUAL);break;case fN:D.depthFunc(D.EQUAL);break;case yN:D.depthFunc(D.GEQUAL);break;case bN:D.depthFunc(D.GREATER);break;case hN:D.depthFunc(D.NOTEQUAL);break;default:D.depthFunc(D.LEQUAL)}y6=_6}},setLocked:function(_6){r=_6},setClear:function(_6){if(m6!==_6){if(m6=_6,F6)_6=1-_6;D.clearDepth(_6)}},reset:function(){r=!1,Z6=null,y6=null,m6=null,F6=!1}}}function N(){let r=!1,F6=null,Z6=null,y6=null,m6=null,_6=null,x6=null,n6=null,c6=null;return{setTest:function(Y7){if(!r)if(Y7)N6(D.STENCIL_TEST);else W6(D.STENCIL_TEST)},setMask:function(Y7){if(F6!==Y7&&!r)D.stencilMask(Y7),F6=Y7},setFunc:function(Y7,E7,t){if(Z6!==Y7||y6!==E7||m6!==t)D.stencilFunc(Y7,E7,t),Z6=Y7,y6=E7,m6=t},setOp:function(Y7,E7,t){if(_6!==Y7||x6!==E7||n6!==t)D.stencilOp(Y7,E7,t),_6=Y7,x6=E7,n6=t},setLocked:function(Y7){r=Y7},setClear:function(Y7){if(c6!==Y7)D.clearStencil(Y7),c6=Y7},reset:function(){r=!1,F6=null,Z6=null,y6=null,m6=null,_6=null,x6=null,n6=null,c6=null}}}let K=new Y,M=new X,J=new N,L={},Q=new WeakMap,H={},Z={},W={},F=new WeakMap,B=[],O=null,U=!1,E=null,R=null,q=null,C=null,I=null,_=null,G=null,P=new O7(0,0,0),S=0,z=!1,A=null,w=null,V=null,T=null,y=null,k=D.getParameter(D.MAX_COMBINED_TEXTURE_IMAGE_UNITS),v=!1,l=0,b=D.getParameter(D.VERSION);if(b.indexOf("WebGL")!==-1)l=parseFloat(/^WebGL (\d)/.exec(b)[1]),v=l>=1;else if(b.indexOf("OpenGL ES")!==-1)l=parseFloat(/^OpenGL ES (\d)/.exec(b)[1]),v=l>=2;let p=null,d={},g=D.getParameter(D.SCISSOR_BOX),m=D.getParameter(D.VIEWPORT),a=new X3().fromArray(g),c=new X3().fromArray(m);function f(r,F6,Z6,y6){let m6=new Uint8Array(4),_6=D.createTexture();D.bindTexture(r,_6),D.texParameteri(r,D.TEXTURE_MIN_FILTER,D.NEAREST),D.texParameteri(r,D.TEXTURE_MAG_FILTER,D.NEAREST);for(let x6=0;x6<Z6;x6++)if(r===D.TEXTURE_3D||r===D.TEXTURE_2D_ARRAY)D.texImage3D(F6,0,D.RGBA,1,1,y6,0,D.RGBA,D.UNSIGNED_BYTE,m6);else D.texImage2D(F6+x6,0,D.RGBA,1,1,0,D.RGBA,D.UNSIGNED_BYTE,m6);return _6}let E6={};E6[D.TEXTURE_2D]=f(D.TEXTURE_2D,D.TEXTURE_2D,1),E6[D.TEXTURE_CUBE_MAP]=f(D.TEXTURE_CUBE_MAP,D.TEXTURE_CUBE_MAP_POSITIVE_X,6),E6[D.TEXTURE_2D_ARRAY]=f(D.TEXTURE_2D_ARRAY,D.TEXTURE_2D_ARRAY,1,1),E6[D.TEXTURE_3D]=f(D.TEXTURE_3D,D.TEXTURE_3D,1,1),K.setClear(0,0,0,1),M.setClear(1),J.setClear(0),N6(D.DEPTH_TEST),M.setFunc(V$),J6(!1),D6(q$),N6(D.CULL_FACE),i(R5);function N6(r){if(H[r]!==!0)D.enable(r),H[r]=!0}function W6(r){if(H[r]!==!1)D.disable(r),H[r]=!1}function A6(r,F6){if(W[r]!==F6){if(D.bindFramebuffer(r,F6),W[r]=F6,r===D.DRAW_FRAMEBUFFER)W[D.FRAMEBUFFER]=F6;if(r===D.FRAMEBUFFER)W[D.DRAW_FRAMEBUFFER]=F6;return!0}return!1}function h6(r,F6){let Z6=B,y6=!1;if(r){if(Z6=F.get(F6),Z6===void 0)Z6=[],F.set(F6,Z6);let m6=r.textures;if(Z6.length!==m6.length||Z6[0]!==D.COLOR_ATTACHMENT0){for(let _6=0,x6=m6.length;_6<x6;_6++)Z6[_6]=D.COLOR_ATTACHMENT0+_6;Z6.length=m6.length,y6=!0}}else if(Z6[0]!==D.BACK)Z6[0]=D.BACK,y6=!0;if(y6)D.drawBuffers(Z6)}function v6(r){if(O!==r)return D.useProgram(r),O=r,!0;return!1}let V6={[J2]:D.FUNC_ADD,[HN]:D.FUNC_SUBTRACT,[UN]:D.FUNC_REVERSE_SUBTRACT};V6[CN]=D.MIN,V6[BN]=D.MAX;let g6={[FN]:D.ZERO,[W5]:D.ONE,[ON]:D.SRC_COLOR,[qN]:D.SRC_ALPHA,[IN]:D.SRC_ALPHA_SATURATE,[AN]:D.DST_COLOR,[_N]:D.DST_ALPHA,[RN]:D.ONE_MINUS_SRC_COLOR,[l5]:D.ONE_MINUS_SRC_ALPHA,[VN]:D.ONE_MINUS_DST_COLOR,[PN]:D.ONE_MINUS_DST_ALPHA,[kN]:D.CONSTANT_COLOR,[TN]:D.ONE_MINUS_CONSTANT_COLOR,[zN]:D.CONSTANT_ALPHA,[SN]:D.ONE_MINUS_CONSTANT_ALPHA};function i(r,F6,Z6,y6,m6,_6,x6,n6,c6,Y7){if(r===R5){if(U===!0)W6(D.BLEND),U=!1;return}if(U===!1)N6(D.BLEND),U=!0;if(r!==p5){if(r!==E||Y7!==z){if(R!==J2||I!==J2)D.blendEquation(D.FUNC_ADD),R=J2,I=J2;if(Y7)switch(r){case l0:D.blendFuncSeparate(D.ONE,D.ONE_MINUS_SRC_ALPHA,D.ONE,D.ONE_MINUS_SRC_ALPHA);break;case _$:D.blendFunc(D.ONE,D.ONE);break;case P$:D.blendFuncSeparate(D.ZERO,D.ONE_MINUS_SRC_COLOR,D.ZERO,D.ONE);break;case A$:D.blendFuncSeparate(D.DST_COLOR,D.ONE_MINUS_SRC_ALPHA,D.ZERO,D.ONE);break;default:z7("WebGLState: Invalid blending: ",r);break}else switch(r){case l0:D.blendFuncSeparate(D.SRC_ALPHA,D.ONE_MINUS_SRC_ALPHA,D.ONE,D.ONE_MINUS_SRC_ALPHA);break;case _$:D.blendFuncSeparate(D.SRC_ALPHA,D.ONE,D.ONE,D.ONE);break;case P$:z7("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case A$:z7("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:z7("WebGLState: Invalid blending: ",r);break}q=null,C=null,_=null,G=null,P.set(0,0,0),S=0,E=r,z=Y7}return}if(m6=m6||F6,_6=_6||Z6,x6=x6||y6,F6!==R||m6!==I)D.blendEquationSeparate(V6[F6],V6[m6]),R=F6,I=m6;if(Z6!==q||y6!==C||_6!==_||x6!==G)D.blendFuncSeparate(g6[Z6],g6[y6],g6[_6],g6[x6]),q=Z6,C=y6,_=_6,G=x6;if(n6.equals(P)===!1||c6!==S)D.blendColor(n6.r,n6.g,n6.b,c6),P.copy(n6),S=c6;E=r,z=!1}function Y6(r,F6){r.side===A3?W6(D.CULL_FACE):N6(D.CULL_FACE);let Z6=r.side===c3;if(F6)Z6=!Z6;J6(Z6),r.blending===l0&&r.transparent===!1?i(R5):i(r.blending,r.blendEquation,r.blendSrc,r.blendDst,r.blendEquationAlpha,r.blendSrcAlpha,r.blendDstAlpha,r.blendColor,r.blendAlpha,r.premultipliedAlpha),M.setFunc(r.depthFunc),M.setTest(r.depthTest),M.setMask(r.depthWrite),K.setMask(r.colorWrite);let y6=r.stencilWrite;if(J.setTest(y6),y6)J.setMask(r.stencilWriteMask),J.setFunc(r.stencilFunc,r.stencilRef,r.stencilFuncMask),J.setOp(r.stencilFail,r.stencilZFail,r.stencilZPass);R6(r.polygonOffset,r.polygonOffsetFactor,r.polygonOffsetUnits),r.alphaToCoverage===!0?N6(D.SAMPLE_ALPHA_TO_COVERAGE):W6(D.SAMPLE_ALPHA_TO_COVERAGE)}function J6(r){if(A!==r){if(r)D.frontFace(D.CW);else D.frontFace(D.CCW);A=r}}function D6(r){if(r!==ZN){if(N6(D.CULL_FACE),r!==w)if(r===q$)D.cullFace(D.BACK);else if(r===GN)D.cullFace(D.FRONT);else D.cullFace(D.FRONT_AND_BACK)}else W6(D.CULL_FACE);w=r}function q6(r){if(r!==V){if(v)D.lineWidth(r);V=r}}function R6(r,F6,Z6){if(r){if(N6(D.POLYGON_OFFSET_FILL),T!==F6||y!==Z6){if(T=F6,y=Z6,M.getReversed())F6=-F6,Z6=-Z6;D.polygonOffset(F6,Z6)}}else W6(D.POLYGON_OFFSET_FILL)}function s(r){if(r)N6(D.SCISSOR_TEST);else W6(D.SCISSOR_TEST)}function M6(r){if(r===void 0)r=D.TEXTURE0+k-1;if(p!==r)D.activeTexture(r),p=r}function x(r,F6,Z6){if(Z6===void 0)if(p===null)Z6=D.TEXTURE0+k-1;else Z6=p;let y6=d[Z6];if(y6===void 0)y6={type:void 0,texture:void 0},d[Z6]=y6;if(y6.type!==r||y6.texture!==F6){if(p!==Z6)D.activeTexture(Z6),p=Z6;D.bindTexture(r,F6||E6[r]),y6.type=r,y6.texture=F6}}function Q6(){let r=d[p];if(r!==void 0&&r.type!==void 0)D.bindTexture(r.type,null),r.type=void 0,r.texture=void 0}function B6(){try{D.compressedTexImage2D(...arguments)}catch(r){z7("WebGLState:",r)}}function f6(){try{D.compressedTexImage3D(...arguments)}catch(r){z7("WebGLState:",r)}}function $6(){try{D.texSubImage2D(...arguments)}catch(r){z7("WebGLState:",r)}}function P6(){try{D.texSubImage3D(...arguments)}catch(r){z7("WebGLState:",r)}}function U6(){try{D.compressedTexSubImage2D(...arguments)}catch(r){z7("WebGLState:",r)}}function u6(){try{D.compressedTexSubImage3D(...arguments)}catch(r){z7("WebGLState:",r)}}function a6(){try{D.texStorage2D(...arguments)}catch(r){z7("WebGLState:",r)}}function u(){try{D.texStorage3D(...arguments)}catch(r){z7("WebGLState:",r)}}function j(){try{D.texImage2D(...arguments)}catch(r){z7("WebGLState:",r)}}function o(){try{D.texImage3D(...arguments)}catch(r){z7("WebGLState:",r)}}function H6(r){if(Z[r]!==void 0)return Z[r];else return D.getParameter(r)}function L6(r,F6){if(Z[r]!==F6)D.pixelStorei(r,F6),Z[r]=F6}function k6(r){if(a.equals(r)===!1)D.scissor(r.x,r.y,r.z,r.w),a.copy(r)}function T6(r){if(c.equals(r)===!1)D.viewport(r.x,r.y,r.z,r.w),c.copy(r)}function G6(r,F6){let Z6=Q.get(F6);if(Z6===void 0)Z6=new WeakMap,Q.set(F6,Z6);let y6=Z6.get(r);if(y6===void 0)y6=D.getUniformBlockIndex(F6,r.name),D.uniformBlockBinding(F6,y6,y6),Z6.set(r,y6)}function X6(r,F6,Z6){let m6=Q.get(F6).get(r);if(L[m6]!==Z6)D.bindBufferBase(D.UNIFORM_BUFFER,m6,Z6),L[m6]=Z6}function w6(){D.disable(D.BLEND),D.disable(D.CULL_FACE),D.disable(D.DEPTH_TEST),D.disable(D.POLYGON_OFFSET_FILL),D.disable(D.SCISSOR_TEST),D.disable(D.STENCIL_TEST),D.disable(D.SAMPLE_ALPHA_TO_COVERAGE),D.blendEquation(D.FUNC_ADD),D.blendFunc(D.ONE,D.ZERO),D.blendFuncSeparate(D.ONE,D.ZERO,D.ONE,D.ZERO),D.blendColor(0,0,0,0),D.colorMask(!0,!0,!0,!0),D.clearColor(0,0,0,0),D.depthMask(!0),D.depthFunc(D.LESS),M.setReversed(!1),D.clearDepth(1),D.stencilMask(4294967295),D.stencilFunc(D.ALWAYS,0,4294967295),D.stencilOp(D.KEEP,D.KEEP,D.KEEP),D.clearStencil(0),D.cullFace(D.BACK),D.frontFace(D.CCW),D.polygonOffset(0,0),D.activeTexture(D.TEXTURE0),D.bindFramebuffer(D.FRAMEBUFFER,null),D.bindFramebuffer(D.DRAW_FRAMEBUFFER,null),D.bindFramebuffer(D.READ_FRAMEBUFFER,null),D.useProgram(null),D.lineWidth(1),D.scissor(0,0,D.canvas.width,D.canvas.height),D.viewport(0,0,D.canvas.width,D.canvas.height),D.pixelStorei(D.PACK_ALIGNMENT,4),D.pixelStorei(D.UNPACK_ALIGNMENT,4),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,!1),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),D.pixelStorei(D.UNPACK_COLORSPACE_CONVERSION_WEBGL,D.BROWSER_DEFAULT_WEBGL),D.pixelStorei(D.PACK_ROW_LENGTH,0),D.pixelStorei(D.PACK_SKIP_PIXELS,0),D.pixelStorei(D.PACK_SKIP_ROWS,0),D.pixelStorei(D.UNPACK_ROW_LENGTH,0),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,0),D.pixelStorei(D.UNPACK_SKIP_PIXELS,0),D.pixelStorei(D.UNPACK_SKIP_ROWS,0),D.pixelStorei(D.UNPACK_SKIP_IMAGES,0),H={},Z={},p=null,d={},W={},L={},F=new WeakMap,B=[],O=null,U=!1,E=null,R=null,q=null,C=null,I=null,_=null,G=null,P=new O7(0,0,0),S=0,z=!1,A=null,w=null,V=null,T=null,y=null,a.set(0,0,D.canvas.width,D.canvas.height),c.set(0,0,D.canvas.width,D.canvas.height),K.reset(),M.reset(),J.reset()}return{buffers:{color:K,depth:M,stencil:J},enable:N6,disable:W6,bindFramebuffer:A6,drawBuffers:h6,useProgram:v6,setBlending:i,setMaterial:Y6,setFlipSided:J6,setCullFace:D6,setLineWidth:q6,setPolygonOffset:R6,setScissorTest:s,activeTexture:M6,bindTexture:x,unbindTexture:Q6,compressedTexImage2D:B6,compressedTexImage3D:f6,texImage2D:j,texImage3D:o,pixelStorei:L6,getParameter:H6,updateUBOMapping:G6,uniformBlockBinding:X6,texStorage2D:a6,texStorage3D:u,texSubImage2D:$6,texSubImage3D:P6,compressedTexSubImage2D:U6,compressedTexSubImage3D:u6,scissor:k6,viewport:T6,reset:w6}}function KW(D,$,Y,X,N,K,M){let J=$.has("WEBGL_multisampled_render_to_texture")?$.get("WEBGL_multisampled_render_to_texture"):null,L=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),Q=new f7,H=new WeakMap,Z=new Set,W,F=new WeakMap,B=new Set,O=new FinalizationRegistry((u)=>B.delete(u)),U=!1;try{U=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(u){}function E(u,j){return U?new OffscreenCanvas(u,j):m0("canvas")}function R(u,j,o){let H6=1,L6=a6(u);if(L6.width>o||L6.height>o)H6=o/Math.max(L6.width,L6.height);if(H6<1)if(typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&u instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&u instanceof ImageBitmap||typeof VideoFrame<"u"&&u instanceof VideoFrame){let k6=Math.floor(H6*L6.width),T6=Math.floor(H6*L6.height);if(W===void 0)W=E(k6,T6);let G6=j?E(k6,T6):W;return G6.width=k6,G6.height=T6,G6.getContext("2d").drawImage(u,0,0,k6,T6),P7("WebGLRenderer: Texture has been resized from ("+L6.width+"x"+L6.height+") to ("+k6+"x"+T6+")."),G6}else{if("data"in u)P7("WebGLRenderer: Image in DataTexture is too big ("+L6.width+"x"+L6.height+").");return u}return u}function q(u){return u.generateMipmaps}function C(u){D.generateMipmap(u)}function I(u){if(u.isWebGLCubeRenderTarget)return D.TEXTURE_CUBE_MAP;if(u.isWebGL3DRenderTarget)return D.TEXTURE_3D;if(u.isWebGLArrayRenderTarget||u.isCompressedArrayTexture)return D.TEXTURE_2D_ARRAY;return D.TEXTURE_2D}function _(u,j,o,H6,L6,k6=!1){if(u!==null){if(D[u]!==void 0)return D[u];P7("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+u+"'")}let T6;if(H6){if(T6=$.get("EXT_texture_norm16"),!T6)P7("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let G6=j;if(j===D.RED){if(o===D.FLOAT)G6=D.R32F;if(o===D.HALF_FLOAT)G6=D.R16F;if(o===D.UNSIGNED_BYTE)G6=D.R8;if(o===D.UNSIGNED_SHORT&&T6)G6=T6.R16_EXT;if(o===D.SHORT&&T6)G6=T6.R16_SNORM_EXT}if(j===D.RED_INTEGER){if(o===D.UNSIGNED_BYTE)G6=D.R8UI;if(o===D.UNSIGNED_SHORT)G6=D.R16UI;if(o===D.UNSIGNED_INT)G6=D.R32UI;if(o===D.BYTE)G6=D.R8I;if(o===D.SHORT)G6=D.R16I;if(o===D.INT)G6=D.R32I}if(j===D.RG){if(o===D.FLOAT)G6=D.RG32F;if(o===D.HALF_FLOAT)G6=D.RG16F;if(o===D.UNSIGNED_BYTE)G6=D.RG8;if(o===D.UNSIGNED_SHORT&&T6)G6=T6.RG16_EXT;if(o===D.SHORT&&T6)G6=T6.RG16_SNORM_EXT}if(j===D.RG_INTEGER){if(o===D.UNSIGNED_BYTE)G6=D.RG8UI;if(o===D.UNSIGNED_SHORT)G6=D.RG16UI;if(o===D.UNSIGNED_INT)G6=D.RG32UI;if(o===D.BYTE)G6=D.RG8I;if(o===D.SHORT)G6=D.RG16I;if(o===D.INT)G6=D.RG32I}if(j===D.RGB_INTEGER){if(o===D.UNSIGNED_BYTE)G6=D.RGB8UI;if(o===D.UNSIGNED_SHORT)G6=D.RGB16UI;if(o===D.UNSIGNED_INT)G6=D.RGB32UI;if(o===D.BYTE)G6=D.RGB8I;if(o===D.SHORT)G6=D.RGB16I;if(o===D.INT)G6=D.RGB32I}if(j===D.RGBA_INTEGER){if(o===D.UNSIGNED_BYTE)G6=D.RGBA8UI;if(o===D.UNSIGNED_SHORT)G6=D.RGBA16UI;if(o===D.UNSIGNED_INT)G6=D.RGBA32UI;if(o===D.BYTE)G6=D.RGBA8I;if(o===D.SHORT)G6=D.RGBA16I;if(o===D.INT)G6=D.RGBA32I}if(j===D.RGB){if(o===D.UNSIGNED_SHORT&&T6)G6=T6.RGB16_EXT;if(o===D.SHORT&&T6)G6=T6.RGB16_SNORM_EXT;if(o===D.UNSIGNED_INT_5_9_9_9_REV)G6=D.RGB9_E5;if(o===D.UNSIGNED_INT_10F_11F_11F_REV)G6=D.R11F_G11F_B10F}if(j===D.RGBA){let X6=k6?UY:n7.getTransfer(L6);if(o===D.FLOAT)G6=D.RGBA32F;if(o===D.HALF_FLOAT)G6=D.RGBA16F;if(o===D.UNSIGNED_BYTE)G6=X6===M3?D.SRGB8_ALPHA8:D.RGBA8;if(o===D.UNSIGNED_SHORT&&T6)G6=T6.RGBA16_EXT;if(o===D.SHORT&&T6)G6=T6.RGBA16_SNORM_EXT;if(o===D.UNSIGNED_SHORT_4_4_4_4)G6=D.RGBA4;if(o===D.UNSIGNED_SHORT_5_5_5_1)G6=D.RGB5_A1}if(G6===D.R16F||G6===D.R32F||G6===D.RG16F||G6===D.RG32F||G6===D.RGBA16F||G6===D.RGBA32F)$.get("EXT_color_buffer_float");return G6}function G(u,j){let o;if(u){if(j===null||j===Q2||j===z2)o=D.DEPTH24_STENCIL8;else if(j===_5)o=D.DEPTH32F_STENCIL8;else if(j===o0)o=D.DEPTH24_STENCIL8,P7("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(j===null||j===Q2||j===z2)o=D.DEPTH_COMPONENT24;else if(j===_5)o=D.DEPTH_COMPONENT32F;else if(j===o0)o=D.DEPTH_COMPONENT16;return o}function P(u,j){if(q(u)===!0||u.isFramebufferTexture&&u.minFilter!==q5&&u.minFilter!==L3)return Math.log2(Math.max(j.width,j.height))+1;else if(u.mipmaps.length>0)return u.mipmaps.length;else if(u.isCompressedTexture&&Array.isArray(u.image))return j.mipmaps.length;else return 1}function S(u){let j=new WeakRef(u);X.get(u).__ref=j,B.add(j),O.register(u,j,j)}function z(u){let j=X.get(u).__ref;if(j===void 0)return;B.delete(j),O.unregister(j)}function A(u){V(u.target)}function w(u){T(u.target)}function V(u){if(u.removeEventListener("dispose",A),z(u),k(u),u.isVideoTexture)H.delete(u);if(u.isHTMLTexture)Z.delete(u)}function T(u){u.removeEventListener("dispose",w),z(u),l(u)}function y(){for(let u of B){let j=u.deref();if(j===void 0)continue;if(j.isRenderTarget===!0)T(j);else V(j)}B.clear(),Z.clear()}function k(u){let j=X.get(u);if(j.__webglInit===void 0)return;let o=u.source,H6=F.get(o);if(H6){let L6=H6[j.__cacheKey];if(L6.usedTimes--,L6.usedTimes===0)v(u);if(Object.keys(H6).length===0)F.delete(o)}X.remove(u)}function v(u){let j=X.get(u);D.deleteTexture(j.__webglTexture);let o=u.source,H6=F.get(o);delete H6[j.__cacheKey],M.memory.textures--}function l(u){let j=X.get(u);if(j.__depthDisposeCallback)j.__depthDisposeCallback();let o=u.depthTexture;if(o&&o.renderTarget===u)V(o);if(u.isWebGLCubeRenderTarget)for(let L6=0;L6<6;L6++){if(Array.isArray(j.__webglFramebuffer[L6]))for(let k6=0;k6<j.__webglFramebuffer[L6].length;k6++)D.deleteFramebuffer(j.__webglFramebuffer[L6][k6]);else D.deleteFramebuffer(j.__webglFramebuffer[L6]);if(j.__webglDepthbuffer)D.deleteRenderbuffer(j.__webglDepthbuffer[L6])}else{if(Array.isArray(j.__webglFramebuffer))for(let L6=0;L6<j.__webglFramebuffer.length;L6++)D.deleteFramebuffer(j.__webglFramebuffer[L6]);else D.deleteFramebuffer(j.__webglFramebuffer);if(j.__webglDepthbuffer)D.deleteRenderbuffer(j.__webglDepthbuffer);if(j.__webglMultisampledFramebuffer)D.deleteFramebuffer(j.__webglMultisampledFramebuffer);if(j.__webglColorRenderbuffer){for(let L6=0;L6<j.__webglColorRenderbuffer.length;L6++)if(j.__webglColorRenderbuffer[L6])D.deleteRenderbuffer(j.__webglColorRenderbuffer[L6])}if(j.__webglDepthRenderbuffer)D.deleteRenderbuffer(j.__webglDepthRenderbuffer)}let H6=u.textures;for(let L6=0,k6=H6.length;L6<k6;L6++){let T6=X.get(H6[L6]);if(T6.__webglTexture)D.deleteTexture(T6.__webglTexture),M.memory.textures--;X.remove(H6[L6])}X.remove(u)}let b=0;function p(){b=0}function d(){return b}function g(u){b=u}function m(){let u=b;if(u>=N.maxTextures)P7("WebGLTextures: Trying to use "+(u+1)+" texture units while this GPU supports only "+N.maxTextures);return b+=1,u}function a(u){let j=[];return j.push(u.wrapS),j.push(u.wrapT),j.push(u.wrapR||0),j.push(u.magFilter),j.push(u.minFilter),j.push(u.anisotropy),j.push(u.internalFormat),j.push(u.format),j.push(u.type),j.push(u.generateMipmaps),j.push(u.mipmapsAutoUpdate),j.push(u.premultiplyAlpha),j.push(u.flipY),j.push(u.unpackAlignment),j.push(u.colorSpace),j.join()}function c(u,j){let o=X.get(u);if(u.isVideoTexture)U6(u);if(u.isRenderTargetTexture===!1&&u.isExternalTexture!==!0&&u.version>0&&o.__version!==u.version){let H6=u.image;if(H6===null)P7("WebGLRenderer: Texture marked for update but no image data found.");else if(H6.complete===!1)P7("WebGLRenderer: Texture marked for update but image is incomplete");else{Y6(o,u,j);return}}else if(u.isExternalTexture)o.__webglTexture=u.sourceTexture?u.sourceTexture:null;Y.bindTexture(D.TEXTURE_2D,o.__webglTexture,D.TEXTURE0+j)}function f(u,j){let o=X.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&o.__version!==u.version){Y6(o,u,j);return}else if(u.isExternalTexture)o.__webglTexture=u.sourceTexture?u.sourceTexture:null;Y.bindTexture(D.TEXTURE_2D_ARRAY,o.__webglTexture,D.TEXTURE0+j)}function E6(u,j){let o=X.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&o.__version!==u.version){Y6(o,u,j);return}Y.bindTexture(D.TEXTURE_3D,o.__webglTexture,D.TEXTURE0+j)}function N6(u,j){let o=X.get(u);if(u.version>0&&o.__version!==u.version){J6(o,u,j);return}Y.bindTexture(D.TEXTURE_CUBE_MAP,o.__webglTexture,D.TEXTURE0+j)}let W6={[L2]:D.REPEAT,[d5]:D.CLAMP_TO_EDGE,[mN]:D.MIRRORED_REPEAT},A6={[q5]:D.NEAREST,[pN]:D.NEAREST_MIPMAP_NEAREST,[i0]:D.NEAREST_MIPMAP_LINEAR,[L3]:D.LINEAR,[oD]:D.LINEAR_MIPMAP_NEAREST,[n3]:D.LINEAR_MIPMAP_LINEAR},h6={[rN]:D.NEVER,[FY]:D.ALWAYS,[tN]:D.LESS,[CY]:D.LEQUAL,[eN]:D.EQUAL,[BY]:D.GEQUAL,[D8]:D.GREATER,[$8]:D.NOTEQUAL};function v6(u,j){if(j.type===_5&&$.has("OES_texture_float_linear")===!1&&(j.magFilter===L3||j.magFilter===oD||j.magFilter===i0||j.magFilter===n3||j.minFilter===L3||j.minFilter===oD||j.minFilter===i0||j.minFilter===n3))P7("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(D.texParameteri(u,D.TEXTURE_WRAP_S,W6[j.wrapS]),D.texParameteri(u,D.TEXTURE_WRAP_T,W6[j.wrapT]),u===D.TEXTURE_3D||u===D.TEXTURE_2D_ARRAY)D.texParameteri(u,D.TEXTURE_WRAP_R,W6[j.wrapR]);if(D.texParameteri(u,D.TEXTURE_MAG_FILTER,A6[j.magFilter]),D.texParameteri(u,D.TEXTURE_MIN_FILTER,A6[j.minFilter]),j.compareFunction)D.texParameteri(u,D.TEXTURE_COMPARE_MODE,D.COMPARE_REF_TO_TEXTURE),D.texParameteri(u,D.TEXTURE_COMPARE_FUNC,h6[j.compareFunction]);if($.has("EXT_texture_filter_anisotropic")===!0){if(j.magFilter===q5)return;if(j.minFilter!==i0&&j.minFilter!==n3)return;if(j.type===_5&&$.has("OES_texture_float_linear")===!1)return;if(j.anisotropy>1||X.get(j).__currentAnisotropy){let o=$.get("EXT_texture_filter_anisotropic");D.texParameterf(u,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(j.anisotropy,N.getMaxAnisotropy())),X.get(j).__currentAnisotropy=j.anisotropy}}}function V6(u,j){let o=!1;if(u.__webglInit===void 0)u.__webglInit=!0,j.addEventListener("dispose",A),S(j);let H6=j.source,L6=F.get(H6);if(L6===void 0)L6={},F.set(H6,L6);let k6=a(j);if(k6!==u.__cacheKey){if(L6[k6]===void 0)L6[k6]={texture:D.createTexture(),usedTimes:0},M.memory.textures++,o=!0;L6[k6].usedTimes++;let T6=L6[u.__cacheKey];if(T6!==void 0){if(L6[u.__cacheKey].usedTimes--,T6.usedTimes===0)v(j)}u.__cacheKey=k6,u.__webglTexture=L6[k6].texture}return o}function g6(u,j,o){return Math.floor(Math.floor(u/o)/j)}function i(u,j,o,H6){let k6=u.updateRanges;if(k6.length===0)Y.texSubImage2D(D.TEXTURE_2D,0,0,0,j.width,j.height,o,H6,j.data);else{k6.sort((r,F6)=>r.start-F6.start);let T6=0;for(let r=1;r<k6.length;r++){let F6=k6[T6],Z6=k6[r],y6=F6.start+F6.count,m6=g6(Z6.start,j.width,4),_6=g6(F6.start,j.width,4);if(Z6.start<=y6+1&&m6===_6&&g6(Z6.start+Z6.count-1,j.width,4)===m6)F6.count=Math.max(F6.count,Z6.start+Z6.count-F6.start);else++T6,k6[T6]=Z6}k6.length=T6+1;let G6=Y.getParameter(D.UNPACK_ROW_LENGTH),X6=Y.getParameter(D.UNPACK_SKIP_PIXELS),w6=Y.getParameter(D.UNPACK_SKIP_ROWS);Y.pixelStorei(D.UNPACK_ROW_LENGTH,j.width);for(let r=0,F6=k6.length;r<F6;r++){let Z6=k6[r],y6=Math.floor(Z6.start/4),m6=Math.ceil(Z6.count/4),_6=y6%j.width,x6=Math.floor(y6/j.width),n6=m6,c6=1;Y.pixelStorei(D.UNPACK_SKIP_PIXELS,_6),Y.pixelStorei(D.UNPACK_SKIP_ROWS,x6),Y.texSubImage2D(D.TEXTURE_2D,0,_6,x6,n6,1,o,H6,j.data)}u.clearUpdateRanges(),Y.pixelStorei(D.UNPACK_ROW_LENGTH,G6),Y.pixelStorei(D.UNPACK_SKIP_PIXELS,X6),Y.pixelStorei(D.UNPACK_SKIP_ROWS,w6)}}function Y6(u,j,o){let H6=D.TEXTURE_2D;if(j.isDataArrayTexture||j.isCompressedArrayTexture)H6=D.TEXTURE_2D_ARRAY;if(j.isData3DTexture)H6=D.TEXTURE_3D;let L6=V6(u,j),k6=j.source;Y.bindTexture(H6,u.__webglTexture,D.TEXTURE0+o);let T6=X.get(k6);if(k6.version!==T6.__version||L6===!0){if(Y.activeTexture(D.TEXTURE0+o),(typeof ImageBitmap<"u"&&j.image instanceof ImageBitmap)===!1){let c6=n7.getPrimaries(n7.workingColorSpace),Y7=j.colorSpace===w2?null:n7.getPrimaries(j.colorSpace),E7=j.colorSpace===w2||c6===Y7?D.NONE:D.BROWSER_DEFAULT_WEBGL;Y.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,j.flipY),Y.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),Y.pixelStorei(D.UNPACK_COLORSPACE_CONVERSION_WEBGL,E7)}Y.pixelStorei(D.UNPACK_ALIGNMENT,j.unpackAlignment);let X6=R(j.image,!1,N.maxTextureSize);X6=u6(j,X6);let w6=K.convert(j.format,j.colorSpace),r=K.convert(j.type),F6=_(j.internalFormat,w6,r,j.normalized,j.colorSpace,j.isVideoTexture);v6(H6,j);let Z6,y6=j.mipmaps,m6=j.isVideoTexture!==!0,_6=T6.__version===void 0||L6===!0,x6=k6.dataReady,n6=P(j,X6);if(j.isDepthTexture){if(F6=G(j.format===W2,j.type),_6)if(m6)Y.texStorage2D(D.TEXTURE_2D,1,F6,X6.width,X6.height);else Y.texImage2D(D.TEXTURE_2D,0,F6,X6.width,X6.height,0,w6,r,null)}else if(j.isDataTexture)if(y6.length>0){if(m6&&_6)Y.texStorage2D(D.TEXTURE_2D,n6,F6,y6[0].width,y6[0].height);for(let c6=0,Y7=y6.length;c6<Y7;c6++)if(Z6=y6[c6],m6){if(x6)Y.texSubImage2D(D.TEXTURE_2D,c6,0,0,Z6.width,Z6.height,w6,r,Z6.data)}else Y.texImage2D(D.TEXTURE_2D,c6,F6,Z6.width,Z6.height,0,w6,r,Z6.data);j.generateMipmaps=!1}else if(m6){if(_6)Y.texStorage2D(D.TEXTURE_2D,n6,F6,X6.width,X6.height);if(x6)i(j,X6,w6,r)}else Y.texImage2D(D.TEXTURE_2D,0,F6,X6.width,X6.height,0,w6,r,X6.data);else if(j.isCompressedTexture)if(j.isCompressedArrayTexture){if(m6&&_6)Y.texStorage3D(D.TEXTURE_2D_ARRAY,n6,F6,y6[0].width,y6[0].height,X6.depth);for(let c6=0,Y7=y6.length;c6<Y7;c6++)if(Z6=y6[c6],j.format!==R3)if(w6!==null)if(m6){if(x6)if(j.layerUpdates.size>0){let E7=lY(Z6.width,Z6.height,j.format,j.type);for(let t of j.layerUpdates){let o6=Z6.data.subarray(t*E7/Z6.data.BYTES_PER_ELEMENT,(t+1)*E7/Z6.data.BYTES_PER_ELEMENT);Y.compressedTexSubImage3D(D.TEXTURE_2D_ARRAY,c6,0,0,t,Z6.width,Z6.height,1,w6,o6)}}else Y.compressedTexSubImage3D(D.TEXTURE_2D_ARRAY,c6,0,0,0,Z6.width,Z6.height,X6.depth,w6,Z6.data)}else Y.compressedTexImage3D(D.TEXTURE_2D_ARRAY,c6,F6,Z6.width,Z6.height,X6.depth,0,Z6.data,0,0);else P7("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(m6){if(x6)Y.texSubImage3D(D.TEXTURE_2D_ARRAY,c6,0,0,0,Z6.width,Z6.height,X6.depth,w6,r,Z6.data)}else Y.texImage3D(D.TEXTURE_2D_ARRAY,c6,F6,Z6.width,Z6.height,X6.depth,0,w6,r,Z6.data);if(j.layerUpdates.size>0)j.clearLayerUpdates()}else{if(m6&&_6)Y.texStorage2D(D.TEXTURE_2D,n6,F6,y6[0].width,y6[0].height);for(let c6=0,Y7=y6.length;c6<Y7;c6++)if(Z6=y6[c6],j.format!==R3)if(w6!==null)if(m6){if(x6)Y.compressedTexSubImage2D(D.TEXTURE_2D,c6,0,0,Z6.width,Z6.height,w6,Z6.data)}else Y.compressedTexImage2D(D.TEXTURE_2D,c6,F6,Z6.width,Z6.height,0,Z6.data);else P7("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(m6){if(x6)Y.texSubImage2D(D.TEXTURE_2D,c6,0,0,Z6.width,Z6.height,w6,r,Z6.data)}else Y.texImage2D(D.TEXTURE_2D,c6,F6,Z6.width,Z6.height,0,w6,r,Z6.data)}else if(j.isDataArrayTexture)if(m6){if(_6)Y.texStorage3D(D.TEXTURE_2D_ARRAY,n6,F6,X6.width,X6.height,X6.depth);if(x6)if(j.layerUpdates.size>0){let c6=lY(X6.width,X6.height,j.format,j.type);for(let Y7 of j.layerUpdates){let E7=X6.data.subarray(Y7*c6/X6.data.BYTES_PER_ELEMENT,(Y7+1)*c6/X6.data.BYTES_PER_ELEMENT);Y.texSubImage3D(D.TEXTURE_2D_ARRAY,0,0,0,Y7,X6.width,X6.height,1,w6,r,E7)}j.clearLayerUpdates()}else Y.texSubImage3D(D.TEXTURE_2D_ARRAY,0,0,0,0,X6.width,X6.height,X6.depth,w6,r,X6.data)}else Y.texImage3D(D.TEXTURE_2D_ARRAY,0,F6,X6.width,X6.height,X6.depth,0,w6,r,X6.data);else if(j.isData3DTexture)if(m6){if(_6)Y.texStorage3D(D.TEXTURE_3D,n6,F6,X6.width,X6.height,X6.depth);if(x6)Y.texSubImage3D(D.TEXTURE_3D,0,0,0,0,X6.width,X6.height,X6.depth,w6,r,X6.data)}else Y.texImage3D(D.TEXTURE_3D,0,F6,X6.width,X6.height,X6.depth,0,w6,r,X6.data);else if(j.isFramebufferTexture){if(_6)if(m6)Y.texStorage2D(D.TEXTURE_2D,n6,F6,X6.width,X6.height);else{let{width:c6,height:Y7}=X6;for(let E7=0;E7<n6;E7++)Y.texImage2D(D.TEXTURE_2D,E7,F6,c6,Y7,0,w6,r,null),c6>>=1,Y7>>=1}}else if(j.isHTMLTexture){if("texElementImage2D"in D){let c6=D.canvas;if(!c6.hasAttribute("layoutsubtree"))c6.setAttribute("layoutsubtree","true");if(X6.parentNode!==c6){c6.appendChild(X6),Z.add(j),c6.onpaint=(Y7)=>{let E7=Y7.changedElements;for(let t of Z)if(E7.includes(t.image))t.needsUpdate=!0},c6.requestPaint();return}if(D.texElementImage2D.length===3)D.texElementImage2D(D.TEXTURE_2D,D.RGBA8,X6);else{let{RGBA:E7,RGBA:t,UNSIGNED_BYTE:o6}=D;D.texElementImage2D(D.TEXTURE_2D,0,E7,t,o6,X6)}D.texParameteri(D.TEXTURE_2D,D.TEXTURE_MIN_FILTER,D.LINEAR),D.texParameteri(D.TEXTURE_2D,D.TEXTURE_WRAP_S,D.CLAMP_TO_EDGE),D.texParameteri(D.TEXTURE_2D,D.TEXTURE_WRAP_T,D.CLAMP_TO_EDGE)}}else if(y6.length>0){if(m6&&_6){let c6=a6(y6[0]);Y.texStorage2D(D.TEXTURE_2D,n6,F6,c6.width,c6.height)}for(let c6=0,Y7=y6.length;c6<Y7;c6++)if(Z6=y6[c6],m6){if(x6)Y.texSubImage2D(D.TEXTURE_2D,c6,0,0,w6,r,Z6)}else Y.texImage2D(D.TEXTURE_2D,c6,F6,w6,r,Z6);j.generateMipmaps=!1}else if(m6){if(_6){let c6=a6(X6);Y.texStorage2D(D.TEXTURE_2D,n6,F6,c6.width,c6.height)}if(x6)Y.texSubImage2D(D.TEXTURE_2D,0,0,0,w6,r,X6)}else Y.texImage2D(D.TEXTURE_2D,0,F6,w6,r,X6);if(q(j)&&j.mipmapsAutoUpdate===!0)C(H6);if(T6.__version=k6.version,j.onUpdate)j.onUpdate(j)}u.__version=j.version}function J6(u,j,o){if(j.image.length!==6)return;let H6=V6(u,j),L6=j.source;Y.bindTexture(D.TEXTURE_CUBE_MAP,u.__webglTexture,D.TEXTURE0+o);let k6=X.get(L6);if(L6.version!==k6.__version||H6===!0){Y.activeTexture(D.TEXTURE0+o);let T6=n7.getPrimaries(n7.workingColorSpace),G6=j.colorSpace===w2?null:n7.getPrimaries(j.colorSpace),X6=j.colorSpace===w2||T6===G6?D.NONE:D.BROWSER_DEFAULT_WEBGL;Y.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,j.flipY),Y.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),Y.pixelStorei(D.UNPACK_ALIGNMENT,j.unpackAlignment),Y.pixelStorei(D.UNPACK_COLORSPACE_CONVERSION_WEBGL,X6);let w6=j.isCompressedTexture||j.image[0].isCompressedTexture,r=j.image[0]&&j.image[0].isDataTexture,F6=[];for(let t=0;t<6;t++){if(!w6&&!r)F6[t]=R(j.image[t],!0,N.maxCubemapSize);else F6[t]=r?j.image[t].image:j.image[t];F6[t]=u6(j,F6[t])}let Z6=F6[0],y6=K.convert(j.format,j.colorSpace),m6=K.convert(j.type),_6=_(j.internalFormat,y6,m6,j.normalized,j.colorSpace),x6=j.isVideoTexture!==!0,n6=k6.__version===void 0||H6===!0,c6=L6.dataReady,Y7=P(j,Z6);v6(D.TEXTURE_CUBE_MAP,j);let E7;if(j.isDepthTexture){if(_6=G(j.format===W2,j.type),n6)if(x6)Y.texStorage2D(D.TEXTURE_CUBE_MAP,1,_6,Z6.width,Z6.height);else for(let t=0;t<6;t++)Y.texImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,_6,Z6.width,Z6.height,0,y6,m6,null)}else if(w6){if(x6&&n6)Y.texStorage2D(D.TEXTURE_CUBE_MAP,Y7,_6,Z6.width,Z6.height);for(let t=0;t<6;t++){E7=F6[t].mipmaps;for(let o6=0;o6<E7.length;o6++){let b6=E7[o6];if(j.format!==R3)if(y6!==null)if(x6){if(c6)Y.compressedTexSubImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+t,o6,0,0,b6.width,b6.height,y6,b6.data)}else Y.compressedTexImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+t,o6,_6,b6.width,b6.height,0,b6.data);else P7("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(x6){if(c6)Y.texSubImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+t,o6,0,0,b6.width,b6.height,y6,m6,b6.data)}else Y.texImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+t,o6,_6,b6.width,b6.height,0,y6,m6,b6.data)}}}else{if(E7=j.mipmaps,x6&&n6){if(E7.length>0)Y7++;let t=a6(F6[0]);Y.texStorage2D(D.TEXTURE_CUBE_MAP,Y7,_6,t.width,t.height)}for(let t=0;t<6;t++)if(r){if(x6){if(c6)Y.texSubImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,F6[t].width,F6[t].height,y6,m6,F6[t].data)}else Y.texImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,_6,F6[t].width,F6[t].height,0,y6,m6,F6[t].data);for(let o6=0;o6<E7.length;o6++){let j6=E7[o6].image[t].image;if(x6){if(c6)Y.texSubImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+t,o6+1,0,0,j6.width,j6.height,y6,m6,j6.data)}else Y.texImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+t,o6+1,_6,j6.width,j6.height,0,y6,m6,j6.data)}}else{if(x6){if(c6)Y.texSubImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,y6,m6,F6[t])}else Y.texImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,_6,y6,m6,F6[t]);for(let o6=0;o6<E7.length;o6++){let b6=E7[o6];if(x6){if(c6)Y.texSubImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+t,o6+1,0,0,y6,m6,b6.image[t])}else Y.texImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+t,o6+1,_6,y6,m6,b6.image[t])}}}if(q(j)&&j.mipmapsAutoUpdate===!0)C(D.TEXTURE_CUBE_MAP);if(k6.__version=L6.version,j.onUpdate)j.onUpdate(j)}u.__version=j.version}function D6(u,j,o,H6,L6,k6){let T6=K.convert(o.format,o.colorSpace),G6=K.convert(o.type),X6=_(o.internalFormat,T6,G6,o.normalized,o.colorSpace),w6=X.get(j),r=X.get(o);if(r.__renderTarget=j,!w6.__hasExternalTextures){let F6=Math.max(1,j.width>>k6),Z6=Math.max(1,j.height>>k6);if(L6===D.TEXTURE_3D||L6===D.TEXTURE_2D_ARRAY)Y.texImage3D(L6,k6,X6,F6,Z6,j.depth,0,T6,G6,null);else Y.texImage2D(L6,k6,X6,F6,Z6,0,T6,G6,null)}if(Y.bindFramebuffer(D.FRAMEBUFFER,u),P6(j))J.framebufferTexture2DMultisampleEXT(D.FRAMEBUFFER,H6,L6,r.__webglTexture,0,$6(j));else if(L6===D.TEXTURE_2D||L6>=D.TEXTURE_CUBE_MAP_POSITIVE_X&&L6<=D.TEXTURE_CUBE_MAP_NEGATIVE_Z)D.framebufferTexture2D(D.FRAMEBUFFER,H6,L6,r.__webglTexture,k6);Y.bindFramebuffer(D.FRAMEBUFFER,null)}function q6(u,j,o){if(D.bindRenderbuffer(D.RENDERBUFFER,u),j.depthBuffer){let H6=j.depthTexture,L6=H6&&H6.isDepthTexture?H6.type:null,k6=G(j.stencilBuffer,L6),T6=j.stencilBuffer?D.DEPTH_STENCIL_ATTACHMENT:D.DEPTH_ATTACHMENT;if(P6(j))J.renderbufferStorageMultisampleEXT(D.RENDERBUFFER,$6(j),k6,j.width,j.height);else if(o)D.renderbufferStorageMultisample(D.RENDERBUFFER,$6(j),k6,j.width,j.height);else D.renderbufferStorage(D.RENDERBUFFER,k6,j.width,j.height);D.framebufferRenderbuffer(D.FRAMEBUFFER,T6,D.RENDERBUFFER,u)}else{let H6=j.textures;for(let L6=0;L6<H6.length;L6++){let k6=H6[L6],T6=K.convert(k6.format,k6.colorSpace),G6=K.convert(k6.type),X6=_(k6.internalFormat,T6,G6,k6.normalized,k6.colorSpace);if(P6(j))J.renderbufferStorageMultisampleEXT(D.RENDERBUFFER,$6(j),X6,j.width,j.height);else if(o)D.renderbufferStorageMultisample(D.RENDERBUFFER,$6(j),X6,j.width,j.height);else D.renderbufferStorage(D.RENDERBUFFER,X6,j.width,j.height)}}D.bindRenderbuffer(D.RENDERBUFFER,null)}function R6(u,j,o){let H6=j.isWebGLCubeRenderTarget===!0;if(Y.bindFramebuffer(D.FRAMEBUFFER,u),!(j.depthTexture&&j.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let L6=X.get(j.depthTexture);L6.__renderTarget=j;let k6=H6?j.depthTexture.image[0]:j.depthTexture.image;if(!L6.__webglTexture||k6.width!==j.width||k6.height!==j.height)k6.width=j.width,k6.height=j.height,j.depthTexture.needsUpdate=!0;if(H6)N6(j.depthTexture,0);else c(j.depthTexture,0);let T6=L6.__webglTexture,G6=$6(j),X6=H6?D.TEXTURE_CUBE_MAP_POSITIVE_X+o:D.TEXTURE_2D,w6=j.depthTexture.format===W2?D.DEPTH_STENCIL_ATTACHMENT:D.DEPTH_ATTACHMENT;if(j.depthTexture.format===O0)if(P6(j))J.framebufferTexture2DMultisampleEXT(D.FRAMEBUFFER,w6,X6,T6,0,G6);else D.framebufferTexture2D(D.FRAMEBUFFER,w6,X6,T6,0);else if(j.depthTexture.format===W2)if(P6(j))J.framebufferTexture2DMultisampleEXT(D.FRAMEBUFFER,w6,X6,T6,0,G6);else D.framebufferTexture2D(D.FRAMEBUFFER,w6,X6,T6,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function s(u){let j=X.get(u),o=u.isWebGLCubeRenderTarget===!0;if(j.__boundDepthTexture!==u.depthTexture){let H6=u.depthTexture;if(j.__depthDisposeCallback)j.__depthDisposeCallback();if(H6){let L6=()=>{delete j.__boundDepthTexture,delete j.__depthDisposeCallback,H6.removeEventListener("dispose",L6)};H6.addEventListener("dispose",L6),j.__depthDisposeCallback=L6}j.__boundDepthTexture=H6}if(u.depthTexture&&!j.__autoAllocateDepthBuffer)if(o)for(let H6=0;H6<6;H6++)R6(j.__webglFramebuffer[H6],u,H6);else if(u.texture.mipmaps.length>0)R6(j.__webglFramebuffer[0],u,0);else R6(j.__webglFramebuffer,u,0);else if(o){j.__webglDepthbuffer=[];for(let H6=0;H6<6;H6++)if(Y.bindFramebuffer(D.FRAMEBUFFER,j.__webglFramebuffer[H6]),j.__webglDepthbuffer[H6]===void 0)j.__webglDepthbuffer[H6]=D.createRenderbuffer(),q6(j.__webglDepthbuffer[H6],u,!1);else{let L6=u.stencilBuffer?D.DEPTH_STENCIL_ATTACHMENT:D.DEPTH_ATTACHMENT,k6=j.__webglDepthbuffer[H6];D.bindRenderbuffer(D.RENDERBUFFER,k6),D.framebufferRenderbuffer(D.FRAMEBUFFER,L6,D.RENDERBUFFER,k6)}}else{if(u.texture.mipmaps.length>0)Y.bindFramebuffer(D.FRAMEBUFFER,j.__webglFramebuffer[0]);else Y.bindFramebuffer(D.FRAMEBUFFER,j.__webglFramebuffer);if(j.__webglDepthbuffer===void 0)j.__webglDepthbuffer=D.createRenderbuffer(),q6(j.__webglDepthbuffer,u,!1);else{let L6=u.stencilBuffer?D.DEPTH_STENCIL_ATTACHMENT:D.DEPTH_ATTACHMENT,k6=j.__webglDepthbuffer;D.bindRenderbuffer(D.RENDERBUFFER,k6),D.framebufferRenderbuffer(D.FRAMEBUFFER,L6,D.RENDERBUFFER,k6)}}Y.bindFramebuffer(D.FRAMEBUFFER,null)}function M6(u,j,o){let H6=X.get(u);if(j!==void 0)D6(H6.__webglFramebuffer,u,u.texture,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,0);if(o!==void 0)s(u)}function x(u){let j=u.texture,o=X.get(u),H6=X.get(j);u.addEventListener("dispose",w),S(u);let L6=u.textures,k6=u.isWebGLCubeRenderTarget===!0,T6=L6.length>1;if(!T6){if(H6.__webglTexture===void 0)H6.__webglTexture=D.createTexture();H6.__version=j.version,M.memory.textures++}if(k6){o.__webglFramebuffer=[];for(let G6=0;G6<6;G6++)if(j.mipmaps.length>0){o.__webglFramebuffer[G6]=[];for(let X6=0;X6<j.mipmaps.length;X6++)o.__webglFramebuffer[G6][X6]=D.createFramebuffer()}else o.__webglFramebuffer[G6]=D.createFramebuffer()}else{if(j.mipmaps.length>0){o.__webglFramebuffer=[];for(let G6=0;G6<j.mipmaps.length;G6++)o.__webglFramebuffer[G6]=D.createFramebuffer()}else o.__webglFramebuffer=D.createFramebuffer();if(T6)for(let G6=0,X6=L6.length;G6<X6;G6++){let w6=X.get(L6[G6]);if(w6.__webglTexture===void 0)w6.__webglTexture=D.createTexture(),M.memory.textures++}if(u.samples>0&&P6(u)===!1){o.__webglMultisampledFramebuffer=D.createFramebuffer(),o.__webglColorRenderbuffer=[],Y.bindFramebuffer(D.FRAMEBUFFER,o.__webglMultisampledFramebuffer);for(let G6=0;G6<L6.length;G6++){let X6=L6[G6];o.__webglColorRenderbuffer[G6]=D.createRenderbuffer(),D.bindRenderbuffer(D.RENDERBUFFER,o.__webglColorRenderbuffer[G6]);let w6=K.convert(X6.format,X6.colorSpace),r=K.convert(X6.type),F6=_(X6.internalFormat,w6,r,X6.normalized,X6.colorSpace,u.isXRRenderTarget===!0),Z6=$6(u);D.renderbufferStorageMultisample(D.RENDERBUFFER,Z6,F6,u.width,u.height),D.framebufferRenderbuffer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+G6,D.RENDERBUFFER,o.__webglColorRenderbuffer[G6])}if(D.bindRenderbuffer(D.RENDERBUFFER,null),u.depthBuffer)o.__webglDepthRenderbuffer=D.createRenderbuffer(),q6(o.__webglDepthRenderbuffer,u,!0);Y.bindFramebuffer(D.FRAMEBUFFER,null)}}if(k6){Y.bindTexture(D.TEXTURE_CUBE_MAP,H6.__webglTexture),v6(D.TEXTURE_CUBE_MAP,j);for(let G6=0;G6<6;G6++)if(j.mipmaps.length>0)for(let X6=0;X6<j.mipmaps.length;X6++)D6(o.__webglFramebuffer[G6][X6],u,j,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G6,X6);else D6(o.__webglFramebuffer[G6],u,j,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G6,0);if(q(j))C(D.TEXTURE_CUBE_MAP);else if(j.mipmaps.length>0)D.texParameteri(D.TEXTURE_CUBE_MAP,D.TEXTURE_MAX_LEVEL,j.mipmaps.length-1);Y.unbindTexture()}else if(T6){for(let G6=0,X6=L6.length;G6<X6;G6++){let w6=L6[G6],r=X.get(w6),F6=D.TEXTURE_2D;if(u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)F6=u.isWebGL3DRenderTarget?D.TEXTURE_3D:D.TEXTURE_2D_ARRAY;if(Y.bindTexture(F6,r.__webglTexture),v6(F6,w6),D6(o.__webglFramebuffer,u,w6,D.COLOR_ATTACHMENT0+G6,F6,0),q(w6))C(F6)}Y.unbindTexture()}else{let G6=D.TEXTURE_2D;if(u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)G6=u.isWebGL3DRenderTarget?D.TEXTURE_3D:D.TEXTURE_2D_ARRAY;if(Y.bindTexture(G6,H6.__webglTexture),v6(G6,j),j.mipmaps.length>0)for(let X6=0;X6<j.mipmaps.length;X6++)D6(o.__webglFramebuffer[X6],u,j,D.COLOR_ATTACHMENT0,G6,X6);else D6(o.__webglFramebuffer,u,j,D.COLOR_ATTACHMENT0,G6,0);if(q(j))C(G6);else if(j.mipmaps.length>0)D.texParameteri(G6,D.TEXTURE_MAX_LEVEL,j.mipmaps.length-1);Y.unbindTexture()}if(u.depthBuffer)s(u)}function Q6(u){let j=u.textures;for(let o=0,H6=j.length;o<H6;o++){let L6=j[o];if(q(L6)&&L6.mipmapsAutoUpdate===!0){let k6=I(u),T6=X.get(L6).__webglTexture;Y.bindTexture(k6,T6),C(k6),Y.unbindTexture()}}}let B6=[];function f6(u){if(u.samples>0){if(P6(u)===!1){let{textures:j,width:o,height:H6}=u,L6=D.COLOR_BUFFER_BIT,k6=u.stencilBuffer?D.DEPTH_STENCIL_ATTACHMENT:D.DEPTH_ATTACHMENT,T6=X.get(u),G6=j.length>1;if(G6)for(let w6=0;w6<j.length;w6++)Y.bindFramebuffer(D.FRAMEBUFFER,T6.__webglMultisampledFramebuffer),D.framebufferRenderbuffer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+w6,D.RENDERBUFFER,null),Y.bindFramebuffer(D.FRAMEBUFFER,T6.__webglFramebuffer),D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0+w6,D.TEXTURE_2D,null,0);if(Y.bindFramebuffer(D.READ_FRAMEBUFFER,T6.__webglMultisampledFramebuffer),u.texture.mipmaps.length>0)Y.bindFramebuffer(D.DRAW_FRAMEBUFFER,T6.__webglFramebuffer[0]);else Y.bindFramebuffer(D.DRAW_FRAMEBUFFER,T6.__webglFramebuffer);for(let w6=0;w6<j.length;w6++){if(u.resolveDepthBuffer){if(u.depthBuffer)L6|=D.DEPTH_BUFFER_BIT;if(u.stencilBuffer&&u.resolveStencilBuffer)L6|=D.STENCIL_BUFFER_BIT}if(G6){D.framebufferRenderbuffer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.RENDERBUFFER,T6.__webglColorRenderbuffer[w6]);let r=X.get(j[w6]).__webglTexture;D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,r,0)}if(D.blitFramebuffer(0,0,o,H6,0,0,o,H6,L6,D.NEAREST),L===!0){if(B6.length=0,B6.push(D.COLOR_ATTACHMENT0+w6),u.depthBuffer&&u.storeMultisampledDepthBuffer===!1)B6.push(k6);D.invalidateFramebuffer(D.READ_FRAMEBUFFER,B6)}}if(Y.bindFramebuffer(D.READ_FRAMEBUFFER,null),Y.bindFramebuffer(D.DRAW_FRAMEBUFFER,null),G6)for(let w6=0;w6<j.length;w6++){Y.bindFramebuffer(D.FRAMEBUFFER,T6.__webglMultisampledFramebuffer),D.framebufferRenderbuffer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+w6,D.RENDERBUFFER,T6.__webglColorRenderbuffer[w6]);let r=X.get(j[w6]).__webglTexture;Y.bindFramebuffer(D.FRAMEBUFFER,T6.__webglFramebuffer),D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0+w6,D.TEXTURE_2D,r,0)}Y.bindFramebuffer(D.DRAW_FRAMEBUFFER,T6.__webglMultisampledFramebuffer)}else if(u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&L){let j=u.stencilBuffer?D.DEPTH_STENCIL_ATTACHMENT:D.DEPTH_ATTACHMENT;D.invalidateFramebuffer(D.DRAW_FRAMEBUFFER,[j])}}}function $6(u){return Math.min(N.maxSamples,u.samples)}function P6(u){let j=X.get(u);return u.samples>0&&$.has("WEBGL_multisampled_render_to_texture")===!0&&j.__useRenderToTexture!==!1}function U6(u){let j=M.render.frame;if(H.get(u)!==j)H.set(u,j),u.update()}function u6(u,j){let{colorSpace:o,format:H6,type:L6}=u;if(u.isCompressedTexture===!0||u.isVideoTexture===!0)return j;if(o!==HY&&o!==w2)if(n7.getTransfer(o)===M3){if(H6!==R3||L6!==C3)P7("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else z7("WebGLTextures: Unsupported texture color space:",o);return j}function a6(u){if(typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement)Q.width=u.naturalWidth||u.width,Q.height=u.naturalHeight||u.height;else if(typeof VideoFrame<"u"&&u instanceof VideoFrame)Q.width=u.displayWidth,Q.height=u.displayHeight;else Q.width=u.width,Q.height=u.height;return Q}this.allocateTextureUnit=m,this.resetTextureUnits=p,this.getTextureUnits=d,this.setTextureUnits=g,this.setTexture2D=c,this.setTexture2DArray=f,this.setTexture3D=E6,this.setTextureCube=N6,this.rebindTextures=M6,this.setupRenderTarget=x,this.updateRenderTargetMipmap=Q6,this.updateMultisampleRenderTarget=f6,this.setupDepthRenderbuffer=s,this.setupFrameBufferTexture=D6,this.useMultisampledRTT=P6,this.dispose=y}function MW(D,$){function Y(X,N=w2){let K,M=n7.getTransfer(N);if(X===C3)return D.UNSIGNED_BYTE;if(X===j$)return D.UNSIGNED_SHORT_4_4_4_4;if(X===v$)return D.UNSIGNED_SHORT_5_5_5_1;if(X===cN)return D.UNSIGNED_INT_5_9_9_9_REV;if(X===nN)return D.UNSIGNED_INT_10F_11F_11F_REV;if(X===lN)return D.BYTE;if(X===dN)return D.SHORT;if(X===o0)return D.UNSIGNED_SHORT;if(X===w$)return D.INT;if(X===Q2)return D.UNSIGNED_INT;if(X===_5)return D.FLOAT;if(X===b3)return D.HALF_FLOAT;if(X===iN)return D.ALPHA;if(X===oN)return D.RGB;if(X===R3)return D.RGBA;if(X===O0)return D.DEPTH_COMPONENT;if(X===W2)return D.DEPTH_STENCIL;if(X===sN)return D.RED;if(X===f$)return D.RED_INTEGER;if(X===S2)return D.RG;if(X===y$)return D.RG_INTEGER;if(X===b$)return D.RGBA_INTEGER;if(X===sD||X===aD||X===rD||X===tD)if(M===M3)if(K=$.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if(X===sD)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(X===aD)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(X===rD)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(X===tD)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=$.get("WEBGL_compressed_texture_s3tc"),K!==null){if(X===sD)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if(X===aD)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(X===rD)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(X===tD)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(X===h$||X===x$||X===g$||X===u$)if(K=$.get("WEBGL_compressed_texture_pvrtc"),K!==null){if(X===h$)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(X===x$)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(X===g$)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(X===u$)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(X===m$||X===p$||X===l$||X===d$||X===c$||X===eD||X===n$)if(K=$.get("WEBGL_compressed_texture_etc"),K!==null){if(X===m$||X===p$)return M===M3?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if(X===l$)return M===M3?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC;if(X===d$)return K.COMPRESSED_R11_EAC;if(X===c$)return K.COMPRESSED_SIGNED_R11_EAC;if(X===eD)return K.COMPRESSED_RG11_EAC;if(X===n$)return K.COMPRESSED_SIGNED_RG11_EAC}else return null;if(X===i$||X===o$||X===s$||X===a$||X===r$||X===t$||X===e$||X===DY||X===$Y||X===YY||X===XY||X===NY||X===KY||X===MY)if(K=$.get("WEBGL_compressed_texture_astc"),K!==null){if(X===i$)return M===M3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if(X===o$)return M===M3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if(X===s$)return M===M3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if(X===a$)return M===M3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if(X===r$)return M===M3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if(X===t$)return M===M3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if(X===e$)return M===M3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if(X===DY)return M===M3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if(X===$Y)return M===M3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if(X===YY)return M===M3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if(X===XY)return M===M3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if(X===NY)return M===M3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if(X===KY)return M===M3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if(X===MY)return M===M3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(X===JY||X===LY||X===QY)if(K=$.get("EXT_texture_compression_bptc"),K!==null){if(X===JY)return M===M3?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(X===LY)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(X===QY)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(X===WY||X===ZY||X===D4||X===GY)if(K=$.get("EXT_texture_compression_rgtc"),K!==null){if(X===WY)return K.COMPRESSED_RED_RGTC1_EXT;if(X===ZY)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(X===D4)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if(X===GY)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(X===z2)return D.UNSIGNED_INT_24_8;return D[X]!==void 0?D[X]:null}return{convert:Y}}var JW=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,LW=`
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

}`;class t8{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(D,$){if(this.texture===null){let Y=new Z4(D.texture);if(D.depthNear!==$.depthNear||D.depthFar!==$.depthFar)this.depthNear=D.depthNear,this.depthFar=D.depthFar;this.texture=Y}}getMesh(D){if(this.texture!==null){if(this.mesh===null){let $=D.cameras[0].viewport,Y=new E3({vertexShader:JW,fragmentShader:LW,uniforms:{depthColor:{value:this.texture},depthWidth:{value:$.z},depthHeight:{value:$.w}}});this.mesh=new a7(new y2(20,20),Y)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class e8 extends c5{constructor(D,$){super();let Y=this,X=null,N=1,K=null,M="local-floor",J=1,L=null,Q=null,H=null,Z=null,W=null,F=null,B=typeof XRWebGLBinding<"u",O=new t8,U={},E=$.getContextAttributes(),R=null,q=null,C=[],I=[],_=new f7,G=null,P=null,S=new $5;S.viewport=new X3;let z=new $5;z.viewport=new X3;let A=[S,z],w=new uY,V=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(m){let a=C[m];if(a===void 0)a=new a0,C[m]=a;return a.getTargetRaySpace()},this.getControllerGrip=function(m){let a=C[m];if(a===void 0)a=new a0,C[m]=a;return a.getGripSpace()},this.getHand=function(m){let a=C[m];if(a===void 0)a=new a0,C[m]=a;return a.getHandSpace()};function y(m){let a=I.indexOf(m.inputSource);if(a===-1)return;let c=C[a];if(c!==void 0)c.update(m.inputSource,m.frame,L||K),c.dispatchEvent({type:m.type,data:m.inputSource})}function k(){X.removeEventListener("select",y),X.removeEventListener("selectstart",y),X.removeEventListener("selectend",y),X.removeEventListener("squeeze",y),X.removeEventListener("squeezestart",y),X.removeEventListener("squeezeend",y),X.removeEventListener("end",k),X.removeEventListener("inputsourceschange",v);for(let m=0;m<C.length;m++){let a=I[m];if(a===null)continue;I[m]=null,C[m].disconnect(a)}V=null,T=null,O.reset();for(let m in U)delete U[m];if(D.setRenderTarget(R),W=null,Z=null,H=null,X=null,q=null,g.stop(),Y.isPresenting=!1,D.setPixelRatio(G),D.setSize(_.width,_.height,!1),P!==null){let m=P.camera;m.fov=P.fov,m.zoom=P.zoom,m.updateProjectionMatrix(),P=null}Y.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(m){if(N=m,Y.isPresenting===!0)P7("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(m){if(M=m,Y.isPresenting===!0)P7("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return L||K},this.setReferenceSpace=function(m){L=m},this.getBaseLayer=function(){return Z!==null?Z:W},this.getBinding=function(){if(H===null&&B)H=new XRWebGLBinding(X,$);return H},this.getFrame=function(){return F},this.getSession=function(){return X},this.setSession=async function(m){if(X=m,X!==null){if(R=D.getRenderTarget(),X.addEventListener("select",y),X.addEventListener("selectstart",y),X.addEventListener("selectend",y),X.addEventListener("squeeze",y),X.addEventListener("squeezestart",y),X.addEventListener("squeezeend",y),X.addEventListener("end",k),X.addEventListener("inputsourceschange",v),E.xrCompatible!==!0)await $.makeXRCompatible();if(G=D.getPixelRatio(),D.getSize(_),!(B&&("createProjectionLayer"in XRWebGLBinding.prototype))){let c={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:N};W=new XRWebGLLayer(X,$,c),X.updateRenderState({baseLayer:W}),D.setPixelRatio(1),D.setSize(W.framebufferWidth,W.framebufferHeight,!1),q=new B3(W.framebufferWidth,W.framebufferHeight,{format:R3,type:C3,colorSpace:D.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:W.ignoreDepthValues===!1,resolveStencilBuffer:W.ignoreDepthValues===!1,storeMultisampledDepthBuffer:W.ignoreDepthValues===!1,storeMultisampledStencilBuffer:W.ignoreDepthValues===!1})}else{let c=null,f=null,E6=null;if(E.depth)E6=E.stencil?$.DEPTH24_STENCIL8:$.DEPTH_COMPONENT24,c=E.stencil?W2:O0,f=E.stencil?z2:Q2;let N6={colorFormat:$.RGBA8,depthFormat:E6,scaleFactor:N};H=this.getBinding(),Z=H.createProjectionLayer(N6),X.updateRenderState({layers:[Z]}),D.setPixelRatio(1),D.setSize(Z.textureWidth,Z.textureHeight,!1),q=new B3(Z.textureWidth,Z.textureHeight,{format:R3,type:C3,depthTexture:new E2(Z.textureWidth,Z.textureHeight,f,void 0,void 0,void 0,void 0,void 0,void 0,c),stencilBuffer:E.stencil,colorSpace:D.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:Z.ignoreDepthValues===!1,resolveStencilBuffer:Z.ignoreDepthValues===!1,storeMultisampledDepthBuffer:Z.ignoreDepthValues===!1,storeMultisampledStencilBuffer:Z.ignoreDepthValues===!1})}q.isXRRenderTarget=!0,this.setFoveation(J),L=null,K=await X.requestReferenceSpace(M),g.setContext(X),g.start(),Y.isPresenting=!0,Y.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(X!==null)return X.environmentBlendMode},this.getDepthTexture=function(){return O.getDepthTexture()};function v(m){for(let a=0;a<m.removed.length;a++){let c=m.removed[a],f=I.indexOf(c);if(f>=0)I[f]=null,C[f].disconnect(c)}for(let a=0;a<m.added.length;a++){let c=m.added[a],f=I.indexOf(c);if(f===-1){for(let N6=0;N6<C.length;N6++)if(N6>=I.length){I.push(c),f=N6;break}else if(I[N6]===null){I[N6]=c,f=N6;break}if(f===-1)break}let E6=C[f];if(E6)E6.connect(c)}}function l(m,a){if(a===null)m.matrixWorld.copy(m.matrix);else m.matrixWorld.multiplyMatrices(a.matrixWorld,m.matrix);m.matrixWorldInverse.copy(m.matrixWorld).invert()}this.updateCamera=function(m){if(X===null)return;let{near:a,far:c}=m;if(O.texture!==null){if(O.depthNear>0)a=O.depthNear;if(O.depthFar>0)c=O.depthFar}if(w.near=z.near=S.near=a,w.far=z.far=S.far=c,V!==w.near||T!==w.far)X.updateRenderState({depthNear:w.near,depthFar:w.far}),V=w.near,T=w.far;w.layers.mask=m.layers.mask|6,S.layers.mask=w.layers.mask&-5,z.layers.mask=w.layers.mask&-3;let f=m.parent,E6=w.cameras;l(w,f);for(let N6=0;N6<E6.length;N6++)l(E6[N6],f);if(w.projectionMatrix.copy(S.projectionMatrix),w.projectionMatrixInverse.copy(S.projectionMatrixInverse),P===null&&m.isPerspectiveCamera)P={camera:m,fov:m.fov,zoom:m.zoom};b(m,w,f)};function b(m,a,c){if(c===null)m.matrix.copy(a.matrixWorld);else m.matrix.copy(c.matrixWorld),m.matrix.invert(),m.matrix.multiply(a.matrixWorld);if(m.matrix.decompose(m.position,m.quaternion,m.scale),m.updateMatrixWorld(!0),m.projectionMatrix.copy(a.projectionMatrix),m.projectionMatrixInverse.copy(a.projectionMatrixInverse),m.isPerspectiveCamera)m.fov=cD*2*Math.atan(1/m.projectionMatrix.elements[5]),m.zoom=1}this.getCamera=function(){return w},this.getFoveation=function(){if(Z===null&&W===null)return;return J},this.setFoveation=function(m){if(J=m,Z!==null)Z.fixedFoveation=m;if(W!==null&&W.fixedFoveation!==void 0)W.fixedFoveation=m},this.hasDepthSensing=function(){return O.texture!==null},this.getDepthSensingMesh=function(){return O.getMesh(w)},this.getCameraTexture=function(m){return U[m]};let p=null;function d(m,a){if(Q=a.getViewerPose(L||K),F=a,Q!==null){let c=Q.views;if(W!==null)D.setRenderTargetFramebuffer(q,W.framebuffer),D.setRenderTarget(q);let f=!1;if(c.length!==w.cameras.length)w.cameras.length=0,f=!0;for(let A6=0;A6<c.length;A6++){let h6=c[A6],v6=null;if(W!==null)v6=W.getViewport(h6);else{let g6=H.getViewSubImage(Z,h6);if(v6=g6.viewport,A6===0)D.setRenderTargetTextures(q,g6.colorTexture,g6.depthStencilTexture),D.setRenderTarget(q)}let V6=A[A6];if(V6===void 0)V6=new $5,V6.layers.enable(A6),V6.viewport=new X3,A[A6]=V6;if(V6.matrix.fromArray(h6.transform.matrix),V6.matrix.decompose(V6.position,V6.quaternion,V6.scale),V6.projectionMatrix.fromArray(h6.projectionMatrix),V6.projectionMatrixInverse.copy(V6.projectionMatrix).invert(),V6.viewport.set(v6.x,v6.y,v6.width,v6.height),A6===0)w.matrix.copy(V6.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale);if(f===!0)w.cameras.push(V6)}let E6=X.enabledFeatures;if(E6&&E6.includes("depth-sensing")&&X.depthUsage=="gpu-optimized"&&B){H=Y.getBinding();let A6=H.getDepthInformation(c[0]);if(A6&&A6.isValid&&A6.texture)O.init(A6,X.renderState)}if(E6&&E6.includes("camera-access")&&B){D.state.unbindTexture(),H=Y.getBinding();for(let A6=0;A6<c.length;A6++){let h6=c[A6].camera;if(h6){let v6=U[h6];if(!v6)v6=new Z4,U[h6]=v6;let V6=H.getCameraImage(h6);v6.sourceTexture=V6}}}}for(let c=0;c<C.length;c++){let f=I[c],E6=C[c];if(f!==null&&E6!==void 0)E6.update(f,a,L||K)}if(p)p(m,a);if(a.detectedPlanes)Y.dispatchEvent({type:"planesdetected",data:a});F=null}let g=new h8;g.setAnimationLoop(d),this.setAnimationLoop=function(m){p=m},this.dispose=function(){}}}var QW=new A7,D1=new y7;D1.set(-1,0,0,0,1,0,0,0,1);function WW(D,$){function Y(U,E){if(U.matrixAutoUpdate===!0)U.updateMatrix();E.value.copy(U.matrix)}function X(U,E){if(E.color.getRGB(U.fogColor.value,VY(D)),E.isFog)U.fogNear.value=E.near,U.fogFar.value=E.far;else if(E.isFogExp2)U.fogDensity.value=E.density}function N(U,E,R,q,C){if(E.isNodeMaterial)E.uniformsNeedUpdate=!1;else if(E.isMeshBasicMaterial)K(U,E);else if(E.isMeshLambertMaterial){if(K(U,E),E.envMap)U.envMapIntensity.value=E.envMapIntensity}else if(E.isMeshToonMaterial)K(U,E),Z(U,E);else if(E.isMeshPhongMaterial){if(K(U,E),H(U,E),E.envMap)U.envMapIntensity.value=E.envMapIntensity}else if(E.isMeshStandardMaterial){if(K(U,E),W(U,E),E.isMeshPhysicalMaterial)F(U,E,C)}else if(E.isMeshMatcapMaterial)K(U,E),B(U,E);else if(E.isMeshDepthMaterial)K(U,E);else if(E.isMeshDistanceMaterial)K(U,E),O(U,E);else if(E.isMeshNormalMaterial)K(U,E);else if(E.isLineBasicMaterial){if(M(U,E),E.isLineDashedMaterial)J(U,E)}else if(E.isPointsMaterial)L(U,E,R,q);else if(E.isSpriteMaterial)Q(U,E);else if(E.isShadowMaterial)U.color.value.copy(E.color),U.opacity.value=E.opacity;else if(E.isShaderMaterial)E.uniformsNeedUpdate=!1}function K(U,E){if(U.opacity.value=E.opacity,E.color)U.diffuse.value.copy(E.color);if(E.emissive)U.emissive.value.copy(E.emissive).multiplyScalar(E.emissiveIntensity);if(E.map)U.map.value=E.map,Y(E.map,U.mapTransform);if(E.alphaMap)U.alphaMap.value=E.alphaMap,Y(E.alphaMap,U.alphaMapTransform);if(E.bumpMap){if(U.bumpMap.value=E.bumpMap,Y(E.bumpMap,U.bumpMapTransform),U.bumpScale.value=E.bumpScale,E.side===c3)U.bumpScale.value*=-1}if(E.normalMap){if(U.normalMap.value=E.normalMap,Y(E.normalMap,U.normalMapTransform),U.normalScale.value.copy(E.normalScale),E.side===c3)U.normalScale.value.negate()}if(E.displacementMap)U.displacementMap.value=E.displacementMap,Y(E.displacementMap,U.displacementMapTransform),U.displacementScale.value=E.displacementScale,U.displacementBias.value=E.displacementBias;if(E.emissiveMap)U.emissiveMap.value=E.emissiveMap,Y(E.emissiveMap,U.emissiveMapTransform);if(E.specularMap)U.specularMap.value=E.specularMap,Y(E.specularMap,U.specularMapTransform);if(E.alphaTest>0)U.alphaTest.value=E.alphaTest;let R=$.get(E),q=R.envMap,C=R.envMapRotation;if(q){if(U.envMap.value=q,U.envMapRotation.value.setFromMatrix4(QW.makeRotationFromEuler(C)).transpose(),q.isCubeTexture&&q.isRenderTargetTexture===!1)U.envMapRotation.value.premultiply(D1);U.reflectivity.value=E.reflectivity,U.ior.value=E.ior,U.refractionRatio.value=E.refractionRatio}if(E.lightMap)U.lightMap.value=E.lightMap,U.lightMapIntensity.value=E.lightMapIntensity,Y(E.lightMap,U.lightMapTransform);if(E.aoMap)U.aoMap.value=E.aoMap,U.aoMapIntensity.value=E.aoMapIntensity,Y(E.aoMap,U.aoMapTransform)}function M(U,E){if(U.diffuse.value.copy(E.color),U.opacity.value=E.opacity,E.map)U.map.value=E.map,Y(E.map,U.mapTransform)}function J(U,E){U.dashSize.value=E.dashSize,U.totalSize.value=E.dashSize+E.gapSize,U.scale.value=E.scale}function L(U,E,R,q){if(U.diffuse.value.copy(E.color),U.opacity.value=E.opacity,U.size.value=E.size*R,U.scale.value=q*0.5,E.map)U.map.value=E.map,Y(E.map,U.uvTransform);if(E.alphaMap)U.alphaMap.value=E.alphaMap,Y(E.alphaMap,U.alphaMapTransform);if(E.alphaTest>0)U.alphaTest.value=E.alphaTest}function Q(U,E){if(U.diffuse.value.copy(E.color),U.opacity.value=E.opacity,U.rotation.value=E.rotation,E.map)U.map.value=E.map,Y(E.map,U.mapTransform);if(E.alphaMap)U.alphaMap.value=E.alphaMap,Y(E.alphaMap,U.alphaMapTransform);if(E.alphaTest>0)U.alphaTest.value=E.alphaTest}function H(U,E){U.specular.value.copy(E.specular),U.shininess.value=Math.max(E.shininess,0.0001)}function Z(U,E){if(E.gradientMap)U.gradientMap.value=E.gradientMap}function W(U,E){if(U.metalness.value=E.metalness,E.metalnessMap)U.metalnessMap.value=E.metalnessMap,Y(E.metalnessMap,U.metalnessMapTransform);if(U.roughness.value=E.roughness,E.roughnessMap)U.roughnessMap.value=E.roughnessMap,Y(E.roughnessMap,U.roughnessMapTransform);if(E.envMap)U.envMapIntensity.value=E.envMapIntensity}function F(U,E,R){if(U.ior.value=E.ior,E.diffuseRoughness>0){if(U.diffuseRoughness.value=E.diffuseRoughness,E.diffuseRoughnessMap)U.diffuseRoughnessMap.value=E.diffuseRoughnessMap,Y(E.diffuseRoughnessMap,U.diffuseRoughnessMapTransform)}if(E.sheen>0){if(U.sheenColor.value.copy(E.sheenColor).multiplyScalar(E.sheen),U.sheenRoughness.value=E.sheenRoughness,E.sheenColorMap)U.sheenColorMap.value=E.sheenColorMap,Y(E.sheenColorMap,U.sheenColorMapTransform);if(E.sheenRoughnessMap)U.sheenRoughnessMap.value=E.sheenRoughnessMap,Y(E.sheenRoughnessMap,U.sheenRoughnessMapTransform)}if(E.clearcoat>0){if(U.clearcoat.value=E.clearcoat,U.clearcoatRoughness.value=E.clearcoatRoughness,E.clearcoatMap)U.clearcoatMap.value=E.clearcoatMap,Y(E.clearcoatMap,U.clearcoatMapTransform);if(E.clearcoatRoughnessMap)U.clearcoatRoughnessMap.value=E.clearcoatRoughnessMap,Y(E.clearcoatRoughnessMap,U.clearcoatRoughnessMapTransform);if(E.clearcoatNormalMap){if(U.clearcoatNormalMap.value=E.clearcoatNormalMap,Y(E.clearcoatNormalMap,U.clearcoatNormalMapTransform),U.clearcoatNormalScale.value.copy(E.clearcoatNormalScale),E.side===c3)U.clearcoatNormalScale.value.negate()}}if(E.dispersion>0)U.dispersion.value=E.dispersion;if(E.retroreflectivity>0)U.retroreflectivity.value=E.retroreflectivity;if(E.iridescence>0){if(U.iridescence.value=E.iridescence,U.iridescenceIOR.value=E.iridescenceIOR,U.iridescenceThicknessMinimum.value=E.iridescenceThicknessMinimum,U.iridescenceThicknessMaximum.value=E.iridescenceThicknessMaximum,E.iridescenceMap)U.iridescenceMap.value=E.iridescenceMap,Y(E.iridescenceMap,U.iridescenceMapTransform);if(E.iridescenceThicknessMap)U.iridescenceThicknessMap.value=E.iridescenceThicknessMap,Y(E.iridescenceThicknessMap,U.iridescenceThicknessMapTransform)}if(E.transmission>0){if(U.transmission.value=E.transmission,U.transmissionSamplerMap.value=R.texture,U.transmissionSamplerSize.value.set(R.width,R.height),E.transmissionMap)U.transmissionMap.value=E.transmissionMap,Y(E.transmissionMap,U.transmissionMapTransform);if(U.thickness.value=E.thickness,E.thicknessMap)U.thicknessMap.value=E.thicknessMap,Y(E.thicknessMap,U.thicknessMapTransform);U.attenuationDistance.value=E.attenuationDistance,U.attenuationColor.value.copy(E.attenuationColor)}if(E.anisotropy>0){if(U.anisotropyVector.value.set(E.anisotropy*Math.cos(E.anisotropyRotation),E.anisotropy*Math.sin(E.anisotropyRotation)),E.anisotropyMap)U.anisotropyMap.value=E.anisotropyMap,Y(E.anisotropyMap,U.anisotropyMapTransform)}if(U.specularIntensity.value=E.specularIntensity,U.specularColor.value.copy(E.specularColor),E.specularColorMap)U.specularColorMap.value=E.specularColorMap,Y(E.specularColorMap,U.specularColorMapTransform);if(E.specularIntensityMap)U.specularIntensityMap.value=E.specularIntensityMap,Y(E.specularIntensityMap,U.specularIntensityMapTransform)}function B(U,E){if(E.matcap)U.matcap.value=E.matcap}function O(U,E){let R=$.get(E).light;U.referencePosition.value.setFromMatrixPosition(R.matrixWorld),U.nearDistance.value=R.shadow.camera.near,U.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:X,refreshMaterialUniforms:N}}function ZW(D,$,Y,X){let N={},K={};function M(R,q){let C=q.program;X.uniformBlockBinding(R,C,N[R.id])}function J(R,q){let C=N[R.id];if(C===void 0)B(R),C=L(R),N[R.id]=C,R.addEventListener("dispose",U);let I=q.program;X.updateUBOMapping(R,I);let _=$.render.frame;if(K[R.id]!==_)Q(R),K[R.id]=_}function L(R){let q=D.createBuffer(),C=R.__size,I=R.usage;return D.bindBuffer(D.UNIFORM_BUFFER,q),D.bufferData(D.UNIFORM_BUFFER,C,I),D.bindBuffer(D.UNIFORM_BUFFER,null),q}function Q(R){let q=N[R.id],C=R.uniforms,I=R.__cache;D.bindBuffer(D.UNIFORM_BUFFER,q);for(let _=0,G=C.length;_<G;_++){let P=C[_];if(Array.isArray(P))for(let S=0,z=P.length;S<z;S++)H(P[S],_,S,I);else H(P,_,0,I)}D.bindBuffer(D.UNIFORM_BUFFER,null)}function H(R,q,C,I){if(W(R,q,C,I)===!0){let{__offset:_,value:G}=R;if(Array.isArray(G)){let P=0;for(let S=0;S<G.length;S++){let z=G[S],A=O(z,!0);Z(z,R.__data,P),P+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else Z(G,R.__data,0);D.bufferSubData(D.UNIFORM_BUFFER,_,R.__data)}}function Z(R,q,C){if(typeof R==="number"||typeof R==="boolean")q[C]=R;else if(R.isMatrix3)q[C]=R.elements[0],q[C+1]=R.elements[1],q[C+2]=R.elements[2],q[C+3]=0,q[C+4]=R.elements[3],q[C+5]=R.elements[4],q[C+6]=R.elements[5],q[C+7]=0,q[C+8]=R.elements[6],q[C+9]=R.elements[7],q[C+10]=R.elements[8],q[C+11]=0;else if(ArrayBuffer.isView(R))q.set(R.subarray(0,q.length-C),C);else R.toArray(q,C)}function W(R,q,C,I){let _=R.value,G=q+"_"+C;if(Array.isArray(_)){if(I[G]===void 0)I[G]=[];let P=I[G],S=!1;for(let z=0;z<_.length;z++)if(F(_[z],P,z)===!0)S=!0;return S}return F(_,I,G)}function F(R,q,C){if(q[C]===void 0){if(typeof R==="number"||typeof R==="boolean")q[C]=R;else if(ArrayBuffer.isView(R))q[C]=R.slice();else q[C]=R.clone();return!0}else{let I=q[C];if(typeof R==="number"||typeof R==="boolean"){if(I!==R)return q[C]=R,!0}else if(ArrayBuffer.isView(R))return!0;else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function B(R){let q=R.uniforms,C=0,I=16;for(let G=0,P=q.length;G<P;G++){let S=Array.isArray(q[G])?q[G]:[q[G]];for(let z=0,A=S.length;z<A;z++){let w=S[z],V=Array.isArray(w.value)?w.value:[w.value],T=Array.isArray(q[G])||Array.isArray(w.value),y=C;for(let v=0,l=V.length;v<l;v++){let b=V[v],p=O(b,T),d=C%I,g=d%p.boundary,m=d+g;if(C+=g,m!==0&&I-m<p.storage)C+=I-m;if(v===0)y=C;C+=p.storage}let k=w.type==="int"?Int32Array:w.type==="uint"?Uint32Array:Float32Array;w.__data=new k((C-y)/Float32Array.BYTES_PER_ELEMENT),w.__offset=y}}let _=C%I;if(_>0)C+=I-_;return R.__size=C,R.__cache={},this}function O(R,q){let C={boundary:0,storage:0};if(typeof R==="number"||typeof R==="boolean")C.boundary=4,C.storage=4;else if(R.isVector2)C.boundary=8,C.storage=8;else if(R.isVector3||R.isColor)C.boundary=16,C.storage=12;else if(R.isVector4)C.boundary=16,C.storage=16;else if(R.isMatrix3)C.boundary=16,C.storage=48;else if(R.isMatrix4)C.boundary=16,C.storage=64;else if(R.isTexture)P7("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(R))C.boundary=16,C.storage=R.byteLength;else P7("WebGLRenderer: Unsupported uniform value type.",R);if(q===!0)C.boundary=16,C.storage=Math.ceil(C.storage/16)*16;return C}function U(R){let q=R.target;q.removeEventListener("dispose",U),D.deleteBuffer(N[q.id]),delete N[q.id],delete K[q.id]}function E(){for(let R in N)D.deleteBuffer(N[R]);N={},K={}}return{bind:M,update:J,dispose:E}}var GW=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),S5=null;function EW(){if(S5===null)S5=new M5(GW,16,16,S2,b3),S5.name="DFG_LUT",S5.minFilter=L3,S5.magFilter=L3,S5.wrapS=d5,S5.wrapT=d5,S5.generateMipmaps=!1,S5.needsUpdate=!0;return S5}class iY{constructor(D={}){let{canvas:$=Y8(),context:Y=null,depth:X=!0,stencil:N=!1,alpha:K=!1,antialias:M=!1,premultipliedAlpha:J=!0,preserveDrawingBuffer:L=!1,powerPreference:Q="default",failIfMajorPerformanceCaveat:H=!1,reversedDepthBuffer:Z=!1,outputBufferType:W=C3}=D;this.isWebGLRenderer=!0;let F;if(Y!==null){if(typeof WebGLRenderingContext<"u"&&Y instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");F=Y.getContextAttributes().alpha}else F=K;let B=W,O=new Set([b$,y$,f$]),U=new Set([C3,Q2,o0,z2,j$,v$]),E=new Uint32Array(4),R=new Int32Array(4),q={textures:[],min:[],max:[],resolution:[]},C=null,I=null,_=[],G=[],P=null;this.domElement=$,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=T5,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,z=!1,A=null,w=null,V=null,T=null;this._outputColorSpace=R0;let y=0,k=0,v=null,l=-1,b=null,p=new X3,d=new X3,g=null,m=new O7(0),a=0,c=$.width,f=$.height,E6=1,N6=null,W6=null,A6=new X3(0,0,c,f),h6=new X3(0,0,c,f),v6=!1,V6=new m5,g6=new L4,i=!1,Y6=!1,J6=new A7,D6=new n,q6=new X3,R6={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},s=!1;function M6(){return v===null?E6:1}let x=Y;function Q6(h,K6){return $.getContext(h,K6)}let B6,f6,$6,P6,U6,u6,a6,u,j,o,H6,L6,k6,T6,G6,X6,w6,r,F6,Z6,y6,m6,_6;try{let h={alpha:!0,depth:X,stencil:N,antialias:M,premultipliedAlpha:J,preserveDrawingBuffer:L,powerPreference:Q,failIfMajorPerformanceCaveat:H};if("setAttribute"in $)$.setAttribute("data-engine",`three.js r${WN}`);if($.addEventListener("webglcontextlost",c6,!1),$.addEventListener("webglcontextrestored",Y7,!1),$.addEventListener("webglcontextcreationerror",E7,!1),x===null){if(x=Q6("webgl2",h),x===null)if(Q6("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}x6()}catch(h){throw $.removeEventListener("webglcontextlost",c6,!1),$.removeEventListener("webglcontextrestored",Y7,!1),$.removeEventListener("webglcontextcreationerror",E7,!1),z7("WebGLRenderer: "+h.message),h}function x6(){if(B6=new AL(x),B6.init(),y6=new MW(x,B6),f6=new EL(x,B6,D,y6),$6=new NW(x,B6),f6.reversedDepthBuffer&&Z)$6.buffers.depth.setReversed(!0);w=x.createFramebuffer(),V=x.createFramebuffer(),T=x.createFramebuffer(),P6=new kL(x),U6=new dQ,u6=new KW(x,B6,$6,U6,f6,y6,P6),a6=new PL(S),u=new z9(x),m6=new ZL(x,u),j=new VL(x,u,P6,m6),o=new zL(x,j,u,m6,P6),r=new TL(x,f6,u6),G6=new HL(U6),H6=new lQ(S,a6,B6,f6,m6,G6),L6=new WW(S,U6),k6=new nQ,T6=new tQ(B6),w6=new WL(S,a6,$6,o,F,J),X6=new XW(S,o,f6),_6=new ZW(x,P6,f6,$6),F6=new GL(x,B6,P6),Z6=new IL(x,B6,P6),P6.programs=H6.programs,S.capabilities=f6,S.extensions=B6,S.properties=U6,S.renderLists=k6,S.shadowMap=X6,S.state=$6,S.info=P6}if(B!==C3)P=new wL(B,$.width,$.height,M,X,N);let n6=new e8(S,x);this.xr=n6,this.getContext=function(){return x},this.getContextAttributes=function(){return x.getContextAttributes()},this.forceContextLoss=function(){let h=B6.get("WEBGL_lose_context");if(h)h.loseContext()},this.forceContextRestore=function(){let h=B6.get("WEBGL_lose_context");if(h)h.restoreContext()},this.getPixelRatio=function(){return E6},this.setPixelRatio=function(h){if(h===void 0)return;E6=h,this.setSize(c,f,!1)},this.getSize=function(h){return h.set(c,f)},this.setSize=function(h,K6,z6=!0){if(n6.isPresenting){P7("WebGLRenderer: Can't change size while VR device is presenting.");return}if(c=h,f=K6,$.width=Math.floor(h*E6),$.height=Math.floor(K6*E6),z6===!0)$.style.width=h+"px",$.style.height=K6+"px";if(P!==null)P.setSize($.width,$.height);this.setViewport(0,0,h,K6)},this.getDrawingBufferSize=function(h){return h.set(c*E6,f*E6).floor()},this.setDrawingBufferSize=function(h,K6,z6){c=h,f=K6,E6=z6,$.width=Math.floor(h*z6),$.height=Math.floor(K6*z6),this.setViewport(0,0,h,K6)},this.setEffects=function(h){if(B===C3){z7("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(h){for(let K6=0;K6<h.length;K6++)if(h[K6].isOutputPass===!0){P7("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(h||[])},this.getCurrentViewport=function(h){return h.copy(p)},this.getViewport=function(h){return h.copy(A6)},this.setViewport=function(h,K6,z6,C6){if(h.isVector4)A6.set(h.x,h.y,h.z,h.w);else A6.set(h,K6,z6,C6);$6.viewport(p.copy(A6).multiplyScalar(M6()).round())},this.getScissor=function(h){return h.copy(h6)},this.setScissor=function(h,K6,z6,C6){if(h.isVector4)h6.set(h.x,h.y,h.z,h.w);else h6.set(h,K6,z6,C6);$6.scissor(d.copy(h6).multiplyScalar(M6()).round())},this.getScissorTest=function(){return v6},this.setScissorTest=function(h){$6.setScissorTest(v6=h)},this.setOpaqueSort=function(h){N6=h},this.setTransparentSort=function(h){W6=h},this.getClearColor=function(h){return h.copy(w6.getClearColor())},this.setClearColor=function(){w6.setClearColor(...arguments)},this.getClearAlpha=function(){return w6.getClearAlpha()},this.setClearAlpha=function(){w6.setClearAlpha(...arguments)},this.clear=function(h=!0,K6=!0,z6=!0){let C6=0;if(h){let O6=!1;if(v!==null){let D7=v.texture.format;O6=O.has(D7)}if(O6){let D7=v.texture.type,W7=U.has(D7),$7=w6.getClearColor(),L7=w6.getClearAlpha(),U7=$7.r,j7=$7.g,g7=$7.b;if(W7)E[0]=U7,E[1]=j7,E[2]=g7,E[3]=L7,x.clearBufferuiv(x.COLOR,0,E);else R[0]=U7,R[1]=j7,R[2]=g7,R[3]=L7,x.clearBufferiv(x.COLOR,0,R)}else C6|=x.COLOR_BUFFER_BIT}if(K6)C6|=x.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(z6)C6|=x.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(C6!==0)x.clear(C6)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(h){h.setRenderer(this),A=h},this.dispose=function(){$.removeEventListener("webglcontextlost",c6,!1),$.removeEventListener("webglcontextrestored",Y7,!1),$.removeEventListener("webglcontextcreationerror",E7,!1),w6.dispose(),k6.dispose(),T6.dispose(),u6.dispose(),U6.dispose(),a6.dispose(),o.dispose(),j.dispose(),m6.dispose(),_6.dispose(),H6.dispose(),n6.dispose(),n6.removeEventListener("sessionstart",M7),n6.removeEventListener("sessionend",T7),I7.stop()};function c6(h){h.preventDefault(),p0("WebGLRenderer: Context Lost."),z=!0}function Y7(){p0("WebGLRenderer: Context Restored."),z=!1;let h=P6.autoReset,K6=X6.enabled,z6=X6.autoUpdate,C6=X6.needsUpdate,O6=X6.type;x6(),P6.autoReset=h,X6.enabled=K6,X6.autoUpdate=z6,X6.needsUpdate=C6,X6.type=O6}function E7(h){z7("WebGLRenderer: A WebGL context could not be created. Reason: ",h.statusMessage)}function t(h){let K6=h.target;K6.removeEventListener("dispose",t),o6(K6)}function o6(h){b6(h),U6.remove(h)}function b6(h){let K6=U6.get(h).programs;if(K6!==void 0){if(K6.forEach(function(z6){H6.releaseProgram(z6)}),h.isShaderMaterial)H6.releaseShaderCache(h)}}this.renderBufferDirect=function(h,K6,z6,C6,O6,D7){if(K6===null)K6=R6;let W7=O6.isMesh&&O6.matrixWorld.determinantAffine()<0,$7=x7(h,K6,z6,C6,O6);$6.setMaterial(C6,W7);let L7=z6.index,U7=1;if(C6.wireframe===!0){if(L7=j.getWireframeAttribute(z6),L7===void 0)return;U7=2}let j7=z6.drawRange,g7=z6.attributes.position,e=j7.start*U7,S6=(j7.start+j7.count)*U7;if(D7!==null)e=Math.max(e,D7.start*U7),S6=Math.min(S6,(D7.start+D7.count)*U7);if(L7!==null)e=Math.max(e,0),S6=Math.min(S6,L7.count);else if(g7!==void 0&&g7!==null)e=Math.max(e,0),S6=Math.min(S6,g7.count);let s6=S6-e;if(s6<0||s6===1/0)return;m6.setup(O6,C6,$7,z6,L7);let X7,t6=F6;if(L7!==null)X7=u.get(L7),t6=Z6,t6.setIndex(X7);if(O6.isMesh)if(C6.wireframe===!0)$6.setLineWidth(C6.wireframeLinewidth*M6()),t6.setMode(x.LINES);else t6.setMode(x.TRIANGLES);else if(O6.isLine){let J7=C6.linewidth;if(J7===void 0)J7=1;if($6.setLineWidth(J7*M6()),O6.isLineSegments)t6.setMode(x.LINES);else if(O6.isLineLoop)t6.setMode(x.LINE_LOOP);else t6.setMode(x.LINE_STRIP)}else if(O6.isPoints)t6.setMode(x.POINTS);else if(O6.isSprite)t6.setMode(x.TRIANGLES);if(O6.isBatchedMesh)if(!B6.get("WEBGL_multi_draw")){let{_multiDrawStarts:J7,_multiDrawCounts:N7,_multiDrawCount:h7}=O6,F7=L7?u.get(L7).bytesPerElement:1,o7=U6.get(C6).currentProgram.getUniforms();for(let r7=0;r7<h7;r7++)o7.setValue(x,"_gl_DrawID",r7),t6.render(J7[r7]/F7,N7[r7])}else t6.renderMultiDraw(O6._multiDrawStarts,O6._multiDrawCounts,O6._multiDrawCount);else if(O6.isInstancedMesh)t6.renderInstances(e,s6,O6.count);else if(z6.isInstancedBufferGeometry){let J7=z6._maxInstanceCount!==void 0?z6._maxInstanceCount:1/0,N7=Math.min(z6.instanceCount,J7);t6.renderInstances(e,s6,N7)}else t6.render(e,s6)};function j6(h,K6,z6,C6){if(A!==null&&h.isNodeMaterial)A.setObject(C6,h);if(i===!0)G6.setState(h,z6,!1);if(h.transparent===!0&&h.side===A3&&h.forceSinglePass===!1)h.side=c3,h.needsUpdate=!0,l7(h,K6,C6),h.side=B0,h.needsUpdate=!0,l7(h,K6,C6),h.side=A3;else l7(h,K6,C6)}this.compile=function(h,K6,z6=null){if(z6===null)z6=h;if(A!==null)A.renderStart(h,K6,z6);if(I=T6.get(z6),I.init(K6),G.push(I),z6.traverseVisible(function(O6){if(O6.isLight&&O6.layers.test(K6.layers)){if(I.pushLight(O6),O6.castShadow)I.pushShadow(O6)}}),h!==z6)h.traverseVisible(function(O6){if(O6.isLight&&O6.layers.test(K6.layers)){if(I.pushLight(O6),O6.castShadow)I.pushShadow(O6)}});if(I.setupLights(),A!==null)A.updateLights(I.state.lightsArray);if(Y6=this.localClippingEnabled,i=G6.init(this.clippingPlanes,Y6),i===!0)G6.setGlobalState(this.clippingPlanes,K6);if(A!==null)X6.render(I.state.shadowsArray,z6,K6);let C6=new Set;if(h.traverse(function(O6){if(!(O6.isMesh||O6.isPoints||O6.isLine||O6.isSprite))return;let D7=O6.material;if(D7)if(Array.isArray(D7))for(let W7=0;W7<D7.length;W7++){let $7=D7[W7];j6($7,z6,K6,O6),C6.add($7)}else j6(D7,z6,K6,O6),C6.add(D7)}),I=G.pop(),A!==null)A.renderEnd();return C6},this.compileAsync=function(h,K6,z6=null){let C6=this.compile(h,K6,z6);return new Promise((O6)=>{function D7(){if(C6.forEach(function(W7){let L7=U6.get(W7).currentProgram;if(L7===void 0||L7.isReady())C6.delete(W7)}),C6.size===0){O6(h);return}setTimeout(D7,10)}if(B6.get("KHR_parallel_shader_compile")!==null)D7();else setTimeout(D7,10)})};let d6=null;function r6(h){if(d6)d6(h)}function M7(){I7.stop()}function T7(){I7.start()}let I7=new h8;if(I7.setAnimationLoop(r6),typeof self<"u")I7.setContext(self);this.setAnimationLoop=function(h){d6=h,n6.setAnimationLoop(h),h===null?I7.stop():I7.start()},n6.addEventListener("sessionstart",M7),n6.addEventListener("sessionend",T7),this.render=function(h,K6){if(K6!==void 0&&K6.isCamera!==!0){z7("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(A!==null)A.renderStart(h,K6);let z6=n6.enabled===!0&&n6.isPresenting===!0,C6=P!==null&&(v===null||z6)&&P.begin(S,v);if(h.matrixWorldAutoUpdate===!0)h.updateMatrixWorld();if(K6.parent===null&&K6.matrixWorldAutoUpdate===!0)K6.updateMatrixWorld();if(n6.enabled===!0&&n6.isPresenting===!0&&(P===null||P.isCompositing()===!1)){if(n6.cameraAutoUpdate===!0)n6.updateCamera(K6);K6=n6.getCamera()}if(h.isScene===!0)h.onBeforeRender(S,h,K6,v);if(I=T6.get(h,G.length),I.init(K6),I.state.textureUnits=u6.getTextureUnits(),G.push(I),J6.multiplyMatrices(K6.projectionMatrix,K6.matrixWorldInverse),K6.isArrayCamera)g6.setFromArrayCamera(K6);else V6.setFromProjectionMatrix(J6,RY,K6.reversedDepth);if(Y6=this.localClippingEnabled,i=G6.init(this.clippingPlanes,Y6),C=k6.get(h,_.length),C.init(),_.push(C),this.info.render.frame++,n6.enabled===!0&&n6.isPresenting===!0){let W7=S.xr.getDepthSensingMesh();if(W7!==null)C7(W7,K6,-1/0,S.sortObjects)}if(C7(h,K6,0,S.sortObjects),C.finish(),A!==null)A.updateLights(I.state.lightsArray);if(S.sortObjects===!0)C.sort(N6,W6);if(s=n6.enabled===!1||n6.isPresenting===!1||n6.hasDepthSensing()===!1,s)w6.addToRenderList(C,h);if(this.info.autoReset===!0)this.info.reset();if(i===!0)G6.beginShadows();let O6=I.state.shadowsArray;if(X6.render(O6,h,K6),i===!0)G6.endShadows();if((C6&&P.hasRenderPass())===!1){let{opaque:W7,transmissive:$7}=C;if(I.setupLights(),K6.isArrayCamera){let L7=K6.cameras;if($7.length>0)for(let U7=0,j7=L7.length;U7<j7;U7++){let g7=L7[U7];G7(W7,$7,h,g7)}if(s)w6.render(h);for(let U7=0,j7=L7.length;U7<j7;U7++){let g7=L7[U7];K7(C,h,g7,g7.viewport)}}else{if($7.length>0)G7(W7,$7,h,K6);if(s)w6.render(h);K7(C,h,K6)}}if(v!==null&&k===0)u6.updateMultisampleRenderTarget(v),u6.updateRenderTargetMipmap(v);if(C6)P.end(S);if(h.isScene===!0)h.onAfterRender(S,h,K6);if(m6.resetDefaultState(),l=-1,b=null,G.pop(),G.length>0){if(I=G[G.length-1],u6.setTextureUnits(I.state.textureUnits),i===!0)G6.setGlobalState(S.clippingPlanes,I.state.camera)}else I=null;if(_.pop(),_.length>0)C=_[_.length-1];else C=null;if(A!==null)A.renderEnd()};function C7(h,K6,z6,C6){if(h.visible===!1)return;if(h.layers.test(K6.layers)){if(h.isGroup)z6=h.renderOrder;else if(h.isLOD){if(h.autoUpdate===!0)h.update(K6)}else if(h.isLight){if(I.pushLight(h),h.castShadow)I.pushShadow(h)}else if(h.isSprite){let W7=K6.isArrayCamera?g6:V6;if(!h.frustumCulled||h.intersectsFrustum(W7)){if(C6)q6.setFromMatrixPosition(h.matrixWorld).applyMatrix4(J6);let $7=o.update(h),L7=h.material;if(L7.visible)C.push(h,$7,L7,z6,q6.z,null,K6)}}else if(h.isMesh||h.isLine||h.isPoints){let W7=K6.isArrayCamera?g6:V6;if(!h.frustumCulled||h.intersectsFrustum(W7)){let $7=o.update(h),L7=h.material;if(C6){if(h.boundingSphere!==void 0){if(h.boundingSphere===null)h.computeBoundingSphere();q6.copy(h.boundingSphere.center)}else{if($7.boundingSphere===null)$7.computeBoundingSphere();q6.copy($7.boundingSphere.center)}q6.applyMatrix4(h.matrixWorld).applyMatrix4(J6)}if(Array.isArray(L7)){let U7=$7.groups;for(let j7=0,g7=U7.length;j7<g7;j7++){let e=U7[j7],S6=L7[e.materialIndex];if(S6&&S6.visible)C.push(h,$7,S6,z6,q6.z,e,K6)}}else if(L7.visible)C.push(h,$7,L7,z6,q6.z,null,K6)}}}let D7=h.children;for(let W7=0,$7=D7.length;W7<$7;W7++)C7(D7[W7],K6,z6,C6)}function K7(h,K6,z6,C6){let{opaque:O6,transmissive:D7,transparent:W7}=h;if(I.setupLightsView(z6),i===!0)G6.setGlobalState(S.clippingPlanes,z6);if(C6)$6.viewport(p.copy(C6));if(O6.length>0)q7(O6,K6,z6);if(D7.length>0)q7(D7,K6,z6);if(W7.length>0)q7(W7,K6,z6);$6.buffers.depth.setTest(!0),$6.buffers.depth.setMask(!0),$6.buffers.color.setMask(!0),$6.setPolygonOffset(!1)}function G7(h,K6,z6,C6){if((z6.isScene===!0?z6.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[C6.id]===void 0){let e=B6.has("EXT_color_buffer_half_float")||B6.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[C6.id]=new B3(1,1,{generateMipmaps:!0,type:e?b3:C3,minFilter:n3,samples:Math.max(4,f6.samples),stencilBuffer:N,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:n7.workingColorSpace})}let D7=I.state.transmissionRenderTarget[C6.id],W7=C6.viewport||p;D7.setSize(W7.z*S.transmissionResolutionScale,W7.w*S.transmissionResolutionScale);let $7=S.getRenderTarget(),L7=S.getActiveCubeFace(),U7=S.getActiveMipmapLevel();if(S.setRenderTarget(D7),S.getClearColor(m),a=S.getClearAlpha(),a<1)S.setClearColor(16777215,0.5);if(S.clear(),s)w6.render(z6);let j7=S.toneMapping;S.toneMapping=T5;let g7=C6.viewport;if(C6.viewport!==void 0)C6.viewport=void 0;if(I.setupLightsView(C6),i===!0)G6.setGlobalState(S.clippingPlanes,C6);if(q7(h,z6,C6),u6.updateMultisampleRenderTarget(D7),u6.updateRenderTargetMipmap(D7),B6.has("WEBGL_multisampled_render_to_texture")===!1){let e=!1;for(let S6=0,s6=K6.length;S6<s6;S6++){let X7=K6[S6],{object:t6,geometry:J7,material:N7,group:h7}=X7;if(N7.side===A3&&t6.layers.test(C6.layers)){let F7=N7.side;N7.side=c3,N7.needsUpdate=!0,w7(t6,z6,C6,J7,N7,h7),N7.side=F7,N7.needsUpdate=!0,e=!0}}if(e===!0)u6.updateMultisampleRenderTarget(D7),u6.updateRenderTargetMipmap(D7)}if(S.setRenderTarget($7,L7,U7),S.setClearColor(m,a),g7!==void 0)C6.viewport=g7;S.toneMapping=j7}function q7(h,K6,z6){let C6=K6.isScene===!0?K6.overrideMaterial:null;for(let O6=0,D7=h.length;O6<D7;O6++){let W7=h[O6],{object:$7,geometry:L7,group:U7}=W7,j7=W7.material;if(j7.allowOverride===!0&&C6!==null)j7=C6;if($7.layers.test(z6.layers))w7($7,K6,z6,L7,j7,U7)}}function w7(h,K6,z6,C6,O6,D7){if(A!==null&&O6.isNodeMaterial)A.setObject(h,O6);if(h.onBeforeRender(S,K6,z6,C6,O6,D7),h.modelViewMatrix.multiplyMatrices(z6.matrixWorldInverse,h.matrixWorld),h.normalMatrix.getNormalMatrix(h.modelViewMatrix),O6.onBeforeRender(S,K6,z6,C6,h,D7),O6.transparent===!0&&O6.side===A3&&O6.forceSinglePass===!1)O6.side=c3,O6.needsUpdate=!0,S.renderBufferDirect(z6,K6,C6,O6,h,D7),O6.side=B0,O6.needsUpdate=!0,S.renderBufferDirect(z6,K6,C6,O6,h,D7),O6.side=A3;else S.renderBufferDirect(z6,K6,C6,O6,h,D7);h.onAfterRender(S,K6,z6,C6,O6,D7)}function p7(h){let K6=0;for(let z6 of h)if(z6.texture!==null)K6++;return K6}function l7(h,K6,z6){if(K6.isScene!==!0)K6=R6;let C6=U6.get(h),O6=I.state.lights,D7=I.state.shadowsArray,W7=O6.state.version,$7=H6.getParameters(h,O6.state,D7,K6,z6,I.state.lightProbeGridArray),L7=H6.getProgramCacheKey($7),U7=C6.programs;C6.environment=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?K6.environment:null,C6.fog=K6.fog;let j7=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap;if(C6.envMap=a6.get(h.envMap||C6.environment,j7),C6.envMapRotation=C6.environment!==null&&h.envMap===null?K6.environmentRotation:h.envMapRotation,U7===void 0)h.addEventListener("dispose",t),U7=new Map,C6.programs=U7,C6.programVariants=new Map;let g7=U7.get(L7);if(g7!==void 0){if(C6.currentProgram===g7&&C6.lightsStateVersion===W7)return i7(h,$7),g7}else{if($7.uniforms=H6.getUniforms(h),A!==null&&h.isNodeMaterial)A.build(h,z6,$7);h.onBeforeCompile($7,S),g7=H6.acquireProgram($7,L7),U7.set(L7,g7),C6.uniforms=$7.uniforms}let e=C6.uniforms;if(!h.isShaderMaterial&&!h.isRawShaderMaterial||h.clipping===!0)e.clippingPlanes=G6.uniform;if(i7(h,$7),C6.needsLights=Z3(h),C6.lightsStateVersion=W7,C6.needsLights)e.ambientLightColor.value=O6.state.ambient,e.lightProbe.value=O6.state.probe,e.sunLights.value=O6.state.sun,e.sunLightShadows.value=O6.state.sunShadow,e.directionalLights.value=O6.state.directional,e.directionalLightShadows.value=O6.state.directionalShadow,e.spotLights.value=O6.state.spot,e.spotLightShadows.value=O6.state.spotShadow,e.rectAreaLights.value=O6.state.rectArea,e.ltc_1.value=O6.state.rectAreaLTC1,e.ltc_2.value=O6.state.rectAreaLTC2,e.pointLights.value=O6.state.point,e.pointLightShadows.value=O6.state.pointShadow,e.hemisphereLights.value=O6.state.hemi,e.sunShadowMatrix.value=O6.state.sunShadowMatrix,e.sunShadowCascade.value=O6.state.sunShadowCascade,e.directionalShadowMatrix.value=O6.state.directionalShadowMatrix,e.spotLightMatrix.value=O6.state.spotLightMatrix,e.spotLightMap.value=O6.state.spotLightMap,e.pointShadowMatrix.value=O6.state.pointShadowMatrix;return C6.numLightProbeGrids=p7(I.state.lightProbeGridArray),C6.currentProgram=g7,C6.uniformsList=null,g7}function i6(h,K6,z6,C6,O6){let D7=U6.get(h),W7=D7.currentProgram.id+","+C6+","+O6,$7=D7.programVariants.get(W7);if($7===void 0)$7=l7(h,K6,z6),D7.programVariants.set(W7,$7);else D7.currentProgram=$7,D7.uniformsList=null,D7.outputColorSpace=C6,D7.toneMapping=O6;return $7}function B7(h){if(h.uniformsList===null){let K6=h.currentProgram.getUniforms();h.uniformsList=MD.seqWithValue(K6.seq,h.uniforms)}return h.uniformsList}function i7(h,K6){let z6=U6.get(h);z6.outputColorSpace=K6.outputColorSpace,z6.batching=K6.batching,z6.batchingColor=K6.batchingColor,z6.instancing=K6.instancing,z6.instancingColor=K6.instancingColor,z6.instancingMorph=K6.instancingMorph,z6.skinning=K6.skinning,z6.morphTargets=K6.morphTargets,z6.morphNormals=K6.morphNormals,z6.morphColors=K6.morphColors,z6.morphTargetsCount=K6.morphTargetsCount,z6.numClippingPlanes=K6.numClippingPlanes,z6.numIntersection=K6.numClipIntersection,z6.vertexAlphas=K6.vertexAlphas,z6.vertexTangents=K6.vertexTangents,z6.toneMapping=K6.toneMapping}function x7(h,K6,z6,C6,O6){if(K6.isScene!==!0)K6=R6;u6.resetTextureUnits();let D7=K6.fog,W7=C6.isMeshStandardMaterial||C6.isMeshLambertMaterial||C6.isMeshPhongMaterial?K6.environment:null,$7=v===null?S.outputColorSpace:v.isXRRenderTarget===!0?v.texture.colorSpace:n7.workingColorSpace,L7=C6.isMeshStandardMaterial||C6.isMeshLambertMaterial&&!C6.envMap||C6.isMeshPhongMaterial&&!C6.envMap,U7=a6.get(C6.envMap||W7,L7),j7=C6.vertexColors===!0&&!!z6.attributes.color&&z6.attributes.color.itemSize===4,g7=!!z6.attributes.tangent&&(!!C6.normalMap||C6.anisotropy>0),e=!!z6.morphAttributes.position,S6=!!z6.morphAttributes.normal,s6=!!z6.morphAttributes.color,X7=T5;if(C6.toneMapped){if(v===null||v.isXRRenderTarget===!0)X7=S.toneMapping}let t6=z6.morphAttributes.position||z6.morphAttributes.normal||z6.morphAttributes.color,J7=t6!==void 0?t6.length:0,N7=U6.get(C6),h7=I.state.lights;if(i===!0){if(Y6===!0||h!==b){let G3=h===b&&C6.id===l;G6.setState(C6,h,G3)}}let F7=!1,o7=!1;if(C6.version===N7.__version){if(N7.needsLights&&N7.lightsStateVersion!==h7.state.version)F7=!0;else if(O6.isBatchedMesh&&N7.batching===!1)F7=!0;else if(!O6.isBatchedMesh&&N7.batching===!0)F7=!0;else if(O6.isBatchedMesh&&N7.batchingColor===!0&&O6._colorsTexture===null)F7=!0;else if(O6.isBatchedMesh&&N7.batchingColor===!1&&O6._colorsTexture!==null)F7=!0;else if(O6.isInstancedMesh&&N7.instancing===!1)F7=!0;else if(!O6.isInstancedMesh&&N7.instancing===!0)F7=!0;else if(O6.isSkinnedMesh&&N7.skinning===!1)F7=!0;else if(!O6.isSkinnedMesh&&N7.skinning===!0)F7=!0;else if(O6.isInstancedMesh&&N7.instancingColor===!0&&O6.instanceColor===null)F7=!0;else if(O6.isInstancedMesh&&N7.instancingColor===!1&&O6.instanceColor!==null)F7=!0;else if(O6.isInstancedMesh&&N7.instancingMorph===!0&&O6.morphTexture===null)F7=!0;else if(O6.isInstancedMesh&&N7.instancingMorph===!1&&O6.morphTexture!==null)F7=!0;else if(N7.envMap!==U7)F7=!0;else if(C6.fog===!0&&N7.fog!==D7)F7=!0;else if(N7.numClippingPlanes!==void 0&&(N7.numClippingPlanes!==G6.numPlanes||N7.numIntersection!==G6.numIntersection))F7=!0;else if(N7.vertexAlphas!==j7)F7=!0;else if(N7.vertexTangents!==g7)F7=!0;else if(N7.morphTargets!==e)F7=!0;else if(N7.morphNormals!==S6)F7=!0;else if(N7.morphColors!==s6)F7=!0;else if(N7.morphTargetsCount!==J7)F7=!0;else if(N7.numLightProbeGrids!==p7(I.state.lightProbeGridArray))F7=!0;else if(N7.outputColorSpace!==$7||N7.toneMapping!==X7)o7=!0}else F7=!0,N7.__version=C6.version;let r7=N7.currentProgram;if(F7===!0||o7===!0){if(r7=o7===!0?i6(C6,K6,O6,$7,X7):l7(C6,K6,O6),A&&C6.isNodeMaterial)A.onUpdateProgram(C6,r7,N7)}let D5=!1,v7=!1,t7=!1,R7=r7.getUniforms(),J3=N7.uniforms;if($6.useProgram(r7.program))D5=!0,v7=!0,t7=!0;if(C6.id!==l)l=C6.id,v7=!0;if(D5||b!==h){if($6.buffers.depth.getReversed()&&h.reversedDepth!==!0)h._reversedDepth=!0,h.updateProjectionMatrix();R7.setValue(x,"projectionMatrix",h.projectionMatrix),R7.setValue(x,"viewMatrix",h.matrixWorldInverse);let S3=R7.map.cameraPosition;if(S3!==void 0)S3.setValue(x,D6.setFromMatrixPosition(h.matrixWorld));if(f6.logarithmicDepthBuffer)R7.setValue(x,"logDepthBufFC",2/(Math.log(h.far+1)/Math.LN2));if(C6.isMeshPhongMaterial||C6.isMeshToonMaterial||C6.isMeshLambertMaterial||C6.isMeshBasicMaterial||C6.isMeshStandardMaterial||C6.isShaderMaterial)R7.setValue(x,"isOrthographic",h.isOrthographicCamera===!0);if(b!==h)b=h,v7=!0,t7=!0}if(N7.needsLights){if(h7.state.sunShadowMap.length>0)R7.setValue(x,"sunShadowMap",h7.state.sunShadowMap,u6);if(h7.state.directionalShadowMap.length>0)R7.setValue(x,"directionalShadowMap",h7.state.directionalShadowMap,u6);if(h7.state.spotShadowMap.length>0)R7.setValue(x,"spotShadowMap",h7.state.spotShadowMap,u6);if(h7.state.pointShadowMap.length>0)R7.setValue(x,"pointShadowMap",h7.state.pointShadowMap,u6)}if(O6.isSkinnedMesh){R7.setOptional(x,O6,"bindMatrix"),R7.setOptional(x,O6,"bindMatrixInverse");let G3=O6.skeleton;if(G3){if(G3.boneTexture===null)G3.computeBoneTexture();R7.setValue(x,"boneTexture",G3.boneTexture,u6)}}if(O6.isBatchedMesh){if(R7.setOptional(x,O6,"batchingTexture"),R7.setValue(x,"batchingTexture",O6._matricesTexture,u6),R7.setOptional(x,O6,"batchingIdTexture"),R7.setValue(x,"batchingIdTexture",O6._indirectTexture,u6),R7.setOptional(x,O6,"batchingColorTexture"),O6._colorsTexture!==null)R7.setValue(x,"batchingColorTexture",O6._colorsTexture,u6)}let U5=z6.morphAttributes;if(U5.position!==void 0||U5.normal!==void 0||U5.color!==void 0)r.update(O6,z6,r7);if(v7||N7.receiveShadow!==O6.receiveShadow)N7.receiveShadow=O6.receiveShadow,R7.setValue(x,"receiveShadow",O6.receiveShadow);if((C6.isMeshStandardMaterial||C6.isMeshLambertMaterial||C6.isMeshPhongMaterial)&&C6.envMap===null&&K6.environment!==null)J3.envMapIntensity.value=K6.environmentIntensity;if(J3.dfgLUT!==void 0)J3.dfgLUT.value=EW();if(v7){if(R7.setValue(x,"toneMappingExposure",S.toneMappingExposure),N7.needsLights)D3(J3,t7);if(D7&&C6.fog===!0)L6.refreshFogUniforms(J3,D7);if(L6.refreshMaterialUniforms(J3,C6,E6,f,I.state.transmissionRenderTarget[h.id]),N7.needsLights&&N7.numLightProbeGrids>0){let G3=q,S3=0;for(let f5 of I.state.lightProbeGridArray){if(f5.texture===null)continue;G3.textures[S3]=f5.texture,G3.min[S3]=f5.boundingBox.min,G3.max[S3]=f5.boundingBox.max,G3.resolution[S3]=f5.resolution,S3++}for(let f5 in G3)G3[f5].length=S3;J3.probesSH.value=G3.textures,J3.probesMin.value=G3.min,J3.probesMax.value=G3.max,J3.probesResolution.value=G3.resolution}MD.upload(x,B7(N7),J3,u6)}if(C6.isShaderMaterial&&C6.uniformsNeedUpdate===!0)MD.upload(x,B7(N7),J3,u6),C6.uniformsNeedUpdate=!1;if(C6.isSpriteMaterial)R7.setValue(x,"center",O6.center);if(R7.setValue(x,"modelViewMatrix",O6.modelViewMatrix),R7.setValue(x,"normalMatrix",O6.normalMatrix),R7.setValue(x,"modelMatrix",O6.matrixWorld),C6.uniformsGroups!==void 0){let G3=C6.uniformsGroups;for(let S3=0,f5=G3.length;S3<f5;S3++){let jX=G3[S3];_6.update(jX,r7),_6.bind(jX,r7)}}return r7}function D3(h,K6){h.ambientLightColor.needsUpdate=K6,h.lightProbe.needsUpdate=K6,h.sunLights.needsUpdate=K6,h.sunLightShadows.needsUpdate=K6,h.directionalLights.needsUpdate=K6,h.directionalLightShadows.needsUpdate=K6,h.pointLights.needsUpdate=K6,h.pointLightShadows.needsUpdate=K6,h.spotLights.needsUpdate=K6,h.spotLightShadows.needsUpdate=K6,h.rectAreaLights.needsUpdate=K6,h.hemisphereLights.needsUpdate=K6}function Z3(h){return h.isMeshLambertMaterial||h.isMeshToonMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isShadowMaterial||h.isShaderMaterial&&h.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return v},this.setRenderTargetTextures=function(h,K6,z6){let C6=U6.get(h);if(C6.__autoAllocateDepthBuffer=h.resolveDepthBuffer===!1,C6.__autoAllocateDepthBuffer===!1)C6.__useRenderToTexture=!1;U6.get(h.texture).__webglTexture=K6,U6.get(h.depthTexture).__webglTexture=C6.__autoAllocateDepthBuffer?void 0:z6,C6.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(h,K6){let z6=U6.get(h);z6.__webglFramebuffer=K6,z6.__useDefaultFramebuffer=K6===void 0},this.setRenderTarget=function(h,K6=0,z6=0){v=h,y=K6,k=z6;let C6=null,O6=!1,D7=!1;if(h){let $7=U6.get(h);if($7.__useDefaultFramebuffer!==void 0){$6.bindFramebuffer(x.FRAMEBUFFER,$7.__webglFramebuffer),p.copy(h.viewport),d.copy(h.scissor),g=h.scissorTest,$6.viewport(p),$6.scissor(d),$6.setScissorTest(g),l=-1;return}else if($7.__webglFramebuffer===void 0)u6.setupRenderTarget(h);else if($7.__hasExternalTextures)u6.rebindTextures(h,U6.get(h.texture).__webglTexture,U6.get(h.depthTexture).__webglTexture);else if(h.depthBuffer){let j7=h.depthTexture;if($7.__boundDepthTexture!==j7){if(j7!==null&&U6.has(j7)&&(h.width!==j7.image.width||h.height!==j7.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");u6.setupDepthRenderbuffer(h)}}let L7=h.texture;if(L7.isData3DTexture||L7.isDataArrayTexture||L7.isCompressedArrayTexture)D7=!0;let U7=U6.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget){if(Array.isArray(U7[K6]))C6=U7[K6][z6];else C6=U7[K6];O6=!0}else if(h.samples>0&&u6.useMultisampledRTT(h)===!1)C6=U6.get(h).__webglMultisampledFramebuffer;else if(Array.isArray(U7))C6=U7[z6];else C6=U7;p.copy(h.viewport),d.copy(h.scissor),g=h.scissorTest}else p.copy(A6).multiplyScalar(E6).floor(),d.copy(h6).multiplyScalar(E6).floor(),g=v6;if(z6!==0)C6=w;if($6.bindFramebuffer(x.FRAMEBUFFER,C6))$6.drawBuffers(h,C6);if($6.viewport(p),$6.scissor(d),$6.setScissorTest(g),O6){let $7=U6.get(h.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_CUBE_MAP_POSITIVE_X+K6,$7.__webglTexture,z6)}else if(D7){let $7=K6;for(let L7=0;L7<h.textures.length;L7++){let U7=U6.get(h.textures[L7]);x.framebufferTextureLayer(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0+L7,U7.__webglTexture,z6,$7)}}else if(h!==null&&z6!==0){let $7=U6.get(h.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,$7.__webglTexture,z6)}l=-1};function p3(h){let K6=U6.get(h);if(K6.__readFormat!==h.format||K6.__readType!==h.type)K6.__readFormat=h.format,K6.__readType=h.type,K6.__formatReadable=f6.textureFormatReadable(h.format),K6.__typeReadable=f6.textureTypeReadable(h.type);return K6}if(this.readRenderTargetPixels=function(h,K6,z6,C6,O6,D7,W7,$7=0){if(!(h&&h.isWebGLRenderTarget)){z7("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let L7=U6.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&W7!==void 0){if(L7=L7[W7],Array.isArray(L7))L7=L7[0]}if(L7){$6.bindFramebuffer(x.FRAMEBUFFER,L7);try{let U7=h.textures[$7],j7=U7.format,g7=U7.type;if(h.textures.length>1)x.readBuffer(x.COLOR_ATTACHMENT0+$7);let e=p3(U7);if(e.__formatReadable===!1){z7("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(e.__typeReadable===!1){z7("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(K6>=0&&K6<=h.width-C6&&(z6>=0&&z6<=h.height-O6))x.readPixels(K6,z6,C6,O6,y6.convert(j7),y6.convert(g7),D7)}finally{let U7=v!==null?U6.get(v).__webglFramebuffer:null;$6.bindFramebuffer(x.FRAMEBUFFER,U7)}}},this.readRenderTargetPixelsAsync=async function(h,K6,z6,C6,O6,D7,W7,$7=0){if(!(h&&h.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let L7=U6.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&W7!==void 0){if(L7=L7[W7],Array.isArray(L7))L7=L7[0]}if(L7)if(K6>=0&&K6<=h.width-C6&&(z6>=0&&z6<=h.height-O6)){$6.bindFramebuffer(x.FRAMEBUFFER,L7);let U7=h.textures[$7],j7=U7.format,g7=U7.type;if(h.textures.length>1)x.readBuffer(x.COLOR_ATTACHMENT0+$7);let e=p3(U7);if(e.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(e.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let S6=x.createBuffer();x.bindBuffer(x.PIXEL_PACK_BUFFER,S6),x.bufferData(x.PIXEL_PACK_BUFFER,D7.byteLength,x.STREAM_READ),x.readPixels(K6,z6,C6,O6,y6.convert(j7),y6.convert(g7),0),x.bindBuffer(x.PIXEL_PACK_BUFFER,null);let s6=v!==null?U6.get(v).__webglFramebuffer:null;$6.bindFramebuffer(x.FRAMEBUFFER,s6);let X7=x.fenceSync(x.SYNC_GPU_COMMANDS_COMPLETE,0);return x.flush(),await N8(x,X7,4),x.bindBuffer(x.PIXEL_PACK_BUFFER,S6),x.getBufferSubData(x.PIXEL_PACK_BUFFER,0,D7),x.bindBuffer(x.PIXEL_PACK_BUFFER,null),x.deleteBuffer(S6),x.deleteSync(X7),D7}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(h,K6=null,z6=0){let C6=Math.pow(2,-z6),O6=Math.floor(h.image.width*C6),D7=Math.floor(h.image.height*C6),W7=K6!==null?K6.x:0,$7=K6!==null?K6.y:0;u6.setTexture2D(h,0),x.copyTexSubImage2D(x.TEXTURE_2D,z6,0,0,W7,$7,O6,D7),$6.unbindTexture()},this.copyTextureToTexture=function(h,K6,z6=null,C6=null,O6=0,D7=0){let W7,$7,L7,U7,j7,g7,e,S6,s6,X7=h.isCompressedTexture?h.mipmaps[D7]:h.image;if(z6!==null)W7=z6.max.x-z6.min.x,$7=z6.max.y-z6.min.y,L7=z6.isBox3?z6.max.z-z6.min.z:1,U7=z6.min.x,j7=z6.min.y,g7=z6.isBox3?z6.min.z:0;else{let R7=Math.pow(2,-O6);if(W7=Math.floor(X7.width*R7),$7=Math.floor(X7.height*R7),h.isDataArrayTexture)L7=X7.depth;else if(h.isData3DTexture)L7=Math.floor(X7.depth*R7);else L7=1;U7=0,j7=0,g7=0}if(C6!==null)e=C6.x,S6=C6.y,s6=C6.z;else e=0,S6=0,s6=0;let t6=y6.convert(K6.format),J7=y6.convert(K6.type),N7;if(K6.isData3DTexture)u6.setTexture3D(K6,0),N7=x.TEXTURE_3D;else if(K6.isDataArrayTexture||K6.isCompressedArrayTexture)u6.setTexture2DArray(K6,0),N7=x.TEXTURE_2D_ARRAY;else u6.setTexture2D(K6,0),N7=x.TEXTURE_2D;$6.activeTexture(x.TEXTURE0),$6.pixelStorei(x.UNPACK_FLIP_Y_WEBGL,K6.flipY),$6.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K6.premultiplyAlpha),$6.pixelStorei(x.UNPACK_ALIGNMENT,K6.unpackAlignment);let h7=$6.getParameter(x.UNPACK_ROW_LENGTH),F7=$6.getParameter(x.UNPACK_IMAGE_HEIGHT),o7=$6.getParameter(x.UNPACK_SKIP_PIXELS),r7=$6.getParameter(x.UNPACK_SKIP_ROWS),D5=$6.getParameter(x.UNPACK_SKIP_IMAGES);$6.pixelStorei(x.UNPACK_ROW_LENGTH,X7.width),$6.pixelStorei(x.UNPACK_IMAGE_HEIGHT,X7.height),$6.pixelStorei(x.UNPACK_SKIP_PIXELS,U7),$6.pixelStorei(x.UNPACK_SKIP_ROWS,j7),$6.pixelStorei(x.UNPACK_SKIP_IMAGES,g7);let v7=h.isDataArrayTexture||h.isData3DTexture,t7=K6.isDataArrayTexture||K6.isData3DTexture;if(h.isDepthTexture){let R7=U6.get(h),J3=U6.get(K6),U5=U6.get(R7.__renderTarget),G3=U6.get(J3.__renderTarget);$6.bindFramebuffer(x.READ_FRAMEBUFFER,U5.__webglFramebuffer),$6.bindFramebuffer(x.DRAW_FRAMEBUFFER,G3.__webglFramebuffer);for(let S3=0;S3<L7;S3++){if(v7)x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,U6.get(h).__webglTexture,O6,g7+S3),x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,U6.get(K6).__webglTexture,D7,s6+S3);x.blitFramebuffer(U7,j7,U7+W7,j7+$7,e,S6,e+W7,S6+$7,x.DEPTH_BUFFER_BIT,x.NEAREST)}$6.bindFramebuffer(x.READ_FRAMEBUFFER,null),$6.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if(O6!==0||h.isRenderTargetTexture||U6.has(h)){let R7=U6.get(h),J3=U6.get(K6);$6.bindFramebuffer(x.READ_FRAMEBUFFER,V),$6.bindFramebuffer(x.DRAW_FRAMEBUFFER,T);for(let U5=0;U5<L7;U5++){if(v7)x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,R7.__webglTexture,O6,g7+U5);else x.framebufferTexture2D(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,R7.__webglTexture,O6);if(t7)x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,J3.__webglTexture,D7,s6+U5);else x.framebufferTexture2D(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,J3.__webglTexture,D7);if(O6!==0)x.blitFramebuffer(U7,j7,U7+W7,j7+$7,e,S6,e+W7,S6+$7,x.COLOR_BUFFER_BIT,x.NEAREST);else if(t7)x.copyTexSubImage3D(N7,D7,e,S6,s6+U5,U7,j7,W7,$7);else x.copyTexSubImage2D(N7,D7,e,S6,U7,j7,W7,$7)}$6.bindFramebuffer(x.READ_FRAMEBUFFER,null),$6.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if(t7)if(h.isDataTexture||h.isData3DTexture)x.texSubImage3D(N7,D7,e,S6,s6,W7,$7,L7,t6,J7,X7.data);else if(K6.isCompressedArrayTexture)x.compressedTexSubImage3D(N7,D7,e,S6,s6,W7,$7,L7,t6,X7.data);else x.texSubImage3D(N7,D7,e,S6,s6,W7,$7,L7,t6,J7,X7);else if(h.isDataTexture)x.texSubImage2D(x.TEXTURE_2D,D7,e,S6,W7,$7,t6,J7,X7.data);else if(h.isCompressedTexture)x.compressedTexSubImage2D(x.TEXTURE_2D,D7,e,S6,X7.width,X7.height,t6,X7.data);else x.texSubImage2D(x.TEXTURE_2D,D7,e,S6,W7,$7,t6,J7,X7);if($6.pixelStorei(x.UNPACK_ROW_LENGTH,h7),$6.pixelStorei(x.UNPACK_IMAGE_HEIGHT,F7),$6.pixelStorei(x.UNPACK_SKIP_PIXELS,o7),$6.pixelStorei(x.UNPACK_SKIP_ROWS,r7),$6.pixelStorei(x.UNPACK_SKIP_IMAGES,D5),D7===0&&K6.generateMipmaps===!0&&K6.mipmapsAutoUpdate===!0)x.generateMipmap(N7);$6.unbindTexture()},this.initRenderTarget=function(h){if(U6.get(h).__webglFramebuffer===void 0)u6.setupRenderTarget(h)},this.initTexture=function(h){if(h.isCubeTexture)u6.setTextureCube(h,0);else if(h.isData3DTexture)u6.setTexture3D(h,0);else if(h.isDataArrayTexture||h.isCompressedArrayTexture)u6.setTexture2DArray(h,0);else u6.setTexture2D(h,0);$6.unbindTexture()},this.resetState=function(){y=0,k=0,v=null,$6.reset(),m6.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return RY}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(D){this._outputColorSpace=D;let $=this.getContext();$.drawingBufferColorSpace=n7._getDrawingBufferColorSpace(D),$.unpackColorSpace=n7._getUnpackColorSpace()}}var h3={sim:{hz:60,maxSteps:8},world:{sunAzimuthDeg:24,sunElevationDeg:9,defaultSpot:"goldenHour"},camera:{fov:55,near:0.1,far:2000},render:{exposure:1,toneMapping:"aces"},debug:{warmupFrames:30}},oY={low:{tier:"low",dprCap:1.25,antialias:!1,shadows:!0,shadowMapSize:1024,waterGrid:128,maxParticles:600,post:!1,bloom:!1},medium:{tier:"medium",dprCap:1.5,antialias:!1,shadows:!0,shadowMapSize:1024,waterGrid:192,maxParticles:1500,post:!0,bloom:!0},high:{tier:"high",dprCap:2,antialias:!0,shadows:!0,shadowMapSize:2048,waterGrid:256,maxParticles:3000,post:!0,bloom:!0}};function $1(){if(typeof navigator>"u")return"high";let D=navigator.userAgent,$=navigator.maxTouchPoints>0,Y=/iPhone|iPod/.test(D),X=/iPad/.test(D)||/Macintosh/.test(D)&&navigator.maxTouchPoints>1;if(Y)return(typeof screen<"u"?Math.max(screen.width,screen.height):844)<800?"low":"medium";if(X)return"medium";if($||/Android|Mobile/i.test(D)){let N=navigator.deviceMemory,K=navigator.hardwareConcurrency||4;return N!==void 0&&N<4||K<=4?"low":"medium"}return"high"}function i5(){let D=h3.world.sunAzimuthDeg*Math.PI/180,$=h3.world.sunElevationDeg*Math.PI/180;return{x:Math.sin(D)*Math.cos($),y:Math.sin($),z:Math.cos(D)*Math.cos($)}}function Q3(D){let $=D>>>0||2654435769;return()=>{$=$+1831565813>>>0;let Y=$;return Y=Math.imul(Y^Y>>>15,Y|1),Y^=Y+Math.imul(Y^Y>>>7,Y|61),((Y^Y>>>14)>>>0)/4294967296}}var I6=(D,$,Y)=>D<$?$:D>Y?Y:D,b7=(D,$,Y)=>D+($-D)*Y,p6=(D,$,Y)=>{let X=I6((Y-D)/($-D),0,1);return X*X*(3-2*X)},HW=(D=0,$=0)=>({x:D,y:$}),j3=(D=0,$=0,Y=0)=>({x:D,y:$,z:Y}),LD=()=>({x:0,y:0,z:0,w:1});function QD(D,$=LD()){return $.x=0,$.y=Math.sin(D/2),$.z=0,$.w=Math.cos(D/2),$}function U2(D,$,Y,X=LD()){let N=Math.cos(D/2),K=Math.sin(D/2),M=Math.cos($/2),J=Math.sin($/2),L=Math.cos(Y/2),Q=Math.sin(Y/2);return X.w=N*M*L+K*J*Q,X.x=N*J*L+K*M*Q,X.y=K*M*L-N*J*Q,X.z=N*M*Q-K*J*L,X}function Y1(D,$,Y,X){return X.x=D.x+($.x-D.x)*Y,X.y=D.y+($.y-D.y)*Y,X.z=D.z+($.z-D.z)*Y,X}function X1(D,$,Y,X){let K=D.x*$.x+D.y*$.y+D.z*$.z+D.w*$.w<0?-1:1;X.x=D.x+($.x*K-D.x)*Y,X.y=D.y+($.y*K-D.y)*Y,X.z=D.z+($.z*K-D.z)*Y,X.w=D.w+($.w*K-D.w)*Y;let M=Math.hypot(X.x,X.y,X.z,X.w)||1;return X.x/=M,X.y/=M,X.z/=M,X.w/=M,X}function u2(){return{count:0,front:null,back:null,center:HW(0.5,0.6),spread:0,angle:0}}function sY(D,$="state"){if(typeof D==="number")return Number.isFinite(D)?null:$;if(D&&typeof D==="object")for(let[Y,X]of Object.entries(D)){let N=sY(X,`${$}.${Y}`);if(N)return N}return null}function N1(D,$,Y,X){X.t=D.t+($.t-D.t)*Y,X.tick=$.tick,X.run=$.run,X.score=$.score,X.input=$.input,X.events=$.events;let N=X.board.pos,K=X.board.quat,M=X.rider.pos,J=X.rider.quat;return Object.assign(X.board,$.board),Object.assign(X.rider,$.rider),X.board.pos=Y1(D.board.pos,$.board.pos,Y,N),X.board.quat=X1(D.board.quat,$.board.quat,Y,K),X.rider.pos=Y1(D.rider.pos,$.rider.pos,Y,M),X.rider.quat=X1(D.rider.quat,$.rider.quat,Y,J),X}var UW=["menu","runup","throw","mount","skim","wave","air","wipeout","summary"],CW=["low","medium","high"],BW={runup:2,throw:6,mount:7,skim:9,wave:14,air:16,summary:24};function K1(D){let $=new URLSearchParams(D),Y=(L)=>$.get(L)==="1"||$.get(L)==="true",X=(L,Q)=>{let H=$.get(L);if(H===null||H==="")return Q;let Z=Number(H);return Number.isFinite(Z)?Z:Q},N=$.get("phase"),K=N&&UW.includes(N)?N:null,M=$.get("q"),J=M&&CW.includes(M)?M:null;return{phase:K,t:X("t",K?BW[K]??0:0),seed:Math.floor(X("seed",1)),autopilot:Y("autopilot")||Y("replaydemo"),freeze:Y("freeze"),quality:J,stats:Y("stats"),timescale:Math.max(0.05,X("timescale",1)),warmup:Math.max(0,Math.floor(X("warmup",h3.debug.warmupFrames))),nohud:Y("nohud"),adapt:$.get("adapt")==="1"||$.get("adapt")!=="0"&&!Y("freeze")&&!Y("autopilot")&&!Y("manual")&&!$.get("dpr"),dpr:$.get("dpr")?Math.max(0.5,Math.min(4,X("dpr",1))):null,manual:Y("manual"),replaydemo:Y("replaydemo"),replayName:$.get("name")??void 0}}function FW(D){window.addEventListener("error",($)=>D.push(String($.error?.stack??$.message))),window.addEventListener("unhandledrejection",($)=>D.push(`unhandledrejection: ${String($.reason?.stack??$.reason)}`))}function M1(D,$){let Y=[];FW(Y);let X={ready:!1,frame:0,get state(){return $.getState()},options:D,fps:0,errors:Y,setPhase:(N,K)=>$.setPhase(N,K),setPaused:(N)=>$.setPaused(N),renderStats:()=>$.renderStats(),nanPath:()=>sY($.getState()),phaseLog:[],advance:(N)=>$.advance?$.advance(N):Promise.resolve(),eventCounts:{}};return window.__skim=X,X}function J1(){let D=new Float32Array(240),$=new Float32Array(240),Y=new Float32Array(240),X=0,N=0,K=(J,L,Q)=>{let H=Math.min(Q,N);if(H===0)return 0;for(let W=0;W<H;W++)Y[W]=J[(X-1-W+240)%240];let Z=Y.subarray(0,H);return Z.sort(),Z[Math.min(H-1,Math.max(0,Math.round(L*(H-1))))]},M=(J,L)=>{let Q=Math.min(L,N);if(Q===0)return 0;let H=0;for(let Z=0;Z<Q;Z++)H+=J[(X-1-Z+240)%240];return H/Q};return{push(J,L){D[X]=J,$[X]=L,X=(X+1)%240,N=Math.min(N+1,240)},reset(){N=0},interval:(J,L=240)=>K(D,J,L),meanInterval:(J=240)=>M(D,J),cpu:(J,L=240)=>K($,J,L),meanCpu:(J=240)=>M($,J),count:()=>N}}var OW=20,RW=17.6,V4=[2,1.75,1.5,1.33,1.25,1.1,1];function L1(D,$){let Y=new Float32Array(60),X=0,N=0,K=D.maxDpr(),M=K,J=90,L=0,Q=0,H=300,Z=0,W=M,F=null,B=0,O=!1,U=0,E=1200,R="ok",q=()=>K>=1.5?1.25:Math.min(K,1),C=(S,z)=>{let A=S;for(let w=0;w<z;w++){let V=q();for(let T of V4)if(T<A-0.01){V=Math.max(T,q());break}A=V}return A},I=(S)=>{for(let z=V4.length-1;z>=0;z--)if(V4[z]>S+0.01)return Math.min(V4[z],K);return K},_=()=>{N=0,X=0,L=0,Q=0},G=(S)=>{M=S,D.setDpr(S),_(),J=45},P=()=>{let S=0;for(let z=0;z<N;z++)S+=Y[z];return N?S/N:0};return{enabled:$.enabled,frame(S){if(!$.enabled)return;if(S>250||S<=0)return;let z=D.maxDpr();if(Math.abs(z-K)>0.01)K=z,F=null,G(K);if(J>0){J--;return}if(Y[X]=S,X=(X+1)%Y.length,N=Math.min(N+1,Y.length),N<Y.length)return;if(U>0){U--,R="hold (not fill-bound)";return}let A=P();if(A>OW){if(Q=0,L++,Z>0){Z=0,H=Math.min(H*2,3600),G(W),R="probe undone";return}if(L<30)return;if(F===null)F=M,B=A,O=!1;else if(A<B*0.93)O=!0;if(M>q()+0.01){G(C(M,A>30?2:1)),R="dpr ↓";return}if(!O){G(F),F=null,U=E,E=Math.min(E*2,14400),R="hold (not fill-bound)";return}if(L>=90&&!$.tierPinned&&D.tier()!=="low")D.setTier(D.tier()==="high"?"medium":"low"),K=D.maxDpr(),F=null,G(K),J=120,R="tier ↓";return}if(L=0,F=null,Z>0)Z--;if(A<RW){if(Q++,Q>=H&&M<K-0.01){W=M,Z=180,G(I(M)),R="probe ↑";return}if(Z===0)R="ok"}else Q=0},reset(){_(),J=Math.max(J,60),F=null},dpr:()=>M,status:()=>$.enabled?R:"off"}}function Q1(){let D=document.createElement("div");D.id="skim-stats",D.style.cssText="position:fixed;left:calc(env(safe-area-inset-left) + 76px);top:calc(env(safe-area-inset-top) + 6px);z-index:99;font:600 12px/1.35 ui-monospace,Menlo,monospace;color:#fff;background:rgba(0,0,0,.62);padding:6px 8px;border-radius:6px;white-space:pre;pointer-events:auto;-webkit-user-select:none;user-select:none",document.body.appendChild(D);let $=!0;D.addEventListener("pointerdown",(X)=>{X.stopPropagation(),$=!$,D.style.fontSize=$?"12px":"9px"});let Y=0;return{update(X){let N=performance.now();if(N-Y<500)return;Y=N;let{stats:K,gpu:M}=X,J=M&&M.total!==void 0?`gpu ${M.total.toFixed(1)}ms (scene ${(M.scene??0).toFixed(1)} post ${(M.post??0).toFixed(1)})
`:"";D.textContent=`${X.fps.toFixed(0).padStart(3)} fps   ${X.tier.toUpperCase()}  dpr ${X.dpr.toFixed(2)}
frame p50 ${K.interval(0.5).toFixed(1)}  p95 ${K.interval(0.95).toFixed(1)}  max ${K.interval(1).toFixed(0)} ms
cpu   p50 ${K.cpu(0.5).toFixed(1)}  p95 ${K.cpu(0.95).toFixed(1)} ms
`+J+`calls ${X.calls}  tris ${(X.triangles/1000).toFixed(0)}k  tex ${X.textures}  prog ${X.programs}
${X.width}×${X.height}px  adapt: ${X.adaptive}
${X.phase}${X.extra?"  "+X.extra:""}`}}}var m2=4,J5=8,Y5=0.293,qW=14.5,_W=-5.3,A0=9.6,I4=(D,$)=>Math.sqrt(D*D+$*$)-$,aY=14,PW=37,W1=1.3,AW=6.1,VW=-12,IW=-16,kW=0.6,Z1=3.3,TW=[0.4,1,0.9,0.62,0.8,0.5],G1={morningGlass:{size:0.85,chop:0.55},goldenHour:{size:1,chop:1},southSwell:{size:1.12,chop:1.35}};function E1(D,$){let Y=G1[$]??G1.goldenHour,X=Q3(D*7919+13),N=Math.PI*2,K=[{id:0,amplitude:0.055*Y.chop,wavelength:31,phase:X()*N,dirX:0.14,dirZ:-0.99,tStart:-1e9,tEnd:1e9},{id:1,amplitude:0.04*Y.chop,wavelength:13,phase:X()*N,dirX:-0.31,dirZ:-0.95,tStart:-1e9,tEnd:1e9},{id:2,amplitude:0.026*Y.chop,wavelength:7.3,phase:X()*N,dirX:0.5,dirZ:-0.866,tStart:-1e9,tEnd:1e9},{id:3,amplitude:0.016*Y.chop,wavelength:4.1,phase:X()*N,dirX:-0.64,dirZ:-0.768,tStart:-1e9,tEnd:1e9}],M=(C,I)=>Q3((Math.imul(D|0,73856093)^Math.imul(C|0,19349663)^Math.imul(I,83492791))>>>0)(),J=(C)=>(C%6+6)%6===0,L=(C)=>-3.6-1.8*M(C,3),Q=(C)=>Math.sqrt(PW-L(C)),H=(C)=>aY+C*A0,Z=H(0)+Q(0)/Y5,W=new Map;function F(C){let I=W.get(C);if(I)return I;let _=J(C),G=J(C-1),P=((C+1)%6+6)%6,S=Math.min(1,TW[P]*(_?1:0.88+0.24*M(C,1))),z=(0.4+1.5*S*S)*Y.size*(_?0.95+0.1*M(C,2):1),A=_?L(C):-2.2-3.4*S-1.2*M(C,3),w=_?0.58+0.08*M(C,4):G?kW+0.06*M(C,4):0.4+0.3*M(C,4),V=_?26+8*M(C,5):G?IW-6*M(C,5):(M(C,5)-0.5)*150,T=Q(C)-W1*Y5,y=_?A+T*T+w*I4(V,6):20+15*z+4*M(C,6),k;if(_)k=H(C)+Q(C)/Y5;else if(G){let v=y-w*I4(VW-V,6);k=H(C-1)+W1+AW+Math.sqrt(Math.max(v-A,1))/Y5}else k=Z+C*A0+(M(C,7)-0.5)*2.4;if(I={id:C,tApex:k,height:z,size:S,peakX:V,breakZ:y,breakZMin:14+4*z,peelSlope:w,apexZ:A,oblique:_?0.0015:G?0:(M(C,8)-0.5)*0.012,phase:C===0?0:M(C,9)*N},W.size>256)W.clear();return W.set(C,I),I}let B=6,O=new Float64Array(B).fill(NaN),U=Array(B).fill([]),E=0;function R(C){for(let z=0;z<B;z++)if(O[z]===C)return U[z];let I=C+_W/Y5,_=C+qW/Y5,G=Math.floor((I-Z-8)/A0),P=Math.ceil((_-Z+8)/A0),S=[];for(let z=G;z<=P;z++){let A=F(z);if(A.tApex>I&&A.tApex<_)S.push(A)}S.sort((z,A)=>z.tApex-A.tApex);while(S.length>J5)S.pop();return O[E]=C,U[E]=S,E=(E+1)%B,S}let q=(C)=>C.tApex-Math.sqrt(C.breakZ-C.apexZ)/Y5;return{seed:D,spot:$,trains:()=>K,setWaves:R,runStart(C){let I=6*A0,_=Math.ceil((C-(aY-Z1))/I-0.000000001);return aY-Z1+_*I},nextSetIn(C){let I=Math.floor((C-Z)/A0)-1;for(let _=I;_<I+14;_++){let G=F(_);if(G.size<0.8)continue;let P=q(G);if(P>=C)return P-C}return 0}}}var zW=`
#ifndef SKIM_WATER_CHUNK
#define SKIM_WATER_CHUNK
#define WATER_MAX_TRAINS ${m2}
#define WATER_MAX_WAVES ${J5}
#define WATER_B ${Y5.toFixed(4)}
#define WATER_R_BACK 0.55
#define WATER_LIP_JOIN 0.559
uniform float uWaterTime;
uniform vec4 uTrainA[WATER_MAX_TRAINS]; // amplitude, k, omega, phase
uniform vec2 uTrainD[WATER_MAX_TRAINS]; // direction (x, z)
uniform vec4 uWaveA[WATER_MAX_WAVES];   // q at uWaterTime, peakX, height, apexZ
uniform vec4 uWaveB[WATER_MAX_WAVES];   // breakZ, peelSlope, oblique, phase
uniform vec4 uWaveC[WATER_MAX_WAVES];   // breakZMin, strength, active, id mod 64

// smoothstep that is well defined when e0 > e1 (GLSL's builtin is not)
float waterSS(float e0, float e1, float x) {
  float k = clamp((x - e0) / (e1 - e0), 0.0, 1.0);
  return k * k * (3.0 - 2.0 * k);
}
float waterSech2(float u) {
  float a = exp(-abs(u));
  float a2 = a * a;
  return 4.0 * a2 / ((1.0 + a2) * (1.0 + a2));
}
float waterSoftplus(float u) { return max(u, 0.0) + log(1.0 + exp(-abs(u))); }
float waterSabs(float v, float k) { return sqrt(v * v + k * k) - k; }

float waterSeabed(vec2 xz) {
  float z = xz.y;
  float y = -0.006 * z + 0.058 * waterSoftplus(-z / 2.0) - 0.0402 - 0.276 * waterSoftplus((z - 24.0) / 6.0);
  return clamp(y, -9.0, 3.0);
}

struct WaterWave {
  float q; float zA; float zc; float d; float zBk; float tauB; float sB;
  float Hc; float Hpre; float Lf; float Lb; float toe;
  float hump; float film; float u; float fade; float c;
};

// Evaluate set wave i at (xz, t). still = still-water depth at z (−seabed).
WaterWave waterWave(int i, vec2 xz, float t, float still) {
  vec4 A = uWaveA[i];
  vec4 Bp = uWaveB[i];
  vec4 C = uWaveC[i];
  float x = xz.x;
  float z = xz.y;
  float ph = Bp.w;
  WaterWave o;
  float q = A.x - WATER_B * (t - uWaterTime) + Bp.z * x;
  float zA = A.w + waterSS(5.0, 1.5, q) * (1.2 * sin(0.19 * x + ph) + 0.6 * sin(0.47 * x + 2.3 * ph));
  float qp = max(q, 0.0);
  float zc = zA + qp * qp;
  float d = z - zc;
  float zb = Bp.x - Bp.y * waterSabs(x - A.y, 6.0);
  float zBk = 0.5 * (zb + C.x + sqrt((zb - C.x) * (zb - C.x) + 4.0));
  float qB = sqrt(zBk - zA);
  float tauB = (qB - q) / WATER_B;
  float ex = (x - A.y) / 70.0;
  float env = 0.55 + 0.45 * exp(-ex * ex);
  float fadeIn = waterSS(14.5, 13.0, q);
  float fadeOut = waterSS(-5.3, -4.2, q);
  float grow = 0.5 + 0.5 * waterSS(170.0, zBk + 3.0, zc);
  float sB = waterSS(0.55, 1.6, tauB);
  float shore = mix(0.3, 1.0, waterSS(zA + 8.0, zBk, zc)) * waterSS(zA + 0.5, zA + 7.0, zc);
  float Hpre = A.z * env * fadeIn * grow;
  float Hc = Hpre * mix(1.0, 0.58, sB) * shore;
  float sP = waterSS(-7.0, -0.6, tauB);
  float sC = waterSS(-0.8, 0.05, tauB);
  float Lf = mix(mix(7.0, 0.85 * Hc + 0.15, sP), 0.34 * Hc + 0.06, sC);
  Lf = mix(Lf, Hc + 0.3, sB);
  float Lb = mix(9.0, 3.0 + 1.5 * Hc, sP);
  float f = waterSech2(d / (d < 0.0 ? Lf : Lb));
  float pulse = waterSS(0.7, 1.3, tauB) * (1.0 - waterSS(1.6, 3.6, tauB));
  float pile = 0.16 * Hpre * shore * pulse * waterSech2((d + 0.9 * Hpre) / (0.7 * Hpre + 0.2));
  float trough = -0.13 * Hc * sP * (1.0 - sB) * waterSech2((d + 1.7 * Lf + 1.6) / 2.6) * waterSS(0.25, 0.9, still);
  float lead = min(1.2, 0.35 * (zc - zA));
  float zf = q > 0.0 ? zc - lead : zA + WATER_R_BACK * q * q;
  float u = z - zf;
  float thMax = (0.035 + 0.07 * C.y) * (q > 0.0 ? 1.0 : exp(0.45 * q));
  float filmRaw = u > 0.0 ? thMax * (1.0 - exp(-u / 2.0)) : max(thMax * u / 2.0, -0.3);
  o.q = q; o.zA = zA; o.zc = zc; o.d = d; o.zBk = zBk; o.tauB = tauB; o.sB = sB;
  o.Hc = Hc; o.Hpre = Hpre; o.Lf = Lf; o.Lb = Lb; o.toe = 2.0 * Lf + 0.4 + 1.3 * Hpre * pulse;
  o.hump = Hc * f + pile + trough;
  o.fade = fadeOut * fadeIn * C.z;
  o.film = mix(-0.3, filmRaw, o.fade);
  o.hump *= C.z;
  o.u = u; o.c = 2.0 * qp * WATER_B;
  return o;
}

// Cheap kinematics of wave i at x: (crest z, q, apex-line z). Same formulas as waterWave.
vec3 waterCrest(int i, float x, float t) {
  vec4 A = uWaveA[i];
  vec4 Bp = uWaveB[i];
  float q = A.x - WATER_B * (t - uWaterTime) + Bp.z * x;
  float zA = A.w + waterSS(5.0, 1.5, q) * (1.2 * sin(0.19 * x + Bp.w) + 0.6 * sin(0.47 * x + 2.3 * Bp.w));
  float qp = max(q, 0.0);
  return vec3(zA + qp * qp, q, zA);
}
// Swash front of wave i: (metres behind the front (>0 = film side), q, fade). Same formulas as waterWave.
vec3 waterFront(int i, vec2 xz, float t) {
  vec3 c = waterCrest(i, xz.x, t);
  float lead = min(1.2, 0.35 * (c.x - c.z));
  float zf = c.y > 0.0 ? c.x - lead : c.z + WATER_R_BACK * c.y * c.y;
  return vec3(xz.y - zf, c.y, waterSS(14.5, 13.0, c.y) * waterSS(-5.3, -4.2, c.y) * uWaveC[i].z);
}

float waterLipKappa(WaterWave v) {
  return waterSS(-0.5, -0.1, v.tauB) * (1.0 - waterSS(1.25, 1.75, v.tauB)) * waterSS(0.2, 0.45, v.Hc);
}
float waterLipTheta(WaterWave v) { return mix(1.75, -0.75, waterSS(-0.35, 0.85, v.tauB)); }

// The thrown lip. For a vertex at rest offset v.d from the crest returns the
// displacement (shoreward, up) that folds the sheet over the tube; zero outside the
// lip band d ∈ (−0.8·Lf, Hc). lipU: 0 off the lip, → 1 at the tip (top side > 0, underside < 0).
vec2 waterLip(WaterWave v, out float lipU) {
  lipU = 0.0;
  float kappa = waterLipKappa(v);
  float wf = 0.8 * v.Lf;
  float wb = v.Hc;
  if (kappa < 0.002 || v.d <= -wf || v.d >= wb) return vec2(0.0);
  float thTip = waterLipTheta(v);
  float yJ = WATER_LIP_JOIN * v.Hc;
  float rin = 0.78 * (v.Hc - yJ);
  vec2 ct = vec2(wf + rin, yJ);
  vec2 rest = vec2(-v.d, v.Hc * waterSech2(v.d / (v.d < 0.0 ? v.Lf : v.Lb)));
  vec2 tgt;
  if (v.d <= 0.0) {
    // underside: tip → tube ceiling → joins the face at polar angle π
    float uu = -v.d / wf;
    float th = mix(thTip, 3.14159265, uu);
    tgt = ct + rin * vec2(cos(th), sin(th));
    lipU = -(1.0 - uu);
  } else {
    float vv = v.d / wb;
    const float thTop = 1.92;
    float th0 = 0.14 * v.Hc;
    float rA = rin + th0 * waterSS(0.0, 0.9, thTop - thTip);
    vec2 pA = ct + rA * vec2(cos(thTop), sin(thTop));
    if (vv < 0.55) {
      // top side: arc from the tip back over the tube, thickening
      float th = mix(thTip, thTop, vv / 0.55);
      float r = rin + th0 * waterSS(0.0, 0.9, th - thTip);
      tgt = ct + r * vec2(cos(th), sin(th));
    } else {
      // blend back into the wave's back
      float a = (vv - 0.55) / 0.45;
      vec2 pJ = vec2(-wb, v.Hc * waterSech2(wb / v.Lb));
      vec2 pK = pA + vec2(-0.94, -0.34) * clamp((pA.y - pJ.y) / 0.34, 0.0, 0.5 * wb);
      tgt = (1.0 - a) * (1.0 - a) * pA + 2.0 * a * (1.0 - a) * pK + a * a * pJ;
    }
    lipU = 1.0 - vv;
  }
  lipU *= kappa;
  return kappa * (tgt - rest);
}

float waterChop(vec2 xz, float t, float still) {
  float h = 0.0;
  for (int i = 0; i < WATER_MAX_TRAINS; i++) {
    vec4 a = uTrainA[i];
    h += a.x * sin(a.y * dot(uTrainD[i], xz) - a.z * t + a.w);
  }
  return h * waterSS(0.15, 1.6, still);
}

// Unclamped surface (dips below the sand where dry, so meshes cut cleanly at the edge).
float waterRaw(vec2 xz, float t) {
  float b = waterSeabed(xz);
  float still = -b;
  float film = -0.3;
  float humps = 0.0;
  for (int i = 0; i < WATER_MAX_WAVES; i++) {
    if (uWaveC[i].z < 0.5) continue;
    WaterWave v = waterWave(i, xz, t, still);
    film = max(film, v.film);
    humps += v.hump;
  }
  float base = max(waterChop(xz, t, still), b + film);
  return base + clamp((base - b) / 0.12, 0.0, 1.0) * humps;
}
float waterHeight(vec2 xz, float t) { return max(waterRaw(xz, t), waterSeabed(xz)); }
float waterDepth(vec2 xz, float t) { return waterRaw(xz, t) - waterSeabed(xz); }
vec3 waterNormal(vec2 xz, float t) {
  const float e = 0.08;
  float hx = waterHeight(xz + vec2(e, 0.0), t) - waterHeight(xz - vec2(e, 0.0), t);
  float hz = waterHeight(xz + vec2(0.0, e), t) - waterHeight(xz - vec2(0.0, e), t);
  return normalize(vec3(-hx, 2.0 * e, -hz));
}

struct WaterSurf {
  float raw;       // unclamped surface height
  float height;    // max(raw, seabed)
  float depth;     // raw − seabed (≤ 0 = dry)
  float seabed;
  float foam;      // 0..1 (contract foam)
  float breaking;  // 0..1
  float wetness;   // 0..1
  float white;     // 0..1 whitewash coverage (broken water + its decaying trail)
  float front;     // 0..1 foam line at the swash front
  float gate;      // 0..1 enough water for waves
};

WaterSurf waterSurf(vec2 xz, float t) {
  float z = xz.y;
  float b = waterSeabed(xz);
  float still = -b;
  float film = -0.3;
  float humps = 0.0;
  float noFoam = 1.0;
  float brk = 0.0;
  float front = 0.0;
  float wet = 0.7 * waterSS(-5.0, 0.5, z);
  for (int i = 0; i < WATER_MAX_WAVES; i++) {
    if (uWaveC[i].z < 0.5) continue;
    WaterWave v = waterWave(i, xz, t, still);
    film = max(film, v.film);
    humps += v.hump;
    float tp = (sqrt(max(z - v.zA, 0.0)) - v.q) / WATER_B;
    float tauLoc = v.d > 0.0 ? v.tauB - tp : v.tauB;
    float W = waterSS(0.55, 1.0, tauLoc) * waterSS(-v.toe, -v.toe + 0.4, v.d) * exp(-max(tp, 0.0) / 4.5) * v.fade;
    noFoam *= 1.0 - W;
    float bw = v.d < 0.0 ? v.toe : 0.8 * v.Lb;
    float bk = waterSS(-0.6, 0.0, v.tauB) * (1.0 - 0.6 * waterSS(1.5, 6.0, v.tauB)) * exp(-(v.d / bw) * (v.d / bw)) * waterSS(0.08, 0.3, v.Hc);
    brk = max(brk, bk);
    float fl = v.u > 0.0 ? exp(-v.u / 0.7) * (v.q > 0.0 ? 1.0 : exp(0.6 * v.q)) * v.fade * waterSS(0.4, 1.4, v.tauB) : 0.0;
    front = max(front, fl);
    float reached = v.q > 0.0 ? waterSS(0.0, 0.3, v.u) : waterSS(v.zA - 0.3, v.zA + 0.5, z);
    float ts = (-sqrt(max(z - v.zA, 0.0) / WATER_R_BACK) - v.q) / WATER_B;
    wet = max(wet, reached * (1.0 - 0.85 * waterSS(0.0, 16.0, ts)) * v.fade);
  }
  float base = max(waterChop(xz, t, still), b + film);
  WaterSurf s;
  s.gate = clamp((base - b) / 0.12, 0.0, 1.0);
  s.raw = base + s.gate * humps;
  s.seabed = b;
  s.height = max(s.raw, b);
  s.depth = s.raw - b;
  float wetD = clamp(s.depth / 0.02, 0.0, 1.0);
  s.breaking = s.depth > 0.0 ? brk * s.gate : 0.0;
  s.white = 1.0 - noFoam;
  s.front = front;
  s.foam = s.depth > 0.0 ? clamp(s.white + 0.5 * brk + 0.8 * front, 0.0, 1.0) * wetD : 0.0;
  s.wetness = max(wet, wetD);
  return s;
}

float waterFoam(vec2 xz, float t) { return waterSurf(xz, t).foam; }
float waterBreaking(vec2 xz, float t) { return waterSurf(xz, t).breaking; }
float waterWetness(vec2 xz, float t) { return waterSurf(xz, t).wetness; }

// Signed distance (m, along z) behind the nearest live swash front: > 0 on the film
// side, < 0 on sand the front has not reached. For wet-sand sheen / foam-edge effects.
float waterSwashEdge(vec2 xz, float t) {
  float e = -1e3;
  for (int i = 0; i < WATER_MAX_WAVES; i++) {
    if (uWaveC[i].z < 0.5) continue;
    WaterWave v = waterWave(i, xz, t, 1.0);
    if (v.fade > 0.5 && v.q < 4.0) e = max(e, v.u);
  }
  return e;
}
#endif
`;function H1(){let D={uWaterTime:{value:0},uTrainA:{value:Array(m2*4).fill(0)},uTrainD:{value:Array(m2*2).fill(0)},uWaveA:{value:Array(J5*4).fill(0)},uWaveB:{value:Array(J5*4).fill(0)},uWaveC:{value:Array(J5*4).fill(0)}};return{glsl:zW,uniforms:D}}var U1=9.81,p2=Y5,tY=0.55,WD=0.08,C1=0.559,o5=(D,$,Y)=>D+($-D)*Y;function rY(D){let $=Math.exp(-Math.abs(D)),Y=$*$;return 4*Y/((1+Y)*(1+Y))}function B1(D){return Math.max(D,0)+Math.log(1+Math.exp(-Math.abs(D)))}function ZD(D,$){let Y=-0.006*$+0.058*B1(-$/2)-0.0402-0.276*B1(($-24)/6);return I6(Y,-9,3)}var SW=()=>({q:0,zA:0,zc:0,d:0,zBk:0,tauB:0,sB:0,Hc:0,Hpre:0,Lf:1,Lb:1,toe:1,hump:0,film:0,u:0,fade:0,c:0});function GD(D,$,Y,X,N,K){let M=D.phase,J=p2*(D.tApex-X)+D.oblique*$,L=D.apexZ+p6(5,1.5,J)*(1.2*Math.sin(0.19*$+M)+0.6*Math.sin(0.47*$+2.3*M)),Q=Math.max(J,0),H=L+Q*Q,Z=Y-H,W=D.breakZ-D.peelSlope*I4($-D.peakX,6),F=0.5*(W+D.breakZMin+Math.sqrt((W-D.breakZMin)*(W-D.breakZMin)+4)),O=(Math.sqrt(F-L)-J)/p2,U=0.55+0.45*Math.exp(-(($-D.peakX)/70)*(($-D.peakX)/70)),E=p6(14.5,13,J),R=p6(-5.3,-4.2,J),q=0.5+0.5*p6(170,F+3,H),C=p6(0.55,1.6,O),I=o5(0.3,1,p6(L+8,F,H))*p6(L+0.5,L+7,H),_=D.height*U*E*q,G=_*o5(1,0.58,C)*I,P=p6(-7,-0.6,O),S=p6(-0.8,0.05,O),z=o5(o5(7,0.85*G+0.15,P),0.34*G+0.06,S);z=o5(z,G+0.3,C);let A=o5(9,3+1.5*G,P),w=rY(Z/(Z<0?z:A)),V=p6(0.7,1.3,O)*(1-p6(1.6,3.6,O)),T=0.16*_*I*V*rY((Z+0.9*_)/(0.7*_+0.2)),y=-0.13*G*P*(1-C)*rY((Z+1.7*z+1.6)/2.6)*p6(0.25,0.9,N),k=Math.min(1.2,0.35*(H-L)),v=J>0?H-k:L+tY*J*J,l=Y-v,p=(0.035+0.07*I6(D.height/1.4,0,1))*(J>0?1:Math.exp(0.45*J)),d=l>0?p*(1-Math.exp(-l/2)):Math.max(p*l/2,-0.3);return K.q=J,K.zA=L,K.zc=H,K.d=Z,K.zBk=F,K.tauB=O,K.sB=C,K.Hc=G,K.Hpre=_,K.Lf=z,K.Lb=A,K.toe=2*z+0.4+1.3*_*V,K.hump=G*w+T+y,K.film=o5(-0.3,d,R*E),K.u=l,K.fade=R*E,K.c=2*Q*p2,K}function F1(D){return p6(-0.5,-0.1,D.tauB)*(1-p6(1.25,1.75,D.tauB))*p6(0.2,0.45,D.Hc)}function wW(D){return o5(1.75,-0.75,p6(-0.35,0.85,D.tauB))}var O1=(D,$)=>{let Y=H1(),X=SW(),N=[],K=6,M=new Float64Array(6).fill(NaN),J=[,,,,,,].fill(N),L=0,Q=(R)=>{for(let I=0;I<6;I++)if(M[I]===R)return J[I];let q=$.setWaves?$.setWaves(R):N,C=q.length>J5?q.slice(0,J5):q;return M[L]=R,J[L]=C,L=(L+1)%6,C};function H(R,q,C,I){let _=$.trains(C),G=0;for(let P=0;P<_.length&&P<m2;P++){let S=_[P],z=2*Math.PI/S.wavelength;G+=S.amplitude*Math.sin(z*(S.dirX*R+S.dirZ*q)-Math.sqrt(U1*z)*C+S.phase)}return G*p6(0.15,1.6,I)}function Z(R,q,C){let I=ZD(R,q),_=-I,G=Q(C),P=-0.3,S=0;for(let A=0;A<G.length;A++){let w=GD(G[A],R,q,C,_,X);if(w.film>P)P=w.film;S+=w.hump}let z=Math.max(H(R,q,C,_),I+P);return z+I6((z-I)/0.12,0,1)*S}function W(R,q,C){return Math.max(Z(R,q,C),ZD(R,q))}function F(R,q,C,I){let _=(S,z)=>{let A=GD(R,q,0,S,1,X),w=A.zc,V=Z(q,w,S);A=GD(R,q,w,S,-ZD(q,w),X);let T=F1(A),y=wW(A),k=0.78*(1-C1)*A.Hc,v=0.8*A.Lf+k+k*Math.cos(y),l=C1*A.Hc+k*Math.sin(y);return z.x=q,z.z=w-T*v,z.y=V+T*(l-A.Hc),A},G=0.02;_(C+0.02,B);let P=_(C,I.pos);return I.vel.x=0,I.vel.y=(B.y-I.pos.y)/0.02,I.vel.z=(B.z-I.pos.z)/0.02,I.waveId=R.id,I.strength=F1(P),I.whitewash=p6(0.55,1,P.tauB)*P.fade,I.crestZ=P.zc,I.height=P.Hc,I.speed=P.c,I.sinceBreak=P.tauB,I}let B={x:0,y:0,z:0},O=()=>({waveId:-1,strength:0,whitewash:0,pos:{x:0,y:0,z:0},vel:{x:0,y:0,z:0},crestZ:0,height:0,speed:0,sinceBreak:-1000});function U(R,q,C,I){let _=I??{height:0,normal:{x:0,y:1,z:0},velocity:{x:0,y:0,z:0},foam:0,breaking:0,depth:0,wetness:0,seabed:0},G=ZD(R,q),P=-G,S=Q(C),z=-0.3,A=0,w=1,V=0,T=0,y=0.7*p6(-5,0.5,q),k=0,v=0,l=0,b=null,p=1e9;for(let A6=0;A6<S.length;A6++){let h6=S[A6],v6=GD(h6,R,q,C,P,X);if(v6.film>z)z=v6.film;A+=v6.hump;let V6=(Math.sqrt(Math.max(q-v6.zA,0))-v6.q)/p2,g6=v6.d>0?v6.tauB-V6:v6.tauB,i=p6(0.55,1,g6)*p6(-v6.toe,-v6.toe+0.4,v6.d)*Math.exp(-Math.max(V6,0)/4.5)*v6.fade;w*=1-i;let Y6=v6.d<0?v6.toe:0.8*v6.Lb,J6=p6(-0.6,0,v6.tauB)*(1-0.6*p6(1.5,6,v6.tauB))*Math.exp(-(v6.d/Y6)*(v6.d/Y6))*p6(0.08,0.3,v6.Hc);if(J6>V)V=J6;let D6=v6.u>0?Math.exp(-v6.u/0.7)*(v6.q>0?1:Math.exp(0.6*v6.q))*v6.fade*p6(0.4,1.4,v6.tauB):0;if(D6>T)T=D6;let q6=v6.q>0?p6(0,0.3,v6.u):p6(v6.zA-0.3,v6.zA+0.5,q),R6=(-Math.sqrt(Math.max(q-v6.zA,0)/tY)-v6.q)/p2,s=q6*(1-0.85*p6(0,16,R6))*v6.fade;if(s>y)y=s;let M6=Math.max(P,0.25)+Math.max(v6.hump,0);k-=v6.c*Math.min(Math.max(v6.hump,0)/M6,1.1);let x=v6.u>0?Math.exp(-v6.u/6)*v6.fade:0;if(x>l)l=x,v=v6.q>0?-v6.c:-2*tY*v6.q*p2;let Q6=Math.abs(v6.d)+(v6.q>0?0:1000);if(Q6<p)p=Q6,b=h6}let d=Math.max(H(R,q,C,P),G+z),g=I6((d-G)/0.12,0,1),m=d+g*A,a=m-G,c=I6(a/0.02,0,1);_.height=Math.max(m,G),_.depth=a,_.seabed=G,_.breaking=a>0?V*g:0,_.foam=a>0?I6(1-w+0.5*V+0.8*T,0,1)*c:0,_.wetness=Math.max(y,c);let f=W(R+WD,q,C)-W(R-WD,q,C),E6=W(R,q+WD,C)-W(R,q-WD,C);jW(_.normal,-f,2*WD,-E6);let N6=p6(0.5,0.1,P)*c;_.velocity.x=0,_.velocity.y=a>0?(W(R,q,C+0.02)-_.height)/0.02:0,_.velocity.z=a>0?o5(k*g,v*l+k*g,N6):0;let W6=_.lip??(_.lip=O());if(b)F(b,R,C,W6);else W6.waveId=-1,W6.strength=0,W6.whitewash=0,W6.sinceBreak=-1000;return _}function E(R,q){let C=Q(q),I=[];for(let _ of C){let G=GD(_,R,0,q,1,X);if(G.q<=0.3||G.fade<=0)continue;let P=_.apexZ+G.q*G.q,S=(_.breakZ-P)/_.peelSlope,z=S>0?Math.sqrt((S+6)*(S+6)-36):-1,A=P<_.breakZMin+0.5;I.push({id:_.id,crestZ:G.zc,height:G.Hc,speed:G.c,breaking:p6(-0.6,0.2,G.tauB),xMin:-1e4,xMax:1e4,peakX:_.peakX,breakXMin:A?-1e4:z>=0?_.peakX-z:1,breakXMax:A?1e4:z>=0?_.peakX+z:-1,atX:R})}return I.sort((_,G)=>_.crestZ-G.crestZ),I}return{seed:D,sets:$,sample:U,heightAt:W,seabedAt:ZD,waves:(R)=>E(0,R),wavesAt:E,lipAt(R,q,C,I){let _=Q(C);for(let G=0;G<_.length;G++)if(_[G].id===R)return F(_[G],q,C,I??O());return null},shader:Y,updateUniforms(R){let q=Y.uniforms;q.uWaterTime.value=R;let C=$.trains(R),I=q.uTrainA.value,_=q.uTrainD.value;for(let A=0;A<m2;A++){let w=C[A],V=w?2*Math.PI/w.wavelength:1;I[A*4+0]=w?w.amplitude:0,I[A*4+1]=V,I[A*4+2]=Math.sqrt(U1*V),I[A*4+3]=w?w.phase:0,_[A*2+0]=w?w.dirX:0,_[A*2+1]=w?w.dirZ:-1}let G=Q(R),P=q.uWaveA.value,S=q.uWaveB.value,z=q.uWaveC.value;for(let A=0;A<J5;A++){let w=G[A];P[A*4+0]=w?p2*(w.tApex-R):0,P[A*4+1]=w?w.peakX:0,P[A*4+2]=w?w.height:0,P[A*4+3]=w?w.apexZ:0,S[A*4+0]=w?w.breakZ:40,S[A*4+1]=w?w.peelSlope:0.5,S[A*4+2]=w?w.oblique:0,S[A*4+3]=w?w.phase:0,z[A*4+0]=w?w.breakZMin:20,z[A*4+1]=w?I6(w.height/1.4,0,1):0,z[A*4+2]=w?1:0,z[A*4+3]=w?(w.id%64+64)%64:0}}}};function jW(D,$,Y,X){let N=Math.hypot($,Y,X)||1;D.x=$/N,D.y=Y/N,D.z=X/N}var e7={input:{defaultAspect:1.7777777777777777,flickWindowMs:120,velWindowMs:80,staleMs:70,historyMs:320,palmPx:110,roleDy:0.07,strideMin:0.05,strideFull:0.2,reverse:0.025,strideMinMs:110,strideMaxMs:650,flickMin:0.045,flickMinSpeed:0.3,throwGuardMs:350,mountSoloMs:140,pumpBackHeldMs:110,popV:0.9,popVFull:2.6,popTravel:0.045,popCooldownMs:450,popReleaseV:0.7,popPairMs:160,tapTravel:0.03,tapMs:300,keySteerRate:5,keyFront:{x:0.5,y:0.42},keyBack:{x:0.5,y:0.72},keyThrowSpeed:2.6},control:{maxTwist:0.5,maxSlide:0.13,slideRecenter:2.2,deadzone:0.1,maxTrim:0.12,steerRate:10,spreadNeutral:0.3,spreadWide:0.55},run:{startZ:-22,jog:2.5,capSloppy:7.2,capMax:9.4,strideKick:1.3,decay:1,accel:7,autoFrac:0.88,rhythmHold:0.8,strideLength:4.4,autoThrowDepth:0.06,autoThrowZ:7},throw:{softSpeed:0.8,perfectSpeed:1.6,perfectAngle:0.3,digAngle:0.85,ahead:1.6,side:-0.35,perfectBoost:0.9,flatBoost:0.5,softFactor:0.72,digSpeed:2.6,okBoost:0.1,lateFactor:0.9,earlyPerfect:0.1,latePerfect:0.14,earlyGood:0.26,lateGood:0.34,lateOk:0.7,bufferDist:5,wetness:0.75,chase:1.1},mount:{minTime:0.12,perfectMin:0.2,perfectMax:1.5,goodMin:-0.35,goodMax:2.4,reachMax:4.5,lateGrace:0.6,lateSketchy:0.35,spreadMin:0.12,spreadMax:0.8,keepPerfect:1,keepGood:0.96,keepSketchy:0.86,perfectBonus:0.7,jumpTime:0.2,jumpHeight:0.32,timeout:4},board:{g:9.81,rideHeight:0.04,maxSpeed:22,slopeGain:0.85,maxSlope:1.3,dragBase:0.18,dragQuad:0.0075,dragSlow:0.6,slowSpeed0:3.4,slowSpeed1:1.2,dragDamp:2.4,dragDry:9.5,dryDepth:0.004,dragFree:1.25,planeSpeed:3,sinkSpeed:1.2,sinkDepth0:0.3,sinkDepth1:1,dragSink:1.6,deepDepth0:2.15,deepDepth1:3.8,dragDeep:4.5,pushBase:0.12,pushBreak:1.5,pushLow:0.35,pushLift0:0.35,pushLift1:0.9,punchKeep:0.25,punchSpeed0:3.5,punchSpeed1:7,carryBreaking:0.12,carryBelow:4.4,carrySpeed:4.8,carryRate:2.2,swingSpeed:1,swingRate:4.5,grip:7.5,gripFree:1.6,carveKeep:0.9,carveDrag:0.55,turnRate:2.3,turnRateFast:1.7,pivotBoost:0.45,edgeRate:9,edgeLean:0.5,trimDrag:0.25,pumpDeadband:0.015,pumpDrive:0.95,pumpMash:0.8,pumpFloat:0.55,pumpKick:1,pumpKickSlope:0.22,pumpBog:0.6,pumpFlat:0.14,pumpRhythm:0.42,pumpMashPenalty:0.12,gAir:9.2,launchMinVy:2,launchRelV:1.8,popBase:1.5,popStrength:1.2,popKeep:1,popLip:1.2,popMemory:0.3,popMaxVy:6.2,popHold:0.45,popClimbMax:4.2,popClimbDecay:11,airPitchRange:0.55,airPitchRate:7,airAssist:0.6,airPush:1.6,airYawRate:1.1,spinTwist:1.5,spinRate:7,spinMin:2.3,airDrag:0.02,wobbleDecay:0.6,wobbleRecover:0.25,wobbleWipe:0.45,wobbleSteerWipe:0.9,wobbleSteerTime:0.6,wobbleSteerWobble:0.6,slamBreaking:0.7,slamClosing:6,slamSpeed:4,slamCooldown:1.6},landing:{pitchTol:0.24,yawTol:0.7,impactFree:6.5,impactScale:7,zoneWhitewash:1.6,zoneDry:0.6,perfect:0.45,good:1,sketchy:2.8,hopTime:0.4,boostPerfect:1.6,boostGood:0.6,sketchyKeep:0.78,transition:0.45},state:{waveLift:0.28,waveSlope:0.14,waveDepth:0.25,waveOff:0.7,stallSpeed:0.9,stallTime:0.9,wipeoutTime:1.6,endingTime:1.25,endingSplashAt:0.5,endingStepAt:0.3,endingStep2At:0.62,restartDelay:0.25,airPhaseTime:0.7,airPhaseLate:0.85,slowMoVy0:4.6,slowMoVy1:5.8,slowMoScale:0.42,slowMoApex0:1.4,slowMoApex1:3.4},score:{perMetre:3,maxMultiplier:9,flowSpeedMin:5.5,flowSpeedFull:10,flowRate:0.17,flowDrainSpeed:4,flowDrain:0.07,flowPerfectLanding:1,flowGoodLanding:0.6,flowBonus:0.25,flowWrap:0.5,perfectThrow:100,goodThrow:40,cleanMount:100,goodMount:40,airPerMetreHigh:120,airMinHeight:0.35,landPerfect:100,landGood:55,landSketchy:20,landPerMetre:10,comboStep:0.5,wrap:300,wrapMinOut:14,wrapBack:8,wrapWaveTime:0.9,soulCarve:150,soulTime:1.4,soulLift:0.35,soulVy:0.9,soulSpeed:6,soulCooldown:3.5,spin:170,spinPow:1.6,flowSpin:0.35,pocket:60,pocketTick:0.75,pocketLead:12,pocketGrace:0.5,flowPocket:0.3,link:250,linkTime:0.8,flowLink:0.6,storageKey:"skimline.bests.v1"},auto:{strideEvery:0.26,front:{x:0.5,y:0.42},back:{x:0.5,y:0.72},aspect:1.7777777777777777,steerGain:2.2,faceAngle:0.5,cruiseWeave:0.3,faceTime:1.1,pocketAir:5,pocketWrap:13,lineMax:0.5,minWave:0.3,airsBeforeWrap:1,wrapDepth:2,wrapSpeed:4.2,wrapZ:62,meetDepth:1.95,meetTime:4.4,meetSpeed:3.2,wrapLead:0.4,wrapMinWave:0.75,surfTheta:0.85,surfGain:2.2,surfFrac:0.5,pocketDist:4.5,pocketGain:0.03,surfFast:7.5,surfSlow:4.5,surfSlowDrop:0.25,surfMin:0.9,surfMax:4.5,surfMaxX:30,bigAirTime:0.75,ollieMax:0.65,spinMargin:0.3,ollieLook:0.2,airMinSpeed:6.2,homeDepth:1.55,popMinRise:0.9,popFall:0.45,popLook:0.14}};var l6=e7.board,E5=e7.control,v3=e7.landing;function X5(D){if(!Number.isFinite(D))return 0;if(D=(D+Math.PI)%(2*Math.PI),D<0)D+=2*Math.PI;return D-Math.PI}function k4(D,$,Y,X,N,K=0.4){let M=Math.sin(X)*K,J=Math.cos(X)*K;return I6((D.heightAt($+M,Y+J,N)-D.heightAt($-M,Y-J,N))/(2*K),-l6.maxSlope*2,l6.maxSlope*2)}function HD(D,$,Y,X,N,K,M=0.05){return(D.heightAt($+X*M,Y+N*M,K+M)-D.heightAt($,Y,K))/M}function ED(D,$){let{board:Y,rider:X,run:N}=D;if(N.phase==="wipeout"||N.phase==="summary")return;for(let K of D.events)if(K.type==="wipeout")return;if(X.onBoard){let K=(Math.abs(Y.edge)>0.15?-Math.sign(Y.edge):X.stance==="goofy"?-1:1)*1.8;X.vel.x=Y.vel.x*0.75+Math.cos(Y.yaw)*K,X.vel.y=2.4,X.vel.z=Y.vel.z*0.75-Math.sin(Y.yaw)*K}if(X.onBoard=!1,Y.attach==="ridden")Y.attach="free";Y.airborne=!1,Y.airTime=0,Y.pumping=!1,Y.wobble=0,D.events.push({type:"wipeout",t:D.t,pos:{...X.pos},reason:$}),D.events.push({type:"splash",t:D.t,pos:{...X.pos},vel:{x:X.vel.x*0.4,y:4,z:X.vel.z*0.4},intensity:1,kind:"wipeout"})}function vW(D){if(D.airTime<v3.hopTime)return"good";let $=D.dry?v3.zoneDry:D.whitewash?v3.zoneWhitewash:1,Y=Math.abs(D.pitchErr)/(v3.pitchTol*$)+0.5*Math.abs(D.yawErr)/(v3.yawTol*$)+Math.max(0,D.impact-v3.impactFree)/v3.impactScale;if(D.placed===0)return Y<v3.sketchy?"sketchy":"bad";if(D.dry)return Y<v3.sketchy?"sketchy":"bad";if(Y<v3.perfect&&D.placed===2)return"perfect";if(Y<v3.good)return"good";if(Y<v3.sketchy)return"sketchy";return"bad"}var R1=(D)=>{let{water:$}=D,Y=$.sample(0,0,0),X=!1,N=0,K=0.5,M=0.6,J=0,L=0,Q=0,H=0,Z=0,W=0,F=0,B=-10,O=0,U=null,E=-10,R=!1,q=-10,C=!1,I=0.6,_=0,G=0,P=0,S=0,z=0,A=0,w=0,V=-10,T=-10,y=0,k=0;function v(){X=!1,J=0,L=Q=H=0,Z=W=F=0,B=-10,O=0,U=null,E=-10,R=!1,q=-10,C=!1,A=w=0,V=-10,T=-10,y=0,k=0,l=0}let l=0;function b(m,a,c){let f=m.board;if((f.wobble??0)>l6.wobbleWipe){ED(m,c);return}f.wobble=Math.max(f.wobble??0,a)}function p(m,a){let c=m.pair,f=0;if(c.count>=2&&c.front&&c.back){if(!X||J===0)N=c.angle,K=c.center.x,M=c.center.y,X=!0;else if(J===1)N=c.angle-Z,K=c.center.x-W,M=c.center.y+F;let E6=X5(c.angle-N),N6=c.center.x-K;Z=E6,W=N6,F=M-c.center.y,K+=N6*Math.min(1,a/E5.slideRecenter);let W6=E6/E5.maxTwist+N6/E5.maxSlide;W6=Math.abs(W6)<E5.deadzone?0:(W6-Math.sign(W6)*E5.deadzone)/(1-E5.deadzone),Q=I6(W6,-1,1),H=I6((M-c.center.y)/E5.maxTrim,-1,1),f=1}else if(c.count===1)f=c.front?1:-1;else X=!1,Q=0,H=0,Z=W=F=0;if(c.steer!==void 0&&Number.isFinite(c.steer))Q=I6(c.steer,-1,1);return J=c.count,f}function d(m,a,c){let{board:f}=m,E6=m.t,N6=a.pair;f.airTime+=c;let W6=0;if(N6.count>=2&&f.attach==="ridden"){if(q=E6,!C)C=!0,I=N6.center.y,_=N6.angle;W6=I6((I-N6.center.y)/E5.maxTrim,-1,1);let M6=N6.steer!==void 0?I6(N6.steer,-1,1):X5(N6.angle-_)/E5.maxTwist,x=I6(M6,-1,1),B6=-(Math.abs(M6)>=l6.spinTwist&&f.airTime>0.08?Math.sign(M6)*l6.spinRate:x*l6.airYawRate)*c;f.yaw=X5(f.yaw+B6),l+=B6}else C=!1;let A6=Math.sin(f.yaw),h6=Math.cos(f.yaw);f.vel.x+=A6*l6.airPush*W6*c,f.vel.z+=h6*l6.airPush*W6*c,f.vel.y-=l6.gAir*c;let v6=Math.max(0,1-l6.airDrag*c);f.vel.x*=v6,f.vel.z*=v6;let V6=f.pos.x,g6=f.pos.z;if(f.pos.x+=f.vel.x*c,f.pos.y+=f.vel.y*c,f.pos.z+=f.vel.z*c,f.pos.y>z)z=f.pos.y;f.speed=Math.hypot(f.vel.x,f.vel.z),m.run.distance+=f.speed*c;let i=0.12,Y6=k4($,f.pos.x+f.vel.x*i,f.pos.z+f.vel.z*i,f.yaw,E6),J6=-Math.atan(Y6),D6=l6.airAssist*J6+W6*l6.airPitchRange;A+=(D6-A)*Math.min(1,l6.airPitchRate*c),w+=(0-w)*Math.min(1,6*c),f.edge*=Math.max(0,1-5*c),U2(f.yaw,A,w,f.quat);let q6=$.heightAt(f.pos.x,f.pos.z,E6)+l6.rideHeight,R6=$.heightAt(V6,g6,E6-c)+l6.rideHeight,s=c>0?I6((q6-R6)/c,-15,15):0;if(f.pos.y<=q6&&f.vel.y-s<=0&&f.airTime>0.04){$.sample(f.pos.x,f.pos.z,E6,Y);let M6=k4($,f.pos.x,f.pos.z,f.yaw,E6),x=Math.abs(A- -Math.atan(M6)),Q6=f.speed>1.5?Math.abs(X5(Math.atan2(f.vel.x,f.vel.z)-f.yaw)):0,B6=Math.abs(l)>=l6.spinMin;if(B6)Q6=Math.min(Q6,Math.PI-Q6);let f6=B6?Math.round(Math.abs(l)/Math.PI):0,$6=Math.max(0,s-f.vel.y),U6=f.attach==="ridden"&&E6-q<=0.1?R?2:1:0,u6=Y.depth<=l6.dryDepth,a6=f.airTime,u=f.attach==="ridden"?vW({pitchErr:x,yawErr:Q6,impact:$6,airTime:a6,placed:U6,dry:u6,whitewash:Y.breaking>0.5||Y.foam>0.6}):"good";f.airborne=!1,f.pos.y=q6;let j=HD($,f.pos.x,f.pos.z,f.vel.x,f.vel.z,E6),o=I6(-j/Math.max(f.speed,2.5),0,0.6),H6=f.speed+v3.transition*$6*o;if(u==="perfect")H6+=v3.boostPerfect;else if(u==="good")H6+=a6>=v3.hopTime?v3.boostGood:0;else if(u==="sketchy")H6*=v3.sketchyKeep;H6=I6(H6,0,l6.maxSpeed);let L6=f.speed>0.001?H6/f.speed:0;f.vel.x*=L6,f.vel.z*=L6,f.vel.y=I6(s,-6,6),f.speed=H6,f.depth=Y.depth;let k6=Math.max(0,z-P),T6=Math.hypot(f.pos.x-G,f.pos.z-S);if(f.airTime=0,T=E6,X=!1,L=Q=0,O=0,R=!1,f.attach==="ridden"){if(m.events.push(f6>0?{type:"land",t:E6,pos:{...f.pos},grade:u,airTime:a6,height:k6,distance:T6,spin:f6}:{type:"land",t:E6,pos:{...f.pos},grade:u,airTime:a6,height:k6,distance:T6}),a6>=v3.hopTime||u==="sketchy"||u==="bad")m.events.push({type:"judgement",t:E6,what:"landing",grade:u});if(m.events.push({type:"splash",t:E6,pos:{...f.pos},vel:{x:f.vel.x*0.3,y:2+$6*0.4,z:f.vel.z*0.3},intensity:I6(0.35+$6/8,0,1),kind:"land"}),u==="bad")ED(m,U6===0?"no feet down":"bad landing");else if(u==="sketchy")b(m,1,"lost it")}}}function g(m,a,c,f){let{board:E6}=m;E6.airborne=!0,E6.airTime=0,E6.vel.y=I6(a,0.5,l6.popMaxVy),G=E6.pos.x,P=E6.pos.y,S=E6.pos.z,z=E6.pos.y,l=0,R=!1,q=c?m.t:-10,C=!1,E6.pumping=!1,m.events.push({type:"launch",t:m.t,pos:{...E6.pos},vel:{...E6.vel}}),m.events.push({type:"splash",t:m.t,pos:{...E6.pos},vel:{x:E6.vel.x*0.35,y:2+a*0.5,z:E6.vel.z*0.35},intensity:I6(0.4+a/8+f*0.3,0,1),kind:"lip"})}return{reset(m){v(),m.board.wobble=0,G=m.board.pos.x,P=m.board.pos.y,S=m.board.pos.z,z=P},step(m,a,c){let{board:f,rider:E6}=m,N6=m.t;if(f.wobble===void 0)f.wobble=0;if(f.attach==="held"){f.pos.x=E6.pos.x-0.35,f.pos.y=E6.pos.y+0.95,f.pos.z=E6.pos.z+0.1,f.vel.x=E6.vel.x,f.vel.y=E6.vel.y,f.vel.z=E6.vel.z,f.speed=0,f.airborne=!1,f.depth=0,f.edge=0,f.pumping=!1,U2(0,-0.25,1.35,f.quat);return}if(c<=0)return;let W6=f.attach==="ridden",A6=null,h6=0;if(W6){if(!f.airborne)h6=p(a,c);for(let _6 of a.events)if(_6.type==="pumpPress"){if(f.airborne)continue;let n6=HD($,f.pos.x,f.pos.z,f.vel.x,f.vel.z,N6)/Math.max(f.speed,2.5),c6;if(n6<-l6.pumpDeadband*2)c6=0.2+l6.pumpKick*p6(0.02,l6.pumpKickSlope,-n6);else if(n6>l6.pumpDeadband*3)c6=-l6.pumpBog*p6(0.03,l6.pumpKickSlope,n6);else c6=N6-B>=l6.pumpRhythm?l6.pumpFlat:-l6.pumpMashPenalty;B=N6;let Y7=Math.max(0,f.speed+c6),E7=f.speed>0.001?Y7/f.speed:1;if(f.vel.x*=E7,f.vel.z*=E7,(f.wobble??0)>0)f.wobble=(f.wobble??0)*l6.wobbleRecover;if(m.events.push({type:"pump",t:N6,down:!0}),c6>0.3&&Y.depth>l6.dryDepth)m.events.push({type:"splash",t:N6,pos:{...f.pos},vel:{x:0,y:1.5,z:0},intensity:I6(c6*0.5,0,0.7),kind:"board"})}else if(_6.type==="pumpRelease"){if(!f.airborne)m.events.push({type:"pump",t:N6,down:!1})}else if(_6.type==="pop"){if(!f.airborne)A6=I6(_6.strength,0,1)}else if(_6.type==="land"){if(f.airborne)R=!0}}if(f.airborne){d(m,a,c);return}$.sample(f.pos.x,f.pos.z,N6,Y),f.depth=Y.depth;let v6=Math.max(Y.normal.y,0.25),V6=-Y.normal.x/v6,g6=-Y.normal.z/v6,i=Math.hypot(V6,g6);if(i>l6.maxSlope)V6*=l6.maxSlope/i,g6*=l6.maxSlope/i;if(!Number.isFinite(V6)||!Number.isFinite(g6))V6=g6=0;let Y6=f.vel.x,J6=f.vel.z,D6=Math.hypot(Y6,J6),q6=f.wobble??0,R6=Y.depth<=l6.dryDepth,s=!1;if(W6){L+=(Q-L)*Math.min(1,E5.steerRate*c);let _6=I6(L+q6*0.55*Math.sin(N6*13.7),-1.2,1.2),x6=b7(l6.turnRate,l6.turnRateFast,p6(7,14,D6))*p6(0.3,3,D6)*(1+l6.pivotBoost*Math.max(0,-H));if(f.yaw=X5(f.yaw-_6*x6*c),D6>l6.swingSpeed&&Y6*Math.sin(f.yaw)+J6*Math.cos(f.yaw)<-0.25*D6){let c6=X5(Math.atan2(Y6,J6)-f.yaw),Y7=Math.abs(Math.abs(c6)-Math.PI)<0.3?Math.abs(_6)>0.1?-Math.sign(_6):1:Math.sign(c6);f.yaw=X5(f.yaw+Y7*Math.min(Math.abs(c6),l6.swingRate*c)),s=!0}let n6=I6(-_6,-1,1)*(0.35+0.65*p6(2,8,D6));if(f.edge+=(n6-f.edge)*Math.min(1,l6.edgeRate*c),f.trim+=(H-f.trim)*Math.min(1,10*c),f.pumping=h6===1&&N6-B<0.4,q6>l6.wobbleSteerWobble&&Math.abs(Q)>l6.wobbleSteerWipe){if(y+=c,y>l6.wobbleSteerTime)ED(m,"caught a rail")}else y=0}else if(f.edge*=Math.max(0,1-5*c),f.trim*=Math.max(0,1-5*c),f.pumping=!1,D6>1){let _6=Math.atan2(Y6,J6);f.yaw=X5(f.yaw+X5(_6-f.yaw)*Math.min(1,2*c))}let M6=Math.sin(f.yaw),x=Math.cos(f.yaw),Q6=Math.cos(f.yaw),B6=-Math.sin(f.yaw),f6=-l6.g*l6.slopeGain*V6,$6=-l6.g*l6.slopeGain*g6;if(!R6){let _6=Y.velocity.x,x6=Y.velocity.z;if(!Number.isFinite(_6)||!Number.isFinite(x6))_6=x6=0;let n6=Math.hypot(_6,x6);if(n6>12)_6*=12/n6,x6*=12/n6;let c6=I6(Y.breaking,0,1),Y7=Y6*_6+J6*x6<0,E7=Y7&&Y.lip&&Y.lip.waveId>=0?p6(0.05,0.7,Y.lip.sinceBreak):1,t=Y7&&W6?b7(1,l6.punchKeep,p6(l6.punchSpeed0,l6.punchSpeed1,D6)):1,o6=c6*(Y7?b7(l6.pushLow,1,p6(l6.pushLift0,l6.pushLift1,Y.height))*E7*t:1);if(f6+=l6.pushBase*_6+l6.pushBreak*o6*(_6-Y6),$6+=l6.pushBase*x6+l6.pushBreak*o6*(x6-J6),W6&&c6>l6.carryBreaking&&n6>0.5){let b6=(Y6*_6+J6*x6)/n6;if(b6<l6.carrySpeed&&D6<l6.carryBelow){let j6=l6.carryRate*p6(l6.carryBreaking,0.5,c6)*(l6.carrySpeed-b6);f6+=j6*_6/n6,$6+=j6*x6/n6}}if(W6&&c6>l6.slamBreaking&&N6-V>l6.slamCooldown){if((Y6-_6)*M6+(J6-x6)*x>l6.slamClosing&&-(_6*M6+x6*x)>1.5&&D6<l6.slamSpeed&&N6-T>0.5)V=N6,Y6*=0.85,J6*=0.85,m.events.push({type:"splash",t:N6,pos:{...f.pos},vel:{x:_6*0.5,y:3.5,z:x6*0.5},intensity:0.9,kind:"board"}),b(m,0.7,"eaten by whitewash")}}let P6=f.vel.y,U6=I6(P6/Math.max(D6,2.5),-0.3,0.3);if(W6&&D6>1.2&&Math.abs(U6)>l6.pumpDeadband){let _6=0;if(h6===1)_6=U6<0?-l6.g*l6.pumpDrive*U6:-l6.g*l6.pumpMash*U6;else if(h6===-1)_6=l6.g*l6.slopeGain*l6.pumpFloat*U6;f6+=_6*Y6/D6,$6+=_6*J6/D6}Y6+=f6*c,J6+=$6*c;let u6=Y6*M6+J6*x,a6=Y6*Q6+J6*B6,u=Math.hypot(u6,a6);if(!s)a6*=Math.exp(-(W6?l6.grip*(1-0.6*q6):l6.gripFree)*c);let j=Math.hypot(u6,a6);if(W6&&j>0.0001){let _6=(j+(u-j)*l6.carveKeep)/j;u6*=_6,a6*=_6}let o=Math.hypot(u6,a6),H6;if(R6)H6=b7(l6.dragDry,l6.dragDamp,p6(0.3,0.9,Y.wetness));else{let _6=W6?1-I6(Y.breaking,0,1):1;H6=l6.dragBase+l6.dragQuad*o*o+l6.dragSlow*_6*p6(l6.slowSpeed0,l6.slowSpeed1,o),H6+=l6.dragSink*_6*p6(l6.sinkDepth0,l6.sinkDepth1,Y.depth)*p6(l6.planeSpeed,l6.sinkSpeed,o),H6+=l6.dragDeep*p6(l6.deepDepth0,l6.deepDepth1,-Y.seabed)}if(W6)H6+=l6.carveDrag*f.edge*f.edge+1.2*q6,H6+=l6.trimDrag*(f.trim<0?-f.trim:-f.trim*p6(4,9,o));else H6+=l6.dragFree;if(o>0.00001){let _6=Math.max(0,1-Math.max(H6,0)*c/o);u6*=_6,a6*=_6,o*=_6}if(o>l6.maxSpeed)u6*=l6.maxSpeed/o,a6*=l6.maxSpeed/o,o=l6.maxSpeed;if(Y6=u6*M6+a6*Q6,J6=u6*x+a6*B6,!Number.isFinite(Y6)||!Number.isFinite(J6))Y6=J6=o=0;let L6=f.pos.x+Y6*c,k6=f.pos.z+J6*c,T6=$.heightAt(L6,k6,N6)+l6.rideHeight,G6=I6((T6-f.pos.y)/c,-15,15),X6=f.vel.y;f.vel.x=Y6,f.vel.z=J6,f.speed=o;let w6=f.attach==="ridden",r=w6&&o>3&&m.run.phase!=="mount"&&X6>l6.launchMinVy&&X6-l6.gAir*c-G6>l6.launchRelV;if(A6!==null)U=A6,E=N6;let F6=I6(Y.breaking,0,1),Z6=0;if(U!==null&&w6)if(N6-E>l6.popHold)U=null;else{let _6=q6>0.5?0.5:1,x6=I6(O,0,l6.popClimbMax);Z6=Math.min((l6.popBase+l6.popStrength*U)*_6+l6.popKeep*x6+l6.popLip*F6*p6(0.5,2.5,x6),l6.popMaxVy);let n6=G6<Z6-0.3;for(let c6=1;n6&&c6<=4;c6++){let Y7=0.07*c6;n6=$.heightAt(L6+Y6*Y7,k6+J6*Y7,N6+Y7)+l6.rideHeight<T6+Z6*Y7-0.5*l6.gAir*Y7*Y7}A6=n6?U:null}else A6=null;if(w6&&(A6!==null||r)){let _6=X6;if(A6!==null||U!==null)_6=Math.max(Z6,r?X6:0);U=null,f.pos.x=L6,f.pos.z=k6,g(m,_6,a.pair.count>=2,F6),f.pos.y=Math.max(T6,f.pos.y+f.vel.y*c),z=f.pos.y,A=-Math.atan(V6*M6+g6*x),m.run.distance+=o*c;return}f.pos.x=L6,f.pos.y=T6,f.pos.z=k6,f.vel.y=b7(X6,G6,0.6),O=Math.max(f.vel.y,O-l6.popClimbDecay*c);let y6=-Math.atan(V6*M6+g6*x)+f.trim*0.05,m6=Math.atan(V6*Q6+g6*B6)*0.85-f.edge*l6.edgeLean+q6*0.2*Math.sin(N6*17.3);if(A+=(y6-A)*Math.min(1,18*c),w+=(m6-w)*Math.min(1,18*c),U2(f.yaw,A,w,f.quat),q6>0)f.wobble=Math.max(0,q6-l6.wobbleDecay*(1+0.5*p6(E5.spreadNeutral,E5.spreadWide,a.pair.spread))*c);if(w6){if(m.run.distance+=o*c,o>m.run.topSpeed)m.run.topSpeed=o;if(k-=c,k<=0&&!R6&&o>4&&Math.abs(f.edge)>0.3){k=0.2;let _6=f.edge>0?1:-1;m.events.push({type:"splash",t:N6,pos:{x:f.pos.x+Q6*0.25*_6,y:f.pos.y,z:f.pos.z+B6*0.25*_6},vel:{x:-Q6*_6*o*0.35,y:1.2+o*0.12,z:-B6*_6*o*0.35},intensity:I6(Math.abs(f.edge)*p6(4,11,o),0,0.8),kind:"rail"})}}}}};var V7=e7.auto,UD=e7.control,T4=e7.mount,eY=e7.throw,P5=e7.board,q1=(D)=>fW(D,!1);var fW=(D,$)=>{let Y=0,X=1,{water:N}=D,K=u2(),M=N.sample(0,0,0),J=(V7.back.y-V7.front.y)/2,L=(V7.front.x+V7.back.x)/2,Q=(V7.front.y+V7.back.y)/2,H=-1,Z=-1,W="left",F=-10,B=!1,O=0,U=0,E=0,R=0,q="out",C=1,I=0,_=0,G=0,P=0,S=0,z=!1,A=0,w=0,V=!1,T=-10,y=-10,k=!1;function v(){Z=-1,W="left",F=-10,B=!1,O=0,U=0,E=0,R=0,q="out",C=1,_=G=P=0,S=0,z=!1,A=0,w=0,V=!1,T=y=-10,k=!1}let l=(g,m,a,c)=>({id:g,x:m,y:a,vx:0,vy:0,startX:m,startY:a,startT:c,force:0.5});function b(g){let m=E,a=Math.sin(m)*J/V7.aspect,c=Math.cos(m)*J,f=Q+R;if(K.count=O,K.front=O===2?l(1,L+a,f-c,g):null,K.back=O>=1?l(2,L-a,f+c,g):null,O===2)K.center.x=L,K.center.y=f,K.spread=J*2,K.angle=m;else if(O===1)K.center.x=L-a,K.center.y=f+c}function p(g,m,a){let c=N.heightAt(g,m,a),f=c;for(let N6=1;N6<=16;N6+=1)f=Math.min(f,N.heightAt(g,m-N6,a));let E6=f+V7.surfFrac*(c-f);for(let N6=0.25;N6<=16;N6+=0.25)if(N.heightAt(g,m-N6,a)<=E6)return N6;return 3}function d(g,m){let a=g.board,c=null;for(let f of m){if(f.height<V7.minWave||f.crestZ<a.pos.z+0.5||a.pos.x<f.xMin||a.pos.x>f.xMax)continue;let E6=(f.crestZ-a.pos.z)/Math.max(a.vel.z+f.speed,1);if(!c||E6<c.tMeet)c={w:f,tMeet:E6}}return c}return{kind:"autopilot",poll(g,m){let a=[],{run:c,board:f,rider:E6}=m;if(c.runTime<H)v();H=c.runTime;let N6=f.attach==="ridden"&&(c.phase==="throw"||c.phase==="mount"||c.phase==="skim"||c.phase==="wave"||c.phase==="air");if(c.phase==="runup"){if(O=0,g-Z>=V7.strideEvery)Z=g,W=W==="left"?"right":"left",a.push({type:"stride",t:g,foot:W,strength:1,rhythm:1});if(N.sample(E6.pos.x+eY.side,E6.pos.z+eY.ahead+0.4,g,M),(M.depth>0.004||M.wetness>=eY.wetness)&&g-F>0.6)F=g,a.push({type:"throwFlick",t:g,speed:2.4,angle:0,vx:0,vy:-2.4})}else if(c.phase==="throw"&&!N6){let W6=f.pos.z-E6.pos.z,A6=(T4.perfectMin+T4.perfectMax)/2;if(!B&&c.phaseTime>=T4.minTime+0.02&&W6<=A6+0.25&&W6>=T4.perfectMin+0.05)B=!0,O=2,E=0,R=0,U=3,b(g),a.push({type:"mountPlace",t:g,front:{x:K.front.x,y:K.front.y},back:{x:K.back.x,y:K.back.y}})}else if(N6&&f.airborne){if(!V)k=!1,O=0;if(!k&&f.airTime>0.12&&(f.vel.y<1.2||$&&f.vel.y>3)){if(k=!0,O=2,E=0,R=0,U=1,b(g),a.push({type:"land",t:g,front:{x:K.front.x,y:K.front.y},back:{x:K.back.x,y:K.back.y}}),Y=0,$){let W6=Math.max(0,f.pos.y-N.heightAt(f.pos.x+f.vel.x*0.5,f.pos.z+f.vel.z*0.5,g+0.5)),A6=(f.vel.y+Math.sqrt(f.vel.y*f.vel.y+2*P5.gAir*W6))/P5.gAir,h6=Math.min(4,Math.floor((A6-V7.spinMargin)*P5.spinRate/Math.PI));if(h6>=1)Y=h6*Math.PI/P5.spinRate,X=f.vel.x>=0?1:-1}}else if(k&&U<=0){if(Y>0)Y-=0.016666666666666666,E=Y>0?X*UD.maxTwist*(P5.spinTwist+0.3):0;let W6=0.12,A6=k4(N,f.pos.x+f.vel.x*W6,f.pos.z+f.vel.z*W6,f.yaw,g),h6=I6((1-P5.airAssist)*-Math.atan(A6)/P5.airPitchRange,-1,1);R+=I6(-h6*UD.maxTrim-R,-0.008333333333333333,0.008333333333333333)}}else if(N6){if(V){for(let Q6 of m.events)if(Q6.type==="land"&&(Q6.airTime??0)>=V7.bigAirTime)S+=1;E=0,R=0,U=2,O=2,A=0}if(O===0)O=2,E=0,R=0,U=2;let W6=f.speed,A6=-N.seabedAt(f.pos.x,f.pos.z),h6=N.wavesAt?N.wavesAt(f.pos.x,g):N.waves(g);N.sample(f.pos.x,f.pos.z,g,M);let v6=M.breaking,V6=q==="out"?d(m,h6):null,g6=V6?f.pos.z+Math.max(f.vel.z,0)*V6.tMeet:0,i=V6!==null&&-N.seabedAt(f.pos.x,g6)<V7.meetDepth&&V6.tMeet<V7.meetTime&&W6-0.55*V6.tMeet>V7.meetSpeed;if(q==="out"){let Q6=V6!==null&&W6-0.55*V6.tMeet<V7.airMinSpeed&&-N.seabedAt(f.pos.x,g6)>1.1,B6=S>=V7.airsBeforeWrap||Q6;if(z=B6&&(V6===null||V6.w.height>=V7.wrapMinWave),A6>V7.wrapDepth||f.pos.z>V7.wrapZ||S>=1&&!i||A6>V7.homeDepth&&!i||W6<V7.wrapSpeed&&f.pos.z>10&&c.phase!=="mount"&&(!V6||V6.tMeet>0.8))q="home",C=f.pos.x>0?-1:1;else if(V6&&B6&&i&&V6.w.height>=V7.wrapMinWave){let f6=V6.w.peakX;C=f6!==void 0?f.pos.x>=f6?1:-1:f.pos.x>0?-1:1;let $6=P5.turnRate*0.85,P6=V6.w.crestZ-p(f.pos.x,V6.w.crestZ,g)-f.pos.z,U6=W6/$6+V6.w.speed*(Math.PI/2/$6)+V7.wrapLead;if(P6<=U6)q="turn",I=V6.w.id,_=0,G=0,P=0}}let Y6=q==="turn"||q==="surf"?h6.find((Q6)=>Q6.id===I)??null:null;if((q==="turn"||q==="surf")&&!Y6)q="home";let J6,D6=0;if(q==="home")if(J6=Math.PI,Math.abs(X5(J6-f.yaw))>1.2)D6=C;else J6=X5(Math.PI+0.22*Math.sin(c.runTime*1.6)*(f.depth>0.12?1:0));else if(q==="turn"&&Y6)if(J6=C*(Math.PI-V7.surfTheta),Math.abs(X5(J6-f.yaw))>0.3)D6=C;else q="surf";else if(q==="surf"&&Y6){let Q6=(f.pos.y-P5.rideHeight)/Math.max(Y6.height,0.3),B6=Y6.breakXMin??1,f6=Y6.breakXMax??-1,$6=B6<=f6?C>0?f6:B6:Y6.peakX??f.pos.x-C*V7.pocketDist,P6=C*(f.pos.x-$6),U6=V7.surfFrac+I6((P6-V7.pocketDist)*V7.pocketGain,-0.2,0.1)-V7.surfSlowDrop*I6((V7.surfFast-W6)/(V7.surfFast-V7.surfSlow),0,1),u6=I6(V7.surfTheta+V7.surfGain*(U6-Q6),0.15,1.45);if(J6=C*(Math.PI-u6),_+=0.016666666666666666,G=Y6.crestZ<f.pos.z-0.3||Q6<0.08?G+0.016666666666666666:0,G>0.6)q="home";P=Q6>0.82&&W6<Y6.speed+1.2?P+0.016666666666666666:0}else if(V6&&V6.tMeet<V7.faceTime)if(z)J6=C*0.35;else{let Q6=V6.w.breakXMin??1,B6=V6.w.breakXMax??-1,f6=V6.w.peakX;J6=(Q6<=B6&&f.pos.x>Q6-1&&f.pos.x<B6+1?f.pos.x-Q6<B6-f.pos.x?-1:1:f6!==void 0?f.pos.x>=f6?1:-1:(V6.w.id+m.run.seed)%2===0?1:-1)*V7.faceAngle}else if(V6&&V6.w.peakX!==void 0&&V6.w.height>=V7.wrapMinWave&&V6.tMeet<6){let Q6=(N.wavesAt?N.wavesAt(f.pos.x,g+V6.tMeet):h6).find((a6)=>a6.id===V6.w.id)??V6.w,B6=V6.w.peakX,f6=f.pos.x>=B6?1:-1,$6=Q6.breakXMin??1,P6=Q6.breakXMax??-1,u6=($6<=P6?f6>0?P6:$6:B6)+f6*(z?V7.pocketWrap:V7.pocketAir);J6=I6(Math.atan2(u6-f.pos.x,Math.max(g6-f.pos.z,4)),-V7.lineMax,V7.lineMax)}else J6=V7.cruiseWeave*Math.sin(c.runTime*1.25+m.run.seed);let q6=D6!==0?-D6:I6(-V7.steerGain*X5(J6-f.yaw),-1,1);if((f.wobble??0)>0.3)q6*=0.5;let R6=HD(N,f.pos.x,f.pos.z,f.vel.x,f.vel.z,g),s=R6/Math.max(W6,2.5),M6=O===2;if(O===2&&s>0.05&&g-T>0.12)M6=!1;else if(O===1&&s<0.02&&g-y>0.1)M6=!0;if(O===2&&Math.abs(s)<0.02&&g-T>P5.pumpRhythm+0.2&&W6>2.5&&W6<9&&U<=0&&D6===0)M6=!1;if((f.wobble??0)>0.2&&O===2&&g-T>0.15)M6=!1;if(O===1&&(f.wobble??0)>0.2&&g-y>0.08)M6=!0;if(c.phase==="mount"||U>0)M6=O===2;if(D6!==0&&Math.abs(E-q6*UD.maxTwist)>0.05)M6=!0;if((q==="surf"||q==="turn")&&Math.abs(E-q6*UD.maxTwist)>0.08)M6=!0;let x=!1;if(q==="out"&&W6>4.5&&U<=0&&!(z&&V6!==null&&V6.tMeet<2)){if(R6>A)A=R6;let Q6=V7.popLook,B6=f.pos.x+f.vel.x*Q6,f6=f.pos.z+f.vel.z*Q6,$6=HD(N,B6,f6,f.vel.x,f.vel.z,g+Q6);if((f.pos.y-P5.rideHeight>0.3*(V6?V6.w.height:1)||f.pos.y>0.45)&&A>V7.popMinRise&&R6>0.05&&$6<V7.popFall*A)x=!0;let U6=V7.ollieLook;if(N.sample(f.pos.x+f.vel.x*U6,f.pos.z+f.vel.z*U6,g+U6,M),M.breaking>0.55&&M.height-f.pos.y<V7.ollieMax&&-M.velocity.z*Math.cos(f.yaw)>1.2&&v6<0.5)x=!0;if(R6<=0){if(w+=0.016666666666666666,w>0.25)A=0}else w=0}else A=0;if(q==="surf"&&Y6&&_>V7.surfMin&&U<=0){if(v6>0.3||Y6.breaking>0.9&&_>1.6||_>V7.surfMax||A6<0.4||Math.abs(f.pos.x)>V7.surfMaxX||P>0.5)x=!0,q="home"}if(x)a.push({type:"pop",t:g,strength:1}),O=0,A=0;else if(M6&&O===1)O=2,T=g,a.push({type:"pumpPress",t:g});else if(!M6&&O===2)O=1,y=g,a.push({type:"pumpRelease",t:g});if(O===2&&U<=0){let Q6=q6*UD.maxTwist;E+=I6(Q6-E,-0.058333333333333334,0.058333333333333334),R+=I6(0-R,-0.005,0.005)}}else O=0;if(U>0)U--;if(V=N6&&f.airborne,O===0)K.count=0,K.front=K.back=null;else b(g);return{pair:K,events:a}},dispose(){}}};var j5=e7.run,H3=e7.throw,x3=e7.mount,DX=j5.startZ;function _1(D,$,Y=0){let X=Math.max(0,-Y),N=Math.max(0,Y);if(N>H3.lateOk)return"late";if(X>H3.earlyGood||N>H3.lateGood)return"ok";if(X>H3.earlyPerfect||N>H3.latePerfect)return"good";return D>=H3.softSpeed&&Math.abs($)<=H3.perfectAngle?"perfect":"good"}function yW(D,$,Y){if(D>x3.goodMax)return null;let X;if($>x3.lateSketchy)X="sketchy";else if(D>=x3.perfectMin&&D<=x3.perfectMax)X="perfect";else X="good";if(Y<x3.spreadMin||Y>x3.spreadMax)X=X==="perfect"?"good":X;return X}var P1=(D)=>{let{water:$}=D,Y=$.sample(0,0,0),X=0,N=!1,K=10,M=0,J=0,L="ok",Q=!1,H=0.3,Z=null,W=null,F=0,B=-1,O=0,U=0,E=!1,R=0;function q(){R=0,X=0,N=!1,K=10,M=0,J=0,L="ok",Q=!1,H=0.3,Z=null,W=null,F=0,B=-1,E=!1}function C(G,P,S){for(let z=0;z<=12;z+=0.5)if($.sample(G,P+z,S,Y),Y.depth>0.004||Y.wetness>=H3.wetness)return z;return 1/0}function I(G,P,S,z){let{board:A,rider:w}=G;W=S,R=P,A.attach="free",A.airborne=!1,A.pos.x=w.pos.x+H3.side,A.pos.z=w.pos.z+H3.ahead,A.pos.y=$.heightAt(A.pos.x,A.pos.z,G.t)+e7.board.rideHeight;let V=S==="perfect"?P+H3.perfectBoost:S==="good"?P+H3.flatBoost:S==="ok"?P+H3.okBoost:P*H3.lateFactor,T=S==="perfect"?0:I6(-z*0.3,-0.22,0.22);A.yaw=T,A.speed=V,A.vel.x=Math.sin(T)*V,A.vel.y=0,A.vel.z=Math.cos(T)*V,A.edge=0,A.trim=0;let y=S==="perfect"?"perfect":S==="good"?"good":S==="ok"?"sketchy":"bad";G.events.push({type:"judgement",t:G.t,what:"throw",grade:y}),G.events.push({type:"splash",t:G.t,pos:{...A.pos},vel:{x:0,y:1.2,z:V*0.3},intensity:0.45,kind:"board"})}function _(G,P){if(G.rider.pose!==P)G.rider.pose=P,G.rider.poseTime=0}return{reset:q,step(G,P,S){let{rider:z,board:A,run:w}=G;z.poseTime+=S;let V=G.t;if(!z.onBoard&&(w.phase==="runup"||w.phase==="throw")){let T=z.vel.z,y=(k)=>{A.attach="ridden";let v=k==="perfect"?x3.keepPerfect:k==="good"?x3.keepGood:x3.keepSketchy,l=Math.max(A.speed,0.5*(A.speed+Math.max(T,R)))*v+(k==="perfect"?x3.perfectBonus:0),b=A.speed>0.001?l/A.speed:0;if(A.vel.x*=b,A.vel.z*=b,A.speed=l,A.yaw*=0.3,A.vel.x=Math.sin(A.yaw)*l,A.vel.z=Math.cos(A.yaw)*l,z.onBoard=!0,B=0,O=z.pos.x-A.pos.x,U=z.pos.z-A.pos.z,_(G,k==="sketchy"?"stumble":"jumpOn"),k==="sketchy")A.wobble=Math.max(A.wobble??0,0.3);G.events.push({type:"judgement",t:V,what:"mount",grade:k}),G.events.push({type:"splash",t:V,pos:{...A.pos},vel:{x:0,y:2,z:l*0.45},intensity:k==="perfect"?0.75:0.55,kind:"board"})};if(w.phase==="runup"){if(K+=S,P.pair.count>0)N=!0;for(let k of P.events)if(k.type==="stride")N=!0,X=b7(X,I6(k.rhythm,0,1),0.45),K=0;else if(k.type==="throwFlick"&&A.attach==="held"){N=!0;let v=C(z.pos.x+H3.side,z.pos.z+H3.ahead,V);if(v<=0)I(G,T,_1(k.speed,k.angle,J),k.angle),_(G,"throw");else if(v<=H3.bufferDist)Z=k,L=_1(k.speed,k.angle,-v/Math.max(T,3))}}else{for(let k of P.events)if(k.type==="mountPlace")Q=!0,H=Math.hypot((k.front.x-k.back.x)*e7.input.defaultAspect,k.front.y-k.back.y);if(P.pair.count>=2&&!Q)Q=!0,H=P.pair.spread;if(Q&&A.attach==="free"&&w.phaseTime>=x3.minTime){let k=yW(A.pos.z-z.pos.z,F,H);if(k)y(k)}}if(!z.onBoard)if(w.phase==="runup"){M+=((K<j5.rhythmHold?X:0)-M)*Math.min(1,4*S);let k=N?j5.capMax*(j5.autoFrac+(1-j5.autoFrac)*M):j5.jog;if(T=T<k?Math.min(k,T+j5.accel*S):Math.max(k,T-j5.decay*S),A.attach==="held"){let v=C(z.pos.x+H3.side,z.pos.z+H3.ahead,V);if(J=v<=0?J+S:0,Z){if(v<=0)I(G,T,L,Z.angle),Z=null,_(G,"throw");else if(v>H3.bufferDist+2)Z=null}if(A.attach==="held")if(J>H3.lateOk||z.pos.z>j5.autoThrowZ)I(G,T,"late",0),_(G,"throw");else _(G,"run")}}else{if(z.pose==="throw"&&z.poseTime>0.22)_(G,"run");let k=A.pos.z-z.pos.z;if(R<=0)R=T;if(T=Math.min(T+6*S,Math.max(T,R+H3.chase)),k<x3.perfectMin){if(T=Math.min(T,Math.max(A.speed+(k-0.1)*4,0)),F+=S,F>x3.lateGrace||A.speed<1.2)y("sketchy")}else if(w.phaseTime>x3.timeout)if(k<=x3.reachMax)y("sketchy");else ED(G,"missed the board")}if(!z.onBoard&&G.run.phase!=="wipeout"&&!G.events.some((k)=>k.type==="wipeout")){z.vel.x=0,z.vel.y=0,z.vel.z=T;let k=z.stride;if(z.stride=(z.stride+T*S/j5.strideLength)%1,Math.floor(k*2)!==Math.floor(z.stride*2)){let v=z.stride<0.5?"left":"right";if(G.events.push({type:"footstep",t:V,foot:v,pos:{...z.pos}}),$.sample(z.pos.x,z.pos.z,V,Y),Y.depth>0.01)G.events.push({type:"splash",t:V,pos:{...z.pos},vel:{x:0,y:1.5,z:T*0.3},intensity:I6(0.2+Y.depth*2,0,0.6),kind:"board"})}z.pos.z+=T*S,z.pos.y=$.seabedAt(z.pos.x,z.pos.z),QD(0,z.quat),z.crouch=z.pose==="throw"?0.45:0.1,z.lean=0}}if(z.onBoard){let T=0,y=0,k=0;if(B>=0){B+=S;let d=I6(B/x3.jumpTime,0,1),g=1-p6(0,1,d);if(T=O*g,k=U*g,y=x3.jumpHeight*Math.sin(Math.PI*d),d>=1)B=-1}z.pos.x=A.pos.x+T,z.pos.y=A.pos.y+y,z.pos.z=A.pos.z+k,z.vel.x=A.vel.x,z.vel.y=A.vel.y,z.vel.z=A.vel.z,QD(A.yaw,z.quat),z.lean=A.edge;let v=A.wobble??0,l=w.wrapped===!0&&A.depth<0.12&&A.vel.z<0;if(w.phase==="summary"||l)_(G,"glide");else if(A.airborne)_(G,"air");else if(z.pose==="air")_(G,v>0.5?"stumble":"land");else if((z.pose==="jumpOn"||z.pose==="land")&&z.poseTime<0.4);else if(v>0.3)_(G,"stumble");else if(z.pose==="stumble"&&z.poseTime<0.3);else if(Math.abs(A.edge)>0.35)_(G,"carve");else _(G,A.pumping?"pump":"ride");let b=G.input.count===1&&G.input.front===null,p=z.pose==="pump"?0.78:z.pose==="air"?0.6:z.pose==="jumpOn"||z.pose==="land"?0.85:z.pose==="stumble"?0.55:z.pose==="glide"?0.15:z.pose==="carve"?0.5:b?0.15:0.35;z.crouch+=(p-z.crouch)*I6(S*10,0,1)}else if(w.phase==="wipeout"||w.phase==="summary"||w.ending){if(w.phase==="wipeout")_(G,"wipeout");if(!E)E=!0,B=-1;let T=Math.max($.heightAt(z.pos.x,z.pos.z,V),$.seabedAt(z.pos.x,z.pos.z));if(z.vel.y-=9.8*S,z.pos.x+=z.vel.x*S,z.pos.y+=z.vel.y*S,z.pos.z+=z.vel.z*S,z.pos.y<=T){z.pos.y=T,z.vel.y=0;let y=Math.max(0,1-3.5*S);z.vel.x*=y,z.vel.z*=y}z.crouch+=(0.7-z.crouch)*I6(S*8,0,1),z.lean*=Math.max(0,1-4*S)}}}};var k7=e7.score;function I1(){try{return typeof localStorage<"u"?localStorage:null}catch{return null}}function A1(){let D={score:0,distance:0,airTime:0,airHeight:0};try{let $=I1()?.getItem(k7.storageKey);if(!$)return D;let Y=JSON.parse($);for(let X of Object.keys(D)){let N=Y[X];if(typeof N==="number"&&Number.isFinite(N)&&N>0)D[X]=N}}catch{}return D}function bW(D){try{I1()?.setItem(k7.storageKey,JSON.stringify(D))}catch{}}function s5(D,$){D.flow+=$;while(D.flow>=1&&D.multiplier<k7.maxMultiplier)D.flow-=1,D.multiplier+=1;if(D.multiplier>=k7.maxMultiplier&&D.flow>1)D.flow=1;if(D.flow<0)D.flow=0}function z4(D){D.multiplier=1,D.flow=0,D.combo=0}function V1(D,$,Y,X){let N=D==="perfect"?k7.landPerfect:D==="good"?k7.landGood:D==="sketchy"?k7.landSketchy:0;if(D==="bad")return 0;if(D==="sketchy")return N;return Math.round((N*(1+$)+k7.landPerMetre*Y)*(1+k7.comboStep*Math.max(0,X-1)))}function k1(D){let $=D.water,Y=0,X=0,N=0,K=-1,M=0,J=0,L=[],Q=A1(),H=0,Z=!0,W=0,F=0,B=1,O=0,U=0,E=0,R=0,q=0;return{stats:()=>({bestAirHeight:W,bestAirTime:F,maxMultiplier:B,previousBest:Q.score}),commit(C){let I={score:Math.max(Q.score,C.score.total),distance:Math.max(Q.distance,C.run.distance),airTime:Math.max(Q.airTime,F),airHeight:Math.max(Q.airHeight,W)};bW(I)},reset(C){if(Q=A1(),Q.score>C.score.best)C.score.best=Q.score;H=C.board.pos.y,Z=!0,W=0,F=0,B=C.score.multiplier,O=0,U=0,E=0,R=0,q=0,Y=X=N=0,K=-1,M=J=0,L.length=0},step(C,I,_){let{score:G,board:P,run:S}=C,z=C.t,A=(v,l,b,p)=>{let d=Math.round(l);if(v==="distance")G.distancePoints+=d;else G.trickPoints+=d;C.events.push({type:"score",t:z,kind:v,points:d,label:b,grade:p})},w=P.attach==="ridden";if(w){G.distancePoints+=P.speed*_*k7.perMetre*G.multiplier;let v=k7.flowRate*p6(k7.flowSpeedMin,k7.flowSpeedFull,P.speed);if(v>0)s5(G,v*_);else if(P.speed<k7.flowDrainSpeed&&!P.airborne)s5(G,-k7.flowDrain*_)}let V=!1,T=C.events.length;for(let v=0;v<T;v++){let l=C.events[v];if(l.type==="judgement"){if(l.what==="throw")if(l.grade==="perfect")A("perfectThrow",k7.perfectThrow,"PERFECT THROW!",l.grade),s5(G,k7.flowBonus);else if(l.grade==="good")A("goodThrow",k7.goodThrow,"GOOD THROW",l.grade);else if(l.grade==="sketchy")A("stumble",0,"OK THROW",l.grade);else A("stumble",0,"LATE THROW",l.grade);else if(l.what==="mount")if(l.grade==="perfect")A("cleanMount",k7.cleanMount,"CLEAN MOUNT!",l.grade),s5(G,k7.flowBonus);else if(l.grade==="good")A("sloppyMount",k7.goodMount,"GOOD MOUNT",l.grade);else A("stumble",0,"LATE MOUNT",l.grade),z4(G)}else if(l.type==="launch")H=l.pos.y,Z=!1;else if(l.type==="land"){V=!0,Z=!0;let b=l.airTime??0;if(b>F)F=b;if((l.height??0)>W)W=l.height??0;if(b<e7.landing.hopTime&&l.grade!=="sketchy"&&l.grade!=="bad")continue;if(l.grade==="perfect"||l.grade==="good"){G.combo+=1,s5(G,l.grade==="perfect"?k7.flowPerfectLanding:k7.flowGoodLanding),A("cleanLanding",V1(l.grade,b,l.distance??0,G.combo),l.grade==="perfect"?"CLEAN LANDING!":"LANDED",l.grade);let p=l.spin??0;if(p>0)A("spin",k7.spin*Math.pow(p,k7.spinPow)*(1+k7.comboStep*(G.combo-1))*G.multiplier,`${p*180}!`,l.grade),s5(G,k7.flowSpin*p)}else if(l.grade==="sketchy")z4(G),A("sketchyLanding",V1(l.grade,b,0,1),"SKETCHY!",l.grade)}else if(l.type==="wipeout")z4(G)}if(w&&P.airborne&&!Z&&P.vel.y<=0){Z=!0;let v=P.pos.y-H;if(v>W)W=v;if(v>=k7.airMinHeight)A("air",k7.airPerMetreHigh*v,v>=1.6?"BIG AIR!":"AIR!")}let y=P.wobble??0;if(w&&!V&&y>q+0.3&&S.phase!=="throw"&&S.phase!=="mount")z4(G),A("stumble",0,"WOBBLE!","sketchy");if(q=y,w&&!P.airborne){if(P.pos.z>O)O=P.pos.z;if(!S.wrapped&&O>=k7.wrapMinOut&&P.vel.z<-1.5){if(S.phase==="wave")U+=_;if(U>=k7.wrapWaveTime&&P.pos.z<=O-k7.wrapBack)S.wrapped=!0,s5(G,k7.flowWrap),A("wrap",k7.wrap,"WRAP!","perfect")}if(S.phase==="wave"&&P.pos.y>k7.soulLift&&Math.abs(P.vel.y)<k7.soulVy&&P.speed>k7.soulSpeed){if(E+=_,E>=k7.soulTime&&z>=R)R=z+k7.soulCooldown,E=0,A("soulCarve",k7.soulCarve,"SOUL CARVE!","perfect")}else E=Math.max(0,E-2*_)}let k=!1;if(w&&!P.airborne&&S.phase==="wave"&&P.pos.y>0.3&&$.wavesAt)for(let v of $.wavesAt(P.pos.x,z)){if(v.id<0)continue;let l=v.crestZ-P.pos.z;if(l<-0.5||l>7)continue;if(v.id===K)M+=_;else K=v.id,M=0;if(M>=k7.linkTime&&!L.includes(v.id)){if(L.push(v.id),L.length>1)J+=1,s5(G,k7.flowLink),A("link",k7.link*J*G.multiplier,`LINK ×${J+1}`,"perfect")}let b=v.breakXMin??1,p=v.breakXMax??-1;if(b<=p&&b>-9000){let d=P.pos.x>b&&P.pos.x<p,g=Math.min(Math.abs(P.pos.x-b),Math.abs(P.pos.x-p));if(!d&&g<k7.pocketLead&&P.speed>k7.soulSpeed)k=!0}break}if(k){if(X=0,Y+=_,Y>=k7.pocketTick)Y-=k7.pocketTick,N+=1,s5(G,k7.flowPocket),A("pocket",k7.pocket*N*G.multiplier,N>=4?"DEEP POCKET!":"POCKET!",N>=4?"perfect":"good")}else if(w&&!P.airborne){if(X+=_,X>k7.pocketGrace)Y=N=0}if(G.multiplier>B)B=G.multiplier;if(G.total=Math.round(G.distancePoints+G.trickPoints),G.total>G.best)G.best=G.total}}}var U3=e7.state,$X=e7.board.rideHeight;function T1(D,$){return{t:0,tick:0,timeScale:1,run:{phase:"menu",phaseTime:0,runTime:0,seed:D,spot:$,distance:0,topSpeed:0,airs:0,summary:null,wrapped:!1},board:{pos:j3(),vel:j3(),quat:LD(),speed:0,yaw:0,edge:0,trim:0,pumping:!1,airborne:!1,airTime:0,depth:0,attach:"held",wobble:0},rider:{pos:j3(),vel:j3(),quat:LD(),pose:"idle",poseTime:0,crouch:0,lean:0,stride:0,onBoard:!1,stance:"regular"},score:{total:0,distancePoints:0,trickPoints:0,multiplier:1,flow:0,combo:0,best:0},input:u2(),events:[]}}var z1=(D)=>{let{water:$}=D,Y=T1(D.seed,D.spot),X=P1(D),N=R1(D),K=k1(D),M=[X,N,K],J=$.sample(0,0,0),L={pair:u2(),events:[]},Q=0,H=0,Z=0,W="",F=0,B=!1,O=!1,U=null,E=0,R=new Map,q=[],C=null;function I(k){let v=Y.run.phase;if(v===k)return;Y.run.phase=k,Y.run.phaseTime=0,Y.events.push({type:"phase",t:Y.t,from:v,to:k})}function _(){let k=K.stats();return{distance:Y.run.distance,topSpeed:Y.run.topSpeed,airs:Y.run.airs,bestAirTime:Math.max(Q,C?0:k.bestAirTime),trickPoints:Y.score.trickPoints,bonuses:q.slice(),total:Y.score.total,newBest:Y.score.total>F&&Y.score.total>0,bestAirHeight:C?C.bestAirHeight:k.bestAirHeight,maxMultiplier:C?C.maxMultiplier:k.maxMultiplier,previousBest:F,endReason:W}}function G(){let k=Y.score.best,v=Y.t,l=Y.tick;Object.assign(Y,T1(Y.run.seed,Y.run.spot)),Y.t=v,Y.tick=l,Y.score.best=k,Y.run.phase="runup",Y.rider.pos=j3(0,$.seabedAt(0,DX),DX),Y.rider.vel.z=e7.run.jog,Y.rider.pose="run",Q=0,H=0,Z=0,W="",B=!1,C=null,q.length=0;for(let b of M)b.reset(Y);F=Math.max(Y.score.best,K.stats().previousBest),N.step(Y,L,0)}function P(){let k=Y.board;if(k.depth<U3.waveDepth)return!1;if(k.pos.y-$X>U3.waveLift)return!0;return $.sample(k.pos.x,k.pos.z,Y.t,J),Math.hypot(J.normal.x,J.normal.z)/Math.max(J.normal.y,0.2)>U3.waveSlope}function S(){let k=Y.rider.pos.x,v=$.wavesAt?$.wavesAt(k,Y.t):$.waves(Y.t);for(let l of v){let b=R.get(l.id)??!1,p=l.breaking>0.5;if(p&&!b&&l.height>0.2&&l.crestZ>4)Y.events.push({type:"waveBreak",t:Y.t,pos:{x:k,y:$.heightAt(k,l.crestZ,Y.t),z:l.crestZ},size:l.height});R.set(l.id,p)}if(R.size>64)R.clear()}function z(k,v=!0){let{run:l,rider:b,board:p}=Y;if(W=k,l.ending={reason:k,time:0},b.onBoard){let g=Math.sin(p.yaw),m=Math.cos(p.yaw),a=b.stance==="goofy"?-1:1;if(k==="sank")b.vel.x=p.vel.x*0.5+m*a*1,b.vel.y=1.6,b.vel.z=p.vel.z*0.5-g*a*1;else{let c=k==="stalled"?3.4:2.2;b.vel.x=g*c-m*a*0.6,b.vel.y=0,b.vel.z=m*c+g*a*0.6}}if(b.onBoard=!1,b.pose=k==="sank"||k==="stalled"?"stumble":"glide",b.poseTime=0,p.attach==="ridden")p.attach="free";if(p.airborne=!1,p.airTime=0,p.pumping=!1,p.wobble=0,k==="sank"||k==="stalled"){let g=k==="stalled"?0.35:0.5;p.vel.x*=g,p.vel.z*=g,p.speed*=g}if(!v)return;let d=Y.t;if(k==="sank")Y.events.push({type:"score",t:d,kind:"wipeout",points:0,label:"SUNK!",grade:"bad"}),Y.events.push({type:"splash",t:d,pos:{...p.pos},vel:{x:p.vel.x*0.3,y:2.2,z:p.vel.z*0.3},intensity:0.7,kind:"board"});else if(k==="stalled")Y.events.push({type:"score",t:d,kind:"stumble",points:0,label:p.depth>0.05?"BOGGED!":"STALLED!",grade:"sketchy"}),Y.events.push({type:"splash",t:d,pos:{...p.pos},vel:{x:p.vel.x,y:1.4,z:p.vel.z},intensity:0.8,kind:"board"});else if(k==="glide-out")Y.events.push({type:"score",t:d,kind:"wrap",points:0,label:"NICE RIDE!",grade:"good"})}function A(k){let v=Y.run.ending;if(!v)return;let l=v.time;v.time+=k;let{rider:b,t:p}=Y,d=(g)=>l<g&&v.time>=g;if(v.reason==="sank"){if(d(U3.endingSplashAt)){let g={x:b.pos.x,y:$.heightAt(b.pos.x,b.pos.z,p),z:b.pos.z};Y.events.push({type:"splash",t:p,pos:g,vel:{x:b.vel.x*0.4,y:3,z:b.vel.z*0.4},intensity:0.85,kind:"wipeout"})}}else{let g=d(U3.endingStepAt);if(g||d(U3.endingStep2At)){if(Y.events.push({type:"footstep",t:p,foot:g?"right":"left",pos:{...b.pos}}),$.sample(b.pos.x,b.pos.z,p,J),J.depth>0.01)Y.events.push({type:"splash",t:p,pos:{...b.pos},vel:{x:b.vel.x*0.3,y:1.5,z:b.vel.z*0.3},intensity:I6(0.2+J.depth*2,0,0.6),kind:"board"})}}}function w(k){if(!Y.run.ending&&Y.rider.onBoard)z(k,!1);W=k,I("summary")}function V(k){let{run:v,board:l}=Y;for(let b of Y.events)if(b.type==="judgement"&&b.what==="throw"&&v.phase==="runup")I("throw");else if(b.type==="judgement"&&b.what==="mount"&&v.phase==="throw")I("mount");else if(b.type==="launch"&&v.phase!=="wipeout"&&v.phase!=="summary"){if(E=b.vel.y,2*b.vel.y/e7.board.gAir>=U3.airPhaseTime)I("air")}else if(b.type==="land"){let p=b.airTime??0;if(p>=e7.landing.hopTime)v.airs+=1;if(p>Q)Q=p;if(v.phase==="air")H=0,I(P()?"wave":"skim")}else if(b.type==="wipeout"&&v.phase!=="summary"&&v.phase!=="wipeout")W=b.reason,I("wipeout");if(l.airborne&&l.attach==="ridden"&&(v.phase==="skim"||v.phase==="wave"||v.phase==="mount")){if(l.airTime>=U3.airPhaseLate)I("air");return}switch(v.phase){case"mount":if(v.phaseTime>0.5)I("skim");break;case"skim":case"wave":{if(v.ending){if(A(k),v.ending.time>=U3.endingTime)I("summary");break}let b=P();if(v.phase==="skim"){if(b)H=0,I("wave")}else if(H=b?0:H+k,H>U3.waveOff)I("skim");if(Z=l.speed<U3.stallSpeed?Z+k:0,Z>U3.stallTime&&v.phaseTime>0.25)z(v.wrapped?"glide-out":l.depth>0.4?"sank":"stalled");break}case"wipeout":if(v.phaseTime>U3.wipeoutTime)I("summary");break;default:break}}function T(k,v){let l=$.waves(k).filter((c)=>c.height>0.2&&c.crestZ>14&&c.crestZ<110&&v>=c.xMin&&v<=c.xMax),b=l.find((c)=>c.crestZ>22)??l[0]??null,p=b?b.crestZ:35,d=-1/0,g=p;for(let c=-6;c<=6;c+=0.25){let f=$.heightAt(v,g+c,k);if(f>d)d=f,p=g+c}let m=p-3,a=-1/0;for(let c=0.6;c<=9;c+=0.2){let f=p-c,E6=($.heightAt(v,f+0.3,k)-$.heightAt(v,f-0.3,k))/0.6,N6=$.heightAt(v,f,k),W6=E6+(N6>0.35*d?0.05:0);if(W6>a)a=W6,m=f}return{crestZ:p,faceZ:m,crestH:d}}let y={state:Y,step(k,v){if(Y.events.length=0,Y.t+=k,Y.tick+=1,Y.run.phaseTime+=k,Y.run.phase!=="summary"&&Y.run.phase!=="menu")Y.run.runTime+=k;if(Y.input=v.pair,Y.run.phase==="menu"){if(U!==null)Y.t=U;else if($.sets.runStart)Y.t=$.sets.runStart(Y.t);G(),Y.events.push({type:"reset",t:Y.t,reason:"restart"},{type:"phase",t:Y.t,from:"menu",to:"runup"})}let l=v.events.some((a)=>a.type==="tap");if(Y.run.phase==="summary"){if(N.step(Y,L,k),X.step(Y,L,k),A(k),Y.run.phaseTime>U3.restartDelay&&l)y.restart();return}if(Y.run.ending)v=L;if(Y.run.phase==="wipeout"&&Y.run.phaseTime>U3.restartDelay&&l){y.restart();return}X.step(Y,v,k);let b=Y.board.pos.x,p=Y.board.pos.y,d=Y.board.pos.z;if(N.step(Y,v,k),Y.rider.onBoard)Y.rider.pos.x+=Y.board.pos.x-b,Y.rider.pos.y+=Y.board.pos.y-p,Y.rider.pos.z+=Y.board.pos.z-d;V(k),S(),K.step(Y,v,k);for(let a of Y.events)if(a.type==="score"&&a.kind!=="distance"&&a.points>0)q.push({label:a.label,points:a.points});if(Y.run.phase==="summary"){if(Y.run.summary=_(),!B&&!O)K.commit(Y)}let g=1,m=Y.board;if(m.airborne&&m.attach==="ridden"&&Y.run.phase==="air"){let a=I6((E-U3.slowMoVy0)/(U3.slowMoVy1-U3.slowMoVy0),0,1),c=1-I6((Math.abs(m.vel.y)-U3.slowMoApex0)/(U3.slowMoApex1-U3.slowMoApex0),0,1);g=1-(1-U3.slowMoScale)*a*c*c*(3-2*c)}if(Y.timeScale+=(g-Y.timeScale)*Math.min(1,k*14),Math.abs(Y.timeScale-1)<0.002)Y.timeScale=1},restart(k,v){if(k!==void 0)Y.run.seed=k;if(v!==void 0)U=v!==null&&Number.isFinite(v)?v:null;let l=Y.run.phase;if(U!==null)Y.t=U;else if($.sets.runStart)Y.t=$.sets.runStart(Y.t);G(),Y.events.push({type:"reset",t:Y.t,reason:"restart"},{type:"phase",t:Y.t,from:l,to:"runup"})},setReplay(k){O=k},applyCheckpoint(k){let{board:v,rider:l,run:b,score:p}=Y;if(b.phase==="menu")return 0;let d=b.phase!==k.phase||v.attach!==k.attach||l.onBoard!==k.onBoard||v.airborne!==k.airborne,g=(f,E6,N6)=>Math.abs(Math.round(f*N6)-E6),m=g(v.yaw,k.yaw,1e4);if(m>31416)m=62832-m;let a=Math.max(g(v.pos.x,k.bx,100),g(v.pos.y,k.by,100),g(v.pos.z,k.bz,100),g(v.vel.x,k.vx,100),g(v.vel.y,k.vy,100),g(v.vel.z,k.vz,100),m);if(!k.onBoard)a=Math.max(a,g(l.pos.x,k.rx,100),g(l.pos.z,k.rz,100),g(l.vel.z,k.rv,100));let c=0;if(d||a>2){if(c=d?2:1,d){if(b.phase==="summary"||b.phase==="wipeout")b.summary=null,l.pose=k.onBoard?"ride":"run",l.poseTime=0;if(v.attach=k.attach,v.airborne=k.airborne,l.onBoard=k.onBoard,k.onBoard)b.ending=null;I(k.phase)}let f=k.bx/100-v.pos.x,E6=k.by/100-v.pos.y,N6=k.bz/100-v.pos.z;if(v.attach!=="held")v.pos.x+=f,v.pos.y+=E6,v.pos.z+=N6,v.vel.x=k.vx/100,v.vel.y=k.vy/100,v.vel.z=k.vz/100,v.yaw=k.yaw/1e4,v.speed=Math.hypot(v.vel.x,v.vel.z);if(k.onBoard)l.pos.x+=f,l.pos.y+=E6,l.pos.z+=N6;else l.pos.x=k.rx/100,l.pos.z=k.rz/100,l.pos.y=$.seabedAt(l.pos.x,l.pos.z),l.vel.z=k.rv/100;if(d){if(N.reset(Y),k.onBoard)X.reset(Y)}}if(b.airs!==k.airs||p.total!==k.total||b.wrapped===!0!==k.wrapped){if(c===0)c=1;b.airs=k.airs,b.wrapped=k.wrapped,p.trickPoints+=k.total-p.total,p.total=k.total}if(Math.abs(b.distance*100-k.dist)>50)b.distance=k.dist/100;return c},endReplay(k){if(Y.run.phase!=="summary")w(W||"replay"),Y.board.airborne=!1;let v=Y.run.summary??_();Y.run.summary={...v,total:k.total,distance:k.distance,airs:k.airs,bestAirTime:k.bestAirTime,topSpeed:k.topSpeed,trickPoints:k.trickPoints,newBest:!1},Y.score.total=k.total,Y.score.trickPoints=k.trickPoints,Y.score.distancePoints=Math.max(0,k.total-k.trickPoints),Y.run.distance=k.distance,Y.run.airs=k.airs,Y.run.topSpeed=k.topSpeed},setPhase(k,v){let l=Y.run.phase;if(v!==void 0)Y.t=v;G(),B=!0,Y.events.length=0,Y.events.push({type:"reset",t:Y.t,reason:"teleport"});let{rider:b,board:p,run:d,score:g}=Y,m=Y.t,a=(c,f,E6,N6,W6)=>{p.attach="ridden",b.onBoard=!0,p.pos=j3(c,$.heightAt(c,f,m)+$X,f),p.speed=E6,p.yaw=N6,p.edge=W6,p.vel=j3(Math.sin(N6)*E6,0,Math.cos(N6)*E6),$.sample(c,f,m,J),p.depth=J.depth;let A6=0.4,h6=Math.sin(N6),v6=Math.cos(N6),V6=($.heightAt(c+h6*A6,f+v6*A6,m)-$.heightAt(c-h6*A6,f-v6*A6,m))/(2*A6),g6=($.heightAt(c+v6*A6,f-h6*A6,m)-$.heightAt(c-v6*A6,f+h6*A6,m))/(2*A6);U2(N6,-Math.atan(I6(V6,-1.5,1.5)),Math.atan(I6(g6,-1.5,1.5))*0.85-W6*e7.board.edgeLean,p.quat),b.pos={...p.pos},b.vel={...p.vel},QD(N6,b.quat),b.lean=W6,b.crouch=0.35,d.distance=Math.max(0,f),d.topSpeed=Math.max(E6,9)};switch(k){case"menu":case"runup":b.pos.z=-12,b.pos.y=$.seabedAt(0,-12),b.vel.z=7,b.stride=0.3,N.step(Y,L,0);break;case"throw":b.pos.z=-0.3,b.pos.y=$.seabedAt(0,-0.3),b.vel.z=8,b.pose="throw",b.poseTime=0.12,b.stride=0.55,b.crouch=0.45,p.attach="free",p.pos=j3(-0.35,$.heightAt(-0.35,1.2,m)+$X,1.2),p.speed=10,p.vel=j3(0,0,10),p.yaw=0,U2(0,0,0,p.quat),Y.events.push({type:"judgement",t:m,what:"throw",grade:"perfect"}),Y.events.push({type:"score",t:m,kind:"perfectThrow",points:100,label:"PERFECT THROW!",grade:"perfect"}),Y.events.push({type:"splash",t:m,pos:{...p.pos},vel:j3(0,1.2,3),intensity:0.45,kind:"board"}),g.trickPoints=100,g.flow=0.25;break;case"mount":a(0,5,9.5,0,0),b.pose="jumpOn",b.poseTime=0.15,b.crouch=0.8,Y.events.push({type:"judgement",t:m,what:"mount",grade:"perfect"}),Y.events.push({type:"score",t:m,kind:"cleanMount",points:100,label:"CLEAN MOUNT!",grade:"perfect"}),Y.events.push({type:"splash",t:m,pos:{...p.pos},vel:j3(0,2,4),intensity:0.7,kind:"board"}),g.trickPoints=200,g.flow=0.5;break;case"skim":a(0,14,10.5,0,0),b.pose="ride",g.distancePoints=180,g.trickPoints=200,g.multiplier=2,g.flow=0.6;break;case"wave":{let c=T(m,-1.5);a(-1.5,c.faceZ,8.5,0.55,0.7),b.pose="carve",b.crouch=0.5,g.distancePoints=620,g.trickPoints=200,g.multiplier=3,g.flow=0.4;break}case"air":{let f=T(m,0).crestZ-0.4;a(0,f,8,0.25,0);let E6=p.pos.y;p.airborne=!0,p.airTime=0.45,p.pos.y+=1.9,p.vel.y=1,U2(0.25,-0.2,0.15,p.quat),b.pos={...p.pos},b.vel={...p.vel},b.pose="air",b.crouch=0.6,g.distancePoints=1184,g.trickPoints=600,g.multiplier=6,g.flow=0.35,g.combo=1,Y.events.push({type:"launch",t:m,pos:j3(0,E6,f),vel:{...p.vel}}),Y.events.push({type:"splash",t:m,pos:j3(0,E6,f),vel:j3(0,4,0),intensity:1,kind:"lip"});break}case"wipeout":a(0,20,3,0.4,0),b.onBoard=!1,p.attach="free",b.pose="wipeout",b.vel=j3(p.vel.x*0.75+Math.cos(p.yaw)*1.8,2.4,p.vel.z*0.75-Math.sin(p.yaw)*1.8),W="debug",Y.events.push({type:"wipeout",t:m,pos:{...p.pos},reason:"debug"});break;case"summary":a(0,12,2.5,2.6,0.2),b.crouch=0.15,z("glide-out",!1),d.ending={reason:"glide-out",time:2},p.speed=0,p.vel=j3(0,0,0),b.pos.x+=Math.sin(p.yaw)*0.55-Math.cos(p.yaw)*0.25,b.pos.z+=Math.cos(p.yaw)*0.55+Math.sin(p.yaw)*0.25,b.pos.y=Math.max($.heightAt(b.pos.x,b.pos.z,m),$.seabedAt(b.pos.x,b.pos.z)),b.vel=j3(0,0,0),d.distance=82.9,d.topSpeed=11.4,d.airs=2,d.runTime=21,d.wrapped=!0,Q=0.9,W="glide-out",C={bestAirHeight:1.8,maxMultiplier:6},g.distancePoints=1184,g.trickPoints=600,g.multiplier=6,g.flow=0.2,q.push({label:"PERFECT THROW!",points:100},{label:"CLEAN MOUNT!",points:100},{label:"CLEAN LANDING!",points:400});break}if(g.total=Math.round(g.distancePoints+g.trickPoints),g.best=Math.max(g.best,g.total),d.phase=k==="menu"?"runup":k,d.phaseTime=0,N.reset(Y),K.reset(Y),k==="summary")d.summary=_();Y.events.push({type:"phase",t:m,from:l,to:d.phase})}};return y};var hW=[1];var KX=12,S1=["morningGlass","goldenHour","southSwell"],w1=["menu","runup","throw","mount","skim","wave","air","wipeout","summary"],j1=["held","free","ridden"];var c7=(D,$,Y)=>{let X=Math.round(D);return Number.isFinite(X)?(X<$?$:X>Y?Y:X)+0:$},CD=(D)=>c7(D*255,0,255),C2=(D)=>c7(D*4095,0,4095),g3={stride:0,throwFlick:1,mountPlace:2,pumpPress:3,pumpRelease:4,pop:5,land:6,release:7,tap:8},v1=[[1,1,1],[2,2],[2,2,2,2],[],[],[1],[2,2,2,2],[],[1,1]];function xW(D){switch(D.type){case"stride":return[g3.stride,D.foot==="right"?1:0,CD(D.strength),CD(D.rhythm)];case"throwFlick":return[g3.throwFlick,c7(D.speed*1000,0,65535),c7(D.angle*1e4,-32768,32767)+32768];case"mountPlace":return[g3.mountPlace,C2(D.front.x),C2(D.front.y),C2(D.back.x),C2(D.back.y)];case"pumpPress":return[g3.pumpPress];case"pumpRelease":return[g3.pumpRelease];case"pop":return[g3.pop,CD(D.strength)];case"land":return[g3.land,C2(D.front.x),C2(D.front.y),C2(D.back.x),C2(D.back.y)];case"release":return[g3.release];case"tap":return[g3.tap,CD(D.x),CD(D.y)]}}function gW(D,$){let Y=D[1]??0,X=D[2]??0,N=D[3]??0,K=D[4]??0;switch(D[0]){case g3.stride:return{type:"stride",t:$,foot:Y?"right":"left",strength:X/255,rhythm:N/255};case g3.throwFlick:{let M=Y/1000,J=(X-32768)/1e4;return{type:"throwFlick",t:$,speed:M,angle:J,vx:Math.sin(J)*M,vy:-Math.cos(J)*M}}case g3.mountPlace:return{type:"mountPlace",t:$,front:{x:Y/4095,y:X/4095},back:{x:N/4095,y:K/4095}};case g3.pumpPress:return{type:"pumpPress",t:$};case g3.pumpRelease:return{type:"pumpRelease",t:$};case g3.pop:return{type:"pop",t:$,strength:Y/255};case g3.land:return{type:"land",t:$,front:{x:Y/4095,y:X/4095},back:{x:N/4095,y:K/4095}};case g3.tap:return{type:"tap",t:$,x:Y/255,y:X/255};default:return{type:"release",t:$}}}var uW=0.85,S4=(D,$,Y,X)=>$!==void 0&&Math.abs(D-$)<=uW&&$>=Y&&$<=X?$:c7(D,Y,X);function mW(D,$){let Y=D.pair,X=Y.front!==null,N=Y.back!==null;return{count:c7(Y.count,0,2),front:X,back:N,cx:S4(Y.center.x*1024,$?.cx,-1024,2048),cy:S4(Y.center.y*1024,$?.cy,-1024,2048),spread:S4(Y.spread*256,$?.spread,0,1023),angle:S4(Y.angle*512,$?.angle,-1609,1609),steer:Y.steer===void 0||!Number.isFinite(Y.steer)?-128:c7(Y.steer*64,-64,64),events:D.events.slice(0,8).map(xW)}}function NX(D,$){let Y=D.cx/1024,X=D.cy/1024,N=D.spread/256,K=D.angle/512,M=D.front&&D.back,J=M?Math.sin(K)*N/2/1.7777777777777777:0,L=M?Math.cos(K)*N/2:0,Q=(Z,W,F)=>({id:Z,x:W,y:F,vx:0,vy:0,startX:W,startY:F,startT:$,force:0.5}),H={pair:{count:D.count,front:D.front?Q(1,Y+J,X-L):null,back:D.back?Q(2,Y-J,X+L):null,center:{x:Y,y:X},spread:N,angle:K},events:D.events.map((Z)=>gW(Z,$))};if(D.steer!==-128)H.pair.steer=D.steer/64;return H}var MX={count:0,front:!1,back:!1,cx:0,cy:0,spread:0,angle:0,steer:-128,events:[]};function F2(D){if(typeof D!=="string")return"";let $=Array.from(D.normalize("NFKC")).filter((Y)=>/[\p{L}\p{N} _.'-]/u.test(Y)).join("");return Array.from($.replace(/\s+/g," ").trim()).slice(0,12).join("").trim()}function pW(D){let $=D.board,Y=D.rider.onBoard?{pos:$.pos,vel:$.vel}:D.rider;return{phase:D.run.phase,attach:$.attach,onBoard:D.rider.onBoard,airborne:$.airborne,wrapped:D.run.wrapped===!0,bx:c7($.pos.x*100,-1e5,1e5),by:c7($.pos.y*100,-1e4,1e4),bz:c7($.pos.z*100,-1e5,1e5),vx:c7($.vel.x*100,-6000,6000),vy:c7($.vel.y*100,-6000,6000),vz:c7($.vel.z*100,-6000,6000),yaw:c7($.yaw*1e4,-31416,31416),rx:c7(Y.pos.x*100,-1e5,1e5),rz:c7(Y.pos.z*100,-1e5,1e5),rv:c7(Y.vel.z*100,-6000,6000),airs:c7(D.run.airs,0,255),total:c7(D.score.total,0,9999999),dist:c7(D.run.distance*100,0,1e7)}}function lW(D){let $=D.run.summary;if(!$)return null;return JX({total:$.total,distance:$.distance,airs:$.airs,bestAirTime:$.bestAirTime,topSpeed:$.topSpeed,trickPoints:$.trickPoints})}var YX=(D,$)=>Number.isFinite(D)?Number(D.toFixed($)):0;function JX(D){return{total:c7(D.total,0,9999999),distance:c7(YX(D.distance,1)*10,0,1e6)/10,airs:c7(D.airs,0,255),bestAirTime:c7(YX(D.bestAirTime,1)*10,0,600)/10,topSpeed:c7(YX(D.topSpeed*3.6,0),0,250)/3.6,trickPoints:c7(D.trickPoints,0,9999999)}}function f1(D){let $=null,Y=[],X=0,N=!1,K,M={last:null,begin(){$=[],Y=[],X=D.state.t,N=!1,K=void 0},cancel(){$=null},get recording(){return $!==null},step(J,L){let Q=D.state,H=mW(L,K);K=H,D.step(J,NX(H,Q.t));for(let W of Q.events){if(W.type!=="reset")continue;if(W.reason==="restart")M.begin();else M.cancel();return}if(!$)return;if($.length<5400)$.push(H);else N=!0;if(!N&&$.length%30===0)Y.push(pW(Q));let Z=Q.run.phase==="summary"?lW(Q):null;if(Z)M.last={seed:Q.run.seed,spot:Q.run.spot,startT:X,stance:Q.rider.stance,name:"",summary:Z,frames:N?[]:$,every:30,checkpoints:N?[]:Y},$=null}};return M}function LX(D,$){let Y=0,X=!1,N={soft:0,hard:0},K=()=>{if(X)return;X=!0,$.endReplay?.(D.summary)};return{stats:N,get tick(){return Y},get done(){return X},step(M){if(X){$.step(M,NX(MX,$.state.t));return}if(Y>=D.frames.length){K();return}if($.step(M,NX(D.frames[Y],$.state.t)),Y++,Y%D.every===0){let J=D.checkpoints[Y/D.every-1];if(J&&Y<D.frames.length){let L=$.applyCheckpoint?.(J)??0;if(L===1)N.soft++;else if(L===2)N.hard++}}if(Y>=D.frames.length)K()}}}class w4{buf=new Uint8Array(1024);len=0;grow(D){if(this.len+D<=this.buf.length)return;let $=new Uint8Array(Math.max(this.buf.length*2,this.len+D));$.set(this.buf),this.buf=$}u8(D){this.grow(1),this.buf[this.len++]=D&255}u16(D){this.u8(D),this.u8(D>>>8)}vu(D){let $=Math.max(0,Math.floor(D));while($>=128)this.u8($%128|128),$=Math.floor($/128);this.u8($)}vi(D){this.vu(D<0?-2*D-1:2*D)}f64(D){this.grow(8),new DataView(this.buf.buffer).setFloat64(this.len,D,!0),this.len+=8}bytes(D){this.grow(D.length),this.buf.set(D,this.len),this.len+=D.length}done(){return this.buf.slice(0,this.len)}}class QX{buf;end;pos=0;constructor(D,$=D.length){this.buf=D;this.end=$}get left(){return this.end-this.pos}u8(){if(this.pos>=this.end)throw Error("replay: truncated");return this.buf[this.pos++]}u16(){return this.u8()|this.u8()<<8}vu(){let D=0,$=1;for(let Y=0;Y<5;Y++){let X=this.u8();if(D+=(X&127)*$,X<128)return D;$*=128}throw Error("replay: bad varint")}vi(){let D=this.vu();return D%2?-(D+1)/2:D/2}f64(){if(this.left<8)throw Error("replay: truncated");let D=new DataView(this.buf.buffer,this.buf.byteOffset+this.pos,8).getFloat64(0,!0);return this.pos+=8,D}bytes(D){if(D<0||D>this.left)throw Error("replay: truncated");let $=this.buf.subarray(this.pos,this.pos+D);return this.pos+=D,$}}function y1(D){let $=2166136261;for(let Y=0;Y<D.length;Y++)$^=D[Y],$=Math.imul($,16777619);return $>>>0}function dW(D){let $=new w4,Y=MX,X=0,N=()=>{while(X>0){let K=Math.min(X,128);$.u8(128|K-1),X-=K}};for(let K of D){let M=0;if(K.angle!==Y.angle)M|=1;if(K.cx!==Y.cx)M|=2;if(K.cy!==Y.cy)M|=4;if(K.spread!==Y.spread)M|=8;if(K.count!==Y.count||K.front!==Y.front||K.back!==Y.back)M|=16;if(K.steer!==Y.steer)M|=32;if(K.events.length)M|=64;if(!M){X++;continue}if(N(),$.u8(M),M&1)$.vi(K.angle-Y.angle);if(M&2)$.vi(K.cx-Y.cx);if(M&4)$.vi(K.cy-Y.cy);if(M&8)$.vi(K.spread-Y.spread);if(M&16)$.u8(K.count|(K.front?4:0)|(K.back?8:0));if(M&32)$.u8(K.steer+128);if(M&64){$.u8(K.events.length);for(let J of K.events){let L=v1[J[0]];$.u8(J[0]),L.forEach((Q,H)=>Q===1?$.u8(J[H+1]):$.u16(J[H+1]))}}Y=K}return N(),$.done()}function cW(D,$){let Y=new QX(D),X=[],N=MX;while(X.length<$){let K=Y.u8();if(K&128){let J=(K&127)+1;if(X.length+J>$)throw Error("replay: too many ticks");let L=N.events.length?{...N,events:[]}:N;for(let Q=0;Q<J;Q++)X.push(L);N=L;continue}if(!K)throw Error("replay: empty record");let M={...N,events:[]};if(K&1)M.angle=c7(N.angle+Y.vi(),-1609,1609);if(K&2)M.cx=c7(N.cx+Y.vi(),-1024,2048);if(K&4)M.cy=c7(N.cy+Y.vi(),-1024,2048);if(K&8)M.spread=c7(N.spread+Y.vi(),0,1023);if(K&16){let J=Y.u8();M.count=Math.min(J&3,2),M.front=(J&4)!==0,M.back=(J&8)!==0}if(K&32){let J=Y.u8()-128;M.steer=J===-128?-128:c7(J,-64,64)}if(K&64){let J=Y.u8();if(J>8)throw Error("replay: too many gestures");for(let L=0;L<J;L++){let Q=Y.u8(),H=v1[Q];if(!H)throw Error("replay: unknown gesture");let Z=[Q];for(let W of H)Z.push(W===1?Y.u8():Y.u16());M.events.push(Z)}}X.push(M),N=M}if(Y.left!==0)throw Error("replay: trailing input bytes");return X}var b1=["bx","by","bz","vx","vy","vz","yaw","rx","rz","rv","total","dist"],h1={bx:1e5,by:1e4,bz:1e5,vx:6000,vy:6000,vz:6000,yaw:31416,rx:1e5,rz:1e5,rv:6000,total:9999999,dist:1e7};function nW(D){let $=new w4;$.vu(c7(D.seed,0,2147483647)),$.u8(Math.max(0,S1.indexOf(D.spot))),$.f64(D.startT),$.u8(D.stance==="goofy"?1:0);let Y=new TextEncoder().encode(F2(D.name));$.u8(Y.length),$.bytes(Y);let X=JX(D.summary);$.vu(X.total),$.vu(Math.round(X.distance*10)),$.u8(X.airs),$.vu(Math.round(X.bestAirTime*10)),$.vu(Math.round(X.topSpeed*3.6)),$.vu(X.trickPoints),$.vu(D.frames.length);let N=dW(D.frames);$.vu(N.length),$.bytes(N),$.u8(c7(D.every,1,255)),$.vu(D.checkpoints.length);let K={bx:0,by:0,bz:0,vx:0,vy:0,vz:0,yaw:0,rx:0,rz:0,rv:0,total:0,dist:0};for(let Q of D.checkpoints){$.u8(w1.indexOf(Q.phase)|j1.indexOf(Q.attach)<<4|(Q.onBoard?64:0)|(Q.airborne?128:0)),$.u8((Q.wrapped?1:0)|(Q.onBoard?0:2)),$.u8(c7(Q.airs,0,255));for(let H of b1){if(Q.onBoard&&(H==="rx"||H==="rz"||H==="rv"))continue;let Z=h1[H],W=c7(Q[H],H==="total"||H==="dist"?0:-Z,Z);$.vi(W-K[H]),K[H]=W}if(Q.onBoard)K.rx=K.bx,K.rz=K.bz,K.rv=K.vz}let M=$.done(),J=new w4;J.bytes(M);let L=y1(M);return J.u16(L&65535),J.u16(L>>>16),J.done()}function iW(D){if(D.length<12)throw Error("replay: too short");let $=D.subarray(0,D.length-4),Y=D.subarray(D.length-4);if((Y[0]|Y[1]<<8|Y[2]<<16|Y[3]<<24)>>>0!==y1($))throw Error("replay: checksum");let N=new QX($),K=c7(N.vu(),0,2147483647),M=S1[N.u8()];if(!M)throw Error("replay: spot");let J=N.f64();if(!Number.isFinite(J)||J<0||J>1e7)throw Error("replay: start time");let L=N.u8()===1?"goofy":"regular",Q=N.u8();if(Q>48)throw Error("replay: name");let H="";try{H=F2(new TextDecoder("utf-8",{fatal:!0}).decode(N.bytes(Q)))}catch{H=""}let Z=JX({total:N.vu(),distance:N.vu()/10,airs:N.u8(),bestAirTime:N.vu()/10,topSpeed:N.vu()/3.6,trickPoints:N.vu()}),W=N.vu();if(W>5400)throw Error("replay: too long");let F=cW(N.bytes(N.vu()),W),B=N.u8();if(B<1)throw Error("replay: checkpoint interval");let O=N.vu();if(O>Math.floor(W/B))throw Error("replay: too many checkpoints");let U=[],E={bx:0,by:0,bz:0,vx:0,vy:0,vz:0,yaw:0,rx:0,rz:0,rv:0,total:0,dist:0};for(let R=0;R<O;R++){let q=N.u8(),C=N.u8(),I=w1[q&15],_=j1[q>>4&3];if(!I||!_||I==="menu")throw Error("replay: checkpoint state");let G=(q&64)!==0,P=N.u8();for(let S of b1){if(G&&(S==="rx"||S==="rz"||S==="rv"))continue;let z=h1[S];E[S]=c7(E[S]+N.vi(),S==="total"||S==="dist"?0:-z,z)}if(G)E.rx=E.bx,E.rz=E.bz,E.rv=E.vz;U.push({phase:I,attach:_,onBoard:G,airborne:(q&128)!==0,wrapped:(C&1)!==0,airs:P,bx:E.bx,by:E.by,bz:E.bz,vx:E.vx,vy:E.vy,vz:E.vz,yaw:E.yaw,rx:E.rx,rz:E.rz,rv:E.rv,total:E.total,dist:E.dist})}if(N.left!==0)throw Error("replay: trailing bytes");return{seed:K,spot:M,startT:J,stance:L,name:H,summary:Z,frames:F,every:B,checkpoints:U}}async function x1(D,$,Y){let X=D.writable.getWriter();X.write($).catch(()=>{}),X.close().catch(()=>{});let N=D.readable.getReader(),K=[],M=0;for(;;){let{done:Q,value:H}=await N.read();if(Q)break;if(M+=H.length,M>Y)throw N.cancel().catch(()=>{}),Error("replay: inflates too large");K.push(H)}let J=new Uint8Array(M),L=0;for(let Q of K)J.set(Q,L),L+=Q.length;return J}var g1=()=>globalThis,B2="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";function oW(D){let $="";for(let Y=0;Y<D.length;Y+=3){let X=D[Y],N=D[Y+1],K=D[Y+2];if($+=B2[X>>2]+B2[(X&3)<<4|(N??0)>>4],N!==void 0)$+=B2[(N&15)<<2|(K??0)>>6];if(K!==void 0)$+=B2[K&63]}return $}function sW(D){if(!/^[A-Za-z0-9_-]+$/.test(D)||D.length%4===1)throw Error("replay: not base64url");let $=new Uint8Array(Math.floor(D.length*3/4)),Y=0;for(let X=0;X<D.length;X+=4){let N=B2.indexOf(D[X]),K=B2.indexOf(D[X+1]??"A"),M=B2.indexOf(D[X+2]??"A"),J=B2.indexOf(D[X+3]??"A");if($[Y++]=N<<2|K>>4,X+2<D.length)$[Y++]=(K&15)<<4|M>>2;if(X+3<D.length)$[Y++]=(M&3)<<6|J}return $}async function XX(D,$){let Y=nW(D),X=0,N=g1().CompressionStream;if($&&N)try{let M=await x1(new N("deflate-raw"),Y,1048576);if(M.length<Y.length)Y=M,X=1}catch{}let K=new Uint8Array(Y.length+2);return K[0]=2,K[1]=X,K.set(Y,2),oW(K)}async function WX(D,$={}){let Y=$.compress!==!1,X=await XX(D,Y);if(X.length<=6000)return X;let N={...D,every:D.every*2,checkpoints:D.checkpoints.filter((K,M)=>M%2===1)};if(N.every<=255){if(X=await XX(N,Y),X.length<=6000)return X}return XX({...D,frames:[],checkpoints:[]},Y)}async function u1(D){try{if(typeof D!=="string"||D.length<8||D.length>12000)return null;let $=sW(D),Y=$[0];if(Y!==2&&!hW.includes(Y))return null;let X=$[1];if(X&-2)return null;let N=$.subarray(2);if(X&1){let M=g1().DecompressionStream;if(!M)return null;N=await x1(new M("deflate-raw"),N,65536)}let K=iW(N);if(K&&Y!==2)return{...K,frames:[],checkpoints:[]};return K}catch{return null}}function ZX(D){let $=/(?:^|[#&])r=([A-Za-z0-9_-]+)/.exec(D);return $?$[1]:null}var aW=(D)=>Math.round(D).toLocaleString("en-US");function m1(D){let $=D.airs===1?"1 air":`${D.airs} airs`;return`I scored ${aW(D.total)} on Skimline \uD83C\uDFC4 (${Math.round(D.distance)} m, ${$}). Beat it:`}var _7=e7.input,V0=-1000;function rW(D){let{run:$,board:Y,rider:X}=D;switch($.phase){case"runup":return"run";case"throw":return X.onBoard?"ride":"mount";case"mount":case"skim":case"wave":case"air":if(Y.attach!=="ridden")return"ui";return Y.airborne?"air":"ride";default:return"ui"}}function tW(D={}){let $=D.aspect??_7.defaultAspect,Y=new Map,X=new Set,N=u2(),K=[],M="ui",J=0,L=0,Q=!1,H=-1e9,Z=0,W=null,F=!1,B="right",O=0,U=!1,E=0,R=!1,q=-1,C=-1e9,I=[],_=new Set,G="R",P=!1,S=0,z=0,A=!1,w=!1,V=(i)=>{if(i>L)L=i},T=(i)=>K.push(i),y=()=>{let i=0;for(let Y6 of Y.values())if(Y6.kind!=="virtual")i++;return i},k=(i)=>{for(let Y6 of Y.values())if(Y6.role===i)return Y6;return null},v=(i)=>{for(let Y6 of Y.values())if(Y6!==i)return Y6;return null};function l(i,Y6,J6){let D6=i.hist,q6=D6.length;if(q6<2)return{vx:0,vy:0};let R6=D6[q6-1];if(J6-R6.ms>_7.staleMs)return{vx:0,vy:0};let s=R6;for(let x=q6-2;x>=0;x--){let Q6=D6[x];if(R6.ms-Q6.ms>Y6)break;s=Q6}let M6=(R6.ms-s.ms)/1000;if(M6<0.004)return{vx:0,vy:0};return{vx:(R6.x-s.x)/M6,vy:(R6.y-s.y)/M6}}function b(i,Y6){let J6=(Y6.x-i.x)*$,D6=Y6.y-i.y;if(i.path+=Math.hypot(J6,D6),i.x=Y6.x,i.y=Y6.y,Y6.pressure&&Y6.pressure>0)i.force=Y6.pressure;i.hist.push({x:Y6.x,y:Y6.y,ms:Y6.ms});while(i.hist.length>2&&(Y6.ms-i.hist[0].ms>_7.historyMs||i.hist.length>48))i.hist.shift()}function p(i,Y6,J6,D6,q6){return{id:i,kind:Y6,x:J6,y:D6,startX:J6,startY:D6,startMs:q6,startT:J,force:0.5,role:null,hist:[{x:J6,y:D6,ms:q6}],dir:0,strokeY:D6,strokeMs:q6,extY:D6,path:0}}function d(){Y.delete(V0)}function g(i){if(Y.has(V0)||Y.size>=2)return;let Y6=i.role==="back"?"front":"back",J6=I6(i.y+(Y6==="back"?0.3:-0.3),0.05,0.95),D6=p(V0,"virtual",i.x,J6,L);D6.role=Y6,Y.set(V0,D6),Q=!0}function m(i,Y6){let J6=v(i);if(!J6){i.role=Y6??"front",Q=!1;return}if(Y6)i.role=Y6,J6.role=Y6==="front"?"back":"front";else if(!Q){let D6=i.y-J6.y,q6=Math.abs(D6)>_7.roleDy?D6<0:i.x<J6.x;i.role=q6?"front":"back",J6.role=q6?"back":"front"}else i.role=J6.role==="front"?"back":"front";Q=!0}let a=(i)=>({x:i.x,y:i.y});function c(i,Y6,J6,D6){let q6=J6-H,R6=0.6;if(q6>=_7.strideMinMs&&q6<=_7.strideMaxMs){if(Z>0)R6=I6(1-Math.abs(q6-Z)/Math.max(q6,Z),0,1);Z=q6}else R6=H<-1e8?0.6:0.3,Z=0;let s=D6??i?.id??null,M6=s!==W;if(M6&&W!==null)F=!0;if(!M6&&F)R6*=0.7;else if(!F)R6*=0.9;W=s,H=J6,B=D6?D6==="L"?"left":"right":B==="left"?"right":"left",T({type:"stride",t:J,foot:B,strength:I6(Y6/_7.strideFull,0.3,1),rhythm:I6(R6,0,1)})}function f(i,Y6,J6,D6){if(U||D6-O<_7.throwGuardMs)return;U=!0,E=D6,T({type:"throwFlick",t:J,speed:i,angle:Math.atan2(Y6*$,-J6),vx:Y6,vy:J6})}function E6(i){if(L-C<_7.popCooldownMs)return;C=L,I.length=0,T({type:"pop",t:J,strength:I6(i,0.25,1)})}function N6(i,Y6){let J6=i.y;if(i.dir===0){if(J6-i.strokeY>0.012)i.dir=1;else if(i.strokeY-J6>0.012)i.dir=-1;i.extY=J6;return}if(i.dir>0){if(J6>=i.extY)i.extY=J6;else if(i.extY-J6>_7.reverse){let D6=i.extY-i.strokeY;if(M==="run"&&D6>=_7.strideMin)c(i,D6,Y6);i.dir=-1,i.strokeY=i.extY,i.strokeMs=Y6,i.extY=J6}}else if(J6<=i.extY)i.extY=J6;else if(J6-i.extY>_7.reverse)i.dir=1,i.strokeY=i.extY,i.strokeMs=Y6,i.extY=J6}function W6(i,Y6,J6){let D6=l(i,_7.flickWindowMs,Y6);Y.delete(i.id);let q6=v(i)??null,R6=Math.hypot((i.x-i.startX)*$,i.y-i.startY),s=Y6-i.startMs;if(!J6){if(M==="run"){if(i.dir>0&&i.extY-i.strokeY>=_7.strideMin)c(i,i.extY-i.strokeY,Y6);else if(i.dir<0&&i.strokeY-i.y>=_7.flickMin){let M6=Math.max((Y6-i.strokeMs)/1000,0.016),x=(i.strokeY-i.y)/M6,Q6=Math.max(Math.hypot(D6.vx*$,D6.vy),0.5*x),B6=Math.hypot(D6.vx,D6.vy)>0.001;if(Q6>=_7.flickMinSpeed)f(Q6,B6?D6.vx:i.x-i.startX,B6?D6.vy:i.y-i.startY,Y6)}}if(M==="ride"&&i.kind!=="virtual"){let M6=-D6.vy;if(M6>_7.popReleaseV){let x=q6&&q6.kind!=="virtual"?q6:null,Q6=x?-l(x,_7.velWindowMs,Y6).vy:0,B6=I.find((f6)=>Y6-f6.ms<=_7.popPairMs);if(x?Q6>_7.popReleaseV*0.8:B6!==void 0||q6!==null&&q6.kind==="virtual"||A6(i))E6((Math.max(M6,Q6,B6?.v??0)-_7.popV)/(_7.popVFull-_7.popV)+0.25);else I.push({role:i.role,ms:Y6,v:M6})}}if(R6<_7.tapTravel&&s<_7.tapMs)T({type:"tap",t:J,x:i.x,y:i.y})}if(M==="ride"&&i.role==="front"&&q6)T({type:"pumpRelease",t:J});if(M!=="ride")d();if(y()===0&&!Y.has(V0))Q=!1,T({type:"release",t:J});if(q>=0&&y()===0)q=-1}function A6(i){return i.kind==="mouse"}function h6(i){let Y6=k("front"),J6=k("back");if(N.count=Y.size,N.front=Y6?v6(Y6,i):null,N.back=J6?v6(J6,i):null,Y6&&J6){N.center.x=(Y6.x+J6.x)/2,N.center.y=(Y6.y+J6.y)/2;let D6=(Y6.x-J6.x)*$,q6=J6.y-Y6.y;N.spread=Math.hypot(D6,q6),N.angle=Math.atan2(D6,q6)}else if(Y6||J6){let D6=Y6??J6;N.center.x=D6.x,N.center.y=D6.y}if(N.steer!==void 0)delete N.steer}function v6(i,Y6){let J6=l(i,_7.velWindowMs,Y6);return{id:i.id,x:i.x,y:i.y,vx:J6.vx,vy:J6.vy,startX:i.startX,startY:i.startY,startT:i.startT,force:i.force}}function V6(i){let Y6=_.has("ArrowLeft")||_.has("KeyA"),J6=_.has("ArrowRight")||_.has("KeyD"),D6=_.has("ArrowDown")||_.has("KeyS"),q6=_.has("ArrowUp")||_.has("KeyW"),R6=(J6?1:0)-(Y6?1:0);if(S+=I6(R6-S,-_7.keySteerRate*i,_7.keySteerRate*i),M!=="ride"&&M!=="air"){S=0,z=0,A=!1,w=!1;return}if(M==="ride"){if(A=!1,z=0,D6!==w)w=D6,T({type:D6?"pumpPress":"pumpRelease",t:J})}else{let Q6=(q6?-1:0)+(D6?1:0);z+=I6(Q6*0.1-z,-0.6*i,0.6*i),w=D6}let s=M==="ride"?!0:A,M6=M==="ride"?w:A,x=(Q6,B6,f6)=>({id:Q6,x:B6,y:f6,vx:0,vy:0,startX:B6,startY:f6,startT:J,force:0.5});N.count=s?M6?2:1:0,N.front=s&&M6?x(-1,_7.keyFront.x,_7.keyFront.y+z):null,N.back=s?x(-2,_7.keyBack.x,_7.keyBack.y+z):null,N.center.x=0.5,N.center.y=(_7.keyFront.y+_7.keyBack.y)/2+z,N.spread=_7.keyBack.y-_7.keyFront.y,N.angle=0,N.steer=S}return{get mode(){return M},get activeCount(){return Y.size},setAspect(i){if(Number.isFinite(i)&&i>0.2&&i<6)$=i},down(i){V(i.ms);let Y6=i.kind??"touch";if(Y6==="touch"&&(i.size??0)>_7.palmPx){X.add(i.id);return}let J6=Y.get(i.id);if(J6)W6(J6,i.ms,!0);if(Y6==="mouse"){for(let B6 of[...Y.values()])if(B6.kind==="mouse")W6(B6,i.ms,!0)}else d();if(y()>=2){X.add(i.id);return}X.delete(i.id);let D6=p(i.id,Y6,i.x,i.y,i.ms);if(i.pressure&&i.pressure>0)D6.force=i.pressure;let q6=v(D6)??[...Y.values()][0]??null;Y.set(i.id,D6);let R6=Y6==="mouse"?i.shift?"back":"front":null;m(D6,R6);let s=Y6==="mouse"&&(M==="mount"||M==="ride"||M==="air"),M6=Y.size===2;if(s)g(D6);let x=k("front"),Q6=k("back");if(M==="mount")if(x&&Q6){if(!R)R=!0,T({type:"mountPlace",t:J,front:a(x),back:a(Q6)});q=-1}else q=i.ms;else if(M==="air"){if(x&&Q6)T({type:"land",t:J,front:a(x),back:a(Q6)})}else if(M==="ride"){if(x&&Q6&&D6.role==="front"){if(Y6==="mouse"?M6||q6!==null:q6!==null&&i.ms-q6.startMs>=_7.pumpBackHeldMs)T({type:"pumpPress",t:J})}}},move(i){V(i.ms);let Y6=Y.get(i.id);if(!Y6)return;b(Y6,i),N6(Y6,i.ms)},up(i){V(i.ms);let Y6=Y.get(i.id);if(!Y6){X.delete(i.id);return}if(i.x!==Y6.x||i.y!==Y6.y)b(Y6,i),N6(Y6,i.ms);W6(Y6,i.ms,!1)},cancel(i,Y6){V(Y6);let J6=Y.get(i);if(!J6){X.delete(i);return}W6(J6,Y6,!0)},cancelAll(i){V(i);for(let Y6 of[...Y.values()])if(Y6.kind!=="virtual")W6(Y6,i,!0);d(),X.clear(),_.clear(),Q=!1},key(i,Y6,J6){if(!(i==="ArrowLeft"||i==="ArrowRight"||i==="ArrowUp"||i==="ArrowDown"||i==="KeyA"||i==="KeyD"||i==="KeyW"||i==="KeyS"||i==="Space"||i==="Enter"||i==="KeyR"))return!1;if(V(J6),!Y6)return _.delete(i),!0;if(_.has(i))return!0;_.add(i),P=!0;let q6=i==="ArrowDown"||i==="KeyS",R6=i==="ArrowUp"||i==="KeyW";switch(M){case"run":if(q6)c(null,_7.strideFull,J6,G=G==="L"?"R":"L");else if(R6)f(_7.keyThrowSpeed,0,-_7.keyThrowSpeed,J6);break;case"mount":if(i==="Space"&&!R)R=!0,T({type:"mountPlace",t:J,front:{..._7.keyFront},back:{..._7.keyBack}});break;case"ride":if(R6||i==="Space")E6(0.85);break;case"air":if((i==="Space"||q6)&&!A)A=!0,T({type:"land",t:J,front:{..._7.keyFront},back:{..._7.keyBack}});break;case"ui":if(i==="Enter"||i==="KeyR"||i==="Space")T({type:"tap",t:J,x:0.5,y:0.5});break}return!0},poll(i,Y6){let J6=I6(i-J,0,0.25);J=i,L+=J6*1000*0.999;let D6=rW(Y6);if(D6!==M){if(D6==="run"){H=-1e9,Z=0,W=null,F=!1,U=!1,O=L;for(let R6 of Y.values())R6.dir=0,R6.strokeY=R6.extY=R6.y,R6.strokeMs=L}if(D6==="mount")R=!1,q=-1;if(D6==="run"||D6==="ui"||D6==="mount")d();if(D6==="air")A=!1;M=D6}if(M==="run"&&U&&L-E>700)U=!1;if(M==="mount"&&!R&&q>=0&&L-q>=_7.mountSoloMs){let R6=[...Y.values()].find((s)=>s.kind!=="virtual");if(R6)R=!0,T({type:"mountPlace",t:i,front:a(R6),back:a(R6)});q=-1}if(M==="ride"&&Y.size===2&&L-C>=_7.popCooldownMs){let R6=1/0,s=1/0,M6=0;for(let x of Y.values()){if(x.kind==="virtual")continue;M6++;let Q6=l(x,_7.velWindowMs,L);R6=Math.min(R6,-Q6.vy);let B6=x.y;for(let f6 of x.hist)if(L-f6.ms<=220&&f6.y>B6)B6=f6.y;s=Math.min(s,B6-x.y)}if(M6>0&&R6>_7.popV&&s>=_7.popTravel)E6((R6-_7.popV)/(_7.popVFull-_7.popV)+0.25)}for(let R6=I.length-1;R6>=0;R6--)if(L-I[R6].ms>_7.popPairMs)I.splice(R6,1);if(h6(L),P&&y()===0&&!Y.has(V0))V6(J6);let q6=K;K=[];for(let R6 of q6)R6.t=i;return{pair:N,events:q6}}}}var p1=(D)=>{let $=tW(),Y=D.getBoundingClientRect(),X=()=>{Y=D.getBoundingClientRect(),$.setAspect(Y.width/Math.max(Y.height,1))};X(),D.style.touchAction="none";let N=(O)=>({id:O.pointerId,x:I6((O.clientX-Y.left)/Math.max(Y.width,1),0,1),y:I6((O.clientY-Y.top)/Math.max(Y.height,1),0,1),ms:O.timeStamp,kind:O.pointerType==="mouse"?"mouse":O.pointerType==="pen"?"pen":"touch",size:Math.max(O.width||0,O.height||0),shift:O.shiftKey,pressure:O.pointerType==="mouse"?0:O.pressure});function K(O){if(O.pointerType==="mouse"&&O.button!==0)return;O.preventDefault(),X();try{D.setPointerCapture(O.pointerId)}catch{}$.down(N(O))}function M(O){if(O.pointerType==="mouse"&&O.buttons===0)return;O.preventDefault();let U=typeof O.getCoalescedEvents==="function"?O.getCoalescedEvents():[];if(U.length>1)for(let E of U)$.move(N(E));else $.move(N(O))}function J(O){O.preventDefault(),$.up(N(O))}function L(O){$.cancel(O.pointerId,O.timeStamp)}function Q(){$.cancelAll(performance.now())}function H(){if(document.hidden)Q()}let Z=(O)=>O instanceof HTMLElement&&(O.isContentEditable||/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(O.tagName));function W(O){if(O.metaKey||O.ctrlKey||O.altKey||Z(O.target))return;if($.key(O.code,!0,O.timeStamp))O.preventDefault()}function F(O){$.key(O.code,!1,O.timeStamp)}let B={passive:!1};return D.addEventListener("pointerdown",K,B),D.addEventListener("pointermove",M,B),D.addEventListener("pointerup",J,B),D.addEventListener("pointercancel",L,B),D.addEventListener("lostpointercapture",L,B),window.addEventListener("resize",X),window.addEventListener("blur",Q),document.addEventListener("visibilitychange",H),window.addEventListener("keydown",W,B),window.addEventListener("keyup",F,B),{kind:"touch",poll:(O,U)=>$.poll(O,U),dispose(){D.removeEventListener("pointerdown",K,B),D.removeEventListener("pointermove",M,B),D.removeEventListener("pointerup",J,B),D.removeEventListener("pointercancel",L,B),D.removeEventListener("lostpointercapture",L,B),window.removeEventListener("resize",X),window.removeEventListener("blur",Q),document.removeEventListener("visibilitychange",H),window.removeEventListener("keydown",W,B),window.removeEventListener("keyup",F,B)}}};function d1(D,$){try{let Y=globalThis.localStorage?.getItem(D);if(Y)return{...$,...JSON.parse(Y)}}catch{}return{...$}}function l1(D,$){try{globalThis.localStorage?.setItem(D,JSON.stringify($))}catch{}}var j4=d1("skimline.settings.v1",{music:!0,sfx:!0,controls:!1}),BD=d1("skimline.skills.v1",{swipe:0,flick:0,place:0,pump:0,land:0,steer:0,jump:0}),GX=new Set,u3={get(){return j4},set(D){Object.assign(j4,D),l1("skimline.settings.v1",j4);for(let $ of GX)$(j4)},subscribe(D){return GX.add(D),()=>GX.delete(D)},skill(D){return BD[D]??0},learnt(D){return(BD[D]??0)>=3},practised(D){BD[D]=Math.min(99,(BD[D]??0)+1),l1("skimline.skills.v1",BD)}};var c1=0.9,n1=1,i1=0.28,eW=84,v4=(D)=>440*2**((D-69)/12);function DZ(D){let $=Math.floor(D.sampleRate*3),Y=Q3(6033681),X=()=>D.createBuffer(1,$,D.sampleRate),N=X(),K=X(),M=X(),J=N.getChannelData(0),L=K.getChannelData(0),Q=M.getChannelData(0),H=0,Z=0,W=0,F=0,B=0,O=0,U=0,E=0;for(let q=0;q<$;q++){let C=Y()*2-1;J[q]=C*0.9,H=0.99886*H+C*0.0555179,Z=0.99332*Z+C*0.0750759,W=0.969*W+C*0.153852,F=0.8665*F+C*0.3104856,B=0.55*B+C*0.5329522,O=-0.7616*O-C*0.016898,L[q]=(H+Z+W+F+B+O+U+C*0.5362)*0.11,U=C*0.115926,E=(E+0.02*C)/1.02,Q[q]=E*3.5}let R=Math.floor(D.sampleRate*0.05);for(let q of[J,L,Q])for(let C=0;C<R;C++){let I=C/R;q[C]=q[C]*I+q[$-R+C]*(1-I)}return{white:N,pink:K,brown:M}}function $Z(D,$,Y){let X=Math.floor(D.sampleRate*$),N=D.createBuffer(2,X,D.sampleRate),K=Q3(518119);for(let M=0;M<2;M++){let J=N.getChannelData(M);for(let L=0;L<X;L++){let Q=L/X,H=1+0.35*Math.sin(L*0.0105+M)*Math.exp(-Q*9);J[L]=(K()*2-1)*(1-Q)**Y*H*0.6}}return N}function YZ(D,$){let{white:Y,pink:X,brown:N}=DZ(D),K=Q3(658704),M=D.createGain();M.gain.value=c1;let J=D.createDynamicsCompressor();J.threshold.value=-8,J.knee.value=4,J.ratio.value=20,J.attack.value=0.002,J.release.value=0.2;let L=D.createGain();L.gain.value=0.92,M.connect(J).connect(L).connect($);let Q=D.createGain();Q.gain.value=n1,Q.connect(M);let H=D.createGain();H.gain.value=i1;let Z=D.createBiquadFilter();Z.type="lowpass",Z.frequency.value=3800,Z.Q.value=0.4,H.connect(Z).connect(M);let W=D.createConvolver();W.buffer=$Z(D,2.2,3.2);let F=D.createGain();F.gain.value=0.5,W.connect(F);let B=D.createGain();B.gain.value=0.35,B.connect(W),F.connect(H);let O=D.createGain();O.gain.value=1;let U=D.createConvolver();U.buffer=W.buffer;let E=D.createGain();E.gain.value=0.35,O.connect(U).connect(E).connect(Q);let R=(J6,D6)=>{if(!J6)return D6;let q6=D.createStereoPanner();return q6.pan.value=I6(J6,-1,1),q6.connect(D6),q6};function q(J6,D6){let q6=D.createBufferSource();q6.buffer=D6.buf??Y,q6.playbackRate.value=D6.rate??1;let R6=D.createBiquadFilter();R6.type=D6.type??"bandpass",R6.Q.value=D6.q??0.9;let s=D6.attack??0.004,M6=J6+s+D6.decay;if(R6.frequency.setValueAtTime(D6.f0,J6),D6.f1!==void 0)R6.frequency.exponentialRampToValueAtTime(Math.max(20,D6.f1),M6);let x=D.createGain();x.gain.setValueAtTime(0.0001,J6),x.gain.linearRampToValueAtTime(D6.gain,J6+s),x.gain.exponentialRampToValueAtTime(0.0001,M6),q6.connect(R6).connect(x).connect(R(D6.pan??0,D6.dest??Q));let Q6=K()*(q6.buffer.duration-0.1-Math.min(2.5,D6.decay+s));q6.start(J6,Math.max(0,Q6)),q6.stop(M6+0.05)}function C(J6,D6){let q6=D.createOscillator();q6.type=D6.type??"sine",q6.frequency.setValueAtTime(D6.f0,J6);let R6=D6.attack??0.003,s=J6+R6+D6.decay;if(D6.f1!==void 0)q6.frequency.exponentialRampToValueAtTime(Math.max(10,D6.f1),s);if(D6.detune)q6.detune.value=D6.detune;let M6=D.createGain();M6.gain.setValueAtTime(0.0001,J6),M6.gain.linearRampToValueAtTime(D6.gain,J6+R6),M6.gain.exponentialRampToValueAtTime(0.0001,s);let x=M6;if(D6.lp){let Q6=D.createBiquadFilter();Q6.type="lowpass",Q6.frequency.value=D6.lp,M6.connect(Q6),x=Q6}q6.connect(M6),x.connect(R(D6.pan??0,D6.dest??Q)),q6.start(J6),q6.stop(s+0.05)}let I=(J6,D6)=>{let q6=D.createBufferSource();return q6.buffer=J6,q6.loop=!0,q6.start(0,D6),q6},_=(J6,D6,q6=0.7)=>{let R6=D.createBiquadFilter();return R6.type=J6,R6.frequency.value=D6,R6.Q.value=q6,R6},G=(J6=0)=>{let D6=D.createGain();return D6.gain.value=J6,D6},P=_("lowpass",320,0.5),S=G();I(N,0.3).connect(P).connect(S).connect(Q);let z=[],A=[];for(let J6 of[-1,1]){let D6=_("bandpass",900,0.55),q6=G();I(X,J6<0?0.2:1.7).connect(D6).connect(q6).connect(R(J6*0.55,Q)),z.push(D6),A.push(q6)}let w=_("highpass",1500,0.6),V=_("bandpass",3200,0.8),T=G();I(Y,0.9).connect(w).connect(V).connect(T).connect(Q);let y=_("bandpass",1500,2.2),k=G();I(Y,2.1).connect(y).connect(k).connect(Q);let v=0.12;function l(J6,D6){let q6=0.5+0.3*Math.sin(D6*2*Math.PI/7.3)+0.2*Math.sin(D6*2*Math.PI/11.9+1.3),R6=I6(J6.surf,0,1);S.gain.setTargetAtTime(0.32*(0.45+0.55*R6)*(0.75+0.25*q6),D6,0.4);for(let s=0;s<2;s++){let M6=s===0?q6:0.5+0.3*Math.sin(D6*2*Math.PI/8.1+2)+0.2*Math.sin(D6*2*Math.PI/13.7);A[s].gain.setTargetAtTime(0.16*(0.3+0.7*R6)*(0.35+0.65*M6),D6,0.35),z[s].frequency.setTargetAtTime(600+900*J6.near+500*M6,D6,0.5)}T.gain.setTargetAtTime(0.22*I6(J6.hiss,0,1),D6,v),V.frequency.setTargetAtTime(2200+2600*I6(J6.hissTone,0,1),D6,v),k.gain.setTargetAtTime(0.3*I6(J6.carve,0,1),D6,0.06),y.frequency.setTargetAtTime(1200+3000*I6(J6.edge,0,1),D6,0.06)}function b(J6,D6,q6={}){let R6=q6.volume??1,s=q6.pan??0,M6=q6.rate??1,x=I6(q6.size??0.6,0,1),Q6=0.94+K()*0.12;switch(J6){case"footstep":q(D6,{type:"lowpass",f0:900*Q6,f1:280,q:0.6,decay:0.08,gain:0.32*R6,pan:s}),C(D6,{f0:105*Q6*M6,f1:55,decay:0.07,gain:0.22*R6,pan:s});break;case"stepWet":q(D6,{f0:1300*Q6,f1:700,q:1.1,decay:0.07,gain:0.34*R6,pan:s}),q(D6+0.01,{type:"highpass",f0:3200*Q6,q:0.5,attack:0.01,decay:0.16,gain:0.12*R6,pan:s}),C(D6,{f0:140*Q6,f1:70,decay:0.05,gain:0.18*R6,pan:s});break;case"throw":q(D6,{f0:500,f1:2200,q:1.3,attack:0.07,decay:0.18,gain:0.28*R6,pan:s});break;case"boardSlap":q(D6,{f0:1700*Q6,q:0.8,attack:0.002,decay:0.09,gain:0.75*R6,pan:s}),C(D6,{type:"triangle",f0:230*Q6,f1:85,decay:0.08,gain:0.38*R6,pan:s}),q(D6+0.02,{type:"highpass",f0:2400,attack:0.02,decay:0.5,gain:0.2*R6,pan:s});break;case"shhhk":q(D6,{f0:3400*Q6,f1:1700,q:0.9,attack:0.03,decay:0.38,gain:0.34*R6,pan:s});break;case"spray":q(D6,{type:"highpass",f0:3800*Q6,q:0.4,attack:0.03,decay:0.25+0.3*x,gain:0.16*R6*(0.4+x),pan:s});break;case"splash":q(D6,{type:"lowpass",f0:5200,f1:1100,q:0.6,attack:0.006,decay:0.3+0.45*x,gain:0.42*R6*(0.4+0.6*x),pan:s}),q(D6+0.03,{type:"highpass",f0:2800,attack:0.02,decay:0.4+0.4*x,gain:0.15*R6*x,pan:s});break;case"pop":C(D6,{f0:130,f1:300,attack:0.01,decay:0.13,gain:0.32*R6,pan:s}),q(D6,{f0:1100,f1:3800,q:0.9,attack:0.02,decay:0.28,gain:0.3*R6,pan:s});break;case"mount":C(D6,{f0:110*Q6,f1:50,decay:0.16,gain:0.55*R6,pan:s}),q(D6,{type:"lowpass",f0:900,f1:300,decay:0.1,gain:0.35*R6,pan:s}),q(D6+0.015,{type:"highpass",f0:2600,attack:0.01,decay:0.3,gain:0.14*R6,pan:s});break;case"land":C(D6,{f0:95,f1:42,decay:0.18+0.1*x,gain:(0.35+0.3*x)*R6,pan:s}),q(D6,{type:"lowpass",f0:3600,f1:600,q:0.6,attack:0.004,decay:0.45+0.3*x,gain:(0.35+0.3*x)*R6,pan:s}),q(D6+0.04,{type:"highpass",f0:3000,attack:0.02,decay:0.6,gain:0.18*R6,pan:s});break;case"pumpWhump":C(D6,{f0:75,f1:55,attack:0.02,decay:0.12,gain:0.18*R6,pan:s});break;case"wipeout":q(D6,{type:"lowpass",f0:4200,f1:260,q:0.5,attack:0.015,decay:1.4,gain:0.7*R6,pan:s}),C(D6,{f0:70,f1:32,decay:0.55,gain:0.5*R6,pan:s});for(let B6=0;B6<5;B6++){let f6=D6+0.35+B6*0.09+K()*0.05,$6=380+K()*420;C(f6,{f0:$6,f1:$6*1.8,decay:0.05,gain:0.05*R6,pan:s,lp:1800})}break;case"waveCrash":{let B6=1.4+1.8*x;q(D6,{type:"lowpass",f0:2600+1600*x,f1:650,q:0.5,attack:0.18,decay:B6,gain:0.5*R6*(0.4+0.6*x),pan:s}),q(D6+0.05,{buf:N,type:"lowpass",f0:240,q:0.6,attack:0.3,decay:B6*1.1,gain:0.6*R6*x,pan:s*0.5}),q(D6+0.12,{type:"highpass",f0:3500,attack:0.1,decay:B6*0.7,gain:0.1*R6*x,pan:-s*0.4});break}case"uiTap":C(D6,{f0:1250,decay:0.035,gain:0.12*R6}),C(D6+0.012,{f0:1870,decay:0.03,gain:0.06*R6});break;case"callout":q(D6,{f0:900,f1:4200,q:1.2,attack:0.05,decay:0.12,gain:0.12*R6}),C(D6+0.04,{type:"triangle",f0:1568,decay:0.08,gain:0.07*R6});break;case"perfect":{[64,68,71,75,78,83].forEach((f6,$6)=>{let P6=D6+$6*0.028;for(let[U6,u6,a6]of[["triangle",-6,0.075],["sine",7,0.06]])C(P6,{type:U6,f0:v4(f6),detune:u6,attack:0.006,decay:0.95-$6*0.06,gain:a6*R6,lp:5200}),C(P6,{type:U6,f0:v4(f6),detune:u6,attack:0.006,decay:0.9,gain:a6*0.8*R6,dest:O})});break}}}let p=[{root:40,tones:[52,56,59,63]},{root:37,tones:[49,52,56,59]},{root:33,tones:[45,49,52,56]},{root:35,tones:[47,51,54,57]}],d=[64,66,68,71,73,76,78,80],g=[[0,1,2,3,2,1,2,3],[0,2,1,3,0,2,3,2],[0,-1,2,-1,3,2,-1,1],[0,1,2,1,3,1,2,1]],m=Q3(20863),a=60/eW/2,c=0,f=0,E6=g[0],N6=!1,W6=H;function A6(J6,D6,q6,R6=2600){let s=v4(D6),M6=D.createBiquadFilter();M6.type="lowpass",M6.Q.value=2.2,M6.frequency.setValueAtTime(R6,J6),M6.frequency.exponentialRampToValueAtTime(420,J6+0.35);let x=D.createGain();x.gain.setValueAtTime(0.0001,J6),x.gain.linearRampToValueAtTime(q6,J6+0.004),x.gain.exponentialRampToValueAtTime(0.0001,J6+0.9),M6.connect(x),x.connect(W6),x.connect(B);for(let[Q6,B6,f6]of[["sawtooth",-5+m()*4,0.6],["square",4+m()*4,0.35]]){let $6=D.createOscillator();$6.type=Q6,$6.frequency.value=s,$6.detune.value=B6;let P6=D.createGain();P6.gain.value=f6,$6.connect(P6).connect(M6),$6.start(J6),$6.stop(J6+0.95)}}function h6(J6,D6,q6){C(J6,{type:"triangle",f0:v4(D6),attack:0.01,decay:q6,gain:0.42,dest:W6,lp:600})}function v6(J6,D6){A6(J6,D6,0.22,3600),A6(J6+a*0.5,D6,0.12,3000)}function V6(J6,D6=0.5){C(J6,{f0:120,f1:42,attack:0.002,decay:0.22,gain:D6,dest:W6})}function g6(J6){q(J6,{f0:1900,q:3,decay:0.05,gain:0.22,dest:W6}),C(J6,{type:"triangle",f0:820,decay:0.03,gain:0.08,dest:W6})}function i(J6,D6){q(J6,{type:"highpass",f0:6500,q:0.6,attack:0.012,decay:0.05,gain:D6?0.1:0.06,dest:W6})}function Y6(J6){let D6=Math.floor(c/8)%p.length,q6=c%8,R6=p[D6],s=q6%2===1?J6+a*0.16:J6;if(q6===0){if(m()<0.35)E6=g[Math.floor(m()*g.length)];if(D6%2===0)N6=m()<0.55}let M6=E6[q6];if(M6>=0)A6(s,R6.tones[M6]+12,q6===0?0.2:0.13);if(q6===0)h6(J6,R6.root,a*3);if(q6===3)h6(s,R6.root+12,a*0.9);if(q6===4)h6(J6,R6.root+7,a*2.5);if(q6===0||q6===5)V6(s,q6===0?0.5:0.35);if(q6===2||q6===6)g6(J6);if(i(s,q6%2===0),N6&&(q6===1||q6===4||q6===6)&&m()<0.6)v6(s,d[Math.floor(m()*d.length)]);c++}return{ctx:D,sfxBus:Q,musicBus:H,master:M,cue:b,beds:l,scheduleMusic(J6,D6){if(D6!==void 0&&f<D6)f=D6+0.05;let q6=0;while(f<J6&&q6++<64)Y6(f),f+=a},resetMusicClock(J6){f=J6,c=0}}}var XZ={perfect:0.35,good:0.5,sketchy:0.8,bad:1};function o1(){let D=null,$=null,Y=!1,X=u3.get().music,N=u3.get().sfx,K=!1,M=null,J=45,L=0.3,Q=0,H=0,Z=!1,W=()=>!!D&&D.state==="running";function F(){if(!$||!D)return;let C=D.currentTime;$.master.gain.setTargetAtTime(Y?0:c1,C,0.05),$.sfxBus.gain.setTargetAtTime(N?n1:0,C,0.05),$.musicBus.gain.setTargetAtTime(X?i1:0,C,0.3)}u3.subscribe((C)=>{if(X=C.music,N=C.sfx,X&&D)$?.resetMusicClock(D.currentTime+0.1);F()});function B(){if(D)return D;let C=window.AudioContext??window.webkitAudioContext;if(!C)return null;try{let I=navigator;if(I.audioSession)I.audioSession.type="ambient"}catch{}return D=new C({latencyHint:"interactive"}),$=YZ(D,D.destination),F(),D}let O=(C)=>{if(C.target instanceof Element&&C.target.closest("#hud button"))q.play("uiTap")};document.addEventListener("click",O,!0);let U=()=>{if(!D)return;if(document.hidden)D.suspend().catch(()=>{});else if(!K)D.resume().catch(()=>{})};document.addEventListener("visibilitychange",U),window.addEventListener("pagehide",U);let E=()=>{if(D&&D.state!=="running"&&!K&&!document.hidden)q.unlock()};window.addEventListener("pointerup",E,!0),window.addEventListener("touchend",E,!0);function R(C,I,_){let G=$,P=I.rider.pos.x,S=(z)=>I6(-(z-P)/25,-0.8,0.8);switch(C.type){case"footstep":{let z=C.pos.z>-1.5;G.cue(z?"stepWet":"footstep",_,{volume:0.8,pan:C.foot==="left"?-0.12:0.12});break}case"judgement":if(C.what==="throw")G.cue("throw",_,{volume:0.9}),G.cue("boardSlap",_+0.14,{volume:C.grade==="perfect"?1:0.8});else if(C.what==="mount")G.cue("mount",_,{volume:C.grade==="bad"||C.grade==="sketchy"?1:0.85});if(C.grade==="perfect")G.cue("perfect",_+0.06,{volume:0.9});break;case"score":if(C.kind!=="distance"&&C.label)G.cue("callout",_+0.02,{volume:0.8});break;case"splash":if(C.kind==="rail")G.cue("spray",_,{size:C.intensity,pan:S(C.pos.x)});else if(C.kind==="lip")G.cue("spray",_,{size:1,volume:1.2,pan:S(C.pos.x)});else if(C.kind==="board")G.cue("shhhk",_,{volume:0.4+0.6*C.intensity});break;case"launch":G.cue("pop",_);break;case"land":G.cue("land",_,{size:XZ[C.grade]});break;case"wipeout":G.cue("wipeout",_);break;case"pump":if(C.down)G.cue("pumpWhump",_);break;case"waveBreak":{J=C.pos.z;let z=I6(C.size/2,0.15,1);L=Math.min(1,L+0.25*z);let A=Math.hypot(C.pos.x-I.rider.pos.x,C.pos.z-I.rider.pos.z),w=I6(1.15-A/70,0.15,1);G.cue("waveCrash",_,{size:z,volume:w,pan:S(C.pos.x)});break}default:break}}let q={unlock(){let C=B();if(!C)return Promise.resolve();if(C.state==="running")return Promise.resolve();return M??=(async()=>{try{let I=C.createBuffer(1,1,C.sampleRate),_=C.createBufferSource();_.buffer=I,_.connect(C.destination),_.start(0),await C.resume()}catch{}finally{M=null}})(),M},update(C,I){if(!D||!$||!W())return;let _=D.currentTime;if(!Z)Z=!0,$.resetMusicClock(_+0.15);for(let d of I.events)R(d,C,_);let G=Math.max(0,Math.min(0.1,_-H));H=_,L=Math.max(0.25,L-G*0.03);let P=C.board,S=C.rider.pos.z,z=I6(1-Math.abs(J-S)/70,0,1),A=P.attach==="ridden"&&!P.airborne,w=P.attach==="free"&&P.speed>0.5,V=P.depth>0.005,T=I6(P.speed/12,0,1),y=A||w?T*(V?1:0.45)*(w?0.7:1):0,k=Math.abs(P.edge),v=Math.abs(P.edge-Q)/Math.max(G,0.008333333333333333);Q=P.edge;let l=A?I6(k*T*1.2+v*0.08,0,1):0,b=C.run.phase,p=I6(L*(0.55+0.45*z)+(b==="summary"?-0.1:0),0,1);if($.beds({surf:p,near:z,hiss:y,hissTone:T,carve:l,edge:k},_),X)$.scheduleMusic(_+0.3,_)},play(C,I){if(!$||!D||!W())return;$.cue(C,D.currentTime,{volume:I?.volume,pan:I?.pan,rate:I?.rate})},setMuted(C){Y=C,F()},setMusic(C){u3.set({music:C})},suspend(){K=!0,D?.suspend().catch(()=>{})},resume(){if(K=!1,D&&!document.hidden)D.resume().then(()=>$?.resetMusicClock(D.currentTime+0.1)).catch(()=>{})},dispose(){document.removeEventListener("click",O,!0),document.removeEventListener("visibilitychange",U),window.removeEventListener("pagehide",U),window.removeEventListener("pointerup",E,!0),window.removeEventListener("touchend",E,!0),D?.close().catch(()=>{}),D=null,$=null}};return q}var FD=(D)=>void D?.catch(()=>{});function NZ(){let D=globalThis.Capacitor,$=D?.Plugins?.Haptics;if(!$||!D?.isNativePlatform?.())return null;let Y={light:"LIGHT",medium:"MEDIUM",heavy:"HEAVY"},X={success:"SUCCESS",warning:"WARNING",error:"ERROR"};return{name:"capacitor",impact:(N)=>FD($.impact({style:Y[N]})),notify:(N)=>FD($.notification({type:X[N]})),selection:()=>{FD($.selectionStart()),FD($.selectionChanged()),FD($.selectionEnd())}}}function KZ(){let D=typeof navigator<"u"?navigator:null;if(!D||typeof D.vibrate!=="function")return null;let $=(Y)=>{try{D.vibrate(Y)}catch{}};return{name:"vibrate",impact:(Y)=>$(Y==="light"?8:Y==="medium"?16:32),notify:(Y)=>$(Y==="success"?[10,40,18]:Y==="warning"?[20,60,20]:[40,50,40]),selection:()=>$(4)}}var MZ={name:"none",impact(){},notify(){},selection(){}};function JZ(){return NZ()??KZ()??MZ}var LZ=45;function s1(){let D=null,$=-1e9,Y=1,X=()=>D&&D.name!=="none"?D:D=JZ(),N=(M=!1)=>{let J=typeof performance<"u"?performance.now():0;if(!M&&J-$<LZ)return!1;return $=J,!0},K={impact(M){if(N(M==="heavy"))X().impact(M)},notify(M){if(N(!0))X().notify(M)},selection(){if(N())X().selection()},update(M,J){if(J.frozen||J.paused){Y=M.score.multiplier;return}for(let L of J.events)switch(L.type){case"judgement":if(L.grade==="perfect")K.notify("success");else if(L.what==="mount")K.impact(L.grade==="good"?"medium":"heavy");else if(L.what==="throw")K.impact("light");break;case"launch":K.impact("light");break;case"land":K.impact(L.grade==="perfect"||L.grade==="good"?"medium":"heavy");break;case"wipeout":K.notify("error");break;case"pump":if(L.down)K.selection();break;case"reset":Y=M.score.multiplier;break;default:break}if(M.score.multiplier>Y)K.impact("light");Y=M.score.multiplier}};return K}var K3=(D)=>D<0?0:D>1?1:D,f4=(D)=>1-(1-K3(D))**3,y4=(D)=>{let $=K3(D);return $<0.5?4*$*$*$:1-(-2*$+2)**3/2},EX=(D,$=1.9)=>{let Y=K3(D)-1;return 1+($+1)*Y*Y*Y+$*Y*Y};var r3={x:50,y:48},k3={x:50,y:104},QZ=`<svg viewBox="0 0 100 150" aria-hidden="true">
  <g class="c-board">
    <path class="c-deck" d="M50 12C76 12 86 42 86 76C86 114 74 138 50 138C26 138 14 114 14 76C14 42 24 12 50 12Z"
      fill="rgba(10,34,58,0.42)" stroke="#fff" stroke-width="2.6"/>
    <path d="M50 22V128" stroke="rgba(255,255,255,0.22)" stroke-width="1.6" stroke-dasharray="3 4"/>
    <circle cx="${r3.x}" cy="${r3.y}" r="10" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.55)" stroke-width="1.6" stroke-dasharray="3 2.5"/>
    <circle cx="${k3.x}" cy="${k3.y}" r="10" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.55)" stroke-width="1.6" stroke-dasharray="3 2.5"/>
    <text x="64" y="${r3.y+3}" font-size="9" font-weight="800" font-style="italic" fill="#9fdcff">F</text>
    <text x="64" y="${k3.y+3}" font-size="9" font-weight="800" font-style="italic" fill="#fff" opacity="0.8">B</text>
    <circle class="c-liveF" r="7" fill="#25a6ff" stroke="#fff" stroke-width="2.2"/>
    <circle class="c-liveB" r="7" fill="#25a6ff" stroke="#fff" stroke-width="2.2"/>
  </g>
  <line class="c-streak" stroke="url(#cStreak)" stroke-width="9" stroke-linecap="round"/>
  <defs><linearGradient id="cStreak" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="150">
    <stop offset="0" stop-color="#fff" stop-opacity="0.55"/><stop offset="1" stop-color="#fff" stop-opacity="0.55"/></linearGradient></defs>
  <g class="c-ghostF"><circle r="10.5" fill="rgba(255,255,255,0.38)" stroke="#fff" stroke-width="2"/><circle r="5" fill="none" stroke="#fff" stroke-width="1.4" opacity="0.8"/></g>
  <g class="c-ghostB"><circle r="10.5" fill="rgba(255,255,255,0.38)" stroke="#fff" stroke-width="2"/><circle r="5" fill="none" stroke="#fff" stroke-width="1.4" opacity="0.8"/></g>
  <circle class="c-liveDrag" r="7" fill="#25a6ff" stroke="#fff" stroke-width="2.2"/>
  <g class="c-flash"><circle cx="50" cy="75" r="30" fill="rgba(40,200,120,0.25)" stroke="#7dffb0" stroke-width="3"/>
    <path d="M37 76l9 9 18-20" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>
</svg>`;function HX(D,$){let Y=document.createElement("div");Y.className=`hud-coach ${$}`,Y.innerHTML=QZ;let X=document.createElement("div");X.className="c-cap ink-sm",Y.appendChild(X),D.appendChild(Y);let N=(_)=>Y.querySelector(_),K=N(".c-board"),M=N(".c-ghostF"),J=N(".c-ghostB"),L=N(".c-liveF"),Q=N(".c-liveB"),H=N(".c-liveDrag"),Z=N(".c-streak"),W=N(".c-flash"),F=new Map,B=(_,G,P)=>{let S=F.get(_);if(!S)F.set(_,S=new Map);if(S.get(G)===P)return;S.set(G,P),_.setAttribute(G,P)},O=(_)=>_.toFixed(2),U="",E="",R=(_,G,P,S,z)=>{B(_,"transform",`translate(${O(G)} ${O(P)}) scale(${O(S)})`),B(_,"opacity",O(z))},q=(_,G,P,S=1,z=1)=>{B(K,"transform",`translate(${O(G)} ${O(P)}) rotate(${O(_)} 50 75) translate(50 ${k3.y+30}) scale(${O(S)} ${O(S*z)}) translate(-50 ${-(k3.y+30)})`)},C=(_,G,P,S)=>{let z=G*Math.PI/180,A=_.x-50,w=_.y-75;return{x:50+A*Math.cos(z)-w*Math.sin(z)+P,y:75+A*Math.sin(z)+w*Math.cos(z)+S}};function I(_,G,P,S,z,A){let w=O(P);if(w!==E)Y.style.setProperty("opacity",w),Y.style.setProperty("visibility",P>0.01?"visible":"hidden"),E=w;if(A!==U)X.textContent=A,U=A;if(P<=0.01)return;let V=!!S&&S.count>=2,T=!!S&&S.count>0,y=T?0.3:1,k=0,v=0,l=0,b=1,p=1,d={x:r3.x,y:r3.y,s:1,op:0},g={x:k3.x,y:k3.y,s:1,op:0},m=null;switch(_){case"swipe":{let N6=Math.floor(G/0.85),W6=G%0.85/0.85,A6=N6%2===0?38:62,h6=y4(K3((W6-0.12)/0.6)),v6=K3(W6/0.12)*(1-K3((W6-0.8)/0.2)),V6=30+90*h6;d={x:A6,y:V6,s:1,op:v6},m={x:A6,y0:30,y1:V6,op:v6*0.8},b=0.94;break}case"flick":{let N6=G%1.4/1.4,W6=f4(K3((N6-0.35)/0.15)),A6=K3(N6/0.1)*(1-K3((N6-0.62)/0.12)),h6=122-100*W6;d={x:50,y:h6,s:W6<0.01?0.88:1,op:A6},m={x:50,y0:122,y1:h6,op:A6*0.8},l=-26*f4(K3((N6-0.42)/0.3)),b=1-0.18*K3((N6-0.42)/0.3);break}case"place":case"land":case"title":{let E6=_==="title"?2.6:1.9,N6=G%E6,W6=EX(N6/0.3,1.6),A6=EX((N6-0.18)/0.3,1.6),h6=1-K3((N6-(E6-0.3))/0.3);g={x:k3.x,y:k3.y,s:1.9-0.9*W6,op:K3(N6/0.1)*h6},d={x:r3.x,y:r3.y,s:1.9-0.9*A6,op:K3((N6-0.18)/0.1)*h6};let v6=K3((N6-0.4)/0.25);if(b=1+0.05*Math.sin(v6*Math.PI),_==="title"){let V6=K3((N6-0.75)/1.4);k=16*Math.sin(V6*Math.PI*2)*(1-K3((N6-2.1)/0.3));let g6=C(r3,k,0,0),i=C(k3,k,0,0);d={...d,x:g6.x,y:g6.y},g={...g,x:i.x,y:i.y}}break}case"steer":{let N6=Math.floor(G/1.3)%4,W6=G%1.3/1.3,A6=y4(K3(W6/0.4))*(1-y4(K3((W6-0.7)/0.3))),h6=N6%2===0?1:-1;if(N6<2)k=h6*24*A6;else v=h6*14*A6;let v6=C(r3,k,v,0),V6=C(k3,k,v,0);d={x:v6.x,y:v6.y,s:1,op:K3(G/0.2)},g={x:V6.x,y:V6.y,s:1,op:K3(G/0.2)};break}case"pump":{let N6=G%0.8/0.8,W6=N6<0.25?f4(N6/0.25):1-y4((N6-0.25)/0.55);p=1-0.07*W6;let A6={x:r3.x,y:k3.y+30-(k3.y+30-r3.y)*p};d={x:A6.x,y:A6.y,s:1.3-0.35*W6,op:0.45+0.55*W6},g={x:k3.x,y:k3.y,s:1,op:1};break}case"jump":{let N6=G%1.3/1.3,W6=f4(K3((N6-0.3)/0.14)),A6=1-K3((N6-0.55)/0.15),h6=K3((N6-0.85)/0.15);d={x:r3.x,y:r3.y-30*W6*(1-h6),s:1,op:Math.max(A6,h6)},g={x:k3.x,y:k3.y-30*W6*(1-h6),s:1,op:Math.max(A6,h6)},b=1+0.16*Math.sin(K3((N6-0.32)/0.45)*Math.PI),l=-8*Math.sin(K3((N6-0.32)/0.45)*Math.PI);break}case"mirror":break}if(V&&S)k=S.twist*26,v=S.slide*16,l=0,b=1,p=S.pumping?0.93:1;if(q(k,v,l,b,p),R(M,d.x,d.y,d.s,d.op*y),R(J,g.x,g.y,g.s,g.op*y),m)B(Z,"x1",O(m.x)),B(Z,"x2",O(m.x)),B(Z,"y1",O(m.y0)),B(Z,"y2",O(m.y1)),B(Z,"opacity",O(m.op*y));else B(Z,"opacity","0");B(L,"cx",String(r3.x)),B(L,"cy",String(r3.y)),B(Q,"cx",String(k3.x)),B(Q,"cy",String(k3.y));let a=V||!!S&&S.count===1&&S.hasFront&&_!=="swipe"&&_!=="flick",c=V||!!S&&S.count===1&&S.hasBack;B(L,"opacity",a?"1":T&&S.hasBack&&!S.hasFront?"0.5":"0"),B(L,"fill",a?"#25a6ff":"none"),B(Q,"opacity",c?"1":"0");let f=!!S&&S.count===1&&(_==="swipe"||_==="flick");if(B(H,"opacity",f?"1":"0"),f&&S)B(H,"cx",O(Math.max(10,Math.min(90,50+S.dragX*160)))),B(H,"cy",O(Math.max(12,Math.min(138,75+S.dragY*160))));if(z>=0&&z<1){let E6=0.6+0.5*EX(z/0.35,2);B(W,"transform",`translate(50 75) scale(${O(E6)}) translate(-50 -75)`),B(W,"opacity",O(K3(z/0.1)*(1-K3((z-0.65)/0.35))))}else B(W,"opacity","0")}return{el:Y,render:I}}var a1=3,WZ=0.3,r1=0.28,ZZ=3,t1={x:0.85,y:0.6},e1={x:0.15,y:0.72};var GZ=new Set(["skim","wave","air","wipeout"]),EZ={perfectThrow:"perfect",goodThrow:"good",cleanMount:"banner",sloppyMount:"warn",air:"info",cleanLanding:"perfect",sketchyLanding:"warn",wrap:"banner",soulCarve:"banner",stumble:"warn",wipeout:"bad"};var DK={swipe:["Swipe to run","Tap ↓ to run"],flick:["Flick at the waterline","↑ at the waterline"],place:["Both fingers down","Space: feet on"],land:["Fingers down to land","Space to land"],steer:["Twist to steer","←/→ to steer"],pump:["Press front to pump","Hold ↓ to pump"],jump:["Flick both to jump","Space to jump"],title:["Your fingers are feet","Arrows + Space ride"],mirror:["",""]},HZ=0.88,$K=0.75;var UZ=0.5,CZ=0.13,BZ=0.35,FZ=0.5,YK=[['<path d="M12 3v15M6.5 12.5L12 18l5.5-5.5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',"SWIPE DOWN","TAP ↓ ↓","RUN"],['<path d="M12 21V6M6.5 11.5L12 6l5.5 5.5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',"FLICK UP","↑","THROW"],['<circle cx="7.5" cy="16" r="3.6" fill="#fff"/><circle cx="16.5" cy="8" r="3.6" fill="#7cd0ff"/>',"TWO FINGERS","SPACE","FEET ON"],['<path d="M5 15A8 8 0 0 1 18 7" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M20.5 3.5l.4 6.4-6-1.6z" fill="#fff"/><circle cx="12" cy="17" r="2.4" fill="#7cd0ff"/>',"TWIST / SLIDE","← / →","STEER"],['<circle cx="12" cy="12" r="3.6" fill="#7cd0ff"/><circle cx="12" cy="12" r="8.5" fill="none" stroke="#fff" stroke-width="2.2"/>',"PRESS FRONT","HOLD ↓","PUMP"],['<path d="M3 19Q10 3 19 9" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M21.5 10.5l-6.3 1.6 2.4-6z" fill="#fff"/>',"FLICK PAIR UP","SPACE / ↑","JUMP"]],q3=(D)=>I6(D,0,1),A5=(D)=>1-(1-q3(D))**3,XK=(D)=>q3(D)**3;var b4=(D,$=1.9)=>{let Y=q3(D)-1;return 1+($+1)*Y*Y*Y+$*Y*Y},V5=(D)=>Math.round(D).toLocaleString("en-US"),OZ=(D)=>String(Math.round(D));var NK=new WeakMap;function S7(D,$,Y){let X=NK.get(D);if(!X)NK.set(D,X=new Map);if(X.get($)===Y)return;X.set($,Y),D.style.setProperty($,Y)}var KK=new WeakMap;function l2(D,$){if(KK.get(D)===$)return;KK.set(D,$),D.textContent=$}function Z7(D,$,Y,X){let N=document.createElement(D);if($)N.className=$;if(X)N.textContent=X;return Y?.appendChild(N),N}function UX(D,$,Y,X=1){let N=Q3(45317+X*7919),K=(Z,W)=>Z+(W-Z)*N(),M=[],J=26;for(let Z=0;Z<=26;Z++){let W=Z/26;M.push(`${(10+W*375).toFixed(1)},${(18-W*8+Math.sin(W*3.1)*3+K(-1.6,1.6)).toFixed(1)}`)}for(let Z=0;Z<6;Z++){let W=12+Z*10.5+K(-1.5,1.5);M.push(`${K(372,399).toFixed(1)},${W.toFixed(1)}`,`${K(352,378).toFixed(1)},${(W+5).toFixed(1)}`)}for(let Z=26;Z>=0;Z--){let W=Z/26;M.push(`${(10+W*370).toFixed(1)},${(80-W*12-Math.sin(W*2.7)*3+K(-2,2)).toFixed(1)}`)}for(let Z=5;Z>=0;Z--){let W=20+Z*10.5+K(-1.5,1.5);M.push(`${K(0,10).toFixed(1)},${(W+4).toFixed(1)}`,`${K(10,22).toFixed(1)},${W.toFixed(1)}`)}let L=`M${M.join("L")}Z`,Q=[];for(let Z=0;Z<9;Z++){let W=K(16,74),F=K(20,80);while(F<360){let B=K(30,120),O=Math.min(380,F+B),U=-(O-F)*0.022,E=K(0.8,2.6),R=N()<0.55;Q.push(`<path d="M${F.toFixed(1)} ${(W-F*0.022).toFixed(1)}l${(O-F).toFixed(1)} ${U.toFixed(1)}" stroke="${R?"rgba(255,255,255,0.22)":"rgba(0,24,70,0.22)"}" stroke-width="${E.toFixed(1)}" stroke-linecap="round"/>`),F=O+K(8,50)}}let H=[];for(let Z=0;Z<4;Z++)H.push(`<ellipse cx="${K(380,398).toFixed(1)}" cy="${K(8,70).toFixed(1)}" rx="${K(1.5,4).toFixed(1)}" ry="${K(1,2).toFixed(1)}" fill="url(#${D})"/>`);return`<svg viewBox="0 0 400 90" preserveAspectRatio="none" aria-hidden="true">
    <defs><linearGradient id="${D}" x1="0" y1="0" x2="0.15" y2="1">
      <stop offset="0" stop-color="${$}"/><stop offset="1" stop-color="${Y}"/></linearGradient></defs>
    <path fill="rgba(6,34,80,0.5)" transform="translate(3 6)" d="${L}"/>
    <path fill="url(#${D})" d="${L}"/>
    <g fill="none">${Q.join("")}</g>${H.join("")}
  </svg>`}var RZ=`<svg viewBox="0 0 44 44" aria-hidden="true">
  <circle cx="22" cy="22" r="18" fill="rgba(10,30,50,0.18)" stroke="rgba(6,24,44,0.35)" stroke-width="5"/>
  <circle cx="22" cy="22" r="18" fill="none" stroke="#fff" stroke-width="2.4"/>
  <rect x="16.2" y="14.5" width="3.6" height="15" rx="1.8" fill="#fff"/>
  <rect x="24.2" y="14.5" width="3.6" height="15" rx="1.8" fill="#fff"/>
</svg>`,CX='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4a8 8 0 1 1-7.4 5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M3 3.5l2 6 5.6-2.6z" fill="currentColor"/></svg>',qZ='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M7.5 8L12 3.5 16.5 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 12v8h14v-8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',_Z='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg>',MK="skimline.name",PZ='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#14202c"/><path d="M9 7l6 5-6 5z" fill="#fff"/></svg>';function JK(){let D=null,$=[],Y=(e)=>{for(let S6 of $)S6(e)},X=0,N=0,K=!0,M=!1,J,L,Q,H=[],Z,W,F,B,O,U,E,R,q,C,I,_,G,P,S,z,A,w=[],V,T=0,y=0,k=0,v=-10,l=1,b=0,p=-10,d=2*Math.PI*21,g=[],m=0,a=null,c=null,f=0,E6=0,N6=0,W6=0,A6=0,h6=!1,v6=new Set,V6=1.7777777777777777,g6=0,i=0.5,Y6=0,J6=0,D6=0,q6=!1,R6=!1,s=0,M6=0,x=-10,Q6=null,B6=1,f6=!1,$6=0,P6=[],U6=[],u6=!1,a6=0,u=!1,j=-1,o=null,H6=null,L6=null,k6=null,T6=0,G6=-10,X6,w6,r,F6,Z6,y6,m6,_6,x6,n6,c6,Y7=()=>{try{let e=localStorage.getItem(MK);return e===null?null:F2(e)}catch{return null}},E7=(e)=>F2(e).toUpperCase();function t(e){c6.textContent=e,G6=X}function o6(){k6=null;let e=++T6;if(!L6)return;L6(Y7()??"").then((S6)=>{if(e===T6)k6=S6},()=>{})}function b6(e){try{let S6=document.createElement("textarea");S6.value=e,S6.setAttribute("readonly",""),S6.style.cssText="position:fixed;left:-99px;top:0;opacity:0",document.body.appendChild(S6),S6.select();let s6=document.execCommand("copy");return S6.remove(),s6}catch{return!1}}async function j6(){let e=k6;if(!e&&L6)e=await L6(Y7()??"").catch(()=>null);if(!e){t("NOTHING TO SHARE YET");return}let S6=navigator;if(typeof S6.share==="function")try{await S6.share({title:e.title,text:e.text,url:e.url});return}catch(X7){if(X7?.name==="AbortError")return}let s6=`${e.text} ${e.url}`;try{await navigator.clipboard.writeText(s6),t("LINK COPIED")}catch{t(b6(s6)?"LINK COPIED":"COULD NOT COPY THE LINK")}}let d6=!1;function r6(e){d6=e,x6.value=Y7()??"",_6.classList.add("show"),C.classList.add("naming"),x6.focus()}function M7(e){if(!_6.classList.contains("show"))return;if(_6.classList.remove("show"),C.classList.remove("naming"),x6.blur(),!e)return;try{localStorage.setItem(MK,F2(x6.value))}catch{}if(T7(),o6(),d6)j6()}function T7(){let e=Y7();l2(n6,e?`SHARING AS ${e.toUpperCase()}  ✎`:"ADD YOUR NAME  ✎")}function I7(e){L=Z7("div","hud-score",e);let S6=Z7("div","hud-score-col",L);Q=Z7("div","hud-total ink",S6,"0");let s6=Z7("div","hud-flow",S6);H=[];for(let X7=0;X7<a1;X7++)H.push(Z7("i","",Z7("b","",s6)));Z=Z7("div","hud-mult",L),Z.innerHTML=`<svg viewBox="0 0 50 50" aria-hidden="true">
      <circle cx="25" cy="25" r="21" fill="rgba(8,26,46,0.28)" stroke="rgba(255,255,255,0.32)" stroke-width="3.2"/>
      <circle class="arc" cx="25" cy="25" r="21" fill="none" stroke="#25a6ff" stroke-width="3.6" stroke-linecap="round"
        transform="rotate(-90 25 25)" stroke-dasharray="${d.toFixed(2)}" stroke-dashoffset="${d.toFixed(2)}"/>
    </svg>`,F=Z.querySelector("circle.arc"),B=Z7("i","hud-mult-flash",Z),W=Z7("span","ink",Z,"x1")}function C7(e){U=Z7("div","hud-hints",e),E=HX(U,"play")}function K7(e){C=Z7("div","hud-summary",e),I=Z7("div","card",C),P=Z7("div","hud-newbest ink",void 0,"NEW BEST!"),_=Z7("div","actions",C);let S6=Z7("button","hud-again",_);S6.innerHTML=`${CX}<span>RIDE AGAIN</span>`,S6.setAttribute("aria-label","Ride again"),S6.addEventListener("click",()=>Y("restart")),F6=S6,Z6=Z7("button","hud-again hud-share"),Z6.innerHTML=`${qZ}<span>SHARE</span>`,Z6.setAttribute("aria-label","Share this run"),Z6.addEventListener("click",()=>{if(Y7()===null)r6(!0);else j6()}),_.insertBefore(Z6,S6),m6=Z7("button","hud-again hud-share",_),m6.innerHTML=`${CX}<span>WATCH AGAIN</span>`,m6.addEventListener("click",()=>Y("watch")),y6=Z7("button","hud-again hud-beat",_),y6.innerHTML=`${_Z}<span>BEAT IT</span>`,y6.setAttribute("aria-label","Beat this score"),y6.addEventListener("click",()=>Y("beat")),_6=Z7("div","hud-name",C),x6=Z7("input","",_6),x6.type="text",x6.maxLength=KX,x6.placeholder="YOUR NAME",x6.autocomplete="off",x6.spellcheck=!1,x6.setAttribute("autocapitalize","characters"),x6.setAttribute("autocorrect","off"),x6.setAttribute("enterkeyhint","done"),x6.setAttribute("aria-label","Your name (optional)");for(let X7 of["keydown","keyup","keypress"])x6.addEventListener(X7,(t6)=>{if(t6.stopPropagation(),X7==="keydown"&&t6.key==="Enter")M7(!0);else if(X7==="keydown"&&t6.key==="Escape")M7(!1)});x6.addEventListener("input",()=>{let X7=Array.from(x6.value).filter((t6)=>/[\p{L}\p{N} _.'-]/u.test(t6)).slice(0,KX).join("");if(X7!==x6.value)x6.value=X7}),Z7("button","hud-name-ok",_6,"OK").addEventListener("click",()=>M7(!0)),n6=Z7("button","hud-name-chip",C),n6.addEventListener("click",()=>r6(!1)),c6=Z7("div","hud-toast",C),C.addEventListener("pointerdown",(X7)=>{if(X7.target===C)M7(!1)}),G=Z7("button","hud-skip",e),G.innerHTML=`${PZ}<span>SKIP</span>`,G.addEventListener("click",()=>Y("skip"))}function G7(e){X6=Z7("div","hud-replay",e);let S6=Z7("div","tag",X6);Z7("i","",S6),Z7("span","",S6,"REPLAY"),w6=Z7("div","line ink",X6),r=Z7("div","hud-target ink-sm",e)}function q7(e){let S6=o!==null&&!f6&&e.run.phase!=="summary";if(S7(X6,"display",S6?"flex":"none"),S6){let X7=X6.querySelector(".tag i");S7(X7,"opacity",(0.45+0.55*(0.5+0.5*Math.cos(X*5))).toFixed(3)),G.classList.add("show"),S7(G,"opacity","1")}else if(o!==null)G.classList.remove("show");S7(r,"display",H6!==null&&!f6?"block":"none");let s6=X-G6;S7(c6,"opacity",(s6<2.4?q3(s6/0.12)*q3((2.4-s6)/0.3):0).toFixed(3))}function w7(e){S=Z7("div","hud-title",e);let S6=Z7("div","logo",S);Z7("div","banner",S6).innerHTML=UX("brushTitle","#45b6ff","#0f63c4"),Z7("div","word ink-xl",S6,"SKIMLINE"),Z7("div","sub ink-sm",S,"SKIMBOARD SURF");let s6=typeof matchMedia==="function"&&matchMedia("(pointer: coarse)").matches;Z7("div","tap ink",S,s6?"TAP TO START":"PRESS ENTER TO START"),R=HX(S,"title")}function p7(e){z=Z7("div","hud-sheet",e);let S6=Z7("div","sheet-card",z);Z7("h2","",S6,"PAUSED");let s6=Z7("button","hud-again",S6);s6.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg><span>RESUME</span>',s6.addEventListener("click",()=>i6(!1));let X7=Z7("div","sheet-row",S6),t6=Z7("button","sheet-btn",X7);t6.innerHTML=`${CX}<span>RESTART</span>`,t6.addEventListener("click",()=>{M=!1,z.classList.remove("show"),J.classList.remove("hidden"),Y("restart")}),A=Z7("button","sheet-btn toggle",X7),A.addEventListener("click",()=>u3.set({music:!u3.get().music})),V=Z7("button","sheet-btn toggle",X7),V.addEventListener("click",()=>u3.set({sfx:!u3.get().sfx})),q=Z7("button","sheet-btn toggle",X7),q.addEventListener("click",()=>u3.set({controls:!u3.get().controls}));let J7=()=>{let h7=u3.get();A.innerHTML=`<span>MUSIC</span><b>${h7.music?"ON":"OFF"}</b>`,V.innerHTML=`<span>SOUND</span><b>${h7.sfx?"ON":"OFF"}</b>`,q.innerHTML=`<span>SHOW CONTROLS</span><b>${h7.controls?"ON":"OFF"}</b>`,q.classList.toggle("off",!h7.controls),A.classList.toggle("off",!h7.music),V.classList.toggle("off",!h7.sfx)};J7(),u3.subscribe(J7),Z7("div","sheet-howto-title",S6,"HOW TO PLAY");let N7=Z7("div","sheet-howto",S6);w=YK.map(([h7])=>{let F7=Z7("div","cell",N7);return Z7("div","ico",F7).innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${h7}</svg>`,{gesture:Z7("b","",F7),action:Z7("span","",F7)}}),l7()}function l7(){let e=!B7;try{e=window.matchMedia("(pointer: coarse)").matches||!B7&&!window.matchMedia("(pointer: fine)").matches}catch{}YK.forEach(([,S6,s6,X7],t6)=>{let J7=w[t6];if(!J7)return;l2(J7.gesture,e?S6:s6),l2(J7.action,X7)})}function i6(e){if(e===M)return;if(M=e,e)l7();z.classList.toggle("show",e),J.classList.toggle("hidden",e),Y(e?"pause":"resume")}let B7=!1,i7=(e)=>{if(B7=!0,e.key==="Escape"||e.key==="p"||e.key==="P")i6(!M);else if((e.key==="Enter"||e.key===" ")&&u&&j<0)j=X},x7=()=>{if(u&&j<0)j=X};async function D3(){let e=document.fonts;if(!e?.load)return;let S6=[e.load('italic 900 32px "Skim Display"',"SKIMLINE 0123456789x!"),e.load('italic 800 20px "Skim Condensed"',"RUN SUMMARY 0123456789"),e.load('700 16px "Skim Condensed"',"TOTAL DISTANCE 0123456789")];await Promise.race([Promise.all(S6).catch(()=>{}),new Promise((s6)=>setTimeout(s6,2500))])}function Z3(e,S6,s6,X7=0){if(!O)return;if(g.find((F7)=>F7.text===e&&X-F7.born<0.3))return;let J7=Z7("div",`hud-co ${S6}`,O);if(S6==="banner"||S6==="bad"){let F7=`brush${m++}`;Z7("div","banner",J7).innerHTML=S6==="bad"?UX(F7,"#ff7a5c","#c22d2d",m):UX(F7,"#3fb0ff","#1366c9",m),Z7("div","text ink",J7,e)}else{let F7=e.split(" "),o7=S6==="perfect"&&F7.length>=2?[F7.slice(0,Math.ceil(F7.length/2)).join(" "),F7.slice(Math.ceil(F7.length/2)).join(" ")]:[e],r7=Z7("div","text ink",J7);o7.forEach((D5,v7)=>{if(v7)r7.appendChild(document.createElement("br"));r7.appendChild(document.createTextNode(D5))})}if(X7>0)Z7("div","pts ink-sm",J7,`+${V5(X7)}`);let N7=J7.offsetHeight||40,h7={el:J7,style:S6,text:e,born:X,until:X+Math.max(0.6,s6),y:0,height:N7};g.unshift(h7);while(g.length>ZZ)g.pop().el.remove()}function p3(){let e=0;for(let S6=0;S6<g.length;S6++){let s6=g[S6],X7=X-s6.born;if(X>s6.until+r1){s6.el.remove(),g.splice(S6--,1);continue}s6.y=X7<0.000001?e:s6.y+(e-s6.y)*Math.min(1,N*16);let t6=X7/WZ,J7=q3((X-s6.until)/r1),N7=0,h7=1,F7=0,o7=1;if(s6.style==="banner"||s6.style==="bad"){F7=-7;let v7=A5(t6*1.25),t7=s6.el.firstElementChild;S7(t7,"transform",`scaleX(${(v7*(1-XK(J7))).toFixed(3)})`),S7(t7,"transform-origin",J7>0?"100% 50%":"0% 50%");let R7=q3((X7-0.06)/0.22),J3=s6.el.children[1];S7(J3,"transform",`translateX(${((1-b4(R7,1.4))*-1.5+J7*1.2).toFixed(3)}em)`),S7(J3,"opacity",(q3(R7*3)*(1-J7)).toFixed(3)),h7=1+0.12*(1-A5(t6))}else F7=-5,h7=t6<1?1.75-0.75*b4(t6,2.4):1,o7=q3(t6*4)*(1-J7),N7=-2.2*XK(J7),F7+=(1-A5(t6))*-6;let r7=s6.el.querySelector(".pts");if(r7){let v7=q3((X7-0.12)/0.2);S7(r7,"opacity",(v7*(1-J7)).toFixed(3)),S7(r7,"transform",`translateY(${((1-A5(v7))*0.6).toFixed(3)}em)`)}S7(s6.el,"opacity",o7.toFixed(3)),S7(s6.el,"transform",`translate(${N7.toFixed(3)}em, ${s6.y.toFixed(1)}px) rotate(${F7.toFixed(2)}deg) scale(${h7.toFixed(3)})`);let D5=r7&&(s6.style==="banner"||s6.style==="bad")?s6.height*0.35:0;e+=(s6.height*1.2+D5+6)*(1-J7)}}function h(e){if(o)return;if(v6.has(e))return;if(v6.add(e),c===e||e==="land"&&c==="land")W7(c);u3.practised(e)}let K6=(e)=>u3.get().controls||!u3.learnt(e);function z6(e){let S6=e.run.phase,s6=e.input.count;if(e.run.ending)return{kind:"none"};switch(S6){case"runup":if(N6<3&&K6("swipe"))return{kind:"swipe"};if(K6("flick"))return{kind:"flick"};return{kind:"none"};case"throw":case"mount":return s6<2&&K6("place")?{kind:"place",front:t1,back:e1}:{kind:"none"};case"skim":case"wave":{if(K6("steer")&&!q6){let X7=e.run.nextSetIn,t6=S6==="skim"&&e.run.phaseTime<3.5,J7=X7!==void 0?X7>0&&X7<4:S6==="skim"&&e.run.phaseTime>9&&e.run.phaseTime<13;if(t6||J7)return{kind:"steer"}}if(A6<4&&K6("pump")&&e.run.phaseTime<11&&S6==="skim")return{kind:"pump"};if(S6==="wave"&&K6("jump")&&!R6)return{kind:"jump"};return{kind:"none"}}case"air":return s6<2&&K6("land")?{kind:"place",front:t1,back:e1}:{kind:"none"};default:return{kind:"none"}}}let C6=(e,S6)=>e.kind===S6.kind;function O6(e){let S6=e.run.phase,s6=e.input.count;if(S6==="runup"&&s6>0&&W6===0){if(N6++,N6===3&&c==="swipe")W7("swipe")}W6=s6;let X7=e.board.pumping;if((S6==="skim"||S6==="wave")&&X7!==h6){if(A6++,A6===4&&c==="pump")W7("pump");if(A6>=4)h("pump")}h6=X7;let t6=e.input,J7=t6.count>=2&&!!t6.front&&!!t6.back;if(J7&&Y6<2)g6=t6.angle,i=t6.center.x;if(Y6=t6.count,t6.steer!==void 0&&Number.isFinite(t6.steer))J6=I6(t6.steer,-1,1);else if(J7){let N7=Math.atan2(Math.sin(t6.angle-g6),Math.cos(t6.angle-g6));s=I6(N7/UZ,-1,1),M6=I6((t6.center.x-i)/CZ,-1,1),J6=I6(s+M6,-1,1)}else J6=0;if(t6.steer!==void 0&&Number.isFinite(t6.steer))s=J6,M6=0;else if(!J7)s=M6=0;if((S6==="skim"||S6==="wave")&&Math.abs(J6)>BZ){if(D6+=N,D6>=FZ)q6=!0,h("steer")}else D6=Math.max(0,D6-N)}function D7(e,S6){switch(e.kind){case"none":return null;case"place":return S6==="air"?"land":"place";default:return e.kind}}function W7(e){if(o)return;x=X,Q6=e}function $7(e){let S6=e.run.phase,s6=f6||M||u||!!o,X7=s6?null:D7(a??z6(e),S6),t6=Q6!==null&&X-x<$K;if(t6&&!s6)X7=Q6;let J7=!1;if(!X7&&!s6&&(S6==="skim"||S6==="wave")&&!e.run.ending&&Math.abs(J6)>0.5)X7="mirror",J7=!0;if(M)f=0;if(X7!==c){if(f=Math.max(0,f-N*7),f<=0)c=X7,E6=X}else f=Math.min(1,f+N*5);let h7=c,F7=h7?f*HZ:0;B6+=((J7?0.62:1)-B6)*Math.min(1,N*6),S7(E.el,"transform",`scale(${B6.toFixed(3)})`);let o7=e.input,r7=o7.count>0&&!o?{count:o7.count,hasFront:!!o7.front,hasBack:!!o7.back,twist:s,slide:M6,pumping:e.board.pumping,dragX:o7.front?o7.front.x-o7.front.startX:o7.back?o7.back.x-o7.back.startX:0,dragY:o7.front?o7.front.y-o7.front.startY:o7.back?o7.back.y-o7.back.startY:0}:null,D5=t6&&h7===Q6?(X-x)/$K:-1,v7=h7?DK[h7][B7?1:0]:"";E.render(h7??"mirror",X-E6,F7,r7,D5,v7)}function L7(e,S6){let s6=e.score,X7=GZ.has(e.run.phase)&&!f6?1:0;if(k=S6?X7:I6(k+Math.sign(X7-k)*N*5,0,1),S7(L,"opacity",k.toFixed(3)),S7(L,"transform",`translateY(${((1-A5(k))*-1.2).toFixed(3)}em)`),s6.total>y+40&&!S6)v=X;if(y=s6.total,S6||Math.abs(s6.total-T)<1)T=s6.total;else T+=(s6.total-T)*Math.min(1,N*9)+Math.sign(s6.total-T)*Math.min(Math.abs(s6.total-T),N*30);l2(Q,OZ(T));let t6=(X-v)/0.3;if(S7(Q,"transform",`scale(${(t6<1?1+0.18*Math.sin(t6*Math.PI):1).toFixed(3)})`),s6.multiplier>l&&!S6)p=X,b=0;if(S6||s6.multiplier<l)b=s6.flow;if(l=s6.multiplier,b+=(s6.flow-b)*Math.min(1,N*8),S6)b=s6.flow;l2(W,`x${s6.multiplier}`),S7(F,"stroke-dashoffset",(d*(1-q3(b))).toFixed(2));let J7=(X-p)/0.45,N7=J7<1?1+0.38*Math.sin(J7*Math.PI)*(1-J7*0.6):1;S7(Z,"transform",`scale(${N7.toFixed(3)})`),S7(B,"opacity",(J7<1?0.9*(1-J7):0).toFixed(3)),S7(B,"transform",`translate(-50%, -50%) scale(${(J7<1?1+0.9*A5(J7):1).toFixed(3)})`);let h7=q3(b)*a1;H.forEach((F7,o7)=>S7(F7,"transform",`scaleX(${q3(h7-o7).toFixed(3)})`))}function U7(){if(!f6)return;let e=X-$6,S6=A5(e/0.24);S7(I,"transform",`translateX(${((1-S6)*3).toFixed(3)}em)`),S7(I,"opacity",q3(e/0.12).toFixed(3)),U6.forEach((J7,N7)=>{let h7=q3((e-0.08-N7*0.025)/0.16);S7(J7,"opacity",h7.toFixed(3)),S7(J7,"transform",`translateX(${((1-A5(h7))*1.2).toFixed(3)}em)`)});for(let J7 of P6){let N7=A5((e-J7.at)/0.28);l2(J7.el,J7.fmt(J7.value*N7))}let s6=I.querySelector(".bar i");if(s6)S7(s6,"transform",`scaleX(${(Number(s6.dataset.v??0)*A5((e-0.15)/0.3)).toFixed(3)})`);let X7=(e-0.3)/0.14;S7(P,"display",u6?"block":"none"),S7(P,"opacity",q3(X7*3).toFixed(3)),S7(P,"transform",`rotate(-9deg) scale(${(X7<1?2.3-1.3*A5(X7):1+0.03*Math.sin((e-0.44)*5)).toFixed(3)})`);let t6=b4((e-0.18)/0.22,1.6);S7(_,"opacity",q3((e-0.18)/0.1).toFixed(3)),S7(_,"transform",`translateY(${((1-t6)*1.5).toFixed(3)}em)`),S7(G,"opacity",q3((e-0.22)/0.12).toFixed(3))}function j7(e){if(!u)return;if(j<0&&e.run.phase!=="runup"&&e.run.phase!=="menu")j=X;let S6=j<0?0:q3((X-j)/0.3);if(S6>=1){u=!1,S7(S,"display","none");return}S7(S,"display","flex"),S7(S,"opacity",(1-S6).toFixed(3));let s6=S.querySelector(".logo"),X7=b4(X/0.4,1.6);S7(s6,"transform",`rotate(-6deg) scale(${((0.6+0.4*X7)*(1+S6*0.25)).toFixed(3)})`),R.render("title",X,0.9,null,-1,DK.title[B7?1:0]);let t6=S.querySelector(".tap");S7(t6,"opacity",(0.55+0.45*(0.5+0.5*Math.cos(X*4))).toFixed(3)),S7(t6,"transform",`scale(${(1+0.04*Math.cos(X*4)).toFixed(3)})`)}let g7={async init(e){D=e,e.replaceChildren(),e.classList.add("hud"),J=Z7("button","hud-pause",e),J.innerHTML=RZ,J.setAttribute("aria-label","Pause"),J.addEventListener("click",()=>i6(!M)),I7(e),O=Z7("div","hud-callouts",e),C7(e),K7(e),G7(e),w7(e),p7(e);let S6=window.__skim?.options;if(u=!!S6&&!S6.phase&&!S6.autopilot&&!o,!u)S7(S,"display","none");T7(),window.addEventListener("pointerdown",x7,{capture:!0,passive:!0}),window.addEventListener("keydown",i7),window.__skimHud=g7,await D3()},update(e,S6){if(!D)return;N=Math.min(S6.dt,0.1)/I6(e.timeScale||1,0.2,1),X+=N;let s6=!1;for(let t6 of S6.events)switch(t6.type){case"reset":s6=!0;for(let J7 of g)J7.el.remove();g.length=0,N6=0,A6=0,v6=new Set,q6=!1,D6=0,f=0,c=null,R6=!1,Q6=null;break;case"score":if(t6.kind!=="distance"&&t6.label){let J7=EZ[t6.kind]??"info";Z3(t6.label,J7,J7==="info"?1:1.5,t6.points)}break;case"wipeout":g7.callout("WIPEOUT!","bad",1.8);break;case"judgement":if(t6.grade==="perfect"||t6.grade==="good")if(t6.what==="throw")h("flick");else if(t6.what==="mount")h("place");else h("land");break;case"phase":if(t6.from==="runup"&&t6.to==="throw"&&N6>=3)h("swipe");break;case"launch":R6=!0,h("jump");break}if(a6=e.score.best,S6.width>0&&S6.height>0)V6=S6.width/S6.height;O6(e);let X7=e.run.phase==="summary"&&e.run.summary!==null;if(X7&&!f6)g7.showSummary(e.run.summary);else if(!X7&&f6)g7.hideSummary();L7(e,s6),p3(),$7(e),U7(),q7(e),j7(e),S7(D,"visibility",K?"visible":"hidden")},callout(e,S6,s6=1.4){Z3(e,S6,s6)},setFingerHint(e){a=e.kind==="none"?null:e},showSummary(e){f6=!0,$6=X,I.replaceChildren(),P6=[],U6=[];let S6=o!==null,s6=H6;u6=e.newBest&&!S6,Z7("h2","",I,S6?E7(o.name)?`${E7(o.name)}'S RUN`:"SHARED RUN":"RUN SUMMARY");let X7=Z7("div","body",I),t6=(v7,t7,R7,J3)=>{P6.push({el:v7,value:t7,fmt:R7,at:J3}),v7.textContent=R7(0)},J7=(v7,t7="")=>{let R7=Z7("div",`row ${t7}`,X7);return U6.push(R7),Z7("span","",R7,v7),Z7("b","",R7)},N7=Z7("div","row head total",X7);if(U6.push(N7),Z7("span","",N7,"SCORE"),t6(Z7("b","",N7),e.total,V5,0.1),N7.appendChild(P),s6&&!S6){let v7=e.total-s6.total,t7=E7(s6.name),R7=Z7("div",`row verdict ${v7>0?"win":"lose"}`,X7);U6.push(R7),Z7("span","",R7,v7>0?t7?`YOU BEAT ${t7}!`:"YOU BEAT IT!":v7===0?t7?`TIED WITH ${t7}`:"A TIE":`${V5(-v7)} SHORT OF ${t7||"THE TARGET"}`),Z7("b","",R7,v7>0?`+${V5(v7)}`:V5(s6.total))}t6(J7("DISTANCE"),e.distance,(v7)=>`${v7.toFixed(1)} m`,0.11),t6(J7("TOP SPEED"),e.topSpeed*3.6,(v7)=>`${v7.toFixed(0)} km/h`,0.12),t6(J7("AIRS"),e.airs,(v7)=>`${Math.round(v7)}${e.airs>0?`  ·  ${e.bestAirTime.toFixed(1)}s best`:""}`,0.14),t6(J7("TRICK POINTS","accent"),e.trickPoints,V5,0.16);let h7=Z7("div","bar",X7);U6.push(h7);let F7=Z7("i","",h7);F7.dataset.v=String(q3(e.total>0?e.trickPoints/e.total:0));let o7=new Map;for(let v7 of e.bonuses){let t7=v7.label.replace(/!+$/,""),R7=o7.get(t7)??{n:0,pts:0};R7.n++,R7.pts+=v7.points,o7.set(t7,R7)}let r7=[...o7].sort((v7,t7)=>t7[1].pts-v7[1].pts),D5=r7.length>5?r7.slice(0,4):r7;if(D5.forEach(([v7,t7],R7)=>{t6(J7(t7.n>1?`${v7} ×${t7.n}`:v7,"bonus"),t7.pts,(J3)=>`+${V5(J3)}`,0.18+R7*0.02)}),r7.length>D5.length){let v7=r7.slice(D5.length),t7=v7.reduce((R7,[,J3])=>R7+J3.pts,0);t6(J7(`+${v7.length} MORE BONUSES`,"bonus"),t7,(R7)=>`+${V5(R7)}`,0.28)}if(!e.newBest&&!S6)l2(J7("BEST","best"),V5(Math.max(a6,e.total)));if(C.classList.add("show"),C.classList.toggle("replay",S6),G.classList.toggle("show",!S6&&!L6),S7(F6,"display",S6?"none":"flex"),S7(Z6,"display",S6||!L6?"none":"flex"),S7(n6,"display",S6||!L6?"none":"block"),S7(m6,"display",S6?"flex":"none"),S7(y6,"display",S6?"flex":"none"),!S6)o6();U7()},hideSummary(){M7(!1),G6=-10,f6=!1,C?.classList.remove("show"),G?.classList.remove("show")},setVisible(e){K=e,D?.classList.toggle("hud-hidden",!e)},onAction(e){$.push(e)},setReplay(e){if(o=e?{name:F2(e.name),total:Math.max(0,Math.round(Number(e.total)||0))}:null,D?.classList.toggle("replaying",o!==null),!o){G?.classList.remove("show");return}if(u=!1,S)S7(S,"display","none");let S6=E7(o.name);if(w6)w6.textContent=`${S6||"THIS RUN"} SCORED ${V5(o.total)} — CAN YOU BEAT IT?`},setChallenge(e){if(H6=e?{name:F2(e.name),total:Math.max(0,Math.round(Number(e.total)||0))}:null,r)r.textContent=H6?`TARGET ${V5(H6.total)}${E7(H6.name)?`  ·  ${E7(H6.name)}`:""}`:""},setShare(e){L6=e},dispose(){window.removeEventListener("pointerdown",x7,{capture:!0}),window.removeEventListener("keydown",i7),D?.replaceChildren(),D=null,$.length=0,g.length=0}};return g7}function LK(D){let $=new URLSearchParams(D).get("gpu");return $==="mesh"?"mesh":$==="1"||$==="pass"?"pass":"off"}function QK(D,$){let Y=D.getContext(),X=$==="off"?null:Y.getExtension("EXT_disjoint_timer_query_webgl2"),N=[],K=[],M={},J={},L=null,Q=new WeakSet,H=(F)=>{if(!X||L)return;let B=K.pop()??Y.createQuery();if(!B)return;Y.beginQuery(X.TIME_ELAPSED_EXT,B),L={q:B,label:F}},Z=()=>{if(!X||!L)return;Y.endQuery(X.TIME_ELAPSED_EXT),N.push(L),L=null},W=(F)=>{if(F.name)return F.name;let B=F.material,U=F.geometry?.attributes?.position?.count??0,E=F.parent,R="";while(E&&!E.isScene){if(E.name){R=E.name+"/";break}E=E.parent}return`${R}${B?.name||B?.type||F.type}#${U}`};return{mode:$,supported:!!X,begin:H,end:Z,poll(){if(!X)return;let F=Y.getParameter(X.GPU_DISJOINT_EXT),B=!1;while(N.length){let U=N[0];if(!Y.getQueryParameter(U.q,Y.QUERY_RESULT_AVAILABLE))break;N.shift();let E=Y.getQueryParameter(U.q,Y.QUERY_RESULT);if(K.push(U.q),!F)M[U.label]=(M[U.label]??0)+E/1e6;B=!0}if(!B)return;let O=0;for(let U in M){let E=M[U];O+=E,J[U]=J[U]===void 0?E:J[U]*0.9+E*0.1,M[U]=0}J.total=J.total===void 0?O:J.total*0.9+O*0.1},read(){return{...J}},hookScene(F){if(!X||$!=="mesh")return;F.traverse((B)=>{let O=B;if(!(O.isMesh||O.isPoints||O.isSprite||O.isLine)||Q.has(B))return;Q.add(B);let U=W(B),E=B.onBeforeRender,R=B.onAfterRender;B.onBeforeRender=function(...q){E.apply(this,q),H(U)},B.onAfterRender=function(...q){Z(),R.apply(this,q)}})}}}var OD=6,h4=80,AZ=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,VZ=`
precision highp float;
uniform sampler2D uTex;
uniform vec2 uTexel;
uniform float uThreshold;
uniform float uKnee;
varying vec2 vUv;
vec3 pre(vec2 uv) {
  vec3 c = min(texture2D(uTex, uv).rgb, vec3(24.0));
  float br = max(c.r, max(c.g, c.b));
  float soft = clamp(br - uThreshold + uKnee, 0.0, 2.0 * uKnee);
  soft = soft * soft / (4.0 * uKnee + 1e-4);
  float w = max(soft, br - uThreshold) / max(br, 1e-4);
  // a little un-thresholded light = gentle film halation
  return c * (w + 0.035);
}
void main() {
  vec3 a = pre(vUv + uTexel * vec2(-1.0, -1.0));
  vec3 b = pre(vUv + uTexel * vec2(1.0, -1.0));
  vec3 c = pre(vUv + uTexel * vec2(-1.0, 1.0));
  vec3 d = pre(vUv + uTexel * vec2(1.0, 1.0));
  // Karis average: stops single hot pixels (glitter) from flickering through the chain
  float wa = 1.0 / (1.0 + max(a.r, max(a.g, a.b)));
  float wb = 1.0 / (1.0 + max(b.r, max(b.g, b.b)));
  float wc = 1.0 / (1.0 + max(c.r, max(c.g, c.b)));
  float wd = 1.0 / (1.0 + max(d.r, max(d.g, d.b)));
  gl_FragColor = vec4((a * wa + b * wb + c * wc + d * wd) / (wa + wb + wc + wd), 1.0);
}`,IZ=`
precision highp float;
uniform sampler2D uTex;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec2 t = uTexel;
  vec3 a = texture2D(uTex, vUv + t * vec2(-2.0, -2.0)).rgb;
  vec3 b = texture2D(uTex, vUv + t * vec2(0.0, -2.0)).rgb;
  vec3 c = texture2D(uTex, vUv + t * vec2(2.0, -2.0)).rgb;
  vec3 d = texture2D(uTex, vUv + t * vec2(-2.0, 0.0)).rgb;
  vec3 e = texture2D(uTex, vUv).rgb;
  vec3 f = texture2D(uTex, vUv + t * vec2(2.0, 0.0)).rgb;
  vec3 g = texture2D(uTex, vUv + t * vec2(-2.0, 2.0)).rgb;
  vec3 h = texture2D(uTex, vUv + t * vec2(0.0, 2.0)).rgb;
  vec3 i = texture2D(uTex, vUv + t * vec2(2.0, 2.0)).rgb;
  vec3 j = texture2D(uTex, vUv + t * vec2(-1.0, -1.0)).rgb;
  vec3 k = texture2D(uTex, vUv + t * vec2(1.0, -1.0)).rgb;
  vec3 l = texture2D(uTex, vUv + t * vec2(-1.0, 1.0)).rgb;
  vec3 m = texture2D(uTex, vUv + t * vec2(1.0, 1.0)).rgb;
  vec3 o = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  gl_FragColor = vec4(o, 1.0);
}`,kZ=`
precision highp float;
uniform sampler2D uTex;
uniform vec2 uTexel;
uniform float uWeight;
varying vec2 vUv;
void main() {
  vec2 t = uTexel;
  vec3 o = texture2D(uTex, vUv).rgb * 4.0;
  o += (texture2D(uTex, vUv + t * vec2(-1.0, 0.0)).rgb + texture2D(uTex, vUv + t * vec2(1.0, 0.0)).rgb
      + texture2D(uTex, vUv + t * vec2(0.0, -1.0)).rgb + texture2D(uTex, vUv + t * vec2(0.0, 1.0)).rgb) * 2.0;
  o += texture2D(uTex, vUv + t * vec2(-1.0, -1.0)).rgb + texture2D(uTex, vUv + t * vec2(1.0, -1.0)).rgb
     + texture2D(uTex, vUv + t * vec2(-1.0, 1.0)).rgb + texture2D(uTex, vUv + t * vec2(1.0, 1.0)).rgb;
  gl_FragColor = vec4(o * (uWeight / 16.0), 1.0);
}`,TZ=`
uniform sampler2D uScene;
uniform vec2 uSunUv;
uniform float uSunOn;
uniform float uAspect;
varying vec2 vUv;
varying float vSunVis;
float sunTap(vec2 o) {
  vec3 c = texture2D(uScene, uSunUv + o * vec2(1.0 / uAspect, 1.0)).rgb;
  return smoothstep(3.0, 9.0, dot(c, vec3(0.3, 0.6, 0.1)));
}
void main() {
  vUv = position.xy * 0.5 + 0.5;
  float vis = 0.0;
  if (uSunOn > 0.0) {
    // how much of the sun disc survives rider / clouds / horizon: 9 taps across the disc
    const float r = 0.011;
    vis = sunTap(vec2(0.0)) * 2.0
        + sunTap(vec2(r, 0.0)) + sunTap(vec2(-r, 0.0)) + sunTap(vec2(0.0, r)) + sunTap(vec2(0.0, -r))
        + sunTap(vec2(r, r) * 0.6) + sunTap(vec2(-r, r) * 0.6) + sunTap(vec2(r, -r) * 0.6) + sunTap(vec2(-r, -r) * 0.6);
    vis *= uSunOn / 10.0;
  }
  vSunVis = vis;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,zZ=`
precision highp float;
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform float uBloomStrength;
uniform vec2 uSunUv;
uniform float uAspect;
uniform float uFlare;
uniform float uTime;
uniform float uVignette;
varying vec2 vUv;
varying float vSunVis;

float ghost(vec2 p, vec2 c, float r) {
  float d = length(p - c) / r;
  // soft disc with a slightly brighter rim, like a blurred aperture image
  return smoothstep(1.0, 0.72, d) * (0.55 + 0.45 * smoothstep(0.2, 0.95, d));
}
vec3 lensFlare(vec2 uv) {
  vec2 p = (uv - 0.5) * vec2(uAspect, 1.0);
  vec2 s = (uSunUv - 0.5) * vec2(uAspect, 1.0);
  vec3 f = vec3(0.0);
  // ghosts strung along the sun → centre axis (orange / pink / green, as in the reference)
  f += vec3(0.55, 0.75, 0.25) * ghost(p, -s * 0.58, 0.040) * 0.13;
  f += vec3(1.00, 0.36, 0.30) * ghost(p, -s * 0.80, 0.060) * 0.20;
  f += vec3(1.00, 0.55, 0.22) * ghost(p, -s * 0.97, 0.034) * 0.12;
  f += vec3(0.95, 0.45, 0.55) * ghost(p, -s * 0.30, 0.022) * 0.10;
  f += vec3(0.35, 0.55, 0.85) * ghost(p, s * 0.42, 0.018) * 0.07;
  f += vec3(1.00, 0.62, 0.35) * ghost(p, -s * 1.32, 0.105) * 0.05;
  // anamorphic streak + veiling glare around the sun
  vec2 q = p - s;
  f += vec3(1.0, 0.66, 0.36) * exp(-abs(q.y) * 75.0) * exp(-abs(q.x) * 1.9) * 0.30;
  f += vec3(1.0, 0.70, 0.42) * exp(-length(q) * 4.2) * 0.16;
  return f;
}
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
void main() {
  vec3 c = texture2D(uScene, vUv).rgb;
  c += texture2D(uBloom, vUv).rgb * uBloomStrength;
  if (vSunVis > 0.001) c += lensFlare(vUv) * (vSunVis * uFlare);

  // ── grade, scene-referred ──
  c *= vec3(1.04, 0.99, 0.95);                                 // warm white balance
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = mix(vec3(l), c, 1.20);                                   // saturation
  c = max(c, 0.0);
  c = pow(c / 0.18, vec3(1.13)) * 0.18;                        // contrast about mid grey
  float sh = 1.0 - smoothstep(0.0, 0.35, l);
  c += vec3(-0.004, 0.002, 0.010) * sh;                        // cool, slightly teal shadows
  c *= mix(vec3(1.0), vec3(1.03, 1.0, 0.95), smoothstep(0.4, 2.0, l)); // golden highlights

  vec2 v = (vUv - 0.5) * vec2(mix(1.0, uAspect, 0.35), 1.0);
  c *= 1.0 - uVignette * smoothstep(0.25, 1.05, dot(v, v) * 2.0);

  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  // dither away 8-bit banding in the sky gradient
  gl_FragColor.rgb += (hash12(gl_FragCoord.xy + fract(uTime) * 61.0) - 0.5) / 255.0;
}`;function BX(D,$=4){try{let Y=new B3(4,4,{type:b3,samples:$}),X=D.getRenderTarget();D.setRenderTarget(Y);let N=D.getContext(),K=N.checkFramebufferStatus(N.FRAMEBUFFER)===N.FRAMEBUFFER_COMPLETE;return D.setRenderTarget(X),Y.dispose(),K}catch{return!1}}function SZ(D,$,Y,X,N=!0){let K=$,M=2,J=2,L=N&&BX(D),Q=new Y3;Q.setAttribute("position",new d7([-1,-1,0,3,-1,0,-1,3,0],3));let H=new v2,Z=new H2(-1,1,1,-1,0,1),W=new a7(Q);W.frustumCulled=!1,H.add(W);let F={type:N?b3:C3,format:R3,minFilter:L3,magFilter:L3,wrapS:d5,wrapT:d5,generateMipmaps:!1,stencilBuffer:!1},B=typeof location<"u"?new URLSearchParams(location.search):null,O=B?.get("msaa")?Number(B.get("msaa")):null,U=B?.get("bloom")==="0",E=(V)=>!L||!V.post?0:O!==null?O:V.tier==="high"?4:V.tier==="medium"?2:0,R=new B3(M,J,{...F,depthBuffer:!0,samples:E(K)}),q=[],C=(V,T,y=AZ)=>new E3({vertexShader:y,fragmentShader:V,uniforms:T,depthTest:!1,depthWrite:!1,blending:R5,toneMapped:!1}),I=C(VZ,{uTex:{value:null},uTexel:{value:new f7},uThreshold:{value:1},uKnee:{value:0.6}}),_=C(IZ,{uTex:{value:null},uTexel:{value:new f7}}),G=C(kZ,{uTex:{value:null},uTexel:{value:new f7},uWeight:{value:1}});G.blending=p5,G.blendEquation=J2,G.blendSrc=W5,G.blendDst=W5,G.transparent=!0;let P=C(zZ,{uScene:{value:null},uBloom:{value:null},uBloomStrength:{value:0},uSunUv:{value:new f7(0.5,0.5)},uSunOn:{value:0},uAspect:{value:1.7777777777777777},uFlare:{value:1},uTime:{value:0},uVignette:{value:0.34}},TZ);P.toneMapped=!0;let S=new n,z=new n;function A(){for(let k of q)k.dispose();if(q=[],!K.bloom||!K.post||U)return;let V=K.tier==="high"?6:5,T=M,y=J;for(let k=0;k<V;k++)if(T=Math.max(2,Math.floor(T/2)),y=Math.max(2,Math.floor(y/2)),q.push(new B3(T,y,{...F,depthBuffer:!1})),Math.min(T,y)<=8)break}function w(V,T){W.material=V,D.setRenderTarget(T),D.render(H,Z)}return{render(V,T,y,k){let v=D.autoClear;if(D.autoClear=!0,D.setRenderTarget(R),X.mode==="pass")X.begin("scene");if(D.render(T,y),X.mode==="pass")X.end(),X.begin("post");let l=D.info.autoReset;D.info.autoReset=!1,D.autoClear=!1;let b=q.length;if(b>0){I.uniforms.uTex.value=R.texture,I.uniforms.uTexel.value.set(1/M,1/J),w(I,q[0]);for(let m=1;m<b;m++){let a=q[m-1];_.uniforms.uTex.value=a.texture,_.uniforms.uTexel.value.set(1/a.width,1/a.height),w(_,q[m])}for(let m=b-2;m>=0;m--){let a=q[m+1];G.uniforms.uTex.value=a.texture,G.uniforms.uTexel.value.set(1/a.width,1/a.height),G.uniforms.uWeight.value=1,w(G,q[m])}}let p=P.uniforms;p.uScene.value=R.texture,p.uBloom.value=b>0?q[0].texture:null,p.uBloomStrength.value=b>0?0.36/b:0,p.uAspect.value=M/J,p.uTime.value=k.time,y.getWorldDirection(z);let d=z.x*Y.x+z.y*Y.y+z.z*Y.z,g=0;if(d>0.05){S.set(y.position.x+Y.x*1000,y.position.y+Y.y*1000,y.position.z+Y.z*1000).project(y);let m=Math.max(Math.abs(S.x),Math.abs(S.y));g=1-Math.min(Math.max((m-0.9)/0.1,0),1),p.uSunUv.value.set(S.x*0.5+0.5,S.y*0.5+0.5)}if(p.uSunOn.value=g,p.uFlare.value=K.post?1:0,w(P,null),X.mode==="pass")X.end();D.info.autoReset=l,D.autoClear=v},setSize(V,T,y){let k=Math.max(2,Math.floor(V*y)),v=Math.max(2,Math.floor(T*y));if(k===M&&v===J&&q.length>0===(K.bloom&&K.post&&!U))return;M=k,J=v,R.setSize(M,J),A()},setQuality(V){let T=E(V);if(K=V,R.samples!==T)R.dispose(),R=new B3(M,J,{...F,depthBuffer:!0,samples:T});A()},dispose(){R.dispose();for(let V of q)V.dispose();q=[],I.dispose(),_.dispose(),G.dispose(),P.dispose(),Q.dispose()}}}var WK=(D,$)=>{let Y=new iY({canvas:D,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance",stencil:!1});if(!Y.capabilities.isWebGL2)throw Error("WebGL2 is required");Y.outputColorSpace=R0,Y.toneMapping=h3.render.toneMapping==="agx"?c0:d0,Y.toneMappingExposure=h3.render.exposure,Y.shadowMap.enabled=$.shadows,Y.shadowMap.type=T2,Y.setClearColor(new O7(15185292),1);let X=QK(Y,typeof location<"u"?LK(location.search):"off"),N=new v2,K=new $5(h3.camera.fov,1.7777777777777777,h3.camera.near,h3.camera.far);K.position.set(0,2,-30),K.lookAt(0,1,0);let M=i5(),J=new C4(new O7(1,0.75,0.5),7.5);J.castShadow=$.shadows,J.shadow.mapSize.set($.shadowMapSize,$.shadowMapSize);let L=J.shadow.camera;L.left=-OD,L.right=OD,L.top=OD,L.bottom=-OD,L.near=1,L.far=h4*2,L.updateProjectionMatrix(),J.shadow.bias=-0.0005,J.shadow.normalBias=0.02,J.shadow.radius=2.2,N.add(J,J.target);let Q=new H4(new O7(0.62,0.76,1),new O7(1,0.7,0.46),1.25);N.add(Q),N.fog=new r0(new O7(0.78,0.42,0.27),0.0013);let H=new n(M.x,M.y,M.z).normalize(),Z=new n(0,1,0).cross(H).normalize(),W=new n().crossVectors(H,Z).normalize(),F=new n,B=null,O=null,U=1,E=1,R=1,q=null,C=[],I=[],_=(A)=>{A.preventDefault();for(let w of C)w()},G=()=>{U=E=0,z.resize();for(let A of I)A()};D.addEventListener("webglcontextlost",_,!1),D.addEventListener("webglcontextrestored",G,!1);let P=Y.getContext(),S={halfFloatRT:BX(Y,0),msaaHalfFloat:BX(Y,4),floatLinear:Y.extensions.has("OES_texture_float_linear"),timerQuery:Y.extensions.has("EXT_disjoint_timer_query_webgl2"),maxTextureSize:Y.capabilities.maxTextureSize,maxSamples:Y.capabilities.maxSamples,renderer:(()=>{let A=P.getExtension("WEBGL_debug_renderer_info");return String(A?P.getParameter(A.UNMASKED_RENDERER_WEBGL):P.getParameter(P.RENDERER))})()},z={caps:S,gl:Y,scene:N,camera:K,sun:J,hemi:Q,sunDirection:M,quality:$,setPostChain(A){if(B&&B!==A)B.dispose();if(A!==O)O=null;B=A,B?.setSize(U,E,R)},setQuality(A){if(z.quality=A,Y.shadowMap.enabled=A.shadows,J.castShadow=A.shadows,J.shadow.mapSize.x!==A.shadowMapSize)J.shadow.mapSize.set(A.shadowMapSize,A.shadowMapSize),J.shadow.map?.dispose(),J.shadow.map=null;O?.setQuality(A),z.resize()},resize(){let A=Math.max(1,D.clientWidth||window.innerWidth),w=Math.max(1,D.clientHeight||window.innerHeight),V=q??Math.min(window.devicePixelRatio||1,z.quality.dprCap);if(A===U&&w===E&&V===R)return;U=A,E=w,R=V,Y.setPixelRatio(R),Y.setSize(A,w,!1),K.aspect=A/w,K.updateProjectionMatrix(),B?.setSize(A,w,R)},render(A,w){let V=2*OD/J.shadow.mapSize.x;F.set(w.x,w.y+1.3,w.z);let T=Math.round(F.dot(Z)/V)*V,y=Math.round(F.dot(W)/V)*V,k=F.dot(H);if(F.set(Z.x*T+W.x*y+H.x*k,Z.y*T+W.y*y+H.y*k,Z.z*T+W.z*y+H.z*k),J.target.position.copy(F),J.position.set(F.x+H.x*h4,F.y+H.y*h4,F.z+H.z*h4),J.target.updateMatrixWorld(),X.mode==="mesh")X.hookScene(N);if(B)B.render(Y,N,K,A);else Y.setRenderTarget(null),Y.render(N,K);X.poll()},setDprOverride(A){q=A===null?null:Math.max(0.5,Math.min(A,4)),z.resize()},gpuTimes(){return X.supported?X.read():null},onContextLost(A){C.push(A)},onContextRestored(A){I.push(A)},stats(){return{calls:Y.info.render.calls,triangles:Y.info.render.triangles,textures:Y.info.memory.textures,programs:Y.info.programs?.length??0}},dispose(){D.removeEventListener("webglcontextlost",_,!1),D.removeEventListener("webglcontextrestored",G,!1),B?.dispose(),Y.dispose()}};z.resize();{if(!S.halfFloatRT)console.warn("[skim] RGBA16F not renderable: 8-bit post chain (no HDR bloom)");O=SZ(Y,$,M,X,S.halfFloatRT),z.setPostChain(O)}return z};var x4=1.117,wZ=0.0005,jZ=7411,RD=512,FX=8,ZK=`
#ifndef SKIM_SKY_CHUNK
#define SKIM_SKY_CHUNK
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyZenith;
uniform vec3 uSkyMid;
uniform vec3 uSkyHorizon;
uniform vec3 uSkyHaze;
uniform vec3 uSkyGlow;
uniform sampler2D uSkyCloudTex;
uniform float uSkyCloudRot;

// analytic sky: gradient + sun halo, no clouds, no sun disc
vec3 skyBase(vec3 dir) {
  float h = clamp(dir.y, 0.0, 1.0);
  float sp = max(dot(dir, uSunDir), 0.0);
  float az = dot(normalize(dir.xz + vec2(1e-5)), normalize(uSunDir.xz)) * 0.5 + 0.5; // 1 = sun side
  vec3 hor = mix(uSkyHorizon * vec3(0.80, 0.80, 1.02), uSkyHorizon, az * az);
  vec3 c = mix(hor, uSkyMid, smoothstep(0.0, 0.19, h));
  c = mix(c, uSkyZenith, smoothstep(0.06, 0.52, h));
  c = mix(c, uSkyHaze * mix(0.82, 1.0, az), exp(-h * 20.0) * 0.6);
  float g = pow(sp, 4.0) * 0.12 + pow(sp, 22.0) * 0.30 + pow(sp, 300.0) * 0.9;
  c += uSkyGlow * g * (1.0 - 0.45 * h);
  return c;
}
// baked clouds: premultiplied HDR colour + alpha
vec4 skyClouds(vec3 dir) {
  float el = asin(clamp(dir.y, 0.0, 1.0));
  vec2 uv = vec2(atan(dir.x, dir.z) * 0.15915494 + uSkyCloudRot, el * ${(1/x4).toFixed(6)});
  return texture2D(uSkyCloudTex, uv);
}
// sky radiance in world direction dir (no sun disc)
vec3 skyColor(vec3 dir) {
  vec3 d = normalize(dir);
  vec4 cl = skyClouds(d);
  return skyBase(d) * (1.0 - cl.a) + cl.rgb;
}
// aerial perspective toward the (cloud-free) horizon colour; warmer toward the sun
vec3 skyFog(vec3 color, vec3 worldPos, vec3 camPos) {
  vec3 v = worldPos - camPos;
  float dist = length(v);
  // clear nearby, thick toward the horizon
  float f = 1.0 - exp(-pow(dist * 0.0015, 1.5));
  vec3 fd = normalize(vec3(v.x, 0.035 * dist, v.z));
  return mix(color, skyBase(fd), f);
}
#endif
`,vZ=`
precision highp float;
precision highp sampler2D;
${ZK}
uniform sampler2D uPuffs;
uniform int uPuffCount;
varying vec2 vUv;

float h3(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}
float vn(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y),
    f.z);
}
float fbm(vec3 p) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 5; i++) { s += a * vn(p); p = p * 2.03 + 17.1; a *= 0.5; }
  return s / 0.96875;
}

float fbm3(vec3 p) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 3; i++) { s += a * vn(p); p = p * 2.03 + 17.1; a *= 0.5; }
  return s / 0.875;
}
// union of puffs at (warped) direction dw; P = blended per-puff params, W = weight
float puffH(vec3 dw, float elB, out vec4 P, out float W, out vec3 N) {
  N = vec3(0.0);
  float H = 0.0;
  W = 0.0;
  P = vec4(0.0);
  for (int i = 0; i < ${RD}; i++) {
    if (i >= uPuffCount) break;
    vec4 p = texelFetch(uPuffs, ivec2(i, 0), 0);
    float cd = dot(dw, p.xyz);
    if (cd <= cos(p.w)) continue;
    vec4 q = texelFetch(uPuffs, ivec2(i, 1), 0);
    vec3 t = (dw / cd - p.xyz) / tan(p.w);
    float rho2 = dot(t, t);
    if (rho2 >= 1.0) continue;
    float cut = smoothstep(q.x - 0.012, q.x + 0.03, elB); // flat-ish base
    float h = (1.0 - rho2);
    N += h * h * p.w * normalize(t - p.xyz * sqrt(h));
    h = h * h * cut * 1.5; // soft shoulders: lets the noise carve a wide, ragged edge band
    float wt = h * h * p.w + 1e-6;
    P += wt * q;
    W += wt;
    H = max(H, h);
  }
  if (W > 0.0) P /= W;
  return H;
}
// cheap density for light samples
float densLite(vec3 d) {
  vec3 w = vec3(fbm3(d * 8.0 + 3.1), fbm3(d * 8.0 + 11.7), fbm3(d * 8.0 + 23.3)) - 0.5;
  vec3 dw = normalize(d + w * 0.05);
  vec4 P; float W; vec3 N;
  float H = puffH(dw, mix(asin(clamp(d.y, -1.0, 1.0)), asin(clamp(dw.y, -1.0, 1.0)), 0.2), P, W, N);
  if (W <= 0.0) return 0.0;
  // opacity, not density: thin shoulders shadow as much as the core, so no edge is brighter
  // than the body merely for being an edge
  float wisp = step(1.5, P.z);
  return smoothstep(0.0, 0.22, H * (1.3 - 0.5 * wisp) - fbm3(dw * 13.0 + 6.3) * 0.3 - fbm3(dw * 34.0 + 1.7) * 0.4);
}

void main() {
  float az = vUv.x * 6.2831853;
  float el = vUv.y * ${x4.toFixed(4)};
  vec3 d = vec3(sin(az) * cos(el), sin(el), cos(az) * cos(el));
  float fadeTop = smoothstep(${x4.toFixed(4)}, ${(x4-0.12).toFixed(4)}, el);
  vec3 base = skyBase(d);
  float sd = dot(d, uSunDir);
  float toward = max(sd, 0.0);

  // ── high cirrus streaks (behind the cumulus) ──
  vec2 pp = d.xz / max(d.y, 0.06);
  float ci = fbm(vec3(pp.x * 0.42 + pp.y * 0.30, pp.y * 1.9 - pp.x * 0.65, 7.3));
  ci += 0.35 * (fbm(vec3(pp.x * 1.7 + pp.y * 1.2, pp.y * 7.0 - pp.x * 2.6, 2.1)) - 0.5);
  float ci2 = fbm(vec3(pp.x * 0.9 - pp.y * 0.5, pp.y * 5.5 + pp.x * 1.6, 3.9));
  float cirA = smoothstep(0.46, 0.80, ci) * smoothstep(0.14, 0.40, d.y) * 0.46;
  cirA = max(cirA, smoothstep(0.56, 0.78, ci2) * smoothstep(0.09, 0.26, d.y) * 0.30);
  vec3 cirC = mix(vec3(0.95, 0.72, 0.74), vec3(1.8, 1.15, 0.8), pow(toward, 3.0));
  vec4 outc = vec4(cirC * cirA, cirA);

  // ── cumulus: puff union eroded by fractal noise, lit by marching toward the light ──
  vec3 w = vec3(fbm(d * 8.0 + 3.1), fbm(d * 8.0 + 11.7), fbm(d * 8.0 + 23.3)) - 0.5;
  vec3 w2 = vec3(fbm(d * 31.0 + 5.1), fbm(d * 31.0 + 13.7), fbm(d * 31.0 + 29.3)) - 0.5;
  vec3 w3 = vec3(fbm3(d * 90.0 + 2.1), fbm3(d * 90.0 + 7.7), fbm3(d * 90.0 + 19.3)) - 0.5;
  vec3 dw = normalize(d + w * 0.05 + w2 * 0.026 + w3 * 0.009);
  float elw = asin(clamp(dw.y, -1.0, 1.0));
  vec4 P; float W; vec3 N;
  float H = puffH(dw, mix(el, elw, 0.2), P, W, N);
  if (W > 0.0) {
    float e0 = fbm(dw * 13.0 + 6.3);
    float e1 = fbm(dw * 34.0 + 1.7);
    float e2 = fbm(dw * 96.0 + 9.2);
    float e3 = fbm3(dw * 230.0 + 4.4);
    float edge = 1.0 - smoothstep(0.0, 0.9, H);
    float wisp = step(1.5, P.z);
    float dens = H * (1.3 - 0.5 * wisp) - e0 * 0.30 - e1 * (0.36 + 0.30 * edge) - e2 * (0.20 + 0.22 * edge) - e3 * 0.12;
    float alpha = smoothstep(0.0, 0.55, dens);
    alpha = pow(alpha, 1.5) * (1.0 - 0.3 * wisp);
    if (alpha > 0.0) {
      // low sun: light arrives from the sun's side of the frame and slightly from below
      vec3 perp = uSunDir - d * sd;
      vec3 Lc = perp + vec3(0.0, -0.26, 0.0);
      Lc = normalize(Lc - d * dot(Lc, d));
      float occ = densLite(normalize(d + Lc * 0.018)) + densLite(normalize(d + Lc * 0.045)) * 0.85 + densLite(normalize(d + Lc * 0.10)) * 0.7;
      float lit = exp(-occ * 0.95);
      float thick = smoothstep(0.0, 0.6, dens);
      float vert = clamp((elw - P.x) / max(P.w, 1e-3), 0.0, 1.0);
      // interior billows: emboss the erosion noise along the light direction (two scales)
      float emb0 = fbm3(normalize(dw + Lc * 0.03) * 13.0 + 6.3) - fbm3(dw * 13.0 + 6.3);
      float emb1 = fbm3(normalize(dw + Lc * 0.012) * 34.0 + 1.7) - fbm3(dw * 34.0 + 1.7);
      float emb2 = fbm3(normalize(dw + Lc * 0.005) * 96.0 + 9.2) - fbm3(dw * 96.0 + 9.2);
      lit = clamp(lit * 0.72 + 0.16 + (emb0 * 1.5 + emb1 * 0.9 + emb2 * 0.3) * thick, 0.0, 1.0);
      // away from the sun the clouds are simply front-lit
      float front = smoothstep(0.1, -0.8, sd);
      lit = mix(lit, 0.4 + 0.6 * lit, front);
      float haze = clamp(P.y * (1.15 - smoothstep(0.0, 0.42, el) * 0.6), 0.0, 0.93);
      vec3 cLit = mix(vec3(1.60, 0.86, 0.50), vec3(1.22, 0.78, 0.58), front);
      vec3 cShade = mix(vec3(0.60, 0.42, 0.47), vec3(0.58, 0.44, 0.50), front);
      vec3 col = mix(cShade, cLit, smoothstep(0.0, 1.0, lit));
      // sky light on the tops, deeper cores
      col += vec3(0.05, 0.07, 0.11) * vert * (1.0 - lit);
      col *= 1.0 - thick * 0.16 * (1.0 - lit);
      // silver lining only close to the sun, on thin edges
      col += vec3(2.6, 1.7, 0.9) * pow(toward, 140.0) * (1.0 - thick) * 1.5 * (1.0 - haze);
      col *= 0.9 + 0.2 * fract(P.z);
      // aerial perspective: far/low clouds melt into the haze
      col = mix(col, base * 1.05 + vec3(0.02, 0.012, 0.012), haze);
      alpha *= 1.0 - 0.35 * haze;
      alpha *= smoothstep(0.004, 0.035, el);
      outc = outc * (1.0 - alpha) + vec4(col * alpha, alpha);
    }
  }
  gl_FragColor = outc * fadeTop;
}
`,fZ=(D)=>Math.min(1,Math.max(0,D));function yZ(){let D=Q3(jZ),$=i5(),Y=Math.atan2($.x,$.z),X=new Float32Array(RD*2*4),N=0,K=Math.PI/180,M=(Z,W,F,B,O,U,E)=>{if(N>=RD)return;let R=Math.cos(W),q=N*4;X[q]=Math.sin(Z)*R,X[q+1]=Math.sin(W),X[q+2]=Math.cos(Z)*R,X[q+3]=F;let C=(RD+N)*4;X[C]=B,X[C+1]=O,X[C+2]=U,X[C+3]=E,N++},J=(Z,W,F,B,O,U)=>{let E=Math.atan2(Math.sin(Z-Y),Math.cos(Z-Y)),R=F/2+7*K;if(Math.abs(E)<R&&W<24*K)E=(E<0?-1:1)*R,Z=Y+E;let q=D(),C=D()*0.6-0.3;for(let _=0;_<U;_++){let G=(_+0.5)/U*2-1+(D()-0.5)*(1.2/U),P=Math.max(0,1-Math.pow(Math.abs(G-C),1.6)),S=B*(0.27+0.3*P)*(0.85+0.3*D()),z=W+S*0.5+P*B*0.38*D();M(Z+G*F*0.5/Math.cos(z),z,S,W,O,q,B)}let I=U>=7?3:1;for(let _=0;_<I;_++){let G=C+(D()-0.5)*0.45,P=B*(0.34+0.12*D()),S=W+B*(0.55+0.25*D());M(Z+G*F*0.5/Math.cos(S),S,P,W,O,q,B)}},L=14;for(let Z=0;Z<L;Z++){let W=(Z+0.15+D()*0.7)/L*Math.PI*2;J(W,(7+D()*12)*K,(14+D()*12)*K,(6.5+D()*5)*K,0.1+D()*0.16,10+Math.floor(D()*4))}let Q=9;for(let Z=0;Z<Q;Z++){let W=(Z+D()*0.9)/Q*Math.PI*2;J(W,(2.4+D()*3.6)*K,(15+D()*16)*K,(1+D()*1)*K,0.5+D()*0.2,12+Math.floor(D()*4))}for(let Z=0;Z<26;Z++){let W=D()*Math.PI*2,F=(6+D()*D()*34)*K,B=(1.6+D()*2.2)*K,O=fZ(0.42-F*0.8+D()*0.15),U=2+D()*0.99,E=2+Math.floor(D()*3);for(let R=0;R<E;R++)M(W+R*B*1.3/Math.cos(F),F+(D()-0.5)*B*0.4,B*(1-R*0.15),F-B*0.8,O,U,B*2)}let H=4;for(let Z=0;Z<H;Z++){let W=(Z+0.2+D()*0.6)/H*Math.PI*2+0.5;J(W,(25+D()*12)*K,(20+D()*14)*K,(8+D()*5)*K,0.03+D()*0.06,8+Math.floor(D()*2))}return{data:X,count:N}}function bZ(){let D=i5(),$=new B3(2048,512,{type:b3,format:R3,minFilter:L3,magFilter:L3,wrapS:L2,wrapT:d5,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),Y={uSunDir:{value:new n(D.x,D.y,D.z)},uSunColor:{value:new O7(1,0.78,0.52).multiplyScalar(6)},uSkyZenith:{value:new O7(0.1,0.25,0.42)},uSkyMid:{value:new O7(0.46,0.4,0.42)},uSkyHorizon:{value:new O7(0.82,0.385,0.215)},uSkyHaze:{value:new O7(0.84,0.44,0.27)},uSkyGlow:{value:new O7(1,0.48,0.18)},uSkyCloudTex:{value:$.texture},uSkyCloudRot:{value:0}};return{glsl:ZK,uniforms:Y,cloudTarget:$}}function GK(){let D=bZ(),$=null,Y=null,X=null,N=null,K=null,M=new H2(-1,1,1,-1,0,1);async function J(){for(let Q=0;Q<FX;Q++)L(Q,Q+1),Y?.renderer.gl.getContext().flush(),await new Promise((H)=>setTimeout(H,0))}function L(Q=0,H=FX){if(!Y||!K)return;let Z=Y.renderer.gl,W=D.cloudTarget,F=Z.getRenderTarget(),B=Z.autoClear;Z.autoClear=!1;let O=Math.ceil(W.width/FX);W.scissorTest=!0;for(let U=Q;U<H;U++)W.scissor.set(U*O,0,Math.min(O,W.width-U*O),W.height),Z.setRenderTarget(W),Z.render(K,M);W.scissorTest=!1,W.scissor.set(0,0,W.width,W.height),Z.setRenderTarget(F),Z.autoClear=B}return{name:"sky",shader:D,async init(Q){Y=Q;let Z=Q.quality.tier==="low"?1536:Q.quality.tier==="high"?4096:2560;if(D.cloudTarget.setSize(Z,Z/4),Q.renderer.caps&&!Q.renderer.caps.halfFloatRT)D.cloudTarget.texture.type=C3;let W=yZ();X=new M5(W.data,RD,2,R3,_5),X.minFilter=q5,X.magFilter=q5,X.generateMipmaps=!1,X.needsUpdate=!0,N=new E3({uniforms:{...D.uniforms,uPuffs:{value:X},uPuffCount:{value:W.count}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:vZ,depthTest:!1,depthWrite:!1,blending:R5,toneMapped:!1}),N.uniforms.uSkyCloudTex={value:null},K=new v2;let F=new a7(new y2(2,2),N);F.frustumCulled=!1,K.add(F),await J();let B=new E3({side:c3,depthWrite:!1,depthTest:!1,uniforms:{...D.uniforms},vertexShader:`
          varying vec3 vDir;
          void main() {
            vDir = position;
            vec4 p = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.0);
            gl_Position = p.xyww;
          }`,fragmentShader:`
          ${D.glsl}
          varying vec3 vDir;
          float skyH3(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
          float skyVn(vec3 p) {
            vec3 i = floor(p), f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(mix(skyH3(i), skyH3(i + vec3(1, 0, 0)), f.x), mix(skyH3(i + vec3(0, 1, 0)), skyH3(i + vec3(1, 1, 0)), f.x), f.y),
              mix(mix(skyH3(i + vec3(0, 0, 1)), skyH3(i + vec3(1, 0, 1)), f.x), mix(skyH3(i + vec3(0, 1, 1)), skyH3(i + vec3(1, 1, 1)), f.x), f.y),
              f.z);
          }
          void main() {
            vec3 d = normalize(vDir);
            vec3 du = normalize(vec3(d.x, max(d.y, 0.0), d.z));
            vec3 c = skyBase(du);
            vec4 cl = skyClouds(du);
            // fractal erosion at screen resolution: wispy edges the panorama cannot hold
            if (cl.a > 0.004 && cl.a < 0.996) {
              float dn = skyVn(du * 95.0) * 0.6 + skyVn(du * 240.0 + 7.0) * 0.4;
              float a2 = mix(cl.a, smoothstep(0.0, 1.0, cl.a * 1.8 - dn * 0.8), 0.45);
              cl *= a2 / cl.a;
            }
            float s = dot(d, uSunDir);
            // soft HDR sun disc; bloom + flare in the post chain do the rest
            c += uSunColor * (smoothstep(0.99975, 0.99990, s) * 3.0 + smoothstep(0.9990, 0.99985, s) * 0.25);
            c = c * (1.0 - cl.a) + cl.rgb;
            c = mix(c, uSkyHaze * 0.9, smoothstep(0.0, -0.05, d.y));
            gl_FragColor = vec4(c, 1.0);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`});$=new a7(new YD(1,32,16),B),$.frustumCulled=!1,$.renderOrder=-1000,Q.scene.add($)},update(Q,H){D.uniforms.uSkyCloudRot.value=H.time*wZ*0.15915494},onContextRestored(){L()},dispose(){if($&&Y)Y.scene.remove($),$.geometry.dispose(),$.material.dispose();if(K)K.children[0]?.geometry.dispose();N?.dispose(),X?.dispose(),D.cloudTarget.dispose(),$=null,K=null,N=null,X=null}}}var O2=-46,qD=44,UK=84,g4=qD+UK;function u4(D,$,Y){let X=Math.imul(D,374761393)+Math.imul($,668265263)+Math.imul(Y,1442695041)|0;return X=Math.imul(X^X>>>13,1274126177),X^=X>>>16,(X>>>0)/4294967296}function RX(D,$,Y,X=0){let N=Math.floor(D),K=Math.floor($),M=D-N,J=$-K;M=M*M*(3-2*M),J=J*J*(3-2*J);let L=(F)=>X>0?(F%X+X)%X:F,Q=u4(L(N),L(K),Y),H=u4(L(N+1),L(K),Y),Z=u4(L(N),L(K+1),Y),W=u4(L(N+1),L(K+1),Y);return Q+(H-Q)*M+(Z-Q)*J+(Q-H-Z+W)*M*J}function R2(D,$,Y,X=4){let N=0.5,K=0,M=0;for(let J=0;J<X;J++)K+=N*RX(D,$,Y+J*17),M+=N,D=D*2.03+11.3,$=$*2.03+7.7,N*=0.5;return K/M}function hZ(D,$){let X=new Float32Array(65536),N=new Float32Array(65536),K=Q3(D^20905),M=new Float32Array(65536);for(let Q=0;Q<65536;Q++)M[Q]=K();for(let Q=0;Q<256;Q++)for(let H=0;H<256;H++){let Z=H/256,W=Q/256,F=0,B=0,O=0.5;for(let R=0,q=4;R<5;R++,q*=2)F+=O*RX(Z*q,W*q,D+R*31,q),O*=0.5;O=0.5;for(let R=0,q=3;R<4;R++,q*=2)B+=O*RX(Z*q,W*q,D+200+R*13,q),O*=0.5;let U=Q*256+H,E=(M[U]*2+M[Q*256+(H+1)%256]+M[(Q+1)%256*256+H])/4;X[U]=F*0.75+E*0.2,N[U]=B/0.9375}let J=new Uint8Array(262144);for(let Q=0;Q<256;Q++)for(let H=0;H<256;H++){let Z=Q*256+H,W=X[Q*256+(H+1)%256]-X[Q*256+(H+256-1)%256],F=X[(Q+1)%256*256+H]-X[(Q+256-1)%256*256+H];J[Z*4]=I6(128+W*420,0,255),J[Z*4+1]=I6(128+F*420,0,255),J[Z*4+2]=I6(N[Z]*255,0,255),J[Z*4+3]=M[Z]*255}let L=new M5(J,256,256,R3,C3);return L.wrapS=L.wrapT=L2,L.minFilter=n3,L.magFilter=L3,L.generateMipmaps=!0,L.anisotropy=$,L.needsUpdate=!0,L}class qX{pos=[];col=[];sway=[];nrm=[];tri(D,$,Y,X,N=0,K=N,M=N,J=0,L,Q,H){if(this.pos.push(D.x,D.y,D.z,$.x,$.y,$.z,Y.x,Y.y,Y.z),L&&Q&&H)this.nrm.push(L.x,L.y,L.z,Q.x,Q.y,Q.z,H.x,H.y,H.z);else{let Z=$.x-D.x,W=$.y-D.y,F=$.z-D.z,B=Y.x-D.x,O=Y.y-D.y,U=Y.z-D.z,E=W*U-F*O,R=F*B-Z*U,q=Z*O-W*B,C=Math.hypot(E,R,q)||1;E/=C,R/=C,q/=C,this.nrm.push(E,R,q,E,R,q,E,R,q)}for(let Z=0;Z<3;Z++)this.col.push(X[0],X[1],X[2]);this.sway.push(N,J,K,J,M,J)}quad(D,$,Y,X,N,K=0,M=0){this.tri(D,$,Y,N,K,K,K,M),this.tri(D,Y,X,N,K,K,K,M)}box(D,$,Y,X,N,K,M,J,L=0,Q=0,H=0){let Z=new A7().makeRotationY(M);if(L!==0)Z.multiply(new A7().makeRotationX(L));let W=(O,U,E)=>new n(O*X*0.5,U*N*0.5,E*K*0.5).applyMatrix4(Z).add(new n(D,$,Y)),F=[W(-1,-1,-1),W(1,-1,-1),W(1,1,-1),W(-1,1,-1),W(-1,-1,1),W(1,-1,1),W(1,1,1),W(-1,1,1)],B=(O,U,E,R)=>this.quad(F[O],F[U],F[E],F[R],J,Q,H);B(4,5,6,7),B(1,0,3,2),B(5,1,2,6),B(0,4,7,3),B(7,6,2,3),B(0,1,5,4)}build(){let D=new Y3;return D.setAttribute("position",new d7(this.pos,3)),D.setAttribute("color",new d7(this.col,3)),D.setAttribute("aSway",new d7(this.sway,2)),D.setAttribute("normal",new d7(this.nrm,3)),D.computeBoundingSphere(),D}}var T3=(D,$)=>[D[0]*$,D[1]*$,D[2]*$],I0=(D,$,Y)=>[D[0]+($[0]-D[0])*Y,D[1]+($[1]-D[1])*Y,D[2]+($[2]-D[2])*Y];function xZ(D,$,Y,X,N,K){let M=(7.5+$()*4.5)*K,J=$()*Math.PI*2,L=(0.5+$()*2)*K,Q=$()*6.283,H=7,Z=6,W=(R)=>new n(Y+Math.cos(J)*L*R*R,X-0.3+(M+0.3)*R,N+Math.sin(J)*L*R*R),F=(R)=>K*(0.24-0.11*R+0.1*Math.max(0,1-R*7)),B=[0.085,0.06,0.045];for(let R=0;R<7;R++){let q=R/7,C=(R+1)/7,I=W(q),_=W(C),G=F(q),P=F(C),S=T3(B,R%2?0.82:1);for(let z=0;z<6;z++){let A=z/6*Math.PI*2,w=(z+1)/6*Math.PI*2,V=(p,d,g)=>new n(p.x+Math.cos(g)*d,p.y,p.z+Math.sin(g)*d),T=q*q*0.25,y=C*C*0.25,k=V(I,G,A),v=V(I,G,w),l=V(_,P,w),b=V(_,P,A);D.tri(k,l,v,S,T,y,T,Q),D.tri(k,b,l,S,T,y,y,Q)}}let O=W(1),U=12+Math.floor($()*4),E=7;for(let R=0;R<U;R++){let q=R/U*Math.PI*2+$()*0.5,C=$(),I=-0.35+1.45*C*C+0.25*$(),G=(3+$()*1.3)*K/E,P=0.13+$()*0.1,S=(0.85+$()*0.3)*K,z=I0([0.012,0.022,0.008],[0.03,0.046,0.012],$()),A=I<-0.1?I0(z,[0.1,0.07,0.03],0.6):z,w=new n(-Math.sin(q),0,Math.cos(q)),V=[O.clone()];for(let T=1;T<=E;T++){let y=new n(Math.cos(I)*Math.cos(q),Math.sin(I),Math.cos(I)*Math.sin(q));V.push(V[T-1].clone().addScaledVector(y,G)),I-=P*(0.55+0.22*T)}for(let T=0;T<E;T++){let y=V[T],k=V[T+1],v=y.clone().add(k).multiplyScalar(0.5),l=k.clone().sub(y).normalize(),b=S*Math.pow(Math.sin(Math.PI*(T+0.75)/(E+0.7)),0.7),p=0.35+0.65*T/E,d=0.35+0.65*(T+1)/E;for(let g of[-1,1])for(let m=0;m<2;m++){let a=m===0?y:v,c=m===0?v:k,f=a.clone().add(c).multiplyScalar(0.5).addScaledVector(w,g*b*0.8).addScaledVector(l,b*0.3);f.y-=b*0.55,D.tri(a,c,f,A,p,d,d+0.15,Q)}}}}function EK(D,$,Y,X,N,K){let M=I0([0.03,0.05,0.02],[0.09,0.1,0.035],$()),J=0.55+$()*0.35,L=Math.floor($()*1000),Q=(W)=>{let F=K*(0.75+0.5*R2(W.x*2+W.y*3+5,W.z*2-W.y+9,L,2));return new n(Y+W.x*F,X+Math.max(W.y,-0.2)*F*J,N+W.z*F)},H=[new n(1,0,0),new n(-1,0,0),new n(0,1,0),new n(0,-1,0),new n(0,0,1),new n(0,0,-1)],Z=[[0,2,4],[4,2,1],[1,2,5],[5,2,0],[4,3,0],[1,3,4],[5,3,1],[0,3,5]];for(let W of Z){let F=H[W[0]],B=H[W[1]],O=H[W[2]];if(F.y<0||B.y<0||O.y<0)continue;let U=F.clone().add(B).normalize(),E=B.clone().add(O).normalize(),R=O.clone().add(F).normalize();for(let[q,C,I]of[[F,U,R],[U,B,E],[R,E,O],[U,E,R]])D.tri(Q(q),Q(C),Q(I),T3(M,0.8+0.4*$()),0.04,0.04,0.04,L,q,C,I)}}function HK(D,$,Y,X,N,K,M,J,L){let Q=new A7().makeRotationY(J),H=(E,R,q)=>new n(E,R,q).applyMatrix4(Q).add(new n($,Y,X)),Z=H(-N/2,0,K/2),W=H(N/2,0,K/2),F=H(N/2,0,-K/2),B=H(-N/2,0,-K/2),O=H(-N/2,M,0),U=H(N/2,M,0);D.quad(Z,W,U,O,L),D.quad(F,B,O,U,T3(L,0.85)),D.tri(W,F,U,T3(L,0.7)),D.tri(B,Z,O,T3(L,0.7))}function gZ(D,$,Y,X,N,K){let M=7+$()*5,J=5.5+$()*2,L=3+$()*1.6,Q=1+$()*1.2,H=[[0.34,0.3,0.25],[0.17,0.23,0.26],[0.36,0.23,0.15],[0.24,0.26,0.2],[0.38,0.34,0.29]],Z=[[0.16,0.085,0.06],[0.09,0.09,0.1],[0.2,0.12,0.08]],W=H[Math.floor($()*H.length)],F=Z[Math.floor($()*Z.length)],B=new A7().makeRotationY(K),O=(P,S)=>new n(P,0,S).applyMatrix4(B),U=[0.16,0.115,0.085];for(let P of[-1,1])for(let S of[-1,1]){let z=O(P*(M/2-0.4),S*(J/2-0.4));D.box(Y+z.x,X+Q/2-0.5,N+z.z,0.3,Q+1,0.3,K,U)}D.box(Y,X+Q+L/2,N,M,L,J,K,W),HK(D,Y,X+Q+L,N,M+0.9,J+0.9,1.5+$()*0.9,K,F);let E=O(0,J/2+1.1);D.box(Y+E.x,X+Q-0.08,N+E.z,M,0.16,2.2,K,U);let R=O(0,J/2+2.15);D.box(Y+R.x,X+Q+0.95,N+R.z,M,0.08,0.08,K,[0.4,0.38,0.34]);let q=O(M*0.5+1.6,-0.6);D.box(Y+q.x,X+Q+L*0.4,N+q.z,3.2,L*0.8,J*0.7,K,T3(W,0.9)),HK(D,Y+q.x,X+Q+L*0.8,N+q.z,3.9,J*0.7+0.7,1,K,F);let C=O(0,J/2+1);D.box(Y+C.x,X+Q+L-0.25,N+C.z,M*0.9,0.1,2.3,K,T3(F,1.2),0.16);for(let P=0;P<=4;P++){let S=O((P/4-0.5)*(M-0.1),J/2+2.15);D.box(Y+S.x,X+Q+0.48,N+S.z,0.08,0.95,0.08,K,[0.4,0.38,0.34])}let I=O(0,J/2+0.02);D.box(Y+I.x,X+Q+L-0.14,N+I.z,M+0.1,0.28,0.1,K,T3(W,0.45)),D.box(Y,X+Q+0.1,N,M+0.06,0.2,J+0.06,K,T3(W,0.5));let _=O(-M*0.28,-J*0.2);D.box(Y+_.x,X+Q+L+1.3,N+_.z,0.7,1.6,0.7,K,T3(F,1.4));let G=3+Math.floor($()*2);for(let P=0;P<G;P++){let S=((P+0.5)/G-0.5)*(M-1.2),z=O(S,J/2+0.03),A=$()<0.4,w=P===1;D.box(Y+z.x,X+Q+(w?1.05:1.55),N+z.z,w?1:1.3,w?2.1:1.1,0.06,K,A?[1.6,0.95,0.4]:[0.03,0.04,0.06]);let V=O(S,J/2+0.01);if(D.box(Y+V.x,X+Q+(w?1.08:1.55),N+V.z,w?1.25:1.55,w?2.25:1.35,0.05,K,[0.42,0.4,0.36]),!w){let T=O(S,J/2+0.12);D.box(Y+T.x,X+Q+0.92,N+T.z,1.6,0.07,0.22,K,[0.42,0.4,0.36])}}}function m4(D,$,Y,X,N){let K=new A7().makeRotationY(N),M=(_,G)=>new n(_,0,G).applyMatrix4(K),J=[0.3,0.24,0.18],L=[0.2,0.36,0.42],Q=[0.52,0.5,0.46],H=2.3;for(let _ of[-1,1])for(let G of[-1,1]){let P=M(_*1.45,G*1.45);D.box($+P.x,Y+1.15-0.4,X+P.z,0.2,3.0999999999999996,0.2,N,J)}for(let _ of[-1,1]){let G=M(0,_*1.45);D.box($+G.x,Y+1.15,X+G.z,3.4,0.1,0.1,N,J,0)}D.box($,Y+2.3,X,3.9,0.18,3.9,N,J);let Z=M(0,-0.45);D.box($+Z.x,Y+2.3+1.15,X+Z.z,2.7,2.2,2.5,N,L);let W=M(0,0.82);D.box($+W.x,Y+2.3+1.5,X+W.z,2.2,0.7,0.06,N,[0.06,0.09,0.12]),D.box($+Z.x,Y+2.3+2.4,X+Z.z+0.2,3.7,0.14,3.9,N,Q,0.07);let F=M(0,1.9);D.box($+F.x,Y+2.3+0.95,X+F.z,3.9,0.07,0.07,N,Q);for(let _ of[-1,1]){let G=M(_*1.9,1.9);D.box($+G.x,Y+2.3+0.5,X+G.z,0.08,0.95,0.08,N,Q)}let B=5.4,O=Math.atan2(2.3,B*0.94),U=M(-1.95-B*Math.cos(O)/2,1.2),E=new A7().makeRotationY(N).multiply(new A7().makeRotationZ(O)),R=(_,G,P)=>new n(_,G,P).applyMatrix4(E).add(new n($+U.x,Y+1.15,X+U.z)),q=(_,G,P,S,z)=>{let A=B/2,w=R(-A,G,P),V=R(A,G,P),T=R(A,G,S),y=R(-A,G,S),k=R(-A,_,P),v=R(A,_,P),l=R(A,_,S),b=R(-A,_,S);D.quad(w,y,T,V,z),D.quad(k,v,l,b,T3(z,0.7)),D.quad(k,w,V,v,T3(z,0.8)),D.quad(y,b,l,T,T3(z,0.8))};q(-0.08,0.02,-0.6,0.6,J),q(0.85,0.92,-0.62,-0.56,Q),q(0.85,0.92,0.56,0.62,Q);let C=M(1.2,-1.4);D.box($+C.x,Y+2.3+3.6,X+C.z,0.06,2.6,0.06,N,Q);let I=M(1.65,-1.4);D.box($+I.x,Y+2.3+4.55,X+I.z,0.85,0.5,0.03,N,[0.95,0.2,0.08],0,0.45,1.3)}function OX(D,$,Y,X,N,K,M,J,L,Q){let W=N-Y,F=K-X,B=Math.hypot(W,F),O=W/B,U=F/B,E=[];for(let I=0;I<=44;I++)for(let _=0;_<=10;_++){let G=I/44,P=_/10*2-1,S=(R2(G*4,$*3.1,$)-0.5)*M*0.6,z=Y+W*G-U*(P*M*0.5+S),A=X+F*G+O*(P*M*0.5+S),w=p6(0,L,G)*Math.pow(p6(1,1-Q,G),0.7),V=Math.pow(Math.max(0,1-P*P),1.3),T=R2(G*6+3,P*1.6+5,$+7,4),y=R2(G*1.7+9,0.5,$+3,2);E.push(new n(z,J*w*V*(0.25+0.7*T+0.6*y)-1.5,A))}let R=(I,_)=>E[I6(I,0,44)*11+I6(_,0,10)],q=[];for(let I=0;I<=44;I++)for(let _=0;_<=10;_++){let G=R(I+1,_).clone().sub(R(I-1,_)),S=R(I,_+1).clone().sub(R(I,_-1)).cross(G).normalize();if(S.y<0)S.negate();q.push(S)}let C=(I,_)=>q[I*11+_];for(let I=0;I<44;I++)for(let _=0;_<10;_++){let G=R(I,_),P=R(I+1,_),S=R(I+1,_+1),z=R(I,_+1),A=R2(I*0.35,_*0.5,$+99,3),w=I0([0.055,0.075,0.04],[0.12,0.11,0.06],A);D.tri(G,S,P,w,0,0,0,0,C(I,_),C(I+1,_+1),C(I+1,_)),D.tri(G,z,S,w,0,0,0,0,C(I,_),C(I,_+1),C(I+1,_+1))}}function CK(){let D=null,$=[],Y=[],X={value:0},N=null,K=null,M=0,J={height:0,normal:{x:0,y:1,z:0},velocity:{x:0,y:0,z:0},foam:0,breaking:0,depth:0,wetness:0,seabed:0},L=[],Q=[];function H(z,A,w,V,T,y=0,k=1){let v=i5(),l=Math.hypot(v.x,v.z),b=-v.x/l,p=-v.z/l,d=-p*w,g=b*w,m=(a,c)=>{let f=z+b*V*a+d*c,E6=A+p*V*a+g*c;return[f,O(f,E6)+0.03+0.05*Math.min(V/30,1),E6,T+(y-T)*a]};for(let a=0;a<k;a++){let c=a/k,f=(a+1)/k,E6=[m(c,-1),m(c,1),m(f,1),m(f,-1)];for(let N6 of[0,1,2,0,2,3]){let W6=E6[N6];L.push(W6[0],W6[1],W6[2]),Q.push(0.05,0.03,0.06,W6[3])}}}let Z=new A7,W=new n,F=new n,B=new n;function O(z,A){let w=D.water.seabedAt(z,A);if(A>=O2)return w;let V=p6(O2,O2-34,A),T=R2(z*0.021+40,A*0.034+9,11),y=R2(z*0.0062+3,A*0.0105+17,23,3),k=p6(-105,-320,A);return w+V*(0.6+7.5*T*y)+k*(5+30*y)}function U(z,A){if(A>=O2)return 0;let w=p6(O2-4,O2-30,A),V=R2(z*0.021+40,A*0.034+9,11),T=p6(-95,-170,A);return I6(w*p6(0.38,0.62,V)+T,0,1)}function E(z){let A=[],w=[];for(let g=-1500;g<-700;g+=100)A.push(g);for(let g=-700;g<-60;g+=20)A.push(g);for(let g=-60;g<60;g+=2)A.push(g);for(let g=60;g<700;g+=20)A.push(g);for(let g=700;g<=1500;g+=100)A.push(g);for(let g=-340;g<-50;g+=10)w.push(g);for(let g=-50;g<-14;g+=3)w.push(g);for(let g=-14;g<30;g+=1)w.push(g);for(let g=30;g<=130;g+=5)w.push(g);let V=A.length,T=w.length,y=new Float32Array(V*T*3),k=new Float32Array(V*T);for(let g=0;g<T;g++)for(let m=0;m<V;m++){let a=(g*V+m)*3;y[a]=A[m],y[a+1]=O(A[m],w[g]),y[a+2]=w[g],k[g*V+m]=U(A[m],w[g])}let v=[];for(let g=0;g<T-1;g++)for(let m=0;m<V-1;m++){let a=g*V+m,c=a+1,f=a+V,E6=f+1;v.push(a,f,c,c,f,E6)}let l=new Y3;l.setAttribute("position",new d7(y,3)),l.setAttribute("aVeg",new d7(k,1)),l.setIndex(v),l.computeVertexNormals();let b=hZ(z.seed*0+1337,Math.min(z.quality.tier==="low"?2:8,z.renderer.gl.capabilities.getMaxAnisotropy()));Y.push(b);let p=new Z5({color:new O7(1,1,1),roughness:0.95,metalness:0,fog:!1});p.onBeforeCompile=(g)=>{Object.assign(g.uniforms,z.water.shader.uniforms,z.sky.uniforms,{uSandTex:{value:b}}),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute float aVeg;
varying vec3 vSandWorld;
varying vec3 vSandNrm;
varying float vVeg;`).replace("#include <project_vertex>",`#include <project_vertex>
vSandWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
vSandNrm = normalize(mat3(modelMatrix) * normal);
vVeg = aVeg;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
          ${z.water.shader.glsl}
          ${z.sky.glsl}
          uniform sampler2D uSandTex;
          varying vec3 vSandWorld;
          varying vec3 vSandNrm;
          varying float vVeg;`).replace("#include <color_fragment>",`#include <color_fragment>
          vec3 sP = vSandWorld;
          vec2 sxz = sP.xz;
          vec3 sV = cameraPosition - sP;
          float sDist = length(sV);
          sV /= sDist;
          // three rotated, non-commensurate layers so the tile never reads as a pattern
          vec2 sU1 = vec2(0.8 * sxz.x - 0.6 * sxz.y, 0.6 * sxz.x + 0.8 * sxz.y) * 0.83;
          vec2 sU2 = vec2(0.447 * sxz.x + 0.894 * sxz.y, -0.894 * sxz.x + 0.447 * sxz.y) * 0.0937 + 0.37;
          vec2 sU3 = vec2(0.94 * sxz.x - 0.342 * sxz.y, 0.342 * sxz.x + 0.94 * sxz.y) * 0.0131 + 0.11;
          vec4 sN1 = texture2D(uSandTex, sU1);
          vec4 sN2 = texture2D(uSandTex, sU2);
          vec4 sN3 = texture2D(uSandTex, sU3);
          float sFar1 = 1.0 - smoothstep(18.0, 70.0, sDist);
          float sFar2 = 1.0 - smoothstep(50.0, 190.0, sDist);
          sN1 = mix(vec4(0.5), sN1, sFar1);
          sN2 = mix(vec4(0.5, 0.5, sN3.b, 0.5), sN2, sFar2);
          // (Perf) wetness is exactly 0 above every wave's highest possible run-up (zA ≥ apexZ − 1.8,
          // reach needs z > zA − 0.3) and above the static strip (z < −5): skip the 8-wave loop there
          float sWetZ = -5.0;
          for (int i = 0; i < WATER_MAX_WAVES; i++) if (uWaveC[i].z >= 0.5) sWetZ = min(sWetZ, uWaveA[i].w - 2.2);
          float sWetW = sxz.y > sWetZ ? waterWetness(sxz, uWaterTime) : 0.0;
          float sElev = sP.y + (sN2.b - 0.5) * 0.14 + (sN3.b - 0.5) * 0.30;
          // glossy where the swash has just been (plus a static strip at the waterline)
          float sWet = max(smoothstep(0.08, 0.8, sWetW), smoothstep(0.16, 0.0, sElev));
          // matte-dark damp zone above it
          float sDamp = max(smoothstep(0.95, 0.38, sElev), sWet);
          vec3 sDry = mix(vec3(0.475, 0.305, 0.205), vec3(0.585, 0.39, 0.268), sN2.b);
          sDry *= 0.86 + 0.28 * sN1.b;
          sDry *= mix(vec3(0.94, 0.95, 0.98), vec3(1.05, 1.0, 0.93), sN3.b);
          vec3 sAlb = mix(sDry, sDry * vec3(0.60, 0.55, 0.52), sDamp);
          sAlb = mix(sAlb, sDry * vec3(0.40, 0.35, 0.33), sWet);
          // dune grass / scrub behind the beach
          float sGrass = vVeg * smoothstep(0.30, 0.55, sN2.b * 0.6 + vVeg * 0.55 + sN1.b * 0.15);
          vec3 sGrassCol = mix(vec3(0.075, 0.095, 0.035), vec3(0.20, 0.18, 0.07), sN2.b) * (0.6 + 0.8 * sN3.b);
          sAlb = mix(sAlb, sGrassCol, sGrass);
          diffuseColor.rgb = sAlb;
          // relief: fine grain + soft lumps, flattened where wet
          vec2 sG1 = (sN1.rg - 0.5) * (1.5 - 1.1 * sWet) * (1.0 + 2.0 * sGrass);
          vec2 sG2 = (sN2.rg - 0.5) * 0.8;
          vec2 sG = vec2(0.8 * sG1.x + 0.6 * sG1.y, -0.6 * sG1.x + 0.8 * sG1.y) + vec2(0.447 * sG2.x - 0.894 * sG2.y, 0.894 * sG2.x + 0.447 * sG2.y);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
          normal = normalize(normal + mat3(viewMatrix) * vec3(-sG.x, 0.0, -sG.y));
          // sand grains scatter grazing light far better than a Lambert plane: lean the
          // shading normal toward the low sun so the beach glows instead of going grey
          normal = normalize(normal + mat3(viewMatrix) * uSunDir * mix(0.34, 0.16, sDamp));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(0.96, 0.7, sWet);`).replace("#include <opaque_fragment>",`{
            vec3 nG = normalize(vSandNrm);
            vec3 nR = normalize(nG + vec3(-sG.x, 0.0, -sG.y) * 0.07);
            float ndv = max(dot(nR, sV), 0.0);
            float fr = 0.035 + 0.965 * pow(1.0 - ndv, 4.0);
            vec3 R = reflect(-sV, nR);
            R.y = abs(R.y);
            // (Perf) the mirror is only paid for where it shows (both terms are × 0 elsewhere)
            if (sWet > 0.0) {
              vec3 refl = skyColor(R);
              // the sun itself, smeared vertically by the fine relief → glitter path on wet sand
              vec3 dS = R - uSunDir;
              dS.y *= 0.33;
              refl += uSunColor * (exp(-dot(dS, dS) * 120.0) * 0.16 + exp(-dot(dS, dS) * 1400.0) * 1.0);
              outgoingLight = mix(outgoingLight, refl * 0.92, clamp(fr * 1.1, 0.0, 1.0) * sWet);
            }
            // damp sand: only a faint broad sheen
            if (sDamp * (1.0 - sWet) > 0.0) outgoingLight += skyBase(R) * fr * 0.10 * sDamp * (1.0 - sWet);
            // sun sparkle on dry grains
            float sSp = texture2D(uSandTex, sxz * 1.7 + 0.5).a;
            float sTw = fract(sSp * 41.0 + dot(sV, vec3(9.0, 5.0, 7.0)));
            outgoingLight += uSunColor * smoothstep(0.965, 0.995, sSp) * smoothstep(0.55, 0.9, sTw) * (1.0 - sDamp) * (1.0 - sGrass) * 0.22;
            outgoingLight = skyFog(outgoingLight, sP, cameraPosition);
            // the backshore sits in warm evening haze
            outgoingLight = mix(outgoingLight, uSkyHaze * 0.92, smoothstep(40.0, 420.0, sDist) * smoothstep(-18.0, -50.0, sP.z) * 0.42);
          }
          #include <opaque_fragment>`)},p.customProgramCacheKey=()=>"skim-sand-v1";let d=new a7(l,p);return d.receiveShadow=!0,d.frustumCulled=!1,d}function R(z){let A=new Z5({vertexColors:!0,roughness:0.92,metalness:0,side:A3,fog:!1});return A.onBeforeCompile=(w)=>{Object.assign(w.uniforms,z.sky.uniforms,{uSceneTime:X}),w.vertexShader=w.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aSway;
uniform float uSceneTime;
varying vec3 vScWorld;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          {
            float ph = aSway.y + uSceneTime * 1.15;
            transformed.x += sin(ph + position.y * 0.35) * 0.24 * aSway.x;
            transformed.z += cos(ph * 0.83 + position.x * 0.3) * 0.17 * aSway.x;
            transformed.y += sin(ph * 1.7 + position.x * 0.9) * 0.08 * aSway.x;
          }`).replace("#include <project_vertex>",`#include <project_vertex>
vScWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),w.fragmentShader=w.fragmentShader.replace("#include <common>",`#include <common>
${z.sky.glsl}
varying vec3 vScWorld;`).replace("#include <opaque_fragment>",`outgoingLight = skyFog(outgoingLight, vScWorld, cameraPosition);
outgoingLight = mix(outgoingLight, uSkyHaze * 0.92, smoothstep(40.0, 420.0, distance(vScWorld, cameraPosition)) * 0.42);
#include <opaque_fragment>`)},A.customProgramCacheKey=()=>"skim-scenery-v1",A}function q(z){let A=new qX,w=Q3(90210);for(let[l,b]of[[-58,-25],[46,-27],[-260,-27],[250,-27]])H(l+1,b+1,2.2,2.5,0.55,0.55,1),H(l,b,1.9,20,0.5,0,4);m4(A,-58,O(-58,-25),-25,0.25),m4(A,46,O(46,-27),-27,-0.2),m4(A,-260,O(-260,-27),-27,0.1),m4(A,250,O(250,-27),-27,0);let V=(l,b,p)=>{xZ(A,w,l,O(l,b),b,p),H(l,b,0.3*p,26*p,0.5,0.35,5);let d=i5(),g=Math.hypot(d.x,d.z);H(l-d.x/g*24*p,b-d.z/g*24*p,2.6*p,14*p,0.4,0,3)},T=[[-84,9,1.15],[72,8,1.15],[-170,6,1],[150,6,1],[-20,3,1.05],[-330,5,0.95],[300,5,0.95]];for(let[l,b,p]of T)for(let d=0;d<b;d++)V(l+(w()-0.5)*60,-40-w()*26,p*(0.8+w()*0.45));for(let l=0;l<12;l++)V((w()-0.5)*1100,-52-w()*50,0.8+w()*0.4);let y=[-128,-96,-30,18,96,132,196,-215,-290,330];for(let l of y){let b=-66-w()*16,p=l+(w()-0.5)*10;gZ(A,w,p,O(p,b)+0.2,b,(w()-0.5)*0.5),H(p+2,b+2,6.5,4,0.6,0.6,1),H(p,b,5.5,22,0.55,0,4)}for(let l=0;l<150;l++){let b=(w()-0.5)*760,p=O2-8-w()*85;if(U(b,p)<0.3)continue;let d=1.2+w()*w()*4.5;if(EK(A,w,b,O(b,p)-0.1,p,d),w()<0.5)EK(A,w,b+d*(0.6+w()),O(b+d,p+1)-0.1,p+1,d*(0.5+w()*0.4))}for(let l=0;l<520;l++){let b=(w()-0.5)*520,p=O2-1-w()*w()*40;if(U(b,p)<0.15&&w()<0.75)continue;let d=O(b,p),g=4+Math.floor(w()*3),m=0.45+w()*0.6,a=I0([0.07,0.085,0.03],[0.2,0.17,0.07],w()),c=w()*6.283;for(let f=0;f<g;f++){let E6=w()*6.283,N6=0.25+w()*0.45,W6=b+(w()-0.5)*0.4,A6=p+(w()-0.5)*0.4,h6=0.07;A.tri(new n(W6-Math.sin(E6)*0.07,d-0.05,A6+Math.cos(E6)*0.07),new n(W6+Math.sin(E6)*0.07,d-0.05,A6-Math.cos(E6)*0.07),new n(W6+Math.cos(E6)*N6,d+m,A6+Math.sin(E6)*N6),a,0,0,0.35,c)}}OX(A,5,-1050,-700,-760,420,330,64,0.3,0.35),OX(A,9,1150,-700,1000,330,340,56,0.3,0.35),OX(A,14,-1700,-640,1700,-690,520,62,0.04,0.04);let k=A.build(),v=new a7(k,R(z));return v.frustumCulled=!1,v}function C(z){let A=new qX,w=Q3(4242+z.seed*0),V=i5(),T=Math.hypot(V.x,V.z),y=-V.x/T,k=-V.z/T,v=Math.min(1/Math.tan(Math.asin(V.y)),7),l=(N6,W6,A6,h6)=>{let v6=h6*v,V6=-k*A6,g6=y*A6,i=O(N6,W6)+0.006,Y6=O(N6+y*v6,W6+k*v6)+0.006,J6=[[N6-V6,i,W6-g6,0.5],[N6+V6,i,W6+g6,0.5],[N6+V6*0.6+y*v6,Y6,W6+g6*0.6+k*v6,0],[N6-V6*0.6+y*v6,Y6,W6-g6*0.6+k*v6,0]];for(let D6 of[0,1,2,0,2,3]){let q6=J6[D6];L.push(q6[0],q6[1],q6[2]),Q.push(0.05,0.035,0.05,q6[3])}},b=()=>{let N6=w(),W6=(w()-0.5)*(w()<0.6?36:110),A6;if(N6<0.34)A6=-9.5+(w()+w()-1)*2.2+Math.sin(W6*0.21)*1.1;else if(N6<0.6)A6=-21+(w()+w()-1)*3+Math.sin(W6*0.13+2)*1.6;else A6=-42+w()*46;return[W6,A6]},p=[[0.2,0.17,0.15],[0.36,0.3,0.25],[0.5,0.45,0.4],[0.12,0.11,0.11],[0.62,0.56,0.5]];for(let N6=0;N6<520;N6++){let[W6,A6]=b(),h6=O(W6,A6),v6=0.012+w()*w()*0.05,V6=v6*(0.45+w()*0.4),g6=T3(p[Math.floor(w()*p.length)],0.8+w()*0.4),i=w()*6.283,Y6=()=>0.75+w()*0.5,J6=[];for(let R6=0;R6<4;R6++){let s=i+R6/4*Math.PI*2;J6.push(new n(W6+Math.cos(s)*v6*Y6(),h6+V6*0.25,A6+Math.sin(s)*v6*Y6()))}let D6=new n(W6,h6+V6,A6),q6=new n(W6,h6-V6*0.3,A6);for(let R6=0;R6<4;R6++)A.tri(J6[R6],D6,J6[(R6+1)%4],g6),A.tri(J6[(R6+1)%4],q6,J6[R6],T3(g6,0.7));l(W6,A6,v6*0.9,V6)}let d=[[0.85,0.78,0.7],[0.8,0.62,0.55],[0.9,0.86,0.8],[0.7,0.55,0.42]];for(let N6=0;N6<170;N6++){let[W6,A6]=b(),h6=O(W6,A6),v6=0.018+w()*0.03,V6=d[Math.floor(w()*d.length)],g6=w()*6.283,i=new n(W6-Math.cos(g6)*v6*0.7,h6+0.002,A6-Math.sin(g6)*v6*0.7),Y6=new n(W6,h6+v6*0.45,A6),J6=[];for(let D6=0;D6<=4;D6++){let q6=g6+(D6/4*2-1)*1.25;J6.push(new n(W6+Math.cos(q6)*v6,h6+0.002,A6+Math.sin(q6)*v6))}for(let D6=0;D6<4;D6++){let q6=T3(V6,D6%2?0.82:1.05);A.tri(J6[D6],Y6,J6[D6+1],q6)}A.tri(i,Y6,J6[0],T3(V6,0.8)),A.tri(J6[4],Y6,i,T3(V6,0.8)),l(W6,A6,v6*0.9,v6*0.45)}for(let N6=0;N6<46;N6++){let[W6,A6]=b(),h6=4+Math.floor(w()*5),v6=I0([0.07,0.06,0.03],[0.16,0.12,0.04],w());for(let V6=0;V6<h6;V6++){let g6=w()*6.283,i=W6+(w()-0.5)*0.12,Y6=A6+(w()-0.5)*0.12,J6=0.008+w()*0.014,D6=4,q6=0.05+w()*0.08;for(let R6=0;R6<D6;R6++){let s=i+Math.cos(g6)*q6,M6=Y6+Math.sin(g6)*q6,x=-Math.sin(g6)*J6,Q6=Math.cos(g6)*J6,B6=O(i,Y6)+0.004+Math.sin(R6/D6*Math.PI)*0.012,f6=O(s,M6)+0.004+Math.sin((R6+1)/D6*Math.PI)*0.012;A.quad(new n(i-x,B6,Y6-Q6),new n(i+x,B6,Y6+Q6),new n(s+x,f6,M6+Q6),new n(s-x,f6,M6-Q6),T3(v6,0.8+w()*0.4)),i=s,Y6=M6,g6+=(w()-0.5)*1.5}}l(W6,A6,0.1,0.018)}let g=A.build();g.deleteAttribute("aSway");let m=new Z5({vertexColors:!0,roughness:0.8,metalness:0,side:A3}),a=new a7(g,m);a.receiveShadow=!0,a.frustumCulled=!1;let c=new Y3;c.setAttribute("position",new d7(L,3)),c.setAttribute("color",new d7(Q,4));let f=new t0({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),E6=new a7(c,f);return E6.frustumCulled=!1,E6.renderOrder=1,[a,E6]}function I(z){let A=new Y3,w=0.19,V=0.29;A.setAttribute("position",new d7([-0.19,0,-0.29,0.19,0,-0.29,0.19,0,0.29,-0.19,0,0.29],3)),A.setIndex([0,2,1,0,3,2]),K=new U0(new Float32Array(g4*4),4),K.setUsage(j2),A.setAttribute("aFoot",K);let T=new E3({uniforms:{...z.sky.uniforms,uFootTime:X,uFootLit:{value:1}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,blending:p5,blendSrc:W5,blendDst:l5,vertexShader:`
        attribute vec4 aFoot; // birth time, side (±1), strength, wet (0/1)
        uniform float uFootTime;
        varying vec2 vQ;
        varying vec2 vAxX;
        varying vec2 vAxZ;
        varying vec3 vFoot;
        void main() {
          vQ = position.xz / 1.12;
          vAxX = normalize((instanceMatrix * vec4(1.0, 0.0, 0.0, 0.0)).xz);
          vAxZ = normalize((instanceMatrix * vec4(0.0, 0.0, 1.0, 0.0)).xz);
          float age = max(uFootTime - aFoot.x, 0.0);
          // prints in the swash zone get washed smooth; dry ones stay
          float fade = aFoot.z * mix(1.0, 1.0 - smoothstep(1.5, 7.0, age), aFoot.w);
          vFoot = vec3(aFoot.y, fade, aFoot.w);
          gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0);
        }`,fragmentShader:`
        ${z.sky.glsl}
        varying vec2 vQ;
        varying vec2 vAxX;
        varying vec2 vAxZ;
        varying vec3 vFoot;
        uniform float uFootLit;
        // depression depth 0..1 of a bare foot: heel, arch, ball + toes
        float footH(vec2 p) {
          p.x *= vFoot.x;
          float heel = length((p - vec2(0.0, -0.088)) / vec2(0.040, 0.050));
          float arch = length((p - vec2(-0.010, -0.018)) / vec2(0.030, 0.075));
          float ball = length((p - vec2(0.006, 0.052)) / vec2(0.050, 0.068));
          float toes = length((p - vec2(0.012, 0.128)) / vec2(0.046, 0.022));
          float d = min(min(heel, arch), min(ball, toes));
          return smoothstep(1.3, 0.35, d);
        }
        void main() {
          if (vFoot.y <= 0.002) discard;
          const float e = 0.011;
          float h = footH(vQ);
          vec2 gl2 = vec2(footH(vQ + vec2(e, 0.0)) - footH(vQ - vec2(e, 0.0)), footH(vQ + vec2(0.0, e)) - footH(vQ - vec2(0.0, e)));
          vec2 gw = gl2.x * vAxX + gl2.y * vAxZ; // world-xz gradient of depth
          // surface = -depth  →  normal leans along +gradient of depth
          vec3 n = normalize(vec3(gw.x * 1.5, 1.0, gw.y * 1.5));
          float d = dot(n, uSunDir) - uSunDir.y;
          // low sun: the sun-side wall goes dark and throws shadow across the floor, the far wall catches light
          float dark = clamp(-d * 2.4, 0.0, 0.75) + h * mix(0.46, 0.16, vFoot.z);
          float bright = clamp(d * 0.45, 0.0, 0.2);
          dark = clamp(dark, 0.0, 0.8) * vFoot.y;
          vec3 lit = vec3(0.95, 0.62, 0.34) * bright * vFoot.y * (1.0 - 0.6 * vFoot.z) * uFootLit;
          gl_FragColor = vec4(lit + vec3(0.030, 0.018, 0.016) * dark, dark);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),y=new J4(A,T,g4);y.instanceMatrix.setUsage(j2),y.frustumCulled=!1,y.renderOrder=2,Z.makeScale(0,0,0);for(let k=0;k<g4;k++)y.setMatrixAt(k,Z);return y}function _(z,A,w,V,T,y,k,v,l){if(!N||!K||!D)return;let b=0.2,p=D.water.seabedAt(A,w),d=-(D.water.seabedAt(A+b,w)-D.water.seabedAt(A-b,w))/(2*b),g=-(D.water.seabedAt(A,w+b)-D.water.seabedAt(A,w-b))/(2*b);F.set(d,1,g).normalize(),B.set(V,0,T),W.crossVectors(F,B).normalize(),B.crossVectors(W,F).normalize(),Z.makeBasis(W,F,B),Z.setPosition(A+F.x*0.012,p+0.012,w+F.z*0.012),N.setMatrixAt(z,Z),K.setXYZW(z,v,y?1:-1,k,l),N.instanceMatrix.needsUpdate=!0,K.needsUpdate=!0}function G(){if(!N||!K)return;Z.makeScale(0,0,0);for(let z=qD;z<g4;z++)N.setMatrixAt(z,Z),K.setXYZW(z,0,1,0,0);N.instanceMatrix.needsUpdate=!0,K.needsUpdate=!0,M=0}function P(z,A,w,V,T,y,k=1){if(!D)return;let v=D.water.sample(z,A,y,J);if(v.depth>0.03)return;let l=T?1:-1,b=V*0.1*l,p=-w*0.1*l;_(qD+M%UK,z+b,A+p,w,V,T,k,y,v.wetness>0.35?1:0),M++}function S(){let z=Q3(777),A=0,w=[-10.6,-12.8,-15.5,-19],V=Math.floor(qD/w.length);for(let T of w){let y=-6+z()*5,k=T+(z()-0.5),v=Math.PI/2+(z()-0.5)*0.5;if(z()<0.5)y=-y+3,v+=Math.PI;for(let l=0;l<V&&A<qD;l++){let b=Math.sin(v),p=Math.cos(v),d=l%2===0,g=d?1:-1;_(A++,y+p*0.09*g,k-b*0.09*g,b,p,d,0.5+z()*0.25,-1000,0),y+=b*0.7,k+=p*0.7,v+=(z()-0.5)*0.25+(T-k)*0.05*Math.sign(b)}}}return{name:"beach",init(z){D=z;let A=E(z),w=q(z),V=C(z);N=I(z),S(),$.push(A,w,...V,N);for(let T of $)z.scene.add(T)},update(z,A){if(X.value=A.time,!D)return;let w=z.rider,V=w.vel.x,T=w.vel.z,y=Math.hypot(V,T);if(y>0.3)V/=y,T/=y;else V=0,T=1;for(let k of A.events)if(k.type==="reset"){G();let v=z.run.phase;if(v==="runup"||v==="throw"||v==="mount"||v==="menu"){let l=v==="menu"?0:16;for(let b=l;b>=1;b--){let p=b*0.98-0.25;P(w.pos.x-V*p,w.pos.z-T*p,V,T,b%2===0,A.time-b*0.16)}}}else if(k.type==="footstep")P(k.pos.x,k.pos.z,V,T,k.foot==="left",k.t)},dispose(){if(D)for(let z of $)D.scene.remove(z);for(let z of $)z.geometry.dispose(),z.material.dispose();for(let z of Y)z.dispose();$.length=0,Y.length=0,N=null,K=null,D=null}}}var p4=null;function _X(D){if(p4&&p4.seed===D)return p4.tex;let $=Q3(D*2654435+977),Y=256,X=new Float32Array(Y*Y);for(let I=0;I<X.length;I++)X[I]=$();let N=(I,_,G,P)=>{let S=Math.floor(I),z=Math.floor(_),A=I-S,w=_-z,V=A*A*(3-2*A),T=w*w*(3-2*w),y=(S%G+G)%G,k=(y+1)%G,v=(z%G+G)%G,l=(v+1)%G,b=(a,c)=>X[(c*37+P*101)%Y*Y+(a*53+P*17)%Y],p=b(y,v),d=b(k,v),g=b(y,l),m=b(k,l);return p+(d-p)*V+(g-p)*T+(p-d-g+m)*V*T},K=(I,_,G,P,S)=>{let z=0,A=0.5,w=0;for(let V=0;V<P;V++)z+=A*N(I*G,_*G,G,S+V),w+=A,A*=0.5,G*=2;return z/w},M=new Float32Array(8192);for(let I=0;I<M.length;I++)M[I]=$();let J=(I,_,G,P,S)=>{let z=I*G,A=_*G,w=Math.floor(z),V=Math.floor(A),T=9,y=9;for(let k=-1;k<=1;k++)for(let v=-1;v<=1;v++){let l=((w+v)%G+G)%G,p=((((V+k)%G+G)%G+P*7)%64*64+(l+P*13)%64)*2,d=w+v+M[p]-z,g=V+k+M[p+1]-A,m=Math.sqrt(d*d+g*g);if(m<T)y=T,T=m;else if(m<y)y=m}S[0]=T,S[1]=y},L=(I,_,G)=>{let P=I6((G-I)/(_-I),0,1);return P*P*(3-2*P)},Q=256,H=new Float32Array(Q*Q);for(let I=0;I<Q;I++)for(let _=0;_<Q;_++)H[I*Q+_]=K(_/Q,I/Q,6,5,0);let Z=new Uint8Array(Q*Q*4),W=new Float32Array(Q*Q),F=new Float32Array(Q*Q),B=0;for(let I=0;I<Q;I++)for(let _=0;_<Q;_++){let G=(_+Q-1)%Q,P=(_+1)%Q,S=(I+Q-1)%Q,z=(I+1)%Q,A=H[I*Q+P]-H[I*Q+G],w=H[z*Q+_]-H[S*Q+_];W[I*Q+_]=A,F[I*Q+_]=w,B+=A*A+w*w}let O=Math.sqrt(B/(2*Q*Q))||1;for(let I=0;I<Q;I++)for(let _=0;_<Q;_++){let G=(I*Q+_)*4;Z[G]=I6(Math.round(W[I*Q+_]/(3*O)*127.5+127.5),0,255),Z[G+1]=I6(Math.round(F[I*Q+_]/(3*O)*127.5+127.5),0,255),Z[G+2]=Math.round(I6((H[I*Q+_]-0.2)/0.6,0,1)*255),Z[G+3]=Math.round(I6((K(_/Q,I/Q,3,4,9)-0.2)/0.6,0,1)*255)}let U=512,E=new Uint8Array(U*U*4),R=[0,0];for(let I=0;I<U;I++)for(let _=0;_<U;_++){let G=_/U,P=I/U,S=G+0.035*(K(G,P,4,3,20)-0.5),z=P+0.035*(K(G,P,4,3,31)-0.5),A=K(G,P,4,4,40);J(S,z,22,1,R);let w=L(0.05,0.5,R[0]);J(S,z,47,2,R);let V=1-L(0.1,0.62,R[0]),T=I6(0.62*K(G,P,9,4,50)+0.38*(1-w)+0.12*(V-0.5),0,1),y=0,k=(I*U+_)*4;E[k]=Math.round(T*255),E[k+1]=Math.round(I6(y,0,1)*255),E[k+2]=Math.round(I6((A-0.25)/0.5,0,1)*255),E[k+3]=Math.round(V*255)}let q=(I,_)=>{let G=new M5(I,_,_,R3,C3);return G.wrapS=G.wrapT=L2,G.magFilter=L3,G.minFilter=n3,G.generateMipmaps=!0,G.anisotropy=4,G.needsUpdate=!0,G},C={noise:q(Z,Q),foam:q(E,U)};return p4={seed:D,tex:C},C}var d2=56,l4=2.6,BK=0.22,a5=9;function FK(){let D=null,$=null,Y=null,X=null,N=null,K=[],M=0;function J(H){if(K.unshift(H),K.length>d2)K.length=d2}function L(H){K.length=0;let Z=H.board;if(Z.attach==="held"||Z.airborne||Z.speed<1)return;let W=Math.sin(Z.yaw),F=Math.cos(Z.yaw),B=Q(H),O=BK/Z.speed;for(let U=d2-1;U>=0;U--){let E=U*O*2.2;if(E>l4)continue;let R=-Z.edge*0.22*E*E*Z.speed;J({x:Z.pos.x-W*Z.speed*E+F*R,z:Z.pos.z-F*Z.speed*E-W*R,dx:W,dz:F,t:H.t-E,strength:B})}}function Q(H){let Z=H.board;if(Z.attach==="held"||Z.airborne)return 0;return I6((Z.speed-0.8)/6,0,1)*(Z.attach==="ridden"?1:0.75)}return{name:"foam",init(H){D=H;let Z=_X(H.seed),W=new Y3;X=new O3(new Float32Array(d2*a5*3),3),N=new O3(new Float32Array(d2*a5*4),4),X.setUsage(j2),N.setUsage(j2),W.setAttribute("position",X),W.setAttribute("aux",N);let F=[];for(let B=0;B<d2-1;B++)for(let O=0;O<a5-1;O++){let U=B*a5+O,E=U+a5;F.push(U,U+1,E,U+1,E+1,E)}W.setIndex(F),Y=new E3({side:A3,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,uniforms:{...H.sky.uniforms,uFoamTex:{value:Z.foam},uNoiseTex:{value:Z.noise},uMaxAge:{value:l4}},vertexShader:`
          attribute vec4 aux;
          varying vec4 vAux;
          varying vec3 vWorld;
          void main() {
            vAux = aux;
            vWorld = position;
            gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
          }`,fragmentShader:`
          ${H.sky.glsl}
          uniform sampler2D uFoamTex;
          uniform sampler2D uNoiseTex;
          uniform float uMaxAge;
          varying vec4 vAux;
          varying vec3 vWorld;
          void main() {
            float side = vAux.x;            // −1..1 across the wake
            float age = vAux.y;
            float hw = vAux.w;              // half width here (m)
            float a01 = clamp(age / uMaxAge, 0.0, 1.0);
            vec2 w = vWorld.xz;
            vec4 n1 = texture2D(uNoiseTex, w * 0.21 + 0.17);
            vec4 n2 = texture2D(uNoiseTex, w * 0.67 + 0.53);
            float bub = texture2D(uFoamTex, w * 0.55).r * 0.6 + texture2D(uFoamTex, w * 1.4 + 0.37).r * 0.4;
            float lump = n1.b * 0.55 + n2.b * 0.45;
            float m = side * hw + (n1.a - 0.5) * 0.25 * smoothstep(0.0, 0.4, age); // metres off the centre line, wandering
            float am = abs(m);
            // turbulent core: bright boil off the tail, gone within about a board length
            float coreLife = 1.0 - smoothstep(0.0, 0.26, age);
            float core = (1.0 - smoothstep(0.08, 0.34 + 0.5 * age, am)) * coreLife;
            float coreMask = smoothstep(1.05 - 1.1 * core, 1.35 - 1.1 * core, lump * 0.55 + bub * 0.45 + 0.12);
            // the V: two thin crests on the spreading edges, soft, broken up, dissolving with age
            float armC = 0.86 * hw;
            float armW = 0.05 + 0.16 * age;
            float armLife = smoothstep(0.02, 0.12, age) * (1.0 - smoothstep(0.15, 0.95, a01));
            float arm = exp(-pow((am - armC) / armW, 2.0)) * armLife;
            float armMask = arm * smoothstep(0.34 + 0.3 * a01, 0.62 + 0.3 * a01, lump * 0.6 + bub * 0.4 + 0.12) * 0.75;
            // churned water between the arms: thin veins that vanish
            vec2 wv = w * 0.42 + (n1.ba - 0.5) * 0.3;
            float v = min(abs(texture2D(uNoiseTex, wv).b - 0.5), abs(texture2D(uNoiseTex, wv * 2.3 + 0.61).a - 0.5) * 1.5 + 0.012);
            float inside = 1.0 - smoothstep(0.5 * armC, armC, am);
            float vw = 0.07 * inside * smoothstep(0.03, 0.2, age) * (1.0 - smoothstep(0.1, 0.7, a01));
            float veins = (1.0 - smoothstep(vw * 0.45, vw + 0.0005, v)) * smoothstep(0.008, 0.025, vw) * 0.7;
            float foam = clamp(max(max(coreMask, armMask), veins), 0.0, 1.0);
            // the board presses a slight trough into the water: a darker, calmer strip between the arms
            float trough = inside * (1.0 - smoothstep(0.0, 0.6, a01)) * 0.16;
            float edge = (1.0 - smoothstep(0.9, 1.0, abs(side))) * smoothstep(0.0, 0.02, a01 + 0.005);
            float alpha = max(foam, trough) * edge * vAux.z * (1.0 - a01 * a01);
            if (alpha < 0.004) discard;
            // billowy foam: warm lit tops, blue-grey folds — never flat white
            vec2 sl = (n1.rg - 0.5) + 0.8 * (n2.rg - 0.5);
            vec3 Nf = normalize(vec3(-sl.x * 1.6, 1.0, -sl.y * 1.6));
            float lit = clamp(dot(Nf, uSunDir) * 1.5 + 0.3, 0.0, 1.0);
            float fold = mix(1.0, smoothstep(0.3, 0.65, lump), coreMask);
            vec3 up = skyColor(vec3(0.0, 1.0, 0.0));
            vec3 shore = skyColor(normalize(vec3(-uSunDir.x, 0.14, -uSunDir.z)));
            vec3 light = mix(shore * vec3(0.8, 0.9, 1.0) * 0.7, mix(shore, up, 0.5) * 0.95, fold) + uSunColor * 0.2 * lit * (0.3 + 0.7 * fold);
            vec3 col = vec3(0.9, 0.93, 0.94) * light * mix(0.82, 1.0, smoothstep(0.25, 0.7, bub));
            col = mix(vec3(0.02, 0.07, 0.085) * up * 1.2, col, foam / max(max(foam, trough), 1e-4));
            col = skyFog(col, vWorld, cameraPosition);
            gl_FragColor = vec4(col, alpha * 0.95);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`}),$=new a7(W,Y),$.frustumCulled=!1,$.renderOrder=3,$.visible=!1,H.scene.add($)},update(H,Z){if(!$||!D||!X||!N)return;let W=!1;for(let C of Z.events)if(C.type==="reset")W=!0;if(W||Z.time<M-0.000001)L(H);M=Z.time;let F=H.board,B=Q(H),O=K[0];if(B>0&&(!O||Math.hypot(F.pos.x-O.x,F.pos.z-O.z)>BK))J({x:F.pos.x,z:F.pos.z,dx:Math.sin(F.yaw),dz:Math.cos(F.yaw),t:Z.time,strength:B});while(K.length&&Z.time-K[K.length-1].t>l4)K.pop();if(K.length<2){$.visible=!1;return}$.visible=!0;let U=D.water,E=X.array,R=N.array,q=Z.time;for(let C=0;C<d2;C++){let I=K[Math.min(C,K.length-1)],_=I.x,G=I.z,P=I.dx,S=I.dz,z=Math.max(q-I.t,0),A=I.strength;if(C===0&&B>0)P=Math.sin(F.yaw),S=Math.cos(F.yaw),_=F.pos.x-P*0.35,G=F.pos.z-S*0.35,z=0,A=B;if(C>=K.length)A=0;let w=Math.min(0.14+1.25*Math.pow(z,0.85),2.4),V=Math.min(z/l4,1);for(let T=0;T<a5;T++){let y=T/(a5-1)*2-1,k=_+S*w*y,v=G-P*w*y,l=Math.abs(y),b=Math.exp(-(((l-0.86)/0.18)**2))*(1-V)*0.035,p=(C*a5+T)*3;E[p]=k,E[p+1]=U.heightAt(k,v,q)+0.012+b*A,E[p+2]=v;let d=(C*a5+T)*4;R[d]=y,R[d+1]=z,R[d+2]=A,R[d+3]=w}}X.needsUpdate=!0,N.needsUpdate=!0},dispose(){if($&&D)D.scene.remove($),$.geometry.dispose(),Y?.dispose();$=null,Y=null,K.length=0}}}var uZ=-14,mZ=56,OK=1900;function pZ(D){let $=Math.max(0.4,D/256),Y=[],X=0.32/$,N=uZ;for(;N<mZ;N+=X)Y.push(N);for(let B=X;N<OK;B*=1.07,N+=B)Y.push(N);Y.push(N);let K=[],M=0;for(let B=0.45/$;M<OK;B*=1.06)M+=B,K.push(M);let J=[...K.slice().reverse().map((B)=>-B),0,...K],L=J.length,Q=Y.length,H=new Float32Array(L*Q*3);for(let B=0;B<Q;B++)for(let O=0;O<L;O++){let U=(B*L+O)*3;H[U]=J[O],H[U+1]=0,H[U+2]=Y[B]}let Z=new Uint32Array((L-1)*(Q-1)*6),W=0;for(let B=0;B<Q-1;B++)for(let O=0;O<L-1;O++){let U=B*L+O,E=U+L,R=U+1,q=E+1;Z[W++]=U,Z[W++]=E,Z[W++]=R,Z[W++]=R,Z[W++]=E,Z[W++]=q}let F=new Y3;return F.setAttribute("position",new O3(H,3)),F.setIndex(new O3(Z,1)),F}var lZ=`
varying vec3 vWorld;
varying vec3 vN;
varying vec2 vRest;
varying vec4 vA; // depth, whitewash, gate, hump height above base
varying vec4 vB; // lipU, Hc (dominant wave), tauB, d
varying vec4 vC; // whitewash age 0..1, breaking, pile, wave id
varying vec3 vD; // surface flow along z (m/s), swash front, swash lace amount (per vertex)
varying vec3 vAmbUp;
varying vec3 vAmbShore;
varying vec3 vAmbSun;
uniform sampler2D uNoiseTex;
uniform vec2 uWavePeel[WATER_MAX_WAVES];
// (Perf) camera frustum side/near planes (world, normals inward) + camera x: vertices far enough
// outside that no triangle touching them can reach the screen skip the wave field entirely
uniform vec4 uCullPlanes[5];
uniform float uCullOn;

// displaced surface point for rest position xz (light: for normals)
vec3 oceanPos(vec2 xz) {
  float b = waterSeabed(xz);
  float still = -b;
  float film = -0.3;
  float humps = 0.0;
  vec2 lip = vec2(0.0);
  for (int i = 0; i < WATER_MAX_WAVES; i++) {
    if (uWaveC[i].z < 0.5) continue;
    WaterWave v = waterWave(i, xz, uWaterTime, still);
    film = max(film, v.film);
    humps += v.hump;
    float lu;
    lip += waterLip(v, lu);
  }
  float base = max(waterChop(xz, uWaterTime, still), b + film);
  float gate = clamp((base - b) / 0.12, 0.0, 1.0);
  return vec3(xz.x, base + gate * (humps + lip.y), xz.y - gate * lip.x);
}

void main() {
  vec2 xz = (modelMatrix * vec4(position, 1.0)).xz;
  float t = uWaterTime;
  if (uCullOn > 0.5) {
    // margin ≥ neighbour spacing (geometric grid) + warp/lip/height displacement of a neighbour
    float m = 12.0 + 1.5 * (0.9 + 0.06 * abs(xz.x - cameraPosition.x) + 0.07 * max(xz.y - 56.0, 0.0));
    vec3 rp = vec3(xz.x, 0.0, xz.y);
    bool out_ = false;
    for (int k = 0; k < 5; k++) out_ = out_ || dot(uCullPlanes[k].xyz, rp) + uCullPlanes[k].w < -m;
    if (out_) {
      // every triangle using this vertex is off-screen: park it at rest, nothing is rasterised
      vWorld = rp; vN = vec3(0.0, 1.0, 0.0); vRest = xz;
      vA = vec4(0.0); vB = vec4(0.0); vC = vec4(0.0); vD = vec3(0.0);
      vAmbUp = vec3(0.0); vAmbShore = vec3(0.0); vAmbSun = vec3(0.0);
      gl_Position = projectionMatrix * viewMatrix * vec4(rp, 1.0);
      return;
    }
  }
  // pull mesh columns toward each wave's two peel points (where the lip is), near that crest only
  for (int i = 0; i < WATER_MAX_WAVES; i++) {
    if (uWaveC[i].z < 0.5) continue;
    vec3 c = waterCrest(i, xz.x, t);
    float near = exp(-pow((xz.y - c.x) / 7.0, 2.0)) * 0.72;
    float dl = xz.x - uWavePeel[i].x;
    float dr = xz.x - uWavePeel[i].y;
    xz.x -= near * (dl * exp(-dl * dl / 100.0) + dr * exp(-dr * dr / 100.0));
  }
  // pull mesh rows toward each crest so the face and lip get ~6x the tessellation
  for (int i = 0; i < WATER_MAX_WAVES; i++) {
    if (uWaveC[i].z < 0.5) continue;
    vec3 c = waterCrest(i, xz.x, t);
    float d = xz.y - c.x;
    float sg = 2.6 + 1.3 * uWaveA[i].z;
    float a = 0.86 * waterSS(1.0, 2.4, c.y) * waterSS(11.5, 9.5, c.y);
    xz.y -= a * d * exp(-d * d / (sg * sg));
  }

  float b = waterSeabed(xz);
  float still = -b;
  float film = -0.3;
  float humps = 0.0;
  float noFoam = 1.0;
  float brk = 0.0;
  vec2 lip = vec2(0.0);
  float lipU = 0.0;
  float best = 1e9;
  vec4 dom = vec4(0.0, 0.0, -100.0, 0.0);
  float domAge = 0.0;
  float domId = 0.0;
  float pileAmt = 0.0;
  float ageW = 0.0;
  // normal samples (rest space), evaluated in the SAME loop as the centre so the compiler can
  // share every x-only term between the centre and the +z sample (same math as oceanPos())
  const float ex = 0.22;
  const float ez = 0.035;
  vec2 xzX = xz + vec2(ex, 0.0);
  vec2 xzZ = xz + vec2(0.0, ez);
  float stillX = -waterSeabed(xzX);
  float stillZ = -waterSeabed(xzZ);
  float filmX = -0.3, humpsX = 0.0, filmZ = -0.3, humpsZ = 0.0;
  vec2 lipX = vec2(0.0), lipZ = vec2(0.0);
  for (int i = 0; i < WATER_MAX_WAVES; i++) {
    if (uWaveC[i].z < 0.5) continue;
    WaterWave v = waterWave(i, xz, t, still);
    film = max(film, v.film);
    humps += v.hump;
    float lu;
    lip += waterLip(v, lu);
    lipU += lu;
    WaterWave vx = waterWave(i, xzX, t, stillX);
    filmX = max(filmX, vx.film);
    humpsX += vx.hump;
    float lux;
    lipX += waterLip(vx, lux);
    WaterWave vz = waterWave(i, xzZ, t, stillZ);
    filmZ = max(filmZ, vz.film);
    humpsZ += vz.hump;
    float luz;
    lipZ += waterLip(vz, luz);
    float tp = (sqrt(max(xz.y - v.zA, 0.0)) - v.q) / WATER_B;
    float tauLoc = v.d > 0.0 ? v.tauB - tp : v.tauB;
    float W = waterSS(0.55, 1.0, tauLoc) * waterSS(-v.toe, -v.toe + 0.4, v.d) * exp(-max(tp, 0.0) / 4.5) * v.fade;
    noFoam *= 1.0 - W;
    ageW = max(ageW, W * clamp(max(tp, 0.0) / 6.0, 0.0, 1.0));
    float bw = v.d < 0.0 ? v.toe : 0.8 * v.Lb;
    brk = max(brk, waterSS(-0.6, 0.0, v.tauB) * (1.0 - 0.6 * waterSS(1.5, 6.0, v.tauB)) * exp(-(v.d / bw) * (v.d / bw)) * waterSS(0.08, 0.3, v.Hc));
    float sc = abs(v.d) / (v.d < 0.0 ? v.toe : 2.0 * v.Lb) + (v.q > 0.0 ? 0.0 : 100.0);
    if (sc < best) {
      best = sc;
      dom = vec4(0.0, v.Hc, v.tauB, v.d);
      domAge = tp;
      domId = uWaveC[i].w;
      pileAmt = waterSS(0.7, 1.15, v.tauB) * (1.0 - waterSS(1.6, 3.2, v.tauB)) * exp(-pow((v.d + 0.9 * v.Hpre) / (1.2 * v.Hpre + 0.3), 2.0));
    }
  }
  float base = max(waterChop(xz, t, still), b + film);
  float gate = clamp((base - b) / 0.12, 0.0, 1.0);
  float raw = base + gate * humps;
  vec3 p = vec3(xz.x, raw + gate * lip.y, xz.y - gate * lip.x);
  // normal of the displaced sheet (finite differences in rest space)
  float baseX = max(waterChop(xzX, t, stillX), -stillX + filmX);
  float gateX = clamp((baseX + stillX) / 0.12, 0.0, 1.0);
  vec3 px = vec3(xzX.x, baseX + gateX * (humpsX + lipX.y), xzX.y - gateX * lipX.x);
  float baseZ = max(waterChop(xzZ, t, stillZ), -stillZ + filmZ);
  float gateZ = clamp((baseZ + stillZ) / 0.12, 0.0, 1.0);
  vec3 pz = vec3(xzZ.x, baseZ + gateZ * (humpsZ + lipZ.y), xzZ.y - gateZ * lipZ.x);
  vec3 n = cross(pz - p, px - p);
  vN = normalize(n + vec3(0.0, 1e-6, 0.0));

  // whitewash is a turbulent, puffed-up mass (render only; physics rides the smooth bore)
  float churn = (1.0 - noFoam) * (1.0 - 0.8 * ageW) * gate;
  vec2 buv = vec2(xz.x, dom.w);
  float tn = (texture2D(uNoiseTex, buv * 0.07 + vec2(0.0, 0.03 * t)).b + 0.5 * texture2D(uNoiseTex, buv * 0.19 + vec2(0.02 * t, 0.05 * t) + 0.37).b) / 1.5;
  p.y += churn * (0.06 + 0.26 * dom.y) * (tn - 0.42) * 1.5;

  // swash film: how fast the foam is carried up / back down the beach (it rides with the
  // nearest front), plus a per-vertex copy of the front / lace amounts for the low tier
  float flowZ = 0.0;
  float frontV = 0.0;
  float laceV = 0.0;
  float bestL = 0.0;
  if (raw - b < 0.8 && xz.y < 40.0) {
    for (int i = 0; i < WATER_MAX_WAVES; i++) {
      if (uWaveC[i].z < 0.5) continue;
      vec3 f = waterFront(i, xz, t);
      if (f.y > 5.0) continue;
      float u = f.x;
      float life = (f.y > 0.0 ? 1.0 : exp(0.5 * f.y)) * f.z;
      frontV = max(frontV, smoothstep(-0.04, 0.06, u) * exp(-max(u, 0.0) / 0.55) * life);
      laceV = max(laceV, smoothstep(0.0, 0.5, u) * exp(-max(u, 0.0) / 7.0) * life);
      float wgt = exp(-abs(u) / 4.0) * life;
      if (wgt > bestL) {
        bestL = wgt;
        float u1 = waterFront(i, xz, t - 0.15).x;
        flowZ = -(u - u1) / 0.15 * 0.7 * min(1.0, wgt * 3.0);
      }
    }
  }
  // foam on the back of a bore is dragged shoreward behind it, slowing as it ages
  flowZ = clamp(flowZ, -4.0, 4.0) - 1.3 * (1.0 - noFoam) * (1.0 - ageW);
  vD = vec3(flowZ, frontV, laceV);

  vWorld = p;
  vRest = xz;
  vAmbUp = skyBase(vec3(0.0, 1.0, 0.0));
  vAmbShore = skyBase(normalize(vec3(-uSunDir.x, 0.14, -uSunDir.z)));
  vAmbSun = skyBase(normalize(vec3(uSunDir.x, 0.2, uSunDir.z)));
  vA = vec4(raw - b, 1.0 - noFoam, gate, gate * max(humps, 0.0));
  vB = vec4(lipU * gate, dom.y, dom.z, dom.w);
  vC = vec4(ageW, brk * gate, pileAmt * gate, domId);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`,dZ=`
uniform sampler2D uNoiseTex;
uniform sampler2D uFoamTex;
uniform float uDebug;
varying vec3 vWorld;
varying vec3 vN;
varying vec2 vRest;
varying vec4 vA;
varying vec4 vB;
varying vec4 vC;
varying vec3 vD;
varying vec3 vAmbUp;
varying vec3 vAmbShore;
varying vec3 vAmbSun;

// Distance (in noise units) to the nearest thread of a domain-warped, two-scale ridged
// noise: thresholding it at a small width gives thin, curvy, branching foam veins and at a
// large width fat merging ropes. No cells, no circles, no visible tile.
float oceanVein(vec2 uv) {
#ifdef OCEAN_LOW
  return abs(texture2D(uNoiseTex, uv).b - 0.5);
#else
  vec2 w = texture2D(uNoiseTex, uv * 0.31 + 0.13).ba - 0.5;
  float a = abs(texture2D(uNoiseTex, uv + w * 0.25).b - 0.5);
  float b = abs(texture2D(uNoiseTex, uv * 2.3 + w * 0.4 + 0.61).a - 0.5) * 1.5 + 0.012;
  return min(a, b);
#endif
}

void main() {
  float depth = vA.x;
  if (depth <= 0.0) discard;
  float t = uWaterTime;
  vec3 toCam = cameraPosition - vWorld;
  float dist = length(toCam);
  vec3 V = toCam / dist;
  vec3 N = normalize(vN);
  if (dot(N, V) < 0.0) N = normalize(N - 1.05 * dot(N, V) * V); // FD normals can tip past the silhouette

  float W = vA.y * smoothstep(0.8, 1.4, vB.z); // the pile only whitens once the glassy lip has come down
  float lipU = vB.x;
  float lipA = abs(lipU);
  float Hc = vB.y;
  float tauB = vB.z;
  float dC = vB.w; // distance from the dominant crest (< 0 shoreward: face and toe)
  float hump = vA.w;
  float rel = hump / max(Hc, 0.35); // 0 trough .. 1 crest
  float steep = clamp(1.0 - N.y, 0.0, 1.0);
  float far = smoothstep(40.0, 260.0, dist);
  float faceAmt = smoothstep(0.1, 0.45, steep) * smoothstep(0.3, 0.8, Hc) * (1.0 - far);

  // ── detail normals: wind ripples at three scales, calmer on the thin film ──
  vec4 n1 = texture2D(uNoiseTex, vRest * 0.043 + t * vec2(0.004, -0.013));
  vec4 n2 = texture2D(uNoiseTex, vRest * 0.151 + t * vec2(-0.012, -0.031) + 0.31);
  vec2 dn = (n1.rg - 0.5) * 0.9 + (n2.rg - 0.5) * 0.75;
#ifndef OCEAN_LOW
  vec4 n3 = texture2D(uNoiseTex, vRest * 0.57 + t * vec2(0.028, -0.07) + 0.57);
  dn += (n3.rg - 0.5) * 0.5;
  // wind patches: rougher and smoother areas of sea
  float macro = texture2D(uNoiseTex, vRest * 0.0047 + t * 0.0013).b;
  dn *= mix(0.55, 1.5, smoothstep(0.38, 0.62, macro));
  // on a steep face the ripples are drawn out up the face by the orbital flow
  vec4 f1 = texture2D(uNoiseTex, vec2(vRest.x * 0.83, vRest.y * 0.15 - t * 0.11));
  vec4 f2 = texture2D(uNoiseTex, vec2(vRest.x * 0.29, vRest.y * 0.06 - t * 0.06) + 0.43);
  dn += faceAmt * ((f1.rg - 0.5) * vec2(2.2, 0.5) + (f2.rg - 0.5) * vec2(1.6, 0.4));
  // open sea: swell lines the mesh is too coarse to carry
  float sl = sin(vRest.y * 0.23 + vRest.x * 0.027 + t * 0.9 + 5.0 * n1.b) + 0.6 * sin(vRest.y * 0.61 - vRest.x * 0.05 + t * 1.4 + 7.0 * n1.a);
  dn.y += 0.3 * sl * far;
#else
  vec4 n3 = n2;
#endif
  float calm = mix(0.3, 1.0, smoothstep(0.03, 0.7, depth));
  dn *= 0.2 * calm;
  vec3 pert = vec3(dn.x, 0.0, dn.y);
  pert -= N * dot(pert, N);
  vec3 Nd = normalize(N + pert);

  // ── reflection: sky gradient + clouds smeared vertically like real water ──
  float nv = max(dot(Nd, V), 0.0);
  float fres = 0.025 + 0.975 * pow(1.0 - nv, 4.5);
  // distant water is a field of unresolved facets: it never becomes a perfect mirror
  fres = mix(fres, min(fres, 0.42 + 0.26 * n1.b), far);
  vec3 R = reflect(-V, Nd);
  R.y = abs(R.y) + 0.02 + 0.1 * far;
  R = normalize(R);
  vec3 Rs = normalize(mix(reflect(-V, N), R, 0.45) + vec3(0.0, 0.02, 0.0));
  Rs.y = abs(Rs.y);
#ifdef OCEAN_LOW
  vec4 cl = skyClouds(normalize(Rs + vec3(0.0, 0.1, 0.0))) * 0.8;
#else
  vec4 cl = (skyClouds(Rs) + skyClouds(normalize(Rs + vec3(0.03, 0.07, 0.0))) + skyClouds(normalize(Rs + vec3(-0.04, 0.16, 0.02))) + skyClouds(normalize(Rs + vec3(0.02, 0.3, -0.03)))) * 0.2;
#endif
  vec3 refl = skyBase(R) * (1.0 - cl.a) + cl.rgb;
  vec3 Hh = normalize(uSunDir + V);
  float nh = max(dot(Nd, Hh), 0.0);
  float glint = pow(nh, 700.0) * 2.2 + pow(nh, 120.0) * 0.16;
  float sparkle = smoothstep(0.55, 0.9, n3.b * 0.6 + n2.a * 0.5);
  vec3 spec = uSunColor * glint * (0.3 + 1.5 * sparkle) * (0.15 + 0.85 * fres);

  // ── body colour: sand through the film → grey-teal → dark slate, darker at grazing angles ──
  vec3 light = vAmbUp * 0.6 + uSunColor * 0.045;
  float k = 1.0 - exp(-depth * 0.8);
  vec3 body = mix(vec3(0.22, 0.45, 0.41), vec3(0.03, 0.135, 0.15), k) * light;
  body *= mix(0.72, 1.0, nv);
  float aBody = 1.0 - exp(-depth * 2.6);

  // ── subsurface glow: only where the water is thin and back-lit — the top third and the lip ──
  vec3 sunH = normalize(vec3(uSunDir.x, 0.0, uSunDir.z));
  float back = pow(clamp(dot(-V, sunH) * 0.5 + 0.5, 0.0, 1.0), 1.5);
  float under = smoothstep(0.15, -0.35, N.y); // the lip's underside / tube ceiling
  float thin = smoothstep(0.1, 1.0, rel);
  float sssAmt = thin * (0.3 + 0.7 * steep) * smoothstep(0.25, 0.9, Hc) * (0.4 + 0.6 * back);
  float lipEdge = smoothstep(0.35, 1.0, lipA);
  sssAmt = max(sssAmt, lipA * mix(1.0, 0.5, under) * (0.45 + 0.55 * back));
  vec3 sssCol = mix(vec3(0.17, 0.37, 0.31), vec3(0.46, 0.56, 0.24), lipEdge * step(0.0, lipU));
  vec3 sss = sssCol * uSunColor * 0.105 * sssAmt;
  body += sss;
  aBody = max(aBody, sssAmt);
  // the thrown sheet is thin glass: you see through it
  aBody = mix(aBody, 0.62, lipEdge * step(0.0, lipU));
  // the tube ceiling mirrors the dark water below it, not the sky
  refl = mix(refl, body * 0.8, under);

  vec3 col = mix(body, refl, fres) + spec * (1.0 - under);
  float alpha = fres + (1.0 - fres) * aBody;

  // ── foam ──
  float age = vC.x;
  float cover = W * (1.0 - 0.55 * age);
  // bubbles: on the thrown lip the rest-space sheet is hugely stretched → world-space uvs there
  float onLip = clamp(lipA * 3.0, 0.0, 1.0);
  vec2 fuv = vec2(vRest.x, mix(vRest.y, vWorld.z + 0.7 * vWorld.y, onLip));
  vec4 fa = texture2D(uFoamTex, fuv * 0.115 + vec2(0.0, -0.035 * t));
  vec4 fb = texture2D(uFoamTex, fuv * 0.37 + vec2(0.0, -0.08 * t) + 0.41);
  float bub = fa.r * 0.55 + fb.r * 0.45;

  // billows: the same travelling lumps the vertex shader displaces the pile with (bore frame),
  // handing over to lumps at rest on the water as the foam is left behind
  vec2 buv = vec2(vRest.x, dC);
  vec4 l1 = texture2D(uNoiseTex, buv * 0.07 + vec2(0.0, 0.03 * t));
  vec4 l2 = texture2D(uNoiseTex, buv * 0.19 + vec2(0.02 * t, 0.05 * t) + 0.37);
  vec4 l3 = texture2D(uNoiseTex, vRest * 0.45 + vec2(-0.03 * t, 0.02 * t) + 0.71);
  float lump = (l1.b + 0.55 * l2.b + 0.3 * l3.b) / 1.85;
  vec2 lslope = (l1.rg - 0.5) + 0.8 * (l2.rg - 0.5) + 0.6 * (l3.rg - 0.5);

  // whitewash: solid billows while fresh; torn by its own lumps into patches at the edges
  // and with age; what is left behind are thin veins stretched along the flow
  float thr = 1.0 - cover * 1.3;
  float solid = smoothstep(thr, thr + 0.22, lump * 0.6 + bub * 0.4 + 0.08);

  // foam marbling drawn up the face out of the trough: broad, soft, low contrast, stretched
  // along the flow; dense next to the breaking section, absent on clean face far from it
  float faceVein = 0.0;
#ifndef OCEAN_LOW
  float nearBreak = smoothstep(-3.2, -0.2, tauB) * (1.0 - smoothstep(0.2, 0.9, tauB));
  float fvAmt = smoothstep(0.5, 1.0, Hc) * nearBreak * smoothstep(-10.0, -3.0, dC) * (1.0 - smoothstep(-0.5, 0.4, dC)) * (1.0 - smoothstep(0.35, 0.9, rel)) * smoothstep(0.015, 0.14, rel) * (1.0 - far);
  if (fvAmt > 0.01) {
    vec2 muv = vec2(vRest.x * 0.13, vRest.y * 0.028 - t * 0.02);
    vec2 mw = texture2D(uNoiseTex, muv * 0.6 + 0.3).rg - 0.5;
    float m1 = texture2D(uNoiseTex, muv + mw * 0.12).b;
    float m2 = texture2D(uNoiseTex, muv * vec2(2.6, 2.1) + mw * 0.2 + 0.47).a;
    float mar = smoothstep(0.52 - 0.14 * fvAmt, 0.78, m1 * 0.6 + m2 * 0.4);
    faceVein = mar * (0.1 + 0.22 * fvAmt) * smoothstep(0.0, 0.25, fvAmt);
  }
#endif

  // the lip: glass while it throws, streaking white as it falls, ragged feathered edge
  float lipS = step(0.0, lipU);
  float ln = texture2D(uNoiseTex, vec2(vRest.x * 0.55, lipA * 0.07 + vRest.x * 0.03)).b * 0.75 + fa.a * 0.25;
  float fall = smoothstep(0.15, 1.15, tauB);
  float lcov = smoothstep(0.45, 1.0, lipA) * (0.05 + 1.15 * fall) * lipS;
  float lipWhite = smoothstep(0.75 - 1.25 * lcov, 1.55 - 1.25 * lcov, ln + 0.2) * smoothstep(0.0, 0.25, lcov);
  lipWhite = max(lipWhite, max(smoothstep(0.95, 1.4, tauB) * smoothstep(0.05, 0.6, lipA), smoothstep(0.45, 1.0, W + 0.3 * (ln - 0.5)) * onLip));
  float edgeT = 0.998 - 0.04 * ln * smoothstep(-0.4, 0.3, tauB);
  float lipFeather = lipS * smoothstep(edgeT - 0.06, edgeT - 0.012, lipA) * (0.2 + 0.8 * fall);
  float lipFoam = max(lipWhite, lipFeather);
  float lipCut = lipS * smoothstep(edgeT - 0.012, edgeT, lipA);

  // swash: thick lumpy advancing front, thinning to fine stretched netting behind it
  float shallow = 1.0 - smoothstep(0.25, 0.6, depth);
#ifdef OCEAN_LOW
  float front = vD.y;
  float laceAmt = vD.z;
  float sv1 = oceanVein(vec2(vRest.x * 0.26, vRest.y * 0.1));
  float sv2 = sv1;
  float ph = 0.0;
#else
  float front = 0.0;
  float laceAmt = 0.0;
  if (depth < 0.6 && vWorld.z < 40.0) {
    float wob = (fa.b - 0.5) * 1.6 + (n2.b - 0.5) * 0.7;
    for (int i = 0; i < WATER_MAX_WAVES; i++) {
      if (uWaveC[i].z < 0.5) continue;
      vec3 f = waterFront(i, vRest, t);
      if (f.y > 5.0) continue;
      float u = f.x + wob;
      float life = (f.y > 0.0 ? 1.0 : exp(0.5 * f.y)) * f.z;
      front = max(front, smoothstep(-0.04, 0.06, u) * exp(-max(u, 0.0) / 0.55) * life);
      laceAmt = max(laceAmt, smoothstep(0.0, 0.5, u) * exp(-max(u, 0.0) / 7.0) * life);
    }
  }
  // the foam rides the flow: two copies of the pattern, each carried along for a few
  // seconds then faded out while the other takes over (no unbounded stretching)
  float p1 = fract(t / 2.6);
  float p2 = fract(t / 2.6 + 0.5);
  float ph = abs(2.0 * p1 - 1.0);
  float sv1 = 1.0;
  float sv2 = 1.0;
  if (laceAmt > 0.03 || cover > 0.03) {
    sv1 = oceanVein(vec2(vRest.x * 0.26, (vRest.y - vD.x * (p1 - 0.5) * 2.6) * 0.1));
    sv2 = oceanVein(vec2(vRest.x * 0.26 + 0.37, (vRest.y - vD.x * (p2 - 0.5) * 2.6) * 0.1 + 0.61));
  }
#endif
  float swid = 0.2 * laceAmt * laceAmt * (0.25 + 1.5 * smoothstep(0.3, 0.7, n2.b));
  float laceMask = mix(1.0 - smoothstep(swid * 0.45, swid + 0.0005, sv1), 1.0 - smoothstep(swid * 0.45, swid + 0.0005, sv2), ph);
  laceMask *= smoothstep(0.006, 0.02, swid) * mix(0.5, 1.0, smoothstep(0.015, 0.07, swid)) * shallow;
  float frontMask = front * smoothstep(0.2, 0.55, bub + 0.35) * shallow;
  // the same carried veins are what an old bore leaves on its back
  float wwid = 0.14 * cover * cover + 0.012;
  float webs = mix(1.0 - smoothstep(wwid * 0.45, wwid, sv1), 1.0 - smoothstep(wwid * 0.45, wwid, sv2), ph) * smoothstep(0.03, 0.25, cover);
  float white = max(solid, webs) * smoothstep(0.02, 0.1, W) * (1.0 - onLip);
  lipFoam = max(lipFoam, 0.0);

  float foam = clamp(max(max(white, lipFoam), max(max(laceMask, frontMask), faceVein)), 0.0, 1.0);

  // foam shading: billows lit by the low sun — warm bright tops, blue-grey shade in the folds
  float thick = smoothstep(0.35, 0.95, cover) * solid;
  vec3 Nf = normalize(N + vec3(-lslope.x, 0.0, -lslope.y) * (0.35 + 2.6 * thick) + vec3(fa.r - 0.5, 0.0, fb.r - 0.5) * 0.45);
  float lit = clamp(dot(Nf, uSunDir) * 1.5 + 0.3, 0.0, 1.0);
  float fold = mix(1.0, smoothstep(0.3, 0.68, lump), thick); // 0 deep in a fold .. 1 on a billow top
  float pores = mix(0.8, 1.0, smoothstep(0.25, 0.7, bub));
  vec3 shade = vAmbShore * vec3(0.8, 0.9, 1.0) * 0.7;
  vec3 open = mix(vAmbShore, vAmbUp, 0.5) * 0.92 + vAmbSun * 0.2;
  vec3 foamLight = mix(shade, open, fold * (0.45 + 0.55 * clamp(Nf.y, 0.0, 1.0))) + uSunColor * 0.2 * lit * (0.3 + 0.7 * fold);
  vec3 foamCol = vec3(0.9, 0.93, 0.94) * foamLight * pores;
  // the thrown sheet is thin: sunlight comes through it
  foamCol += vec3(0.75, 0.95, 0.8) * uSunColor * 0.07 * back * smoothstep(0.05, 0.5, lipA);

  col = mix(col, foamCol, foam);
  alpha = mix(alpha, 1.0, foam);
  alpha *= 1.0 - lipCut;

  col = skyFog(col, vWorld, cameraPosition);
  if (uDebug > 0.5) {
    if (uDebug < 1.5) col = N * 0.5 + 0.5;
    else if (uDebug < 2.5) col = vec3(max(lipU, 0.0), W, max(-lipU, 0.0));
    else if (uDebug < 3.5) col = vec3(fres, under, alpha);
    else if (uDebug < 4.5) col = vec3(white, foam, cover);
    else if (uDebug < 5.5) col = vec3(clamp(depth, 0.0, 1.0), W, age);
    else if (uDebug < 6.5) col = vec3(lump, sv1 * 4.0, vD.x * 0.25 + 0.5);
    else col = vec3(fract(vRest.y), fract(vRest.x), sssAmt);
    alpha = 1.0;
  }
  // soft waterline: fade out over the last centimetre so the sand edge never z-fights
  alpha *= smoothstep(0.0, 0.012, depth);
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(col, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function RK(){let D=null,$=null,Y=null,X=null,N=null,K=new n,M=new m5,J=new A7,L=[0,1,2,3,5],Q=(Z,W,F)=>{if(!Y)return;J.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),M.setFromProjectionMatrix(J);let B=Y.uniforms.uCullPlanes.value;for(let O=0;O<L.length;O++){let U=M.planes[L[O]];B[O*4]=U.normal.x,B[O*4+1]=U.normal.y,B[O*4+2]=U.normal.z,B[O*4+3]=U.constant}};function H(Z){if(!D||!Y)return;if($)D.scene.remove($),$.geometry.dispose();$=new a7(pZ(Z.waterGrid),Y),$.frustumCulled=!1,$.renderOrder=1,$.onBeforeRender=Q,D.scene.add($)}return{name:"water",init(Z){D=Z;let W=_X(Z.seed);if(Y=new E3({side:A3,transparent:!0,depthWrite:!0,defines:Z.quality.tier==="low"?{OCEAN_LOW:""}:{},uniforms:{...Z.water.shader.uniforms,...Z.sky.uniforms,uNoiseTex:{value:W.noise},uFoamTex:{value:W.foam},uWavePeel:{value:Array(J5*2).fill(1e5)},uCullPlanes:{value:Array(20).fill(0)},uCullOn:{value:typeof location<"u"&&/[?&]wcull=0/.test(location.search)?0:1},uDebug:{value:typeof location<"u"?Number(new URLSearchParams(location.search).get("odbg")??0)||0:0}},vertexShader:`${Z.water.shader.glsl}
${Z.sky.glsl}
${lZ}`,fragmentShader:`${Z.water.shader.glsl}
${Z.sky.glsl}
${dZ}`}),H(Z.quality),typeof location<"u"){let F=new URLSearchParams(location.search).get("ocam"),B=F?F.split(",").map(Number):[];if(B.length===6&&B.every(Number.isFinite)){X=B;let{scene:O,camera:U}=Z;N=O.onBeforeRender,O.onBeforeRender=(...E)=>{N?.apply(O,E),U.position.set(B[0],B[1],B[2]),U.lookAt(K.set(B[3],B[4],B[5])),U.updateMatrixWorld(!0)}}}},update(Z,W){if(!$||!D||!Y)return;let F=Y.uniforms.uWavePeel.value,B=D.water.sets.setWaves?.(W.time)??[];for(let U=0;U<J5;U++){let E=B[U],R=1e5,q=1e5;if(E){let C=Y5*(E.tApex-W.time)+Y5*0.45,I=(E.breakZ-(E.apexZ+C*C))/E.peelSlope;if(C>0&&I>0&&E.apexZ+C*C>E.breakZMin+1){let _=Math.sqrt((I+6)*(I+6)-36);R=E.peakX-_,q=E.peakX+_}}F[U*2]=R,F[U*2+1]=q}let O=X?X[0]:D.camera.position.x;$.position.x=Math.round(O/0.5)*0.5,$.updateMatrixWorld()},onQualityChange(Z){if(Y)Y.defines=Z.tier==="low"?{OCEAN_LOW:""}:{},Y.needsUpdate=!0;H(Z)},dispose(){if($&&D)D.scene.remove($),$.geometry.dispose();Y?.dispose(),$=null,Y=null}}}var PX=9.81,v5=16,AX={x:0.5,y:0,z:1.6},r5=1.32,VX=0.25,c2=0,qK=1,d4=2,IX=3,_K=4,cZ=5,q2=192,kX=q2*4,PK=q2*2;function nZ(){let D=new Uint8Array(kX*PK*4),$=Q3(90210),Y=(Q,H,Z)=>{let W=Math.imul(Q|0,374761393)+Math.imul(H|0,668265263)+Math.imul(Z|0,1274126177)|0;return W=Math.imul(W^W>>>13,1103515245),((W^W>>>16)>>>0)/4294967296},X=(Q,H,Z)=>{let W=Math.floor(Q),F=Math.floor(H),B=Q-W,O=H-F,U=B*B*(3-2*B),E=O*O*(3-2*O),R=Y(W,F,Z),q=Y(W+1,F,Z),C=Y(W,F+1,Z),I=Y(W+1,F+1,Z);return R+(q-R)*U+(C-R)*E+(R-q-C+I)*U*E},N=(Q,H,Z,W=4)=>{let F=0,B=0.5,O=0;for(let U=0;U<W;U++)F+=B*X(Q,H,Z+U*17),O+=B,Q*=2.03,H*=2.03,B*=0.5;return F/O},K=p6,M=[],J=[];for(let Q=0;Q<2;Q++){let H=[],Z=16;for(let F=0;F<16;F++){let B=$()*Math.PI*2,O=Math.sqrt($())*0.68;H.push({x:Math.cos(B)*O,y:Math.sin(B)*O,r:0.035+$()*$()*0.085})}M.push(H);let W=[];for(let F=0;F<6;F++){let B=$()*Math.PI*2,O=$()*0.42;W.push({x:Math.cos(B)*O,y:Math.sin(B)*O,r:0.22+$()*0.22})}J.push(W)}for(let Q=0;Q<2;Q++)for(let H=0;H<4;H++){let Z=100+H*31+Q*57;for(let W=0;W<q2;W++)for(let F=0;F<q2;F++){let B=(F+0.5)/q2*2-1,O=(W+0.5)/q2*2-1,U=Math.hypot(B,O),E=K(0.97,0.8,Math.max(Math.abs(B),Math.abs(O)))*K(1.12,0.92,U),R=0,q=0,C=0.5;if(H===0&&Q===0)R=K(0.92,0.35,U),R=R*R*(3-2*R)*0.75+0.25*Math.exp(-U*U*6),R*=K(1,0.85,U),q=Math.exp(-((B+0.22)*(B+0.22)+(O-0.25)*(O-0.25))*28),C=0.55+0.45*K(0.9,0,U);else if(H===0){for(let _ of M[1]){let G=Math.hypot(B-_.x,O-_.y)/_.r;R=Math.max(R,K(1,0.6,G)),q=Math.max(q,Math.exp(-G*G*5)*(_.r<0.12?1:0.5))}C=0.7}else if(H===1){let _=0;for(let S of J[Q]){let z=Math.hypot(B-S.x,O-S.y)/S.r;_+=Math.exp(-z*z*1.1)}let G=N(B*3.2+9,O*3.2+4,Z),P=N(B*9+2,O*9+7,Z+5,3);_=_*0.55+(G-0.5)*0.9,R=K(0.3,0.42,_)*(0.72+0.28*K(0.3,0.6,P)),R*=1-K(0.62,0.42,_)*K(0.5,0.36,P)*0.9,q=K(0.68,0.85,P)*K(0.4,0.7,_),C=0.35+0.65*K(0.25,0.75,P*0.6+_*0.4)}else if(H===2){let _=(N(O*1.4+3,1.5,Z,2)-0.5)*0.5,G=B+_,P=N(G*3.1+11,O*1.25+5,Z,4),S=N(G*9+3,O*3.6+1,Z+9,3),z=0.8-0.28*O*O-0.12*O,A=Math.hypot(G/Math.max(z,0.05),O/0.92)+(S-0.5)*0.9+(P-0.5)*0.5,w=K(0.95,0.6,A)*K(0.98,0.8,U),V=0.47+0.12*O;R=K(V-0.03,V+0.035,P*0.72+S*0.28)*w;let T=K(0.6,0.78,N(G*13+7,O*13+2,Z+21,2))*K(0.42,0.56,P)*w;R=Math.max(R,T*0.9),q=T,C=0.4+0.6*K(0.4,0.75,S)}else{let _=N(B*2.2+5,O*2.2+8,Z,4),G=N(B*5.5+1,O*5.5+3,Z+3,3);R=Math.exp(-U*U*2.6)*I6(0.25+1.5*(_-0.3)+0.5*(G-0.5),0,1)*K(1,0.62,U),q=0,C=0.45+0.55*G}R*=E;let I=((Q*q2+W)*kX+H*q2+F)*4;D[I]=Math.round(I6(R,0,1)*255),D[I+1]=Math.round(I6(q*R,0,1)*255),D[I+2]=Math.round(I6(C,0,1)*255),D[I+3]=255}}let L=new M5(D,kX,PK,R3,C3);return L.magFilter=L3,L.minFilter=n3,L.generateMipmaps=!0,L.needsUpdate=!0,L}var iZ=`
attribute vec3 aPos;
attribute vec3 aVel;
attribute vec4 aTime;  // spawn time, life, size (m), seed 0..1 (variant = seed >= 0.5)
attribute vec4 aKind;  // kind, drag (1/s), gravity scale, opacity
uniform float uNow;
uniform vec3 uWind;
uniform float uPixel;  // world size of one pixel at unit distance
varying vec2 vUv;
varying vec4 vColor;
varying vec3 vFx;      // additive fraction, glint gain, detail contrast

float pHash(float n) { return fract(sin(n * 91.3458) * 47453.5453); }

void main() {
  float age = uNow - aTime.x;
  float life = aTime.y;
  gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  vUv = vec2(0.0);
  vColor = vec4(0.0);
  vFx = vec3(0.0);
  if (age >= 0.0 && age < life) {
    int kind = int(aKind.x + 0.5);
    float seed = aTime.w;
    float k = max(aKind.y, 0.05);
    float n = age / life;
    bool soft = kind == 3 || kind == 5;
    bool sand = kind >= 4;

    vec3 vT = uWind * (soft ? 1.0 : 0.6) + vec3(0.0, -9.81 * aKind.z / k, 0.0);
    float e = exp(-k * age);
    vec3 p = aPos + vT * age + (aVel - vT) * (1.0 - e) / k;
    vec3 vel = vT + (aVel - vT) * e;

    float size = aTime.z;
    float grow = kind == 0 || kind == 4 ? 0.15 : kind == 1 ? 0.8 : kind == 2 ? 0.9 : 2.4;
    size *= 1.0 + grow * (soft ? sqrt(n) : n);

    // surface: die below it, fade softly into it
    float h = waterHeight(p.xz, uWaterTime);
    float above = p.y - h;
    float surf = soft ? smoothstep(-0.25 * size, 0.55 * size, above) : smoothstep(-0.04, 0.02 + 0.25 * size, above);

    float fin = soft ? 0.18 : kind == 0 || kind == 4 ? 0.02 : 0.06;
    float fout = soft ? 0.25 : kind == 2 ? 0.35 : 0.55;
    float alpha = aKind.w * smoothstep(0.0, fin, n) * (1.0 - smoothstep(fout, 1.0, n)) * surf;

    if (alpha > 0.003) {
      vec4 mv = viewMatrix * vec4(p, 1.0);
      vec3 vv = mat3(viewMatrix) * vel;
      float sp = length(vv.xy);
      float dist = max(-mv.z, 0.1);
      alpha *= smoothstep(0.5, 1.6 + size * 8.0, dist) * (1.0 - smoothstep(0.1, 0.28, size / dist));

      // never thinner than ~1.2 px: widen and dim instead of flickering
      float minSize = dist * uPixel * 1.2;
      if (size < minSize) {
        alpha *= max(size / minSize, 0.25);
        size = minSize;
      }

      vec2 dir;
      float halfLen = size;
      float halfWid = size;
      if (soft || kind == 1) {
        float ang = seed * 43.0 + age * (seed - 0.5) * (soft ? 0.9 : 2.5);
        dir = vec2(sin(ang), cos(ang));
        if (kind == 1) halfLen += min(sp * 0.012, size * 0.8);
      } else {
        dir = sp > 0.02 ? vv.xy / sp : vec2(0.0, 1.0);
        if (kind == 2) {
          halfLen = size * 1.2 + min(sp * 0.02, size * 0.9);
          halfWid = size * 0.72;
        } else {
          float st = min(sp * (seed >= 0.5 ? 0.012 : 0.022), size * 7.0);
          halfLen = size + st;
          alpha *= mix(1.0, 0.72, clamp(st / (size * 4.0), 0.0, 1.0));
        }
      }
      vec2 perp = vec2(dir.y, -dir.x);
      mv.xy += dir * position.y * halfLen + perp * position.x * halfWid;
      gl_Position = projectionMatrix * mv;

      // atlas cell
      float col = kind == 4 ? 0.0 : kind == 5 ? 3.0 : float(kind);
      float row = seed >= 0.5 ? 1.0 : 0.0;
      vec2 q = position.xy * 0.5 + 0.5;
      if (kind != 2 && pHash(seed * 7.7) > 0.5) q.x = 1.0 - q.x;
      vUv = (vec2(col, row) + q) * vec2(0.25, 0.5);

      // lighting: cool sky ambient, warm back-lit sun toward the sun
      vec3 V = normalize(p - cameraPosition);
      float fwd = max(dot(V, uSunDir), 0.0);
      float back = fwd * fwd * fwd;
      vec3 amb = skyColor(normalize(vec3(-V.x * 0.5, 0.55, -V.z * 0.5)));
      vec3 sun = uSunColor * (0.035 + 0.06 * back + 0.08 * pow(fwd, 24.0));
      vec3 lit;
      float add;
      float glint = 0.0;
      if (sand) {
        vec3 albedo = kind == 4 ? vec3(0.62, 0.47, 0.30) : vec3(0.80, 0.66, 0.48);
        lit = albedo * (amb * 0.8 + uSunColor * (0.08 + (kind == 5 ? 0.22 : 0.12) * back));
        add = 0.0;
      } else {
        float thick = kind == 1 ? 1.0 : kind == 2 ? 0.9 : kind == 0 ? 0.85 : 0.7;
        lit = amb * 0.80 * thick + sun * (kind == 3 ? 1.25 : 1.0);
        add = kind == 0 ? 0.55 : kind == 3 ? 0.35 : 0.2;
        float tw = pHash(seed * 13.1 + floor(uNow * 16.0 + seed * 9.0) * 0.37);
        glint = (0.25 + 2.2 * pow(tw, 6.0)) * (0.2 + 0.8 * back) * (kind == 3 ? 0.0 : 1.0);
      }
      lit = skyFog(lit, p, cameraPosition);
      vColor = vec4(lit, alpha);
      vFx = vec3(add, glint, soft || (kind == 0 && seed < 0.5) ? 0.25 : 0.45);
    }
  }
}
`,oZ=`
uniform sampler2D uAtlas;
uniform vec3 uGlintColor;
varying vec2 vUv;
varying vec4 vColor;
varying vec3 vFx;
void main() {
  vec4 t = texture2D(uAtlas, vUv);
  float cov = t.r;
  if (vFx.z > 0.4) {
    // magnified water sprites stay crisp: threshold the soft coverage by its screen-space gradient
    float w = clamp(fwidth(cov) * 1.8, 0.09, 0.5);
    cov = smoothstep(0.42 - w, 0.42 + w, cov) * smoothstep(0.0, 0.2, cov);
  }
  float a = cov * vColor.a;
  if (a < 0.004) discard;
  vec3 c = vColor.rgb * (1.0 - vFx.z + vFx.z * 1.6 * t.b) + uGlintColor * (t.g * vFx.y);
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor = vec4(gl_FragColor.rgb * a, a * (1.0 - vFx.x));
}
`,sZ=`
attribute vec4 aLine; // angle, seed, length, width (half-height units)
uniform vec2 uCenter;
uniform float uAspect;
uniform float uTime;
uniform float uIntensity;
varying vec3 vL; // across −1..1, along 0..1, alpha
void main() {
  float seed = aLine.y;
  float show = smoothstep(seed * 0.9, seed * 0.9 + 0.12, uIntensity);
  float p = fract(seed * 7.13 + uTime * (1.1 + 1.3 * fract(seed * 3.71)));
  float r0 = mix(0.5, 1.55, p * p);
  float len = aLine.z * (0.45 + 1.5 * p);
  float rr = r0 + position.y * len;
  float w = aLine.w * (0.5 + 1.2 * p);
  vec2 dir = vec2(cos(aLine.x), sin(aLine.x));
  vec2 perp = vec2(dir.y, -dir.x);
  vec2 q = dir * rr + perp * (position.x * w);
  float alpha = show * uIntensity * smoothstep(0.0, 0.12, p) * (1.0 - smoothstep(0.75, 1.0, p)) * (0.4 + 0.6 * fract(seed * 5.31));
  // keep the middle of the frame (the rider) clear
  alpha *= smoothstep(0.42, 0.75, rr);
  vL = vec3(position.x, position.y, alpha);
  gl_Position = alpha > 0.002 ? vec4(uCenter + q * vec2(1.0 / uAspect, 1.0), 0.0, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}
`,aZ=`
varying vec3 vL;
void main() {
  float across = 1.0 - abs(vL.x);
  // comet: needle-thin inner tail widening to a soft head
  float shape = smoothstep(0.0, 0.5, across - (1.0 - vL.y) * 0.7) * smoothstep(0.0, 0.25, vL.y) * (1.0 - smoothstep(0.9, 1.0, vL.y));
  float a = vL.z * shape;
  if (a < 0.003) discard;
  gl_FragColor = vec4(vec3(1.15, 1.12, 1.05), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor = vec4(gl_FragColor.rgb * a, a * 0.35);
}
`;function AK(){let D=null,$=null,Y=null,X=null,N=null,K=null,M=null,J=new Float32Array(0),L=0,Q=0,H=-1,Z=0,W=Q3(1),F=0,B=!0,O=1,U=1,E=0,R=0,q={rail:0,nose:0,tail:0,lip:0,drip:0,curtain:0,sandKick:0,heroWash:0,heroLip:0},C=0,I=0,_=!1,G=[],P=[0,0,0,0,0,0,0,0],S={height:0,normal:{x:0,y:1,z:0},velocity:{x:0,y:0,z:0},foam:0,breaking:0,depth:0,wetness:0,seabed:0},z={waveId:-1,strength:0,whitewash:0,pos:{x:0,y:0,z:0},vel:{x:0,y:0,z:0},crestZ:0,height:0,speed:0,sinceBreak:-1000},A=new n,w=new f7(0,0.12),V=(s,M6)=>s+(M6-s)*W(),T=(s,M6)=>{q[s]+=M6;let x=Math.floor(q[s]);return q[s]-=x,x},y=(s)=>{let M6=s*O,x=Math.floor(M6);return x+(W()<M6-x?1:0)};function k(s,M6,x,Q6,B6,f6,$6,P6,U6,u6,a6,u,j,o){if(L===0)return;let H6=Q;Q=(Q+1)%L;let L6=H6*v5;if(J[L6]=x,J[L6+1]=Q6,J[L6+2]=B6,J[L6+3]=f6,J[L6+4]=$6,J[L6+5]=P6,J[L6+6]=U6,J[L6+7]=u6,J[L6+8]=a6*U,J[L6+9]=(M6+W()*0.998)*0.5,J[L6+10]=s,J[L6+11]=j,J[L6+12]=o,J[L6+13]=u,H<0)H=H6;Z++}let v=(s,M6,x,Q6,B6,f6,$6,P6=1)=>k(c2,0,s,M6,x,Q6,B6,f6,$6,V(0.55,1.15),V(0.008,0.02)*P6,V(0.8,1),V(0.25,0.7),1),l=(s,M6,x,Q6,B6,f6,$6,P6=1)=>k(c2,1,s,M6,x,Q6,B6,f6,$6,V(0.5,1),V(0.07,0.15)*P6,V(0.75,1),V(0.5,1.1),1),b=(s,M6,x,Q6,B6,f6,$6,P6=1)=>k(qK,W()<0.5?0:1,s,M6,x,Q6,B6,f6,$6,V(0.3,0.55),V(0.05,0.1)*P6,V(0.6,0.85),V(0.9,1.8),1),p=(s,M6,x,Q6,B6,f6,$6,P6=1)=>k(d4,W()<0.5?0:1,s,M6,x,Q6,B6,f6,$6,V(0.4,0.75),V(0.09,0.2)*P6,V(0.7,0.95),V(0.6,1.3),1),d=(s,M6,x,Q6,B6,f6,$6,P6=1,U6=1)=>k(IX,W()<0.5?0:1,s,M6,x,Q6,B6,f6,$6,V(0.9,1.9),V(0.22,0.5)*P6,V(0.16,0.3)*U6,V(1.6,2.8),V(0.03,0.12));function g(s,M6,x,Q6,B6,f6){let $6=I6(x,0.05,1.5),P6=y(f6*$6);for(let U6=0;U6<P6;U6++){let u6=W()*Math.PI*2,a6=Math.sqrt(W())*Q6,u=V(0.4,1.25),j=M6.x*V(0.5,1.1)+Math.cos(u6)*a6,o=M6.z*V(0.5,1.1)+Math.sin(u6)*a6,H6=Math.max(M6.y,0.6)*u+W()*Q6*0.5,L6=s.x+Math.cos(u6)*W()*0.22,k6=s.z+Math.sin(u6)*W()*0.22,T6=s.y+0.03+W()*0.06,G6=W();if(G6<0.46)v(L6,T6,k6,j*1.15,H6*1.2,o*1.15,B6);else if(G6<0.68)l(L6,T6,k6,j,H6,o,B6,0.8+0.5*$6);else if(G6<0.86)p(L6,T6,k6,j*0.9,H6*0.9,o*0.9,B6,0.7+0.6*$6);else if(G6<0.95)b(L6,T6,k6,j*0.6,H6*0.6,o*0.6,B6,0.7+0.6*$6);else d(L6,T6+0.1,k6,j*0.3,H6*0.35,o*0.3,B6,0.7+0.8*$6)}}function m(s,M6,x,Q6){let B6=I6(x,0.1,1.2),f6=y(220*B6);for(let $6=0;$6<f6;$6++){let P6=W()*Math.PI*2,U6=Math.cos(P6),u6=Math.sin(P6),a6=V(1.6,5.2)*(0.5+0.7*B6),u=V(1,4.4)*(0.5+0.7*B6),j=V(0.25,0.6),o=s.x+U6*j,H6=s.z+u6*j*1.6,L6=s.y+0.03,k6=U6*a6+M6.x*0.5,T6=u6*a6+M6.z*0.5,G6=W();if(G6<0.42)v(o,L6,H6,k6*1.2,u*1.25,T6*1.2,Q6,1.1);else if(G6<0.72)l(o,L6,H6,k6,u,T6,Q6,1.2);else if(G6<0.86)p(o,L6,H6,k6,u*0.9,T6,Q6,0.8+0.3*B6);else if(G6<0.95)b(o,L6,H6,k6*0.6,u*0.6,T6*0.6,Q6,1.2);else d(o,L6+0.15,H6,k6*0.35,u*0.3,T6*0.35,Q6,1.2+B6)}}function a(s,M6,x){let Q6=y(420);for(let B6=0;B6<Q6;B6++){let f6=W()*Math.PI*2,$6=V(0.25,1.45),P6=V(2,7.5),U6=Math.cos($6)*P6,u6=Math.sin($6)*P6,a6=Math.cos(f6)*U6+M6.x*0.6,u=Math.sin(f6)*U6+M6.z*0.6,j=s.x+Math.cos(f6)*W()*0.4,o=s.z+Math.sin(f6)*W()*0.4,H6=s.y+0.05+W()*0.2,L6=W();if(L6<0.4)v(j,H6,o,a6*1.15,u6*1.15,u*1.15,x,1.2);else if(L6<0.6)l(j,H6,o,a6,u6,u,x,1.4);else if(L6<0.82)p(j,H6,o,a6,u6,u,x,1.5);else if(L6<0.93)b(j,H6,o,a6*0.6,u6*0.7,u*0.6,x,1.5);else d(j,H6+0.2,o,a6*0.3,u6*0.3,u*0.3,x,2.2,1.2)}}function c(s,M6,x,Q6){let B6=I6(x,0.1,1.5),f6=y(26*B6);for(let P6=0;P6<f6;P6++){let U6=W()*Math.PI*2,u6=V(0.2,1.3),a6=Math.cos(U6)*u6+M6.x,u=Math.sin(U6)*u6+M6.z,j=V(0.6,2.4)*(0.6+0.4*B6)+M6.y;k(_K,1,s.x+Math.cos(U6)*0.06,s.y+0.03,s.z+Math.sin(U6)*0.06,a6,j,u,Q6,V(0.35,0.7),V(0.07,0.15),V(0.8,1),V(0.8,1.6),1)}let $6=y(9*B6);for(let P6=0;P6<$6;P6++)k(cZ,W()<0.5?0:1,s.x+V(-0.1,0.1),s.y+0.08,s.z+V(-0.1,0.1),M6.x*0.4+V(-0.3,0.3),V(0.2,0.7),M6.z*0.4+V(-0.3,0.3),Q6,V(0.7,1.3),V(0.24,0.44),V(0.26,0.42),2.5,0.05)}function f(s,M6){if(!$)return;let x=M6.intensity??1,Q6=M6.count??24,B6=M6.vel??{x:0,y:1.5,z:0},f6=M6.spread??2;if(s==="sand")c(M6.pos,{x:B6.x,y:0,z:B6.z},x*(Q6/16),F);else if(s==="mist"){let $6=y(Q6*x*0.5);for(let P6=0;P6<$6;P6++)d(M6.pos.x+V(-0.3,0.3),M6.pos.y+V(0,0.3),M6.pos.z+V(-0.3,0.3),B6.x+V(-1,1)*f6*0.3,B6.y*V(0.3,1),B6.z+V(-1,1)*f6*0.3,F,1+x)}else if(s==="wake")g(M6.pos,{x:B6.x,y:Math.min(B6.y,1),z:B6.z},x,f6*0.5,F,Q6);else g(M6.pos,B6,x,f6,F,Q6)}function E6(s,M6,x,Q6,B6){let f6=D,$6=s.board,P6=x-M6;if($6.attach==="held"||P6<=0)return;let U6=$6.speed,u6=Math.sin($6.yaw),a6=Math.cos($6.yaw),u=u6,j=a6,o=a6,H6=-u6,L6=$6.pos.x,k6=$6.pos.y,T6=$6.pos.z;if(B6>0){if(L6-=$6.vel.x*B6,T6-=$6.vel.z*B6,!$6.airborne)k6+=f6.water.heightAt(L6,T6,Q6)-f6.water.heightAt($6.pos.x,$6.pos.z,Q6+B6)}if($6.airborne){let C7=$6.airTime-B6;if(C7>0&&C7<0.55){let K7=(1-C7/0.55)*I6(U6/8,0.3,1.2),G7=k6,q7=T("drip",260*K7*P6*O);for(let w7=0;w7<q7;w7++){let p7=W(),l7=M6+P6*p7,i6=V(-0.6,0.3),B7=L6+u*i6*r5*0.5+o*V(-0.22,0.22)-$6.vel.x*(x-l7),i7=T6+j*i6*r5*0.5+H6*V(-0.22,0.22)-$6.vel.z*(x-l7),x7=$6.vel.x*V(0.55,0.95)+V(-0.6,0.6),D3=$6.vel.z*V(0.55,0.95)+V(-0.6,0.6),Z3=$6.vel.y*V(0.2,0.8)+V(-0.5,0.6);if(W()<0.7)v(B7,G7-0.05,i7,x7,Z3,D3,l7);else l(B7,G7-0.05,i7,x7,Z3,D3,l7,0.8)}}return}if(U6<1.2)return;let G6=$6.depth,X6=$6.attach==="ridden",w6=p6(0,0.012,G6),r=0.6+0.4*p6(0.02,0.25,G6),F6=p6(1.5,9.5,U6)*(X6?1:0.5);if(w6<0.05){f6.water.sample(L6,T6,Q6,S);let C7=T("sandKick",70*F6*P6*O);for(let K7=0;K7<C7;K7++){let G7=W(),q7=M6+P6*G7,w7=W()<0.5?-1:1,p7=L6+o*w7*0.22+u*V(-0.5,0.4)-$6.vel.x*(x-q7),l7=T6+H6*w7*0.22+j*V(-0.5,0.4)-$6.vel.z*(x-q7),i6=V(0.3,1.4);k(_K,1,p7,k6+0.02,l7,o*w7*i6+$6.vel.x*0.25,V(0.4,1.6),H6*w7*i6+$6.vel.z*0.25,q7,V(0.3,0.6),V(0.03,0.07),V(0.6,0.9)*(1-S.wetness*0.5),1.2,1)}return}let Z6=I6($6.edge,-1,1),y6=Math.abs(Z6),m6=F6*w6*r;if(m6<=0.01)return;f6.water.sample(L6,T6,Q6,S);let _6=S.normal.x,x6=S.normal.y,n6=S.normal.z,c6=u*_6+j*n6,Y7=u-_6*c6,E7=-x6*c6,t=j-n6*c6,o6=Math.hypot(Y7,E7,t)||1;Y7/=o6,E7/=o6,t/=o6,c6=o*_6+H6*n6;let b6=o-_6*c6,j6=-x6*c6,d6=H6-n6*c6;o6=Math.hypot(b6,j6,d6)||1,b6/=o6,j6/=o6,d6/=o6;let r6=0.35+0.065*U6,M7=T("rail",900*m6*(1+1.2*y6)*P6*O);for(let C7=0;C7<M7;C7++){let K7=M6+P6*W(),G7=W()<0.5?-1:1;if(W()<y6*0.8)G7=Z6>0?-1:1;let q7=(Z6>0?-1:1)===G7,w7=q7?1+0.6*y6:1-0.45*y6,p7=b7(-0.3,0.4,W())*r5,l7=x-K7,i6=G7*(VX+W()*0.05),B7=L6+Y7*p7+b6*i6+_6*0.03-$6.vel.x*l7,i7=T6+t*p7+d6*i6+n6*0.03-$6.vel.z*l7,x7=k6+E7*p7+j6*i6+0.02+W()*0.03,D3=W(),Z3=V(0.28,0.5+0.4*D3)*(q7?1+0.35*y6:1),p3=(2+3.2*D3)*r6*w7*(0.6+0.4*r),h=p3*Math.cos(Z3),K6=p3*Math.sin(Z3)*(q7?1+0.35*y6:1),z6=U6*V(0.3,0.6),C6=Y7*z6+b6*G7*h+_6*K6,O6=E7*z6+j6*G7*h+x6*K6,D7=t*z6+d6*G7*h+n6*K6,W7=W(),$7=(0.75+0.04*U6)*(0.85+0.25*w7);if(D3>0.62&&W7<0.75)if(W7<0.5)v(B7,x7,i7,C6*1.1,O6*1.3,D7*1.1,K7);else l(B7,x7,i7,C6,O6*1.15,D7,K7,$7*0.8);else if(W7<0.3)l(B7,x7,i7,C6,O6,D7,K7,$7*0.8);else if(W7<0.86)p(B7,x7,i7,C6,O6,D7,K7,$7);else if(W7<0.95)b(B7,x7,i7,C6*0.8,O6*0.7,D7*0.8,K7,$7);else d(B7,x7+0.1,i7,C6*0.45,O6*0.4+0.3,D7*0.45,K7,0.7*$7,0.8)}let T7=T("nose",110*m6*p6(5,11,U6)*P6*O);for(let C7=0;C7<T7;C7++){let K7=M6+P6*W(),G7=x-K7,q7=V(-0.16,0.16),w7=L6+Y7*r5*0.46+b6*q7-$6.vel.x*G7,p7=T6+t*r5*0.46+d6*q7-$6.vel.z*G7,l7=k6+E7*r5*0.46+0.02,i6=U6*V(0.7,1.05),B7=q7*V(5,12),i7=V(0.5,1.8),x7=Y7*i6+b6*B7+_6*i7,D3=E7*i6+x6*i7,Z3=t*i6+d6*B7+n6*i7;if(W()<0.65)v(w7,l7,p7,x7,D3,Z3,K7,0.9);else l(w7,l7,p7,x7*0.9,D3*0.8,Z3*0.9,K7,0.6)}let I7=T("tail",(40+90*y6)*m6*P6*O);for(let C7=0;C7<I7;C7++){let K7=M6+P6*W(),G7=x-K7,q7=V(-0.2,0.2),w7=L6-Y7*r5*0.5+b6*q7-$6.vel.x*G7,p7=T6-t*r5*0.5+d6*q7-$6.vel.z*G7,l7=k6-E7*r5*0.5+0.03,i6=V(0.8,2.4)*r6*(1+0.6*y6),B7=U6*V(0.1,0.4);if(W()<0.4)d(w7,l7+0.1,p7,Y7*B7*0.5+V(-0.4,0.4),V(0.3,1),t*B7*0.5+V(-0.4,0.4),K7,0.7+0.03*U6,0.7);else l(w7,l7,p7,Y7*B7+_6*i6+V(-0.6,0.6),E7*B7+x6*i6,t*B7+n6*i6+V(-0.6,0.6),K7,0.8)}}function N6(s,M6){for(let x=G.length-1;x>=0;x--){let Q6=G[x],B6=Math.max(s,Q6.t0),f6=Math.min(M6,Q6.t0+Q6.dur);if(f6>B6){let $6=T("curtain",2300*Q6.strength*(f6-B6)*O),P6=Math.hypot(Q6.vx,Q6.vz)||1,U6=Q6.vx/P6,u6=Q6.vz/P6;for(let a6=0;a6<$6;a6++){let u=B6+(f6-B6)*W(),j=u-Q6.t0,o=1-j/Q6.dur,H6=V(-0.3,0.3),L6=Q6.px+Q6.vx*j-U6*0.5+-u6*H6,k6=Q6.pz+Q6.vz*j-u6*0.5+U6*H6,T6=Q6.py+Q6.vy*j-0.5*PX*j*j-0.08,G6=Q6.vy-PX*j,X6=V(0.4,1),w6=V(0.3,1.05),r=Q6.vx*X6+-u6*V(-1.1,1.1)+V(-0.4,0.4),F6=Q6.vz*X6+U6*V(-1.1,1.1)+V(-0.4,0.4),Z6=Math.max(G6,1.5)*w6+V(-0.3,1.2),y6=W();if(y6<0.5)k(c2,0,L6,T6,k6,r,Z6,F6,u,V(0.9,1.7),V(0.008,0.022),V(0.8,1),V(0.3,0.8),1);else if(y6<0.8)k(c2,1,L6,T6,k6,r,Z6,F6,u,V(0.8,1.5),V(0.08,0.17),V(0.7,0.95),V(0.6,1.2),1);else if(y6<0.93)k(d4,W()<0.5?0:1,L6,T6,k6,r,Z6*0.95,F6,u,V(0.6,1.1),V(0.1,0.2)*(0.6+0.6*o),V(0.6,0.9),V(0.7,1.3),1);else if(y6<0.97)b(L6,T6,k6,r*0.7,Z6*0.6,F6*0.7,u,1.3);else d(L6,T6,k6,r*0.4,Z6*0.35,F6*0.4,u,1.6,1.1)}}if(M6>Q6.t0+Q6.dur)G.splice(x,1)}}function W6(s,M6,x,Q6,B6,f6,$6=0){let P6=D.water,U6=P6.lipAt(s,M6,Q6,z);if(!U6)return;let u6=Math.hypot(U6.pos.x-B6,U6.pos.z-f6),a6=1+u6*0.03,u=I6(U6.height,0.15,2.5),j=U6.strength;if(j>0.04){let L6=1+Math.floor(W()*2.4*j+0.5);for(let k6=0;k6<L6;k6++){let T6=U6.pos.x+V(-0.6,0.6),G6=U6.pos.y+V(0,0.25)*u,X6=U6.pos.z+V(-0.3,0.3),w6=V(0.5,1.05),r=V(-0.9,0.9),F6=U6.vel.z*w6+V(-0.6,0.6),Z6=V(0.4,2.4)*(0.45+0.4*u)*(0.4+0.6*j),y6=W();if(y6<0.34+0.14*$6)k(IX,W()<0.5?0:1,T6,G6+0.15,X6,r*0.5,Z6*0.5+0.4+0.5*$6,F6*0.4,x,V(1.2,2.4)*(1+0.25*$6),V(0.3,0.6)*u*a6*(1+1.5*$6),V(0.24,0.4)*j*(1+0.35*$6),V(1.4,2.4),V(0.02,0.1));else if(y6<(u6>22?0.85:0.6))k(c2,1,T6,G6,X6,r,Z6,F6,x,V(0.7,1.3),V(0.07,0.13)*a6,V(0.65,0.9),V(0.6,1.2),1);else if(y6<0.85)k(d4,W()<0.5?0:1,T6,G6,X6,r,Z6*0.8,F6,x,V(0.5,0.95),V(0.08,0.15)*(0.6+0.4*u)*a6,V(0.6,0.9),V(0.8,1.4),1);else k(c2,0,T6,G6,X6,r*1.3,Z6*1.25,F6,x,V(0.7,1.3),V(0.016,0.034)*a6,V(0.7,1),V(0.3,0.7),1)}}let o=1-0.7*p6(2,7,U6.sinceBreak),H6=U6.whitewash*o*p6(0.12,0.55,u);if(H6>0.05&&W()<H6+0.15){let L6=U6.crestZ-V(-0.3,1)*(0.5+u),k6=M6+V(-0.5,0.5),T6=P6.heightAt(k6,L6,Q6)+0.06,G6=-U6.speed*V(0.4,0.95),X6=W();if(X6<0.42)k(IX,W()<0.5?0:1,k6,T6+0.2*u,L6,V(-0.4,0.4),V(0.4,1.7)+0.4*$6,G6*0.45,x,V(1.4,2.8),V(0.32,0.62)*u*a6*(1+1.4*$6),V(0.22,0.38)*H6*(1+0.35*$6),V(1.5,2.5),V(0.01,0.06));else if(X6<(u6>22?0.9:0.75))k(c2,1,k6,T6,L6,V(-1,1),V(1.2,4)*(0.45+0.5*u),G6+V(-1,1),x,V(0.5,1),V(0.07,0.13)*a6,V(0.6,0.88),V(0.7,1.3),1);else if(X6<0.9)k(d4,W()<0.5?0:1,k6,T6,L6,V(-0.8,0.8),V(1.2,3.4)*(0.45+0.5*u),G6+V(-0.6,0.6),x,V(0.45,0.85),V(0.08,0.14)*(0.6+0.4*u)*a6,V(0.55,0.85),V(0.9,1.5),1);else k(qK,W()<0.5?0:1,k6,T6,L6,V(-0.8,0.8),V(0.8,2.6)*(0.5+0.5*u),G6+V(-0.6,0.6),x,V(0.4,0.8),V(0.09,0.17)*(0.6+0.4*u)*a6,V(0.5,0.8),V(1,1.8),1)}}function A6(s,M6,x){let Q6=D,B6=Q6.water;if(!B6.lipAt)return;let f6=M6-s,$6=Q6.camera;$6.getWorldDirection(A);let P6=$6.position.x,U6=$6.position.z,u6=Math.abs(A.z)<=0.25,a6=u6?0:I6(A.x/A.z,-2.5,2.5),u=B6.wavesAt?B6.wavesAt(P6,x):B6.waves(x);for(let j=0;j<u.length&&j<P.length;j++){let o=u[j],H6=o.crestZ-U6,L6=u6?Math.abs(H6)-30:H6*(A.z>=0?1:-1);if(L6<=-30||L6>=170)continue;let k6=o.breakXMin??-1e4,T6=o.breakXMax??1e4;if(k6>T6&&o.breaking<0.05)continue;let G6=Math.max(Math.abs(H6),4),X6=u6?55:Math.min(40+G6*0.7,100),w6=u6?P6+(A.x>=0?40:-40):P6+a6*H6,r=Math.max(k6,w6-X6),F6=Math.min(T6,w6+X6),Z6=1/(1+G6*0.012);if(F6>r){P[j]+=Math.min((F6-r)*5.5*Z6,360)*f6*O;let _6=Math.floor(P[j]);P[j]-=_6;while(_6-- >0)W6(o.id,V(r,F6),s+f6*W(),x,P6,U6)}for(let _6=0;_6<2;_6++){let x6=k6>T6?o.peakX??w6:_6===0?k6:T6;if(Math.abs(x6)>5000||x6<w6-X6-8||x6>w6+X6+8)continue;let n6=T("lip",110*Z6*f6*O);while(n6-- >0)W6(o.id,x6+V(-9,9),s+f6*W(),x,P6,U6);if(k6>T6)break}let y6=C,m6=I;if(Math.abs(o.crestZ-m6)<34&&_){let _6=Math.max(k6,y6-18),x6=Math.min(T6,y6+18);if(x6>_6){let n6=T("heroWash",(x6-_6)*13*f6*O);while(n6-- >0)W6(o.id,V(_6,x6),s+f6*W(),x,P6,U6,1)}for(let n6=0;n6<2;n6++){let c6=k6>T6?o.peakX??y6:n6===0?k6:T6;if(Math.abs(c6-y6)>24)continue;let Y7=T("heroLip",170*f6*O),E7=k6>T6?0:n6===0?-1:1;while(Y7-- >0)W6(o.id,c6+E7*1.5+V(-3.5,3.5),s+f6*W(),x,P6,U6,1);if(k6>T6)break}}}}function h6(s,M6,x,Q6,B6){let f6=D,$6=M6.board;switch(s.type){case"splash":{let P6=Q6?0.16:0,U6={x:s.pos.x,y:s.pos.y,z:s.pos.z};if(Q6&&s.kind!=="lip")U6.x-=$6.vel.x*P6,U6.z-=$6.vel.z*P6;if(s.kind==="lip"){if(Q6&&$6.airborne)P6=Math.max($6.airTime,0.05);let u6=F-P6;g(U6,{x:s.vel.x,y:s.vel.y*1.1+1,z:s.vel.z},s.intensity,1.8,u6,70)}else if(s.kind==="land")m(U6,s.vel,s.intensity,F-P6);else if(s.kind==="wipeout")a(U6,s.vel,F-P6);else if(s.kind==="rail")g(U6,s.vel,s.intensity,1.2,F-P6,60);else if(f6.water.sample(U6.x,U6.z,x,S),S.depth>0.004)U6.y=Math.max(U6.y,S.height),g(U6,s.vel,s.intensity,1.2+1.6*s.intensity,F-P6,80);else c(U6,{x:s.vel.x*0.2,y:0,z:s.vel.z*0.2},s.intensity,F-P6);break}case"launch":{let P6=F,U6=s.vel.y;if(Q6&&$6.airborne&&$6.airTime>0.02)P6=F-$6.airTime,U6=($6.pos.y-s.pos.y)/$6.airTime+0.5*PX*$6.airTime;let u6=Math.hypot(s.vel.x,s.vel.z);G.push({t0:P6,dur:0.34,px:s.pos.x,py:s.pos.y,pz:s.pos.z,vx:s.vel.x,vy:Math.max(U6,2),vz:s.vel.z,strength:I6(0.35+u6/14+U6/12,0.3,1.3)});break}case"wipeout":{let P6=!1;for(let U6 of B6)if(U6.type==="splash"&&U6.kind==="wipeout")P6=!0;if(!P6)a({x:s.pos.x,y:f6.water.heightAt(s.pos.x,s.pos.z,x),z:s.pos.z},{x:$6.vel.x*0.4,y:0,z:$6.vel.z*0.4},F-(Q6?0.22:0));break}case"pump":if(s.down&&!$6.airborne&&$6.depth>0.005&&$6.attach==="ridden"){let P6=Math.sin($6.yaw),U6=Math.cos($6.yaw),u6=I6($6.speed/10,0.3,1);for(let a6 of[-1,1])g({x:$6.pos.x+U6*a6*0.25+P6*0.3,y:$6.pos.y,z:$6.pos.z-P6*a6*0.25+U6*0.3},{x:U6*a6*2.2+$6.vel.x*0.3,y:1.8,z:-P6*a6*2.2+$6.vel.z*0.3},0.55*u6,1,F,60)}break;case"judgement":{if(s.what!=="mount"||$6.depth<=0.004)break;let P6=Math.sin($6.yaw),U6=Math.cos($6.yaw),u6=I6($6.speed/9,0.5,1.2)*(s.grade==="perfect"?1:s.grade==="good"?0.85:0.7),a6=F-(Q6?0.12:0),u=y(150*u6);for(let j=0;j<u;j++){let o=j&1?1:-1,H6=W(),L6=V(-0.45,0.5),k6=$6.pos.x+U6*o*(VX+0.04)+P6*L6,T6=$6.pos.z-P6*o*(VX+0.04)+U6*L6,G6=V(0.3,0.75),X6=(2.4+3.4*H6)*u6,w6=X6*Math.cos(G6),r=X6*Math.sin(G6),F6=$6.speed*V(0.35,0.7),Z6=U6*o*w6+P6*F6,y6=-P6*o*w6+U6*F6,m6=W();if(m6<0.45)p(k6,$6.pos.y+0.02,T6,Z6,r,y6,a6,1.25);else if(m6<0.75)l(k6,$6.pos.y+0.02,T6,Z6,r*1.1,y6,a6,1);else if(m6<0.92)v(k6,$6.pos.y+0.02,T6,Z6*1.15,r*1.3,y6*1.15,a6);else d(k6,$6.pos.y+0.12,T6,Z6*0.4,r*0.4+0.3,y6*0.4,a6,0.9,0.9)}break}case"footstep":{if(f6.water.sample(s.pos.x,s.pos.z,x,S),S.depth<=0.01)c({x:s.pos.x,y:S.seabed,z:s.pos.z},{x:0,y:0,z:-0.6},0.9*(1-0.6*S.wetness),F);break}case"waveBreak":{let P6=I6(s.size/1.4,0.3,1.5),U6=y(50*P6);for(let u6=0;u6<U6;u6++){let a6=s.pos.x+V(-4,4),u=s.pos.z+V(-0.6,0.6);if(W()<0.5)d(a6,s.pos.y+0.2,u,V(-0.5,0.5),V(0.8,2.6),V(-2.5,-0.5),F,2.4*P6,1.1);else l(a6,s.pos.y,u,V(-1.2,1.2),V(1.5,4.5)*P6,V(-3.5,-1),F,1.5)}break}default:break}}function v6(){for(let s=0;s<L;s++)J[s*v5+7]=0;if(Q=0,F=0,G.length=0,q.rail=q.nose=q.tail=q.lip=q.drip=q.curtain=q.sandKick=0,P.fill(0),D)W=Q3(D.seed*31+7);if(M)M.clearUpdateRanges(),M.needsUpdate=!0;H=-1,Z=0}function V6(){if(!M||Z===0)return;if(Z>=L)M.clearUpdateRanges();else if(H+Z<=L)M.addUpdateRange(H*v5,Z*v5);else M.addUpdateRange(H*v5,(L-H)*v5),M.addUpdateRange(0,(H+Z-L)*v5);M.needsUpdate=!0,H=-1,Z=0}function g6(s){let M6=I6(s.maxParticles/3000,0.05,2);O=Math.pow(M6,0.72),U=I6(Math.pow(M6,-0.22),1,1.5)}function i(s){L=Math.max(64,Math.floor(s.quality.maxParticles)),J=new Float32Array(L*v5),g6(s.quality);let M6=new B4;M6.setAttribute("position",new d7([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),M6.setIndex([0,1,2,0,2,3]),M=new F4(J,v5,1),M6.setAttribute("aPos",new G2(M,3,0)),M6.setAttribute("aVel",new G2(M,3,3)),M6.setAttribute("aTime",new G2(M,4,6)),M6.setAttribute("aKind",new G2(M,4,10)),M6.instanceCount=L,K??=nZ(),X=new E3({vertexShader:`${s.water.shader.glsl}
${s.sky.glsl}
${iZ}`,fragmentShader:oZ,uniforms:{...s.water.shader.uniforms,...s.sky.uniforms,uAtlas:{value:K},uNow:{value:0},uWind:{value:new n(AX.x,AX.y,AX.z)},uPixel:{value:0.001},uGlintColor:{value:new n(2.6,2.1,1.5)}},transparent:!0,depthWrite:!1,depthTest:!0,blending:p5,blendSrc:W5,blendDst:l5,blendSrcAlpha:W5,blendDstAlpha:l5}),$=new a7(M6,X),$.frustumCulled=!1,$.renderOrder=6,$.name="particles",s.scene.add($)}function Y6(s){let x=Q3(4242),Q6=[],B6=[],f6=[];for(let P6=0;P6<72;P6++){let U6=(P6+x()*0.9)/72*Math.PI*2,u6=x(),a6=0.16+x()*0.3,u=0.0035+x()*0.0045,j=[[-1,0],[1,0],[1,1],[-1,1]];for(let[H6,L6]of j)Q6.push(H6,L6,0),B6.push(U6,u6,a6,u);let o=P6*4;f6.push(o,o+1,o+2,o,o+2,o+3)}let $6=new Y3;$6.setAttribute("position",new d7(Q6,3)),$6.setAttribute("aLine",new d7(B6,4)),$6.setIndex(f6),N=new E3({vertexShader:sZ,fragmentShader:aZ,uniforms:{uCenter:{value:new f7(0,0.12)},uAspect:{value:1.7777777777777777},uTime:{value:0},uIntensity:{value:0}},transparent:!0,depthWrite:!1,depthTest:!1,blending:p5,blendSrc:W5,blendDst:l5,blendSrcAlpha:W5,blendDstAlpha:l5}),Y=new a7($6,N),Y.frustumCulled=!1,Y.renderOrder=50,Y.name="speedLines",Y.visible=!1,s.scene.add(Y)}function J6(){if(D){if($)D.scene.remove($);if(Y)D.scene.remove(Y)}$?.geometry.dispose(),X?.dispose(),Y?.geometry.dispose(),N?.dispose(),$=null,Y=null,X=null,N=null,M=null}function D6(s,M6){F=3.4;let B6=Math.round(72);for(let f6=B6;f6>0;f6--){let $6=(f6-1)*0.03333333333333333,P6=F-f6*0.03333333333333333,U6=F-$6;if(A6(P6,U6,M6-$6),$6<1.5)E6(s,P6,U6,M6-$6,$6)}}function q6(s,M6){if(!Y||!N||!D)return;let x=s.board,Q6=s.run.phase,B6=0;if((Q6==="skim"||Q6==="wave"||Q6==="air"||Q6==="mount")&&x.attach==="ridden"){let u6=I6((s.score.multiplier-1+s.score.flow)/3,0,1),a6=x.vel.z<-1?p6(4,16,x.pos.z):1;B6=p6(8.5,12,x.speed)*(0.5+0.5*u6)*a6}if(B6=Math.max(B6,E),M6.frozen||B)R=B6;else R+=(B6-R)*(1-Math.exp(-M6.dt*5));let f6=N.uniforms;f6.uIntensity.value=R,f6.uTime.value=M6.time,f6.uAspect.value=M6.width/Math.max(M6.height,1);let $6=Math.hypot(x.vel.x,x.vel.z),P6=0,U6=0.12;if($6>1){if(A.set(x.pos.x+x.vel.x/$6*300,x.pos.y+2,x.pos.z+x.vel.z/$6*300).project(D.camera),A.z<1&&Number.isFinite(A.x)&&Number.isFinite(A.y))P6=I6(A.x,-0.45,0.45),U6=I6(A.y,-0.2,0.4)}if(M6.frozen||M6.dt<=0)w.set(P6,U6);else w.lerp(R6.set(P6,U6),1-Math.exp(-M6.dt*4));f6.uCenter.value.copy(w),Y.visible=R>0.01}let R6=new f7;return{name:"particles",init(s){D=s,i(s),Y6(s),v6(),B=!0},emit:f,setSpeedLines(s){E=I6(s,0,1)},update(s,M6){if(!$||!X||!D)return;let x=!1;for(let P6 of M6.events)if(P6.type==="reset")x=!0;if(x)v6(),B=!0;let Q6=B;if(C=s.rider.pos.x,I=s.rider.pos.z,_=s.run.phase!=="summary",B)B=!1,D6(s,M6.time);else if(!M6.frozen&&M6.dt>0){let P6=F;F+=M6.dt,A6(P6,F,M6.time),E6(s,P6,F,M6.time,0)}if(Q6||!M6.frozen){for(let P6 of M6.events)h6(P6,s,M6.time,Q6,M6.events);N6(Q6?-1:F-M6.dt,F)}V6();let f6=X.uniforms;f6.uNow.value=F;let $6=D.camera.fov*Math.PI/180;f6.uPixel.value=2*Math.tan($6/2)/Math.max(M6.height*M6.dpr,1),q6(s,M6)},onQualityChange(s){if(!D)return;if(Math.floor(s.maxParticles)!==L){let M6=D;if($)M6.scene.remove($);$?.geometry.dispose(),X?.dispose(),L=Math.max(64,Math.floor(s.maxParticles)),J=new Float32Array(L*v5),i({...M6,quality:s}),v6(),B=!0}g6(s)},onContextRestored(){if(M)M.clearUpdateRanges(),M.needsUpdate=!0;if(K)K.needsUpdate=!0},dispose(){J6(),K?.dispose(),K=null,D=null}}}var u7={hips:0,spine:1,chest:2,neck:3,head:4,clavL:5,armL:6,foreL:7,handL:8,clavR:9,armR:10,foreR:11,handR:12,thighL:13,shinL:14,footL:15,thighR:16,shinR:17,footR:18,kneeL:19,kneeR:20,elbowL:21,elbowR:22},VK=23,a2=9*Math.PI/180,_2=40*Math.PI/180,e6={hipsY:0.97,spineUp:0.1,chestUp:0.15,neckUp:0.27,headUp:0.08,clavX:0.03,clavUp:0.19,shoulderX:0.168,shoulderUp:0.015,upperArm:0.285,foreArm:0.255,hand:0.1,hipX:0.092,hipDown:0.04,thigh:0.44,shin:0.415,ankleH:0.075,footFwd:0.2,footBack:0.06,armRestDir:(D)=>new n(D*Math.sin(_2),-Math.cos(_2),0)};function TK(){let D=[],$=new n(0,e6.hipsY,0),Y=$.clone().add(new n(0,e6.spineUp,0)),X=Y.clone().add(new n(0,e6.chestUp,0)),N=X.clone().add(new n(0,e6.neckUp,0)),K=N.clone().add(new n(0,e6.headUp,0));D[u7.hips]=$,D[u7.spine]=Y,D[u7.chest]=X,D[u7.neck]=N,D[u7.head]=K;for(let M of[1,-1]){let J=M>0?0:4,L=X.clone().add(new n(M*e6.clavX,e6.clavUp,0)),Q=L.clone().add(new n(M*e6.shoulderX,e6.shoulderUp,0)),H=e6.armRestDir(M),Z=Q.clone().addScaledVector(H,e6.upperArm),W=Z.clone().addScaledVector(H,e6.foreArm);D[u7.clavL+J]=L,D[u7.armL+J]=Q,D[u7.foreL+J]=Z,D[u7.handL+J]=W;let F=M>0?0:3,B=new n(M*e6.hipX,e6.hipsY-e6.hipDown,0);D[u7.thighL+F]=B,D[u7.shinL+F]=new n(B.x,B.y-e6.thigh,0),D[u7.footL+F]=new n(B.x,B.y-e6.thigh-e6.shin,0),D[u7.kneeL+(M>0?0:1)]=D[u7.shinL+F].clone(),D[u7.elbowL+(M>0?0:1)]=Z.clone()}return D}function i4(D,$){let Y=$*e6.hipX,X=e6.hipsY-e6.hipDown,N=Math.cos($*a2),K=Math.sin($*a2),M=D.x-Y,J=D.y-X;return D.set(Y+M*N-J*K,X+M*K+J*N,D.z)}var zK=[[u7.thighL,u7.shinL,u7.footL,u7.kneeL],[u7.thighR,u7.shinR,u7.footR,u7.kneeR]];function SK(){let D=TK();return zK.forEach(($,Y)=>$.forEach((X)=>i4(D[X],Y===0?1:-1))),D}class wK{pos=[];col=[];mat=[];si=[];sw=[];idx=[];vert(D,$,Y,X){let N=this.pos.length/3;this.pos.push(D.x,D.y,D.z),this.col.push($.r,$.g,$.b),this.mat.push(Y);let K=X[1]??1,M=X[3]??0,J=K+M||1;return this.si.push(X[0]??0,X[2]??0,X[4]??0,X[6]??0),this.sw.push(K/J,M/J,0,0),N}loft(D,$,Y,X,N,K){let M=X.length,J=this.pos.length/3,L=new n;for(let E of Y){let R=2/(E.n??2);for(let q of X){let C=Math.cos(q),I=Math.sin(q),_=Math.sign(C)*Math.pow(Math.abs(C),R)*E.ru,G=Math.sign(I)*Math.pow(Math.abs(I),R)*(I>=0?E.rv:E.rvb??E.rv);if(E.f){let P=E.f(q,_,G);_+=P[0],G+=P[1]}L.copy(E.c).addScaledVector(D,_).addScaledVector($,G),this.vert(L,E.colf?E.colf(q):E.col,E.mat,E.w)}}let Q=(E)=>new n(this.pos[E*3],this.pos[E*3+1],this.pos[E*3+2]),H=Q(J),Z=Q(J+1),W=Q(J+M),B=Z.clone().sub(H).cross(W.clone().sub(H)).dot(H.clone().sub(Y[0].c))<0,O=(E,R,q)=>B?this.idx.push(E,q,R):this.idx.push(E,R,q);for(let E=0;E<Y.length-1;E++)for(let R=0;R<M;R++){let q=(R+1)%M,C=J+E*M+R,I=J+E*M+q,_=C+M,G=I+M;O(C,I,_),O(I,G,_)}let U=(E,R,q,C)=>{let I=Y[E],_=I.c.clone().sub(Y[R].c).normalize(),G=this.vert(I.c.clone().addScaledVector(_,q),I.col,I.mat,I.w),P=J+E*M;for(let S=0;S<M;S++){let z=(S+1)%M;if(C)O(P+z,P+S,G);else O(P+S,P+z,G)}};if(N!==null)U(0,1,N,!0);if(K!==null)U(Y.length-1,Y.length-2,K,!1)}build(){let D=new Y3;return D.setAttribute("position",new d7(this.pos,3)),D.setAttribute("color",new d7(this.col,3)),D.setAttribute("aMat",new d7(this.mat,1)),D.setAttribute("skinIndex",new q0(this.si,4)),D.setAttribute("skinWeight",new d7(this.sw,4)),D.setIndex(this.idx),D.computeVertexNormals(),zX(D),D}}function zX(D,$=0.0002){let Y=D.getAttribute("position"),X=D.getAttribute("normal"),N=new Map,K=1/$;for(let J=0;J<Y.count;J++){let L=`${Math.round(Y.getX(J)*K)},${Math.round(Y.getY(J)*K)},${Math.round(Y.getZ(J)*K)}`,Q=N.get(L);if(Q)Q.push(J);else N.set(L,[J])}let M=new n;for(let J of N.values()){if(J.length<2)continue;M.set(0,0,0);for(let L of J)M.x+=X.getX(L),M.y+=X.getY(L),M.z+=X.getZ(L);if(M.lengthSq()<0.000000000001)continue;M.normalize();for(let L of J)X.setXYZ(L,M.x,M.y,M.z)}X.needsUpdate=!0}var k0=(D)=>Array.from({length:D},($,Y)=>Y/D*Math.PI*2),T0=(D,$,Y)=>{let X=Math.min(1,Math.max(0,(Y-D)/($-D)));return X*X*(3-2*X)},z0=(D,$,Y)=>D+($-D)*Y,n2=(D,$=1)=>new O7().setHex(D).multiplyScalar($),i2={skin:0,cloth:1,hair:2,gear:3},rZ=0.4,c4=[[1.553,0.02,0.018,0.02,0.05],[1.565,0.04,0.032,0.046,0.042],[1.58,0.056,0.046,0.068,0.03],[1.6,0.066,0.058,0.084,0.02],[1.625,0.072,0.068,0.094,0.013],[1.65,0.075,0.074,0.099,0.009],[1.675,0.077,0.078,0.102,0.006],[1.7,0.078,0.081,0.103,0.004],[1.725,0.076,0.079,0.1,0.003],[1.745,0.069,0.071,0.091,0.002],[1.762,0.056,0.058,0.075,0.001],[1.774,0.036,0.038,0.05,0]];function IK(D){let $=0;while($<c4.length-2&&D>c4[$+1][0])$++;let Y=c4[$],X=c4[$+1],N=Math.min(1,Math.max(0,(D-Y[0])/(X[0]-Y[0])));return[z0(Y[1],X[1],N),z0(Y[2],X[2],N),z0(Y[3],X[3],N),z0(Y[4],X[4],N)]}var t3=(D,$)=>Math.exp(-(D*D)/($*$)),f3=1.1,jK=1.535,TX=(D)=>jK+(D-1.553)*f3;function o2(D,$,Y,X){let N=X.b[0]-X.a[0],K=X.b[1]-X.a[1],M=X.b[2]-X.a[2],J=N*N+K*K+M*M,L=X.r1-X.r2,Q=J-L*L,H=1/J,Z=D-X.a[0],W=$-X.a[1],F=Y-X.a[2],B=Z*N+W*K+F*M,O=B-J,U=Z*J-N*B,E=W*J-K*B,R=F*J-M*B,q=U*U+E*E+R*R,C=B*B*J,I=O*O*J,_=Math.sign(L)*L*L*q,G;if(Math.sign(O)*Q*I>_)G=Math.sqrt(q+I)*H-X.r2;else if(Math.sign(B)*Q*C<_)G=Math.sqrt(q+C)*H-X.r1;else G=(Math.sqrt(q*Q*H)+B*L)*H-X.r1;if(X.cut!==void 0)G=Math.max(G,B/Math.sqrt(J)-X.cut);return G}function n4(D,$,Y,X){let N=D-X.c[0],K=$-X.c[1],M=Y-X.c[2],J=N/X.r[0],L=K/X.r[1],Q=M/X.r[2],H=Math.sqrt(J*J+L*L+Q*Q),Z=J/X.r[0],W=L/X.r[1],F=Q/X.r[2],B=Math.sqrt(Z*Z+W*W+F*F);return B<0.000000001?-Math.min(X.r[0],X.r[1],X.r[2]):H*(H-1)/B}var s2=(D,$,Y)=>{let X=Math.max(Y-Math.abs(D-$),0)/Y;return Math.min(D,$)-X*X*Y*0.25};function tZ(){let D=e6.clavX+e6.shoulderX,$=e6.hipsY+e6.spineUp+e6.chestUp+e6.clavUp+e6.shoulderUp,Y=e6.hipX,X=e6.hipsY-e6.hipDown,N=Math.sin(_2),K=Math.cos(_2),M=Math.cos(a2),J=Math.sin(a2),L=(I,_=0)=>[D+N*I,$-K*I,_],Q=[{a:L(0.09),b:L(0.275),r1:0.049,r2:0.04},{a:L(0.13,0.012),b:L(0.225,0.01),r1:0.037,r2:0.035},{a:L(0.14,-0.012),b:L(0.24,-0.008),r1:0.036,r2:0.034},{a:L(0.285),b:L(0.535),r1:0.0405,r2:0.0255},{a:L(0.31,0.007),b:L(0.4,0.005),r1:0.04,r2:0.034},{a:L(0.545,0.015),b:L(0.628,0.022),r1:0.0165,r2:0.0152},{a:L(0.545,-0.013),b:L(0.626,-0.022),r1:0.016,r2:0.0138},{a:L(0.56,0.026),b:L(0.588,0.037),r1:0.015,r2:0.013}],H=[{a:[0,1.42,-0.006],b:[0,1.63,-0.014],r1:0.063,r2:0.056}],Z={c:[0,1.4,0],r:[0.13,0.09,0.085]},W=[{a:[Y,0.87,0],b:[Y,0.505,0.004],r1:0.078,r2:0.055},{a:[Y+0.004,0.8,0.014],b:[Y,0.6,0.012],r1:0.062,r2:0.05},{a:[Y,0.495,0.013],b:[Y,0.468,0.011],r1:0.049,r2:0.047},{a:[Y,0.47,0.002],b:[Y,0.092,0],r1:0.05,r2:0.0315},{a:[Y+0.002,0.405,-0.021],b:[Y,0.27,-0.014],r1:0.05,r2:0.039},{a:[Y,0.042,-0.034],b:[Y,0.036,0.02],r1:0.036,r2:0.034},{a:[Y-0.012,0.034,0],b:[Y-0.018,0.02,0.15],r1:0.032,r2:0.02},{a:[Y+0.014,0.03,0],b:[Y+0.024,0.018,0.134],r1:0.03,r2:0.018},{a:[Y-0.022,0.016,0.172],b:[Y+0.028,0.014,0.15],r1:0.015,r2:0.012}],F=[{c:[0,1.31,0.004],r:[0.178,0.165,0.104]},{c:[0,1.1,-0.004],r:[0.142,0.17,0.084]},{c:[0,0.985,-0.008],r:[0.172,0.19,0.108]}],B=[{a:[-0.14,1.42,-0.004],b:[0.14,1.42,-0.004],r1:0.07,r2:0.07},{a:[0.13,1.44,-0.01],b:[0.0001,1.5,-0.012],r1:0.045,r2:0.056},{a:L(-0.02),b:L(0.21),r1:0.056,r2:0.056,cut:0.205}],O={c:[0,0.925,-0.01],r:[0.154,0.105,0.1]},U={a:[Y,0.9,0],b:[Y,0.54,0],r1:0.086,r2:0.078},E=0.91,R=0.566,q={d:0,g:0};return{field:(I,_,G)=>{let P=Math.abs(I),S=P-Y,z=_-X,A=Y+S*M+z*J,w=X-S*J+z*M,V=n4(P,_,G,Z);for(let m of H)V=s2(V,o2(P,_,G,m),0.03);let T=1e9;for(let m of Q)T=T>1e8?o2(P,_,G,m):s2(T,o2(P,_,G,m),0.022);V=s2(V,T,0.03);let y=1e9;for(let m of W)y=y>1e8?o2(A,w,G,m):s2(y,o2(A,w,G,m),0.028);y=Math.max(y,0.003-w),V=Math.min(V,y);let k=1e9;for(let m of F)k=k>1e8?n4(P,_,G,m):s2(k,n4(P,_,G,m),0.045);for(let m of B)k=s2(k,o2(P,_,G,m),0.05);k=Math.max(k,0.91-_);let v=I,l=_-1.512,b=G-0.012;k=Math.max(k,0.084-Math.sqrt(v*v+l*l+b*b));let p=s2(n4(P,_,G,O),Math.max(o2(A,w,G,U),0.566-w),0.045);p=Math.max(p,Math.min(0.012-P,0.83-_));let d=V,g=0;if(k<d)d=k,g=1;if(p<d)d=p,g=2;return q.d=d,q.g=g,d},out:q}}function eZ(D,$,Y,X){let[N,K,M]=Y,J=N+1,L=K+1,Q=new Float32Array(J*L*(M+1));for(let E=0;E<=M;E++)for(let R=0;R<=K;R++)for(let q=0;q<=N;q++)Q[q+J*(R+L*E)]=D($[0]+q*X,$[1]+R*X,$[2]+E*X);let H=new Int32Array(N*K*M).fill(-1),Z=[],W=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],F=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],B=new Float64Array(8);for(let E=0;E<M;E++)for(let R=0;R<K;R++)for(let q=0;q<N;q++){let C=0;for(let S=0;S<8;S++)if(B[S]=Q[q+W[S][0]+J*(R+W[S][1]+L*(E+W[S][2]))],B[S]<0)C++;if(C===0||C===8)continue;let I=0,_=0,G=0,P=0;for(let[S,z]of F){let A=B[S],w=B[z];if(A<0===w<0)continue;let V=A/(A-w);I+=W[S][0]+(W[z][0]-W[S][0])*V,_+=W[S][1]+(W[z][1]-W[S][1])*V,G+=W[S][2]+(W[z][2]-W[S][2])*V,P++}H[q+N*(R+K*E)]=Z.length/3,Z.push($[0]+(q+I/P)*X,$[1]+(R+_/P)*X,$[2]+(E+G/P)*X)}let O=[],U=(E,R,q)=>H[E+N*(R+K*q)];for(let E=1;E<M;E++)for(let R=1;R<K;R++)for(let q=1;q<N;q++){let C=Q[q+J*(R+L*E)];if(C<0!==Q[q+1+J*(R+L*E)]<0)O.push(U(q,R-1,E-1),U(q,R,E-1),U(q,R,E),U(q,R-1,E));if(C<0!==Q[q+J*(R+1+L*E)]<0)O.push(U(q-1,R,E-1),U(q,R,E-1),U(q,R,E),U(q-1,R,E));if(C<0!==Q[q+J*(R+L*(E+1))]<0)O.push(U(q-1,R-1,E),U(q,R-1,E),U(q,R,E),U(q-1,R,E))}return{pos:Z,quads:O}}var DG=0.0215;function $G(D,$,Y,X){let{field:N,out:K}=tZ(),M=DG,J=[-0.68,-0.03,-0.2],L=[Math.ceil(1.36/M),Math.ceil(1.7/M),Math.ceil(0.46/M)],{pos:Q,quads:H}=eZ(N,J,L,M),Z=Q.length/3,W=Array(Z*3),F=(V,T,y,k,v)=>{v[0]=N(V+k,T,y)-N(V-k,T,y),v[1]=N(V,T+k,y)-N(V,T-k,y),v[2]=N(V,T,y+k)-N(V,T,y-k);let l=Math.hypot(v[0],v[1],v[2])||1;v[0]/=l,v[1]/=l,v[2]/=l},B=[0,0,0],O=Array.from({length:Z},()=>[]);for(let V=0;V<H.length;V+=4)for(let T=0;T<4;T++){let y=H[V+T],k=H[V+(T+1)%4];O[y].push(k),O[k].push(y)}for(let V=0;V<3;V++){let T=Q.slice();for(let y=0;y<Z;y++){let k=O[y];if(!k.length)continue;let v=0,l=0,b=0;for(let p of k)v+=Q[p*3],l+=Q[p*3+1],b+=Q[p*3+2];T[y*3]=Q[y*3]*0.5+v/k.length*0.5,T[y*3+1]=Q[y*3+1]*0.5+l/k.length*0.5,T[y*3+2]=Q[y*3+2]*0.5+b/k.length*0.5}for(let y=0;y<Z;y++){let k=T[y*3],v=T[y*3+1],l=T[y*3+2];for(let b=0;b<2;b++){let p=N(k,v,l);F(k,v,l,0.002,B);let d=Math.max(-M*0.5,Math.min(M*0.5,p));k-=B[0]*d,v-=B[1]*d,l-=B[2]*d}Q[y*3]=k,Q[y*3+1]=v,Q[y*3+2]=l}}let U=SK(),E=u7,R=[],q=(V,T,y,k,v=0,l=1)=>R.push({bone:V,a:T,b:y,r:k,k:l,side:v}),C=(V,T,y)=>new n(V,T,y);q(E.hips,C(-0.09,0.945,0),C(0.09,0.945,0),0.12),q(E.hips,C(0,0.95,0),C(0,1.04,0),0.13),q(E.spine,C(0,1.08,0),C(0,1.2,0),0.125),q(E.chest,C(0,1.23,0),C(0,1.42,0),0.13),q(E.chest,C(-0.08,1.41,0),C(0.08,1.41,0),0.12),q(E.neck,U[E.neck],U[E.head],0.05),q(E.head,C(0,1.6,0),C(0,1.72,0),0.09);for(let V of[1,-1]){let T=V>0?0:4,y=V>0?0:3,k=V>0?0:1,v=e6.armRestDir(V);q(E.clavL+T,U[E.clavL+T],U[E.armL+T],0.06,V),q(E.armL+T,U[E.armL+T].clone().addScaledVector(v,0.03),U[E.foreL+T],0.047,V),q(E.foreL+T,U[E.foreL+T],U[E.handL+T],0.038,V),q(E.handL+T,U[E.handL+T],U[E.handL+T].clone().addScaledVector(v,0.1),0.03,V),q(E.elbowL+k,U[E.foreL+T],U[E.foreL+T],0.04,V,1.8);let l=U[E.thighL+y],b=U[E.shinL+y],p=U[E.footL+y];q(E.thighL+y,l.clone().lerp(b,0.16),b,0.074,V),q(E.shinL+y,b,p,0.05,V),q(E.footL+y,p,i4(C(V*e6.hipX,0.025,0.14),V),0.04,V),q(E.kneeL+k,b,b,0.052,V,1.8)}let I=0.04,_=new n,G=new n,P=new n,S=new Float64Array(VK),z=D.pos.length/3;for(let V=0;V<Z;V++){let T=Q[V*3],y=Q[V*3+1],k=Q[V*3+2];N(T,y,k);let v=K.g;F(T,y,k,0.004,B),W[V*3]=B[0],W[V*3+1]=B[1],W[V*3+2]=B[2],_.set(T,y,k),S.fill(0);for(let d of R){G.copy(d.b).sub(d.a),P.copy(_).sub(d.a);let g=G.lengthSq(),m=g>0?Math.min(1,Math.max(0,P.dot(G)/g)):0,a=P.addScaledVector(G,-m).length(),c=Math.max(0,a*d.k-d.r)/I,f=Math.exp(-c*c);if(d.side!==0)f*=T0(-0.012,0.012,d.side*T);if(f>S[d.bone])S[d.bone]=f}let l=[];for(let d=0;d<4;d++){let g=-1,m=0.000001;for(let a=0;a<VK;a++)if(S[a]>m)m=S[a],g=a;if(g<0)break;l.push(g,m),S[g]=0}if(!l.length)l.push(E.hips,1);let b=0;for(let d=1;d<l.length;d+=2)b+=l[d];D.pos.push(T,y,k);let p=v===0?$:v===1?Y:X;D.col.push(p.r,p.g,p.b),D.mat.push(rZ+0.02*v),D.si.push(l[0]??0,l[2]??0,l[4]??0,l[6]??0),D.sw.push((l[1]??0)/b,(l[3]??0)/b,(l[5]??0)/b,(l[7]??0)/b)}let A=(V,T,y)=>{let k=Q[T*3]-Q[V*3],v=Q[T*3+1]-Q[V*3+1],l=Q[T*3+2]-Q[V*3+2],b=Q[y*3]-Q[V*3],p=Q[y*3+1]-Q[V*3+1],d=Q[y*3+2]-Q[V*3+2],g=v*d-l*p,m=l*b-k*d,a=k*p-v*b;if(g*(W[V*3]+W[T*3]+W[y*3])+m*(W[V*3+1]+W[T*3+1]+W[y*3+1])+a*(W[V*3+2]+W[T*3+2]+W[y*3+2])>=0)D.idx.push(z+V,z+T,z+y);else D.idx.push(z+V,z+y,z+T)},w=(V,T)=>(Q[V*3]-Q[T*3])**2+(Q[V*3+1]-Q[T*3+1])**2+(Q[V*3+2]-Q[T*3+2])**2;for(let V=0;V<H.length;V+=4){let T=H[V],y=H[V+1],k=H[V+2],v=H[V+3];if(T<0||y<0||k<0||v<0)continue;if(w(T,k)<=w(y,v))A(T,y,k),A(T,k,v);else A(T,y,v),A(y,k,v)}return{normals:W}}function YG(){let D=new wK,$=new n(1,0,0),Y=new n(0,1,0),X=new n(0,0,1),N=u7,K=new O7(0.25,0.168,0.124),M=new O7(0.37,0.38,0.4),J=n2(2568255),L=n2(3116963),Q=n2(15328472),H=n2(14182474),Z=n2(1184790),W=(R,q)=>R.clone().multiplyScalar(q),F=[];for(let R=0;R<360;)F.push(R*Math.PI/180),R+=R>=52.5&&R<127.5?7.5:R>=30&&R<150?11.25:22.5;{let q=[1.553,1.563,1.575,1.589,1.603,1.616,1.627,1.637,1.649,1.662,1.674,1.686,1.697,1.712,1.728,1.745,1.76,1.772].map((C)=>{let[I,_,G,P]=IK(C),S=C<1.622?0:C<1.638?(C-1.622)/0.016:Math.max(0,1-(C-1.638)/0.062)*0.9+0.1*t3(C-1.638,0.02),z=t3(C-1.674,0.011),A=t3(C-1.697,0.009),w=t3(C-1.604,0.008),V=t3(C-1.57,0.012),T=C<1.58?0.85:1;return{c:new n(0,TX(C),P*f3),ru:I*f3,rv:_*f3,rvb:G*f3,n:2.2,col:W(K,T),mat:i2.skin,w:C<1.57?[N.head,0.85,N.neck,0.15]:[N.head,1],f:(y,k,v)=>{if(v<=0)return[0,0];let l=k/f3,b=Math.abs(l);return[0,(0.023*S*t3(l,0.0125)+-0.0095*z*t3(b-0.031,0.016)+0.0058*A*T0(0.062,0.045,b)+0.0045*w*t3(l,0.022)+0.004*V*t3(l,0.025)+0.0048*t3(C-1.648,0.018)*t3(b-0.047,0.02)-0.002*t3(C-1.612,0.014)*t3(b-0.04,0.015))*f3]}}});D.loft($,X,q,F,0.004,0.007);for(let C of[1,-1]){let I=(_,G,P)=>({c:new n(C*_*f3,TX(1.655),(-0.012-(_-0.07)*0.5)*f3),ru:G*f3,rv:P*f3,col:W(K,0.92),mat:i2.skin,w:[N.head,1]});D.loft(Y,X,[I(0.068,0.014,0.012),I(0.082,0.021,0.014),I(0.088,0.017,0.009)],k0(8),null,0.002)}}{let R=n2(2365200),q=n2(4862496),I=[1.592,1.61,1.63,1.65,1.67,1.69,1.708,1.724,1.74,1.756,1.77,1.782,1.792].map((_)=>{let[G,P,S,z]=IK(Math.min(_,1.774)),A=_>1.774?Math.max(0.35,1-(_-1.774)*28):1,w=(V)=>{let T=Math.abs(V-Math.PI/2);if(T>Math.PI)T=Math.PI*2-T;let y=z0(1.724,1.6,T0(0.55,2.3,T))+0.004*Math.sin(V*5)-0.008*t3(T-0.75,0.25),k=T0(y-0.006,y+0.012,_),v=Math.sin(V*5+_*60)*Math.sin(_*90+V*2),l=T0(1.69,1.76,_),b=0.02*t3(T,0.8)*T0(1.71,1.75,_);return{m:k,lump:v,off:z0(-0.01,0.015+0.02*l+0.0065*v+b,k)}};return{c:new n(0,TX(_),z*f3),ru:G*A*f3,rv:P*A*f3,rvb:S*A*f3,n:2.2,col:R,mat:i2.hair,w:[N.head,1],f:(V,T,y)=>{let k=Math.hypot(T,y)||1,v=w(V).off*f3*1.25;return[T/k*v,y/k*v]},colf:(V)=>R.clone().lerp(q,Math.max(0,w(V).lump)*0.8+0.1)}});D.loft($,X,I,k0(30).map((_)=>_+0.05236),null,0.006)}{let R=[[0.096,0.03],[0.1,0.0415],[0.135,0.043],[0.139,0.032]];for(let q of[1,-1]){let C=i4(new n(q*e6.hipX+1,e6.hipsY-e6.hipDown,0),q).sub(new n(q*e6.hipX,e6.hipsY-e6.hipDown,0));D.loft(C,X,R.map((I)=>({c:i4(new n(q*e6.hipX,I[0],0),q),ru:I[1],rv:I[1]+0.003,col:Z,mat:q>0?3.5:i2.gear,w:[q>0?N.shinL:N.shinR,1]})),k0(12),null,null)}}for(let R of[1,-1]){let q=R>0?0:4,C=N.foreL+q,I=N.handL+q,_=e6.armRestDir(R),G=new n(R*Math.cos(_2),Math.sin(_2),0),P=new n(R*(e6.clavX+e6.shoulderX),e6.hipsY+e6.spineUp+e6.chestUp+e6.clavUp+e6.shoulderUp,0),S=(y)=>P.clone().addScaledVector(_,y);[[0.031,0.07,0.0095],[0.0105,0.078,0.0098],[-0.0105,0.072,0.0093],[-0.03,0.056,0.0082]].forEach(([y,k,v],l)=>{let b=0.32+l*0.09,p=S(0.626).addScaledVector(X,y).addScaledVector(G,-0.002),d=b*1.6,g=G.clone().multiplyScalar(Math.cos(d)).addScaledVector(_,Math.sin(d)),m=[],a=b*0.4;for(let c=0;c<4;c++){let f=c===0?1.18:c===1?1.06:1-0.1*(c-1);m.push({c:p.clone().addScaledVector(G,c===0?0.003:0),ru:v*f,rv:v*f*1.05,col:K,mat:i2.skin,w:[I,1]});let E6=k*(c===0?0.42:c===1?0.33:0.25);p.addScaledVector(_,Math.cos(a)*E6).addScaledVector(G,-Math.sin(a)*E6),a+=b}D.loft(g,X,m,k0(6),null,v*0.7)});let A=_.clone().multiplyScalar(0.8).addScaledVector(X,0.55).addScaledVector(G,-0.35).normalize(),w=new n().crossVectors(A,X).normalize(),V=new n().crossVectors(w,A).normalize(),T=S(0.568).addScaledVector(X,0.03).addScaledVector(G,-0.006);if(D.loft(w,V,[0,0.032,0.058,0.076].map((y,k)=>({c:T.clone().addScaledVector(A,y).addScaledVector(G,-0.004*k),ru:0.0135-k*0.0013,rv:0.014-k*0.0013,col:K,mat:i2.skin,w:[I,1]})),k0(6),null,0.007),R>0){let y=[[0.486,0.024],[0.49,0.0335],[0.512,0.0325],[0.516,0.023]];D.loft(G,X,y.map((k)=>({c:S(k[0]),ru:k[1],rv:k[1]+0.004,col:Z,mat:i2.gear,w:[C,1]})),k0(10),null,null)}}let B=D.pos.length/3,O=$G(D,K,M,J),U=D.build(),E=U.getAttribute("normal");for(let R=0;R<O.normals.length/3;R++)E.setXYZ(B+R,O.normals[R*3],O.normals[R*3+1],O.normals[R*3+2]);return U}var o4=(D)=>{let $=new O7().setHex(D);return`${$.r.toFixed(4)}, ${$.g.toFixed(4)}, ${$.b.toFixed(4)}`},XG=e6.clavX+e6.shoulderX,NG=e6.hipsY+e6.spineUp+e6.chestUp+e6.clavUp+e6.shoulderUp,kK=e6.hipsY-e6.hipDown,KG="0.2500, 0.1680, 0.1240",MG="0.3700, 0.3800, 0.4000",JG=o4(2568255),LG=o4(15328472),QG=o4(3116963),WG=o4(14182474);function vK(){let D=YG(),$=TK(),X=SK().map((J,L)=>{let Q=new e0;return Q.name=Object.keys(u7)[L]??`b${L}`,Q.position.copy(J),Q});zK.forEach((J,L)=>J.forEach((Q)=>X[Q].quaternion.setFromAxisAngle(new n(0,0,1),(L===0?1:-1)*a2)));let N={uRimColor:{value:new O7(1,0.7,0.45)},uSunView:{value:new n(0,0.2,-1)},uGoofy:{value:0},uTime:{value:0},uFlutter:{value:0}},K=new Z5({vertexColors:!0,roughness:0.7,metalness:0});K.onBeforeCompile=(J)=>{J.uniforms.uRimColor=N.uRimColor,J.uniforms.uSunView=N.uSunView,J.uniforms.uGoofy=N.uGoofy,J.uniforms.uTime=N.uTime,J.uniforms.uFlutter=N.uFlutter,J.vertexShader=J.vertexShader.replace("#include <common>",`#include <common>
attribute float aMat;
varying float vMat;
varying vec3 vRest;
uniform float uTime;
uniform float uFlutter;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vMat = aMat;
        vRest = position;
        if (aMat > 0.41 && aMat < 0.5 && uFlutter > 0.0) {
          // loose cloth near the tee hem, sleeve cuffs and shorts legs ripples in the wind
          float w = position.y > 0.88 ? smoothstep(1.06, 0.91, position.y) * step(abs(position.x), 0.2) + step(0.2, abs(position.x)) * 0.5
                                      : smoothstep(0.7, 0.575, position.y);
          float ph = uTime * 17.0 + position.x * 31.0 + position.z * 27.0 + position.y * 19.0;
          transformed += normal * (sin(ph) + 0.5 * sin(ph * 1.73 + 1.3)) * 0.0065 * uFlutter * w;
        }`).replace("#include <project_vertex>",`#include <project_vertex>
      { // win the depth test against the few cm of froth lying on the water
        vec4 pb = projectionMatrix * (mvPosition + vec4(0.0, 0.0, 0.05, 0.0));
        gl_Position.z = pb.z / pb.w * gl_Position.w;
      }`),J.fragmentShader=J.fragmentShader.replace("#include <common>",`#include <common>
varying float vMat;
varying vec3 vRest;
float gMat;
uniform vec3 uRimColor;
uniform vec3 uSunView;
uniform float uGoofy;`).replace("#include <color_fragment>",`#include <color_fragment>
        // leash cuff: only on the back foot
        if (vRest.y < 0.2 && vMat > 2.75 && ((vMat > 3.25) != (uGoofy > 0.5))) discard;
        gMat = vMat;
        if (vMat > 0.3 && vMat < 0.5) {
          // clothing is painted on the one body surface, by rest-space region (crisp hems)
          float axr = abs(vRest.x);
          vec2 apv = vec2(axr - ${XG.toFixed(4)}, vRest.y - ${NG.toFixed(4)});
          float at = apv.x * ${Math.sin(_2).toFixed(5)} - apv.y * ${Math.cos(_2).toFixed(5)};
          float perp = sqrt(max(dot(apv, apv) - at * at, 0.0) + vRest.z * vRest.z);
          vec2 lq = vec2(axr - ${e6.hipX.toFixed(4)}, vRest.y - ${kK.toFixed(4)});
          float ly = ${kK.toFixed(4)} - lq.x * ${Math.sin(a2).toFixed(5)} + lq.y * ${Math.cos(a2).toFixed(5)};
          if (at > 0.12 && perp < 0.075) gMat = at < 0.195 ? 1.0 : 0.0;
          else if (vRest.y > 0.898) gMat = vRest.y < 1.56 && length(vRest - vec3(0.0, 1.512, 0.012)) > 0.079 && !(vRest.y > 1.455 && length(vec2(vRest.x, vRest.z + 0.01)) < 0.0705) ? 1.0 : 0.0;
          else gMat = ly > 0.557 ? 1.1 : 0.0;
          diffuseColor.rgb = gMat < 0.5 ? vec3(${KG}) : gMat < 1.05 ? vec3(${MG}) : vec3(${JG});
          if (gMat > 1.05) {
            // board-short stripes along the (bind-pose splayed) leg
            float e = 0.0012;
            float white = smoothstep(0.685 + e, 0.685 - e, ly) * smoothstep(0.596 - e, 0.596 + e, ly);
            float teal = smoothstep(0.672 + e, 0.672 - e, ly) * smoothstep(0.622 - e, 0.622 + e, ly);
            float coral = smoothstep(0.612 + e, 0.612 - e, ly) * smoothstep(0.596 - e, 0.596 + e, ly);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${LG}), white);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${QG}), teal);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${WG}), coral);
          }
        }
        float skinMask = 1.0 - smoothstep(0.2, 0.8, gMat);
        if (vMat < 0.2 && vRest.y > 1.54 && vRest.z > 0.03) {
          // face paint in rest space: eyes, brows, mouth
          vec2 fp = vec2(abs(vRest.x) / ${f3.toFixed(3)}, 1.553 + (vRest.y - ${jK.toFixed(3)}) / ${f3.toFixed(3)});
          vec2 ec = vec2(0.031, 1.6735);
          vec2 ed = (fp - ec) / vec2(0.0138, 0.0062);
          // almond eye: white, brown iris looking ahead, pupil, catch-light, dark upper lid
          float eye = 1.0 - smoothstep(0.75, 1.0, length(ed * vec2(1.0, 1.0 + 0.5 * abs(ed.x))));
          float iris = 1.0 - smoothstep(0.0046, 0.0058, length(fp - ec - vec2(-0.0012, 0.0004)));
          float pupil = 1.0 - smoothstep(0.0018, 0.0028, length(fp - ec - vec2(-0.0012, 0.0004)));
          float glint = 1.0 - smoothstep(0.0006, 0.0014, length(fp - ec - vec2(0.0008, 0.0022)));
          float lid = eye * smoothstep(0.25, 0.75, ed.y) + (1.0 - smoothstep(0.7, 1.0, length((fp - ec - vec2(0.0, 0.0052)) / vec2(0.0155, 0.0022))));
          float brow = 1.0 - smoothstep(0.55, 1.0, length((fp - vec2(0.033, 1.6935 - 0.1 * (fp.x - 0.033))) / vec2(0.0195, 0.0042)));
          float mouth = 1.0 - smoothstep(0.5, 1.0, length((fp - vec2(0.0, 1.6045 + 3.2 * fp.x * fp.x)) / vec2(0.022, 0.0022)));
          float lips = 1.0 - smoothstep(0.5, 1.0, length((fp - vec2(0.0, 1.6005)) / vec2(0.019, 0.0075)));
          vec3 skinC = diffuseColor.rgb;
          diffuseColor.rgb = mix(skinC, skinC * vec3(0.86, 0.62, 0.6), lips * 0.75);
          diffuseColor.rgb = mix(diffuseColor.rgb, skinC * vec3(0.42, 0.26, 0.24), mouth * 0.9);
          diffuseColor.rgb *= 1.0 + 0.14 * (1.0 - smoothstep(0.0, 0.03, length(fp - vec2(0.047, 1.642)))) * vec3(1.0, 0.25, 0.15);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.5, 0.47, 0.43), eye);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.085, 0.045, 0.022), eye * iris);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.008), eye * pupil);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.9), eye * glint * 0.8);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.022, 0.014, 0.01), max(clamp(lid, 0.0, 1.0) * 0.85, brow * 0.88));
        }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = gMat < 0.5 ? 0.66 : gMat < 1.5 ? 0.9 : gMat < 2.5 ? 0.45 : 0.35;`).replace("#include <opaque_fragment>",`{
          vec3 rV = normalize(vViewPosition);
          float ndv = saturate(dot(normal, rV));
          float ndl = dot(normal, uSunView);
          float fres = pow(1.0 - ndv, 3.0);
          // golden backlight: strongest on silhouettes that face the sun
          // turned-under hems face away at grazing angles: no rim there
          float hemMask = 1.0;
          float rim = hemMask * fres * (0.2 + 0.8 * saturate(ndl * 0.5 + 0.5)) * (0.45 + 1.1 * saturate(-uSunView.z));
          outgoingLight += uRimColor * rim * mix(0.15, 0.32, skinMask) * (gMat > 1.5 && gMat < 2.5 ? 0.8 : 1.0);
          // cheap subsurface: warm light wrapping past the terminator on skin
          float wrap = saturate((ndl + 0.5) / 1.5) - saturate(ndl);
          outgoingLight += skinMask * diffuseColor.rgb * vec3(1.0, 0.42, 0.28) * wrap * uRimColor * 0.45;
        }
        #include <opaque_fragment>`)};let M=new M4(D,K);M.name="rider-body";for(let J of X)M.add(J);return M.updateMatrixWorld(!0),M.bind(new DD(X)),M.castShadow=!0,M.receiveShadow=!0,M.frustumCulled=!1,{mesh:M,bones:X,rest:$,material:K,uniforms:N,triangles:(D.getIndex()?.count??0)/3,dispose(){D.dispose(),K.dispose(),M.skeleton.dispose()}}}var o3={length:1.32,halfWidth:0.262,thickness:0.02,y0:-0.026,deckY:-0.016,plug:[0,-0.015,-0.6]},s4=(D,$,Y)=>{let X=Math.min(1,Math.max(0,(Y-D)/($-D)));return X*X*(3-2*X)};function SX(D){let $=Math.min(1,Math.max(0,D)),Y=Math.sin(Math.PI*Math.pow($,0.9));return o3.halfWidth*Math.pow(Math.max(Y,0),0.56)*(1-0.2*s4(0.5,1,$))*(1-0.1*s4(0.4,0,$))}function ZG(D){let $=s4(0.5,1,D),Y=s4(0.22,0,D);return 0.06*$*$+0.01*Y*Y}function GG(){let $=[-1,-0.8,-0.55,-0.28,0,0.28,0.55,0.8,1],Y=[30,60,90].map((L)=>L*Math.PI/180),X=[],N=[],K=[],M=$.length+Y.length*2;for(let L of[1,-1]){let Q=X.length/3;for(let H=0;H<=36;H++){let Z=0.5-0.5*Math.cos(Math.PI*H/36),W=(Z-0.5)*o3.length,F=SX(Z),B=Math.min(o3.thickness/2,F),O=o3.y0+ZG(Z),U=[];for(let E=Y.length-1;E>=0;E--)U.push([-(F-B+B*Math.sin(Y[E])),B*Math.cos(Y[E])]);for(let E of $)U.push([E*(F-B),B]);for(let E of Y)U.push([F-B+B*Math.sin(E),B*Math.cos(E)]);for(let[E,R]of U){X.push(E,O+L*R,W);let q=0.5+E/0.28*0.5;N.push(L>0?0.01+0.48*q:0.51+0.48*(1-q),Z)}}for(let H=0;H<36;H++)for(let Z=0;Z<M-1;Z++){let W=Q+H*M+Z,F=W+1,B=W+M,O=B+1;if(L>0)K.push(W,B,F,F,B,O);else K.push(W,F,B,F,O,B)}}let J=new Y3;return J.setAttribute("position",new d7(X,3)),J.setAttribute("uv",new d7(N,2)),J.setIndex(K),J.computeVertexNormals(),zX(J),J}function EG(){let X=document.createElement("canvas"),N=document.createElement("canvas");X.width=N.width=1024,X.height=N.height=1024;let K=X.getContext("2d"),M=N.getContext("2d"),J=(B,O)=>B*512+(0.01+0.48*(0.5+(B?-O:O)/0.28*0.5))*1024,L=(B)=>(1-B)*1024,Q=(B,O,U,E=0,R=1)=>{B.beginPath();let q=96;for(let C=0;C<=q;C++){let I=E+(R-E)*C/q,_=Math.max(0,SX(I)-U);if(C===0)B.moveTo(J(O,_),L(I));else B.lineTo(J(O,_),L(I))}for(let C=q;C>=0;C--){let I=E+(R-E)*C/q;B.lineTo(J(O,-Math.max(0,SX(I)-U)),L(I))}B.closePath()},H=(B,O,U,E,R,q)=>{B.fillStyle=q,B.beginPath(),B.moveTo(J(O,-0.3),L(U-E*0.3)),B.lineTo(J(O,0.3),L(U+E*0.3)),B.lineTo(J(O,0.3),L(U+E*0.3+R)),B.lineTo(J(O,-0.3),L(U-E*0.3+R)),B.closePath(),B.fill()};M.fillStyle="rgb(0,46,0)",M.fillRect(0,0,1024,1024),K.fillStyle="#1f7f95",K.fillRect(0,0,512,1024),K.save(),Q(K,0,0.014),K.clip();let Z=K.createLinearGradient(0,L(1),0,L(0));Z.addColorStop(0,"#f4efe2"),Z.addColorStop(1,"#e7e1d2"),K.fillStyle=Z,K.fillRect(0,0,512,1024),H(K,0,0.8,0.35,0.05,"#1f7f95"),H(K,0,0.862,0.35,0.018,"#e0603f"),H(K,0,0.893,0.35,0.2,"#232c3b"),K.fillStyle="#e0603f",K.beginPath(),K.arc(J(0,0),L(0.72),15,0,Math.PI*2),K.fill(),K.strokeStyle="#232c3b",K.lineWidth=3;for(let B=0;B<3;B++)K.beginPath(),K.arc(J(0,0),L(0.72)+8,24+B*9,Math.PI*1.15,Math.PI*1.85),K.stroke();K.restore(),K.strokeStyle="#e0603f",K.lineWidth=3,Q(K,0,0.03),K.stroke();let W=(B,O)=>{B.fillStyle=O;for(let R of[-1,1]){B.save(),Q(B,0,0.045,0.045,0.43),B.clip();let q=J(0,R*0.006),C=J(0,R*0.3);B.fillRect(Math.min(q,C),L(0.43),Math.abs(C-q),L(0.045)-L(0.43)),B.restore()}let U=L(0.66),E=L(0.56);B.beginPath(),B.roundRect(J(0,-0.12),U,J(0,0.12)-J(0,-0.12),E-U,14),B.fill()};W(K,"#23262b"),W(M,"rgb(0,225,0)"),K.save(),K.beginPath(),Q(K,0,0.045,0.045,0.43),K.clip(),K.strokeStyle="rgba(255,255,255,0.08)",K.lineWidth=2;for(let B=-40;B<80;B++)K.beginPath(),K.moveTo(B*18,L(0.03)),K.lineTo(B*18+500,L(0.03)-500),K.moveTo(B*18,L(0.03)),K.lineTo(B*18-500,L(0.03)-500),K.stroke();K.restore(),K.fillStyle="#1f7f95",K.fillRect(J(0,-0.2),L(0.105),J(0,0.2)-J(0,-0.2),7),K.strokeStyle="rgba(255,255,255,0.1)",K.lineWidth=2;for(let B=1;B<6;B++)K.beginPath(),K.moveTo(J(0,-0.12),L(0.66)+B*13),K.lineTo(J(0,0.12),L(0.66)+B*13),K.stroke();K.fillStyle="#232c3b",K.fillRect(512,0,512,1024),K.save(),Q(K,1,0.012),K.clip();let F=K.createLinearGradient(0,L(1),0,L(0));return F.addColorStop(0,"#f0a23c"),F.addColorStop(0.55,"#e0603f"),F.addColorStop(1,"#b9383f"),K.fillStyle=F,K.fillRect(512,0,512,1024),H(K,1,0.14,0.55,0.11,"#232c3b"),H(K,1,0.275,0.55,0.025,"#f4efe2"),H(K,1,0.33,0.55,0.14,"#1f7f95"),H(K,1,0.5,0.55,0.02,"#f4efe2"),H(K,1,0.74,0.55,0.035,"#f4efe2"),H(K,1,0.8,0.55,0.3,"#232c3b"),K.fillStyle="#f4efe2",K.beginPath(),K.arc(J(1,0),L(0.62),46,0,Math.PI*2),K.fill(),K.fillStyle="#e0603f",K.beginPath(),K.arc(J(1,0),L(0.62),30,Math.PI,0),K.fill(),K.restore(),{color:X,rough:N}}function fK(D,$){let Y=GG(),{color:X,rough:N}=EG(),K=new $D(X);K.colorSpace=R0,K.anisotropy=$,K.minFilter=n3;let M=new $D(N);M.anisotropy=$;let J=new Z5({map:K,roughnessMap:M,roughness:1,metalness:0});J.onBeforeCompile=(Q)=>{Object.assign(Q.uniforms,D.uniforms),Q.vertexShader=Q.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      { // win the depth test against the few cm of froth lying on the water
        vec4 pb = projectionMatrix * (mvPosition + vec4(0.0, 0.0, 0.05, 0.0));
        gl_Position.z = pb.z / pb.w * gl_Position.w;
      }`),Q.fragmentShader=Q.fragmentShader.replace("#include <common>",`#include <common>
${D.glsl}`).replace("#include <opaque_fragment>",`{
          // wet gloss: fresnel sky reflection (no env map in the scene)
          vec3 bV = normalize(vViewPosition);
          vec3 bR = reflect(-bV, normal);
          vec3 bRw = normalize((vec4(bR, 0.0) * viewMatrix).xyz);
          float bF = 0.05 + 0.95 * pow(1.0 - saturate(dot(normal, bV)), 5.0);
          outgoingLight += skyColor(normalize(vec3(bRw.x, abs(bRw.y) + 0.02, bRw.z))) * bF * (1.0 - roughnessFactor) * 0.85;
        }
        #include <opaque_fragment>`)};let L=new a7(Y,J);return L.name="rider-board",L.castShadow=!0,L.receiveShadow=!0,{mesh:L,triangles:(Y.getIndex()?.count??0)/3,dispose(){Y.dispose(),J.dispose(),K.dispose(),M.dispose()}}}var H5={chest:new n,hips:new n,valid:!1},z3=0,t5=1,_D=Math.PI*2,wX=(e6.thigh+e6.shin)*0.995,HG=(e6.upperArm+e6.foreArm)*0.995,sB=new n(1,0,0),S0=new n(0,1,0),pK=new n(0,0,1),UG=new O5,CG=new A7,W3=new N3,H7=new n,m3=new n,P2=new n,e3=new n,w0=new n,yK=new n;function _3(D,$,Y,X){return D.setFromEuler(UG.set(Y,$,X,"YXZ"))}function j0(D,$,Y){if(e3.copy($).normalize(),w0.copy(Y).addScaledVector(e3,-Y.dot(e3)),w0.lengthSq()<0.00000001)w0.set(e3.y,e3.z,e3.x).addScaledVector(e3,-(e3.x*e3.y+e3.y*e3.z+e3.z*e3.x));return w0.normalize(),yK.crossVectors(e3,w0),D.setFromRotationMatrix(CG.makeBasis(e3,w0,yK))}var bK=j0(new N3,new n(0,-1,0),pK).invert(),hK=[1,-1].map((D)=>j0(new N3,e6.armRestDir(D),new n(0,0,-1)).invert());function xK(D,$,Y,X,N,K,M){H7.copy($).sub(D);let J=H7.length();if(J<0.0001)H7.set(0,-1,0),J=0.0001;if(H7.multiplyScalar(1/J),J>K)J=K,$.copy(D).addScaledVector(H7,J);let L=I6((Y*Y+J*J-X*X)/(2*Y*J),-1,1),Q=Math.sqrt(1-L*L);if(m3.copy(N).addScaledVector(H7,-N.dot(H7)),m3.lengthSq()<0.00000001)m3.set(H7.y,H7.z,H7.x).addScaledVector(H7,-(H7.x*H7.y+H7.y*H7.z+H7.z*H7.x));m3.normalize(),M.copy(D).addScaledVector(H7,Y*L).addScaledVector(m3,Y*Q)}class e5{hip=new n;hipQ=new N3;spPitch=0;spRoll=0;spTwist=0;headYaw=0;headPitch=0;footP=[new n,new n];footQ=[new N3,new N3];knee=[new n,new n];handP=[new n,new n];elbow=[new n,new n];handAbs=[new n,new n];handAbsW=[0,0];planted=0;clear(){this.hip.set(0,0,0),this.hipQ.set(0,0,0,0),this.spPitch=this.spRoll=this.spTwist=this.headYaw=this.headPitch=this.planted=0;for(let D=0;D<2;D++)this.footP[D].set(0,0,0),this.footQ[D].set(0,0,0,0),this.knee[D].set(0,0,0),this.handP[D].set(0,0,0),this.elbow[D].set(0,0,0),this.handAbs[D].set(0,0,0),this.handAbsW[D]=0;return this}add(D,$){let Y=(X,N)=>{let K=X.x*N.x+X.y*N.y+X.z*N.z+X.w*N.w<0?-$:$;X.x+=N.x*K,X.y+=N.y*K,X.z+=N.z*K,X.w+=N.w*K};this.hip.addScaledVector(D.hip,$),Y(this.hipQ,D.hipQ),this.spPitch+=D.spPitch*$,this.spRoll+=D.spRoll*$,this.spTwist+=D.spTwist*$,this.headYaw+=D.headYaw*$,this.headPitch+=D.headPitch*$,this.planted+=D.planted*$;for(let X=0;X<2;X++)this.footP[X].addScaledVector(D.footP[X],$),Y(this.footQ[X],D.footQ[X]),this.knee[X].addScaledVector(D.knee[X],$),this.handP[X].addScaledVector(D.handP[X],$),this.elbow[X].addScaledVector(D.elbow[X],$),this.handAbs[X].addScaledVector(D.handAbs[X],$*D.handAbsW[X]),this.handAbsW[X]+=D.handAbsW[X]*$;return this}finish(){this.hipQ.normalize();for(let D=0;D<2;D++)if(this.footQ[D].normalize(),this.handAbsW[D]>0.0001)this.handAbs[D].multiplyScalar(1/this.handAbsW[D]);return this}shift(D){this.hip.add(D);for(let $=0;$<2;$++)this.footP[$].add(D),this.handAbs[$].add(D);return this}}var s3={run:0,ride:1,air:2,wipe:3,glide:4,end:5},BG={idle:s3.run,run:s3.run,throw:s3.run,jumpOn:s3.ride,ride:s3.ride,carve:s3.ride,pump:s3.ride,land:s3.ride,stumble:s3.ride,air:s3.air,wipeout:s3.wipe,glide:s3.glide},gK=[10,16,16,14,4,9],FG=1.28,r2=[-0.3,0.13,0.1,-0.25,0.05,-1.95];if(typeof location<"u"){let D=new URLSearchParams(location.search).get("carry");if(D)D.split(",").forEach(($,Y)=>r2[Y]=Number($))}var uK=(D,$,Y,X)=>D+($-D)*(1-Math.exp(-Y*X)),OG=(D)=>D-Math.floor(D),mK=(D,$,Y,X,N)=>{let K=1-N;return K*K*K*D+3*K*K*N*$+3*K*N*N*Y+N*N*N*X};function lK(){let D=null,$=null,Y=null,X=new M2;X.name="rider-root";let N=null,K=14,M=5,J=!0,L=[1,0,0,0,0,0],Q=[new e5,new e5,new e5,new e5,new e5,new e5],H=new e5,Z=new e5,W=!1,F=!0,B=new n,O=new n,U=10,E=0.3,R=new n,q=new N3,C=10,I=0,_=0,G=0,P=0,S=1,z=0,A=0,w=0,V=0,T,y=0,k=0,v=[new n,new n],l=[new n,new n],b=new n,p=new n,d=new n,g=!1,m=new n,a=new N3,c=new N3,f=new A7,E6=new A7,N6=new n,W6=new N3,A6=new A7,h6=new N3,v6=new n,V6=new n,g6=new N3,i=new n(1,1,1),Y6={st:null,time:0,sgn:1,front:z3,speedN:0,crouch:0,trim:0,toe:0,lean:0,depth:0},J6=(t,o6)=>{return H7.set(t,0,o6).applyQuaternion(a),(D?D.water.heightAt(m.x+H7.x,m.z+H7.z,Y6.time):m.y)-m.y},D6=(t,o6,b6,j6,d6,r6)=>{t.footP[o6].set(b6,o3.deckY+e6.ankleH,j6).applyMatrix4(A6),t.footQ[o6].copy(h6).multiply(_3(W3,d6,0,0)),t.knee[o6].set(0,0.15,1).applyQuaternion(t.footQ[o6]).addScaledVector(H7.set(0,0,r6).applyQuaternion(h6),1)},q6=(t,o6,b6,j6,d6,r6)=>{let{sgn:M7,front:T7}=Y6,I7=1-T7;D6(t,T7,M7*0.05,0.22,-M7*0.92,0.04),D6(t,I7,M7*0.075,-0.33,-M7*1.42,0.1);let C7=1-0.75*I;P2.set((Y6.lean*r6+v6.x*0.18)*C7,1,v6.z*0.14*C7).normalize(),t.hip.set(M7*0.02,o3.deckY,-0.07+Y6.trim*0.09).applyMatrix4(A6).addScaledVector(P2,o6),t.hip.x+=M7*d6,t.hipQ.setFromUnitVectors(S0,P2).multiply(_3(W3,b6,j6,0)),t.planted=1},R6=(t)=>{let{sgn:o6,front:b6}=Y6,j6=Y6.st.rider.poseTime,d6=Math.max(Y6.toe,0),r6=Math.max(-Y6.toe,0),M7=_,T7=G,I7=I6(b7(Y6.crouch,Math.min(Y6.crouch,0.5),I)+0.08*Y6.speedN+0.28*M7+0.1*Math.abs(Y6.toe),0,1.1),C7=-o6*(1.12-0.12*r6)+0.2*y;q6(t,b7(0.83,0.63,I7),C7,0.08+0.16*I7,0.04+0.11*I7-0.06*d6+0.05*r6+o6*0.05*T7*Math.sin(j6*13),0.5),t.spPitch=0.12+0.38*I7+0.2*d6-0.1*r6+0.08*Y6.speedN,t.spTwist=o6*(0.5+0.12*d6-0.1*r6)+0.35*y,t.spRoll=-o6*Y6.trim*0.12+0.4*T7*Math.sin(j6*13+1),t.headYaw=I6(-(C7+t.spTwist)+0.5*y,-1.25,1.25),t.headPitch=-0.35*t.spPitch;for(let K7=0;K7<2;K7++){let G7=K7===z3?1:-1,q7=K7===b6,w7=t.handP[K7],p7=I6(Math.max(Y6.speedN*0.9,Math.abs(Y6.lean),T7,I),0,1);if(q7)w7.set(G7*(0.33+0.07*p7),-0.27+0.1*p7,0.17);else w7.set(G7*(0.34+0.08*p7),-0.31+0.09*p7,0.1);if(q7)w7.lerp(H7.set(G7*0.36,-0.04,0.26),d6);else w7.lerp(H7.set(G7*0.3,-0.5,0.3),d6);w7.lerp(H7.set(G7*0.34,-0.1,0.36),r6),w7.lerp(H7.set(G7*0.42,-0.34,q7?0.16:0.04),I*0.8),w7.y-=0.16*(Y6.crouch-0.35)+0.16*M7-0.05*Y6.speedN,w7.x+=G7*0.04*M7,w7.z-=0.07*Y6.speedN;let l7=j6*15+K7*Math.PI;w7.y+=0.26*T7*Math.sin(l7)+0.018*Math.sin(Y6.time*2.3+K7*2.1)*(0.4+Y6.speedN),w7.z+=0.2*T7*Math.cos(l7)+0.014*Math.sin(Y6.time*1.7+K7),t.elbow[K7].set(0,-1,-0.55)}},s=(t)=>{let o6=Y6.sgn,b6=Math.sin(Y6.time*1.3);q6(t,0.8-0.012*b6,-o6*0.95,0.04,0.02,0.4),t.spPitch=0.1,t.spTwist=o6*0.4,t.spRoll=0.02*b6,t.headYaw=o6*0.45,t.headPitch=-0.05;for(let j6=0;j6<2;j6++){let d6=j6===z3?1:-1;t.handP[j6].set(d6*(0.2+0.015*b6),-0.46,0.08),t.elbow[j6].set(d6*0.3,-0.4,-1)}},M6=(t)=>{let{sgn:o6,front:b6}=Y6,j6=Y6.st.board.airTime,d6=p6(0.04,0.3,j6),r6=-o6*1.05;q6(t,b7(0.78,0.43,d6),r6,0.1+0.15*d6,0.03+0.05*d6,0.15);for(let M7=0;M7<2;M7++)t.knee[M7].addScaledVector(H7.set(0,0,M7===b6?0.5:-0.5).applyQuaternion(h6),d6);t.spPitch=0.25+0.45*d6,t.spTwist=o6*0.45,t.headYaw=I6(-(r6+t.spTwist),-1.2,1.2),t.headPitch=0.1*d6;for(let M7=0;M7<2;M7++){let T7=M7===z3?1:-1;if(M7===b6)t.handP[M7].set(T7*0.22,-0.45,0.3),t.handAbs[M7].set(-o6*(o3.halfWidth-0.01),o3.deckY+0.05,0).applyMatrix4(A6),t.handAbsW[M7]=d6*z,t.elbow[M7].set(T7*0.6,-0.3,-0.6);else t.handP[M7].set(T7*0.4,b7(0,0.2,d6),-0.06),t.elbow[M7].set(0,-1,-0.4)}},x=(t)=>{let o6=Y6.sgn,b6=Y6.st.rider.poseTime,j6=Math.max(0,-J6(0,0)),d6=p6(0.45,0.02,j6)*p6(0.08,0.4,b6),r6=p6(2,3,b6)*d6,M7=1-0.85*d6,T7=0.025*Math.sin(Y6.time*2.2),I7=Math.max(0.3-Y6.depth,-0.42)+T7;t.hip.set(0,b7(b7(b7(0.8,0.45,p6(0,0.3,b6)),0.1+T7,d6),I7,r6),0.1*d6),_3(t.hipQ,-o6*0.5*Math.min(b6*2,1)*(1-r6),b7(b7(Math.min(b6*5.5,1.7),1.48,d6),-0.15,r6),0.7*Math.sin(b6*3.2)*(1-d6)),t.spPitch=0.3*Math.sin(b6*9)*M7-0.25*d6*(1-r6)+0.3*r6,t.spTwist=0.4*Math.sin(b6*7+1)*M7,t.headPitch=-0.45*d6*(1-r6)+0.1*r6,t.headYaw=0.5*r6*Math.sin(Y6.time*1.1);for(let C7=0;C7<2;C7++){let K7=C7===z3?1:-1;t.handP[C7].set(K7*(0.36+0.08*d6),0.22+0.2*Math.sin(b6*17+C7*2)*M7+0.1*d6,0.15+0.2*Math.cos(b6*13+C7)*M7),t.handP[C7].lerp(H7.set(K7*0.36,-0.3+0.03*Math.sin(Y6.time*2.6+C7*2),0.26),r6),t.elbow[C7].set(K7*0.4,-0.6,-0.6),H7.set(K7*0.13,-0.66+0.14*Math.sin(b6*15+C7*3)*M7,0.1+0.3*Math.cos(b6*11+C7*3)*M7-0.12*d6),H7.lerp(m3.set(K7*0.2,-0.36,0.5),r6),t.footP[C7].copy(H7.applyQuaternion(t.hipQ)).add(t.hip),t.footQ[C7].copy(t.hipQ).multiply(_3(W3,K7*0.3*r6,b7(0.7,0.2,r6),0)),t.knee[C7].set(K7*(0.2+0.5*r6),0.6*r6,1).applyQuaternion(t.hipQ)}t.planted=0},Q6=(t)=>{let{sgn:o6,front:b6}=Y6;t.hip.set(0,0.98,0),_3(t.hipQ,-o6*0.55,0.12,0),t.spPitch=0.05,t.spTwist=o6*0.25,t.headYaw=o6*0.3,t.headPitch=0.25;for(let j6=0;j6<2;j6++){let d6=j6===z3?1:-1,r6=j6===b6;if(r6)t.handP[j6].set(d6*0.3,-0.16,0.3);else t.handP[j6].set(d6*0.42,-0.1,-0.16);if(t.elbow[j6].set(d6*0.3,-1,-0.6),r6)H7.set(d6*0.1,-0.62,0.42);else H7.set(d6*0.1,-0.5,-0.4);t.footP[j6].copy(H7.applyQuaternion(W3.setFromAxisAngle(S0,-o6*0.25))).add(t.hip),_3(t.footQ[j6],-o6*0.5,r6?0.25:1,0),t.knee[j6].set(0,0,1)}t.planted=0},B6=(t,o6,b6,j6)=>{for(let r6=0;r6<2;r6++){let M7=r6===z3?1:-1,T7=OG(o6+(r6===z3?0:0.5)),I7,C7,K7;if(T7<0.36){let G7=T7/0.36,q7=b7(0.36,-0.5,G7);if(K7=G7<0.15?b7(-0.2,0,G7/0.15):p6(0.5,1,G7),K7>0)I7=e6.ankleH*Math.cos(K7)+0.13*Math.sin(K7),C7=q7+0.13+e6.ankleH*Math.sin(K7)-0.13*Math.cos(K7);else I7=e6.ankleH+0.02*-K7*5,C7=q7}else{let G7=(T7-0.36)/0.64;C7=mK(-0.377,-0.62,0.52,0.36,G7),I7=mK(0.15,0.25+0.42*b6,0.26+0.22*b6,0.095,G7),K7=b7(1,-0.2,p6(0.2,1,G7))}t.footP[r6].set(M7*0.07,b7(I7,e6.ankleH,j6),b7(C7,0,j6)).lerp(H7.set(M7*0.1,e6.ankleH,0),j6),_3(t.footQ[r6],M7*0.12*j6,K7*(1-j6),0),t.knee[r6].set(M7*0.06,0.1,1)}},f6=(t)=>{let o6=Y6.st.rider,b6=Math.hypot(o6.vel.x,o6.vel.z),j6=I6(b6/8,0,1),d6=1-p6(0.3,1.6,b6),r6=o6.stride,M7=Math.cos(_D*r6),T7=Math.sin(_D*r6),I7=P;B6(t,r6,j6,d6);let C7=b7(e6.hipsY-0.06-0.02*j6+0.03*j6*Math.cos(2*_D*r6+0.9),e6.hipsY-0.02,d6)-0.1*I7;t.hip.set(0.012*T7*j6,C7,0.03);let K7=-0.13*j6*M7*(1-d6);_3(t.hipQ,K7,(0.12+0.13*j6)*(1-d6)+0.25*I7,0.05*j6*T7*(1-d6)),t.spPitch=(0.1+0.13*j6)*(1-d6)+0.5*I7,t.spTwist=0.3*j6*M7*(1-d6)-0.25*I7,t.spRoll=-0.04*j6*T7,t.headYaw=-0.5*(t.spTwist+K7),t.headPitch=-(0.18+0.2*j6)*(1-d6)-0.35*I7;let G7=0.5-0.5*M7;t.handP[z3].set(0.05,-0.36,-0.2).lerp(H7.set(-0.05,-0.2,0.27),G7).lerp(H7.set(0.07,-0.5,0.03),d6),t.handP[z3].lerp(H7.set(0.16,-0.4,-0.14),I7),t.elbow[z3].set(0.3,-0.4-0.3*I7,-1),t.handP[t5].set(-0.05,-0.36,-0.2).lerp(H7.set(0.05,-0.2,0.27),1-G7).lerp(H7.set(-0.07,-0.5,0.03),d6),t.handP[t5].lerp(H7.set(-0.04,-0.36,0.44),I7),t.elbow[t5].set(-0.5,-0.4,-1),V6.set(r2[0],r2[1],r2[2]).applyQuaternion(W3.setFromAxisAngle(S0,K7*0.5)).add(t.hip),V6.y+=0.012*Math.cos(2*_D*r6)*j6,_3(g6,r2[3]+0.03*T7*j6,r2[4]+0.03*M7*j6,r2[5]+0.03*T7*j6),H7.set(o3.halfWidth-0.03,o3.y0,0.04).applyQuaternion(g6),m3.set(-(o3.halfWidth-0.03),o3.y0,0.04).applyQuaternion(g6),t.handAbs[t5].copy(H7.y<m3.y?H7:m3).add(V6),t.handAbs[t5].y+=0.06,t.handAbs[t5].x-=0.02,t.handAbsW[t5]=S,t.planted=0},P6=[f6,R6,M6,x,s,(t)=>{let o6=Y6.st.run.ending;if(!o6)return s(t);let b6=Y6.sgn,j6=o6.time;if(o6.reason==="sank"){let K7=J6(0,0),G7=p6(0,0.5,j6),q7=p6(0.85,1.35,j6),w7=p6(0.45,0.7,j6)*(1-q7),p7=p6(0.7,1.1,K7),l7=0.03*Math.sin(Y6.time*2.4)*p7,i6=Math.max(K7-0.08,0.3)-0.3*w7,B7=-b6*b7(1.1,0.75,q7);t.hip.set(0,b7(b7(0.84,i6,G7*G7),e6.hipsY-0.02+l7,q7),0),_3(t.hipQ,B7,b7(-1.2*G7,0.05,q7),0.22*Math.sin(j6*5)*G7*(1-q7)),t.spPitch=b7(-0.25*G7+0.5*w7,0.1,q7),t.spTwist=b6*0.3*(1-q7),t.headPitch=b7(0.45*G7,-0.08,q7),t.headYaw=b6*0.55*q7;let i7=1-p6(0.45,0.7,j6);for(let x7=0;x7<2;x7++){let D3=x7===z3?1:-1,Z3=j6*13+x7*Math.PI,p3=t.handP[x7];p3.set(D3*0.4,0.42,0.12).lerp(H7.set(D3*0.48,0.2+0.3*Math.sin(Z3),0.12+0.3*Math.cos(Z3)),i7),p3.lerp(H7.set(D3*0.5,I6(K7-1.4,-0.5,-0.06)+0.02*Math.sin(Y6.time*2.6+x7*2),0.2+0.05*Math.sin(Y6.time*2.1+x7*2)),q7),t.elbow[x7].set(D3*0.4,-0.7,-0.5),H7.set(D3*0.14,-0.72+0.22*G7,0.1+0.38*G7+0.16*Math.sin(j6*11+x7*3)*G7).applyQuaternion(t.hipQ).add(t.hip),m3.set(D3*0.12,e6.ankleH+p7*0.04*Math.sin(Y6.time*3+x7*Math.PI),0).applyAxisAngle(S0,B7),t.footP[x7].copy(H7).lerp(m3,q7),t.footQ[x7].copy(t.hipQ).multiply(_3(W3,0,0.6,0)).slerp(_3(W3,B7+D3*0.12,0.5*p7,0),q7),t.knee[x7].set(D3*0.1,0.25,1).applyQuaternion(t.hipQ)}t.planted=0;return}let d6=o6.reason!=="stalled",r6=p6(0.62,0.95,j6);B6(t,0.5+(Math.min(j6,1)-0.3)/0.64,d6?0.2:0.42,r6);let M7=p6(0,0.32,j6),T7=d6?0:p6(0,0.18,j6)*(1-p6(0.45,1,j6)),I7=-b6*1.1*(1-M7);t.hip.set(0,e6.hipsY-0.03-0.08*T7-0.03*(1-r6),0.03),_3(t.hipQ,I7,0.08+0.42*T7,0),t.spPitch=0.08+0.45*T7+(d6?0:0.16*r6),t.spTwist=b6*0.4*(1-M7),t.headPitch=d6?-0.12*r6:-0.3*T7+0.22*r6,t.headYaw=d6?0:b6*0.3*r6;let C7=d6&&o6.reason!=="replay"?p6(0.4,0.75,j6)*(1-p6(2.8,3.4,j6)):0;for(let K7=0;K7<2;K7++){let G7=K7===z3?1:-1,q7=t.handP[K7];if(q7.set(G7*0.09,-0.5,0.03),t.elbow[K7].set(G7*0.3,-0.4,-1),q7.lerp(H7.set(G7*0.4,-0.02+0.16*Math.sin(j6*16+K7*Math.PI),0.36),T7),K7===Y6.front&&C7>0)q7.lerp(H7.set(G7*0.2,0.5+0.03*Math.sin(j6*9)*(1-p6(0.8,1.6,j6)),0.1),C7),t.elbow[K7].set(G7*1,-0.2,-0.3)}t.planted=0}],U6=new n,u6=new n,a6=new n,u=new n,j=new n,o=new N3,H6=new N3,L6=new N3,k6=new N3,T6=new N3,G6=new n,X6=new n,w6=new n,r=new n,F6=new n,Z6=new n,y6=new n,m6=new N3,_6=(t)=>{if(!$)return;let o6=$.bones,b6=(j6,d6,r6)=>{let M7=o6[j6];M7.position.copy(d6),M7.quaternion.copy(r6)};if(t.planted>0.5)for(let j6=0;j6<3;j6++)for(let d6=0;d6<2;d6++){U6.set((d6===z3?1:-1)*e6.hipX,-e6.hipDown,0).applyQuaternion(t.hipQ).add(t.hip),H7.copy(t.footP[d6]).sub(U6);let r6=H7.length();if(r6>wX)t.hip.addScaledVector(H7,(r6-wX)/r6)}b6(u7.hips,t.hip,t.hipQ),u6.set(0,e6.spineUp,0).applyQuaternion(t.hipQ).add(t.hip),o.copy(t.hipQ).multiply(_3(W3,t.spTwist*0.35,t.spPitch*0.45,t.spRoll*0.5)),b6(u7.spine,u6,o),a6.set(0,e6.chestUp,0).applyQuaternion(o).add(u6),H6.copy(o).multiply(_3(W3,t.spTwist*0.65,t.spPitch*0.55,t.spRoll*0.5)),b6(u7.chest,a6,H6),u.set(0,e6.neckUp,0).applyQuaternion(H6).add(a6),L6.copy(H6).multiply(_3(W3,t.headYaw*0.4,t.headPitch*0.4,0)),b6(u7.neck,u,L6),j.set(0,e6.headUp,0).applyQuaternion(L6).add(u),k6.copy(L6).multiply(_3(W3,t.headYaw*0.6,t.headPitch*0.6,0)),b6(u7.head,j,k6);for(let j6=0;j6<2;j6++){let d6=j6===z3?1:-1,r6=j6===z3?0:4,M7=j6===z3?0:3,T7=t.handP[j6];P2.copy(T7).add(v[j6]);let I7=I6((P2.y+0.1)/0.45,-0.15,1)*0.32;if(G6.set(d6*e6.clavX,e6.clavUp,0).applyQuaternion(H6).add(a6),T6.copy(H6).multiply(W3.setFromAxisAngle(pK,d6*I7)),b6(u7.clavL+r6,G6,T6),X6.set(d6*e6.shoulderX,e6.shoulderUp,0).applyQuaternion(T6).add(G6),w6.copy(P2).applyQuaternion(H6).add(X6),t.handAbsW[j6]>0)w6.lerp(t.handAbs[j6],I6(t.handAbsW[j6],0,1));y6.copy(t.elbow[j6]).applyQuaternion(H6),xK(X6,w6,e6.upperArm,e6.foreArm,y6,HG,r),j0(m6,H7.copy(r).sub(X6),y6).multiply(hK[j6]),b6(u7.armL+r6,X6,m6),j0(W3,H7.copy(w6).sub(r),y6).multiply(hK[j6]),b6(u7.foreL+r6,r,W3),b6(u7.elbowL+j6,r,m6.slerp(W3,0.5)),b6(u7.handL+r6,w6,W3),U6.set(d6*e6.hipX,-e6.hipDown,0).applyQuaternion(t.hipQ).add(t.hip),Z6.copy(t.footP[j6]),y6.copy(t.knee[j6]),xK(U6,Z6,e6.thigh,e6.shin,y6,wX,F6),j0(m6,H7.copy(F6).sub(U6),y6).multiply(bK),b6(u7.thighL+M7,U6,m6),j0(W3,H7.copy(Z6).sub(F6),y6).multiply(bK),b6(u7.shinL+M7,F6,W3),b6(u7.kneeL+j6,F6,m6.slerp(W3,0.5)),b6(u7.footL+M7,Z6,t.footQ[j6])}},x6=new n,n6=new n,c6=new n,Y7=new n,E7=(t)=>{if(!N||!$)return;if(N.visible=t,!t)return;let o6=N.geometry.getAttribute("position"),b6=N.geometry.getAttribute("normal"),j6=Y6.front===z3?3:0,d6=H7.copy($.bones[u7.footL+j6].position);d6.y+=0.04,d6.applyMatrix4(f);let r6=m3.set(o3.plug[0],o3.plug[1],o3.plug[2]).applyQuaternion(W6).add(N6),M7=d6.distanceTo(r6);if(M7>2.6){N.visible=!1;return}let T7=Math.max(0.04,(1.15-M7)*0.45),I7=P2.copy(d6).add(r6).multiplyScalar(0.5);I7.y=Math.max(Math.min(d6.y,r6.y)-T7,Math.min(d6.y,r6.y)-0.3,N6.y-0.02);let C7=x6,K7=n6,G7=c6,q7=Y7;for(let w7=0;w7<K;w7++){let p7=w7/(K-1),l7=1-p7;if(C7.set(0,0,0).addScaledVector(d6,l7*l7).addScaledVector(I7,2*l7*p7).addScaledVector(r6,p7*p7),K7.set(0,0,0).addScaledVector(d6,-2*l7).addScaledVector(I7,2*l7-2*p7).addScaledVector(r6,2*p7).normalize(),G7.crossVectors(K7,S0),G7.lengthSq()<0.000001)G7.set(1,0,0);G7.normalize(),q7.crossVectors(K7,G7);for(let i6=0;i6<M;i6++){let B7=i6/M*_D,i7=Math.cos(B7),x7=Math.sin(B7),D3=G7.x*i7+q7.x*x7,Z3=G7.y*i7+q7.y*x7,p3=G7.z*i7+q7.z*x7,h=w7*M+i6;o6.setXYZ(h,C7.x+D3*0.006,C7.y+Z3*0.006,C7.z+p3*0.006),b6.setXYZ(h,D3,Z3,p3)}}o6.needsUpdate=!0,b6.needsUpdate=!0};return{name:"rider",init(t){D=t,T=t.water.sample(0,0,0),$=vK(),Y=fK(t.sky,Math.min(8,t.renderer.gl.capabilities.getMaxAnisotropy())),X.add($.mesh);let o6=new Y3,b6=K*M;o6.setAttribute("position",new O3(new Float32Array(b6*3),3)),o6.setAttribute("normal",new O3(new Float32Array(b6*3),3));let j6=[];for(let d6=0;d6<K-1;d6++)for(let r6=0;r6<M;r6++){let M7=d6*M+r6,T7=d6*M+(r6+1)%M;j6.push(M7,M7+M,T7,T7,M7+M,T7+M)}o6.setIndex(j6),N=new a7(o6,new Z5({color:1382428,roughness:0.5,side:A3})),N.frustumCulled=!1,N.castShadow=!1,t.scene.add(X,Y.mesh,N),J=!0,H5.valid=!1},update(t,o6){if(!D||!$||!Y)return;let{rider:b6,board:j6}=t,d6=t.run.ending??null,r6=o6.dt,M7=J;J=!1;for(let i6 of o6.events)if(i6.type==="reset")M7=!0;if(Y6.st=t,Y6.time=o6.time,Y6.sgn=b6.stance==="regular"?1:-1,Y6.front=b6.stance==="regular"?z3:t5,Y6.speedN=I6(j6.speed/12,0,1),Y6.crouch=b6.crouch,Y6.trim=j6.trim,b6.onBoard)m.set(j6.pos.x,j6.pos.y,j6.pos.z);else if(m.set(b6.pos.x,b6.pos.y,b6.pos.z),b6.pose==="wipeout")m.y=Math.max(m.y,D.water.heightAt(m.x,m.z,o6.time)-0.12);else if(d6){let i6=D.water.heightAt(m.x,m.z,o6.time),B7=Math.max(D.water.seabedAt(m.x,m.z),i6-FG);m.y=b7(m.y,B7,d6.reason==="sank"?p6(0.3,0.8,d6.time):p6(0.03,0.3,d6.time))}Y6.depth=Math.max(0,D.water.heightAt(m.x,m.z,o6.time)-D.water.seabedAt(m.x,m.z));let T7=2*Math.atan2(b6.quat.y,b6.quat.w);a.setFromAxisAngle(S0,T7),c.copy(a).invert(),f.compose(m,a,i),E6.copy(f).invert();let I7=j6.attach==="held",C7=d6&&!b6.onBoard&&b6.pose!=="wipeout"?s3.end:BG[b6.pose]??s3.run;if(M7){U=C=10;for(let i6=0;i6<L.length;i6++)L[i6]=i6===C7?1:0;I=b6.pose==="jumpOn"?1:0,_=0,G=b6.pose==="stumble"?1:0,P=b6.pose==="throw"?1:0,S=I7?1:0,z=j6.airborne?1:0,w=y=0;for(let i6=0;i6<2;i6++)v[i6].set(0,0,0),l[i6].set(0,0,0);g=!1,p.set(0,0,0),d.set(0,0,0)}else{if(b6.onBoard&&!W){O.copy(B).sub(m).applyQuaternion(c),U=0,E=I6(0.16+O.length()/6,0.2,0.42);for(let i6=0;i6<L.length;i6++)L[i6]=i6===C7?1:0}if(!I7&&F)R.copy(N6),q.copy(W6),C=0}U+=r6,C+=r6;let K7=(i6,B7,i7)=>M7?B7:uK(i6,B7,i7,r6);I=K7(I,b6.pose==="jumpOn"?1:0,9),_=K7(_,b6.pose==="land"?Math.sin(Math.PI*I6(b6.poseTime/0.4,0,1)):0,22),G=K7(G,Math.max(b6.pose==="stumble"?1:0,b6.onBoard?I6((j6.wobble??0)*1.6,0,1):0),8),P=K7(P,b6.pose==="throw"?1:0,18),S=K7(S,I7?1:0,30),D.water.sample(j6.pos.x,j6.pos.z,o6.time,T),V=K7(V,I7?0:0.03*p6(0.2,0.8,T.foam),10);let G7=j6.pos.y-T.height;if(z=K7(z,j6.airborne?p6(0.05,0.25,j6.airTime)*p6(0.25,0.8,G7):0,12),M7)k=j6.yaw;if(r6>0){let i6=j6.yaw-k;i6=Math.atan2(Math.sin(i6),Math.cos(i6)),y=uK(y,I6(i6/r6,-2,2)*(b6.onBoard?1:0),8,r6),k=j6.yaw}for(let i6=0;i6<L.length;i6++){let B7=i6===C7?1:0;L[i6]=K7(L[i6],B7,B7?gK[i6]:gK[C7])}if(!I7){if(N6.set(j6.pos.x,j6.pos.y,j6.pos.z),W6.set(j6.quat.x,j6.quat.y,j6.quat.z,j6.quat.w),z>0.001)W6.multiply(_3(W3,0,-0.24*z,Y6.sgn*0.3*z));if(!j6.airborne)N6.y+=V;if(d6){if(d6.reason==="sank"){let i6=p6(0,0.25,d6.time)*(1-p6(0.7,1.3,d6.time));W6.multiply(_3(W3,0,0.3*i6,Y6.sgn*0.14*i6)),N6.y+=-0.07*i6+0.012*Math.sin(o6.time*2.3)*p6(1,1.5,d6.time)}else if(d6.reason==="stalled"){let i6=p6(0,0.07,d6.time)*(1-p6(0.1,0.45,d6.time));W6.multiply(_3(W3,0,0.1*i6,0))}}if(C<0.24){let i6=p6(0,0.24,C);H7.copy(R).addScaledVector(m3.set(b6.vel.x,0,b6.vel.z),C),N6.lerpVectors(H7,N6,i6),N6.y+=0.05*Math.sin(Math.PI*i6),W6.copy(W3.copy(q).slerp(W6,p6(0,0.7,i6)))}}A6.compose(N6,W6,i).premultiply(E6),h6.copy(c).multiply(W6),v6.set(0,1,0).applyQuaternion(h6);let q7=b6.onBoard&&!j6.airborne?I6(b6.lean,-1,1):0;if(M7)A=q7;else if(r6>0){let i6=Math.min(r6,0.03333333333333333);w+=(-(A-q7)*110-w*15)*i6,A+=w*i6}Y6.lean=I6(A,-1.2,1.2),Y6.toe=-Y6.sgn*Y6.lean,Z.clear();let w7=0;for(let i6=0;i6<P6.length;i6++){let B7=L[i6];if(B7<0.002)continue;P6[i6](Q[i6].clear()),Z.add(Q[i6],B7),w7+=B7}if(Z.finish(),w7>0&&Math.abs(w7-1)>0.0001){let i6=1/w7;Z.hip.multiplyScalar(i6),Z.spPitch*=i6,Z.spRoll*=i6,Z.spTwist*=i6,Z.headYaw*=i6,Z.headPitch*=i6,Z.planted*=i6;for(let B7=0;B7<2;B7++)Z.footP[B7].multiplyScalar(i6),Z.knee[B7].multiplyScalar(i6),Z.handP[B7].multiplyScalar(i6),Z.elbow[B7].multiplyScalar(i6),Z.handAbsW[B7]*=i6}if(U<E){let i6=U/E,B7=p6(0,1,i6),i7=P2.copy(O).multiplyScalar(1-B7);i7.y+=(0.16+0.06*O.length())*Math.sin(Math.PI*i6);let x7=new n().copy(i7),D3=1-p6(0,0.3,i6),Z3=p6(0.4,1,i6),p3=Q[s3.ride];if(R6(p3.clear()),Z.clear(),D3>0.001){let h=Q[s3.run];f6(h.clear()),h.handAbsW[t5]=0,h.shift(x7),Z.add(h,D3)}Q6(H.clear()),H.shift(x7),Z.add(H,1-D3-Z3),Z.add(p3,Z3),Z.finish(),Z.planted=Z3>0.98?1:0}if(r6>0&&g){let i6=Math.min(r6,0.03333333333333333);if(H7.copy(H5.chest).sub(b).multiplyScalar(1/r6),m3.copy(H7).sub(p).multiplyScalar(1/r6),p.copy(H7),m3.lengthSq()>3600)m3.setLength(60);d.lerp(m3,1-Math.exp(-r6*18)),H7.copy(d).applyQuaternion(c).applyQuaternion(W3.copy(H6).invert());for(let B7=0;B7<2;B7++){let i7=v[B7],x7=l[B7];if(x7.addScaledVector(i7,-130*i6).addScaledVector(x7,-13*i6).addScaledVector(H7,-0.9*i6),i7.addScaledVector(x7,i6),i7.lengthSq()>0.019600000000000003)i7.setLength(0.14)}}if(_6(Z),I7)N6.copy(V6).applyMatrix4(f),W6.copy(a).multiply(g6);if(X.position.copy(m),X.quaternion.copy(a),X.updateMatrixWorld(!0),Y.mesh.position.copy(N6),Y.mesh.quaternion.copy(W6),b.copy(H5.chest),H5.chest.copy(a6).applyMatrix4(f),H5.hips.copy(Z.hip).applyMatrix4(f),!g||M7)b.copy(H5.chest);g=!0,H5.valid=!0,E7(b6.onBoard||b6.pose==="wipeout"||d6!==null);let p7=D.renderer.sunDirection;$.uniforms.uSunView.value.set(p7.x,p7.y,p7.z).transformDirection(D.camera.matrixWorldInverse);let l7=D.renderer.sun;$.uniforms.uRimColor.value.copy(l7.color).multiplyScalar(l7.intensity*0.42),$.uniforms.uGoofy.value=Y6.sgn<0?1:0,$.uniforms.uTime.value=o6.time,$.uniforms.uFlutter.value=I6((b6.onBoard?j6.speed:Math.hypot(b6.vel.x,b6.vel.z))/11,0,1),W=b6.onBoard,F=I7,B.copy(m)},dispose(){if(D&&$&&Y&&N)D.scene.remove(X,Y.mesh,N),N.geometry.dispose(),N.material.dispose(),$.dispose(),Y.dispose();H5.valid=!1,D=null,$=null,Y=null,N=null}}}var RG={menu:"runup",runup:"runup",throw:"runup",mount:"chase",skim:"chase",wave:"wave",air:"air",wipeout:"chase",summary:"summary"},a4=(D)=>Math.atan2(Math.sin(D),Math.cos(D)),t2=(D,$)=>1-Math.exp(-D*$);function dK(){let D=null,$=null,Y=!0,X=0,N=new n,K=new n,M=new n,J=new n,L=new n,Q=new n,H=Math.PI,Z=4,W=1.5,F=h3.camera.fov,B=0,O=-1,U=-1,E,R=0,q=0,C=0,I=-10,_="chase",G=!1,P=0,S=-1,z=1,A=0,w=-1,V=1,T=null,y={az:Math.PI,dist:4,height:1.5,lookUp:0.9,lookAhead:3,fov:55,rate:4},k=(d,g)=>{let m=X<S?P*((S-X)/z):0;if(d>=m)P=d,z=Math.max(g,0.001),S=X+g},v=(d,g)=>{A=d,V=Math.max(g,0.001),w=X+g},l=(d,g,m)=>{let c=D.water.sample(d,g,m,E),f=c.height,E6=c.lip;if(E6&&E6.waveId>=0&&E6.strength>0.05&&g>E6.pos.z-0.7&&g<E6.crestZ+0.4)f=Math.max(f,E6.pos.y+0.15,E6.height);return f},b=(d,g,m)=>{let{rider:a,board:c}=g,f=a.onBoard?c.yaw:0;if(a.onBoard&&!c.airborne&&Math.abs(Math.sin(f))>0.14&&Math.cos(f)>-0.2)O=Math.sign(Math.sin(f));if(d==="wave"){let N6=a.pos.z-2.2,W6=m.sample(a.pos.x+3.2,N6,g.t,E).breaking+E.foam*0.5,A6=m.sample(a.pos.x-3.2,N6,g.t,E).breaking+E.foam*0.5,h6=Math.abs(W6-A6)>0.3?W6<A6?1:-1:O;if(h6!==U&&(Math.abs(W6-A6)>0.3||g.run.phaseTime<0.05))U=h6}else if(d!=="air"||G)U=O},p=(d,g,m)=>{let{rider:a,board:c,run:f,score:E6}=g,N6=a.onBoard?I6(c.speed/12,0,1):0,W6=I6((E6.multiplier-1)/5+E6.flow*0.2,0,1),A6=a.onBoard?c.yaw:0,h6=h3.camera.fov,v6=0,V6=0;for(let g6 of m.waves(g.t))if(g6.crestZ>a.pos.z+1.5){v6=1-I6((g6.crestZ-a.pos.z-4)/30,0,1),V6=Math.min(g6.height,2.5);break}switch(d){case"runup":{let g6=c.attach==="free";y.az=Math.PI+0.05,y.dist=g6?3.1:3.6,y.height=g6?1.25:1.55,y.lookUp=0.92,y.lookAhead=3,y.fov=h6,y.rate=4;break}case"chase":{let g6=f.phase==="wipeout",i=a4(A6);y.az=Math.PI+i*(0.45+0.55*p6(1,2.5,Math.abs(i)))+0.05*Math.cos(i),y.dist=2.65+0.8*N6+0.35*W6+(g6?0.6:0),y.height=1.2+0.15*N6+0.32*V6*v6,y.lookUp=g6?0.25:0.55+0.4*V6*v6,y.lookAhead=g6?0.5:3+3*v6,y.fov=h6+3*N6+7*N6*W6,y.rate=f.phase==="mount"?5:3.2;break}case"wave":{let g6=Math.abs(Math.sin(A6)),i=I6(0.5+0.45*g6,0.5,0.95);y.az=Math.PI-U*i,y.dist=3.9+0.6*N6+0.4*W6,y.height=1.45+0.15*N6,y.lookUp=0.7,y.lookAhead=1.2,y.fov=h6+2+6*N6*W6,y.rate=2.6;break}case"air":{let g6=c.pos.y-m.heightAt(c.pos.x,c.pos.z,g.t),i=Math.max(R,p6(0.9,1.6,g6)*p6(0.45,0.7,c.airTime));R=i,p(_,g,m),y.az=y.az+a4(U*1.25-y.az)*i,y.dist=b7(y.dist,4.7,i),y.height=b7(y.height,-1.1,i),y.lookUp=b7(y.lookUp,0.3,i),y.lookAhead=b7(y.lookAhead,0,i),y.fov=b7(y.fov,h6+7,i),y.rate=b7(3.2,4.6,i),q=i;break}case"orbit":case"summary":{let g6=f.ending??null;y.az=0.85-0.1*(d!=="summary"?g.t:g6?g6.time-e7.state.endingTime:f.phaseTime);let i=!a.onBoard&&(!g6||g6.reason==="sank");y.dist=i?3.5:g6?4:4.3,y.height=i?1.35:g6?1.5:1.7,y.lookUp=i?0.2:g6?0.7:0.78,y.lookAhead=0,y.fov=h6-3,y.rate=g6&&f.phase!=="summary"?2.8:1.8;break}}return A6};return{name:"camera",init(d){if(D=d,Y=!0,E=d.water.sample(0,0,0),typeof location<"u"){let g=new URLSearchParams(location.search).get("cam");if(g){let m=g.split(",").map(Number);if(m.length>=3&&m.every(Number.isFinite))T=m}}},update(d,g){if(!D)return;X=g.time;let{water:m,camera:a}=D,c=g.dt;for(let V6 of g.events)if(V6.type==="reset")Y=!0;else if(V6.type==="land"){let g6=V6.grade;if(C>0.5)I=V6.t;k(g6==="perfect"?0.04:g6==="good"?0.06:g6==="sketchy"?0.1:0.15,g6==="perfect"?0.25:0.4),v(-2.5-3.5*p6(0.7,1.5,V6.airTime??0),0.35)}else if(V6.type==="wipeout")k(0.16,0.55);else if(V6.type==="launch")R=p6(0.7,1,2*V6.vel.y/9.81),v(2+3*R,0.4);else if(V6.type==="judgement"&&V6.what==="mount")k(V6.grade==="perfect"?0.02:0.045,0.22);let f=$??(d.run.ending&&d.run.phase!=="wipeout"?"summary":RG[d.run.phase]);if(f==="chase"||f==="wave")_=f,R=0;if(C=q,q=0,G=Y,Y&&f==="air")R=1;b(f,d,m);let E6=p(f,d,m);if(T)y.az=(T[0]??180)*Math.PI/180,y.height=T[1]??1.4,y.dist=T[2]??3,y.fov=T[3]??40,y.lookUp=T[4]??0.95,y.lookAhead=0;let N6=d.rider.onBoard?d.board.pos:d.rider.pos;if(H5.valid)M.set(H5.hips.x,N6.y,H5.hips.z);else M.set(N6.x,N6.y,N6.z);let W6=y.height;if(f==="air"&&!T&&q>0){let V6=M.x+Math.sin(y.az)*y.dist,g6=M.z+Math.cos(y.az)*y.dist,i=Math.max(-0.85,m.heightAt(V6,g6,g.time)+1-M.y);W6=b7(y.height+1.1*q,i,q)}if(Y)N.copy(M),H=y.az,Z=y.dist,W=W6,F=y.fov;else if(c>0){let V6=t2(14,c);N.x+=(M.x-N.x)*V6,N.z+=(M.z-N.z)*V6,N.y+=(M.y-N.y)*t2(f==="air"?9:6,c);let g6=t2(y.rate,c);H=a4(H+a4(y.az-H)*t2(y.rate*(f==="air"?1:0.3+0.7*p6(0.2,1.6,X-I)),c)),Z+=(y.dist-Z)*g6,W+=(W6-W)*g6,F+=(y.fov-F)*t2(3,c)}if(J.set(N.x+Math.sin(E6)*y.lookAhead,N.y+y.lookUp,N.z+Math.cos(E6)*y.lookAhead),Y)K.copy(J);else if(c>0)K.lerp(J,t2(7,c));L.set(N.x+Math.sin(H)*Z,N.y+W,N.z+Math.cos(H)*Z);let A6=l(L.x,L.z,g.time)+0.45-L.y;if(!T){let V6=N.y+0.9;for(let g6=1;g6<=5;g6++){let i=g6*0.15;Q.set(b7(L.x,N.x,i),0,b7(L.z,N.z,i));let Y6=l(Q.x,Q.z,g.time)+0.22;A6=Math.max(A6,(Y6-V6*i)/(1-i)-L.y)}}if(A6=Math.max(0,A6),Y)B=A6;else if(c>0)B+=(A6-B)*t2(A6>B?16:2.2,c);L.y+=Math.max(B,A6>B?b7(B,A6,0.5):B),L.y=Math.max(L.y,l(L.x,L.z,g.time)+0.3),Y=!1,a.position.copy(L);let h6=0;if(g.time<S){let V6=P*p6(0,1,(S-g.time)/z),g6=g.time;a.position.x+=(Math.sin(g6*61.3)+0.6*Math.sin(g6*127.1+1.3))*V6*0.6,a.position.y+=(Math.sin(g6*79.7+0.7)+0.6*Math.sin(g6*143.3+2.1))*V6*0.6,h6=Math.sin(g6*53.9+0.4)*V6*0.22}if(a.up.set(0,1,0),a.lookAt(K),h6!==0)a.rotateZ(h6);let v6=I6(F+(g.time<w?A*p6(0,1,(w-g.time)/V):0),25,85);if(Math.abs(a.fov-v6)>0.01)a.fov=v6,a.updateProjectionMatrix()},shake(d,g){k(d,g)},punchFov(d,g){v(d,g)},setMode(d){$=d},dispose(){D=null}}}var D2=1/h3.sim.hz,qG=new f7;function _G(){let D=(Y)=>Y.preventDefault(),$={passive:!1};for(let Y of["gesturestart","gesturechange","gestureend","contextmenu","dblclick","selectstart","dragstart"])document.addEventListener(Y,D,$);document.addEventListener("touchmove",D,$),document.addEventListener("touchstart",(Y)=>{if(!(Y.target instanceof HTMLElement&&Y.target.closest("button, input")))Y.preventDefault()},$)}async function PG(){let D=K1(location.search),$=document.getElementById("game"),Y=document.getElementById("hud");_G();let X=oY[D.quality??$1()],N=D.phase?null:ZX(location.hash),K=N?await u1(N):null;if(N&&!K)history.replaceState(null,"",location.pathname+location.search);let M=K?K.seed:D.seed,J=K?K.spot:h3.world.defaultSpot,L=O1(M,E1(M,J)),Q={sample:0,lipAt:0};{let X6=L.sample.bind(L);L.sample=(r,F6,Z6,y6)=>{return Q.sample++,X6(r,F6,Z6,y6)};let w6=L.lipAt?.bind(L);if(w6)L.lipAt=(r,F6,Z6,y6)=>{return Q.lipAt++,w6(r,F6,Z6,y6)}}let H={water:L,seed:M,spot:J},Z=z1(H),W=Z.state,F=()=>D.autopilot?q1(H):p1($),B=K?null:F(),O=K?"replay":"play",U=K?LX(K,Z):null,E=f1(Z),R=[],q=0,C=!1,I=!1,_=D.freeze?D.warmup:0,G=!1,P=!0,S=[],z=0,A=[],w=structuredClone(W),V=structuredClone(W),T=()=>{w.t=W.t,Object.assign(w.board.pos,W.board.pos),Object.assign(w.board.quat,W.board.quat),Object.assign(w.rider.pos,W.rider.pos),Object.assign(w.rider.quat,W.rider.quat)},y=()=>{for(let X6 of W.events){R.push(X6);let w6=d.eventCounts;if(w6)w6[X6.type]=(w6[X6.type]??0)+1;if(X6.type==="phase")d.phaseLog.push({phase:X6.to,t:X6.t,frame:d.frame});else if(X6.type==="reset")T()}},k=WK($,X);if(D.dpr)k.setDprOverride?.(D.dpr);let v=J1(),l=0,b=0,p={sample:0,lipAt:0},d=M1(D,{getState:()=>W,setPhase(X6,w6){if(E.cancel(),Z.setPhase(X6,w6),y(),T(),q=0,d.ready=!1,D.freeze)_=D.warmup;return new Promise((r)=>S.push(r))},setPaused:(X6)=>{C=X6},renderStats:()=>k.stats(),advance(X6){return z+=Math.max(0,Math.floor(X6)),z>0?new Promise((w6)=>A.push(w6)):Promise.resolve()}}),g=[],m={track(X6,w6){return g.push(X6.catch((r)=>d.errors.push(`asset ${w6??"?"}: ${String(r)}`))),X6}},a=GK(),c=AK(),f=dK(),E6=[a,CK(),RK(),FK(),lK(),c,f],N6={renderer:k,scene:k.scene,camera:k.camera,water:L,sky:a.shader,particles:c,quality:X,assets:m,seed:M},W6={modules:{},firstFrame:0,ready:0},A6=/[?&]gpu(sync)?=/.test(location.search),h6=/[?&]gpusync=1/.test(location.search),v6=0,V6=new Uint8Array(4),g6=new Set((new URLSearchParams(location.search).get("hide")??"").split(",").filter(Boolean)),i=[],Y6=document.getElementById("boot"),J6=0;for(let X6 of E6){Y6?.style.setProperty("--p",`${Math.round(++J6/(E6.length+2)*100)}%`),await new Promise((F6)=>setTimeout(F6,0));let w6=performance.now(),r=new Set(k.scene.children);if(await X6.init(N6),g6.has(X6.name)){for(let F6 of k.scene.children)if(!r.has(F6))i.push(F6)}if(A6)k.gl.getContext().readPixels(0,0,1,1,6408,5121,V6);W6.modules[X6.name]=performance.now()-w6}{let X6=performance.now();Y6?.style.setProperty("--p","92%");let w6=new B3(1,1,{type:b3}),r=k.gl.getRenderTarget();k.gl.setRenderTarget(w6);try{await k.gl.compileAsync(k.scene,k.camera)}catch{}k.gl.setRenderTarget(r),w6.dispose(),W6.modules.compile=performance.now()-X6}let D6=()=>Math.min(window.devicePixelRatio||1,k.quality.dprCap),q6=(X6)=>{if(X6===X.tier)return;X=oY[X6],N6.quality=X,k.setQuality(X);for(let w6 of E6)w6.onQualityChange?.(X)},R6=L1({maxDpr:D6,setDpr:(X6)=>k.setDprOverride?.(X6>=D6()-0.01?null:X6),tier:()=>X.tier,setTier:q6},{enabled:D.adapt!==!1&&!D.dpr&&!!k.setDprOverride,tierPinned:D.quality!==null}),s=JK();if(await s.init(Y),D.nohud)s.setVisible(!1);let M6=o1(),x=s1();if(document.fonts?.ready)m.track(document.fonts.ready,"fonts");if(W.t=D.t,K)Z.setReplay?.(!0),Z.restart(M,K.startT),W.rider.stance=K.stance;else if(D.phase)Z.setPhase(D.phase,D.t);else Z.restart(M),E.begin();y(),w=structuredClone(W),V=structuredClone(W);let Q6=()=>{if(C)C=!1,M6.resume();y(),T(),q=0},B6=()=>{if(!U||U.done)return;while(!U.done)U.step(D2);Q6()};if(K)s.setReplay?.({name:K.name,total:K.summary.total});else if(N)s.callout("THAT REPLAY LINK IS NOT VALID","warn",3);s.setShare?.(async(X6)=>{let w6=E.last;if(!w6)return null;let r=await WX({...w6,name:X6});return{url:`${location.origin}${location.pathname}#r=${r}`,title:"Skimline",text:m1(w6.summary)}}),s.onAction((X6)=>{switch(X6){case"pause":C=!0,M6.suspend();break;case"resume":C=!1,M6.resume();break;case"restart":case"skip":if(O==="replay"){if(X6==="skip")B6();break}Z.restart(),E.begin(),Q6();break;case"watch":if(O!=="replay"||!K)break;U=LX(K,Z),Z.restart(M,K.startT),W.rider.stance=K.stance,Q6();break;case"beat":if(O!=="replay"||!K)break;O="challenge",U=null,Z.setReplay?.(!1),B??=F(),s.setReplay?.(null),s.setChallenge?.({name:K.name,total:K.summary.total}),Z.restart(M,K.startT),E.begin(),Q6();break;default:break}}),window.addEventListener("keydown",(X6)=>{if(O==="replay"&&X6.key==="Enter"&&!(X6.target instanceof HTMLInputElement))B6()}),window.addEventListener("hashchange",()=>{let X6=ZX(location.hash);if(X6&&X6!==N)location.reload()}),d.replay=()=>({mode:O,tick:U?.tick??0,ticks:K?.frames.length??0,done:U?.done??!1,soft:U?.stats.soft??0,hard:U?.stats.hard??0});let f6=null,$6=()=>void M6.unlock();window.addEventListener("pointerup",$6,{once:!0}),window.addEventListener("touchend",$6,{once:!0});let P6=()=>P=!0;window.addEventListener("resize",P6),window.addEventListener("orientationchange",P6),window.visualViewport?.addEventListener("resize",P6),document.addEventListener("visibilitychange",()=>{if(document.hidden)M6.suspend();else if(!C)M6.resume();H6=performance.now(),q=0,R6.reset(),v.reset()}),window.addEventListener("pageshow",(X6)=>{if(!X6.persisted)return;H6=performance.now(),q=0,P=!0,R6.reset()}),k.onContextLost(()=>{I=!0,l++,M6.suspend()}),k.onContextRestored(()=>{I=!1,b++,P=!0,H6=performance.now(),q=0;for(let X6 of E6)X6.onContextRestored?.();if(!C&&!document.hidden)M6.resume();R6.reset()});let U6=D.stats?Q1():null,u6=new f7;d.perf=()=>{let X6=k.gl.getDrawingBufferSize(u6);return{tier:X.tier,dpr:k.gl.getPixelRatio(),width:X6.x,height:X6.y,adaptive:R6.status(),frame:{p50:v.interval(0.5),p95:v.interval(0.95),p99:v.interval(0.99),max:v.interval(1),mean:v.meanInterval(),n:v.count()},cpu:{p50:v.cpu(0.5),p95:v.cpu(0.95),mean:v.meanCpu()},gpu:k.gpuTimes?.()??null,waterCalls:{...p},contextLost:l,contextRestored:b,boot:W6}},d.setTier=(X6)=>{q6(X6),R6.reset()},d.loseContext=async(X6=500)=>{let w6=k.gl.getContext().getExtension("WEBGL_lose_context");if(!w6)return!1;let r=d.frame;w6.loseContext(),await new Promise((Z6)=>setTimeout(Z6,X6)),w6.restoreContext();let F6=performance.now();while(performance.now()-F6<1e4)if(await new Promise((Z6)=>setTimeout(Z6,50)),!I&&d.frame>r+5)return!0;return!1};let a6=-1,u=()=>{if(a6===g.length)return;let X6=g.length;a6=X6,G=!1,Promise.all(g).then(()=>{if(g.length===X6)G=!0;else u()})},j={frame:0,time:W.t,dt:0,alpha:1,events:R,frozen:D.freeze,paused:!1,width:1,height:1,dpr:1},o=j,H6=performance.now(),L6=0,k6=H6;function T6(){if(T(),U)U.step(D2);else if(B)E.step(D2,B.poll(W.t,W));if(y(),D.replaydemo&&E.last&&E.last!==f6){let X6=f6=E.last;WX({...X6,name:D.replayName??""}).then((w6)=>{d.shareUrl=`${location.origin}${location.pathname}#r=${w6}`,console.log(`share ${d.shareUrl}`)})}}function G6(X6){requestAnimationFrame(G6);let w6=X6-H6,r=Math.min(w6/1000,0.1);if(H6=X6,I)return;let F6=performance.now();if(Q.sample=0,Q.lipAt=0,P)P=!1,k.resize();u();let Z6=0,y6=1;if(D.freeze){if(_>0)Z6=D2}else if(!C){Z6=(D.manual?z>0?D2:0:r)*D.timescale*W.timeScale,q+=Z6;let n6=0,c6=h3.sim.maxSteps*Math.ceil(D.timescale);while(q>=D2&&n6<c6)T6(),q-=D2,n6++;if(q>=D2)q=0;y6=q/D2}N1(w,W,D.freeze||C?1:y6,V);let m6=k.gl.getDrawingBufferSize(qG);o.frame=d.frame,o.time=V.t,o.dt=Z6,o.alpha=y6,o.events=R,o.paused=C,o.dpr=k.gl.getPixelRatio(),o.width=m6.x/o.dpr,o.height=m6.y/o.dpr,L.updateUniforms(j.time);for(let x6 of E6)x6.update(V,j);for(let x6 of i)x6.visible=!1;if(s.update(V,j),M6.update(V,j),x.update(V,j),k.render(j,V.rider.pos),h6){let x6=performance.now();k.gl.getContext().readPixels(0,0,1,1,6408,5121,V6),v6=performance.now()-x6}if(R=[],d.frame++,z>0&&--z===0){let x6=A;A=[];for(let n6 of x6)n6()}if(L6++,X6-k6>=1000)d.fps=L6*1000/(X6-k6),L6=0,k6=X6;p.sample=Q.sample,p.lipAt=Q.lipAt;let _6=performance.now()-F6-v6;if(v.push(w6,_6),d.perfLog?.push(w6,_6,v6),!W6.firstFrame)W6.firstFrame=X6;if(!C&&!D.freeze)R6.frame(w6);if(U6){let x6=k.stats();U6.update({fps:d.fps,frame:d.frame,stats:v,tier:X.tier,dpr:o.dpr,width:m6.x,height:m6.y,adaptive:R6.status(),...x6,gpu:k.gpuTimes?.()??null,phase:`${V.run.phase} t=${V.t.toFixed(1)}`,extra:`water ${Q.sample}/${Q.lipAt}`})}if(D.freeze&&_>0)_--;else if(!d.ready&&G){if(d.ready=!0,!W6.ready)W6.ready=performance.now();Y6?.remove(),AG();let x6=S;S=[];for(let n6 of x6)n6()}}requestAnimationFrame(G6)}function AG(){if(!document.querySelector('meta[name="skim-sw"]')||!("serviceWorker"in navigator))return;if(location.protocol!=="https:"&&location.hostname!=="localhost"&&location.hostname!=="127.0.0.1")return;navigator.serviceWorker.register("./sw.js").catch(()=>{})}PG().catch((D)=>{let $=String(D?.stack??D);console.error($),document.getElementById("boot")?.remove();let Y=document.getElementById("fatal");if(Y)Y.textContent=/WebGL2/i.test($)?`Skimline needs WebGL 2 (iOS 15+ Safari, current Chrome/Firefox/Edge).

`+$:$});

//# debugId=62067786C60A25A264756E2164756E21
//# sourceMappingURL=chunk-qhdzz94e.js.map
