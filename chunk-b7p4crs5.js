var ZN="187";var GN=0,q$=1,EN=2;var S2=1,HN=2,B0=3,F0=0,c3=1,V3=2,q5=0,d0=1,_$=2,P$=3,A$=4,d5=5;var L2=100,UN=101,CN=102,BN=103,FN=104,ON=200,Z5=201,RN=202,qN=203,_N=204,c5=205,PN=206,AN=207,VN=208,IN=209,kN=210,TN=211,zN=212,SN=213,wN=214,jN=0,vN=1,fN=2,V$=3,yN=4,bN=5,hN=6,xN=7,gN=0,uN=1,mN=2,z5=0,I$=1,k$=2,T$=3,c0=4,z$=5,n0=6,S$=7;var i0=301,O0=302,iD=303,oD=304,Q2=1000,n5=1001,pN=1002,_5=1003,lN=1004;var o0=1005;var Z3=1006,sD=1007;var n3=1008;var B3=1009,dN=1010,cN=1011,s0=1012,w$=1013,W2=1014,P5=1015,x3=1016,j$=1017,v$=1018,w2=1020,nN=35902,iN=35899,oN=1021,sN=1022,q3=1023,R0=1026,Z2=1027,aN=1028,f$=1029,j2=1030,y$=1031;var b$=1033,aD=33776,rD=33777,tD=33778,eD=33779,h$=35840,x$=35841,g$=35842,u$=35843,m$=36196,p$=37492,l$=37496,d$=37488,c$=37489,D4=37490,n$=37491,i$=37808,o$=37809,s$=37810,a$=37811,r$=37812,t$=37813,e$=37814,DY=37815,$Y=37816,YY=37817,XY=37818,NY=37819,KY=37820,MY=37821,JY=36492,LY=36494,QY=36495,WY=36283,ZY=36284,$4=36285,GY=36286;var EY=0,rN=1,v2="",q0="srgb",HY="srgb-linear",UY="linear",Q3="srgb";var tN=512,eN=513,D8=514,CY=515,$8=516,Y8=517,BY=518,FY=519;var f2=35048;var OY="300 es",RY=2000;function nK(D){for(let $=D.length-1;$>=0;--$)if(D[$]>=65535)return!0;return!1}function iK(D){return ArrayBuffer.isView(D)&&!(D instanceof DataView)}function p0(D){return document.createElementNS("http://www.w3.org/1999/xhtml",D)}function X8(){let D=p0("canvas");return D.style.display="block",D}var fX={},U0=null;function l0(...D){let $="THREE."+D.shift();if(U0)U0("log",$,...D);else console.log($,...D)}function N8(D){let $=D[0];if(typeof $==="string"&&$.startsWith("TSL:")){let Y=D[1];if(Y&&Y.isStackTrace)D[0]+=" "+Y.getLocation();else D[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return D}function S7(...D){D=N8(D);let $="THREE."+D.shift();if(U0)U0("warn",$,...D);else{let Y=D[0];if(Y&&Y.isStackTrace)console.warn(Y.getError($));else console.warn($,...D)}}function f7(...D){D=N8(D);let $="THREE."+D.shift();if(U0)U0("error",$,...D);else{let Y=D[0];if(Y&&Y.isStackTrace)console.error(Y.getError($));else console.error($,...D)}}function m0(...D){let $=D.join(" ");if($ in fX)return;fX[$]=!0,S7(...D)}function K8(D,$,Y){return new Promise(function(X,N){function K(){switch(D.clientWaitSync($,D.SYNC_FLUSH_COMMANDS_BIT,0)){case D.WAIT_FAILED:N();break;case D.TIMEOUT_EXPIRED:setTimeout(K,Y);break;default:X()}}setTimeout(K,Y)})}var M8={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class i5{addEventListener(D,$){if(this._listeners===void 0)this._listeners={};let Y=this._listeners;if(Y[D]===void 0)Y[D]=[];if(Y[D].indexOf($)===-1)Y[D].push($)}hasEventListener(D,$){let Y=this._listeners;if(Y===void 0)return!1;return Y[D]!==void 0&&Y[D].indexOf($)!==-1}removeEventListener(D,$){let Y=this._listeners;if(Y===void 0)return;let X=Y[D];if(X!==void 0){let N=X.indexOf($);if(N!==-1)X.splice(N,1)}}dispatchEvent(D){let $=this._listeners;if($===void 0)return;let Y=$[D.type];if(Y!==void 0){D.target=this;let X=Y.slice(0);for(let N=0,K=X.length;N<K;N++)X[N].call(this,D);D.target=null}}}var l3=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var r4=Math.PI/180,nD=180/Math.PI;function G2(){let D=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Y=Math.random()*4294967295|0,X=Math.random()*4294967295|0;return(l3[D&255]+l3[D>>8&255]+l3[D>>16&255]+l3[D>>24&255]+"-"+l3[$&255]+l3[$>>8&255]+"-"+l3[$>>16&15|64]+l3[$>>24&255]+"-"+l3[Y&63|128]+l3[Y>>8&255]+"-"+l3[Y>>16&255]+l3[Y>>24&255]+l3[X&255]+l3[X>>8&255]+l3[X>>16&255]+l3[X>>24&255]).toLowerCase()}function r7(D,$,Y){return Math.max($,Math.min(Y,D))}function oK(D,$){return(D%$+$)%$}function t4(D,$,Y){return(1-Y)*D+Y*$}function J8(D){return Math.pow(2,Math.floor(Math.log(D)/Math.LN2))}function Y4(D){switch(D.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function L8(D,$){if($.constructor===Float32Array)return D;let Y=Y4($);if(Y===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(D/Y,-1)}function Q8(D,$){if($.constructor===Float32Array)return D;let Y=Y4($);if(Y===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(D*Y)}class x7{static{this.prototype.isVector2=!0}constructor(D=0,$=0){this.x=D,this.y=$}get width(){return this.x}set width(D){this.x=D}get height(){return this.y}set height(D){this.y=D}set(D,$){return this.x=D,this.y=$,this}setScalar(D){return this.x=D,this.y=D,this}setX(D){return this.x=D,this}setY(D){return this.y=D,this}setComponent(D,$){switch(D){case 0:this.x=$;break;case 1:this.y=$;break;default:throw Error("THREE.Vector2: index is out of range: "+D)}return this}getComponent(D){switch(D){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+D)}}clone(){return new this.constructor(this.x,this.y)}copy(D){return this.x=D.x,this.y=D.y,this}add(D){return this.x+=D.x,this.y+=D.y,this}addScalar(D){return this.x+=D,this.y+=D,this}addVectors(D,$){return this.x=D.x+$.x,this.y=D.y+$.y,this}addScaledVector(D,$){return this.x+=D.x*$,this.y+=D.y*$,this}sub(D){return this.x-=D.x,this.y-=D.y,this}subScalar(D){return this.x-=D,this.y-=D,this}subVectors(D,$){return this.x=D.x-$.x,this.y=D.y-$.y,this}multiply(D){return this.x*=D.x,this.y*=D.y,this}multiplyScalar(D){return this.x*=D,this.y*=D,this}divide(D){return this.x/=D.x,this.y/=D.y,this}divideScalar(D){return this.multiplyScalar(1/D)}applyMatrix3(D){let $=this.x,Y=this.y,X=D.elements;return this.x=X[0]*$+X[3]*Y+X[6],this.y=X[1]*$+X[4]*Y+X[7],this}min(D){return this.x=Math.min(this.x,D.x),this.y=Math.min(this.y,D.y),this}max(D){return this.x=Math.max(this.x,D.x),this.y=Math.max(this.y,D.y),this}clamp(D,$){return this.x=r7(this.x,D.x,$.x),this.y=r7(this.y,D.y,$.y),this}clampScalar(D,$){return this.x=r7(this.x,D,$),this.y=r7(this.y,D,$),this}clampLength(D,$){let Y=this.length();return this.divideScalar(Y||1).multiplyScalar(r7(Y,D,$))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(D){return this.x*D.x+this.y*D.y}cross(D){return this.x*D.y-this.y*D.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(D){let $=Math.sqrt(this.lengthSq()*D.lengthSq());if($===0)return Math.PI/2;let Y=this.dot(D)/$;return Math.acos(r7(Y,-1,1))}distanceTo(D){return Math.sqrt(this.distanceToSquared(D))}distanceToSquared(D){let $=this.x-D.x,Y=this.y-D.y;return $*$+Y*Y}manhattanDistanceTo(D){return Math.abs(this.x-D.x)+Math.abs(this.y-D.y)}setLength(D){return this.normalize().multiplyScalar(D)}lerp(D,$){return this.x+=(D.x-this.x)*$,this.y+=(D.y-this.y)*$,this}lerpVectors(D,$,Y){return this.x=D.x+($.x-D.x)*Y,this.y=D.y+($.y-D.y)*Y,this}equals(D){return D.x===this.x&&D.y===this.y}fromArray(D,$=0){return this.x=D[$],this.y=D[$+1],this}toArray(D=[],$=0){return D[$]=this.x,D[$+1]=this.y,D}fromBufferAttribute(D,$){return this.x=D.getX($),this.y=D.getY($),this}rotateAround(D,$){let Y=Math.cos($),X=Math.sin($),N=this.x-D.x,K=this.y-D.y;return this.x=N*Y-K*X+D.x,this.y=N*X+K*Y+D.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class J3{constructor(D=0,$=0,Y=0,X=1){this.isQuaternion=!0,this._x=D,this._y=$,this._z=Y,this._w=X}static slerpFlat(D,$,Y,X,N,K,M){let J=Y[X+0],L=Y[X+1],Q=Y[X+2],H=Y[X+3],Z=N[K+0],W=N[K+1],B=N[K+2],C=N[K+3];if(H!==C||J!==Z||L!==W||Q!==B){let R=J*Z+L*W+Q*B+H*C;if(R<0)Z=-Z,W=-W,B=-B,C=-C,R=-R;let U=1-M;if(R<0.9995){let E=Math.acos(R),O=Math.sin(E);U=Math.sin(U*E)/O,M=Math.sin(M*E)/O,J=J*U+Z*M,L=L*U+W*M,Q=Q*U+B*M,H=H*U+C*M}else{J=J*U+Z*M,L=L*U+W*M,Q=Q*U+B*M,H=H*U+C*M;let E=1/Math.sqrt(J*J+L*L+Q*Q+H*H);J*=E,L*=E,Q*=E,H*=E}}D[$]=J,D[$+1]=L,D[$+2]=Q,D[$+3]=H}static multiplyQuaternionsFlat(D,$,Y,X,N,K){let M=Y[X],J=Y[X+1],L=Y[X+2],Q=Y[X+3],H=N[K],Z=N[K+1],W=N[K+2],B=N[K+3];return D[$]=M*B+Q*H+J*W-L*Z,D[$+1]=J*B+Q*Z+L*H-M*W,D[$+2]=L*B+Q*W+M*Z-J*H,D[$+3]=Q*B-M*H-J*Z-L*W,D}get x(){return this._x}set x(D){this._x=D,this._onChangeCallback()}get y(){return this._y}set y(D){this._y=D,this._onChangeCallback()}get z(){return this._z}set z(D){this._z=D,this._onChangeCallback()}get w(){return this._w}set w(D){this._w=D,this._onChangeCallback()}set(D,$,Y,X){return this._x=D,this._y=$,this._z=Y,this._w=X,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(D){return this._x=D.x,this._y=D.y,this._z=D.z,this._w=D.w,this._onChangeCallback(),this}setFromEuler(D,$=!0){let{_x:Y,_y:X,_z:N,_order:K}=D,M=Math.cos,J=Math.sin,L=M(Y/2),Q=M(X/2),H=M(N/2),Z=J(Y/2),W=J(X/2),B=J(N/2);switch(K){case"XYZ":this._x=Z*Q*H+L*W*B,this._y=L*W*H-Z*Q*B,this._z=L*Q*B+Z*W*H,this._w=L*Q*H-Z*W*B;break;case"YXZ":this._x=Z*Q*H+L*W*B,this._y=L*W*H-Z*Q*B,this._z=L*Q*B-Z*W*H,this._w=L*Q*H+Z*W*B;break;case"ZXY":this._x=Z*Q*H-L*W*B,this._y=L*W*H+Z*Q*B,this._z=L*Q*B+Z*W*H,this._w=L*Q*H-Z*W*B;break;case"ZYX":this._x=Z*Q*H-L*W*B,this._y=L*W*H+Z*Q*B,this._z=L*Q*B-Z*W*H,this._w=L*Q*H+Z*W*B;break;case"YZX":this._x=Z*Q*H+L*W*B,this._y=L*W*H+Z*Q*B,this._z=L*Q*B-Z*W*H,this._w=L*Q*H-Z*W*B;break;case"XZY":this._x=Z*Q*H-L*W*B,this._y=L*W*H-Z*Q*B,this._z=L*Q*B+Z*W*H,this._w=L*Q*H+Z*W*B;break;default:S7("Quaternion: .setFromEuler() encountered an unknown order: "+K)}if($===!0)this._onChangeCallback();return this}setFromAxisAngle(D,$){let Y=$/2,X=Math.sin(Y);return this._x=D.x*X,this._y=D.y*X,this._z=D.z*X,this._w=Math.cos(Y),this._onChangeCallback(),this}setFromRotationMatrix(D){let $=D.elements,Y=$[0],X=$[4],N=$[8],K=$[1],M=$[5],J=$[9],L=$[2],Q=$[6],H=$[10],Z=Y+M+H;if(Z>0){let W=0.5/Math.sqrt(Z+1);this._w=0.25/W,this._x=(Q-J)*W,this._y=(N-L)*W,this._z=(K-X)*W}else if(Y>M&&Y>H){let W=2*Math.sqrt(1+Y-M-H);this._w=(Q-J)/W,this._x=0.25*W,this._y=(X+K)/W,this._z=(N+L)/W}else if(M>H){let W=2*Math.sqrt(1+M-Y-H);this._w=(N-L)/W,this._x=(X+K)/W,this._y=0.25*W,this._z=(J+Q)/W}else{let W=2*Math.sqrt(1+H-Y-M);this._w=(K-X)/W,this._x=(N+L)/W,this._y=(J+Q)/W,this._z=0.25*W}return this._onChangeCallback(),this}setFromUnitVectors(D,$){let Y=D.dot($)+1;if(Y<0.00000001)if(Y=0,Math.abs(D.x)>Math.abs(D.z))this._x=-D.y,this._y=D.x,this._z=0,this._w=Y;else this._x=0,this._y=-D.z,this._z=D.y,this._w=Y;else this._x=D.y*$.z-D.z*$.y,this._y=D.z*$.x-D.x*$.z,this._z=D.x*$.y-D.y*$.x,this._w=Y;return this.normalize()}angleTo(D){return 2*Math.acos(Math.abs(r7(this.dot(D),-1,1)))}rotateTowards(D,$){let Y=this.angleTo(D);if(Y===0)return this;let X=Math.min(1,$/Y);return this.slerp(D,X),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(D){return this._x*D._x+this._y*D._y+this._z*D._z+this._w*D._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let D=this.length();if(D===0)this._x=0,this._y=0,this._z=0,this._w=1;else D=1/D,this._x=this._x*D,this._y=this._y*D,this._z=this._z*D,this._w=this._w*D;return this._onChangeCallback(),this}multiply(D){return this.multiplyQuaternions(this,D)}premultiply(D){return this.multiplyQuaternions(D,this)}multiplyQuaternions(D,$){let{_x:Y,_y:X,_z:N,_w:K}=D,M=$._x,J=$._y,L=$._z,Q=$._w;return this._x=Y*Q+K*M+X*L-N*J,this._y=X*Q+K*J+N*M-Y*L,this._z=N*Q+K*L+Y*J-X*M,this._w=K*Q-Y*M-X*J-N*L,this._onChangeCallback(),this}slerp(D,$){let{_x:Y,_y:X,_z:N,_w:K}=D,M=this.dot(D);if(M<0)Y=-Y,X=-X,N=-N,K=-K,M=-M;let J=1-$;if(M<0.9995){let L=Math.acos(M),Q=Math.sin(L);J=Math.sin(J*L)/Q,$=Math.sin($*L)/Q,this._x=this._x*J+Y*$,this._y=this._y*J+X*$,this._z=this._z*J+N*$,this._w=this._w*J+K*$,this._onChangeCallback()}else this._x=this._x*J+Y*$,this._y=this._y*J+X*$,this._z=this._z*J+N*$,this._w=this._w*J+K*$,this.normalize();return this}slerpQuaternions(D,$,Y){return this.copy(D).slerp($,Y)}random(){let D=2*Math.PI*Math.random(),$=2*Math.PI*Math.random(),Y=Math.random(),X=Math.sqrt(1-Y),N=Math.sqrt(Y);return this.set(X*Math.sin(D),X*Math.cos(D),N*Math.sin($),N*Math.cos($))}equals(D){return D._x===this._x&&D._y===this._y&&D._z===this._z&&D._w===this._w}fromArray(D,$=0){return this._x=D[$],this._y=D[$+1],this._z=D[$+2],this._w=D[$+3],this._onChangeCallback(),this}toArray(D=[],$=0){return D[$]=this._x,D[$+1]=this._y,D[$+2]=this._z,D[$+3]=this._w,D}fromBufferAttribute(D,$){return this._x=D.getX($),this._y=D.getY($),this._z=D.getZ($),this._w=D.getW($),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(D){return this._onChangeCallback=D,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class i{static{this.prototype.isVector3=!0}constructor(D=0,$=0,Y=0){this.x=D,this.y=$,this.z=Y}set(D,$,Y){if(Y===void 0)Y=this.z;return this.x=D,this.y=$,this.z=Y,this}setScalar(D){return this.x=D,this.y=D,this.z=D,this}setX(D){return this.x=D,this}setY(D){return this.y=D,this}setZ(D){return this.z=D,this}setComponent(D,$){switch(D){case 0:this.x=$;break;case 1:this.y=$;break;case 2:this.z=$;break;default:throw Error("THREE.Vector3: index is out of range: "+D)}return this}getComponent(D){switch(D){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+D)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(D){return this.x=D.x,this.y=D.y,this.z=D.z,this}add(D){return this.x+=D.x,this.y+=D.y,this.z+=D.z,this}addScalar(D){return this.x+=D,this.y+=D,this.z+=D,this}addVectors(D,$){return this.x=D.x+$.x,this.y=D.y+$.y,this.z=D.z+$.z,this}addScaledVector(D,$){return this.x+=D.x*$,this.y+=D.y*$,this.z+=D.z*$,this}sub(D){return this.x-=D.x,this.y-=D.y,this.z-=D.z,this}subScalar(D){return this.x-=D,this.y-=D,this.z-=D,this}subVectors(D,$){return this.x=D.x-$.x,this.y=D.y-$.y,this.z=D.z-$.z,this}multiply(D){return this.x*=D.x,this.y*=D.y,this.z*=D.z,this}multiplyScalar(D){return this.x*=D,this.y*=D,this.z*=D,this}multiplyVectors(D,$){return this.x=D.x*$.x,this.y=D.y*$.y,this.z=D.z*$.z,this}applyEuler(D){return this.applyQuaternion(yX.setFromEuler(D))}applyAxisAngle(D,$){return this.applyQuaternion(yX.setFromAxisAngle(D,$))}applyMatrix3(D){let $=this.x,Y=this.y,X=this.z,N=D.elements;return this.x=N[0]*$+N[3]*Y+N[6]*X,this.y=N[1]*$+N[4]*Y+N[7]*X,this.z=N[2]*$+N[5]*Y+N[8]*X,this}applyNormalMatrix(D){return this.applyMatrix3(D).normalize()}applyMatrix4(D){let $=this.x,Y=this.y,X=this.z,N=D.elements,K=1/(N[3]*$+N[7]*Y+N[11]*X+N[15]);return this.x=(N[0]*$+N[4]*Y+N[8]*X+N[12])*K,this.y=(N[1]*$+N[5]*Y+N[9]*X+N[13])*K,this.z=(N[2]*$+N[6]*Y+N[10]*X+N[14])*K,this}applyQuaternion(D){let $=this.x,Y=this.y,X=this.z,N=D.x,K=D.y,M=D.z,J=D.w,L=2*(K*X-M*Y),Q=2*(M*$-N*X),H=2*(N*Y-K*$);return this.x=$+J*L+K*H-M*Q,this.y=Y+J*Q+M*L-N*H,this.z=X+J*H+N*Q-K*L,this}project(D){return this.applyMatrix4(D.matrixWorldInverse).applyMatrix4(D.projectionMatrix)}unproject(D){return this.applyMatrix4(D.projectionMatrixInverse).applyMatrix4(D.matrixWorld)}transformDirection(D){let $=this.x,Y=this.y,X=this.z,N=D.elements;return this.x=N[0]*$+N[4]*Y+N[8]*X,this.y=N[1]*$+N[5]*Y+N[9]*X,this.z=N[2]*$+N[6]*Y+N[10]*X,this.normalize()}divide(D){return this.x/=D.x,this.y/=D.y,this.z/=D.z,this}divideScalar(D){return this.multiplyScalar(1/D)}min(D){return this.x=Math.min(this.x,D.x),this.y=Math.min(this.y,D.y),this.z=Math.min(this.z,D.z),this}max(D){return this.x=Math.max(this.x,D.x),this.y=Math.max(this.y,D.y),this.z=Math.max(this.z,D.z),this}clamp(D,$){return this.x=r7(this.x,D.x,$.x),this.y=r7(this.y,D.y,$.y),this.z=r7(this.z,D.z,$.z),this}clampScalar(D,$){return this.x=r7(this.x,D,$),this.y=r7(this.y,D,$),this.z=r7(this.z,D,$),this}clampLength(D,$){let Y=this.length();return this.divideScalar(Y||1).multiplyScalar(r7(Y,D,$))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(D){return this.x*D.x+this.y*D.y+this.z*D.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(D){return this.normalize().multiplyScalar(D)}lerp(D,$){return this.x+=(D.x-this.x)*$,this.y+=(D.y-this.y)*$,this.z+=(D.z-this.z)*$,this}lerpVectors(D,$,Y){return this.x=D.x+($.x-D.x)*Y,this.y=D.y+($.y-D.y)*Y,this.z=D.z+($.z-D.z)*Y,this}cross(D){return this.crossVectors(this,D)}crossVectors(D,$){let{x:Y,y:X,z:N}=D,K=$.x,M=$.y,J=$.z;return this.x=X*J-N*M,this.y=N*K-Y*J,this.z=Y*M-X*K,this}projectOnVector(D){let $=D.lengthSq();if($===0)return this.set(0,0,0);let Y=D.dot(this)/$;return this.copy(D).multiplyScalar(Y)}projectOnPlane(D){return e4.copy(this).projectOnVector(D),this.sub(e4)}reflect(D){return this.sub(e4.copy(D).multiplyScalar(2*this.dot(D)))}angleTo(D){let $=Math.sqrt(this.lengthSq()*D.lengthSq());if($===0)return Math.PI/2;let Y=this.dot(D)/$;return Math.acos(r7(Y,-1,1))}distanceTo(D){return Math.sqrt(this.distanceToSquared(D))}distanceToSquared(D){let $=this.x-D.x,Y=this.y-D.y,X=this.z-D.z;return $*$+Y*Y+X*X}manhattanDistanceTo(D){return Math.abs(this.x-D.x)+Math.abs(this.y-D.y)+Math.abs(this.z-D.z)}setFromSpherical(D){return this.setFromSphericalCoords(D.radius,D.phi,D.theta)}setFromSphericalCoords(D,$,Y){let X=Math.sin($)*D;return this.x=X*Math.sin(Y),this.y=Math.cos($)*D,this.z=X*Math.cos(Y),this}setFromCylindrical(D){return this.setFromCylindricalCoords(D.radius,D.theta,D.y)}setFromCylindricalCoords(D,$,Y){return this.x=D*Math.sin($),this.y=Y,this.z=D*Math.cos($),this}setFromMatrixPosition(D){let $=D.elements;return this.x=$[12],this.y=$[13],this.z=$[14],this}setFromMatrixScale(D){let $=this.setFromMatrixColumn(D,0).length(),Y=this.setFromMatrixColumn(D,1).length(),X=this.setFromMatrixColumn(D,2).length();return this.x=$,this.y=Y,this.z=X,this}setFromMatrixColumn(D,$){return this.fromArray(D.elements,$*4)}setFromMatrix3Column(D,$){return this.fromArray(D.elements,$*3)}setFromEuler(D){return this.x=D._x,this.y=D._y,this.z=D._z,this}setFromColor(D){return this.x=D.r,this.y=D.g,this.z=D.b,this}equals(D){return D.x===this.x&&D.y===this.y&&D.z===this.z}fromArray(D,$=0){return this.x=D[$],this.y=D[$+1],this.z=D[$+2],this}toArray(D=[],$=0){return D[$]=this.x,D[$+1]=this.y,D[$+2]=this.z,D}fromBufferAttribute(D,$){return this.x=D.getX($),this.y=D.getY($),this.z=D.getZ($),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let D=Math.random()*Math.PI*2,$=Math.random()*2-1,Y=Math.sqrt(1-$*$);return this.x=Y*Math.cos(D),this.y=$,this.z=Y*Math.sin(D),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var e4=new i,yX=new J3;class g7{static{this.prototype.isMatrix3=!0}constructor(D,$,Y,X,N,K,M,J,L){if(this.elements=[1,0,0,0,1,0,0,0,1],D!==void 0)this.set(D,$,Y,X,N,K,M,J,L)}set(D,$,Y,X,N,K,M,J,L){let Q=this.elements;return Q[0]=D,Q[1]=X,Q[2]=M,Q[3]=$,Q[4]=N,Q[5]=J,Q[6]=Y,Q[7]=K,Q[8]=L,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(D){let $=this.elements,Y=D.elements;return $[0]=Y[0],$[1]=Y[1],$[2]=Y[2],$[3]=Y[3],$[4]=Y[4],$[5]=Y[5],$[6]=Y[6],$[7]=Y[7],$[8]=Y[8],this}extractBasis(D,$,Y){return D.setFromMatrix3Column(this,0),$.setFromMatrix3Column(this,1),Y.setFromMatrix3Column(this,2),this}setFromMatrix4(D){let $=D.elements;return this.set($[0],$[4],$[8],$[1],$[5],$[9],$[2],$[6],$[10]),this}multiply(D){return this.multiplyMatrices(this,D)}premultiply(D){return this.multiplyMatrices(D,this)}multiplyMatrices(D,$){let Y=D.elements,X=$.elements,N=this.elements,K=Y[0],M=Y[3],J=Y[6],L=Y[1],Q=Y[4],H=Y[7],Z=Y[2],W=Y[5],B=Y[8],C=X[0],R=X[3],U=X[6],E=X[1],O=X[4],_=X[7],F=X[2],I=X[5],q=X[8];return N[0]=K*C+M*E+J*F,N[3]=K*R+M*O+J*I,N[6]=K*U+M*_+J*q,N[1]=L*C+Q*E+H*F,N[4]=L*R+Q*O+H*I,N[7]=L*U+Q*_+H*q,N[2]=Z*C+W*E+B*F,N[5]=Z*R+W*O+B*I,N[8]=Z*U+W*_+B*q,this}multiplyScalar(D){let $=this.elements;return $[0]*=D,$[3]*=D,$[6]*=D,$[1]*=D,$[4]*=D,$[7]*=D,$[2]*=D,$[5]*=D,$[8]*=D,this}determinant(){let D=this.elements,$=D[0],Y=D[1],X=D[2],N=D[3],K=D[4],M=D[5],J=D[6],L=D[7],Q=D[8];return $*K*Q-$*M*L-Y*N*Q+Y*M*J+X*N*L-X*K*J}invert(){let D=this.elements,$=D[0],Y=D[1],X=D[2],N=D[3],K=D[4],M=D[5],J=D[6],L=D[7],Q=D[8],H=Q*K-M*L,Z=M*J-Q*N,W=L*N-K*J,B=$*H+Y*Z+X*W;if(B===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/B;return D[0]=H*C,D[1]=(X*L-Q*Y)*C,D[2]=(M*Y-X*K)*C,D[3]=Z*C,D[4]=(Q*$-X*J)*C,D[5]=(X*N-M*$)*C,D[6]=W*C,D[7]=(Y*J-L*$)*C,D[8]=(K*$-Y*N)*C,this}transpose(){let D,$=this.elements;return D=$[1],$[1]=$[3],$[3]=D,D=$[2],$[2]=$[6],$[6]=D,D=$[5],$[5]=$[7],$[7]=D,this}getNormalMatrix(D){return this.setFromMatrix4(D).invert().transpose()}transposeIntoArray(D){let $=this.elements;return D[0]=$[0],D[1]=$[3],D[2]=$[6],D[3]=$[1],D[4]=$[4],D[5]=$[7],D[6]=$[2],D[7]=$[5],D[8]=$[8],this}setUvTransform(D,$,Y,X,N,K,M){let J=Math.cos(N),L=Math.sin(N);return this.set(Y*J,Y*L,-Y*(J*K+L*M)+K+D,-X*L,X*J,-X*(-L*K+J*M)+M+$,0,0,1),this}scale(D,$){return m0("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(D$.makeScale(D,$)),this}rotate(D){return m0("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(D$.makeRotation(-D)),this}translate(D,$){return m0("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(D$.makeTranslation(D,$)),this}makeTranslation(D,$){if(D.isVector2)this.set(1,0,D.x,0,1,D.y,0,0,1);else this.set(1,0,D,0,1,$,0,0,1);return this}makeRotation(D){let $=Math.cos(D),Y=Math.sin(D);return this.set($,-Y,0,Y,$,0,0,0,1),this}makeScale(D,$){return this.set(D,0,0,0,$,0,0,0,1),this}equals(D){let $=this.elements,Y=D.elements;for(let X=0;X<9;X++)if($[X]!==Y[X])return!1;return!0}fromArray(D,$=0){for(let Y=0;Y<9;Y++)this.elements[Y]=D[Y+$];return this}toArray(D=[],$=0){let Y=this.elements;return D[$]=Y[0],D[$+1]=Y[1],D[$+2]=Y[2],D[$+3]=Y[3],D[$+4]=Y[4],D[$+5]=Y[5],D[$+6]=Y[6],D[$+7]=Y[7],D[$+8]=Y[8],D}clone(){return new this.constructor().fromArray(this.elements)}}var D$=new g7,bX=new g7().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),hX=new g7().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function sK(){let D={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(N,K,M){if(this.enabled===!1||K===M||!K||!M)return N;if(this.spaces[K].transfer==="srgb")N.r=p5(N.r),N.g=p5(N.g),N.b=p5(N.b);if(this.spaces[K].primaries!==this.spaces[M].primaries)N.applyMatrix3(this.spaces[K].toXYZ),N.applyMatrix3(this.spaces[M].fromXYZ);if(this.spaces[M].transfer==="srgb")N.r=H0(N.r),N.g=H0(N.g),N.b=H0(N.b);return N},workingToColorSpace:function(N,K){return this.convert(N,this.workingColorSpace,K)},colorSpaceToWorking:function(N,K){return this.convert(N,K,this.workingColorSpace)},getPrimaries:function(N){return this.spaces[N].primaries},getTransfer:function(N){if(N==="")return"linear";return this.spaces[N].transfer},getToneMappingMode:function(N){return this.spaces[N].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(N,K=this.workingColorSpace){return N.fromArray(this.spaces[K].luminanceCoefficients)},define:function(N){Object.assign(this.spaces,N)},_getMatrix:function(N,K,M){return N.copy(this.spaces[M].fromXYZ).multiply(this.spaces[K].toXYZ)},_getDrawingBufferColorSpace:function(N){return this.spaces[N].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(N=this.workingColorSpace){return this.spaces[N].workingColorSpaceConfig.unpackColorSpace}},$=[0.64,0.33,0.3,0.6,0.15,0.06],Y=[0.2126,0.7152,0.0722],X=[0.3127,0.329];return D.define({["srgb-linear"]:{primaries:$,whitePoint:X,transfer:"linear",toXYZ:bX,fromXYZ:hX,luminanceCoefficients:Y,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:$,whitePoint:X,transfer:"srgb",toXYZ:bX,fromXYZ:hX,luminanceCoefficients:Y,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),D}var o7=sK();function p5(D){return D<0.04045?D*0.0773993808:Math.pow(D*0.9478672986+0.0521327014,2.4)}function H0(D){return D<0.0031308?D*12.92:1.055*Math.pow(D,0.41666)-0.055}var D0;class qY{static getDataURL(D,$="image/png"){if(/^data:/i.test(D.src))return D.src;if(typeof HTMLCanvasElement>"u")return D.src;let Y;if(D instanceof HTMLCanvasElement)Y=D;else{if(D0===void 0)D0=p0("canvas");D0.width=D.width,D0.height=D.height;let X=D0.getContext("2d");if(D instanceof ImageData)X.putImageData(D,0,0);else X.drawImage(D,0,0,D.width,D.height);Y=D0}return Y.toDataURL($)}static sRGBToLinear(D){if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap){let $=p0("canvas");$.width=D.width,$.height=D.height;let Y=$.getContext("2d");Y.drawImage(D,0,0,D.width,D.height);let X=Y.getImageData(0,0,D.width,D.height),N=X.data;for(let K=0;K<N.length;K++)N[K]=p5(N[K]/255)*255;return Y.putImageData(X,0,0),$}else if(D.data){let $=D.data.slice(0);for(let Y=0;Y<$.length;Y++)if($ instanceof Uint8Array||$ instanceof Uint8ClampedArray)$[Y]=Math.floor(p5($[Y]/255)*255);else $[Y]=p5($[Y]);return{data:$,width:D.width,height:D.height}}else return S7("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),D}}var aK=0;class a0{constructor(D=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:aK++}),this.uuid=G2(),this.data=D,this.dataReady=!0,this.version=0}getSize(D){let $=this.data;if(typeof HTMLVideoElement<"u"&&$ instanceof HTMLVideoElement)D.set($.videoWidth,$.videoHeight,0);else if(typeof VideoFrame<"u"&&$ instanceof VideoFrame)D.set($.displayWidth,$.displayHeight,0);else if($!==null)D.set($.width||0,$.height||0,$.depth||0);else D.set(0,0,0);return D}set needsUpdate(D){if(D===!0)this.version++}toJSON(D){let $=D===void 0||typeof D==="string";if(!$&&D.images[this.uuid]!==void 0)return D.images[this.uuid];let Y={uuid:this.uuid,url:""},X=this.data;if(X!==null){let N;if(Array.isArray(X)){N=[];for(let K=0,M=X.length;K<M;K++)if(X[K].isDataTexture)N.push($$(X[K].image));else N.push($$(X[K]))}else N=$$(X);Y.url=N}if(!$)D.images[this.uuid]=Y;return Y}}function $$(D){if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap)return qY.getDataURL(D);else if(D.data)return{data:Array.from(D.data),width:D.width,height:D.height,type:D.data.constructor.name};else return S7("Texture: Unable to serialize Texture."),{}}var rK=0,Y$=new i;class h3 extends i5{constructor(D=h3.DEFAULT_IMAGE,$=h3.DEFAULT_MAPPING,Y=1001,X=1001,N=1006,K=1008,M=1023,J=1009,L=h3.DEFAULT_ANISOTROPY,Q=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:rK++}),this.uuid=G2(),this.name="",this.source=new a0(D),this.mipmaps=[],this.mapping=$,this.channel=0,this.wrapS=Y,this.wrapT=X,this.magFilter=N,this.minFilter=K,this.anisotropy=L,this.format=M,this.internalFormat=null,this.type=J,this.offset=new x7(0,0),this.repeat=new x7(1,1),this.center=new x7(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new g7,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=Q,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=D&&D.depth&&D.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Y$).x}get height(){return this.source.getSize(Y$).y}get depth(){return this.source.getSize(Y$).z}get image(){return this.source.data}set image(D){this.source.data=D}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(D,$){this.updateRanges.push({start:D,count:$})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(D){return this.name=D.name,this.source=D.source,this.mipmaps=D.mipmaps.slice(0),this.mapping=D.mapping,this.channel=D.channel,this.wrapS=D.wrapS,this.wrapT=D.wrapT,this.magFilter=D.magFilter,this.minFilter=D.minFilter,this.anisotropy=D.anisotropy,this.format=D.format,this.internalFormat=D.internalFormat,this.type=D.type,this.normalized=D.normalized,this.offset.copy(D.offset),this.repeat.copy(D.repeat),this.center.copy(D.center),this.rotation=D.rotation,this.matrixAutoUpdate=D.matrixAutoUpdate,this.matrix.copy(D.matrix),this.generateMipmaps=D.generateMipmaps,this.mipmapsAutoUpdate=D.mipmapsAutoUpdate,this.premultiplyAlpha=D.premultiplyAlpha,this.flipY=D.flipY,this.unpackAlignment=D.unpackAlignment,this.colorSpace=D.colorSpace,this.renderTarget=D.renderTarget,this.isRenderTargetTexture=D.isRenderTargetTexture,this.isPMREMTexture=D.isPMREMTexture,this.isArrayTexture=D.isArrayTexture,this.userData=JSON.parse(JSON.stringify(D.userData)),this.needsUpdate=!0,this}setValues(D){for(let $ in D){let Y=D[$];if(Y===void 0){S7(`Texture.setValues(): parameter '${$}' has value of undefined.`);continue}let X=this[$];if(X===void 0){S7(`Texture.setValues(): property '${$}' does not exist.`);continue}if(X&&Y&&(X.isVector2&&Y.isVector2))X.copy(Y);else if(X&&Y&&(X.isVector3&&Y.isVector3))X.copy(Y);else if(X&&Y&&(X.isMatrix3&&Y.isMatrix3))X.copy(Y);else this[$]=Y}}toJSON(D){let $=D===void 0||typeof D==="string";if(!$&&D.textures[this.uuid]!==void 0)return D.textures[this.uuid];let Y={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(D).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Y.userData=this.userData;if(!$)D.textures[this.uuid]=Y;return Y}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(D){if(this.mapping!==300)return D;if(D.applyMatrix3(this.matrix),D.x<0||D.x>1)switch(this.wrapS){case 1000:D.x=D.x-Math.floor(D.x);break;case 1001:D.x=D.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(D.x)%2)===1)D.x=Math.ceil(D.x)-D.x;else D.x=D.x-Math.floor(D.x);break}if(D.y<0||D.y>1)switch(this.wrapT){case 1000:D.y=D.y-Math.floor(D.y);break;case 1001:D.y=D.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(D.y)%2)===1)D.y=Math.ceil(D.y)-D.y;else D.y=D.y-Math.floor(D.y);break}if(this.flipY)D.y=1-D.y;return D}set needsUpdate(D){if(D===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(D){if(D===!0)this.pmremVersion++}}h3.DEFAULT_IMAGE=null;h3.DEFAULT_MAPPING=300;h3.DEFAULT_ANISOTROPY=1;class M3{static{this.prototype.isVector4=!0}constructor(D=0,$=0,Y=0,X=1){this.x=D,this.y=$,this.z=Y,this.w=X}get width(){return this.z}set width(D){this.z=D}get height(){return this.w}set height(D){this.w=D}set(D,$,Y,X){return this.x=D,this.y=$,this.z=Y,this.w=X,this}setScalar(D){return this.x=D,this.y=D,this.z=D,this.w=D,this}setX(D){return this.x=D,this}setY(D){return this.y=D,this}setZ(D){return this.z=D,this}setW(D){return this.w=D,this}setComponent(D,$){switch(D){case 0:this.x=$;break;case 1:this.y=$;break;case 2:this.z=$;break;case 3:this.w=$;break;default:throw Error("THREE.Vector4: index is out of range: "+D)}return this}getComponent(D){switch(D){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+D)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(D){return this.x=D.x,this.y=D.y,this.z=D.z,this.w=D.w!==void 0?D.w:1,this}add(D){return this.x+=D.x,this.y+=D.y,this.z+=D.z,this.w+=D.w,this}addScalar(D){return this.x+=D,this.y+=D,this.z+=D,this.w+=D,this}addVectors(D,$){return this.x=D.x+$.x,this.y=D.y+$.y,this.z=D.z+$.z,this.w=D.w+$.w,this}addScaledVector(D,$){return this.x+=D.x*$,this.y+=D.y*$,this.z+=D.z*$,this.w+=D.w*$,this}sub(D){return this.x-=D.x,this.y-=D.y,this.z-=D.z,this.w-=D.w,this}subScalar(D){return this.x-=D,this.y-=D,this.z-=D,this.w-=D,this}subVectors(D,$){return this.x=D.x-$.x,this.y=D.y-$.y,this.z=D.z-$.z,this.w=D.w-$.w,this}multiply(D){return this.x*=D.x,this.y*=D.y,this.z*=D.z,this.w*=D.w,this}multiplyScalar(D){return this.x*=D,this.y*=D,this.z*=D,this.w*=D,this}applyMatrix4(D){let $=this.x,Y=this.y,X=this.z,N=this.w,K=D.elements;return this.x=K[0]*$+K[4]*Y+K[8]*X+K[12]*N,this.y=K[1]*$+K[5]*Y+K[9]*X+K[13]*N,this.z=K[2]*$+K[6]*Y+K[10]*X+K[14]*N,this.w=K[3]*$+K[7]*Y+K[11]*X+K[15]*N,this}divide(D){return this.x/=D.x,this.y/=D.y,this.z/=D.z,this.w/=D.w,this}divideScalar(D){return this.multiplyScalar(1/D)}setAxisAngleFromQuaternion(D){this.w=2*Math.acos(D.w);let $=Math.sqrt(1-D.w*D.w);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=D.x/$,this.y=D.y/$,this.z=D.z/$;return this}setAxisAngleFromRotationMatrix(D){let $,Y,X,N,K=0.01,M=0.1,J=D.elements,L=J[0],Q=J[4],H=J[8],Z=J[1],W=J[5],B=J[9],C=J[2],R=J[6],U=J[10];if(Math.abs(Q-Z)<0.01&&Math.abs(H-C)<0.01&&Math.abs(B-R)<0.01){if(Math.abs(Q+Z)<0.1&&Math.abs(H+C)<0.1&&Math.abs(B+R)<0.1&&Math.abs(L+W+U-3)<0.1)return this.set(1,0,0,0),this;$=Math.PI;let O=(L+1)/2,_=(W+1)/2,F=(U+1)/2,I=(Q+Z)/4,q=(H+C)/4,G=(B+R)/4;if(O>_&&O>F)if(O<0.01)Y=0,X=0.707106781,N=0.707106781;else Y=Math.sqrt(O),X=I/Y,N=q/Y;else if(_>F)if(_<0.01)Y=0.707106781,X=0,N=0.707106781;else X=Math.sqrt(_),Y=I/X,N=G/X;else if(F<0.01)Y=0.707106781,X=0.707106781,N=0;else N=Math.sqrt(F),Y=q/N,X=G/N;return this.set(Y,X,N,$),this}let E=Math.sqrt((R-B)*(R-B)+(H-C)*(H-C)+(Z-Q)*(Z-Q));if(Math.abs(E)<0.001)E=1;return this.x=(R-B)/E,this.y=(H-C)/E,this.z=(Z-Q)/E,this.w=Math.acos((L+W+U-1)/2),this}setFromMatrixPosition(D){let $=D.elements;return this.x=$[12],this.y=$[13],this.z=$[14],this.w=$[15],this}min(D){return this.x=Math.min(this.x,D.x),this.y=Math.min(this.y,D.y),this.z=Math.min(this.z,D.z),this.w=Math.min(this.w,D.w),this}max(D){return this.x=Math.max(this.x,D.x),this.y=Math.max(this.y,D.y),this.z=Math.max(this.z,D.z),this.w=Math.max(this.w,D.w),this}clamp(D,$){return this.x=r7(this.x,D.x,$.x),this.y=r7(this.y,D.y,$.y),this.z=r7(this.z,D.z,$.z),this.w=r7(this.w,D.w,$.w),this}clampScalar(D,$){return this.x=r7(this.x,D,$),this.y=r7(this.y,D,$),this.z=r7(this.z,D,$),this.w=r7(this.w,D,$),this}clampLength(D,$){let Y=this.length();return this.divideScalar(Y||1).multiplyScalar(r7(Y,D,$))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(D){return this.x*D.x+this.y*D.y+this.z*D.z+this.w*D.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(D){return this.normalize().multiplyScalar(D)}lerp(D,$){return this.x+=(D.x-this.x)*$,this.y+=(D.y-this.y)*$,this.z+=(D.z-this.z)*$,this.w+=(D.w-this.w)*$,this}lerpVectors(D,$,Y){return this.x=D.x+($.x-D.x)*Y,this.y=D.y+($.y-D.y)*Y,this.z=D.z+($.z-D.z)*Y,this.w=D.w+($.w-D.w)*Y,this}equals(D){return D.x===this.x&&D.y===this.y&&D.z===this.z&&D.w===this.w}fromArray(D,$=0){return this.x=D[$],this.y=D[$+1],this.z=D[$+2],this.w=D[$+3],this}toArray(D=[],$=0){return D[$]=this.x,D[$+1]=this.y,D[$+2]=this.z,D[$+3]=this.w,D}fromBufferAttribute(D,$){return this.x=D.getX($),this.y=D.getY($),this.z=D.getZ($),this.w=D.getW($),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _Y extends i5{constructor(D=1,$=1,Y={}){super();Y=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},Y),this.isRenderTarget=!0,this.width=D,this.height=$,this.depth=Y.depth,this.scissor=new M3(0,0,D,$),this.scissorTest=!1,this.viewport=new M3(0,0,D,$),this.textures=[];let X=Y.count;for(let N=0;N<X;N++)this.textures[N]=new h3({width:D,height:$,depth:Y.depth}),this.textures[N].isRenderTargetTexture=!0,this.textures[N].renderTarget=this;this._setTextureOptions(Y),this.depthBuffer=Y.depthBuffer,this.stencilBuffer=Y.stencilBuffer,this.resolveColorBuffer=Y.resolveColorBuffer,this.resolveDepthBuffer=Y.resolveDepthBuffer,this.resolveStencilBuffer=Y.resolveStencilBuffer,this.storeMultisampledColorBuffer=Y.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=Y.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=Y.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=Y.depthTexture,this.samples=Y.samples,this.multiview=Y.multiview,this.useArrayDepthTexture=Y.useArrayDepthTexture}_setTextureOptions(D={}){let $={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(D.mapping!==void 0)$.mapping=D.mapping;if(D.wrapS!==void 0)$.wrapS=D.wrapS;if(D.wrapT!==void 0)$.wrapT=D.wrapT;if(D.wrapR!==void 0)$.wrapR=D.wrapR;if(D.magFilter!==void 0)$.magFilter=D.magFilter;if(D.minFilter!==void 0)$.minFilter=D.minFilter;if(D.format!==void 0)$.format=D.format;if(D.type!==void 0)$.type=D.type;if(D.anisotropy!==void 0)$.anisotropy=D.anisotropy;if(D.colorSpace!==void 0)$.colorSpace=D.colorSpace;if(D.flipY!==void 0)$.flipY=D.flipY;if(D.generateMipmaps!==void 0)$.generateMipmaps=D.generateMipmaps;if(D.mipmapsAutoUpdate!==void 0)$.mipmapsAutoUpdate=D.mipmapsAutoUpdate;if(D.internalFormat!==void 0)$.internalFormat=D.internalFormat;for(let Y=0;Y<this.textures.length;Y++)this.textures[Y].setValues($)}get texture(){return this.textures[0]}set texture(D){this.textures[0]=D}set depthTexture(D){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(D!==null&&D.renderTarget===null)D.renderTarget=this;this._depthTexture=D}get depthTexture(){return this._depthTexture}setSize(D,$,Y=1){if(this.width!==D||this.height!==$||this.depth!==Y){this.width=D,this.height=$,this.depth=Y;for(let X=0,N=this.textures.length;X<N;X++)if(this.textures[X].image.width=D,this.textures[X].image.height=$,this.textures[X].image.depth=Y,this.textures[X].isData3DTexture!==!0)this.textures[X].isArrayTexture=this.textures[X].image.depth>1;this.dispose()}this.viewport.set(0,0,D,$),this.scissor.set(0,0,D,$)}clone(){return new this.constructor().copy(this)}copy(D){this.width=D.width,this.height=D.height,this.depth=D.depth,this.scissor.copy(D.scissor),this.scissorTest=D.scissorTest,this.viewport.copy(D.viewport),this.textures.length=0;for(let $=0,Y=D.textures.length;$<Y;$++){this.textures[$]=D.textures[$].clone(),this.textures[$].isRenderTargetTexture=!0,this.textures[$].renderTarget=this;let X=Object.assign({},D.textures[$].image);this.textures[$].source=new a0(X)}if(this.depthBuffer=D.depthBuffer,this.stencilBuffer=D.stencilBuffer,this.resolveColorBuffer=D.resolveColorBuffer,this.resolveDepthBuffer=D.resolveDepthBuffer,this.resolveStencilBuffer=D.resolveStencilBuffer,this.storeMultisampledColorBuffer=D.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=D.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=D.storeMultisampledStencilBuffer,D.depthTexture!==null)if(D.depthTexture.renderTarget===D){let $=D.depthTexture.clone();$.renderTarget=null,this.depthTexture=$}else this.depthTexture=D.depthTexture;else this.depthTexture=null;return this.samples=D.samples,this.multiview=D.multiview,this.useArrayDepthTexture=D.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class F3 extends _Y{constructor(D=1,$=1,Y={}){super(D,$,Y);this.isWebGLRenderTarget=!0}}class X4 extends h3{constructor(D=null,$=1,Y=1,X=1){super(null);this.isDataArrayTexture=!0,this.image={data:D,width:$,height:Y,depth:X},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(D){return super.copy(D),this.wrapR=D.wrapR,this}addLayerUpdate(D){this.layerUpdates.add(D)}clearLayerUpdates(){this.layerUpdates.clear()}}class PY extends h3{constructor(D=null,$=1,Y=1,X=1){super(null);this.isData3DTexture=!0,this.image={data:D,width:$,height:Y,depth:X},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(D){return super.copy(D),this.wrapR=D.wrapR,this}}class w7{static{this.prototype.isMatrix4=!0}constructor(D,$,Y,X,N,K,M,J,L,Q,H,Z,W,B,C,R){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],D!==void 0)this.set(D,$,Y,X,N,K,M,J,L,Q,H,Z,W,B,C,R)}set(D,$,Y,X,N,K,M,J,L,Q,H,Z,W,B,C,R){let U=this.elements;return U[0]=D,U[4]=$,U[8]=Y,U[12]=X,U[1]=N,U[5]=K,U[9]=M,U[13]=J,U[2]=L,U[6]=Q,U[10]=H,U[14]=Z,U[3]=W,U[7]=B,U[11]=C,U[15]=R,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new w7().fromArray(this.elements)}copy(D){let $=this.elements,Y=D.elements;return $[0]=Y[0],$[1]=Y[1],$[2]=Y[2],$[3]=Y[3],$[4]=Y[4],$[5]=Y[5],$[6]=Y[6],$[7]=Y[7],$[8]=Y[8],$[9]=Y[9],$[10]=Y[10],$[11]=Y[11],$[12]=Y[12],$[13]=Y[13],$[14]=Y[14],$[15]=Y[15],this}copyPosition(D){let $=this.elements,Y=D.elements;return $[12]=Y[12],$[13]=Y[13],$[14]=Y[14],this}setFromMatrix3(D){let $=D.elements;return this.set($[0],$[3],$[6],0,$[1],$[4],$[7],0,$[2],$[5],$[8],0,0,0,0,1),this}extractBasis(D,$,Y){if(this.determinantAffine()===0)return D.set(1,0,0),$.set(0,1,0),Y.set(0,0,1),this;return D.setFromMatrixColumn(this,0),$.setFromMatrixColumn(this,1),Y.setFromMatrixColumn(this,2),this}makeBasis(D,$,Y){return this.set(D.x,$.x,Y.x,0,D.y,$.y,Y.y,0,D.z,$.z,Y.z,0,0,0,0,1),this}extractRotation(D){if(D.determinantAffine()===0)return this.identity();let $=this.elements,Y=D.elements,X=1/$0.setFromMatrixColumn(D,0).length(),N=1/$0.setFromMatrixColumn(D,1).length(),K=1/$0.setFromMatrixColumn(D,2).length();return $[0]=Y[0]*X,$[1]=Y[1]*X,$[2]=Y[2]*X,$[3]=0,$[4]=Y[4]*N,$[5]=Y[5]*N,$[6]=Y[6]*N,$[7]=0,$[8]=Y[8]*K,$[9]=Y[9]*K,$[10]=Y[10]*K,$[11]=0,$[12]=0,$[13]=0,$[14]=0,$[15]=1,this}makeRotationFromEuler(D){let $=this.elements,Y=D.x,X=D.y,N=D.z,K=Math.cos(Y),M=Math.sin(Y),J=Math.cos(X),L=Math.sin(X),Q=Math.cos(N),H=Math.sin(N);if(D.order==="XYZ"){let Z=K*Q,W=K*H,B=M*Q,C=M*H;$[0]=J*Q,$[4]=-J*H,$[8]=L,$[1]=W+B*L,$[5]=Z-C*L,$[9]=-M*J,$[2]=C-Z*L,$[6]=B+W*L,$[10]=K*J}else if(D.order==="YXZ"){let Z=J*Q,W=J*H,B=L*Q,C=L*H;$[0]=Z+C*M,$[4]=B*M-W,$[8]=K*L,$[1]=K*H,$[5]=K*Q,$[9]=-M,$[2]=W*M-B,$[6]=C+Z*M,$[10]=K*J}else if(D.order==="ZXY"){let Z=J*Q,W=J*H,B=L*Q,C=L*H;$[0]=Z-C*M,$[4]=-K*H,$[8]=B+W*M,$[1]=W+B*M,$[5]=K*Q,$[9]=C-Z*M,$[2]=-K*L,$[6]=M,$[10]=K*J}else if(D.order==="ZYX"){let Z=K*Q,W=K*H,B=M*Q,C=M*H;$[0]=J*Q,$[4]=B*L-W,$[8]=Z*L+C,$[1]=J*H,$[5]=C*L+Z,$[9]=W*L-B,$[2]=-L,$[6]=M*J,$[10]=K*J}else if(D.order==="YZX"){let Z=K*J,W=K*L,B=M*J,C=M*L;$[0]=J*Q,$[4]=C-Z*H,$[8]=B*H+W,$[1]=H,$[5]=K*Q,$[9]=-M*Q,$[2]=-L*Q,$[6]=W*H+B,$[10]=Z-C*H}else if(D.order==="XZY"){let Z=K*J,W=K*L,B=M*J,C=M*L;$[0]=J*Q,$[4]=-H,$[8]=L*Q,$[1]=Z*H+C,$[5]=K*Q,$[9]=W*H-B,$[2]=B*H-W,$[6]=M*Q,$[10]=C*H+Z}return $[3]=0,$[7]=0,$[11]=0,$[12]=0,$[13]=0,$[14]=0,$[15]=1,this}makeRotationFromQuaternion(D){return this.compose(tK,D,eK)}lookAt(D,$,Y){let X=this.elements;if(K5.subVectors(D,$),K5.lengthSq()===0)K5.z=1;if(K5.normalize(),Y2.crossVectors(Y,K5),Y2.lengthSq()===0){if(Math.abs(Y.z)===1)K5.x+=0.0001;else K5.z+=0.0001;K5.normalize(),Y2.crossVectors(Y,K5)}return Y2.normalize(),AD.crossVectors(K5,Y2),X[0]=Y2.x,X[4]=AD.x,X[8]=K5.x,X[1]=Y2.y,X[5]=AD.y,X[9]=K5.y,X[2]=Y2.z,X[6]=AD.z,X[10]=K5.z,this}multiply(D){return this.multiplyMatrices(this,D)}premultiply(D){return this.multiplyMatrices(D,this)}multiplyMatrices(D,$){let Y=D.elements,X=$.elements,N=this.elements,K=Y[0],M=Y[4],J=Y[8],L=Y[12],Q=Y[1],H=Y[5],Z=Y[9],W=Y[13],B=Y[2],C=Y[6],R=Y[10],U=Y[14],E=Y[3],O=Y[7],_=Y[11],F=Y[15],I=X[0],q=X[4],G=X[8],P=X[12],k=X[1],T=X[5],V=X[9],S=X[13],A=X[2],z=X[6],h=X[10],v=X[14],u=X[3],t=X[7],d=X[11],x=X[15];return N[0]=K*I+M*k+J*A+L*u,N[4]=K*q+M*T+J*z+L*t,N[8]=K*G+M*V+J*h+L*d,N[12]=K*P+M*S+J*v+L*x,N[1]=Q*I+H*k+Z*A+W*u,N[5]=Q*q+H*T+Z*z+W*t,N[9]=Q*G+H*V+Z*h+W*d,N[13]=Q*P+H*S+Z*v+W*x,N[2]=B*I+C*k+R*A+U*u,N[6]=B*q+C*T+R*z+U*t,N[10]=B*G+C*V+R*h+U*d,N[14]=B*P+C*S+R*v+U*x,N[3]=E*I+O*k+_*A+F*u,N[7]=E*q+O*T+_*z+F*t,N[11]=E*G+O*V+_*h+F*d,N[15]=E*P+O*S+_*v+F*x,this}multiplyScalar(D){let $=this.elements;return $[0]*=D,$[4]*=D,$[8]*=D,$[12]*=D,$[1]*=D,$[5]*=D,$[9]*=D,$[13]*=D,$[2]*=D,$[6]*=D,$[10]*=D,$[14]*=D,$[3]*=D,$[7]*=D,$[11]*=D,$[15]*=D,this}determinant(){let D=this.elements,$=D[0],Y=D[4],X=D[8],N=D[12],K=D[1],M=D[5],J=D[9],L=D[13],Q=D[2],H=D[6],Z=D[10],W=D[14],B=D[3],C=D[7],R=D[11],U=D[15],E=J*W-L*Z,O=M*W-L*H,_=M*Z-J*H,F=K*W-L*Q,I=K*Z-J*Q,q=K*H-M*Q;return $*(C*E-R*O+U*_)-Y*(B*E-R*F+U*I)+X*(B*O-C*F+U*q)-N*(B*_-C*I+R*q)}determinantAffine(){let D=this.elements,$=D[0],Y=D[4],X=D[8],N=D[1],K=D[5],M=D[9],J=D[2],L=D[6],Q=D[10];return $*(K*Q-M*L)-Y*(N*Q-M*J)+X*(N*L-K*J)}transpose(){let D=this.elements,$;return $=D[1],D[1]=D[4],D[4]=$,$=D[2],D[2]=D[8],D[8]=$,$=D[6],D[6]=D[9],D[9]=$,$=D[3],D[3]=D[12],D[12]=$,$=D[7],D[7]=D[13],D[13]=$,$=D[11],D[11]=D[14],D[14]=$,this}setPosition(D,$,Y){let X=this.elements;if(D.isVector3)X[12]=D.x,X[13]=D.y,X[14]=D.z;else X[12]=D,X[13]=$,X[14]=Y;return this}invert(){let D=this.elements,$=D[0],Y=D[1],X=D[2],N=D[3],K=D[4],M=D[5],J=D[6],L=D[7],Q=D[8],H=D[9],Z=D[10],W=D[11],B=D[12],C=D[13],R=D[14],U=D[15],E=$*M-Y*K,O=$*J-X*K,_=$*L-N*K,F=Y*J-X*M,I=Y*L-N*M,q=X*L-N*J,G=Q*C-H*B,P=Q*R-Z*B,k=Q*U-W*B,T=H*R-Z*C,V=H*U-W*C,S=Z*U-W*R,A=E*S-O*V+_*T+F*k-I*P+q*G;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/A;return D[0]=(M*S-J*V+L*T)*z,D[1]=(X*V-Y*S-N*T)*z,D[2]=(C*q-R*I+U*F)*z,D[3]=(Z*I-H*q-W*F)*z,D[4]=(J*k-K*S-L*P)*z,D[5]=($*S-X*k+N*P)*z,D[6]=(R*_-B*q-U*O)*z,D[7]=(Q*q-Z*_+W*O)*z,D[8]=(K*V-M*k+L*G)*z,D[9]=(Y*k-$*V-N*G)*z,D[10]=(B*I-C*_+U*E)*z,D[11]=(H*_-Q*I-W*E)*z,D[12]=(M*P-K*T-J*G)*z,D[13]=($*T-Y*P+X*G)*z,D[14]=(C*O-B*F-R*E)*z,D[15]=(Q*F-H*O+Z*E)*z,this}scale(D){let $=this.elements,Y=D.x,X=D.y,N=D.z;return $[0]*=Y,$[4]*=X,$[8]*=N,$[1]*=Y,$[5]*=X,$[9]*=N,$[2]*=Y,$[6]*=X,$[10]*=N,$[3]*=Y,$[7]*=X,$[11]*=N,this}getMaxScaleOnAxis(){let D=this.elements,$=D[0]*D[0]+D[1]*D[1]+D[2]*D[2],Y=D[4]*D[4]+D[5]*D[5]+D[6]*D[6],X=D[8]*D[8]+D[9]*D[9]+D[10]*D[10];return Math.sqrt(Math.max($,Y,X))}makeTranslation(D,$,Y){if(D.isVector3)this.set(1,0,0,D.x,0,1,0,D.y,0,0,1,D.z,0,0,0,1);else this.set(1,0,0,D,0,1,0,$,0,0,1,Y,0,0,0,1);return this}makeRotationX(D){let $=Math.cos(D),Y=Math.sin(D);return this.set(1,0,0,0,0,$,-Y,0,0,Y,$,0,0,0,0,1),this}makeRotationY(D){let $=Math.cos(D),Y=Math.sin(D);return this.set($,0,Y,0,0,1,0,0,-Y,0,$,0,0,0,0,1),this}makeRotationZ(D){let $=Math.cos(D),Y=Math.sin(D);return this.set($,-Y,0,0,Y,$,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(D,$){let Y=Math.cos($),X=Math.sin($),N=1-Y,K=D.x,M=D.y,J=D.z,L=N*K,Q=N*M;return this.set(L*K+Y,L*M-X*J,L*J+X*M,0,L*M+X*J,Q*M+Y,Q*J-X*K,0,L*J-X*M,Q*J+X*K,N*J*J+Y,0,0,0,0,1),this}makeScale(D,$,Y){return this.set(D,0,0,0,0,$,0,0,0,0,Y,0,0,0,0,1),this}makeShear(D,$,Y,X,N,K){return this.set(1,Y,N,0,D,1,K,0,$,X,1,0,0,0,0,1),this}compose(D,$,Y){let X=this.elements,N=$._x,K=$._y,M=$._z,J=$._w,L=N+N,Q=K+K,H=M+M,Z=N*L,W=N*Q,B=N*H,C=K*Q,R=K*H,U=M*H,E=J*L,O=J*Q,_=J*H,F=Y.x,I=Y.y,q=Y.z;return X[0]=(1-(C+U))*F,X[1]=(W+_)*F,X[2]=(B-O)*F,X[3]=0,X[4]=(W-_)*I,X[5]=(1-(Z+U))*I,X[6]=(R+E)*I,X[7]=0,X[8]=(B+O)*q,X[9]=(R-E)*q,X[10]=(1-(Z+C))*q,X[11]=0,X[12]=D.x,X[13]=D.y,X[14]=D.z,X[15]=1,this}decompose(D,$,Y){let X=this.elements;D.x=X[12],D.y=X[13],D.z=X[14];let N=this.determinantAffine();if(N===0)return Y.set(1,1,1),$.identity(),this;let K=$0.set(X[0],X[1],X[2]).length(),M=$0.set(X[4],X[5],X[6]).length(),J=$0.set(X[8],X[9],X[10]).length();if(N<0)K=-K;B5.copy(this);let L=1/K,Q=1/M,H=1/J;return B5.elements[0]*=L,B5.elements[1]*=L,B5.elements[2]*=L,B5.elements[4]*=Q,B5.elements[5]*=Q,B5.elements[6]*=Q,B5.elements[8]*=H,B5.elements[9]*=H,B5.elements[10]*=H,$.setFromRotationMatrix(B5),Y.x=K,Y.y=M,Y.z=J,this}makePerspective(D,$,Y,X,N,K,M=2000,J=!1){let L=this.elements,Q=2*N/($-D),H=2*N/(Y-X),Z=($+D)/($-D),W=(Y+X)/(Y-X),B,C;if(J)B=N/(K-N),C=K*N/(K-N);else if(M===2000)B=-(K+N)/(K-N),C=-2*K*N/(K-N);else if(M===2001)B=-K/(K-N),C=-K*N/(K-N);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+M);return L[0]=Q,L[4]=0,L[8]=Z,L[12]=0,L[1]=0,L[5]=H,L[9]=W,L[13]=0,L[2]=0,L[6]=0,L[10]=B,L[14]=C,L[3]=0,L[7]=0,L[11]=-1,L[15]=0,this}makeOrthographic(D,$,Y,X,N,K,M=2000,J=!1){let L=this.elements,Q=2/($-D),H=2/(Y-X),Z=-($+D)/($-D),W=-(Y+X)/(Y-X),B,C;if(J)B=1/(K-N),C=K/(K-N);else if(M===2000)B=-2/(K-N),C=-(K+N)/(K-N);else if(M===2001)B=-1/(K-N),C=-N/(K-N);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+M);return L[0]=Q,L[4]=0,L[8]=0,L[12]=Z,L[1]=0,L[5]=H,L[9]=0,L[13]=W,L[2]=0,L[6]=0,L[10]=B,L[14]=C,L[3]=0,L[7]=0,L[11]=0,L[15]=1,this}equals(D){let $=this.elements,Y=D.elements;for(let X=0;X<16;X++)if($[X]!==Y[X])return!1;return!0}fromArray(D,$=0){for(let Y=0;Y<16;Y++)this.elements[Y]=D[Y+$];return this}toArray(D=[],$=0){let Y=this.elements;return D[$]=Y[0],D[$+1]=Y[1],D[$+2]=Y[2],D[$+3]=Y[3],D[$+4]=Y[4],D[$+5]=Y[5],D[$+6]=Y[6],D[$+7]=Y[7],D[$+8]=Y[8],D[$+9]=Y[9],D[$+10]=Y[10],D[$+11]=Y[11],D[$+12]=Y[12],D[$+13]=Y[13],D[$+14]=Y[14],D[$+15]=Y[15],D}}var $0=new i,B5=new w7,tK=new i(0,0,0),eK=new i(1,1,1),Y2=new i,AD=new i,K5=new i,xX=new w7,gX=new J3;class R5{constructor(D=0,$=0,Y=0,X=R5.DEFAULT_ORDER){this.isEuler=!0,this._x=D,this._y=$,this._z=Y,this._order=X}get x(){return this._x}set x(D){this._x=D,this._onChangeCallback()}get y(){return this._y}set y(D){this._y=D,this._onChangeCallback()}get z(){return this._z}set z(D){this._z=D,this._onChangeCallback()}get order(){return this._order}set order(D){this._order=D,this._onChangeCallback()}set(D,$,Y,X=this._order){return this._x=D,this._y=$,this._z=Y,this._order=X,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(D){return this._x=D._x,this._y=D._y,this._z=D._z,this._order=D._order,this._onChangeCallback(),this}setFromRotationMatrix(D,$=this._order,Y=!0){let X=D.elements,N=X[0],K=X[4],M=X[8],J=X[1],L=X[5],Q=X[9],H=X[2],Z=X[6],W=X[10];switch($){case"XYZ":if(this._y=Math.asin(r7(M,-1,1)),Math.abs(M)<0.9999999)this._x=Math.atan2(-Q,W),this._z=Math.atan2(-K,N);else this._x=Math.atan2(Z,L),this._z=0;break;case"YXZ":if(this._x=Math.asin(-r7(Q,-1,1)),Math.abs(Q)<0.9999999)this._y=Math.atan2(M,W),this._z=Math.atan2(J,L);else this._y=Math.atan2(-H,N),this._z=0;break;case"ZXY":if(this._x=Math.asin(r7(Z,-1,1)),Math.abs(Z)<0.9999999)this._y=Math.atan2(-H,W),this._z=Math.atan2(-K,L);else this._y=0,this._z=Math.atan2(J,N);break;case"ZYX":if(this._y=Math.asin(-r7(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(Z,W),this._z=Math.atan2(J,N);else this._x=0,this._z=Math.atan2(-K,L);break;case"YZX":if(this._z=Math.asin(r7(J,-1,1)),Math.abs(J)<0.9999999)this._x=Math.atan2(-Q,L),this._y=Math.atan2(-H,N);else this._x=0,this._y=Math.atan2(M,W);break;case"XZY":if(this._z=Math.asin(-r7(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(Z,L),this._y=Math.atan2(M,N);else this._x=Math.atan2(-Q,W),this._y=0;break;default:S7("Euler: .setFromRotationMatrix() encountered an unknown order: "+$)}if(this._order=$,Y===!0)this._onChangeCallback();return this}setFromQuaternion(D,$,Y){return xX.makeRotationFromQuaternion(D),this.setFromRotationMatrix(xX,$,Y)}setFromVector3(D,$=this._order){return this.set(D.x,D.y,D.z,$)}reorder(D){return gX.setFromEuler(this),this.setFromQuaternion(gX,D)}equals(D){return D._x===this._x&&D._y===this._y&&D._z===this._z&&D._order===this._order}fromArray(D){if(this._x=D[0],this._y=D[1],this._z=D[2],D[3]!==void 0)this._order=D[3];return this._onChangeCallback(),this}toArray(D=[],$=0){return D[$]=this._x,D[$+1]=this._y,D[$+2]=this._z,D[$+3]=this._order,D}_onChange(D){return this._onChangeCallback=D,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}R5.DEFAULT_ORDER="XYZ";class N4{constructor(){this.mask=1}set(D){this.mask=(1<<D|0)>>>0}enable(D){this.mask|=1<<D|0}enableAll(){this.mask=-1}toggle(D){this.mask^=1<<D|0}disable(D){this.mask&=~(1<<D|0)}disableAll(){this.mask=0}test(D){return(this.mask&D.mask)!==0}isEnabled(D){return(this.mask&(1<<D|0))!==0}}var D9=0,uX=new i,Y0=new J3,h5=new w7,VD=new i,f0=new i,$9=new i,Y9=new J3,mX=new i(1,0,0),pX=new i(0,1,0),lX=new i(0,0,1),dX={type:"added"},X9={type:"removed"},X0={type:"childadded",child:null},X$={type:"childremoved",child:null};class A3 extends i5{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:D9++}),this.uuid=G2(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=A3.DEFAULT_UP.clone();let D=new i,$=new R5,Y=new J3,X=new i(1,1,1);function N(){Y.setFromEuler($,!1)}function K(){$.setFromQuaternion(Y,void 0,!1)}$._onChange(N),Y._onChange(K),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:D},rotation:{configurable:!0,enumerable:!0,value:$},quaternion:{configurable:!0,enumerable:!0,value:Y},scale:{configurable:!0,enumerable:!0,value:X},modelViewMatrix:{value:new w7},normalMatrix:{value:new g7}}),this.matrix=new w7,this.matrixWorld=new w7,this.matrixAutoUpdate=A3.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=A3.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new N4,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(D){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(D),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(D){return this.quaternion.premultiply(D),this}setRotationFromAxisAngle(D,$){this.quaternion.setFromAxisAngle(D,$)}setRotationFromEuler(D){this.quaternion.setFromEuler(D,!0)}setRotationFromMatrix(D){this.quaternion.setFromRotationMatrix(D)}setRotationFromQuaternion(D){this.quaternion.copy(D)}rotateOnAxis(D,$){return Y0.setFromAxisAngle(D,$),this.quaternion.multiply(Y0),this}rotateOnWorldAxis(D,$){return Y0.setFromAxisAngle(D,$),this.quaternion.premultiply(Y0),this}rotateX(D){return this.rotateOnAxis(mX,D)}rotateY(D){return this.rotateOnAxis(pX,D)}rotateZ(D){return this.rotateOnAxis(lX,D)}translateOnAxis(D,$){return uX.copy(D).applyQuaternion(this.quaternion),this.position.add(uX.multiplyScalar($)),this}translateX(D){return this.translateOnAxis(mX,D)}translateY(D){return this.translateOnAxis(pX,D)}translateZ(D){return this.translateOnAxis(lX,D)}localToWorld(D){return this.updateWorldMatrix(!0,!1),D.applyMatrix4(this.matrixWorld)}worldToLocal(D){return this.updateWorldMatrix(!0,!1),D.applyMatrix4(h5.copy(this.matrixWorld).invert())}lookAt(D,$,Y){if(D.isVector3)VD.copy(D);else VD.set(D,$,Y);let X=this.parent;if(this.updateWorldMatrix(!0,!1),f0.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)h5.lookAt(f0,VD,this.up);else h5.lookAt(VD,f0,this.up);if(this.quaternion.setFromRotationMatrix(h5),X)h5.extractRotation(X.matrixWorld),Y0.setFromRotationMatrix(h5),this.quaternion.premultiply(Y0.invert())}add(D){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.add(arguments[$]);return this}if(D===this)return f7("Object3D.add: object can't be added as a child of itself.",D),this;if(D&&D.isObject3D)D.removeFromParent(),D.parent=this,this.children.push(D),D.dispatchEvent(dX),X0.child=D,this.dispatchEvent(X0),X0.child=null;else f7("Object3D.add: object not an instance of THREE.Object3D.",D);return this}remove(D){if(arguments.length>1){for(let Y=0;Y<arguments.length;Y++)this.remove(arguments[Y]);return this}let $=this.children.indexOf(D);if($!==-1)D.parent=null,this.children.splice($,1),D.dispatchEvent(X9),X$.child=D,this.dispatchEvent(X$),X$.child=null;return this}removeFromParent(){let D=this.parent;if(D!==null)D.remove(this);return this}clear(){return this.remove(...this.children)}attach(D){if(this.updateWorldMatrix(!0,!1),h5.copy(this.matrixWorld).invert(),D.parent!==null)D.parent.updateWorldMatrix(!0,!1),h5.multiply(D.parent.matrixWorld);return D.applyMatrix4(h5),D.removeFromParent(),D.parent=this,this.children.push(D),D.updateWorldMatrix(!1,!0),D.dispatchEvent(dX),X0.child=D,this.dispatchEvent(X0),X0.child=null,this}getObjectById(D){return this.getObjectByProperty("id",D)}getObjectByName(D){return this.getObjectByProperty("name",D)}getObjectByProperty(D,$){if(this[D]===$)return this;for(let Y=0,X=this.children.length;Y<X;Y++){let K=this.children[Y].getObjectByProperty(D,$);if(K!==void 0)return K}return}getObjectsByProperty(D,$,Y=[]){if(this[D]===$)Y.push(this);let X=this.children;for(let N=0,K=X.length;N<K;N++)X[N].getObjectsByProperty(D,$,Y);return Y}getWorldPosition(D){return this.updateWorldMatrix(!0,!1),D.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(D){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(f0,D,$9),D}getWorldScale(D){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(f0,Y9,D),D}getWorldDirection(D){this.updateWorldMatrix(!0,!1);let $=this.matrixWorld.elements;return D.set($[8],$[9],$[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(D){D(this);let $=this.children;for(let Y=0,X=$.length;Y<X;Y++)$[Y].traverse(D)}traverseVisible(D){if(this.visible===!1)return;D(this);let $=this.children;for(let Y=0,X=$.length;Y<X;Y++)$[Y].traverseVisible(D)}traverseAncestors(D){let $=this.parent;if($!==null)D($),$.traverseAncestors(D)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let D=this.pivot;if(D!==null){let{x:$,y:Y,z:X}=D,N=this.matrix.elements;N[12]+=$-N[0]*$-N[4]*Y-N[8]*X,N[13]+=Y-N[1]*$-N[5]*Y-N[9]*X,N[14]+=X-N[2]*$-N[6]*Y-N[10]*X}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(D){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||D){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,D=!0}let $=this.children;for(let Y=0,X=$.length;Y<X;Y++)$[Y].updateMatrixWorld(D)}updateWorldMatrix(D,$,Y=!1){let X=this.parent;if(D===!0&&X!==null)X.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||Y){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,Y=!0}if($===!0){let N=this.children;for(let K=0,M=N.length;K<M;K++)N[K].updateWorldMatrix(!1,!0,Y)}}toJSON(D){let $=D===void 0||typeof D==="string",Y={};if($)D={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Y.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let X={};if(X.uuid=this.uuid,X.type=this.type,X.name=this.name,X.castShadow=this.castShadow,X.receiveShadow=this.receiveShadow,X.visible=this.visible,X.frustumCulled=this.frustumCulled,X.renderOrder=this.renderOrder,X.static=this.static,X.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)X.userData=this.userData;if(X.layers=this.layers.mask,X.matrix=this.matrix.toArray(),X.up=this.up.toArray(),this.pivot!==null)X.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)X.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)X.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(X.type="InstancedMesh",X.count=this.count,X.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)X.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(X.type="BatchedMesh",X.perObjectFrustumCulled=this.perObjectFrustumCulled,X.sortObjects=this.sortObjects,X.drawRanges=this._drawRanges,X.reservedRanges=this._reservedRanges,X.geometryInfo=this._geometryInfo.map((M)=>({...M,boundingBox:M.boundingBox?M.boundingBox.toJSON():void 0,boundingSphere:M.boundingSphere?M.boundingSphere.toJSON():void 0})),X.instanceInfo=this._instanceInfo.map((M)=>({...M})),X.availableInstanceIds=this._availableInstanceIds.slice(),X.availableGeometryIds=this._availableGeometryIds.slice(),X.nextIndexStart=this._nextIndexStart,X.nextVertexStart=this._nextVertexStart,X.geometryCount=this._geometryCount,X.maxInstanceCount=this._maxInstanceCount,X.maxVertexCount=this._maxVertexCount,X.maxIndexCount=this._maxIndexCount,X.geometryInitialized=this._geometryInitialized,X.matricesTexture=this._matricesTexture.toJSON(D),X.indirectTexture=this._indirectTexture.toJSON(D),this._colorsTexture!==null)X.colorsTexture=this._colorsTexture.toJSON(D);if(this.boundingSphere!==null)X.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)X.boundingBox=this.boundingBox.toJSON()}function N(M,J){if(M[J.uuid]===void 0)M[J.uuid]=J.toJSON(D);return J.uuid}if(this.isScene){if(this.background){if(this.background.isColor)X.background=this.background.toJSON();else if(this.background.isTexture)X.background=this.background.toJSON(D).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)X.environment=this.environment.toJSON(D).uuid}else if(this.isMesh||this.isLine||this.isPoints){X.geometry=N(D.geometries,this.geometry);let M=this.geometry.parameters;if(M!==void 0&&M.shapes!==void 0){let J=M.shapes;if(Array.isArray(J))for(let L=0,Q=J.length;L<Q;L++){let H=J[L];N(D.shapes,H)}else N(D.shapes,J)}}if(this.isSkinnedMesh){if(X.bindMode=this.bindMode,X.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)N(D.skeletons,this.skeleton),X.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let M=[];for(let J=0,L=this.material.length;J<L;J++)M.push(N(D.materials,this.material[J]));X.material=M}else X.material=N(D.materials,this.material);if(this.children.length>0){X.children=[];for(let M=0;M<this.children.length;M++)X.children.push(this.children[M].toJSON(D).object)}if(this.animations.length>0){X.animations=[];for(let M=0;M<this.animations.length;M++){let J=this.animations[M];X.animations.push(N(D.animations,J))}}if($){let M=K(D.geometries),J=K(D.materials),L=K(D.textures),Q=K(D.images),H=K(D.shapes),Z=K(D.skeletons),W=K(D.animations),B=K(D.nodes);if(M.length>0)Y.geometries=M;if(J.length>0)Y.materials=J;if(L.length>0)Y.textures=L;if(Q.length>0)Y.images=Q;if(H.length>0)Y.shapes=H;if(Z.length>0)Y.skeletons=Z;if(W.length>0)Y.animations=W;if(B.length>0)Y.nodes=B}return Y.object=X,Y;function K(M){let J=[];for(let L in M){let Q=M[L];delete Q.metadata,J.push(Q)}return J}}clone(D){return new this.constructor().copy(this,D)}copy(D,$=!0){if(this.name=D.name,this.up.copy(D.up),this.position.copy(D.position),this.rotation.order=D.rotation.order,this.quaternion.copy(D.quaternion),this.scale.copy(D.scale),this.pivot=D.pivot!==null?D.pivot.clone():null,this.matrix.copy(D.matrix),this.matrixWorld.copy(D.matrixWorld),this.matrixAutoUpdate=D.matrixAutoUpdate,this.matrixWorldAutoUpdate=D.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=D.matrixWorldNeedsUpdate,this.layers.mask=D.layers.mask,this.visible=D.visible,this.castShadow=D.castShadow,this.receiveShadow=D.receiveShadow,this.frustumCulled=D.frustumCulled,this.renderOrder=D.renderOrder,this.static=D.static,this.animations=D.animations.slice(),this.userData=JSON.parse(JSON.stringify(D.userData)),$===!0)for(let Y=0;Y<D.children.length;Y++){let X=D.children[Y];this.add(X.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}A3.DEFAULT_UP=new i(0,1,0);A3.DEFAULT_MATRIX_AUTO_UPDATE=!0;A3.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class J2 extends A3{constructor(){super();this.isGroup=!0,this.type="Group"}}var N9={type:"move"};class r0{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new J2,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new J2,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new i,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new i;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new J2,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new i,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new i,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(D){if(this._targetRay!==null)this._targetRay.dispatchEvent(D);if(this._grip!==null)this._grip.dispatchEvent(D);if(this._hand!==null)this._hand.dispatchEvent(D);return this}connect(D){if(D&&D.hand){let $=this._hand;if($)for(let Y of D.hand.values())this._getHandJoint($,Y)}return this.dispatchEvent({type:"connected",data:D}),this}disconnect(D){if(this.dispatchEvent({type:"disconnected",data:D}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(D,$,Y){let X=null,N=null,K=null,M=this._targetRay,J=this._grip,L=this._hand;if(D&&$.session.visibilityState!=="visible-blurred"){if(L&&D.hand){K=!0;for(let C of D.hand.values()){let R=$.getJointPose(C,Y),U=this._getHandJoint(L,C);if(R!==null)U.matrix.fromArray(R.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.matrixWorldNeedsUpdate=!0,U.jointRadius=R.radius;U.visible=R!==null}let Q=L.joints["index-finger-tip"],H=L.joints["thumb-tip"],Z=Q.position.distanceTo(H.position),W=0.02,B=0.005;if(L.inputState.pinching&&Z>W+B)L.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:D.handedness,target:this});else if(!L.inputState.pinching&&Z<=W-B)L.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:D.handedness,target:this})}else if(J!==null&&D.gripSpace){if(N=$.getPose(D.gripSpace,Y),N!==null){if(J.matrix.fromArray(N.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.matrixWorldNeedsUpdate=!0,N.linearVelocity)J.hasLinearVelocity=!0,J.linearVelocity.copy(N.linearVelocity);else J.hasLinearVelocity=!1;if(N.angularVelocity)J.hasAngularVelocity=!0,J.angularVelocity.copy(N.angularVelocity);else J.hasAngularVelocity=!1;if(J.eventsEnabled)J.dispatchEvent({type:"gripUpdated",data:D,target:this})}}if(M!==null){if(X=$.getPose(D.targetRaySpace,Y),X===null&&N!==null)X=N;if(X!==null){if(M.matrix.fromArray(X.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.matrixWorldNeedsUpdate=!0,X.linearVelocity)M.hasLinearVelocity=!0,M.linearVelocity.copy(X.linearVelocity);else M.hasLinearVelocity=!1;if(X.angularVelocity)M.hasAngularVelocity=!0,M.angularVelocity.copy(X.angularVelocity);else M.hasAngularVelocity=!1;this.dispatchEvent(N9)}}}if(M!==null)M.visible=X!==null;if(J!==null)J.visible=N!==null;if(L!==null)L.visible=K!==null;return this}_getHandJoint(D,$){if(D.joints[$.jointName]===void 0){let Y=new J2;Y.matrixAutoUpdate=!1,Y.visible=!1,D.joints[$.jointName]=Y,D.add(Y)}return D.joints[$.jointName]}}var W8={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},X2={h:0,s:0,l:0},ID={h:0,s:0,l:0};function N$(D,$,Y){if(Y<0)Y+=1;if(Y>1)Y-=1;if(Y<0.16666666666666666)return D+($-D)*6*Y;if(Y<0.5)return $;if(Y<0.6666666666666666)return D+($-D)*6*(0.6666666666666666-Y);return D}class A7{constructor(D,$,Y){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(D,$,Y)}set(D,$,Y){if($===void 0&&Y===void 0){let X=D;if(X&&X.isColor)this.copy(X);else if(typeof X==="number")this.setHex(X);else if(typeof X==="string")this.setStyle(X)}else this.setRGB(D,$,Y);return this}setScalar(D){return this.r=D,this.g=D,this.b=D,this}setHex(D,$="srgb"){return D=Math.floor(D),this.r=(D>>16&255)/255,this.g=(D>>8&255)/255,this.b=(D&255)/255,o7.colorSpaceToWorking(this,$),this}setRGB(D,$,Y,X=o7.workingColorSpace){return this.r=D,this.g=$,this.b=Y,o7.colorSpaceToWorking(this,X),this}setHSL(D,$,Y,X=o7.workingColorSpace){if(D=oK(D,1),$=r7($,0,1),Y=r7(Y,0,1),$===0)this.r=this.g=this.b=Y;else{let N=Y<=0.5?Y*(1+$):Y+$-Y*$,K=2*Y-N;this.r=N$(K,N,D+0.3333333333333333),this.g=N$(K,N,D),this.b=N$(K,N,D-0.3333333333333333)}return o7.colorSpaceToWorking(this,X),this}setStyle(D,$="srgb"){function Y(N){if(N===void 0)return;if(parseFloat(N)<1)S7("Color: Alpha component of "+D+" will be ignored.")}let X;if(X=/^(\w+)\(([^\)]*)\)/.exec(D)){let N,K=X[1],M=X[2];switch(K){case"rgb":case"rgba":if(N=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(M))return Y(N[4]),this.setRGB(Math.min(255,parseInt(N[1],10))/255,Math.min(255,parseInt(N[2],10))/255,Math.min(255,parseInt(N[3],10))/255,$);if(N=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(M))return Y(N[4]),this.setRGB(Math.min(100,parseFloat(N[1]))/100,Math.min(100,parseFloat(N[2]))/100,Math.min(100,parseFloat(N[3]))/100,$);break;case"hsl":case"hsla":if(N=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(M))return Y(N[4]),this.setHSL(parseFloat(N[1])/360,parseFloat(N[2])/100,parseFloat(N[3])/100,$);break;default:S7("Color: Unknown color model "+D)}}else if(X=/^\#([A-Fa-f\d]+)$/.exec(D)){let N=X[1],K=N.length;if(K===3)return this.setRGB(parseInt(N.charAt(0),16)/15,parseInt(N.charAt(1),16)/15,parseInt(N.charAt(2),16)/15,$);else if(K===6)return this.setHex(parseInt(N,16),$);else S7("Color: Invalid hex color "+D)}else if(D&&D.length>0)return this.setColorName(D,$);return this}setColorName(D,$="srgb"){let Y=W8[D.toLowerCase()];if(Y!==void 0)this.setHex(Y,$);else S7("Color: Unknown color "+D);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(D){return this.r=D.r,this.g=D.g,this.b=D.b,this}copySRGBToLinear(D){return this.r=p5(D.r),this.g=p5(D.g),this.b=p5(D.b),this}copyLinearToSRGB(D){return this.r=H0(D.r),this.g=H0(D.g),this.b=H0(D.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(D="srgb"){return o7.workingToColorSpace(d3.copy(this),D),Math.round(r7(d3.r*255,0,255))*65536+Math.round(r7(d3.g*255,0,255))*256+Math.round(r7(d3.b*255,0,255))}getHexString(D="srgb"){return("000000"+this.getHex(D).toString(16)).slice(-6)}getHSL(D,$=o7.workingColorSpace){o7.workingToColorSpace(d3.copy(this),$);let{r:Y,g:X,b:N}=d3,K=Math.max(Y,X,N),M=Math.min(Y,X,N),J,L,Q=(M+K)/2;if(M===K)J=0,L=0;else{let H=K-M;switch(L=Q<=0.5?H/(K+M):H/(2-K-M),K){case Y:J=(X-N)/H+(X<N?6:0);break;case X:J=(N-Y)/H+2;break;case N:J=(Y-X)/H+4;break}J/=6}return D.h=J,D.s=L,D.l=Q,D}getRGB(D,$=o7.workingColorSpace){return o7.workingToColorSpace(d3.copy(this),$),D.r=d3.r,D.g=d3.g,D.b=d3.b,D}getStyle(D="srgb"){o7.workingToColorSpace(d3.copy(this),D);let{r:$,g:Y,b:X}=d3;if(D!=="srgb")return`color(${D} ${$.toFixed(3)} ${Y.toFixed(3)} ${X.toFixed(3)})`;return`rgb(${Math.round($*255)},${Math.round(Y*255)},${Math.round(X*255)})`}offsetHSL(D,$,Y){return this.getHSL(X2),this.setHSL(X2.h+D,X2.s+$,X2.l+Y)}add(D){return this.r+=D.r,this.g+=D.g,this.b+=D.b,this}addColors(D,$){return this.r=D.r+$.r,this.g=D.g+$.g,this.b=D.b+$.b,this}addScalar(D){return this.r+=D,this.g+=D,this.b+=D,this}sub(D){return this.r=Math.max(0,this.r-D.r),this.g=Math.max(0,this.g-D.g),this.b=Math.max(0,this.b-D.b),this}multiply(D){return this.r*=D.r,this.g*=D.g,this.b*=D.b,this}multiplyScalar(D){return this.r*=D,this.g*=D,this.b*=D,this}lerp(D,$){return this.r+=(D.r-this.r)*$,this.g+=(D.g-this.g)*$,this.b+=(D.b-this.b)*$,this}lerpColors(D,$,Y){return this.r=D.r+($.r-D.r)*Y,this.g=D.g+($.g-D.g)*Y,this.b=D.b+($.b-D.b)*Y,this}lerpHSL(D,$){this.getHSL(X2),D.getHSL(ID);let Y=t4(X2.h,ID.h,$),X=t4(X2.s,ID.s,$),N=t4(X2.l,ID.l,$);return this.setHSL(Y,X,N),this}setFromVector3(D){return this.r=D.x,this.g=D.y,this.b=D.z,this}applyMatrix3(D){let $=this.r,Y=this.g,X=this.b,N=D.elements;return this.r=N[0]*$+N[3]*Y+N[6]*X,this.g=N[1]*$+N[4]*Y+N[7]*X,this.b=N[2]*$+N[5]*Y+N[8]*X,this}equals(D){return D.r===this.r&&D.g===this.g&&D.b===this.b}fromArray(D,$=0){return this.r=D[$],this.g=D[$+1],this.b=D[$+2],this}toArray(D=[],$=0){return D[$]=this.r,D[$+1]=this.g,D[$+2]=this.b,D}fromBufferAttribute(D,$){return this.r=D.getX($),this.g=D.getY($),this.b=D.getZ($),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var d3=new A7;A7.NAMES=W8;class t0{constructor(D,$=0.00025){this.isFogExp2=!0,this.name="",this.color=new A7(D),this.density=$}clone(){return new t0(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class y2 extends A3{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new R5,this.environmentIntensity=1,this.environmentRotation=new R5,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(D,$){return super.copy(D,$),this.background=D.background!==null?D.background.clone():null,this.environment=D.environment!==null?D.environment.clone():null,this.fog=D.fog!==null?D.fog.clone():null,this.backgroundBlurriness=D.backgroundBlurriness,this.backgroundIntensity=D.backgroundIntensity,this.backgroundRotation.copy(D.backgroundRotation),this.environmentIntensity=D.environmentIntensity,this.environmentRotation.copy(D.environmentRotation),this.overrideMaterial=D.overrideMaterial!==null?D.overrideMaterial.clone():null,this.matrixAutoUpdate=D.matrixAutoUpdate,this}toJSON(D){let $=super.toJSON(D);if(this.fog!==null)$.object.fog=this.fog.toJSON();return $.object.backgroundBlurriness=this.backgroundBlurriness,$.object.backgroundIntensity=this.backgroundIntensity,$.object.backgroundRotation=this.backgroundRotation.toArray(),$.object.environmentIntensity=this.environmentIntensity,$.object.environmentRotation=this.environmentRotation.toArray(),$}}var F5=new i,x5=new i,K$=new i,g5=new i,N0=new i,K0=new i,cX=new i,M$=new i,J$=new i,L$=new i,Q$=new M3,W$=new M3,Z$=new M3;class W5{constructor(D=new i,$=new i,Y=new i){this.a=D,this.b=$,this.c=Y}static getNormal(D,$,Y,X){X.subVectors(Y,$),F5.subVectors(D,$),X.cross(F5);let N=X.lengthSq();if(N>0)return X.multiplyScalar(1/Math.sqrt(N));return X.set(0,0,0)}static getBarycoord(D,$,Y,X,N){F5.subVectors(X,$),x5.subVectors(Y,$),K$.subVectors(D,$);let K=F5.dot(F5),M=F5.dot(x5),J=F5.dot(K$),L=x5.dot(x5),Q=x5.dot(K$),H=K*L-M*M;if(H===0)return N.set(0,0,0),null;let Z=1/H,W=(L*J-M*Q)*Z,B=(K*Q-M*J)*Z;return N.set(1-W-B,B,W)}static containsPoint(D,$,Y,X){if(this.getBarycoord(D,$,Y,X,g5)===null)return!1;return g5.x>=0&&g5.y>=0&&g5.x+g5.y<=1}static getInterpolation(D,$,Y,X,N,K,M,J){if(this.getBarycoord(D,$,Y,X,g5)===null){if(J.x=0,J.y=0,"z"in J)J.z=0;if("w"in J)J.w=0;return null}return J.setScalar(0),J.addScaledVector(N,g5.x),J.addScaledVector(K,g5.y),J.addScaledVector(M,g5.z),J}static getInterpolatedAttribute(D,$,Y,X,N,K){return Q$.setScalar(0),W$.setScalar(0),Z$.setScalar(0),Q$.fromBufferAttribute(D,$),W$.fromBufferAttribute(D,Y),Z$.fromBufferAttribute(D,X),K.setScalar(0),K.addScaledVector(Q$,N.x),K.addScaledVector(W$,N.y),K.addScaledVector(Z$,N.z),K}static isFrontFacing(D,$,Y,X){return F5.subVectors(Y,$),x5.subVectors(D,$),F5.cross(x5).dot(X)<0}set(D,$,Y){return this.a.copy(D),this.b.copy($),this.c.copy(Y),this}setFromPointsAndIndices(D,$,Y,X){return this.a.copy(D[$]),this.b.copy(D[Y]),this.c.copy(D[X]),this}setFromAttributeAndIndices(D,$,Y,X){return this.a.fromBufferAttribute(D,$),this.b.fromBufferAttribute(D,Y),this.c.fromBufferAttribute(D,X),this}clone(){return new this.constructor().copy(this)}copy(D){return this.a.copy(D.a),this.b.copy(D.b),this.c.copy(D.c),this}getArea(){return F5.subVectors(this.c,this.b),x5.subVectors(this.a,this.b),F5.cross(x5).length()*0.5}getMidpoint(D){return D.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(D){return W5.getNormal(this.a,this.b,this.c,D)}getPlane(D){return D.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(D,$){return W5.getBarycoord(D,this.a,this.b,this.c,$)}getInterpolation(D,$,Y,X,N){return W5.getInterpolation(D,this.a,this.b,this.c,$,Y,X,N)}containsPoint(D){return W5.containsPoint(D,this.a,this.b,this.c)}isFrontFacing(D){return W5.isFrontFacing(this.a,this.b,this.c,D)}intersectsBox(D){return D.intersectsTriangle(this)}closestPointToPoint(D,$){let Y=this.a,X=this.b,N=this.c,K,M;N0.subVectors(X,Y),K0.subVectors(N,Y),M$.subVectors(D,Y);let J=N0.dot(M$),L=K0.dot(M$);if(J<=0&&L<=0)return $.copy(Y);J$.subVectors(D,X);let Q=N0.dot(J$),H=K0.dot(J$);if(Q>=0&&H<=Q)return $.copy(X);let Z=J*H-Q*L;if(Z<=0&&J>=0&&Q<=0&&J-Q>0)return K=J/(J-Q),$.copy(Y).addScaledVector(N0,K);L$.subVectors(D,N);let W=N0.dot(L$),B=K0.dot(L$);if(B>=0&&W<=B)return $.copy(N);let C=W*L-J*B;if(C<=0&&L>=0&&B<=0)return M=L/(L-B),$.copy(Y).addScaledVector(K0,M);let R=Q*B-W*H;if(R<=0&&H-Q>=0&&W-B>=0)return cX.subVectors(N,X),M=(H-Q)/(H-Q+(W-B)),$.copy(X).addScaledVector(cX,M);let U=1/(R+C+Z);return K=C*U,M=Z*U,$.copy(Y).addScaledVector(N0,K).addScaledVector(K0,M)}equals(D){return D.a.equals(this.a)&&D.b.equals(this.b)&&D.c.equals(this.c)}}class S5{constructor(D=new i(1/0,1/0,1/0),$=new i(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=D,this.max=$}set(D,$){return this.min.copy(D),this.max.copy($),this}setFromArray(D){this.makeEmpty();for(let $=0,Y=D.length;$<Y;$+=3)this.expandByPoint(O5.fromArray(D,$));return this}setFromBufferAttribute(D){this.makeEmpty();for(let $=0,Y=D.count;$<Y;$++)this.expandByPoint(O5.fromBufferAttribute(D,$));return this}setFromPoints(D){this.makeEmpty();for(let $=0,Y=D.length;$<Y;$++)this.expandByPoint(D[$]);return this}setFromCenterAndSize(D,$){let Y=O5.copy($).multiplyScalar(0.5);return this.min.copy(D).sub(Y),this.max.copy(D).add(Y),this}setFromObject(D,$=!1){return this.makeEmpty(),this.expandByObject(D,$)}clone(){return new this.constructor().copy(this)}copy(D){return this.min.copy(D.min),this.max.copy(D.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(D){return this.isEmpty()?D.set(0,0,0):D.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(D){return this.isEmpty()?D.set(0,0,0):D.subVectors(this.max,this.min)}expandByPoint(D){return this.min.min(D),this.max.max(D),this}expandByVector(D){return this.min.sub(D),this.max.add(D),this}expandByScalar(D){return this.min.addScalar(-D),this.max.addScalar(D),this}expandByObject(D,$=!1){D.updateWorldMatrix(!1,!1);let Y=D.geometry;if(Y!==void 0){let N=Y.getAttribute("position");if($===!0&&N!==void 0&&D.isInstancedMesh!==!0&&D.isBatchedMesh!==!0)for(let K=0,M=N.count;K<M;K++){if(D.isMesh===!0)D.getVertexPosition(K,O5);else O5.fromBufferAttribute(N,K);O5.applyMatrix4(D.matrixWorld),this.expandByPoint(O5)}else{if(D.boundingBox!==void 0){if(D.boundingBox===null)D.computeBoundingBox();kD.copy(D.boundingBox)}else{if(Y.boundingBox===null)Y.computeBoundingBox();kD.copy(Y.boundingBox)}kD.applyMatrix4(D.matrixWorld),this.union(kD)}}let X=D.children;for(let N=0,K=X.length;N<K;N++)this.expandByObject(X[N],$);return this}containsPoint(D){return D.x>=this.min.x&&D.x<=this.max.x&&D.y>=this.min.y&&D.y<=this.max.y&&D.z>=this.min.z&&D.z<=this.max.z}containsBox(D){return this.min.x<=D.min.x&&D.max.x<=this.max.x&&this.min.y<=D.min.y&&D.max.y<=this.max.y&&this.min.z<=D.min.z&&D.max.z<=this.max.z}getParameter(D,$){return $.set((D.x-this.min.x)/(this.max.x-this.min.x),(D.y-this.min.y)/(this.max.y-this.min.y),(D.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(D){return D.max.x>=this.min.x&&D.min.x<=this.max.x&&D.max.y>=this.min.y&&D.min.y<=this.max.y&&D.max.z>=this.min.z&&D.min.z<=this.max.z}intersectsSphere(D){return this.clampPoint(D.center,O5),O5.distanceToSquared(D.center)<=D.radius*D.radius}intersectsPlane(D){let $,Y;if(D.normal.x>0)$=D.normal.x*this.min.x,Y=D.normal.x*this.max.x;else $=D.normal.x*this.max.x,Y=D.normal.x*this.min.x;if(D.normal.y>0)$+=D.normal.y*this.min.y,Y+=D.normal.y*this.max.y;else $+=D.normal.y*this.max.y,Y+=D.normal.y*this.min.y;if(D.normal.z>0)$+=D.normal.z*this.min.z,Y+=D.normal.z*this.max.z;else $+=D.normal.z*this.max.z,Y+=D.normal.z*this.min.z;return $<=-D.constant&&Y>=-D.constant}intersectsTriangle(D){if(this.isEmpty())return!1;this.getCenter(y0),TD.subVectors(this.max,y0),M0.subVectors(D.a,y0),J0.subVectors(D.b,y0),L0.subVectors(D.c,y0),N2.subVectors(J0,M0),K2.subVectors(L0,J0),I2.subVectors(M0,L0);let $=[0,-N2.z,N2.y,0,-K2.z,K2.y,0,-I2.z,I2.y,N2.z,0,-N2.x,K2.z,0,-K2.x,I2.z,0,-I2.x,-N2.y,N2.x,0,-K2.y,K2.x,0,-I2.y,I2.x,0];if(!G$($,M0,J0,L0,TD))return!1;if($=[1,0,0,0,1,0,0,0,1],!G$($,M0,J0,L0,TD))return!1;return zD.crossVectors(N2,K2),$=[zD.x,zD.y,zD.z],G$($,M0,J0,L0,TD)}clampPoint(D,$){return $.copy(D).clamp(this.min,this.max)}distanceToPoint(D){return this.clampPoint(D,O5).distanceTo(D)}getBoundingSphere(D){if(this.isEmpty())D.makeEmpty();else this.getCenter(D.center),D.radius=this.getSize(O5).length()*0.5;return D}intersect(D){if(this.min.max(D.min),this.max.min(D.max),this.isEmpty())this.makeEmpty();return this}union(D){return this.min.min(D.min),this.max.max(D.max),this}applyMatrix4(D){if(this.isEmpty())return this;return u5[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(D),u5[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(D),u5[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(D),u5[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(D),u5[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(D),u5[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(D),u5[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(D),u5[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(D),this.setFromPoints(u5),this}translate(D){return this.min.add(D),this.max.add(D),this}equals(D){return D.min.equals(this.min)&&D.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(D){return this.min.fromArray(D.min),this.max.fromArray(D.max),this}}var u5=[new i,new i,new i,new i,new i,new i,new i,new i],O5=new i,kD=new S5,M0=new i,J0=new i,L0=new i,N2=new i,K2=new i,I2=new i,y0=new i,TD=new i,zD=new i,k2=new i;function G$(D,$,Y,X,N){for(let K=0,M=D.length-3;K<=M;K+=3){k2.fromArray(D,K);let J=N.x*Math.abs(k2.x)+N.y*Math.abs(k2.y)+N.z*Math.abs(k2.z),L=$.dot(k2),Q=Y.dot(k2),H=X.dot(k2);if(Math.max(-Math.max(L,Q,H),Math.min(L,Q,H))>J)return!1}return!0}var O3=new i,SD=new x7,K9=0;class R3 extends i5{constructor(D,$,Y=!1){super();if(Array.isArray(D))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:K9++}),this.name="",this.array=D,this.itemSize=$,this.count=D!==void 0?D.length/$:0,this.normalized=Y,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=D!==void 0?Y4(D):void 0}onUploadCallback(){}set needsUpdate(D){if(D===!0)this.version++}setUsage(D){return this.usage=D,this}addUpdateRange(D,$){this.updateRanges.push({start:D,count:$})}clearUpdateRanges(){this.updateRanges.length=0}copy(D){return this.name=D.name,this.array=new D.array.constructor(D.array),this.itemSize=D.itemSize,this.count=D.count,this.normalized=D.normalized,this.usage=D.usage,this.gpuType=D.gpuType,this._normalizationScale=D._normalizationScale,this}copyAt(D,$,Y){D*=this.itemSize,Y*=$.itemSize;for(let X=0,N=this.itemSize;X<N;X++)this.array[D+X]=$.array[Y+X];return this}copyArray(D){return this.array.set(D),this}applyMatrix3(D){if(this.itemSize===2)for(let $=0,Y=this.count;$<Y;$++)SD.fromBufferAttribute(this,$),SD.applyMatrix3(D),this.setXY($,SD.x,SD.y);else if(this.itemSize===3)for(let $=0,Y=this.count;$<Y;$++)O3.fromBufferAttribute(this,$),O3.applyMatrix3(D),this.setXYZ($,O3.x,O3.y,O3.z);return this}applyMatrix4(D){for(let $=0,Y=this.count;$<Y;$++)O3.fromBufferAttribute(this,$),O3.applyMatrix4(D),this.setXYZ($,O3.x,O3.y,O3.z);return this}applyNormalMatrix(D){for(let $=0,Y=this.count;$<Y;$++)O3.fromBufferAttribute(this,$),O3.applyNormalMatrix(D),this.setXYZ($,O3.x,O3.y,O3.z);return this}transformDirection(D){for(let $=0,Y=this.count;$<Y;$++)O3.fromBufferAttribute(this,$),O3.transformDirection(D),this.setXYZ($,O3.x,O3.y,O3.z);return this}set(D,$=0){return this.array.set(D,$),this}getComponent(D,$){let Y=this.array[D*this.itemSize+$];if(this.normalized)Y=this._denormalize(Y);return Y}setComponent(D,$,Y){if(this.normalized)Y=this._normalize(Y);return this.array[D*this.itemSize+$]=Y,this}getX(D){let $=this.array[D*this.itemSize];if(this.normalized)$=this._denormalize($);return $}setX(D,$){if(this.normalized)$=this._normalize($);return this.array[D*this.itemSize]=$,this}getY(D){let $=this.array[D*this.itemSize+1];if(this.normalized)$=this._denormalize($);return $}setY(D,$){if(this.normalized)$=this._normalize($);return this.array[D*this.itemSize+1]=$,this}getZ(D){let $=this.array[D*this.itemSize+2];if(this.normalized)$=this._denormalize($);return $}setZ(D,$){if(this.normalized)$=this._normalize($);return this.array[D*this.itemSize+2]=$,this}getW(D){let $=this.array[D*this.itemSize+3];if(this.normalized)$=this._denormalize($);return $}setW(D,$){if(this.normalized)$=this._normalize($);return this.array[D*this.itemSize+3]=$,this}setXY(D,$,Y){if(D*=this.itemSize,this.normalized)$=this._normalize($),Y=this._normalize(Y);return this.array[D+0]=$,this.array[D+1]=Y,this}setXYZ(D,$,Y,X){if(D*=this.itemSize,this.normalized)$=this._normalize($),Y=this._normalize(Y),X=this._normalize(X);return this.array[D+0]=$,this.array[D+1]=Y,this.array[D+2]=X,this}setXYZW(D,$,Y,X,N){if(D*=this.itemSize,this.normalized)$=this._normalize($),Y=this._normalize(Y),X=this._normalize(X),N=this._normalize(N);return this.array[D+0]=$,this.array[D+1]=Y,this.array[D+2]=X,this.array[D+3]=N,this}onUpload(D){return this.onUploadCallback=D,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let D={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return D.name=this.name,D.usage=this.usage,D.gpuType=this.gpuType,D}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(D){let $=this._normalizationScale;return $!==void 0?Math.max(D/$,-1):L8(D,this.array)}_normalize(D){let $=this._normalizationScale;return $!==void 0?Math.round(D*$):Q8(D,this.array)}}class _0 extends R3{constructor(D,$,Y){super(new Uint16Array(D),$,Y)}}class K4 extends R3{constructor(D,$,Y){super(new Uint32Array(D),$,Y)}}class c7 extends R3{constructor(D,$,Y){super(new Float32Array(D),$,Y)}}var M9=new S5,b0=new i,E$=new i;class o5{constructor(D=new i,$=-1){this.isSphere=!0,this.center=D,this.radius=$}set(D,$){return this.center.copy(D),this.radius=$,this}setFromPoints(D,$){let Y=this.center;if($!==void 0)Y.copy($);else M9.setFromPoints(D).getCenter(Y);let X=0;for(let N=0,K=D.length;N<K;N++)X=Math.max(X,Y.distanceToSquared(D[N]));return this.radius=Math.sqrt(X),this}copy(D){return this.center.copy(D.center),this.radius=D.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(D){return D.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(D){return D.distanceTo(this.center)-this.radius}intersectsSphere(D){let $=this.radius+D.radius;return D.center.distanceToSquared(this.center)<=$*$}intersectsBox(D){return D.intersectsSphere(this)}intersectsPlane(D){return Math.abs(D.distanceToPoint(this.center))<=this.radius}clampPoint(D,$){let Y=this.center.distanceToSquared(D);if($.copy(D),Y>this.radius*this.radius)$.sub(this.center).normalize(),$.multiplyScalar(this.radius).add(this.center);return $}getBoundingBox(D){if(this.isEmpty())return D.makeEmpty(),D;return D.set(this.center,this.center),D.expandByScalar(this.radius),D}applyMatrix4(D){return this.center.applyMatrix4(D),this.radius=this.radius*D.getMaxScaleOnAxis(),this}translate(D){return this.center.add(D),this}expandByPoint(D){if(this.isEmpty())return this.center.copy(D),this.radius=0,this;b0.subVectors(D,this.center);let $=b0.lengthSq();if($>this.radius*this.radius){let Y=Math.sqrt($),X=(Y-this.radius)*0.5;this.center.addScaledVector(b0,X/Y),this.radius+=X}return this}union(D){if(D.isEmpty())return this;if(this.isEmpty())return this.copy(D),this;if(this.center.equals(D.center)===!0)this.radius=Math.max(this.radius,D.radius);else E$.subVectors(D.center,this.center).setLength(D.radius),this.expandByPoint(b0.copy(D.center).add(E$)),this.expandByPoint(b0.copy(D.center).sub(E$));return this}equals(D){return D.center.equals(this.center)&&D.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(D){return this.radius=D.radius,this.center.fromArray(D.center),this}}var J9=0,Q5=new w7,H$=new A3,Q0=new i,M5=new S5,h0=new S5,j3=new i;class K3 extends i5{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:J9++}),this.uuid=G2(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(D){if(Array.isArray(D))this.index=new((nK(D))?K4:_0)(D,1);else this.index=D;return this}setIndirect(D,$=0){return this.indirect=D,this.indirectOffset=$,this}getIndirect(){return this.indirect}getAttribute(D){return this.attributes[D]}setAttribute(D,$){return this.attributes[D]=$,this}deleteAttribute(D){return delete this.attributes[D],this}hasAttribute(D){return this.attributes[D]!==void 0}addGroup(D,$,Y=0){this.groups.push({start:D,count:$,materialIndex:Y})}clearGroups(){this.groups=[]}setDrawRange(D,$){this.drawRange.start=D,this.drawRange.count=$}applyMatrix4(D){let $=this.attributes.position;if($!==void 0)$.applyMatrix4(D),$.needsUpdate=!0;let Y=this.attributes.normal;if(Y!==void 0){let N=new g7().getNormalMatrix(D);Y.applyNormalMatrix(N),Y.needsUpdate=!0}let X=this.attributes.tangent;if(X!==void 0)X.transformDirection(D),X.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(D){return Q5.makeRotationFromQuaternion(D),this.applyMatrix4(Q5),this}rotateX(D){return Q5.makeRotationX(D),this.applyMatrix4(Q5),this}rotateY(D){return Q5.makeRotationY(D),this.applyMatrix4(Q5),this}rotateZ(D){return Q5.makeRotationZ(D),this.applyMatrix4(Q5),this}translate(D,$,Y){return Q5.makeTranslation(D,$,Y),this.applyMatrix4(Q5),this}scale(D,$,Y){return Q5.makeScale(D,$,Y),this.applyMatrix4(Q5),this}lookAt(D){return H$.lookAt(D),H$.updateMatrix(),this.applyMatrix4(H$.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Q0).negate(),this.translate(Q0.x,Q0.y,Q0.z),this}setFromPoints(D){let $=this.getAttribute("position");if($===void 0){let Y=[];for(let X=0,N=D.length;X<N;X++){let K=D[X];Y.push(K.x,K.y,K.z||0)}this.setAttribute("position",new c7(Y,3))}else{let Y=Math.min(D.length,$.count);for(let X=0;X<Y;X++){let N=D[X];$.setXYZ(X,N.x,N.y,N.z||0)}if(D.length>$.count)S7("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");$.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new S5;let D=this.attributes.position,$=this.morphAttributes.position;if(D&&D.isGLBufferAttribute){f7("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new i(-1/0,-1/0,-1/0),new i(1/0,1/0,1/0));return}if(D!==void 0){if(this.boundingBox.setFromBufferAttribute(D),$)for(let Y=0,X=$.length;Y<X;Y++){let N=$[Y];if(M5.setFromBufferAttribute(N),this.morphTargetsRelative)j3.addVectors(this.boundingBox.min,M5.min),this.boundingBox.expandByPoint(j3),j3.addVectors(this.boundingBox.max,M5.max),this.boundingBox.expandByPoint(j3);else this.boundingBox.expandByPoint(M5.min),this.boundingBox.expandByPoint(M5.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))f7('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new o5;let D=this.attributes.position,$=this.morphAttributes.position;if(D&&D.isGLBufferAttribute){f7("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new i,1/0);return}if(D){let Y=this.boundingSphere.center;if(M5.setFromBufferAttribute(D),$)for(let N=0,K=$.length;N<K;N++){let M=$[N];if(h0.setFromBufferAttribute(M),this.morphTargetsRelative)j3.addVectors(M5.min,h0.min),M5.expandByPoint(j3),j3.addVectors(M5.max,h0.max),M5.expandByPoint(j3);else M5.expandByPoint(h0.min),M5.expandByPoint(h0.max)}M5.getCenter(Y);let X=0;for(let N=0,K=D.count;N<K;N++)j3.fromBufferAttribute(D,N),X=Math.max(X,Y.distanceToSquared(j3));if($)for(let N=0,K=$.length;N<K;N++){let M=$[N],J=this.morphTargetsRelative;for(let L=0,Q=M.count;L<Q;L++){if(j3.fromBufferAttribute(M,L),J)Q0.fromBufferAttribute(D,L),j3.add(Q0);X=Math.max(X,Y.distanceToSquared(j3))}}if(this.boundingSphere.radius=Math.sqrt(X),isNaN(this.boundingSphere.radius))f7('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let D=this.index,$=this.attributes;if(D===null||$.position===void 0||$.normal===void 0||$.uv===void 0){f7("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Y,normal:X,uv:N}=$,K=this.getAttribute("tangent");if(K===void 0||K.count!==Y.count)K=new R3(new Float32Array(4*Y.count),4),this.setAttribute("tangent",K);let M=[],J=[],L=new Uint8Array(Y.count);for(let P=0;P<Y.count;P++)M[P]=new i,J[P]=new i;let Q=new i,H=new i,Z=new i,W=new x7,B=new x7,C=new x7,R=new i,U=new i;function E(P,k,T){L[P]=L[k]=L[T]=1,Q.fromBufferAttribute(Y,P),H.fromBufferAttribute(Y,k),Z.fromBufferAttribute(Y,T),W.fromBufferAttribute(N,P),B.fromBufferAttribute(N,k),C.fromBufferAttribute(N,T),H.sub(Q),Z.sub(Q),B.sub(W),C.sub(W);let V=1/(B.x*C.y-C.x*B.y);if(!isFinite(V))return;R.copy(H).multiplyScalar(C.y).addScaledVector(Z,-B.y).multiplyScalar(V),U.copy(Z).multiplyScalar(B.x).addScaledVector(H,-C.x).multiplyScalar(V),M[P].add(R),M[k].add(R),M[T].add(R),J[P].add(U),J[k].add(U),J[T].add(U)}let O=this.groups;if(O.length===0)O=[{start:0,count:D.count}];for(let P=0,k=O.length;P<k;++P){let T=O[P],V=T.start,S=T.count;for(let A=V,z=V+S;A<z;A+=3)E(D.getX(A+0),D.getX(A+1),D.getX(A+2))}let _=new i,F=new i,I=new i,q=new i;function G(P){I.fromBufferAttribute(X,P),q.copy(I);let k=M[P];_.copy(k),_.sub(I.multiplyScalar(I.dot(k))).normalize(),F.crossVectors(q,k);let V=F.dot(J[P])<0?-1:1;K.setXYZW(P,_.x,_.y,_.z,V)}for(let P=0,k=Y.count;P<k;++P)if(L[P])G(P);this._transformed=!0}computeVertexNormals(){let D=this.index,$=this.getAttribute("position");if($!==void 0){let Y=this.getAttribute("normal");if(Y===void 0||Y.count!==$.count)Y=new R3(new Float32Array($.count*3),3),this.setAttribute("normal",Y);else for(let Z=0,W=Y.count;Z<W;Z++)Y.setXYZ(Z,0,0,0);let X=new i,N=new i,K=new i,M=new i,J=new i,L=new i,Q=new i,H=new i;if(D)for(let Z=0,W=D.count;Z<W;Z+=3){let B=D.getX(Z+0),C=D.getX(Z+1),R=D.getX(Z+2);X.fromBufferAttribute($,B),N.fromBufferAttribute($,C),K.fromBufferAttribute($,R),Q.subVectors(K,N),H.subVectors(X,N),Q.cross(H),M.fromBufferAttribute(Y,B),J.fromBufferAttribute(Y,C),L.fromBufferAttribute(Y,R),M.add(Q),J.add(Q),L.add(Q),Y.setXYZ(B,M.x,M.y,M.z),Y.setXYZ(C,J.x,J.y,J.z),Y.setXYZ(R,L.x,L.y,L.z)}else for(let Z=0,W=$.count;Z<W;Z+=3)X.fromBufferAttribute($,Z+0),N.fromBufferAttribute($,Z+1),K.fromBufferAttribute($,Z+2),Q.subVectors(K,N),H.subVectors(X,N),Q.cross(H),Y.setXYZ(Z+0,Q.x,Q.y,Q.z),Y.setXYZ(Z+1,Q.x,Q.y,Q.z),Y.setXYZ(Z+2,Q.x,Q.y,Q.z);this.normalizeNormals(),Y.needsUpdate=!0}}normalizeNormals(){let D=this.attributes.normal;for(let $=0,Y=D.count;$<Y;$++)j3.fromBufferAttribute(D,$),j3.normalize(),D.setXYZ($,j3.x,j3.y,j3.z)}toNonIndexed(){function D(M,J){let{array:L,itemSize:Q,normalized:H}=M,Z=new L.constructor(J.length*Q),W=0,B=0;for(let C=0,R=J.length;C<R;C++){if(M.isInterleavedBufferAttribute)W=J[C]*M.data.stride+M.offset;else W=J[C]*Q;for(let U=0;U<Q;U++)Z[B++]=L[W++]}return new R3(Z,Q,H)}if(this.index===null)return S7("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let $=new K3,Y=this.index.array,X=this.attributes;for(let M in X){let J=X[M],L=D(J,Y);$.setAttribute(M,L)}let N=this.morphAttributes;for(let M in N){let J=[],L=N[M];for(let Q=0,H=L.length;Q<H;Q++){let Z=L[Q],W=D(Z,Y);J.push(W)}$.morphAttributes[M]=J}$.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;for(let M=0,J=K.length;M<J;M++){let L=K[M];$.addGroup(L.start,L.count,L.materialIndex)}return $}toJSON(){let D={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(D.uuid=this.uuid,D.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,D.name=this.name,Object.keys(this.userData).length>0)D.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let J=this.parameters;for(let L in J)if(J[L]!==void 0)D[L]=J[L];return D}D.data={attributes:{}};let $=this.index;if($!==null)D.data.index={type:$.array.constructor.name,array:Array.prototype.slice.call($.array)};let Y=this.attributes;for(let J in Y){let L=Y[J];D.data.attributes[J]=L.toJSON(D.data)}let X={},N=!1;for(let J in this.morphAttributes){let L=this.morphAttributes[J],Q=[];for(let H=0,Z=L.length;H<Z;H++){let W=L[H];Q.push(W.toJSON(D.data))}if(Q.length>0)X[J]=Q,N=!0}if(N)D.data.morphAttributes=X,D.data.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;if(K.length>0)D.data.groups=JSON.parse(JSON.stringify(K));let M=this.boundingSphere;if(M!==null)D.data.boundingSphere=M.toJSON();return D}clone(){return new this.constructor().copy(this)}copy(D){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let $={};this.name=D.name;let Y=D.index;if(Y!==null)this.setIndex(Y.clone());let X=D.attributes;for(let L in X){let Q=X[L];this.setAttribute(L,Q.clone($))}let N=D.morphAttributes;for(let L in N){let Q=[],H=N[L];for(let Z=0,W=H.length;Z<W;Z++)Q.push(H[Z].clone($));this.morphAttributes[L]=Q}this.morphTargetsRelative=D.morphTargetsRelative;let K=D.groups;for(let L=0,Q=K.length;L<Q;L++){let H=K[L];this.addGroup(H.start,H.count,H.materialIndex)}let M=D.boundingBox;if(M!==null)this.boundingBox=M.clone();let J=D.boundingSphere;if(J!==null)this.boundingSphere=J.clone();return this.drawRange.start=D.drawRange.start,this.drawRange.count=D.drawRange.count,this.userData=D.userData,this._transformed=D._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class AY{constructor(D,$){this.isInterleavedBuffer=!0,this.array=D,this.stride=$,this.count=D!==void 0?D.length/$:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=G2()}onUploadCallback(){}set needsUpdate(D){if(D===!0)this.version++}setUsage(D){return this.usage=D,this}addUpdateRange(D,$){this.updateRanges.push({start:D,count:$})}clearUpdateRanges(){this.updateRanges.length=0}copy(D){return this.array=new D.array.constructor(D.array),this.count=D.count,this.stride=D.stride,this.usage=D.usage,this}copyAt(D,$,Y){D*=this.stride,Y*=$.stride;for(let X=0,N=this.stride;X<N;X++)this.array[D+X]=$.array[Y+X];return this}set(D,$=0){return this.array.set(D,$),this}clone(D){if(D.arrayBuffers===void 0)D.arrayBuffers={};let $=nX(this.array);if(D.arrayBuffers[$]===void 0)D.arrayBuffers[$]=this.array.slice(0).buffer;let Y=new this.array.constructor(D.arrayBuffers[$]),X=new this.constructor(Y,this.stride);return X.setUsage(this.usage),X}onUpload(D){return this.onUploadCallback=D,this}toJSON(D){if(D.arrayBuffers===void 0)D.arrayBuffers={};let $=nX(this.array);if(D.arrayBuffers[$]===void 0)D.arrayBuffers[$]=Array.from(new Uint32Array(this.array.slice(0).buffer));let Y={uuid:this.uuid,buffer:$,type:this.array.constructor.name,stride:this.stride};return Y.usage=this.usage,Y}}function nX(D){if(D.buffer._uuid===void 0)D.buffer._uuid=G2();if(D.byteOffset===0&&D.byteLength===D.buffer.byteLength)return D.buffer._uuid;return D.buffer._uuid+":"+D.byteOffset+":"+D.byteLength}var a3=new i;class E2{constructor(D,$,Y,X=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=D,this.itemSize=$,this.offset=Y,this.normalized=X,this._normalizationScale=D!==void 0?Y4(D.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(D){this.data.needsUpdate=D}applyMatrix4(D){for(let $=0,Y=this.data.count;$<Y;$++)a3.fromBufferAttribute(this,$),a3.applyMatrix4(D),this.setXYZ($,a3.x,a3.y,a3.z);return this}applyNormalMatrix(D){for(let $=0,Y=this.count;$<Y;$++)a3.fromBufferAttribute(this,$),a3.applyNormalMatrix(D),this.setXYZ($,a3.x,a3.y,a3.z);return this}transformDirection(D){for(let $=0,Y=this.count;$<Y;$++)a3.fromBufferAttribute(this,$),a3.transformDirection(D),this.setXYZ($,a3.x,a3.y,a3.z);return this}getComponent(D,$){let Y=this.array[D*this.data.stride+this.offset+$];if(this.normalized)Y=this._denormalize(Y);return Y}setComponent(D,$,Y){if(this.normalized)Y=this._normalize(Y);return this.data.array[D*this.data.stride+this.offset+$]=Y,this}setX(D,$){if(this.normalized)$=this._normalize($);return this.data.array[D*this.data.stride+this.offset]=$,this}setY(D,$){if(this.normalized)$=this._normalize($);return this.data.array[D*this.data.stride+this.offset+1]=$,this}setZ(D,$){if(this.normalized)$=this._normalize($);return this.data.array[D*this.data.stride+this.offset+2]=$,this}setW(D,$){if(this.normalized)$=this._normalize($);return this.data.array[D*this.data.stride+this.offset+3]=$,this}getX(D){let $=this.data.array[D*this.data.stride+this.offset];if(this.normalized)$=this._denormalize($);return $}getY(D){let $=this.data.array[D*this.data.stride+this.offset+1];if(this.normalized)$=this._denormalize($);return $}getZ(D){let $=this.data.array[D*this.data.stride+this.offset+2];if(this.normalized)$=this._denormalize($);return $}getW(D){let $=this.data.array[D*this.data.stride+this.offset+3];if(this.normalized)$=this._denormalize($);return $}setXY(D,$,Y){if(D=D*this.data.stride+this.offset,this.normalized)$=this._normalize($),Y=this._normalize(Y);return this.data.array[D+0]=$,this.data.array[D+1]=Y,this}setXYZ(D,$,Y,X){if(D=D*this.data.stride+this.offset,this.normalized)$=this._normalize($),Y=this._normalize(Y),X=this._normalize(X);return this.data.array[D+0]=$,this.data.array[D+1]=Y,this.data.array[D+2]=X,this}setXYZW(D,$,Y,X,N){if(D=D*this.data.stride+this.offset,this.normalized)$=this._normalize($),Y=this._normalize(Y),X=this._normalize(X),N=this._normalize(N);return this.data.array[D+0]=$,this.data.array[D+1]=Y,this.data.array[D+2]=X,this.data.array[D+3]=N,this}clone(D){if(D===void 0){l0("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let $=[];for(let Y=0;Y<this.count;Y++){let X=Y*this.data.stride+this.offset;for(let N=0;N<this.itemSize;N++)$.push(this.data.array[X+N])}return new R3(new this.array.constructor($),this.itemSize,this.normalized)}else{if(D.interleavedBuffers===void 0)D.interleavedBuffers={};if(D.interleavedBuffers[this.data.uuid]===void 0)D.interleavedBuffers[this.data.uuid]=this.data.clone(D);return new E2(D.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(D){if(D===void 0){l0("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let $=[];for(let Y=0;Y<this.count;Y++){let X=Y*this.data.stride+this.offset;for(let N=0;N<this.itemSize;N++)$.push(this.data.array[X+N])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:$,normalized:this.normalized}}else{if(D.interleavedBuffers===void 0)D.interleavedBuffers={};if(D.interleavedBuffers[this.data.uuid]===void 0)D.interleavedBuffers[this.data.uuid]=this.data.toJSON(D);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(D){let $=this._normalizationScale;return $!==void 0?Math.max(D/$,-1):L8(D,this.data.array)}_normalize(D){let $=this._normalizationScale;return $!==void 0?Math.round(D*$):Q8(D,this.data.array)}}var U$=new i,L9=new i,Q9=new g7;class T5{constructor(D=new i(1,0,0),$=0){this.isPlane=!0,this.normal=D,this.constant=$}set(D,$){return this.normal.copy(D),this.constant=$,this}setComponents(D,$,Y,X){return this.normal.set(D,$,Y),this.constant=X,this}setFromNormalAndCoplanarPoint(D,$){return this.normal.copy(D),this.constant=-$.dot(this.normal),this}setFromCoplanarPoints(D,$,Y){let X=U$.subVectors(Y,$).cross(L9.subVectors(D,$)).normalize();return this.setFromNormalAndCoplanarPoint(X,D),this}copy(D){return this.normal.copy(D.normal),this.constant=D.constant,this}normalize(){let D=1/this.normal.length();return this.normal.multiplyScalar(D),this.constant*=D,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(D){return this.normal.dot(D)+this.constant}distanceToSphere(D){return this.distanceToPoint(D.center)-D.radius}projectPoint(D,$){return $.copy(D).addScaledVector(this.normal,-this.distanceToPoint(D))}intersectLine(D,$,Y=!0){let X=D.delta(U$),N=this.normal.dot(X);if(N===0){if(this.distanceToPoint(D.start)===0)return $.copy(D.start);return null}let K=-(D.start.dot(this.normal)+this.constant)/N;if(Y===!0&&(K<0||K>1))return null;return $.copy(D.start).addScaledVector(X,K)}intersectsLine(D){let $=this.distanceToPoint(D.start),Y=this.distanceToPoint(D.end);return $<0&&Y>0||Y<0&&$>0}intersectsBox(D){return D.intersectsPlane(this)}intersectsSphere(D){return D.intersectsPlane(this)}coplanarPoint(D){return D.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(D,$){let Y=$||Q9.getNormalMatrix(D),X=this.coplanarPoint(U$).applyMatrix4(D),N=this.normal.applyMatrix3(Y).normalize();return this.constant=-X.dot(N),this}translate(D){return this.constant-=D.dot(this.normal),this}equals(D){return D.normal.equals(this.normal)&&D.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(D){return this.normal.fromArray(D.normal),this.constant=D.constant,this}}var W9=0;class b2 extends i5{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:W9++}),this.uuid=G2(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new A7(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(D){if(this._alphaTest>0!==D>0)this.version++;this._alphaTest=D}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(D){if(D===void 0)return;for(let $ in D){let Y=D[$];if(Y===void 0){S7(`Material: parameter '${$}' has value of undefined.`);continue}let X=this[$];if(X===void 0){S7(`Material: '${$}' is not a property of THREE.${this.type}.`);continue}if(X&&X.isColor)X.set(Y);else if(X&&X.isVector2&&(Y&&Y.isVector2)||X&&X.isEuler&&(Y&&Y.isEuler)||X&&X.isVector3&&(Y&&Y.isVector3))X.copy(Y);else this[$]=Y}}toJSON(D){let $=D===void 0||typeof D==="string";if($)D={textures:{},images:{}};let Y={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(Y.uuid=this.uuid,Y.type=this.type,Y.blending=this.blending,Y.side=this.side,Y.shadowSide=this.shadowSide,Y.vertexColors=this.vertexColors,Y.opacity=this.opacity,Y.transparent=this.transparent,Y.blendSrc=this.blendSrc,Y.blendDst=this.blendDst,Y.blendEquation=this.blendEquation,Y.blendSrcAlpha=this.blendSrcAlpha,Y.blendDstAlpha=this.blendDstAlpha,Y.blendEquationAlpha=this.blendEquationAlpha,Y.blendColor=this.blendColor.getHex(),Y.blendAlpha=this.blendAlpha,Y.depthFunc=this.depthFunc,Y.depthTest=this.depthTest,Y.depthWrite=this.depthWrite,Y.colorWrite=this.colorWrite,Y.clipIntersection=this.clipIntersection,Y.clipShadows=this.clipShadows,Y.stencilWriteMask=this.stencilWriteMask,Y.stencilFunc=this.stencilFunc,Y.stencilRef=this.stencilRef,Y.stencilFuncMask=this.stencilFuncMask,Y.stencilFail=this.stencilFail,Y.stencilZFail=this.stencilZFail,Y.stencilZPass=this.stencilZPass,Y.stencilWrite=this.stencilWrite,Y.polygonOffset=this.polygonOffset,Y.polygonOffsetFactor=this.polygonOffsetFactor,Y.polygonOffsetUnits=this.polygonOffsetUnits,Y.dithering=this.dithering,Y.alphaTest=this.alphaTest,Y.alphaHash=this.alphaHash,Y.alphaToCoverage=this.alphaToCoverage,Y.premultipliedAlpha=this.premultipliedAlpha,Y.forceSinglePass=this.forceSinglePass,Y.allowOverride=this.allowOverride,Y.visible=this.visible,Y.toneMapped=this.toneMapped,Y.name=this.name,this.color&&this.color.isColor)Y.color=this.color.getHex();if(this.roughness!==void 0)Y.roughness=this.roughness;if(this.metalness!==void 0)Y.metalness=this.metalness;if(this.sheen!==void 0)Y.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Y.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Y.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Y.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)Y.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Y.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Y.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Y.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Y.shininess=this.shininess;if(this.clearcoat!==void 0)Y.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Y.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)Y.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)Y.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(D).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Y.clearcoatMap=this.clearcoatMap.toJSON(D).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Y.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(D).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Y.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(D).uuid,Y.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)Y.sheenColorMap=this.sheenColorMap.toJSON(D).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)Y.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(D).uuid;if(this.dispersion!==void 0)Y.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)Y.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)Y.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Y.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)Y.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)Y.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Y.iridescenceMap=this.iridescenceMap.toJSON(D).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Y.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(D).uuid;if(this.anisotropy!==void 0)Y.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Y.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Y.anisotropyMap=this.anisotropyMap.toJSON(D).uuid;if(this.map&&this.map.isTexture)Y.map=this.map.toJSON(D).uuid;if(this.matcap&&this.matcap.isTexture)Y.matcap=this.matcap.toJSON(D).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Y.alphaMap=this.alphaMap.toJSON(D).uuid;if(this.lightMap&&this.lightMap.isTexture)Y.lightMap=this.lightMap.toJSON(D).uuid,Y.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Y.aoMap=this.aoMap.toJSON(D).uuid,Y.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Y.bumpMap=this.bumpMap.toJSON(D).uuid,Y.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Y.normalMap=this.normalMap.toJSON(D).uuid,Y.normalMapType=this.normalMapType,Y.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Y.displacementMap=this.displacementMap.toJSON(D).uuid,Y.displacementScale=this.displacementScale,Y.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Y.roughnessMap=this.roughnessMap.toJSON(D).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Y.metalnessMap=this.metalnessMap.toJSON(D).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Y.emissiveMap=this.emissiveMap.toJSON(D).uuid;if(this.specularMap&&this.specularMap.isTexture)Y.specularMap=this.specularMap.toJSON(D).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Y.specularIntensityMap=this.specularIntensityMap.toJSON(D).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Y.specularColorMap=this.specularColorMap.toJSON(D).uuid;if(this.envMap&&this.envMap.isTexture){if(Y.envMap=this.envMap.toJSON(D).uuid,this.combine!==void 0)Y.combine=this.combine}if(this.envMapRotation!==void 0)Y.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Y.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Y.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Y.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Y.gradientMap=this.gradientMap.toJSON(D).uuid;if(this.transmission!==void 0)Y.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Y.transmissionMap=this.transmissionMap.toJSON(D).uuid;if(this.thickness!==void 0)Y.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Y.thicknessMap=this.thicknessMap.toJSON(D).uuid;if(this.attenuationDistance!==void 0)Y.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Y.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Y.size=this.size;if(this.sizeAttenuation!==void 0)Y.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)Y.clippingPlanes=this.clippingPlanes.map((N)=>N.toJSON());if(this.rotation!==void 0)Y.rotation=this.rotation;if(this.depthPacking!==void 0)Y.depthPacking=this.depthPacking;if(this.linewidth!==void 0)Y.linewidth=this.linewidth;if(this.linecap!==void 0)Y.linecap=this.linecap;if(this.linejoin!==void 0)Y.linejoin=this.linejoin;if(this.dashSize!==void 0)Y.dashSize=this.dashSize;if(this.gapSize!==void 0)Y.gapSize=this.gapSize;if(this.scale!==void 0)Y.scale=this.scale;if(this.wireframe!==void 0)Y.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)Y.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)Y.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)Y.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)Y.flatShading=this.flatShading;if(this.fog!==void 0)Y.fog=this.fog;if(Object.keys(this.userData).length>0)Y.userData=this.userData;function X(N){let K=[];for(let M in N){let J=N[M];delete J.metadata,K.push(J)}return K}if($){let N=X(D.textures),K=X(D.images);if(N.length>0)Y.textures=N;if(K.length>0)Y.images=K}return Y}fromJSON(D,$){if(D.uuid!==void 0)this.uuid=D.uuid;if(D.name!==void 0)this.name=D.name;if(D.color!==void 0&&this.color!==void 0)this.color.setHex(D.color);if(D.roughness!==void 0)this.roughness=D.roughness;if(D.metalness!==void 0)this.metalness=D.metalness;if(D.sheen!==void 0)this.sheen=D.sheen;if(D.sheenColor!==void 0)this.sheenColor=new A7().setHex(D.sheenColor);if(D.sheenRoughness!==void 0)this.sheenRoughness=D.sheenRoughness;if(D.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(D.emissive);if(D.specular!==void 0&&this.specular!==void 0)this.specular.setHex(D.specular);if(D.specularIntensity!==void 0)this.specularIntensity=D.specularIntensity;if(D.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(D.specularColor);if(D.shininess!==void 0)this.shininess=D.shininess;if(D.clearcoat!==void 0)this.clearcoat=D.clearcoat;if(D.clearcoatRoughness!==void 0)this.clearcoatRoughness=D.clearcoatRoughness;if(D.diffuseRoughness!==void 0)this.diffuseRoughness=D.diffuseRoughness;if(D.dispersion!==void 0)this.dispersion=D.dispersion;if(D.retroreflectivity!==void 0)this.retroreflectivity=D.retroreflectivity;if(D.iridescence!==void 0)this.iridescence=D.iridescence;if(D.iridescenceIOR!==void 0)this.iridescenceIOR=D.iridescenceIOR;if(D.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=D.iridescenceThicknessMinimum;if(D.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=D.iridescenceThicknessMaximum;if(D.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=D.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=D.iridescenceThicknessRange[1];if(D.transmission!==void 0)this.transmission=D.transmission;if(D.thickness!==void 0)this.thickness=D.thickness;if(D.attenuationDistance!==void 0)this.attenuationDistance=D.attenuationDistance;if(D.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(D.attenuationColor);if(D.anisotropy!==void 0)this.anisotropy=D.anisotropy;if(D.anisotropyRotation!==void 0)this.anisotropyRotation=D.anisotropyRotation;if(D.fog!==void 0)this.fog=D.fog;if(D.flatShading!==void 0)this.flatShading=D.flatShading;if(D.blending!==void 0)this.blending=D.blending;if(D.combine!==void 0)this.combine=D.combine;if(D.side!==void 0)this.side=D.side;if(D.shadowSide!==void 0)this.shadowSide=D.shadowSide;if(D.opacity!==void 0)this.opacity=D.opacity;if(D.transparent!==void 0)this.transparent=D.transparent;if(D.alphaTest!==void 0)this.alphaTest=D.alphaTest;if(D.alphaHash!==void 0)this.alphaHash=D.alphaHash;if(D.depthFunc!==void 0)this.depthFunc=D.depthFunc;if(D.depthTest!==void 0)this.depthTest=D.depthTest;if(D.depthWrite!==void 0)this.depthWrite=D.depthWrite;if(D.colorWrite!==void 0)this.colorWrite=D.colorWrite;if(D.clippingPlanes!==void 0)this.clippingPlanes=D.clippingPlanes.map((Y)=>new T5().fromJSON(Y));if(D.clipIntersection!==void 0)this.clipIntersection=D.clipIntersection;if(D.clipShadows!==void 0)this.clipShadows=D.clipShadows;if(D.depthPacking!==void 0)this.depthPacking=D.depthPacking;if(D.blendSrc!==void 0)this.blendSrc=D.blendSrc;if(D.blendDst!==void 0)this.blendDst=D.blendDst;if(D.blendEquation!==void 0)this.blendEquation=D.blendEquation;if(D.blendSrcAlpha!==void 0)this.blendSrcAlpha=D.blendSrcAlpha;if(D.blendDstAlpha!==void 0)this.blendDstAlpha=D.blendDstAlpha;if(D.blendEquationAlpha!==void 0)this.blendEquationAlpha=D.blendEquationAlpha;if(D.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(D.blendColor);if(D.blendAlpha!==void 0)this.blendAlpha=D.blendAlpha;if(D.stencilWriteMask!==void 0)this.stencilWriteMask=D.stencilWriteMask;if(D.stencilFunc!==void 0)this.stencilFunc=D.stencilFunc;if(D.stencilRef!==void 0)this.stencilRef=D.stencilRef;if(D.stencilFuncMask!==void 0)this.stencilFuncMask=D.stencilFuncMask;if(D.stencilFail!==void 0)this.stencilFail=D.stencilFail;if(D.stencilZFail!==void 0)this.stencilZFail=D.stencilZFail;if(D.stencilZPass!==void 0)this.stencilZPass=D.stencilZPass;if(D.stencilWrite!==void 0)this.stencilWrite=D.stencilWrite;if(D.wireframe!==void 0)this.wireframe=D.wireframe;if(D.wireframeLinewidth!==void 0)this.wireframeLinewidth=D.wireframeLinewidth;if(D.wireframeLinecap!==void 0)this.wireframeLinecap=D.wireframeLinecap;if(D.wireframeLinejoin!==void 0)this.wireframeLinejoin=D.wireframeLinejoin;if(D.rotation!==void 0)this.rotation=D.rotation;if(D.linewidth!==void 0)this.linewidth=D.linewidth;if(D.linecap!==void 0)this.linecap=D.linecap;if(D.linejoin!==void 0)this.linejoin=D.linejoin;if(D.dashSize!==void 0)this.dashSize=D.dashSize;if(D.gapSize!==void 0)this.gapSize=D.gapSize;if(D.scale!==void 0)this.scale=D.scale;if(D.polygonOffset!==void 0)this.polygonOffset=D.polygonOffset;if(D.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=D.polygonOffsetFactor;if(D.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=D.polygonOffsetUnits;if(D.dithering!==void 0)this.dithering=D.dithering;if(D.alphaToCoverage!==void 0)this.alphaToCoverage=D.alphaToCoverage;if(D.premultipliedAlpha!==void 0)this.premultipliedAlpha=D.premultipliedAlpha;if(D.forceSinglePass!==void 0)this.forceSinglePass=D.forceSinglePass;if(D.allowOverride!==void 0)this.allowOverride=D.allowOverride;if(D.visible!==void 0)this.visible=D.visible;if(D.toneMapped!==void 0)this.toneMapped=D.toneMapped;if(D.userData!==void 0)this.userData=D.userData;if(D.vertexColors!==void 0)if(typeof D.vertexColors==="number")this.vertexColors=D.vertexColors>0;else this.vertexColors=D.vertexColors;if(D.size!==void 0)this.size=D.size;if(D.sizeAttenuation!==void 0)this.sizeAttenuation=D.sizeAttenuation;if(D.map!==void 0)this.map=$[D.map]||null;if(D.matcap!==void 0)this.matcap=$[D.matcap]||null;if(D.alphaMap!==void 0)this.alphaMap=$[D.alphaMap]||null;if(D.bumpMap!==void 0)this.bumpMap=$[D.bumpMap]||null;if(D.bumpScale!==void 0)this.bumpScale=D.bumpScale;if(D.normalMap!==void 0)this.normalMap=$[D.normalMap]||null;if(D.normalMapType!==void 0)this.normalMapType=D.normalMapType;if(D.normalScale!==void 0){let Y=D.normalScale;if(Array.isArray(Y)===!1)Y=[Y,Y];this.normalScale=new x7().fromArray(Y)}if(D.displacementMap!==void 0)this.displacementMap=$[D.displacementMap]||null;if(D.displacementScale!==void 0)this.displacementScale=D.displacementScale;if(D.displacementBias!==void 0)this.displacementBias=D.displacementBias;if(D.roughnessMap!==void 0)this.roughnessMap=$[D.roughnessMap]||null;if(D.metalnessMap!==void 0)this.metalnessMap=$[D.metalnessMap]||null;if(D.emissiveMap!==void 0)this.emissiveMap=$[D.emissiveMap]||null;if(D.emissiveIntensity!==void 0)this.emissiveIntensity=D.emissiveIntensity;if(D.specularMap!==void 0)this.specularMap=$[D.specularMap]||null;if(D.specularIntensityMap!==void 0)this.specularIntensityMap=$[D.specularIntensityMap]||null;if(D.specularColorMap!==void 0)this.specularColorMap=$[D.specularColorMap]||null;if(D.envMap!==void 0)this.envMap=$[D.envMap]||null;if(D.envMapRotation!==void 0)this.envMapRotation.fromArray(D.envMapRotation);if(D.envMapIntensity!==void 0)this.envMapIntensity=D.envMapIntensity;if(D.reflectivity!==void 0)this.reflectivity=D.reflectivity;if(D.refractionRatio!==void 0)this.refractionRatio=D.refractionRatio;if(D.lightMap!==void 0)this.lightMap=$[D.lightMap]||null;if(D.lightMapIntensity!==void 0)this.lightMapIntensity=D.lightMapIntensity;if(D.aoMap!==void 0)this.aoMap=$[D.aoMap]||null;if(D.aoMapIntensity!==void 0)this.aoMapIntensity=D.aoMapIntensity;if(D.gradientMap!==void 0)this.gradientMap=$[D.gradientMap]||null;if(D.clearcoatMap!==void 0)this.clearcoatMap=$[D.clearcoatMap]||null;if(D.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=$[D.clearcoatRoughnessMap]||null;if(D.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=$[D.clearcoatNormalMap]||null;if(D.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new x7().fromArray(D.clearcoatNormalScale);if(D.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=$[D.diffuseRoughnessMap]||null;if(D.iridescenceMap!==void 0)this.iridescenceMap=$[D.iridescenceMap]||null;if(D.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=$[D.iridescenceThicknessMap]||null;if(D.transmissionMap!==void 0)this.transmissionMap=$[D.transmissionMap]||null;if(D.thicknessMap!==void 0)this.thicknessMap=$[D.thicknessMap]||null;if(D.anisotropyMap!==void 0)this.anisotropyMap=$[D.anisotropyMap]||null;if(D.sheenColorMap!==void 0)this.sheenColorMap=$[D.sheenColorMap]||null;if(D.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=$[D.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(D){this.name=D.name,this.blending=D.blending,this.side=D.side,this.vertexColors=D.vertexColors,this.opacity=D.opacity,this.transparent=D.transparent,this.blendSrc=D.blendSrc,this.blendDst=D.blendDst,this.blendEquation=D.blendEquation,this.blendSrcAlpha=D.blendSrcAlpha,this.blendDstAlpha=D.blendDstAlpha,this.blendEquationAlpha=D.blendEquationAlpha,this.blendColor.copy(D.blendColor),this.blendAlpha=D.blendAlpha,this.depthFunc=D.depthFunc,this.depthTest=D.depthTest,this.depthWrite=D.depthWrite,this.stencilWriteMask=D.stencilWriteMask,this.stencilFunc=D.stencilFunc,this.stencilRef=D.stencilRef,this.stencilFuncMask=D.stencilFuncMask,this.stencilFail=D.stencilFail,this.stencilZFail=D.stencilZFail,this.stencilZPass=D.stencilZPass,this.stencilWrite=D.stencilWrite;let $=D.clippingPlanes,Y=null;if($!==null){let X=$.length;Y=Array(X);for(let N=0;N!==X;++N)Y[N]=$[N].clone()}return this.clippingPlanes=Y,this.clipIntersection=D.clipIntersection,this.clipShadows=D.clipShadows,this.shadowSide=D.shadowSide,this.colorWrite=D.colorWrite,this.precision=D.precision,this.polygonOffset=D.polygonOffset,this.polygonOffsetFactor=D.polygonOffsetFactor,this.polygonOffsetUnits=D.polygonOffsetUnits,this.dithering=D.dithering,this.alphaTest=D.alphaTest,this.alphaHash=D.alphaHash,this.alphaToCoverage=D.alphaToCoverage,this.premultipliedAlpha=D.premultipliedAlpha,this.forceSinglePass=D.forceSinglePass,this.allowOverride=D.allowOverride,this.visible=D.visible,this.toneMapped=D.toneMapped,this.userData=JSON.parse(JSON.stringify(D.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(D){if(D===!0)this.version++}}var m5=new i,C$=new i,wD=new i,jD=new i;class M4{constructor(D=new i,$=new i(0,0,-1)){this.origin=D,this.direction=$}set(D,$){return this.origin.copy(D),this.direction.copy($),this}copy(D){return this.origin.copy(D.origin),this.direction.copy(D.direction),this}at(D,$){return $.copy(this.origin).addScaledVector(this.direction,D)}lookAt(D){return this.direction.copy(D).sub(this.origin).normalize(),this}recast(D){return this.origin.copy(this.at(D,m5)),this}closestPointToPoint(D,$){$.subVectors(D,this.origin);let Y=$.dot(this.direction);if(Y<0)return $.copy(this.origin);return $.copy(this.origin).addScaledVector(this.direction,Y)}distanceToPoint(D){return Math.sqrt(this.distanceSqToPoint(D))}distanceSqToPoint(D){let $=m5.subVectors(D,this.origin).dot(this.direction);if($<0)return this.origin.distanceToSquared(D);return m5.copy(this.origin).addScaledVector(this.direction,$),m5.distanceToSquared(D)}distanceSqToSegment(D,$,Y,X){C$.copy(D).add($).multiplyScalar(0.5),wD.copy($).sub(D).normalize(),jD.copy(this.origin).sub(C$);let N=D.distanceTo($)*0.5,K=-this.direction.dot(wD),M=jD.dot(this.direction),J=-jD.dot(wD),L=jD.lengthSq(),Q=Math.abs(1-K*K),H,Z,W,B;if(Q>0)if(H=K*J-M,Z=K*M-J,B=N*Q,H>=0)if(Z>=-B)if(Z<=B){let C=1/Q;H*=C,Z*=C,W=H*(H+K*Z+2*M)+Z*(K*H+Z+2*J)+L}else Z=N,H=Math.max(0,-(K*Z+M)),W=-H*H+Z*(Z+2*J)+L;else Z=-N,H=Math.max(0,-(K*Z+M)),W=-H*H+Z*(Z+2*J)+L;else if(Z<=-B)H=Math.max(0,-(-K*N+M)),Z=H>0?-N:Math.min(Math.max(-N,-J),N),W=-H*H+Z*(Z+2*J)+L;else if(Z<=B)H=0,Z=Math.min(Math.max(-N,-J),N),W=Z*(Z+2*J)+L;else H=Math.max(0,-(K*N+M)),Z=H>0?N:Math.min(Math.max(-N,-J),N),W=-H*H+Z*(Z+2*J)+L;else Z=K>0?-N:N,H=Math.max(0,-(K*Z+M)),W=-H*H+Z*(Z+2*J)+L;if(Y)Y.copy(this.origin).addScaledVector(this.direction,H);if(X)X.copy(C$).addScaledVector(wD,Z);return W}intersectSphere(D,$){if(D.radius<0)return null;m5.subVectors(D.center,this.origin);let Y=m5.dot(this.direction),X=m5.dot(m5)-Y*Y,N=D.radius*D.radius;if(X>N)return null;let K=Math.sqrt(N-X),M=Y-K,J=Y+K;if(J<0)return null;if(M<0)return this.at(J,$);return this.at(M,$)}intersectsSphere(D){if(D.radius<0)return!1;return this.distanceSqToPoint(D.center)<=D.radius*D.radius}distanceToPlane(D){let $=D.normal.dot(this.direction);if($===0){if(D.distanceToPoint(this.origin)===0)return 0;return null}let Y=-(this.origin.dot(D.normal)+D.constant)/$;return Y>=0?Y:null}intersectPlane(D,$){let Y=this.distanceToPlane(D);if(Y===null)return null;return this.at(Y,$)}intersectsPlane(D){let $=D.distanceToPoint(this.origin);if($===0)return!0;if(D.normal.dot(this.direction)*$<0)return!0;return!1}intersectBox(D,$){let Y,X,N,K,M,J,L=1/this.direction.x,Q=1/this.direction.y,H=1/this.direction.z,Z=this.origin;if(L>=0)Y=(D.min.x-Z.x)*L,X=(D.max.x-Z.x)*L;else Y=(D.max.x-Z.x)*L,X=(D.min.x-Z.x)*L;if(Q>=0)N=(D.min.y-Z.y)*Q,K=(D.max.y-Z.y)*Q;else N=(D.max.y-Z.y)*Q,K=(D.min.y-Z.y)*Q;if(Y>K||N>X)return null;if(N>Y||isNaN(Y))Y=N;if(K<X||isNaN(X))X=K;if(H>=0)M=(D.min.z-Z.z)*H,J=(D.max.z-Z.z)*H;else M=(D.max.z-Z.z)*H,J=(D.min.z-Z.z)*H;if(Y>J||M>X)return null;if(M>Y||Y!==Y)Y=M;if(J<X||X!==X)X=J;if(X<0)return null;return this.at(Y>=0?Y:X,$)}intersectsBox(D){return this.intersectBox(D,m5)!==null}intersectTriangle(D,$,Y,X,N){let K=this.origin,M=this.direction,J=M.x,L=M.y,Q=M.z,H=D.x-K.x,Z=D.y-K.y,W=D.z-K.z,B=$.x-K.x,C=$.y-K.y,R=$.z-K.z,U=Y.x-K.x,E=Y.y-K.y,O=Y.z-K.z,_=Math.abs(J),F=Math.abs(L),I=Math.abs(Q),q,G,P,k,T,V,S,A,z,h,v,u;if(_>=F&&_>=I)if(P=J,V=H,z=B,u=U,J>=0)q=L,G=Q,k=Z,T=W,S=C,A=R,h=E,v=O;else q=Q,G=L,k=W,T=Z,S=R,A=C,h=O,v=E;else if(F>=I)if(P=L,V=Z,z=C,u=E,L>=0)q=Q,G=J,k=W,T=H,S=R,A=B,h=O,v=U;else q=J,G=Q,k=H,T=W,S=B,A=R,h=U,v=O;else if(P=Q,V=W,z=R,u=O,Q>=0)q=J,G=L,k=H,T=Z,S=B,A=C,h=U,v=E;else q=L,G=J,k=Z,T=H,S=C,A=B,h=E,v=U;if(P===0)return null;let t=q/P,d=G/P,x=1/P,j=k-t*V,l=T-d*V,c=S-t*z,o=A-d*z,a=h-t*u,U6=v-d*u,s=a*o-U6*c,e=j*U6-l*a,p=c*l-o*j;if(X){if(s<0||e<0||p<0)return null}else if((s<0||e<0||p<0)&&(s>0||e>0||p>0))return null;let b=s+e+p;if(b===0)return null;let G6=x*(s*V+e*z+p*u);if(b>0?G6<0:G6>0)return null;return this.at(G6/b,N)}applyMatrix4(D){return this.origin.applyMatrix4(D),this.direction.transformDirection(D),this}equals(D){return D.origin.equals(this.origin)&&D.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class e0 extends b2{constructor(D){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new A7(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new R5,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(D)}copy(D){return super.copy(D),this.color.copy(D.color),this.map=D.map,this.lightMap=D.lightMap,this.lightMapIntensity=D.lightMapIntensity,this.aoMap=D.aoMap,this.aoMapIntensity=D.aoMapIntensity,this.specularMap=D.specularMap,this.alphaMap=D.alphaMap,this.envMap=D.envMap,this.envMapRotation.copy(D.envMapRotation),this.combine=D.combine,this.reflectivity=D.reflectivity,this.refractionRatio=D.refractionRatio,this.wireframe=D.wireframe,this.wireframeLinewidth=D.wireframeLinewidth,this.wireframeLinecap=D.wireframeLinecap,this.wireframeLinejoin=D.wireframeLinejoin,this.fog=D.fog,this}}var iX=new w7,T2=new M4,vD=new o5,oX=new i,fD=new i,yD=new i,bD=new i,B$=new i,hD=new i,sX=new i,xD=new i;class t7 extends A3{constructor(D=new K3,$=new e0){super();this.isMesh=!0,this.type="Mesh",this.geometry=D,this.material=$,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(D,$){if(super.copy(D,$),D.morphTargetInfluences!==void 0)this.morphTargetInfluences=D.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(D.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},D.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(D.material)?D.material.slice():D.material,this.geometry=D.geometry,this}updateMorphTargets(){let $=this.geometry.morphAttributes,Y=Object.keys($);if(Y.length>0){let X=$[Y[0]];if(X!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let N=0,K=X.length;N<K;N++){let M=X[N].name||String(N);this.morphTargetInfluences.push(0),this.morphTargetDictionary[M]=N}}}}getVertexPosition(D,$){let Y=this.geometry,X=Y.attributes.position,N=Y.morphAttributes.position,K=Y.morphTargetsRelative;$.fromBufferAttribute(X,D);let M=this.morphTargetInfluences;if(N&&M){hD.set(0,0,0);for(let J=0,L=N.length;J<L;J++){let Q=M[J],H=N[J];if(Q===0)continue;if(B$.fromBufferAttribute(H,D),K)hD.addScaledVector(B$,Q);else hD.addScaledVector(B$.sub($),Q)}$.add(hD)}return $}intersectsFrustum(D){return D.intersectsObject(this)}raycast(D,$){let Y=this.geometry,X=this.material,N=this.matrixWorld;if(X===void 0)return;if(Y.boundingSphere===null)Y.computeBoundingSphere();if(vD.copy(Y.boundingSphere),vD.applyMatrix4(N),T2.copy(D.ray).recast(D.near),vD.containsPoint(T2.origin)===!1){if(T2.intersectSphere(vD,oX)===null)return;if(T2.origin.distanceToSquared(oX)>(D.far-D.near)**2)return}if(iX.copy(N).invert(),T2.copy(D.ray).applyMatrix4(iX),Y.boundingBox!==null){if(T2.intersectsBox(Y.boundingBox)===!1)return}this._computeIntersections(D,$,T2)}_computeIntersections(D,$,Y){let X,N=this.geometry,K=this.material,M=N.index,J=N.attributes.position,L=N.attributes.uv,Q=N.attributes.uv1,H=N.attributes.normal,Z=N.groups,W=N.drawRange;if(M!==null)if(Array.isArray(K))for(let B=0,C=Z.length;B<C;B++){let R=Z[B],U=K[R.materialIndex],E=Math.max(R.start,W.start),O=Math.min(M.count,Math.min(R.start+R.count,W.start+W.count));for(let _=E,F=O;_<F;_+=3){let I=M.getX(_),q=M.getX(_+1),G=M.getX(_+2);if(X=gD(this,U,D,Y,L,Q,H,I,q,G),X)X.faceIndex=Math.floor(_/3),X.face.materialIndex=R.materialIndex,$.push(X)}}else{let B=Math.max(0,W.start),C=Math.min(M.count,W.start+W.count);for(let R=B,U=C;R<U;R+=3){let E=M.getX(R),O=M.getX(R+1),_=M.getX(R+2);if(X=gD(this,K,D,Y,L,Q,H,E,O,_),X)X.faceIndex=Math.floor(R/3),$.push(X)}}else if(J!==void 0)if(Array.isArray(K))for(let B=0,C=Z.length;B<C;B++){let R=Z[B],U=K[R.materialIndex],E=Math.max(R.start,W.start),O=Math.min(J.count,Math.min(R.start+R.count,W.start+W.count));for(let _=E,F=O;_<F;_+=3){let I=_,q=_+1,G=_+2;if(X=gD(this,U,D,Y,L,Q,H,I,q,G),X)X.faceIndex=Math.floor(_/3),X.face.materialIndex=R.materialIndex,$.push(X)}}else{let B=Math.max(0,W.start),C=Math.min(J.count,W.start+W.count);for(let R=B,U=C;R<U;R+=3){let E=R,O=R+1,_=R+2;if(X=gD(this,K,D,Y,L,Q,H,E,O,_),X)X.faceIndex=Math.floor(R/3),$.push(X)}}}}function Z9(D,$,Y,X,N,K,M,J){let L;if($.side===1)L=X.intersectTriangle(M,K,N,!0,J);else L=X.intersectTriangle(N,K,M,$.side===0,J);if(L===null)return null;xD.copy(J),xD.applyMatrix4(D.matrixWorld);let Q=Y.ray.origin.distanceTo(xD);if(Q<Y.near||Q>Y.far)return null;return{distance:Q,point:xD.clone(),object:D}}function gD(D,$,Y,X,N,K,M,J,L,Q){D.getVertexPosition(J,fD),D.getVertexPosition(L,yD),D.getVertexPosition(Q,bD);let H=Z9(D,$,Y,X,fD,yD,bD,sX);if(H){let Z=new i;if(W5.getBarycoord(sX,fD,yD,bD,Z),N)H.uv=W5.getInterpolatedAttribute(N,J,L,Q,Z,new x7);if(K)H.uv1=W5.getInterpolatedAttribute(K,J,L,Q,Z,new x7);if(M){if(H.normal=W5.getInterpolatedAttribute(M,J,L,Q,Z,new i),H.normal.dot(X.direction)>0)H.normal.multiplyScalar(-1)}let W={a:J,b:L,c:Q,normal:new i,materialIndex:0};W5.getNormal(fD,yD,bD,W.normal),H.face=W,H.barycoord=Z}return H}var x0=new M3,aX=new M3,rX=new M3,G9=new M3,tX=new w7,uD=new i,F$=new o5,eX=new w7,O$=new M4;class J4 extends t7{constructor(D,$){super(D,$);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new w7,this.bindMatrixInverse=new w7,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let D=this.geometry;if(this.boundingBox===null)this.boundingBox=new S5;this.boundingBox.makeEmpty();let $=D.getAttribute("position");for(let Y=0;Y<$.count;Y++)this.getVertexPosition(Y,uD),this.boundingBox.expandByPoint(uD)}computeBoundingSphere(){let D=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new o5;this.boundingSphere.makeEmpty();let $=D.getAttribute("position");for(let Y=0;Y<$.count;Y++)this.getVertexPosition(Y,uD),this.boundingSphere.expandByPoint(uD)}copy(D,$){return super.copy(D,$),this.bindMode=D.bindMode,this.bindMatrix.copy(D.bindMatrix),this.bindMatrixInverse.copy(D.bindMatrixInverse),this.skeleton=D.skeleton,this.boundingBox=D.boundingBox!==null?D.boundingBox.clone():null,this.boundingSphere=D.boundingSphere!==null?D.boundingSphere.clone():null,this}raycast(D,$){let Y=this.material,X=this.matrixWorld;if(Y===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(F$.copy(this.boundingSphere),F$.applyMatrix4(X),D.ray.intersectsSphere(F$)===!1)return;if(eX.copy(X).invert(),O$.copy(D.ray).applyMatrix4(eX),this.boundingBox!==null){if(O$.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(D,$,O$)}getVertexPosition(D,$){return super.getVertexPosition(D,$),this.applyBoneTransform(D,$),$}bind(D,$){if(this.skeleton=D,$===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),$=this.matrixWorld;this.bindMatrix.copy($),this.bindMatrixInverse.copy($).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let D=new M3,$=this.geometry.attributes.skinWeight;for(let Y=0,X=$.count;Y<X;Y++){D.fromBufferAttribute($,Y);let N=1/D.manhattanLength();if(N!==1/0)D.multiplyScalar(N);else D.set(1,0,0,0);$.setXYZW(Y,D.x,D.y,D.z,D.w)}}updateMatrixWorld(D){if(super.updateMatrixWorld(D),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else S7("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(D,$){let Y=this.skeleton,X=this.geometry;if(aX.fromBufferAttribute(X.attributes.skinIndex,D),rX.fromBufferAttribute(X.attributes.skinWeight,D),$.isVector4)x0.copy($),$.set(0,0,0,0);else x0.set($.x,$.y,$.z,1),$.set(0,0,0);x0.applyMatrix4(this.bindMatrix);for(let N=0;N<4;N++){let K=rX.getComponent(N);if(K!==0){let M=aX.getComponent(N);tX.multiplyMatrices(Y.bones[M].matrixWorld,Y.boneInverses[M]),$.addScaledVector(G9.copy(x0).applyMatrix4(tX),K)}}if($.isVector4)$.w=x0.w;return $.applyMatrix4(this.bindMatrixInverse)}}class DD extends A3{constructor(){super();this.isBone=!0,this.type="Bone"}}class J5 extends h3{constructor(D=null,$=1,Y=1,X,N,K,M,J,L=1003,Q=1003,H,Z){super(null,K,M,J,L,Q,X,N,H,Z);this.isDataTexture=!0,this.image={data:D,width:$,height:Y},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var DN=new w7,E9=new w7;class $D{constructor(D=[],$=[]){this.uuid=G2(),this.bones=D.slice(0),this.boneInverses=$,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let D=this.bones,$=this.boneInverses;if(this.boneMatrices=new Float32Array(D.length*16),$.length===0)this.calculateInverses();else if(D.length!==$.length){S7("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let Y=0,X=this.bones.length;Y<X;Y++)this.boneInverses.push(new w7)}}calculateInverses(){this.boneInverses.length=0;for(let D=0,$=this.bones.length;D<$;D++){let Y=new w7;if(this.bones[D])Y.copy(this.bones[D].matrixWorld).invert();this.boneInverses.push(Y)}}pose(){for(let D=0,$=this.bones.length;D<$;D++){let Y=this.bones[D];if(Y)Y.matrixWorld.copy(this.boneInverses[D]).invert()}for(let D=0,$=this.bones.length;D<$;D++){let Y=this.bones[D];if(Y){if(Y.parent&&Y.parent.isBone)Y.matrix.copy(Y.parent.matrixWorld).invert(),Y.matrix.multiply(Y.matrixWorld);else Y.matrix.copy(Y.matrixWorld);Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)}}}update(){let D=this.bones,$=this.boneInverses,Y=this.boneMatrices,X=this.boneTexture;for(let N=0,K=D.length;N<K;N++){let M=D[N]?D[N].matrixWorld:E9;DN.multiplyMatrices(M,$[N]),DN.toArray(Y,N*16)}if(X!==null)X.needsUpdate=!0}clone(){return new $D(this.bones,this.boneInverses)}computeBoneTexture(){let D=Math.sqrt(this.bones.length*4);D=Math.ceil(D/4)*4,D=Math.max(D,4);let $=new Float32Array(D*D*4);$.set(this.boneMatrices);let Y=new J5($,D,D,1023,1015);return Y.needsUpdate=!0,this.boneMatrices=$,this.boneTexture=Y,this}getBoneByName(D){for(let $=0,Y=this.bones.length;$<Y;$++){let X=this.bones[$];if(X.name===D)return X}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null;if(this.previousBoneTexture!==null)this.previousBoneTexture.dispose(),this.previousBoneTexture=null}fromJSON(D,$){this.uuid=D.uuid;for(let Y=0,X=D.bones.length;Y<X;Y++){let N=D.bones[Y],K=$[N];if(K===void 0)S7("Skeleton: No bone found with UUID:",N),K=new DD;this.bones.push(K),this.boneInverses.push(new w7().fromArray(D.boneInverses[Y]))}return this.init(),this}toJSON(){let D={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};D.uuid=this.uuid;let $=this.bones,Y=this.boneInverses;for(let X=0,N=$.length;X<N;X++){let K=$[X];D.bones.push(K.uuid);let M=Y[X];D.boneInverses.push(M.toArray())}return D}}class C0 extends R3{constructor(D,$,Y,X=1){super(D,$,Y);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=X}copy(D){return super.copy(D),this.meshPerAttribute=D.meshPerAttribute,this}toJSON(){let D=super.toJSON();return D.meshPerAttribute=this.meshPerAttribute,D.isInstancedBufferAttribute=!0,D}}var W0=new w7,$N=new w7,mD=[],YN=new S5,H9=new w7,g0=new t7,u0=new o5;class L4 extends t7{constructor(D,$,Y){super(D,$);this.isInstancedMesh=!0,this.instanceMatrix=new C0(new Float32Array(Y*16),16),this.instanceColor=null,this.morphTexture=null,this.count=Y,this.boundingBox=null,this.boundingSphere=null;for(let X=0;X<Y;X++)this.setMatrixAt(X,H9)}computeBoundingBox(){let D=this.geometry,$=this.count;if(this.boundingBox===null)this.boundingBox=new S5;if(D.boundingBox===null)D.computeBoundingBox();this.boundingBox.makeEmpty();for(let Y=0;Y<$;Y++)this.getMatrixAt(Y,W0),YN.copy(D.boundingBox).applyMatrix4(W0),this.boundingBox.union(YN)}computeBoundingSphere(){let D=this.geometry,$=this.count;if(this.boundingSphere===null)this.boundingSphere=new o5;if(D.boundingSphere===null)D.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let Y=0;Y<$;Y++)this.getMatrixAt(Y,W0),u0.copy(D.boundingSphere).applyMatrix4(W0),this.boundingSphere.union(u0)}copy(D,$){return super.copy(D,$),this.instanceMatrix.copy(D.instanceMatrix),this.morphTexture=D.morphTexture!==null?D.morphTexture.clone():null,this.instanceColor=D.instanceColor!==null?D.instanceColor.clone():null,this.count=D.count,this.boundingBox=D.boundingBox!==null?D.boundingBox.clone():null,this.boundingSphere=D.boundingSphere!==null?D.boundingSphere.clone():null,this}getColorAt(D,$){if(this.instanceColor===null)return $.setRGB(1,1,1);else return $.fromArray(this.instanceColor.array,D*3)}getMatrixAt(D,$){return $.fromArray(this.instanceMatrix.array,D*16)}getMorphAt(D,$){let Y=$.morphTargetInfluences,X=this.morphTexture.source.data.data,N=Y.length+1,K=D*N+1;for(let M=0;M<Y.length;M++)Y[M]=X[K+M]}raycast(D,$){let Y=this.matrixWorld,X=this.count;if(g0.geometry=this.geometry,g0.material=this.material,g0.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(u0.copy(this.boundingSphere),u0.applyMatrix4(Y),D.ray.intersectsSphere(u0)===!1)return;for(let N=0;N<X;N++){this.getMatrixAt(N,W0),$N.multiplyMatrices(Y,W0),g0.matrixWorld=$N,g0.raycast(D,mD);for(let K=0,M=mD.length;K<M;K++){let J=mD[K];J.instanceId=N,J.object=this,$.push(J)}mD.length=0}}setColorAt(D,$){if(this.instanceColor===null)this.instanceColor=new C0(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return $.toArray(this.instanceColor.array,D*3),this}setMatrixAt(D,$){return $.toArray(this.instanceMatrix.array,D*16),this}setMorphAt(D,$){let Y=$.morphTargetInfluences,X=Y.length+1;if(this.morphTexture===null)this.morphTexture=new J5(new Float32Array(X*this.count),X,this.count,1028,1015);let N=this.morphTexture.source.data.data,K=0;for(let L=0;L<Y.length;L++)K+=Y[L];let M=this.geometry.morphTargetsRelative?1:1-K,J=X*D;return N[J]=M,N.set(Y,J+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var z2=new o5,U9=new x7(0.5,0.5),pD=new i;class l5{constructor(D=new T5,$=new T5,Y=new T5,X=new T5,N=new T5,K=new T5){this.planes=[D,$,Y,X,N,K]}set(D,$,Y,X,N,K){let M=this.planes;return M[0].copy(D),M[1].copy($),M[2].copy(Y),M[3].copy(X),M[4].copy(N),M[5].copy(K),this}copy(D){let $=this.planes;for(let Y=0;Y<6;Y++)$[Y].copy(D.planes[Y]);return this}setFromProjectionMatrix(D,$=2000,Y=!1){let X=this.planes,N=D.elements,K=N[0],M=N[1],J=N[2],L=N[3],Q=N[4],H=N[5],Z=N[6],W=N[7],B=N[8],C=N[9],R=N[10],U=N[11],E=N[12],O=N[13],_=N[14],F=N[15];if(X[0].setComponents(L-K,W-Q,U-B,F-E).normalize(),X[1].setComponents(L+K,W+Q,U+B,F+E).normalize(),X[2].setComponents(L+M,W+H,U+C,F+O).normalize(),X[3].setComponents(L-M,W-H,U-C,F-O).normalize(),Y)X[4].setComponents(J,Z,R,_).normalize(),X[5].setComponents(L-J,W-Z,U-R,F-_).normalize();else if(X[4].setComponents(L-J,W-Z,U-R,F-_).normalize(),$===2000)X[5].setComponents(L+J,W+Z,U+R,F+_).normalize();else if($===2001)X[5].setComponents(J,Z,R,_).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+$);return this}intersectsObject(D){if(D.boundingSphere!==void 0){if(D.boundingSphere===null)D.computeBoundingSphere();z2.copy(D.boundingSphere).applyMatrix4(D.matrixWorld)}else{let $=D.geometry;if($.boundingSphere===null)$.computeBoundingSphere();z2.copy($.boundingSphere).applyMatrix4(D.matrixWorld)}return this.intersectsSphere(z2)}intersectsSprite(D){z2.center.set(0,0,0);let $=U9.distanceTo(D.center);return z2.radius=0.7071067811865476+$,z2.applyMatrix4(D.matrixWorld),this.intersectsSphere(z2)}intersectsSphere(D){let $=this.planes,Y=D.center,X=-D.radius;for(let N=0;N<6;N++)if($[N].distanceToPoint(Y)<X)return!1;return!0}intersectsBox(D){let $=this.planes;for(let Y=0;Y<6;Y++){let X=$[Y];if(pD.x=X.normal.x>0?D.max.x:D.min.x,pD.y=X.normal.y>0?D.max.y:D.min.y,pD.z=X.normal.z>0?D.max.z:D.min.z,X.distanceToPoint(pD)<0)return!1}return!0}containsPoint(D){let $=this.planes;for(let Y=0;Y<6;Y++)if($[Y].distanceToPoint(D)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var XN=new w7;class Q4{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(D){let $=D.cameras,Y=this._frustums;for(let X=0;X<$.length;X++){let N=$[X];if(XN.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Y[X]===void 0)Y[X]=new l5;Y[X].setFromProjectionMatrix(XN,N.coordinateSystem,N.reversedDepth)}return this._count=$.length,this}getFrustum(D){return this._frustums[D]}intersectsObject(D){let $=this._frustums;for(let Y=0;Y<this._count;Y++)if($[Y].intersectsObject(D))return!0;return!1}intersectsSprite(D){let $=this._frustums;for(let Y=0;Y<this._count;Y++)if($[Y].intersectsSprite(D))return!0;return!1}intersectsSphere(D){let $=this._frustums;for(let Y=0;Y<this._count;Y++)if($[Y].intersectsSphere(D))return!0;return!1}intersectsBox(D){let $=this._frustums;for(let Y=0;Y<this._count;Y++)if($[Y].intersectsBox(D))return!0;return!1}containsPoint(D){let $=this._frustums;for(let Y=0;Y<this._count;Y++)if($[Y].containsPoint(D))return!0;return!1}copy(D){this.coordinateSystem=D.coordinateSystem;let $=this._frustums,Y=D._frustums;for(let X=0;X<D._count;X++){if($[X]===void 0)$[X]=new l5;$[X].copy(Y[X])}return this._count=D._count,this}clone(){return new Q4().copy(this)}}class W4 extends h3{constructor(D=[],$=301,Y,X,N,K,M,J,L,Q){super(D,$,Y,X,N,K,M,J,L,Q);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(D){this.image=D}}class YD extends h3{constructor(D,$,Y,X,N,K,M,J,L){super(D,$,Y,X,N,K,M,J,L);this.isCanvasTexture=!0,this.needsUpdate=!0}}class H2 extends h3{constructor(D,$,Y=1014,X,N,K,M=1003,J=1003,L,Q=1026,H=1){if(Q!==1026&&Q!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let Z={width:D,height:$,depth:H};super(Z,X,N,K,M,J,Q,Y,L);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(D){return super.copy(D),this.source=new a0(Object.assign({},D.image)),this.compareFunction=D.compareFunction,this}toJSON(D){let $=super.toJSON(D);return $.compareFunction=this.compareFunction,$}}class Z4 extends H2{constructor(D,$=1014,Y=301,X,N,K=1003,M=1003,J,L=1026){let Q={width:D,height:D,depth:1},H=[Q,Q,Q,Q,Q,Q];super(D,D,$,Y,X,N,K,M,J,L);this.image=H,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(D){this.image=D}}class G4 extends h3{constructor(D=null){super();this.sourceTexture=D,this.isExternalTexture=!0}copy(D){return super.copy(D),this.sourceTexture=D.sourceTexture,this}}class P0 extends K3{constructor(D=1,$=1,Y=1,X=1,N=1,K=1){super();this.type="BoxGeometry",this.parameters={width:D,height:$,depth:Y,widthSegments:X,heightSegments:N,depthSegments:K};let M=this;X=Math.floor(X),N=Math.floor(N),K=Math.floor(K);let J=[],L=[],Q=[],H=[],Z=0,W=0;B("z","y","x",-1,-1,Y,$,D,K,N,0),B("z","y","x",1,-1,Y,$,-D,K,N,1),B("x","z","y",1,1,D,Y,$,X,K,2),B("x","z","y",1,-1,D,Y,-$,X,K,3),B("x","y","z",1,-1,D,$,Y,X,N,4),B("x","y","z",-1,-1,D,$,-Y,X,N,5),this.setIndex(J),this.setAttribute("position",new c7(L,3)),this.setAttribute("normal",new c7(Q,3)),this.setAttribute("uv",new c7(H,2));function B(C,R,U,E,O,_,F,I,q,G,P){let k=_/q,T=F/G,V=_/2,S=F/2,A=I/2,z=q+1,h=G+1,v=0,u=0,t=new i;for(let d=0;d<h;d++){let x=d*T-S;for(let j=0;j<z;j++){let l=j*k-V;t[C]=l*E,t[R]=x*O,t[U]=A,L.push(t.x,t.y,t.z),t[C]=0,t[R]=0,t[U]=I>0?1:-1,Q.push(t.x,t.y,t.z),H.push(j/q),H.push(1-d/G),v+=1}}for(let d=0;d<G;d++)for(let x=0;x<q;x++){let j=Z+x+z*d,l=Z+x+z*(d+1),c=Z+(x+1)+z*(d+1),o=Z+(x+1)+z*d;J.push(j,l,o),J.push(l,c,o),u+=6}M.addGroup(W,u,P),W+=u,Z+=v}}copy(D){return super.copy(D),this.parameters=Object.assign({},D.parameters),this}static fromJSON(D){return new P0(D.width,D.height,D.depth,D.widthSegments,D.heightSegments,D.depthSegments)}}class h2 extends K3{constructor(D=1,$=1,Y=1,X=1){super();this.type="PlaneGeometry",this.parameters={width:D,height:$,widthSegments:Y,heightSegments:X};let N=D/2,K=$/2,M=Math.floor(Y),J=Math.floor(X),L=M+1,Q=J+1,H=D/M,Z=$/J,W=[],B=[],C=[],R=[];for(let U=0;U<Q;U++){let E=U*Z-K;for(let O=0;O<L;O++){let _=O*H-N;B.push(_,-E,0),C.push(0,0,1),R.push(O/M),R.push(1-U/J)}}for(let U=0;U<J;U++)for(let E=0;E<M;E++){let O=E+L*U,_=E+L*(U+1),F=E+1+L*(U+1),I=E+1+L*U;W.push(O,_,I),W.push(_,F,I)}this.setIndex(W),this.setAttribute("position",new c7(B,3)),this.setAttribute("normal",new c7(C,3)),this.setAttribute("uv",new c7(R,2))}copy(D){return super.copy(D),this.parameters=Object.assign({},D.parameters),this}static fromJSON(D){return new h2(D.width,D.height,D.widthSegments,D.heightSegments)}}class XD extends K3{constructor(D=1,$=32,Y=16,X=0,N=Math.PI*2,K=0,M=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:D,widthSegments:$,heightSegments:Y,phiStart:X,phiLength:N,thetaStart:K,thetaLength:M},$=Math.max(3,Math.floor($)),Y=Math.max(2,Math.floor(Y));let J=Math.min(K+M,Math.PI),L=0,Q=[],H=new i,Z=new i,W=[],B=[],C=[],R=[];for(let U=0;U<=Y;U++){let E=[],O=U/Y,_=K+O*M,F=D*Math.cos(_),I=Math.sqrt(D*D-F*F),q=0;if(U===0&&K===0)q=0.5/$;else if(U===Y&&J===Math.PI)q=-0.5/$;for(let G=0;G<=$;G++){let P=G/$,k=X+P*N;H.x=-I*Math.cos(k),H.y=F,H.z=I*Math.sin(k),B.push(H.x,H.y,H.z),Z.copy(H).normalize(),C.push(Z.x,Z.y,Z.z),R.push(P+q,1-O),E.push(L++)}Q.push(E)}for(let U=0;U<Y;U++)for(let E=0;E<$;E++){let O=Q[U][E+1],_=Q[U][E],F=Q[U+1][E],I=Q[U+1][E+1];if(U!==0||K>0)W.push(O,_,I);if(U!==Y-1||J<Math.PI)W.push(_,F,I)}this.setIndex(W),this.setAttribute("position",new c7(B,3)),this.setAttribute("normal",new c7(C,3)),this.setAttribute("uv",new c7(R,2))}copy(D){return super.copy(D),this.parameters=Object.assign({},D.parameters),this}static fromJSON(D){return new XD(D.radius,D.widthSegments,D.heightSegments,D.phiStart,D.phiLength,D.thetaStart,D.thetaLength)}}function x2(D){let $={};for(let Y in D){$[Y]={};for(let X in D[Y]){let N=D[Y][X];if(NN(N))if(N.isRenderTargetTexture)S7("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),$[Y][X]=null;else $[Y][X]=N.clone();else if(Array.isArray(N))if(NN(N[0])){let K=[];for(let M=0,J=N.length;M<J;M++)K[M]=N[M].clone();$[Y][X]=K}else $[Y][X]=N.slice();else $[Y][X]=N}}return $}function i3(D){let $={};for(let Y=0;Y<D.length;Y++){let X=x2(D[Y]);for(let N in X)$[N]=X[N]}return $}function NN(D){return D&&(D.isColor||D.isMatrix3||D.isMatrix4||D.isVector2||D.isVector3||D.isVector4||D.isTexture||D.isQuaternion)}function C9(D){let $=[];for(let Y=0;Y<D.length;Y++)$.push(D[Y].clone());return $}function VY(D){let $=D.getRenderTarget();if($===null)return D.outputColorSpace;if($.isXRRenderTarget===!0)return $.texture.colorSpace;return o7.workingColorSpace}var Z8={clone:x2,merge:i3},B9=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,F9=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class U3 extends b2{constructor(D){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=B9,this.fragmentShader=F9,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,D!==void 0)this.setValues(D)}copy(D){return super.copy(D),this.fragmentShader=D.fragmentShader,this.vertexShader=D.vertexShader,this.uniforms=x2(D.uniforms),this.uniformsGroups=C9(D.uniformsGroups),this.defines=Object.assign({},D.defines),this.wireframe=D.wireframe,this.wireframeLinewidth=D.wireframeLinewidth,this.fog=D.fog,this.lights=D.lights,this.clipping=D.clipping,this.extensions=Object.assign({},D.extensions),this.glslVersion=D.glslVersion,this.defaultAttributeValues=Object.assign({},D.defaultAttributeValues),this.index0AttributeName=D.index0AttributeName,this.uniformsNeedUpdate=D.uniformsNeedUpdate,this}toJSON(D){let $=super.toJSON(D);$.glslVersion=this.glslVersion,$.uniforms={};for(let X in this.uniforms){let K=this.uniforms[X].value;if(K&&K.isTexture)$.uniforms[X]={type:"t",value:K.toJSON(D).uuid};else if(K&&K.isColor)$.uniforms[X]={type:"c",value:K.getHex()};else if(K&&K.isVector2)$.uniforms[X]={type:"v2",value:K.toArray()};else if(K&&K.isVector3)$.uniforms[X]={type:"v3",value:K.toArray()};else if(K&&K.isVector4)$.uniforms[X]={type:"v4",value:K.toArray()};else if(K&&K.isMatrix3)$.uniforms[X]={type:"m3",value:K.toArray()};else if(K&&K.isMatrix4)$.uniforms[X]={type:"m4",value:K.toArray()};else $.uniforms[X]={value:K}}if(Object.keys(this.defines).length>0)$.defines=this.defines;$.vertexShader=this.vertexShader,$.fragmentShader=this.fragmentShader,$.lights=this.lights,$.clipping=this.clipping;let Y={};for(let X in this.extensions)if(this.extensions[X]===!0)Y[X]=!0;if(Object.keys(Y).length>0)$.extensions=Y;return $}fromJSON(D,$){if(super.fromJSON(D,$),D.uniforms!==void 0)for(let Y in D.uniforms){let X=D.uniforms[Y];switch(this.uniforms[Y]={},X.type){case"t":this.uniforms[Y].value=$[X.value]||null;break;case"c":this.uniforms[Y].value=new A7().setHex(X.value);break;case"v2":this.uniforms[Y].value=new x7().fromArray(X.value);break;case"v3":this.uniforms[Y].value=new i().fromArray(X.value);break;case"v4":this.uniforms[Y].value=new M3().fromArray(X.value);break;case"m3":this.uniforms[Y].value=new g7().fromArray(X.value);break;case"m4":this.uniforms[Y].value=new w7().fromArray(X.value);break;default:this.uniforms[Y].value=X.value}}if(D.defines!==void 0)this.defines=D.defines;if(D.vertexShader!==void 0)this.vertexShader=D.vertexShader;if(D.fragmentShader!==void 0)this.fragmentShader=D.fragmentShader;if(D.glslVersion!==void 0)this.glslVersion=D.glslVersion;if(D.extensions!==void 0)for(let Y in D.extensions)this.extensions[Y]=D.extensions[Y];if(D.lights!==void 0)this.lights=D.lights;if(D.clipping!==void 0)this.clipping=D.clipping;return this}}class IY extends U3{constructor(D){super(D);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class G5 extends b2{constructor(D){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new A7(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new A7(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new x7(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new R5,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(D)}copy(D){return super.copy(D),this.defines={STANDARD:""},this.color.copy(D.color),this.roughness=D.roughness,this.metalness=D.metalness,this.map=D.map,this.lightMap=D.lightMap,this.lightMapIntensity=D.lightMapIntensity,this.aoMap=D.aoMap,this.aoMapIntensity=D.aoMapIntensity,this.emissive.copy(D.emissive),this.emissiveMap=D.emissiveMap,this.emissiveIntensity=D.emissiveIntensity,this.bumpMap=D.bumpMap,this.bumpScale=D.bumpScale,this.normalMap=D.normalMap,this.normalMapType=D.normalMapType,this.normalScale.copy(D.normalScale),this.displacementMap=D.displacementMap,this.displacementScale=D.displacementScale,this.displacementBias=D.displacementBias,this.roughnessMap=D.roughnessMap,this.metalnessMap=D.metalnessMap,this.alphaMap=D.alphaMap,this.envMap=D.envMap,this.envMapRotation.copy(D.envMapRotation),this.envMapIntensity=D.envMapIntensity,this.wireframe=D.wireframe,this.wireframeLinewidth=D.wireframeLinewidth,this.wireframeLinecap=D.wireframeLinecap,this.wireframeLinejoin=D.wireframeLinejoin,this.flatShading=D.flatShading,this.fog=D.fog,this}}class kY extends b2{constructor(D){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(D)}copy(D){return super.copy(D),this.depthPacking=D.depthPacking,this.map=D.map,this.alphaMap=D.alphaMap,this.displacementMap=D.displacementMap,this.displacementScale=D.displacementScale,this.displacementBias=D.displacementBias,this.wireframe=D.wireframe,this.wireframeLinewidth=D.wireframeLinewidth,this}}class TY extends b2{constructor(D){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(D)}copy(D){return super.copy(D),this.map=D.map,this.alphaMap=D.alphaMap,this.displacementMap=D.displacementMap,this.displacementScale=D.displacementScale,this.displacementBias=D.displacementBias,this}}function Z0(D,$){if(!D||D.constructor===$)return D;if(typeof $.BYTES_PER_ELEMENT==="number")return new $(D);return Array.prototype.slice.call(D)}function lD(D){return D!==void 0&&D.inTangents!==void 0&&D.outTangents!==void 0}class g2{constructor(D,$,Y,X){this.parameterPositions=D,this._cachedIndex=0,this.resultBuffer=X!==void 0?X:new $.constructor(Y),this.sampleValues=$,this.valueSize=Y,this.settings=null,this.DefaultSettings_={}}evaluate(D){let $=this.parameterPositions,Y=this._cachedIndex,X=$[Y],N=$[Y-1];Y:{D:{let K;$:{X:if(!(D<X)){for(let M=Y+2;;){if(X===void 0){if(D<N)break X;return Y=$.length,this._cachedIndex=Y,this.copySampleValue_(Y-1)}if(Y===M)break;if(N=X,X=$[++Y],D<X)break D}K=$.length;break $}if(!(D>=N)){let M=$[1];if(D<M)Y=2,N=M;for(let J=Y-2;;){if(N===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Y===J)break;if(X=N,N=$[--Y-1],D>=N)break D}K=Y,Y=0;break $}break Y}while(Y<K){let M=Y+K>>>1;if(D<$[M])K=M;else Y=M+1}if(X=$[Y],N=$[Y-1],N===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(X===void 0)return Y=$.length,this._cachedIndex=Y,this.copySampleValue_(Y-1)}this._cachedIndex=Y,this.intervalChanged_(Y,N,X)}return this.interpolate_(Y,N,D,X)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(D){let $=this.resultBuffer,Y=this.sampleValues,X=this.valueSize,N=D*X;for(let K=0;K!==X;++K)$[K]=Y[N+K];return $}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class zY extends g2{constructor(D,$,Y,X){super(D,$,Y,X);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(D,$,Y){let X=this.parameterPositions,N=D-2,K=D+1,M=X[N],J=X[K];if(M===void 0)switch(this.getSettings_().endingStart){case 2401:N=D,M=2*$-Y;break;case 2402:N=X.length-2,M=$+X[N]-X[N+1];break;default:N=D,M=Y}if(J===void 0)switch(this.getSettings_().endingEnd){case 2401:K=D,J=2*Y-$;break;case 2402:K=1,J=Y+X[1]-X[0];break;default:K=D-1,J=$}let L=(Y-$)*0.5,Q=this.valueSize;this._weightPrev=L/($-M),this._weightNext=L/(J-Y),this._offsetPrev=N*Q,this._offsetNext=K*Q}interpolate_(D,$,Y,X){let N=this.resultBuffer,K=this.sampleValues,M=this.valueSize,J=D*M,L=J-M,Q=this._offsetPrev,H=this._offsetNext,Z=this._weightPrev,W=this._weightNext,B=(Y-$)/(X-$),C=B*B,R=C*B,U=-Z*R+2*Z*C-Z*B,E=(1+Z)*R+(-1.5-2*Z)*C+(-0.5+Z)*B+1,O=(-1-W)*R+(1.5+W)*C+0.5*B,_=W*R-W*C;for(let F=0;F!==M;++F)N[F]=U*K[Q+F]+E*K[L+F]+O*K[J+F]+_*K[H+F];return N}}class SY extends g2{constructor(D,$,Y,X){super(D,$,Y,X)}interpolate_(D,$,Y,X){let N=this.resultBuffer,K=this.sampleValues,M=this.valueSize,J=D*M,L=J-M,Q=(Y-$)/(X-$),H=1-Q;for(let Z=0;Z!==M;++Z)N[Z]=K[L+Z]*H+K[J+Z]*Q;return N}}class wY extends g2{constructor(D,$,Y,X){super(D,$,Y,X)}interpolate_(D){return this.copySampleValue_(D-1)}}class jY extends g2{interpolate_(D,$,Y,X){let N=this.resultBuffer,K=this.sampleValues,M=this.valueSize,J=D*M,L=J-M,Q=this.inTangents,H=this.outTangents;if(!Q||!H){let B=(Y-$)/(X-$),C=1-B;for(let R=0;R!==M;++R)N[R]=K[L+R]*C+K[J+R]*B;return N}let Z=M*2,W=D-1;for(let B=0;B!==M;++B){let C=K[L+B],R=K[J+B],U=W*Z+B*2,E=H[U],O=H[U+1],_=D*Z+B*2,F=Q[_],I=Q[_+1],q=R9(Y,$,E,F,X);N[B]=G8(q,C,O,I,R)}return N}}function G8(D,$,Y,X,N){let K=1-D;return K*K*K*$+3*K*K*D*Y+3*K*D*D*X+D*D*D*N}function O9(D,$,Y,X,N){let K=1-D;return 3*K*K*(Y-$)+6*K*D*(X-Y)+3*D*D*(N-X)}function R9(D,$,Y,X,N){let K=(D-$)/(N-$);for(let M=0;M<8;M++){let J=G8(K,$,Y,X,N)-D;if(Math.abs(J)<0.0000000001)break;let L=O9(K,$,Y,X,N);if(Math.abs(L)<0.0000000001)break;K=Math.max(0,Math.min(1,K-J/L))}return K}class E5{constructor(D,$,Y,X){if(D===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if($===void 0||$.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+D);this.name=D,this.times=Z0($,this.TimeBufferType),this.values=Z0(Y,this.ValueBufferType),this.setInterpolation(X||this.DefaultInterpolation)}static toJSON(D){let $=D.constructor,Y;if($.toJSON!==this.toJSON)Y=$.toJSON(D);else{Y={name:D.name,times:Z0(D.times,Array),values:Z0(D.values,Array)};let X=D.getInterpolation();if(X!==D.DefaultInterpolation)Y.interpolation=X;if(lD(D.settings))Y.settings={inTangents:Z0(D.settings.inTangents,Array),outTangents:Z0(D.settings.outTangents,Array)}}return Y.type=D.ValueTypeName,Y}InterpolantFactoryMethodDiscrete(D){return new wY(this.times,this.values,this.getValueSize(),D)}InterpolantFactoryMethodLinear(D){return new SY(this.times,this.values,this.getValueSize(),D)}InterpolantFactoryMethodSmooth(D){return new zY(this.times,this.values,this.getValueSize(),D)}InterpolantFactoryMethodBezier(D){let $=new jY(this.times,this.values,this.getValueSize(),D);if(this.settings)$.inTangents=this.settings.inTangents,$.outTangents=this.settings.outTangents;return $}setInterpolation(D){let $;switch(D){case 2300:$=this.InterpolantFactoryMethodDiscrete;break;case 2301:$=this.InterpolantFactoryMethodLinear;break;case 2302:$=this.InterpolantFactoryMethodSmooth;break;case 2303:$=this.InterpolantFactoryMethodBezier;break}if($===void 0){let Y="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(D!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(Y);return S7("KeyframeTrack:",Y),this}return this.createInterpolant=$,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(D){if(D!==0){let $=this.times;for(let Y=0,X=$.length;Y!==X;++Y)$[Y]+=D;if(lD(this.settings))KN(this.settings.inTangents,D),KN(this.settings.outTangents,D)}return this}scale(D){if(D!==1){let $=this.times;for(let Y=0,X=$.length;Y!==X;++Y)$[Y]*=D;if(lD(this.settings))MN(this.settings.inTangents,D),MN(this.settings.outTangents,D)}return this}trim(D,$){let Y=this.times,X=Y.length,N=0,K=X-1;while(N!==X&&Y[N]<D)++N;while(K!==-1&&Y[K]>$)--K;if(++K,N!==0||K!==X){if(N>=K)K=Math.max(K,1),N=K-1;let M=this.getValueSize();this.times=Y.slice(N,K),this.values=this.values.slice(N*M,K*M)}return this}validate(){let D=!0,$=this.getValueSize();if($-Math.floor($)!==0)f7("KeyframeTrack: Invalid value size in track.",this),D=!1;let Y=this.times,X=this.values,N=Y.length;if(N===0)f7("KeyframeTrack: Track is empty.",this),D=!1;let K=null;for(let M=0;M!==N;M++){let J=Y[M];if(typeof J==="number"&&isNaN(J)){f7("KeyframeTrack: Time is not a valid number.",this,M,J),D=!1;break}if(K!==null&&K>J){f7("KeyframeTrack: Out of order keys.",this,M,J,K),D=!1;break}K=J}if(X!==void 0){if(iK(X))for(let M=0,J=X.length;M!==J;++M){let L=X[M];if(isNaN(L)){f7("KeyframeTrack: Value is not a valid number.",this,M,L),D=!1;break}}}return D}optimize(){let D=this.times.slice(),$=this.values.slice(),Y=this.getValueSize(),X=this.getInterpolation()===2302,N=D.length-1,K=1;for(let M=1;M<N;++M){let J=!1,L=D[M],Q=D[M+1];if(L!==Q&&(M!==1||L!==D[0]))if(!X){let H=M*Y,Z=H-Y,W=H+Y;for(let B=0;B!==Y;++B){let C=$[H+B];if(C!==$[Z+B]||C!==$[W+B]){J=!0;break}}}else J=!0;if(J){if(M!==K){D[K]=D[M];let H=M*Y,Z=K*Y;for(let W=0;W!==Y;++W)$[Z+W]=$[H+W]}++K}}if(N>0){D[K]=D[N];for(let M=N*Y,J=K*Y,L=0;L!==Y;++L)$[J+L]=$[M+L];++K}if(K!==D.length)this.times=D.slice(0,K),this.values=$.slice(0,K*Y);else this.times=D,this.values=$;return this}clone(){let D=this.times.slice(),$=this.values.slice(),X=new this.constructor(this.name,D,$);if(X.createInterpolant=this.createInterpolant,lD(this.settings))X.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return X}}function KN(D,$){for(let Y=0,X=D.length;Y!==X;Y+=2)D[Y]+=$}function MN(D,$){for(let Y=0,X=D.length;Y!==X;Y+=2)D[Y]*=$}E5.prototype.ValueTypeName="";E5.prototype.TimeBufferType=Float32Array;E5.prototype.ValueBufferType=Float32Array;E5.prototype.DefaultInterpolation=2301;class u2 extends E5{constructor(D,$,Y){super(D,$,Y)}}u2.prototype.ValueTypeName="bool";u2.prototype.ValueBufferType=Array;u2.prototype.DefaultInterpolation=2300;u2.prototype.InterpolantFactoryMethodLinear=void 0;u2.prototype.InterpolantFactoryMethodSmooth=void 0;class vY extends E5{constructor(D,$,Y,X){super(D,$,Y,X)}}vY.prototype.ValueTypeName="color";class fY extends E5{constructor(D,$,Y,X){super(D,$,Y,X)}}fY.prototype.ValueTypeName="number";class yY extends g2{constructor(D,$,Y,X){super(D,$,Y,X)}interpolate_(D,$,Y,X){let N=this.resultBuffer,K=this.sampleValues,M=this.valueSize,J=(Y-$)/(X-$),L=D*M;for(let Q=L+M;L!==Q;L+=4)J3.slerpFlat(N,0,K,L-M,K,L,J);return N}}class E4 extends E5{constructor(D,$,Y,X){super(D,$,Y,X)}InterpolantFactoryMethodLinear(D){return new yY(this.times,this.values,this.getValueSize(),D)}}E4.prototype.ValueTypeName="quaternion";E4.prototype.InterpolantFactoryMethodSmooth=void 0;class m2 extends E5{constructor(D,$,Y){super(D,$,Y)}}m2.prototype.ValueTypeName="string";m2.prototype.ValueBufferType=Array;m2.prototype.DefaultInterpolation=2300;m2.prototype.InterpolantFactoryMethodLinear=void 0;m2.prototype.InterpolantFactoryMethodSmooth=void 0;class bY extends E5{constructor(D,$,Y,X){super(D,$,Y,X)}}bY.prototype.ValueTypeName="vector";class hY{constructor(D,$,Y){let X=this,N=!1,K=0,M=0,J=void 0,L=[];this.onStart=void 0,this.onLoad=D,this.onProgress=$,this.onError=Y,this._abortController=null,this.itemStart=function(Q){if(M++,N===!1){if(X.onStart!==void 0)X.onStart(Q,K,M)}N=!0},this.itemEnd=function(Q){if(K++,X.onProgress!==void 0)X.onProgress(Q,K,M);if(K===M){if(N=!1,X.onLoad!==void 0)X.onLoad()}},this.itemError=function(Q){if(X.onError!==void 0)X.onError(Q)},this.resolveURL=function(Q){if(Q=Q.normalize("NFC"),J)return J(Q);return Q},this.setURLModifier=function(Q){return J=Q,this},this.addHandler=function(Q,H){return L.push(Q,H),this},this.removeHandler=function(Q){let H=L.indexOf(Q);if(H!==-1)L.splice(H,2);return this},this.getHandler=function(Q){for(let H=0,Z=L.length;H<Z;H+=2){let W=L[H],B=L[H+1];if(W.global)W.lastIndex=0;if(W.test(Q))return B}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var E8=new hY;class xY{constructor(D){if(this.manager=D!==void 0?D:E8,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(D,$){let Y=this;return new Promise(function(X,N){Y.load(D,X,$,N)})}parse(){}setCrossOrigin(D){return this.crossOrigin=D,this}setWithCredentials(D){return this.withCredentials=D,this}setPath(D){return this.path=D,this}setResourcePath(D){return this.resourcePath=D,this}setRequestHeader(D){return this.requestHeader=D,this}setPriority(D){return this.priority=D,this}setCache(D){return this.cache=D,this}abort(){return this}}xY.DEFAULT_MATERIAL_NAME="__DEFAULT";class H4 extends A3{static registerNode(D){this.prototype._lightNode=D}constructor(D,$=1){super();this.isLight=!0,this.type="Light",this.color=new A7(D),this.intensity=$}copy(D,$){return super.copy(D,$),this.color.copy(D.color),this.intensity=D.intensity,this}toJSON(D){let $=super.toJSON(D);return $.object.color=this.color.getHex(),$.object.intensity=this.intensity,$}}class U4 extends H4{constructor(D,$,Y){super(D,Y);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(A3.DEFAULT_UP),this.updateMatrix(),this.groundColor=new A7($)}copy(D,$){return super.copy(D,$),this.groundColor.copy(D.groundColor),this}toJSON(D){let $=super.toJSON(D);return $.object.groundColor=this.groundColor.getHex(),$}}var R$=new w7,JN=new i,LN=new i;class gY{constructor(D){this.camera=D,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new x7(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new w7,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new l5,this._frameExtents=new x7(1,1),this._viewportCount=1,this._viewports=[new M3(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(D){let $=this.camera;JN.setFromMatrixPosition(D.matrixWorld),$.position.copy(JN),LN.setFromMatrixPosition(D.target.matrixWorld),$.lookAt(LN),$.updateMatrixWorld(),this._updateMatrix($,this.matrix,this._frustum)}_updateMatrix(D,$,Y,X){R$.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Y.setFromProjectionMatrix(R$,D.coordinateSystem,D.reversedDepth);let N=this._frameExtents,K=X?X.z/N.x:1,M=X?X.w/N.y:1,J=X?X.x/N.x:0,L=X?X.y/N.y:0;if(D.coordinateSystem===2001||D.reversedDepth)$.set(0.5*K,0,0,0.5*K+J,0,0.5*M,0,0.5*M+L,0,0,1,0,0,0,0,1);else $.set(0.5*K,0,0,0.5*K+J,0,0.5*M,0,0.5*M+L,0,0,0.5,0.5,0,0,0,1);$.multiply(R$)}getViewport(D){return this._viewports[D]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(D){return this.camera=D.camera.clone(),this.intensity=D.intensity,this.bias=D.bias,this.radius=D.radius,this.autoUpdate=D.autoUpdate,this.needsUpdate=D.needsUpdate,this.normalBias=D.normalBias,this.blurSamples=D.blurSamples,this.mapSize.copy(D.mapSize),this.mapType=D.mapType,this.biasNode=D.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let D={};return D.intensity=this.intensity,D.bias=this.bias,D.normalBias=this.normalBias,D.radius=this.radius,D.blurSamples=this.blurSamples,D.mapSize=this.mapSize.toArray(),D.mapType=this.mapType,D.camera=this.camera.toJSON(!1).object,delete D.camera.matrix,D}}var dD=new i,cD=new J3,k5=new i;class C4 extends A3{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new w7,this.projectionMatrix=new w7,this.projectionMatrixInverse=new w7,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(D,$){return super.copy(D,$),this.matrixWorldInverse.copy(D.matrixWorldInverse),this.projectionMatrix.copy(D.projectionMatrix),this.projectionMatrixInverse.copy(D.projectionMatrixInverse),this.coordinateSystem=D.coordinateSystem,this}getWorldDirection(D){return super.getWorldDirection(D).negate()}updateMatrixWorld(D){if(super.updateMatrixWorld(D),this.matrixWorld.decompose(dD,cD,k5),k5.x===1&&k5.y===1&&k5.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(dD,cD,k5.set(1,1,1)).invert()}updateWorldMatrix(D,$,Y=!1){if(super.updateWorldMatrix(D,$,Y),this.matrixWorld.decompose(dD,cD,k5),k5.x===1&&k5.y===1&&k5.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(dD,cD,k5.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var M2=new i,QN=new x7,WN=new x7;class $5 extends C4{constructor(D=50,$=1,Y=0.1,X=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=D,this.zoom=1,this.near=Y,this.far=X,this.focus=10,this.aspect=$,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(D,$){return super.copy(D,$),this.fov=D.fov,this.zoom=D.zoom,this.near=D.near,this.far=D.far,this.focus=D.focus,this.aspect=D.aspect,this.view=D.view===null?null:Object.assign({},D.view),this.filmGauge=D.filmGauge,this.filmOffset=D.filmOffset,this}setFocalLength(D){let $=0.5*this.getFilmHeight()/D;this.fov=nD*2*Math.atan($),this.updateProjectionMatrix()}getFocalLength(){let D=Math.tan(r4*0.5*this.fov);return 0.5*this.getFilmHeight()/D}getEffectiveFOV(){return nD*2*Math.atan(Math.tan(r4*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(D,$,Y){M2.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(M2.x,M2.y).multiplyScalar(-D/M2.z),M2.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Y.set(M2.x,M2.y).multiplyScalar(-D/M2.z)}getViewSize(D,$){return this.getViewBounds(D,QN,WN),$.subVectors(WN,QN)}setViewOffset(D,$,Y,X,N,K){if(this.aspect=D/$,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=D,this.view.fullHeight=$,this.view.offsetX=Y,this.view.offsetY=X,this.view.width=N,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let D=this.near,$=D*Math.tan(r4*0.5*this.fov)/this.zoom,Y=2*$,X=this.aspect*Y,N=-0.5*X,K=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:J,fullHeight:L}=K;N+=K.offsetX*X/J,$-=K.offsetY*Y/L,X*=K.width/J,Y*=K.height/L}let M=this.filmOffset;if(M!==0)N+=D*M/this.getFilmWidth();this.projectionMatrix.makePerspective(N,N+X,$,$-Y,D,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(D){let $=super.toJSON(D);if($.object.fov=this.fov,$.object.zoom=this.zoom,$.object.near=this.near,$.object.far=this.far,$.object.focus=this.focus,$.object.aspect=this.aspect,this.view!==null)$.object.view=Object.assign({},this.view);return $.object.filmGauge=this.filmGauge,$.object.filmOffset=this.filmOffset,$}}class U2 extends C4{constructor(D=-1,$=1,Y=1,X=-1,N=0.1,K=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=D,this.right=$,this.top=Y,this.bottom=X,this.near=N,this.far=K,this.updateProjectionMatrix()}copy(D,$){return super.copy(D,$),this.left=D.left,this.right=D.right,this.top=D.top,this.bottom=D.bottom,this.near=D.near,this.far=D.far,this.zoom=D.zoom,this.view=D.view===null?null:Object.assign({},D.view),this}setViewOffset(D,$,Y,X,N,K){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=D,this.view.fullHeight=$,this.view.offsetX=Y,this.view.offsetY=X,this.view.width=N,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let D=(this.right-this.left)/(2*this.zoom),$=(this.top-this.bottom)/(2*this.zoom),Y=(this.right+this.left)/2,X=(this.top+this.bottom)/2,N=Y-D,K=Y+D,M=X+$,J=X-$;if(this.view!==null&&this.view.enabled){let L=(this.right-this.left)/this.view.fullWidth/this.zoom,Q=(this.top-this.bottom)/this.view.fullHeight/this.zoom;N+=L*this.view.offsetX,K=N+L*this.view.width,M-=Q*this.view.offsetY,J=M-Q*this.view.height}this.projectionMatrix.makeOrthographic(N,K,M,J,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(D){let $=super.toJSON(D);if($.object.zoom=this.zoom,$.object.left=this.left,$.object.right=this.right,$.object.top=this.top,$.object.bottom=this.bottom,$.object.near=this.near,$.object.far=this.far,this.view!==null)$.object.view=Object.assign({},this.view);return $}}class H8 extends gY{constructor(){super(new U2(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class B4 extends H4{constructor(D,$){super(D,$);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(A3.DEFAULT_UP),this.updateMatrix(),this.target=new A3,this.shadow=new H8}dispose(){super.dispose(),this.shadow.dispose()}copy(D){return super.copy(D),this.target=D.target.clone(),this.shadow=D.shadow.clone(),this}toJSON(D){let $=super.toJSON(D);return $.object.shadow=this.shadow.toJSON(),$.object.target=this.target.uuid,$}}class F4 extends K3{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(D){return super.copy(D),this.instanceCount=D.instanceCount,this}toJSON(){let D=super.toJSON();return D.instanceCount=this.instanceCount,D.isInstancedBufferGeometry=!0,D}}var G0=-90,E0=1;class ND extends A3{constructor(D,$,Y){super();this.type="CubeCamera",this.renderTarget=Y,this.coordinateSystem=null,this.activeMipmapLevel=0;let X=new $5(G0,E0,D,$);X.layers=this.layers,this.add(X);let N=new $5(G0,E0,D,$);N.layers=this.layers,this.add(N);let K=new $5(G0,E0,D,$);K.layers=this.layers,this.add(K);let M=new $5(G0,E0,D,$);M.layers=this.layers,this.add(M);let J=new $5(G0,E0,D,$);J.layers=this.layers,this.add(J);let L=new $5(G0,E0,D,$);L.layers=this.layers,this.add(L)}updateCoordinateSystem(){let D=this.coordinateSystem,$=this.children.concat(),[Y,X,N,K,M,J]=$;for(let L of $)this.remove(L);if(D===2000)Y.up.set(0,1,0),Y.lookAt(1,0,0),X.up.set(0,1,0),X.lookAt(-1,0,0),N.up.set(0,0,-1),N.lookAt(0,1,0),K.up.set(0,0,1),K.lookAt(0,-1,0),M.up.set(0,1,0),M.lookAt(0,0,1),J.up.set(0,1,0),J.lookAt(0,0,-1);else if(D===2001)Y.up.set(0,-1,0),Y.lookAt(-1,0,0),X.up.set(0,-1,0),X.lookAt(1,0,0),N.up.set(0,0,1),N.lookAt(0,1,0),K.up.set(0,0,-1),K.lookAt(0,-1,0),M.up.set(0,-1,0),M.lookAt(0,0,1),J.up.set(0,-1,0),J.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+D);for(let L of $)this.add(L),L.updateMatrixWorld()}update(D,$){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Y,activeMipmapLevel:X}=this;if(this.coordinateSystem!==D.coordinateSystem)this.coordinateSystem=D.coordinateSystem,this.updateCoordinateSystem();let[N,K,M,J,L,Q]=this.children,H=D.getRenderTarget(),Z=D.getActiveCubeFace(),W=D.getActiveMipmapLevel(),B=D.xr.enabled;D.xr.enabled=!1;let C=Y.texture.mipmapsAutoUpdate;Y.texture.mipmapsAutoUpdate=!1;let R=!1;if(D.isWebGLRenderer===!0)R=D.state.buffers.depth.getReversed();else R=D.reversedDepthBuffer;if(D.setRenderTarget(Y,0,X),R&&D.autoClear===!1)D.clearDepth();if(D.render($,N),D.setRenderTarget(Y,1,X),R&&D.autoClear===!1)D.clearDepth();if(D.render($,K),D.setRenderTarget(Y,2,X),R&&D.autoClear===!1)D.clearDepth();if(D.render($,M),D.setRenderTarget(Y,3,X),R&&D.autoClear===!1)D.clearDepth();if(D.render($,J),D.setRenderTarget(Y,4,X),R&&D.autoClear===!1)D.clearDepth();if(D.render($,L),Y.texture.mipmapsAutoUpdate=C,D.setRenderTarget(Y,5,X),R&&D.autoClear===!1)D.clearDepth();D.render($,Q),D.setRenderTarget(H,Z,W),D.xr.enabled=B,Y.texture.needsPMREMUpdate=!0}}class uY extends $5{constructor(D=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=D,this.perCameraFrustumCulled=!1}}var mY="\\[\\]\\.:\\/",q9=new RegExp("["+mY+"]","g"),pY="[^"+mY+"]",_9="[^"+mY.replace("\\.","")+"]",P9=/((?:WC+[\/:])*)/.source.replace("WC",pY),A9=/(WCOD+)?/.source.replace("WCOD",_9),V9=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pY),I9=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pY),k9=new RegExp("^"+P9+A9+V9+I9+"$"),T9=["material","materials","bones","map"];class U8{constructor(D,$,Y){let X=Y||N3.parseTrackName($);this._targetGroup=D,this._bindings=D.subscribe_($,X)}getValue(D,$){this.bind();let Y=this._targetGroup.nCachedObjects_,X=this._bindings[Y];if(X!==void 0)X.getValue(D,$)}setValue(D,$){let Y=this._bindings;for(let X=this._targetGroup.nCachedObjects_,N=Y.length;X!==N;++X)Y[X].setValue(D,$)}bind(){let D=this._bindings;for(let $=this._targetGroup.nCachedObjects_,Y=D.length;$!==Y;++$)D[$].bind()}unbind(){let D=this._bindings;for(let $=this._targetGroup.nCachedObjects_,Y=D.length;$!==Y;++$)D[$].unbind()}}class N3{constructor(D,$,Y){this.path=$,this.parsedPath=Y||N3.parseTrackName($),this.node=N3.findNode(D,this.parsedPath.nodeName),this.rootNode=D,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(D,$,Y){if(!(D&&D.isAnimationObjectGroup))return new N3(D,$,Y);else return new N3.Composite(D,$,Y)}static sanitizeNodeName(D){return D.replace(/\s/g,"_").replace(q9,"")}static parseTrackName(D){let $=k9.exec(D);if($===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+D);let Y={nodeName:$[2],objectName:$[3],objectIndex:$[4],propertyName:$[5],propertyIndex:$[6]},X=Y.nodeName&&Y.nodeName.lastIndexOf(".");if(X!==void 0&&X!==-1){let N=Y.nodeName.substring(X+1);if(T9.indexOf(N)!==-1)Y.nodeName=Y.nodeName.substring(0,X),Y.objectName=N}if(Y.propertyName===null||Y.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+D);return Y}static findNode(D,$){if($===void 0||$===""||$==="."||$===-1||$===D.name||$===D.uuid)return D;if(D.skeleton){let Y=D.skeleton.getBoneByName($);if(Y!==void 0)return Y}if(D.children){let Y=function(N){for(let K=0;K<N.length;K++){let M=N[K];if(M.name===$||M.uuid===$)return M;let J=Y(M.children);if(J)return J}return null},X=Y(D.children);if(X)return X}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(D,$){D[$]=this.targetObject[this.propertyName]}_getValue_array(D,$){let Y=this.resolvedProperty;for(let X=0,N=Y.length;X!==N;++X)D[$++]=Y[X]}_getValue_arrayElement(D,$){D[$]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(D,$){this.resolvedProperty.toArray(D,$)}_setValue_direct(D,$){this.targetObject[this.propertyName]=D[$]}_setValue_direct_setNeedsUpdate(D,$){this.targetObject[this.propertyName]=D[$],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(D,$){this.targetObject[this.propertyName]=D[$],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(D,$){let Y=this.resolvedProperty;for(let X=0,N=Y.length;X!==N;++X)Y[X]=D[$++]}_setValue_array_setNeedsUpdate(D,$){let Y=this.resolvedProperty;for(let X=0,N=Y.length;X!==N;++X)Y[X]=D[$++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(D,$){let Y=this.resolvedProperty;for(let X=0,N=Y.length;X!==N;++X)Y[X]=D[$++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(D,$){this.resolvedProperty[this.propertyIndex]=D[$]}_setValue_arrayElement_setNeedsUpdate(D,$){this.resolvedProperty[this.propertyIndex]=D[$],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(D,$){this.resolvedProperty[this.propertyIndex]=D[$],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(D,$){this.resolvedProperty.fromArray(D,$)}_setValue_fromArray_setNeedsUpdate(D,$){this.resolvedProperty.fromArray(D,$),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(D,$){this.resolvedProperty.fromArray(D,$),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(D,$){this.bind(),this.getValue(D,$)}_setValue_unbound(D,$){this.bind(),this.setValue(D,$)}bind(){let D=this.node,$=this.parsedPath,Y=$.objectName,X=$.propertyName,N=$.propertyIndex;if(!D)D=N3.findNode(this.rootNode,$.nodeName),this.node=D;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!D){S7("PropertyBinding: No target node found for track: "+this.path+".");return}if(Y){let L=$.objectIndex;switch(Y){case"materials":if(!D.material){f7("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!D.material.materials){f7("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}D=D.material.materials;break;case"bones":if(!D.skeleton){f7("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}D=D.skeleton.bones;for(let Q=0;Q<D.length;Q++)if(D[Q].name===L){L=Q;break}break;case"map":if("map"in D){D=D.map;break}if(!D.material){f7("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!D.material.map){f7("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}D=D.material.map;break;default:if(D[Y]===void 0){f7("PropertyBinding: Can not bind to objectName of node undefined.",this);return}D=D[Y]}if(L!==void 0){if(D[L]===void 0){f7("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,D);return}D=D[L]}}let K=D[X];if(K===void 0){let L=$.nodeName;f7("PropertyBinding: Trying to update property for track: "+L+"."+X+" but it wasn't found.",D);return}let M=this.Versioning.None;if(this.targetObject=D,D.isMaterial===!0)M=this.Versioning.NeedsUpdate;else if(D.isObject3D===!0)M=this.Versioning.MatrixWorldNeedsUpdate;let J=this.BindingType.Direct;if(N!==void 0){if(X==="morphTargetInfluences"){if(!D.geometry){f7("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!D.geometry.morphAttributes){f7("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(D.morphTargetDictionary[N]!==void 0)N=D.morphTargetDictionary[N]}J=this.BindingType.ArrayElement,this.resolvedProperty=K,this.propertyIndex=N}else if(K.fromArray!==void 0&&K.toArray!==void 0)J=this.BindingType.HasFromToArray,this.resolvedProperty=K;else if(Array.isArray(K))J=this.BindingType.EntireArray,this.resolvedProperty=K;else this.propertyName=X;this.getValue=this.GetterByBindingType[J],this.setValue=this.SetterByBindingTypeAndVersioning[J][M]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}N3.Composite=U8;N3.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};N3.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};N3.prototype.GetterByBindingType=[N3.prototype._getValue_direct,N3.prototype._getValue_array,N3.prototype._getValue_arrayElement,N3.prototype._getValue_toArray];N3.prototype.SetterByBindingTypeAndVersioning=[[N3.prototype._setValue_direct,N3.prototype._setValue_direct_setNeedsUpdate,N3.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[N3.prototype._setValue_array,N3.prototype._setValue_array_setNeedsUpdate,N3.prototype._setValue_array_setMatrixWorldNeedsUpdate],[N3.prototype._setValue_arrayElement,N3.prototype._setValue_arrayElement_setNeedsUpdate,N3.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[N3.prototype._setValue_fromArray,N3.prototype._setValue_fromArray_setNeedsUpdate,N3.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bG=new Float32Array(1);class O4 extends AY{constructor(D,$,Y=1){super(D,$);this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=Y}copy(D){return super.copy(D),this.meshPerAttribute=D.meshPerAttribute,this}clone(D){let $=super.clone(D);return $.meshPerAttribute=this.meshPerAttribute,$}toJSON(D){let $=super.toJSON(D);return $.isInstancedInterleavedBuffer=!0,$.meshPerAttribute=this.meshPerAttribute,$}}class C8{static{this.prototype.isMatrix2=!0}constructor(D,$,Y,X){if(this.elements=[1,0,0,1],D!==void 0)this.set(D,$,Y,X)}identity(){return this.set(1,0,0,1),this}fromArray(D,$=0){for(let Y=0;Y<4;Y++)this.elements[Y]=D[Y+$];return this}set(D,$,Y,X){let N=this.elements;return N[0]=D,N[2]=$,N[1]=Y,N[3]=X,this}}function lY(D,$,Y,X){let N=z9(X);switch(Y){case 1021:return D*$;case 1028:return D*$/N.components*N.byteLength;case 1029:return D*$/N.components*N.byteLength;case 1030:return D*$*2/N.components*N.byteLength;case 1031:return D*$*2/N.components*N.byteLength;case 1022:return D*$*3/N.components*N.byteLength;case 1023:return D*$*4/N.components*N.byteLength;case 1033:return D*$*4/N.components*N.byteLength;case 33776:case 33777:return Math.floor((D+3)/4)*Math.floor(($+3)/4)*8;case 33778:case 33779:return Math.floor((D+3)/4)*Math.floor(($+3)/4)*16;case 35841:case 35843:return Math.max(D,16)*Math.max($,8)/4;case 35840:case 35842:return Math.max(D,8)*Math.max($,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((D+3)/4)*Math.floor(($+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((D+3)/4)*Math.floor(($+3)/4)*16;case 37808:return Math.floor((D+3)/4)*Math.floor(($+3)/4)*16;case 37809:return Math.floor((D+4)/5)*Math.floor(($+3)/4)*16;case 37810:return Math.floor((D+4)/5)*Math.floor(($+4)/5)*16;case 37811:return Math.floor((D+5)/6)*Math.floor(($+4)/5)*16;case 37812:return Math.floor((D+5)/6)*Math.floor(($+5)/6)*16;case 37813:return Math.floor((D+7)/8)*Math.floor(($+4)/5)*16;case 37814:return Math.floor((D+7)/8)*Math.floor(($+5)/6)*16;case 37815:return Math.floor((D+7)/8)*Math.floor(($+7)/8)*16;case 37816:return Math.floor((D+9)/10)*Math.floor(($+4)/5)*16;case 37817:return Math.floor((D+9)/10)*Math.floor(($+5)/6)*16;case 37818:return Math.floor((D+9)/10)*Math.floor(($+7)/8)*16;case 37819:return Math.floor((D+9)/10)*Math.floor(($+9)/10)*16;case 37820:return Math.floor((D+11)/12)*Math.floor(($+9)/10)*16;case 37821:return Math.floor((D+11)/12)*Math.floor(($+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(D/4)*Math.ceil($/4)*16;case 36283:case 36284:return Math.ceil(D/4)*Math.ceil($/4)*8;case 36285:case 36286:return Math.ceil(D/4)*Math.ceil($/4)*16}throw Error(`Unable to determine texture byte length for ${Y} format.`)}function z9(D){switch(D){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${D}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)S7("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function x8(){let D=null,$=!1,Y=null,X=null;function N(K,M){X=D.requestAnimationFrame(N),Y(K,M)}return{start:function(){if($===!0)return;if(Y===null)return;if(D===null)return;X=D.requestAnimationFrame(N),$=!0},stop:function(){if(D!==null)D.cancelAnimationFrame(X);$=!1},setAnimationLoop:function(K){Y=K},setContext:function(K){D=K}}}function S9(D){let $=new WeakMap;function Y(J,L){let{array:Q,usage:H}=J,Z=Q.byteLength,W=D.createBuffer();D.bindBuffer(L,W),D.bufferData(L,Q,H),J.onUploadCallback();let B;if(Q instanceof Float32Array)B=D.FLOAT;else if(typeof Float16Array<"u"&&Q instanceof Float16Array)B=D.HALF_FLOAT;else if(Q instanceof Uint16Array)if(J.isFloat16BufferAttribute)B=D.HALF_FLOAT;else B=D.UNSIGNED_SHORT;else if(Q instanceof Int16Array)B=D.SHORT;else if(Q instanceof Uint32Array)B=D.UNSIGNED_INT;else if(Q instanceof Int32Array)B=D.INT;else if(Q instanceof Int8Array)B=D.BYTE;else if(Q instanceof Uint8Array)B=D.UNSIGNED_BYTE;else if(Q instanceof Uint8ClampedArray)B=D.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+Q);return{buffer:W,type:B,bytesPerElement:Q.BYTES_PER_ELEMENT,version:J.version,size:Z}}function X(J,L,Q){let{array:H,updateRanges:Z}=L;if(D.bindBuffer(Q,J),Z.length===0)D.bufferSubData(Q,0,H);else{Z.sort((B,C)=>B.start-C.start);let W=0;for(let B=1;B<Z.length;B++){let C=Z[W],R=Z[B];if(R.start<=C.start+C.count+1)C.count=Math.max(C.count,R.start+R.count-C.start);else++W,Z[W]=R}Z.length=W+1;for(let B=0,C=Z.length;B<C;B++){let R=Z[B];D.bufferSubData(Q,R.start*H.BYTES_PER_ELEMENT,H,R.start,R.count)}L.clearUpdateRanges()}L.onUploadCallback()}function N(J){if(J.isInterleavedBufferAttribute)J=J.data;return $.get(J)}function K(J){if(J.isInterleavedBufferAttribute)J=J.data;let L=$.get(J);if(L)D.deleteBuffer(L.buffer),$.delete(J)}function M(J,L){if(J.isInterleavedBufferAttribute)J=J.data;if(J.isGLBufferAttribute){let H=$.get(J);if(!H||H.version<J.version)$.set(J,{buffer:J.buffer,type:J.type,bytesPerElement:J.elementSize,version:J.version});return}let Q=$.get(J);if(Q===void 0)$.set(J,Y(J,L));else if(Q.version<J.version){if(Q.size!==J.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");X(Q.buffer,J,L),Q.version=J.version}}return{get:N,remove:K,update:M}}var w9=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j9=`#ifdef USE_ALPHAHASH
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
#endif`,v9=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f9=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y9=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b9=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,h9=`#ifdef USE_AOMAP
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
#endif`,x9=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g9=`#ifdef USE_BATCHING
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
#endif`,u9=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,m9=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p9=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l9=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,d9=`#ifdef USE_IRIDESCENCE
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
#endif`,c9=`#ifdef USE_BUMPMAP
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
#endif`,n9=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,i9=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o9=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s9=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a9=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,r9=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,t9=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,e9=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,DM=`#define PI 3.141592653589793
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
} // validated`,$M=`vec3 transformedNormal = objectNormal;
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
#endif`,YM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,XM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,NM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,KM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,MM="gl_FragColor = linearToOutputTexel( gl_FragColor );",JM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,LM=`#ifdef USE_ENVMAP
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
#endif`,QM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,WM=`#ifdef USE_ENVMAP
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
#endif`,ZM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,GM=`#ifdef USE_ENVMAP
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
#endif`,EM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,HM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,UM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,CM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,BM=`#ifdef USE_GRADIENTMAP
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
}`,FM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,OM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,RM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_M=`#ifdef USE_ENVMAP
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
#endif`,PM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,AM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,VM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,IM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kM=`PhysicalMaterial material;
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
#endif`,TM=`uniform sampler2D dfgLUT;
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
}`,zM=`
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
#endif`,SM=`#if defined( RE_IndirectDiffuse )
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
#endif`,wM=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uM=`#if defined( USE_POINTS_UV )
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
#endif`,mM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dM=`#if defined( USE_MORPHCOLORS )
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
#endif`,cM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nM=`#ifdef USE_MORPHTARGETS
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
#endif`,iM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,aM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,eM=`#ifdef USE_NORMALMAP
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
#endif`,DJ=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$J=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,YJ=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,XJ=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,NJ=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,KJ=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,MJ=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,JJ=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,LJ=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,QJ=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,WJ=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ZJ=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,GJ=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,EJ=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,HJ=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,UJ=`float getShadowMask() {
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
}`,CJ=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,BJ=`#ifdef USE_SKINNING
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
#endif`,FJ=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,OJ=`#ifdef USE_SKINNING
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
#endif`,RJ=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qJ=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_J=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,PJ=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,AJ=`#ifdef USE_TRANSMISSION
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
#endif`,VJ=`#ifdef USE_TRANSMISSION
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
#endif`,IJ=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kJ=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TJ=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zJ=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,SJ=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wJ=`uniform sampler2D t2D;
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
}`,jJ=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vJ=`uniform float backgroundBlurriness;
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
}`,fJ=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yJ=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bJ=`#include <common>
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
}`,hJ=`#if DEPTH_PACKING == 3200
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
}`,xJ=`#define DISTANCE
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
}`,gJ=`#define DISTANCE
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
}`,uJ=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mJ=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pJ=`uniform float scale;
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
}`,lJ=`uniform vec3 diffuse;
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
}`,dJ=`#include <common>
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
}`,cJ=`uniform vec3 diffuse;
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
}`,nJ=`#define LAMBERT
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
}`,iJ=`#define LAMBERT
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
}`,oJ=`#define MATCAP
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
}`,sJ=`#define MATCAP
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
}`,aJ=`#define NORMAL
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
}`,rJ=`#define NORMAL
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
}`,tJ=`#define PHONG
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
}`,eJ=`#define PHONG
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
}`,DL=`#define STANDARD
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
}`,$L=`#define STANDARD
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
}`,YL=`#define TOON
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
}`,XL=`#define TOON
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
}`,NL=`uniform float size;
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
}`,KL=`uniform vec3 diffuse;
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
}`,ML=`#include <common>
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
}`,JL=`uniform vec3 color;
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
}`,LL=`uniform float rotation;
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
}`,QL=`uniform vec3 diffuse;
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
}`,l7={alphahash_fragment:w9,alphahash_pars_fragment:j9,alphamap_fragment:v9,alphamap_pars_fragment:f9,alphatest_fragment:y9,alphatest_pars_fragment:b9,aomap_fragment:h9,aomap_pars_fragment:x9,batching_pars_vertex:g9,batching_vertex:u9,begin_vertex:m9,beginnormal_vertex:p9,bsdfs:l9,iridescence_fragment:d9,bumpmap_pars_fragment:c9,clipping_planes_fragment:n9,clipping_planes_pars_fragment:i9,clipping_planes_pars_vertex:o9,clipping_planes_vertex:s9,color_fragment:a9,color_pars_fragment:r9,color_pars_vertex:t9,color_vertex:e9,common:DM,defaultnormal_vertex:$M,displacementmap_pars_vertex:YM,displacementmap_vertex:XM,emissivemap_fragment:NM,emissivemap_pars_fragment:KM,colorspace_fragment:MM,colorspace_pars_fragment:JM,envmap_fragment:LM,envmap_common_pars_fragment:QM,envmap_pars_fragment:WM,envmap_pars_vertex:ZM,envmap_physical_pars_fragment:_M,envmap_vertex:GM,fog_vertex:EM,fog_pars_vertex:HM,fog_fragment:UM,fog_pars_fragment:CM,gradientmap_pars_fragment:BM,lightmap_pars_fragment:FM,lights_lambert_fragment:OM,lights_lambert_pars_fragment:RM,lights_pars_begin:qM,lights_toon_fragment:PM,lights_toon_pars_fragment:AM,lights_phong_fragment:VM,lights_phong_pars_fragment:IM,lights_physical_fragment:kM,lights_physical_pars_fragment:TM,lights_fragment_begin:zM,lights_fragment_maps:SM,lights_fragment_end:wM,lightprobes_pars_fragment:jM,logdepthbuf_fragment:vM,logdepthbuf_pars_fragment:fM,logdepthbuf_pars_vertex:yM,logdepthbuf_vertex:bM,map_fragment:hM,map_pars_fragment:xM,map_particle_fragment:gM,map_particle_pars_fragment:uM,metalnessmap_fragment:mM,metalnessmap_pars_fragment:pM,morphinstance_vertex:lM,morphcolor_vertex:dM,morphnormal_vertex:cM,morphtarget_pars_vertex:nM,morphtarget_vertex:iM,normal_fragment_begin:oM,normal_fragment_maps:sM,normal_pars_fragment:aM,normal_pars_vertex:rM,normal_vertex:tM,normalmap_pars_fragment:eM,clearcoat_normal_fragment_begin:DJ,clearcoat_normal_fragment_maps:$J,clearcoat_pars_fragment:YJ,iridescence_pars_fragment:XJ,opaque_fragment:NJ,packing:KJ,premultiplied_alpha_fragment:MJ,project_vertex:JJ,dithering_fragment:LJ,dithering_pars_fragment:QJ,roughnessmap_fragment:WJ,roughnessmap_pars_fragment:ZJ,shadowmap_pars_fragment:GJ,shadowmap_pars_vertex:EJ,shadowmap_vertex:HJ,shadowmask_pars_fragment:UJ,skinbase_vertex:CJ,skinning_pars_vertex:BJ,skinning_vertex:FJ,skinnormal_vertex:OJ,specularmap_fragment:RJ,specularmap_pars_fragment:qJ,tonemapping_fragment:_J,tonemapping_pars_fragment:PJ,transmission_fragment:AJ,transmission_pars_fragment:VJ,uv_pars_fragment:IJ,uv_pars_vertex:kJ,uv_vertex:TJ,worldpos_vertex:zJ,background_vert:SJ,background_frag:wJ,backgroundCube_vert:jJ,backgroundCube_frag:vJ,cube_vert:fJ,cube_frag:yJ,depth_vert:bJ,depth_frag:hJ,distance_vert:xJ,distance_frag:gJ,equirect_vert:uJ,equirect_frag:mJ,linedashed_vert:pJ,linedashed_frag:lJ,meshbasic_vert:dJ,meshbasic_frag:cJ,meshlambert_vert:nJ,meshlambert_frag:iJ,meshmatcap_vert:oJ,meshmatcap_frag:sJ,meshnormal_vert:aJ,meshnormal_frag:rJ,meshphong_vert:tJ,meshphong_frag:eJ,meshphysical_vert:DL,meshphysical_frag:$L,meshtoon_vert:YL,meshtoon_frag:XL,points_vert:NL,points_frag:KL,shadow_vert:ML,shadow_frag:JL,sprite_vert:LL,sprite_frag:QL},Z7={common:{diffuse:{value:new A7(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new g7},alphaMap:{value:null},alphaMapTransform:{value:new g7},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new g7}},envmap:{envMap:{value:null},envMapRotation:{value:new g7},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new g7}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new g7}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new g7},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new g7},normalScale:{value:new x7(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new g7},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new g7}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new g7}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new g7}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new A7(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new A7(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new g7},alphaTest:{value:0},uvTransform:{value:new g7}},sprite:{diffuse:{value:new A7(16777215)},opacity:{value:1},center:{value:new x7(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new g7},alphaMap:{value:null},alphaMapTransform:{value:new g7},alphaTest:{value:0}}},j5={basic:{uniforms:i3([Z7.common,Z7.specularmap,Z7.envmap,Z7.aomap,Z7.lightmap,Z7.fog]),vertexShader:l7.meshbasic_vert,fragmentShader:l7.meshbasic_frag},lambert:{uniforms:i3([Z7.common,Z7.specularmap,Z7.envmap,Z7.aomap,Z7.lightmap,Z7.emissivemap,Z7.bumpmap,Z7.normalmap,Z7.displacementmap,Z7.fog,Z7.lights,{emissive:{value:new A7(0)},envMapIntensity:{value:1}}]),vertexShader:l7.meshlambert_vert,fragmentShader:l7.meshlambert_frag},phong:{uniforms:i3([Z7.common,Z7.specularmap,Z7.envmap,Z7.aomap,Z7.lightmap,Z7.emissivemap,Z7.bumpmap,Z7.normalmap,Z7.displacementmap,Z7.fog,Z7.lights,{emissive:{value:new A7(0)},specular:{value:new A7(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:l7.meshphong_vert,fragmentShader:l7.meshphong_frag},standard:{uniforms:i3([Z7.common,Z7.envmap,Z7.aomap,Z7.lightmap,Z7.emissivemap,Z7.bumpmap,Z7.normalmap,Z7.displacementmap,Z7.roughnessmap,Z7.metalnessmap,Z7.fog,Z7.lights,{emissive:{value:new A7(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:l7.meshphysical_vert,fragmentShader:l7.meshphysical_frag},toon:{uniforms:i3([Z7.common,Z7.aomap,Z7.lightmap,Z7.emissivemap,Z7.bumpmap,Z7.normalmap,Z7.displacementmap,Z7.gradientmap,Z7.fog,Z7.lights,{emissive:{value:new A7(0)}}]),vertexShader:l7.meshtoon_vert,fragmentShader:l7.meshtoon_frag},matcap:{uniforms:i3([Z7.common,Z7.bumpmap,Z7.normalmap,Z7.displacementmap,Z7.fog,{matcap:{value:null}}]),vertexShader:l7.meshmatcap_vert,fragmentShader:l7.meshmatcap_frag},points:{uniforms:i3([Z7.points,Z7.fog]),vertexShader:l7.points_vert,fragmentShader:l7.points_frag},dashed:{uniforms:i3([Z7.common,Z7.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:l7.linedashed_vert,fragmentShader:l7.linedashed_frag},depth:{uniforms:i3([Z7.common,Z7.displacementmap]),vertexShader:l7.depth_vert,fragmentShader:l7.depth_frag},normal:{uniforms:i3([Z7.common,Z7.bumpmap,Z7.normalmap,Z7.displacementmap,{opacity:{value:1}}]),vertexShader:l7.meshnormal_vert,fragmentShader:l7.meshnormal_frag},sprite:{uniforms:i3([Z7.sprite,Z7.fog]),vertexShader:l7.sprite_vert,fragmentShader:l7.sprite_frag},background:{uniforms:{uvTransform:{value:new g7},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:l7.background_vert,fragmentShader:l7.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new g7}},vertexShader:l7.backgroundCube_vert,fragmentShader:l7.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:l7.cube_vert,fragmentShader:l7.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:l7.equirect_vert,fragmentShader:l7.equirect_frag},distance:{uniforms:i3([Z7.common,Z7.displacementmap,{referencePosition:{value:new i},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:l7.distance_vert,fragmentShader:l7.distance_frag},shadow:{uniforms:i3([Z7.lights,Z7.fog,{color:{value:new A7(0)},opacity:{value:1}}]),vertexShader:l7.shadow_vert,fragmentShader:l7.shadow_frag}};j5.physical={uniforms:i3([j5.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new g7},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new g7},clearcoatNormalScale:{value:new x7(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new g7},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new g7},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new g7},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new g7},sheen:{value:0},sheenColor:{value:new A7(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new g7},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new g7},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new g7},transmissionSamplerSize:{value:new x7},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new g7},attenuationDistance:{value:0},attenuationColor:{value:new A7(0)},specularColor:{value:new A7(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new g7},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new g7},anisotropyVector:{value:new x7},anisotropyMap:{value:null},anisotropyMapTransform:{value:new g7}}]),vertexShader:l7.meshphysical_vert,fragmentShader:l7.meshphysical_frag};var R4={r:0,b:0,g:0},WL=new w7,g8=new g7;g8.set(-1,0,0,0,1,0,0,0,1);function ZL(D,$,Y,X,N,K){let M=new A7(0),J=N===!0?0:1,L,Q,H=null,Z=0,W=null;function B(O){let _=O.isScene===!0?O.background:null;if(_&&_.isTexture){let F=O.backgroundBlurriness>0;_=$.get(_,F)}return _}function C(O){let _=!1,F=B(O);if(F===null)U(M,J);else if(F&&F.isColor)U(F,1),_=!0;let I=D.xr.getEnvironmentBlendMode();if(I==="additive")Y.buffers.color.setClear(0,0,0,1,K);else if(I==="alpha-blend")Y.buffers.color.setClear(0,0,0,0,K);if(D.autoClear||_)Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),D.clear(D.autoClearColor,D.autoClearDepth,D.autoClearStencil)}function R(O,_){let F=B(_);if(F&&F.isCubeTexture){if(Q===void 0)Q=new t7(new P0(1,1,1),new U3({name:"BackgroundCubeMaterial",uniforms:x2(j5.backgroundCube.uniforms),vertexShader:j5.backgroundCube.vertexShader,fragmentShader:j5.backgroundCube.fragmentShader,side:c3,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Q.geometry.deleteAttribute("normal"),Q.geometry.deleteAttribute("uv"),Q.onBeforeRender=function(I,q,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(Q.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),X.update(Q);if(Q.material.uniforms.envMap.value=F,Q.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,Q.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,Q.material.uniforms.backgroundRotation.value.setFromMatrix4(WL.makeRotationFromEuler(_.backgroundRotation)).transpose(),F.isRenderTargetTexture===!1)Q.material.uniforms.backgroundRotation.value.premultiply(g8);if(Q.material.toneMapped=o7.getTransfer(F.colorSpace)!==Q3,H!==F||Z!==F.version||W!==D.toneMapping)Q.material.needsUpdate=!0,H=F,Z=F.version,W=D.toneMapping;Q.layers.enableAll(),O.unshift(Q,Q.geometry,Q.material,0,0,null)}else if(F&&F.isTexture){if(L===void 0)L=new t7(new h2(2,2),new U3({name:"BackgroundMaterial",uniforms:x2(j5.background.uniforms),vertexShader:j5.background.vertexShader,fragmentShader:j5.background.fragmentShader,side:F0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),L.geometry.deleteAttribute("normal"),Object.defineProperty(L.material,"map",{get:function(){return this.uniforms.t2D.value}}),X.update(L);if(L.material.uniforms.t2D.value=F,L.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,L.material.toneMapped=o7.getTransfer(F.colorSpace)!==Q3,F.matrixAutoUpdate===!0)F.updateMatrix();if(L.material.uniforms.uvTransform.value.copy(F.matrix),H!==F||Z!==F.version||W!==D.toneMapping)L.material.needsUpdate=!0,H=F,Z=F.version,W=D.toneMapping;L.layers.enableAll(),O.unshift(L,L.geometry,L.material,0,0,null)}}function U(O,_){O.getRGB(R4,VY(D)),Y.buffers.color.setClear(R4.r,R4.g,R4.b,_,K)}function E(){if(Q!==void 0)Q.geometry.dispose(),Q.material.dispose(),Q=void 0;if(L!==void 0)L.geometry.dispose(),L.material.dispose(),L=void 0}return{getClearColor:function(){return M},setClearColor:function(O,_=1){M.set(O),J=_,U(M,J)},getClearAlpha:function(){return J},setClearAlpha:function(O){J=O,U(M,J)},render:C,addToRenderList:R,dispose:E}}function GL(D,$){let Y=D.getParameter(D.MAX_VERTEX_ATTRIBS),X={},N=W(null),K=N,M=!1;function J(V,S,A,z,h){let v=!1,u=Z(V,z,A,S);if(K!==u)K=u,Q(K.object);if(v=B(V,z,A,h),v)C(V,z,A,h);if(h!==null)$.update(h,D.ELEMENT_ARRAY_BUFFER);if(v||M){if(M=!1,F(V,S,A,z),h!==null)D.bindBuffer(D.ELEMENT_ARRAY_BUFFER,$.get(h).buffer)}}function L(){return D.createVertexArray()}function Q(V){return D.bindVertexArray(V)}function H(V){return D.deleteVertexArray(V)}function Z(V,S,A,z){let h=z.wireframe===!0,v=X[S.id];if(v===void 0)v={},X[S.id]=v;let u=V.isInstancedMesh===!0?V.id:0,t=v[u];if(t===void 0)t={},v[u]=t;let d=t[A.id];if(d===void 0)d={},t[A.id]=d;let x=d[h];if(x===void 0)x=W(L()),d[h]=x;return x}function W(V){let S=[],A=[],z=[];for(let h=0;h<Y;h++)S[h]=0,A[h]=0,z[h]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:A,attributeDivisors:z,object:V,attributes:{},index:null}}function B(V,S,A,z){let h=K.attributes,v=S.attributes,u=0,t=A.getAttributes();for(let d in t)if(t[d].location>=0){let j=h[d],l=v[d];if(l===void 0){if(d==="instanceMatrix"&&V.instanceMatrix)l=V.instanceMatrix;if(d==="instanceColor"&&V.instanceColor)l=V.instanceColor}if(j===void 0)return!0;if(j.attribute!==l)return!0;if(l&&j.data!==l.data)return!0;u++}if(K.attributesNum!==u)return!0;if(K.index!==z)return!0;return!1}function C(V,S,A,z){let h={},v=S.attributes,u=0,t=A.getAttributes();for(let d in t)if(t[d].location>=0){let j=v[d];if(j===void 0){if(d==="instanceMatrix"&&V.instanceMatrix)j=V.instanceMatrix;if(d==="instanceColor"&&V.instanceColor)j=V.instanceColor}let l={};if(l.attribute=j,j&&j.data)l.data=j.data;h[d]=l,u++}K.attributes=h,K.attributesNum=u,K.index=z}function R(){let V=K.newAttributes;for(let S=0,A=V.length;S<A;S++)V[S]=0}function U(V){E(V,0)}function E(V,S){let{newAttributes:A,enabledAttributes:z,attributeDivisors:h}=K;if(A[V]=1,z[V]===0)D.enableVertexAttribArray(V),z[V]=1;if(h[V]!==S)D.vertexAttribDivisor(V,S),h[V]=S}function O(){let{newAttributes:V,enabledAttributes:S}=K;for(let A=0,z=S.length;A<z;A++)if(S[A]!==V[A])D.disableVertexAttribArray(A),S[A]=0}function _(V,S,A,z,h,v,u){if(u===!0)D.vertexAttribIPointer(V,S,A,h,v);else D.vertexAttribPointer(V,S,A,z,h,v)}function F(V,S,A,z){R();let h=z.attributes,v=A.getAttributes(),u=S.defaultAttributeValues;for(let t in v){let d=v[t];if(d.location>=0){let x=h[t];if(x===void 0){if(t==="instanceMatrix"&&V.instanceMatrix)x=V.instanceMatrix;if(t==="instanceColor"&&V.instanceColor)x=V.instanceColor}if(x!==void 0){let{normalized:j,itemSize:l}=x,c=$.get(x);if(c===void 0)continue;let{buffer:o,type:a,bytesPerElement:U6}=c,s=a===D.INT||a===D.UNSIGNED_INT||x.gpuType===w$;if(x.isInterleavedBufferAttribute){let e=x.data,p=e.isInterleavedBuffer===!0?e.stride:e.itemSize,b=x.offset;if(e.isInstancedInterleavedBuffer||e.isInstancedBufferAttribute){for(let G6=0;G6<d.locationSize;G6++)E(d.location+G6,e.meshPerAttribute);if(V.isInstancedMesh!==!0&&z._maxInstanceCount===void 0)z._maxInstanceCount=e.meshPerAttribute*e.count}else for(let G6=0;G6<d.locationSize;G6++)U(d.location+G6);D.bindBuffer(D.ARRAY_BUFFER,o);for(let G6=0;G6<d.locationSize;G6++)_(d.location+G6,l/d.locationSize,a,j,p*U6,(b+l/d.locationSize*G6)*U6,s)}else{if(x.isInstancedBufferAttribute){for(let e=0;e<d.locationSize;e++)E(d.location+e,x.meshPerAttribute);if(V.isInstancedMesh!==!0&&z._maxInstanceCount===void 0)z._maxInstanceCount=x.meshPerAttribute*x.count}else for(let e=0;e<d.locationSize;e++)U(d.location+e);D.bindBuffer(D.ARRAY_BUFFER,o);for(let e=0;e<d.locationSize;e++)_(d.location+e,l/d.locationSize,a,j,l*U6,l/d.locationSize*e*U6,s)}}else if(u!==void 0){let j=u[t];if(j!==void 0)switch(j.length){case 2:D.vertexAttrib2fv(d.location,j);break;case 3:D.vertexAttrib3fv(d.location,j);break;case 4:D.vertexAttrib4fv(d.location,j);break;default:D.vertexAttrib1fv(d.location,j)}}}}O()}function I(){k();for(let V in X){let S=X[V];for(let A in S){let z=S[A];for(let h in z){let v=z[h];for(let u in v)H(v[u].object),delete v[u];delete z[h]}}delete X[V]}}function q(V){if(X[V.id]===void 0)return;let S=X[V.id];for(let A in S){let z=S[A];for(let h in z){let v=z[h];for(let u in v)H(v[u].object),delete v[u];delete z[h]}}delete X[V.id]}function G(V){for(let S in X){let A=X[S];for(let z in A){let h=A[z];if(h[V.id]===void 0)continue;let v=h[V.id];for(let u in v)H(v[u].object),delete v[u];delete h[V.id]}}}function P(V){for(let S in X){let A=X[S],z=V.isInstancedMesh===!0?V.id:0,h=A[z];if(h===void 0)continue;for(let v in h){let u=h[v];for(let t in u)H(u[t].object),delete u[t];delete h[v]}if(delete A[z],Object.keys(A).length===0)delete X[S]}}function k(){if(T(),M=!0,K===N)return;K=N,Q(K.object)}function T(){N.geometry=null,N.program=null,N.wireframe=!1}return{setup:J,reset:k,resetDefaultState:T,dispose:I,releaseStatesOfGeometry:q,releaseStatesOfObject:P,releaseStatesOfProgram:G,initAttributes:R,enableAttribute:U,disableUnusedAttributes:O}}function EL(D,$,Y){let X;function N(L){X=L}function K(L,Q){D.drawArrays(X,L,Q),Y.update(Q,X,1)}function M(L,Q,H){if(H===0)return;D.drawArraysInstanced(X,L,Q,H),Y.update(Q,X,H)}function J(L,Q,H){if(H===0)return;$.get("WEBGL_multi_draw").multiDrawArraysWEBGL(X,L,0,Q,0,H);let W=0;for(let B=0;B<H;B++)W+=Q[B];Y.update(W,X,1)}this.setMode=N,this.render=K,this.renderInstances=M,this.renderMultiDraw=J}function HL(D,$,Y,X){let N;function K(){if(N!==void 0)return N;if($.has("EXT_texture_filter_anisotropic")===!0){let G=$.get("EXT_texture_filter_anisotropic");N=D.getParameter(G.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else N=0;return N}function M(G){if(G!==q3&&X.convert(G)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function J(G){let P=G===x3&&($.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float"));if(G!==B3&&G!==P5&&!P&&X.convert(G)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function L(G){if(G==="highp"){if(D.getShaderPrecisionFormat(D.VERTEX_SHADER,D.HIGH_FLOAT).precision>0&&D.getShaderPrecisionFormat(D.FRAGMENT_SHADER,D.HIGH_FLOAT).precision>0)return"highp";G="mediump"}if(G==="mediump"){if(D.getShaderPrecisionFormat(D.VERTEX_SHADER,D.MEDIUM_FLOAT).precision>0&&D.getShaderPrecisionFormat(D.FRAGMENT_SHADER,D.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let Q=Y.precision!==void 0?Y.precision:"highp",H=L(Q);if(H!==Q)S7("WebGLRenderer:",Q,"not supported, using",H,"instead."),Q=H;let Z=Y.reversedDepthBuffer===!0&&$.has("EXT_clip_control"),W=Y.logarithmicDepthBuffer===!0&&Z===!1;if(Y.reversedDepthBuffer===!0&&Z===!1)S7("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(Y.logarithmicDepthBuffer===!0&&Z===!0)S7("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let B=D.getParameter(D.MAX_TEXTURE_IMAGE_UNITS),C=D.getParameter(D.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=D.getParameter(D.MAX_TEXTURE_SIZE),U=D.getParameter(D.MAX_CUBE_MAP_TEXTURE_SIZE),E=D.getParameter(D.MAX_VERTEX_ATTRIBS),O=D.getParameter(D.MAX_VERTEX_UNIFORM_VECTORS),_=D.getParameter(D.MAX_VARYING_VECTORS),F=D.getParameter(D.MAX_FRAGMENT_UNIFORM_VECTORS),I=D.getParameter(D.MAX_SAMPLES),q=D.getParameter(D.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:K,getMaxPrecision:L,textureFormatReadable:M,textureTypeReadable:J,precision:Q,logarithmicDepthBuffer:W,reversedDepthBuffer:Z,maxTextures:B,maxVertexTextures:C,maxTextureSize:R,maxCubemapSize:U,maxAttributes:E,maxVertexUniforms:O,maxVaryings:_,maxFragmentUniforms:F,maxSamples:I,samples:q}}function UL(D){let $=this,Y=null,X=0,N=!1,K=!1,M=new T5,J=new g7,L={value:null,needsUpdate:!1};this.uniform=L,this.numPlanes=0,this.numIntersection=0,this.init=function(Z,W){let B=Z.length!==0||W||X!==0||N;return N=W,X=Z.length,B},this.beginShadows=function(){K=!0,H(null)},this.endShadows=function(){K=!1},this.setGlobalState=function(Z,W){Y=H(Z,W,0)},this.setState=function(Z,W,B){let{clippingPlanes:C,clipIntersection:R,clipShadows:U}=Z,E=D.get(Z);if(!N||C===null||C.length===0||K&&!U)if(K)H(null);else Q();else{let O=K?0:X,_=O*4,F=E.clippingState||null;L.value=F,F=H(C,W,_,B);for(let I=0;I!==_;++I)F[I]=Y[I];E.clippingState=F,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=O}};function Q(){if(L.value!==Y)L.value=Y,L.needsUpdate=X>0;$.numPlanes=X,$.numIntersection=0}function H(Z,W,B,C){let R=Z!==null?Z.length:0,U=null;if(R!==0){if(U=L.value,C!==!0||U===null){let E=B+R*4,O=W.matrixWorldInverse;if(J.getNormalMatrix(O),U===null||U.length<E)U=new Float32Array(E);for(let _=0,F=B;_!==R;++_,F+=4)M.copy(Z[_]).applyMatrix4(O,J),M.normal.toArray(U,F),U[F+3]=M.constant}L.value=U,L.needsUpdate=!0}return $.numPlanes=R,$.numIntersection=0,U}}class P4 extends F3{constructor(D=1,$={}){super(D,D,$);this.isWebGLCubeRenderTarget=!0;let Y={width:D,height:D,depth:1},X=[Y,Y,Y,Y,Y,Y];this.texture=new W4(X),this._setTextureOptions($),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(D,$){this.texture.type=$.type,this.texture.colorSpace=$.colorSpace,this.texture.generateMipmaps=$.generateMipmaps,this.texture.minFilter=$.minFilter,this.texture.magFilter=$.magFilter;let Y={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},X=new P0(5,5,5),N=new U3({name:"CubemapFromEquirect",uniforms:x2(Y.uniforms),vertexShader:Y.vertexShader,fragmentShader:Y.fragmentShader,side:c3,blending:q5});N.uniforms.tEquirect.value=$;let K=new t7(X,N),M=$.minFilter;if($.minFilter===n3)$.minFilter=Z3;return new ND(1,10,this).update(D,K),$.minFilter=M,K.geometry.dispose(),K.material.dispose(),this}clear(D,$=!0,Y=!0,X=!0){let N=D.getRenderTarget();for(let K=0;K<6;K++)D.setRenderTarget(this,K),D.clear($,Y,X);D.setRenderTarget(N)}}var B8=256,CL=3,BL=20,u8=256,m8=16,FL=3,OL=new i,RL=new A7;class _4{constructor(D){this._renderer=D,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ND(1,10,null),this._boxMesh=new t7(new P0(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(D,$=0,Y=0.1,X=100,N={}){let{size:K=256,position:M=OL}=N,J=this._renderer;this._setSize(K);let L=this._allocateTarget(),Q=this._getSourceTarget(!0);if($>0)Q.texture.mipmapsAutoUpdate=!1;let{autoClear:H,autoClearColor:Z,autoClearDepth:W,autoClearStencil:B}=J,C=D.background;if(J.autoClear=!0,J.autoClearColor=!0,J.autoClearDepth=!0,J.autoClearStencil=!0,C===null)D.background=J.getClearColor(RL);let R=new ND(Y,X,Q);if(R.position.copy(M),R.update(J,D),J.autoClear=H,J.autoClearColor=Z,J.autoClearDepth=W,J.autoClearStencil=B,D.background=C,$>0)Q.texture.mipmapsAutoUpdate=!0,this._blur(L,$);return this._applyPMREM(L),L}fromEquirectangular(D,$=null){return this._fromTexture(D,$)}fromCubemap(D,$=null){return this._fromTexture(D,$)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=R8(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=O8(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(D,$){return $>0?1-Math.sqrt(1-D/$):0}_setSize(D){this._cubeSize=Math.max(B8,J8(D))}_fromTexture(D,$){if(D.mapping===i0||D.mapping===O0)this._setSize(D.image.length===0?B8:D.image[0].width||D.image[0].image.width);else this._setSize(D.image.width/4);let Y=$||this._allocateTarget();return this._textureToCubemap(D),this._applyPMREM(Y),Y}_allocateTarget(){let D=this._cubeSize,$=F8(D,!1,!1),Y=Math.log2(D)-CL;for(let X=0;X<=Y;X++)$.texture.mipmaps.push({width:D>>X,height:D>>X});return $.texture.name="PMREM",$.texture.isPMREMTexture=!0,$}_getSourceTarget(D=!1){let $=this._cubeSize,Y=this._sourceTarget;if(Y===null||Y.width!==$||D&&Y.depthBuffer===!1){if(Y!==null)Y.dispose();this._sourceTarget=F8($,!0,D)}return this._sourceTarget}_compileMaterial(D){this._boxMesh.material=D,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(D,$,Y){let X=this._boxMesh,N=this._cubeCamera;X.material=Y,N.renderTarget=D,N.activeMipmapLevel=$;let K=D.width>>$;D.viewport.set(0,0,K,K),N.update(this._renderer,X),D.viewport.set(0,0,D.width,D.height)}_textureToCubemap(D){let $;if(D.mapping===i0||D.mapping===O0){if(this._cubemapMaterial===null)this._cubemapMaterial=R8();$=this._cubemapMaterial,$.uniforms.flipEnvMap.value=D.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=O8();$=this._equirectMaterial}$.uniforms.envMap.value=D,this._renderCube(this._getSourceTarget(),0,$)}_applyPMREM(D){if(this._ggxMaterial===null)this._ggxMaterial=qL(),this._integrationMaterial=_L();let $=this._cubeSize,Y=D.texture.mipmaps.length-1,X=this._ggxMaterial.uniforms;X.envMap.value=this._sourceTarget.texture;let N=this._integrationMaterial.uniforms;N.envMap.value=this._sourceTarget.texture,N.sourceLod.value=Math.log2($/m8);for(let K=0;K<=Y;K++){let M=_4.lodToRoughness(K,Y);if(K>Y-FL)N.roughness.value=M,this._renderCube(D,K,this._integrationMaterial);else{let J=M>0?Math.log2($)+0.5*Math.log2(6/(u8*Math.pow(M,4)))+0.5:0;X.roughness.value=M,X.lodBias.value=J,this._renderCube(D,K,this._ggxMaterial)}}}_blur(D,$){if(this._blurMaterial===null)this._blurMaterial=PL();let Y=this._blurMaterial,X=Y.uniforms,N=this._sourceTarget;X.sigma.value=Math.min($,Math.PI)/Math.SQRT2,X.envMap.value=N.texture,this._renderCube(D,0,Y),X.envMap.value=D.texture,this._renderCube(N,0,Y)}}function F8(D,$,Y){return new P4(D,{minFilter:n3,generateMipmaps:$,type:x3,colorSpace:HY,depthBuffer:Y})}function LD(D,$,Y){return new U3({name:D,uniforms:$,vertexShader:l7.cube_vert,fragmentShader:Y,side:c3,blending:q5,depthTest:!1,depthWrite:!1})}function qL(){return LD("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${u8}u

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
	`)}function _L(){return LD("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:m8}},`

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
	`)}function PL(){return LD("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${BL}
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
	`)}function O8(){return LD("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function R8(){return LD("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function AL(D){let $=new WeakMap,Y=new WeakMap,X=null;function N(W,B=!1){if(W===null||W===void 0)return null;if(B)return M(W);return K(W)}function K(W){if(W&&W.isTexture){let B=W.mapping;if(B===iD||B===oD)if($.has(W)){let C=$.get(W).texture;return J(C,W.mapping)}else{let C=W.image;if(C&&C.height>0){let R=new P4(C.height);return R.fromEquirectangularTexture(D,W),$.set(W,R),W.addEventListener("dispose",Q),J(R.texture,W.mapping)}else return null}}return W}function M(W){if(W&&W.isTexture&&W.isPMREMTexture!==!0){let B=W.mapping,C=B===iD||B===oD,R=B===i0||B===O0;if(C||R){let U=Y.get(W),E=U!==void 0?U.texture.pmremVersion:0;if(W.isRenderTargetTexture&&W.pmremVersion!==E){if(X===null)X=new _4(D);return U=C?X.fromEquirectangular(W,U):X.fromCubemap(W,U),U.texture.pmremVersion=W.pmremVersion,Y.set(W,U),U.texture}else if(U!==void 0)return U.texture;else{let O=W.image;if(C&&O&&O.height>0||R&&O&&L(O)){if(X===null)X=new _4(D);return U=C?X.fromEquirectangular(W):X.fromCubemap(W),U.texture.pmremVersion=W.pmremVersion,Y.set(W,U),W.addEventListener("dispose",H),U.texture}else return null}}}return W}function J(W,B){if(B===iD)W.mapping=i0;else if(B===oD)W.mapping=O0;return W}function L(W){let B=0,C=6;for(let R=0;R<C;R++)if(W[R]!==void 0)B++;return B===C}function Q(W){let B=W.target;B.removeEventListener("dispose",Q);let C=$.get(B);if(C!==void 0)$.delete(B),C.dispose()}function H(W){let B=W.target;B.removeEventListener("dispose",H);let C=Y.get(B);if(C!==void 0)Y.delete(B),C.dispose()}function Z(){if($=new WeakMap,Y=new WeakMap,X!==null)X.dispose(),X=null}return{get:N,dispose:Z}}function VL(D){let $={};function Y(X){if($[X]!==void 0)return $[X];let N=D.getExtension(X);return $[X]=N,N}return{has:function(X){return Y(X)!==null},init:function(){Y("EXT_color_buffer_float"),Y("WEBGL_clip_cull_distance"),Y("OES_texture_float_linear"),Y("EXT_color_buffer_half_float"),Y("WEBGL_multisampled_render_to_texture"),Y("WEBGL_render_shared_exponent")},get:function(X){let N=Y(X);if(N===null)m0("WebGLRenderer: "+X+" extension not supported.");return N}}}function IL(D,$,Y,X){let N={},K=new WeakMap,M=new FinalizationRegistry((C)=>delete N[C]);function J(C){L(C.target)}function L(C){if(C.index!==null)$.remove(C.index);for(let U in C.attributes)$.remove(C.attributes[U]);C.removeEventListener("dispose",J),delete N[C.id],M.unregister(C);let R=K.get(C);if(R)$.remove(R),K.delete(C);if(X.releaseStatesOfGeometry(C),C.isInstancedBufferGeometry===!0)delete C._maxInstanceCount;Y.memory.geometries--}function Q(C,R){if(N[R.id]!==void 0)return R;return R.addEventListener("dispose",J),N[R.id]=new WeakRef(R),M.register(R,R.id,R),Y.memory.geometries++,R}function H(C){let R=C.attributes;for(let U in R)$.update(R[U],D.ARRAY_BUFFER)}function Z(C){let R=C.index,U=C.attributes.position,E=0;if(U===void 0)return;let O=R!==null?R.array.length:U.array.length/3-1,F=new(U.count>=65535?K4:_0)(Math.ceil(O/3)*6,1),I=F.array;if(R!==null){let G=R.array;E=R.version;for(let P=0,k=0;P<O;P+=3){let T=G[P+0],V=G[P+1],S=G[P+2];I[k++]=T,I[k++]=V,I[k++]=V,I[k++]=S,I[k++]=S,I[k++]=T}}else{E=U.version;for(let G=0,P=0;G<O;G+=3){let k=G+0,T=G+1,V=G+2;I[P++]=k,I[P++]=T,I[P++]=T,I[P++]=V,I[P++]=V,I[P++]=k}}F.version=E;let q=K.get(C);if(q)$.remove(q);K.set(C,F)}function W(C){let R=K.get(C);if(R){let U=C.index;if(U!==null){if(R.version<U.version)Z(C)}}else Z(C);return K.get(C)}function B(){for(let C in N){let R=N[C].deref();if(R!==void 0)L(R)}}return{get:Q,update:H,getWireframeAttribute:W,dispose:B}}function kL(D,$,Y){let X;function N(Z){X=Z}let K,M;function J(Z){K=Z.type,M=Z.bytesPerElement}function L(Z,W){D.drawElements(X,W,K,Z*M),Y.update(W,X,1)}function Q(Z,W,B){if(B===0)return;D.drawElementsInstanced(X,W,K,Z*M,B),Y.update(W,X,B)}function H(Z,W,B){if(B===0)return;$.get("WEBGL_multi_draw").multiDrawElementsWEBGL(X,W,0,K,Z,0,B);let R=0;for(let U=0;U<B;U++)R+=W[U];Y.update(R,X,1)}this.setMode=N,this.setIndex=J,this.render=L,this.renderInstances=Q,this.renderMultiDraw=H}function TL(D){let $={geometries:0,textures:0},Y={frame:0,calls:0,triangles:0,points:0,lines:0};function X(K,M,J){switch(Y.calls++,M){case D.TRIANGLES:Y.triangles+=J*(K/3);break;case D.LINES:Y.lines+=J*(K/2);break;case D.LINE_STRIP:Y.lines+=J*(K-1);break;case D.LINE_LOOP:Y.lines+=J*K;break;case D.POINTS:Y.points+=J*K;break;default:f7("WebGLInfo: Unknown draw mode:",M);break}}function N(){Y.calls=0,Y.triangles=0,Y.points=0,Y.lines=0}return{memory:$,render:Y,programs:null,autoReset:!0,reset:N,update:X}}function zL(D,$,Y){let X=new WeakMap,N=new M3;function K(M,J,L){let Q=M.morphTargetInfluences,H=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Z=H!==void 0?H.length:0,W=X.get(J);if(W===void 0||W.count!==Z){let k=function(){G.dispose(),X.delete(J),J.removeEventListener("dispose",k)};if(W!==void 0)W.texture.dispose();let B=J.morphAttributes.position!==void 0,C=J.morphAttributes.normal!==void 0,R=J.morphAttributes.color!==void 0,U=J.morphAttributes.position||[],E=J.morphAttributes.normal||[],O=J.morphAttributes.color||[],_=0;if(B===!0)_=1;if(C===!0)_=2;if(R===!0)_=3;let F=J.attributes.position.count*_,I=1;if(F>$.maxTextureSize)I=Math.ceil(F/$.maxTextureSize),F=$.maxTextureSize;let q=new Float32Array(F*I*4*Z),G=new X4(q,F,I,Z);G.type=P5,G.needsUpdate=!0;let P=_*4;for(let T=0;T<Z;T++){let V=U[T],S=E[T],A=O[T],z=F*I*4*T;for(let h=0;h<V.count;h++){let v=h*P;if(B===!0)N.fromBufferAttribute(V,h),q[z+v+0]=N.x,q[z+v+1]=N.y,q[z+v+2]=N.z,q[z+v+3]=0;if(C===!0)N.fromBufferAttribute(S,h),q[z+v+4]=N.x,q[z+v+5]=N.y,q[z+v+6]=N.z,q[z+v+7]=0;if(R===!0)N.fromBufferAttribute(A,h),q[z+v+8]=N.x,q[z+v+9]=N.y,q[z+v+10]=N.z,q[z+v+11]=A.itemSize===4?N.w:1}}W={count:Z,texture:G,size:new x7(F,I)},X.set(J,W),J.addEventListener("dispose",k)}if(M.isInstancedMesh===!0&&M.morphTexture!==null)L.getUniforms().setValue(D,"morphTexture",M.morphTexture,Y);else{let B=0;for(let R=0;R<Q.length;R++)B+=Q[R];let C=J.morphTargetsRelative?1:1-B;L.getUniforms().setValue(D,"morphTargetBaseInfluence",C),L.getUniforms().setValue(D,"morphTargetInfluences",Q)}L.getUniforms().setValue(D,"morphTargetsTexture",W.texture,Y),L.getUniforms().setValue(D,"morphTargetsTextureSize",W.size)}return{update:K}}function SL(D,$,Y,X,N){let K=new WeakMap;function M(Q){let H=N.render.frame,Z=Q.geometry,W=$.get(Q,Z);if(K.get(W)!==H)$.update(W),K.set(W,H);if(Q.isInstancedMesh){if(Q.hasEventListener("dispose",L)===!1)Q.addEventListener("dispose",L);if(K.get(Q)!==H){if(Y.update(Q.instanceMatrix,D.ARRAY_BUFFER),Q.instanceColor!==null)Y.update(Q.instanceColor,D.ARRAY_BUFFER);K.set(Q,H)}}if(Q.isSkinnedMesh){let B=Q.skeleton;if(K.get(B)!==H)B.update(),K.set(B,H)}return W}function J(){K=new WeakMap}function L(Q){let H=Q.target;if(H.removeEventListener("dispose",L),X.releaseStatesOfObject(H),Y.remove(H.instanceMatrix),H.instanceColor!==null)Y.remove(H.instanceColor)}return{update:M,dispose:J}}var wL={[I$]:"LINEAR_TONE_MAPPING",[k$]:"REINHARD_TONE_MAPPING",[T$]:"CINEON_TONE_MAPPING",[c0]:"ACES_FILMIC_TONE_MAPPING",[n0]:"AGX_TONE_MAPPING",[S$]:"NEUTRAL_TONE_MAPPING",[z$]:"CUSTOM_TONE_MAPPING"};function jL(D,$,Y,X,N,K){let M=new F3($,Y,{type:D,depthBuffer:N,stencilBuffer:K,samples:X?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),J=null,L=null,Q=null,H=new K3;H.setAttribute("position",new c7([-1,3,0,-1,-1,0,3,-1,0],3)),H.setAttribute("uv",new c7([0,2,0,0,2,0],2));let Z=new IY({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),W=new t7(H,Z),B=new U2(-1,1,1,-1,0,1),C=null,R=null,U=!1,E,O=null,_=[],F=!1;this.setSize=function(I,q){if(M.setSize(I,q),J!==null)J.setSize(I,q);if(L!==null)L.setSize(I,q);for(let G=0;G<_.length;G++){let P=_[G];if(P.setSize)P.setSize(I,q)}},this.setEffects=function(I){_=I,F=_.length>0&&_[0].isRenderPass===!0;let{width:q,height:G}=M;if(_.length>0&&J===null)J=new F3(q,G,{type:x3,depthBuffer:!1,stencilBuffer:!1}),L=new F3(q,G,{type:x3,depthBuffer:!1,stencilBuffer:!1});let P=N===!0&&_.some((k)=>k.needsDepthTexture===!0);if(P!==(M.depthTexture!==null)){if(P===!0&&Q===null){if(Q=new H2(q,G),K===!0)Q.format=Z2,Q.type=w2}M.dispose(),M.depthTexture=P?Q:null,M.resolveDepthBuffer=P,M.storeMultisampledDepthBuffer=P}for(let k=0;k<_.length;k++){let T=_[k];if(T.setSize)T.setSize(q,G);if(P&&T.needsDepthTexture===!0&&T.setDepthTexture)T.setDepthTexture(Q)}},this.begin=function(I,q){if(U)return!1;if(I.toneMapping===z5&&_.length===0)return!1;if(O=q,q!==null){let{width:G,height:P}=q;if(M.width!==G||M.height!==P)this.setSize(G,P)}if(F===!1)I.setRenderTarget(M);return E=I.toneMapping,I.toneMapping=z5,!0},this.hasRenderPass=function(){return F},this.end=function(I,q){I.toneMapping=E,U=!0;let G=M,P=J;for(let k=0;k<_.length;k++){let T=_[k];if(T.enabled===!1)continue;if(T.render(I,P,G,q),T.needsSwap!==!1)G=P,P=P===J?L:J}if(C!==I.outputColorSpace||R!==I.toneMapping){if(C=I.outputColorSpace,R=I.toneMapping,Z.defines={},o7.getTransfer(C)===Q3)Z.defines.SRGB_TRANSFER="";let k=wL[R];if(k)Z.defines[k]="";Z.needsUpdate=!0}Z.uniforms.tDiffuse.value=G.texture,I.setRenderTarget(O),I.render(W,B),O=null,U=!1},this.isCompositing=function(){return U},this.dispose=function(){if(M.dispose(),J!==null)J.dispose();if(L!==null)L.dispose();H.dispose(),Z.dispose()}}var p8=new h3,l8=new H2(1,1),d8=new Z4(1),c8=new X4,n8=new PY,i8=new W4,q8=[],_8=[],P8=new Float32Array(16),A8=new Float32Array(9),V8=new Float32Array(4);function A0(D,$,Y){let X=D[0];if(X<=0||X>0)return D;let N=$*Y,K=q8[N];if(K===void 0)K=new Float32Array(N),q8[N]=K;if($!==0){X.toArray(K,0);for(let M=1,J=0;M!==$;++M)J+=Y,D[M].toArray(K,J)}return K}function I3(D,$){if(D.length!==$.length)return!1;for(let Y=0,X=D.length;Y<X;Y++)if(D[Y]!==$[Y])return!1;return!0}function k3(D,$){for(let Y=0,X=$.length;Y<X;Y++)D[Y]=$[Y]}function A4(D,$){let Y=_8[$];if(Y===void 0)Y=new Int32Array($),_8[$]=Y;for(let X=0;X!==$;++X)Y[X]=D.allocateTextureUnit();return Y}function vL(D,$){let Y=this.cache;if(Y[0]===$)return;D.uniform1f(this.addr,$),Y[0]=$}function fL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y)D.uniform2f(this.addr,$.x,$.y),Y[0]=$.x,Y[1]=$.y}else{if(I3(Y,$))return;D.uniform2fv(this.addr,$),k3(Y,$)}}function yL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y||Y[2]!==$.z)D.uniform3f(this.addr,$.x,$.y,$.z),Y[0]=$.x,Y[1]=$.y,Y[2]=$.z}else if($.r!==void 0){if(Y[0]!==$.r||Y[1]!==$.g||Y[2]!==$.b)D.uniform3f(this.addr,$.r,$.g,$.b),Y[0]=$.r,Y[1]=$.g,Y[2]=$.b}else{if(I3(Y,$))return;D.uniform3fv(this.addr,$),k3(Y,$)}}function bL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y||Y[2]!==$.z||Y[3]!==$.w)D.uniform4f(this.addr,$.x,$.y,$.z,$.w),Y[0]=$.x,Y[1]=$.y,Y[2]=$.z,Y[3]=$.w}else{if(I3(Y,$))return;D.uniform4fv(this.addr,$),k3(Y,$)}}function hL(D,$){let Y=this.cache,X=$.elements;if(X===void 0){if(I3(Y,$))return;D.uniformMatrix2fv(this.addr,!1,$),k3(Y,$)}else{if(I3(Y,X))return;V8.set(X),D.uniformMatrix2fv(this.addr,!1,V8),k3(Y,X)}}function xL(D,$){let Y=this.cache,X=$.elements;if(X===void 0){if(I3(Y,$))return;D.uniformMatrix3fv(this.addr,!1,$),k3(Y,$)}else{if(I3(Y,X))return;A8.set(X),D.uniformMatrix3fv(this.addr,!1,A8),k3(Y,X)}}function gL(D,$){let Y=this.cache,X=$.elements;if(X===void 0){if(I3(Y,$))return;D.uniformMatrix4fv(this.addr,!1,$),k3(Y,$)}else{if(I3(Y,X))return;P8.set(X),D.uniformMatrix4fv(this.addr,!1,P8),k3(Y,X)}}function uL(D,$){let Y=this.cache;if(Y[0]===$)return;D.uniform1i(this.addr,$),Y[0]=$}function mL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y)D.uniform2i(this.addr,$.x,$.y),Y[0]=$.x,Y[1]=$.y}else{if(I3(Y,$))return;D.uniform2iv(this.addr,$),k3(Y,$)}}function pL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y||Y[2]!==$.z)D.uniform3i(this.addr,$.x,$.y,$.z),Y[0]=$.x,Y[1]=$.y,Y[2]=$.z}else{if(I3(Y,$))return;D.uniform3iv(this.addr,$),k3(Y,$)}}function lL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y||Y[2]!==$.z||Y[3]!==$.w)D.uniform4i(this.addr,$.x,$.y,$.z,$.w),Y[0]=$.x,Y[1]=$.y,Y[2]=$.z,Y[3]=$.w}else{if(I3(Y,$))return;D.uniform4iv(this.addr,$),k3(Y,$)}}function dL(D,$){let Y=this.cache;if(Y[0]===$)return;D.uniform1ui(this.addr,$),Y[0]=$}function cL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y)D.uniform2ui(this.addr,$.x,$.y),Y[0]=$.x,Y[1]=$.y}else{if(I3(Y,$))return;D.uniform2uiv(this.addr,$),k3(Y,$)}}function nL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y||Y[2]!==$.z)D.uniform3ui(this.addr,$.x,$.y,$.z),Y[0]=$.x,Y[1]=$.y,Y[2]=$.z}else{if(I3(Y,$))return;D.uniform3uiv(this.addr,$),k3(Y,$)}}function iL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y||Y[2]!==$.z||Y[3]!==$.w)D.uniform4ui(this.addr,$.x,$.y,$.z,$.w),Y[0]=$.x,Y[1]=$.y,Y[2]=$.z,Y[3]=$.w}else{if(I3(Y,$))return;D.uniform4uiv(this.addr,$),k3(Y,$)}}function V4(D){if(D.version===0)D.compareFunction=FY,D.needsUpdate=!0;return D}function oL(D,$,Y){let X=this.cache,N=Y.allocateTextureUnit();if(X[0]!==N)D.uniform1i(this.addr,N),X[0]=N;let K;if(this.type===D.SAMPLER_2D_SHADOW)K=V4(l8);else K=p8;Y.setTexture2D($||K,N)}function sL(D,$,Y){let X=this.cache,N=Y.allocateTextureUnit();if(X[0]!==N)D.uniform1i(this.addr,N),X[0]=N;Y.setTexture3D($||n8,N)}function aL(D,$,Y){let X=this.cache,N=Y.allocateTextureUnit();if(X[0]!==N)D.uniform1i(this.addr,N),X[0]=N;let K;if(this.type===D.SAMPLER_CUBE_SHADOW)K=V4(d8);else K=i8;Y.setTextureCube($||K,N)}function rL(D,$,Y){let X=this.cache,N=Y.allocateTextureUnit();if(X[0]!==N)D.uniform1i(this.addr,N),X[0]=N;Y.setTexture2DArray($||c8,N)}function tL(D){switch(D){case 5126:return vL;case 35664:return fL;case 35665:return yL;case 35666:return bL;case 35674:return hL;case 35675:return xL;case 35676:return gL;case 5124:case 35670:return uL;case 35667:case 35671:return mL;case 35668:case 35672:return pL;case 35669:case 35673:return lL;case 5125:return dL;case 36294:return cL;case 36295:return nL;case 36296:return iL;case 35678:case 36198:case 36298:case 36306:case 35682:return oL;case 35679:case 36299:case 36307:return sL;case 35680:case 36300:case 36308:case 36293:return aL;case 36289:case 36303:case 36311:case 36292:return rL}}function eL(D,$){D.uniform1fv(this.addr,$)}function DQ(D,$){let Y=A0($,this.size,2);D.uniform2fv(this.addr,Y)}function $Q(D,$){let Y=A0($,this.size,3);D.uniform3fv(this.addr,Y)}function YQ(D,$){let Y=A0($,this.size,4);D.uniform4fv(this.addr,Y)}function XQ(D,$){let Y=A0($,this.size,4);D.uniformMatrix2fv(this.addr,!1,Y)}function NQ(D,$){let Y=A0($,this.size,9);D.uniformMatrix3fv(this.addr,!1,Y)}function KQ(D,$){let Y=A0($,this.size,16);D.uniformMatrix4fv(this.addr,!1,Y)}function MQ(D,$){D.uniform1iv(this.addr,$)}function JQ(D,$){D.uniform2iv(this.addr,$)}function LQ(D,$){D.uniform3iv(this.addr,$)}function QQ(D,$){D.uniform4iv(this.addr,$)}function WQ(D,$){D.uniform1uiv(this.addr,$)}function ZQ(D,$){D.uniform2uiv(this.addr,$)}function GQ(D,$){D.uniform3uiv(this.addr,$)}function EQ(D,$){D.uniform4uiv(this.addr,$)}function HQ(D,$,Y){let X=this.cache,N=$.length,K=A4(Y,N);if(!I3(X,K))D.uniform1iv(this.addr,K),k3(X,K);let M;if(this.type===D.SAMPLER_2D_SHADOW)M=V4(l8);else M=p8;for(let J=0;J!==N;++J)Y.setTexture2D($[J]||M,K[J])}function UQ(D,$,Y){let X=this.cache,N=$.length,K=A4(Y,N);if(!I3(X,K))D.uniform1iv(this.addr,K),k3(X,K);for(let M=0;M!==N;++M)Y.setTexture3D($[M]||n8,K[M])}function CQ(D,$,Y){let X=this.cache,N=$.length,K=A4(Y,N);if(!I3(X,K))D.uniform1iv(this.addr,K),k3(X,K);let M;if(this.type===D.SAMPLER_CUBE_SHADOW)M=V4(d8);else M=i8;for(let J=0;J!==N;++J)Y.setTextureCube($[J]||M,K[J])}function BQ(D,$,Y){let X=this.cache,N=$.length,K=A4(Y,N);if(!I3(X,K))D.uniform1iv(this.addr,K),k3(X,K);for(let M=0;M!==N;++M)Y.setTexture2DArray($[M]||c8,K[M])}function FQ(D){switch(D){case 5126:return eL;case 35664:return DQ;case 35665:return $Q;case 35666:return YQ;case 35674:return XQ;case 35675:return NQ;case 35676:return KQ;case 5124:case 35670:return MQ;case 35667:case 35671:return JQ;case 35668:case 35672:return LQ;case 35669:case 35673:return QQ;case 5125:return WQ;case 36294:return ZQ;case 36295:return GQ;case 36296:return EQ;case 35678:case 36198:case 36298:case 36306:case 35682:return HQ;case 35679:case 36299:case 36307:return UQ;case 35680:case 36300:case 36308:case 36293:return CQ;case 36289:case 36303:case 36311:case 36292:return BQ}}class o8{constructor(D,$,Y){this.id=D,this.addr=Y,this.cache=[],this.type=$.type,this.setValue=tL($.type)}}class s8{constructor(D,$,Y){this.id=D,this.addr=Y,this.cache=[],this.type=$.type,this.size=$.size,this.setValue=FQ($.type)}}class a8{constructor(D){this.id=D,this.seq=[],this.map={}}setValue(D,$,Y){let X=this.seq;for(let N=0,K=X.length;N!==K;++N){let M=X[N];M.setValue(D,$[M.id],Y)}}}var dY=/(\w+)(\])?(\[|\.)?/g;function I8(D,$){D.seq.push($),D.map[$.id]=$}function OQ(D,$,Y){let X=D.name,N=X.length;dY.lastIndex=0;while(!0){let K=dY.exec(X),M=dY.lastIndex,J=K[1],L=K[2]==="]",Q=K[3];if(L)J=J|0;if(Q===void 0||Q==="["&&M+2===N){I8(Y,Q===void 0?new o8(J,D,$):new s8(J,D,$));break}else{let Z=Y.map[J];if(Z===void 0)Z=new a8(J),I8(Y,Z);Y=Z}}}class JD{constructor(D,$){this.seq=[],this.map={};let Y=D.getProgramParameter($,D.ACTIVE_UNIFORMS);for(let K=0;K<Y;++K){let M=D.getActiveUniform($,K),J=D.getUniformLocation($,M.name);OQ(M,J,this)}let X=[],N=[];for(let K of this.seq)if(K.type===D.SAMPLER_2D_SHADOW||K.type===D.SAMPLER_CUBE_SHADOW||K.type===D.SAMPLER_2D_ARRAY_SHADOW)X.push(K);else N.push(K);if(X.length>0)this.seq=X.concat(N)}setValue(D,$,Y,X){let N=this.map[$];if(N!==void 0)N.setValue(D,Y,X)}setOptional(D,$,Y){let X=$[Y];if(X!==void 0)this.setValue(D,Y,X)}static upload(D,$,Y,X){for(let N=0,K=$.length;N!==K;++N){let M=$[N],J=Y[M.id];if(J.needsUpdate!==!1)M.setValue(D,J.value,X)}}static seqWithValue(D,$){let Y=[];for(let X=0,N=D.length;X!==N;++X){let K=D[X];if(K.id in $)Y.push(K)}return Y}}function k8(D,$,Y){let X=D.createShader($);return D.shaderSource(X,Y),D.compileShader(X),X}var RQ=37297,qQ=0;function _Q(D,$){let Y=D.split(`
`),X=[],N=Math.max($-6,0),K=Math.min($+6,Y.length);for(let M=N;M<K;M++){let J=M+1;X.push(`${J===$?">":" "} ${J}: ${Y[M]}`)}return X.join(`
`)}var T8=new g7;function PQ(D){o7._getMatrix(T8,o7.workingColorSpace,D);let $=`mat3( ${T8.elements.map((Y)=>Y.toFixed(4))} )`;switch(o7.getTransfer(D)){case UY:return[$,"LinearTransferOETF"];case Q3:return[$,"sRGBTransferOETF"];default:return S7("WebGLProgram: Unsupported color space: ",D),[$,"LinearTransferOETF"]}}function z8(D,$,Y){let X=D.getShaderParameter($,D.COMPILE_STATUS),K=(D.getShaderInfoLog($)||"").trim();if(X&&K==="")return"";let M=/ERROR: 0:(\d+)/.exec(K);if(M){let J=parseInt(M[1]);return Y.toUpperCase()+`

`+K+`

`+_Q(D.getShaderSource($),J)}else return K}function AQ(D,$){let Y=PQ($);return[`vec4 ${D}( vec4 value ) {`,`	return ${Y[1]}( vec4( ${Y[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var VQ={[I$]:"Linear",[k$]:"Reinhard",[T$]:"Cineon",[c0]:"ACESFilmic",[n0]:"AgX",[S$]:"Neutral",[z$]:"Custom"};function IQ(D,$){let Y=VQ[$];if(Y===void 0)return S7("WebGLProgram: Unsupported toneMapping:",$),"vec3 "+D+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+D+"( vec3 color ) { return "+Y+"ToneMapping( color ); }"}var q4=new i;function kQ(){o7.getLuminanceCoefficients(q4);let D=q4.x.toFixed(4),$=q4.y.toFixed(4),Y=q4.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${D}, ${$}, ${Y} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function TQ(D){return[D.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",D.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(MD).join(`
`)}function zQ(D){let $=[];for(let Y in D){let X=D[Y];if(X===!1)continue;$.push("#define "+Y+" "+X)}return $.join(`
`)}function SQ(D,$){let Y={},X=D.getProgramParameter($,D.ACTIVE_ATTRIBUTES);for(let N=0;N<X;N++){let K=D.getActiveAttrib($,N),M=K.name,J=1;if(K.type===D.FLOAT_MAT2)J=2;if(K.type===D.FLOAT_MAT3)J=3;if(K.type===D.FLOAT_MAT4)J=4;Y[M]={type:K.type,location:D.getAttribLocation($,M),locationSize:J}}return Y}function MD(D){return D!==""}function S8(D,$){let Y=$.numSpotLightShadows+$.numSpotLightMaps-$.numSpotLightShadowsWithMaps;return D.replace(/NUM_SUN_LIGHTS/g,$.numSunLights).replace(/NUM_DIR_LIGHTS/g,$.numDirLights).replace(/NUM_SPOT_LIGHTS/g,$.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,$.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Y).replace(/NUM_RECT_AREA_LIGHTS/g,$.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,$.numPointLights).replace(/NUM_HEMI_LIGHTS/g,$.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,$.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,$.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,$.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,$.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,$.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,$.numLightProbeGrids)}function w8(D,$){return D.replace(/NUM_CLIPPING_PLANES/g,$.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,$.numClippingPlanes-$.numClipIntersection)}var wQ=/^[ \t]*#include +<([\w\d./]+)>/gm;function nY(D){return D.replace(wQ,jQ)}function jQ(D,$){let Y=l7[$];if(Y===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+$+">");return nY(Y)}var vQ=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function j8(D){return D.replace(vQ,fQ)}function fQ(D,$,Y,X){let N="";for(let K=parseInt($);K<parseInt(Y);K++)N+=X.replace(/\[\s*i\s*\]/g,"[ "+K+" ]").replace(/UNROLLED_LOOP_INDEX/g,K);return N}function v8(D){let $=`precision ${D.precision} float;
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
#define LOW_PRECISION`;return $}var yQ={[S2]:"SHADOWMAP_TYPE_PCF",[B0]:"SHADOWMAP_TYPE_VSM"};function bQ(D){return yQ[D.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hQ={[O0]:"ENVMAP_MODE_REFRACTION"};function xQ(D){if(D.envMap===!1)return"ENVMAP_MODE_REFLECTION";return hQ[D.envMapMode]||"ENVMAP_MODE_REFLECTION"}var gQ={[gN]:"ENVMAP_BLENDING_MULTIPLY",[uN]:"ENVMAP_BLENDING_MIX",[mN]:"ENVMAP_BLENDING_ADD"};function uQ(D){if(D.envMap===!1)return"ENVMAP_BLENDING_NONE";return gQ[D.combine]||"ENVMAP_BLENDING_NONE"}function mQ(D,$,Y,X){let N=D.getContext(),K=Y.defines,M=Y.vertexShader,J=Y.fragmentShader,L=bQ(Y),Q=Y.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",H=xQ(Y),Z=uQ(Y),W=TQ(Y),B=zQ(K),C=N.createProgram(),R,U,E=Y.glslVersion?"#version "+Y.glslVersion+`
`:"";if(Y.isRawShaderMaterial){if(R=["#define SHADER_TYPE "+Y.shaderType,"#define SHADER_NAME "+Y.shaderName,B].filter(MD).join(`
`),R.length>0)R+=`
`;if(U=["#define SHADER_TYPE "+Y.shaderType,"#define SHADER_NAME "+Y.shaderName,B].filter(MD).join(`
`),U.length>0)U+=`
`}else R=[v8(Y),"#define SHADER_TYPE "+Y.shaderType,"#define SHADER_NAME "+Y.shaderName,B,Y.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Y.batching?"#define USE_BATCHING":"",Y.batchingColor?"#define USE_BATCHING_COLOR":"",Y.instancing?"#define USE_INSTANCING":"",Y.instancingColor?"#define USE_INSTANCING_COLOR":"",Y.instancingMorph?"#define USE_INSTANCING_MORPH":"",Y.useFog&&Y.fog?"#define USE_FOG":"",Y.useFog&&Y.fogExp2?"#define FOG_EXP2":"",Y.map?"#define USE_MAP":"",Y.envMap?"#define USE_ENVMAP":"",Y.envMap?"#define "+H:"",Y.lightMap?"#define USE_LIGHTMAP":"",Y.aoMap?"#define USE_AOMAP":"",Y.bumpMap?"#define USE_BUMPMAP":"",Y.normalMap?"#define USE_NORMALMAP":"",Y.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Y.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Y.displacementMap?"#define USE_DISPLACEMENTMAP":"",Y.emissiveMap?"#define USE_EMISSIVEMAP":"",Y.anisotropy?"#define USE_ANISOTROPY":"",Y.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Y.clearcoatMap?"#define USE_CLEARCOATMAP":"",Y.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Y.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Y.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",Y.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Y.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Y.specularMap?"#define USE_SPECULARMAP":"",Y.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Y.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Y.roughnessMap?"#define USE_ROUGHNESSMAP":"",Y.metalnessMap?"#define USE_METALNESSMAP":"",Y.alphaMap?"#define USE_ALPHAMAP":"",Y.alphaHash?"#define USE_ALPHAHASH":"",Y.transmission?"#define USE_TRANSMISSION":"",Y.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Y.thicknessMap?"#define USE_THICKNESSMAP":"",Y.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Y.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Y.mapUv?"#define MAP_UV "+Y.mapUv:"",Y.alphaMapUv?"#define ALPHAMAP_UV "+Y.alphaMapUv:"",Y.lightMapUv?"#define LIGHTMAP_UV "+Y.lightMapUv:"",Y.aoMapUv?"#define AOMAP_UV "+Y.aoMapUv:"",Y.emissiveMapUv?"#define EMISSIVEMAP_UV "+Y.emissiveMapUv:"",Y.bumpMapUv?"#define BUMPMAP_UV "+Y.bumpMapUv:"",Y.normalMapUv?"#define NORMALMAP_UV "+Y.normalMapUv:"",Y.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Y.displacementMapUv:"",Y.metalnessMapUv?"#define METALNESSMAP_UV "+Y.metalnessMapUv:"",Y.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Y.roughnessMapUv:"",Y.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Y.anisotropyMapUv:"",Y.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Y.clearcoatMapUv:"",Y.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Y.clearcoatNormalMapUv:"",Y.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Y.clearcoatRoughnessMapUv:"",Y.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+Y.diffuseRoughnessMapUv:"",Y.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Y.iridescenceMapUv:"",Y.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Y.iridescenceThicknessMapUv:"",Y.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Y.sheenColorMapUv:"",Y.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Y.sheenRoughnessMapUv:"",Y.specularMapUv?"#define SPECULARMAP_UV "+Y.specularMapUv:"",Y.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Y.specularColorMapUv:"",Y.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Y.specularIntensityMapUv:"",Y.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Y.transmissionMapUv:"",Y.thicknessMapUv?"#define THICKNESSMAP_UV "+Y.thicknessMapUv:"",Y.vertexTangents&&Y.flatShading===!1?"#define USE_TANGENT":"",Y.vertexNormals?"#define HAS_NORMAL":"",Y.vertexColors?"#define USE_COLOR":"",Y.vertexAlphas?"#define USE_COLOR_ALPHA":"",Y.vertexUv1s?"#define USE_UV1":"",Y.vertexUv2s?"#define USE_UV2":"",Y.vertexUv3s?"#define USE_UV3":"",Y.pointsUvs?"#define USE_POINTS_UV":"",Y.flatShading?"#define FLAT_SHADED":"",Y.skinning?"#define USE_SKINNING":"",Y.morphTargets?"#define USE_MORPHTARGETS":"",Y.morphNormals&&Y.flatShading===!1?"#define USE_MORPHNORMALS":"",Y.morphColors?"#define USE_MORPHCOLORS":"",Y.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Y.morphTextureStride:"",Y.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Y.morphTargetsCount:"",Y.doubleSided?"#define DOUBLE_SIDED":"",Y.flipSided?"#define FLIP_SIDED":"",Y.shadowMapEnabled?"#define USE_SHADOWMAP":"",Y.shadowMapEnabled?"#define "+L:"",Y.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Y.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Y.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Y.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(MD).join(`
`),U=[v8(Y),"#define SHADER_TYPE "+Y.shaderType,"#define SHADER_NAME "+Y.shaderName,B,Y.useFog&&Y.fog?"#define USE_FOG":"",Y.useFog&&Y.fogExp2?"#define FOG_EXP2":"",Y.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Y.map?"#define USE_MAP":"",Y.matcap?"#define USE_MATCAP":"",Y.envMap?"#define USE_ENVMAP":"",Y.envMap?"#define "+Q:"",Y.envMap?"#define "+H:"",Y.envMap?"#define "+Z:"",Y.envMapPMREM?"#define ENVMAP_MAX_LOD "+Y.envMapMaxLod+".0":"",Y.envMapPMREM?"#define ENVMAP_SIZE "+Y.envMapSize+".0":"",Y.lightMap?"#define USE_LIGHTMAP":"",Y.aoMap?"#define USE_AOMAP":"",Y.bumpMap?"#define USE_BUMPMAP":"",Y.normalMap?"#define USE_NORMALMAP":"",Y.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Y.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Y.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",Y.emissiveMap?"#define USE_EMISSIVEMAP":"",Y.anisotropy?"#define USE_ANISOTROPY":"",Y.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Y.clearcoat?"#define USE_CLEARCOAT":"",Y.clearcoatMap?"#define USE_CLEARCOATMAP":"",Y.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Y.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Y.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",Y.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",Y.dispersion?"#define USE_DISPERSION":"",Y.retroreflection?"#define USE_RETROREFLECTION":"",Y.iridescence?"#define USE_IRIDESCENCE":"",Y.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Y.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Y.specularMap?"#define USE_SPECULARMAP":"",Y.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Y.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Y.roughnessMap?"#define USE_ROUGHNESSMAP":"",Y.metalnessMap?"#define USE_METALNESSMAP":"",Y.alphaMap?"#define USE_ALPHAMAP":"",Y.alphaTest?"#define USE_ALPHATEST":"",Y.alphaHash?"#define USE_ALPHAHASH":"",Y.sheen?"#define USE_SHEEN":"",Y.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Y.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Y.transmission?"#define USE_TRANSMISSION":"",Y.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Y.thicknessMap?"#define USE_THICKNESSMAP":"",Y.vertexTangents&&Y.flatShading===!1?"#define USE_TANGENT":"",Y.vertexColors||Y.instancingColor?"#define USE_COLOR":"",Y.vertexAlphas||Y.batchingColor?"#define USE_COLOR_ALPHA":"",Y.vertexUv1s?"#define USE_UV1":"",Y.vertexUv2s?"#define USE_UV2":"",Y.vertexUv3s?"#define USE_UV3":"",Y.pointsUvs?"#define USE_POINTS_UV":"",Y.gradientMap?"#define USE_GRADIENTMAP":"",Y.flatShading?"#define FLAT_SHADED":"",Y.doubleSided?"#define DOUBLE_SIDED":"",Y.flipSided?"#define FLIP_SIDED":"",Y.shadowMapEnabled?"#define USE_SHADOWMAP":"",Y.shadowMapEnabled?"#define "+L:"",Y.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Y.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Y.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Y.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Y.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Y.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Y.toneMapping!==z5?"#define TONE_MAPPING":"",Y.toneMapping!==z5?l7.tonemapping_pars_fragment:"",Y.toneMapping!==z5?IQ("toneMapping",Y.toneMapping):"",Y.dithering?"#define DITHERING":"",Y.opaque?"#define OPAQUE":"",l7.colorspace_pars_fragment,AQ("linearToOutputTexel",Y.outputColorSpace),kQ(),Y.useDepthPacking?"#define DEPTH_PACKING "+Y.depthPacking:"",`
`].filter(MD).join(`
`);if(M=nY(M),M=S8(M,Y),M=w8(M,Y),J=nY(J),J=S8(J,Y),J=w8(J,Y),M=j8(M),J=j8(J),Y.isRawShaderMaterial!==!0)E=`#version 300 es
`,R=[W,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,U=["#define varying in",Y.glslVersion===OY?"":"layout(location = 0) out highp vec4 pc_fragColor;",Y.glslVersion===OY?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+U;let O=E+R+M,_=E+U+J,F=k8(N,N.VERTEX_SHADER,O),I=k8(N,N.FRAGMENT_SHADER,_);if(N.attachShader(C,F),N.attachShader(C,I),Y.index0AttributeName!==void 0)N.bindAttribLocation(C,0,Y.index0AttributeName);else if(Y.hasPositionAttribute===!0)N.bindAttribLocation(C,0,"position");N.linkProgram(C);function q(T){if(D.debug.checkShaderErrors){let V=N.getProgramInfoLog(C)||"",S=N.getShaderInfoLog(F)||"",A=N.getShaderInfoLog(I)||"",z=V.trim(),h=S.trim(),v=A.trim(),u=!0,t=!0;if(N.getProgramParameter(C,N.LINK_STATUS)===!1)if(u=!1,typeof D.debug.onShaderError==="function")D.debug.onShaderError(N,C,F,I);else{let d=z8(N,F,"vertex"),x=z8(N,I,"fragment");f7("WebGLProgram: Shader Error "+N.getError()+" - VALIDATE_STATUS "+N.getProgramParameter(C,N.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+z+`
`+d+`
`+x)}else if(z!=="")S7("WebGLProgram: Program Info Log:",z);else if(h===""||v==="")t=!1;if(t)T.diagnostics={runnable:u,programLog:z,vertexShader:{log:h,prefix:R},fragmentShader:{log:v,prefix:U}}}N.deleteShader(F),N.deleteShader(I),G=new JD(N,C),P=SQ(N,C)}let G;this.getUniforms=function(){if(G===void 0)q(this);return G};let P;this.getAttributes=function(){if(P===void 0)q(this);return P};let k=Y.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(k===!1)k=N.getProgramParameter(C,RQ);return k},this.destroy=function(){X.releaseStatesOfProgram(this),N.deleteProgram(C),this.program=void 0},this.type=Y.shaderType,this.name=Y.shaderName,this.id=qQ++,this.cacheKey=$,this.usedTimes=1,this.program=C,this.vertexShader=F,this.fragmentShader=I,this}var pQ=0;class r8{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(D,$,Y){let X=this._getShaderCacheForMaterial(D);if(X.has($)===!1)X.add($),$.usedTimes++;if(X.has(Y)===!1)X.add(Y),Y.usedTimes++;return this}remove(D){let $=this.materialCache.get(D);for(let Y of $)if(Y.usedTimes--,Y.usedTimes===0)this.shaderCache.delete(Y.code);return this.materialCache.delete(D),this}getVertexShaderStage(D){return this._getShaderStage(D.vertexShader)}getFragmentShaderStage(D){return this._getShaderStage(D.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(D){let $=this.materialCache,Y=$.get(D);if(Y===void 0)Y=new Set,$.set(D,Y);return Y}_getShaderStage(D){let $=this.shaderCache,Y=$.get(D);if(Y===void 0)Y=new t8(D),$.set(D,Y);return Y}}class t8{constructor(D){this.id=pQ++,this.code=D,this.usedTimes=0}}function lQ(D){return D===j2||D===D4||D===$4}function dQ(D,$,Y,X,N,K){let M=new N4,J=new r8,L=new Set,Q=[],H=new Map,Z=X.logarithmicDepthBuffer,W={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function B(G){if(L.add(G),G===0)return"uv";return`uv${G}`}function C(G,P,k,T,V,S){let A=T.fog,z=V.geometry,h=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?T.environment:null,v=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,u=$.get(G.envMap||h,v),t=W[G.type],d=X.precision;if(G.precision!==null){if(d=X.getMaxPrecision(G.precision),d!==G.precision)S7("WebGLProgram.getParameters:",G.precision,"not supported, using",d,"instead.")}let x=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,j=x!==void 0?x.length:0,l=0;if(z.morphAttributes.position!==void 0)l=1;if(z.morphAttributes.normal!==void 0)l=2;if(z.morphAttributes.color!==void 0)l=3;let c,o,a,U6;if(t){let D7=j5[t];c=D7.vertexShader,o=D7.fragmentShader}else{c=G.vertexShader,o=G.fragmentShader;let D7=J.getVertexShaderStage(G),c6=J.getFragmentShaderStage(G);J.update(G,D7,c6),a=D7.id,U6=c6.id}let s=D.getRenderTarget(),e=D.state.buffers.depth.getReversed(),p=V.isInstancedMesh===!0,b=V.isBatchedMesh===!0,G6=!!G.map,M6=!!G.matcap,w6=!!u,d6=w6&&u.isPMREMTexture===!0,n=!!G.aoMap,H6=!!G.lightMap,Z6=!!G.bumpMap&&G.wireframe===!1,Y6=!!G.normalMap,N6=!!G.displacementMap,J6=!!G.emissiveMap,m=!!G.metalnessMap,K6=!!G.roughnessMap,f=G.anisotropy>0,R6=G.clearcoat>0,T6=G.diffuseRoughness>0,b6=G.dispersion>0,$6=G.retroreflectivity>0,_6=G.iridescence>0,B6=G.sheen>0,h6=G.transmission>0,a6=f&&!!G.anisotropyMap,g=R6&&!!G.clearcoatMap,w=R6&&!!G.clearcoatNormalMap,D6=R6&&!!G.clearcoatRoughnessMap,V6=T6&&!!G.diffuseRoughnessMap,E6=_6&&!!G.iridescenceMap,S6=_6&&!!G.iridescenceThicknessMap,k6=B6&&!!G.sheenColorMap,C6=B6&&!!G.sheenRoughnessMap,W6=!!G.specularMap,P6=!!G.specularColorMap,r=!!G.specularIntensityMap,A6=h6&&!!G.transmissionMap,F6=h6&&!!G.thicknessMap,f6=!!G.gradientMap,m6=!!G.alphaMap,g6=G.alphaTest>0,p6=!!G.alphaHash,r6=!!G.extensions,t6=z5;if(G.toneMapped){if(s===null||s.isXRRenderTarget===!0)t6=D.toneMapping}let L7=d6?u.isCompressedCubeTexture?u.image[0].mipmaps:u.mipmaps:null,O7={shaderID:t,shaderType:G.type,shaderName:G.name,vertexShader:c,fragmentShader:o,defines:G.defines,customVertexShaderID:a,customFragmentShaderID:U6,isRawShaderMaterial:G.isRawShaderMaterial===!0,glslVersion:G.glslVersion,precision:d,batching:b,batchingColor:b&&V._colorsTexture!==null,instancing:p,instancingColor:p&&V.instanceColor!==null,instancingMorph:p&&V.morphTexture!==null,outputColorSpace:s===null?D.outputColorSpace:s.isXRRenderTarget===!0?s.texture.colorSpace:o7.workingColorSpace,alphaToCoverage:!!G.alphaToCoverage,map:G6,matcap:M6,envMap:w6,envMapMode:w6&&u.mapping,envMapPMREM:d6,envMapMaxLod:d6?L7.length-1:null,envMapSize:d6?L7[0].width:null,aoMap:n,lightMap:H6,bumpMap:Z6,normalMap:Y6,displacementMap:N6,emissiveMap:J6,normalMapObjectSpace:Y6&&G.normalMapType===rN,normalMapTangentSpace:Y6&&G.normalMapType===EY,packedNormalMap:Y6&&G.normalMapType===EY&&lQ(G.normalMap.format),metalnessMap:m,roughnessMap:K6,anisotropy:f,anisotropyMap:a6,clearcoat:R6,clearcoatMap:g,clearcoatNormalMap:w,clearcoatRoughnessMap:D6,diffuseRoughness:T6,diffuseRoughnessMap:V6,dispersion:b6,retroreflection:$6,iridescence:_6,iridescenceMap:E6,iridescenceThicknessMap:S6,sheen:B6,sheenColorMap:k6,sheenRoughnessMap:C6,specularMap:W6,specularColorMap:P6,specularIntensityMap:r,transmission:h6,transmissionMap:A6,thicknessMap:F6,gradientMap:f6,opaque:G.transparent===!1&&G.blending===d0&&G.alphaToCoverage===!1,alphaMap:m6,alphaTest:g6,alphaHash:p6,combine:G.combine,mapUv:G6&&B(G.map.channel),aoMapUv:n&&B(G.aoMap.channel),lightMapUv:H6&&B(G.lightMap.channel),bumpMapUv:Z6&&B(G.bumpMap.channel),normalMapUv:Y6&&B(G.normalMap.channel),displacementMapUv:N6&&B(G.displacementMap.channel),emissiveMapUv:J6&&B(G.emissiveMap.channel),metalnessMapUv:m&&B(G.metalnessMap.channel),roughnessMapUv:K6&&B(G.roughnessMap.channel),anisotropyMapUv:a6&&B(G.anisotropyMap.channel),clearcoatMapUv:g&&B(G.clearcoatMap.channel),clearcoatNormalMapUv:w&&B(G.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:D6&&B(G.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:V6&&B(G.diffuseRoughnessMap.channel),iridescenceMapUv:E6&&B(G.iridescenceMap.channel),iridescenceThicknessMapUv:S6&&B(G.iridescenceThicknessMap.channel),sheenColorMapUv:k6&&B(G.sheenColorMap.channel),sheenRoughnessMapUv:C6&&B(G.sheenRoughnessMap.channel),specularMapUv:W6&&B(G.specularMap.channel),specularColorMapUv:P6&&B(G.specularColorMap.channel),specularIntensityMapUv:r&&B(G.specularIntensityMap.channel),transmissionMapUv:A6&&B(G.transmissionMap.channel),thicknessMapUv:F6&&B(G.thicknessMap.channel),alphaMapUv:m6&&B(G.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Y6||f),vertexNormals:!!z.attributes.normal,vertexColors:G.vertexColors,vertexAlphas:G.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!z.attributes.uv&&(G6||m6),fog:!!A,useFog:G.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:G.wireframe===!1&&(G.flatShading===!0||z.attributes.normal===void 0&&Y6===!1&&(G.isMeshLambertMaterial||G.isMeshPhongMaterial||G.isMeshStandardMaterial||G.isMeshPhysicalMaterial)),sizeAttenuation:G.sizeAttenuation===!0,logarithmicDepthBuffer:Z,reversedDepthBuffer:e,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:l,numSunLights:P.sun.length,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numSunLightShadows:P.sunShadowMap.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:S.filter((D7)=>D7.texture!==null).length,numClippingPlanes:K.numPlanes,numClipIntersection:K.numIntersection,dithering:G.dithering,shadowMapEnabled:D.shadowMap.enabled&&k.length>0,shadowMapType:D.shadowMap.type,toneMapping:t6,decodeVideoTexture:G6&&G.map.isVideoTexture===!0&&o7.getTransfer(G.map.colorSpace)===Q3,decodeVideoTextureEmissive:J6&&G.emissiveMap.isVideoTexture===!0&&o7.getTransfer(G.emissiveMap.colorSpace)===Q3,premultipliedAlpha:G.premultipliedAlpha,doubleSided:G.side===V3,flipSided:G.side===c3,useDepthPacking:G.depthPacking>=0,depthPacking:G.depthPacking||0,index0AttributeName:G.index0AttributeName,extensionClipCullDistance:r6&&G.extensions.clipCullDistance===!0&&Y.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(r6&&G.extensions.multiDraw===!0||b)&&Y.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Y.has("KHR_parallel_shader_compile"),customProgramCacheKey:G.customProgramCacheKey()};return O7.vertexUv1s=L.has(1),O7.vertexUv2s=L.has(2),O7.vertexUv3s=L.has(3),L.clear(),O7}function R(G){let P=[];if(G.shaderID)P.push(G.shaderID);else P.push(G.customVertexShaderID),P.push(G.customFragmentShaderID);if(G.defines!==void 0)for(let k in G.defines)P.push(k),P.push(G.defines[k]);if(G.isRawShaderMaterial===!1)U(P,G),E(P,G),P.push(D.outputColorSpace);return P.push(G.customProgramCacheKey),P.join()}function U(G,P){G.push(P.precision),G.push(P.outputColorSpace),G.push(P.envMapMode),G.push(P.envMapPMREM),G.push(P.envMapMaxLod),G.push(P.envMapSize),G.push(P.mapUv),G.push(P.alphaMapUv),G.push(P.lightMapUv),G.push(P.aoMapUv),G.push(P.bumpMapUv),G.push(P.normalMapUv),G.push(P.displacementMapUv),G.push(P.emissiveMapUv),G.push(P.metalnessMapUv),G.push(P.roughnessMapUv),G.push(P.anisotropyMapUv),G.push(P.clearcoatMapUv),G.push(P.clearcoatNormalMapUv),G.push(P.clearcoatRoughnessMapUv),G.push(P.diffuseRoughnessMapUv),G.push(P.iridescenceMapUv),G.push(P.iridescenceThicknessMapUv),G.push(P.sheenColorMapUv),G.push(P.sheenRoughnessMapUv),G.push(P.specularMapUv),G.push(P.specularColorMapUv),G.push(P.specularIntensityMapUv),G.push(P.transmissionMapUv),G.push(P.thicknessMapUv),G.push(P.combine),G.push(P.fogExp2),G.push(P.sizeAttenuation),G.push(P.morphTargetsCount),G.push(P.numSunLights),G.push(P.numDirLights),G.push(P.numPointLights),G.push(P.numSpotLights),G.push(P.numSpotLightMaps),G.push(P.numHemiLights),G.push(P.numRectAreaLights),G.push(P.numSunLightShadows),G.push(P.numDirLightShadows),G.push(P.numPointLightShadows),G.push(P.numSpotLightShadows),G.push(P.numSpotLightShadowsWithMaps),G.push(P.numLightProbes),G.push(P.numLightProbeGrids),G.push(P.shadowMapType),G.push(P.toneMapping),G.push(P.numClippingPlanes),G.push(P.numClipIntersection),G.push(P.depthPacking)}function E(G,P){if(M.disableAll(),P.instancing)M.enable(0);if(P.instancingColor)M.enable(1);if(P.instancingMorph)M.enable(2);if(P.matcap)M.enable(3);if(P.envMap)M.enable(4);if(P.normalMapObjectSpace)M.enable(5);if(P.normalMapTangentSpace)M.enable(6);if(P.clearcoat)M.enable(7);if(P.iridescence)M.enable(8);if(P.alphaTest)M.enable(9);if(P.vertexColors)M.enable(10);if(P.vertexAlphas)M.enable(11);if(P.vertexUv1s)M.enable(12);if(P.vertexUv2s)M.enable(13);if(P.vertexUv3s)M.enable(14);if(P.vertexTangents)M.enable(15);if(P.anisotropy)M.enable(16);if(P.alphaHash)M.enable(17);if(P.batching)M.enable(18);if(P.dispersion)M.enable(19);if(P.retroreflection)M.enable(24);if(P.diffuseRoughness)M.enable(25);if(P.batchingColor)M.enable(20);if(P.gradientMap)M.enable(21);if(P.packedNormalMap)M.enable(22);if(P.vertexNormals)M.enable(23);if(G.push(M.mask),M.disableAll(),P.fog)M.enable(0);if(P.useFog)M.enable(1);if(P.flatShading)M.enable(2);if(P.logarithmicDepthBuffer)M.enable(3);if(P.reversedDepthBuffer)M.enable(4);if(P.skinning)M.enable(5);if(P.morphTargets)M.enable(6);if(P.morphNormals)M.enable(7);if(P.morphColors)M.enable(8);if(P.premultipliedAlpha)M.enable(9);if(P.shadowMapEnabled)M.enable(10);if(P.doubleSided)M.enable(11);if(P.flipSided)M.enable(12);if(P.useDepthPacking)M.enable(13);if(P.dithering)M.enable(14);if(P.transmission)M.enable(15);if(P.sheen)M.enable(16);if(P.opaque)M.enable(17);if(P.pointsUvs)M.enable(18);if(P.decodeVideoTexture)M.enable(19);if(P.decodeVideoTextureEmissive)M.enable(20);if(P.alphaToCoverage)M.enable(21);if(P.numLightProbeGrids>0)M.enable(22);if(P.hasPositionAttribute)M.enable(23);G.push(M.mask)}function O(G){let P=W[G.type],k;if(P){let T=j5[P];k=Z8.clone(T.uniforms)}else k=G.uniforms;return k}function _(G,P){let k=H.get(P);if(k!==void 0)++k.usedTimes;else k=new mQ(D,P,G,N),Q.push(k),H.set(P,k);return k}function F(G){if(--G.usedTimes===0){let P=Q.indexOf(G);Q[P]=Q[Q.length-1],Q.pop(),H.delete(G.cacheKey),G.destroy()}}function I(G){J.remove(G)}function q(){J.dispose()}return{getParameters:C,getProgramCacheKey:R,getUniforms:O,acquireProgram:_,releaseProgram:F,releaseShaderCache:I,programs:Q,dispose:q}}function cQ(){let D=new WeakMap;function $(M){return D.has(M)}function Y(M){let J=D.get(M);if(J===void 0)J={},D.set(M,J);return J}function X(M){D.delete(M)}function N(M,J,L){D.get(M)[J]=L}function K(){D=new WeakMap}return{has:$,get:Y,remove:X,update:N,dispose:K}}function nQ(D,$){if(D.groupOrder!==$.groupOrder)return D.groupOrder-$.groupOrder;else if(D.renderOrder!==$.renderOrder)return D.renderOrder-$.renderOrder;else if(D.material.id!==$.material.id)return D.material.id-$.material.id;else if(D.materialVariant!==$.materialVariant)return D.materialVariant-$.materialVariant;else if(D.z!==$.z)return D.z-$.z;else return D.id-$.id}function f8(D,$){if(D.groupOrder!==$.groupOrder)return D.groupOrder-$.groupOrder;else if(D.renderOrder!==$.renderOrder)return D.renderOrder-$.renderOrder;else if(D.z!==$.z)return $.z-D.z;else return D.id-$.id}function y8(){let D=[],$=0,Y=[],X=[],N=[];function K(){$=0,Y.length=0,X.length=0,N.length=0}function M(W){let B=0;if(W.isInstancedMesh)B+=2;if(W.isSkinnedMesh)B+=1;return B}function J(W,B,C,R,U,E){let O=D[$];if(O===void 0)O={id:W.id,object:W,geometry:B,material:C,materialVariant:M(W),groupOrder:R,renderOrder:W.renderOrder,z:U,group:E},D[$]=O;else O.id=W.id,O.object=W,O.geometry=B,O.material=C,O.materialVariant=M(W),O.groupOrder=R,O.renderOrder=W.renderOrder,O.z=U,O.group=E;return $++,O}function L(W,B,C,R,U,E,O){if(O.reversedDepth===!0)U=-U;let _=J(W,B,C,R,U,E);if(C.transmission>0)X.push(_);else if(C.transparent===!0)N.push(_);else Y.push(_)}function Q(W,B,C,R,U,E){let O=J(W,B,C,R,U,E);if(C.transmission>0)X.unshift(O);else if(C.transparent===!0)N.unshift(O);else Y.unshift(O)}function H(W,B){if(Y.length>1)Y.sort(W||nQ);if(X.length>1)X.sort(B||f8);if(N.length>1)N.sort(B||f8)}function Z(){for(let W=$,B=D.length;W<B;W++){let C=D[W];if(C.id===null)break;C.id=null,C.object=null,C.geometry=null,C.material=null,C.group=null}}return{opaque:Y,transmissive:X,transparent:N,init:K,push:L,unshift:Q,finish:Z,sort:H}}function iQ(){let D=new WeakMap;function $(X,N){let K=D.get(X),M;if(K===void 0)M=new y8,D.set(X,[M]);else if(N>=K.length)M=new y8,K.push(M);else M=K[N];return M}function Y(){D=new WeakMap}return{get:$,dispose:Y}}function oQ(){let D={};return{get:function($){if(D[$.id]!==void 0)return D[$.id];let Y;switch($.type){case"SunLight":case"DirectionalLight":Y={direction:new i,color:new A7};break;case"SpotLight":Y={position:new i,direction:new i,color:new A7,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Y={position:new i,color:new A7,distance:0,decay:0};break;case"HemisphereLight":Y={direction:new i,skyColor:new A7,groundColor:new A7};break;case"RectAreaLight":Y={color:new A7,position:new i,halfWidth:new i,halfHeight:new i};break}return D[$.id]=Y,Y}}}function sQ(){let D={};return{get:function($){if(D[$.id]!==void 0)return D[$.id];let Y;switch($.type){case"SunLight":case"DirectionalLight":Y={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new x7};break;case"SpotLight":Y={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new x7};break;case"PointLight":Y={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new x7,shadowCameraNear:1,shadowCameraFar:1000};break}return D[$.id]=Y,Y}}}var aQ=0;function rQ(D,$){return($.castShadow?2:0)-(D.castShadow?2:0)+($.map?1:0)-(D.map?1:0)}function tQ(D){let $=new oQ,Y=sQ(),X={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let Q=0;Q<9;Q++)X.probe.push(new i);let N=new i,K=new w7,M=new w7;function J(Q){let H=0,Z=0,W=0;for(let S=0;S<9;S++)X.probe[S].set(0,0,0);let B=0,C=0,R=0,U=0,E=0,O=0,_=0,F=0,I=0,q=0,G=0,P=0,k=0,T=0;Q.sort(rQ);for(let S=0,A=Q.length;S<A;S++){let z=Q[S],h=z.color,v=z.intensity,u=z.distance,t=null;if(z.shadow&&z.shadow.map)if(z.shadow.map.texture.format===j2)t=z.shadow.map.texture;else t=z.shadow.map.depthTexture||z.shadow.map.texture;if(z.isAmbientLight)H+=h.r*v,Z+=h.g*v,W+=h.b*v;else if(z.isLightProbe){for(let d=0;d<9;d++)X.probe[d].addScaledVector(z.sh.coefficients[d],v);T++}else if(z.isSunLight){let d=$.get(z);if(d.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let x=z.shadow,j=Y.get(z);j.shadowIntensity=x.intensity,j.shadowBias=x.bias,j.shadowNormalBias=x.normalBias,j.shadowRadius=x.radius,j.shadowMapSize.copy(x.mapSize).multiply(x.getFrameExtents()),X.sunShadow[C]=j,X.sunShadowMap[C]=t;let l=x.getViewportCount();for(let c=0;c<l;c++)X.sunShadowMatrix[R+c]=x.getMatrix(c),X.sunShadowCascade[R+c]=x._cascadeData[c];R+=l,C++}X.sun[B]=d,B++}else if(z.isDirectionalLight){let d=$.get(z);if(d.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let x=z.shadow,j=Y.get(z);j.shadowIntensity=x.intensity,j.shadowBias=x.bias,j.shadowNormalBias=x.normalBias,j.shadowRadius=x.radius,j.shadowMapSize=x.mapSize,X.directionalShadow[U]=j,X.directionalShadowMap[U]=t,X.directionalShadowMatrix[U]=z.shadow.matrix,I++}X.directional[U]=d,U++}else if(z.isSpotLight){let d=$.get(z);d.position.setFromMatrixPosition(z.matrixWorld),d.color.copy(h).multiplyScalar(v),d.distance=u,d.coneCos=Math.cos(z.angle),d.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),d.decay=z.decay,X.spot[O]=d;let x=z.shadow;if(z.map){if(X.spotLightMap[P]=z.map,P++,x.updateMatrices(z),z.castShadow)k++}if(X.spotLightMatrix[O]=x.matrix,z.castShadow){let j=Y.get(z);j.shadowIntensity=x.intensity,j.shadowBias=x.bias,j.shadowNormalBias=x.normalBias,j.shadowRadius=x.radius,j.shadowMapSize=x.mapSize,X.spotShadow[O]=j,X.spotShadowMap[O]=t,G++}O++}else if(z.isRectAreaLight){let d=$.get(z);d.color.copy(h).multiplyScalar(v),d.halfWidth.set(z.width*0.5,0,0),d.halfHeight.set(0,z.height*0.5,0),X.rectArea[_]=d,_++}else if(z.isPointLight){let d=$.get(z);if(d.color.copy(z.color).multiplyScalar(z.intensity),d.distance=z.distance,d.decay=z.decay,z.castShadow){let x=z.shadow,j=Y.get(z);j.shadowIntensity=x.intensity,j.shadowBias=x.bias,j.shadowNormalBias=x.normalBias,j.shadowRadius=x.radius,j.shadowMapSize=x.mapSize,j.shadowCameraNear=x.camera.near,j.shadowCameraFar=x.camera.far,X.pointShadow[E]=j,X.pointShadowMap[E]=t,X.pointShadowMatrix[E]=z.shadow.matrix,q++}X.point[E]=d,E++}else if(z.isHemisphereLight){let d=$.get(z);d.skyColor.copy(z.color).multiplyScalar(v),d.groundColor.copy(z.groundColor).multiplyScalar(v),X.hemi[F]=d,F++}}if(_>0)if(D.has("OES_texture_float_linear")===!0)X.rectAreaLTC1=Z7.LTC_FLOAT_1,X.rectAreaLTC2=Z7.LTC_FLOAT_2;else X.rectAreaLTC1=Z7.LTC_HALF_1,X.rectAreaLTC2=Z7.LTC_HALF_2;X.ambient[0]=H,X.ambient[1]=Z,X.ambient[2]=W;let V=X.hash;if(V.sunLength!==B||V.directionalLength!==U||V.pointLength!==E||V.spotLength!==O||V.rectAreaLength!==_||V.hemiLength!==F||V.numSunShadows!==C||V.numDirectionalShadows!==I||V.numPointShadows!==q||V.numSpotShadows!==G||V.numSpotMaps!==P||V.numLightProbes!==T)X.sun.length=B,X.directional.length=U,X.spot.length=O,X.rectArea.length=_,X.point.length=E,X.hemi.length=F,X.sunShadow.length=C,X.sunShadowMap.length=C,X.sunShadowMatrix.length=R,X.sunShadowCascade.length=R,X.directionalShadow.length=I,X.directionalShadowMap.length=I,X.directionalShadowMatrix.length=I,X.pointShadow.length=q,X.pointShadowMap.length=q,X.pointShadowMatrix.length=q,X.spotShadow.length=G,X.spotShadowMap.length=G,X.spotLightMatrix.length=G+P-k,X.spotLightMap.length=P,X.numSpotLightShadowsWithMaps=k,X.numLightProbes=T,V.sunLength=B,V.directionalLength=U,V.pointLength=E,V.spotLength=O,V.rectAreaLength=_,V.hemiLength=F,V.numSunShadows=C,V.numDirectionalShadows=I,V.numPointShadows=q,V.numSpotShadows=G,V.numSpotMaps=P,V.numLightProbes=T,X.version=aQ++}function L(Q,H){let Z=0,W=0,B=0,C=0,R=0,U=0,E=H.matrixWorldInverse;for(let O=0,_=Q.length;O<_;O++){let F=Q[O];if(F.isSunLight){let I=X.sun[Z];I.direction.setFromMatrixPosition(F.matrixWorld),I.direction.transformDirection(E),Z++}else if(F.isDirectionalLight){let I=X.directional[W];I.direction.setFromMatrixPosition(F.matrixWorld),N.setFromMatrixPosition(F.target.matrixWorld),I.direction.sub(N),I.direction.transformDirection(E),W++}else if(F.isSpotLight){let I=X.spot[C];I.position.setFromMatrixPosition(F.matrixWorld),I.position.applyMatrix4(E),I.direction.setFromMatrixPosition(F.matrixWorld),N.setFromMatrixPosition(F.target.matrixWorld),I.direction.sub(N),I.direction.transformDirection(E),C++}else if(F.isRectAreaLight){let I=X.rectArea[R];I.position.setFromMatrixPosition(F.matrixWorld),I.position.applyMatrix4(E),M.identity(),K.copy(F.matrixWorld),K.premultiply(E),M.extractRotation(K),I.halfWidth.set(F.width*0.5,0,0),I.halfHeight.set(0,F.height*0.5,0),I.halfWidth.applyMatrix4(M),I.halfHeight.applyMatrix4(M),R++}else if(F.isPointLight){let I=X.point[B];I.position.setFromMatrixPosition(F.matrixWorld),I.position.applyMatrix4(E),B++}else if(F.isHemisphereLight){let I=X.hemi[U];I.direction.setFromMatrixPosition(F.matrixWorld),I.direction.transformDirection(E),U++}}}return{setup:J,setupView:L,state:X}}function b8(D){let $=new tQ(D),Y=[],X=[],N=[];function K(Z){H.camera=Z,Y.length=0,X.length=0,N.length=0}function M(Z){if(Z.isLightProbeGrid)N.push(Z);else Y.push(Z)}function J(Z){X.push(Z)}function L(){$.setup(Y),N.sort((Z,W)=>Z.priority-W.priority||Z.id-W.id)}function Q(Z){$.setupView(Y,Z)}let H={lightsArray:Y,shadowsArray:X,lightProbeGridArray:N,camera:null,lights:$,transmissionRenderTarget:{},textureUnits:0};return{init:K,state:H,setupLights:L,setupLightsView:Q,pushLight:M,pushShadow:J}}function eQ(D){let $=new WeakMap;function Y(N,K=0){let M=$.get(N),J;if(M===void 0)J=new b8(D),$.set(N,[J]);else if(K>=M.length)J=new b8(D),M.push(J);else J=M[K];return J}function X(){$=new WeakMap}return{get:Y,dispose:X}}var DW=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$W=`uniform sampler2D shadow_pass;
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
}`,YW=[new i(1,0,0),new i(-1,0,0),new i(0,1,0),new i(0,-1,0),new i(0,0,1),new i(0,0,-1)],XW=[new i(0,-1,0),new i(0,-1,0),new i(0,0,1),new i(0,0,-1),new i(0,-1,0),new i(0,-1,0)],h8=new w7,KD=new i,cY=new i;function NW(D,$,Y){let X=new l5,N=new x7,K=new x7,M=new M3,J=new kY,L=new TY,Q={},H=Y.maxTextureSize,Z={[F0]:c3,[c3]:F0,[V3]:V3},W=new U3({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new x7},radius:{value:4}},vertexShader:DW,fragmentShader:$W}),B=W.clone();B.defines.HORIZONTAL_PASS=1;let C=new K3;C.setAttribute("position",new R3(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let R=new t7(C,W),U=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=S2;let E=this.type;this.render=function(q,G,P){if(U.enabled===!1)return;if(U.autoUpdate===!1&&U.needsUpdate===!1)return;if(q.length===0)return;if(this.type===HN)S7("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=S2;let k=D.getRenderTarget(),T=D.getActiveCubeFace(),V=D.getActiveMipmapLevel(),S=D.state;if(S.setBlending(q5),S.buffers.depth.getReversed()===!0)S.buffers.color.setClear(0,0,0,0);else S.buffers.color.setClear(1,1,1,1);S.buffers.depth.setTest(!0),S.setScissorTest(!1);let A=E!==this.type;if(A)G.traverse(function(z){if(z.material)if(Array.isArray(z.material))z.material.forEach((h)=>h.needsUpdate=!0);else z.material.needsUpdate=!0});for(let z=0,h=q.length;z<h;z++){let v=q[z],u=v.shadow;if(u===void 0){S7("WebGLShadowMap:",v,"has no shadow.");continue}if(u.autoUpdate===!1&&u.needsUpdate===!1)continue;N.copy(u.mapSize);let t=u.getFrameExtents();if(N.multiply(t),K.copy(u.mapSize),N.x>H||N.y>H){if(N.x>H)K.x=Math.floor(H/t.x),N.x=K.x*t.x,u.mapSize.x=K.x;if(N.y>H)K.y=Math.floor(H/t.y),N.y=K.y*t.y,u.mapSize.y=K.y}let d=D.state.buffers.depth.getReversed();if(u.camera._reversedDepth=d,u.map===null||A===!0){if(u.map!==null){if(u.map.depthTexture!==null)u.map.depthTexture.dispose(),u.map.depthTexture=null;u.map.dispose()}if(this.type===B0){if(v.isPointLight){S7("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}u.map=new F3(N.x,N.y,{format:j2,type:x3,minFilter:Z3,magFilter:Z3,generateMipmaps:!1}),u.map.texture.name=v.name+".shadowMap",u.map.depthTexture=new H2(N.x,N.y,P5),u.map.depthTexture.name=v.name+".shadowMapDepth",u.map.depthTexture.format=R0,u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=_5,u.map.depthTexture.magFilter=_5}else{if(v.isPointLight)u.map=new P4(N.x),u.map.depthTexture=new Z4(N.x,W2);else u.map=new F3(N.x,N.y),u.map.depthTexture=new H2(N.x,N.y,W2);if(u.map.depthTexture.name=v.name+".shadowMap",u.map.depthTexture.format=R0,this.type===S2)u.map.depthTexture.compareFunction=d?BY:CY,u.map.depthTexture.minFilter=Z3,u.map.depthTexture.magFilter=Z3;else u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=_5,u.map.depthTexture.magFilter=_5}u.camera.updateProjectionMatrix()}if(u.map.isWebGLCubeRenderTarget!==!0&&(u.map.width!==N.x||u.map.height!==N.y))u.map.setSize(N.x,N.y);let x=u.map.isWebGLCubeRenderTarget?6:u.getViewportCount();if(v.isPointLight!==!0)u.updateMatrices(v,P);let j=(u.camera.layers.mask&4294967294)!==0?u.camera.layers:P.layers;for(let l=0;l<x;l++){let c=u.getCamera(l);if(v.isPointLight){let{camera:o,matrix:a}=u,U6=v.distance||o.far;if(U6!==o.far)o.far=U6,o.updateProjectionMatrix();KD.setFromMatrixPosition(v.matrixWorld),o.position.copy(KD),cY.copy(o.position),cY.add(YW[l]),o.up.copy(XW[l]),o.lookAt(cY),o.updateMatrixWorld(),a.makeTranslation(-KD.x,-KD.y,-KD.z),h8.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),u._frustum.setFromProjectionMatrix(h8,o.coordinateSystem,o.reversedDepth)}if(u.map.isWebGLCubeRenderTarget)D.setRenderTarget(u.map,l),D.clear();else{if(l===0)D.setRenderTarget(u.map),D.clear();let o=u.getViewport(l);M.set(K.x*o.x,K.y*o.y,K.x*o.z,K.y*o.w),S.viewport(M)}X=u.getFrustum(l),F(G,P,c,v,j,this.type)}if(u.isPointLightShadow!==!0&&this.type===B0)O(u,P);u.needsUpdate=!1}E=this.type,U.needsUpdate=!1,D.setRenderTarget(k,T,V)};function O(q,G){let P=$.update(R);if(W.defines.VSM_SAMPLES!==q.blurSamples)W.defines.VSM_SAMPLES=q.blurSamples,B.defines.VSM_SAMPLES=q.blurSamples,W.needsUpdate=!0,B.needsUpdate=!0;if(q.mapPass===null)q.mapPass=new F3(N.x,N.y,{format:j2,type:x3});else if(q.mapPass.width!==q.map.width||q.mapPass.height!==q.map.height)q.mapPass.setSize(q.map.width,q.map.height);W.uniforms.shadow_pass.value=q.map.depthTexture,W.uniforms.resolution.value.set(q.map.width,q.map.height),W.uniforms.radius.value=q.radius,D.setRenderTarget(q.mapPass),D.clear(),D.renderBufferDirect(G,null,P,W,R,null),B.uniforms.shadow_pass.value=q.mapPass.texture,B.uniforms.resolution.value.set(q.map.width,q.map.height),B.uniforms.radius.value=q.radius,D.setRenderTarget(q.map),D.clear(),D.renderBufferDirect(G,null,P,B,R,null)}function _(q,G,P,k){let T=null,V=P.isPointLight===!0?q.customDistanceMaterial:q.customDepthMaterial;if(V!==void 0)T=V;else if(T=P.isPointLight===!0?L:J,D.localClippingEnabled&&G.clipShadows===!0&&Array.isArray(G.clippingPlanes)&&G.clippingPlanes.length!==0||G.displacementMap&&G.displacementScale!==0||G.alphaMap&&G.alphaTest>0||G.map&&G.alphaTest>0||G.alphaToCoverage===!0){let S=T.uuid,A=G.uuid,z=Q[S];if(z===void 0)z={},Q[S]=z;let h=z[A];if(h===void 0)h=T.clone(),z[A]=h,G.addEventListener("dispose",I);T=h}if(T.visible=G.visible,T.wireframe=G.wireframe,k===B0)T.side=G.shadowSide!==null?G.shadowSide:G.side;else T.side=G.shadowSide!==null?G.shadowSide:Z[G.side];if(T.alphaMap=G.alphaMap,T.alphaTest=G.alphaToCoverage===!0?0.5:G.alphaTest,T.map=G.map,T.clipShadows=G.clipShadows,T.clippingPlanes=G.clippingPlanes,T.clipIntersection=G.clipIntersection,T.displacementMap=G.displacementMap,T.displacementScale=G.displacementScale,T.displacementBias=G.displacementBias,T.wireframeLinewidth=G.wireframeLinewidth,T.linewidth=G.linewidth,P.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let S=D.properties.get(T);S.light=P}return T}function F(q,G,P,k,T,V){if(q.visible===!1)return;if(q.layers.test(T)&&(q.isMesh||q.isLine||q.isPoints)){if((q.castShadow||q.receiveShadow&&V===B0)&&(!q.frustumCulled||q.intersectsFrustum(X))){q.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,q.matrixWorld);let z=$.update(q),h=q.material;if(Array.isArray(h)){let v=z.groups;for(let u=0,t=v.length;u<t;u++){let d=v[u],x=h[d.materialIndex];if(x&&x.visible){let j=_(q,x,k,V);q.onBeforeShadow(D,q,G,P,z,j,d),D.renderBufferDirect(P,null,z,j,q,d),q.onAfterShadow(D,q,G,P,z,j,d)}}}else if(h.visible){let v=_(q,h,k,V);q.onBeforeShadow(D,q,G,P,z,v,null),D.renderBufferDirect(P,null,z,v,q,null),q.onAfterShadow(D,q,G,P,z,v,null)}}}let A=q.children;for(let z=0,h=A.length;z<h;z++)F(A[z],G,P,k,T,V)}function I(q){q.target.removeEventListener("dispose",I);for(let P in Q){let k=Q[P],T=q.target.uuid;if(T in k)k[T].dispose(),delete k[T]}}}function KW(D,$){function Y(){let r=!1,A6=new M3,F6=null,f6=new M3(0,0,0,0);return{setMask:function(m6){if(F6!==m6&&!r)D.colorMask(m6,m6,m6,m6),F6=m6},setLocked:function(m6){r=m6},setClear:function(m6,g6,p6,r6,t6){if(t6===!0)m6*=r6,g6*=r6,p6*=r6;if(A6.set(m6,g6,p6,r6),f6.equals(A6)===!1)D.clearColor(m6,g6,p6,r6),f6.copy(A6)},reset:function(){r=!1,F6=null,f6.set(-1,0,0,0)}}}function X(){let r=!1,A6=!1,F6=null,f6=null,m6=null;return{setReversed:function(g6){if(A6!==g6){let p6=$.get("EXT_clip_control");if(g6)p6.clipControlEXT(p6.LOWER_LEFT_EXT,p6.ZERO_TO_ONE_EXT);else p6.clipControlEXT(p6.LOWER_LEFT_EXT,p6.NEGATIVE_ONE_TO_ONE_EXT);A6=g6;let r6=m6;m6=null,this.setClear(r6)}},getReversed:function(){return A6},setTest:function(g6){if(g6)e(D.DEPTH_TEST);else p(D.DEPTH_TEST)},setMask:function(g6){if(F6!==g6&&!r)D.depthMask(g6),F6=g6},setFunc:function(g6){if(A6)g6=M8[g6];if(f6!==g6){switch(g6){case jN:D.depthFunc(D.NEVER);break;case vN:D.depthFunc(D.ALWAYS);break;case fN:D.depthFunc(D.LESS);break;case V$:D.depthFunc(D.LEQUAL);break;case yN:D.depthFunc(D.EQUAL);break;case bN:D.depthFunc(D.GEQUAL);break;case hN:D.depthFunc(D.GREATER);break;case xN:D.depthFunc(D.NOTEQUAL);break;default:D.depthFunc(D.LEQUAL)}f6=g6}},setLocked:function(g6){r=g6},setClear:function(g6){if(m6!==g6){if(m6=g6,A6)g6=1-g6;D.clearDepth(g6)}},reset:function(){r=!1,F6=null,f6=null,m6=null,A6=!1}}}function N(){let r=!1,A6=null,F6=null,f6=null,m6=null,g6=null,p6=null,r6=null,t6=null;return{setTest:function(L7){if(!r)if(L7)e(D.STENCIL_TEST);else p(D.STENCIL_TEST)},setMask:function(L7){if(A6!==L7&&!r)D.stencilMask(L7),A6=L7},setFunc:function(L7,O7,D7){if(F6!==L7||f6!==O7||m6!==D7)D.stencilFunc(L7,O7,D7),F6=L7,f6=O7,m6=D7},setOp:function(L7,O7,D7){if(g6!==L7||p6!==O7||r6!==D7)D.stencilOp(L7,O7,D7),g6=L7,p6=O7,r6=D7},setLocked:function(L7){r=L7},setClear:function(L7){if(t6!==L7)D.clearStencil(L7),t6=L7},reset:function(){r=!1,A6=null,F6=null,f6=null,m6=null,g6=null,p6=null,r6=null,t6=null}}}let K=new Y,M=new X,J=new N,L={},Q=new WeakMap,H={},Z={},W={},B=new WeakMap,C=[],R=null,U=!1,E=null,O=null,_=null,F=null,I=null,q=null,G=null,P=new A7(0,0,0),k=0,T=!1,V=null,S=null,A=null,z=null,h=null,v=D.getParameter(D.MAX_COMBINED_TEXTURE_IMAGE_UNITS),u=!1,t=0,d=D.getParameter(D.VERSION);if(d.indexOf("WebGL")!==-1)t=parseFloat(/^WebGL (\d)/.exec(d)[1]),u=t>=1;else if(d.indexOf("OpenGL ES")!==-1)t=parseFloat(/^OpenGL ES (\d)/.exec(d)[1]),u=t>=2;let x=null,j={},l=D.getParameter(D.SCISSOR_BOX),c=D.getParameter(D.VIEWPORT),o=new M3().fromArray(l),a=new M3().fromArray(c);function U6(r,A6,F6,f6){let m6=new Uint8Array(4),g6=D.createTexture();D.bindTexture(r,g6),D.texParameteri(r,D.TEXTURE_MIN_FILTER,D.NEAREST),D.texParameteri(r,D.TEXTURE_MAG_FILTER,D.NEAREST);for(let p6=0;p6<F6;p6++)if(r===D.TEXTURE_3D||r===D.TEXTURE_2D_ARRAY)D.texImage3D(A6,0,D.RGBA,1,1,f6,0,D.RGBA,D.UNSIGNED_BYTE,m6);else D.texImage2D(A6+p6,0,D.RGBA,1,1,0,D.RGBA,D.UNSIGNED_BYTE,m6);return g6}let s={};s[D.TEXTURE_2D]=U6(D.TEXTURE_2D,D.TEXTURE_2D,1),s[D.TEXTURE_CUBE_MAP]=U6(D.TEXTURE_CUBE_MAP,D.TEXTURE_CUBE_MAP_POSITIVE_X,6),s[D.TEXTURE_2D_ARRAY]=U6(D.TEXTURE_2D_ARRAY,D.TEXTURE_2D_ARRAY,1,1),s[D.TEXTURE_3D]=U6(D.TEXTURE_3D,D.TEXTURE_3D,1,1),K.setClear(0,0,0,1),M.setClear(1),J.setClear(0),e(D.DEPTH_TEST),M.setFunc(V$),Z6(!1),Y6(q$),e(D.CULL_FACE),n(q5);function e(r){if(H[r]!==!0)D.enable(r),H[r]=!0}function p(r){if(H[r]!==!1)D.disable(r),H[r]=!1}function b(r,A6){if(W[r]!==A6){if(D.bindFramebuffer(r,A6),W[r]=A6,r===D.DRAW_FRAMEBUFFER)W[D.FRAMEBUFFER]=A6;if(r===D.FRAMEBUFFER)W[D.DRAW_FRAMEBUFFER]=A6;return!0}return!1}function G6(r,A6){let F6=C,f6=!1;if(r){if(F6=B.get(A6),F6===void 0)F6=[],B.set(A6,F6);let m6=r.textures;if(F6.length!==m6.length||F6[0]!==D.COLOR_ATTACHMENT0){for(let g6=0,p6=m6.length;g6<p6;g6++)F6[g6]=D.COLOR_ATTACHMENT0+g6;F6.length=m6.length,f6=!0}}else if(F6[0]!==D.BACK)F6[0]=D.BACK,f6=!0;if(f6)D.drawBuffers(F6)}function M6(r){if(R!==r)return D.useProgram(r),R=r,!0;return!1}let w6={[L2]:D.FUNC_ADD,[UN]:D.FUNC_SUBTRACT,[CN]:D.FUNC_REVERSE_SUBTRACT};w6[BN]=D.MIN,w6[FN]=D.MAX;let d6={[ON]:D.ZERO,[Z5]:D.ONE,[RN]:D.SRC_COLOR,[_N]:D.SRC_ALPHA,[kN]:D.SRC_ALPHA_SATURATE,[VN]:D.DST_COLOR,[PN]:D.DST_ALPHA,[qN]:D.ONE_MINUS_SRC_COLOR,[c5]:D.ONE_MINUS_SRC_ALPHA,[IN]:D.ONE_MINUS_DST_COLOR,[AN]:D.ONE_MINUS_DST_ALPHA,[TN]:D.CONSTANT_COLOR,[zN]:D.ONE_MINUS_CONSTANT_COLOR,[SN]:D.CONSTANT_ALPHA,[wN]:D.ONE_MINUS_CONSTANT_ALPHA};function n(r,A6,F6,f6,m6,g6,p6,r6,t6,L7){if(r===q5){if(U===!0)p(D.BLEND),U=!1;return}if(U===!1)e(D.BLEND),U=!0;if(r!==d5){if(r!==E||L7!==T){if(O!==L2||I!==L2)D.blendEquation(D.FUNC_ADD),O=L2,I=L2;if(L7)switch(r){case d0:D.blendFuncSeparate(D.ONE,D.ONE_MINUS_SRC_ALPHA,D.ONE,D.ONE_MINUS_SRC_ALPHA);break;case _$:D.blendFunc(D.ONE,D.ONE);break;case P$:D.blendFuncSeparate(D.ZERO,D.ONE_MINUS_SRC_COLOR,D.ZERO,D.ONE);break;case A$:D.blendFuncSeparate(D.DST_COLOR,D.ONE_MINUS_SRC_ALPHA,D.ZERO,D.ONE);break;default:f7("WebGLState: Invalid blending: ",r);break}else switch(r){case d0:D.blendFuncSeparate(D.SRC_ALPHA,D.ONE_MINUS_SRC_ALPHA,D.ONE,D.ONE_MINUS_SRC_ALPHA);break;case _$:D.blendFuncSeparate(D.SRC_ALPHA,D.ONE,D.ONE,D.ONE);break;case P$:f7("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case A$:f7("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:f7("WebGLState: Invalid blending: ",r);break}_=null,F=null,q=null,G=null,P.set(0,0,0),k=0,E=r,T=L7}return}if(m6=m6||A6,g6=g6||F6,p6=p6||f6,A6!==O||m6!==I)D.blendEquationSeparate(w6[A6],w6[m6]),O=A6,I=m6;if(F6!==_||f6!==F||g6!==q||p6!==G)D.blendFuncSeparate(d6[F6],d6[f6],d6[g6],d6[p6]),_=F6,F=f6,q=g6,G=p6;if(r6.equals(P)===!1||t6!==k)D.blendColor(r6.r,r6.g,r6.b,t6),P.copy(r6),k=t6;E=r,T=!1}function H6(r,A6){r.side===V3?p(D.CULL_FACE):e(D.CULL_FACE);let F6=r.side===c3;if(A6)F6=!F6;Z6(F6),r.blending===d0&&r.transparent===!1?n(q5):n(r.blending,r.blendEquation,r.blendSrc,r.blendDst,r.blendEquationAlpha,r.blendSrcAlpha,r.blendDstAlpha,r.blendColor,r.blendAlpha,r.premultipliedAlpha),M.setFunc(r.depthFunc),M.setTest(r.depthTest),M.setMask(r.depthWrite),K.setMask(r.colorWrite);let f6=r.stencilWrite;if(J.setTest(f6),f6)J.setMask(r.stencilWriteMask),J.setFunc(r.stencilFunc,r.stencilRef,r.stencilFuncMask),J.setOp(r.stencilFail,r.stencilZFail,r.stencilZPass);J6(r.polygonOffset,r.polygonOffsetFactor,r.polygonOffsetUnits),r.alphaToCoverage===!0?e(D.SAMPLE_ALPHA_TO_COVERAGE):p(D.SAMPLE_ALPHA_TO_COVERAGE)}function Z6(r){if(V!==r){if(r)D.frontFace(D.CW);else D.frontFace(D.CCW);V=r}}function Y6(r){if(r!==GN){if(e(D.CULL_FACE),r!==S)if(r===q$)D.cullFace(D.BACK);else if(r===EN)D.cullFace(D.FRONT);else D.cullFace(D.FRONT_AND_BACK)}else p(D.CULL_FACE);S=r}function N6(r){if(r!==A){if(u)D.lineWidth(r);A=r}}function J6(r,A6,F6){if(r){if(e(D.POLYGON_OFFSET_FILL),z!==A6||h!==F6){if(z=A6,h=F6,M.getReversed())A6=-A6,F6=-F6;D.polygonOffset(A6,F6)}}else p(D.POLYGON_OFFSET_FILL)}function m(r){if(r)e(D.SCISSOR_TEST);else p(D.SCISSOR_TEST)}function K6(r){if(r===void 0)r=D.TEXTURE0+v-1;if(x!==r)D.activeTexture(r),x=r}function f(r,A6,F6){if(F6===void 0)if(x===null)F6=D.TEXTURE0+v-1;else F6=x;let f6=j[F6];if(f6===void 0)f6={type:void 0,texture:void 0},j[F6]=f6;if(f6.type!==r||f6.texture!==A6){if(x!==F6)D.activeTexture(F6),x=F6;D.bindTexture(r,A6||s[r]),f6.type=r,f6.texture=A6}}function R6(){let r=j[x];if(r!==void 0&&r.type!==void 0)D.bindTexture(r.type,null),r.type=void 0,r.texture=void 0}function T6(){try{D.compressedTexImage2D(...arguments)}catch(r){f7("WebGLState:",r)}}function b6(){try{D.compressedTexImage3D(...arguments)}catch(r){f7("WebGLState:",r)}}function $6(){try{D.texSubImage2D(...arguments)}catch(r){f7("WebGLState:",r)}}function _6(){try{D.texSubImage3D(...arguments)}catch(r){f7("WebGLState:",r)}}function B6(){try{D.compressedTexSubImage2D(...arguments)}catch(r){f7("WebGLState:",r)}}function h6(){try{D.compressedTexSubImage3D(...arguments)}catch(r){f7("WebGLState:",r)}}function a6(){try{D.texStorage2D(...arguments)}catch(r){f7("WebGLState:",r)}}function g(){try{D.texStorage3D(...arguments)}catch(r){f7("WebGLState:",r)}}function w(){try{D.texImage2D(...arguments)}catch(r){f7("WebGLState:",r)}}function D6(){try{D.texImage3D(...arguments)}catch(r){f7("WebGLState:",r)}}function V6(r){if(Z[r]!==void 0)return Z[r];else return D.getParameter(r)}function E6(r,A6){if(Z[r]!==A6)D.pixelStorei(r,A6),Z[r]=A6}function S6(r){if(o.equals(r)===!1)D.scissor(r.x,r.y,r.z,r.w),o.copy(r)}function k6(r){if(a.equals(r)===!1)D.viewport(r.x,r.y,r.z,r.w),a.copy(r)}function C6(r,A6){let F6=Q.get(A6);if(F6===void 0)F6=new WeakMap,Q.set(A6,F6);let f6=F6.get(r);if(f6===void 0)f6=D.getUniformBlockIndex(A6,r.name),D.uniformBlockBinding(A6,f6,f6),F6.set(r,f6)}function W6(r,A6,F6){let m6=Q.get(A6).get(r);if(L[m6]!==F6)D.bindBufferBase(D.UNIFORM_BUFFER,m6,F6),L[m6]=F6}function P6(){D.disable(D.BLEND),D.disable(D.CULL_FACE),D.disable(D.DEPTH_TEST),D.disable(D.POLYGON_OFFSET_FILL),D.disable(D.SCISSOR_TEST),D.disable(D.STENCIL_TEST),D.disable(D.SAMPLE_ALPHA_TO_COVERAGE),D.blendEquation(D.FUNC_ADD),D.blendFunc(D.ONE,D.ZERO),D.blendFuncSeparate(D.ONE,D.ZERO,D.ONE,D.ZERO),D.blendColor(0,0,0,0),D.colorMask(!0,!0,!0,!0),D.clearColor(0,0,0,0),D.depthMask(!0),D.depthFunc(D.LESS),M.setReversed(!1),D.clearDepth(1),D.stencilMask(4294967295),D.stencilFunc(D.ALWAYS,0,4294967295),D.stencilOp(D.KEEP,D.KEEP,D.KEEP),D.clearStencil(0),D.cullFace(D.BACK),D.frontFace(D.CCW),D.polygonOffset(0,0),D.activeTexture(D.TEXTURE0),D.bindFramebuffer(D.FRAMEBUFFER,null),D.bindFramebuffer(D.DRAW_FRAMEBUFFER,null),D.bindFramebuffer(D.READ_FRAMEBUFFER,null),D.useProgram(null),D.lineWidth(1),D.scissor(0,0,D.canvas.width,D.canvas.height),D.viewport(0,0,D.canvas.width,D.canvas.height),D.pixelStorei(D.PACK_ALIGNMENT,4),D.pixelStorei(D.UNPACK_ALIGNMENT,4),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,!1),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),D.pixelStorei(D.UNPACK_COLORSPACE_CONVERSION_WEBGL,D.BROWSER_DEFAULT_WEBGL),D.pixelStorei(D.PACK_ROW_LENGTH,0),D.pixelStorei(D.PACK_SKIP_PIXELS,0),D.pixelStorei(D.PACK_SKIP_ROWS,0),D.pixelStorei(D.UNPACK_ROW_LENGTH,0),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,0),D.pixelStorei(D.UNPACK_SKIP_PIXELS,0),D.pixelStorei(D.UNPACK_SKIP_ROWS,0),D.pixelStorei(D.UNPACK_SKIP_IMAGES,0),H={},Z={},x=null,j={},W={},L={},B=new WeakMap,C=[],R=null,U=!1,E=null,O=null,_=null,F=null,I=null,q=null,G=null,P=new A7(0,0,0),k=0,T=!1,V=null,S=null,A=null,z=null,h=null,o.set(0,0,D.canvas.width,D.canvas.height),a.set(0,0,D.canvas.width,D.canvas.height),K.reset(),M.reset(),J.reset()}return{buffers:{color:K,depth:M,stencil:J},enable:e,disable:p,bindFramebuffer:b,drawBuffers:G6,useProgram:M6,setBlending:n,setMaterial:H6,setFlipSided:Z6,setCullFace:Y6,setLineWidth:N6,setPolygonOffset:J6,setScissorTest:m,activeTexture:K6,bindTexture:f,unbindTexture:R6,compressedTexImage2D:T6,compressedTexImage3D:b6,texImage2D:w,texImage3D:D6,pixelStorei:E6,getParameter:V6,updateUBOMapping:C6,uniformBlockBinding:W6,texStorage2D:a6,texStorage3D:g,texSubImage2D:$6,texSubImage3D:_6,compressedTexSubImage2D:B6,compressedTexSubImage3D:h6,scissor:S6,viewport:k6,reset:P6}}function MW(D,$,Y,X,N,K,M){let J=$.has("WEBGL_multisampled_render_to_texture")?$.get("WEBGL_multisampled_render_to_texture"):null,L=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),Q=new x7,H=new WeakMap,Z=new Set,W,B=new WeakMap,C=new Set,R=new FinalizationRegistry((g)=>C.delete(g)),U=!1;try{U=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(g){}function E(g,w){return U?new OffscreenCanvas(g,w):p0("canvas")}function O(g,w,D6){let V6=1,E6=a6(g);if(E6.width>D6||E6.height>D6)V6=D6/Math.max(E6.width,E6.height);if(V6<1)if(typeof HTMLImageElement<"u"&&g instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&g instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&g instanceof ImageBitmap||typeof VideoFrame<"u"&&g instanceof VideoFrame){let S6=Math.floor(V6*E6.width),k6=Math.floor(V6*E6.height);if(W===void 0)W=E(S6,k6);let C6=w?E(S6,k6):W;return C6.width=S6,C6.height=k6,C6.getContext("2d").drawImage(g,0,0,S6,k6),S7("WebGLRenderer: Texture has been resized from ("+E6.width+"x"+E6.height+") to ("+S6+"x"+k6+")."),C6}else{if("data"in g)S7("WebGLRenderer: Image in DataTexture is too big ("+E6.width+"x"+E6.height+").");return g}return g}function _(g){return g.generateMipmaps}function F(g){D.generateMipmap(g)}function I(g){if(g.isWebGLCubeRenderTarget)return D.TEXTURE_CUBE_MAP;if(g.isWebGL3DRenderTarget)return D.TEXTURE_3D;if(g.isWebGLArrayRenderTarget||g.isCompressedArrayTexture)return D.TEXTURE_2D_ARRAY;return D.TEXTURE_2D}function q(g,w,D6,V6,E6,S6=!1){if(g!==null){if(D[g]!==void 0)return D[g];S7("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+g+"'")}let k6;if(V6){if(k6=$.get("EXT_texture_norm16"),!k6)S7("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let C6=w;if(w===D.RED){if(D6===D.FLOAT)C6=D.R32F;if(D6===D.HALF_FLOAT)C6=D.R16F;if(D6===D.UNSIGNED_BYTE)C6=D.R8;if(D6===D.UNSIGNED_SHORT&&k6)C6=k6.R16_EXT;if(D6===D.SHORT&&k6)C6=k6.R16_SNORM_EXT}if(w===D.RED_INTEGER){if(D6===D.UNSIGNED_BYTE)C6=D.R8UI;if(D6===D.UNSIGNED_SHORT)C6=D.R16UI;if(D6===D.UNSIGNED_INT)C6=D.R32UI;if(D6===D.BYTE)C6=D.R8I;if(D6===D.SHORT)C6=D.R16I;if(D6===D.INT)C6=D.R32I}if(w===D.RG){if(D6===D.FLOAT)C6=D.RG32F;if(D6===D.HALF_FLOAT)C6=D.RG16F;if(D6===D.UNSIGNED_BYTE)C6=D.RG8;if(D6===D.UNSIGNED_SHORT&&k6)C6=k6.RG16_EXT;if(D6===D.SHORT&&k6)C6=k6.RG16_SNORM_EXT}if(w===D.RG_INTEGER){if(D6===D.UNSIGNED_BYTE)C6=D.RG8UI;if(D6===D.UNSIGNED_SHORT)C6=D.RG16UI;if(D6===D.UNSIGNED_INT)C6=D.RG32UI;if(D6===D.BYTE)C6=D.RG8I;if(D6===D.SHORT)C6=D.RG16I;if(D6===D.INT)C6=D.RG32I}if(w===D.RGB_INTEGER){if(D6===D.UNSIGNED_BYTE)C6=D.RGB8UI;if(D6===D.UNSIGNED_SHORT)C6=D.RGB16UI;if(D6===D.UNSIGNED_INT)C6=D.RGB32UI;if(D6===D.BYTE)C6=D.RGB8I;if(D6===D.SHORT)C6=D.RGB16I;if(D6===D.INT)C6=D.RGB32I}if(w===D.RGBA_INTEGER){if(D6===D.UNSIGNED_BYTE)C6=D.RGBA8UI;if(D6===D.UNSIGNED_SHORT)C6=D.RGBA16UI;if(D6===D.UNSIGNED_INT)C6=D.RGBA32UI;if(D6===D.BYTE)C6=D.RGBA8I;if(D6===D.SHORT)C6=D.RGBA16I;if(D6===D.INT)C6=D.RGBA32I}if(w===D.RGB){if(D6===D.UNSIGNED_SHORT&&k6)C6=k6.RGB16_EXT;if(D6===D.SHORT&&k6)C6=k6.RGB16_SNORM_EXT;if(D6===D.UNSIGNED_INT_5_9_9_9_REV)C6=D.RGB9_E5;if(D6===D.UNSIGNED_INT_10F_11F_11F_REV)C6=D.R11F_G11F_B10F}if(w===D.RGBA){let W6=S6?UY:o7.getTransfer(E6);if(D6===D.FLOAT)C6=D.RGBA32F;if(D6===D.HALF_FLOAT)C6=D.RGBA16F;if(D6===D.UNSIGNED_BYTE)C6=W6===Q3?D.SRGB8_ALPHA8:D.RGBA8;if(D6===D.UNSIGNED_SHORT&&k6)C6=k6.RGBA16_EXT;if(D6===D.SHORT&&k6)C6=k6.RGBA16_SNORM_EXT;if(D6===D.UNSIGNED_SHORT_4_4_4_4)C6=D.RGBA4;if(D6===D.UNSIGNED_SHORT_5_5_5_1)C6=D.RGB5_A1}if(C6===D.R16F||C6===D.R32F||C6===D.RG16F||C6===D.RG32F||C6===D.RGBA16F||C6===D.RGBA32F)$.get("EXT_color_buffer_float");return C6}function G(g,w){let D6;if(g){if(w===null||w===W2||w===w2)D6=D.DEPTH24_STENCIL8;else if(w===P5)D6=D.DEPTH32F_STENCIL8;else if(w===s0)D6=D.DEPTH24_STENCIL8,S7("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(w===null||w===W2||w===w2)D6=D.DEPTH_COMPONENT24;else if(w===P5)D6=D.DEPTH_COMPONENT32F;else if(w===s0)D6=D.DEPTH_COMPONENT16;return D6}function P(g,w){if(_(g)===!0||g.isFramebufferTexture&&g.minFilter!==_5&&g.minFilter!==Z3)return Math.log2(Math.max(w.width,w.height))+1;else if(g.mipmaps.length>0)return g.mipmaps.length;else if(g.isCompressedTexture&&Array.isArray(g.image))return w.mipmaps.length;else return 1}function k(g){let w=new WeakRef(g);X.get(g).__ref=w,C.add(w),R.register(g,w,w)}function T(g){let w=X.get(g).__ref;if(w===void 0)return;C.delete(w),R.unregister(w)}function V(g){A(g.target)}function S(g){z(g.target)}function A(g){if(g.removeEventListener("dispose",V),T(g),v(g),g.isVideoTexture)H.delete(g);if(g.isHTMLTexture)Z.delete(g)}function z(g){g.removeEventListener("dispose",S),T(g),t(g)}function h(){for(let g of C){let w=g.deref();if(w===void 0)continue;if(w.isRenderTarget===!0)z(w);else A(w)}C.clear(),Z.clear()}function v(g){let w=X.get(g);if(w.__webglInit===void 0)return;let D6=g.source,V6=B.get(D6);if(V6){let E6=V6[w.__cacheKey];if(E6.usedTimes--,E6.usedTimes===0)u(g);if(Object.keys(V6).length===0)B.delete(D6)}X.remove(g)}function u(g){let w=X.get(g);D.deleteTexture(w.__webglTexture);let D6=g.source,V6=B.get(D6);delete V6[w.__cacheKey],M.memory.textures--}function t(g){let w=X.get(g);if(w.__depthDisposeCallback)w.__depthDisposeCallback();let D6=g.depthTexture;if(D6&&D6.renderTarget===g)A(D6);if(g.isWebGLCubeRenderTarget)for(let E6=0;E6<6;E6++){if(Array.isArray(w.__webglFramebuffer[E6]))for(let S6=0;S6<w.__webglFramebuffer[E6].length;S6++)D.deleteFramebuffer(w.__webglFramebuffer[E6][S6]);else D.deleteFramebuffer(w.__webglFramebuffer[E6]);if(w.__webglDepthbuffer)D.deleteRenderbuffer(w.__webglDepthbuffer[E6])}else{if(Array.isArray(w.__webglFramebuffer))for(let E6=0;E6<w.__webglFramebuffer.length;E6++)D.deleteFramebuffer(w.__webglFramebuffer[E6]);else D.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer)D.deleteRenderbuffer(w.__webglDepthbuffer);if(w.__webglMultisampledFramebuffer)D.deleteFramebuffer(w.__webglMultisampledFramebuffer);if(w.__webglColorRenderbuffer){for(let E6=0;E6<w.__webglColorRenderbuffer.length;E6++)if(w.__webglColorRenderbuffer[E6])D.deleteRenderbuffer(w.__webglColorRenderbuffer[E6])}if(w.__webglDepthRenderbuffer)D.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let V6=g.textures;for(let E6=0,S6=V6.length;E6<S6;E6++){let k6=X.get(V6[E6]);if(k6.__webglTexture)D.deleteTexture(k6.__webglTexture),M.memory.textures--;X.remove(V6[E6])}X.remove(g)}let d=0;function x(){d=0}function j(){return d}function l(g){d=g}function c(){let g=d;if(g>=N.maxTextures)S7("WebGLTextures: Trying to use "+(g+1)+" texture units while this GPU supports only "+N.maxTextures);return d+=1,g}function o(g){let w=[];return w.push(g.wrapS),w.push(g.wrapT),w.push(g.wrapR||0),w.push(g.magFilter),w.push(g.minFilter),w.push(g.anisotropy),w.push(g.internalFormat),w.push(g.format),w.push(g.type),w.push(g.generateMipmaps),w.push(g.mipmapsAutoUpdate),w.push(g.premultiplyAlpha),w.push(g.flipY),w.push(g.unpackAlignment),w.push(g.colorSpace),w.join()}function a(g,w){let D6=X.get(g);if(g.isVideoTexture)B6(g);if(g.isRenderTargetTexture===!1&&g.isExternalTexture!==!0&&g.version>0&&D6.__version!==g.version){let V6=g.image;if(V6===null)S7("WebGLRenderer: Texture marked for update but no image data found.");else if(V6.complete===!1)S7("WebGLRenderer: Texture marked for update but image is incomplete");else{H6(D6,g,w);return}}else if(g.isExternalTexture)D6.__webglTexture=g.sourceTexture?g.sourceTexture:null;Y.bindTexture(D.TEXTURE_2D,D6.__webglTexture,D.TEXTURE0+w)}function U6(g,w){let D6=X.get(g);if(g.isRenderTargetTexture===!1&&g.version>0&&D6.__version!==g.version){H6(D6,g,w);return}else if(g.isExternalTexture)D6.__webglTexture=g.sourceTexture?g.sourceTexture:null;Y.bindTexture(D.TEXTURE_2D_ARRAY,D6.__webglTexture,D.TEXTURE0+w)}function s(g,w){let D6=X.get(g);if(g.isRenderTargetTexture===!1&&g.version>0&&D6.__version!==g.version){H6(D6,g,w);return}Y.bindTexture(D.TEXTURE_3D,D6.__webglTexture,D.TEXTURE0+w)}function e(g,w){let D6=X.get(g);if(g.version>0&&D6.__version!==g.version){Z6(D6,g,w);return}Y.bindTexture(D.TEXTURE_CUBE_MAP,D6.__webglTexture,D.TEXTURE0+w)}let p={[Q2]:D.REPEAT,[n5]:D.CLAMP_TO_EDGE,[pN]:D.MIRRORED_REPEAT},b={[_5]:D.NEAREST,[lN]:D.NEAREST_MIPMAP_NEAREST,[o0]:D.NEAREST_MIPMAP_LINEAR,[Z3]:D.LINEAR,[sD]:D.LINEAR_MIPMAP_NEAREST,[n3]:D.LINEAR_MIPMAP_LINEAR},G6={[tN]:D.NEVER,[FY]:D.ALWAYS,[eN]:D.LESS,[CY]:D.LEQUAL,[D8]:D.EQUAL,[BY]:D.GEQUAL,[$8]:D.GREATER,[Y8]:D.NOTEQUAL};function M6(g,w){if(w.type===P5&&$.has("OES_texture_float_linear")===!1&&(w.magFilter===Z3||w.magFilter===sD||w.magFilter===o0||w.magFilter===n3||w.minFilter===Z3||w.minFilter===sD||w.minFilter===o0||w.minFilter===n3))S7("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(D.texParameteri(g,D.TEXTURE_WRAP_S,p[w.wrapS]),D.texParameteri(g,D.TEXTURE_WRAP_T,p[w.wrapT]),g===D.TEXTURE_3D||g===D.TEXTURE_2D_ARRAY)D.texParameteri(g,D.TEXTURE_WRAP_R,p[w.wrapR]);if(D.texParameteri(g,D.TEXTURE_MAG_FILTER,b[w.magFilter]),D.texParameteri(g,D.TEXTURE_MIN_FILTER,b[w.minFilter]),w.compareFunction)D.texParameteri(g,D.TEXTURE_COMPARE_MODE,D.COMPARE_REF_TO_TEXTURE),D.texParameteri(g,D.TEXTURE_COMPARE_FUNC,G6[w.compareFunction]);if($.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===_5)return;if(w.minFilter!==o0&&w.minFilter!==n3)return;if(w.type===P5&&$.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||X.get(w).__currentAnisotropy){let D6=$.get("EXT_texture_filter_anisotropic");D.texParameterf(g,D6.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,N.getMaxAnisotropy())),X.get(w).__currentAnisotropy=w.anisotropy}}}function w6(g,w){let D6=!1;if(g.__webglInit===void 0)g.__webglInit=!0,w.addEventListener("dispose",V),k(w);let V6=w.source,E6=B.get(V6);if(E6===void 0)E6={},B.set(V6,E6);let S6=o(w);if(S6!==g.__cacheKey){if(E6[S6]===void 0)E6[S6]={texture:D.createTexture(),usedTimes:0},M.memory.textures++,D6=!0;E6[S6].usedTimes++;let k6=E6[g.__cacheKey];if(k6!==void 0){if(E6[g.__cacheKey].usedTimes--,k6.usedTimes===0)u(w)}g.__cacheKey=S6,g.__webglTexture=E6[S6].texture}return D6}function d6(g,w,D6){return Math.floor(Math.floor(g/D6)/w)}function n(g,w,D6,V6){let S6=g.updateRanges;if(S6.length===0)Y.texSubImage2D(D.TEXTURE_2D,0,0,0,w.width,w.height,D6,V6,w.data);else{S6.sort((r,A6)=>r.start-A6.start);let k6=0;for(let r=1;r<S6.length;r++){let A6=S6[k6],F6=S6[r],f6=A6.start+A6.count,m6=d6(F6.start,w.width,4),g6=d6(A6.start,w.width,4);if(F6.start<=f6+1&&m6===g6&&d6(F6.start+F6.count-1,w.width,4)===m6)A6.count=Math.max(A6.count,F6.start+F6.count-A6.start);else++k6,S6[k6]=F6}S6.length=k6+1;let C6=Y.getParameter(D.UNPACK_ROW_LENGTH),W6=Y.getParameter(D.UNPACK_SKIP_PIXELS),P6=Y.getParameter(D.UNPACK_SKIP_ROWS);Y.pixelStorei(D.UNPACK_ROW_LENGTH,w.width);for(let r=0,A6=S6.length;r<A6;r++){let F6=S6[r],f6=Math.floor(F6.start/4),m6=Math.ceil(F6.count/4),g6=f6%w.width,p6=Math.floor(f6/w.width),r6=m6,t6=1;Y.pixelStorei(D.UNPACK_SKIP_PIXELS,g6),Y.pixelStorei(D.UNPACK_SKIP_ROWS,p6),Y.texSubImage2D(D.TEXTURE_2D,0,g6,p6,r6,1,D6,V6,w.data)}g.clearUpdateRanges(),Y.pixelStorei(D.UNPACK_ROW_LENGTH,C6),Y.pixelStorei(D.UNPACK_SKIP_PIXELS,W6),Y.pixelStorei(D.UNPACK_SKIP_ROWS,P6)}}function H6(g,w,D6){let V6=D.TEXTURE_2D;if(w.isDataArrayTexture||w.isCompressedArrayTexture)V6=D.TEXTURE_2D_ARRAY;if(w.isData3DTexture)V6=D.TEXTURE_3D;let E6=w6(g,w),S6=w.source;Y.bindTexture(V6,g.__webglTexture,D.TEXTURE0+D6);let k6=X.get(S6);if(S6.version!==k6.__version||E6===!0){if(Y.activeTexture(D.TEXTURE0+D6),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let t6=o7.getPrimaries(o7.workingColorSpace),L7=w.colorSpace===v2?null:o7.getPrimaries(w.colorSpace),O7=w.colorSpace===v2||t6===L7?D.NONE:D.BROWSER_DEFAULT_WEBGL;Y.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,w.flipY),Y.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),Y.pixelStorei(D.UNPACK_COLORSPACE_CONVERSION_WEBGL,O7)}Y.pixelStorei(D.UNPACK_ALIGNMENT,w.unpackAlignment);let W6=O(w.image,!1,N.maxTextureSize);W6=h6(w,W6);let P6=K.convert(w.format,w.colorSpace),r=K.convert(w.type),A6=q(w.internalFormat,P6,r,w.normalized,w.colorSpace,w.isVideoTexture);M6(V6,w);let F6,f6=w.mipmaps,m6=w.isVideoTexture!==!0,g6=k6.__version===void 0||E6===!0,p6=S6.dataReady,r6=P(w,W6);if(w.isDepthTexture){if(A6=G(w.format===Z2,w.type),g6)if(m6)Y.texStorage2D(D.TEXTURE_2D,1,A6,W6.width,W6.height);else Y.texImage2D(D.TEXTURE_2D,0,A6,W6.width,W6.height,0,P6,r,null)}else if(w.isDataTexture)if(f6.length>0){if(m6&&g6)Y.texStorage2D(D.TEXTURE_2D,r6,A6,f6[0].width,f6[0].height);for(let t6=0,L7=f6.length;t6<L7;t6++)if(F6=f6[t6],m6){if(p6)Y.texSubImage2D(D.TEXTURE_2D,t6,0,0,F6.width,F6.height,P6,r,F6.data)}else Y.texImage2D(D.TEXTURE_2D,t6,A6,F6.width,F6.height,0,P6,r,F6.data);w.generateMipmaps=!1}else if(m6){if(g6)Y.texStorage2D(D.TEXTURE_2D,r6,A6,W6.width,W6.height);if(p6)n(w,W6,P6,r)}else Y.texImage2D(D.TEXTURE_2D,0,A6,W6.width,W6.height,0,P6,r,W6.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){if(m6&&g6)Y.texStorage3D(D.TEXTURE_2D_ARRAY,r6,A6,f6[0].width,f6[0].height,W6.depth);for(let t6=0,L7=f6.length;t6<L7;t6++)if(F6=f6[t6],w.format!==q3)if(P6!==null)if(m6){if(p6)if(w.layerUpdates.size>0){let O7=lY(F6.width,F6.height,w.format,w.type);for(let D7 of w.layerUpdates){let c6=F6.data.subarray(D7*O7/F6.data.BYTES_PER_ELEMENT,(D7+1)*O7/F6.data.BYTES_PER_ELEMENT);Y.compressedTexSubImage3D(D.TEXTURE_2D_ARRAY,t6,0,0,D7,F6.width,F6.height,1,P6,c6)}}else Y.compressedTexSubImage3D(D.TEXTURE_2D_ARRAY,t6,0,0,0,F6.width,F6.height,W6.depth,P6,F6.data)}else Y.compressedTexImage3D(D.TEXTURE_2D_ARRAY,t6,A6,F6.width,F6.height,W6.depth,0,F6.data,0,0);else S7("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(m6){if(p6)Y.texSubImage3D(D.TEXTURE_2D_ARRAY,t6,0,0,0,F6.width,F6.height,W6.depth,P6,r,F6.data)}else Y.texImage3D(D.TEXTURE_2D_ARRAY,t6,A6,F6.width,F6.height,W6.depth,0,P6,r,F6.data);if(w.layerUpdates.size>0)w.clearLayerUpdates()}else{if(m6&&g6)Y.texStorage2D(D.TEXTURE_2D,r6,A6,f6[0].width,f6[0].height);for(let t6=0,L7=f6.length;t6<L7;t6++)if(F6=f6[t6],w.format!==q3)if(P6!==null)if(m6){if(p6)Y.compressedTexSubImage2D(D.TEXTURE_2D,t6,0,0,F6.width,F6.height,P6,F6.data)}else Y.compressedTexImage2D(D.TEXTURE_2D,t6,A6,F6.width,F6.height,0,F6.data);else S7("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(m6){if(p6)Y.texSubImage2D(D.TEXTURE_2D,t6,0,0,F6.width,F6.height,P6,r,F6.data)}else Y.texImage2D(D.TEXTURE_2D,t6,A6,F6.width,F6.height,0,P6,r,F6.data)}else if(w.isDataArrayTexture)if(m6){if(g6)Y.texStorage3D(D.TEXTURE_2D_ARRAY,r6,A6,W6.width,W6.height,W6.depth);if(p6)if(w.layerUpdates.size>0){let t6=lY(W6.width,W6.height,w.format,w.type);for(let L7 of w.layerUpdates){let O7=W6.data.subarray(L7*t6/W6.data.BYTES_PER_ELEMENT,(L7+1)*t6/W6.data.BYTES_PER_ELEMENT);Y.texSubImage3D(D.TEXTURE_2D_ARRAY,0,0,0,L7,W6.width,W6.height,1,P6,r,O7)}w.clearLayerUpdates()}else Y.texSubImage3D(D.TEXTURE_2D_ARRAY,0,0,0,0,W6.width,W6.height,W6.depth,P6,r,W6.data)}else Y.texImage3D(D.TEXTURE_2D_ARRAY,0,A6,W6.width,W6.height,W6.depth,0,P6,r,W6.data);else if(w.isData3DTexture)if(m6){if(g6)Y.texStorage3D(D.TEXTURE_3D,r6,A6,W6.width,W6.height,W6.depth);if(p6)Y.texSubImage3D(D.TEXTURE_3D,0,0,0,0,W6.width,W6.height,W6.depth,P6,r,W6.data)}else Y.texImage3D(D.TEXTURE_3D,0,A6,W6.width,W6.height,W6.depth,0,P6,r,W6.data);else if(w.isFramebufferTexture){if(g6)if(m6)Y.texStorage2D(D.TEXTURE_2D,r6,A6,W6.width,W6.height);else{let{width:t6,height:L7}=W6;for(let O7=0;O7<r6;O7++)Y.texImage2D(D.TEXTURE_2D,O7,A6,t6,L7,0,P6,r,null),t6>>=1,L7>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in D){let t6=D.canvas;if(!t6.hasAttribute("layoutsubtree"))t6.setAttribute("layoutsubtree","true");if(W6.parentNode!==t6){t6.appendChild(W6),Z.add(w),t6.onpaint=(L7)=>{let O7=L7.changedElements;for(let D7 of Z)if(O7.includes(D7.image))D7.needsUpdate=!0},t6.requestPaint();return}if(D.texElementImage2D.length===3)D.texElementImage2D(D.TEXTURE_2D,D.RGBA8,W6);else{let{RGBA:O7,RGBA:D7,UNSIGNED_BYTE:c6}=D;D.texElementImage2D(D.TEXTURE_2D,0,O7,D7,c6,W6)}D.texParameteri(D.TEXTURE_2D,D.TEXTURE_MIN_FILTER,D.LINEAR),D.texParameteri(D.TEXTURE_2D,D.TEXTURE_WRAP_S,D.CLAMP_TO_EDGE),D.texParameteri(D.TEXTURE_2D,D.TEXTURE_WRAP_T,D.CLAMP_TO_EDGE)}}else if(f6.length>0){if(m6&&g6){let t6=a6(f6[0]);Y.texStorage2D(D.TEXTURE_2D,r6,A6,t6.width,t6.height)}for(let t6=0,L7=f6.length;t6<L7;t6++)if(F6=f6[t6],m6){if(p6)Y.texSubImage2D(D.TEXTURE_2D,t6,0,0,P6,r,F6)}else Y.texImage2D(D.TEXTURE_2D,t6,A6,P6,r,F6);w.generateMipmaps=!1}else if(m6){if(g6){let t6=a6(W6);Y.texStorage2D(D.TEXTURE_2D,r6,A6,t6.width,t6.height)}if(p6)Y.texSubImage2D(D.TEXTURE_2D,0,0,0,P6,r,W6)}else Y.texImage2D(D.TEXTURE_2D,0,A6,P6,r,W6);if(_(w)&&w.mipmapsAutoUpdate===!0)F(V6);if(k6.__version=S6.version,w.onUpdate)w.onUpdate(w)}g.__version=w.version}function Z6(g,w,D6){if(w.image.length!==6)return;let V6=w6(g,w),E6=w.source;Y.bindTexture(D.TEXTURE_CUBE_MAP,g.__webglTexture,D.TEXTURE0+D6);let S6=X.get(E6);if(E6.version!==S6.__version||V6===!0){Y.activeTexture(D.TEXTURE0+D6);let k6=o7.getPrimaries(o7.workingColorSpace),C6=w.colorSpace===v2?null:o7.getPrimaries(w.colorSpace),W6=w.colorSpace===v2||k6===C6?D.NONE:D.BROWSER_DEFAULT_WEBGL;Y.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,w.flipY),Y.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),Y.pixelStorei(D.UNPACK_ALIGNMENT,w.unpackAlignment),Y.pixelStorei(D.UNPACK_COLORSPACE_CONVERSION_WEBGL,W6);let P6=w.isCompressedTexture||w.image[0].isCompressedTexture,r=w.image[0]&&w.image[0].isDataTexture,A6=[];for(let D7=0;D7<6;D7++){if(!P6&&!r)A6[D7]=O(w.image[D7],!0,N.maxCubemapSize);else A6[D7]=r?w.image[D7].image:w.image[D7];A6[D7]=h6(w,A6[D7])}let F6=A6[0],f6=K.convert(w.format,w.colorSpace),m6=K.convert(w.type),g6=q(w.internalFormat,f6,m6,w.normalized,w.colorSpace),p6=w.isVideoTexture!==!0,r6=S6.__version===void 0||V6===!0,t6=E6.dataReady,L7=P(w,F6);M6(D.TEXTURE_CUBE_MAP,w);let O7;if(w.isDepthTexture){if(g6=G(w.format===Z2,w.type),r6)if(p6)Y.texStorage2D(D.TEXTURE_CUBE_MAP,1,g6,F6.width,F6.height);else for(let D7=0;D7<6;D7++)Y.texImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+D7,0,g6,F6.width,F6.height,0,f6,m6,null)}else if(P6){if(p6&&r6)Y.texStorage2D(D.TEXTURE_CUBE_MAP,L7,g6,F6.width,F6.height);for(let D7=0;D7<6;D7++){O7=A6[D7].mipmaps;for(let c6=0;c6<O7.length;c6++){let k7=O7[c6];if(w.format!==q3)if(f6!==null)if(p6){if(t6)Y.compressedTexSubImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+D7,c6,0,0,k7.width,k7.height,f6,k7.data)}else Y.compressedTexImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+D7,c6,g6,k7.width,k7.height,0,k7.data);else S7("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(p6){if(t6)Y.texSubImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+D7,c6,0,0,k7.width,k7.height,f6,m6,k7.data)}else Y.texImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+D7,c6,g6,k7.width,k7.height,0,f6,m6,k7.data)}}}else{if(O7=w.mipmaps,p6&&r6){if(O7.length>0)L7++;let D7=a6(A6[0]);Y.texStorage2D(D.TEXTURE_CUBE_MAP,L7,g6,D7.width,D7.height)}for(let D7=0;D7<6;D7++)if(r){if(p6){if(t6)Y.texSubImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+D7,0,0,0,A6[D7].width,A6[D7].height,f6,m6,A6[D7].data)}else Y.texImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+D7,0,g6,A6[D7].width,A6[D7].height,0,f6,m6,A6[D7].data);for(let c6=0;c6<O7.length;c6++){let L6=O7[c6].image[D7].image;if(p6){if(t6)Y.texSubImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+D7,c6+1,0,0,L6.width,L6.height,f6,m6,L6.data)}else Y.texImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+D7,c6+1,g6,L6.width,L6.height,0,f6,m6,L6.data)}}else{if(p6){if(t6)Y.texSubImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+D7,0,0,0,f6,m6,A6[D7])}else Y.texImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+D7,0,g6,f6,m6,A6[D7]);for(let c6=0;c6<O7.length;c6++){let k7=O7[c6];if(p6){if(t6)Y.texSubImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+D7,c6+1,0,0,f6,m6,k7.image[D7])}else Y.texImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+D7,c6+1,g6,f6,m6,k7.image[D7])}}}if(_(w)&&w.mipmapsAutoUpdate===!0)F(D.TEXTURE_CUBE_MAP);if(S6.__version=E6.version,w.onUpdate)w.onUpdate(w)}g.__version=w.version}function Y6(g,w,D6,V6,E6,S6){let k6=K.convert(D6.format,D6.colorSpace),C6=K.convert(D6.type),W6=q(D6.internalFormat,k6,C6,D6.normalized,D6.colorSpace),P6=X.get(w),r=X.get(D6);if(r.__renderTarget=w,!P6.__hasExternalTextures){let A6=Math.max(1,w.width>>S6),F6=Math.max(1,w.height>>S6);if(E6===D.TEXTURE_3D||E6===D.TEXTURE_2D_ARRAY)Y.texImage3D(E6,S6,W6,A6,F6,w.depth,0,k6,C6,null);else Y.texImage2D(E6,S6,W6,A6,F6,0,k6,C6,null)}if(Y.bindFramebuffer(D.FRAMEBUFFER,g),_6(w))J.framebufferTexture2DMultisampleEXT(D.FRAMEBUFFER,V6,E6,r.__webglTexture,0,$6(w));else if(E6===D.TEXTURE_2D||E6>=D.TEXTURE_CUBE_MAP_POSITIVE_X&&E6<=D.TEXTURE_CUBE_MAP_NEGATIVE_Z)D.framebufferTexture2D(D.FRAMEBUFFER,V6,E6,r.__webglTexture,S6);Y.bindFramebuffer(D.FRAMEBUFFER,null)}function N6(g,w,D6){if(D.bindRenderbuffer(D.RENDERBUFFER,g),w.depthBuffer){let V6=w.depthTexture,E6=V6&&V6.isDepthTexture?V6.type:null,S6=G(w.stencilBuffer,E6),k6=w.stencilBuffer?D.DEPTH_STENCIL_ATTACHMENT:D.DEPTH_ATTACHMENT;if(_6(w))J.renderbufferStorageMultisampleEXT(D.RENDERBUFFER,$6(w),S6,w.width,w.height);else if(D6)D.renderbufferStorageMultisample(D.RENDERBUFFER,$6(w),S6,w.width,w.height);else D.renderbufferStorage(D.RENDERBUFFER,S6,w.width,w.height);D.framebufferRenderbuffer(D.FRAMEBUFFER,k6,D.RENDERBUFFER,g)}else{let V6=w.textures;for(let E6=0;E6<V6.length;E6++){let S6=V6[E6],k6=K.convert(S6.format,S6.colorSpace),C6=K.convert(S6.type),W6=q(S6.internalFormat,k6,C6,S6.normalized,S6.colorSpace);if(_6(w))J.renderbufferStorageMultisampleEXT(D.RENDERBUFFER,$6(w),W6,w.width,w.height);else if(D6)D.renderbufferStorageMultisample(D.RENDERBUFFER,$6(w),W6,w.width,w.height);else D.renderbufferStorage(D.RENDERBUFFER,W6,w.width,w.height)}}D.bindRenderbuffer(D.RENDERBUFFER,null)}function J6(g,w,D6){let V6=w.isWebGLCubeRenderTarget===!0;if(Y.bindFramebuffer(D.FRAMEBUFFER,g),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let E6=X.get(w.depthTexture);E6.__renderTarget=w;let S6=V6?w.depthTexture.image[0]:w.depthTexture.image;if(!E6.__webglTexture||S6.width!==w.width||S6.height!==w.height)S6.width=w.width,S6.height=w.height,w.depthTexture.needsUpdate=!0;if(V6)e(w.depthTexture,0);else a(w.depthTexture,0);let k6=E6.__webglTexture,C6=$6(w),W6=V6?D.TEXTURE_CUBE_MAP_POSITIVE_X+D6:D.TEXTURE_2D,P6=w.depthTexture.format===Z2?D.DEPTH_STENCIL_ATTACHMENT:D.DEPTH_ATTACHMENT;if(w.depthTexture.format===R0)if(_6(w))J.framebufferTexture2DMultisampleEXT(D.FRAMEBUFFER,P6,W6,k6,0,C6);else D.framebufferTexture2D(D.FRAMEBUFFER,P6,W6,k6,0);else if(w.depthTexture.format===Z2)if(_6(w))J.framebufferTexture2DMultisampleEXT(D.FRAMEBUFFER,P6,W6,k6,0,C6);else D.framebufferTexture2D(D.FRAMEBUFFER,P6,W6,k6,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function m(g){let w=X.get(g),D6=g.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==g.depthTexture){let V6=g.depthTexture;if(w.__depthDisposeCallback)w.__depthDisposeCallback();if(V6){let E6=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,V6.removeEventListener("dispose",E6)};V6.addEventListener("dispose",E6),w.__depthDisposeCallback=E6}w.__boundDepthTexture=V6}if(g.depthTexture&&!w.__autoAllocateDepthBuffer)if(D6)for(let V6=0;V6<6;V6++)J6(w.__webglFramebuffer[V6],g,V6);else if(g.texture.mipmaps.length>0)J6(w.__webglFramebuffer[0],g,0);else J6(w.__webglFramebuffer,g,0);else if(D6){w.__webglDepthbuffer=[];for(let V6=0;V6<6;V6++)if(Y.bindFramebuffer(D.FRAMEBUFFER,w.__webglFramebuffer[V6]),w.__webglDepthbuffer[V6]===void 0)w.__webglDepthbuffer[V6]=D.createRenderbuffer(),N6(w.__webglDepthbuffer[V6],g,!1);else{let E6=g.stencilBuffer?D.DEPTH_STENCIL_ATTACHMENT:D.DEPTH_ATTACHMENT,S6=w.__webglDepthbuffer[V6];D.bindRenderbuffer(D.RENDERBUFFER,S6),D.framebufferRenderbuffer(D.FRAMEBUFFER,E6,D.RENDERBUFFER,S6)}}else{if(g.texture.mipmaps.length>0)Y.bindFramebuffer(D.FRAMEBUFFER,w.__webglFramebuffer[0]);else Y.bindFramebuffer(D.FRAMEBUFFER,w.__webglFramebuffer);if(w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=D.createRenderbuffer(),N6(w.__webglDepthbuffer,g,!1);else{let E6=g.stencilBuffer?D.DEPTH_STENCIL_ATTACHMENT:D.DEPTH_ATTACHMENT,S6=w.__webglDepthbuffer;D.bindRenderbuffer(D.RENDERBUFFER,S6),D.framebufferRenderbuffer(D.FRAMEBUFFER,E6,D.RENDERBUFFER,S6)}}Y.bindFramebuffer(D.FRAMEBUFFER,null)}function K6(g,w,D6){let V6=X.get(g);if(w!==void 0)Y6(V6.__webglFramebuffer,g,g.texture,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,0);if(D6!==void 0)m(g)}function f(g){let w=g.texture,D6=X.get(g),V6=X.get(w);g.addEventListener("dispose",S),k(g);let E6=g.textures,S6=g.isWebGLCubeRenderTarget===!0,k6=E6.length>1;if(!k6){if(V6.__webglTexture===void 0)V6.__webglTexture=D.createTexture();V6.__version=w.version,M.memory.textures++}if(S6){D6.__webglFramebuffer=[];for(let C6=0;C6<6;C6++)if(w.mipmaps.length>0){D6.__webglFramebuffer[C6]=[];for(let W6=0;W6<w.mipmaps.length;W6++)D6.__webglFramebuffer[C6][W6]=D.createFramebuffer()}else D6.__webglFramebuffer[C6]=D.createFramebuffer()}else{if(w.mipmaps.length>0){D6.__webglFramebuffer=[];for(let C6=0;C6<w.mipmaps.length;C6++)D6.__webglFramebuffer[C6]=D.createFramebuffer()}else D6.__webglFramebuffer=D.createFramebuffer();if(k6)for(let C6=0,W6=E6.length;C6<W6;C6++){let P6=X.get(E6[C6]);if(P6.__webglTexture===void 0)P6.__webglTexture=D.createTexture(),M.memory.textures++}if(g.samples>0&&_6(g)===!1){D6.__webglMultisampledFramebuffer=D.createFramebuffer(),D6.__webglColorRenderbuffer=[],Y.bindFramebuffer(D.FRAMEBUFFER,D6.__webglMultisampledFramebuffer);for(let C6=0;C6<E6.length;C6++){let W6=E6[C6];D6.__webglColorRenderbuffer[C6]=D.createRenderbuffer(),D.bindRenderbuffer(D.RENDERBUFFER,D6.__webglColorRenderbuffer[C6]);let P6=K.convert(W6.format,W6.colorSpace),r=K.convert(W6.type),A6=q(W6.internalFormat,P6,r,W6.normalized,W6.colorSpace,g.isXRRenderTarget===!0),F6=$6(g);D.renderbufferStorageMultisample(D.RENDERBUFFER,F6,A6,g.width,g.height),D.framebufferRenderbuffer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+C6,D.RENDERBUFFER,D6.__webglColorRenderbuffer[C6])}if(D.bindRenderbuffer(D.RENDERBUFFER,null),g.depthBuffer)D6.__webglDepthRenderbuffer=D.createRenderbuffer(),N6(D6.__webglDepthRenderbuffer,g,!0);Y.bindFramebuffer(D.FRAMEBUFFER,null)}}if(S6){Y.bindTexture(D.TEXTURE_CUBE_MAP,V6.__webglTexture),M6(D.TEXTURE_CUBE_MAP,w);for(let C6=0;C6<6;C6++)if(w.mipmaps.length>0)for(let W6=0;W6<w.mipmaps.length;W6++)Y6(D6.__webglFramebuffer[C6][W6],g,w,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+C6,W6);else Y6(D6.__webglFramebuffer[C6],g,w,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+C6,0);if(_(w))F(D.TEXTURE_CUBE_MAP);else if(w.mipmaps.length>0)D.texParameteri(D.TEXTURE_CUBE_MAP,D.TEXTURE_MAX_LEVEL,w.mipmaps.length-1);Y.unbindTexture()}else if(k6){for(let C6=0,W6=E6.length;C6<W6;C6++){let P6=E6[C6],r=X.get(P6),A6=D.TEXTURE_2D;if(g.isWebGL3DRenderTarget||g.isWebGLArrayRenderTarget)A6=g.isWebGL3DRenderTarget?D.TEXTURE_3D:D.TEXTURE_2D_ARRAY;if(Y.bindTexture(A6,r.__webglTexture),M6(A6,P6),Y6(D6.__webglFramebuffer,g,P6,D.COLOR_ATTACHMENT0+C6,A6,0),_(P6))F(A6)}Y.unbindTexture()}else{let C6=D.TEXTURE_2D;if(g.isWebGL3DRenderTarget||g.isWebGLArrayRenderTarget)C6=g.isWebGL3DRenderTarget?D.TEXTURE_3D:D.TEXTURE_2D_ARRAY;if(Y.bindTexture(C6,V6.__webglTexture),M6(C6,w),w.mipmaps.length>0)for(let W6=0;W6<w.mipmaps.length;W6++)Y6(D6.__webglFramebuffer[W6],g,w,D.COLOR_ATTACHMENT0,C6,W6);else Y6(D6.__webglFramebuffer,g,w,D.COLOR_ATTACHMENT0,C6,0);if(_(w))F(C6);else if(w.mipmaps.length>0)D.texParameteri(C6,D.TEXTURE_MAX_LEVEL,w.mipmaps.length-1);Y.unbindTexture()}if(g.depthBuffer)m(g)}function R6(g){let w=g.textures;for(let D6=0,V6=w.length;D6<V6;D6++){let E6=w[D6];if(_(E6)&&E6.mipmapsAutoUpdate===!0){let S6=I(g),k6=X.get(E6).__webglTexture;Y.bindTexture(S6,k6),F(S6),Y.unbindTexture()}}}let T6=[];function b6(g){if(g.samples>0){if(_6(g)===!1){let{textures:w,width:D6,height:V6}=g,E6=D.COLOR_BUFFER_BIT,S6=g.stencilBuffer?D.DEPTH_STENCIL_ATTACHMENT:D.DEPTH_ATTACHMENT,k6=X.get(g),C6=w.length>1;if(C6)for(let P6=0;P6<w.length;P6++)Y.bindFramebuffer(D.FRAMEBUFFER,k6.__webglMultisampledFramebuffer),D.framebufferRenderbuffer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+P6,D.RENDERBUFFER,null),Y.bindFramebuffer(D.FRAMEBUFFER,k6.__webglFramebuffer),D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0+P6,D.TEXTURE_2D,null,0);if(Y.bindFramebuffer(D.READ_FRAMEBUFFER,k6.__webglMultisampledFramebuffer),g.texture.mipmaps.length>0)Y.bindFramebuffer(D.DRAW_FRAMEBUFFER,k6.__webglFramebuffer[0]);else Y.bindFramebuffer(D.DRAW_FRAMEBUFFER,k6.__webglFramebuffer);for(let P6=0;P6<w.length;P6++){if(g.resolveDepthBuffer){if(g.depthBuffer)E6|=D.DEPTH_BUFFER_BIT;if(g.stencilBuffer&&g.resolveStencilBuffer)E6|=D.STENCIL_BUFFER_BIT}if(C6){D.framebufferRenderbuffer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.RENDERBUFFER,k6.__webglColorRenderbuffer[P6]);let r=X.get(w[P6]).__webglTexture;D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,r,0)}if(D.blitFramebuffer(0,0,D6,V6,0,0,D6,V6,E6,D.NEAREST),L===!0){if(T6.length=0,T6.push(D.COLOR_ATTACHMENT0+P6),g.depthBuffer&&g.storeMultisampledDepthBuffer===!1)T6.push(S6);D.invalidateFramebuffer(D.READ_FRAMEBUFFER,T6)}}if(Y.bindFramebuffer(D.READ_FRAMEBUFFER,null),Y.bindFramebuffer(D.DRAW_FRAMEBUFFER,null),C6)for(let P6=0;P6<w.length;P6++){Y.bindFramebuffer(D.FRAMEBUFFER,k6.__webglMultisampledFramebuffer),D.framebufferRenderbuffer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+P6,D.RENDERBUFFER,k6.__webglColorRenderbuffer[P6]);let r=X.get(w[P6]).__webglTexture;Y.bindFramebuffer(D.FRAMEBUFFER,k6.__webglFramebuffer),D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0+P6,D.TEXTURE_2D,r,0)}Y.bindFramebuffer(D.DRAW_FRAMEBUFFER,k6.__webglMultisampledFramebuffer)}else if(g.depthBuffer&&g.storeMultisampledDepthBuffer===!1&&L){let w=g.stencilBuffer?D.DEPTH_STENCIL_ATTACHMENT:D.DEPTH_ATTACHMENT;D.invalidateFramebuffer(D.DRAW_FRAMEBUFFER,[w])}}}function $6(g){return Math.min(N.maxSamples,g.samples)}function _6(g){let w=X.get(g);return g.samples>0&&$.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function B6(g){let w=M.render.frame;if(H.get(g)!==w)H.set(g,w),g.update()}function h6(g,w){let{colorSpace:D6,format:V6,type:E6}=g;if(g.isCompressedTexture===!0||g.isVideoTexture===!0)return w;if(D6!==HY&&D6!==v2)if(o7.getTransfer(D6)===Q3){if(V6!==q3||E6!==B3)S7("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else f7("WebGLTextures: Unsupported texture color space:",D6);return w}function a6(g){if(typeof HTMLImageElement<"u"&&g instanceof HTMLImageElement)Q.width=g.naturalWidth||g.width,Q.height=g.naturalHeight||g.height;else if(typeof VideoFrame<"u"&&g instanceof VideoFrame)Q.width=g.displayWidth,Q.height=g.displayHeight;else Q.width=g.width,Q.height=g.height;return Q}this.allocateTextureUnit=c,this.resetTextureUnits=x,this.getTextureUnits=j,this.setTextureUnits=l,this.setTexture2D=a,this.setTexture2DArray=U6,this.setTexture3D=s,this.setTextureCube=e,this.rebindTextures=K6,this.setupRenderTarget=f,this.updateRenderTargetMipmap=R6,this.updateMultisampleRenderTarget=b6,this.setupDepthRenderbuffer=m,this.setupFrameBufferTexture=Y6,this.useMultisampledRTT=_6,this.dispose=h}function JW(D,$){function Y(X,N=v2){let K,M=o7.getTransfer(N);if(X===B3)return D.UNSIGNED_BYTE;if(X===j$)return D.UNSIGNED_SHORT_4_4_4_4;if(X===v$)return D.UNSIGNED_SHORT_5_5_5_1;if(X===nN)return D.UNSIGNED_INT_5_9_9_9_REV;if(X===iN)return D.UNSIGNED_INT_10F_11F_11F_REV;if(X===dN)return D.BYTE;if(X===cN)return D.SHORT;if(X===s0)return D.UNSIGNED_SHORT;if(X===w$)return D.INT;if(X===W2)return D.UNSIGNED_INT;if(X===P5)return D.FLOAT;if(X===x3)return D.HALF_FLOAT;if(X===oN)return D.ALPHA;if(X===sN)return D.RGB;if(X===q3)return D.RGBA;if(X===R0)return D.DEPTH_COMPONENT;if(X===Z2)return D.DEPTH_STENCIL;if(X===aN)return D.RED;if(X===f$)return D.RED_INTEGER;if(X===j2)return D.RG;if(X===y$)return D.RG_INTEGER;if(X===b$)return D.RGBA_INTEGER;if(X===aD||X===rD||X===tD||X===eD)if(M===Q3)if(K=$.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if(X===aD)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(X===rD)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(X===tD)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(X===eD)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=$.get("WEBGL_compressed_texture_s3tc"),K!==null){if(X===aD)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if(X===rD)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(X===tD)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(X===eD)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(X===h$||X===x$||X===g$||X===u$)if(K=$.get("WEBGL_compressed_texture_pvrtc"),K!==null){if(X===h$)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(X===x$)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(X===g$)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(X===u$)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(X===m$||X===p$||X===l$||X===d$||X===c$||X===D4||X===n$)if(K=$.get("WEBGL_compressed_texture_etc"),K!==null){if(X===m$||X===p$)return M===Q3?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if(X===l$)return M===Q3?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC;if(X===d$)return K.COMPRESSED_R11_EAC;if(X===c$)return K.COMPRESSED_SIGNED_R11_EAC;if(X===D4)return K.COMPRESSED_RG11_EAC;if(X===n$)return K.COMPRESSED_SIGNED_RG11_EAC}else return null;if(X===i$||X===o$||X===s$||X===a$||X===r$||X===t$||X===e$||X===DY||X===$Y||X===YY||X===XY||X===NY||X===KY||X===MY)if(K=$.get("WEBGL_compressed_texture_astc"),K!==null){if(X===i$)return M===Q3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if(X===o$)return M===Q3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if(X===s$)return M===Q3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if(X===a$)return M===Q3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if(X===r$)return M===Q3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if(X===t$)return M===Q3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if(X===e$)return M===Q3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if(X===DY)return M===Q3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if(X===$Y)return M===Q3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if(X===YY)return M===Q3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if(X===XY)return M===Q3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if(X===NY)return M===Q3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if(X===KY)return M===Q3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if(X===MY)return M===Q3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(X===JY||X===LY||X===QY)if(K=$.get("EXT_texture_compression_bptc"),K!==null){if(X===JY)return M===Q3?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(X===LY)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(X===QY)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(X===WY||X===ZY||X===$4||X===GY)if(K=$.get("EXT_texture_compression_rgtc"),K!==null){if(X===WY)return K.COMPRESSED_RED_RGTC1_EXT;if(X===ZY)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(X===$4)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if(X===GY)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(X===w2)return D.UNSIGNED_INT_24_8;return D[X]!==void 0?D[X]:null}return{convert:Y}}var LW=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,QW=`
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

}`;class e8{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(D,$){if(this.texture===null){let Y=new G4(D.texture);if(D.depthNear!==$.depthNear||D.depthFar!==$.depthFar)this.depthNear=D.depthNear,this.depthFar=D.depthFar;this.texture=Y}}getMesh(D){if(this.texture!==null){if(this.mesh===null){let $=D.cameras[0].viewport,Y=new U3({vertexShader:LW,fragmentShader:QW,uniforms:{depthColor:{value:this.texture},depthWidth:{value:$.z},depthHeight:{value:$.w}}});this.mesh=new t7(new h2(20,20),Y)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class D1 extends i5{constructor(D,$){super();let Y=this,X=null,N=1,K=null,M="local-floor",J=1,L=null,Q=null,H=null,Z=null,W=null,B=null,C=typeof XRWebGLBinding<"u",R=new e8,U={},E=$.getContextAttributes(),O=null,_=null,F=[],I=[],q=new x7,G=null,P=null,k=new $5;k.viewport=new M3;let T=new $5;T.viewport=new M3;let V=[k,T],S=new uY,A=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(c){let o=F[c];if(o===void 0)o=new r0,F[c]=o;return o.getTargetRaySpace()},this.getControllerGrip=function(c){let o=F[c];if(o===void 0)o=new r0,F[c]=o;return o.getGripSpace()},this.getHand=function(c){let o=F[c];if(o===void 0)o=new r0,F[c]=o;return o.getHandSpace()};function h(c){let o=I.indexOf(c.inputSource);if(o===-1)return;let a=F[o];if(a!==void 0)a.update(c.inputSource,c.frame,L||K),a.dispatchEvent({type:c.type,data:c.inputSource})}function v(){X.removeEventListener("select",h),X.removeEventListener("selectstart",h),X.removeEventListener("selectend",h),X.removeEventListener("squeeze",h),X.removeEventListener("squeezestart",h),X.removeEventListener("squeezeend",h),X.removeEventListener("end",v),X.removeEventListener("inputsourceschange",u);for(let c=0;c<F.length;c++){let o=I[c];if(o===null)continue;I[c]=null,F[c].disconnect(o)}A=null,z=null,R.reset();for(let c in U)delete U[c];if(D.setRenderTarget(O),W=null,Z=null,H=null,X=null,_=null,l.stop(),Y.isPresenting=!1,D.setPixelRatio(G),D.setSize(q.width,q.height,!1),P!==null){let c=P.camera;c.fov=P.fov,c.zoom=P.zoom,c.updateProjectionMatrix(),P=null}Y.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(c){if(N=c,Y.isPresenting===!0)S7("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(c){if(M=c,Y.isPresenting===!0)S7("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return L||K},this.setReferenceSpace=function(c){L=c},this.getBaseLayer=function(){return Z!==null?Z:W},this.getBinding=function(){if(H===null&&C)H=new XRWebGLBinding(X,$);return H},this.getFrame=function(){return B},this.getSession=function(){return X},this.setSession=async function(c){if(X=c,X!==null){if(O=D.getRenderTarget(),X.addEventListener("select",h),X.addEventListener("selectstart",h),X.addEventListener("selectend",h),X.addEventListener("squeeze",h),X.addEventListener("squeezestart",h),X.addEventListener("squeezeend",h),X.addEventListener("end",v),X.addEventListener("inputsourceschange",u),E.xrCompatible!==!0)await $.makeXRCompatible();if(G=D.getPixelRatio(),D.getSize(q),!(C&&("createProjectionLayer"in XRWebGLBinding.prototype))){let a={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:N};W=new XRWebGLLayer(X,$,a),X.updateRenderState({baseLayer:W}),D.setPixelRatio(1),D.setSize(W.framebufferWidth,W.framebufferHeight,!1),_=new F3(W.framebufferWidth,W.framebufferHeight,{format:q3,type:B3,colorSpace:D.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:W.ignoreDepthValues===!1,resolveStencilBuffer:W.ignoreDepthValues===!1,storeMultisampledDepthBuffer:W.ignoreDepthValues===!1,storeMultisampledStencilBuffer:W.ignoreDepthValues===!1})}else{let a=null,U6=null,s=null;if(E.depth)s=E.stencil?$.DEPTH24_STENCIL8:$.DEPTH_COMPONENT24,a=E.stencil?Z2:R0,U6=E.stencil?w2:W2;let e={colorFormat:$.RGBA8,depthFormat:s,scaleFactor:N};H=this.getBinding(),Z=H.createProjectionLayer(e),X.updateRenderState({layers:[Z]}),D.setPixelRatio(1),D.setSize(Z.textureWidth,Z.textureHeight,!1),_=new F3(Z.textureWidth,Z.textureHeight,{format:q3,type:B3,depthTexture:new H2(Z.textureWidth,Z.textureHeight,U6,void 0,void 0,void 0,void 0,void 0,void 0,a),stencilBuffer:E.stencil,colorSpace:D.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:Z.ignoreDepthValues===!1,resolveStencilBuffer:Z.ignoreDepthValues===!1,storeMultisampledDepthBuffer:Z.ignoreDepthValues===!1,storeMultisampledStencilBuffer:Z.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(J),L=null,K=await X.requestReferenceSpace(M),l.setContext(X),l.start(),Y.isPresenting=!0,Y.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(X!==null)return X.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function u(c){for(let o=0;o<c.removed.length;o++){let a=c.removed[o],U6=I.indexOf(a);if(U6>=0)I[U6]=null,F[U6].disconnect(a)}for(let o=0;o<c.added.length;o++){let a=c.added[o],U6=I.indexOf(a);if(U6===-1){for(let e=0;e<F.length;e++)if(e>=I.length){I.push(a),U6=e;break}else if(I[e]===null){I[e]=a,U6=e;break}if(U6===-1)break}let s=F[U6];if(s)s.connect(a)}}function t(c,o){if(o===null)c.matrixWorld.copy(c.matrix);else c.matrixWorld.multiplyMatrices(o.matrixWorld,c.matrix);c.matrixWorldInverse.copy(c.matrixWorld).invert()}this.updateCamera=function(c){if(X===null)return;let{near:o,far:a}=c;if(R.texture!==null){if(R.depthNear>0)o=R.depthNear;if(R.depthFar>0)a=R.depthFar}if(S.near=T.near=k.near=o,S.far=T.far=k.far=a,A!==S.near||z!==S.far)X.updateRenderState({depthNear:S.near,depthFar:S.far}),A=S.near,z=S.far;S.layers.mask=c.layers.mask|6,k.layers.mask=S.layers.mask&-5,T.layers.mask=S.layers.mask&-3;let U6=c.parent,s=S.cameras;t(S,U6);for(let e=0;e<s.length;e++)t(s[e],U6);if(S.projectionMatrix.copy(k.projectionMatrix),S.projectionMatrixInverse.copy(k.projectionMatrixInverse),P===null&&c.isPerspectiveCamera)P={camera:c,fov:c.fov,zoom:c.zoom};d(c,S,U6)};function d(c,o,a){if(a===null)c.matrix.copy(o.matrixWorld);else c.matrix.copy(a.matrixWorld),c.matrix.invert(),c.matrix.multiply(o.matrixWorld);if(c.matrix.decompose(c.position,c.quaternion,c.scale),c.updateMatrixWorld(!0),c.projectionMatrix.copy(o.projectionMatrix),c.projectionMatrixInverse.copy(o.projectionMatrixInverse),c.isPerspectiveCamera)c.fov=nD*2*Math.atan(1/c.projectionMatrix.elements[5]),c.zoom=1}this.getCamera=function(){return S},this.getFoveation=function(){if(Z===null&&W===null)return;return J},this.setFoveation=function(c){if(J=c,Z!==null)Z.fixedFoveation=c;if(W!==null&&W.fixedFoveation!==void 0)W.fixedFoveation=c},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(S)},this.getCameraTexture=function(c){return U[c]};let x=null;function j(c,o){if(Q=o.getViewerPose(L||K),B=o,Q!==null){let a=Q.views;if(W!==null)D.setRenderTargetFramebuffer(_,W.framebuffer),D.setRenderTarget(_);let U6=!1;if(a.length!==S.cameras.length)S.cameras.length=0,U6=!0;for(let b=0;b<a.length;b++){let G6=a[b],M6=null;if(W!==null)M6=W.getViewport(G6);else{let d6=H.getViewSubImage(Z,G6);if(M6=d6.viewport,b===0)D.setRenderTargetTextures(_,d6.colorTexture,d6.depthStencilTexture),D.setRenderTarget(_)}let w6=V[b];if(w6===void 0)w6=new $5,w6.layers.enable(b),w6.viewport=new M3,V[b]=w6;if(w6.matrix.fromArray(G6.transform.matrix),w6.matrix.decompose(w6.position,w6.quaternion,w6.scale),w6.projectionMatrix.fromArray(G6.projectionMatrix),w6.projectionMatrixInverse.copy(w6.projectionMatrix).invert(),w6.viewport.set(M6.x,M6.y,M6.width,M6.height),b===0)S.matrix.copy(w6.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale);if(U6===!0)S.cameras.push(w6)}let s=X.enabledFeatures;if(s&&s.includes("depth-sensing")&&X.depthUsage=="gpu-optimized"&&C){H=Y.getBinding();let b=H.getDepthInformation(a[0]);if(b&&b.isValid&&b.texture)R.init(b,X.renderState)}if(s&&s.includes("camera-access")&&C){D.state.unbindTexture(),H=Y.getBinding();for(let b=0;b<a.length;b++){let G6=a[b].camera;if(G6){let M6=U[G6];if(!M6)M6=new G4,U[G6]=M6;let w6=H.getCameraImage(G6);M6.sourceTexture=w6}}}}for(let a=0;a<F.length;a++){let U6=I[a],s=F[a];if(U6!==null&&s!==void 0)s.update(U6,o,L||K)}if(x)x(c,o);if(o.detectedPlanes)Y.dispatchEvent({type:"planesdetected",data:o});B=null}let l=new x8;l.setAnimationLoop(j),this.setAnimationLoop=function(c){x=c},this.dispose=function(){}}}var WW=new w7,$1=new g7;$1.set(-1,0,0,0,1,0,0,0,1);function ZW(D,$){function Y(U,E){if(U.matrixAutoUpdate===!0)U.updateMatrix();E.value.copy(U.matrix)}function X(U,E){if(E.color.getRGB(U.fogColor.value,VY(D)),E.isFog)U.fogNear.value=E.near,U.fogFar.value=E.far;else if(E.isFogExp2)U.fogDensity.value=E.density}function N(U,E,O,_,F){if(E.isNodeMaterial)E.uniformsNeedUpdate=!1;else if(E.isMeshBasicMaterial)K(U,E);else if(E.isMeshLambertMaterial){if(K(U,E),E.envMap)U.envMapIntensity.value=E.envMapIntensity}else if(E.isMeshToonMaterial)K(U,E),Z(U,E);else if(E.isMeshPhongMaterial){if(K(U,E),H(U,E),E.envMap)U.envMapIntensity.value=E.envMapIntensity}else if(E.isMeshStandardMaterial){if(K(U,E),W(U,E),E.isMeshPhysicalMaterial)B(U,E,F)}else if(E.isMeshMatcapMaterial)K(U,E),C(U,E);else if(E.isMeshDepthMaterial)K(U,E);else if(E.isMeshDistanceMaterial)K(U,E),R(U,E);else if(E.isMeshNormalMaterial)K(U,E);else if(E.isLineBasicMaterial){if(M(U,E),E.isLineDashedMaterial)J(U,E)}else if(E.isPointsMaterial)L(U,E,O,_);else if(E.isSpriteMaterial)Q(U,E);else if(E.isShadowMaterial)U.color.value.copy(E.color),U.opacity.value=E.opacity;else if(E.isShaderMaterial)E.uniformsNeedUpdate=!1}function K(U,E){if(U.opacity.value=E.opacity,E.color)U.diffuse.value.copy(E.color);if(E.emissive)U.emissive.value.copy(E.emissive).multiplyScalar(E.emissiveIntensity);if(E.map)U.map.value=E.map,Y(E.map,U.mapTransform);if(E.alphaMap)U.alphaMap.value=E.alphaMap,Y(E.alphaMap,U.alphaMapTransform);if(E.bumpMap){if(U.bumpMap.value=E.bumpMap,Y(E.bumpMap,U.bumpMapTransform),U.bumpScale.value=E.bumpScale,E.side===c3)U.bumpScale.value*=-1}if(E.normalMap){if(U.normalMap.value=E.normalMap,Y(E.normalMap,U.normalMapTransform),U.normalScale.value.copy(E.normalScale),E.side===c3)U.normalScale.value.negate()}if(E.displacementMap)U.displacementMap.value=E.displacementMap,Y(E.displacementMap,U.displacementMapTransform),U.displacementScale.value=E.displacementScale,U.displacementBias.value=E.displacementBias;if(E.emissiveMap)U.emissiveMap.value=E.emissiveMap,Y(E.emissiveMap,U.emissiveMapTransform);if(E.specularMap)U.specularMap.value=E.specularMap,Y(E.specularMap,U.specularMapTransform);if(E.alphaTest>0)U.alphaTest.value=E.alphaTest;let O=$.get(E),_=O.envMap,F=O.envMapRotation;if(_){if(U.envMap.value=_,U.envMapRotation.value.setFromMatrix4(WW.makeRotationFromEuler(F)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1)U.envMapRotation.value.premultiply($1);U.reflectivity.value=E.reflectivity,U.ior.value=E.ior,U.refractionRatio.value=E.refractionRatio}if(E.lightMap)U.lightMap.value=E.lightMap,U.lightMapIntensity.value=E.lightMapIntensity,Y(E.lightMap,U.lightMapTransform);if(E.aoMap)U.aoMap.value=E.aoMap,U.aoMapIntensity.value=E.aoMapIntensity,Y(E.aoMap,U.aoMapTransform)}function M(U,E){if(U.diffuse.value.copy(E.color),U.opacity.value=E.opacity,E.map)U.map.value=E.map,Y(E.map,U.mapTransform)}function J(U,E){U.dashSize.value=E.dashSize,U.totalSize.value=E.dashSize+E.gapSize,U.scale.value=E.scale}function L(U,E,O,_){if(U.diffuse.value.copy(E.color),U.opacity.value=E.opacity,U.size.value=E.size*O,U.scale.value=_*0.5,E.map)U.map.value=E.map,Y(E.map,U.uvTransform);if(E.alphaMap)U.alphaMap.value=E.alphaMap,Y(E.alphaMap,U.alphaMapTransform);if(E.alphaTest>0)U.alphaTest.value=E.alphaTest}function Q(U,E){if(U.diffuse.value.copy(E.color),U.opacity.value=E.opacity,U.rotation.value=E.rotation,E.map)U.map.value=E.map,Y(E.map,U.mapTransform);if(E.alphaMap)U.alphaMap.value=E.alphaMap,Y(E.alphaMap,U.alphaMapTransform);if(E.alphaTest>0)U.alphaTest.value=E.alphaTest}function H(U,E){U.specular.value.copy(E.specular),U.shininess.value=Math.max(E.shininess,0.0001)}function Z(U,E){if(E.gradientMap)U.gradientMap.value=E.gradientMap}function W(U,E){if(U.metalness.value=E.metalness,E.metalnessMap)U.metalnessMap.value=E.metalnessMap,Y(E.metalnessMap,U.metalnessMapTransform);if(U.roughness.value=E.roughness,E.roughnessMap)U.roughnessMap.value=E.roughnessMap,Y(E.roughnessMap,U.roughnessMapTransform);if(E.envMap)U.envMapIntensity.value=E.envMapIntensity}function B(U,E,O){if(U.ior.value=E.ior,E.diffuseRoughness>0){if(U.diffuseRoughness.value=E.diffuseRoughness,E.diffuseRoughnessMap)U.diffuseRoughnessMap.value=E.diffuseRoughnessMap,Y(E.diffuseRoughnessMap,U.diffuseRoughnessMapTransform)}if(E.sheen>0){if(U.sheenColor.value.copy(E.sheenColor).multiplyScalar(E.sheen),U.sheenRoughness.value=E.sheenRoughness,E.sheenColorMap)U.sheenColorMap.value=E.sheenColorMap,Y(E.sheenColorMap,U.sheenColorMapTransform);if(E.sheenRoughnessMap)U.sheenRoughnessMap.value=E.sheenRoughnessMap,Y(E.sheenRoughnessMap,U.sheenRoughnessMapTransform)}if(E.clearcoat>0){if(U.clearcoat.value=E.clearcoat,U.clearcoatRoughness.value=E.clearcoatRoughness,E.clearcoatMap)U.clearcoatMap.value=E.clearcoatMap,Y(E.clearcoatMap,U.clearcoatMapTransform);if(E.clearcoatRoughnessMap)U.clearcoatRoughnessMap.value=E.clearcoatRoughnessMap,Y(E.clearcoatRoughnessMap,U.clearcoatRoughnessMapTransform);if(E.clearcoatNormalMap){if(U.clearcoatNormalMap.value=E.clearcoatNormalMap,Y(E.clearcoatNormalMap,U.clearcoatNormalMapTransform),U.clearcoatNormalScale.value.copy(E.clearcoatNormalScale),E.side===c3)U.clearcoatNormalScale.value.negate()}}if(E.dispersion>0)U.dispersion.value=E.dispersion;if(E.retroreflectivity>0)U.retroreflectivity.value=E.retroreflectivity;if(E.iridescence>0){if(U.iridescence.value=E.iridescence,U.iridescenceIOR.value=E.iridescenceIOR,U.iridescenceThicknessMinimum.value=E.iridescenceThicknessMinimum,U.iridescenceThicknessMaximum.value=E.iridescenceThicknessMaximum,E.iridescenceMap)U.iridescenceMap.value=E.iridescenceMap,Y(E.iridescenceMap,U.iridescenceMapTransform);if(E.iridescenceThicknessMap)U.iridescenceThicknessMap.value=E.iridescenceThicknessMap,Y(E.iridescenceThicknessMap,U.iridescenceThicknessMapTransform)}if(E.transmission>0){if(U.transmission.value=E.transmission,U.transmissionSamplerMap.value=O.texture,U.transmissionSamplerSize.value.set(O.width,O.height),E.transmissionMap)U.transmissionMap.value=E.transmissionMap,Y(E.transmissionMap,U.transmissionMapTransform);if(U.thickness.value=E.thickness,E.thicknessMap)U.thicknessMap.value=E.thicknessMap,Y(E.thicknessMap,U.thicknessMapTransform);U.attenuationDistance.value=E.attenuationDistance,U.attenuationColor.value.copy(E.attenuationColor)}if(E.anisotropy>0){if(U.anisotropyVector.value.set(E.anisotropy*Math.cos(E.anisotropyRotation),E.anisotropy*Math.sin(E.anisotropyRotation)),E.anisotropyMap)U.anisotropyMap.value=E.anisotropyMap,Y(E.anisotropyMap,U.anisotropyMapTransform)}if(U.specularIntensity.value=E.specularIntensity,U.specularColor.value.copy(E.specularColor),E.specularColorMap)U.specularColorMap.value=E.specularColorMap,Y(E.specularColorMap,U.specularColorMapTransform);if(E.specularIntensityMap)U.specularIntensityMap.value=E.specularIntensityMap,Y(E.specularIntensityMap,U.specularIntensityMapTransform)}function C(U,E){if(E.matcap)U.matcap.value=E.matcap}function R(U,E){let O=$.get(E).light;U.referencePosition.value.setFromMatrixPosition(O.matrixWorld),U.nearDistance.value=O.shadow.camera.near,U.farDistance.value=O.shadow.camera.far}return{refreshFogUniforms:X,refreshMaterialUniforms:N}}function GW(D,$,Y,X){let N={},K={};function M(O,_){let F=_.program;X.uniformBlockBinding(O,F,N[O.id])}function J(O,_){let F=N[O.id];if(F===void 0)C(O),F=L(O),N[O.id]=F,O.addEventListener("dispose",U);let I=_.program;X.updateUBOMapping(O,I);let q=$.render.frame;if(K[O.id]!==q)Q(O),K[O.id]=q}function L(O){let _=D.createBuffer(),F=O.__size,I=O.usage;return D.bindBuffer(D.UNIFORM_BUFFER,_),D.bufferData(D.UNIFORM_BUFFER,F,I),D.bindBuffer(D.UNIFORM_BUFFER,null),_}function Q(O){let _=N[O.id],F=O.uniforms,I=O.__cache;D.bindBuffer(D.UNIFORM_BUFFER,_);for(let q=0,G=F.length;q<G;q++){let P=F[q];if(Array.isArray(P))for(let k=0,T=P.length;k<T;k++)H(P[k],q,k,I);else H(P,q,0,I)}D.bindBuffer(D.UNIFORM_BUFFER,null)}function H(O,_,F,I){if(W(O,_,F,I)===!0){let{__offset:q,value:G}=O;if(Array.isArray(G)){let P=0;for(let k=0;k<G.length;k++){let T=G[k],V=R(T,!0);Z(T,O.__data,P),P+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else Z(G,O.__data,0);D.bufferSubData(D.UNIFORM_BUFFER,q,O.__data)}}function Z(O,_,F){if(typeof O==="number"||typeof O==="boolean")_[F]=O;else if(O.isMatrix3)_[F]=O.elements[0],_[F+1]=O.elements[1],_[F+2]=O.elements[2],_[F+3]=0,_[F+4]=O.elements[3],_[F+5]=O.elements[4],_[F+6]=O.elements[5],_[F+7]=0,_[F+8]=O.elements[6],_[F+9]=O.elements[7],_[F+10]=O.elements[8],_[F+11]=0;else if(ArrayBuffer.isView(O))_.set(O.subarray(0,_.length-F),F);else O.toArray(_,F)}function W(O,_,F,I){let q=O.value,G=_+"_"+F;if(Array.isArray(q)){if(I[G]===void 0)I[G]=[];let P=I[G],k=!1;for(let T=0;T<q.length;T++)if(B(q[T],P,T)===!0)k=!0;return k}return B(q,I,G)}function B(O,_,F){if(_[F]===void 0){if(typeof O==="number"||typeof O==="boolean")_[F]=O;else if(ArrayBuffer.isView(O))_[F]=O.slice();else _[F]=O.clone();return!0}else{let I=_[F];if(typeof O==="number"||typeof O==="boolean"){if(I!==O)return _[F]=O,!0}else if(ArrayBuffer.isView(O))return!0;else if(I.equals(O)===!1)return I.copy(O),!0}return!1}function C(O){let _=O.uniforms,F=0,I=16;for(let G=0,P=_.length;G<P;G++){let k=Array.isArray(_[G])?_[G]:[_[G]];for(let T=0,V=k.length;T<V;T++){let S=k[T],A=Array.isArray(S.value)?S.value:[S.value],z=Array.isArray(_[G])||Array.isArray(S.value),h=F;for(let u=0,t=A.length;u<t;u++){let d=A[u],x=R(d,z),j=F%I,l=j%x.boundary,c=j+l;if(F+=l,c!==0&&I-c<x.storage)F+=I-c;if(u===0)h=F;F+=x.storage}let v=S.type==="int"?Int32Array:S.type==="uint"?Uint32Array:Float32Array;S.__data=new v((F-h)/Float32Array.BYTES_PER_ELEMENT),S.__offset=h}}let q=F%I;if(q>0)F+=I-q;return O.__size=F,O.__cache={},this}function R(O,_){let F={boundary:0,storage:0};if(typeof O==="number"||typeof O==="boolean")F.boundary=4,F.storage=4;else if(O.isVector2)F.boundary=8,F.storage=8;else if(O.isVector3||O.isColor)F.boundary=16,F.storage=12;else if(O.isVector4)F.boundary=16,F.storage=16;else if(O.isMatrix3)F.boundary=16,F.storage=48;else if(O.isMatrix4)F.boundary=16,F.storage=64;else if(O.isTexture)S7("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(O))F.boundary=16,F.storage=O.byteLength;else S7("WebGLRenderer: Unsupported uniform value type.",O);if(_===!0)F.boundary=16,F.storage=Math.ceil(F.storage/16)*16;return F}function U(O){let _=O.target;_.removeEventListener("dispose",U),D.deleteBuffer(N[_.id]),delete N[_.id],delete K[_.id]}function E(){for(let O in N)D.deleteBuffer(N[O]);N={},K={}}return{bind:M,update:J,dispose:E}}var EW=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),w5=null;function HW(){if(w5===null)w5=new J5(EW,16,16,j2,x3),w5.name="DFG_LUT",w5.minFilter=Z3,w5.magFilter=Z3,w5.wrapS=n5,w5.wrapT=n5,w5.generateMipmaps=!1,w5.needsUpdate=!0;return w5}class iY{constructor(D={}){let{canvas:$=X8(),context:Y=null,depth:X=!0,stencil:N=!1,alpha:K=!1,antialias:M=!1,premultipliedAlpha:J=!0,preserveDrawingBuffer:L=!1,powerPreference:Q="default",failIfMajorPerformanceCaveat:H=!1,reversedDepthBuffer:Z=!1,outputBufferType:W=B3}=D;this.isWebGLRenderer=!0;let B;if(Y!==null){if(typeof WebGLRenderingContext<"u"&&Y instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");B=Y.getContextAttributes().alpha}else B=K;let C=W,R=new Set([b$,y$,f$]),U=new Set([B3,W2,s0,w2,j$,v$]),E=new Uint32Array(4),O=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},F=null,I=null,q=[],G=[],P=null;this.domElement=$,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=z5,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,T=!1,V=null,S=null,A=null,z=null;this._outputColorSpace=q0;let h=0,v=0,u=null,t=-1,d=null,x=new M3,j=new M3,l=null,c=new A7(0),o=0,a=$.width,U6=$.height,s=1,e=null,p=null,b=new M3(0,0,a,U6),G6=new M3(0,0,a,U6),M6=!1,w6=new l5,d6=new Q4,n=!1,H6=!1,Z6=new w7,Y6=new i,N6=new M3,J6={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},m=!1;function K6(){return u===null?s:1}let f=Y;function R6(y,Q6){return $.getContext(y,Q6)}let T6,b6,$6,_6,B6,h6,a6,g,w,D6,V6,E6,S6,k6,C6,W6,P6,r,A6,F6,f6,m6,g6;try{let y={alpha:!0,depth:X,stencil:N,antialias:M,premultipliedAlpha:J,preserveDrawingBuffer:L,powerPreference:Q,failIfMajorPerformanceCaveat:H};if("setAttribute"in $)$.setAttribute("data-engine",`three.js r${ZN}`);if($.addEventListener("webglcontextlost",t6,!1),$.addEventListener("webglcontextrestored",L7,!1),$.addEventListener("webglcontextcreationerror",O7,!1),f===null){if(f=R6("webgl2",y),f===null)if(R6("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}p6()}catch(y){throw $.removeEventListener("webglcontextlost",t6,!1),$.removeEventListener("webglcontextrestored",L7,!1),$.removeEventListener("webglcontextcreationerror",O7,!1),f7("WebGLRenderer: "+y.message),y}function p6(){if(T6=new VL(f),T6.init(),f6=new JW(f,T6),b6=new HL(f,T6,D,f6),$6=new KW(f,T6),b6.reversedDepthBuffer&&Z)$6.buffers.depth.setReversed(!0);S=f.createFramebuffer(),A=f.createFramebuffer(),z=f.createFramebuffer(),_6=new TL(f),B6=new cQ,h6=new MW(f,T6,$6,B6,b6,f6,_6),a6=new AL(k),g=new S9(f),m6=new GL(f,g),w=new IL(f,g,_6,m6),D6=new SL(f,w,g,m6,_6),r=new zL(f,b6,h6),C6=new UL(B6),V6=new dQ(k,a6,T6,b6,m6,C6),E6=new ZW(k,B6),S6=new iQ,k6=new eQ(T6),P6=new ZL(k,a6,$6,D6,B,J),W6=new NW(k,D6,b6),g6=new GW(f,_6,b6,$6),A6=new EL(f,T6,_6),F6=new kL(f,T6,_6),_6.programs=V6.programs,k.capabilities=b6,k.extensions=T6,k.properties=B6,k.renderLists=S6,k.shadowMap=W6,k.state=$6,k.info=_6}if(C!==B3)P=new jL(C,$.width,$.height,M,X,N);let r6=new D1(k,f);this.xr=r6,this.getContext=function(){return f},this.getContextAttributes=function(){return f.getContextAttributes()},this.forceContextLoss=function(){let y=T6.get("WEBGL_lose_context");if(y)y.loseContext()},this.forceContextRestore=function(){let y=T6.get("WEBGL_lose_context");if(y)y.restoreContext()},this.getPixelRatio=function(){return s},this.setPixelRatio=function(y){if(y===void 0)return;s=y,this.setSize(a,U6,!1)},this.getSize=function(y){return y.set(a,U6)},this.setSize=function(y,Q6,z6=!0){if(r6.isPresenting){S7("WebGLRenderer: Can't change size while VR device is presenting.");return}if(a=y,U6=Q6,$.width=Math.floor(y*s),$.height=Math.floor(Q6*s),z6===!0)$.style.width=y+"px",$.style.height=Q6+"px";if(P!==null)P.setSize($.width,$.height);this.setViewport(0,0,y,Q6)},this.getDrawingBufferSize=function(y){return y.set(a*s,U6*s).floor()},this.setDrawingBufferSize=function(y,Q6,z6){a=y,U6=Q6,s=z6,$.width=Math.floor(y*z6),$.height=Math.floor(Q6*z6),this.setViewport(0,0,y,Q6)},this.setEffects=function(y){if(C===B3){f7("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let Q6=0;Q6<y.length;Q6++)if(y[Q6].isOutputPass===!0){S7("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(x)},this.getViewport=function(y){return y.copy(b)},this.setViewport=function(y,Q6,z6,O6){if(y.isVector4)b.set(y.x,y.y,y.z,y.w);else b.set(y,Q6,z6,O6);$6.viewport(x.copy(b).multiplyScalar(K6()).round())},this.getScissor=function(y){return y.copy(G6)},this.setScissor=function(y,Q6,z6,O6){if(y.isVector4)G6.set(y.x,y.y,y.z,y.w);else G6.set(y,Q6,z6,O6);$6.scissor(j.copy(G6).multiplyScalar(K6()).round())},this.getScissorTest=function(){return M6},this.setScissorTest=function(y){$6.setScissorTest(M6=y)},this.setOpaqueSort=function(y){e=y},this.setTransparentSort=function(y){p=y},this.getClearColor=function(y){return y.copy(P6.getClearColor())},this.setClearColor=function(){P6.setClearColor(...arguments)},this.getClearAlpha=function(){return P6.getClearAlpha()},this.setClearAlpha=function(){P6.setClearAlpha(...arguments)},this.clear=function(y=!0,Q6=!0,z6=!0){let O6=0;if(y){let q6=!1;if(u!==null){let Y7=u.texture.format;q6=R.has(Y7)}if(q6){let Y7=u.texture.type,E7=U.has(Y7),X7=P6.getClearColor(),W7=P6.getClearAlpha(),R7=X7.r,b7=X7.g,m7=X7.b;if(E7)E[0]=R7,E[1]=b7,E[2]=m7,E[3]=W7,f.clearBufferuiv(f.COLOR,0,E);else O[0]=R7,O[1]=b7,O[2]=m7,O[3]=W7,f.clearBufferiv(f.COLOR,0,O)}else O6|=f.COLOR_BUFFER_BIT}if(Q6)O6|=f.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(z6)O6|=f.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(O6!==0)f.clear(O6)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),V=y},this.dispose=function(){$.removeEventListener("webglcontextlost",t6,!1),$.removeEventListener("webglcontextrestored",L7,!1),$.removeEventListener("webglcontextcreationerror",O7,!1),P6.dispose(),S6.dispose(),k6.dispose(),h6.dispose(),B6.dispose(),a6.dispose(),D6.dispose(),w.dispose(),m6.dispose(),g6.dispose(),V6.dispose(),r6.dispose(),r6.removeEventListener("sessionstart",v6),r6.removeEventListener("sessionend",l6),n6.stop()};function t6(y){y.preventDefault(),l0("WebGLRenderer: Context Lost."),T=!0}function L7(){l0("WebGLRenderer: Context Restored."),T=!1;let y=_6.autoReset,Q6=W6.enabled,z6=W6.autoUpdate,O6=W6.needsUpdate,q6=W6.type;p6(),_6.autoReset=y,W6.enabled=Q6,W6.autoUpdate=z6,W6.needsUpdate=O6,W6.type=q6}function O7(y){f7("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function D7(y){let Q6=y.target;Q6.removeEventListener("dispose",D7),c6(Q6)}function c6(y){k7(y),B6.remove(y)}function k7(y){let Q6=B6.get(y).programs;if(Q6!==void 0){if(Q6.forEach(function(z6){V6.releaseProgram(z6)}),y.isShaderMaterial)V6.releaseShaderCache(y)}}this.renderBufferDirect=function(y,Q6,z6,O6,q6,Y7){if(Q6===null)Q6=J6;let E7=q6.isMesh&&q6.matrixWorld.determinantAffine()<0,X7=Y3(y,Q6,z6,O6,q6);$6.setMaterial(O6,E7);let W7=z6.index,R7=1;if(O6.wireframe===!0){if(W7=w.getWireframeAttribute(z6),W7===void 0)return;R7=2}let b7=z6.drawRange,m7=z6.attributes.position,X6=b7.start*R7,j6=(b7.start+b7.count)*R7;if(Y7!==null)X6=Math.max(X6,Y7.start*R7),j6=Math.min(j6,(Y7.start+Y7.count)*R7);if(W7!==null)X6=Math.max(X6,0),j6=Math.min(j6,W7.count);else if(m7!==void 0&&m7!==null)X6=Math.max(X6,0),j6=Math.min(j6,m7.count);let i6=j6-X6;if(i6<0||i6===1/0)return;m6.setup(q6,O6,X7,z6,W7);let N7,e6=A6;if(W7!==null)N7=g.get(W7),e6=F6,e6.setIndex(N7);if(q6.isMesh)if(O6.wireframe===!0)$6.setLineWidth(O6.wireframeLinewidth*K6()),e6.setMode(f.LINES);else e6.setMode(f.TRIANGLES);else if(q6.isLine){let Q7=O6.linewidth;if(Q7===void 0)Q7=1;if($6.setLineWidth(Q7*K6()),q6.isLineSegments)e6.setMode(f.LINES);else if(q6.isLineLoop)e6.setMode(f.LINE_LOOP);else e6.setMode(f.LINE_STRIP)}else if(q6.isPoints)e6.setMode(f.POINTS);else if(q6.isSprite)e6.setMode(f.TRIANGLES);if(q6.isBatchedMesh)if(!T6.get("WEBGL_multi_draw")){let{_multiDrawStarts:Q7,_multiDrawCounts:K7,_multiDrawCount:u7}=q6,_7=W7?g.get(W7).bytesPerElement:1,a7=B6.get(O6).currentProgram.getUniforms();for(let e7=0;e7<u7;e7++)a7.setValue(f,"_gl_DrawID",e7),e6.render(Q7[e7]/_7,K7[e7])}else e6.renderMultiDraw(q6._multiDrawStarts,q6._multiDrawCounts,q6._multiDrawCount);else if(q6.isInstancedMesh)e6.renderInstances(X6,i6,q6.count);else if(z6.isInstancedBufferGeometry){let Q7=z6._maxInstanceCount!==void 0?z6._maxInstanceCount:1/0,K7=Math.min(z6.instanceCount,Q7);e6.renderInstances(X6,i6,K7)}else e6.render(X6,i6)};function L6(y,Q6,z6,O6){if(V!==null&&y.isNodeMaterial)V.setObject(O6,y);if(n===!0)C6.setState(y,z6,!1);if(y.transparent===!0&&y.side===V3&&y.forceSinglePass===!1)y.side=c3,y.needsUpdate=!0,q7(y,Q6,O6),y.side=F0,y.needsUpdate=!0,q7(y,Q6,O6),y.side=V3;else q7(y,Q6,O6)}this.compile=function(y,Q6,z6=null){if(z6===null)z6=y;if(V!==null)V.renderStart(y,Q6,z6);if(I=k6.get(z6),I.init(Q6),G.push(I),z6.traverseVisible(function(q6){if(q6.isLight&&q6.layers.test(Q6.layers)){if(I.pushLight(q6),q6.castShadow)I.pushShadow(q6)}}),y!==z6)y.traverseVisible(function(q6){if(q6.isLight&&q6.layers.test(Q6.layers)){if(I.pushLight(q6),q6.castShadow)I.pushShadow(q6)}});if(I.setupLights(),V!==null)V.updateLights(I.state.lightsArray);if(H6=this.localClippingEnabled,n=C6.init(this.clippingPlanes,H6),n===!0)C6.setGlobalState(this.clippingPlanes,Q6);if(V!==null)W6.render(I.state.shadowsArray,z6,Q6);let O6=new Set;if(y.traverse(function(q6){if(!(q6.isMesh||q6.isPoints||q6.isLine||q6.isSprite))return;let Y7=q6.material;if(Y7)if(Array.isArray(Y7))for(let E7=0;E7<Y7.length;E7++){let X7=Y7[E7];L6(X7,z6,Q6,q6),O6.add(X7)}else L6(Y7,z6,Q6,q6),O6.add(Y7)}),I=G.pop(),V!==null)V.renderEnd();return O6},this.compileAsync=function(y,Q6,z6=null){let O6=this.compile(y,Q6,z6);return new Promise((q6)=>{function Y7(){if(O6.forEach(function(E7){let W7=B6.get(E7).currentProgram;if(W7===void 0||W7.isReady())O6.delete(E7)}),O6.size===0){q6(y);return}setTimeout(Y7,10)}if(T6.get("KHR_parallel_shader_compile")!==null)Y7();else setTimeout(Y7,10)})};let o6=null;function x6(y){if(o6)o6(y)}function v6(){n6.stop()}function l6(){n6.start()}let n6=new x8;if(n6.setAnimationLoop(x6),typeof self<"u")n6.setContext(self);this.setAnimationLoop=function(y){o6=y,r6.setAnimationLoop(y),y===null?n6.stop():n6.start()},r6.addEventListener("sessionstart",v6),r6.addEventListener("sessionend",l6),this.render=function(y,Q6){if(Q6!==void 0&&Q6.isCamera!==!0){f7("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(V!==null)V.renderStart(y,Q6);let z6=r6.enabled===!0&&r6.isPresenting===!0,O6=P!==null&&(u===null||z6)&&P.begin(k,u);if(y.matrixWorldAutoUpdate===!0)y.updateMatrixWorld();if(Q6.parent===null&&Q6.matrixWorldAutoUpdate===!0)Q6.updateMatrixWorld();if(r6.enabled===!0&&r6.isPresenting===!0&&(P===null||P.isCompositing()===!1)){if(r6.cameraAutoUpdate===!0)r6.updateCamera(Q6);Q6=r6.getCamera()}if(y.isScene===!0)y.onBeforeRender(k,y,Q6,u);if(I=k6.get(y,G.length),I.init(Q6),I.state.textureUnits=h6.getTextureUnits(),G.push(I),Z6.multiplyMatrices(Q6.projectionMatrix,Q6.matrixWorldInverse),Q6.isArrayCamera)d6.setFromArrayCamera(Q6);else w6.setFromProjectionMatrix(Z6,RY,Q6.reversedDepth);if(H6=this.localClippingEnabled,n=C6.init(this.clippingPlanes,H6),F=S6.get(y,q.length),F.init(),q.push(F),this.info.render.frame++,r6.enabled===!0&&r6.isPresenting===!0){let E7=k.xr.getDepthSensingMesh();if(E7!==null)J7(E7,Q6,-1/0,k.sortObjects)}if(J7(y,Q6,0,k.sortObjects),F.finish(),V!==null)V.updateLights(I.state.lightsArray);if(k.sortObjects===!0)F.sort(e,p);if(m=r6.enabled===!1||r6.isPresenting===!1||r6.hasDepthSensing()===!1,m)P6.addToRenderList(F,y);if(this.info.autoReset===!0)this.info.reset();if(n===!0)C6.beginShadows();let q6=I.state.shadowsArray;if(W6.render(q6,y,Q6),n===!0)C6.endShadows();if((O6&&P.hasRenderPass())===!1){let{opaque:E7,transmissive:X7}=F;if(I.setupLights(),Q6.isArrayCamera){let W7=Q6.cameras;if(X7.length>0)for(let R7=0,b7=W7.length;R7<b7;R7++){let m7=W7[R7];F7(E7,X7,y,m7)}if(m)P6.render(y);for(let R7=0,b7=W7.length;R7<b7;R7++){let m7=W7[R7];M7(F,y,m7,m7.viewport)}}else{if(X7.length>0)F7(E7,X7,y,Q6);if(m)P6.render(y);M7(F,y,Q6)}}if(u!==null&&v===0)h6.updateMultisampleRenderTarget(u),h6.updateRenderTargetMipmap(u);if(O6)P.end(k);if(y.isScene===!0)y.onAfterRender(k,y,Q6);if(m6.resetDefaultState(),t=-1,d=null,G.pop(),G.length>0){if(I=G[G.length-1],h6.setTextureUnits(I.state.textureUnits),n===!0)C6.setGlobalState(k.clippingPlanes,I.state.camera)}else I=null;if(q.pop(),q.length>0)F=q[q.length-1];else F=null;if(V!==null)V.renderEnd()};function J7(y,Q6,z6,O6){if(y.visible===!1)return;if(y.layers.test(Q6.layers)){if(y.isGroup)z6=y.renderOrder;else if(y.isLOD){if(y.autoUpdate===!0)y.update(Q6)}else if(y.isLight){if(I.pushLight(y),y.castShadow)I.pushShadow(y)}else if(y.isSprite){let E7=Q6.isArrayCamera?d6:w6;if(!y.frustumCulled||y.intersectsFrustum(E7)){if(O6)N6.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Z6);let X7=D6.update(y),W7=y.material;if(W7.visible)F.push(y,X7,W7,z6,N6.z,null,Q6)}}else if(y.isMesh||y.isLine||y.isPoints){let E7=Q6.isArrayCamera?d6:w6;if(!y.frustumCulled||y.intersectsFrustum(E7)){let X7=D6.update(y),W7=y.material;if(O6){if(y.boundingSphere!==void 0){if(y.boundingSphere===null)y.computeBoundingSphere();N6.copy(y.boundingSphere.center)}else{if(X7.boundingSphere===null)X7.computeBoundingSphere();N6.copy(X7.boundingSphere.center)}N6.applyMatrix4(y.matrixWorld).applyMatrix4(Z6)}if(Array.isArray(W7)){let R7=X7.groups;for(let b7=0,m7=R7.length;b7<m7;b7++){let X6=R7[b7],j6=W7[X6.materialIndex];if(j6&&j6.visible)F.push(y,X7,j6,z6,N6.z,X6,Q6)}}else if(W7.visible)F.push(y,X7,W7,z6,N6.z,null,Q6)}}}let Y7=y.children;for(let E7=0,X7=Y7.length;E7<X7;E7++)J7(Y7[E7],Q6,z6,O6)}function M7(y,Q6,z6,O6){let{opaque:q6,transmissive:Y7,transparent:E7}=y;if(I.setupLightsView(z6),n===!0)C6.setGlobalState(k.clippingPlanes,z6);if(O6)$6.viewport(x.copy(O6));if(q6.length>0)B7(q6,Q6,z6);if(Y7.length>0)B7(Y7,Q6,z6);if(E7.length>0)B7(E7,Q6,z6);$6.buffers.depth.setTest(!0),$6.buffers.depth.setMask(!0),$6.buffers.color.setMask(!0),$6.setPolygonOffset(!1)}function F7(y,Q6,z6,O6){if((z6.isScene===!0?z6.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[O6.id]===void 0){let X6=T6.has("EXT_color_buffer_half_float")||T6.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[O6.id]=new F3(1,1,{generateMipmaps:!0,type:X6?x3:B3,minFilter:n3,samples:Math.max(4,b6.samples),stencilBuffer:N,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:o7.workingColorSpace})}let Y7=I.state.transmissionRenderTarget[O6.id],E7=O6.viewport||x;Y7.setSize(E7.z*k.transmissionResolutionScale,E7.w*k.transmissionResolutionScale);let X7=k.getRenderTarget(),W7=k.getActiveCubeFace(),R7=k.getActiveMipmapLevel();if(k.setRenderTarget(Y7),k.getClearColor(c),o=k.getClearAlpha(),o<1)k.setClearColor(16777215,0.5);if(k.clear(),m)P6.render(z6);let b7=k.toneMapping;k.toneMapping=z5;let m7=O6.viewport;if(O6.viewport!==void 0)O6.viewport=void 0;if(I.setupLightsView(O6),n===!0)C6.setGlobalState(k.clippingPlanes,O6);if(B7(y,z6,O6),h6.updateMultisampleRenderTarget(Y7),h6.updateRenderTargetMipmap(Y7),T6.has("WEBGL_multisampled_render_to_texture")===!1){let X6=!1;for(let j6=0,i6=Q6.length;j6<i6;j6++){let N7=Q6[j6],{object:e6,geometry:Q7,material:K7,group:u7}=N7;if(K7.side===V3&&e6.layers.test(O6.layers)){let _7=K7.side;K7.side=c3,K7.needsUpdate=!0,G7(e6,z6,O6,Q7,K7,u7),K7.side=_7,K7.needsUpdate=!0,X6=!0}}if(X6===!0)h6.updateMultisampleRenderTarget(Y7),h6.updateRenderTargetMipmap(Y7)}if(k.setRenderTarget(X7,W7,R7),k.setClearColor(c,o),m7!==void 0)O6.viewport=m7;k.toneMapping=b7}function B7(y,Q6,z6){let O6=Q6.isScene===!0?Q6.overrideMaterial:null;for(let q6=0,Y7=y.length;q6<Y7;q6++){let E7=y[q6],{object:X7,geometry:W7,group:R7}=E7,b7=E7.material;if(b7.allowOverride===!0&&O6!==null)b7=O6;if(X7.layers.test(z6.layers))G7(X7,Q6,z6,W7,b7,R7)}}function G7(y,Q6,z6,O6,q6,Y7){if(V!==null&&q6.isNodeMaterial)V.setObject(y,q6);if(y.onBeforeRender(k,Q6,z6,O6,q6,Y7),y.modelViewMatrix.multiplyMatrices(z6.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),q6.onBeforeRender(k,Q6,z6,O6,y,Y7),q6.transparent===!0&&q6.side===V3&&q6.forceSinglePass===!1)q6.side=c3,q6.needsUpdate=!0,k.renderBufferDirect(z6,Q6,O6,q6,y,Y7),q6.side=F0,q6.needsUpdate=!0,k.renderBufferDirect(z6,Q6,O6,q6,y,Y7),q6.side=V3;else k.renderBufferDirect(z6,Q6,O6,q6,y,Y7);y.onAfterRender(k,Q6,z6,O6,q6,Y7)}function U7(y){let Q6=0;for(let z6 of y)if(z6.texture!==null)Q6++;return Q6}function q7(y,Q6,z6){if(Q6.isScene!==!0)Q6=J6;let O6=B6.get(y),q6=I.state.lights,Y7=I.state.shadowsArray,E7=q6.state.version,X7=V6.getParameters(y,q6.state,Y7,Q6,z6,I.state.lightProbeGridArray),W7=V6.getProgramCacheKey(X7),R7=O6.programs;O6.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?Q6.environment:null,O6.fog=Q6.fog;let b7=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;if(O6.envMap=a6.get(y.envMap||O6.environment,b7),O6.envMapRotation=O6.environment!==null&&y.envMap===null?Q6.environmentRotation:y.envMapRotation,R7===void 0)y.addEventListener("dispose",D7),R7=new Map,O6.programs=R7,O6.programVariants=new Map;let m7=R7.get(W7);if(m7!==void 0){if(O6.currentProgram===m7&&O6.lightsStateVersion===E7)return i7(y,X7),m7}else{if(X7.uniforms=V6.getUniforms(y),V!==null&&y.isNodeMaterial)V.build(y,z6,X7);y.onBeforeCompile(X7,k),m7=V6.acquireProgram(X7,W7),R7.set(W7,m7),O6.uniforms=X7.uniforms}let X6=O6.uniforms;if(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)X6.clippingPlanes=C6.uniform;if(i7(y,X7),O6.needsLights=j7(y),O6.lightsStateVersion=E7,O6.needsLights)X6.ambientLightColor.value=q6.state.ambient,X6.lightProbe.value=q6.state.probe,X6.sunLights.value=q6.state.sun,X6.sunLightShadows.value=q6.state.sunShadow,X6.directionalLights.value=q6.state.directional,X6.directionalLightShadows.value=q6.state.directionalShadow,X6.spotLights.value=q6.state.spot,X6.spotLightShadows.value=q6.state.spotShadow,X6.rectAreaLights.value=q6.state.rectArea,X6.ltc_1.value=q6.state.rectAreaLTC1,X6.ltc_2.value=q6.state.rectAreaLTC2,X6.pointLights.value=q6.state.point,X6.pointLightShadows.value=q6.state.pointShadow,X6.hemisphereLights.value=q6.state.hemi,X6.sunShadowMatrix.value=q6.state.sunShadowMatrix,X6.sunShadowCascade.value=q6.state.sunShadowCascade,X6.directionalShadowMatrix.value=q6.state.directionalShadowMatrix,X6.spotLightMatrix.value=q6.state.spotLightMatrix,X6.spotLightMap.value=q6.state.spotLightMap,X6.pointShadowMatrix.value=q6.state.pointShadowMatrix;return O6.numLightProbeGrids=U7(I.state.lightProbeGridArray),O6.currentProgram=m7,O6.uniformsList=null,m7}function d7(y,Q6,z6,O6,q6){let Y7=B6.get(y),E7=Y7.currentProgram.id+","+O6+","+q6,X7=Y7.programVariants.get(E7);if(X7===void 0)X7=q7(y,Q6,z6),Y7.programVariants.set(E7,X7);else Y7.currentProgram=X7,Y7.uniformsList=null,Y7.outputColorSpace=O6,Y7.toneMapping=q6;return X7}function I7(y){if(y.uniformsList===null){let Q6=y.currentProgram.getUniforms();y.uniformsList=JD.seqWithValue(Q6.seq,y.uniforms)}return y.uniformsList}function i7(y,Q6){let z6=B6.get(y);z6.outputColorSpace=Q6.outputColorSpace,z6.batching=Q6.batching,z6.batchingColor=Q6.batchingColor,z6.instancing=Q6.instancing,z6.instancingColor=Q6.instancingColor,z6.instancingMorph=Q6.instancingMorph,z6.skinning=Q6.skinning,z6.morphTargets=Q6.morphTargets,z6.morphNormals=Q6.morphNormals,z6.morphColors=Q6.morphColors,z6.morphTargetsCount=Q6.morphTargetsCount,z6.numClippingPlanes=Q6.numClippingPlanes,z6.numIntersection=Q6.numClipIntersection,z6.vertexAlphas=Q6.vertexAlphas,z6.vertexTangents=Q6.vertexTangents,z6.toneMapping=Q6.toneMapping}function Y3(y,Q6,z6,O6,q6){if(Q6.isScene!==!0)Q6=J6;h6.resetTextureUnits();let Y7=Q6.fog,E7=O6.isMeshStandardMaterial||O6.isMeshLambertMaterial||O6.isMeshPhongMaterial?Q6.environment:null,X7=u===null?k.outputColorSpace:u.isXRRenderTarget===!0?u.texture.colorSpace:o7.workingColorSpace,W7=O6.isMeshStandardMaterial||O6.isMeshLambertMaterial&&!O6.envMap||O6.isMeshPhongMaterial&&!O6.envMap,R7=a6.get(O6.envMap||E7,W7),b7=O6.vertexColors===!0&&!!z6.attributes.color&&z6.attributes.color.itemSize===4,m7=!!z6.attributes.tangent&&(!!O6.normalMap||O6.anisotropy>0),X6=!!z6.morphAttributes.position,j6=!!z6.morphAttributes.normal,i6=!!z6.morphAttributes.color,N7=z5;if(O6.toneMapped){if(u===null||u.isXRRenderTarget===!0)N7=k.toneMapping}let e6=z6.morphAttributes.position||z6.morphAttributes.normal||z6.morphAttributes.color,Q7=e6!==void 0?e6.length:0,K7=B6.get(O6),u7=I.state.lights;if(n===!0){if(H6===!0||y!==d){let H3=y===d&&O6.id===t;C6.setState(O6,y,H3)}}let _7=!1,a7=!1;if(O6.version===K7.__version){if(K7.needsLights&&K7.lightsStateVersion!==u7.state.version)_7=!0;else if(q6.isBatchedMesh&&K7.batching===!1)_7=!0;else if(!q6.isBatchedMesh&&K7.batching===!0)_7=!0;else if(q6.isBatchedMesh&&K7.batchingColor===!0&&q6._colorsTexture===null)_7=!0;else if(q6.isBatchedMesh&&K7.batchingColor===!1&&q6._colorsTexture!==null)_7=!0;else if(q6.isInstancedMesh&&K7.instancing===!1)_7=!0;else if(!q6.isInstancedMesh&&K7.instancing===!0)_7=!0;else if(q6.isSkinnedMesh&&K7.skinning===!1)_7=!0;else if(!q6.isSkinnedMesh&&K7.skinning===!0)_7=!0;else if(q6.isInstancedMesh&&K7.instancingColor===!0&&q6.instanceColor===null)_7=!0;else if(q6.isInstancedMesh&&K7.instancingColor===!1&&q6.instanceColor!==null)_7=!0;else if(q6.isInstancedMesh&&K7.instancingMorph===!0&&q6.morphTexture===null)_7=!0;else if(q6.isInstancedMesh&&K7.instancingMorph===!1&&q6.morphTexture!==null)_7=!0;else if(K7.envMap!==R7)_7=!0;else if(O6.fog===!0&&K7.fog!==Y7)_7=!0;else if(K7.numClippingPlanes!==void 0&&(K7.numClippingPlanes!==C6.numPlanes||K7.numIntersection!==C6.numIntersection))_7=!0;else if(K7.vertexAlphas!==b7)_7=!0;else if(K7.vertexTangents!==m7)_7=!0;else if(K7.morphTargets!==X6)_7=!0;else if(K7.morphNormals!==j6)_7=!0;else if(K7.morphColors!==i6)_7=!0;else if(K7.morphTargetsCount!==Q7)_7=!0;else if(K7.numLightProbeGrids!==U7(I.state.lightProbeGridArray))_7=!0;else if(K7.outputColorSpace!==X7||K7.toneMapping!==N7)a7=!0}else _7=!0,K7.__version=O6.version;let e7=K7.currentProgram;if(_7===!0||a7===!0){if(e7=a7===!0?d7(O6,Q6,q6,X7,N7):q7(O6,Q6,q6),V&&O6.isNodeMaterial)V.onUpdateProgram(O6,e7,K7)}let D5=!1,h7=!1,D3=!1,V7=e7.getUniforms(),W3=K7.uniforms;if($6.useProgram(e7.program))D5=!0,h7=!0,D3=!0;if(O6.id!==t)t=O6.id,h7=!0;if(D5||d!==y){if($6.buffers.depth.getReversed()&&y.reversedDepth!==!0)y._reversedDepth=!0,y.updateProjectionMatrix();V7.setValue(f,"projectionMatrix",y.projectionMatrix),V7.setValue(f,"viewMatrix",y.matrixWorldInverse);let w3=V7.map.cameraPosition;if(w3!==void 0)w3.setValue(f,Y6.setFromMatrixPosition(y.matrixWorld));if(b6.logarithmicDepthBuffer)V7.setValue(f,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2));if(O6.isMeshPhongMaterial||O6.isMeshToonMaterial||O6.isMeshLambertMaterial||O6.isMeshBasicMaterial||O6.isMeshStandardMaterial||O6.isShaderMaterial)V7.setValue(f,"isOrthographic",y.isOrthographicCamera===!0);if(d!==y)d=y,h7=!0,D3=!0}if(K7.needsLights){if(u7.state.sunShadowMap.length>0)V7.setValue(f,"sunShadowMap",u7.state.sunShadowMap,h6);if(u7.state.directionalShadowMap.length>0)V7.setValue(f,"directionalShadowMap",u7.state.directionalShadowMap,h6);if(u7.state.spotShadowMap.length>0)V7.setValue(f,"spotShadowMap",u7.state.spotShadowMap,h6);if(u7.state.pointShadowMap.length>0)V7.setValue(f,"pointShadowMap",u7.state.pointShadowMap,h6)}if(q6.isSkinnedMesh){V7.setOptional(f,q6,"bindMatrix"),V7.setOptional(f,q6,"bindMatrixInverse");let H3=q6.skeleton;if(H3){if(H3.boneTexture===null)H3.computeBoneTexture();V7.setValue(f,"boneTexture",H3.boneTexture,h6)}}if(q6.isBatchedMesh){if(V7.setOptional(f,q6,"batchingTexture"),V7.setValue(f,"batchingTexture",q6._matricesTexture,h6),V7.setOptional(f,q6,"batchingIdTexture"),V7.setValue(f,"batchingIdTexture",q6._indirectTexture,h6),V7.setOptional(f,q6,"batchingColorTexture"),q6._colorsTexture!==null)V7.setValue(f,"batchingColorTexture",q6._colorsTexture,h6)}let C5=z6.morphAttributes;if(C5.position!==void 0||C5.normal!==void 0||C5.color!==void 0)r.update(q6,z6,e7);if(h7||K7.receiveShadow!==q6.receiveShadow)K7.receiveShadow=q6.receiveShadow,V7.setValue(f,"receiveShadow",q6.receiveShadow);if((O6.isMeshStandardMaterial||O6.isMeshLambertMaterial||O6.isMeshPhongMaterial)&&O6.envMap===null&&Q6.environment!==null)W3.envMapIntensity.value=Q6.environmentIntensity;if(W3.dfgLUT!==void 0)W3.dfgLUT.value=HW();if(h7){if(V7.setValue(f,"toneMappingExposure",k.toneMappingExposure),K7.needsLights)s6(W3,D3);if(Y7&&O6.fog===!0)E6.refreshFogUniforms(W3,Y7);if(E6.refreshMaterialUniforms(W3,O6,s,U6,I.state.transmissionRenderTarget[y.id]),K7.needsLights&&K7.numLightProbeGrids>0){let H3=_,w3=0;for(let b5 of I.state.lightProbeGridArray){if(b5.texture===null)continue;H3.textures[w3]=b5.texture,H3.min[w3]=b5.boundingBox.min,H3.max[w3]=b5.boundingBox.max,H3.resolution[w3]=b5.resolution,w3++}for(let b5 in H3)H3[b5].length=w3;W3.probesSH.value=H3.textures,W3.probesMin.value=H3.min,W3.probesMax.value=H3.max,W3.probesResolution.value=H3.resolution}JD.upload(f,I7(K7),W3,h6)}if(O6.isShaderMaterial&&O6.uniformsNeedUpdate===!0)JD.upload(f,I7(K7),W3,h6),O6.uniformsNeedUpdate=!1;if(O6.isSpriteMaterial)V7.setValue(f,"center",q6.center);if(V7.setValue(f,"modelViewMatrix",q6.modelViewMatrix),V7.setValue(f,"normalMatrix",q6.normalMatrix),V7.setValue(f,"modelMatrix",q6.matrixWorld),O6.uniformsGroups!==void 0){let H3=O6.uniformsGroups;for(let w3=0,b5=H3.length;w3<b5;w3++){let vX=H3[w3];g6.update(vX,e7),g6.bind(vX,e7)}}return e7}function s6(y,Q6){y.ambientLightColor.needsUpdate=Q6,y.lightProbe.needsUpdate=Q6,y.sunLights.needsUpdate=Q6,y.sunLightShadows.needsUpdate=Q6,y.directionalLights.needsUpdate=Q6,y.directionalLightShadows.needsUpdate=Q6,y.pointLights.needsUpdate=Q6,y.pointLightShadows.needsUpdate=Q6,y.spotLights.needsUpdate=Q6,y.spotLightShadows.needsUpdate=Q6,y.rectAreaLights.needsUpdate=Q6,y.hemisphereLights.needsUpdate=Q6}function j7(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return h},this.getActiveMipmapLevel=function(){return v},this.getRenderTarget=function(){return u},this.setRenderTargetTextures=function(y,Q6,z6){let O6=B6.get(y);if(O6.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,O6.__autoAllocateDepthBuffer===!1)O6.__useRenderToTexture=!1;B6.get(y.texture).__webglTexture=Q6,B6.get(y.depthTexture).__webglTexture=O6.__autoAllocateDepthBuffer?void 0:z6,O6.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,Q6){let z6=B6.get(y);z6.__webglFramebuffer=Q6,z6.__useDefaultFramebuffer=Q6===void 0},this.setRenderTarget=function(y,Q6=0,z6=0){u=y,h=Q6,v=z6;let O6=null,q6=!1,Y7=!1;if(y){let X7=B6.get(y);if(X7.__useDefaultFramebuffer!==void 0){$6.bindFramebuffer(f.FRAMEBUFFER,X7.__webglFramebuffer),x.copy(y.viewport),j.copy(y.scissor),l=y.scissorTest,$6.viewport(x),$6.scissor(j),$6.setScissorTest(l),t=-1;return}else if(X7.__webglFramebuffer===void 0)h6.setupRenderTarget(y);else if(X7.__hasExternalTextures)h6.rebindTextures(y,B6.get(y.texture).__webglTexture,B6.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let b7=y.depthTexture;if(X7.__boundDepthTexture!==b7){if(b7!==null&&B6.has(b7)&&(y.width!==b7.image.width||y.height!==b7.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");h6.setupDepthRenderbuffer(y)}}let W7=y.texture;if(W7.isData3DTexture||W7.isDataArrayTexture||W7.isCompressedArrayTexture)Y7=!0;let R7=B6.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget){if(Array.isArray(R7[Q6]))O6=R7[Q6][z6];else O6=R7[Q6];q6=!0}else if(y.samples>0&&h6.useMultisampledRTT(y)===!1)O6=B6.get(y).__webglMultisampledFramebuffer;else if(Array.isArray(R7))O6=R7[z6];else O6=R7;x.copy(y.viewport),j.copy(y.scissor),l=y.scissorTest}else x.copy(b).multiplyScalar(s).floor(),j.copy(G6).multiplyScalar(s).floor(),l=M6;if(z6!==0)O6=S;if($6.bindFramebuffer(f.FRAMEBUFFER,O6))$6.drawBuffers(y,O6);if($6.viewport(x),$6.scissor(j),$6.setScissorTest(l),q6){let X7=B6.get(y.texture);f.framebufferTexture2D(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_CUBE_MAP_POSITIVE_X+Q6,X7.__webglTexture,z6)}else if(Y7){let X7=Q6;for(let W7=0;W7<y.textures.length;W7++){let R7=B6.get(y.textures[W7]);f.framebufferTextureLayer(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0+W7,R7.__webglTexture,z6,X7)}}else if(y!==null&&z6!==0){let X7=B6.get(y.texture);f.framebufferTexture2D(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_2D,X7.__webglTexture,z6)}t=-1};function s7(y){let Q6=B6.get(y);if(Q6.__readFormat!==y.format||Q6.__readType!==y.type)Q6.__readFormat=y.format,Q6.__readType=y.type,Q6.__formatReadable=b6.textureFormatReadable(y.format),Q6.__typeReadable=b6.textureTypeReadable(y.type);return Q6}if(this.readRenderTargetPixels=function(y,Q6,z6,O6,q6,Y7,E7,X7=0){if(!(y&&y.isWebGLRenderTarget)){f7("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let W7=B6.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&E7!==void 0){if(W7=W7[E7],Array.isArray(W7))W7=W7[0]}if(W7){$6.bindFramebuffer(f.FRAMEBUFFER,W7);try{let R7=y.textures[X7],b7=R7.format,m7=R7.type;if(y.textures.length>1)f.readBuffer(f.COLOR_ATTACHMENT0+X7);let X6=s7(R7);if(X6.__formatReadable===!1){f7("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(X6.__typeReadable===!1){f7("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(Q6>=0&&Q6<=y.width-O6&&(z6>=0&&z6<=y.height-q6))f.readPixels(Q6,z6,O6,q6,f6.convert(b7),f6.convert(m7),Y7)}finally{let R7=u!==null?B6.get(u).__webglFramebuffer:null;$6.bindFramebuffer(f.FRAMEBUFFER,R7)}}},this.readRenderTargetPixelsAsync=async function(y,Q6,z6,O6,q6,Y7,E7,X7=0){if(!(y&&y.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let W7=B6.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&E7!==void 0){if(W7=W7[E7],Array.isArray(W7))W7=W7[0]}if(W7)if(Q6>=0&&Q6<=y.width-O6&&(z6>=0&&z6<=y.height-q6)){$6.bindFramebuffer(f.FRAMEBUFFER,W7);let R7=y.textures[X7],b7=R7.format,m7=R7.type;if(y.textures.length>1)f.readBuffer(f.COLOR_ATTACHMENT0+X7);let X6=s7(R7);if(X6.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(X6.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let j6=f.createBuffer();f.bindBuffer(f.PIXEL_PACK_BUFFER,j6),f.bufferData(f.PIXEL_PACK_BUFFER,Y7.byteLength,f.STREAM_READ),f.readPixels(Q6,z6,O6,q6,f6.convert(b7),f6.convert(m7),0),f.bindBuffer(f.PIXEL_PACK_BUFFER,null);let i6=u!==null?B6.get(u).__webglFramebuffer:null;$6.bindFramebuffer(f.FRAMEBUFFER,i6);let N7=f.fenceSync(f.SYNC_GPU_COMMANDS_COMPLETE,0);return f.flush(),await K8(f,N7,4),f.bindBuffer(f.PIXEL_PACK_BUFFER,j6),f.getBufferSubData(f.PIXEL_PACK_BUFFER,0,Y7),f.bindBuffer(f.PIXEL_PACK_BUFFER,null),f.deleteBuffer(j6),f.deleteSync(N7),Y7}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,Q6=null,z6=0){let O6=Math.pow(2,-z6),q6=Math.floor(y.image.width*O6),Y7=Math.floor(y.image.height*O6),E7=Q6!==null?Q6.x:0,X7=Q6!==null?Q6.y:0;h6.setTexture2D(y,0),f.copyTexSubImage2D(f.TEXTURE_2D,z6,0,0,E7,X7,q6,Y7),$6.unbindTexture()},this.copyTextureToTexture=function(y,Q6,z6=null,O6=null,q6=0,Y7=0){let E7,X7,W7,R7,b7,m7,X6,j6,i6,N7=y.isCompressedTexture?y.mipmaps[Y7]:y.image;if(z6!==null)E7=z6.max.x-z6.min.x,X7=z6.max.y-z6.min.y,W7=z6.isBox3?z6.max.z-z6.min.z:1,R7=z6.min.x,b7=z6.min.y,m7=z6.isBox3?z6.min.z:0;else{let V7=Math.pow(2,-q6);if(E7=Math.floor(N7.width*V7),X7=Math.floor(N7.height*V7),y.isDataArrayTexture)W7=N7.depth;else if(y.isData3DTexture)W7=Math.floor(N7.depth*V7);else W7=1;R7=0,b7=0,m7=0}if(O6!==null)X6=O6.x,j6=O6.y,i6=O6.z;else X6=0,j6=0,i6=0;let e6=f6.convert(Q6.format),Q7=f6.convert(Q6.type),K7;if(Q6.isData3DTexture)h6.setTexture3D(Q6,0),K7=f.TEXTURE_3D;else if(Q6.isDataArrayTexture||Q6.isCompressedArrayTexture)h6.setTexture2DArray(Q6,0),K7=f.TEXTURE_2D_ARRAY;else h6.setTexture2D(Q6,0),K7=f.TEXTURE_2D;$6.activeTexture(f.TEXTURE0),$6.pixelStorei(f.UNPACK_FLIP_Y_WEBGL,Q6.flipY),$6.pixelStorei(f.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q6.premultiplyAlpha),$6.pixelStorei(f.UNPACK_ALIGNMENT,Q6.unpackAlignment);let u7=$6.getParameter(f.UNPACK_ROW_LENGTH),_7=$6.getParameter(f.UNPACK_IMAGE_HEIGHT),a7=$6.getParameter(f.UNPACK_SKIP_PIXELS),e7=$6.getParameter(f.UNPACK_SKIP_ROWS),D5=$6.getParameter(f.UNPACK_SKIP_IMAGES);$6.pixelStorei(f.UNPACK_ROW_LENGTH,N7.width),$6.pixelStorei(f.UNPACK_IMAGE_HEIGHT,N7.height),$6.pixelStorei(f.UNPACK_SKIP_PIXELS,R7),$6.pixelStorei(f.UNPACK_SKIP_ROWS,b7),$6.pixelStorei(f.UNPACK_SKIP_IMAGES,m7);let h7=y.isDataArrayTexture||y.isData3DTexture,D3=Q6.isDataArrayTexture||Q6.isData3DTexture;if(y.isDepthTexture){let V7=B6.get(y),W3=B6.get(Q6),C5=B6.get(V7.__renderTarget),H3=B6.get(W3.__renderTarget);$6.bindFramebuffer(f.READ_FRAMEBUFFER,C5.__webglFramebuffer),$6.bindFramebuffer(f.DRAW_FRAMEBUFFER,H3.__webglFramebuffer);for(let w3=0;w3<W7;w3++){if(h7)f.framebufferTextureLayer(f.READ_FRAMEBUFFER,f.COLOR_ATTACHMENT0,B6.get(y).__webglTexture,q6,m7+w3),f.framebufferTextureLayer(f.DRAW_FRAMEBUFFER,f.COLOR_ATTACHMENT0,B6.get(Q6).__webglTexture,Y7,i6+w3);f.blitFramebuffer(R7,b7,R7+E7,b7+X7,X6,j6,X6+E7,j6+X7,f.DEPTH_BUFFER_BIT,f.NEAREST)}$6.bindFramebuffer(f.READ_FRAMEBUFFER,null),$6.bindFramebuffer(f.DRAW_FRAMEBUFFER,null)}else if(q6!==0||y.isRenderTargetTexture||B6.has(y)){let V7=B6.get(y),W3=B6.get(Q6);$6.bindFramebuffer(f.READ_FRAMEBUFFER,A),$6.bindFramebuffer(f.DRAW_FRAMEBUFFER,z);for(let C5=0;C5<W7;C5++){if(h7)f.framebufferTextureLayer(f.READ_FRAMEBUFFER,f.COLOR_ATTACHMENT0,V7.__webglTexture,q6,m7+C5);else f.framebufferTexture2D(f.READ_FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_2D,V7.__webglTexture,q6);if(D3)f.framebufferTextureLayer(f.DRAW_FRAMEBUFFER,f.COLOR_ATTACHMENT0,W3.__webglTexture,Y7,i6+C5);else f.framebufferTexture2D(f.DRAW_FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_2D,W3.__webglTexture,Y7);if(q6!==0)f.blitFramebuffer(R7,b7,R7+E7,b7+X7,X6,j6,X6+E7,j6+X7,f.COLOR_BUFFER_BIT,f.NEAREST);else if(D3)f.copyTexSubImage3D(K7,Y7,X6,j6,i6+C5,R7,b7,E7,X7);else f.copyTexSubImage2D(K7,Y7,X6,j6,R7,b7,E7,X7)}$6.bindFramebuffer(f.READ_FRAMEBUFFER,null),$6.bindFramebuffer(f.DRAW_FRAMEBUFFER,null)}else if(D3)if(y.isDataTexture||y.isData3DTexture)f.texSubImage3D(K7,Y7,X6,j6,i6,E7,X7,W7,e6,Q7,N7.data);else if(Q6.isCompressedArrayTexture)f.compressedTexSubImage3D(K7,Y7,X6,j6,i6,E7,X7,W7,e6,N7.data);else f.texSubImage3D(K7,Y7,X6,j6,i6,E7,X7,W7,e6,Q7,N7);else if(y.isDataTexture)f.texSubImage2D(f.TEXTURE_2D,Y7,X6,j6,E7,X7,e6,Q7,N7.data);else if(y.isCompressedTexture)f.compressedTexSubImage2D(f.TEXTURE_2D,Y7,X6,j6,N7.width,N7.height,e6,N7.data);else f.texSubImage2D(f.TEXTURE_2D,Y7,X6,j6,E7,X7,e6,Q7,N7);if($6.pixelStorei(f.UNPACK_ROW_LENGTH,u7),$6.pixelStorei(f.UNPACK_IMAGE_HEIGHT,_7),$6.pixelStorei(f.UNPACK_SKIP_PIXELS,a7),$6.pixelStorei(f.UNPACK_SKIP_ROWS,e7),$6.pixelStorei(f.UNPACK_SKIP_IMAGES,D5),Y7===0&&Q6.generateMipmaps===!0&&Q6.mipmapsAutoUpdate===!0)f.generateMipmap(K7);$6.unbindTexture()},this.initRenderTarget=function(y){if(B6.get(y).__webglFramebuffer===void 0)h6.setupRenderTarget(y)},this.initTexture=function(y){if(y.isCubeTexture)h6.setTextureCube(y,0);else if(y.isData3DTexture)h6.setTexture3D(y,0);else if(y.isDataArrayTexture||y.isCompressedArrayTexture)h6.setTexture2DArray(y,0);else h6.setTexture2D(y,0);$6.unbindTexture()},this.resetState=function(){h=0,v=0,u=null,$6.reset(),m6.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return RY}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(D){this._outputColorSpace=D;let $=this.getContext();$.drawingBufferColorSpace=o7._getDrawingBufferColorSpace(D),$.unpackColorSpace=o7._getUnpackColorSpace()}}var v3={sim:{hz:60,maxSteps:8},world:{sunAzimuthDeg:24,sunElevationDeg:9,defaultSpot:"goldenHour"},camera:{fov:55,near:0.1,far:2000},render:{exposure:1,toneMapping:"aces"},debug:{warmupFrames:30}},oY={low:{tier:"low",dprCap:1.25,antialias:!1,shadows:!0,shadowMapSize:1024,waterGrid:128,maxParticles:600,post:!1,bloom:!1},medium:{tier:"medium",dprCap:1.5,antialias:!1,shadows:!0,shadowMapSize:1024,waterGrid:192,maxParticles:1500,post:!0,bloom:!0},high:{tier:"high",dprCap:2,antialias:!0,shadows:!0,shadowMapSize:2048,waterGrid:256,maxParticles:3000,post:!0,bloom:!0}};function Y1(){if(typeof navigator>"u")return"high";let D=navigator.userAgent,$=navigator.maxTouchPoints>0,Y=/iPhone|iPod/.test(D),X=/iPad/.test(D)||/Macintosh/.test(D)&&navigator.maxTouchPoints>1;if(Y)return(typeof screen<"u"?Math.max(screen.width,screen.height):844)<800?"low":"medium";if(X)return"medium";if($||/Android|Mobile/i.test(D)){let N=navigator.deviceMemory,K=navigator.hardwareConcurrency||4;return N!==void 0&&N<4||K<=4?"low":"medium"}return"high"}function s5(){let D=v3.world.sunAzimuthDeg*Math.PI/180,$=v3.world.sunElevationDeg*Math.PI/180;return{x:Math.sin(D)*Math.cos($),y:Math.sin($),z:Math.cos(D)*Math.cos($)}}function G3(D){let $=D>>>0||2654435769;return()=>{$=$+1831565813>>>0;let Y=$;return Y=Math.imul(Y^Y>>>15,Y|1),Y^=Y+Math.imul(Y^Y>>>7,Y|61),((Y^Y>>>14)>>>0)/4294967296}}var I6=(D,$,Y)=>D<$?$:D>Y?Y:D,v7=(D,$,Y)=>D+($-D)*Y,u6=(D,$,Y)=>{let X=I6((Y-D)/($-D),0,1);return X*X*(3-2*X)},UW=(D=0,$=0)=>({x:D,y:$}),f3=(D=0,$=0,Y=0)=>({x:D,y:$,z:Y}),QD=()=>({x:0,y:0,z:0,w:1});function WD(D,$=QD()){return $.x=0,$.y=Math.sin(D/2),$.z=0,$.w=Math.cos(D/2),$}function C2(D,$,Y,X=QD()){let N=Math.cos(D/2),K=Math.sin(D/2),M=Math.cos($/2),J=Math.sin($/2),L=Math.cos(Y/2),Q=Math.sin(Y/2);return X.w=N*M*L+K*J*Q,X.x=N*J*L+K*M*Q,X.y=K*M*L-N*J*Q,X.z=N*M*Q-K*J*L,X}function X1(D,$,Y,X){return X.x=D.x+($.x-D.x)*Y,X.y=D.y+($.y-D.y)*Y,X.z=D.z+($.z-D.z)*Y,X}function N1(D,$,Y,X){let K=D.x*$.x+D.y*$.y+D.z*$.z+D.w*$.w<0?-1:1;X.x=D.x+($.x*K-D.x)*Y,X.y=D.y+($.y*K-D.y)*Y,X.z=D.z+($.z*K-D.z)*Y,X.w=D.w+($.w*K-D.w)*Y;let M=Math.hypot(X.x,X.y,X.z,X.w)||1;return X.x/=M,X.y/=M,X.z/=M,X.w/=M,X}function p2(){return{count:0,front:null,back:null,center:UW(0.5,0.6),spread:0,angle:0}}function sY(D,$="state"){if(typeof D==="number")return Number.isFinite(D)?null:$;if(D&&typeof D==="object")for(let[Y,X]of Object.entries(D)){let N=sY(X,`${$}.${Y}`);if(N)return N}return null}function K1(D,$,Y,X){X.t=D.t+($.t-D.t)*Y,X.tick=$.tick,X.run=$.run,X.score=$.score,X.input=$.input,X.events=$.events;let N=X.board.pos,K=X.board.quat,M=X.rider.pos,J=X.rider.quat;return Object.assign(X.board,$.board),Object.assign(X.rider,$.rider),X.board.pos=X1(D.board.pos,$.board.pos,Y,N),X.board.quat=N1(D.board.quat,$.board.quat,Y,K),X.rider.pos=X1(D.rider.pos,$.rider.pos,Y,M),X.rider.quat=N1(D.rider.quat,$.rider.quat,Y,J),X}var CW=["menu","runup","throw","mount","skim","wave","air","wipeout","summary"],BW=["low","medium","high"],FW={runup:2,throw:6,mount:7,skim:9,wave:14,air:16,summary:24};function M1(D){let $=new URLSearchParams(D),Y=(L)=>$.get(L)==="1"||$.get(L)==="true",X=(L,Q)=>{let H=$.get(L);if(H===null||H==="")return Q;let Z=Number(H);return Number.isFinite(Z)?Z:Q},N=$.get("phase"),K=N&&CW.includes(N)?N:null,M=$.get("q"),J=M&&BW.includes(M)?M:null;return{phase:K,t:X("t",K?FW[K]??0:0),seed:Math.floor(X("seed",1)),autopilot:Y("autopilot")||Y("replaydemo"),freeze:Y("freeze"),quality:J,stats:Y("stats"),timescale:Math.max(0.05,X("timescale",1)),warmup:Math.max(0,Math.floor(X("warmup",v3.debug.warmupFrames))),nohud:Y("nohud"),adapt:$.get("adapt")==="1"||$.get("adapt")!=="0"&&!Y("freeze")&&!Y("autopilot")&&!Y("manual")&&!$.get("dpr"),dpr:$.get("dpr")?Math.max(0.5,Math.min(4,X("dpr",1))):null,manual:Y("manual"),replaydemo:Y("replaydemo"),replayName:$.get("name")??void 0}}function OW(D){window.addEventListener("error",($)=>D.push(String($.error?.stack??$.message))),window.addEventListener("unhandledrejection",($)=>D.push(`unhandledrejection: ${String($.reason?.stack??$.reason)}`))}function J1(D,$){let Y=[];OW(Y);let X={ready:!1,frame:0,get state(){return $.getState()},options:D,fps:0,errors:Y,setPhase:(N,K)=>$.setPhase(N,K),setPaused:(N)=>$.setPaused(N),renderStats:()=>$.renderStats(),nanPath:()=>sY($.getState()),phaseLog:[],advance:(N)=>$.advance?$.advance(N):Promise.resolve(),eventCounts:{}};return window.__skim=X,X}function L1(){let D=new Float32Array(240),$=new Float32Array(240),Y=new Float32Array(240),X=0,N=0,K=(J,L,Q)=>{let H=Math.min(Q,N);if(H===0)return 0;for(let W=0;W<H;W++)Y[W]=J[(X-1-W+240)%240];let Z=Y.subarray(0,H);return Z.sort(),Z[Math.min(H-1,Math.max(0,Math.round(L*(H-1))))]},M=(J,L)=>{let Q=Math.min(L,N);if(Q===0)return 0;let H=0;for(let Z=0;Z<Q;Z++)H+=J[(X-1-Z+240)%240];return H/Q};return{push(J,L){D[X]=J,$[X]=L,X=(X+1)%240,N=Math.min(N+1,240)},reset(){N=0},interval:(J,L=240)=>K(D,J,L),meanInterval:(J=240)=>M(D,J),cpu:(J,L=240)=>K($,J,L),meanCpu:(J=240)=>M($,J),count:()=>N}}var RW=20,qW=17.6,I4=[2,1.75,1.5,1.33,1.25,1.1,1];function Q1(D,$){let Y=new Float32Array(60),X=0,N=0,K=D.maxDpr(),M=K,J=90,L=0,Q=0,H=300,Z=0,W=M,B=null,C=0,R=!1,U=0,E=1200,O="ok",_=()=>K>=1.5?1.25:Math.min(K,1),F=(k,T)=>{let V=k;for(let S=0;S<T;S++){let A=_();for(let z of I4)if(z<V-0.01){A=Math.max(z,_());break}V=A}return V},I=(k)=>{for(let T=I4.length-1;T>=0;T--)if(I4[T]>k+0.01)return Math.min(I4[T],K);return K},q=()=>{N=0,X=0,L=0,Q=0},G=(k)=>{M=k,D.setDpr(k),q(),J=45},P=()=>{let k=0;for(let T=0;T<N;T++)k+=Y[T];return N?k/N:0};return{enabled:$.enabled,frame(k){if(!$.enabled)return;if(k>250||k<=0)return;let T=D.maxDpr();if(Math.abs(T-K)>0.01)K=T,B=null,G(K);if(J>0){J--;return}if(Y[X]=k,X=(X+1)%Y.length,N=Math.min(N+1,Y.length),N<Y.length)return;if(U>0){U--,O="hold (not fill-bound)";return}let V=P();if(V>RW){if(Q=0,L++,Z>0){Z=0,H=Math.min(H*2,3600),G(W),O="probe undone";return}if(L<30)return;if(B===null)B=M,C=V,R=!1;else if(V<C*0.93)R=!0;if(M>_()+0.01){G(F(M,V>30?2:1)),O="dpr ↓";return}if(!R){G(B),B=null,U=E,E=Math.min(E*2,14400),O="hold (not fill-bound)";return}if(L>=90&&!$.tierPinned&&D.tier()!=="low")D.setTier(D.tier()==="high"?"medium":"low"),K=D.maxDpr(),B=null,G(K),J=120,O="tier ↓";return}if(L=0,B=null,Z>0)Z--;if(V<qW){if(Q++,Q>=H&&M<K-0.01){W=M,Z=180,G(I(M)),O="probe ↑";return}if(Z===0)O="ok"}else Q=0},reset(){q(),J=Math.max(J,60),B=null},dpr:()=>M,status:()=>$.enabled?O:"off"}}function W1(){let D=document.createElement("div");D.id="skim-stats",D.style.cssText="position:fixed;left:calc(env(safe-area-inset-left) + 76px);top:calc(env(safe-area-inset-top) + 6px);z-index:99;font:600 12px/1.35 ui-monospace,Menlo,monospace;color:#fff;background:rgba(0,0,0,.62);padding:6px 8px;border-radius:6px;white-space:pre;pointer-events:auto;-webkit-user-select:none;user-select:none",document.body.appendChild(D);let $=!0;D.addEventListener("pointerdown",(X)=>{X.stopPropagation(),$=!$,D.style.fontSize=$?"12px":"9px"});let Y=0;return{update(X){let N=performance.now();if(N-Y<500)return;Y=N;let{stats:K,gpu:M}=X,J=M&&M.total!==void 0?`gpu ${M.total.toFixed(1)}ms (scene ${(M.scene??0).toFixed(1)} post ${(M.post??0).toFixed(1)})
`:"";D.textContent=`${X.fps.toFixed(0).padStart(3)} fps   ${X.tier.toUpperCase()}  dpr ${X.dpr.toFixed(2)}
frame p50 ${K.interval(0.5).toFixed(1)}  p95 ${K.interval(0.95).toFixed(1)}  max ${K.interval(1).toFixed(0)} ms
cpu   p50 ${K.cpu(0.5).toFixed(1)}  p95 ${K.cpu(0.95).toFixed(1)} ms
`+J+`calls ${X.calls}  tris ${(X.triangles/1000).toFixed(0)}k  tex ${X.textures}  prog ${X.programs}
${X.width}×${X.height}px  adapt: ${X.adaptive}
${X.phase}${X.extra?"  "+X.extra:""}`}}}var l2=4,L5=10,Y5=0.293,_W=14.5,PW=-5.3,V0=6.8,k4=(D,$)=>Math.sqrt(D*D+$*$)-$,aY=14,AW=37,Z1=1.3,VW=6.1,IW=-12,kW=-16,TW=0.6,G1=3.3,zW=[0.72,1,0.92,0.78,0.88,0.7],E1={morningGlass:{size:0.85,chop:0.55},goldenHour:{size:1,chop:1},southSwell:{size:1.12,chop:1.35}};function H1(D,$){let Y=E1[$]??E1.goldenHour,X=G3(D*7919+13),N=Math.PI*2,K=[{id:0,amplitude:0.055*Y.chop,wavelength:31,phase:X()*N,dirX:0.14,dirZ:-0.99,tStart:-1e9,tEnd:1e9},{id:1,amplitude:0.04*Y.chop,wavelength:13,phase:X()*N,dirX:-0.31,dirZ:-0.95,tStart:-1e9,tEnd:1e9},{id:2,amplitude:0.026*Y.chop,wavelength:7.3,phase:X()*N,dirX:0.5,dirZ:-0.866,tStart:-1e9,tEnd:1e9},{id:3,amplitude:0.016*Y.chop,wavelength:4.1,phase:X()*N,dirX:-0.64,dirZ:-0.768,tStart:-1e9,tEnd:1e9}],M=(F,I)=>G3((Math.imul(D|0,73856093)^Math.imul(F|0,19349663)^Math.imul(I,83492791))>>>0)(),J=(F)=>(F%6+6)%6===0,L=(F)=>-3.6-1.8*M(F,3),Q=(F)=>Math.sqrt(AW-L(F)),H=(F)=>aY+F*V0,Z=H(0)+Q(0)/Y5,W=new Map;function B(F){let I=W.get(F);if(I)return I;let q=J(F),G=J(F-1),P=((F+1)%6+6)%6,k=Math.min(1,zW[P]*(q?1:0.88+0.24*M(F,1))),T=(0.4+1.5*k*k)*Y.size*(q?0.95+0.1*M(F,2):1),V=q?L(F):-2.2-3.4*k-1.2*M(F,3),S=q?0.58+0.08*M(F,4):G?TW+0.06*M(F,4):0.4+0.3*M(F,4),A=q?26+8*M(F,5):G?kW-6*M(F,5):(M(F,5)-0.5)*150,z=Q(F)-Z1*Y5,h=q?V+z*z+S*k4(A,6):13+6*T+3*M(F,6),v;if(q)v=H(F)+Q(F)/Y5;else if(G){let u=h-S*k4(IW-A,6);v=H(F-1)+Z1+VW+Math.sqrt(Math.max(u-V,1))/Y5}else v=Z+F*V0+(M(F,7)-0.5)*2.4;if(I={id:F,tApex:v,height:T,size:k,peakX:A,breakZ:h,breakZMin:9+3*T,peelSlope:S,apexZ:V,oblique:q?0.0015:G?0:(M(F,8)-0.5)*0.012,phase:F===0?0:M(F,9)*N},W.size>256)W.clear();return W.set(F,I),I}let C=6,R=new Float64Array(C).fill(NaN),U=Array(C).fill([]),E=0;function O(F){for(let T=0;T<C;T++)if(R[T]===F)return U[T];let I=F+PW/Y5,q=F+_W/Y5,G=Math.floor((I-Z-8)/V0),P=Math.ceil((q-Z+8)/V0),k=[];for(let T=G;T<=P;T++){let V=B(T);if(V.tApex>I&&V.tApex<q)k.push(V)}k.sort((T,V)=>T.tApex-V.tApex);while(k.length>L5)k.pop();return R[E]=F,U[E]=k,E=(E+1)%C,k}let _=(F)=>F.tApex-Math.sqrt(F.breakZ-F.apexZ)/Y5;return{seed:D,spot:$,trains:()=>K,setWaves:O,runStart(F){let I=6*V0,q=Math.ceil((F-(aY-G1))/I-0.000000001);return aY-G1+q*I},nextSetIn(F){let I=Math.floor((F-Z)/V0)-1;for(let q=I;q<I+14;q++){let G=B(q);if(G.size<0.8)continue;let P=_(G);if(P>=F)return P-F}return 0}}}var SW=`
#ifndef SKIM_WATER_CHUNK
#define SKIM_WATER_CHUNK
#define WATER_MAX_TRAINS ${l2}
#define WATER_MAX_WAVES ${L5}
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
`;function U1(){let D={uWaterTime:{value:0},uTrainA:{value:Array(l2*4).fill(0)},uTrainD:{value:Array(l2*2).fill(0)},uWaveA:{value:Array(L5*4).fill(0)},uWaveB:{value:Array(L5*4).fill(0)},uWaveC:{value:Array(L5*4).fill(0)}};return{glsl:SW,uniforms:D}}var C1=9.81,d2=Y5,tY=0.55,ZD=0.08,B1=0.559,a5=(D,$,Y)=>D+($-D)*Y;function rY(D){let $=Math.exp(-Math.abs(D)),Y=$*$;return 4*Y/((1+Y)*(1+Y))}function F1(D){return Math.max(D,0)+Math.log(1+Math.exp(-Math.abs(D)))}function GD(D,$){let Y=-0.006*$+0.058*F1(-$/2)-0.0402-0.276*F1(($-24)/6);return I6(Y,-9,3)}var wW=()=>({q:0,zA:0,zc:0,d:0,zBk:0,tauB:0,sB:0,Hc:0,Hpre:0,Lf:1,Lb:1,toe:1,hump:0,film:0,u:0,fade:0,c:0});function ED(D,$,Y,X,N,K){let M=D.phase,J=d2*(D.tApex-X)+D.oblique*$,L=D.apexZ+u6(5,1.5,J)*(1.2*Math.sin(0.19*$+M)+0.6*Math.sin(0.47*$+2.3*M)),Q=Math.max(J,0),H=L+Q*Q,Z=Y-H,W=D.breakZ-D.peelSlope*k4($-D.peakX,6),B=0.5*(W+D.breakZMin+Math.sqrt((W-D.breakZMin)*(W-D.breakZMin)+4)),R=(Math.sqrt(B-L)-J)/d2,U=0.55+0.45*Math.exp(-(($-D.peakX)/70)*(($-D.peakX)/70)),E=u6(14.5,13,J),O=u6(-5.3,-4.2,J),_=0.5+0.5*u6(170,B+3,H),F=u6(0.55,1.6,R),I=a5(0.3,1,u6(L+8,B,H))*u6(L+0.5,L+7,H),q=D.height*U*E*_,G=q*a5(1,0.58,F)*I,P=u6(-7,-0.6,R),k=u6(-0.8,0.05,R),T=a5(a5(7,0.85*G+0.15,P),0.34*G+0.06,k);T=a5(T,G+0.3,F);let V=a5(9,3+1.5*G,P),S=rY(Z/(Z<0?T:V)),A=u6(0.7,1.3,R)*(1-u6(1.6,3.6,R)),z=0.16*q*I*A*rY((Z+0.9*q)/(0.7*q+0.2)),h=-0.13*G*P*(1-F)*rY((Z+1.7*T+1.6)/2.6)*u6(0.25,0.9,N),v=Math.min(1.2,0.35*(H-L)),u=J>0?H-v:L+tY*J*J,t=Y-u,x=(0.035+0.07*I6(D.height/1.4,0,1))*(J>0?1:Math.exp(0.45*J)),j=t>0?x*(1-Math.exp(-t/2)):Math.max(x*t/2,-0.3);return K.q=J,K.zA=L,K.zc=H,K.d=Z,K.zBk=B,K.tauB=R,K.sB=F,K.Hc=G,K.Hpre=q,K.Lf=T,K.Lb=V,K.toe=2*T+0.4+1.3*q*A,K.hump=G*S+z+h,K.film=a5(-0.3,j,O*E),K.u=t,K.fade=O*E,K.c=2*Q*d2,K}function O1(D){return u6(-0.5,-0.1,D.tauB)*(1-u6(1.25,1.75,D.tauB))*u6(0.2,0.45,D.Hc)}function jW(D){return a5(1.75,-0.75,u6(-0.35,0.85,D.tauB))}var R1=(D,$)=>{let Y=U1(),X=wW(),N=[],K=6,M=new Float64Array(6).fill(NaN),J=[,,,,,,].fill(N),L=0,Q=(O)=>{for(let I=0;I<6;I++)if(M[I]===O)return J[I];let _=$.setWaves?$.setWaves(O):N,F=_.length>L5?_.slice(0,L5):_;return M[L]=O,J[L]=F,L=(L+1)%6,F};function H(O,_,F,I){let q=$.trains(F),G=0;for(let P=0;P<q.length&&P<l2;P++){let k=q[P],T=2*Math.PI/k.wavelength;G+=k.amplitude*Math.sin(T*(k.dirX*O+k.dirZ*_)-Math.sqrt(C1*T)*F+k.phase)}return G*u6(0.15,1.6,I)}function Z(O,_,F){let I=GD(O,_),q=-I,G=Q(F),P=-0.3,k=0;for(let V=0;V<G.length;V++){let S=ED(G[V],O,_,F,q,X);if(S.film>P)P=S.film;k+=S.hump}let T=Math.max(H(O,_,F,q),I+P);return T+I6((T-I)/0.12,0,1)*k}function W(O,_,F){return Math.max(Z(O,_,F),GD(O,_))}function B(O,_,F,I){let q=(k,T)=>{let V=ED(O,_,0,k,1,X),S=V.zc,A=Z(_,S,k);V=ED(O,_,S,k,-GD(_,S),X);let z=O1(V),h=jW(V),v=0.78*(1-B1)*V.Hc,u=0.8*V.Lf+v+v*Math.cos(h),t=B1*V.Hc+v*Math.sin(h);return T.x=_,T.z=S-z*u,T.y=A+z*(t-V.Hc),V},G=0.02;q(F+0.02,C);let P=q(F,I.pos);return I.vel.x=0,I.vel.y=(C.y-I.pos.y)/0.02,I.vel.z=(C.z-I.pos.z)/0.02,I.waveId=O.id,I.strength=O1(P),I.whitewash=u6(0.55,1,P.tauB)*P.fade,I.crestZ=P.zc,I.height=P.Hc,I.speed=P.c,I.sinceBreak=P.tauB,I}let C={x:0,y:0,z:0},R=()=>({waveId:-1,strength:0,whitewash:0,pos:{x:0,y:0,z:0},vel:{x:0,y:0,z:0},crestZ:0,height:0,speed:0,sinceBreak:-1000});function U(O,_,F,I){let q=I??{height:0,normal:{x:0,y:1,z:0},velocity:{x:0,y:0,z:0},foam:0,breaking:0,depth:0,wetness:0,seabed:0},G=GD(O,_),P=-G,k=Q(F),T=-0.3,V=0,S=1,A=0,z=0,h=0.7*u6(-5,0.5,_),v=0,u=0,t=0,d=null,x=1e9;for(let b=0;b<k.length;b++){let G6=k[b],M6=ED(G6,O,_,F,P,X);if(M6.film>T)T=M6.film;V+=M6.hump;let w6=(Math.sqrt(Math.max(_-M6.zA,0))-M6.q)/d2,d6=M6.d>0?M6.tauB-w6:M6.tauB,n=u6(0.55,1,d6)*u6(-M6.toe,-M6.toe+0.4,M6.d)*Math.exp(-Math.max(w6,0)/4.5)*M6.fade;S*=1-n;let H6=M6.d<0?M6.toe:0.8*M6.Lb,Z6=u6(-0.6,0,M6.tauB)*(1-0.6*u6(1.5,6,M6.tauB))*Math.exp(-(M6.d/H6)*(M6.d/H6))*u6(0.08,0.3,M6.Hc);if(Z6>A)A=Z6;let Y6=M6.u>0?Math.exp(-M6.u/0.7)*(M6.q>0?1:Math.exp(0.6*M6.q))*M6.fade*u6(0.4,1.4,M6.tauB):0;if(Y6>z)z=Y6;let N6=M6.q>0?u6(0,0.3,M6.u):u6(M6.zA-0.3,M6.zA+0.5,_),J6=(-Math.sqrt(Math.max(_-M6.zA,0)/tY)-M6.q)/d2,m=N6*(1-0.85*u6(0,16,J6))*M6.fade;if(m>h)h=m;let K6=Math.max(P,0.25)+Math.max(M6.hump,0);v-=M6.c*Math.min(Math.max(M6.hump,0)/K6,1.1);let f=M6.u>0?Math.exp(-M6.u/6)*M6.fade:0;if(f>t)t=f,u=M6.q>0?-M6.c:-2*tY*M6.q*d2;let R6=Math.abs(M6.d)+(M6.q>0?0:1000);if(R6<x)x=R6,d=G6}let j=Math.max(H(O,_,F,P),G+T),l=I6((j-G)/0.12,0,1),c=j+l*V,o=c-G,a=I6(o/0.02,0,1);q.height=Math.max(c,G),q.depth=o,q.seabed=G,q.breaking=o>0?A*l:0,q.foam=o>0?I6(1-S+0.5*A+0.8*z,0,1)*a:0,q.wetness=Math.max(h,a);let U6=W(O+ZD,_,F)-W(O-ZD,_,F),s=W(O,_+ZD,F)-W(O,_-ZD,F);vW(q.normal,-U6,2*ZD,-s);let e=u6(0.5,0.1,P)*a;q.velocity.x=0,q.velocity.y=o>0?(W(O,_,F+0.02)-q.height)/0.02:0,q.velocity.z=o>0?a5(v*l,u*t+v*l,e):0;let p=q.lip??(q.lip=R());if(d)B(d,O,F,p);else p.waveId=-1,p.strength=0,p.whitewash=0,p.sinceBreak=-1000;return q}function E(O,_){let F=Q(_),I=[];for(let q of F){let G=ED(q,O,0,_,1,X);if(G.q<=0.3||G.fade<=0)continue;let P=q.apexZ+G.q*G.q,k=(q.breakZ-P)/q.peelSlope,T=k>0?Math.sqrt((k+6)*(k+6)-36):-1,V=P<q.breakZMin+0.5;I.push({id:q.id,crestZ:G.zc,height:G.Hc,speed:G.c,breaking:u6(-0.6,0.2,G.tauB),xMin:-1e4,xMax:1e4,peakX:q.peakX,breakXMin:V?-1e4:T>=0?q.peakX-T:1,breakXMax:V?1e4:T>=0?q.peakX+T:-1,atX:O})}return I.sort((q,G)=>q.crestZ-G.crestZ),I}return{seed:D,sets:$,sample:U,heightAt:W,seabedAt:GD,waves:(O)=>E(0,O),wavesAt:E,lipAt(O,_,F,I){let q=Q(F);for(let G=0;G<q.length;G++)if(q[G].id===O)return B(q[G],_,F,I??R());return null},shader:Y,updateUniforms(O){let _=Y.uniforms;_.uWaterTime.value=O;let F=$.trains(O),I=_.uTrainA.value,q=_.uTrainD.value;for(let V=0;V<l2;V++){let S=F[V],A=S?2*Math.PI/S.wavelength:1;I[V*4+0]=S?S.amplitude:0,I[V*4+1]=A,I[V*4+2]=Math.sqrt(C1*A),I[V*4+3]=S?S.phase:0,q[V*2+0]=S?S.dirX:0,q[V*2+1]=S?S.dirZ:-1}let G=Q(O),P=_.uWaveA.value,k=_.uWaveB.value,T=_.uWaveC.value;for(let V=0;V<L5;V++){let S=G[V];P[V*4+0]=S?d2*(S.tApex-O):0,P[V*4+1]=S?S.peakX:0,P[V*4+2]=S?S.height:0,P[V*4+3]=S?S.apexZ:0,k[V*4+0]=S?S.breakZ:40,k[V*4+1]=S?S.peelSlope:0.5,k[V*4+2]=S?S.oblique:0,k[V*4+3]=S?S.phase:0,T[V*4+0]=S?S.breakZMin:20,T[V*4+1]=S?I6(S.height/1.4,0,1):0,T[V*4+2]=S?1:0,T[V*4+3]=S?(S.id%64+64)%64:0}}}};function vW(D,$,Y,X){let N=Math.hypot($,Y,X)||1;D.x=$/N,D.y=Y/N,D.z=X/N}var X3={input:{defaultAspect:1.7777777777777777,flickWindowMs:120,velWindowMs:80,staleMs:70,historyMs:320,palmPx:110,roleDy:0.07,strideMin:0.05,strideFull:0.2,reverse:0.025,strideMinMs:110,strideMaxMs:650,flickMin:0.045,flickMinSpeed:0.3,throwGuardMs:350,mountSoloMs:140,pumpBackHeldMs:110,popV:0.9,popVFull:2.6,popTravel:0.045,popCooldownMs:450,popReleaseV:0.7,popPairMs:160,tapTravel:0.03,tapMs:300,keySteerRate:5,keyFront:{x:0.5,y:0.42},keyBack:{x:0.5,y:0.72},keyThrowSpeed:2.6},control:{maxTwist:0.5,maxSlide:0.13,slideRecenter:2.2,deadzone:0.1,maxTrim:0.12,steerRate:10,spreadNeutral:0.3,spreadWide:0.55},run:{startZ:-13,jog:2.5,capSloppy:7.2,capMax:9.4,strideKick:1.3,decay:1,accel:11,autoFrac:0.88,rhythmHold:0.8,strideLength:4.4,autoThrowDepth:0.06,autoThrowZ:7},throw:{softSpeed:0.8,perfectSpeed:1.6,perfectAngle:0.3,digAngle:0.85,ahead:1.6,side:-0.35,perfectBoost:0.9,flatBoost:0.5,softFactor:0.72,digSpeed:2.6,okBoost:-0.3,lateFactor:0.8,earlyPerfect:0.1,latePerfect:0.14,earlyGood:0.26,lateGood:0.34,lateOk:0.7,bufferDist:5,wetness:0.75,chase:1.1},mount:{minTime:0.12,perfectMin:0.2,perfectMax:1.5,goodMin:-0.35,goodMax:2.4,reachMax:4.5,lateGrace:0.6,lateSketchy:0.35,spreadMin:0.12,spreadMax:0.8,keepPerfect:1,keepGood:0.96,keepSketchy:0.8,perfectBonus:0.7,jumpTime:0.2,jumpHeight:0.32,timeout:4},board:{g:9.81,rideHeight:0.04,maxSpeed:22,slopeGain:0.85,maxSlope:1.3,dragBase:0.2,dragQuad:0.0075,dragSlow:0.85,slowSpeed0:3.4,slowSpeed1:1.2,dragDamp:2.4,dragDry:9.5,dryDepth:0.004,dragFree:1.25,planeSpeed:3.2,sinkSpeed:1.2,sinkDepth0:0.3,sinkDepth1:1,dragSink:1.8,deepDepth0:2.15,deepDepth1:3.8,dragDeep:4.5,pushBase:0.12,pushBreak:1.5,pushLow:0.35,pushLift0:0.35,pushLift1:0.9,punchKeep:0.35,punchSpeed0:3.5,punchSpeed1:7,faceDrive:5.5,faceSlope0:0.1,faceSlope1:0.4,faceSpeed:10.5,flatPump:0.3,flatPumpFade:0.55,flatPumpRecover:2.5,flatPumpMin:2.5,flatPumpMax:9,barrelWave:1,barrelLift:0.4,barrelSpeed:5,barrelLead:4.5,barrelDeep:1.5,barrelGrace:0.25,barrelMin:0.5,barrelBoost:1.8,barrelGrab:0.25,carryBreaking:0.12,carryBelow:3,carrySpeed:3.4,carryRate:2.2,swingSpeed:1,swingRate:4.5,grip:7.5,gripFree:1.6,carveKeep:0.9,carveDrag:0.55,turnRate:2.3,turnRateFast:1.7,pivotBoost:0.45,edgeRate:9,edgeLean:0.5,trimDrag:0.25,pumpDeadband:0.015,pumpDrive:0.95,pumpMash:0.8,pumpFloat:0.55,pumpKick:1,pumpKickSlope:0.22,pumpBog:0.6,pumpFlat:0.14,pumpRhythm:0.42,pumpMashPenalty:0.12,gAir:9.2,launchMinVy:2,launchRelV:1.8,popBase:1.5,popStrength:1.2,popKeep:1,popLip:1.2,popMemory:0.3,popMaxVy:6.2,popHold:0.45,popClimbMax:4.2,popClimbDecay:11,airPitchRange:0.55,airPitchRate:7,airAssist:0.6,airPush:1.6,airYawRate:1.1,spinTwist:1.5,spinRate:7,spinMin:2.3,airDrag:0.02,wobbleDecay:0.6,wobbleRecover:0.25,wobbleWipe:0.45,wobbleSteerWipe:0.9,wobbleSteerTime:0.5,wobbleSteerWobble:0.5,slamBreaking:0.7,slamClosing:6,slamSpeed:4.7,slamCooldown:1.6},landing:{pitchTol:0.24,yawTol:0.7,impactFree:6.5,impactScale:7,zoneWhitewash:1.6,zoneDry:0.6,perfect:0.45,good:1,sketchy:2.5,hopTime:0.4,boostPerfect:1.6,boostGood:0.6,sketchyKeep:0.7,transition:0.45},state:{waveLift:0.28,waveSlope:0.14,waveDepth:0.25,waveOff:0.7,stallSpeed:1.1,stallTime:0.6,shallowDepth:0.2,shallowSpeed:2.4,shallowTime:0.3,washTime:1.4,handsOffTime:0.35,handsPopGrace:0.6,handsLandGrace:0.4,handsMountGrace:1.2,wipeoutTime:1.6,endingTime:1.25,endingSplashAt:0.5,endingStepAt:0.3,endingStep2At:0.62,restartDelay:0.25,airPhaseTime:0.7,airPhaseClear:0.9,airPhaseLate:0.85,slowMoVy0:4.6,slowMoVy1:5.8,slowMoScale:0.42,slowMoApex0:1.4,slowMoApex1:3.4},score:{perMetre:3,maxMultiplier:9,flowSpeedMin:5.5,flowSpeedFull:10,flowRate:0.17,flowDrainSpeed:4,flowDrain:0.07,flowPerfectLanding:1,flowGoodLanding:0.6,flowBonus:0.25,flowWrap:0.5,perfectThrow:100,goodThrow:40,cleanMount:100,goodMount:40,airPerMetreHigh:120,airMinHeight:0.35,landPerfect:100,landGood:55,landSketchy:20,landPerMetre:10,comboStep:0.5,wrap:300,wrapMinOut:14,wrapBack:8,wrapWaveTime:0.9,soulCarve:150,soulTime:1.4,soulLift:0.35,soulVy:0.9,soulSpeed:6,soulCooldown:3.5,spin:170,spinPow:1.6,flowSpin:0.35,pocket:60,pocketTick:0.75,pocketLead:12,pocketGrace:0.5,flowPocket:0.3,barrel:200,barrelTick:0.5,barrelExit:300,flowBarrel:0.5,link:250,linkTime:0.6,linkSpeed:5.5,linkLaunchVy:2.5,linkMinWave:0.5,flowLink:0.6,storageKey:"skimline.bests.v1"},auto:{strideEvery:0.26,front:{x:0.5,y:0.42},back:{x:0.5,y:0.72},aspect:1.7777777777777777,steerGain:2.2,faceAngle:0.5,cruiseWeave:0.3,faceTime:1.1,pocketAir:5,pocketWrap:13,lineMax:0.5,minWave:0.3,airsBeforeWrap:1,wrapDepth:2,wrapSpeed:4.2,wrapZ:62,meetDepth:1.95,meetTime:4.4,meetSpeed:3.2,wrapLead:0.4,wrapMinWave:0.75,surfTheta:0.85,surfGain:2.2,surfFrac:0.5,pocketDist:4.5,pocketGain:0.03,surfFast:7.5,surfSlow:4.5,surfSlowDrop:0.25,surfMin:0.9,surfMax:4.5,surfMaxX:30,bigAirTime:0.75,ollieMax:0.65,spinMargin:0.3,againSpeed:6.5,loops:1,loopsExpert:3,ollieLook:0.2,airMinSpeed:6.2,homeDepth:1.55,popMinRise:0.9,popFall:0.45,popLook:0.14}};var y6=X3.board,H5=X3.control,y3=X3.landing;function X5(D){if(!Number.isFinite(D))return 0;if(D=(D+Math.PI)%(2*Math.PI),D<0)D+=2*Math.PI;return D-Math.PI}function T4(D,$,Y,X,N,K=0.4){let M=Math.sin(X)*K,J=Math.cos(X)*K;return I6((D.heightAt($+M,Y+J,N)-D.heightAt($-M,Y-J,N))/(2*K),-y6.maxSlope*2,y6.maxSlope*2)}function UD(D,$,Y,X,N,K,M=0.05){return(D.heightAt($+X*M,Y+N*M,K+M)-D.heightAt($,Y,K))/M}function HD(D,$){let{board:Y,rider:X,run:N}=D;if(N.phase==="wipeout"||N.phase==="summary")return;for(let K of D.events)if(K.type==="wipeout")return;if(X.onBoard){let K=(Math.abs(Y.edge)>0.15?-Math.sign(Y.edge):X.stance==="goofy"?-1:1)*1.8;X.vel.x=Y.vel.x*0.75+Math.cos(Y.yaw)*K,X.vel.y=2.4,X.vel.z=Y.vel.z*0.75-Math.sin(Y.yaw)*K}if(X.onBoard=!1,Y.attach==="ridden")Y.attach="free";Y.airborne=!1,Y.airTime=0,Y.pumping=!1,Y.wobble=0,D.events.push({type:"wipeout",t:D.t,pos:{...X.pos},reason:$}),D.events.push({type:"splash",t:D.t,pos:{...X.pos},vel:{x:X.vel.x*0.4,y:4,z:X.vel.z*0.4},intensity:1,kind:"wipeout"})}function fW(D){if(D.airTime<y3.hopTime)return"good";let $=D.dry?y3.zoneDry:D.whitewash?y3.zoneWhitewash:1,Y=Math.abs(D.pitchErr)/(y3.pitchTol*$)+0.5*Math.abs(D.yawErr)/(y3.yawTol*$)+Math.max(0,D.impact-y3.impactFree)/y3.impactScale;if(D.placed===0)return Y<y3.sketchy?"sketchy":"bad";if(D.dry)return Y<y3.sketchy?"sketchy":"bad";if(Y<y3.perfect&&D.placed===2)return"perfect";if(Y<y3.good)return"good";if(Y<y3.sketchy)return"sketchy";return"bad"}var q1=(D)=>{let{water:$}=D,Y=$.sample(0,0,0),X=!1,N=0,K=0.5,M=0.6,J=0,L=0,Q=0,H=0,Z=0,W=0,B=0,C=-10,R=0,U=null,E=-10,O=!1,_=-10,F=!1,I=0.6,q=0,G=0,P=0,k=0,T=0,V=0,S=0,A=-10,z=-10,h=0,v=0;function u(){X=!1,J=0,L=Q=H=0,Z=W=B=0,C=-10,R=0,U=null,E=-10,O=!1,_=-10,F=!1,V=S=0,A=-10,z=-10,h=0,v=0,t=0,d=0,x=j=0,l=1}let t=0,d=0,x=0,j=0,l=1;function c(s,e,p){let b=s.board;if((b.wobble??0)>y6.wobbleWipe){HD(s,p);return}b.wobble=Math.max(b.wobble??0,e)}function o(s,e){let p=s.pair,b=0;if(p.count>=2&&p.front&&p.back){if(!X||J===0)N=p.angle,K=p.center.x,M=p.center.y,X=!0;else if(J===1)N=p.angle-Z,K=p.center.x-W,M=p.center.y+B;let G6=X5(p.angle-N),M6=p.center.x-K;Z=G6,W=M6,B=M-p.center.y,K+=M6*Math.min(1,e/H5.slideRecenter);let w6=G6/H5.maxTwist+M6/H5.maxSlide;w6=Math.abs(w6)<H5.deadzone?0:(w6-Math.sign(w6)*H5.deadzone)/(1-H5.deadzone),Q=I6(w6,-1,1),H=I6((M-p.center.y)/H5.maxTrim,-1,1),b=1}else if(p.count===1)b=p.front?1:-1;else X=!1,Q=0,H=0,Z=W=B=0;if(p.steer!==void 0&&Number.isFinite(p.steer))Q=I6(p.steer,-1,1);return J=p.count,b}function a(s,e,p){let{board:b}=s,G6=s.t,M6=e.pair;b.airTime+=p;let w6=0;if(M6.count>=2&&b.attach==="ridden"){if(_=G6,!F)F=!0,I=M6.center.y,q=M6.angle;w6=I6((I-M6.center.y)/H5.maxTrim,-1,1);let b6=M6.steer!==void 0?I6(M6.steer,-1,1):X5(M6.angle-q)/H5.maxTwist,$6=I6(b6,-1,1),B6=-(Math.abs(b6)>=y6.spinTwist&&b.airTime>0.08?Math.sign(b6)*y6.spinRate:$6*y6.airYawRate)*p;b.yaw=X5(b.yaw+B6),t+=B6}else F=!1;let d6=Math.sin(b.yaw),n=Math.cos(b.yaw);b.vel.x+=d6*y6.airPush*w6*p,b.vel.z+=n*y6.airPush*w6*p,b.vel.y-=y6.gAir*p;let H6=Math.max(0,1-y6.airDrag*p);b.vel.x*=H6,b.vel.z*=H6;let Z6=b.pos.x,Y6=b.pos.z;if(b.pos.x+=b.vel.x*p,b.pos.y+=b.vel.y*p,b.pos.z+=b.vel.z*p,b.pos.y>T)T=b.pos.y;b.speed=Math.hypot(b.vel.x,b.vel.z),s.run.distance+=b.speed*p;let N6=0.12,J6=T4($,b.pos.x+b.vel.x*N6,b.pos.z+b.vel.z*N6,b.yaw,G6),m=-Math.atan(J6),K6=y6.airAssist*m+w6*y6.airPitchRange;V+=(K6-V)*Math.min(1,y6.airPitchRate*p),S+=(0-S)*Math.min(1,6*p),b.edge*=Math.max(0,1-5*p),C2(b.yaw,V,S,b.quat);let f=$.heightAt(b.pos.x,b.pos.z,G6)+y6.rideHeight,R6=$.heightAt(Z6,Y6,G6-p)+y6.rideHeight,T6=p>0?I6((f-R6)/p,-15,15):0;if(b.pos.y<=f&&b.vel.y-T6<=0&&b.airTime>0.04){$.sample(b.pos.x,b.pos.z,G6,Y);let b6=T4($,b.pos.x,b.pos.z,b.yaw,G6),$6=Math.abs(V- -Math.atan(b6)),_6=b.speed>1.5?Math.abs(X5(Math.atan2(b.vel.x,b.vel.z)-b.yaw)):0,B6=Math.abs(t)>=y6.spinMin;if(B6)_6=Math.min(_6,Math.PI-_6);let h6=B6?Math.round(Math.abs(t)/Math.PI):0,a6=Math.max(0,T6-b.vel.y),w=b.attach==="ridden"&&G6-_<=0.1?O?2:1:0,D6=Y.depth<=y6.dryDepth,V6=b.airTime,E6=b.attach==="ridden"?fW({pitchErr:$6,yawErr:_6,impact:a6,airTime:V6,placed:w,dry:D6,whitewash:Y.breaking>0.5||Y.foam>0.6}):"good";b.airborne=!1,b.pos.y=f;let S6=UD($,b.pos.x,b.pos.z,b.vel.x,b.vel.z,G6),k6=I6(-S6/Math.max(b.speed,2.5),0,0.6),C6=b.speed+y3.transition*a6*k6;if(E6==="perfect")C6+=y3.boostPerfect;else if(E6==="good")C6+=V6>=y3.hopTime?y3.boostGood:0;else if(E6==="sketchy")C6*=y3.sketchyKeep;C6=I6(C6,0,y6.maxSpeed);let W6=b.speed>0.001?C6/b.speed:0;b.vel.x*=W6,b.vel.z*=W6,b.vel.y=I6(T6,-6,6),b.speed=C6,b.depth=Y.depth;let P6=Math.max(0,T-P),r=Math.hypot(b.pos.x-G,b.pos.z-k);if(b.airTime=0,z=G6,X=!1,L=Q=0,R=0,O=!1,b.attach==="ridden"){if(s.events.push(h6>0?{type:"land",t:G6,pos:{...b.pos},grade:E6,airTime:V6,height:P6,distance:r,spin:h6}:{type:"land",t:G6,pos:{...b.pos},grade:E6,airTime:V6,height:P6,distance:r}),V6>=y3.hopTime||E6==="sketchy"||E6==="bad")s.events.push({type:"judgement",t:G6,what:"landing",grade:E6});if(s.events.push({type:"splash",t:G6,pos:{...b.pos},vel:{x:b.vel.x*0.3,y:2+a6*0.4,z:b.vel.z*0.3},intensity:I6(0.35+a6/8,0,1),kind:"land"}),E6==="bad")HD(s,w===0?"no feet down":"bad landing");else if(E6==="sketchy")c(s,1,"lost it")}}}function U6(s,e,p,b){let{board:G6}=s;G6.airborne=!0,G6.airTime=0,G6.vel.y=I6(e,0.5,y6.popMaxVy),G=G6.pos.x,P=G6.pos.y,k=G6.pos.z,T=G6.pos.y,t=0,O=!1,_=p?s.t:-10,F=!1,G6.pumping=!1,s.events.push({type:"launch",t:s.t,pos:{...G6.pos},vel:{...G6.vel}}),s.events.push({type:"splash",t:s.t,pos:{...G6.pos},vel:{x:G6.vel.x*0.35,y:2+e*0.5,z:G6.vel.z*0.35},intensity:I6(0.4+e/8+b*0.3,0,1),kind:"lip"})}return{reset(s){u(),s.board.wobble=0,G=s.board.pos.x,P=s.board.pos.y,k=s.board.pos.z,T=P},step(s,e,p){let{board:b,rider:G6}=s,M6=s.t;if(b.wobble===void 0)b.wobble=0;if(b.attach==="held"){b.pos.x=G6.pos.x-0.35,b.pos.y=G6.pos.y+0.95,b.pos.z=G6.pos.z+0.1,b.vel.x=G6.vel.x,b.vel.y=G6.vel.y,b.vel.z=G6.vel.z,b.speed=0,b.airborne=!1,b.depth=0,b.edge=0,b.pumping=!1,C2(0,-0.25,1.35,b.quat);return}if(p<=0)return;let w6=b.attach==="ridden",d6=null,n=0,H6=!1;if(w6){if(!b.airborne)n=o(e,p);for(let c6 of e.events){if(c6.type==="pumpPress")H6=!0;if(c6.type==="pumpPress"){if(b.airborne)continue;let L6=UD($,b.pos.x,b.pos.z,b.vel.x,b.vel.z,M6)/Math.max(b.speed,2.5),o6;if(L6<-y6.pumpDeadband*2)o6=0.2+y6.pumpKick*u6(0.02,y6.pumpKickSlope,-L6);else if(L6>y6.pumpDeadband*3)o6=-y6.pumpBog*u6(0.03,y6.pumpKickSlope,L6);else o6=M6-C>=y6.pumpRhythm?y6.pumpFlat:-y6.pumpMashPenalty;C=M6;let x6=Math.max(0,b.speed+o6),v6=b.speed>0.001?x6/b.speed:1;if(b.vel.x*=v6,b.vel.z*=v6,(b.wobble??0)>0)b.wobble=(b.wobble??0)*y6.wobbleRecover;if(s.events.push({type:"pump",t:M6,down:!0}),o6>0.3&&Y.depth>y6.dryDepth)s.events.push({type:"splash",t:M6,pos:{...b.pos},vel:{x:0,y:1.5,z:0},intensity:I6(o6*0.5,0,0.7),kind:"board"})}else if(c6.type==="pumpRelease"){if(!b.airborne)s.events.push({type:"pump",t:M6,down:!1})}else if(c6.type==="pop"){if(!b.airborne)d6=I6(c6.strength,0,1)}else if(c6.type==="land"){if(b.airborne)O=!0}}}if(b.airborne){a(s,e,p);return}$.sample(b.pos.x,b.pos.z,M6,Y),b.depth=Y.depth;let Z6=Math.max(Y.normal.y,0.25),Y6=-Y.normal.x/Z6,N6=-Y.normal.z/Z6,J6=Math.hypot(Y6,N6);if(J6>y6.maxSlope)Y6*=y6.maxSlope/J6,N6*=y6.maxSlope/J6;if(!Number.isFinite(Y6)||!Number.isFinite(N6))Y6=N6=0;let m=b.vel.x,K6=b.vel.z,f=Math.hypot(m,K6),R6=b.wobble??0,T6=Y.depth<=y6.dryDepth,b6=!1,$6=!1;if(w6&&Y.height>y6.barrelLift&&f>y6.barrelSpeed&&$.wavesAt)for(let c6 of $.wavesAt(b.pos.x,M6)){let k7=c6.crestZ-b.pos.z;if(k7<-0.5||k7>6||c6.height<y6.barrelWave)continue;let L6=c6.breakXMin??1,o6=c6.breakXMax??-1;if(L6<=o6&&L6>-9000){let x6=b.pos.x<=L6?L6-b.pos.x:b.pos.x>=o6?b.pos.x-o6:-Math.min(b.pos.x-L6,o6-b.pos.x);$6=x6<y6.barrelLead&&x6>-y6.barrelDeep}break}if($6)j=0,x+=p;else if(x>0){if(j+=p,j>y6.barrelGrace||!w6){if(w6&&x>=y6.barrelMin&&f>y6.barrelSpeed){let c6=Math.min(y6.maxSpeed,f+y6.barrelBoost)/f;m*=c6,K6*=c6}x=0}}s.run.barrel=x;let _6=!1;if(w6){L+=(Q-L)*Math.min(1,H5.steerRate*p);let c6=I6(L+R6*0.55*Math.sin(M6*13.7),-1.2,1.2),k7=v7(y6.turnRate,y6.turnRateFast,u6(7,14,f))*u6(0.3,3,f)*(1+y6.pivotBoost*Math.max(0,-H));if(b.yaw=X5(b.yaw-c6*k7*p),f>y6.swingSpeed&&m*Math.sin(b.yaw)+K6*Math.cos(b.yaw)<-0.25*f){let o6=X5(Math.atan2(m,K6)-b.yaw),x6=Math.abs(Math.abs(o6)-Math.PI)<0.3?Math.abs(c6)>0.1?-Math.sign(c6):1:Math.sign(o6);b.yaw=X5(b.yaw+x6*Math.min(Math.abs(o6),y6.swingRate*p)),_6=!0}let L6=I6(-c6,-1,1)*(0.35+0.65*u6(2,8,f));if(b.edge+=(L6-b.edge)*Math.min(1,y6.edgeRate*p),b.trim+=(H-b.trim)*Math.min(1,10*p),b.pumping=n===1&&M6-C<0.4,R6>y6.wobbleSteerWobble&&Math.abs(Q)>y6.wobbleSteerWipe){if(h+=p,h>y6.wobbleSteerTime)HD(s,"caught a rail")}else h=0}else if(b.edge*=Math.max(0,1-5*p),b.trim*=Math.max(0,1-5*p),b.pumping=!1,f>1){let c6=Math.atan2(m,K6);b.yaw=X5(b.yaw+X5(c6-b.yaw)*Math.min(1,2*p))}let B6=Math.sin(b.yaw),h6=Math.cos(b.yaw),a6=Math.cos(b.yaw),g=-Math.sin(b.yaw),w=-y6.g*y6.slopeGain*Y6,D6=-y6.g*y6.slopeGain*N6;if(!T6){let c6=Y.velocity.x,k7=Y.velocity.z;if(!Number.isFinite(c6)||!Number.isFinite(k7))c6=k7=0;let L6=Math.hypot(c6,k7);if(L6>12)c6*=12/L6,k7*=12/L6;let o6=I6(Y.breaking,0,1),x6=m*c6+K6*k7<0,v6=x6&&Y.lip&&Y.lip.waveId>=0?u6(0.05,0.7,Y.lip.sinceBreak):1,l6=x6&&w6?v7(1,y6.punchKeep,u6(y6.punchSpeed0,y6.punchSpeed1,f)):1,n6=o6*(x6?v7(y6.pushLow,1,u6(y6.pushLift0,y6.pushLift1,Y.height))*v6*l6:1)*($6?y6.barrelGrab:1);if(w+=y6.pushBase*c6+y6.pushBreak*n6*(c6-m),D6+=y6.pushBase*k7+y6.pushBreak*n6*(k7-K6),w6&&o6>y6.carryBreaking&&L6>0.5){let J7=(m*c6+K6*k7)/L6;if(J7<y6.carrySpeed&&f<y6.carryBelow){let M7=y6.carryRate*u6(y6.carryBreaking,0.5,o6)*(y6.carrySpeed-J7);w+=M7*c6/L6,D6+=M7*k7/L6,b6=!0}}if(w6&&!$6&&o6>y6.slamBreaking&&M6-A>y6.slamCooldown){if((m-c6)*B6+(K6-k7)*h6>y6.slamClosing&&-(c6*B6+k7*h6)>1.5&&f<y6.slamSpeed&&M6-z>0.5)A=M6,m*=0.85,K6*=0.85,s.events.push({type:"splash",t:M6,pos:{...b.pos},vel:{x:c6*0.5,y:3.5,z:k7*0.5},intensity:0.9,kind:"board"}),c(s,0.7,"eaten by whitewash")}}if(w6){if(b6)d=0,b.carried=(b.carried??0)+p;else if((b.carried??0)>0){if(d+=p,d>0.6)b.carried=0}}if(w6&&J6>y6.faceSlope0&&Y.height>0.15&&f>1){let c6=-(B6*Y6+h6*N6)/Math.max(J6,0.000001);if(c6>0){let k7=y6.faceDrive*u6(y6.faceSlope0,y6.faceSlope1,J6)*Math.min(1,c6*1.5)*I6(1-f/y6.faceSpeed,0,1)*(n===1?1:0.6)*(1-0.6*I6(Y.breaking,0,1)*($6?0:1));w+=B6*k7,D6+=h6*k7}}if(l=Math.min(1,l+p/y6.flatPumpRecover),H6){if(w6&&!T6&&f>y6.flatPumpMin&&f<y6.flatPumpMax){let c6=(f+y6.flatPump*l)/f;m*=c6,K6*=c6}l*=y6.flatPumpFade}let V6=b.vel.y,E6=I6(V6/Math.max(f,2.5),-0.3,0.3);if(w6&&f>1.2&&Math.abs(E6)>y6.pumpDeadband){let c6=0;if(n===1)c6=E6<0?-y6.g*y6.pumpDrive*E6:-y6.g*y6.pumpMash*E6;else if(n===-1)c6=y6.g*y6.slopeGain*y6.pumpFloat*E6;w+=c6*m/f,D6+=c6*K6/f}m+=w*p,K6+=D6*p;let S6=m*B6+K6*h6,k6=m*a6+K6*g,C6=Math.hypot(S6,k6);if(!_6)k6*=Math.exp(-(w6?y6.grip*(1-0.6*R6):y6.gripFree)*p);let W6=Math.hypot(S6,k6);if(w6&&W6>0.0001){let c6=(W6+(C6-W6)*y6.carveKeep)/W6;S6*=c6,k6*=c6}let P6=Math.hypot(S6,k6),r;if(T6)r=v7(y6.dragDry,y6.dragDamp,u6(0.3,0.9,Y.wetness));else{let c6=w6?1-I6(Y.breaking,0,1):1;r=y6.dragBase+y6.dragQuad*P6*P6+y6.dragSlow*c6*u6(y6.slowSpeed0,y6.slowSpeed1,P6),r+=y6.dragSink*c6*u6(y6.sinkDepth0,y6.sinkDepth1,Y.depth)*u6(y6.planeSpeed,y6.sinkSpeed,P6),r+=y6.dragDeep*u6(y6.deepDepth0,y6.deepDepth1,-Y.seabed)}if(w6)r+=y6.carveDrag*b.edge*b.edge+1.2*R6,r+=y6.trimDrag*(b.trim<0?-b.trim:-b.trim*u6(4,9,P6));else r+=y6.dragFree;if(P6>0.00001){let c6=Math.max(0,1-Math.max(r,0)*p/P6);S6*=c6,k6*=c6,P6*=c6}if(P6>y6.maxSpeed)S6*=y6.maxSpeed/P6,k6*=y6.maxSpeed/P6,P6=y6.maxSpeed;if(m=S6*B6+k6*a6,K6=S6*h6+k6*g,!Number.isFinite(m)||!Number.isFinite(K6))m=K6=P6=0;let A6=b.pos.x+m*p,F6=b.pos.z+K6*p,f6=$.heightAt(A6,F6,M6)+y6.rideHeight,m6=I6((f6-b.pos.y)/p,-15,15),g6=b.vel.y;b.vel.x=m,b.vel.z=K6,b.speed=P6;let p6=b.attach==="ridden",r6=p6&&P6>3&&s.run.phase!=="mount"&&g6>y6.launchMinVy&&g6-y6.gAir*p-m6>y6.launchRelV;if(d6!==null)U=d6,E=M6;let t6=I6(Y.breaking,0,1),L7=0;if(U!==null&&p6)if(M6-E>y6.popHold)U=null;else{let c6=R6>0.5?0.5:1,k7=I6(R,0,y6.popClimbMax);L7=Math.min((y6.popBase+y6.popStrength*U)*c6+y6.popKeep*k7+y6.popLip*t6*u6(0.5,2.5,k7),y6.popMaxVy);let L6=m6<L7-0.3;for(let o6=1;L6&&o6<=4;o6++){let x6=0.07*o6;L6=$.heightAt(A6+m*x6,F6+K6*x6,M6+x6)+y6.rideHeight<f6+L7*x6-0.5*y6.gAir*x6*x6}d6=L6?U:null}else d6=null;if(p6&&(d6!==null||r6)){let c6=g6;if(d6!==null||U!==null)c6=Math.max(L7,r6?g6:0);U=null,b.pos.x=A6,b.pos.z=F6,U6(s,c6,e.pair.count>=2,t6),b.pos.y=Math.max(f6,b.pos.y+b.vel.y*p),T=b.pos.y,V=-Math.atan(Y6*B6+N6*h6),s.run.distance+=P6*p;return}b.pos.x=A6,b.pos.y=f6,b.pos.z=F6,b.vel.y=v7(g6,m6,0.6),R=Math.max(b.vel.y,R-y6.popClimbDecay*p);let O7=-Math.atan(Y6*B6+N6*h6)+b.trim*0.05,D7=Math.atan(Y6*a6+N6*g)*0.85-b.edge*y6.edgeLean+R6*0.2*Math.sin(M6*17.3);if(V+=(O7-V)*Math.min(1,18*p),S+=(D7-S)*Math.min(1,18*p),C2(b.yaw,V,S,b.quat),R6>0)b.wobble=Math.max(0,R6-y6.wobbleDecay*(1+0.5*u6(H5.spreadNeutral,H5.spreadWide,e.pair.spread))*p);if(p6){if(s.run.distance+=P6*p,P6>s.run.topSpeed)s.run.topSpeed=P6;if(v-=p,v<=0&&!T6&&P6>4&&Math.abs(b.edge)>0.3){v=0.2;let c6=b.edge>0?1:-1;s.events.push({type:"splash",t:M6,pos:{x:b.pos.x+a6*0.25*c6,y:b.pos.y,z:b.pos.z+g*0.25*c6},vel:{x:-a6*c6*P6*0.35,y:1.2+P6*0.12,z:-g*c6*P6*0.35},intensity:I6(Math.abs(b.edge)*u6(4,11,P6),0,0.8),kind:"rail"})}}}}};var T7=X3.auto,CD=X3.control,z4=X3.mount,eY=X3.throw,A5=X3.board,_1=(D)=>yW(D,!1);var yW=(D,$)=>{let Y=0,X=1,N=0,K=!1,M=(a)=>{if(a<T7.againSpeed||N>=($?T7.loopsExpert:T7.loops))return!1;return N+=1,!0},{water:J}=D,L=p2(),Q=J.sample(0,0,0),H=(T7.back.y-T7.front.y)/2,Z=(T7.front.x+T7.back.x)/2,W=(T7.front.y+T7.back.y)/2,B=-1,C=-1,R="left",U=-10,E=!1,O=0,_=0,F=0,I=0,q="out",G=1,P=0,k=0,T=0,V=0,S=0,A=!1,z=0,h=0,v=!1,u=-10,t=-10,d=!1;function x(){C=-1,R="left",U=-10,E=!1,O=0,_=0,F=0,I=0,q="out",G=1,k=T=V=0,S=0,N=0,K=!1,A=!1,z=0,h=0,v=!1,u=t=-10,d=!1}let j=(a,U6,s,e)=>({id:a,x:U6,y:s,vx:0,vy:0,startX:U6,startY:s,startT:e,force:0.5});function l(a){let U6=F,s=Math.sin(U6)*H/T7.aspect,e=Math.cos(U6)*H,p=W+I;if(L.count=O,L.front=O===2?j(1,Z+s,p-e,a):null,L.back=O>=1?j(2,Z-s,p+e,a):null,O===2)L.center.x=Z,L.center.y=p,L.spread=H*2,L.angle=U6;else if(O===1)L.center.x=Z-s,L.center.y=p+e}function c(a,U6,s){let e=J.heightAt(a,U6,s),p=e;for(let G6=1;G6<=16;G6+=1)p=Math.min(p,J.heightAt(a,U6-G6,s));let b=p+T7.surfFrac*(e-p);for(let G6=0.25;G6<=16;G6+=0.25)if(J.heightAt(a,U6-G6,s)<=b)return G6;return 3}function o(a,U6){let s=a.board,e=null;for(let p of U6){if(p.height<T7.minWave||p.crestZ<s.pos.z+0.5||s.pos.x<p.xMin||s.pos.x>p.xMax)continue;let b=(p.crestZ-s.pos.z)/Math.max(s.vel.z+p.speed,1);if(!e||b<e.tMeet)e={w:p,tMeet:b}}return e}return{kind:"autopilot",poll(a,U6){let s=[],{run:e,board:p,rider:b}=U6;if(e.runTime<B)x();B=e.runTime;let G6=p.attach==="ridden"&&(e.phase==="throw"||e.phase==="mount"||e.phase==="skim"||e.phase==="wave"||e.phase==="air");if(e.phase==="runup"){if(O=0,a-C>=T7.strideEvery)C=a,R=R==="left"?"right":"left",s.push({type:"stride",t:a,foot:R,strength:1,rhythm:1});if(J.sample(b.pos.x+eY.side,b.pos.z+eY.ahead+0.4,a,Q),(Q.depth>0.004||Q.wetness>=eY.wetness)&&a-U>0.6)U=a,s.push({type:"throwFlick",t:a,speed:2.4,angle:0,vx:0,vy:-2.4})}else if(e.phase==="throw"&&!G6){let M6=p.pos.z-b.pos.z,w6=(z4.perfectMin+z4.perfectMax)/2;if(!E&&e.phaseTime>=z4.minTime+0.02&&M6<=w6+0.25&&M6>=z4.perfectMin+0.05)E=!0,O=2,F=0,I=0,_=3,l(a),s.push({type:"mountPlace",t:a,front:{x:L.front.x,y:L.front.y},back:{x:L.back.x,y:L.back.y}})}else if(G6&&p.airborne){if(!v)d=!1,O=0;if(!d&&p.airTime>0.12&&(p.vel.y<1.2||$&&p.vel.y>3)){if(d=!0,O=2,F=0,I=0,_=1,l(a),s.push({type:"land",t:a,front:{x:L.front.x,y:L.front.y},back:{x:L.back.x,y:L.back.y}}),Y=0,$){let M6=Math.max(0,p.pos.y-J.heightAt(p.pos.x+p.vel.x*0.5,p.pos.z+p.vel.z*0.5,a+0.5)),w6=(p.vel.y+Math.sqrt(p.vel.y*p.vel.y+2*A5.gAir*M6))/A5.gAir,d6=Math.min(4,Math.floor((w6-T7.spinMargin)*A5.spinRate/Math.PI));if(d6>=1)Y=d6*Math.PI/A5.spinRate,X=p.vel.x>=0?1:-1}}else if(d&&_<=0){if(Y>0)Y-=0.016666666666666666,F=Y>0?X*CD.maxTwist*(A5.spinTwist+0.3):0;let M6=0.12,w6=T4(J,p.pos.x+p.vel.x*M6,p.pos.z+p.vel.z*M6,p.yaw,a),d6=I6((1-A5.airAssist)*-Math.atan(w6)/A5.airPitchRange,-1,1);I+=I6(-d6*CD.maxTrim-I,-0.008333333333333333,0.008333333333333333)}}else if(G6){if(v){for(let $6 of U6.events)if($6.type==="land"&&($6.airTime??0)>=T7.bigAirTime)S+=1;F=0,I=0,_=2,O=2,z=0}if(O===0)O=2,F=0,I=0,_=2;let M6=p.speed,w6=-J.seabedAt(p.pos.x,p.pos.z),d6=J.wavesAt?J.wavesAt(p.pos.x,a):J.waves(a);J.sample(p.pos.x,p.pos.z,a,Q);let n=Q.breaking,H6=q==="out"?o(U6,d6):null,Z6=H6?p.pos.z+Math.max(p.vel.z,0)*H6.tMeet:0,Y6=H6!==null&&-J.seabedAt(p.pos.x,Z6)<T7.meetDepth&&H6.tMeet<T7.meetTime&&M6-0.55*H6.tMeet>T7.meetSpeed;if(q==="out"){let $6=H6!==null&&M6-0.55*H6.tMeet<T7.airMinSpeed&&-J.seabedAt(p.pos.x,Z6)>1.1,_6=S>=T7.airsBeforeWrap||$6;if(A=_6&&(H6===null||H6.w.height>=T7.wrapMinWave),w6>T7.wrapDepth||p.pos.z>T7.wrapZ||S>=1&&!Y6||w6>T7.homeDepth&&!Y6||M6<T7.wrapSpeed&&p.pos.z>10&&e.phase!=="mount"&&(!H6||H6.tMeet>0.8))q="home",G=p.pos.x>0?-1:1;else if(H6&&_6&&Y6&&H6.w.height>=T7.wrapMinWave){let B6=H6.w.peakX;G=B6!==void 0?p.pos.x>=B6?1:-1:p.pos.x>0?-1:1;let h6=A5.turnRate*0.85,a6=H6.w.crestZ-c(p.pos.x,H6.w.crestZ,a)-p.pos.z,g=M6/h6+H6.w.speed*(Math.PI/2/h6)+T7.wrapLead;if(a6<=g)q="turn",P=H6.w.id,k=0,T=0,V=0}}let N6=q==="turn"||q==="surf"?d6.find(($6)=>$6.id===P)??null:null;if((q==="turn"||q==="surf")&&!N6)q="home";if(q==="home"&&K){if(K=!1,w6>0.15&&M(M6))q="out",S=0}let J6,m=0;if(q==="home")if(J6=Math.PI,Math.abs(X5(J6-p.yaw))>1.2)m=G;else J6=X5(Math.PI+0.22*Math.sin(e.runTime*1.6)*(p.depth>0.12?1:0));else if(q==="turn"&&N6)if(J6=G*(Math.PI-T7.surfTheta),Math.abs(X5(J6-p.yaw))>0.3)m=G;else q="surf",K=!0;else if(q==="surf"&&N6){let $6=(p.pos.y-A5.rideHeight)/Math.max(N6.height,0.3),_6=N6.breakXMin??1,B6=N6.breakXMax??-1,h6=_6<=B6?G>0?B6:_6:N6.peakX??p.pos.x-G*T7.pocketDist,a6=G*(p.pos.x-h6),g=T7.surfFrac+I6((a6-T7.pocketDist)*T7.pocketGain,-0.2,0.1)-T7.surfSlowDrop*I6((T7.surfFast-M6)/(T7.surfFast-T7.surfSlow),0,1),w=I6(T7.surfTheta+T7.surfGain*(g-$6),0.15,1.45);if(J6=G*(Math.PI-w),k+=0.016666666666666666,T=N6.crestZ<p.pos.z-0.3||$6<0.08?T+0.016666666666666666:0,T>0.6)q="home";V=$6>0.82&&M6<N6.speed+1.2?V+0.016666666666666666:0}else if(H6&&H6.tMeet<T7.faceTime)if(A)J6=G*0.35;else{let $6=H6.w.breakXMin??1,_6=H6.w.breakXMax??-1,B6=H6.w.peakX;J6=($6<=_6&&p.pos.x>$6-1&&p.pos.x<_6+1?p.pos.x-$6<_6-p.pos.x?-1:1:B6!==void 0?p.pos.x>=B6?1:-1:(H6.w.id+U6.run.seed)%2===0?1:-1)*T7.faceAngle}else if(H6&&H6.w.peakX!==void 0&&H6.w.height>=T7.wrapMinWave&&H6.tMeet<6){let $6=(J.wavesAt?J.wavesAt(p.pos.x,a+H6.tMeet):d6).find((D6)=>D6.id===H6.w.id)??H6.w,_6=H6.w.peakX,B6=p.pos.x>=_6?1:-1,h6=$6.breakXMin??1,a6=$6.breakXMax??-1,w=(h6<=a6?B6>0?a6:h6:_6)+B6*(A?T7.pocketWrap:T7.pocketAir);J6=I6(Math.atan2(w-p.pos.x,Math.max(Z6-p.pos.z,4)),-T7.lineMax,T7.lineMax)}else J6=T7.cruiseWeave*Math.sin(e.runTime*1.25+U6.run.seed);let K6=m!==0?-m:I6(-T7.steerGain*X5(J6-p.yaw),-1,1);if((p.wobble??0)>0.3)K6*=0.5;let f=UD(J,p.pos.x,p.pos.z,p.vel.x,p.vel.z,a),R6=f/Math.max(M6,2.5),T6=O===2;if(O===2&&R6>0.05&&a-u>0.12)T6=!1;else if(O===1&&R6<0.02&&a-t>0.1)T6=!0;if(O===2&&Math.abs(R6)<0.02&&a-u>A5.pumpRhythm+0.2&&M6>2.5&&M6<9&&_<=0&&m===0)T6=!1;if((p.wobble??0)>0.2&&O===2&&a-u>0.15)T6=!1;if(O===1&&(p.wobble??0)>0.2&&a-t>0.08)T6=!0;if(e.phase==="mount"||_>0)T6=O===2;if(m!==0&&Math.abs(F-K6*CD.maxTwist)>0.05)T6=!0;if((q==="surf"||q==="turn")&&Math.abs(F-K6*CD.maxTwist)>0.08)T6=!0;let b6=!1;if(q==="out"&&M6>4.5&&_<=0&&!(A&&H6!==null&&H6.tMeet<2)){if(f>z)z=f;let $6=T7.popLook,_6=p.pos.x+p.vel.x*$6,B6=p.pos.z+p.vel.z*$6,h6=UD(J,_6,B6,p.vel.x,p.vel.z,a+$6);if((p.pos.y-A5.rideHeight>0.3*(H6?H6.w.height:1)||p.pos.y>0.45)&&z>T7.popMinRise&&f>0.05&&h6<T7.popFall*z)b6=!0;let g=T7.ollieLook;if(J.sample(p.pos.x+p.vel.x*g,p.pos.z+p.vel.z*g,a+g,Q),Q.breaking>0.55&&Q.height-p.pos.y<T7.ollieMax&&-Q.velocity.z*Math.cos(p.yaw)>1.2&&n<0.5)b6=!0;if(f<=0){if(h+=0.016666666666666666,h>0.25)z=0}else h=0}else z=0;if(q==="surf"&&N6&&k>T7.surfMin&&_<=0){if(n>0.3||N6.breaking>0.9&&k>1.6||k>T7.surfMax||w6<0.4||Math.abs(p.pos.x)>T7.surfMaxX||V>0.5)if(b6=!0,K=!1,M(M6))q="out",S=0;else q="home"}if(b6)s.push({type:"pop",t:a,strength:1}),O=0,z=0;else if(T6&&O===1)O=2,u=a,s.push({type:"pumpPress",t:a});else if(!T6&&O===2)O=1,t=a,s.push({type:"pumpRelease",t:a});if(O===2&&_<=0){let $6=K6*CD.maxTwist;F+=I6($6-F,-0.058333333333333334,0.058333333333333334),I+=I6(0-I,-0.005,0.005)}}else O=0;if(_>0)_--;if(v=G6&&p.airborne,O===0)L.count=0,L.front=L.back=null;else l(a);return{pair:L,events:s}},dispose(){}}};var v5=X3.run,C3=X3.throw,g3=X3.mount,DX=v5.startZ;function P1(D,$,Y=0){let X=Math.max(0,-Y),N=Math.max(0,Y);if(N>C3.lateOk)return"late";if(X>C3.earlyGood||N>C3.lateGood)return"ok";if(X>C3.earlyPerfect||N>C3.latePerfect)return"good";return D>=C3.softSpeed&&Math.abs($)<=C3.perfectAngle?"perfect":"good"}function bW(D,$,Y){if(D>g3.goodMax)return null;let X;if($>g3.lateSketchy)X="sketchy";else if(D>=g3.perfectMin&&D<=g3.perfectMax)X="perfect";else X="good";if(Y<g3.spreadMin||Y>g3.spreadMax)X=X==="perfect"?"good":X;return X}var A1=(D)=>{let{water:$}=D,Y=$.sample(0,0,0),X=0,N=!1,K=10,M=0,J=0,L="ok",Q=!1,H=0.3,Z=null,W=null,B=0,C=-1,R=0,U=0,E=!1,O=0;function _(){O=0,X=0,N=!1,K=10,M=0,J=0,L="ok",Q=!1,H=0.3,Z=null,W=null,B=0,C=-1,E=!1}function F(G,P,k){for(let T=0;T<=12;T+=0.5)if($.sample(G,P+T,k,Y),Y.depth>0.004||Y.wetness>=C3.wetness)return T;return 1/0}function I(G,P,k,T){let{board:V,rider:S}=G;W=k,O=P,V.attach="free",V.airborne=!1,V.pos.x=S.pos.x+C3.side,V.pos.z=S.pos.z+C3.ahead,V.pos.y=$.heightAt(V.pos.x,V.pos.z,G.t)+X3.board.rideHeight;let A=k==="perfect"?P+C3.perfectBoost:k==="good"?P+C3.flatBoost:k==="ok"?P+C3.okBoost:P*C3.lateFactor,z=k==="perfect"?0:I6(-T*0.3,-0.22,0.22);V.yaw=z,V.speed=A,V.vel.x=Math.sin(z)*A,V.vel.y=0,V.vel.z=Math.cos(z)*A,V.edge=0,V.trim=0;let h=k==="perfect"?"perfect":k==="good"?"good":k==="ok"?"sketchy":"bad";G.events.push({type:"judgement",t:G.t,what:"throw",grade:h}),G.events.push({type:"splash",t:G.t,pos:{...V.pos},vel:{x:0,y:1.2,z:A*0.3},intensity:0.45,kind:"board"})}function q(G,P){if(G.rider.pose!==P)G.rider.pose=P,G.rider.poseTime=0}return{reset:_,step(G,P,k){let{rider:T,board:V,run:S}=G;T.poseTime+=k;let A=G.t;if(!T.onBoard&&(S.phase==="runup"||S.phase==="throw")){let z=T.vel.z,h=(v)=>{V.attach="ridden";let u=v==="perfect"?g3.keepPerfect:v==="good"?g3.keepGood:g3.keepSketchy,t=Math.max(V.speed,0.5*(V.speed+Math.max(z,O)))*u+(v==="perfect"?g3.perfectBonus:0),d=V.speed>0.001?t/V.speed:0;if(V.vel.x*=d,V.vel.z*=d,V.speed=t,V.yaw*=0.3,V.vel.x=Math.sin(V.yaw)*t,V.vel.z=Math.cos(V.yaw)*t,T.onBoard=!0,C=0,R=T.pos.x-V.pos.x,U=T.pos.z-V.pos.z,q(G,v==="sketchy"?"stumble":"jumpOn"),v==="sketchy")V.wobble=Math.max(V.wobble??0,0.3);G.events.push({type:"judgement",t:A,what:"mount",grade:v}),G.events.push({type:"splash",t:A,pos:{...V.pos},vel:{x:0,y:2,z:t*0.45},intensity:v==="perfect"?0.75:0.55,kind:"board"})};if(S.phase==="runup"){if(K+=k,P.pair.count>0)N=!0;for(let v of P.events)if(v.type==="stride")N=!0,X=v7(X,I6(v.rhythm,0,1),0.45),K=0;else if(v.type==="throwFlick"&&V.attach==="held"){N=!0;let u=F(T.pos.x+C3.side,T.pos.z+C3.ahead,A);if(u<=0)I(G,z,P1(v.speed,v.angle,J),v.angle),q(G,"throw");else if(u<=C3.bufferDist)Z=v,L=P1(v.speed,v.angle,-u/Math.max(z,3))}}else{for(let v of P.events)if(v.type==="mountPlace")Q=!0,H=Math.hypot((v.front.x-v.back.x)*X3.input.defaultAspect,v.front.y-v.back.y);if(P.pair.count>=2&&!Q)Q=!0,H=P.pair.spread;if(Q&&V.attach==="free"&&S.phaseTime>=g3.minTime){let v=bW(V.pos.z-T.pos.z,B,H);if(v)h(v)}}if(!T.onBoard)if(S.phase==="runup"){M+=((K<v5.rhythmHold?X:0)-M)*Math.min(1,4*k);let v=N?v5.capMax*(v5.autoFrac+(1-v5.autoFrac)*M):v5.jog;if(z=z<v?Math.min(v,z+v5.accel*k):Math.max(v,z-v5.decay*k),V.attach==="held"){let u=F(T.pos.x+C3.side,T.pos.z+C3.ahead,A);if(J=u<=0?J+k:0,Z){if(u<=0)I(G,z,L,Z.angle),Z=null,q(G,"throw");else if(u>C3.bufferDist+2)Z=null}if(V.attach==="held")if(J>C3.lateOk||T.pos.z>v5.autoThrowZ)I(G,z,"late",0),q(G,"throw");else q(G,"run")}}else{if(T.pose==="throw"&&T.poseTime>0.22)q(G,"run");let v=V.pos.z-T.pos.z;if(O<=0)O=z;if(z=Math.min(z+6*k,Math.max(z,O+C3.chase)),v<g3.perfectMin){if(z=Math.min(z,Math.max(V.speed+(v-0.1)*4,0)),B+=k,B>g3.lateGrace||V.speed<1.2)h("sketchy")}else if(S.phaseTime>g3.timeout)if(v<=g3.reachMax)h("sketchy");else HD(G,"missed the board")}if(!T.onBoard&&G.run.phase!=="wipeout"&&!G.events.some((v)=>v.type==="wipeout")){T.vel.x=0,T.vel.y=0,T.vel.z=z;let v=T.stride;if(T.stride=(T.stride+z*k/v5.strideLength)%1,Math.floor(v*2)!==Math.floor(T.stride*2)){let u=T.stride<0.5?"left":"right";if(G.events.push({type:"footstep",t:A,foot:u,pos:{...T.pos}}),$.sample(T.pos.x,T.pos.z,A,Y),Y.depth>0.01)G.events.push({type:"splash",t:A,pos:{...T.pos},vel:{x:0,y:1.5,z:z*0.3},intensity:I6(0.2+Y.depth*2,0,0.6),kind:"board"})}T.pos.z+=z*k,T.pos.y=$.seabedAt(T.pos.x,T.pos.z),WD(0,T.quat),T.crouch=T.pose==="throw"?0.45:0.1,T.lean=0}}if(T.onBoard){let z=0,h=0,v=0;if(C>=0){C+=k;let j=I6(C/g3.jumpTime,0,1),l=1-u6(0,1,j);if(z=R*l,v=U*l,h=g3.jumpHeight*Math.sin(Math.PI*j),j>=1)C=-1}T.pos.x=V.pos.x+z,T.pos.y=V.pos.y+h,T.pos.z=V.pos.z+v,T.vel.x=V.vel.x,T.vel.y=V.vel.y,T.vel.z=V.vel.z,WD(V.yaw,T.quat),T.lean=V.edge;let u=V.wobble??0,t=S.wrapped===!0&&V.depth<0.12&&V.vel.z<0;if(S.phase==="summary"||t)q(G,"glide");else if(V.airborne)q(G,"air");else if(T.pose==="air")q(G,u>0.5?"stumble":"land");else if((T.pose==="jumpOn"||T.pose==="land")&&T.poseTime<0.4);else if(u>0.3)q(G,"stumble");else if(T.pose==="stumble"&&T.poseTime<0.3);else if(Math.abs(V.edge)>0.35)q(G,"carve");else q(G,V.pumping?"pump":"ride");let d=G.input.count===1&&G.input.front===null,x=T.pose==="pump"?0.78:T.pose==="air"?0.6:T.pose==="jumpOn"||T.pose==="land"?0.85:T.pose==="stumble"?0.55:T.pose==="glide"?0.15:T.pose==="carve"?0.5:d?0.15:0.35;T.crouch+=(x-T.crouch)*I6(k*10,0,1)}else if(S.phase==="wipeout"||S.phase==="summary"||S.ending){if(S.phase==="wipeout")q(G,"wipeout");if(!E)E=!0,C=-1;let z=Math.max($.heightAt(T.pos.x,T.pos.z,A),$.seabedAt(T.pos.x,T.pos.z));if(T.vel.y-=9.8*k,T.pos.x+=T.vel.x*k,T.pos.y+=T.vel.y*k,T.pos.z+=T.vel.z*k,T.pos.y<=z){T.pos.y=z,T.vel.y=0;let h=Math.max(0,1-3.5*k);T.vel.x*=h,T.vel.z*=h}T.crouch+=(0.7-T.crouch)*I6(k*8,0,1),T.lean*=Math.max(0,1-4*k)}}}};var P7=X3.score;function k1(){try{return typeof localStorage<"u"?localStorage:null}catch{return null}}function V1(){let D={score:0,distance:0,airTime:0,airHeight:0};try{let $=k1()?.getItem(P7.storageKey);if(!$)return D;let Y=JSON.parse($);for(let X of Object.keys(D)){let N=Y[X];if(typeof N==="number"&&Number.isFinite(N)&&N>0)D[X]=N}}catch{}return D}function hW(D){try{k1()?.setItem(P7.storageKey,JSON.stringify(D))}catch{}}function f5(D,$){D.flow+=$;while(D.flow>=1&&D.multiplier<P7.maxMultiplier)D.flow-=1,D.multiplier+=1;if(D.multiplier>=P7.maxMultiplier&&D.flow>1)D.flow=1;if(D.flow<0)D.flow=0}function S4(D){D.multiplier=1,D.flow=0,D.combo=0}function I1(D,$,Y,X){let N=D==="perfect"?P7.landPerfect:D==="good"?P7.landGood:D==="sketchy"?P7.landSketchy:0;if(D==="bad")return 0;if(D==="sketchy")return N;return Math.round((N*(1+$)+P7.landPerMetre*Y)*(1+P7.comboStep*Math.max(0,X-1)))}function T1(D){let $=D.water,Y=0,X=0,N=0,K=-1,M=0,J=0,L=[],Q=0,H=V1(),Z=0,W=!0,B=0,C=0,R=1,U=0,E=0,O=0,_=0,F=0;return{stats:()=>({bestAirHeight:B,bestAirTime:C,maxMultiplier:R,previousBest:H.score}),commit(I){let q={score:Math.max(H.score,I.score.total),distance:Math.max(H.distance,I.run.distance),airTime:Math.max(H.airTime,C),airHeight:Math.max(H.airHeight,B)};hW(q)},reset(I){if(H=V1(),H.score>I.score.best)I.score.best=H.score;Z=I.board.pos.y,W=!0,B=0,C=0,R=I.score.multiplier,U=0,E=0,O=0,_=0,F=0,Y=X=N=0,K=-1,M=J=0,L.length=0,Q=0},step(I,q,G){let{score:P,board:k,run:T}=I,V=I.t,S=(x)=>{if(L.includes(x))return;if(L.push(x),L.length>1)J+=1,f5(P,P7.flowLink),A("link",P7.link*J*P.multiplier,`LINK ×${J+1}`,"perfect")},A=(x,j,l,c)=>{let o=Math.round(j);if(x==="distance")P.distancePoints+=o;else P.trickPoints+=o;I.events.push({type:"score",t:V,kind:x,points:o,label:l,grade:c})},z=k.attach==="ridden";if(z){P.distancePoints+=k.speed*G*P7.perMetre*P.multiplier;let x=P7.flowRate*u6(P7.flowSpeedMin,P7.flowSpeedFull,k.speed);if(x>0)f5(P,x*G);else if(k.speed<P7.flowDrainSpeed&&!k.airborne)f5(P,-P7.flowDrain*G)}let h=!1,v=I.events.length;for(let x=0;x<v;x++){let j=I.events[x];if(j.type==="judgement"){if(j.what==="throw")if(j.grade==="perfect")A("perfectThrow",P7.perfectThrow,"PERFECT THROW!",j.grade),f5(P,P7.flowBonus);else if(j.grade==="good")A("goodThrow",P7.goodThrow,"GOOD THROW",j.grade);else if(j.grade==="sketchy")A("stumble",0,"OK THROW",j.grade);else A("stumble",0,"LATE THROW",j.grade);else if(j.what==="mount")if(j.grade==="perfect")A("cleanMount",P7.cleanMount,"CLEAN MOUNT!",j.grade),f5(P,P7.flowBonus);else if(j.grade==="good")A("sloppyMount",P7.goodMount,"GOOD MOUNT",j.grade);else A("stumble",0,"LATE MOUNT",j.grade),S4(P)}else if(j.type==="launch"){if(Z=j.pos.y,W=!1,z&&$.wavesAt)for(let l of $.wavesAt(j.pos.x,V)){let c=l.crestZ-j.pos.z;if(l.height>=P7.linkMinWave&&c>-2&&c<7&&j.pos.y>0.3&&k.speed>P7.linkSpeed&&j.vel.y>P7.linkLaunchVy){S(l.id);break}}}else if(j.type==="land"){h=!0,W=!0;let l=j.airTime??0;if(l>C)C=l;if((j.height??0)>B)B=j.height??0;if(l<X3.landing.hopTime&&j.grade!=="sketchy"&&j.grade!=="bad")continue;if(j.grade==="perfect"||j.grade==="good"){P.combo+=1,f5(P,j.grade==="perfect"?P7.flowPerfectLanding:P7.flowGoodLanding),A("cleanLanding",I1(j.grade,l,j.distance??0,P.combo),j.grade==="perfect"?"CLEAN LANDING!":"LANDED",j.grade);let c=j.spin??0;if(c>0)A("spin",P7.spin*Math.pow(c,P7.spinPow)*(1+P7.comboStep*(P.combo-1))*P.multiplier,`${c*180}!`,j.grade),f5(P,P7.flowSpin*c)}else if(j.grade==="sketchy")S4(P),A("sketchyLanding",I1(j.grade,l,0,1),"SKETCHY!",j.grade)}else if(j.type==="wipeout")S4(P)}if(z&&k.airborne&&!W&&k.vel.y<=0){W=!0;let x=k.pos.y-Z;if(x>B)B=x;if(x>=P7.airMinHeight)A("air",P7.airPerMetreHigh*x,x>=1.6?"BIG AIR!":"AIR!")}let u=k.wobble??0;if(z&&!h&&u>F+0.3&&T.phase!=="throw"&&T.phase!=="mount")S4(P),A("stumble",0,"WOBBLE!","sketchy");if(F=u,z&&!k.airborne){if(k.pos.z>U)U=k.pos.z;if(!T.wrapped&&U>=P7.wrapMinOut&&k.vel.z<-1.5&&!((k.carried??0)>0)){if(T.phase==="wave")E+=G;if(E>=P7.wrapWaveTime&&k.pos.z<=U-P7.wrapBack)T.wrapped=!0,f5(P,P7.flowWrap),A("wrap",P7.wrap,"WRAP!","perfect")}if(T.phase==="wave"&&k.pos.y>P7.soulLift&&Math.abs(k.vel.y)<P7.soulVy&&k.speed>P7.soulSpeed){if(O+=G,O>=P7.soulTime&&V>=_)_=V+P7.soulCooldown,O=0,A("soulCarve",P7.soulCarve,"SOUL CARVE!","perfect")}else O=Math.max(0,O-2*G)}let t=T.barrel??0;if(t>0){if(t>=P7.barrelTick*(Q+1))Q+=1,f5(P,P7.flowBarrel),A("barrel",P7.barrel*Q*P.multiplier,Q>=3?"DEEP BARREL!":"BARREL!","perfect")}else{if(Q>0&&z&&k.speed>4&&(k.wobble??0)<0.3)A("barrel",P7.barrelExit*P.multiplier,"CLEAN EXIT!","perfect");Q=0}let d=!1;if(z&&!k.airborne&&T.phase==="wave"&&k.pos.y>0.3&&$.wavesAt)for(let x of $.wavesAt(k.pos.x,V)){if(x.height<P7.linkMinWave)continue;let j=x.crestZ-k.pos.z;if(j<-0.5||j>7)continue;if(x.id===K)M+=k.speed>P7.linkSpeed?G:0;else K=x.id,M=0;if(M>=P7.linkTime)S(x.id);let l=x.breakXMin??1,c=x.breakXMax??-1;if(l<=c&&l>-9000){let o=k.pos.x>l&&k.pos.x<c,a=Math.min(Math.abs(k.pos.x-l),Math.abs(k.pos.x-c));if(!o&&a<P7.pocketLead&&k.speed>P7.soulSpeed)d=!0}break}if(d){if(X=0,Y+=G,Y>=P7.pocketTick)Y-=P7.pocketTick,N+=1,f5(P,P7.flowPocket),A("pocket",P7.pocket*N*P.multiplier,N>=4?"DEEP POCKET!":"POCKET!",N>=4?"perfect":"good")}else if(z&&!k.airborne){if(X+=G,X>P7.pocketGrace)Y=N=0}if(P.multiplier>R)R=P.multiplier;if(P.total=Math.round(P.distancePoints+P.trickPoints),P.total>P.best)P.best=P.total}}}var $3=X3.state,$X=X3.board.rideHeight;function z1(D,$){return{t:0,tick:0,timeScale:1,run:{phase:"menu",phaseTime:0,runTime:0,seed:D,spot:$,distance:0,topSpeed:0,airs:0,summary:null,wrapped:!1},board:{pos:f3(),vel:f3(),quat:QD(),speed:0,yaw:0,edge:0,trim:0,pumping:!1,airborne:!1,airTime:0,depth:0,attach:"held",wobble:0},rider:{pos:f3(),vel:f3(),quat:QD(),pose:"idle",poseTime:0,crouch:0,lean:0,stride:0,onBoard:!1,stance:"regular"},score:{total:0,distancePoints:0,trickPoints:0,multiplier:1,flow:0,combo:0,best:0},input:p2(),events:[]}}var S1=(D)=>{let{water:$}=D,Y=z1(D.seed,D.spot),X=A1(D),N=q1(D),K=T1(D),M=[X,N,K],J=$.sample(0,0,0),L={pair:p2(),events:[]},Q=0,H=0,Z=0,W=0,B=0,C=0,R=!1,U=null,E="",O=0,_=!1,F=!1,I=null,q=0,G=new Map,P=[],k=null;function T(j){let l=Y.run.phase;if(l===j)return;Y.run.phase=j,Y.run.phaseTime=0,Y.events.push({type:"phase",t:Y.t,from:l,to:j})}function V(){let j=K.stats();return{distance:Y.run.distance,topSpeed:Y.run.topSpeed,airs:Y.run.airs,bestAirTime:Math.max(Q,k?0:j.bestAirTime),trickPoints:Y.score.trickPoints,bonuses:P.slice(),total:Y.score.total,newBest:Y.score.total>O&&Y.score.total>0,bestAirHeight:k?k.bestAirHeight:j.bestAirHeight,maxMultiplier:k?k.maxMultiplier:j.maxMultiplier,previousBest:O,endReason:E}}function S(){let j=Y.score.best,l=Y.t,c=Y.tick;Object.assign(Y,z1(Y.run.seed,Y.run.spot)),Y.t=l,Y.tick=c,Y.score.best=j,Y.run.phase="runup",Y.rider.pos=f3(0,$.seabedAt(0,DX),DX),Y.rider.vel.z=X3.run.jog,Y.rider.pose="run",Q=0,H=0,Z=0,W=B=C=0,R=!1,E="",_=!1,k=null,P.length=0;for(let o of M)o.reset(Y);O=Math.max(Y.score.best,K.stats().previousBest),N.step(Y,L,0)}function A(){let j=Y.board;if(j.depth<$3.waveDepth)return!1;if(j.pos.y-$X>$3.waveLift)return!0;return $.sample(j.pos.x,j.pos.z,Y.t,J),Math.hypot(J.normal.x,J.normal.z)/Math.max(J.normal.y,0.2)>$3.waveSlope}function z(){let j=Y.rider.pos.x,l=$.wavesAt?$.wavesAt(j,Y.t):$.waves(Y.t);for(let c of l){let o=G.get(c.id)??!1,a=c.breaking>0.5;if(a&&!o&&c.height>0.2&&c.crestZ>4)Y.events.push({type:"waveBreak",t:Y.t,pos:{x:j,y:$.heightAt(j,c.crestZ,Y.t),z:c.crestZ},size:c.height});G.set(c.id,a)}if(G.size>64)G.clear()}function h(j,l=!0){let{run:c,rider:o,board:a}=Y;if(E=j,c.ending={reason:j,time:0},o.onBoard){let s=Math.sin(a.yaw),e=Math.cos(a.yaw),p=o.stance==="goofy"?-1:1;if(j==="sank")o.vel.x=a.vel.x*0.5+e*p*1,o.vel.y=1.6,o.vel.z=a.vel.z*0.5-s*p*1;else{let b=j==="stalled"?3.4:2.2;o.vel.x=s*b-e*p*0.6,o.vel.y=0,o.vel.z=e*b+s*p*0.6}}if(o.onBoard=!1,o.pose=j==="sank"||j==="stalled"||j==="washed in"?"stumble":"glide",o.poseTime=0,a.attach==="ridden")a.attach="free";if(a.airborne=!1,a.airTime=0,a.pumping=!1,a.wobble=0,j==="sank"||j==="stalled"){let s=j==="stalled"?0.35:0.5;a.vel.x*=s,a.vel.z*=s,a.speed*=s}if(!l)return;let U6=Y.t;if(j==="sank")Y.events.push({type:"score",t:U6,kind:"wipeout",points:0,label:"SUNK!",grade:"bad"}),Y.events.push({type:"splash",t:U6,pos:{...a.pos},vel:{x:a.vel.x*0.3,y:2.2,z:a.vel.z*0.3},intensity:0.7,kind:"board"});else if(j==="stalled")Y.events.push({type:"score",t:U6,kind:"stumble",points:0,label:a.depth>0.05?"BOGGED!":"STALLED!",grade:"sketchy"}),Y.events.push({type:"splash",t:U6,pos:{...a.pos},vel:{x:a.vel.x,y:1.4,z:a.vel.z},intensity:0.8,kind:"board"});else if(j==="glide-out")Y.events.push({type:"score",t:U6,kind:"wrap",points:0,label:"NICE RIDE!",grade:"good"});else if(j==="washed in")Y.events.push({type:"score",t:U6,kind:"stumble",points:0,label:"WASHED IN!",grade:"sketchy"}),Y.events.push({type:"splash",t:U6,pos:{...a.pos},vel:{x:a.vel.x*0.3,y:2.2,z:a.vel.z*0.3},intensity:0.8,kind:"board"})}function v(j){let l=Y.run.ending;if(!l)return;let c=l.time;l.time+=j;let{rider:o,t:a}=Y,U6=(s)=>c<s&&l.time>=s;if(l.reason==="sank"){if(U6($3.endingSplashAt)){let s={x:o.pos.x,y:$.heightAt(o.pos.x,o.pos.z,a),z:o.pos.z};Y.events.push({type:"splash",t:a,pos:s,vel:{x:o.vel.x*0.4,y:3,z:o.vel.z*0.4},intensity:0.85,kind:"wipeout"})}}else{let s=U6($3.endingStepAt);if(s||U6($3.endingStep2At)){if(Y.events.push({type:"footstep",t:a,foot:s?"right":"left",pos:{...o.pos}}),$.sample(o.pos.x,o.pos.z,a,J),J.depth>0.01)Y.events.push({type:"splash",t:a,pos:{...o.pos},vel:{x:o.vel.x*0.3,y:1.5,z:o.vel.z*0.3},intensity:I6(0.2+J.depth*2,0,0.6),kind:"board"})}}}function u(j){if(!Y.run.ending&&Y.rider.onBoard)h(j,!1);E=j,T("summary")}function t(j){let{run:l,board:c}=Y;for(let o of Y.events)if(o.type==="judgement"&&o.what==="throw"&&l.phase==="runup")T("throw");else if(o.type==="judgement"&&o.what==="mount"&&l.phase==="throw")T("mount");else if(o.type==="launch"&&l.phase!=="wipeout"&&l.phase!=="summary"){if(q=o.vel.y,2*o.vel.y/X3.board.gAir>=$3.airPhaseTime)T("air")}else if(o.type==="land"){let a=o.airTime??0;if(a>=X3.landing.hopTime)l.airs+=1;if(a>Q)Q=a;if(l.phase==="air")H=0,T(A()?"wave":"skim")}else if(o.type==="wipeout"&&l.phase!=="summary"&&l.phase!=="wipeout")E=o.reason,T("wipeout");if(c.airborne&&c.attach==="ridden"&&(l.phase==="skim"||l.phase==="wave"||l.phase==="mount")){if(c.airTime>=$3.airPhaseLate&&c.pos.y-$.heightAt(c.pos.x,c.pos.z,Y.t)>$3.airPhaseClear)T("air");return}switch(l.phase){case"mount":if(l.phaseTime>0.5)T("skim");break;case"skim":case"wave":{if(l.ending){if(v(j),l.ending.time>=$3.endingTime)T("summary");break}let o=A();if(l.phase==="skim"){if(o)H=0,T("wave")}else if(H=o?0:H+j,H>$3.waveOff)T("skim");if(Z=c.speed<$3.stallSpeed?Z+j:0,Z>$3.stallTime&&l.phaseTime>0.25){h(l.wrapped?"glide-out":c.depth>0.4?"sank":"stalled");break}if(W=c.depth<$3.shallowDepth&&c.speed<$3.shallowSpeed?W+j:0,W>$3.shallowTime){h("glide-out");break}if((c.carried??0)>$3.washTime){h("washed in");break}let a=U;if(a){if(a.pair.count>0)R=!0;for(let s of a.events)if(s.type==="pop")C=$3.handsPopGrace;for(let s of Y.events)if(s.type==="land")C=Math.max(C,$3.handsLandGrace);if(C=Math.max(0,C-j),B=a.pair.count===0&&C<=0&&(R||l.phaseTime>$3.handsMountGrace)?B+j:0,B>$3.handsOffTime)h("stepped off")}break}case"wipeout":if(l.phaseTime>$3.wipeoutTime)T("summary");break;default:break}}function d(j,l){let c=$.waves(j).filter((b)=>b.height>0.2&&b.crestZ>14&&b.crestZ<110&&l>=b.xMin&&l<=b.xMax),o=c.find((b)=>b.crestZ>22)??c[0]??null,a=o?o.crestZ:35,U6=-1/0,s=a;for(let b=-6;b<=6;b+=0.25){let G6=$.heightAt(l,s+b,j);if(G6>U6)U6=G6,a=s+b}let e=a-3,p=-1/0;for(let b=0.6;b<=9;b+=0.2){let G6=a-b,M6=($.heightAt(l,G6+0.3,j)-$.heightAt(l,G6-0.3,j))/0.6,w6=$.heightAt(l,G6,j),d6=M6+(w6>0.35*U6?0.05:0);if(d6>p)p=d6,e=G6}return{crestZ:a,faceZ:e,crestH:U6}}let x={state:Y,step(j,l){if(Y.events.length=0,Y.t+=j,Y.tick+=1,Y.run.phaseTime+=j,Y.run.phase!=="summary"&&Y.run.phase!=="menu")Y.run.runTime+=j;if(Y.input=l.pair,Y.run.phase==="menu"){if(I!==null)Y.t=I;else if($.sets.runStart)Y.t=$.sets.runStart(Y.t);S(),Y.events.push({type:"reset",t:Y.t,reason:"restart"},{type:"phase",t:Y.t,from:"menu",to:"runup"})}let c=l.events.some((p)=>p.type==="tap");if(Y.run.phase==="summary"){if(N.step(Y,L,j),X.step(Y,L,j),v(j),Y.run.phaseTime>$3.restartDelay&&c)x.restart();return}if(Y.run.ending)l=L;if(Y.run.phase==="wipeout"&&Y.run.phaseTime>$3.restartDelay&&c){x.restart();return}X.step(Y,l,j);let o=Y.board.pos.x,a=Y.board.pos.y,U6=Y.board.pos.z;if(N.step(Y,l,j),Y.rider.onBoard)Y.rider.pos.x+=Y.board.pos.x-o,Y.rider.pos.y+=Y.board.pos.y-a,Y.rider.pos.z+=Y.board.pos.z-U6;U=l,t(j),z(),K.step(Y,l,j);for(let p of Y.events)if(p.type==="score"&&p.kind!=="distance"&&p.points>0)P.push({label:p.label,points:p.points});if(Y.run.phase==="summary"){if(Y.run.summary=V(),!_&&!F)K.commit(Y)}let s=1,e=Y.board;if(e.airborne&&e.attach==="ridden"&&Y.run.phase==="air"){let p=I6((q-$3.slowMoVy0)/($3.slowMoVy1-$3.slowMoVy0),0,1),b=1-I6((Math.abs(e.vel.y)-$3.slowMoApex0)/($3.slowMoApex1-$3.slowMoApex0),0,1);s=1-(1-$3.slowMoScale)*p*b*b*(3-2*b)}if(Y.timeScale+=(s-Y.timeScale)*Math.min(1,j*14),Math.abs(Y.timeScale-1)<0.002)Y.timeScale=1},restart(j,l){if(j!==void 0)Y.run.seed=j;if(l!==void 0)I=l!==null&&Number.isFinite(l)?l:null;let c=Y.run.phase;if(I!==null)Y.t=I;else if($.sets.runStart)Y.t=$.sets.runStart(Y.t);S(),Y.events.push({type:"reset",t:Y.t,reason:"restart"},{type:"phase",t:Y.t,from:c,to:"runup"})},setReplay(j){F=j},applyCheckpoint(j){let{board:l,rider:c,run:o,score:a}=Y;if(o.phase==="menu")return 0;let U6=o.phase!==j.phase||l.attach!==j.attach||c.onBoard!==j.onBoard||l.airborne!==j.airborne,s=(G6,M6,w6)=>Math.abs(Math.round(G6*w6)-M6),e=s(l.yaw,j.yaw,1e4);if(e>31416)e=62832-e;let p=Math.max(s(l.pos.x,j.bx,100),s(l.pos.y,j.by,100),s(l.pos.z,j.bz,100),s(l.vel.x,j.vx,100),s(l.vel.y,j.vy,100),s(l.vel.z,j.vz,100),e);if(!j.onBoard)p=Math.max(p,s(c.pos.x,j.rx,100),s(c.pos.z,j.rz,100),s(c.vel.z,j.rv,100));let b=0;if(U6||p>2){if(b=U6?2:1,U6){if(o.phase==="summary"||o.phase==="wipeout")o.summary=null,c.pose=j.onBoard?"ride":"run",c.poseTime=0;if(l.attach=j.attach,l.airborne=j.airborne,c.onBoard=j.onBoard,j.onBoard)o.ending=null;T(j.phase)}let G6=j.bx/100-l.pos.x,M6=j.by/100-l.pos.y,w6=j.bz/100-l.pos.z;if(l.attach!=="held")l.pos.x+=G6,l.pos.y+=M6,l.pos.z+=w6,l.vel.x=j.vx/100,l.vel.y=j.vy/100,l.vel.z=j.vz/100,l.yaw=j.yaw/1e4,l.speed=Math.hypot(l.vel.x,l.vel.z);if(j.onBoard)c.pos.x+=G6,c.pos.y+=M6,c.pos.z+=w6;else c.pos.x=j.rx/100,c.pos.z=j.rz/100,c.pos.y=$.seabedAt(c.pos.x,c.pos.z),c.vel.z=j.rv/100;if(U6){if(N.reset(Y),j.onBoard)X.reset(Y)}}if(o.airs!==j.airs||a.total!==j.total||o.wrapped===!0!==j.wrapped){if(b===0)b=1;o.airs=j.airs,o.wrapped=j.wrapped,a.trickPoints+=j.total-a.total,a.total=j.total}if(Math.abs(o.distance*100-j.dist)>50)o.distance=j.dist/100;return b},endReplay(j){if(Y.run.phase!=="summary")u(E||"replay"),Y.board.airborne=!1;let l=Y.run.summary??V();Y.run.summary={...l,total:j.total,distance:j.distance,airs:j.airs,bestAirTime:j.bestAirTime,topSpeed:j.topSpeed,trickPoints:j.trickPoints,newBest:!1},Y.score.total=j.total,Y.score.trickPoints=j.trickPoints,Y.score.distancePoints=Math.max(0,j.total-j.trickPoints),Y.run.distance=j.distance,Y.run.airs=j.airs,Y.run.topSpeed=j.topSpeed},setPhase(j,l){let c=Y.run.phase;if(l!==void 0)Y.t=l;S(),_=!0,Y.events.length=0,Y.events.push({type:"reset",t:Y.t,reason:"teleport"});let{rider:o,board:a,run:U6,score:s}=Y,e=Y.t,p=(b,G6,M6,w6,d6)=>{a.attach="ridden",o.onBoard=!0,a.pos=f3(b,$.heightAt(b,G6,e)+$X,G6),a.speed=M6,a.yaw=w6,a.edge=d6,a.vel=f3(Math.sin(w6)*M6,0,Math.cos(w6)*M6),$.sample(b,G6,e,J),a.depth=J.depth;let n=0.4,H6=Math.sin(w6),Z6=Math.cos(w6),Y6=($.heightAt(b+H6*n,G6+Z6*n,e)-$.heightAt(b-H6*n,G6-Z6*n,e))/(2*n),N6=($.heightAt(b+Z6*n,G6-H6*n,e)-$.heightAt(b-Z6*n,G6+H6*n,e))/(2*n);C2(w6,-Math.atan(I6(Y6,-1.5,1.5)),Math.atan(I6(N6,-1.5,1.5))*0.85-d6*X3.board.edgeLean,a.quat),o.pos={...a.pos},o.vel={...a.vel},WD(w6,o.quat),o.lean=d6,o.crouch=0.35,U6.distance=Math.max(0,G6),U6.topSpeed=Math.max(M6,9)};switch(j){case"menu":case"runup":o.pos.z=-12,o.pos.y=$.seabedAt(0,-12),o.vel.z=7,o.stride=0.3,N.step(Y,L,0);break;case"throw":o.pos.z=-0.3,o.pos.y=$.seabedAt(0,-0.3),o.vel.z=8,o.pose="throw",o.poseTime=0.12,o.stride=0.55,o.crouch=0.45,a.attach="free",a.pos=f3(-0.35,$.heightAt(-0.35,1.2,e)+$X,1.2),a.speed=10,a.vel=f3(0,0,10),a.yaw=0,C2(0,0,0,a.quat),Y.events.push({type:"judgement",t:e,what:"throw",grade:"perfect"}),Y.events.push({type:"score",t:e,kind:"perfectThrow",points:100,label:"PERFECT THROW!",grade:"perfect"}),Y.events.push({type:"splash",t:e,pos:{...a.pos},vel:f3(0,1.2,3),intensity:0.45,kind:"board"}),s.trickPoints=100,s.flow=0.25;break;case"mount":p(0,5,9.5,0,0),o.pose="jumpOn",o.poseTime=0.15,o.crouch=0.8,Y.events.push({type:"judgement",t:e,what:"mount",grade:"perfect"}),Y.events.push({type:"score",t:e,kind:"cleanMount",points:100,label:"CLEAN MOUNT!",grade:"perfect"}),Y.events.push({type:"splash",t:e,pos:{...a.pos},vel:f3(0,2,4),intensity:0.7,kind:"board"}),s.trickPoints=200,s.flow=0.5;break;case"skim":p(0,14,10.5,0,0),o.pose="ride",s.distancePoints=180,s.trickPoints=200,s.multiplier=2,s.flow=0.6;break;case"wave":{let b=d(e,-1.5);p(-1.5,b.faceZ,8.5,0.55,0.7),o.pose="carve",o.crouch=0.5,s.distancePoints=620,s.trickPoints=200,s.multiplier=3,s.flow=0.4;break}case"air":{let G6=d(e,0).crestZ-0.4;p(0,G6,8,0.25,0);let M6=a.pos.y;a.airborne=!0,a.airTime=0.45,a.pos.y+=1.9,a.vel.y=1,C2(0.25,-0.2,0.15,a.quat),o.pos={...a.pos},o.vel={...a.vel},o.pose="air",o.crouch=0.6,s.distancePoints=1184,s.trickPoints=600,s.multiplier=6,s.flow=0.35,s.combo=1,Y.events.push({type:"launch",t:e,pos:f3(0,M6,G6),vel:{...a.vel}}),Y.events.push({type:"splash",t:e,pos:f3(0,M6,G6),vel:f3(0,4,0),intensity:1,kind:"lip"});break}case"wipeout":p(0,20,3,0.4,0),o.onBoard=!1,a.attach="free",o.pose="wipeout",o.vel=f3(a.vel.x*0.75+Math.cos(a.yaw)*1.8,2.4,a.vel.z*0.75-Math.sin(a.yaw)*1.8),E="debug",Y.events.push({type:"wipeout",t:e,pos:{...a.pos},reason:"debug"});break;case"summary":p(0,12,2.5,2.6,0.2),o.crouch=0.15,h("glide-out",!1),U6.ending={reason:"glide-out",time:2},a.speed=0,a.vel=f3(0,0,0),o.pos.x+=Math.sin(a.yaw)*0.55-Math.cos(a.yaw)*0.25,o.pos.z+=Math.cos(a.yaw)*0.55+Math.sin(a.yaw)*0.25,o.pos.y=Math.max($.heightAt(o.pos.x,o.pos.z,e),$.seabedAt(o.pos.x,o.pos.z)),o.vel=f3(0,0,0),U6.distance=82.9,U6.topSpeed=11.4,U6.airs=2,U6.runTime=21,U6.wrapped=!0,Q=0.9,E="glide-out",k={bestAirHeight:1.8,maxMultiplier:6},s.distancePoints=1184,s.trickPoints=600,s.multiplier=6,s.flow=0.2,P.push({label:"PERFECT THROW!",points:100},{label:"CLEAN MOUNT!",points:100},{label:"CLEAN LANDING!",points:400});break}if(s.total=Math.round(s.distancePoints+s.trickPoints),s.best=Math.max(s.best,s.total),U6.phase=j==="menu"?"runup":j,U6.phaseTime=0,N.reset(Y),K.reset(Y),j==="summary")U6.summary=V();Y.events.push({type:"phase",t:e,from:c,to:U6.phase})}};return x};var xW=[1,2];var KX=12,w1=["morningGlass","goldenHour","southSwell"],j1=["menu","runup","throw","mount","skim","wave","air","wipeout","summary"],v1=["held","free","ridden"];var n7=(D,$,Y)=>{let X=Math.round(D);return Number.isFinite(X)?(X<$?$:X>Y?Y:X)+0:$},BD=(D)=>n7(D*255,0,255),B2=(D)=>n7(D*4095,0,4095),u3={stride:0,throwFlick:1,mountPlace:2,pumpPress:3,pumpRelease:4,pop:5,land:6,release:7,tap:8},f1=[[1,1,1],[2,2],[2,2,2,2],[],[],[1],[2,2,2,2],[],[1,1]];function gW(D){switch(D.type){case"stride":return[u3.stride,D.foot==="right"?1:0,BD(D.strength),BD(D.rhythm)];case"throwFlick":return[u3.throwFlick,n7(D.speed*1000,0,65535),n7(D.angle*1e4,-32768,32767)+32768];case"mountPlace":return[u3.mountPlace,B2(D.front.x),B2(D.front.y),B2(D.back.x),B2(D.back.y)];case"pumpPress":return[u3.pumpPress];case"pumpRelease":return[u3.pumpRelease];case"pop":return[u3.pop,BD(D.strength)];case"land":return[u3.land,B2(D.front.x),B2(D.front.y),B2(D.back.x),B2(D.back.y)];case"release":return[u3.release];case"tap":return[u3.tap,BD(D.x),BD(D.y)]}}function uW(D,$){let Y=D[1]??0,X=D[2]??0,N=D[3]??0,K=D[4]??0;switch(D[0]){case u3.stride:return{type:"stride",t:$,foot:Y?"right":"left",strength:X/255,rhythm:N/255};case u3.throwFlick:{let M=Y/1000,J=(X-32768)/1e4;return{type:"throwFlick",t:$,speed:M,angle:J,vx:Math.sin(J)*M,vy:-Math.cos(J)*M}}case u3.mountPlace:return{type:"mountPlace",t:$,front:{x:Y/4095,y:X/4095},back:{x:N/4095,y:K/4095}};case u3.pumpPress:return{type:"pumpPress",t:$};case u3.pumpRelease:return{type:"pumpRelease",t:$};case u3.pop:return{type:"pop",t:$,strength:Y/255};case u3.land:return{type:"land",t:$,front:{x:Y/4095,y:X/4095},back:{x:N/4095,y:K/4095}};case u3.tap:return{type:"tap",t:$,x:Y/255,y:X/255};default:return{type:"release",t:$}}}var mW=0.85,w4=(D,$,Y,X)=>$!==void 0&&Math.abs(D-$)<=mW&&$>=Y&&$<=X?$:n7(D,Y,X);function pW(D,$){let Y=D.pair,X=Y.front!==null,N=Y.back!==null;return{count:n7(Y.count,0,2),front:X,back:N,cx:w4(Y.center.x*1024,$?.cx,-1024,2048),cy:w4(Y.center.y*1024,$?.cy,-1024,2048),spread:w4(Y.spread*256,$?.spread,0,1023),angle:w4(Y.angle*512,$?.angle,-1609,1609),steer:Y.steer===void 0||!Number.isFinite(Y.steer)?-128:n7(Y.steer*64,-64,64),events:D.events.slice(0,8).map(gW)}}function NX(D,$){let Y=D.cx/1024,X=D.cy/1024,N=D.spread/256,K=D.angle/512,M=D.front&&D.back,J=M?Math.sin(K)*N/2/1.7777777777777777:0,L=M?Math.cos(K)*N/2:0,Q=(Z,W,B)=>({id:Z,x:W,y:B,vx:0,vy:0,startX:W,startY:B,startT:$,force:0.5}),H={pair:{count:D.count,front:D.front?Q(1,Y+J,X-L):null,back:D.back?Q(2,Y-J,X+L):null,center:{x:Y,y:X},spread:N,angle:K},events:D.events.map((Z)=>uW(Z,$))};if(D.steer!==-128)H.pair.steer=D.steer/64;return H}var MX={count:0,front:!1,back:!1,cx:0,cy:0,spread:0,angle:0,steer:-128,events:[]};function O2(D){if(typeof D!=="string")return"";let $=Array.from(D.normalize("NFKC")).filter((Y)=>/[\p{L}\p{N} _.'-]/u.test(Y)).join("");return Array.from($.replace(/\s+/g," ").trim()).slice(0,12).join("").trim()}function lW(D){let $=D.board,Y=D.rider.onBoard?{pos:$.pos,vel:$.vel}:D.rider;return{phase:D.run.phase,attach:$.attach,onBoard:D.rider.onBoard,airborne:$.airborne,wrapped:D.run.wrapped===!0,bx:n7($.pos.x*100,-1e5,1e5),by:n7($.pos.y*100,-1e4,1e4),bz:n7($.pos.z*100,-1e5,1e5),vx:n7($.vel.x*100,-6000,6000),vy:n7($.vel.y*100,-6000,6000),vz:n7($.vel.z*100,-6000,6000),yaw:n7($.yaw*1e4,-31416,31416),rx:n7(Y.pos.x*100,-1e5,1e5),rz:n7(Y.pos.z*100,-1e5,1e5),rv:n7(Y.vel.z*100,-6000,6000),airs:n7(D.run.airs,0,255),total:n7(D.score.total,0,9999999),dist:n7(D.run.distance*100,0,1e7)}}function dW(D){let $=D.run.summary;if(!$)return null;return JX({total:$.total,distance:$.distance,airs:$.airs,bestAirTime:$.bestAirTime,topSpeed:$.topSpeed,trickPoints:$.trickPoints})}var YX=(D,$)=>Number.isFinite(D)?Number(D.toFixed($)):0;function JX(D){return{total:n7(D.total,0,9999999),distance:n7(YX(D.distance,1)*10,0,1e6)/10,airs:n7(D.airs,0,255),bestAirTime:n7(YX(D.bestAirTime,1)*10,0,600)/10,topSpeed:n7(YX(D.topSpeed*3.6,0),0,250)/3.6,trickPoints:n7(D.trickPoints,0,9999999)}}function y1(D){let $=null,Y=[],X=0,N=!1,K,M={last:null,begin(){$=[],Y=[],X=D.state.t,N=!1,K=void 0},cancel(){$=null},get recording(){return $!==null},step(J,L){let Q=D.state,H=pW(L,K);K=H,D.step(J,NX(H,Q.t));for(let W of Q.events){if(W.type!=="reset")continue;if(W.reason==="restart")M.begin();else M.cancel();return}if(!$)return;if($.length<5400)$.push(H);else N=!0;if(!N&&$.length%30===0)Y.push(lW(Q));let Z=Q.run.phase==="summary"?dW(Q):null;if(Z)M.last={seed:Q.run.seed,spot:Q.run.spot,startT:X,stance:Q.rider.stance,name:"",summary:Z,frames:N?[]:$,every:30,checkpoints:N?[]:Y},$=null}};return M}function LX(D,$){let Y=0,X=!1,N={soft:0,hard:0},K=()=>{if(X)return;X=!0,$.endReplay?.(D.summary)};return{stats:N,get tick(){return Y},get done(){return X},step(M){if(X){$.step(M,NX(MX,$.state.t));return}if(Y>=D.frames.length){K();return}if($.step(M,NX(D.frames[Y],$.state.t)),Y++,Y%D.every===0){let J=D.checkpoints[Y/D.every-1];if(J&&Y<D.frames.length){let L=$.applyCheckpoint?.(J)??0;if(L===1)N.soft++;else if(L===2)N.hard++}}if(Y>=D.frames.length)K()}}}class j4{buf=new Uint8Array(1024);len=0;grow(D){if(this.len+D<=this.buf.length)return;let $=new Uint8Array(Math.max(this.buf.length*2,this.len+D));$.set(this.buf),this.buf=$}u8(D){this.grow(1),this.buf[this.len++]=D&255}u16(D){this.u8(D),this.u8(D>>>8)}vu(D){let $=Math.max(0,Math.floor(D));while($>=128)this.u8($%128|128),$=Math.floor($/128);this.u8($)}vi(D){this.vu(D<0?-2*D-1:2*D)}f64(D){this.grow(8),new DataView(this.buf.buffer).setFloat64(this.len,D,!0),this.len+=8}bytes(D){this.grow(D.length),this.buf.set(D,this.len),this.len+=D.length}done(){return this.buf.slice(0,this.len)}}class QX{buf;end;pos=0;constructor(D,$=D.length){this.buf=D;this.end=$}get left(){return this.end-this.pos}u8(){if(this.pos>=this.end)throw Error("replay: truncated");return this.buf[this.pos++]}u16(){return this.u8()|this.u8()<<8}vu(){let D=0,$=1;for(let Y=0;Y<5;Y++){let X=this.u8();if(D+=(X&127)*$,X<128)return D;$*=128}throw Error("replay: bad varint")}vi(){let D=this.vu();return D%2?-(D+1)/2:D/2}f64(){if(this.left<8)throw Error("replay: truncated");let D=new DataView(this.buf.buffer,this.buf.byteOffset+this.pos,8).getFloat64(0,!0);return this.pos+=8,D}bytes(D){if(D<0||D>this.left)throw Error("replay: truncated");let $=this.buf.subarray(this.pos,this.pos+D);return this.pos+=D,$}}function b1(D){let $=2166136261;for(let Y=0;Y<D.length;Y++)$^=D[Y],$=Math.imul($,16777619);return $>>>0}function cW(D){let $=new j4,Y=MX,X=0,N=()=>{while(X>0){let K=Math.min(X,128);$.u8(128|K-1),X-=K}};for(let K of D){let M=0;if(K.angle!==Y.angle)M|=1;if(K.cx!==Y.cx)M|=2;if(K.cy!==Y.cy)M|=4;if(K.spread!==Y.spread)M|=8;if(K.count!==Y.count||K.front!==Y.front||K.back!==Y.back)M|=16;if(K.steer!==Y.steer)M|=32;if(K.events.length)M|=64;if(!M){X++;continue}if(N(),$.u8(M),M&1)$.vi(K.angle-Y.angle);if(M&2)$.vi(K.cx-Y.cx);if(M&4)$.vi(K.cy-Y.cy);if(M&8)$.vi(K.spread-Y.spread);if(M&16)$.u8(K.count|(K.front?4:0)|(K.back?8:0));if(M&32)$.u8(K.steer+128);if(M&64){$.u8(K.events.length);for(let J of K.events){let L=f1[J[0]];$.u8(J[0]),L.forEach((Q,H)=>Q===1?$.u8(J[H+1]):$.u16(J[H+1]))}}Y=K}return N(),$.done()}function nW(D,$){let Y=new QX(D),X=[],N=MX;while(X.length<$){let K=Y.u8();if(K&128){let J=(K&127)+1;if(X.length+J>$)throw Error("replay: too many ticks");let L=N.events.length?{...N,events:[]}:N;for(let Q=0;Q<J;Q++)X.push(L);N=L;continue}if(!K)throw Error("replay: empty record");let M={...N,events:[]};if(K&1)M.angle=n7(N.angle+Y.vi(),-1609,1609);if(K&2)M.cx=n7(N.cx+Y.vi(),-1024,2048);if(K&4)M.cy=n7(N.cy+Y.vi(),-1024,2048);if(K&8)M.spread=n7(N.spread+Y.vi(),0,1023);if(K&16){let J=Y.u8();M.count=Math.min(J&3,2),M.front=(J&4)!==0,M.back=(J&8)!==0}if(K&32){let J=Y.u8()-128;M.steer=J===-128?-128:n7(J,-64,64)}if(K&64){let J=Y.u8();if(J>8)throw Error("replay: too many gestures");for(let L=0;L<J;L++){let Q=Y.u8(),H=f1[Q];if(!H)throw Error("replay: unknown gesture");let Z=[Q];for(let W of H)Z.push(W===1?Y.u8():Y.u16());M.events.push(Z)}}X.push(M),N=M}if(Y.left!==0)throw Error("replay: trailing input bytes");return X}var h1=["bx","by","bz","vx","vy","vz","yaw","rx","rz","rv","total","dist"],x1={bx:1e5,by:1e4,bz:1e5,vx:6000,vy:6000,vz:6000,yaw:31416,rx:1e5,rz:1e5,rv:6000,total:9999999,dist:1e7};function iW(D){let $=new j4;$.vu(n7(D.seed,0,2147483647)),$.u8(Math.max(0,w1.indexOf(D.spot))),$.f64(D.startT),$.u8(D.stance==="goofy"?1:0);let Y=new TextEncoder().encode(O2(D.name));$.u8(Y.length),$.bytes(Y);let X=JX(D.summary);$.vu(X.total),$.vu(Math.round(X.distance*10)),$.u8(X.airs),$.vu(Math.round(X.bestAirTime*10)),$.vu(Math.round(X.topSpeed*3.6)),$.vu(X.trickPoints),$.vu(D.frames.length);let N=cW(D.frames);$.vu(N.length),$.bytes(N),$.u8(n7(D.every,1,255)),$.vu(D.checkpoints.length);let K={bx:0,by:0,bz:0,vx:0,vy:0,vz:0,yaw:0,rx:0,rz:0,rv:0,total:0,dist:0};for(let Q of D.checkpoints){$.u8(j1.indexOf(Q.phase)|v1.indexOf(Q.attach)<<4|(Q.onBoard?64:0)|(Q.airborne?128:0)),$.u8((Q.wrapped?1:0)|(Q.onBoard?0:2)),$.u8(n7(Q.airs,0,255));for(let H of h1){if(Q.onBoard&&(H==="rx"||H==="rz"||H==="rv"))continue;let Z=x1[H],W=n7(Q[H],H==="total"||H==="dist"?0:-Z,Z);$.vi(W-K[H]),K[H]=W}if(Q.onBoard)K.rx=K.bx,K.rz=K.bz,K.rv=K.vz}let M=$.done(),J=new j4;J.bytes(M);let L=b1(M);return J.u16(L&65535),J.u16(L>>>16),J.done()}function oW(D){if(D.length<12)throw Error("replay: too short");let $=D.subarray(0,D.length-4),Y=D.subarray(D.length-4);if((Y[0]|Y[1]<<8|Y[2]<<16|Y[3]<<24)>>>0!==b1($))throw Error("replay: checksum");let N=new QX($),K=n7(N.vu(),0,2147483647),M=w1[N.u8()];if(!M)throw Error("replay: spot");let J=N.f64();if(!Number.isFinite(J)||J<0||J>1e7)throw Error("replay: start time");let L=N.u8()===1?"goofy":"regular",Q=N.u8();if(Q>48)throw Error("replay: name");let H="";try{H=O2(new TextDecoder("utf-8",{fatal:!0}).decode(N.bytes(Q)))}catch{H=""}let Z=JX({total:N.vu(),distance:N.vu()/10,airs:N.u8(),bestAirTime:N.vu()/10,topSpeed:N.vu()/3.6,trickPoints:N.vu()}),W=N.vu();if(W>5400)throw Error("replay: too long");let B=nW(N.bytes(N.vu()),W),C=N.u8();if(C<1)throw Error("replay: checkpoint interval");let R=N.vu();if(R>Math.floor(W/C))throw Error("replay: too many checkpoints");let U=[],E={bx:0,by:0,bz:0,vx:0,vy:0,vz:0,yaw:0,rx:0,rz:0,rv:0,total:0,dist:0};for(let O=0;O<R;O++){let _=N.u8(),F=N.u8(),I=j1[_&15],q=v1[_>>4&3];if(!I||!q||I==="menu")throw Error("replay: checkpoint state");let G=(_&64)!==0,P=N.u8();for(let k of h1){if(G&&(k==="rx"||k==="rz"||k==="rv"))continue;let T=x1[k];E[k]=n7(E[k]+N.vi(),k==="total"||k==="dist"?0:-T,T)}if(G)E.rx=E.bx,E.rz=E.bz,E.rv=E.vz;U.push({phase:I,attach:q,onBoard:G,airborne:(_&128)!==0,wrapped:(F&1)!==0,airs:P,bx:E.bx,by:E.by,bz:E.bz,vx:E.vx,vy:E.vy,vz:E.vz,yaw:E.yaw,rx:E.rx,rz:E.rz,rv:E.rv,total:E.total,dist:E.dist})}if(N.left!==0)throw Error("replay: trailing bytes");return{seed:K,spot:M,startT:J,stance:L,name:H,summary:Z,frames:B,every:C,checkpoints:U}}async function g1(D,$,Y){let X=D.writable.getWriter();X.write($).catch(()=>{}),X.close().catch(()=>{});let N=D.readable.getReader(),K=[],M=0;for(;;){let{done:Q,value:H}=await N.read();if(Q)break;if(M+=H.length,M>Y)throw N.cancel().catch(()=>{}),Error("replay: inflates too large");K.push(H)}let J=new Uint8Array(M),L=0;for(let Q of K)J.set(Q,L),L+=Q.length;return J}var u1=()=>globalThis,F2="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";function sW(D){let $="";for(let Y=0;Y<D.length;Y+=3){let X=D[Y],N=D[Y+1],K=D[Y+2];if($+=F2[X>>2]+F2[(X&3)<<4|(N??0)>>4],N!==void 0)$+=F2[(N&15)<<2|(K??0)>>6];if(K!==void 0)$+=F2[K&63]}return $}function aW(D){if(!/^[A-Za-z0-9_-]+$/.test(D)||D.length%4===1)throw Error("replay: not base64url");let $=new Uint8Array(Math.floor(D.length*3/4)),Y=0;for(let X=0;X<D.length;X+=4){let N=F2.indexOf(D[X]),K=F2.indexOf(D[X+1]??"A"),M=F2.indexOf(D[X+2]??"A"),J=F2.indexOf(D[X+3]??"A");if($[Y++]=N<<2|K>>4,X+2<D.length)$[Y++]=(K&15)<<4|M>>2;if(X+3<D.length)$[Y++]=(M&3)<<6|J}return $}async function XX(D,$){let Y=iW(D),X=0,N=u1().CompressionStream;if($&&N)try{let M=await g1(new N("deflate-raw"),Y,1048576);if(M.length<Y.length)Y=M,X=1}catch{}let K=new Uint8Array(Y.length+2);return K[0]=3,K[1]=X,K.set(Y,2),sW(K)}async function WX(D,$={}){let Y=$.compress!==!1,X=await XX(D,Y);if(X.length<=6000)return X;let N={...D,every:D.every*2,checkpoints:D.checkpoints.filter((K,M)=>M%2===1)};if(N.every<=255){if(X=await XX(N,Y),X.length<=6000)return X}return XX({...D,frames:[],checkpoints:[]},Y)}async function m1(D){try{if(typeof D!=="string"||D.length<8||D.length>12000)return null;let $=aW(D),Y=$[0];if(Y!==3&&!xW.includes(Y))return null;let X=$[1];if(X&-2)return null;let N=$.subarray(2);if(X&1){let M=u1().DecompressionStream;if(!M)return null;N=await g1(new M("deflate-raw"),N,65536)}let K=oW(N);if(K&&Y!==3)return{...K,frames:[],checkpoints:[]};return K}catch{return null}}function ZX(D){let $=/(?:^|[#&])r=([A-Za-z0-9_-]+)/.exec(D);return $?$[1]:null}var rW=(D)=>Math.round(D).toLocaleString("en-US");function p1(D){let $=D.airs===1?"1 air":`${D.airs} airs`;return`I scored ${rW(D.total)} on Skimline \uD83C\uDFC4 (${Math.round(D.distance)} m, ${$}). Beat it:`}var z7=X3.input,I0=-1000;function tW(D){let{run:$,board:Y,rider:X}=D;switch($.phase){case"runup":return"run";case"throw":return X.onBoard?"ride":"mount";case"mount":case"skim":case"wave":case"air":if(Y.attach!=="ridden")return"ui";return Y.airborne?"air":"ride";default:return"ui"}}function eW(D={}){let $=D.aspect??z7.defaultAspect,Y=new Map,X=new Set,N=p2(),K=[],M="ui",J=0,L=0,Q=!1,H=-1e9,Z=0,W=null,B=!1,C="right",R=0,U=!1,E=0,O=!1,_=-1,F=-1e9,I=[],q=new Set,G="R",P=!1,k=0,T=0,V=!1,S=!1,A=(n)=>{if(n>L)L=n},z=(n)=>K.push(n),h=()=>{let n=0;for(let H6 of Y.values())if(H6.kind!=="virtual")n++;return n},v=(n)=>{for(let H6 of Y.values())if(H6.role===n)return H6;return null},u=(n)=>{for(let H6 of Y.values())if(H6!==n)return H6;return null};function t(n,H6,Z6){let Y6=n.hist,N6=Y6.length;if(N6<2)return{vx:0,vy:0};let J6=Y6[N6-1];if(Z6-J6.ms>z7.staleMs)return{vx:0,vy:0};let m=J6;for(let f=N6-2;f>=0;f--){let R6=Y6[f];if(J6.ms-R6.ms>H6)break;m=R6}let K6=(J6.ms-m.ms)/1000;if(K6<0.004)return{vx:0,vy:0};return{vx:(J6.x-m.x)/K6,vy:(J6.y-m.y)/K6}}function d(n,H6){let Z6=(H6.x-n.x)*$,Y6=H6.y-n.y;if(n.path+=Math.hypot(Z6,Y6),n.x=H6.x,n.y=H6.y,H6.pressure&&H6.pressure>0)n.force=H6.pressure;n.hist.push({x:H6.x,y:H6.y,ms:H6.ms});while(n.hist.length>2&&(H6.ms-n.hist[0].ms>z7.historyMs||n.hist.length>48))n.hist.shift()}function x(n,H6,Z6,Y6,N6){return{id:n,kind:H6,x:Z6,y:Y6,startX:Z6,startY:Y6,startMs:N6,startT:J,force:0.5,role:null,hist:[{x:Z6,y:Y6,ms:N6}],dir:0,strokeY:Y6,strokeMs:N6,extY:Y6,path:0}}function j(){Y.delete(I0)}function l(n){if(Y.has(I0)||Y.size>=2)return;let H6=n.role==="back"?"front":"back",Z6=I6(n.y+(H6==="back"?0.3:-0.3),0.05,0.95),Y6=x(I0,"virtual",n.x,Z6,L);Y6.role=H6,Y.set(I0,Y6),Q=!0}function c(n,H6){let Z6=u(n);if(!Z6){n.role=H6??"front",Q=!1;return}if(H6)n.role=H6,Z6.role=H6==="front"?"back":"front";else if(!Q){let Y6=n.y-Z6.y,N6=Math.abs(Y6)>z7.roleDy?Y6<0:n.x<Z6.x;n.role=N6?"front":"back",Z6.role=N6?"back":"front"}else n.role=Z6.role==="front"?"back":"front";Q=!0}let o=(n)=>({x:n.x,y:n.y});function a(n,H6,Z6,Y6){let N6=Z6-H,J6=0.6;if(N6>=z7.strideMinMs&&N6<=z7.strideMaxMs){if(Z>0)J6=I6(1-Math.abs(N6-Z)/Math.max(N6,Z),0,1);Z=N6}else J6=H<-1e8?0.6:0.3,Z=0;let m=Y6??n?.id??null,K6=m!==W;if(K6&&W!==null)B=!0;if(!K6&&B)J6*=0.7;else if(!B)J6*=0.9;W=m,H=Z6,C=Y6?Y6==="L"?"left":"right":C==="left"?"right":"left",z({type:"stride",t:J,foot:C,strength:I6(H6/z7.strideFull,0.3,1),rhythm:I6(J6,0,1)})}function U6(n,H6,Z6,Y6){if(U||Y6-R<z7.throwGuardMs)return;U=!0,E=Y6,z({type:"throwFlick",t:J,speed:n,angle:Math.atan2(H6*$,-Z6),vx:H6,vy:Z6})}function s(n){if(L-F<z7.popCooldownMs)return;F=L,I.length=0,z({type:"pop",t:J,strength:I6(n,0.25,1)})}function e(n,H6){let Z6=n.y;if(n.dir===0){if(Z6-n.strokeY>0.012)n.dir=1;else if(n.strokeY-Z6>0.012)n.dir=-1;n.extY=Z6;return}if(n.dir>0){if(Z6>=n.extY)n.extY=Z6;else if(n.extY-Z6>z7.reverse){let Y6=n.extY-n.strokeY;if(M==="run"&&Y6>=z7.strideMin)a(n,Y6,H6);n.dir=-1,n.strokeY=n.extY,n.strokeMs=H6,n.extY=Z6}}else if(Z6<=n.extY)n.extY=Z6;else if(Z6-n.extY>z7.reverse)n.dir=1,n.strokeY=n.extY,n.strokeMs=H6,n.extY=Z6}function p(n,H6,Z6){let Y6=t(n,z7.flickWindowMs,H6);Y.delete(n.id);let N6=u(n)??null,J6=Math.hypot((n.x-n.startX)*$,n.y-n.startY),m=H6-n.startMs;if(!Z6){if(M==="run"){if(n.dir>0&&n.extY-n.strokeY>=z7.strideMin)a(n,n.extY-n.strokeY,H6);else if(n.dir<0&&n.strokeY-n.y>=z7.flickMin){let K6=Math.max((H6-n.strokeMs)/1000,0.016),f=(n.strokeY-n.y)/K6,R6=Math.max(Math.hypot(Y6.vx*$,Y6.vy),0.5*f),T6=Math.hypot(Y6.vx,Y6.vy)>0.001;if(R6>=z7.flickMinSpeed)U6(R6,T6?Y6.vx:n.x-n.startX,T6?Y6.vy:n.y-n.startY,H6)}}if(M==="ride"&&n.kind!=="virtual"){let K6=-Y6.vy;if(K6>z7.popReleaseV){let f=N6&&N6.kind!=="virtual"?N6:null,R6=f?-t(f,z7.velWindowMs,H6).vy:0,T6=I.find((b6)=>H6-b6.ms<=z7.popPairMs);if(f?R6>z7.popReleaseV*0.8:T6!==void 0||N6!==null&&N6.kind==="virtual"||b(n))s((Math.max(K6,R6,T6?.v??0)-z7.popV)/(z7.popVFull-z7.popV)+0.25);else I.push({role:n.role,ms:H6,v:K6})}}if(J6<z7.tapTravel&&m<z7.tapMs)z({type:"tap",t:J,x:n.x,y:n.y})}if(M==="ride"&&n.role==="front"&&N6)z({type:"pumpRelease",t:J});if(M!=="ride")j();if(h()===0&&!Y.has(I0))Q=!1,z({type:"release",t:J});if(_>=0&&h()===0)_=-1}function b(n){return n.kind==="mouse"}function G6(n){let H6=v("front"),Z6=v("back");if(N.count=Y.size,N.front=H6?M6(H6,n):null,N.back=Z6?M6(Z6,n):null,H6&&Z6){N.center.x=(H6.x+Z6.x)/2,N.center.y=(H6.y+Z6.y)/2;let Y6=(H6.x-Z6.x)*$,N6=Z6.y-H6.y;N.spread=Math.hypot(Y6,N6),N.angle=Math.atan2(Y6,N6)}else if(H6||Z6){let Y6=H6??Z6;N.center.x=Y6.x,N.center.y=Y6.y}if(N.steer!==void 0)delete N.steer}function M6(n,H6){let Z6=t(n,z7.velWindowMs,H6);return{id:n.id,x:n.x,y:n.y,vx:Z6.vx,vy:Z6.vy,startX:n.startX,startY:n.startY,startT:n.startT,force:n.force}}function w6(n){let H6=q.has("ArrowLeft")||q.has("KeyA"),Z6=q.has("ArrowRight")||q.has("KeyD"),Y6=q.has("ArrowDown")||q.has("KeyS"),N6=q.has("ArrowUp")||q.has("KeyW"),J6=(Z6?1:0)-(H6?1:0);if(k+=I6(J6-k,-z7.keySteerRate*n,z7.keySteerRate*n),M!=="ride"&&M!=="air"){k=0,T=0,V=!1,S=!1;return}if(M==="ride"){if(V=!1,T=0,Y6!==S)S=Y6,z({type:Y6?"pumpPress":"pumpRelease",t:J})}else{let R6=(N6?-1:0)+(Y6?1:0);T+=I6(R6*0.1-T,-0.6*n,0.6*n),S=Y6}let m=M==="ride"?!0:V,K6=M==="ride"?S:V,f=(R6,T6,b6)=>({id:R6,x:T6,y:b6,vx:0,vy:0,startX:T6,startY:b6,startT:J,force:0.5});N.count=m?K6?2:1:0,N.front=m&&K6?f(-1,z7.keyFront.x,z7.keyFront.y+T):null,N.back=m?f(-2,z7.keyBack.x,z7.keyBack.y+T):null,N.center.x=0.5,N.center.y=(z7.keyFront.y+z7.keyBack.y)/2+T,N.spread=z7.keyBack.y-z7.keyFront.y,N.angle=0,N.steer=k}return{get mode(){return M},get activeCount(){return Y.size},setAspect(n){if(Number.isFinite(n)&&n>0.2&&n<6)$=n},down(n){A(n.ms);let H6=n.kind??"touch";if(H6==="touch"&&(n.size??0)>z7.palmPx){X.add(n.id);return}let Z6=Y.get(n.id);if(Z6)p(Z6,n.ms,!0);if(H6==="mouse"){for(let T6 of[...Y.values()])if(T6.kind==="mouse")p(T6,n.ms,!0)}else j();if(h()>=2){X.add(n.id);return}X.delete(n.id);let Y6=x(n.id,H6,n.x,n.y,n.ms);if(n.pressure&&n.pressure>0)Y6.force=n.pressure;let N6=u(Y6)??[...Y.values()][0]??null;Y.set(n.id,Y6);let J6=H6==="mouse"?n.shift?"back":"front":null;c(Y6,J6);let m=H6==="mouse"&&(M==="mount"||M==="ride"||M==="air"),K6=Y.size===2;if(m)l(Y6);let f=v("front"),R6=v("back");if(M==="mount")if(f&&R6){if(!O)O=!0,z({type:"mountPlace",t:J,front:o(f),back:o(R6)});_=-1}else _=n.ms;else if(M==="air"){if(f&&R6)z({type:"land",t:J,front:o(f),back:o(R6)})}else if(M==="ride"){if(f&&R6&&Y6.role==="front"){if(H6==="mouse"?K6||N6!==null:N6!==null&&n.ms-N6.startMs>=z7.pumpBackHeldMs)z({type:"pumpPress",t:J})}}},move(n){A(n.ms);let H6=Y.get(n.id);if(!H6)return;d(H6,n),e(H6,n.ms)},up(n){A(n.ms);let H6=Y.get(n.id);if(!H6){X.delete(n.id);return}if(n.x!==H6.x||n.y!==H6.y)d(H6,n),e(H6,n.ms);p(H6,n.ms,!1)},cancel(n,H6){A(H6);let Z6=Y.get(n);if(!Z6){X.delete(n);return}p(Z6,H6,!0)},cancelAll(n){A(n);for(let H6 of[...Y.values()])if(H6.kind!=="virtual")p(H6,n,!0);j(),X.clear(),q.clear(),Q=!1},key(n,H6,Z6){if(!(n==="ArrowLeft"||n==="ArrowRight"||n==="ArrowUp"||n==="ArrowDown"||n==="KeyA"||n==="KeyD"||n==="KeyW"||n==="KeyS"||n==="Space"||n==="Enter"||n==="KeyR"))return!1;if(A(Z6),!H6)return q.delete(n),!0;if(q.has(n))return!0;q.add(n),P=!0;let N6=n==="ArrowDown"||n==="KeyS",J6=n==="ArrowUp"||n==="KeyW";switch(M){case"run":if(N6)a(null,z7.strideFull,Z6,G=G==="L"?"R":"L");else if(J6)U6(z7.keyThrowSpeed,0,-z7.keyThrowSpeed,Z6);break;case"mount":if(n==="Space"&&!O)O=!0,z({type:"mountPlace",t:J,front:{...z7.keyFront},back:{...z7.keyBack}});break;case"ride":if(J6||n==="Space")s(0.85);break;case"air":if((n==="Space"||N6)&&!V)V=!0,z({type:"land",t:J,front:{...z7.keyFront},back:{...z7.keyBack}});break;case"ui":if(n==="Enter"||n==="KeyR"||n==="Space")z({type:"tap",t:J,x:0.5,y:0.5});break}return!0},poll(n,H6){let Z6=I6(n-J,0,0.25);J=n,L+=Z6*1000*0.999;let Y6=tW(H6);if(Y6!==M){if(Y6==="run"){H=-1e9,Z=0,W=null,B=!1,U=!1,R=L;for(let J6 of Y.values())J6.dir=0,J6.strokeY=J6.extY=J6.y,J6.strokeMs=L}if(Y6==="mount")O=!1,_=-1;if(Y6==="run"||Y6==="ui"||Y6==="mount")j();if(Y6==="air")V=!1;M=Y6}if(M==="run"&&U&&L-E>700)U=!1;if(M==="mount"&&!O&&_>=0&&L-_>=z7.mountSoloMs){let J6=[...Y.values()].find((m)=>m.kind!=="virtual");if(J6)O=!0,z({type:"mountPlace",t:n,front:o(J6),back:o(J6)});_=-1}if(M==="ride"&&Y.size===2&&L-F>=z7.popCooldownMs){let J6=1/0,m=1/0,K6=0;for(let f of Y.values()){if(f.kind==="virtual")continue;K6++;let R6=t(f,z7.velWindowMs,L);J6=Math.min(J6,-R6.vy);let T6=f.y;for(let b6 of f.hist)if(L-b6.ms<=220&&b6.y>T6)T6=b6.y;m=Math.min(m,T6-f.y)}if(K6>0&&J6>z7.popV&&m>=z7.popTravel)s((J6-z7.popV)/(z7.popVFull-z7.popV)+0.25)}for(let J6=I.length-1;J6>=0;J6--)if(L-I[J6].ms>z7.popPairMs)I.splice(J6,1);if(G6(L),P&&h()===0&&!Y.has(I0))w6(Z6);let N6=K;K=[];for(let J6 of N6)J6.t=n;return{pair:N,events:N6}}}}var l1=(D)=>{let $=eW(),Y=D.getBoundingClientRect(),X=()=>{Y=D.getBoundingClientRect(),$.setAspect(Y.width/Math.max(Y.height,1))};X(),D.style.touchAction="none";let N=(R)=>({id:R.pointerId,x:I6((R.clientX-Y.left)/Math.max(Y.width,1),0,1),y:I6((R.clientY-Y.top)/Math.max(Y.height,1),0,1),ms:R.timeStamp,kind:R.pointerType==="mouse"?"mouse":R.pointerType==="pen"?"pen":"touch",size:Math.max(R.width||0,R.height||0),shift:R.shiftKey,pressure:R.pointerType==="mouse"?0:R.pressure});function K(R){if(R.pointerType==="mouse"&&R.button!==0)return;R.preventDefault(),X();try{D.setPointerCapture(R.pointerId)}catch{}$.down(N(R))}function M(R){if(R.pointerType==="mouse"&&R.buttons===0)return;R.preventDefault();let U=typeof R.getCoalescedEvents==="function"?R.getCoalescedEvents():[];if(U.length>1)for(let E of U)$.move(N(E));else $.move(N(R))}function J(R){R.preventDefault(),$.up(N(R))}function L(R){$.cancel(R.pointerId,R.timeStamp)}function Q(){$.cancelAll(performance.now())}function H(){if(document.hidden)Q()}let Z=(R)=>R instanceof HTMLElement&&(R.isContentEditable||/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(R.tagName));function W(R){if(R.metaKey||R.ctrlKey||R.altKey||Z(R.target))return;if($.key(R.code,!0,R.timeStamp))R.preventDefault()}function B(R){$.key(R.code,!1,R.timeStamp)}let C={passive:!1};return D.addEventListener("pointerdown",K,C),D.addEventListener("pointermove",M,C),D.addEventListener("pointerup",J,C),D.addEventListener("pointercancel",L,C),D.addEventListener("lostpointercapture",L,C),window.addEventListener("resize",X),window.addEventListener("blur",Q),document.addEventListener("visibilitychange",H),window.addEventListener("keydown",W,C),window.addEventListener("keyup",B,C),{kind:"touch",poll:(R,U)=>$.poll(R,U),dispose(){D.removeEventListener("pointerdown",K,C),D.removeEventListener("pointermove",M,C),D.removeEventListener("pointerup",J,C),D.removeEventListener("pointercancel",L,C),D.removeEventListener("lostpointercapture",L,C),window.removeEventListener("resize",X),window.removeEventListener("blur",Q),document.removeEventListener("visibilitychange",H),window.removeEventListener("keydown",W,C),window.removeEventListener("keyup",B,C)}}};function c1(D,$){try{let Y=globalThis.localStorage?.getItem(D);if(Y)return{...$,...JSON.parse(Y)}}catch{}return{...$}}function d1(D,$){try{globalThis.localStorage?.setItem(D,JSON.stringify($))}catch{}}var v4=c1("skimline.settings.v1",{music:!0,sfx:!0,controls:!1}),FD=c1("skimline.skills.v1",{swipe:0,flick:0,place:0,pump:0,land:0,steer:0,jump:0}),GX=new Set,m3={get(){return v4},set(D){Object.assign(v4,D),d1("skimline.settings.v1",v4);for(let $ of GX)$(v4)},subscribe(D){return GX.add(D),()=>GX.delete(D)},skill(D){return FD[D]??0},learnt(D){return(FD[D]??0)>=3},practised(D){FD[D]=Math.min(99,(FD[D]??0)+1),d1("skimline.skills.v1",FD)}};var n1=0.9,i1=1,o1=0.28,DZ=84,f4=(D)=>440*2**((D-69)/12);function $Z(D){let $=Math.floor(D.sampleRate*3),Y=G3(6033681),X=()=>D.createBuffer(1,$,D.sampleRate),N=X(),K=X(),M=X(),J=N.getChannelData(0),L=K.getChannelData(0),Q=M.getChannelData(0),H=0,Z=0,W=0,B=0,C=0,R=0,U=0,E=0;for(let _=0;_<$;_++){let F=Y()*2-1;J[_]=F*0.9,H=0.99886*H+F*0.0555179,Z=0.99332*Z+F*0.0750759,W=0.969*W+F*0.153852,B=0.8665*B+F*0.3104856,C=0.55*C+F*0.5329522,R=-0.7616*R-F*0.016898,L[_]=(H+Z+W+B+C+R+U+F*0.5362)*0.11,U=F*0.115926,E=(E+0.02*F)/1.02,Q[_]=E*3.5}let O=Math.floor(D.sampleRate*0.05);for(let _ of[J,L,Q])for(let F=0;F<O;F++){let I=F/O;_[F]=_[F]*I+_[$-O+F]*(1-I)}return{white:N,pink:K,brown:M}}function YZ(D,$,Y){let X=Math.floor(D.sampleRate*$),N=D.createBuffer(2,X,D.sampleRate),K=G3(518119);for(let M=0;M<2;M++){let J=N.getChannelData(M);for(let L=0;L<X;L++){let Q=L/X,H=1+0.35*Math.sin(L*0.0105+M)*Math.exp(-Q*9);J[L]=(K()*2-1)*(1-Q)**Y*H*0.6}}return N}function XZ(D,$){let{white:Y,pink:X,brown:N}=$Z(D),K=G3(658704),M=D.createGain();M.gain.value=n1;let J=D.createDynamicsCompressor();J.threshold.value=-8,J.knee.value=4,J.ratio.value=20,J.attack.value=0.002,J.release.value=0.2;let L=D.createGain();L.gain.value=0.92,M.connect(J).connect(L).connect($);let Q=D.createGain();Q.gain.value=i1,Q.connect(M);let H=D.createGain();H.gain.value=o1;let Z=D.createBiquadFilter();Z.type="lowpass",Z.frequency.value=3800,Z.Q.value=0.4,H.connect(Z).connect(M);let W=D.createConvolver();W.buffer=YZ(D,2.2,3.2);let B=D.createGain();B.gain.value=0.5,W.connect(B);let C=D.createGain();C.gain.value=0.35,C.connect(W),B.connect(H);let R=D.createGain();R.gain.value=1;let U=D.createConvolver();U.buffer=W.buffer;let E=D.createGain();E.gain.value=0.35,R.connect(U).connect(E).connect(Q);let O=(Z6,Y6)=>{if(!Z6)return Y6;let N6=D.createStereoPanner();return N6.pan.value=I6(Z6,-1,1),N6.connect(Y6),N6};function _(Z6,Y6){let N6=D.createBufferSource();N6.buffer=Y6.buf??Y,N6.playbackRate.value=Y6.rate??1;let J6=D.createBiquadFilter();J6.type=Y6.type??"bandpass",J6.Q.value=Y6.q??0.9;let m=Y6.attack??0.004,K6=Z6+m+Y6.decay;if(J6.frequency.setValueAtTime(Y6.f0,Z6),Y6.f1!==void 0)J6.frequency.exponentialRampToValueAtTime(Math.max(20,Y6.f1),K6);let f=D.createGain();f.gain.setValueAtTime(0.0001,Z6),f.gain.linearRampToValueAtTime(Y6.gain,Z6+m),f.gain.exponentialRampToValueAtTime(0.0001,K6),N6.connect(J6).connect(f).connect(O(Y6.pan??0,Y6.dest??Q));let R6=K()*(N6.buffer.duration-0.1-Math.min(2.5,Y6.decay+m));N6.start(Z6,Math.max(0,R6)),N6.stop(K6+0.05)}function F(Z6,Y6){let N6=D.createOscillator();N6.type=Y6.type??"sine",N6.frequency.setValueAtTime(Y6.f0,Z6);let J6=Y6.attack??0.003,m=Z6+J6+Y6.decay;if(Y6.f1!==void 0)N6.frequency.exponentialRampToValueAtTime(Math.max(10,Y6.f1),m);if(Y6.detune)N6.detune.value=Y6.detune;let K6=D.createGain();K6.gain.setValueAtTime(0.0001,Z6),K6.gain.linearRampToValueAtTime(Y6.gain,Z6+J6),K6.gain.exponentialRampToValueAtTime(0.0001,m);let f=K6;if(Y6.lp){let R6=D.createBiquadFilter();R6.type="lowpass",R6.frequency.value=Y6.lp,K6.connect(R6),f=R6}N6.connect(K6),f.connect(O(Y6.pan??0,Y6.dest??Q)),N6.start(Z6),N6.stop(m+0.05)}let I=(Z6,Y6)=>{let N6=D.createBufferSource();return N6.buffer=Z6,N6.loop=!0,N6.start(0,Y6),N6},q=(Z6,Y6,N6=0.7)=>{let J6=D.createBiquadFilter();return J6.type=Z6,J6.frequency.value=Y6,J6.Q.value=N6,J6},G=(Z6=0)=>{let Y6=D.createGain();return Y6.gain.value=Z6,Y6},P=q("lowpass",320,0.5),k=G();I(N,0.3).connect(P).connect(k).connect(Q);let T=[],V=[];for(let Z6 of[-1,1]){let Y6=q("bandpass",900,0.55),N6=G();I(X,Z6<0?0.2:1.7).connect(Y6).connect(N6).connect(O(Z6*0.55,Q)),T.push(Y6),V.push(N6)}let S=q("highpass",1500,0.6),A=q("bandpass",3200,0.8),z=G();I(Y,0.9).connect(S).connect(A).connect(z).connect(Q);let h=q("bandpass",1500,2.2),v=G();I(Y,2.1).connect(h).connect(v).connect(Q);let u=0.12;function t(Z6,Y6){let N6=0.5+0.3*Math.sin(Y6*2*Math.PI/7.3)+0.2*Math.sin(Y6*2*Math.PI/11.9+1.3),J6=I6(Z6.surf,0,1);k.gain.setTargetAtTime(0.32*(0.45+0.55*J6)*(0.75+0.25*N6),Y6,0.4);for(let m=0;m<2;m++){let K6=m===0?N6:0.5+0.3*Math.sin(Y6*2*Math.PI/8.1+2)+0.2*Math.sin(Y6*2*Math.PI/13.7);V[m].gain.setTargetAtTime(0.16*(0.3+0.7*J6)*(0.35+0.65*K6),Y6,0.35),T[m].frequency.setTargetAtTime(600+900*Z6.near+500*K6,Y6,0.5)}z.gain.setTargetAtTime(0.22*I6(Z6.hiss,0,1),Y6,u),A.frequency.setTargetAtTime(2200+2600*I6(Z6.hissTone,0,1),Y6,u),v.gain.setTargetAtTime(0.3*I6(Z6.carve,0,1),Y6,0.06),h.frequency.setTargetAtTime(1200+3000*I6(Z6.edge,0,1),Y6,0.06)}function d(Z6,Y6,N6={}){let J6=N6.volume??1,m=N6.pan??0,K6=N6.rate??1,f=I6(N6.size??0.6,0,1),R6=0.94+K()*0.12;switch(Z6){case"footstep":_(Y6,{type:"lowpass",f0:900*R6,f1:280,q:0.6,decay:0.08,gain:0.32*J6,pan:m}),F(Y6,{f0:105*R6*K6,f1:55,decay:0.07,gain:0.22*J6,pan:m});break;case"stepWet":_(Y6,{f0:1300*R6,f1:700,q:1.1,decay:0.07,gain:0.34*J6,pan:m}),_(Y6+0.01,{type:"highpass",f0:3200*R6,q:0.5,attack:0.01,decay:0.16,gain:0.12*J6,pan:m}),F(Y6,{f0:140*R6,f1:70,decay:0.05,gain:0.18*J6,pan:m});break;case"throw":_(Y6,{f0:500,f1:2200,q:1.3,attack:0.07,decay:0.18,gain:0.28*J6,pan:m});break;case"boardSlap":_(Y6,{f0:1700*R6,q:0.8,attack:0.002,decay:0.09,gain:0.75*J6,pan:m}),F(Y6,{type:"triangle",f0:230*R6,f1:85,decay:0.08,gain:0.38*J6,pan:m}),_(Y6+0.02,{type:"highpass",f0:2400,attack:0.02,decay:0.5,gain:0.2*J6,pan:m});break;case"shhhk":_(Y6,{f0:3400*R6,f1:1700,q:0.9,attack:0.03,decay:0.38,gain:0.34*J6,pan:m});break;case"spray":_(Y6,{type:"highpass",f0:3800*R6,q:0.4,attack:0.03,decay:0.25+0.3*f,gain:0.16*J6*(0.4+f),pan:m});break;case"splash":_(Y6,{type:"lowpass",f0:5200,f1:1100,q:0.6,attack:0.006,decay:0.3+0.45*f,gain:0.42*J6*(0.4+0.6*f),pan:m}),_(Y6+0.03,{type:"highpass",f0:2800,attack:0.02,decay:0.4+0.4*f,gain:0.15*J6*f,pan:m});break;case"pop":F(Y6,{f0:130,f1:300,attack:0.01,decay:0.13,gain:0.32*J6,pan:m}),_(Y6,{f0:1100,f1:3800,q:0.9,attack:0.02,decay:0.28,gain:0.3*J6,pan:m});break;case"mount":F(Y6,{f0:110*R6,f1:50,decay:0.16,gain:0.55*J6,pan:m}),_(Y6,{type:"lowpass",f0:900,f1:300,decay:0.1,gain:0.35*J6,pan:m}),_(Y6+0.015,{type:"highpass",f0:2600,attack:0.01,decay:0.3,gain:0.14*J6,pan:m});break;case"land":F(Y6,{f0:95,f1:42,decay:0.18+0.1*f,gain:(0.35+0.3*f)*J6,pan:m}),_(Y6,{type:"lowpass",f0:3600,f1:600,q:0.6,attack:0.004,decay:0.45+0.3*f,gain:(0.35+0.3*f)*J6,pan:m}),_(Y6+0.04,{type:"highpass",f0:3000,attack:0.02,decay:0.6,gain:0.18*J6,pan:m});break;case"pumpWhump":F(Y6,{f0:75,f1:55,attack:0.02,decay:0.12,gain:0.18*J6,pan:m});break;case"wipeout":_(Y6,{type:"lowpass",f0:4200,f1:260,q:0.5,attack:0.015,decay:1.4,gain:0.7*J6,pan:m}),F(Y6,{f0:70,f1:32,decay:0.55,gain:0.5*J6,pan:m});for(let T6=0;T6<5;T6++){let b6=Y6+0.35+T6*0.09+K()*0.05,$6=380+K()*420;F(b6,{f0:$6,f1:$6*1.8,decay:0.05,gain:0.05*J6,pan:m,lp:1800})}break;case"waveCrash":{let T6=1.4+1.8*f;_(Y6,{type:"lowpass",f0:2600+1600*f,f1:650,q:0.5,attack:0.18,decay:T6,gain:0.5*J6*(0.4+0.6*f),pan:m}),_(Y6+0.05,{buf:N,type:"lowpass",f0:240,q:0.6,attack:0.3,decay:T6*1.1,gain:0.6*J6*f,pan:m*0.5}),_(Y6+0.12,{type:"highpass",f0:3500,attack:0.1,decay:T6*0.7,gain:0.1*J6*f,pan:-m*0.4});break}case"uiTap":F(Y6,{f0:1250,decay:0.035,gain:0.12*J6}),F(Y6+0.012,{f0:1870,decay:0.03,gain:0.06*J6});break;case"callout":_(Y6,{f0:900,f1:4200,q:1.2,attack:0.05,decay:0.12,gain:0.12*J6}),F(Y6+0.04,{type:"triangle",f0:1568,decay:0.08,gain:0.07*J6});break;case"perfect":{[64,68,71,75,78,83].forEach((b6,$6)=>{let _6=Y6+$6*0.028;for(let[B6,h6,a6]of[["triangle",-6,0.075],["sine",7,0.06]])F(_6,{type:B6,f0:f4(b6),detune:h6,attack:0.006,decay:0.95-$6*0.06,gain:a6*J6,lp:5200}),F(_6,{type:B6,f0:f4(b6),detune:h6,attack:0.006,decay:0.9,gain:a6*0.8*J6,dest:R})});break}}}let x=[{root:40,tones:[52,56,59,63]},{root:37,tones:[49,52,56,59]},{root:33,tones:[45,49,52,56]},{root:35,tones:[47,51,54,57]}],j=[64,66,68,71,73,76,78,80],l=[[0,1,2,3,2,1,2,3],[0,2,1,3,0,2,3,2],[0,-1,2,-1,3,2,-1,1],[0,1,2,1,3,1,2,1]],c=G3(20863),o=60/DZ/2,a=0,U6=0,s=l[0],e=!1,p=H;function b(Z6,Y6,N6,J6=2600){let m=f4(Y6),K6=D.createBiquadFilter();K6.type="lowpass",K6.Q.value=2.2,K6.frequency.setValueAtTime(J6,Z6),K6.frequency.exponentialRampToValueAtTime(420,Z6+0.35);let f=D.createGain();f.gain.setValueAtTime(0.0001,Z6),f.gain.linearRampToValueAtTime(N6,Z6+0.004),f.gain.exponentialRampToValueAtTime(0.0001,Z6+0.9),K6.connect(f),f.connect(p),f.connect(C);for(let[R6,T6,b6]of[["sawtooth",-5+c()*4,0.6],["square",4+c()*4,0.35]]){let $6=D.createOscillator();$6.type=R6,$6.frequency.value=m,$6.detune.value=T6;let _6=D.createGain();_6.gain.value=b6,$6.connect(_6).connect(K6),$6.start(Z6),$6.stop(Z6+0.95)}}function G6(Z6,Y6,N6){F(Z6,{type:"triangle",f0:f4(Y6),attack:0.01,decay:N6,gain:0.42,dest:p,lp:600})}function M6(Z6,Y6){b(Z6,Y6,0.22,3600),b(Z6+o*0.5,Y6,0.12,3000)}function w6(Z6,Y6=0.5){F(Z6,{f0:120,f1:42,attack:0.002,decay:0.22,gain:Y6,dest:p})}function d6(Z6){_(Z6,{f0:1900,q:3,decay:0.05,gain:0.22,dest:p}),F(Z6,{type:"triangle",f0:820,decay:0.03,gain:0.08,dest:p})}function n(Z6,Y6){_(Z6,{type:"highpass",f0:6500,q:0.6,attack:0.012,decay:0.05,gain:Y6?0.1:0.06,dest:p})}function H6(Z6){let Y6=Math.floor(a/8)%x.length,N6=a%8,J6=x[Y6],m=N6%2===1?Z6+o*0.16:Z6;if(N6===0){if(c()<0.35)s=l[Math.floor(c()*l.length)];if(Y6%2===0)e=c()<0.55}let K6=s[N6];if(K6>=0)b(m,J6.tones[K6]+12,N6===0?0.2:0.13);if(N6===0)G6(Z6,J6.root,o*3);if(N6===3)G6(m,J6.root+12,o*0.9);if(N6===4)G6(Z6,J6.root+7,o*2.5);if(N6===0||N6===5)w6(m,N6===0?0.5:0.35);if(N6===2||N6===6)d6(Z6);if(n(m,N6%2===0),e&&(N6===1||N6===4||N6===6)&&c()<0.6)M6(m,j[Math.floor(c()*j.length)]);a++}return{ctx:D,sfxBus:Q,musicBus:H,master:M,cue:d,beds:t,scheduleMusic(Z6,Y6){if(Y6!==void 0&&U6<Y6)U6=Y6+0.05;let N6=0;while(U6<Z6&&N6++<64)H6(U6),U6+=o},resetMusicClock(Z6){U6=Z6,a=0}}}var NZ={perfect:0.35,good:0.5,sketchy:0.8,bad:1};function s1(){let D=null,$=null,Y=!1,X=m3.get().music,N=m3.get().sfx,K=!1,M=null,J=45,L=0.3,Q=0,H=0,Z=!1,W=()=>!!D&&D.state==="running";function B(){if(!$||!D)return;let F=D.currentTime;$.master.gain.setTargetAtTime(Y?0:n1,F,0.05),$.sfxBus.gain.setTargetAtTime(N?i1:0,F,0.05),$.musicBus.gain.setTargetAtTime(X?o1:0,F,0.3)}m3.subscribe((F)=>{if(X=F.music,N=F.sfx,X&&D)$?.resetMusicClock(D.currentTime+0.1);B()});function C(){if(D)return D;let F=window.AudioContext??window.webkitAudioContext;if(!F)return null;try{let I=navigator;if(I.audioSession)I.audioSession.type="ambient"}catch{}return D=new F({latencyHint:"interactive"}),$=XZ(D,D.destination),B(),D}let R=(F)=>{if(F.target instanceof Element&&F.target.closest("#hud button"))_.play("uiTap")};document.addEventListener("click",R,!0);let U=()=>{if(!D)return;if(document.hidden)D.suspend().catch(()=>{});else if(!K)D.resume().catch(()=>{})};document.addEventListener("visibilitychange",U),window.addEventListener("pagehide",U);let E=()=>{if(D&&D.state!=="running"&&!K&&!document.hidden)_.unlock()};window.addEventListener("pointerup",E,!0),window.addEventListener("touchend",E,!0);function O(F,I,q){let G=$,P=I.rider.pos.x,k=(T)=>I6(-(T-P)/25,-0.8,0.8);switch(F.type){case"footstep":{let T=F.pos.z>-1.5;G.cue(T?"stepWet":"footstep",q,{volume:0.8,pan:F.foot==="left"?-0.12:0.12});break}case"judgement":if(F.what==="throw")G.cue("throw",q,{volume:0.9}),G.cue("boardSlap",q+0.14,{volume:F.grade==="perfect"?1:0.8});else if(F.what==="mount")G.cue("mount",q,{volume:F.grade==="bad"||F.grade==="sketchy"?1:0.85});if(F.grade==="perfect")G.cue("perfect",q+0.06,{volume:0.9});break;case"score":if(F.kind!=="distance"&&F.label)G.cue("callout",q+0.02,{volume:0.8});break;case"splash":if(F.kind==="rail")G.cue("spray",q,{size:F.intensity,pan:k(F.pos.x)});else if(F.kind==="lip")G.cue("spray",q,{size:1,volume:1.2,pan:k(F.pos.x)});else if(F.kind==="board")G.cue("shhhk",q,{volume:0.4+0.6*F.intensity});break;case"launch":G.cue("pop",q);break;case"land":G.cue("land",q,{size:NZ[F.grade]});break;case"wipeout":G.cue("wipeout",q);break;case"pump":if(F.down)G.cue("pumpWhump",q);break;case"waveBreak":{J=F.pos.z;let T=I6(F.size/2,0.15,1);L=Math.min(1,L+0.25*T);let V=Math.hypot(F.pos.x-I.rider.pos.x,F.pos.z-I.rider.pos.z),S=I6(1.15-V/70,0.15,1);G.cue("waveCrash",q,{size:T,volume:S,pan:k(F.pos.x)});break}default:break}}let _={unlock(){let F=C();if(!F)return Promise.resolve();if(F.state==="running")return Promise.resolve();return M??=(async()=>{try{let I=F.createBuffer(1,1,F.sampleRate),q=F.createBufferSource();q.buffer=I,q.connect(F.destination),q.start(0),await F.resume()}catch{}finally{M=null}})(),M},update(F,I){if(!D||!$||!W())return;let q=D.currentTime;if(!Z)Z=!0,$.resetMusicClock(q+0.15);for(let j of I.events)O(j,F,q);let G=Math.max(0,Math.min(0.1,q-H));H=q,L=Math.max(0.25,L-G*0.03);let P=F.board,k=F.rider.pos.z,T=I6(1-Math.abs(J-k)/70,0,1),V=P.attach==="ridden"&&!P.airborne,S=P.attach==="free"&&P.speed>0.5,A=P.depth>0.005,z=I6(P.speed/12,0,1),h=V||S?z*(A?1:0.45)*(S?0.7:1):0,v=Math.abs(P.edge),u=Math.abs(P.edge-Q)/Math.max(G,0.008333333333333333);Q=P.edge;let t=V?I6(v*z*1.2+u*0.08,0,1):0,d=F.run.phase,x=I6(L*(0.55+0.45*T)+(d==="summary"?-0.1:0),0,1);if($.beds({surf:x,near:T,hiss:h,hissTone:z,carve:t,edge:v},q),X)$.scheduleMusic(q+0.3,q)},play(F,I){if(!$||!D||!W())return;$.cue(F,D.currentTime,{volume:I?.volume,pan:I?.pan,rate:I?.rate})},setMuted(F){Y=F,B()},setMusic(F){m3.set({music:F})},suspend(){K=!0,D?.suspend().catch(()=>{})},resume(){if(K=!1,D&&!document.hidden)D.resume().then(()=>$?.resetMusicClock(D.currentTime+0.1)).catch(()=>{})},dispose(){document.removeEventListener("click",R,!0),document.removeEventListener("visibilitychange",U),window.removeEventListener("pagehide",U),window.removeEventListener("pointerup",E,!0),window.removeEventListener("touchend",E,!0),D?.close().catch(()=>{}),D=null,$=null}};return _}var OD=(D)=>void D?.catch(()=>{});function KZ(){let D=globalThis.Capacitor,$=D?.Plugins?.Haptics;if(!$||!D?.isNativePlatform?.())return null;let Y={light:"LIGHT",medium:"MEDIUM",heavy:"HEAVY"},X={success:"SUCCESS",warning:"WARNING",error:"ERROR"};return{name:"capacitor",impact:(N)=>OD($.impact({style:Y[N]})),notify:(N)=>OD($.notification({type:X[N]})),selection:()=>{OD($.selectionStart()),OD($.selectionChanged()),OD($.selectionEnd())}}}function MZ(){let D=typeof navigator<"u"?navigator:null;if(!D||typeof D.vibrate!=="function")return null;let $=(Y)=>{try{D.vibrate(Y)}catch{}};return{name:"vibrate",impact:(Y)=>$(Y==="light"?8:Y==="medium"?16:32),notify:(Y)=>$(Y==="success"?[10,40,18]:Y==="warning"?[20,60,20]:[40,50,40]),selection:()=>$(4)}}var JZ={name:"none",impact(){},notify(){},selection(){}};function LZ(){return KZ()??MZ()??JZ}var QZ=45;function a1(){let D=null,$=-1e9,Y=1,X=()=>D&&D.name!=="none"?D:D=LZ(),N=(M=!1)=>{let J=typeof performance<"u"?performance.now():0;if(!M&&J-$<QZ)return!1;return $=J,!0},K={impact(M){if(N(M==="heavy"))X().impact(M)},notify(M){if(N(!0))X().notify(M)},selection(){if(N())X().selection()},update(M,J){if(J.frozen||J.paused){Y=M.score.multiplier;return}for(let L of J.events)switch(L.type){case"judgement":if(L.grade==="perfect")K.notify("success");else if(L.what==="mount")K.impact(L.grade==="good"?"medium":"heavy");else if(L.what==="throw")K.impact("light");break;case"launch":K.impact("light");break;case"land":K.impact(L.grade==="perfect"||L.grade==="good"?"medium":"heavy");break;case"wipeout":K.notify("error");break;case"pump":if(L.down)K.selection();break;case"reset":Y=M.score.multiplier;break;default:break}if(M.score.multiplier>Y)K.impact("light");Y=M.score.multiplier}};return K}var L3=(D)=>D<0?0:D>1?1:D,y4=(D)=>1-(1-L3(D))**3,b4=(D)=>{let $=L3(D);return $<0.5?4*$*$*$:1-(-2*$+2)**3/2},EX=(D,$=1.9)=>{let Y=L3(D)-1;return 1+($+1)*Y*Y*Y+$*Y*Y};var r3={x:50,y:48},T3={x:50,y:104},WZ=`<svg viewBox="0 0 100 150" aria-hidden="true">
  <g class="c-board">
    <path class="c-deck" d="M50 12C76 12 86 42 86 76C86 114 74 138 50 138C26 138 14 114 14 76C14 42 24 12 50 12Z"
      fill="rgba(10,34,58,0.42)" stroke="#fff" stroke-width="2.6"/>
    <path d="M50 22V128" stroke="rgba(255,255,255,0.22)" stroke-width="1.6" stroke-dasharray="3 4"/>
    <circle cx="${r3.x}" cy="${r3.y}" r="10" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.55)" stroke-width="1.6" stroke-dasharray="3 2.5"/>
    <circle cx="${T3.x}" cy="${T3.y}" r="10" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.55)" stroke-width="1.6" stroke-dasharray="3 2.5"/>
    <text x="64" y="${r3.y+3}" font-size="9" font-weight="800" font-style="italic" fill="#9fdcff">F</text>
    <text x="64" y="${T3.y+3}" font-size="9" font-weight="800" font-style="italic" fill="#fff" opacity="0.8">B</text>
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
</svg>`;function HX(D,$){let Y=document.createElement("div");Y.className=`hud-coach ${$}`,Y.innerHTML=WZ;let X=document.createElement("div");X.className="c-cap ink-sm",Y.appendChild(X),D.appendChild(Y);let N=(q)=>Y.querySelector(q),K=N(".c-board"),M=N(".c-ghostF"),J=N(".c-ghostB"),L=N(".c-liveF"),Q=N(".c-liveB"),H=N(".c-liveDrag"),Z=N(".c-streak"),W=N(".c-flash"),B=new Map,C=(q,G,P)=>{let k=B.get(q);if(!k)B.set(q,k=new Map);if(k.get(G)===P)return;k.set(G,P),q.setAttribute(G,P)},R=(q)=>q.toFixed(2),U="",E="",O=(q,G,P,k,T)=>{C(q,"transform",`translate(${R(G)} ${R(P)}) scale(${R(k)})`),C(q,"opacity",R(T))},_=(q,G,P,k=1,T=1)=>{C(K,"transform",`translate(${R(G)} ${R(P)}) rotate(${R(q)} 50 75) translate(50 ${T3.y+30}) scale(${R(k)} ${R(k*T)}) translate(-50 ${-(T3.y+30)})`)},F=(q,G,P,k)=>{let T=G*Math.PI/180,V=q.x-50,S=q.y-75;return{x:50+V*Math.cos(T)-S*Math.sin(T)+P,y:75+V*Math.sin(T)+S*Math.cos(T)+k}};function I(q,G,P,k,T,V){let S=R(P);if(S!==E)Y.style.setProperty("opacity",S),Y.style.setProperty("visibility",P>0.01?"visible":"hidden"),E=S;if(V!==U)X.textContent=V,U=V;if(P<=0.01)return;let A=!!k&&k.count>=2,z=!!k&&k.count>0,h=z?0.3:1,v=0,u=0,t=0,d=1,x=1,j={x:r3.x,y:r3.y,s:1,op:0},l={x:T3.x,y:T3.y,s:1,op:0},c=null;switch(q){case"swipe":{let e=Math.floor(G/0.85),p=G%0.85/0.85,b=e%2===0?38:62,G6=b4(L3((p-0.12)/0.6)),M6=L3(p/0.12)*(1-L3((p-0.8)/0.2)),w6=30+90*G6;j={x:b,y:w6,s:1,op:M6},c={x:b,y0:30,y1:w6,op:M6*0.8},d=0.94;break}case"flick":{let e=G%1.4/1.4,p=y4(L3((e-0.35)/0.15)),b=L3(e/0.1)*(1-L3((e-0.62)/0.12)),G6=122-100*p;j={x:50,y:G6,s:p<0.01?0.88:1,op:b},c={x:50,y0:122,y1:G6,op:b*0.8},t=-26*y4(L3((e-0.42)/0.3)),d=1-0.18*L3((e-0.42)/0.3);break}case"place":case"land":case"title":{let s=q==="title"?2.6:1.9,e=G%s,p=EX(e/0.3,1.6),b=EX((e-0.18)/0.3,1.6),G6=1-L3((e-(s-0.3))/0.3);l={x:T3.x,y:T3.y,s:1.9-0.9*p,op:L3(e/0.1)*G6},j={x:r3.x,y:r3.y,s:1.9-0.9*b,op:L3((e-0.18)/0.1)*G6};let M6=L3((e-0.4)/0.25);if(d=1+0.05*Math.sin(M6*Math.PI),q==="title"){let w6=L3((e-0.75)/1.4);v=16*Math.sin(w6*Math.PI*2)*(1-L3((e-2.1)/0.3));let d6=F(r3,v,0,0),n=F(T3,v,0,0);j={...j,x:d6.x,y:d6.y},l={...l,x:n.x,y:n.y}}break}case"steer":{let e=Math.floor(G/1.3)%4,p=G%1.3/1.3,b=b4(L3(p/0.4))*(1-b4(L3((p-0.7)/0.3))),G6=e%2===0?1:-1;if(e<2)v=G6*24*b;else u=G6*14*b;let M6=F(r3,v,u,0),w6=F(T3,v,u,0);j={x:M6.x,y:M6.y,s:1,op:L3(G/0.2)},l={x:w6.x,y:w6.y,s:1,op:L3(G/0.2)};break}case"pump":{let e=G%0.8/0.8,p=e<0.25?y4(e/0.25):1-b4((e-0.25)/0.55);x=1-0.07*p;let b={x:r3.x,y:T3.y+30-(T3.y+30-r3.y)*x};j={x:b.x,y:b.y,s:1.3-0.35*p,op:0.45+0.55*p},l={x:T3.x,y:T3.y,s:1,op:1};break}case"jump":{let e=G%1.3/1.3,p=y4(L3((e-0.3)/0.14)),b=1-L3((e-0.55)/0.15),G6=L3((e-0.85)/0.15);j={x:r3.x,y:r3.y-30*p*(1-G6),s:1,op:Math.max(b,G6)},l={x:T3.x,y:T3.y-30*p*(1-G6),s:1,op:Math.max(b,G6)},d=1+0.16*Math.sin(L3((e-0.32)/0.45)*Math.PI),t=-8*Math.sin(L3((e-0.32)/0.45)*Math.PI);break}case"mirror":break}if(A&&k)v=k.twist*26,u=k.slide*16,t=0,d=1,x=k.pumping?0.93:1;if(_(v,u,t,d,x),O(M,j.x,j.y,j.s,j.op*h),O(J,l.x,l.y,l.s,l.op*h),c)C(Z,"x1",R(c.x)),C(Z,"x2",R(c.x)),C(Z,"y1",R(c.y0)),C(Z,"y2",R(c.y1)),C(Z,"opacity",R(c.op*h));else C(Z,"opacity","0");C(L,"cx",String(r3.x)),C(L,"cy",String(r3.y)),C(Q,"cx",String(T3.x)),C(Q,"cy",String(T3.y));let o=A||!!k&&k.count===1&&k.hasFront&&q!=="swipe"&&q!=="flick",a=A||!!k&&k.count===1&&k.hasBack;C(L,"opacity",o?"1":z&&k.hasBack&&!k.hasFront?"0.5":"0"),C(L,"fill",o?"#25a6ff":"none"),C(Q,"opacity",a?"1":"0");let U6=!!k&&k.count===1&&(q==="swipe"||q==="flick");if(C(H,"opacity",U6?"1":"0"),U6&&k)C(H,"cx",R(Math.max(10,Math.min(90,50+k.dragX*160)))),C(H,"cy",R(Math.max(12,Math.min(138,75+k.dragY*160))));if(T>=0&&T<1){let s=0.6+0.5*EX(T/0.35,2);C(W,"transform",`translate(50 75) scale(${R(s)}) translate(-50 -75)`),C(W,"opacity",R(L3(T/0.1)*(1-L3((T-0.65)/0.35))))}else C(W,"opacity","0")}return{el:Y,render:I}}var r1=3,ZZ=0.3,t1=0.28,GZ=3,e1={x:0.85,y:0.6},DK={x:0.15,y:0.72};var EZ=new Set(["skim","wave","air","wipeout"]),HZ={perfectThrow:"perfect",goodThrow:"good",cleanMount:"banner",sloppyMount:"warn",air:"info",cleanLanding:"perfect",sketchyLanding:"warn",wrap:"banner",soulCarve:"banner",stumble:"warn",wipeout:"bad"};var $K={swipe:["Swipe to run","Tap ↓ to run"],flick:["Flick at the waterline","↑ at the waterline"],place:["Both fingers down","Space: feet on"],land:["Fingers down to land","Space to land"],steer:["Twist to steer","←/→ to steer"],pump:["Press front to pump","Hold ↓ to pump"],jump:["Flick both to jump","Space to jump"],title:["Your fingers are feet","Arrows + Space ride"],mirror:["",""]},UZ=0.88,YK=0.75;var CZ=0.5,BZ=0.13,FZ=0.35,OZ=0.5,XK=[['<path d="M12 3v15M6.5 12.5L12 18l5.5-5.5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',"SWIPE DOWN","TAP ↓ ↓","RUN"],['<path d="M12 21V6M6.5 11.5L12 6l5.5 5.5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',"FLICK UP","↑","THROW"],['<circle cx="7.5" cy="16" r="3.6" fill="#fff"/><circle cx="16.5" cy="8" r="3.6" fill="#7cd0ff"/>',"TWO FINGERS","SPACE","FEET ON"],['<path d="M5 15A8 8 0 0 1 18 7" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M20.5 3.5l.4 6.4-6-1.6z" fill="#fff"/><circle cx="12" cy="17" r="2.4" fill="#7cd0ff"/>',"TWIST / SLIDE","← / →","STEER"],['<circle cx="12" cy="12" r="3.6" fill="#7cd0ff"/><circle cx="12" cy="12" r="8.5" fill="none" stroke="#fff" stroke-width="2.2"/>',"PRESS FRONT","HOLD ↓","PUMP"],['<path d="M3 19Q10 3 19 9" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M21.5 10.5l-6.3 1.6 2.4-6z" fill="#fff"/>',"FLICK PAIR UP","SPACE / ↑","JUMP"]],_3=(D)=>I6(D,0,1),V5=(D)=>1-(1-_3(D))**3,NK=(D)=>_3(D)**3;var h4=(D,$=1.9)=>{let Y=_3(D)-1;return 1+($+1)*Y*Y*Y+$*Y*Y},I5=(D)=>Math.round(D).toLocaleString("en-US"),RZ=(D)=>String(Math.round(D));var KK=new WeakMap;function y7(D,$,Y){let X=KK.get(D);if(!X)KK.set(D,X=new Map);if(X.get($)===Y)return;X.set($,Y),D.style.setProperty($,Y)}var MK=new WeakMap;function c2(D,$){if(MK.get(D)===$)return;MK.set(D,$),D.textContent=$}function H7(D,$,Y,X){let N=document.createElement(D);if($)N.className=$;if(X)N.textContent=X;return Y?.appendChild(N),N}function UX(D,$,Y,X=1){let N=G3(45317+X*7919),K=(Z,W)=>Z+(W-Z)*N(),M=[],J=26;for(let Z=0;Z<=26;Z++){let W=Z/26;M.push(`${(10+W*375).toFixed(1)},${(18-W*8+Math.sin(W*3.1)*3+K(-1.6,1.6)).toFixed(1)}`)}for(let Z=0;Z<6;Z++){let W=12+Z*10.5+K(-1.5,1.5);M.push(`${K(372,399).toFixed(1)},${W.toFixed(1)}`,`${K(352,378).toFixed(1)},${(W+5).toFixed(1)}`)}for(let Z=26;Z>=0;Z--){let W=Z/26;M.push(`${(10+W*370).toFixed(1)},${(80-W*12-Math.sin(W*2.7)*3+K(-2,2)).toFixed(1)}`)}for(let Z=5;Z>=0;Z--){let W=20+Z*10.5+K(-1.5,1.5);M.push(`${K(0,10).toFixed(1)},${(W+4).toFixed(1)}`,`${K(10,22).toFixed(1)},${W.toFixed(1)}`)}let L=`M${M.join("L")}Z`,Q=[];for(let Z=0;Z<9;Z++){let W=K(16,74),B=K(20,80);while(B<360){let C=K(30,120),R=Math.min(380,B+C),U=-(R-B)*0.022,E=K(0.8,2.6),O=N()<0.55;Q.push(`<path d="M${B.toFixed(1)} ${(W-B*0.022).toFixed(1)}l${(R-B).toFixed(1)} ${U.toFixed(1)}" stroke="${O?"rgba(255,255,255,0.22)":"rgba(0,24,70,0.22)"}" stroke-width="${E.toFixed(1)}" stroke-linecap="round"/>`),B=R+K(8,50)}}let H=[];for(let Z=0;Z<4;Z++)H.push(`<ellipse cx="${K(380,398).toFixed(1)}" cy="${K(8,70).toFixed(1)}" rx="${K(1.5,4).toFixed(1)}" ry="${K(1,2).toFixed(1)}" fill="url(#${D})"/>`);return`<svg viewBox="0 0 400 90" preserveAspectRatio="none" aria-hidden="true">
    <defs><linearGradient id="${D}" x1="0" y1="0" x2="0.15" y2="1">
      <stop offset="0" stop-color="${$}"/><stop offset="1" stop-color="${Y}"/></linearGradient></defs>
    <path fill="rgba(6,34,80,0.5)" transform="translate(3 6)" d="${L}"/>
    <path fill="url(#${D})" d="${L}"/>
    <g fill="none">${Q.join("")}</g>${H.join("")}
  </svg>`}var qZ=`<svg viewBox="0 0 44 44" aria-hidden="true">
  <circle cx="22" cy="22" r="18" fill="rgba(10,30,50,0.18)" stroke="rgba(6,24,44,0.35)" stroke-width="5"/>
  <circle cx="22" cy="22" r="18" fill="none" stroke="#fff" stroke-width="2.4"/>
  <rect x="16.2" y="14.5" width="3.6" height="15" rx="1.8" fill="#fff"/>
  <rect x="24.2" y="14.5" width="3.6" height="15" rx="1.8" fill="#fff"/>
</svg>`,CX='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4a8 8 0 1 1-7.4 5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M3 3.5l2 6 5.6-2.6z" fill="currentColor"/></svg>',_Z='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M7.5 8L12 3.5 16.5 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 12v8h14v-8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',PZ='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg>',JK="skimline.name",AZ='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#14202c"/><path d="M9 7l6 5-6 5z" fill="#fff"/></svg>';function LK(){let D=null,$=[],Y=(X6)=>{for(let j6 of $)j6(X6)},X=0,N=0,K=!0,M=!1,J,L,Q,H=[],Z,W,B,C,R,U,E,O,_,F,I,q,G,P,k,T,V,S=[],A,z=0,h=0,v=0,u=-10,t=1,d=0,x=-10,j=2*Math.PI*21,l=[],c=0,o=null,a=null,U6=0,s=0,e=0,p=0,b=0,G6=!1,M6=new Set,w6=1.7777777777777777,d6=0,n=0.5,H6=0,Z6=0,Y6=0,N6=!1,J6=!1,m=0,K6=0,f=-10,R6=null,T6=1,b6=!1,$6=0,_6=[],B6=[],h6=!1,a6=0,g=!1,w=-1,D6=null,V6=null,E6=null,S6=null,k6=0,C6=-10,W6,P6,r,A6,F6,f6,m6,g6,p6,r6,t6,L7=()=>{try{let X6=localStorage.getItem(JK);return X6===null?null:O2(X6)}catch{return null}},O7=(X6)=>O2(X6).toUpperCase();function D7(X6){t6.textContent=X6,C6=X}function c6(){S6=null;let X6=++k6;if(!E6)return;E6(L7()??"").then((j6)=>{if(X6===k6)S6=j6},()=>{})}function k7(X6){try{let j6=document.createElement("textarea");j6.value=X6,j6.setAttribute("readonly",""),j6.style.cssText="position:fixed;left:-99px;top:0;opacity:0",document.body.appendChild(j6),j6.select();let i6=document.execCommand("copy");return j6.remove(),i6}catch{return!1}}async function L6(){let X6=S6;if(!X6&&E6)X6=await E6(L7()??"").catch(()=>null);if(!X6){D7("NOTHING TO SHARE YET");return}let j6=navigator;if(typeof j6.share==="function")try{await j6.share({title:X6.title,text:X6.text,url:X6.url});return}catch(N7){if(N7?.name==="AbortError")return}let i6=`${X6.text} ${X6.url}`;try{await navigator.clipboard.writeText(i6),D7("LINK COPIED")}catch{D7(k7(i6)?"LINK COPIED":"COULD NOT COPY THE LINK")}}let o6=!1;function x6(X6){o6=X6,p6.value=L7()??"",g6.classList.add("show"),F.classList.add("naming"),p6.focus()}function v6(X6){if(!g6.classList.contains("show"))return;if(g6.classList.remove("show"),F.classList.remove("naming"),p6.blur(),!X6)return;try{localStorage.setItem(JK,O2(p6.value))}catch{}if(l6(),c6(),o6)L6()}function l6(){let X6=L7();c2(r6,X6?`SHARING AS ${X6.toUpperCase()}  ✎`:"ADD YOUR NAME  ✎")}function n6(X6){L=H7("div","hud-score",X6);let j6=H7("div","hud-score-col",L);Q=H7("div","hud-total ink",j6,"0");let i6=H7("div","hud-flow",j6);H=[];for(let N7=0;N7<r1;N7++)H.push(H7("i","",H7("b","",i6)));Z=H7("div","hud-mult",L),Z.innerHTML=`<svg viewBox="0 0 50 50" aria-hidden="true">
      <circle cx="25" cy="25" r="21" fill="rgba(8,26,46,0.28)" stroke="rgba(255,255,255,0.32)" stroke-width="3.2"/>
      <circle class="arc" cx="25" cy="25" r="21" fill="none" stroke="#25a6ff" stroke-width="3.6" stroke-linecap="round"
        transform="rotate(-90 25 25)" stroke-dasharray="${j.toFixed(2)}" stroke-dashoffset="${j.toFixed(2)}"/>
    </svg>`,B=Z.querySelector("circle.arc"),C=H7("i","hud-mult-flash",Z),W=H7("span","ink",Z,"x1")}function J7(X6){U=H7("div","hud-hints",X6),E=HX(U,"play")}function M7(X6){F=H7("div","hud-summary",X6),I=H7("div","card",F),P=H7("div","hud-newbest ink",void 0,"NEW BEST!"),q=H7("div","actions",F);let j6=H7("button","hud-again",q);j6.innerHTML=`${CX}<span>RIDE AGAIN</span>`,j6.setAttribute("aria-label","Ride again"),j6.addEventListener("click",()=>Y("restart")),A6=j6,F6=H7("button","hud-again hud-share"),F6.innerHTML=`${_Z}<span>SHARE</span>`,F6.setAttribute("aria-label","Share this run"),F6.addEventListener("click",()=>{if(L7()===null)x6(!0);else L6()}),q.insertBefore(F6,j6),m6=H7("button","hud-again hud-share",q),m6.innerHTML=`${CX}<span>WATCH AGAIN</span>`,m6.addEventListener("click",()=>Y("watch")),f6=H7("button","hud-again hud-beat",q),f6.innerHTML=`${PZ}<span>BEAT IT</span>`,f6.setAttribute("aria-label","Beat this score"),f6.addEventListener("click",()=>Y("beat")),g6=H7("div","hud-name",F),p6=H7("input","",g6),p6.type="text",p6.maxLength=KX,p6.placeholder="YOUR NAME",p6.autocomplete="off",p6.spellcheck=!1,p6.setAttribute("autocapitalize","characters"),p6.setAttribute("autocorrect","off"),p6.setAttribute("enterkeyhint","done"),p6.setAttribute("aria-label","Your name (optional)");for(let N7 of["keydown","keyup","keypress"])p6.addEventListener(N7,(e6)=>{if(e6.stopPropagation(),N7==="keydown"&&e6.key==="Enter")v6(!0);else if(N7==="keydown"&&e6.key==="Escape")v6(!1)});p6.addEventListener("input",()=>{let N7=Array.from(p6.value).filter((e6)=>/[\p{L}\p{N} _.'-]/u.test(e6)).slice(0,KX).join("");if(N7!==p6.value)p6.value=N7}),H7("button","hud-name-ok",g6,"OK").addEventListener("click",()=>v6(!0)),r6=H7("button","hud-name-chip",F),r6.addEventListener("click",()=>x6(!1)),t6=H7("div","hud-toast",F),F.addEventListener("pointerdown",(N7)=>{if(N7.target===F)v6(!1)}),G=H7("button","hud-skip",X6),G.innerHTML=`${AZ}<span>SKIP</span>`,G.addEventListener("click",()=>Y("skip"))}function F7(X6){W6=H7("div","hud-replay",X6);let j6=H7("div","tag",W6);H7("i","",j6),H7("span","",j6,"REPLAY"),P6=H7("div","line ink",W6),r=H7("div","hud-target ink-sm",X6)}function B7(X6){let j6=D6!==null&&!b6&&X6.run.phase!=="summary";if(y7(W6,"display",j6?"flex":"none"),j6){let N7=W6.querySelector(".tag i");y7(N7,"opacity",(0.45+0.55*(0.5+0.5*Math.cos(X*5))).toFixed(3)),G.classList.add("show"),y7(G,"opacity","1")}else if(D6!==null)G.classList.remove("show");y7(r,"display",V6!==null&&!b6?"block":"none");let i6=X-C6;y7(t6,"opacity",(i6<2.4?_3(i6/0.12)*_3((2.4-i6)/0.3):0).toFixed(3))}function G7(X6){k=H7("div","hud-title",X6);let j6=H7("div","logo",k);H7("div","banner",j6).innerHTML=UX("brushTitle","#45b6ff","#0f63c4"),H7("div","word ink-xl",j6,"SKIMLINE"),H7("div","sub ink-sm",k,"SKIMBOARD SURF");let i6=typeof matchMedia==="function"&&matchMedia("(pointer: coarse)").matches;H7("div","tap ink",k,i6?"TAP TO START":"PRESS ENTER TO START"),O=HX(k,"title")}function U7(X6){T=H7("div","hud-sheet",X6);let j6=H7("div","sheet-card",T);H7("h2","",j6,"PAUSED");let i6=H7("button","hud-again",j6);i6.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg><span>RESUME</span>',i6.addEventListener("click",()=>d7(!1));let N7=H7("div","sheet-row",j6),e6=H7("button","sheet-btn",N7);e6.innerHTML=`${CX}<span>RESTART</span>`,e6.addEventListener("click",()=>{M=!1,T.classList.remove("show"),J.classList.remove("hidden"),Y("restart")}),V=H7("button","sheet-btn toggle",N7),V.addEventListener("click",()=>m3.set({music:!m3.get().music})),A=H7("button","sheet-btn toggle",N7),A.addEventListener("click",()=>m3.set({sfx:!m3.get().sfx})),_=H7("button","sheet-btn toggle",N7),_.addEventListener("click",()=>m3.set({controls:!m3.get().controls}));let Q7=()=>{let u7=m3.get();V.innerHTML=`<span>MUSIC</span><b>${u7.music?"ON":"OFF"}</b>`,A.innerHTML=`<span>SOUND</span><b>${u7.sfx?"ON":"OFF"}</b>`,_.innerHTML=`<span>SHOW CONTROLS</span><b>${u7.controls?"ON":"OFF"}</b>`,_.classList.toggle("off",!u7.controls),V.classList.toggle("off",!u7.music),A.classList.toggle("off",!u7.sfx)};Q7(),m3.subscribe(Q7),H7("div","sheet-howto-title",j6,"HOW TO PLAY");let K7=H7("div","sheet-howto",j6);S=XK.map(([u7])=>{let _7=H7("div","cell",K7);return H7("div","ico",_7).innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${u7}</svg>`,{gesture:H7("b","",_7),action:H7("span","",_7)}}),q7()}function q7(){let X6=!I7;try{X6=window.matchMedia("(pointer: coarse)").matches||!I7&&!window.matchMedia("(pointer: fine)").matches}catch{}XK.forEach(([,j6,i6,N7],e6)=>{let Q7=S[e6];if(!Q7)return;c2(Q7.gesture,X6?j6:i6),c2(Q7.action,N7)})}function d7(X6){if(X6===M)return;if(M=X6,X6)q7();T.classList.toggle("show",X6),J.classList.toggle("hidden",X6),Y(X6?"pause":"resume")}let I7=!1,i7=(X6)=>{if(I7=!0,X6.key==="Escape"||X6.key==="p"||X6.key==="P")d7(!M);else if((X6.key==="Enter"||X6.key===" ")&&g&&w<0)w=X},Y3=()=>{if(g&&w<0)w=X};async function s6(){let X6=document.fonts;if(!X6?.load)return;let j6=[X6.load('italic 900 32px "Skim Display"',"SKIMLINE 0123456789x!"),X6.load('italic 800 20px "Skim Condensed"',"RUN SUMMARY 0123456789"),X6.load('700 16px "Skim Condensed"',"TOTAL DISTANCE 0123456789")];await Promise.race([Promise.all(j6).catch(()=>{}),new Promise((i6)=>setTimeout(i6,2500))])}function j7(X6,j6,i6,N7=0){if(!R)return;if(l.find((_7)=>_7.text===X6&&X-_7.born<0.3))return;let Q7=H7("div",`hud-co ${j6}`,R);if(j6==="banner"||j6==="bad"){let _7=`brush${c++}`;H7("div","banner",Q7).innerHTML=j6==="bad"?UX(_7,"#ff7a5c","#c22d2d",c):UX(_7,"#3fb0ff","#1366c9",c),H7("div","text ink",Q7,X6)}else{let _7=X6.split(" "),a7=j6==="perfect"&&_7.length>=2?[_7.slice(0,Math.ceil(_7.length/2)).join(" "),_7.slice(Math.ceil(_7.length/2)).join(" ")]:[X6],e7=H7("div","text ink",Q7);a7.forEach((D5,h7)=>{if(h7)e7.appendChild(document.createElement("br"));e7.appendChild(document.createTextNode(D5))})}if(N7>0)H7("div","pts ink-sm",Q7,`+${I5(N7)}`);let K7=Q7.offsetHeight||40,u7={el:Q7,style:j6,text:X6,born:X,until:X+Math.max(0.6,i6),y:0,height:K7};l.unshift(u7);while(l.length>GZ)l.pop().el.remove()}function s7(){let X6=0;for(let j6=0;j6<l.length;j6++){let i6=l[j6],N7=X-i6.born;if(X>i6.until+t1){i6.el.remove(),l.splice(j6--,1);continue}i6.y=N7<0.000001?X6:i6.y+(X6-i6.y)*Math.min(1,N*16);let e6=N7/ZZ,Q7=_3((X-i6.until)/t1),K7=0,u7=1,_7=0,a7=1;if(i6.style==="banner"||i6.style==="bad"){_7=-7;let h7=V5(e6*1.25),D3=i6.el.firstElementChild;y7(D3,"transform",`scaleX(${(h7*(1-NK(Q7))).toFixed(3)})`),y7(D3,"transform-origin",Q7>0?"100% 50%":"0% 50%");let V7=_3((N7-0.06)/0.22),W3=i6.el.children[1];y7(W3,"transform",`translateX(${((1-h4(V7,1.4))*-1.5+Q7*1.2).toFixed(3)}em)`),y7(W3,"opacity",(_3(V7*3)*(1-Q7)).toFixed(3)),u7=1+0.12*(1-V5(e6))}else _7=-5,u7=e6<1?1.75-0.75*h4(e6,2.4):1,a7=_3(e6*4)*(1-Q7),K7=-2.2*NK(Q7),_7+=(1-V5(e6))*-6;let e7=i6.el.querySelector(".pts");if(e7){let h7=_3((N7-0.12)/0.2);y7(e7,"opacity",(h7*(1-Q7)).toFixed(3)),y7(e7,"transform",`translateY(${((1-V5(h7))*0.6).toFixed(3)}em)`)}y7(i6.el,"opacity",a7.toFixed(3)),y7(i6.el,"transform",`translate(${K7.toFixed(3)}em, ${i6.y.toFixed(1)}px) rotate(${_7.toFixed(2)}deg) scale(${u7.toFixed(3)})`);let D5=e7&&(i6.style==="banner"||i6.style==="bad")?i6.height*0.35:0;X6+=(i6.height*1.2+D5+6)*(1-Q7)}}function y(X6){if(D6)return;if(M6.has(X6))return;if(M6.add(X6),a===X6||X6==="land"&&a==="land")E7(a);m3.practised(X6)}let Q6=(X6)=>m3.get().controls||!m3.learnt(X6);function z6(X6){let j6=X6.run.phase,i6=X6.input.count;if(X6.run.ending)return{kind:"none"};switch(j6){case"runup":if(e<3&&Q6("swipe"))return{kind:"swipe"};if(Q6("flick"))return{kind:"flick"};return{kind:"none"};case"throw":case"mount":return i6<2&&Q6("place")?{kind:"place",front:e1,back:DK}:{kind:"none"};case"skim":case"wave":{if(Q6("steer")&&!N6){let N7=X6.run.nextSetIn,e6=j6==="skim"&&X6.run.phaseTime<3.5,Q7=N7!==void 0?N7>0&&N7<4:j6==="skim"&&X6.run.phaseTime>9&&X6.run.phaseTime<13;if(e6||Q7)return{kind:"steer"}}if(b<4&&Q6("pump")&&X6.run.phaseTime<11&&j6==="skim")return{kind:"pump"};if(j6==="wave"&&Q6("jump")&&!J6)return{kind:"jump"};return{kind:"none"}}case"air":return i6<2&&Q6("land")?{kind:"place",front:e1,back:DK}:{kind:"none"};default:return{kind:"none"}}}let O6=(X6,j6)=>X6.kind===j6.kind;function q6(X6){let j6=X6.run.phase,i6=X6.input.count;if(j6==="runup"&&i6>0&&p===0){if(e++,e===3&&a==="swipe")E7("swipe")}p=i6;let N7=X6.board.pumping;if((j6==="skim"||j6==="wave")&&N7!==G6){if(b++,b===4&&a==="pump")E7("pump");if(b>=4)y("pump")}G6=N7;let e6=X6.input,Q7=e6.count>=2&&!!e6.front&&!!e6.back;if(Q7&&H6<2)d6=e6.angle,n=e6.center.x;if(H6=e6.count,e6.steer!==void 0&&Number.isFinite(e6.steer))Z6=I6(e6.steer,-1,1);else if(Q7){let K7=Math.atan2(Math.sin(e6.angle-d6),Math.cos(e6.angle-d6));m=I6(K7/CZ,-1,1),K6=I6((e6.center.x-n)/BZ,-1,1),Z6=I6(m+K6,-1,1)}else Z6=0;if(e6.steer!==void 0&&Number.isFinite(e6.steer))m=Z6,K6=0;else if(!Q7)m=K6=0;if((j6==="skim"||j6==="wave")&&Math.abs(Z6)>FZ){if(Y6+=N,Y6>=OZ)N6=!0,y("steer")}else Y6=Math.max(0,Y6-N)}function Y7(X6,j6){switch(X6.kind){case"none":return null;case"place":return j6==="air"?"land":"place";default:return X6.kind}}function E7(X6){if(D6)return;f=X,R6=X6}function X7(X6){let j6=X6.run.phase,i6=b6||M||g||!!D6,N7=i6?null:Y7(o??z6(X6),j6),e6=R6!==null&&X-f<YK;if(e6&&!i6)N7=R6;let Q7=!1;if(!N7&&!i6&&(j6==="skim"||j6==="wave")&&!X6.run.ending&&Math.abs(Z6)>0.5)N7="mirror",Q7=!0;if(M)U6=0;if(N7!==a){if(U6=Math.max(0,U6-N*7),U6<=0)a=N7,s=X}else U6=Math.min(1,U6+N*5);let u7=a,_7=u7?U6*UZ:0;T6+=((Q7?0.62:1)-T6)*Math.min(1,N*6),y7(E.el,"transform",`scale(${T6.toFixed(3)})`);let a7=X6.input,e7=a7.count>0&&!D6?{count:a7.count,hasFront:!!a7.front,hasBack:!!a7.back,twist:m,slide:K6,pumping:X6.board.pumping,dragX:a7.front?a7.front.x-a7.front.startX:a7.back?a7.back.x-a7.back.startX:0,dragY:a7.front?a7.front.y-a7.front.startY:a7.back?a7.back.y-a7.back.startY:0}:null,D5=e6&&u7===R6?(X-f)/YK:-1,h7=u7?$K[u7][I7?1:0]:"";E.render(u7??"mirror",X-s,_7,e7,D5,h7)}function W7(X6,j6){let i6=X6.score,N7=EZ.has(X6.run.phase)&&!b6?1:0;if(v=j6?N7:I6(v+Math.sign(N7-v)*N*5,0,1),y7(L,"opacity",v.toFixed(3)),y7(L,"transform",`translateY(${((1-V5(v))*-1.2).toFixed(3)}em)`),i6.total>h+40&&!j6)u=X;if(h=i6.total,j6||Math.abs(i6.total-z)<1)z=i6.total;else z+=(i6.total-z)*Math.min(1,N*9)+Math.sign(i6.total-z)*Math.min(Math.abs(i6.total-z),N*30);c2(Q,RZ(z));let e6=(X-u)/0.3;if(y7(Q,"transform",`scale(${(e6<1?1+0.18*Math.sin(e6*Math.PI):1).toFixed(3)})`),i6.multiplier>t&&!j6)x=X,d=0;if(j6||i6.multiplier<t)d=i6.flow;if(t=i6.multiplier,d+=(i6.flow-d)*Math.min(1,N*8),j6)d=i6.flow;c2(W,`x${i6.multiplier}`),y7(B,"stroke-dashoffset",(j*(1-_3(d))).toFixed(2));let Q7=(X-x)/0.45,K7=Q7<1?1+0.38*Math.sin(Q7*Math.PI)*(1-Q7*0.6):1;y7(Z,"transform",`scale(${K7.toFixed(3)})`),y7(C,"opacity",(Q7<1?0.9*(1-Q7):0).toFixed(3)),y7(C,"transform",`translate(-50%, -50%) scale(${(Q7<1?1+0.9*V5(Q7):1).toFixed(3)})`);let u7=_3(d)*r1;H.forEach((_7,a7)=>y7(_7,"transform",`scaleX(${_3(u7-a7).toFixed(3)})`))}function R7(){if(!b6)return;let X6=X-$6,j6=V5(X6/0.24);y7(I,"transform",`translateX(${((1-j6)*3).toFixed(3)}em)`),y7(I,"opacity",_3(X6/0.12).toFixed(3)),B6.forEach((Q7,K7)=>{let u7=_3((X6-0.08-K7*0.025)/0.16);y7(Q7,"opacity",u7.toFixed(3)),y7(Q7,"transform",`translateX(${((1-V5(u7))*1.2).toFixed(3)}em)`)});for(let Q7 of _6){let K7=V5((X6-Q7.at)/0.28);c2(Q7.el,Q7.fmt(Q7.value*K7))}let i6=I.querySelector(".bar i");if(i6)y7(i6,"transform",`scaleX(${(Number(i6.dataset.v??0)*V5((X6-0.15)/0.3)).toFixed(3)})`);let N7=(X6-0.3)/0.14;y7(P,"display",h6?"block":"none"),y7(P,"opacity",_3(N7*3).toFixed(3)),y7(P,"transform",`rotate(-9deg) scale(${(N7<1?2.3-1.3*V5(N7):1+0.03*Math.sin((X6-0.44)*5)).toFixed(3)})`);let e6=h4((X6-0.18)/0.22,1.6);y7(q,"opacity",_3((X6-0.18)/0.1).toFixed(3)),y7(q,"transform",`translateY(${((1-e6)*1.5).toFixed(3)}em)`),y7(G,"opacity",_3((X6-0.22)/0.12).toFixed(3))}function b7(X6){if(!g)return;if(w<0&&X6.run.phase!=="runup"&&X6.run.phase!=="menu")w=X;let j6=w<0?0:_3((X-w)/0.3);if(j6>=1){g=!1,y7(k,"display","none");return}y7(k,"display","flex"),y7(k,"opacity",(1-j6).toFixed(3));let i6=k.querySelector(".logo"),N7=h4(X/0.4,1.6);y7(i6,"transform",`rotate(-6deg) scale(${((0.6+0.4*N7)*(1+j6*0.25)).toFixed(3)})`),O.render("title",X,0.9,null,-1,$K.title[I7?1:0]);let e6=k.querySelector(".tap");y7(e6,"opacity",(0.55+0.45*(0.5+0.5*Math.cos(X*4))).toFixed(3)),y7(e6,"transform",`scale(${(1+0.04*Math.cos(X*4)).toFixed(3)})`)}let m7={async init(X6){D=X6,X6.replaceChildren(),X6.classList.add("hud"),J=H7("button","hud-pause",X6),J.innerHTML=qZ,J.setAttribute("aria-label","Pause"),J.addEventListener("click",()=>d7(!M)),n6(X6),R=H7("div","hud-callouts",X6),J7(X6),M7(X6),F7(X6),G7(X6),U7(X6);let j6=window.__skim?.options;if(g=!!j6&&!j6.phase&&!j6.autopilot&&!D6,!g)y7(k,"display","none");l6(),window.addEventListener("pointerdown",Y3,{capture:!0,passive:!0}),window.addEventListener("keydown",i7),window.__skimHud=m7,await s6()},update(X6,j6){if(!D)return;N=Math.min(j6.dt,0.1)/I6(X6.timeScale||1,0.2,1),X+=N;let i6=!1;for(let e6 of j6.events)switch(e6.type){case"reset":i6=!0;for(let Q7 of l)Q7.el.remove();l.length=0,e=0,b=0,M6=new Set,N6=!1,Y6=0,U6=0,a=null,J6=!1,R6=null;break;case"score":if(e6.kind!=="distance"&&e6.label){let Q7=HZ[e6.kind]??"info";j7(e6.label,Q7,Q7==="info"?1:1.5,e6.points)}break;case"wipeout":m7.callout("WIPEOUT!","bad",1.8);break;case"judgement":if(e6.grade==="perfect"||e6.grade==="good")if(e6.what==="throw")y("flick");else if(e6.what==="mount")y("place");else y("land");break;case"phase":if(e6.from==="runup"&&e6.to==="throw"&&e>=3)y("swipe");break;case"launch":J6=!0,y("jump");break}if(a6=X6.score.best,j6.width>0&&j6.height>0)w6=j6.width/j6.height;q6(X6);let N7=X6.run.phase==="summary"&&X6.run.summary!==null;if(N7&&!b6)m7.showSummary(X6.run.summary);else if(!N7&&b6)m7.hideSummary();W7(X6,i6),s7(),X7(X6),R7(),B7(X6),b7(X6),y7(D,"visibility",K?"visible":"hidden")},callout(X6,j6,i6=1.4){j7(X6,j6,i6)},setFingerHint(X6){o=X6.kind==="none"?null:X6},showSummary(X6){b6=!0,$6=X,I.replaceChildren(),_6=[],B6=[];let j6=D6!==null,i6=V6;h6=X6.newBest&&!j6,H7("h2","",I,j6?O7(D6.name)?`${O7(D6.name)}'S RUN`:"SHARED RUN":"RUN SUMMARY");let N7=H7("div","body",I),e6=(h7,D3,V7,W3)=>{_6.push({el:h7,value:D3,fmt:V7,at:W3}),h7.textContent=V7(0)},Q7=(h7,D3="")=>{let V7=H7("div",`row ${D3}`,N7);return B6.push(V7),H7("span","",V7,h7),H7("b","",V7)},K7=H7("div","row head total",N7);if(B6.push(K7),H7("span","",K7,"SCORE"),e6(H7("b","",K7),X6.total,I5,0.1),K7.appendChild(P),i6&&!j6){let h7=X6.total-i6.total,D3=O7(i6.name),V7=H7("div",`row verdict ${h7>0?"win":"lose"}`,N7);B6.push(V7),H7("span","",V7,h7>0?D3?`YOU BEAT ${D3}!`:"YOU BEAT IT!":h7===0?D3?`TIED WITH ${D3}`:"A TIE":`${I5(-h7)} SHORT OF ${D3||"THE TARGET"}`),H7("b","",V7,h7>0?`+${I5(h7)}`:I5(i6.total))}e6(Q7("DISTANCE"),X6.distance,(h7)=>`${h7.toFixed(1)} m`,0.11),e6(Q7("TOP SPEED"),X6.topSpeed*3.6,(h7)=>`${h7.toFixed(0)} km/h`,0.12),e6(Q7("AIRS"),X6.airs,(h7)=>`${Math.round(h7)}${X6.airs>0?`  ·  ${X6.bestAirTime.toFixed(1)}s best`:""}`,0.14),e6(Q7("TRICK POINTS","accent"),X6.trickPoints,I5,0.16);let u7=H7("div","bar",N7);B6.push(u7);let _7=H7("i","",u7);_7.dataset.v=String(_3(X6.total>0?X6.trickPoints/X6.total:0));let a7=new Map;for(let h7 of X6.bonuses){let D3=h7.label.replace(/!+$/,""),V7=a7.get(D3)??{n:0,pts:0};V7.n++,V7.pts+=h7.points,a7.set(D3,V7)}let e7=[...a7].sort((h7,D3)=>D3[1].pts-h7[1].pts),D5=e7.length>5?e7.slice(0,4):e7;if(D5.forEach(([h7,D3],V7)=>{e6(Q7(D3.n>1?`${h7} ×${D3.n}`:h7,"bonus"),D3.pts,(W3)=>`+${I5(W3)}`,0.18+V7*0.02)}),e7.length>D5.length){let h7=e7.slice(D5.length),D3=h7.reduce((V7,[,W3])=>V7+W3.pts,0);e6(Q7(`+${h7.length} MORE BONUSES`,"bonus"),D3,(V7)=>`+${I5(V7)}`,0.28)}if(!X6.newBest&&!j6)c2(Q7("BEST","best"),I5(Math.max(a6,X6.total)));if(F.classList.add("show"),F.classList.toggle("replay",j6),G.classList.toggle("show",!j6&&!E6),y7(A6,"display",j6?"none":"flex"),y7(F6,"display",j6||!E6?"none":"flex"),y7(r6,"display",j6||!E6?"none":"block"),y7(m6,"display",j6?"flex":"none"),y7(f6,"display",j6?"flex":"none"),!j6)c6();R7()},hideSummary(){v6(!1),C6=-10,b6=!1,F?.classList.remove("show"),G?.classList.remove("show")},setVisible(X6){K=X6,D?.classList.toggle("hud-hidden",!X6)},onAction(X6){$.push(X6)},setReplay(X6){if(D6=X6?{name:O2(X6.name),total:Math.max(0,Math.round(Number(X6.total)||0))}:null,D?.classList.toggle("replaying",D6!==null),!D6){G?.classList.remove("show");return}if(g=!1,k)y7(k,"display","none");let j6=O7(D6.name);if(P6)P6.textContent=`${j6||"THIS RUN"} SCORED ${I5(D6.total)} — CAN YOU BEAT IT?`},setChallenge(X6){if(V6=X6?{name:O2(X6.name),total:Math.max(0,Math.round(Number(X6.total)||0))}:null,r)r.textContent=V6?`TARGET ${I5(V6.total)}${O7(V6.name)?`  ·  ${O7(V6.name)}`:""}`:""},setShare(X6){E6=X6},dispose(){window.removeEventListener("pointerdown",Y3,{capture:!0}),window.removeEventListener("keydown",i7),D?.replaceChildren(),D=null,$.length=0,l.length=0}};return m7}function QK(D){let $=new URLSearchParams(D).get("gpu");return $==="mesh"?"mesh":$==="1"||$==="pass"?"pass":"off"}function WK(D,$){let Y=D.getContext(),X=$==="off"?null:Y.getExtension("EXT_disjoint_timer_query_webgl2"),N=[],K=[],M={},J={},L=null,Q=new WeakSet,H=(B)=>{if(!X||L)return;let C=K.pop()??Y.createQuery();if(!C)return;Y.beginQuery(X.TIME_ELAPSED_EXT,C),L={q:C,label:B}},Z=()=>{if(!X||!L)return;Y.endQuery(X.TIME_ELAPSED_EXT),N.push(L),L=null},W=(B)=>{if(B.name)return B.name;let C=B.material,U=B.geometry?.attributes?.position?.count??0,E=B.parent,O="";while(E&&!E.isScene){if(E.name){O=E.name+"/";break}E=E.parent}return`${O}${C?.name||C?.type||B.type}#${U}`};return{mode:$,supported:!!X,begin:H,end:Z,poll(){if(!X)return;let B=Y.getParameter(X.GPU_DISJOINT_EXT),C=!1;while(N.length){let U=N[0];if(!Y.getQueryParameter(U.q,Y.QUERY_RESULT_AVAILABLE))break;N.shift();let E=Y.getQueryParameter(U.q,Y.QUERY_RESULT);if(K.push(U.q),!B)M[U.label]=(M[U.label]??0)+E/1e6;C=!0}if(!C)return;let R=0;for(let U in M){let E=M[U];R+=E,J[U]=J[U]===void 0?E:J[U]*0.9+E*0.1,M[U]=0}J.total=J.total===void 0?R:J.total*0.9+R*0.1},read(){return{...J}},hookScene(B){if(!X||$!=="mesh")return;B.traverse((C)=>{let R=C;if(!(R.isMesh||R.isPoints||R.isSprite||R.isLine)||Q.has(C))return;Q.add(C);let U=W(C),E=C.onBeforeRender,O=C.onAfterRender;C.onBeforeRender=function(..._){E.apply(this,_),H(U)},C.onAfterRender=function(..._){Z(),O.apply(this,_)}})}}}var RD=6,x4=80,VZ=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,IZ=`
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
}`,kZ=`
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
}`,TZ=`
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
}`,zZ=`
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
}`,SZ=`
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
}`;function BX(D,$=4){try{let Y=new F3(4,4,{type:x3,samples:$}),X=D.getRenderTarget();D.setRenderTarget(Y);let N=D.getContext(),K=N.checkFramebufferStatus(N.FRAMEBUFFER)===N.FRAMEBUFFER_COMPLETE;return D.setRenderTarget(X),Y.dispose(),K}catch{return!1}}function wZ(D,$,Y,X,N=!0){let K=$,M=2,J=2,L=N&&BX(D),Q=new K3;Q.setAttribute("position",new c7([-1,-1,0,3,-1,0,-1,3,0],3));let H=new y2,Z=new U2(-1,1,1,-1,0,1),W=new t7(Q);W.frustumCulled=!1,H.add(W);let B={type:N?x3:B3,format:q3,minFilter:Z3,magFilter:Z3,wrapS:n5,wrapT:n5,generateMipmaps:!1,stencilBuffer:!1},C=typeof location<"u"?new URLSearchParams(location.search):null,R=C?.get("msaa")?Number(C.get("msaa")):null,U=C?.get("bloom")==="0",E=(A)=>!L||!A.post?0:R!==null?R:A.tier==="high"?4:A.tier==="medium"?2:0,O=new F3(M,J,{...B,depthBuffer:!0,samples:E(K)}),_=[],F=(A,z,h=VZ)=>new U3({vertexShader:h,fragmentShader:A,uniforms:z,depthTest:!1,depthWrite:!1,blending:q5,toneMapped:!1}),I=F(IZ,{uTex:{value:null},uTexel:{value:new x7},uThreshold:{value:1},uKnee:{value:0.6}}),q=F(kZ,{uTex:{value:null},uTexel:{value:new x7}}),G=F(TZ,{uTex:{value:null},uTexel:{value:new x7},uWeight:{value:1}});G.blending=d5,G.blendEquation=L2,G.blendSrc=Z5,G.blendDst=Z5,G.transparent=!0;let P=F(SZ,{uScene:{value:null},uBloom:{value:null},uBloomStrength:{value:0},uSunUv:{value:new x7(0.5,0.5)},uSunOn:{value:0},uAspect:{value:1.7777777777777777},uFlare:{value:1},uTime:{value:0},uVignette:{value:0.34}},zZ);P.toneMapped=!0;let k=new i,T=new i;function V(){for(let v of _)v.dispose();if(_=[],!K.bloom||!K.post||U)return;let A=K.tier==="high"?6:5,z=M,h=J;for(let v=0;v<A;v++)if(z=Math.max(2,Math.floor(z/2)),h=Math.max(2,Math.floor(h/2)),_.push(new F3(z,h,{...B,depthBuffer:!1})),Math.min(z,h)<=8)break}function S(A,z){W.material=A,D.setRenderTarget(z),D.render(H,Z)}return{render(A,z,h,v){let u=D.autoClear;if(D.autoClear=!0,D.setRenderTarget(O),X.mode==="pass")X.begin("scene");if(D.render(z,h),X.mode==="pass")X.end(),X.begin("post");let t=D.info.autoReset;D.info.autoReset=!1,D.autoClear=!1;let d=_.length;if(d>0){I.uniforms.uTex.value=O.texture,I.uniforms.uTexel.value.set(1/M,1/J),S(I,_[0]);for(let c=1;c<d;c++){let o=_[c-1];q.uniforms.uTex.value=o.texture,q.uniforms.uTexel.value.set(1/o.width,1/o.height),S(q,_[c])}for(let c=d-2;c>=0;c--){let o=_[c+1];G.uniforms.uTex.value=o.texture,G.uniforms.uTexel.value.set(1/o.width,1/o.height),G.uniforms.uWeight.value=1,S(G,_[c])}}let x=P.uniforms;x.uScene.value=O.texture,x.uBloom.value=d>0?_[0].texture:null,x.uBloomStrength.value=d>0?0.36/d:0,x.uAspect.value=M/J,x.uTime.value=v.time,h.getWorldDirection(T);let j=T.x*Y.x+T.y*Y.y+T.z*Y.z,l=0;if(j>0.05){k.set(h.position.x+Y.x*1000,h.position.y+Y.y*1000,h.position.z+Y.z*1000).project(h);let c=Math.max(Math.abs(k.x),Math.abs(k.y));l=1-Math.min(Math.max((c-0.9)/0.1,0),1),x.uSunUv.value.set(k.x*0.5+0.5,k.y*0.5+0.5)}if(x.uSunOn.value=l,x.uFlare.value=K.post?1:0,S(P,null),X.mode==="pass")X.end();D.info.autoReset=t,D.autoClear=u},setSize(A,z,h){let v=Math.max(2,Math.floor(A*h)),u=Math.max(2,Math.floor(z*h));if(v===M&&u===J&&_.length>0===(K.bloom&&K.post&&!U))return;M=v,J=u,O.setSize(M,J),V()},setQuality(A){let z=E(A);if(K=A,O.samples!==z)O.dispose(),O=new F3(M,J,{...B,depthBuffer:!0,samples:z});V()},dispose(){O.dispose();for(let A of _)A.dispose();_=[],I.dispose(),q.dispose(),G.dispose(),P.dispose(),Q.dispose()}}}var ZK=(D,$)=>{let Y=new iY({canvas:D,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance",stencil:!1});if(!Y.capabilities.isWebGL2)throw Error("WebGL2 is required");Y.outputColorSpace=q0,Y.toneMapping=v3.render.toneMapping==="agx"?n0:c0,Y.toneMappingExposure=v3.render.exposure,Y.shadowMap.enabled=$.shadows,Y.shadowMap.type=S2,Y.setClearColor(new A7(15185292),1);let X=WK(Y,typeof location<"u"?QK(location.search):"off"),N=new y2,K=new $5(v3.camera.fov,1.7777777777777777,v3.camera.near,v3.camera.far);K.position.set(0,2,-30),K.lookAt(0,1,0);let M=s5(),J=new B4(new A7(1,0.75,0.5),7.5);J.castShadow=$.shadows,J.shadow.mapSize.set($.shadowMapSize,$.shadowMapSize);let L=J.shadow.camera;L.left=-RD,L.right=RD,L.top=RD,L.bottom=-RD,L.near=1,L.far=x4*2,L.updateProjectionMatrix(),J.shadow.bias=-0.0005,J.shadow.normalBias=0.02,J.shadow.radius=2.2,N.add(J,J.target);let Q=new U4(new A7(0.62,0.76,1),new A7(1,0.7,0.46),1.25);N.add(Q),N.fog=new t0(new A7(0.78,0.42,0.27),0.0013);let H=new i(M.x,M.y,M.z).normalize(),Z=new i(0,1,0).cross(H).normalize(),W=new i().crossVectors(H,Z).normalize(),B=new i,C=null,R=null,U=1,E=1,O=1,_=null,F=[],I=[],q=(V)=>{V.preventDefault();for(let S of F)S()},G=()=>{U=E=0,T.resize();for(let V of I)V()};D.addEventListener("webglcontextlost",q,!1),D.addEventListener("webglcontextrestored",G,!1);let P=Y.getContext(),k={halfFloatRT:BX(Y,0),msaaHalfFloat:BX(Y,4),floatLinear:Y.extensions.has("OES_texture_float_linear"),timerQuery:Y.extensions.has("EXT_disjoint_timer_query_webgl2"),maxTextureSize:Y.capabilities.maxTextureSize,maxSamples:Y.capabilities.maxSamples,renderer:(()=>{let V=P.getExtension("WEBGL_debug_renderer_info");return String(V?P.getParameter(V.UNMASKED_RENDERER_WEBGL):P.getParameter(P.RENDERER))})()},T={caps:k,gl:Y,scene:N,camera:K,sun:J,hemi:Q,sunDirection:M,quality:$,setPostChain(V){if(C&&C!==V)C.dispose();if(V!==R)R=null;C=V,C?.setSize(U,E,O)},setQuality(V){if(T.quality=V,Y.shadowMap.enabled=V.shadows,J.castShadow=V.shadows,J.shadow.mapSize.x!==V.shadowMapSize)J.shadow.mapSize.set(V.shadowMapSize,V.shadowMapSize),J.shadow.map?.dispose(),J.shadow.map=null;R?.setQuality(V),T.resize()},resize(){let V=Math.max(1,D.clientWidth||window.innerWidth),S=Math.max(1,D.clientHeight||window.innerHeight),A=_??Math.min(window.devicePixelRatio||1,T.quality.dprCap);if(V===U&&S===E&&A===O)return;U=V,E=S,O=A,Y.setPixelRatio(O),Y.setSize(V,S,!1),K.aspect=V/S,K.updateProjectionMatrix(),C?.setSize(V,S,O)},render(V,S){let A=2*RD/J.shadow.mapSize.x;B.set(S.x,S.y+1.3,S.z);let z=Math.round(B.dot(Z)/A)*A,h=Math.round(B.dot(W)/A)*A,v=B.dot(H);if(B.set(Z.x*z+W.x*h+H.x*v,Z.y*z+W.y*h+H.y*v,Z.z*z+W.z*h+H.z*v),J.target.position.copy(B),J.position.set(B.x+H.x*x4,B.y+H.y*x4,B.z+H.z*x4),J.target.updateMatrixWorld(),X.mode==="mesh")X.hookScene(N);if(C)C.render(Y,N,K,V);else Y.setRenderTarget(null),Y.render(N,K);X.poll()},setDprOverride(V){_=V===null?null:Math.max(0.5,Math.min(V,4)),T.resize()},gpuTimes(){return X.supported?X.read():null},onContextLost(V){F.push(V)},onContextRestored(V){I.push(V)},stats(){return{calls:Y.info.render.calls,triangles:Y.info.render.triangles,textures:Y.info.memory.textures,programs:Y.info.programs?.length??0}},dispose(){D.removeEventListener("webglcontextlost",q,!1),D.removeEventListener("webglcontextrestored",G,!1),C?.dispose(),Y.dispose()}};T.resize();{if(!k.halfFloatRT)console.warn("[skim] RGBA16F not renderable: 8-bit post chain (no HDR bloom)");R=wZ(Y,$,M,X,k.halfFloatRT),T.setPostChain(R)}return T};var g4=1.117,jZ=0.0005,vZ=7411,qD=512,FX=8,GK=`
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
  vec2 uv = vec2(atan(dir.x, dir.z) * 0.15915494 + uSkyCloudRot, el * ${(1/g4).toFixed(6)});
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
`,fZ=`
precision highp float;
precision highp sampler2D;
${GK}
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
  for (int i = 0; i < ${qD}; i++) {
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
  float el = vUv.y * ${g4.toFixed(4)};
  vec3 d = vec3(sin(az) * cos(el), sin(el), cos(az) * cos(el));
  float fadeTop = smoothstep(${g4.toFixed(4)}, ${(g4-0.12).toFixed(4)}, el);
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
`,yZ=(D)=>Math.min(1,Math.max(0,D));function bZ(){let D=G3(vZ),$=s5(),Y=Math.atan2($.x,$.z),X=new Float32Array(qD*2*4),N=0,K=Math.PI/180,M=(Z,W,B,C,R,U,E)=>{if(N>=qD)return;let O=Math.cos(W),_=N*4;X[_]=Math.sin(Z)*O,X[_+1]=Math.sin(W),X[_+2]=Math.cos(Z)*O,X[_+3]=B;let F=(qD+N)*4;X[F]=C,X[F+1]=R,X[F+2]=U,X[F+3]=E,N++},J=(Z,W,B,C,R,U)=>{let E=Math.atan2(Math.sin(Z-Y),Math.cos(Z-Y)),O=B/2+7*K;if(Math.abs(E)<O&&W<24*K)E=(E<0?-1:1)*O,Z=Y+E;let _=D(),F=D()*0.6-0.3;for(let q=0;q<U;q++){let G=(q+0.5)/U*2-1+(D()-0.5)*(1.2/U),P=Math.max(0,1-Math.pow(Math.abs(G-F),1.6)),k=C*(0.27+0.3*P)*(0.85+0.3*D()),T=W+k*0.5+P*C*0.38*D();M(Z+G*B*0.5/Math.cos(T),T,k,W,R,_,C)}let I=U>=7?3:1;for(let q=0;q<I;q++){let G=F+(D()-0.5)*0.45,P=C*(0.34+0.12*D()),k=W+C*(0.55+0.25*D());M(Z+G*B*0.5/Math.cos(k),k,P,W,R,_,C)}},L=14;for(let Z=0;Z<L;Z++){let W=(Z+0.15+D()*0.7)/L*Math.PI*2;J(W,(7+D()*12)*K,(14+D()*12)*K,(6.5+D()*5)*K,0.1+D()*0.16,10+Math.floor(D()*4))}let Q=9;for(let Z=0;Z<Q;Z++){let W=(Z+D()*0.9)/Q*Math.PI*2;J(W,(2.4+D()*3.6)*K,(15+D()*16)*K,(1+D()*1)*K,0.5+D()*0.2,12+Math.floor(D()*4))}for(let Z=0;Z<26;Z++){let W=D()*Math.PI*2,B=(6+D()*D()*34)*K,C=(1.6+D()*2.2)*K,R=yZ(0.42-B*0.8+D()*0.15),U=2+D()*0.99,E=2+Math.floor(D()*3);for(let O=0;O<E;O++)M(W+O*C*1.3/Math.cos(B),B+(D()-0.5)*C*0.4,C*(1-O*0.15),B-C*0.8,R,U,C*2)}let H=4;for(let Z=0;Z<H;Z++){let W=(Z+0.2+D()*0.6)/H*Math.PI*2+0.5;J(W,(25+D()*12)*K,(20+D()*14)*K,(8+D()*5)*K,0.03+D()*0.06,8+Math.floor(D()*2))}return{data:X,count:N}}function hZ(){let D=s5(),$=new F3(2048,512,{type:x3,format:q3,minFilter:Z3,magFilter:Z3,wrapS:Q2,wrapT:n5,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),Y={uSunDir:{value:new i(D.x,D.y,D.z)},uSunColor:{value:new A7(1,0.78,0.52).multiplyScalar(6)},uSkyZenith:{value:new A7(0.1,0.25,0.42)},uSkyMid:{value:new A7(0.46,0.4,0.42)},uSkyHorizon:{value:new A7(0.82,0.385,0.215)},uSkyHaze:{value:new A7(0.84,0.44,0.27)},uSkyGlow:{value:new A7(1,0.48,0.18)},uSkyCloudTex:{value:$.texture},uSkyCloudRot:{value:0}};return{glsl:GK,uniforms:Y,cloudTarget:$}}function EK(){let D=hZ(),$=null,Y=null,X=null,N=null,K=null,M=new U2(-1,1,1,-1,0,1);async function J(){for(let Q=0;Q<FX;Q++)L(Q,Q+1),Y?.renderer.gl.getContext().flush(),await new Promise((H)=>setTimeout(H,0))}function L(Q=0,H=FX){if(!Y||!K)return;let Z=Y.renderer.gl,W=D.cloudTarget,B=Z.getRenderTarget(),C=Z.autoClear;Z.autoClear=!1;let R=Math.ceil(W.width/FX);W.scissorTest=!0;for(let U=Q;U<H;U++)W.scissor.set(U*R,0,Math.min(R,W.width-U*R),W.height),Z.setRenderTarget(W),Z.render(K,M);W.scissorTest=!1,W.scissor.set(0,0,W.width,W.height),Z.setRenderTarget(B),Z.autoClear=C}return{name:"sky",shader:D,async init(Q){Y=Q;let Z=Q.quality.tier==="low"?1536:Q.quality.tier==="high"?4096:2560;if(D.cloudTarget.setSize(Z,Z/4),Q.renderer.caps&&!Q.renderer.caps.halfFloatRT)D.cloudTarget.texture.type=B3;let W=bZ();X=new J5(W.data,qD,2,q3,P5),X.minFilter=_5,X.magFilter=_5,X.generateMipmaps=!1,X.needsUpdate=!0,N=new U3({uniforms:{...D.uniforms,uPuffs:{value:X},uPuffCount:{value:W.count}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:fZ,depthTest:!1,depthWrite:!1,blending:q5,toneMapped:!1}),N.uniforms.uSkyCloudTex={value:null},K=new y2;let B=new t7(new h2(2,2),N);B.frustumCulled=!1,K.add(B),await J();let C=new U3({side:c3,depthWrite:!1,depthTest:!1,uniforms:{...D.uniforms},vertexShader:`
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
          }`});$=new t7(new XD(1,32,16),C),$.frustumCulled=!1,$.renderOrder=-1000,Q.scene.add($)},update(Q,H){D.uniforms.uSkyCloudRot.value=H.time*jZ*0.15915494},onContextRestored(){L()},dispose(){if($&&Y)Y.scene.remove($),$.geometry.dispose(),$.material.dispose();if(K)K.children[0]?.geometry.dispose();N?.dispose(),X?.dispose(),D.cloudTarget.dispose(),$=null,K=null,N=null,X=null}}}var R2=-46,_D=44,CK=84,u4=_D+CK;function m4(D,$,Y){let X=Math.imul(D,374761393)+Math.imul($,668265263)+Math.imul(Y,1442695041)|0;return X=Math.imul(X^X>>>13,1274126177),X^=X>>>16,(X>>>0)/4294967296}function RX(D,$,Y,X=0){let N=Math.floor(D),K=Math.floor($),M=D-N,J=$-K;M=M*M*(3-2*M),J=J*J*(3-2*J);let L=(B)=>X>0?(B%X+X)%X:B,Q=m4(L(N),L(K),Y),H=m4(L(N+1),L(K),Y),Z=m4(L(N),L(K+1),Y),W=m4(L(N+1),L(K+1),Y);return Q+(H-Q)*M+(Z-Q)*J+(Q-H-Z+W)*M*J}function q2(D,$,Y,X=4){let N=0.5,K=0,M=0;for(let J=0;J<X;J++)K+=N*RX(D,$,Y+J*17),M+=N,D=D*2.03+11.3,$=$*2.03+7.7,N*=0.5;return K/M}function xZ(D,$){let X=new Float32Array(65536),N=new Float32Array(65536),K=G3(D^20905),M=new Float32Array(65536);for(let Q=0;Q<65536;Q++)M[Q]=K();for(let Q=0;Q<256;Q++)for(let H=0;H<256;H++){let Z=H/256,W=Q/256,B=0,C=0,R=0.5;for(let O=0,_=4;O<5;O++,_*=2)B+=R*RX(Z*_,W*_,D+O*31,_),R*=0.5;R=0.5;for(let O=0,_=3;O<4;O++,_*=2)C+=R*RX(Z*_,W*_,D+200+O*13,_),R*=0.5;let U=Q*256+H,E=(M[U]*2+M[Q*256+(H+1)%256]+M[(Q+1)%256*256+H])/4;X[U]=B*0.75+E*0.2,N[U]=C/0.9375}let J=new Uint8Array(262144);for(let Q=0;Q<256;Q++)for(let H=0;H<256;H++){let Z=Q*256+H,W=X[Q*256+(H+1)%256]-X[Q*256+(H+256-1)%256],B=X[(Q+1)%256*256+H]-X[(Q+256-1)%256*256+H];J[Z*4]=I6(128+W*420,0,255),J[Z*4+1]=I6(128+B*420,0,255),J[Z*4+2]=I6(N[Z]*255,0,255),J[Z*4+3]=M[Z]*255}let L=new J5(J,256,256,q3,B3);return L.wrapS=L.wrapT=Q2,L.minFilter=n3,L.magFilter=Z3,L.generateMipmaps=!0,L.anisotropy=$,L.needsUpdate=!0,L}class qX{pos=[];col=[];sway=[];nrm=[];tri(D,$,Y,X,N=0,K=N,M=N,J=0,L,Q,H){if(this.pos.push(D.x,D.y,D.z,$.x,$.y,$.z,Y.x,Y.y,Y.z),L&&Q&&H)this.nrm.push(L.x,L.y,L.z,Q.x,Q.y,Q.z,H.x,H.y,H.z);else{let Z=$.x-D.x,W=$.y-D.y,B=$.z-D.z,C=Y.x-D.x,R=Y.y-D.y,U=Y.z-D.z,E=W*U-B*R,O=B*C-Z*U,_=Z*R-W*C,F=Math.hypot(E,O,_)||1;E/=F,O/=F,_/=F,this.nrm.push(E,O,_,E,O,_,E,O,_)}for(let Z=0;Z<3;Z++)this.col.push(X[0],X[1],X[2]);this.sway.push(N,J,K,J,M,J)}quad(D,$,Y,X,N,K=0,M=0){this.tri(D,$,Y,N,K,K,K,M),this.tri(D,Y,X,N,K,K,K,M)}box(D,$,Y,X,N,K,M,J,L=0,Q=0,H=0){let Z=new w7().makeRotationY(M);if(L!==0)Z.multiply(new w7().makeRotationX(L));let W=(R,U,E)=>new i(R*X*0.5,U*N*0.5,E*K*0.5).applyMatrix4(Z).add(new i(D,$,Y)),B=[W(-1,-1,-1),W(1,-1,-1),W(1,1,-1),W(-1,1,-1),W(-1,-1,1),W(1,-1,1),W(1,1,1),W(-1,1,1)],C=(R,U,E,O)=>this.quad(B[R],B[U],B[E],B[O],J,Q,H);C(4,5,6,7),C(1,0,3,2),C(5,1,2,6),C(0,4,7,3),C(7,6,2,3),C(0,1,5,4)}build(){let D=new K3;return D.setAttribute("position",new c7(this.pos,3)),D.setAttribute("color",new c7(this.col,3)),D.setAttribute("aSway",new c7(this.sway,2)),D.setAttribute("normal",new c7(this.nrm,3)),D.computeBoundingSphere(),D}}var z3=(D,$)=>[D[0]*$,D[1]*$,D[2]*$],k0=(D,$,Y)=>[D[0]+($[0]-D[0])*Y,D[1]+($[1]-D[1])*Y,D[2]+($[2]-D[2])*Y];function gZ(D,$,Y,X,N,K){let M=(7.5+$()*4.5)*K,J=$()*Math.PI*2,L=(0.5+$()*2)*K,Q=$()*6.283,H=7,Z=6,W=(O)=>new i(Y+Math.cos(J)*L*O*O,X-0.3+(M+0.3)*O,N+Math.sin(J)*L*O*O),B=(O)=>K*(0.24-0.11*O+0.1*Math.max(0,1-O*7)),C=[0.085,0.06,0.045];for(let O=0;O<7;O++){let _=O/7,F=(O+1)/7,I=W(_),q=W(F),G=B(_),P=B(F),k=z3(C,O%2?0.82:1);for(let T=0;T<6;T++){let V=T/6*Math.PI*2,S=(T+1)/6*Math.PI*2,A=(x,j,l)=>new i(x.x+Math.cos(l)*j,x.y,x.z+Math.sin(l)*j),z=_*_*0.25,h=F*F*0.25,v=A(I,G,V),u=A(I,G,S),t=A(q,P,S),d=A(q,P,V);D.tri(v,t,u,k,z,h,z,Q),D.tri(v,d,t,k,z,h,h,Q)}}let R=W(1),U=12+Math.floor($()*4),E=7;for(let O=0;O<U;O++){let _=O/U*Math.PI*2+$()*0.5,F=$(),I=-0.35+1.45*F*F+0.25*$(),G=(3+$()*1.3)*K/E,P=0.13+$()*0.1,k=(0.85+$()*0.3)*K,T=k0([0.012,0.022,0.008],[0.03,0.046,0.012],$()),V=I<-0.1?k0(T,[0.1,0.07,0.03],0.6):T,S=new i(-Math.sin(_),0,Math.cos(_)),A=[R.clone()];for(let z=1;z<=E;z++){let h=new i(Math.cos(I)*Math.cos(_),Math.sin(I),Math.cos(I)*Math.sin(_));A.push(A[z-1].clone().addScaledVector(h,G)),I-=P*(0.55+0.22*z)}for(let z=0;z<E;z++){let h=A[z],v=A[z+1],u=h.clone().add(v).multiplyScalar(0.5),t=v.clone().sub(h).normalize(),d=k*Math.pow(Math.sin(Math.PI*(z+0.75)/(E+0.7)),0.7),x=0.35+0.65*z/E,j=0.35+0.65*(z+1)/E;for(let l of[-1,1])for(let c=0;c<2;c++){let o=c===0?h:u,a=c===0?u:v,U6=o.clone().add(a).multiplyScalar(0.5).addScaledVector(S,l*d*0.8).addScaledVector(t,d*0.3);U6.y-=d*0.55,D.tri(o,a,U6,V,x,j,j+0.15,Q)}}}}function HK(D,$,Y,X,N,K){let M=k0([0.03,0.05,0.02],[0.09,0.1,0.035],$()),J=0.55+$()*0.35,L=Math.floor($()*1000),Q=(W)=>{let B=K*(0.75+0.5*q2(W.x*2+W.y*3+5,W.z*2-W.y+9,L,2));return new i(Y+W.x*B,X+Math.max(W.y,-0.2)*B*J,N+W.z*B)},H=[new i(1,0,0),new i(-1,0,0),new i(0,1,0),new i(0,-1,0),new i(0,0,1),new i(0,0,-1)],Z=[[0,2,4],[4,2,1],[1,2,5],[5,2,0],[4,3,0],[1,3,4],[5,3,1],[0,3,5]];for(let W of Z){let B=H[W[0]],C=H[W[1]],R=H[W[2]];if(B.y<0||C.y<0||R.y<0)continue;let U=B.clone().add(C).normalize(),E=C.clone().add(R).normalize(),O=R.clone().add(B).normalize();for(let[_,F,I]of[[B,U,O],[U,C,E],[O,E,R],[U,E,O]])D.tri(Q(_),Q(F),Q(I),z3(M,0.8+0.4*$()),0.04,0.04,0.04,L,_,F,I)}}function UK(D,$,Y,X,N,K,M,J,L){let Q=new w7().makeRotationY(J),H=(E,O,_)=>new i(E,O,_).applyMatrix4(Q).add(new i($,Y,X)),Z=H(-N/2,0,K/2),W=H(N/2,0,K/2),B=H(N/2,0,-K/2),C=H(-N/2,0,-K/2),R=H(-N/2,M,0),U=H(N/2,M,0);D.quad(Z,W,U,R,L),D.quad(B,C,R,U,z3(L,0.85)),D.tri(W,B,U,z3(L,0.7)),D.tri(C,Z,R,z3(L,0.7))}function uZ(D,$,Y,X,N,K){let M=7+$()*5,J=5.5+$()*2,L=3+$()*1.6,Q=1+$()*1.2,H=[[0.34,0.3,0.25],[0.17,0.23,0.26],[0.36,0.23,0.15],[0.24,0.26,0.2],[0.38,0.34,0.29]],Z=[[0.16,0.085,0.06],[0.09,0.09,0.1],[0.2,0.12,0.08]],W=H[Math.floor($()*H.length)],B=Z[Math.floor($()*Z.length)],C=new w7().makeRotationY(K),R=(P,k)=>new i(P,0,k).applyMatrix4(C),U=[0.16,0.115,0.085];for(let P of[-1,1])for(let k of[-1,1]){let T=R(P*(M/2-0.4),k*(J/2-0.4));D.box(Y+T.x,X+Q/2-0.5,N+T.z,0.3,Q+1,0.3,K,U)}D.box(Y,X+Q+L/2,N,M,L,J,K,W),UK(D,Y,X+Q+L,N,M+0.9,J+0.9,1.5+$()*0.9,K,B);let E=R(0,J/2+1.1);D.box(Y+E.x,X+Q-0.08,N+E.z,M,0.16,2.2,K,U);let O=R(0,J/2+2.15);D.box(Y+O.x,X+Q+0.95,N+O.z,M,0.08,0.08,K,[0.4,0.38,0.34]);let _=R(M*0.5+1.6,-0.6);D.box(Y+_.x,X+Q+L*0.4,N+_.z,3.2,L*0.8,J*0.7,K,z3(W,0.9)),UK(D,Y+_.x,X+Q+L*0.8,N+_.z,3.9,J*0.7+0.7,1,K,B);let F=R(0,J/2+1);D.box(Y+F.x,X+Q+L-0.25,N+F.z,M*0.9,0.1,2.3,K,z3(B,1.2),0.16);for(let P=0;P<=4;P++){let k=R((P/4-0.5)*(M-0.1),J/2+2.15);D.box(Y+k.x,X+Q+0.48,N+k.z,0.08,0.95,0.08,K,[0.4,0.38,0.34])}let I=R(0,J/2+0.02);D.box(Y+I.x,X+Q+L-0.14,N+I.z,M+0.1,0.28,0.1,K,z3(W,0.45)),D.box(Y,X+Q+0.1,N,M+0.06,0.2,J+0.06,K,z3(W,0.5));let q=R(-M*0.28,-J*0.2);D.box(Y+q.x,X+Q+L+1.3,N+q.z,0.7,1.6,0.7,K,z3(B,1.4));let G=3+Math.floor($()*2);for(let P=0;P<G;P++){let k=((P+0.5)/G-0.5)*(M-1.2),T=R(k,J/2+0.03),V=$()<0.4,S=P===1;D.box(Y+T.x,X+Q+(S?1.05:1.55),N+T.z,S?1:1.3,S?2.1:1.1,0.06,K,V?[1.6,0.95,0.4]:[0.03,0.04,0.06]);let A=R(k,J/2+0.01);if(D.box(Y+A.x,X+Q+(S?1.08:1.55),N+A.z,S?1.25:1.55,S?2.25:1.35,0.05,K,[0.42,0.4,0.36]),!S){let z=R(k,J/2+0.12);D.box(Y+z.x,X+Q+0.92,N+z.z,1.6,0.07,0.22,K,[0.42,0.4,0.36])}}}function p4(D,$,Y,X,N){let K=new w7().makeRotationY(N),M=(q,G)=>new i(q,0,G).applyMatrix4(K),J=[0.3,0.24,0.18],L=[0.2,0.36,0.42],Q=[0.52,0.5,0.46],H=2.3;for(let q of[-1,1])for(let G of[-1,1]){let P=M(q*1.45,G*1.45);D.box($+P.x,Y+1.15-0.4,X+P.z,0.2,3.0999999999999996,0.2,N,J)}for(let q of[-1,1]){let G=M(0,q*1.45);D.box($+G.x,Y+1.15,X+G.z,3.4,0.1,0.1,N,J,0)}D.box($,Y+2.3,X,3.9,0.18,3.9,N,J);let Z=M(0,-0.45);D.box($+Z.x,Y+2.3+1.15,X+Z.z,2.7,2.2,2.5,N,L);let W=M(0,0.82);D.box($+W.x,Y+2.3+1.5,X+W.z,2.2,0.7,0.06,N,[0.06,0.09,0.12]),D.box($+Z.x,Y+2.3+2.4,X+Z.z+0.2,3.7,0.14,3.9,N,Q,0.07);let B=M(0,1.9);D.box($+B.x,Y+2.3+0.95,X+B.z,3.9,0.07,0.07,N,Q);for(let q of[-1,1]){let G=M(q*1.9,1.9);D.box($+G.x,Y+2.3+0.5,X+G.z,0.08,0.95,0.08,N,Q)}let C=5.4,R=Math.atan2(2.3,C*0.94),U=M(-1.95-C*Math.cos(R)/2,1.2),E=new w7().makeRotationY(N).multiply(new w7().makeRotationZ(R)),O=(q,G,P)=>new i(q,G,P).applyMatrix4(E).add(new i($+U.x,Y+1.15,X+U.z)),_=(q,G,P,k,T)=>{let V=C/2,S=O(-V,G,P),A=O(V,G,P),z=O(V,G,k),h=O(-V,G,k),v=O(-V,q,P),u=O(V,q,P),t=O(V,q,k),d=O(-V,q,k);D.quad(S,h,z,A,T),D.quad(v,u,t,d,z3(T,0.7)),D.quad(v,S,A,u,z3(T,0.8)),D.quad(h,d,t,z,z3(T,0.8))};_(-0.08,0.02,-0.6,0.6,J),_(0.85,0.92,-0.62,-0.56,Q),_(0.85,0.92,0.56,0.62,Q);let F=M(1.2,-1.4);D.box($+F.x,Y+2.3+3.6,X+F.z,0.06,2.6,0.06,N,Q);let I=M(1.65,-1.4);D.box($+I.x,Y+2.3+4.55,X+I.z,0.85,0.5,0.03,N,[0.95,0.2,0.08],0,0.45,1.3)}function OX(D,$,Y,X,N,K,M,J,L,Q){let W=N-Y,B=K-X,C=Math.hypot(W,B),R=W/C,U=B/C,E=[];for(let I=0;I<=44;I++)for(let q=0;q<=10;q++){let G=I/44,P=q/10*2-1,k=(q2(G*4,$*3.1,$)-0.5)*M*0.6,T=Y+W*G-U*(P*M*0.5+k),V=X+B*G+R*(P*M*0.5+k),S=u6(0,L,G)*Math.pow(u6(1,1-Q,G),0.7),A=Math.pow(Math.max(0,1-P*P),1.3),z=q2(G*6+3,P*1.6+5,$+7,4),h=q2(G*1.7+9,0.5,$+3,2);E.push(new i(T,J*S*A*(0.25+0.7*z+0.6*h)-1.5,V))}let O=(I,q)=>E[I6(I,0,44)*11+I6(q,0,10)],_=[];for(let I=0;I<=44;I++)for(let q=0;q<=10;q++){let G=O(I+1,q).clone().sub(O(I-1,q)),k=O(I,q+1).clone().sub(O(I,q-1)).cross(G).normalize();if(k.y<0)k.negate();_.push(k)}let F=(I,q)=>_[I*11+q];for(let I=0;I<44;I++)for(let q=0;q<10;q++){let G=O(I,q),P=O(I+1,q),k=O(I+1,q+1),T=O(I,q+1),V=q2(I*0.35,q*0.5,$+99,3),S=k0([0.055,0.075,0.04],[0.12,0.11,0.06],V);D.tri(G,k,P,S,0,0,0,0,F(I,q),F(I+1,q+1),F(I+1,q)),D.tri(G,T,k,S,0,0,0,0,F(I,q),F(I,q+1),F(I+1,q+1))}}function BK(){let D=null,$=[],Y=[],X={value:0},N=null,K=null,M=0,J={height:0,normal:{x:0,y:1,z:0},velocity:{x:0,y:0,z:0},foam:0,breaking:0,depth:0,wetness:0,seabed:0},L=[],Q=[];function H(T,V,S,A,z,h=0,v=1){let u=s5(),t=Math.hypot(u.x,u.z),d=-u.x/t,x=-u.z/t,j=-x*S,l=d*S,c=(o,a)=>{let U6=T+d*A*o+j*a,s=V+x*A*o+l*a;return[U6,R(U6,s)+0.03+0.05*Math.min(A/30,1),s,z+(h-z)*o]};for(let o=0;o<v;o++){let a=o/v,U6=(o+1)/v,s=[c(a,-1),c(a,1),c(U6,1),c(U6,-1)];for(let e of[0,1,2,0,2,3]){let p=s[e];L.push(p[0],p[1],p[2]),Q.push(0.05,0.03,0.06,p[3])}}}let Z=new w7,W=new i,B=new i,C=new i;function R(T,V){let S=D.water.seabedAt(T,V);if(V>=R2)return S;let A=u6(R2,R2-34,V),z=q2(T*0.021+40,V*0.034+9,11),h=q2(T*0.0062+3,V*0.0105+17,23,3),v=u6(-105,-320,V);return S+A*(0.6+7.5*z*h)+v*(5+30*h)}function U(T,V){if(V>=R2)return 0;let S=u6(R2-4,R2-30,V),A=q2(T*0.021+40,V*0.034+9,11),z=u6(-95,-170,V);return I6(S*u6(0.38,0.62,A)+z,0,1)}function E(T){let V=[],S=[];for(let l=-1500;l<-700;l+=100)V.push(l);for(let l=-700;l<-60;l+=20)V.push(l);for(let l=-60;l<60;l+=2)V.push(l);for(let l=60;l<700;l+=20)V.push(l);for(let l=700;l<=1500;l+=100)V.push(l);for(let l=-340;l<-50;l+=10)S.push(l);for(let l=-50;l<-14;l+=3)S.push(l);for(let l=-14;l<30;l+=1)S.push(l);for(let l=30;l<=130;l+=5)S.push(l);let A=V.length,z=S.length,h=new Float32Array(A*z*3),v=new Float32Array(A*z);for(let l=0;l<z;l++)for(let c=0;c<A;c++){let o=(l*A+c)*3;h[o]=V[c],h[o+1]=R(V[c],S[l]),h[o+2]=S[l],v[l*A+c]=U(V[c],S[l])}let u=[];for(let l=0;l<z-1;l++)for(let c=0;c<A-1;c++){let o=l*A+c,a=o+1,U6=o+A,s=U6+1;u.push(o,U6,a,a,U6,s)}let t=new K3;t.setAttribute("position",new c7(h,3)),t.setAttribute("aVeg",new c7(v,1)),t.setIndex(u),t.computeVertexNormals();let d=xZ(T.seed*0+1337,Math.min(T.quality.tier==="low"?2:8,T.renderer.gl.capabilities.getMaxAnisotropy()));Y.push(d);let x=new G5({color:new A7(1,1,1),roughness:0.95,metalness:0,fog:!1});x.onBeforeCompile=(l)=>{Object.assign(l.uniforms,T.water.shader.uniforms,T.sky.uniforms,{uSandTex:{value:d}}),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute float aVeg;
varying vec3 vSandWorld;
varying vec3 vSandNrm;
varying float vVeg;`).replace("#include <project_vertex>",`#include <project_vertex>
vSandWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
vSandNrm = normalize(mat3(modelMatrix) * normal);
vVeg = aVeg;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
          ${T.water.shader.glsl}
          ${T.sky.glsl}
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
          #include <opaque_fragment>`)},x.customProgramCacheKey=()=>"skim-sand-v1";let j=new t7(t,x);return j.receiveShadow=!0,j.frustumCulled=!1,j}function O(T){let V=new G5({vertexColors:!0,roughness:0.92,metalness:0,side:V3,fog:!1});return V.onBeforeCompile=(S)=>{Object.assign(S.uniforms,T.sky.uniforms,{uSceneTime:X}),S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aSway;
uniform float uSceneTime;
varying vec3 vScWorld;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          {
            float ph = aSway.y + uSceneTime * 1.15;
            transformed.x += sin(ph + position.y * 0.35) * 0.24 * aSway.x;
            transformed.z += cos(ph * 0.83 + position.x * 0.3) * 0.17 * aSway.x;
            transformed.y += sin(ph * 1.7 + position.x * 0.9) * 0.08 * aSway.x;
          }`).replace("#include <project_vertex>",`#include <project_vertex>
vScWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
${T.sky.glsl}
varying vec3 vScWorld;`).replace("#include <opaque_fragment>",`outgoingLight = skyFog(outgoingLight, vScWorld, cameraPosition);
outgoingLight = mix(outgoingLight, uSkyHaze * 0.92, smoothstep(40.0, 420.0, distance(vScWorld, cameraPosition)) * 0.42);
#include <opaque_fragment>`)},V.customProgramCacheKey=()=>"skim-scenery-v1",V}function _(T){let V=new qX,S=G3(90210);for(let[t,d]of[[-58,-25],[46,-27],[-260,-27],[250,-27]])H(t+1,d+1,2.2,2.5,0.55,0.55,1),H(t,d,1.9,20,0.5,0,4);p4(V,-58,R(-58,-25),-25,0.25),p4(V,46,R(46,-27),-27,-0.2),p4(V,-260,R(-260,-27),-27,0.1),p4(V,250,R(250,-27),-27,0);let A=(t,d,x)=>{gZ(V,S,t,R(t,d),d,x),H(t,d,0.3*x,26*x,0.5,0.35,5);let j=s5(),l=Math.hypot(j.x,j.z);H(t-j.x/l*24*x,d-j.z/l*24*x,2.6*x,14*x,0.4,0,3)},z=[[-84,9,1.15],[72,8,1.15],[-170,6,1],[150,6,1],[-20,3,1.05],[-330,5,0.95],[300,5,0.95]];for(let[t,d,x]of z)for(let j=0;j<d;j++)A(t+(S()-0.5)*60,-40-S()*26,x*(0.8+S()*0.45));for(let t=0;t<12;t++)A((S()-0.5)*1100,-52-S()*50,0.8+S()*0.4);let h=[-128,-96,-30,18,96,132,196,-215,-290,330];for(let t of h){let d=-66-S()*16,x=t+(S()-0.5)*10;uZ(V,S,x,R(x,d)+0.2,d,(S()-0.5)*0.5),H(x+2,d+2,6.5,4,0.6,0.6,1),H(x,d,5.5,22,0.55,0,4)}for(let t=0;t<150;t++){let d=(S()-0.5)*760,x=R2-8-S()*85;if(U(d,x)<0.3)continue;let j=1.2+S()*S()*4.5;if(HK(V,S,d,R(d,x)-0.1,x,j),S()<0.5)HK(V,S,d+j*(0.6+S()),R(d+j,x+1)-0.1,x+1,j*(0.5+S()*0.4))}for(let t=0;t<520;t++){let d=(S()-0.5)*520,x=R2-1-S()*S()*40;if(U(d,x)<0.15&&S()<0.75)continue;let j=R(d,x),l=4+Math.floor(S()*3),c=0.45+S()*0.6,o=k0([0.07,0.085,0.03],[0.2,0.17,0.07],S()),a=S()*6.283;for(let U6=0;U6<l;U6++){let s=S()*6.283,e=0.25+S()*0.45,p=d+(S()-0.5)*0.4,b=x+(S()-0.5)*0.4,G6=0.07;V.tri(new i(p-Math.sin(s)*0.07,j-0.05,b+Math.cos(s)*0.07),new i(p+Math.sin(s)*0.07,j-0.05,b-Math.cos(s)*0.07),new i(p+Math.cos(s)*e,j+c,b+Math.sin(s)*e),o,0,0,0.35,a)}}OX(V,5,-1050,-700,-760,420,330,64,0.3,0.35),OX(V,9,1150,-700,1000,330,340,56,0.3,0.35),OX(V,14,-1700,-640,1700,-690,520,62,0.04,0.04);let v=V.build(),u=new t7(v,O(T));return u.frustumCulled=!1,u}function F(T){let V=new qX,S=G3(4242+T.seed*0),A=s5(),z=Math.hypot(A.x,A.z),h=-A.x/z,v=-A.z/z,u=Math.min(1/Math.tan(Math.asin(A.y)),7),t=(e,p,b,G6)=>{let M6=G6*u,w6=-v*b,d6=h*b,n=R(e,p)+0.006,H6=R(e+h*M6,p+v*M6)+0.006,Z6=[[e-w6,n,p-d6,0.5],[e+w6,n,p+d6,0.5],[e+w6*0.6+h*M6,H6,p+d6*0.6+v*M6,0],[e-w6*0.6+h*M6,H6,p-d6*0.6+v*M6,0]];for(let Y6 of[0,1,2,0,2,3]){let N6=Z6[Y6];L.push(N6[0],N6[1],N6[2]),Q.push(0.05,0.035,0.05,N6[3])}},d=()=>{let e=S(),p=(S()-0.5)*(S()<0.6?36:110),b;if(e<0.34)b=-9.5+(S()+S()-1)*2.2+Math.sin(p*0.21)*1.1;else if(e<0.6)b=-21+(S()+S()-1)*3+Math.sin(p*0.13+2)*1.6;else b=-42+S()*46;return[p,b]},x=[[0.2,0.17,0.15],[0.36,0.3,0.25],[0.5,0.45,0.4],[0.12,0.11,0.11],[0.62,0.56,0.5]];for(let e=0;e<520;e++){let[p,b]=d(),G6=R(p,b),M6=0.012+S()*S()*0.05,w6=M6*(0.45+S()*0.4),d6=z3(x[Math.floor(S()*x.length)],0.8+S()*0.4),n=S()*6.283,H6=()=>0.75+S()*0.5,Z6=[];for(let J6=0;J6<4;J6++){let m=n+J6/4*Math.PI*2;Z6.push(new i(p+Math.cos(m)*M6*H6(),G6+w6*0.25,b+Math.sin(m)*M6*H6()))}let Y6=new i(p,G6+w6,b),N6=new i(p,G6-w6*0.3,b);for(let J6=0;J6<4;J6++)V.tri(Z6[J6],Y6,Z6[(J6+1)%4],d6),V.tri(Z6[(J6+1)%4],N6,Z6[J6],z3(d6,0.7));t(p,b,M6*0.9,w6)}let j=[[0.85,0.78,0.7],[0.8,0.62,0.55],[0.9,0.86,0.8],[0.7,0.55,0.42]];for(let e=0;e<170;e++){let[p,b]=d(),G6=R(p,b),M6=0.018+S()*0.03,w6=j[Math.floor(S()*j.length)],d6=S()*6.283,n=new i(p-Math.cos(d6)*M6*0.7,G6+0.002,b-Math.sin(d6)*M6*0.7),H6=new i(p,G6+M6*0.45,b),Z6=[];for(let Y6=0;Y6<=4;Y6++){let N6=d6+(Y6/4*2-1)*1.25;Z6.push(new i(p+Math.cos(N6)*M6,G6+0.002,b+Math.sin(N6)*M6))}for(let Y6=0;Y6<4;Y6++){let N6=z3(w6,Y6%2?0.82:1.05);V.tri(Z6[Y6],H6,Z6[Y6+1],N6)}V.tri(n,H6,Z6[0],z3(w6,0.8)),V.tri(Z6[4],H6,n,z3(w6,0.8)),t(p,b,M6*0.9,M6*0.45)}for(let e=0;e<46;e++){let[p,b]=d(),G6=4+Math.floor(S()*5),M6=k0([0.07,0.06,0.03],[0.16,0.12,0.04],S());for(let w6=0;w6<G6;w6++){let d6=S()*6.283,n=p+(S()-0.5)*0.12,H6=b+(S()-0.5)*0.12,Z6=0.008+S()*0.014,Y6=4,N6=0.05+S()*0.08;for(let J6=0;J6<Y6;J6++){let m=n+Math.cos(d6)*N6,K6=H6+Math.sin(d6)*N6,f=-Math.sin(d6)*Z6,R6=Math.cos(d6)*Z6,T6=R(n,H6)+0.004+Math.sin(J6/Y6*Math.PI)*0.012,b6=R(m,K6)+0.004+Math.sin((J6+1)/Y6*Math.PI)*0.012;V.quad(new i(n-f,T6,H6-R6),new i(n+f,T6,H6+R6),new i(m+f,b6,K6+R6),new i(m-f,b6,K6-R6),z3(M6,0.8+S()*0.4)),n=m,H6=K6,d6+=(S()-0.5)*1.5}}t(p,b,0.1,0.018)}let l=V.build();l.deleteAttribute("aSway");let c=new G5({vertexColors:!0,roughness:0.8,metalness:0,side:V3}),o=new t7(l,c);o.receiveShadow=!0,o.frustumCulled=!1;let a=new K3;a.setAttribute("position",new c7(L,3)),a.setAttribute("color",new c7(Q,4));let U6=new e0({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),s=new t7(a,U6);return s.frustumCulled=!1,s.renderOrder=1,[o,s]}function I(T){let V=new K3,S=0.19,A=0.29;V.setAttribute("position",new c7([-0.19,0,-0.29,0.19,0,-0.29,0.19,0,0.29,-0.19,0,0.29],3)),V.setIndex([0,2,1,0,3,2]),K=new C0(new Float32Array(u4*4),4),K.setUsage(f2),V.setAttribute("aFoot",K);let z=new U3({uniforms:{...T.sky.uniforms,uFootTime:X,uFootLit:{value:1}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,blending:d5,blendSrc:Z5,blendDst:c5,vertexShader:`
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
        ${T.sky.glsl}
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
        }`}),h=new L4(V,z,u4);h.instanceMatrix.setUsage(f2),h.frustumCulled=!1,h.renderOrder=2,Z.makeScale(0,0,0);for(let v=0;v<u4;v++)h.setMatrixAt(v,Z);return h}function q(T,V,S,A,z,h,v,u,t){if(!N||!K||!D)return;let d=0.2,x=D.water.seabedAt(V,S),j=-(D.water.seabedAt(V+d,S)-D.water.seabedAt(V-d,S))/(2*d),l=-(D.water.seabedAt(V,S+d)-D.water.seabedAt(V,S-d))/(2*d);B.set(j,1,l).normalize(),C.set(A,0,z),W.crossVectors(B,C).normalize(),C.crossVectors(W,B).normalize(),Z.makeBasis(W,B,C),Z.setPosition(V+B.x*0.012,x+0.012,S+B.z*0.012),N.setMatrixAt(T,Z),K.setXYZW(T,u,h?1:-1,v,t),N.instanceMatrix.needsUpdate=!0,K.needsUpdate=!0}function G(){if(!N||!K)return;Z.makeScale(0,0,0);for(let T=_D;T<u4;T++)N.setMatrixAt(T,Z),K.setXYZW(T,0,1,0,0);N.instanceMatrix.needsUpdate=!0,K.needsUpdate=!0,M=0}function P(T,V,S,A,z,h,v=1){if(!D)return;let u=D.water.sample(T,V,h,J);if(u.depth>0.03)return;let t=z?1:-1,d=A*0.1*t,x=-S*0.1*t;q(_D+M%CK,T+d,V+x,S,A,z,v,h,u.wetness>0.35?1:0),M++}function k(){let T=G3(777),V=0,S=[-10.6,-12.8,-15.5,-19],A=Math.floor(_D/S.length);for(let z of S){let h=-6+T()*5,v=z+(T()-0.5),u=Math.PI/2+(T()-0.5)*0.5;if(T()<0.5)h=-h+3,u+=Math.PI;for(let t=0;t<A&&V<_D;t++){let d=Math.sin(u),x=Math.cos(u),j=t%2===0,l=j?1:-1;q(V++,h+x*0.09*l,v-d*0.09*l,d,x,j,0.5+T()*0.25,-1000,0),h+=d*0.7,v+=x*0.7,u+=(T()-0.5)*0.25+(z-v)*0.05*Math.sign(d)}}}return{name:"beach",init(T){D=T;let V=E(T),S=_(T),A=F(T);N=I(T),k(),$.push(V,S,...A,N);for(let z of $)T.scene.add(z)},update(T,V){if(X.value=V.time,!D)return;let S=T.rider,A=S.vel.x,z=S.vel.z,h=Math.hypot(A,z);if(h>0.3)A/=h,z/=h;else A=0,z=1;for(let v of V.events)if(v.type==="reset"){G();let u=T.run.phase;if(u==="runup"||u==="throw"||u==="mount"||u==="menu"){let t=u==="menu"?0:16;for(let d=t;d>=1;d--){let x=d*0.98-0.25;P(S.pos.x-A*x,S.pos.z-z*x,A,z,d%2===0,V.time-d*0.16)}}}else if(v.type==="footstep")P(v.pos.x,v.pos.z,A,z,v.foot==="left",v.t)},dispose(){if(D)for(let T of $)D.scene.remove(T);for(let T of $)T.geometry.dispose(),T.material.dispose();for(let T of Y)T.dispose();$.length=0,Y.length=0,N=null,K=null,D=null}}}var l4=null;function _X(D){if(l4&&l4.seed===D)return l4.tex;let $=G3(D*2654435+977),Y=256,X=new Float32Array(Y*Y);for(let I=0;I<X.length;I++)X[I]=$();let N=(I,q,G,P)=>{let k=Math.floor(I),T=Math.floor(q),V=I-k,S=q-T,A=V*V*(3-2*V),z=S*S*(3-2*S),h=(k%G+G)%G,v=(h+1)%G,u=(T%G+G)%G,t=(u+1)%G,d=(o,a)=>X[(a*37+P*101)%Y*Y+(o*53+P*17)%Y],x=d(h,u),j=d(v,u),l=d(h,t),c=d(v,t);return x+(j-x)*A+(l-x)*z+(x-j-l+c)*A*z},K=(I,q,G,P,k)=>{let T=0,V=0.5,S=0;for(let A=0;A<P;A++)T+=V*N(I*G,q*G,G,k+A),S+=V,V*=0.5,G*=2;return T/S},M=new Float32Array(8192);for(let I=0;I<M.length;I++)M[I]=$();let J=(I,q,G,P,k)=>{let T=I*G,V=q*G,S=Math.floor(T),A=Math.floor(V),z=9,h=9;for(let v=-1;v<=1;v++)for(let u=-1;u<=1;u++){let t=((S+u)%G+G)%G,x=((((A+v)%G+G)%G+P*7)%64*64+(t+P*13)%64)*2,j=S+u+M[x]-T,l=A+v+M[x+1]-V,c=Math.sqrt(j*j+l*l);if(c<z)h=z,z=c;else if(c<h)h=c}k[0]=z,k[1]=h},L=(I,q,G)=>{let P=I6((G-I)/(q-I),0,1);return P*P*(3-2*P)},Q=256,H=new Float32Array(Q*Q);for(let I=0;I<Q;I++)for(let q=0;q<Q;q++)H[I*Q+q]=K(q/Q,I/Q,6,5,0);let Z=new Uint8Array(Q*Q*4),W=new Float32Array(Q*Q),B=new Float32Array(Q*Q),C=0;for(let I=0;I<Q;I++)for(let q=0;q<Q;q++){let G=(q+Q-1)%Q,P=(q+1)%Q,k=(I+Q-1)%Q,T=(I+1)%Q,V=H[I*Q+P]-H[I*Q+G],S=H[T*Q+q]-H[k*Q+q];W[I*Q+q]=V,B[I*Q+q]=S,C+=V*V+S*S}let R=Math.sqrt(C/(2*Q*Q))||1;for(let I=0;I<Q;I++)for(let q=0;q<Q;q++){let G=(I*Q+q)*4;Z[G]=I6(Math.round(W[I*Q+q]/(3*R)*127.5+127.5),0,255),Z[G+1]=I6(Math.round(B[I*Q+q]/(3*R)*127.5+127.5),0,255),Z[G+2]=Math.round(I6((H[I*Q+q]-0.2)/0.6,0,1)*255),Z[G+3]=Math.round(I6((K(q/Q,I/Q,3,4,9)-0.2)/0.6,0,1)*255)}let U=512,E=new Uint8Array(U*U*4),O=[0,0];for(let I=0;I<U;I++)for(let q=0;q<U;q++){let G=q/U,P=I/U,k=G+0.035*(K(G,P,4,3,20)-0.5),T=P+0.035*(K(G,P,4,3,31)-0.5),V=K(G,P,4,4,40);J(k,T,22,1,O);let S=L(0.05,0.5,O[0]);J(k,T,47,2,O);let A=1-L(0.1,0.62,O[0]),z=I6(0.62*K(G,P,9,4,50)+0.38*(1-S)+0.12*(A-0.5),0,1),h=0,v=(I*U+q)*4;E[v]=Math.round(z*255),E[v+1]=Math.round(I6(h,0,1)*255),E[v+2]=Math.round(I6((V-0.25)/0.5,0,1)*255),E[v+3]=Math.round(A*255)}let _=(I,q)=>{let G=new J5(I,q,q,q3,B3);return G.wrapS=G.wrapT=Q2,G.magFilter=Z3,G.minFilter=n3,G.generateMipmaps=!0,G.anisotropy=4,G.needsUpdate=!0,G},F={noise:_(Z,Q),foam:_(E,U)};return l4={seed:D,tex:F},F}var n2=56,d4=2.6,FK=0.22,r5=9;function OK(){let D=null,$=null,Y=null,X=null,N=null,K=[],M=0;function J(H){if(K.unshift(H),K.length>n2)K.length=n2}function L(H){K.length=0;let Z=H.board;if(Z.attach==="held"||Z.airborne||Z.speed<1)return;let W=Math.sin(Z.yaw),B=Math.cos(Z.yaw),C=Q(H),R=FK/Z.speed;for(let U=n2-1;U>=0;U--){let E=U*R*2.2;if(E>d4)continue;let O=-Z.edge*0.22*E*E*Z.speed;J({x:Z.pos.x-W*Z.speed*E+B*O,z:Z.pos.z-B*Z.speed*E-W*O,dx:W,dz:B,t:H.t-E,strength:C})}}function Q(H){let Z=H.board;if(Z.attach==="held"||Z.airborne)return 0;return I6((Z.speed-0.8)/6,0,1)*(Z.attach==="ridden"?1:0.75)}return{name:"foam",init(H){D=H;let Z=_X(H.seed),W=new K3;X=new R3(new Float32Array(n2*r5*3),3),N=new R3(new Float32Array(n2*r5*4),4),X.setUsage(f2),N.setUsage(f2),W.setAttribute("position",X),W.setAttribute("aux",N);let B=[];for(let C=0;C<n2-1;C++)for(let R=0;R<r5-1;R++){let U=C*r5+R,E=U+r5;B.push(U,U+1,E,U+1,E+1,E)}W.setIndex(B),Y=new U3({side:V3,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,uniforms:{...H.sky.uniforms,uFoamTex:{value:Z.foam},uNoiseTex:{value:Z.noise},uMaxAge:{value:d4}},vertexShader:`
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
          }`}),$=new t7(W,Y),$.frustumCulled=!1,$.renderOrder=3,$.visible=!1,H.scene.add($)},update(H,Z){if(!$||!D||!X||!N)return;let W=!1;for(let F of Z.events)if(F.type==="reset")W=!0;if(W||Z.time<M-0.000001)L(H);M=Z.time;let B=H.board,C=Q(H),R=K[0];if(C>0&&(!R||Math.hypot(B.pos.x-R.x,B.pos.z-R.z)>FK))J({x:B.pos.x,z:B.pos.z,dx:Math.sin(B.yaw),dz:Math.cos(B.yaw),t:Z.time,strength:C});while(K.length&&Z.time-K[K.length-1].t>d4)K.pop();if(K.length<2){$.visible=!1;return}$.visible=!0;let U=D.water,E=X.array,O=N.array,_=Z.time;for(let F=0;F<n2;F++){let I=K[Math.min(F,K.length-1)],q=I.x,G=I.z,P=I.dx,k=I.dz,T=Math.max(_-I.t,0),V=I.strength;if(F===0&&C>0)P=Math.sin(B.yaw),k=Math.cos(B.yaw),q=B.pos.x-P*0.35,G=B.pos.z-k*0.35,T=0,V=C;if(F>=K.length)V=0;let S=Math.min(0.14+1.25*Math.pow(T,0.85),2.4),A=Math.min(T/d4,1);for(let z=0;z<r5;z++){let h=z/(r5-1)*2-1,v=q+k*S*h,u=G-P*S*h,t=Math.abs(h),d=Math.exp(-(((t-0.86)/0.18)**2))*(1-A)*0.035,x=(F*r5+z)*3;E[x]=v,E[x+1]=U.heightAt(v,u,_)+0.012+d*V,E[x+2]=u;let j=(F*r5+z)*4;O[j]=h,O[j+1]=T,O[j+2]=V,O[j+3]=S}}X.needsUpdate=!0,N.needsUpdate=!0},dispose(){if($&&D)D.scene.remove($),$.geometry.dispose(),Y?.dispose();$=null,Y=null,K.length=0}}}var mZ=-14,pZ=56,RK=1900;function lZ(D){let $=Math.max(0.4,D/256),Y=[],X=0.32/$,N=mZ;for(;N<pZ;N+=X)Y.push(N);for(let C=X;N<RK;C*=1.07,N+=C)Y.push(N);Y.push(N);let K=[],M=0;for(let C=0.45/$;M<RK;C*=1.06)M+=C,K.push(M);let J=[...K.slice().reverse().map((C)=>-C),0,...K],L=J.length,Q=Y.length,H=new Float32Array(L*Q*3);for(let C=0;C<Q;C++)for(let R=0;R<L;R++){let U=(C*L+R)*3;H[U]=J[R],H[U+1]=0,H[U+2]=Y[C]}let Z=new Uint32Array((L-1)*(Q-1)*6),W=0;for(let C=0;C<Q-1;C++)for(let R=0;R<L-1;R++){let U=C*L+R,E=U+L,O=U+1,_=E+1;Z[W++]=U,Z[W++]=E,Z[W++]=O,Z[W++]=O,Z[W++]=E,Z[W++]=_}let B=new K3;return B.setAttribute("position",new R3(H,3)),B.setIndex(new R3(Z,1)),B}var dZ=`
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
`,cZ=`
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
`;function qK(){let D=null,$=null,Y=null,X=null,N=null,K=new i,M=new l5,J=new w7,L=[0,1,2,3,5],Q=(Z,W,B)=>{if(!Y)return;J.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),M.setFromProjectionMatrix(J);let C=Y.uniforms.uCullPlanes.value;for(let R=0;R<L.length;R++){let U=M.planes[L[R]];C[R*4]=U.normal.x,C[R*4+1]=U.normal.y,C[R*4+2]=U.normal.z,C[R*4+3]=U.constant}};function H(Z){if(!D||!Y)return;if($)D.scene.remove($),$.geometry.dispose();$=new t7(lZ(Z.waterGrid),Y),$.frustumCulled=!1,$.renderOrder=1,$.onBeforeRender=Q,D.scene.add($)}return{name:"water",init(Z){D=Z;let W=_X(Z.seed);if(Y=new U3({side:V3,transparent:!0,depthWrite:!0,defines:Z.quality.tier==="low"?{OCEAN_LOW:""}:{},uniforms:{...Z.water.shader.uniforms,...Z.sky.uniforms,uNoiseTex:{value:W.noise},uFoamTex:{value:W.foam},uWavePeel:{value:Array(L5*2).fill(1e5)},uCullPlanes:{value:Array(20).fill(0)},uCullOn:{value:typeof location<"u"&&/[?&]wcull=0/.test(location.search)?0:1},uDebug:{value:typeof location<"u"?Number(new URLSearchParams(location.search).get("odbg")??0)||0:0}},vertexShader:`${Z.water.shader.glsl}
${Z.sky.glsl}
${dZ}`,fragmentShader:`${Z.water.shader.glsl}
${Z.sky.glsl}
${cZ}`}),H(Z.quality),typeof location<"u"){let B=new URLSearchParams(location.search).get("ocam"),C=B?B.split(",").map(Number):[];if(C.length===6&&C.every(Number.isFinite)){X=C;let{scene:R,camera:U}=Z;N=R.onBeforeRender,R.onBeforeRender=(...E)=>{N?.apply(R,E),U.position.set(C[0],C[1],C[2]),U.lookAt(K.set(C[3],C[4],C[5])),U.updateMatrixWorld(!0)}}}},update(Z,W){if(!$||!D||!Y)return;let B=Y.uniforms.uWavePeel.value,C=D.water.sets.setWaves?.(W.time)??[];for(let U=0;U<L5;U++){let E=C[U],O=1e5,_=1e5;if(E){let F=Y5*(E.tApex-W.time)+Y5*0.45,I=(E.breakZ-(E.apexZ+F*F))/E.peelSlope;if(F>0&&I>0&&E.apexZ+F*F>E.breakZMin+1){let q=Math.sqrt((I+6)*(I+6)-36);O=E.peakX-q,_=E.peakX+q}}B[U*2]=O,B[U*2+1]=_}let R=X?X[0]:D.camera.position.x;$.position.x=Math.round(R/0.5)*0.5,$.updateMatrixWorld()},onQualityChange(Z){if(Y)Y.defines=Z.tier==="low"?{OCEAN_LOW:""}:{},Y.needsUpdate=!0;H(Z)},dispose(){if($&&D)D.scene.remove($),$.geometry.dispose();Y?.dispose(),$=null,Y=null}}}var PX=9.81,y5=16,AX={x:0.5,y:0,z:1.6},t5=1.32,VX=0.25,i2=0,_K=1,c4=2,IX=3,PK=4,nZ=5,_2=192,kX=_2*4,AK=_2*2;function iZ(){let D=new Uint8Array(kX*AK*4),$=G3(90210),Y=(Q,H,Z)=>{let W=Math.imul(Q|0,374761393)+Math.imul(H|0,668265263)+Math.imul(Z|0,1274126177)|0;return W=Math.imul(W^W>>>13,1103515245),((W^W>>>16)>>>0)/4294967296},X=(Q,H,Z)=>{let W=Math.floor(Q),B=Math.floor(H),C=Q-W,R=H-B,U=C*C*(3-2*C),E=R*R*(3-2*R),O=Y(W,B,Z),_=Y(W+1,B,Z),F=Y(W,B+1,Z),I=Y(W+1,B+1,Z);return O+(_-O)*U+(F-O)*E+(O-_-F+I)*U*E},N=(Q,H,Z,W=4)=>{let B=0,C=0.5,R=0;for(let U=0;U<W;U++)B+=C*X(Q,H,Z+U*17),R+=C,Q*=2.03,H*=2.03,C*=0.5;return B/R},K=u6,M=[],J=[];for(let Q=0;Q<2;Q++){let H=[],Z=16;for(let B=0;B<16;B++){let C=$()*Math.PI*2,R=Math.sqrt($())*0.68;H.push({x:Math.cos(C)*R,y:Math.sin(C)*R,r:0.035+$()*$()*0.085})}M.push(H);let W=[];for(let B=0;B<6;B++){let C=$()*Math.PI*2,R=$()*0.42;W.push({x:Math.cos(C)*R,y:Math.sin(C)*R,r:0.22+$()*0.22})}J.push(W)}for(let Q=0;Q<2;Q++)for(let H=0;H<4;H++){let Z=100+H*31+Q*57;for(let W=0;W<_2;W++)for(let B=0;B<_2;B++){let C=(B+0.5)/_2*2-1,R=(W+0.5)/_2*2-1,U=Math.hypot(C,R),E=K(0.97,0.8,Math.max(Math.abs(C),Math.abs(R)))*K(1.12,0.92,U),O=0,_=0,F=0.5;if(H===0&&Q===0)O=K(0.92,0.35,U),O=O*O*(3-2*O)*0.75+0.25*Math.exp(-U*U*6),O*=K(1,0.85,U),_=Math.exp(-((C+0.22)*(C+0.22)+(R-0.25)*(R-0.25))*28),F=0.55+0.45*K(0.9,0,U);else if(H===0){for(let q of M[1]){let G=Math.hypot(C-q.x,R-q.y)/q.r;O=Math.max(O,K(1,0.6,G)),_=Math.max(_,Math.exp(-G*G*5)*(q.r<0.12?1:0.5))}F=0.7}else if(H===1){let q=0;for(let k of J[Q]){let T=Math.hypot(C-k.x,R-k.y)/k.r;q+=Math.exp(-T*T*1.1)}let G=N(C*3.2+9,R*3.2+4,Z),P=N(C*9+2,R*9+7,Z+5,3);q=q*0.55+(G-0.5)*0.9,O=K(0.3,0.42,q)*(0.72+0.28*K(0.3,0.6,P)),O*=1-K(0.62,0.42,q)*K(0.5,0.36,P)*0.9,_=K(0.68,0.85,P)*K(0.4,0.7,q),F=0.35+0.65*K(0.25,0.75,P*0.6+q*0.4)}else if(H===2){let q=(N(R*1.4+3,1.5,Z,2)-0.5)*0.5,G=C+q,P=N(G*3.1+11,R*1.25+5,Z,4),k=N(G*9+3,R*3.6+1,Z+9,3),T=0.8-0.28*R*R-0.12*R,V=Math.hypot(G/Math.max(T,0.05),R/0.92)+(k-0.5)*0.9+(P-0.5)*0.5,S=K(0.95,0.6,V)*K(0.98,0.8,U),A=0.47+0.12*R;O=K(A-0.03,A+0.035,P*0.72+k*0.28)*S;let z=K(0.6,0.78,N(G*13+7,R*13+2,Z+21,2))*K(0.42,0.56,P)*S;O=Math.max(O,z*0.9),_=z,F=0.4+0.6*K(0.4,0.75,k)}else{let q=N(C*2.2+5,R*2.2+8,Z,4),G=N(C*5.5+1,R*5.5+3,Z+3,3);O=Math.exp(-U*U*2.6)*I6(0.25+1.5*(q-0.3)+0.5*(G-0.5),0,1)*K(1,0.62,U),_=0,F=0.45+0.55*G}O*=E;let I=((Q*_2+W)*kX+H*_2+B)*4;D[I]=Math.round(I6(O,0,1)*255),D[I+1]=Math.round(I6(_*O,0,1)*255),D[I+2]=Math.round(I6(F,0,1)*255),D[I+3]=255}}let L=new J5(D,kX,AK,q3,B3);return L.magFilter=Z3,L.minFilter=n3,L.generateMipmaps=!0,L.needsUpdate=!0,L}var oZ=`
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
`,sZ=`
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
`,aZ=`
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
`,rZ=`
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
`;function VK(){let D=null,$=null,Y=null,X=null,N=null,K=null,M=null,J=new Float32Array(0),L=0,Q=0,H=-1,Z=0,W=G3(1),B=0,C=!0,R=1,U=1,E=0,O=0,_={rail:0,nose:0,tail:0,lip:0,drip:0,curtain:0,sandKick:0,heroWash:0,heroLip:0},F=0,I=0,q=!1,G=[],P=[0,0,0,0,0,0,0,0],k={height:0,normal:{x:0,y:1,z:0},velocity:{x:0,y:0,z:0},foam:0,breaking:0,depth:0,wetness:0,seabed:0},T={waveId:-1,strength:0,whitewash:0,pos:{x:0,y:0,z:0},vel:{x:0,y:0,z:0},crestZ:0,height:0,speed:0,sinceBreak:-1000},V=new i,S=new x7(0,0.12),A=(m,K6)=>m+(K6-m)*W(),z=(m,K6)=>{_[m]+=K6;let f=Math.floor(_[m]);return _[m]-=f,f},h=(m)=>{let K6=m*R,f=Math.floor(K6);return f+(W()<K6-f?1:0)};function v(m,K6,f,R6,T6,b6,$6,_6,B6,h6,a6,g,w,D6){if(L===0)return;let V6=Q;Q=(Q+1)%L;let E6=V6*y5;if(J[E6]=f,J[E6+1]=R6,J[E6+2]=T6,J[E6+3]=b6,J[E6+4]=$6,J[E6+5]=_6,J[E6+6]=B6,J[E6+7]=h6,J[E6+8]=a6*U,J[E6+9]=(K6+W()*0.998)*0.5,J[E6+10]=m,J[E6+11]=w,J[E6+12]=D6,J[E6+13]=g,H<0)H=V6;Z++}let u=(m,K6,f,R6,T6,b6,$6,_6=1)=>v(i2,0,m,K6,f,R6,T6,b6,$6,A(0.55,1.15),A(0.008,0.02)*_6,A(0.8,1),A(0.25,0.7),1),t=(m,K6,f,R6,T6,b6,$6,_6=1)=>v(i2,1,m,K6,f,R6,T6,b6,$6,A(0.5,1),A(0.07,0.15)*_6,A(0.75,1),A(0.5,1.1),1),d=(m,K6,f,R6,T6,b6,$6,_6=1)=>v(_K,W()<0.5?0:1,m,K6,f,R6,T6,b6,$6,A(0.3,0.55),A(0.05,0.1)*_6,A(0.6,0.85),A(0.9,1.8),1),x=(m,K6,f,R6,T6,b6,$6,_6=1)=>v(c4,W()<0.5?0:1,m,K6,f,R6,T6,b6,$6,A(0.4,0.75),A(0.09,0.2)*_6,A(0.7,0.95),A(0.6,1.3),1),j=(m,K6,f,R6,T6,b6,$6,_6=1,B6=1)=>v(IX,W()<0.5?0:1,m,K6,f,R6,T6,b6,$6,A(0.9,1.9),A(0.22,0.5)*_6,A(0.16,0.3)*B6,A(1.6,2.8),A(0.03,0.12));function l(m,K6,f,R6,T6,b6){let $6=I6(f,0.05,1.5),_6=h(b6*$6);for(let B6=0;B6<_6;B6++){let h6=W()*Math.PI*2,a6=Math.sqrt(W())*R6,g=A(0.4,1.25),w=K6.x*A(0.5,1.1)+Math.cos(h6)*a6,D6=K6.z*A(0.5,1.1)+Math.sin(h6)*a6,V6=Math.max(K6.y,0.6)*g+W()*R6*0.5,E6=m.x+Math.cos(h6)*W()*0.22,S6=m.z+Math.sin(h6)*W()*0.22,k6=m.y+0.03+W()*0.06,C6=W();if(C6<0.46)u(E6,k6,S6,w*1.15,V6*1.2,D6*1.15,T6);else if(C6<0.68)t(E6,k6,S6,w,V6,D6,T6,0.8+0.5*$6);else if(C6<0.86)x(E6,k6,S6,w*0.9,V6*0.9,D6*0.9,T6,0.7+0.6*$6);else if(C6<0.95)d(E6,k6,S6,w*0.6,V6*0.6,D6*0.6,T6,0.7+0.6*$6);else j(E6,k6+0.1,S6,w*0.3,V6*0.35,D6*0.3,T6,0.7+0.8*$6)}}function c(m,K6,f,R6){let T6=I6(f,0.1,1.2),b6=h(220*T6);for(let $6=0;$6<b6;$6++){let _6=W()*Math.PI*2,B6=Math.cos(_6),h6=Math.sin(_6),a6=A(1.6,5.2)*(0.5+0.7*T6),g=A(1,4.4)*(0.5+0.7*T6),w=A(0.25,0.6),D6=m.x+B6*w,V6=m.z+h6*w*1.6,E6=m.y+0.03,S6=B6*a6+K6.x*0.5,k6=h6*a6+K6.z*0.5,C6=W();if(C6<0.42)u(D6,E6,V6,S6*1.2,g*1.25,k6*1.2,R6,1.1);else if(C6<0.72)t(D6,E6,V6,S6,g,k6,R6,1.2);else if(C6<0.86)x(D6,E6,V6,S6,g*0.9,k6,R6,0.8+0.3*T6);else if(C6<0.95)d(D6,E6,V6,S6*0.6,g*0.6,k6*0.6,R6,1.2);else j(D6,E6+0.15,V6,S6*0.35,g*0.3,k6*0.35,R6,1.2+T6)}}function o(m,K6,f){let R6=h(420);for(let T6=0;T6<R6;T6++){let b6=W()*Math.PI*2,$6=A(0.25,1.45),_6=A(2,7.5),B6=Math.cos($6)*_6,h6=Math.sin($6)*_6,a6=Math.cos(b6)*B6+K6.x*0.6,g=Math.sin(b6)*B6+K6.z*0.6,w=m.x+Math.cos(b6)*W()*0.4,D6=m.z+Math.sin(b6)*W()*0.4,V6=m.y+0.05+W()*0.2,E6=W();if(E6<0.4)u(w,V6,D6,a6*1.15,h6*1.15,g*1.15,f,1.2);else if(E6<0.6)t(w,V6,D6,a6,h6,g,f,1.4);else if(E6<0.82)x(w,V6,D6,a6,h6,g,f,1.5);else if(E6<0.93)d(w,V6,D6,a6*0.6,h6*0.7,g*0.6,f,1.5);else j(w,V6+0.2,D6,a6*0.3,h6*0.3,g*0.3,f,2.2,1.2)}}function a(m,K6,f,R6){let T6=I6(f,0.1,1.5),b6=h(26*T6);for(let _6=0;_6<b6;_6++){let B6=W()*Math.PI*2,h6=A(0.2,1.3),a6=Math.cos(B6)*h6+K6.x,g=Math.sin(B6)*h6+K6.z,w=A(0.6,2.4)*(0.6+0.4*T6)+K6.y;v(PK,1,m.x+Math.cos(B6)*0.06,m.y+0.03,m.z+Math.sin(B6)*0.06,a6,w,g,R6,A(0.35,0.7),A(0.07,0.15),A(0.8,1),A(0.8,1.6),1)}let $6=h(9*T6);for(let _6=0;_6<$6;_6++)v(nZ,W()<0.5?0:1,m.x+A(-0.1,0.1),m.y+0.08,m.z+A(-0.1,0.1),K6.x*0.4+A(-0.3,0.3),A(0.2,0.7),K6.z*0.4+A(-0.3,0.3),R6,A(0.7,1.3),A(0.24,0.44),A(0.26,0.42),2.5,0.05)}function U6(m,K6){if(!$)return;let f=K6.intensity??1,R6=K6.count??24,T6=K6.vel??{x:0,y:1.5,z:0},b6=K6.spread??2;if(m==="sand")a(K6.pos,{x:T6.x,y:0,z:T6.z},f*(R6/16),B);else if(m==="mist"){let $6=h(R6*f*0.5);for(let _6=0;_6<$6;_6++)j(K6.pos.x+A(-0.3,0.3),K6.pos.y+A(0,0.3),K6.pos.z+A(-0.3,0.3),T6.x+A(-1,1)*b6*0.3,T6.y*A(0.3,1),T6.z+A(-1,1)*b6*0.3,B,1+f)}else if(m==="wake")l(K6.pos,{x:T6.x,y:Math.min(T6.y,1),z:T6.z},f,b6*0.5,B,R6);else l(K6.pos,T6,f,b6,B,R6)}function s(m,K6,f,R6,T6){let b6=D,$6=m.board,_6=f-K6;if($6.attach==="held"||_6<=0)return;let B6=$6.speed,h6=Math.sin($6.yaw),a6=Math.cos($6.yaw),g=h6,w=a6,D6=a6,V6=-h6,E6=$6.pos.x,S6=$6.pos.y,k6=$6.pos.z;if(T6>0){if(E6-=$6.vel.x*T6,k6-=$6.vel.z*T6,!$6.airborne)S6+=b6.water.heightAt(E6,k6,R6)-b6.water.heightAt($6.pos.x,$6.pos.z,R6+T6)}if($6.airborne){let J7=$6.airTime-T6;if(J7>0&&J7<0.55){let M7=(1-J7/0.55)*I6(B6/8,0.3,1.2),F7=S6,B7=z("drip",260*M7*_6*R);for(let G7=0;G7<B7;G7++){let U7=W(),q7=K6+_6*U7,d7=A(-0.6,0.3),I7=E6+g*d7*t5*0.5+D6*A(-0.22,0.22)-$6.vel.x*(f-q7),i7=k6+w*d7*t5*0.5+V6*A(-0.22,0.22)-$6.vel.z*(f-q7),Y3=$6.vel.x*A(0.55,0.95)+A(-0.6,0.6),s6=$6.vel.z*A(0.55,0.95)+A(-0.6,0.6),j7=$6.vel.y*A(0.2,0.8)+A(-0.5,0.6);if(W()<0.7)u(I7,F7-0.05,i7,Y3,j7,s6,q7);else t(I7,F7-0.05,i7,Y3,j7,s6,q7,0.8)}}return}if(B6<1.2)return;let C6=$6.depth,W6=$6.attach==="ridden",P6=u6(0,0.012,C6),r=0.6+0.4*u6(0.02,0.25,C6),A6=u6(1.5,9.5,B6)*(W6?1:0.5);if(P6<0.05){b6.water.sample(E6,k6,R6,k);let J7=z("sandKick",70*A6*_6*R);for(let M7=0;M7<J7;M7++){let F7=W(),B7=K6+_6*F7,G7=W()<0.5?-1:1,U7=E6+D6*G7*0.22+g*A(-0.5,0.4)-$6.vel.x*(f-B7),q7=k6+V6*G7*0.22+w*A(-0.5,0.4)-$6.vel.z*(f-B7),d7=A(0.3,1.4);v(PK,1,U7,S6+0.02,q7,D6*G7*d7+$6.vel.x*0.25,A(0.4,1.6),V6*G7*d7+$6.vel.z*0.25,B7,A(0.3,0.6),A(0.03,0.07),A(0.6,0.9)*(1-k.wetness*0.5),1.2,1)}return}let F6=I6($6.edge,-1,1),f6=Math.abs(F6),m6=A6*P6*r;if(m6<=0.01)return;b6.water.sample(E6,k6,R6,k);let g6=k.normal.x,p6=k.normal.y,r6=k.normal.z,t6=g*g6+w*r6,L7=g-g6*t6,O7=-p6*t6,D7=w-r6*t6,c6=Math.hypot(L7,O7,D7)||1;L7/=c6,O7/=c6,D7/=c6,t6=D6*g6+V6*r6;let k7=D6-g6*t6,L6=-p6*t6,o6=V6-r6*t6;c6=Math.hypot(k7,L6,o6)||1,k7/=c6,L6/=c6,o6/=c6;let x6=0.35+0.065*B6,v6=z("rail",900*m6*(1+1.2*f6)*_6*R);for(let J7=0;J7<v6;J7++){let M7=K6+_6*W(),F7=W()<0.5?-1:1;if(W()<f6*0.8)F7=F6>0?-1:1;let B7=(F6>0?-1:1)===F7,G7=B7?1+0.6*f6:1-0.45*f6,U7=v7(-0.3,0.4,W())*t5,q7=f-M7,d7=F7*(VX+W()*0.05),I7=E6+L7*U7+k7*d7+g6*0.03-$6.vel.x*q7,i7=k6+D7*U7+o6*d7+r6*0.03-$6.vel.z*q7,Y3=S6+O7*U7+L6*d7+0.02+W()*0.03,s6=W(),j7=A(0.28,0.5+0.4*s6)*(B7?1+0.35*f6:1),s7=(2+3.2*s6)*x6*G7*(0.6+0.4*r),y=s7*Math.cos(j7),Q6=s7*Math.sin(j7)*(B7?1+0.35*f6:1),z6=B6*A(0.3,0.6),O6=L7*z6+k7*F7*y+g6*Q6,q6=O7*z6+L6*F7*y+p6*Q6,Y7=D7*z6+o6*F7*y+r6*Q6,E7=W(),X7=(0.75+0.04*B6)*(0.85+0.25*G7);if(s6>0.62&&E7<0.75)if(E7<0.5)u(I7,Y3,i7,O6*1.1,q6*1.3,Y7*1.1,M7);else t(I7,Y3,i7,O6,q6*1.15,Y7,M7,X7*0.8);else if(E7<0.3)t(I7,Y3,i7,O6,q6,Y7,M7,X7*0.8);else if(E7<0.86)x(I7,Y3,i7,O6,q6,Y7,M7,X7);else if(E7<0.95)d(I7,Y3,i7,O6*0.8,q6*0.7,Y7*0.8,M7,X7);else j(I7,Y3+0.1,i7,O6*0.45,q6*0.4+0.3,Y7*0.45,M7,0.7*X7,0.8)}let l6=z("nose",110*m6*u6(5,11,B6)*_6*R);for(let J7=0;J7<l6;J7++){let M7=K6+_6*W(),F7=f-M7,B7=A(-0.16,0.16),G7=E6+L7*t5*0.46+k7*B7-$6.vel.x*F7,U7=k6+D7*t5*0.46+o6*B7-$6.vel.z*F7,q7=S6+O7*t5*0.46+0.02,d7=B6*A(0.7,1.05),I7=B7*A(5,12),i7=A(0.5,1.8),Y3=L7*d7+k7*I7+g6*i7,s6=O7*d7+p6*i7,j7=D7*d7+o6*I7+r6*i7;if(W()<0.65)u(G7,q7,U7,Y3,s6,j7,M7,0.9);else t(G7,q7,U7,Y3*0.9,s6*0.8,j7*0.9,M7,0.6)}let n6=z("tail",(40+90*f6)*m6*_6*R);for(let J7=0;J7<n6;J7++){let M7=K6+_6*W(),F7=f-M7,B7=A(-0.2,0.2),G7=E6-L7*t5*0.5+k7*B7-$6.vel.x*F7,U7=k6-D7*t5*0.5+o6*B7-$6.vel.z*F7,q7=S6-O7*t5*0.5+0.03,d7=A(0.8,2.4)*x6*(1+0.6*f6),I7=B6*A(0.1,0.4);if(W()<0.4)j(G7,q7+0.1,U7,L7*I7*0.5+A(-0.4,0.4),A(0.3,1),D7*I7*0.5+A(-0.4,0.4),M7,0.7+0.03*B6,0.7);else t(G7,q7,U7,L7*I7+g6*d7+A(-0.6,0.6),O7*I7+p6*d7,D7*I7+r6*d7+A(-0.6,0.6),M7,0.8)}}function e(m,K6){for(let f=G.length-1;f>=0;f--){let R6=G[f],T6=Math.max(m,R6.t0),b6=Math.min(K6,R6.t0+R6.dur);if(b6>T6){let $6=z("curtain",2300*R6.strength*(b6-T6)*R),_6=Math.hypot(R6.vx,R6.vz)||1,B6=R6.vx/_6,h6=R6.vz/_6;for(let a6=0;a6<$6;a6++){let g=T6+(b6-T6)*W(),w=g-R6.t0,D6=1-w/R6.dur,V6=A(-0.3,0.3),E6=R6.px+R6.vx*w-B6*0.5+-h6*V6,S6=R6.pz+R6.vz*w-h6*0.5+B6*V6,k6=R6.py+R6.vy*w-0.5*PX*w*w-0.08,C6=R6.vy-PX*w,W6=A(0.4,1),P6=A(0.3,1.05),r=R6.vx*W6+-h6*A(-1.1,1.1)+A(-0.4,0.4),A6=R6.vz*W6+B6*A(-1.1,1.1)+A(-0.4,0.4),F6=Math.max(C6,1.5)*P6+A(-0.3,1.2),f6=W();if(f6<0.5)v(i2,0,E6,k6,S6,r,F6,A6,g,A(0.9,1.7),A(0.008,0.022),A(0.8,1),A(0.3,0.8),1);else if(f6<0.8)v(i2,1,E6,k6,S6,r,F6,A6,g,A(0.8,1.5),A(0.08,0.17),A(0.7,0.95),A(0.6,1.2),1);else if(f6<0.93)v(c4,W()<0.5?0:1,E6,k6,S6,r,F6*0.95,A6,g,A(0.6,1.1),A(0.1,0.2)*(0.6+0.6*D6),A(0.6,0.9),A(0.7,1.3),1);else if(f6<0.97)d(E6,k6,S6,r*0.7,F6*0.6,A6*0.7,g,1.3);else j(E6,k6,S6,r*0.4,F6*0.35,A6*0.4,g,1.6,1.1)}}if(K6>R6.t0+R6.dur)G.splice(f,1)}}function p(m,K6,f,R6,T6,b6,$6=0){let _6=D.water,B6=_6.lipAt(m,K6,R6,T);if(!B6)return;let h6=Math.hypot(B6.pos.x-T6,B6.pos.z-b6),a6=1+h6*0.03,g=I6(B6.height,0.15,2.5),w=B6.strength;if(w>0.04){let E6=1+Math.floor(W()*2.4*w+0.5);for(let S6=0;S6<E6;S6++){let k6=B6.pos.x+A(-0.6,0.6),C6=B6.pos.y+A(0,0.25)*g,W6=B6.pos.z+A(-0.3,0.3),P6=A(0.5,1.05),r=A(-0.9,0.9),A6=B6.vel.z*P6+A(-0.6,0.6),F6=A(0.4,2.4)*(0.45+0.4*g)*(0.4+0.6*w),f6=W();if(f6<0.34+0.14*$6)v(IX,W()<0.5?0:1,k6,C6+0.15,W6,r*0.5,F6*0.5+0.4+0.5*$6,A6*0.4,f,A(1.2,2.4)*(1+0.25*$6),A(0.3,0.6)*g*a6*(1+1.5*$6),A(0.24,0.4)*w*(1+0.35*$6),A(1.4,2.4),A(0.02,0.1));else if(f6<(h6>22?0.85:0.6))v(i2,1,k6,C6,W6,r,F6,A6,f,A(0.7,1.3),A(0.07,0.13)*a6,A(0.65,0.9),A(0.6,1.2),1);else if(f6<0.85)v(c4,W()<0.5?0:1,k6,C6,W6,r,F6*0.8,A6,f,A(0.5,0.95),A(0.08,0.15)*(0.6+0.4*g)*a6,A(0.6,0.9),A(0.8,1.4),1);else v(i2,0,k6,C6,W6,r*1.3,F6*1.25,A6,f,A(0.7,1.3),A(0.016,0.034)*a6,A(0.7,1),A(0.3,0.7),1)}}let D6=1-0.7*u6(2,7,B6.sinceBreak),V6=B6.whitewash*D6*u6(0.12,0.55,g);if(V6>0.05&&W()<V6+0.15){let E6=B6.crestZ-A(-0.3,1)*(0.5+g),S6=K6+A(-0.5,0.5),k6=_6.heightAt(S6,E6,R6)+0.06,C6=-B6.speed*A(0.4,0.95),W6=W();if(W6<0.42)v(IX,W()<0.5?0:1,S6,k6+0.2*g,E6,A(-0.4,0.4),A(0.4,1.7)+0.4*$6,C6*0.45,f,A(1.4,2.8),A(0.32,0.62)*g*a6*(1+1.4*$6),A(0.22,0.38)*V6*(1+0.35*$6),A(1.5,2.5),A(0.01,0.06));else if(W6<(h6>22?0.9:0.75))v(i2,1,S6,k6,E6,A(-1,1),A(1.2,4)*(0.45+0.5*g),C6+A(-1,1),f,A(0.5,1),A(0.07,0.13)*a6,A(0.6,0.88),A(0.7,1.3),1);else if(W6<0.9)v(c4,W()<0.5?0:1,S6,k6,E6,A(-0.8,0.8),A(1.2,3.4)*(0.45+0.5*g),C6+A(-0.6,0.6),f,A(0.45,0.85),A(0.08,0.14)*(0.6+0.4*g)*a6,A(0.55,0.85),A(0.9,1.5),1);else v(_K,W()<0.5?0:1,S6,k6,E6,A(-0.8,0.8),A(0.8,2.6)*(0.5+0.5*g),C6+A(-0.6,0.6),f,A(0.4,0.8),A(0.09,0.17)*(0.6+0.4*g)*a6,A(0.5,0.8),A(1,1.8),1)}}function b(m,K6,f){let R6=D,T6=R6.water;if(!T6.lipAt)return;let b6=K6-m,$6=R6.camera;$6.getWorldDirection(V);let _6=$6.position.x,B6=$6.position.z,h6=Math.abs(V.z)<=0.25,a6=h6?0:I6(V.x/V.z,-2.5,2.5),g=T6.wavesAt?T6.wavesAt(_6,f):T6.waves(f);for(let w=0;w<g.length&&w<P.length;w++){let D6=g[w],V6=D6.crestZ-B6,E6=h6?Math.abs(V6)-30:V6*(V.z>=0?1:-1);if(E6<=-30||E6>=170)continue;let S6=D6.breakXMin??-1e4,k6=D6.breakXMax??1e4;if(S6>k6&&D6.breaking<0.05)continue;let C6=Math.max(Math.abs(V6),4),W6=h6?55:Math.min(40+C6*0.7,100),P6=h6?_6+(V.x>=0?40:-40):_6+a6*V6,r=Math.max(S6,P6-W6),A6=Math.min(k6,P6+W6),F6=1/(1+C6*0.012);if(A6>r){P[w]+=Math.min((A6-r)*5.5*F6,360)*b6*R;let g6=Math.floor(P[w]);P[w]-=g6;while(g6-- >0)p(D6.id,A(r,A6),m+b6*W(),f,_6,B6)}for(let g6=0;g6<2;g6++){let p6=S6>k6?D6.peakX??P6:g6===0?S6:k6;if(Math.abs(p6)>5000||p6<P6-W6-8||p6>P6+W6+8)continue;let r6=z("lip",110*F6*b6*R);while(r6-- >0)p(D6.id,p6+A(-9,9),m+b6*W(),f,_6,B6);if(S6>k6)break}let f6=F,m6=I;if(Math.abs(D6.crestZ-m6)<34&&q){let g6=Math.max(S6,f6-18),p6=Math.min(k6,f6+18);if(p6>g6){let r6=z("heroWash",(p6-g6)*13*b6*R);while(r6-- >0)p(D6.id,A(g6,p6),m+b6*W(),f,_6,B6,1)}for(let r6=0;r6<2;r6++){let t6=S6>k6?D6.peakX??f6:r6===0?S6:k6;if(Math.abs(t6-f6)>24)continue;let L7=z("heroLip",170*b6*R),O7=S6>k6?0:r6===0?-1:1;while(L7-- >0)p(D6.id,t6+O7*1.5+A(-3.5,3.5),m+b6*W(),f,_6,B6,1);if(S6>k6)break}}}}function G6(m,K6,f,R6,T6){let b6=D,$6=K6.board;switch(m.type){case"splash":{let _6=R6?0.16:0,B6={x:m.pos.x,y:m.pos.y,z:m.pos.z};if(R6&&m.kind!=="lip")B6.x-=$6.vel.x*_6,B6.z-=$6.vel.z*_6;if(m.kind==="lip"){if(R6&&$6.airborne)_6=Math.max($6.airTime,0.05);let h6=B-_6;l(B6,{x:m.vel.x,y:m.vel.y*1.1+1,z:m.vel.z},m.intensity,1.8,h6,70)}else if(m.kind==="land")c(B6,m.vel,m.intensity,B-_6);else if(m.kind==="wipeout")o(B6,m.vel,B-_6);else if(m.kind==="rail")l(B6,m.vel,m.intensity,1.2,B-_6,60);else if(b6.water.sample(B6.x,B6.z,f,k),k.depth>0.004)B6.y=Math.max(B6.y,k.height),l(B6,m.vel,m.intensity,1.2+1.6*m.intensity,B-_6,80);else a(B6,{x:m.vel.x*0.2,y:0,z:m.vel.z*0.2},m.intensity,B-_6);break}case"launch":{let _6=B,B6=m.vel.y;if(R6&&$6.airborne&&$6.airTime>0.02)_6=B-$6.airTime,B6=($6.pos.y-m.pos.y)/$6.airTime+0.5*PX*$6.airTime;let h6=Math.hypot(m.vel.x,m.vel.z);G.push({t0:_6,dur:0.34,px:m.pos.x,py:m.pos.y,pz:m.pos.z,vx:m.vel.x,vy:Math.max(B6,2),vz:m.vel.z,strength:I6(0.35+h6/14+B6/12,0.3,1.3)});break}case"wipeout":{let _6=!1;for(let B6 of T6)if(B6.type==="splash"&&B6.kind==="wipeout")_6=!0;if(!_6)o({x:m.pos.x,y:b6.water.heightAt(m.pos.x,m.pos.z,f),z:m.pos.z},{x:$6.vel.x*0.4,y:0,z:$6.vel.z*0.4},B-(R6?0.22:0));break}case"pump":if(m.down&&!$6.airborne&&$6.depth>0.005&&$6.attach==="ridden"){let _6=Math.sin($6.yaw),B6=Math.cos($6.yaw),h6=I6($6.speed/10,0.3,1);for(let a6 of[-1,1])l({x:$6.pos.x+B6*a6*0.25+_6*0.3,y:$6.pos.y,z:$6.pos.z-_6*a6*0.25+B6*0.3},{x:B6*a6*2.2+$6.vel.x*0.3,y:1.8,z:-_6*a6*2.2+$6.vel.z*0.3},0.55*h6,1,B,60)}break;case"judgement":{if(m.what!=="mount"||$6.depth<=0.004)break;let _6=Math.sin($6.yaw),B6=Math.cos($6.yaw),h6=I6($6.speed/9,0.5,1.2)*(m.grade==="perfect"?1:m.grade==="good"?0.85:0.7),a6=B-(R6?0.12:0),g=h(150*h6);for(let w=0;w<g;w++){let D6=w&1?1:-1,V6=W(),E6=A(-0.45,0.5),S6=$6.pos.x+B6*D6*(VX+0.04)+_6*E6,k6=$6.pos.z-_6*D6*(VX+0.04)+B6*E6,C6=A(0.3,0.75),W6=(2.4+3.4*V6)*h6,P6=W6*Math.cos(C6),r=W6*Math.sin(C6),A6=$6.speed*A(0.35,0.7),F6=B6*D6*P6+_6*A6,f6=-_6*D6*P6+B6*A6,m6=W();if(m6<0.45)x(S6,$6.pos.y+0.02,k6,F6,r,f6,a6,1.25);else if(m6<0.75)t(S6,$6.pos.y+0.02,k6,F6,r*1.1,f6,a6,1);else if(m6<0.92)u(S6,$6.pos.y+0.02,k6,F6*1.15,r*1.3,f6*1.15,a6);else j(S6,$6.pos.y+0.12,k6,F6*0.4,r*0.4+0.3,f6*0.4,a6,0.9,0.9)}break}case"footstep":{if(b6.water.sample(m.pos.x,m.pos.z,f,k),k.depth<=0.01)a({x:m.pos.x,y:k.seabed,z:m.pos.z},{x:0,y:0,z:-0.6},0.9*(1-0.6*k.wetness),B);break}case"waveBreak":{let _6=I6(m.size/1.4,0.3,1.5),B6=h(50*_6);for(let h6=0;h6<B6;h6++){let a6=m.pos.x+A(-4,4),g=m.pos.z+A(-0.6,0.6);if(W()<0.5)j(a6,m.pos.y+0.2,g,A(-0.5,0.5),A(0.8,2.6),A(-2.5,-0.5),B,2.4*_6,1.1);else t(a6,m.pos.y,g,A(-1.2,1.2),A(1.5,4.5)*_6,A(-3.5,-1),B,1.5)}break}default:break}}function M6(){for(let m=0;m<L;m++)J[m*y5+7]=0;if(Q=0,B=0,G.length=0,_.rail=_.nose=_.tail=_.lip=_.drip=_.curtain=_.sandKick=0,P.fill(0),D)W=G3(D.seed*31+7);if(M)M.clearUpdateRanges(),M.needsUpdate=!0;H=-1,Z=0}function w6(){if(!M||Z===0)return;if(Z>=L)M.clearUpdateRanges();else if(H+Z<=L)M.addUpdateRange(H*y5,Z*y5);else M.addUpdateRange(H*y5,(L-H)*y5),M.addUpdateRange(0,(H+Z-L)*y5);M.needsUpdate=!0,H=-1,Z=0}function d6(m){let K6=I6(m.maxParticles/3000,0.05,2);R=Math.pow(K6,0.72),U=I6(Math.pow(K6,-0.22),1,1.5)}function n(m){L=Math.max(64,Math.floor(m.quality.maxParticles)),J=new Float32Array(L*y5),d6(m.quality);let K6=new F4;K6.setAttribute("position",new c7([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),K6.setIndex([0,1,2,0,2,3]),M=new O4(J,y5,1),K6.setAttribute("aPos",new E2(M,3,0)),K6.setAttribute("aVel",new E2(M,3,3)),K6.setAttribute("aTime",new E2(M,4,6)),K6.setAttribute("aKind",new E2(M,4,10)),K6.instanceCount=L,K??=iZ(),X=new U3({vertexShader:`${m.water.shader.glsl}
${m.sky.glsl}
${oZ}`,fragmentShader:sZ,uniforms:{...m.water.shader.uniforms,...m.sky.uniforms,uAtlas:{value:K},uNow:{value:0},uWind:{value:new i(AX.x,AX.y,AX.z)},uPixel:{value:0.001},uGlintColor:{value:new i(2.6,2.1,1.5)}},transparent:!0,depthWrite:!1,depthTest:!0,blending:d5,blendSrc:Z5,blendDst:c5,blendSrcAlpha:Z5,blendDstAlpha:c5}),$=new t7(K6,X),$.frustumCulled=!1,$.renderOrder=6,$.name="particles",m.scene.add($)}function H6(m){let f=G3(4242),R6=[],T6=[],b6=[];for(let _6=0;_6<72;_6++){let B6=(_6+f()*0.9)/72*Math.PI*2,h6=f(),a6=0.16+f()*0.3,g=0.0035+f()*0.0045,w=[[-1,0],[1,0],[1,1],[-1,1]];for(let[V6,E6]of w)R6.push(V6,E6,0),T6.push(B6,h6,a6,g);let D6=_6*4;b6.push(D6,D6+1,D6+2,D6,D6+2,D6+3)}let $6=new K3;$6.setAttribute("position",new c7(R6,3)),$6.setAttribute("aLine",new c7(T6,4)),$6.setIndex(b6),N=new U3({vertexShader:aZ,fragmentShader:rZ,uniforms:{uCenter:{value:new x7(0,0.12)},uAspect:{value:1.7777777777777777},uTime:{value:0},uIntensity:{value:0}},transparent:!0,depthWrite:!1,depthTest:!1,blending:d5,blendSrc:Z5,blendDst:c5,blendSrcAlpha:Z5,blendDstAlpha:c5}),Y=new t7($6,N),Y.frustumCulled=!1,Y.renderOrder=50,Y.name="speedLines",Y.visible=!1,m.scene.add(Y)}function Z6(){if(D){if($)D.scene.remove($);if(Y)D.scene.remove(Y)}$?.geometry.dispose(),X?.dispose(),Y?.geometry.dispose(),N?.dispose(),$=null,Y=null,X=null,N=null,M=null}function Y6(m,K6){B=3.4;let T6=Math.round(72);for(let b6=T6;b6>0;b6--){let $6=(b6-1)*0.03333333333333333,_6=B-b6*0.03333333333333333,B6=B-$6;if(b(_6,B6,K6-$6),$6<1.5)s(m,_6,B6,K6-$6,$6)}}function N6(m,K6){if(!Y||!N||!D)return;let f=m.board,R6=m.run.phase,T6=0;if((R6==="skim"||R6==="wave"||R6==="air"||R6==="mount")&&f.attach==="ridden"){let h6=I6((m.score.multiplier-1+m.score.flow)/3,0,1),a6=f.vel.z<-1?u6(4,16,f.pos.z):1;T6=u6(8.5,12,f.speed)*(0.5+0.5*h6)*a6}if(T6=Math.max(T6,E),K6.frozen||C)O=T6;else O+=(T6-O)*(1-Math.exp(-K6.dt*5));let b6=N.uniforms;b6.uIntensity.value=O,b6.uTime.value=K6.time,b6.uAspect.value=K6.width/Math.max(K6.height,1);let $6=Math.hypot(f.vel.x,f.vel.z),_6=0,B6=0.12;if($6>1){if(V.set(f.pos.x+f.vel.x/$6*300,f.pos.y+2,f.pos.z+f.vel.z/$6*300).project(D.camera),V.z<1&&Number.isFinite(V.x)&&Number.isFinite(V.y))_6=I6(V.x,-0.45,0.45),B6=I6(V.y,-0.2,0.4)}if(K6.frozen||K6.dt<=0)S.set(_6,B6);else S.lerp(J6.set(_6,B6),1-Math.exp(-K6.dt*4));b6.uCenter.value.copy(S),Y.visible=O>0.01}let J6=new x7;return{name:"particles",init(m){D=m,n(m),H6(m),M6(),C=!0},emit:U6,setSpeedLines(m){E=I6(m,0,1)},update(m,K6){if(!$||!X||!D)return;let f=!1;for(let _6 of K6.events)if(_6.type==="reset")f=!0;if(f)M6(),C=!0;let R6=C;if(F=m.rider.pos.x,I=m.rider.pos.z,q=m.run.phase!=="summary",C)C=!1,Y6(m,K6.time);else if(!K6.frozen&&K6.dt>0){let _6=B;B+=K6.dt,b(_6,B,K6.time),s(m,_6,B,K6.time,0)}if(R6||!K6.frozen){for(let _6 of K6.events)G6(_6,m,K6.time,R6,K6.events);e(R6?-1:B-K6.dt,B)}w6();let b6=X.uniforms;b6.uNow.value=B;let $6=D.camera.fov*Math.PI/180;b6.uPixel.value=2*Math.tan($6/2)/Math.max(K6.height*K6.dpr,1),N6(m,K6)},onQualityChange(m){if(!D)return;if(Math.floor(m.maxParticles)!==L){let K6=D;if($)K6.scene.remove($);$?.geometry.dispose(),X?.dispose(),L=Math.max(64,Math.floor(m.maxParticles)),J=new Float32Array(L*y5),n({...K6,quality:m}),M6(),C=!0}d6(m)},onContextRestored(){if(M)M.clearUpdateRanges(),M.needsUpdate=!0;if(K)K.needsUpdate=!0},dispose(){Z6(),K?.dispose(),K=null,D=null}}}var p7={hips:0,spine:1,chest:2,neck:3,head:4,clavL:5,armL:6,foreL:7,handL:8,clavR:9,armR:10,foreR:11,handR:12,thighL:13,shinL:14,footL:15,thighR:16,shinR:17,footR:18,kneeL:19,kneeR:20,elbowL:21,elbowR:22},IK=23,t2=9*Math.PI/180,P2=40*Math.PI/180,$7={hipsY:0.97,spineUp:0.1,chestUp:0.15,neckUp:0.27,headUp:0.08,clavX:0.03,clavUp:0.19,shoulderX:0.168,shoulderUp:0.015,upperArm:0.285,foreArm:0.255,hand:0.1,hipX:0.092,hipDown:0.04,thigh:0.44,shin:0.415,ankleH:0.075,footFwd:0.2,footBack:0.06,armRestDir:(D)=>new i(D*Math.sin(P2),-Math.cos(P2),0)};function zK(){let D=[],$=new i(0,$7.hipsY,0),Y=$.clone().add(new i(0,$7.spineUp,0)),X=Y.clone().add(new i(0,$7.chestUp,0)),N=X.clone().add(new i(0,$7.neckUp,0)),K=N.clone().add(new i(0,$7.headUp,0));D[p7.hips]=$,D[p7.spine]=Y,D[p7.chest]=X,D[p7.neck]=N,D[p7.head]=K;for(let M of[1,-1]){let J=M>0?0:4,L=X.clone().add(new i(M*$7.clavX,$7.clavUp,0)),Q=L.clone().add(new i(M*$7.shoulderX,$7.shoulderUp,0)),H=$7.armRestDir(M),Z=Q.clone().addScaledVector(H,$7.upperArm),W=Z.clone().addScaledVector(H,$7.foreArm);D[p7.clavL+J]=L,D[p7.armL+J]=Q,D[p7.foreL+J]=Z,D[p7.handL+J]=W;let B=M>0?0:3,C=new i(M*$7.hipX,$7.hipsY-$7.hipDown,0);D[p7.thighL+B]=C,D[p7.shinL+B]=new i(C.x,C.y-$7.thigh,0),D[p7.footL+B]=new i(C.x,C.y-$7.thigh-$7.shin,0),D[p7.kneeL+(M>0?0:1)]=D[p7.shinL+B].clone(),D[p7.elbowL+(M>0?0:1)]=Z.clone()}return D}function o4(D,$){let Y=$*$7.hipX,X=$7.hipsY-$7.hipDown,N=Math.cos($*t2),K=Math.sin($*t2),M=D.x-Y,J=D.y-X;return D.set(Y+M*N-J*K,X+M*K+J*N,D.z)}var SK=[[p7.thighL,p7.shinL,p7.footL,p7.kneeL],[p7.thighR,p7.shinR,p7.footR,p7.kneeR]];function wK(){let D=zK();return SK.forEach(($,Y)=>$.forEach((X)=>o4(D[X],Y===0?1:-1))),D}class jK{pos=[];col=[];mat=[];si=[];sw=[];idx=[];vert(D,$,Y,X){let N=this.pos.length/3;this.pos.push(D.x,D.y,D.z),this.col.push($.r,$.g,$.b),this.mat.push(Y);let K=X[1]??1,M=X[3]??0,J=K+M||1;return this.si.push(X[0]??0,X[2]??0,X[4]??0,X[6]??0),this.sw.push(K/J,M/J,0,0),N}loft(D,$,Y,X,N,K){let M=X.length,J=this.pos.length/3,L=new i;for(let E of Y){let O=2/(E.n??2);for(let _ of X){let F=Math.cos(_),I=Math.sin(_),q=Math.sign(F)*Math.pow(Math.abs(F),O)*E.ru,G=Math.sign(I)*Math.pow(Math.abs(I),O)*(I>=0?E.rv:E.rvb??E.rv);if(E.f){let P=E.f(_,q,G);q+=P[0],G+=P[1]}L.copy(E.c).addScaledVector(D,q).addScaledVector($,G),this.vert(L,E.colf?E.colf(_):E.col,E.mat,E.w)}}let Q=(E)=>new i(this.pos[E*3],this.pos[E*3+1],this.pos[E*3+2]),H=Q(J),Z=Q(J+1),W=Q(J+M),C=Z.clone().sub(H).cross(W.clone().sub(H)).dot(H.clone().sub(Y[0].c))<0,R=(E,O,_)=>C?this.idx.push(E,_,O):this.idx.push(E,O,_);for(let E=0;E<Y.length-1;E++)for(let O=0;O<M;O++){let _=(O+1)%M,F=J+E*M+O,I=J+E*M+_,q=F+M,G=I+M;R(F,I,q),R(I,G,q)}let U=(E,O,_,F)=>{let I=Y[E],q=I.c.clone().sub(Y[O].c).normalize(),G=this.vert(I.c.clone().addScaledVector(q,_),I.col,I.mat,I.w),P=J+E*M;for(let k=0;k<M;k++){let T=(k+1)%M;if(F)R(P+T,P+k,G);else R(P+k,P+T,G)}};if(N!==null)U(0,1,N,!0);if(K!==null)U(Y.length-1,Y.length-2,K,!1)}build(){let D=new K3;return D.setAttribute("position",new c7(this.pos,3)),D.setAttribute("color",new c7(this.col,3)),D.setAttribute("aMat",new c7(this.mat,1)),D.setAttribute("skinIndex",new _0(this.si,4)),D.setAttribute("skinWeight",new c7(this.sw,4)),D.setIndex(this.idx),D.computeVertexNormals(),zX(D),D}}function zX(D,$=0.0002){let Y=D.getAttribute("position"),X=D.getAttribute("normal"),N=new Map,K=1/$;for(let J=0;J<Y.count;J++){let L=`${Math.round(Y.getX(J)*K)},${Math.round(Y.getY(J)*K)},${Math.round(Y.getZ(J)*K)}`,Q=N.get(L);if(Q)Q.push(J);else N.set(L,[J])}let M=new i;for(let J of N.values()){if(J.length<2)continue;M.set(0,0,0);for(let L of J)M.x+=X.getX(L),M.y+=X.getY(L),M.z+=X.getZ(L);if(M.lengthSq()<0.000000000001)continue;M.normalize();for(let L of J)X.setXYZ(L,M.x,M.y,M.z)}X.needsUpdate=!0}var T0=(D)=>Array.from({length:D},($,Y)=>Y/D*Math.PI*2),z0=(D,$,Y)=>{let X=Math.min(1,Math.max(0,(Y-D)/($-D)));return X*X*(3-2*X)},S0=(D,$,Y)=>D+($-D)*Y,o2=(D,$=1)=>new A7().setHex(D).multiplyScalar($),s2={skin:0,cloth:1,hair:2,gear:3},tZ=0.4,n4=[[1.553,0.02,0.018,0.02,0.05],[1.565,0.04,0.032,0.046,0.042],[1.58,0.056,0.046,0.068,0.03],[1.6,0.066,0.058,0.084,0.02],[1.625,0.072,0.068,0.094,0.013],[1.65,0.075,0.074,0.099,0.009],[1.675,0.077,0.078,0.102,0.006],[1.7,0.078,0.081,0.103,0.004],[1.725,0.076,0.079,0.1,0.003],[1.745,0.069,0.071,0.091,0.002],[1.762,0.056,0.058,0.075,0.001],[1.774,0.036,0.038,0.05,0]];function kK(D){let $=0;while($<n4.length-2&&D>n4[$+1][0])$++;let Y=n4[$],X=n4[$+1],N=Math.min(1,Math.max(0,(D-Y[0])/(X[0]-Y[0])));return[S0(Y[1],X[1],N),S0(Y[2],X[2],N),S0(Y[3],X[3],N),S0(Y[4],X[4],N)]}var t3=(D,$)=>Math.exp(-(D*D)/($*$)),b3=1.1,vK=1.535,TX=(D)=>vK+(D-1.553)*b3;function a2(D,$,Y,X){let N=X.b[0]-X.a[0],K=X.b[1]-X.a[1],M=X.b[2]-X.a[2],J=N*N+K*K+M*M,L=X.r1-X.r2,Q=J-L*L,H=1/J,Z=D-X.a[0],W=$-X.a[1],B=Y-X.a[2],C=Z*N+W*K+B*M,R=C-J,U=Z*J-N*C,E=W*J-K*C,O=B*J-M*C,_=U*U+E*E+O*O,F=C*C*J,I=R*R*J,q=Math.sign(L)*L*L*_,G;if(Math.sign(R)*Q*I>q)G=Math.sqrt(_+I)*H-X.r2;else if(Math.sign(C)*Q*F<q)G=Math.sqrt(_+F)*H-X.r1;else G=(Math.sqrt(_*Q*H)+C*L)*H-X.r1;if(X.cut!==void 0)G=Math.max(G,C/Math.sqrt(J)-X.cut);return G}function i4(D,$,Y,X){let N=D-X.c[0],K=$-X.c[1],M=Y-X.c[2],J=N/X.r[0],L=K/X.r[1],Q=M/X.r[2],H=Math.sqrt(J*J+L*L+Q*Q),Z=J/X.r[0],W=L/X.r[1],B=Q/X.r[2],C=Math.sqrt(Z*Z+W*W+B*B);return C<0.000000001?-Math.min(X.r[0],X.r[1],X.r[2]):H*(H-1)/C}var r2=(D,$,Y)=>{let X=Math.max(Y-Math.abs(D-$),0)/Y;return Math.min(D,$)-X*X*Y*0.25};function eZ(){let D=$7.clavX+$7.shoulderX,$=$7.hipsY+$7.spineUp+$7.chestUp+$7.clavUp+$7.shoulderUp,Y=$7.hipX,X=$7.hipsY-$7.hipDown,N=Math.sin(P2),K=Math.cos(P2),M=Math.cos(t2),J=Math.sin(t2),L=(I,q=0)=>[D+N*I,$-K*I,q],Q=[{a:L(0.09),b:L(0.275),r1:0.049,r2:0.04},{a:L(0.13,0.012),b:L(0.225,0.01),r1:0.037,r2:0.035},{a:L(0.14,-0.012),b:L(0.24,-0.008),r1:0.036,r2:0.034},{a:L(0.285),b:L(0.535),r1:0.0405,r2:0.0255},{a:L(0.31,0.007),b:L(0.4,0.005),r1:0.04,r2:0.034},{a:L(0.545,0.015),b:L(0.628,0.022),r1:0.0165,r2:0.0152},{a:L(0.545,-0.013),b:L(0.626,-0.022),r1:0.016,r2:0.0138},{a:L(0.56,0.026),b:L(0.588,0.037),r1:0.015,r2:0.013}],H=[{a:[0,1.42,-0.006],b:[0,1.63,-0.014],r1:0.063,r2:0.056}],Z={c:[0,1.4,0],r:[0.13,0.09,0.085]},W=[{a:[Y,0.87,0],b:[Y,0.505,0.004],r1:0.078,r2:0.055},{a:[Y+0.004,0.8,0.014],b:[Y,0.6,0.012],r1:0.062,r2:0.05},{a:[Y,0.495,0.013],b:[Y,0.468,0.011],r1:0.049,r2:0.047},{a:[Y,0.47,0.002],b:[Y,0.092,0],r1:0.05,r2:0.0315},{a:[Y+0.002,0.405,-0.021],b:[Y,0.27,-0.014],r1:0.05,r2:0.039},{a:[Y,0.042,-0.034],b:[Y,0.036,0.02],r1:0.036,r2:0.034},{a:[Y-0.012,0.034,0],b:[Y-0.018,0.02,0.15],r1:0.032,r2:0.02},{a:[Y+0.014,0.03,0],b:[Y+0.024,0.018,0.134],r1:0.03,r2:0.018},{a:[Y-0.022,0.016,0.172],b:[Y+0.028,0.014,0.15],r1:0.015,r2:0.012}],B=[{c:[0,1.31,0.004],r:[0.178,0.165,0.104]},{c:[0,1.1,-0.004],r:[0.142,0.17,0.084]},{c:[0,0.985,-0.008],r:[0.172,0.19,0.108]}],C=[{a:[-0.14,1.42,-0.004],b:[0.14,1.42,-0.004],r1:0.07,r2:0.07},{a:[0.13,1.44,-0.01],b:[0.0001,1.5,-0.012],r1:0.045,r2:0.056},{a:L(-0.02),b:L(0.21),r1:0.056,r2:0.056,cut:0.205}],R={c:[0,0.925,-0.01],r:[0.154,0.105,0.1]},U={a:[Y,0.9,0],b:[Y,0.54,0],r1:0.086,r2:0.078},E=0.91,O=0.566,_={d:0,g:0};return{field:(I,q,G)=>{let P=Math.abs(I),k=P-Y,T=q-X,V=Y+k*M+T*J,S=X-k*J+T*M,A=i4(P,q,G,Z);for(let c of H)A=r2(A,a2(P,q,G,c),0.03);let z=1e9;for(let c of Q)z=z>1e8?a2(P,q,G,c):r2(z,a2(P,q,G,c),0.022);A=r2(A,z,0.03);let h=1e9;for(let c of W)h=h>1e8?a2(V,S,G,c):r2(h,a2(V,S,G,c),0.028);h=Math.max(h,0.003-S),A=Math.min(A,h);let v=1e9;for(let c of B)v=v>1e8?i4(P,q,G,c):r2(v,i4(P,q,G,c),0.045);for(let c of C)v=r2(v,a2(P,q,G,c),0.05);v=Math.max(v,0.91-q);let u=I,t=q-1.512,d=G-0.012;v=Math.max(v,0.084-Math.sqrt(u*u+t*t+d*d));let x=r2(i4(P,q,G,R),Math.max(a2(V,S,G,U),0.566-S),0.045);x=Math.max(x,Math.min(0.012-P,0.83-q));let j=A,l=0;if(v<j)j=v,l=1;if(x<j)j=x,l=2;return _.d=j,_.g=l,j},out:_}}function DG(D,$,Y,X){let[N,K,M]=Y,J=N+1,L=K+1,Q=new Float32Array(J*L*(M+1));for(let E=0;E<=M;E++)for(let O=0;O<=K;O++)for(let _=0;_<=N;_++)Q[_+J*(O+L*E)]=D($[0]+_*X,$[1]+O*X,$[2]+E*X);let H=new Int32Array(N*K*M).fill(-1),Z=[],W=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],B=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],C=new Float64Array(8);for(let E=0;E<M;E++)for(let O=0;O<K;O++)for(let _=0;_<N;_++){let F=0;for(let k=0;k<8;k++)if(C[k]=Q[_+W[k][0]+J*(O+W[k][1]+L*(E+W[k][2]))],C[k]<0)F++;if(F===0||F===8)continue;let I=0,q=0,G=0,P=0;for(let[k,T]of B){let V=C[k],S=C[T];if(V<0===S<0)continue;let A=V/(V-S);I+=W[k][0]+(W[T][0]-W[k][0])*A,q+=W[k][1]+(W[T][1]-W[k][1])*A,G+=W[k][2]+(W[T][2]-W[k][2])*A,P++}H[_+N*(O+K*E)]=Z.length/3,Z.push($[0]+(_+I/P)*X,$[1]+(O+q/P)*X,$[2]+(E+G/P)*X)}let R=[],U=(E,O,_)=>H[E+N*(O+K*_)];for(let E=1;E<M;E++)for(let O=1;O<K;O++)for(let _=1;_<N;_++){let F=Q[_+J*(O+L*E)];if(F<0!==Q[_+1+J*(O+L*E)]<0)R.push(U(_,O-1,E-1),U(_,O,E-1),U(_,O,E),U(_,O-1,E));if(F<0!==Q[_+J*(O+1+L*E)]<0)R.push(U(_-1,O,E-1),U(_,O,E-1),U(_,O,E),U(_-1,O,E));if(F<0!==Q[_+J*(O+L*(E+1))]<0)R.push(U(_-1,O-1,E),U(_,O-1,E),U(_,O,E),U(_-1,O,E))}return{pos:Z,quads:R}}var $G=0.0215;function YG(D,$,Y,X){let{field:N,out:K}=eZ(),M=$G,J=[-0.68,-0.03,-0.2],L=[Math.ceil(1.36/M),Math.ceil(1.7/M),Math.ceil(0.46/M)],{pos:Q,quads:H}=DG(N,J,L,M),Z=Q.length/3,W=Array(Z*3),B=(A,z,h,v,u)=>{u[0]=N(A+v,z,h)-N(A-v,z,h),u[1]=N(A,z+v,h)-N(A,z-v,h),u[2]=N(A,z,h+v)-N(A,z,h-v);let t=Math.hypot(u[0],u[1],u[2])||1;u[0]/=t,u[1]/=t,u[2]/=t},C=[0,0,0],R=Array.from({length:Z},()=>[]);for(let A=0;A<H.length;A+=4)for(let z=0;z<4;z++){let h=H[A+z],v=H[A+(z+1)%4];R[h].push(v),R[v].push(h)}for(let A=0;A<3;A++){let z=Q.slice();for(let h=0;h<Z;h++){let v=R[h];if(!v.length)continue;let u=0,t=0,d=0;for(let x of v)u+=Q[x*3],t+=Q[x*3+1],d+=Q[x*3+2];z[h*3]=Q[h*3]*0.5+u/v.length*0.5,z[h*3+1]=Q[h*3+1]*0.5+t/v.length*0.5,z[h*3+2]=Q[h*3+2]*0.5+d/v.length*0.5}for(let h=0;h<Z;h++){let v=z[h*3],u=z[h*3+1],t=z[h*3+2];for(let d=0;d<2;d++){let x=N(v,u,t);B(v,u,t,0.002,C);let j=Math.max(-M*0.5,Math.min(M*0.5,x));v-=C[0]*j,u-=C[1]*j,t-=C[2]*j}Q[h*3]=v,Q[h*3+1]=u,Q[h*3+2]=t}}let U=wK(),E=p7,O=[],_=(A,z,h,v,u=0,t=1)=>O.push({bone:A,a:z,b:h,r:v,k:t,side:u}),F=(A,z,h)=>new i(A,z,h);_(E.hips,F(-0.09,0.945,0),F(0.09,0.945,0),0.12),_(E.hips,F(0,0.95,0),F(0,1.04,0),0.13),_(E.spine,F(0,1.08,0),F(0,1.2,0),0.125),_(E.chest,F(0,1.23,0),F(0,1.42,0),0.13),_(E.chest,F(-0.08,1.41,0),F(0.08,1.41,0),0.12),_(E.neck,U[E.neck],U[E.head],0.05),_(E.head,F(0,1.6,0),F(0,1.72,0),0.09);for(let A of[1,-1]){let z=A>0?0:4,h=A>0?0:3,v=A>0?0:1,u=$7.armRestDir(A);_(E.clavL+z,U[E.clavL+z],U[E.armL+z],0.06,A),_(E.armL+z,U[E.armL+z].clone().addScaledVector(u,0.03),U[E.foreL+z],0.047,A),_(E.foreL+z,U[E.foreL+z],U[E.handL+z],0.038,A),_(E.handL+z,U[E.handL+z],U[E.handL+z].clone().addScaledVector(u,0.1),0.03,A),_(E.elbowL+v,U[E.foreL+z],U[E.foreL+z],0.04,A,1.8);let t=U[E.thighL+h],d=U[E.shinL+h],x=U[E.footL+h];_(E.thighL+h,t.clone().lerp(d,0.16),d,0.074,A),_(E.shinL+h,d,x,0.05,A),_(E.footL+h,x,o4(F(A*$7.hipX,0.025,0.14),A),0.04,A),_(E.kneeL+v,d,d,0.052,A,1.8)}let I=0.04,q=new i,G=new i,P=new i,k=new Float64Array(IK),T=D.pos.length/3;for(let A=0;A<Z;A++){let z=Q[A*3],h=Q[A*3+1],v=Q[A*3+2];N(z,h,v);let u=K.g;B(z,h,v,0.004,C),W[A*3]=C[0],W[A*3+1]=C[1],W[A*3+2]=C[2],q.set(z,h,v),k.fill(0);for(let j of O){G.copy(j.b).sub(j.a),P.copy(q).sub(j.a);let l=G.lengthSq(),c=l>0?Math.min(1,Math.max(0,P.dot(G)/l)):0,o=P.addScaledVector(G,-c).length(),a=Math.max(0,o*j.k-j.r)/I,U6=Math.exp(-a*a);if(j.side!==0)U6*=z0(-0.012,0.012,j.side*z);if(U6>k[j.bone])k[j.bone]=U6}let t=[];for(let j=0;j<4;j++){let l=-1,c=0.000001;for(let o=0;o<IK;o++)if(k[o]>c)c=k[o],l=o;if(l<0)break;t.push(l,c),k[l]=0}if(!t.length)t.push(E.hips,1);let d=0;for(let j=1;j<t.length;j+=2)d+=t[j];D.pos.push(z,h,v);let x=u===0?$:u===1?Y:X;D.col.push(x.r,x.g,x.b),D.mat.push(tZ+0.02*u),D.si.push(t[0]??0,t[2]??0,t[4]??0,t[6]??0),D.sw.push((t[1]??0)/d,(t[3]??0)/d,(t[5]??0)/d,(t[7]??0)/d)}let V=(A,z,h)=>{let v=Q[z*3]-Q[A*3],u=Q[z*3+1]-Q[A*3+1],t=Q[z*3+2]-Q[A*3+2],d=Q[h*3]-Q[A*3],x=Q[h*3+1]-Q[A*3+1],j=Q[h*3+2]-Q[A*3+2],l=u*j-t*x,c=t*d-v*j,o=v*x-u*d;if(l*(W[A*3]+W[z*3]+W[h*3])+c*(W[A*3+1]+W[z*3+1]+W[h*3+1])+o*(W[A*3+2]+W[z*3+2]+W[h*3+2])>=0)D.idx.push(T+A,T+z,T+h);else D.idx.push(T+A,T+h,T+z)},S=(A,z)=>(Q[A*3]-Q[z*3])**2+(Q[A*3+1]-Q[z*3+1])**2+(Q[A*3+2]-Q[z*3+2])**2;for(let A=0;A<H.length;A+=4){let z=H[A],h=H[A+1],v=H[A+2],u=H[A+3];if(z<0||h<0||v<0||u<0)continue;if(S(z,v)<=S(h,u))V(z,h,v),V(z,v,u);else V(z,h,u),V(h,v,u)}return{normals:W}}function XG(){let D=new jK,$=new i(1,0,0),Y=new i(0,1,0),X=new i(0,0,1),N=p7,K=new A7(0.25,0.168,0.124),M=new A7(0.37,0.38,0.4),J=o2(2568255),L=o2(3116963),Q=o2(15328472),H=o2(14182474),Z=o2(1184790),W=(O,_)=>O.clone().multiplyScalar(_),B=[];for(let O=0;O<360;)B.push(O*Math.PI/180),O+=O>=52.5&&O<127.5?7.5:O>=30&&O<150?11.25:22.5;{let _=[1.553,1.563,1.575,1.589,1.603,1.616,1.627,1.637,1.649,1.662,1.674,1.686,1.697,1.712,1.728,1.745,1.76,1.772].map((F)=>{let[I,q,G,P]=kK(F),k=F<1.622?0:F<1.638?(F-1.622)/0.016:Math.max(0,1-(F-1.638)/0.062)*0.9+0.1*t3(F-1.638,0.02),T=t3(F-1.674,0.011),V=t3(F-1.697,0.009),S=t3(F-1.604,0.008),A=t3(F-1.57,0.012),z=F<1.58?0.85:1;return{c:new i(0,TX(F),P*b3),ru:I*b3,rv:q*b3,rvb:G*b3,n:2.2,col:W(K,z),mat:s2.skin,w:F<1.57?[N.head,0.85,N.neck,0.15]:[N.head,1],f:(h,v,u)=>{if(u<=0)return[0,0];let t=v/b3,d=Math.abs(t);return[0,(0.023*k*t3(t,0.0125)+-0.0095*T*t3(d-0.031,0.016)+0.0058*V*z0(0.062,0.045,d)+0.0045*S*t3(t,0.022)+0.004*A*t3(t,0.025)+0.0048*t3(F-1.648,0.018)*t3(d-0.047,0.02)-0.002*t3(F-1.612,0.014)*t3(d-0.04,0.015))*b3]}}});D.loft($,X,_,B,0.004,0.007);for(let F of[1,-1]){let I=(q,G,P)=>({c:new i(F*q*b3,TX(1.655),(-0.012-(q-0.07)*0.5)*b3),ru:G*b3,rv:P*b3,col:W(K,0.92),mat:s2.skin,w:[N.head,1]});D.loft(Y,X,[I(0.068,0.014,0.012),I(0.082,0.021,0.014),I(0.088,0.017,0.009)],T0(8),null,0.002)}}{let O=o2(2365200),_=o2(4862496),I=[1.592,1.61,1.63,1.65,1.67,1.69,1.708,1.724,1.74,1.756,1.77,1.782,1.792].map((q)=>{let[G,P,k,T]=kK(Math.min(q,1.774)),V=q>1.774?Math.max(0.35,1-(q-1.774)*28):1,S=(A)=>{let z=Math.abs(A-Math.PI/2);if(z>Math.PI)z=Math.PI*2-z;let h=S0(1.724,1.6,z0(0.55,2.3,z))+0.004*Math.sin(A*5)-0.008*t3(z-0.75,0.25),v=z0(h-0.006,h+0.012,q),u=Math.sin(A*5+q*60)*Math.sin(q*90+A*2),t=z0(1.69,1.76,q),d=0.02*t3(z,0.8)*z0(1.71,1.75,q);return{m:v,lump:u,off:S0(-0.01,0.015+0.02*t+0.0065*u+d,v)}};return{c:new i(0,TX(q),T*b3),ru:G*V*b3,rv:P*V*b3,rvb:k*V*b3,n:2.2,col:O,mat:s2.hair,w:[N.head,1],f:(A,z,h)=>{let v=Math.hypot(z,h)||1,u=S(A).off*b3*1.25;return[z/v*u,h/v*u]},colf:(A)=>O.clone().lerp(_,Math.max(0,S(A).lump)*0.8+0.1)}});D.loft($,X,I,T0(30).map((q)=>q+0.05236),null,0.006)}{let O=[[0.096,0.03],[0.1,0.0415],[0.135,0.043],[0.139,0.032]];for(let _ of[1,-1]){let F=o4(new i(_*$7.hipX+1,$7.hipsY-$7.hipDown,0),_).sub(new i(_*$7.hipX,$7.hipsY-$7.hipDown,0));D.loft(F,X,O.map((I)=>({c:o4(new i(_*$7.hipX,I[0],0),_),ru:I[1],rv:I[1]+0.003,col:Z,mat:_>0?3.5:s2.gear,w:[_>0?N.shinL:N.shinR,1]})),T0(12),null,null)}}for(let O of[1,-1]){let _=O>0?0:4,F=N.foreL+_,I=N.handL+_,q=$7.armRestDir(O),G=new i(O*Math.cos(P2),Math.sin(P2),0),P=new i(O*($7.clavX+$7.shoulderX),$7.hipsY+$7.spineUp+$7.chestUp+$7.clavUp+$7.shoulderUp,0),k=(h)=>P.clone().addScaledVector(q,h);[[0.031,0.07,0.0095],[0.0105,0.078,0.0098],[-0.0105,0.072,0.0093],[-0.03,0.056,0.0082]].forEach(([h,v,u],t)=>{let d=0.32+t*0.09,x=k(0.626).addScaledVector(X,h).addScaledVector(G,-0.002),j=d*1.6,l=G.clone().multiplyScalar(Math.cos(j)).addScaledVector(q,Math.sin(j)),c=[],o=d*0.4;for(let a=0;a<4;a++){let U6=a===0?1.18:a===1?1.06:1-0.1*(a-1);c.push({c:x.clone().addScaledVector(G,a===0?0.003:0),ru:u*U6,rv:u*U6*1.05,col:K,mat:s2.skin,w:[I,1]});let s=v*(a===0?0.42:a===1?0.33:0.25);x.addScaledVector(q,Math.cos(o)*s).addScaledVector(G,-Math.sin(o)*s),o+=d}D.loft(l,X,c,T0(6),null,u*0.7)});let V=q.clone().multiplyScalar(0.8).addScaledVector(X,0.55).addScaledVector(G,-0.35).normalize(),S=new i().crossVectors(V,X).normalize(),A=new i().crossVectors(S,V).normalize(),z=k(0.568).addScaledVector(X,0.03).addScaledVector(G,-0.006);if(D.loft(S,A,[0,0.032,0.058,0.076].map((h,v)=>({c:z.clone().addScaledVector(V,h).addScaledVector(G,-0.004*v),ru:0.0135-v*0.0013,rv:0.014-v*0.0013,col:K,mat:s2.skin,w:[I,1]})),T0(6),null,0.007),O>0){let h=[[0.486,0.024],[0.49,0.0335],[0.512,0.0325],[0.516,0.023]];D.loft(G,X,h.map((v)=>({c:k(v[0]),ru:v[1],rv:v[1]+0.004,col:Z,mat:s2.gear,w:[F,1]})),T0(10),null,null)}}let C=D.pos.length/3,R=YG(D,K,M,J),U=D.build(),E=U.getAttribute("normal");for(let O=0;O<R.normals.length/3;O++)E.setXYZ(C+O,R.normals[O*3],R.normals[O*3+1],R.normals[O*3+2]);return U}var s4=(D)=>{let $=new A7().setHex(D);return`${$.r.toFixed(4)}, ${$.g.toFixed(4)}, ${$.b.toFixed(4)}`},NG=$7.clavX+$7.shoulderX,KG=$7.hipsY+$7.spineUp+$7.chestUp+$7.clavUp+$7.shoulderUp,TK=$7.hipsY-$7.hipDown,MG="0.2500, 0.1680, 0.1240",JG="0.3700, 0.3800, 0.4000",LG=s4(2568255),QG=s4(15328472),WG=s4(3116963),ZG=s4(14182474);function fK(){let D=XG(),$=zK(),X=wK().map((J,L)=>{let Q=new DD;return Q.name=Object.keys(p7)[L]??`b${L}`,Q.position.copy(J),Q});SK.forEach((J,L)=>J.forEach((Q)=>X[Q].quaternion.setFromAxisAngle(new i(0,0,1),(L===0?1:-1)*t2)));let N={uRimColor:{value:new A7(1,0.7,0.45)},uSunView:{value:new i(0,0.2,-1)},uGoofy:{value:0},uTime:{value:0},uFlutter:{value:0}},K=new G5({vertexColors:!0,roughness:0.7,metalness:0});K.onBeforeCompile=(J)=>{J.uniforms.uRimColor=N.uRimColor,J.uniforms.uSunView=N.uSunView,J.uniforms.uGoofy=N.uGoofy,J.uniforms.uTime=N.uTime,J.uniforms.uFlutter=N.uFlutter,J.vertexShader=J.vertexShader.replace("#include <common>",`#include <common>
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
          vec2 apv = vec2(axr - ${NG.toFixed(4)}, vRest.y - ${KG.toFixed(4)});
          float at = apv.x * ${Math.sin(P2).toFixed(5)} - apv.y * ${Math.cos(P2).toFixed(5)};
          float perp = sqrt(max(dot(apv, apv) - at * at, 0.0) + vRest.z * vRest.z);
          vec2 lq = vec2(axr - ${$7.hipX.toFixed(4)}, vRest.y - ${TK.toFixed(4)});
          float ly = ${TK.toFixed(4)} - lq.x * ${Math.sin(t2).toFixed(5)} + lq.y * ${Math.cos(t2).toFixed(5)};
          if (at > 0.12 && perp < 0.075) gMat = at < 0.195 ? 1.0 : 0.0;
          else if (vRest.y > 0.898) gMat = vRest.y < 1.56 && length(vRest - vec3(0.0, 1.512, 0.012)) > 0.079 && !(vRest.y > 1.455 && length(vec2(vRest.x, vRest.z + 0.01)) < 0.0705) ? 1.0 : 0.0;
          else gMat = ly > 0.557 ? 1.1 : 0.0;
          diffuseColor.rgb = gMat < 0.5 ? vec3(${MG}) : gMat < 1.05 ? vec3(${JG}) : vec3(${LG});
          if (gMat > 1.05) {
            // board-short stripes along the (bind-pose splayed) leg
            float e = 0.0012;
            float white = smoothstep(0.685 + e, 0.685 - e, ly) * smoothstep(0.596 - e, 0.596 + e, ly);
            float teal = smoothstep(0.672 + e, 0.672 - e, ly) * smoothstep(0.622 - e, 0.622 + e, ly);
            float coral = smoothstep(0.612 + e, 0.612 - e, ly) * smoothstep(0.596 - e, 0.596 + e, ly);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${QG}), white);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${WG}), teal);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${ZG}), coral);
          }
        }
        float skinMask = 1.0 - smoothstep(0.2, 0.8, gMat);
        if (vMat < 0.2 && vRest.y > 1.54 && vRest.z > 0.03) {
          // face paint in rest space: eyes, brows, mouth
          vec2 fp = vec2(abs(vRest.x) / ${b3.toFixed(3)}, 1.553 + (vRest.y - ${vK.toFixed(3)}) / ${b3.toFixed(3)});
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
        #include <opaque_fragment>`)};let M=new J4(D,K);M.name="rider-body";for(let J of X)M.add(J);return M.updateMatrixWorld(!0),M.bind(new $D(X)),M.castShadow=!0,M.receiveShadow=!0,M.frustumCulled=!1,{mesh:M,bones:X,rest:$,material:K,uniforms:N,triangles:(D.getIndex()?.count??0)/3,dispose(){D.dispose(),K.dispose(),M.skeleton.dispose()}}}var o3={length:1.32,halfWidth:0.262,thickness:0.02,y0:-0.026,deckY:-0.016,plug:[0,-0.015,-0.6]},a4=(D,$,Y)=>{let X=Math.min(1,Math.max(0,(Y-D)/($-D)));return X*X*(3-2*X)};function SX(D){let $=Math.min(1,Math.max(0,D)),Y=Math.sin(Math.PI*Math.pow($,0.9));return o3.halfWidth*Math.pow(Math.max(Y,0),0.56)*(1-0.2*a4(0.5,1,$))*(1-0.1*a4(0.4,0,$))}function GG(D){let $=a4(0.5,1,D),Y=a4(0.22,0,D);return 0.06*$*$+0.01*Y*Y}function EG(){let $=[-1,-0.8,-0.55,-0.28,0,0.28,0.55,0.8,1],Y=[30,60,90].map((L)=>L*Math.PI/180),X=[],N=[],K=[],M=$.length+Y.length*2;for(let L of[1,-1]){let Q=X.length/3;for(let H=0;H<=36;H++){let Z=0.5-0.5*Math.cos(Math.PI*H/36),W=(Z-0.5)*o3.length,B=SX(Z),C=Math.min(o3.thickness/2,B),R=o3.y0+GG(Z),U=[];for(let E=Y.length-1;E>=0;E--)U.push([-(B-C+C*Math.sin(Y[E])),C*Math.cos(Y[E])]);for(let E of $)U.push([E*(B-C),C]);for(let E of Y)U.push([B-C+C*Math.sin(E),C*Math.cos(E)]);for(let[E,O]of U){X.push(E,R+L*O,W);let _=0.5+E/0.28*0.5;N.push(L>0?0.01+0.48*_:0.51+0.48*(1-_),Z)}}for(let H=0;H<36;H++)for(let Z=0;Z<M-1;Z++){let W=Q+H*M+Z,B=W+1,C=W+M,R=C+1;if(L>0)K.push(W,C,B,B,C,R);else K.push(W,B,C,B,R,C)}}let J=new K3;return J.setAttribute("position",new c7(X,3)),J.setAttribute("uv",new c7(N,2)),J.setIndex(K),J.computeVertexNormals(),zX(J),J}function HG(){let X=document.createElement("canvas"),N=document.createElement("canvas");X.width=N.width=1024,X.height=N.height=1024;let K=X.getContext("2d"),M=N.getContext("2d"),J=(C,R)=>C*512+(0.01+0.48*(0.5+(C?-R:R)/0.28*0.5))*1024,L=(C)=>(1-C)*1024,Q=(C,R,U,E=0,O=1)=>{C.beginPath();let _=96;for(let F=0;F<=_;F++){let I=E+(O-E)*F/_,q=Math.max(0,SX(I)-U);if(F===0)C.moveTo(J(R,q),L(I));else C.lineTo(J(R,q),L(I))}for(let F=_;F>=0;F--){let I=E+(O-E)*F/_;C.lineTo(J(R,-Math.max(0,SX(I)-U)),L(I))}C.closePath()},H=(C,R,U,E,O,_)=>{C.fillStyle=_,C.beginPath(),C.moveTo(J(R,-0.3),L(U-E*0.3)),C.lineTo(J(R,0.3),L(U+E*0.3)),C.lineTo(J(R,0.3),L(U+E*0.3+O)),C.lineTo(J(R,-0.3),L(U-E*0.3+O)),C.closePath(),C.fill()};M.fillStyle="rgb(0,46,0)",M.fillRect(0,0,1024,1024),K.fillStyle="#1f7f95",K.fillRect(0,0,512,1024),K.save(),Q(K,0,0.014),K.clip();let Z=K.createLinearGradient(0,L(1),0,L(0));Z.addColorStop(0,"#f4efe2"),Z.addColorStop(1,"#e7e1d2"),K.fillStyle=Z,K.fillRect(0,0,512,1024),H(K,0,0.8,0.35,0.05,"#1f7f95"),H(K,0,0.862,0.35,0.018,"#e0603f"),H(K,0,0.893,0.35,0.2,"#232c3b"),K.fillStyle="#e0603f",K.beginPath(),K.arc(J(0,0),L(0.72),15,0,Math.PI*2),K.fill(),K.strokeStyle="#232c3b",K.lineWidth=3;for(let C=0;C<3;C++)K.beginPath(),K.arc(J(0,0),L(0.72)+8,24+C*9,Math.PI*1.15,Math.PI*1.85),K.stroke();K.restore(),K.strokeStyle="#e0603f",K.lineWidth=3,Q(K,0,0.03),K.stroke();let W=(C,R)=>{C.fillStyle=R;for(let O of[-1,1]){C.save(),Q(C,0,0.045,0.045,0.43),C.clip();let _=J(0,O*0.006),F=J(0,O*0.3);C.fillRect(Math.min(_,F),L(0.43),Math.abs(F-_),L(0.045)-L(0.43)),C.restore()}let U=L(0.66),E=L(0.56);C.beginPath(),C.roundRect(J(0,-0.12),U,J(0,0.12)-J(0,-0.12),E-U,14),C.fill()};W(K,"#23262b"),W(M,"rgb(0,225,0)"),K.save(),K.beginPath(),Q(K,0,0.045,0.045,0.43),K.clip(),K.strokeStyle="rgba(255,255,255,0.08)",K.lineWidth=2;for(let C=-40;C<80;C++)K.beginPath(),K.moveTo(C*18,L(0.03)),K.lineTo(C*18+500,L(0.03)-500),K.moveTo(C*18,L(0.03)),K.lineTo(C*18-500,L(0.03)-500),K.stroke();K.restore(),K.fillStyle="#1f7f95",K.fillRect(J(0,-0.2),L(0.105),J(0,0.2)-J(0,-0.2),7),K.strokeStyle="rgba(255,255,255,0.1)",K.lineWidth=2;for(let C=1;C<6;C++)K.beginPath(),K.moveTo(J(0,-0.12),L(0.66)+C*13),K.lineTo(J(0,0.12),L(0.66)+C*13),K.stroke();K.fillStyle="#232c3b",K.fillRect(512,0,512,1024),K.save(),Q(K,1,0.012),K.clip();let B=K.createLinearGradient(0,L(1),0,L(0));return B.addColorStop(0,"#f0a23c"),B.addColorStop(0.55,"#e0603f"),B.addColorStop(1,"#b9383f"),K.fillStyle=B,K.fillRect(512,0,512,1024),H(K,1,0.14,0.55,0.11,"#232c3b"),H(K,1,0.275,0.55,0.025,"#f4efe2"),H(K,1,0.33,0.55,0.14,"#1f7f95"),H(K,1,0.5,0.55,0.02,"#f4efe2"),H(K,1,0.74,0.55,0.035,"#f4efe2"),H(K,1,0.8,0.55,0.3,"#232c3b"),K.fillStyle="#f4efe2",K.beginPath(),K.arc(J(1,0),L(0.62),46,0,Math.PI*2),K.fill(),K.fillStyle="#e0603f",K.beginPath(),K.arc(J(1,0),L(0.62),30,Math.PI,0),K.fill(),K.restore(),{color:X,rough:N}}function yK(D,$){let Y=EG(),{color:X,rough:N}=HG(),K=new YD(X);K.colorSpace=q0,K.anisotropy=$,K.minFilter=n3;let M=new YD(N);M.anisotropy=$;let J=new G5({map:K,roughnessMap:M,roughness:1,metalness:0});J.onBeforeCompile=(Q)=>{Object.assign(Q.uniforms,D.uniforms),Q.vertexShader=Q.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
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
        #include <opaque_fragment>`)};let L=new t7(Y,J);return L.name="rider-board",L.castShadow=!0,L.receiveShadow=!0,{mesh:L,triangles:(Y.getIndex()?.count??0)/3,dispose(){Y.dispose(),J.dispose(),K.dispose(),M.dispose()}}}var U5={chest:new i,hips:new i,valid:!1},S3=0,e5=1,PD=Math.PI*2,wX=($7.thigh+$7.shin)*0.995,UG=($7.upperArm+$7.foreArm)*0.995,aB=new i(1,0,0),w0=new i(0,1,0),pK=new i(0,0,1),CG=new R5,BG=new w7,E3=new J3,C7=new i,p3=new i,A2=new i,e3=new i,j0=new i,bK=new i;function P3(D,$,Y,X){return D.setFromEuler(CG.set(Y,$,X,"YXZ"))}function v0(D,$,Y){if(e3.copy($).normalize(),j0.copy(Y).addScaledVector(e3,-Y.dot(e3)),j0.lengthSq()<0.00000001)j0.set(e3.y,e3.z,e3.x).addScaledVector(e3,-(e3.x*e3.y+e3.y*e3.z+e3.z*e3.x));return j0.normalize(),bK.crossVectors(e3,j0),D.setFromRotationMatrix(BG.makeBasis(e3,j0,bK))}var hK=v0(new J3,new i(0,-1,0),pK).invert(),xK=[1,-1].map((D)=>v0(new J3,$7.armRestDir(D),new i(0,0,-1)).invert());function gK(D,$,Y,X,N,K,M){C7.copy($).sub(D);let J=C7.length();if(J<0.0001)C7.set(0,-1,0),J=0.0001;if(C7.multiplyScalar(1/J),J>K)J=K,$.copy(D).addScaledVector(C7,J);let L=I6((Y*Y+J*J-X*X)/(2*Y*J),-1,1),Q=Math.sqrt(1-L*L);if(p3.copy(N).addScaledVector(C7,-N.dot(C7)),p3.lengthSq()<0.00000001)p3.set(C7.y,C7.z,C7.x).addScaledVector(C7,-(C7.x*C7.y+C7.y*C7.z+C7.z*C7.x));p3.normalize(),M.copy(D).addScaledVector(C7,Y*L).addScaledVector(p3,Y*Q)}class D2{hip=new i;hipQ=new J3;spPitch=0;spRoll=0;spTwist=0;headYaw=0;headPitch=0;footP=[new i,new i];footQ=[new J3,new J3];knee=[new i,new i];handP=[new i,new i];elbow=[new i,new i];handAbs=[new i,new i];handAbsW=[0,0];planted=0;clear(){this.hip.set(0,0,0),this.hipQ.set(0,0,0,0),this.spPitch=this.spRoll=this.spTwist=this.headYaw=this.headPitch=this.planted=0;for(let D=0;D<2;D++)this.footP[D].set(0,0,0),this.footQ[D].set(0,0,0,0),this.knee[D].set(0,0,0),this.handP[D].set(0,0,0),this.elbow[D].set(0,0,0),this.handAbs[D].set(0,0,0),this.handAbsW[D]=0;return this}add(D,$){let Y=(X,N)=>{let K=X.x*N.x+X.y*N.y+X.z*N.z+X.w*N.w<0?-$:$;X.x+=N.x*K,X.y+=N.y*K,X.z+=N.z*K,X.w+=N.w*K};this.hip.addScaledVector(D.hip,$),Y(this.hipQ,D.hipQ),this.spPitch+=D.spPitch*$,this.spRoll+=D.spRoll*$,this.spTwist+=D.spTwist*$,this.headYaw+=D.headYaw*$,this.headPitch+=D.headPitch*$,this.planted+=D.planted*$;for(let X=0;X<2;X++)this.footP[X].addScaledVector(D.footP[X],$),Y(this.footQ[X],D.footQ[X]),this.knee[X].addScaledVector(D.knee[X],$),this.handP[X].addScaledVector(D.handP[X],$),this.elbow[X].addScaledVector(D.elbow[X],$),this.handAbs[X].addScaledVector(D.handAbs[X],$*D.handAbsW[X]),this.handAbsW[X]+=D.handAbsW[X]*$;return this}finish(){this.hipQ.normalize();for(let D=0;D<2;D++)if(this.footQ[D].normalize(),this.handAbsW[D]>0.0001)this.handAbs[D].multiplyScalar(1/this.handAbsW[D]);return this}shift(D){this.hip.add(D);for(let $=0;$<2;$++)this.footP[$].add(D),this.handAbs[$].add(D);return this}}var s3={run:0,ride:1,air:2,wipe:3,glide:4,end:5},FG={idle:s3.run,run:s3.run,throw:s3.run,jumpOn:s3.ride,ride:s3.ride,carve:s3.ride,pump:s3.ride,land:s3.ride,stumble:s3.ride,air:s3.air,wipeout:s3.wipe,glide:s3.glide},uK=[10,16,16,14,4,9],OG=1.28,e2=[-0.3,0.13,0.1,-0.25,0.05,-1.95];if(typeof location<"u"){let D=new URLSearchParams(location.search).get("carry");if(D)D.split(",").forEach(($,Y)=>e2[Y]=Number($))}var jX=(D,$,Y,X)=>D+($-D)*(1-Math.exp(-Y*X)),RG=(D)=>D-Math.floor(D),mK=(D,$,Y,X,N)=>{let K=1-N;return K*K*K*D+3*K*K*N*$+3*K*N*N*Y+N*N*N*X};function lK(){let D=null,$=null,Y=null,X=new J2;X.name="rider-root";let N=null,K=14,M=5,J=!0,L=[1,0,0,0,0,0],Q=[new D2,new D2,new D2,new D2,new D2,new D2],H=new D2,Z=new D2,W=!1,B=!0,C=new i,R=new i,U=10,E=0.3,O=new i,_=new J3,F=10,I=0,q=0,G=0,P=0,k=1,T=0,V=0,S=0,A=0,z=0,h=0,v=0,u,t=0,d=0,x=[new i,new i],j=[new i,new i],l=new i,c=new i,o=new i,a=!1,U6=new i,s=new J3,e=new J3,p=new w7,b=new w7,G6=new i,M6=new J3,w6=new w7,d6=new J3,n=new i,H6=new i,Z6=new J3,Y6=new i(1,1,1),N6={st:null,time:0,sgn:1,front:S3,speedN:0,crouch:0,trim:0,toe:0,lean:0,depth:0},J6=(L6,o6)=>{return C7.set(L6,0,o6).applyQuaternion(s),(D?D.water.heightAt(U6.x+C7.x,U6.z+C7.z,N6.time):U6.y)-U6.y},m=(L6,o6,x6,v6,l6,n6)=>{L6.footP[o6].set(x6,o3.deckY+$7.ankleH,v6).applyMatrix4(w6),L6.footQ[o6].copy(d6).multiply(P3(E3,l6,0,0)),L6.knee[o6].set(0,0.15,1).applyQuaternion(L6.footQ[o6]).addScaledVector(C7.set(0,0,n6).applyQuaternion(d6),1)},K6=(L6,o6,x6,v6,l6,n6)=>{let{sgn:J7,front:M7}=N6,F7=1-M7;m(L6,M7,J7*0.05,0.22,-J7*0.92,0.04),m(L6,F7,J7*0.075,-0.33,-J7*1.42,0.1);let B7=1-0.75*I;A2.set((N6.lean*n6+n.x*0.18)*B7,1,n.z*0.14*B7).normalize(),L6.hip.set(J7*0.02,o3.deckY,-0.07+N6.trim*0.09).applyMatrix4(w6).addScaledVector(A2,o6),L6.hip.x+=J7*l6,L6.hipQ.setFromUnitVectors(w0,A2).multiply(P3(E3,x6,v6,0)),L6.planted=1},f=(L6)=>{let{sgn:o6,front:x6}=N6,v6=N6.st.rider.poseTime,l6=Math.max(N6.toe,0),n6=Math.max(-N6.toe,0),J7=q,M7=G,F7=Math.max(S,A),B7=I6(v7(N6.crouch,Math.min(N6.crouch,0.5),I)+0.08*N6.speedN+0.28*J7+0.1*Math.abs(N6.toe)+0.3*F7,0,1.1),G7=-o6*(1.12-0.12*n6)+0.2*t;K6(L6,v7(0.83,0.63,B7),G7,0.08+0.16*B7,0.04+0.11*B7-0.06*l6+0.05*n6+o6*0.05*M7*Math.sin(v6*13),0.5),L6.spPitch=0.12+0.38*B7+0.2*l6-0.1*n6+0.08*N6.speedN,L6.spTwist=o6*(0.5+0.12*l6-0.1*n6)+0.35*t,L6.spRoll=-o6*N6.trim*0.12+0.4*M7*Math.sin(v6*13+1),L6.headYaw=I6(-(G7+L6.spTwist)+0.5*t,-1.25,1.25),L6.headPitch=-0.35*L6.spPitch,L6.headYaw=I6(L6.headYaw+o6*1.5*A,-1.3,1.3);for(let U7=0;U7<2;U7++){let q7=U7===S3?1:-1,d7=U7===x6,I7=L6.handP[U7],i7=I6(Math.max(N6.speedN*0.9,Math.abs(N6.lean),M7,I),0,1);if(d7)I7.set(q7*(0.33+0.07*i7),-0.27+0.1*i7,0.17);else I7.set(q7*(0.34+0.08*i7),-0.31+0.09*i7,0.1);if(d7)I7.lerp(C7.set(q7*0.36,-0.04,0.26),l6);else I7.lerp(C7.set(q7*0.3,-0.5,0.3),l6);I7.lerp(C7.set(q7*0.34,-0.1,0.36),n6),I7.lerp(C7.set(q7*0.42,-0.34,d7?0.16:0.04),I*0.8),I7.lerp(C7.set(q7*0.5,-0.12+0.05*Math.sin(N6.time*9+U7*2)*A,d7?0.2:-0.02),F7*0.85),I7.y-=0.16*(N6.crouch-0.35)+0.16*J7-0.05*N6.speedN,I7.x+=q7*0.04*J7,I7.z-=0.07*N6.speedN;let Y3=v6*15+U7*Math.PI;I7.y+=0.26*M7*Math.sin(Y3)+0.018*Math.sin(N6.time*2.3+U7*2.1)*(0.4+N6.speedN),I7.z+=0.2*M7*Math.cos(Y3)+0.014*Math.sin(N6.time*1.7+U7),L6.elbow[U7].set(0,-1,-0.55)}},R6=(L6)=>{let o6=N6.sgn,x6=Math.sin(N6.time*1.3);K6(L6,0.8-0.012*x6,-o6*0.95,0.04,0.02,0.4),L6.spPitch=0.1,L6.spTwist=o6*0.4,L6.spRoll=0.02*x6,L6.headYaw=o6*0.45,L6.headPitch=-0.05;for(let v6=0;v6<2;v6++){let l6=v6===S3?1:-1;L6.handP[v6].set(l6*(0.2+0.015*x6),-0.46,0.08),L6.elbow[v6].set(l6*0.3,-0.4,-1)}},T6=(L6)=>{let{sgn:o6,front:x6}=N6,v6=N6.st.board.airTime,l6=u6(0.04,0.3,v6),n6=Math.abs(V),J7=-o6*1.05;K6(L6,v7(0.78,0.43,l6),J7,0.1+0.15*l6,0.03+0.05*l6,0.15);for(let M7=0;M7<2;M7++)L6.knee[M7].addScaledVector(C7.set(0,0,M7===x6?0.5:-0.5).applyQuaternion(d6),l6);L6.spPitch=0.25+0.45*l6,L6.spTwist=o6*0.45,L6.headYaw=I6(-(J7+L6.spTwist),-1.2,1.2),L6.headPitch=0.1*l6;for(let M7=0;M7<2;M7++){let F7=M7===S3?1:-1;if(M7===x6)L6.handP[M7].set(F7*0.22,-0.45,0.3),L6.handAbs[M7].set(-o6*(o3.halfWidth-0.01),o3.deckY+0.05,0).applyMatrix4(w6),L6.handAbsW[M7]=l6*T*(1-n6),L6.elbow[M7].set(F7*0.6,-0.3,-0.6);else L6.handP[M7].set(F7*0.4,v7(0,0.2,l6),-0.06),L6.elbow[M7].set(0,-1,-0.4);L6.handP[M7].lerp(C7.set(F7*0.1+0.16*Math.sign(V),-0.24,0.24),n6)}L6.spTwist+=0.45*V,L6.headYaw=I6(L6.headYaw+0.7*V,-1.3,1.3)},b6=(L6)=>{let o6=N6.sgn,x6=N6.st.rider.poseTime,v6=Math.max(0,-J6(0,0)),l6=u6(0.45,0.02,v6)*u6(0.08,0.4,x6),n6=u6(2,3,x6)*l6,J7=1-0.85*l6,M7=0.025*Math.sin(N6.time*2.2),F7=Math.max(0.3-N6.depth,-0.42)+M7;L6.hip.set(0,v7(v7(v7(0.8,0.45,u6(0,0.3,x6)),0.1+M7,l6),F7,n6),0.1*l6),P3(L6.hipQ,-o6*0.5*Math.min(x6*2,1)*(1-n6),v7(v7(Math.min(x6*5.5,1.7),1.48,l6),-0.15,n6),0.7*Math.sin(x6*3.2)*(1-l6)),L6.spPitch=0.3*Math.sin(x6*9)*J7-0.25*l6*(1-n6)+0.3*n6,L6.spTwist=0.4*Math.sin(x6*7+1)*J7,L6.headPitch=-0.45*l6*(1-n6)+0.1*n6,L6.headYaw=0.5*n6*Math.sin(N6.time*1.1);for(let B7=0;B7<2;B7++){let G7=B7===S3?1:-1;L6.handP[B7].set(G7*(0.36+0.08*l6),0.22+0.2*Math.sin(x6*17+B7*2)*J7+0.1*l6,0.15+0.2*Math.cos(x6*13+B7)*J7),L6.handP[B7].lerp(C7.set(G7*0.36,-0.3+0.03*Math.sin(N6.time*2.6+B7*2),0.26),n6),L6.elbow[B7].set(G7*0.4,-0.6,-0.6),C7.set(G7*0.13,-0.66+0.14*Math.sin(x6*15+B7*3)*J7,0.1+0.3*Math.cos(x6*11+B7*3)*J7-0.12*l6),C7.lerp(p3.set(G7*0.2,-0.36,0.5),n6),L6.footP[B7].copy(C7.applyQuaternion(L6.hipQ)).add(L6.hip),L6.footQ[B7].copy(L6.hipQ).multiply(P3(E3,G7*0.3*n6,v7(0.7,0.2,n6),0)),L6.knee[B7].set(G7*(0.2+0.5*n6),0.6*n6,1).applyQuaternion(L6.hipQ)}L6.planted=0},$6=(L6)=>{let{sgn:o6,front:x6}=N6;L6.hip.set(0,0.98,0),P3(L6.hipQ,-o6*0.55,0.12,0),L6.spPitch=0.05,L6.spTwist=o6*0.25,L6.headYaw=o6*0.3,L6.headPitch=0.25;for(let v6=0;v6<2;v6++){let l6=v6===S3?1:-1,n6=v6===x6;if(n6)L6.handP[v6].set(l6*0.3,-0.16,0.3);else L6.handP[v6].set(l6*0.42,-0.1,-0.16);if(L6.elbow[v6].set(l6*0.3,-1,-0.6),n6)C7.set(l6*0.1,-0.62,0.42);else C7.set(l6*0.1,-0.5,-0.4);L6.footP[v6].copy(C7.applyQuaternion(E3.setFromAxisAngle(w0,-o6*0.25))).add(L6.hip),P3(L6.footQ[v6],-o6*0.5,n6?0.25:1,0),L6.knee[v6].set(0,0,1)}L6.planted=0},_6=(L6,o6,x6,v6)=>{for(let n6=0;n6<2;n6++){let J7=n6===S3?1:-1,M7=RG(o6+(n6===S3?0:0.5)),F7,B7,G7;if(M7<0.36){let U7=M7/0.36,q7=v7(0.36,-0.5,U7);if(G7=U7<0.15?v7(-0.2,0,U7/0.15):u6(0.5,1,U7),G7>0)F7=$7.ankleH*Math.cos(G7)+0.13*Math.sin(G7),B7=q7+0.13+$7.ankleH*Math.sin(G7)-0.13*Math.cos(G7);else F7=$7.ankleH+0.02*-G7*5,B7=q7}else{let U7=(M7-0.36)/0.64;B7=mK(-0.377,-0.62,0.52,0.36,U7),F7=mK(0.15,0.25+0.42*x6,0.26+0.22*x6,0.095,U7),G7=v7(1,-0.2,u6(0.2,1,U7))}L6.footP[n6].set(J7*0.07,v7(F7,$7.ankleH,v6),v7(B7,0,v6)).lerp(C7.set(J7*0.1,$7.ankleH,0),v6),P3(L6.footQ[n6],J7*0.12*v6,G7*(1-v6),0),L6.knee[n6].set(J7*0.06,0.1,1)}},B6=(L6)=>{let o6=N6.st.rider,x6=Math.hypot(o6.vel.x,o6.vel.z),v6=I6(x6/8,0,1),l6=1-u6(0.3,1.6,x6),n6=o6.stride,J7=Math.cos(PD*n6),M7=Math.sin(PD*n6),F7=P;_6(L6,n6,v6,l6);let B7=v7($7.hipsY-0.06-0.02*v6+0.03*v6*Math.cos(2*PD*n6+0.9),$7.hipsY-0.02,l6)-0.1*F7;L6.hip.set(0.012*M7*v6,B7,0.03);let G7=-0.13*v6*J7*(1-l6);P3(L6.hipQ,G7,(0.12+0.13*v6)*(1-l6)+0.25*F7,0.05*v6*M7*(1-l6)),L6.spPitch=(0.1+0.13*v6)*(1-l6)+0.5*F7,L6.spTwist=0.3*v6*J7*(1-l6)-0.25*F7,L6.spRoll=-0.04*v6*M7,L6.headYaw=-0.5*(L6.spTwist+G7),L6.headPitch=-(0.18+0.2*v6)*(1-l6)-0.35*F7;let U7=0.5-0.5*J7;L6.handP[S3].set(0.05,-0.36,-0.2).lerp(C7.set(-0.05,-0.2,0.27),U7).lerp(C7.set(0.07,-0.5,0.03),l6),L6.handP[S3].lerp(C7.set(0.16,-0.4,-0.14),F7),L6.elbow[S3].set(0.3,-0.4-0.3*F7,-1),L6.handP[e5].set(-0.05,-0.36,-0.2).lerp(C7.set(0.05,-0.2,0.27),1-U7).lerp(C7.set(-0.07,-0.5,0.03),l6),L6.handP[e5].lerp(C7.set(-0.04,-0.36,0.44),F7),L6.elbow[e5].set(-0.5,-0.4,-1),H6.set(e2[0],e2[1],e2[2]).applyQuaternion(E3.setFromAxisAngle(w0,G7*0.5)).add(L6.hip),H6.y+=0.012*Math.cos(2*PD*n6)*v6,P3(Z6,e2[3]+0.03*M7*v6,e2[4]+0.03*J7*v6,e2[5]+0.03*M7*v6),C7.set(o3.halfWidth-0.03,o3.y0,0.04).applyQuaternion(Z6),p3.set(-(o3.halfWidth-0.03),o3.y0,0.04).applyQuaternion(Z6),L6.handAbs[e5].copy(C7.y<p3.y?C7:p3).add(H6),L6.handAbs[e5].y+=0.06,L6.handAbs[e5].x-=0.02,L6.handAbsW[e5]=k,L6.planted=0},a6=[B6,f,T6,b6,R6,(L6)=>{let o6=N6.st.run.ending;if(!o6)return R6(L6);let x6=N6.sgn,v6=o6.time;if(o6.reason==="sank"){let G7=J6(0,0),U7=u6(0,0.5,v6),q7=u6(0.85,1.35,v6),d7=u6(0.45,0.7,v6)*(1-q7),I7=u6(0.7,1.1,G7),i7=0.03*Math.sin(N6.time*2.4)*I7,Y3=Math.max(G7-0.08,0.3)-0.3*d7,s6=-x6*v7(1.1,0.75,q7);L6.hip.set(0,v7(v7(0.84,Y3,U7*U7),$7.hipsY-0.02+i7,q7),0),P3(L6.hipQ,s6,v7(-1.2*U7,0.05,q7),0.22*Math.sin(v6*5)*U7*(1-q7)),L6.spPitch=v7(-0.25*U7+0.5*d7,0.1,q7),L6.spTwist=x6*0.3*(1-q7),L6.headPitch=v7(0.45*U7,-0.08,q7),L6.headYaw=x6*0.55*q7;let j7=1-u6(0.45,0.7,v6);for(let s7=0;s7<2;s7++){let y=s7===S3?1:-1,Q6=v6*13+s7*Math.PI,z6=L6.handP[s7];z6.set(y*0.4,0.42,0.12).lerp(C7.set(y*0.48,0.2+0.3*Math.sin(Q6),0.12+0.3*Math.cos(Q6)),j7),z6.lerp(C7.set(y*0.5,I6(G7-1.4,-0.5,-0.06)+0.02*Math.sin(N6.time*2.6+s7*2),0.2+0.05*Math.sin(N6.time*2.1+s7*2)),q7),L6.elbow[s7].set(y*0.4,-0.7,-0.5),C7.set(y*0.14,-0.72+0.22*U7,0.1+0.38*U7+0.16*Math.sin(v6*11+s7*3)*U7).applyQuaternion(L6.hipQ).add(L6.hip),p3.set(y*0.12,$7.ankleH+I7*0.04*Math.sin(N6.time*3+s7*Math.PI),0).applyAxisAngle(w0,s6),L6.footP[s7].copy(C7).lerp(p3,q7),L6.footQ[s7].copy(L6.hipQ).multiply(P3(E3,0,0.6,0)).slerp(P3(E3,s6+y*0.12,0.5*I7,0),q7),L6.knee[s7].set(y*0.1,0.25,1).applyQuaternion(L6.hipQ)}L6.planted=0;return}let l6=o6.reason!=="stalled",n6=u6(0.62,0.95,v6);_6(L6,0.5+(Math.min(v6,1)-0.3)/0.64,l6?0.2:0.42,n6);let J7=u6(0,0.32,v6),M7=l6?0:u6(0,0.18,v6)*(1-u6(0.45,1,v6)),F7=-x6*1.1*(1-J7);L6.hip.set(0,$7.hipsY-0.03-0.08*M7-0.03*(1-n6),0.03),P3(L6.hipQ,F7,0.08+0.42*M7,0),L6.spPitch=0.08+0.45*M7+(l6?0:0.16*n6),L6.spTwist=x6*0.4*(1-J7),L6.headPitch=l6?-0.12*n6:-0.3*M7+0.22*n6,L6.headYaw=l6?0:x6*0.3*n6;let B7=l6&&o6.reason!=="replay"?u6(0.4,0.75,v6)*(1-u6(2.8,3.4,v6)):0;for(let G7=0;G7<2;G7++){let U7=G7===S3?1:-1,q7=L6.handP[G7];if(q7.set(U7*0.09,-0.5,0.03),L6.elbow[G7].set(U7*0.3,-0.4,-1),q7.lerp(C7.set(U7*0.4,-0.02+0.16*Math.sin(v6*16+G7*Math.PI),0.36),M7),G7===N6.front&&B7>0)q7.lerp(C7.set(U7*0.2,0.5+0.03*Math.sin(v6*9)*(1-u6(0.8,1.6,v6)),0.1),B7),L6.elbow[G7].set(U7*1,-0.2,-0.3)}L6.planted=0}],g=new i,w=new i,D6=new i,V6=new i,E6=new i,S6=new J3,k6=new J3,C6=new J3,W6=new J3,P6=new J3,r=new i,A6=new i,F6=new i,f6=new i,m6=new i,g6=new i,p6=new i,r6=new J3,t6=(L6)=>{if(!$)return;let o6=$.bones,x6=(v6,l6,n6)=>{let J7=o6[v6];J7.position.copy(l6),J7.quaternion.copy(n6)};if(L6.planted>0.5)for(let v6=0;v6<3;v6++)for(let l6=0;l6<2;l6++){g.set((l6===S3?1:-1)*$7.hipX,-$7.hipDown,0).applyQuaternion(L6.hipQ).add(L6.hip),C7.copy(L6.footP[l6]).sub(g);let n6=C7.length();if(n6>wX)L6.hip.addScaledVector(C7,(n6-wX)/n6)}x6(p7.hips,L6.hip,L6.hipQ),w.set(0,$7.spineUp,0).applyQuaternion(L6.hipQ).add(L6.hip),S6.copy(L6.hipQ).multiply(P3(E3,L6.spTwist*0.35,L6.spPitch*0.45,L6.spRoll*0.5)),x6(p7.spine,w,S6),D6.set(0,$7.chestUp,0).applyQuaternion(S6).add(w),k6.copy(S6).multiply(P3(E3,L6.spTwist*0.65,L6.spPitch*0.55,L6.spRoll*0.5)),x6(p7.chest,D6,k6),V6.set(0,$7.neckUp,0).applyQuaternion(k6).add(D6),C6.copy(k6).multiply(P3(E3,L6.headYaw*0.4,L6.headPitch*0.4,0)),x6(p7.neck,V6,C6),E6.set(0,$7.headUp,0).applyQuaternion(C6).add(V6),W6.copy(C6).multiply(P3(E3,L6.headYaw*0.6,L6.headPitch*0.6,0)),x6(p7.head,E6,W6);for(let v6=0;v6<2;v6++){let l6=v6===S3?1:-1,n6=v6===S3?0:4,J7=v6===S3?0:3,M7=L6.handP[v6];A2.copy(M7).add(x[v6]);let F7=I6((A2.y+0.1)/0.45,-0.15,1)*0.32;if(r.set(l6*$7.clavX,$7.clavUp,0).applyQuaternion(k6).add(D6),P6.copy(k6).multiply(E3.setFromAxisAngle(pK,l6*F7)),x6(p7.clavL+n6,r,P6),A6.set(l6*$7.shoulderX,$7.shoulderUp,0).applyQuaternion(P6).add(r),F6.copy(A2).applyQuaternion(k6).add(A6),L6.handAbsW[v6]>0)F6.lerp(L6.handAbs[v6],I6(L6.handAbsW[v6],0,1));p6.copy(L6.elbow[v6]).applyQuaternion(k6),gK(A6,F6,$7.upperArm,$7.foreArm,p6,UG,f6),v0(r6,C7.copy(f6).sub(A6),p6).multiply(xK[v6]),x6(p7.armL+n6,A6,r6),v0(E3,C7.copy(F6).sub(f6),p6).multiply(xK[v6]),x6(p7.foreL+n6,f6,E3),x6(p7.elbowL+v6,f6,r6.slerp(E3,0.5)),x6(p7.handL+n6,F6,E3),g.set(l6*$7.hipX,-$7.hipDown,0).applyQuaternion(L6.hipQ).add(L6.hip),g6.copy(L6.footP[v6]),p6.copy(L6.knee[v6]),gK(g,g6,$7.thigh,$7.shin,p6,wX,m6),v0(r6,C7.copy(m6).sub(g),p6).multiply(hK),x6(p7.thighL+J7,g,r6),v0(E3,C7.copy(g6).sub(m6),p6).multiply(hK),x6(p7.shinL+J7,m6,E3),x6(p7.kneeL+v6,m6,r6.slerp(E3,0.5)),x6(p7.footL+J7,g6,L6.footQ[v6])}},L7=new i,O7=new i,D7=new i,c6=new i,k7=(L6)=>{if(!N||!$)return;if(N.visible=L6,!L6)return;let o6=N.geometry.getAttribute("position"),x6=N.geometry.getAttribute("normal"),v6=N6.front===S3?3:0,l6=C7.copy($.bones[p7.footL+v6].position);l6.y+=0.04,l6.applyMatrix4(p);let n6=p3.set(o3.plug[0],o3.plug[1],o3.plug[2]).applyQuaternion(M6).add(G6),J7=l6.distanceTo(n6);if(J7>2.6){N.visible=!1;return}let M7=Math.max(0.04,(1.15-J7)*0.45),F7=A2.copy(l6).add(n6).multiplyScalar(0.5);F7.y=Math.max(Math.min(l6.y,n6.y)-M7,Math.min(l6.y,n6.y)-0.3,G6.y-0.02);let B7=L7,G7=O7,U7=D7,q7=c6;for(let d7=0;d7<K;d7++){let I7=d7/(K-1),i7=1-I7;if(B7.set(0,0,0).addScaledVector(l6,i7*i7).addScaledVector(F7,2*i7*I7).addScaledVector(n6,I7*I7),G7.set(0,0,0).addScaledVector(l6,-2*i7).addScaledVector(F7,2*i7-2*I7).addScaledVector(n6,2*I7).normalize(),U7.crossVectors(G7,w0),U7.lengthSq()<0.000001)U7.set(1,0,0);U7.normalize(),q7.crossVectors(G7,U7);for(let Y3=0;Y3<M;Y3++){let s6=Y3/M*PD,j7=Math.cos(s6),s7=Math.sin(s6),y=U7.x*j7+q7.x*s7,Q6=U7.y*j7+q7.y*s7,z6=U7.z*j7+q7.z*s7,O6=d7*M+Y3;o6.setXYZ(O6,B7.x+y*0.006,B7.y+Q6*0.006,B7.z+z6*0.006),x6.setXYZ(O6,y,Q6,z6)}}o6.needsUpdate=!0,x6.needsUpdate=!0};return{name:"rider",init(L6){D=L6,u=L6.water.sample(0,0,0),$=fK(),Y=yK(L6.sky,Math.min(8,L6.renderer.gl.capabilities.getMaxAnisotropy())),X.add($.mesh);let o6=new K3,x6=K*M;o6.setAttribute("position",new R3(new Float32Array(x6*3),3)),o6.setAttribute("normal",new R3(new Float32Array(x6*3),3));let v6=[];for(let l6=0;l6<K-1;l6++)for(let n6=0;n6<M;n6++){let J7=l6*M+n6,M7=l6*M+(n6+1)%M;v6.push(J7,J7+M,M7,M7,J7+M,M7+M)}o6.setIndex(v6),N=new t7(o6,new G5({color:1382428,roughness:0.5,side:V3})),N.frustumCulled=!1,N.castShadow=!1,L6.scene.add(X,Y.mesh,N),J=!0,U5.valid=!1},update(L6,o6){if(!D||!$||!Y)return;let{rider:x6,board:v6}=L6,l6=L6.run.ending??null,n6=o6.dt,J7=J;J=!1;for(let s6 of o6.events)if(s6.type==="reset")J7=!0;if(N6.st=L6,N6.time=o6.time,N6.sgn=x6.stance==="regular"?1:-1,N6.front=x6.stance==="regular"?S3:e5,N6.speedN=I6(v6.speed/12,0,1),N6.crouch=x6.crouch,N6.trim=v6.trim,x6.onBoard)U6.set(v6.pos.x,v6.pos.y,v6.pos.z);else if(U6.set(x6.pos.x,x6.pos.y,x6.pos.z),x6.pose==="wipeout")U6.y=Math.max(U6.y,D.water.heightAt(U6.x,U6.z,o6.time)-0.12);else if(l6){let s6=D.water.heightAt(U6.x,U6.z,o6.time),j7=Math.max(D.water.seabedAt(U6.x,U6.z),s6-OG);U6.y=v7(U6.y,j7,l6.reason==="sank"?u6(0.3,0.8,l6.time):u6(0.03,0.3,l6.time))}N6.depth=Math.max(0,D.water.heightAt(U6.x,U6.z,o6.time)-D.water.seabedAt(U6.x,U6.z));let M7=2*Math.atan2(x6.quat.y,x6.quat.w);s.setFromAxisAngle(w0,M7),e.copy(s).invert(),p.compose(U6,s,Y6),b.copy(p).invert();let F7=v6.attach==="held",B7=l6&&!x6.onBoard&&x6.pose!=="wipeout"?s3.end:FG[x6.pose]??s3.run;if(J7){U=F=10;for(let s6=0;s6<L.length;s6++)L[s6]=s6===B7?1:0;I=x6.pose==="jumpOn"?1:0,q=0,G=x6.pose==="stumble"?1:0,P=x6.pose==="throw"?1:0,k=F7?1:0,T=v6.airborne?1:0,h=t=0;for(let s6=0;s6<2;s6++)x[s6].set(0,0,0),j[s6].set(0,0,0);a=!1,c.set(0,0,0),o.set(0,0,0)}else{if(x6.onBoard&&!W){R.copy(C).sub(U6).applyQuaternion(e),U=0,E=I6(0.16+R.length()/6,0.2,0.42);for(let s6=0;s6<L.length;s6++)L[s6]=s6===B7?1:0}if(!F7&&B)O.copy(G6),_.copy(M6),F=0}U+=n6,F+=n6;let G7=(s6,j7,s7)=>J7?j7:jX(s6,j7,s7,n6);I=G7(I,x6.pose==="jumpOn"?1:0,9),q=G7(q,x6.pose==="land"?Math.sin(Math.PI*I6(x6.poseTime/0.4,0,1)):0,22),G=G7(G,Math.max(x6.pose==="stumble"?1:0,x6.onBoard?I6((v6.wobble??0)*1.6,0,1):0),8),P=G7(P,x6.pose==="throw"?1:0,18),k=G7(k,F7?1:0,30),D.water.sample(v6.pos.x,v6.pos.z,o6.time,u),v=G7(v,F7?0:0.03*u6(0.2,0.8,u.foam),10);let U7=v6.pos.y-u.height;if(T=G7(T,v6.airborne?u6(0.05,0.25,v6.airTime)*u6(0.25,0.8,U7):0,12),J7)d=v6.yaw;if(n6>0){let s6=v6.yaw-d;s6=Math.atan2(Math.sin(s6),Math.cos(s6)),t=jX(t,I6(s6/n6,-2,2)*(x6.onBoard?1:0),8,n6);let j7=s6/n6;V=jX(V,x6.onBoard&&v6.airborne?Math.sign(j7)*u6(2.5,5.5,Math.abs(j7)):0,12,n6),d=v6.yaw}for(let s6 of o6.events)if(s6.type==="land"&&(s6.spin??0)%2===1)S=1;let q7=x6.onBoard&&!v6.airborne?-(v6.vel.x*Math.sin(v6.yaw)+v6.vel.z*Math.cos(v6.yaw)):0;if(J7)V=S=0;S=G7(S,0,3.2),A=G7(A,u6(0.4,1.4,q7),6);for(let s6=0;s6<L.length;s6++){let j7=s6===B7?1:0;L[s6]=G7(L[s6],j7,j7?uK[s6]:uK[B7])}if(!F7){if(G6.set(v6.pos.x,v6.pos.y,v6.pos.z),M6.set(v6.quat.x,v6.quat.y,v6.quat.z,v6.quat.w),T>0.001)M6.multiply(P3(E3,0,-0.24*T,N6.sgn*0.3*T));if(!v6.airborne)G6.y+=v;if(l6){if(l6.reason==="sank"){let s6=u6(0,0.25,l6.time)*(1-u6(0.7,1.3,l6.time));M6.multiply(P3(E3,0,0.3*s6,N6.sgn*0.14*s6)),G6.y+=-0.07*s6+0.012*Math.sin(o6.time*2.3)*u6(1,1.5,l6.time)}else if(l6.reason==="stalled"){let s6=u6(0,0.07,l6.time)*(1-u6(0.1,0.45,l6.time));M6.multiply(P3(E3,0,0.1*s6,0))}}if(F<0.24){let s6=u6(0,0.24,F);C7.copy(O).addScaledVector(p3.set(x6.vel.x,0,x6.vel.z),F),G6.lerpVectors(C7,G6,s6),G6.y+=0.05*Math.sin(Math.PI*s6),M6.copy(E3.copy(_).slerp(M6,u6(0,0.7,s6)))}}w6.compose(G6,M6,Y6).premultiply(b),d6.copy(e).multiply(M6),n.set(0,1,0).applyQuaternion(d6);let d7=x6.onBoard&&!v6.airborne?I6(x6.lean,-1,1):0;if(J7)z=d7;else if(n6>0){let s6=Math.min(n6,0.03333333333333333);h+=(-(z-d7)*110-h*15)*s6,z+=h*s6}N6.lean=I6(z,-1.2,1.2),N6.toe=-N6.sgn*N6.lean,Z.clear();let I7=0;for(let s6=0;s6<a6.length;s6++){let j7=L[s6];if(j7<0.002)continue;a6[s6](Q[s6].clear()),Z.add(Q[s6],j7),I7+=j7}if(Z.finish(),I7>0&&Math.abs(I7-1)>0.0001){let s6=1/I7;Z.hip.multiplyScalar(s6),Z.spPitch*=s6,Z.spRoll*=s6,Z.spTwist*=s6,Z.headYaw*=s6,Z.headPitch*=s6,Z.planted*=s6;for(let j7=0;j7<2;j7++)Z.footP[j7].multiplyScalar(s6),Z.knee[j7].multiplyScalar(s6),Z.handP[j7].multiplyScalar(s6),Z.elbow[j7].multiplyScalar(s6),Z.handAbsW[j7]*=s6}if(U<E){let s6=U/E,j7=u6(0,1,s6),s7=A2.copy(R).multiplyScalar(1-j7);s7.y+=(0.16+0.06*R.length())*Math.sin(Math.PI*s6);let y=new i().copy(s7),Q6=1-u6(0,0.3,s6),z6=u6(0.4,1,s6),O6=Q[s3.ride];if(f(O6.clear()),Z.clear(),Q6>0.001){let q6=Q[s3.run];B6(q6.clear()),q6.handAbsW[e5]=0,q6.shift(y),Z.add(q6,Q6)}$6(H.clear()),H.shift(y),Z.add(H,1-Q6-z6),Z.add(O6,z6),Z.finish(),Z.planted=z6>0.98?1:0}if(n6>0&&a){let s6=Math.min(n6,0.03333333333333333);if(C7.copy(U5.chest).sub(l).multiplyScalar(1/n6),p3.copy(C7).sub(c).multiplyScalar(1/n6),c.copy(C7),p3.lengthSq()>3600)p3.setLength(60);o.lerp(p3,1-Math.exp(-n6*18)),C7.copy(o).applyQuaternion(e).applyQuaternion(E3.copy(k6).invert());for(let j7=0;j7<2;j7++){let s7=x[j7],y=j[j7];if(y.addScaledVector(s7,-130*s6).addScaledVector(y,-13*s6).addScaledVector(C7,-0.9*s6),s7.addScaledVector(y,s6),s7.lengthSq()>0.019600000000000003)s7.setLength(0.14)}}if(t6(Z),F7)G6.copy(H6).applyMatrix4(p),M6.copy(s).multiply(Z6);if(X.position.copy(U6),X.quaternion.copy(s),X.updateMatrixWorld(!0),Y.mesh.position.copy(G6),Y.mesh.quaternion.copy(M6),l.copy(U5.chest),U5.chest.copy(D6).applyMatrix4(p),U5.hips.copy(Z.hip).applyMatrix4(p),!a||J7)l.copy(U5.chest);a=!0,U5.valid=!0,k7(x6.onBoard||x6.pose==="wipeout"||l6!==null);let i7=D.renderer.sunDirection;$.uniforms.uSunView.value.set(i7.x,i7.y,i7.z).transformDirection(D.camera.matrixWorldInverse);let Y3=D.renderer.sun;$.uniforms.uRimColor.value.copy(Y3.color).multiplyScalar(Y3.intensity*0.42),$.uniforms.uGoofy.value=N6.sgn<0?1:0,$.uniforms.uTime.value=o6.time,$.uniforms.uFlutter.value=I6((x6.onBoard?v6.speed:Math.hypot(x6.vel.x,x6.vel.z))/11,0,1),W=x6.onBoard,B=F7,C.copy(U6)},dispose(){if(D&&$&&Y&&N)D.scene.remove(X,Y.mesh,N),N.geometry.dispose(),N.material.dispose(),$.dispose(),Y.dispose();U5.valid=!1,D=null,$=null,Y=null,N=null}}}var qG={menu:"runup",runup:"runup",throw:"runup",mount:"chase",skim:"chase",wave:"wave",air:"air",wipeout:"chase",summary:"summary"},dK=0.3,N5=(D)=>Math.atan2(Math.sin(D),Math.cos(D)),V2=(D,$)=>1-Math.exp(-D*$);function cK(){let D=null,$=null,Y=!0,X=0,N=new i,K=new i,M=new i,J=new i,L=new i,Q=new i,H=Math.PI,Z=4,W=1.5,B=v3.camera.fov,C=0,R=-1,U=-1,E,O=0,_=0,F=0,I=-10,q="chase",G=!1,P=0,k=-1,T=1,V=0,S=-1,A=1,z=null,h=!1,v=null,u=0,t=0,d=()=>{if(h=!1,v!==null)h=v;else try{h=globalThis.__skim?.replay?.().mode==="replay"}catch{h=!1}},x={az:Math.PI,dist:4,height:1.5,lookUp:0.9,lookAhead:3,fov:55,rate:4},j=(s,e)=>{let p=X<k?P*((k-X)/T):0;if(s>=p)P=s,T=Math.max(e,0.001),k=X+e},l=(s,e)=>{V=s,A=Math.max(e,0.001),S=X+e},c=(s,e,p)=>{let G6=D.water.sample(s,e,p,E),M6=G6.height,w6=G6.lip;if(w6&&w6.waveId>=0&&w6.strength>0.05&&e>w6.pos.z-0.7&&e<w6.crestZ+0.4)M6=Math.max(M6,w6.pos.y+0.15,w6.height);return M6},o=(s,e,p)=>{let{rider:b,board:G6}=e,M6=b.onBoard?G6.yaw:0;if(b.onBoard&&!G6.airborne&&Math.abs(Math.sin(M6))>0.14&&Math.cos(M6)>-0.2)R=Math.sign(Math.sin(M6));if(s==="wave"){let d6=b.pos.z-2.2,n=p.sample(b.pos.x+3.2,d6,e.t,E).breaking+E.foam*0.5,H6=p.sample(b.pos.x-3.2,d6,e.t,E).breaking+E.foam*0.5,Z6=Math.abs(n-H6)>0.3?n<H6?1:-1:R;if(Z6!==U&&(Math.abs(n-H6)>0.3||e.run.phaseTime<0.05))U=Z6}else if(s!=="air"||G)U=R},a=(s,e,p)=>{let{rider:b,board:G6,run:M6,score:w6}=e,d6=b.onBoard?I6(G6.speed/12,0,1):0,n=I6((w6.multiplier-1)/5+w6.flow*0.2,0,1),H6=v3.camera.fov,Z6=0,Y6=0;for(let f of p.waves(e.t))if(f.crestZ>b.pos.z+1.5){Z6=1-I6((f.crestZ-b.pos.z-4)/30,0,1),Y6=Math.min(f.height,2.5);break}let N6=M6.phase==="wipeout",J6=s==="wave"?1:0,m=b.onBoard&&G6.airborne?Math.max(0,G6.pos.y-p.heightAt(G6.pos.x,G6.pos.z,e.t)):0,K6=u6(0.15,1,m);return x.az=N5(u+Math.PI),x.dist=2.75+0.8*d6+0.35*n+0.45*J6+1*K6+(N6?0.6:0),x.height=Math.max(-0.5,1.25+0.15*d6+0.32*Y6*Z6+0.2*J6-0.7*m),x.lookUp=N6?0.25:v7(0.55+0.4*Y6*Z6+0.1*J6,0.5,K6),x.lookAhead=N6?0.5:v7(3+3*Z6-0.8*J6,1.5,K6),x.fov=H6+3*d6+7*d6*n+5*K6,x.rate=M6.phase==="mount"?5:3.2,u},U6=(s,e,p)=>{let{rider:b,board:G6,run:M6,score:w6}=e,d6=b.onBoard?I6(G6.speed/12,0,1):0,n=I6((w6.multiplier-1)/5+w6.flow*0.2,0,1),H6=b.onBoard?G6.yaw:0,Z6=v3.camera.fov,Y6=0,N6=0;for(let J6 of p.waves(e.t))if(J6.crestZ>b.pos.z+1.5){Y6=1-I6((J6.crestZ-b.pos.z-4)/30,0,1),N6=Math.min(J6.height,2.5);break}switch(s){case"runup":{let J6=G6.attach==="free";x.az=Math.PI+0.05,x.dist=J6?3.1:3.6,x.height=J6?1.25:1.55,x.lookUp=0.92,x.lookAhead=3,x.fov=Z6,x.rate=4;break}case"chase":{let J6=M6.phase==="wipeout",m=N5(H6);if(x.az=Math.PI+m*(0.45+0.55*u6(1,2.5,Math.abs(m)))+0.05*Math.cos(m),x.dist=2.65+0.8*d6+0.35*n+(J6?0.6:0),x.height=1.2+0.15*d6+0.32*N6*Y6,x.lookUp=J6?0.25:0.55+0.4*N6*Y6,x.lookAhead=J6?0.5:3+3*Y6,x.fov=Z6+3*d6+7*d6*n,x.rate=M6.phase==="mount"?5:3.2,h&&!J6&&M6.phase!=="mount")x.az+=0.6*Math.sin(e.t*0.4),x.height*=v7(1,0.62,0.5+0.5*Math.sin(e.t*0.27+1));break}case"wave":{let J6=Math.abs(Math.sin(H6)),m=I6(0.5+0.45*J6,0.5,0.95);x.az=Math.PI-U*m,x.dist=3.9+0.6*d6+0.4*n,x.height=1.45+0.15*d6,x.lookUp=0.7,x.lookAhead=1.2,x.fov=Z6+2+6*d6*n,x.rate=2.6;break}case"air":{let J6=G6.pos.y-p.heightAt(G6.pos.x,G6.pos.z,e.t),m=Math.max(O,u6(0.9,1.6,J6)*u6(0.45,0.7,G6.airTime));if(O=m,U6(q,e,p),x.az=x.az+N5(U*1.25-x.az)*m,x.dist=v7(x.dist,4.7,m),x.height=v7(x.height,-1.1,m),x.lookUp=v7(x.lookUp,0.3,m),x.lookAhead=v7(x.lookAhead,0,m),x.fov=v7(x.fov,Z6+7,m),x.rate=v7(3.2,4.6,m),h){let K6=1-I6(e.timeScale,0,1);x.az+=U*0.7*G6.airTime*m,x.dist-=1.1*K6*m,x.fov-=6*K6*m}_=m;break}case"orbit":case"summary":{let J6=M6.ending??null;x.az=0.85-0.1*(s!=="summary"?e.t:J6?J6.time-X3.state.endingTime:M6.phaseTime);let m=!b.onBoard&&(!J6||J6.reason==="sank");x.dist=m?3.5:J6?4:4.3,x.height=m?1.35:J6?1.5:1.7,x.lookUp=m?0.2:J6?0.7:0.78,x.lookAhead=0,x.fov=Z6-3,x.rate=J6&&M6.phase!=="summary"?2.8:1.8;break}}return H6};return{name:"camera",init(s){if(D=s,Y=!0,E=s.water.sample(0,0,0),typeof location<"u"){let e=new URLSearchParams(location.search).get("cam");if(e){let b=e.split(",").map(Number);if(b.length>=3&&b.every(Number.isFinite))z=b}let p=new URLSearchParams(location.search).get("cine");if(p!==null)v=p!=="0"}d()},update(s,e){if(!D)return;X=e.time;let{water:p,camera:b}=D,G6=e.dt;for(let J6 of e.events)if(J6.type==="reset")Y=!0,d();else if(J6.type==="land"){let m=J6.grade;if(F>0.5)I=J6.t;j(m==="perfect"?0.04:m==="good"?0.06:m==="sketchy"?0.1:0.15,m==="perfect"?0.25:0.4),l(-2.5-3.5*u6(0.7,1.5,J6.airTime??0),0.35)}else if(J6.type==="wipeout")j(0.16,0.55);else if(J6.type==="launch")O=u6(0.7,1,2*J6.vel.y/9.81),l(2+3*O,0.4);else if(J6.type==="judgement"&&J6.what==="mount")j(J6.grade==="perfect"?0.02:0.045,0.22);let M6=$??(s.run.ending&&s.run.phase!=="wipeout"?"summary":qG[s.run.phase]);if(M6==="chase"||M6==="wave")q=M6,O=0;if(F=_,_=0,G=Y,Y&&M6==="air")O=1;o(M6,s,p);{let J6=s.board,m=u;if(s.rider.onBoard){if(Math.hypot(J6.vel.x,J6.vel.z)>1.2)m=Math.atan2(J6.vel.x,J6.vel.z);else if(Y)m=J6.yaw}else if(M6==="runup")m=0;if(Y)u=N5(m);else if(G6>0)u=N5(u+I6(N5(m-u)*V2(14,G6),-4*G6,4*G6))}let w6=!h&&!z&&(M6==="chase"||M6==="wave"||M6==="air"),d6=w6?a(M6,s,p):U6(M6,s,p);if(z)x.az=(z[0]??180)*Math.PI/180,x.height=z[1]??1.4,x.dist=z[2]??3,x.fov=z[3]??40,x.lookUp=z[4]??0.95,x.lookAhead=0;let n=s.rider.onBoard?s.board.pos:s.rider.pos;if(U5.valid)M.set(U5.hips.x,n.y,U5.hips.z);else M.set(n.x,n.y,n.z);let H6=x.height;if(M6==="air"&&!z&&!w6&&_>0){let J6=M.x+Math.sin(x.az)*x.dist,m=M.z+Math.cos(x.az)*x.dist,K6=Math.max(-0.85,p.heightAt(J6,m,e.time)+1-M.y);H6=v7(x.height+1.1*_,K6,_)}if(Y)N.copy(M),H=x.az,t=0,Z=x.dist,W=H6,B=x.fov;else if(G6>0){let J6=V2(14,G6);N.x+=(M.x-N.x)*J6,N.z+=(M.z-N.z)*J6,N.y+=(M.y-N.y)*V2(M6==="air"?9:6,G6);let m=V2(x.rate,G6);if(w6){let K6=Math.min(G6,0.03333333333333333);t+=(N5(x.az-H)*40-t*7.6)*K6,H=N5(H+t*K6);let f=N5(H-x.az);if(Math.abs(f)>dK){if(H=N5(x.az+Math.sign(f)*dK),t*f>0)t=0}}else t=0,H=N5(H+N5(x.az-H)*V2(x.rate*(M6==="air"?1:0.3+0.7*u6(0.2,1.6,X-I)),G6));Z+=(x.dist-Z)*m,W+=(H6-W)*m,B+=(x.fov-B)*V2(3,G6)}if(J.set(N.x+Math.sin(d6)*x.lookAhead,N.y+x.lookUp,N.z+Math.cos(d6)*x.lookAhead),Y)K.copy(J);else if(G6>0)K.lerp(J,V2(7,G6));L.set(N.x+Math.sin(H)*Z,N.y+W,N.z+Math.cos(H)*Z);let Z6=c(L.x,L.z,e.time)+0.45-L.y;if(!z){let J6=N.y+0.9;for(let m=1;m<=5;m++){let K6=m*0.15;Q.set(v7(L.x,N.x,K6),0,v7(L.z,N.z,K6));let f=c(Q.x,Q.z,e.time)+0.22;Z6=Math.max(Z6,(f-J6*K6)/(1-K6)-L.y)}}if(Z6=Math.max(0,Z6),Y)C=Z6;else if(G6>0)C+=(Z6-C)*V2(Z6>C?16:2.2,G6);L.y+=Math.max(C,Z6>C?v7(C,Z6,0.5):C),L.y=Math.max(L.y,c(L.x,L.z,e.time)+0.3),Y=!1,globalThis.__skimCam={live:w6,cine:h,offDeg:N5(H-u-Math.PI)*180/Math.PI,headingDeg:u*180/Math.PI},b.position.copy(L);let Y6=w6?I6(N5(x.az-H)*0.16,-0.05,0.05):0;if(e.time<k){let J6=P*u6(0,1,(k-e.time)/T),m=e.time;b.position.x+=(Math.sin(m*61.3)+0.6*Math.sin(m*127.1+1.3))*J6*0.6,b.position.y+=(Math.sin(m*79.7+0.7)+0.6*Math.sin(m*143.3+2.1))*J6*0.6,Y6+=Math.sin(m*53.9+0.4)*J6*0.22}if(b.up.set(0,1,0),b.lookAt(K),Y6!==0)b.rotateZ(Y6);let N6=I6(B+(e.time<S?V*u6(0,1,(S-e.time)/A):0),25,85);if(Math.abs(b.fov-N6)>0.01)b.fov=N6,b.updateProjectionMatrix()},shake(s,e){j(s,e)},punchFov(s,e){l(s,e)},setMode(s){$=s},setCinematic(s){v=s,d()},dispose(){D=null}}}var $2=1/v3.sim.hz,_G=new x7;function PG(){let D=(Y)=>Y.preventDefault(),$={passive:!1};for(let Y of["gesturestart","gesturechange","gestureend","contextmenu","dblclick","selectstart","dragstart"])document.addEventListener(Y,D,$);document.addEventListener("touchmove",D,$),document.addEventListener("touchstart",(Y)=>{if(!(Y.target instanceof HTMLElement&&Y.target.closest("button, input")))Y.preventDefault()},$)}async function AG(){let D=M1(location.search),$=document.getElementById("game"),Y=document.getElementById("hud");PG();let X=oY[D.quality??Y1()],N=D.phase?null:ZX(location.hash),K=N?await m1(N):null;if(N&&!K)history.replaceState(null,"",location.pathname+location.search);let M=K?K.seed:D.seed,J=K?K.spot:v3.world.defaultSpot,L=R1(M,H1(M,J)),Q={sample:0,lipAt:0};{let W6=L.sample.bind(L);L.sample=(r,A6,F6,f6)=>{return Q.sample++,W6(r,A6,F6,f6)};let P6=L.lipAt?.bind(L);if(P6)L.lipAt=(r,A6,F6,f6)=>{return Q.lipAt++,P6(r,A6,F6,f6)}}let H={water:L,seed:M,spot:J},Z=S1(H),W=Z.state,B=()=>D.autopilot?_1(H):l1($),C=K?null:B(),R=K?"replay":"play",U=K?LX(K,Z):null,E=y1(Z),O=[],_=0,F=!1,I=!1,q=D.freeze?D.warmup:0,G=!1,P=!0,k=[],T=0,V=[],S=structuredClone(W),A=structuredClone(W),z=()=>{S.t=W.t,Object.assign(S.board.pos,W.board.pos),Object.assign(S.board.quat,W.board.quat),Object.assign(S.rider.pos,W.rider.pos),Object.assign(S.rider.quat,W.rider.quat)},h=()=>{for(let W6 of W.events){O.push(W6);let P6=j.eventCounts;if(P6)P6[W6.type]=(P6[W6.type]??0)+1;if(W6.type==="phase")j.phaseLog.push({phase:W6.to,t:W6.t,frame:j.frame});else if(W6.type==="reset")z()}},v=ZK($,X);if(D.dpr)v.setDprOverride?.(D.dpr);let u=L1(),t=0,d=0,x={sample:0,lipAt:0},j=J1(D,{getState:()=>W,setPhase(W6,P6){if(E.cancel(),Z.setPhase(W6,P6),h(),z(),_=0,j.ready=!1,D.freeze)q=D.warmup;return new Promise((r)=>k.push(r))},setPaused:(W6)=>{F=W6},renderStats:()=>v.stats(),advance(W6){return T+=Math.max(0,Math.floor(W6)),T>0?new Promise((P6)=>V.push(P6)):Promise.resolve()}}),l=[],c={track(W6,P6){return l.push(W6.catch((r)=>j.errors.push(`asset ${P6??"?"}: ${String(r)}`))),W6}},o=EK(),a=VK(),U6=cK(),s=[o,BK(),qK(),OK(),lK(),a,U6],e={renderer:v,scene:v.scene,camera:v.camera,water:L,sky:o.shader,particles:a,quality:X,assets:c,seed:M},p={modules:{},firstFrame:0,ready:0},b=/[?&]gpu(sync)?=/.test(location.search),G6=/[?&]gpusync=1/.test(location.search),M6=0,w6=new Uint8Array(4),d6=new Set((new URLSearchParams(location.search).get("hide")??"").split(",").filter(Boolean)),n=[],H6=document.getElementById("boot"),Z6=0;for(let W6 of s){H6?.style.setProperty("--p",`${Math.round(++Z6/(s.length+2)*100)}%`),await new Promise((A6)=>setTimeout(A6,0));let P6=performance.now(),r=new Set(v.scene.children);if(await W6.init(e),d6.has(W6.name)){for(let A6 of v.scene.children)if(!r.has(A6))n.push(A6)}if(b)v.gl.getContext().readPixels(0,0,1,1,6408,5121,w6);p.modules[W6.name]=performance.now()-P6}{let W6=performance.now();H6?.style.setProperty("--p","92%");let P6=new F3(1,1,{type:x3}),r=v.gl.getRenderTarget();v.gl.setRenderTarget(P6);try{await v.gl.compileAsync(v.scene,v.camera)}catch{}v.gl.setRenderTarget(r),P6.dispose(),p.modules.compile=performance.now()-W6}let Y6=()=>Math.min(window.devicePixelRatio||1,v.quality.dprCap),N6=(W6)=>{if(W6===X.tier)return;X=oY[W6],e.quality=X,v.setQuality(X);for(let P6 of s)P6.onQualityChange?.(X)},J6=Q1({maxDpr:Y6,setDpr:(W6)=>v.setDprOverride?.(W6>=Y6()-0.01?null:W6),tier:()=>X.tier,setTier:N6},{enabled:D.adapt!==!1&&!D.dpr&&!!v.setDprOverride,tierPinned:D.quality!==null}),m=LK();if(await m.init(Y),D.nohud)m.setVisible(!1);let K6=s1(),f=a1();if(document.fonts?.ready)c.track(document.fonts.ready,"fonts");if(W.t=D.t,K)Z.setReplay?.(!0),Z.restart(M,K.startT),W.rider.stance=K.stance;else if(D.phase)Z.setPhase(D.phase,D.t);else Z.restart(M),E.begin();h(),S=structuredClone(W),A=structuredClone(W);let R6=()=>{if(F)F=!1,K6.resume();h(),z(),_=0},T6=()=>{if(!U||U.done)return;while(!U.done)U.step($2);R6()};if(K)m.setReplay?.({name:K.name,total:K.summary.total});else if(N)m.callout("THAT REPLAY LINK IS NOT VALID","warn",3);m.setShare?.(async(W6)=>{let P6=E.last;if(!P6)return null;let r=await WX({...P6,name:W6});return{url:`${location.origin}${location.pathname}#r=${r}`,title:"Skimline",text:p1(P6.summary)}}),m.onAction((W6)=>{switch(W6){case"pause":F=!0,K6.suspend();break;case"resume":F=!1,K6.resume();break;case"restart":case"skip":if(R==="replay"){if(W6==="skip")T6();break}Z.restart(),E.begin(),R6();break;case"watch":if(R!=="replay"||!K)break;U=LX(K,Z),Z.restart(M,K.startT),W.rider.stance=K.stance,R6();break;case"beat":if(R!=="replay"||!K)break;R="challenge",U=null,Z.setReplay?.(!1),C??=B(),m.setReplay?.(null),m.setChallenge?.({name:K.name,total:K.summary.total}),Z.restart(M,K.startT),E.begin(),R6();break;default:break}}),window.addEventListener("keydown",(W6)=>{if(R==="replay"&&W6.key==="Enter"&&!(W6.target instanceof HTMLInputElement))T6()}),window.addEventListener("hashchange",()=>{let W6=ZX(location.hash);if(W6&&W6!==N)location.reload()}),j.replay=()=>({mode:R,tick:U?.tick??0,ticks:K?.frames.length??0,done:U?.done??!1,soft:U?.stats.soft??0,hard:U?.stats.hard??0});let b6=null,$6=()=>void K6.unlock();window.addEventListener("pointerup",$6,{once:!0}),window.addEventListener("touchend",$6,{once:!0});let _6=()=>P=!0;window.addEventListener("resize",_6),window.addEventListener("orientationchange",_6),window.visualViewport?.addEventListener("resize",_6),document.addEventListener("visibilitychange",()=>{if(document.hidden)K6.suspend();else if(!F)K6.resume();V6=performance.now(),_=0,J6.reset(),u.reset()}),window.addEventListener("pageshow",(W6)=>{if(!W6.persisted)return;V6=performance.now(),_=0,P=!0,J6.reset()}),v.onContextLost(()=>{I=!0,t++,K6.suspend()}),v.onContextRestored(()=>{I=!1,d++,P=!0,V6=performance.now(),_=0;for(let W6 of s)W6.onContextRestored?.();if(!F&&!document.hidden)K6.resume();J6.reset()});let B6=D.stats?W1():null,h6=new x7;j.perf=()=>{let W6=v.gl.getDrawingBufferSize(h6);return{tier:X.tier,dpr:v.gl.getPixelRatio(),width:W6.x,height:W6.y,adaptive:J6.status(),frame:{p50:u.interval(0.5),p95:u.interval(0.95),p99:u.interval(0.99),max:u.interval(1),mean:u.meanInterval(),n:u.count()},cpu:{p50:u.cpu(0.5),p95:u.cpu(0.95),mean:u.meanCpu()},gpu:v.gpuTimes?.()??null,waterCalls:{...x},contextLost:t,contextRestored:d,boot:p}},j.setTier=(W6)=>{N6(W6),J6.reset()},j.loseContext=async(W6=500)=>{let P6=v.gl.getContext().getExtension("WEBGL_lose_context");if(!P6)return!1;let r=j.frame;P6.loseContext(),await new Promise((F6)=>setTimeout(F6,W6)),P6.restoreContext();let A6=performance.now();while(performance.now()-A6<1e4)if(await new Promise((F6)=>setTimeout(F6,50)),!I&&j.frame>r+5)return!0;return!1};let a6=-1,g=()=>{if(a6===l.length)return;let W6=l.length;a6=W6,G=!1,Promise.all(l).then(()=>{if(l.length===W6)G=!0;else g()})},w={frame:0,time:W.t,dt:0,alpha:1,events:O,frozen:D.freeze,paused:!1,width:1,height:1,dpr:1},D6=w,V6=performance.now(),E6=0,S6=V6;function k6(){if(z(),U)U.step($2);else if(C)E.step($2,C.poll(W.t,W));if(h(),D.replaydemo&&E.last&&E.last!==b6){let W6=b6=E.last;WX({...W6,name:D.replayName??""}).then((P6)=>{j.shareUrl=`${location.origin}${location.pathname}#r=${P6}`,console.log(`share ${j.shareUrl}`)})}}function C6(W6){requestAnimationFrame(C6);let P6=W6-V6,r=Math.min(P6/1000,0.1);if(V6=W6,I)return;let A6=performance.now();if(Q.sample=0,Q.lipAt=0,P)P=!1,v.resize();g();let F6=0,f6=1;if(D.freeze){if(q>0)F6=$2}else if(!F){F6=(D.manual?T>0?$2:0:r)*D.timescale*W.timeScale,_+=F6;let r6=0,t6=v3.sim.maxSteps*Math.ceil(D.timescale);while(_>=$2&&r6<t6)k6(),_-=$2,r6++;if(_>=$2)_=0;f6=_/$2}K1(S,W,D.freeze||F?1:f6,A);let m6=v.gl.getDrawingBufferSize(_G);D6.frame=j.frame,D6.time=A.t,D6.dt=F6,D6.alpha=f6,D6.events=O,D6.paused=F,D6.dpr=v.gl.getPixelRatio(),D6.width=m6.x/D6.dpr,D6.height=m6.y/D6.dpr,L.updateUniforms(w.time);for(let p6 of s)p6.update(A,w);for(let p6 of n)p6.visible=!1;if(m.update(A,w),K6.update(A,w),f.update(A,w),v.render(w,A.rider.pos),G6){let p6=performance.now();v.gl.getContext().readPixels(0,0,1,1,6408,5121,w6),M6=performance.now()-p6}if(O=[],j.frame++,T>0&&--T===0){let p6=V;V=[];for(let r6 of p6)r6()}if(E6++,W6-S6>=1000)j.fps=E6*1000/(W6-S6),E6=0,S6=W6;x.sample=Q.sample,x.lipAt=Q.lipAt;let g6=performance.now()-A6-M6;if(u.push(P6,g6),j.perfLog?.push(P6,g6,M6),!p.firstFrame)p.firstFrame=W6;if(!F&&!D.freeze)J6.frame(P6);if(B6){let p6=v.stats();B6.update({fps:j.fps,frame:j.frame,stats:u,tier:X.tier,dpr:D6.dpr,width:m6.x,height:m6.y,adaptive:J6.status(),...p6,gpu:v.gpuTimes?.()??null,phase:`${A.run.phase} t=${A.t.toFixed(1)}`,extra:`water ${Q.sample}/${Q.lipAt}`})}if(D.freeze&&q>0)q--;else if(!j.ready&&G){if(j.ready=!0,!p.ready)p.ready=performance.now();H6?.remove(),VG();let p6=k;k=[];for(let r6 of p6)r6()}}requestAnimationFrame(C6)}function VG(){if(!document.querySelector('meta[name="skim-sw"]')||!("serviceWorker"in navigator))return;if(location.protocol!=="https:"&&location.hostname!=="localhost"&&location.hostname!=="127.0.0.1")return;navigator.serviceWorker.register("./sw.js").catch(()=>{})}AG().catch((D)=>{let $=String(D?.stack??D);console.error($),document.getElementById("boot")?.remove();let Y=document.getElementById("fatal");if(Y)Y.textContent=/WebGL2/i.test($)?`Skimline needs WebGL 2 (iOS 15+ Safari, current Chrome/Firefox/Edge).

`+$:$});

//# debugId=7E1175A45175369B64756E2164756E21
//# sourceMappingURL=chunk-b7p4crs5.js.map
