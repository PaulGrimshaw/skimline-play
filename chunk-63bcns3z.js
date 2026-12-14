var RN="187";var PN=0,EY=1,_N=2;var Z2=1,VN=2,o2=3,s2=0,Q5=1,b3=2,n5=0,k4=1,CY=2,BY=3,FY=4,q0=5;var m0=100,AN=101,IN=102,zN=103,kN=104,TN=200,y5=201,SN=202,jN=203,wN=204,R0=205,fN=206,vN=207,yN=208,bN=209,hN=210,xN=211,gN=212,uN=213,mN=214,pN=0,lN=1,dN=2,OY=3,cN=4,nN=5,iN=6,oN=7,sN=0,aN=1,rN=2,X0=0,qY=1,RY=2,PY=3,T4=4,_Y=5,S4=6,VY=7;var j4=301,a2=302,vD=303,yD=304,p0=1000,P0=1001,tN=1002,i5=1003,eN=1004;var w4=1005;var V3=1006,bD=1007;var Z5=1008;var j3=1009,D1=1010,$1=1011,f4=1012,AY=1013,l0=1014,o5=1015,$5=1016,IY=1017,zY=1018,L2=1020,Y1=35902,X1=35899,N1=1021,K1=1022,h3=1023,r2=1026,d0=1027,M1=1028,kY=1029,W2=1030,TY=1031;var SY=1033,hD=33776,xD=33777,gD=33778,uD=33779,jY=35840,wY=35841,fY=35842,vY=35843,yY=36196,bY=37492,hY=37496,xY=37488,gY=37489,mD=37490,uY=37491,mY=37808,pY=37809,lY=37810,dY=37811,cY=37812,nY=37813,iY=37814,oY=37815,sY=37816,aY=37817,rY=37818,tY=37819,eY=37820,DX=37821,$X=36492,YX=36494,XX=36495,NX=36283,KX=36284,pD=36285,MX=36286;var JX=0,J1=1,G2="",t2="srgb",QX="srgb-linear",ZX="linear",O3="srgb";var Q1=512,Z1=513,L1=514,LX=515,W1=516,G1=517,WX=518,GX=519;var _0=35048;var HX="300 es",UX=2000;function sM(D){for(let $=D.length-1;$>=0;--$)if(D[$]>=65535)return!0;return!1}function aM(D){return ArrayBuffer.isView(D)&&!(D instanceof DataView)}function I4(D){return document.createElementNS("http://www.w3.org/1999/xhtml",D)}function H1(){let D=I4("canvas");return D.style.display="block",D}var d8={},n2=null;function z4(...D){let $="THREE."+D.shift();if(n2)n2("log",$,...D);else console.log($,...D)}function U1(D){let $=D[0];if(typeof $==="string"&&$.startsWith("TSL:")){let Y=D[1];if(Y&&Y.isStackTrace)D[0]+=" "+Y.getLocation();else D[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return D}function b7(...D){D=U1(D);let $="THREE."+D.shift();if(n2)n2("warn",$,...D);else{let Y=D[0];if(Y&&Y.isStackTrace)console.warn(Y.getError($));else console.warn($,...D)}}function l7(...D){D=U1(D);let $="THREE."+D.shift();if(n2)n2("error",$,...D);else{let Y=D[0];if(Y&&Y.isStackTrace)console.error(Y.getError($));else console.error($,...D)}}function A4(...D){let $=D.join(" ");if($ in d8)return;d8[$]=!0,b7(...D)}function E1(D,$,Y){return new Promise(function(X,N){function K(){switch(D.clientWaitSync($,D.SYNC_FLUSH_COMMANDS_BIT,0)){case D.WAIT_FAILED:N();break;case D.TIMEOUT_EXPIRED:setTimeout(K,Y);break;default:X()}}setTimeout(K,Y)})}var C1={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class V0{addEventListener(D,$){if(this._listeners===void 0)this._listeners={};let Y=this._listeners;if(Y[D]===void 0)Y[D]=[];if(Y[D].indexOf($)===-1)Y[D].push($)}hasEventListener(D,$){let Y=this._listeners;if(Y===void 0)return!1;return Y[D]!==void 0&&Y[D].indexOf($)!==-1}removeEventListener(D,$){let Y=this._listeners;if(Y===void 0)return;let X=Y[D];if(X!==void 0){let N=X.indexOf($);if(N!==-1)X.splice(N,1)}}dispatchEvent(D){let $=this._listeners;if($===void 0)return;let Y=$[D.type];if(Y!==void 0){D.target=this;let X=Y.slice(0);for(let N=0,K=X.length;N<K;N++)X[N].call(this,D);D.target=null}}}var M5=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var c$=Math.PI/180,fD=180/Math.PI;function c0(){let D=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Y=Math.random()*4294967295|0,X=Math.random()*4294967295|0;return(M5[D&255]+M5[D>>8&255]+M5[D>>16&255]+M5[D>>24&255]+"-"+M5[$&255]+M5[$>>8&255]+"-"+M5[$>>16&15|64]+M5[$>>24&255]+"-"+M5[Y&63|128]+M5[Y>>8&255]+"-"+M5[Y>>16&255]+M5[Y>>24&255]+M5[X&255]+M5[X>>8&255]+M5[X>>16&255]+M5[X>>24&255]).toLowerCase()}function M3(D,$,Y){return Math.max($,Math.min(Y,D))}function rM(D,$){return(D%$+$)%$}function n$(D,$,Y){return(1-Y)*D+Y*$}function B1(D){return Math.pow(2,Math.floor(Math.log(D)/Math.LN2))}function lD(D){switch(D.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function F1(D,$){if($.constructor===Float32Array)return D;let Y=lD($);if(Y===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(D/Y,-1)}function O1(D,$){if($.constructor===Float32Array)return D;let Y=lD($);if(Y===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(D*Y)}class g7{static{this.prototype.isVector2=!0}constructor(D=0,$=0){this.x=D,this.y=$}get width(){return this.x}set width(D){this.x=D}get height(){return this.y}set height(D){this.y=D}set(D,$){return this.x=D,this.y=$,this}setScalar(D){return this.x=D,this.y=D,this}setX(D){return this.x=D,this}setY(D){return this.y=D,this}setComponent(D,$){switch(D){case 0:this.x=$;break;case 1:this.y=$;break;default:throw Error("THREE.Vector2: index is out of range: "+D)}return this}getComponent(D){switch(D){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+D)}}clone(){return new this.constructor(this.x,this.y)}copy(D){return this.x=D.x,this.y=D.y,this}add(D){return this.x+=D.x,this.y+=D.y,this}addScalar(D){return this.x+=D,this.y+=D,this}addVectors(D,$){return this.x=D.x+$.x,this.y=D.y+$.y,this}addScaledVector(D,$){return this.x+=D.x*$,this.y+=D.y*$,this}sub(D){return this.x-=D.x,this.y-=D.y,this}subScalar(D){return this.x-=D,this.y-=D,this}subVectors(D,$){return this.x=D.x-$.x,this.y=D.y-$.y,this}multiply(D){return this.x*=D.x,this.y*=D.y,this}multiplyScalar(D){return this.x*=D,this.y*=D,this}divide(D){return this.x/=D.x,this.y/=D.y,this}divideScalar(D){return this.multiplyScalar(1/D)}applyMatrix3(D){let $=this.x,Y=this.y,X=D.elements;return this.x=X[0]*$+X[3]*Y+X[6],this.y=X[1]*$+X[4]*Y+X[7],this}min(D){return this.x=Math.min(this.x,D.x),this.y=Math.min(this.y,D.y),this}max(D){return this.x=Math.max(this.x,D.x),this.y=Math.max(this.y,D.y),this}clamp(D,$){return this.x=M3(this.x,D.x,$.x),this.y=M3(this.y,D.y,$.y),this}clampScalar(D,$){return this.x=M3(this.x,D,$),this.y=M3(this.y,D,$),this}clampLength(D,$){let Y=this.length();return this.divideScalar(Y||1).multiplyScalar(M3(Y,D,$))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(D){return this.x*D.x+this.y*D.y}cross(D){return this.x*D.y-this.y*D.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(D){let $=Math.sqrt(this.lengthSq()*D.lengthSq());if($===0)return Math.PI/2;let Y=this.dot(D)/$;return Math.acos(M3(Y,-1,1))}distanceTo(D){return Math.sqrt(this.distanceToSquared(D))}distanceToSquared(D){let $=this.x-D.x,Y=this.y-D.y;return $*$+Y*Y}manhattanDistanceTo(D){return Math.abs(this.x-D.x)+Math.abs(this.y-D.y)}setLength(D){return this.normalize().multiplyScalar(D)}lerp(D,$){return this.x+=(D.x-this.x)*$,this.y+=(D.y-this.y)*$,this}lerpVectors(D,$,Y){return this.x=D.x+($.x-D.x)*Y,this.y=D.y+($.y-D.y)*Y,this}equals(D){return D.x===this.x&&D.y===this.y}fromArray(D,$=0){return this.x=D[$],this.y=D[$+1],this}toArray(D=[],$=0){return D[$]=this.x,D[$+1]=this.y,D}fromBufferAttribute(D,$){return this.x=D.getX($),this.y=D.getY($),this}rotateAround(D,$){let Y=Math.cos($),X=Math.sin($),N=this.x-D.x,K=this.y-D.y;return this.x=N*Y-K*X+D.x,this.y=N*X+K*Y+D.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class C3{constructor(D=0,$=0,Y=0,X=1){this.isQuaternion=!0,this._x=D,this._y=$,this._z=Y,this._w=X}static slerpFlat(D,$,Y,X,N,K,M){let J=Y[X+0],Z=Y[X+1],Q=Y[X+2],H=Y[X+3],G=N[K+0],W=N[K+1],E=N[K+2],F=N[K+3];if(H!==F||J!==G||Z!==W||Q!==E){let R=J*G+Z*W+Q*E+H*F;if(R<0)G=-G,W=-W,E=-E,F=-F,R=-R;let C=1-M;if(R<0.9995){let U=Math.acos(R),B=Math.sin(U);C=Math.sin(C*U)/B,M=Math.sin(M*U)/B,J=J*C+G*M,Z=Z*C+W*M,Q=Q*C+E*M,H=H*C+F*M}else{J=J*C+G*M,Z=Z*C+W*M,Q=Q*C+E*M,H=H*C+F*M;let U=1/Math.sqrt(J*J+Z*Z+Q*Q+H*H);J*=U,Z*=U,Q*=U,H*=U}}D[$]=J,D[$+1]=Z,D[$+2]=Q,D[$+3]=H}static multiplyQuaternionsFlat(D,$,Y,X,N,K){let M=Y[X],J=Y[X+1],Z=Y[X+2],Q=Y[X+3],H=N[K],G=N[K+1],W=N[K+2],E=N[K+3];return D[$]=M*E+Q*H+J*W-Z*G,D[$+1]=J*E+Q*G+Z*H-M*W,D[$+2]=Z*E+Q*W+M*G-J*H,D[$+3]=Q*E-M*H-J*G-Z*W,D}get x(){return this._x}set x(D){this._x=D,this._onChangeCallback()}get y(){return this._y}set y(D){this._y=D,this._onChangeCallback()}get z(){return this._z}set z(D){this._z=D,this._onChangeCallback()}get w(){return this._w}set w(D){this._w=D,this._onChangeCallback()}set(D,$,Y,X){return this._x=D,this._y=$,this._z=Y,this._w=X,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(D){return this._x=D.x,this._y=D.y,this._z=D.z,this._w=D.w,this._onChangeCallback(),this}setFromEuler(D,$=!0){let{_x:Y,_y:X,_z:N,_order:K}=D,M=Math.cos,J=Math.sin,Z=M(Y/2),Q=M(X/2),H=M(N/2),G=J(Y/2),W=J(X/2),E=J(N/2);switch(K){case"XYZ":this._x=G*Q*H+Z*W*E,this._y=Z*W*H-G*Q*E,this._z=Z*Q*E+G*W*H,this._w=Z*Q*H-G*W*E;break;case"YXZ":this._x=G*Q*H+Z*W*E,this._y=Z*W*H-G*Q*E,this._z=Z*Q*E-G*W*H,this._w=Z*Q*H+G*W*E;break;case"ZXY":this._x=G*Q*H-Z*W*E,this._y=Z*W*H+G*Q*E,this._z=Z*Q*E+G*W*H,this._w=Z*Q*H-G*W*E;break;case"ZYX":this._x=G*Q*H-Z*W*E,this._y=Z*W*H+G*Q*E,this._z=Z*Q*E-G*W*H,this._w=Z*Q*H+G*W*E;break;case"YZX":this._x=G*Q*H+Z*W*E,this._y=Z*W*H+G*Q*E,this._z=Z*Q*E-G*W*H,this._w=Z*Q*H-G*W*E;break;case"XZY":this._x=G*Q*H-Z*W*E,this._y=Z*W*H-G*Q*E,this._z=Z*Q*E+G*W*H,this._w=Z*Q*H+G*W*E;break;default:b7("Quaternion: .setFromEuler() encountered an unknown order: "+K)}if($===!0)this._onChangeCallback();return this}setFromAxisAngle(D,$){let Y=$/2,X=Math.sin(Y);return this._x=D.x*X,this._y=D.y*X,this._z=D.z*X,this._w=Math.cos(Y),this._onChangeCallback(),this}setFromRotationMatrix(D){let $=D.elements,Y=$[0],X=$[4],N=$[8],K=$[1],M=$[5],J=$[9],Z=$[2],Q=$[6],H=$[10],G=Y+M+H;if(G>0){let W=0.5/Math.sqrt(G+1);this._w=0.25/W,this._x=(Q-J)*W,this._y=(N-Z)*W,this._z=(K-X)*W}else if(Y>M&&Y>H){let W=2*Math.sqrt(1+Y-M-H);this._w=(Q-J)/W,this._x=0.25*W,this._y=(X+K)/W,this._z=(N+Z)/W}else if(M>H){let W=2*Math.sqrt(1+M-Y-H);this._w=(N-Z)/W,this._x=(X+K)/W,this._y=0.25*W,this._z=(J+Q)/W}else{let W=2*Math.sqrt(1+H-Y-M);this._w=(K-X)/W,this._x=(N+Z)/W,this._y=(J+Q)/W,this._z=0.25*W}return this._onChangeCallback(),this}setFromUnitVectors(D,$){let Y=D.dot($)+1;if(Y<0.00000001)if(Y=0,Math.abs(D.x)>Math.abs(D.z))this._x=-D.y,this._y=D.x,this._z=0,this._w=Y;else this._x=0,this._y=-D.z,this._z=D.y,this._w=Y;else this._x=D.y*$.z-D.z*$.y,this._y=D.z*$.x-D.x*$.z,this._z=D.x*$.y-D.y*$.x,this._w=Y;return this.normalize()}angleTo(D){return 2*Math.acos(Math.abs(M3(this.dot(D),-1,1)))}rotateTowards(D,$){let Y=this.angleTo(D);if(Y===0)return this;let X=Math.min(1,$/Y);return this.slerp(D,X),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(D){return this._x*D._x+this._y*D._y+this._z*D._z+this._w*D._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let D=this.length();if(D===0)this._x=0,this._y=0,this._z=0,this._w=1;else D=1/D,this._x=this._x*D,this._y=this._y*D,this._z=this._z*D,this._w=this._w*D;return this._onChangeCallback(),this}multiply(D){return this.multiplyQuaternions(this,D)}premultiply(D){return this.multiplyQuaternions(D,this)}multiplyQuaternions(D,$){let{_x:Y,_y:X,_z:N,_w:K}=D,M=$._x,J=$._y,Z=$._z,Q=$._w;return this._x=Y*Q+K*M+X*Z-N*J,this._y=X*Q+K*J+N*M-Y*Z,this._z=N*Q+K*Z+Y*J-X*M,this._w=K*Q-Y*M-X*J-N*Z,this._onChangeCallback(),this}slerp(D,$){let{_x:Y,_y:X,_z:N,_w:K}=D,M=this.dot(D);if(M<0)Y=-Y,X=-X,N=-N,K=-K,M=-M;let J=1-$;if(M<0.9995){let Z=Math.acos(M),Q=Math.sin(Z);J=Math.sin(J*Z)/Q,$=Math.sin($*Z)/Q,this._x=this._x*J+Y*$,this._y=this._y*J+X*$,this._z=this._z*J+N*$,this._w=this._w*J+K*$,this._onChangeCallback()}else this._x=this._x*J+Y*$,this._y=this._y*J+X*$,this._z=this._z*J+N*$,this._w=this._w*J+K*$,this.normalize();return this}slerpQuaternions(D,$,Y){return this.copy(D).slerp($,Y)}random(){let D=2*Math.PI*Math.random(),$=2*Math.PI*Math.random(),Y=Math.random(),X=Math.sqrt(1-Y),N=Math.sqrt(Y);return this.set(X*Math.sin(D),X*Math.cos(D),N*Math.sin($),N*Math.cos($))}equals(D){return D._x===this._x&&D._y===this._y&&D._z===this._z&&D._w===this._w}fromArray(D,$=0){return this._x=D[$],this._y=D[$+1],this._z=D[$+2],this._w=D[$+3],this._onChangeCallback(),this}toArray(D=[],$=0){return D[$]=this._x,D[$+1]=this._y,D[$+2]=this._z,D[$+3]=this._w,D}fromBufferAttribute(D,$){return this._x=D.getX($),this._y=D.getY($),this._z=D.getZ($),this._w=D.getW($),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(D){return this._onChangeCallback=D,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class a{static{this.prototype.isVector3=!0}constructor(D=0,$=0,Y=0){this.x=D,this.y=$,this.z=Y}set(D,$,Y){if(Y===void 0)Y=this.z;return this.x=D,this.y=$,this.z=Y,this}setScalar(D){return this.x=D,this.y=D,this.z=D,this}setX(D){return this.x=D,this}setY(D){return this.y=D,this}setZ(D){return this.z=D,this}setComponent(D,$){switch(D){case 0:this.x=$;break;case 1:this.y=$;break;case 2:this.z=$;break;default:throw Error("THREE.Vector3: index is out of range: "+D)}return this}getComponent(D){switch(D){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+D)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(D){return this.x=D.x,this.y=D.y,this.z=D.z,this}add(D){return this.x+=D.x,this.y+=D.y,this.z+=D.z,this}addScalar(D){return this.x+=D,this.y+=D,this.z+=D,this}addVectors(D,$){return this.x=D.x+$.x,this.y=D.y+$.y,this.z=D.z+$.z,this}addScaledVector(D,$){return this.x+=D.x*$,this.y+=D.y*$,this.z+=D.z*$,this}sub(D){return this.x-=D.x,this.y-=D.y,this.z-=D.z,this}subScalar(D){return this.x-=D,this.y-=D,this.z-=D,this}subVectors(D,$){return this.x=D.x-$.x,this.y=D.y-$.y,this.z=D.z-$.z,this}multiply(D){return this.x*=D.x,this.y*=D.y,this.z*=D.z,this}multiplyScalar(D){return this.x*=D,this.y*=D,this.z*=D,this}multiplyVectors(D,$){return this.x=D.x*$.x,this.y=D.y*$.y,this.z=D.z*$.z,this}applyEuler(D){return this.applyQuaternion(c8.setFromEuler(D))}applyAxisAngle(D,$){return this.applyQuaternion(c8.setFromAxisAngle(D,$))}applyMatrix3(D){let $=this.x,Y=this.y,X=this.z,N=D.elements;return this.x=N[0]*$+N[3]*Y+N[6]*X,this.y=N[1]*$+N[4]*Y+N[7]*X,this.z=N[2]*$+N[5]*Y+N[8]*X,this}applyNormalMatrix(D){return this.applyMatrix3(D).normalize()}applyMatrix4(D){let $=this.x,Y=this.y,X=this.z,N=D.elements,K=1/(N[3]*$+N[7]*Y+N[11]*X+N[15]);return this.x=(N[0]*$+N[4]*Y+N[8]*X+N[12])*K,this.y=(N[1]*$+N[5]*Y+N[9]*X+N[13])*K,this.z=(N[2]*$+N[6]*Y+N[10]*X+N[14])*K,this}applyQuaternion(D){let $=this.x,Y=this.y,X=this.z,N=D.x,K=D.y,M=D.z,J=D.w,Z=2*(K*X-M*Y),Q=2*(M*$-N*X),H=2*(N*Y-K*$);return this.x=$+J*Z+K*H-M*Q,this.y=Y+J*Q+M*Z-N*H,this.z=X+J*H+N*Q-K*Z,this}project(D){return this.applyMatrix4(D.matrixWorldInverse).applyMatrix4(D.projectionMatrix)}unproject(D){return this.applyMatrix4(D.projectionMatrixInverse).applyMatrix4(D.matrixWorld)}transformDirection(D){let $=this.x,Y=this.y,X=this.z,N=D.elements;return this.x=N[0]*$+N[4]*Y+N[8]*X,this.y=N[1]*$+N[5]*Y+N[9]*X,this.z=N[2]*$+N[6]*Y+N[10]*X,this.normalize()}divide(D){return this.x/=D.x,this.y/=D.y,this.z/=D.z,this}divideScalar(D){return this.multiplyScalar(1/D)}min(D){return this.x=Math.min(this.x,D.x),this.y=Math.min(this.y,D.y),this.z=Math.min(this.z,D.z),this}max(D){return this.x=Math.max(this.x,D.x),this.y=Math.max(this.y,D.y),this.z=Math.max(this.z,D.z),this}clamp(D,$){return this.x=M3(this.x,D.x,$.x),this.y=M3(this.y,D.y,$.y),this.z=M3(this.z,D.z,$.z),this}clampScalar(D,$){return this.x=M3(this.x,D,$),this.y=M3(this.y,D,$),this.z=M3(this.z,D,$),this}clampLength(D,$){let Y=this.length();return this.divideScalar(Y||1).multiplyScalar(M3(Y,D,$))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(D){return this.x*D.x+this.y*D.y+this.z*D.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(D){return this.normalize().multiplyScalar(D)}lerp(D,$){return this.x+=(D.x-this.x)*$,this.y+=(D.y-this.y)*$,this.z+=(D.z-this.z)*$,this}lerpVectors(D,$,Y){return this.x=D.x+($.x-D.x)*Y,this.y=D.y+($.y-D.y)*Y,this.z=D.z+($.z-D.z)*Y,this}cross(D){return this.crossVectors(this,D)}crossVectors(D,$){let{x:Y,y:X,z:N}=D,K=$.x,M=$.y,J=$.z;return this.x=X*J-N*M,this.y=N*K-Y*J,this.z=Y*M-X*K,this}projectOnVector(D){let $=D.lengthSq();if($===0)return this.set(0,0,0);let Y=D.dot(this)/$;return this.copy(D).multiplyScalar(Y)}projectOnPlane(D){return i$.copy(this).projectOnVector(D),this.sub(i$)}reflect(D){return this.sub(i$.copy(D).multiplyScalar(2*this.dot(D)))}angleTo(D){let $=Math.sqrt(this.lengthSq()*D.lengthSq());if($===0)return Math.PI/2;let Y=this.dot(D)/$;return Math.acos(M3(Y,-1,1))}distanceTo(D){return Math.sqrt(this.distanceToSquared(D))}distanceToSquared(D){let $=this.x-D.x,Y=this.y-D.y,X=this.z-D.z;return $*$+Y*Y+X*X}manhattanDistanceTo(D){return Math.abs(this.x-D.x)+Math.abs(this.y-D.y)+Math.abs(this.z-D.z)}setFromSpherical(D){return this.setFromSphericalCoords(D.radius,D.phi,D.theta)}setFromSphericalCoords(D,$,Y){let X=Math.sin($)*D;return this.x=X*Math.sin(Y),this.y=Math.cos($)*D,this.z=X*Math.cos(Y),this}setFromCylindrical(D){return this.setFromCylindricalCoords(D.radius,D.theta,D.y)}setFromCylindricalCoords(D,$,Y){return this.x=D*Math.sin($),this.y=Y,this.z=D*Math.cos($),this}setFromMatrixPosition(D){let $=D.elements;return this.x=$[12],this.y=$[13],this.z=$[14],this}setFromMatrixScale(D){let $=this.setFromMatrixColumn(D,0).length(),Y=this.setFromMatrixColumn(D,1).length(),X=this.setFromMatrixColumn(D,2).length();return this.x=$,this.y=Y,this.z=X,this}setFromMatrixColumn(D,$){return this.fromArray(D.elements,$*4)}setFromMatrix3Column(D,$){return this.fromArray(D.elements,$*3)}setFromEuler(D){return this.x=D._x,this.y=D._y,this.z=D._z,this}setFromColor(D){return this.x=D.r,this.y=D.g,this.z=D.b,this}equals(D){return D.x===this.x&&D.y===this.y&&D.z===this.z}fromArray(D,$=0){return this.x=D[$],this.y=D[$+1],this.z=D[$+2],this}toArray(D=[],$=0){return D[$]=this.x,D[$+1]=this.y,D[$+2]=this.z,D}fromBufferAttribute(D,$){return this.x=D.getX($),this.y=D.getY($),this.z=D.getZ($),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let D=Math.random()*Math.PI*2,$=Math.random()*2-1,Y=Math.sqrt(1-$*$);return this.x=Y*Math.cos(D),this.y=$,this.z=Y*Math.sin(D),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var i$=new a,c8=new C3;class n7{static{this.prototype.isMatrix3=!0}constructor(D,$,Y,X,N,K,M,J,Z){if(this.elements=[1,0,0,0,1,0,0,0,1],D!==void 0)this.set(D,$,Y,X,N,K,M,J,Z)}set(D,$,Y,X,N,K,M,J,Z){let Q=this.elements;return Q[0]=D,Q[1]=X,Q[2]=M,Q[3]=$,Q[4]=N,Q[5]=J,Q[6]=Y,Q[7]=K,Q[8]=Z,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(D){let $=this.elements,Y=D.elements;return $[0]=Y[0],$[1]=Y[1],$[2]=Y[2],$[3]=Y[3],$[4]=Y[4],$[5]=Y[5],$[6]=Y[6],$[7]=Y[7],$[8]=Y[8],this}extractBasis(D,$,Y){return D.setFromMatrix3Column(this,0),$.setFromMatrix3Column(this,1),Y.setFromMatrix3Column(this,2),this}setFromMatrix4(D){let $=D.elements;return this.set($[0],$[4],$[8],$[1],$[5],$[9],$[2],$[6],$[10]),this}multiply(D){return this.multiplyMatrices(this,D)}premultiply(D){return this.multiplyMatrices(D,this)}multiplyMatrices(D,$){let Y=D.elements,X=$.elements,N=this.elements,K=Y[0],M=Y[3],J=Y[6],Z=Y[1],Q=Y[4],H=Y[7],G=Y[2],W=Y[5],E=Y[8],F=X[0],R=X[3],C=X[6],U=X[1],B=X[4],V=X[7],O=X[2],k=X[5],P=X[8];return N[0]=K*F+M*U+J*O,N[3]=K*R+M*B+J*k,N[6]=K*C+M*V+J*P,N[1]=Z*F+Q*U+H*O,N[4]=Z*R+Q*B+H*k,N[7]=Z*C+Q*V+H*P,N[2]=G*F+W*U+E*O,N[5]=G*R+W*B+E*k,N[8]=G*C+W*V+E*P,this}multiplyScalar(D){let $=this.elements;return $[0]*=D,$[3]*=D,$[6]*=D,$[1]*=D,$[4]*=D,$[7]*=D,$[2]*=D,$[5]*=D,$[8]*=D,this}determinant(){let D=this.elements,$=D[0],Y=D[1],X=D[2],N=D[3],K=D[4],M=D[5],J=D[6],Z=D[7],Q=D[8];return $*K*Q-$*M*Z-Y*N*Q+Y*M*J+X*N*Z-X*K*J}invert(){let D=this.elements,$=D[0],Y=D[1],X=D[2],N=D[3],K=D[4],M=D[5],J=D[6],Z=D[7],Q=D[8],H=Q*K-M*Z,G=M*J-Q*N,W=Z*N-K*J,E=$*H+Y*G+X*W;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);let F=1/E;return D[0]=H*F,D[1]=(X*Z-Q*Y)*F,D[2]=(M*Y-X*K)*F,D[3]=G*F,D[4]=(Q*$-X*J)*F,D[5]=(X*N-M*$)*F,D[6]=W*F,D[7]=(Y*J-Z*$)*F,D[8]=(K*$-Y*N)*F,this}transpose(){let D,$=this.elements;return D=$[1],$[1]=$[3],$[3]=D,D=$[2],$[2]=$[6],$[6]=D,D=$[5],$[5]=$[7],$[7]=D,this}getNormalMatrix(D){return this.setFromMatrix4(D).invert().transpose()}transposeIntoArray(D){let $=this.elements;return D[0]=$[0],D[1]=$[3],D[2]=$[6],D[3]=$[1],D[4]=$[4],D[5]=$[7],D[6]=$[2],D[7]=$[5],D[8]=$[8],this}setUvTransform(D,$,Y,X,N,K,M){let J=Math.cos(N),Z=Math.sin(N);return this.set(Y*J,Y*Z,-Y*(J*K+Z*M)+K+D,-X*Z,X*J,-X*(-Z*K+J*M)+M+$,0,0,1),this}scale(D,$){return A4("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(o$.makeScale(D,$)),this}rotate(D){return A4("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(o$.makeRotation(-D)),this}translate(D,$){return A4("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(o$.makeTranslation(D,$)),this}makeTranslation(D,$){if(D.isVector2)this.set(1,0,D.x,0,1,D.y,0,0,1);else this.set(1,0,D,0,1,$,0,0,1);return this}makeRotation(D){let $=Math.cos(D),Y=Math.sin(D);return this.set($,-Y,0,Y,$,0,0,0,1),this}makeScale(D,$){return this.set(D,0,0,0,$,0,0,0,1),this}equals(D){let $=this.elements,Y=D.elements;for(let X=0;X<9;X++)if($[X]!==Y[X])return!1;return!0}fromArray(D,$=0){for(let Y=0;Y<9;Y++)this.elements[Y]=D[Y+$];return this}toArray(D=[],$=0){let Y=this.elements;return D[$]=Y[0],D[$+1]=Y[1],D[$+2]=Y[2],D[$+3]=Y[3],D[$+4]=Y[4],D[$+5]=Y[5],D[$+6]=Y[6],D[$+7]=Y[7],D[$+8]=Y[8],D}clone(){return new this.constructor().fromArray(this.elements)}}var o$=new n7,n8=new n7().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),i8=new n7().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function tM(){let D={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(N,K,M){if(this.enabled===!1||K===M||!K||!M)return N;if(this.spaces[K].transfer==="srgb")N.r=F0(N.r),N.g=F0(N.g),N.b=F0(N.b);if(this.spaces[K].primaries!==this.spaces[M].primaries)N.applyMatrix3(this.spaces[K].toXYZ),N.applyMatrix3(this.spaces[M].fromXYZ);if(this.spaces[M].transfer==="srgb")N.r=c2(N.r),N.g=c2(N.g),N.b=c2(N.b);return N},workingToColorSpace:function(N,K){return this.convert(N,this.workingColorSpace,K)},colorSpaceToWorking:function(N,K){return this.convert(N,K,this.workingColorSpace)},getPrimaries:function(N){return this.spaces[N].primaries},getTransfer:function(N){if(N==="")return"linear";return this.spaces[N].transfer},getToneMappingMode:function(N){return this.spaces[N].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(N,K=this.workingColorSpace){return N.fromArray(this.spaces[K].luminanceCoefficients)},define:function(N){Object.assign(this.spaces,N)},_getMatrix:function(N,K,M){return N.copy(this.spaces[M].fromXYZ).multiply(this.spaces[K].toXYZ)},_getDrawingBufferColorSpace:function(N){return this.spaces[N].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(N=this.workingColorSpace){return this.spaces[N].workingColorSpaceConfig.unpackColorSpace}},$=[0.64,0.33,0.3,0.6,0.15,0.06],Y=[0.2126,0.7152,0.0722],X=[0.3127,0.329];return D.define({["srgb-linear"]:{primaries:$,whitePoint:X,transfer:"linear",toXYZ:n8,fromXYZ:i8,luminanceCoefficients:Y,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:$,whitePoint:X,transfer:"srgb",toXYZ:n8,fromXYZ:i8,luminanceCoefficients:Y,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),D}var N3=tM();function F0(D){return D<0.04045?D*0.0773993808:Math.pow(D*0.9478672986+0.0521327014,2.4)}function c2(D){return D<0.0031308?D*12.92:1.055*Math.pow(D,0.41666)-0.055}var j2;class EX{static getDataURL(D,$="image/png"){if(/^data:/i.test(D.src))return D.src;if(typeof HTMLCanvasElement>"u")return D.src;let Y;if(D instanceof HTMLCanvasElement)Y=D;else{if(j2===void 0)j2=I4("canvas");j2.width=D.width,j2.height=D.height;let X=j2.getContext("2d");if(D instanceof ImageData)X.putImageData(D,0,0);else X.drawImage(D,0,0,D.width,D.height);Y=j2}return Y.toDataURL($)}static sRGBToLinear(D){if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap){let $=I4("canvas");$.width=D.width,$.height=D.height;let Y=$.getContext("2d");Y.drawImage(D,0,0,D.width,D.height);let X=Y.getImageData(0,0,D.width,D.height),N=X.data;for(let K=0;K<N.length;K++)N[K]=F0(N[K]/255)*255;return Y.putImageData(X,0,0),$}else if(D.data){let $=D.data.slice(0);for(let Y=0;Y<$.length;Y++)if($ instanceof Uint8Array||$ instanceof Uint8ClampedArray)$[Y]=Math.floor(F0($[Y]/255)*255);else $[Y]=F0($[Y]);return{data:$,width:D.width,height:D.height}}else return b7("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),D}}var eM=0;class v4{constructor(D=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:eM++}),this.uuid=c0(),this.data=D,this.dataReady=!0,this.version=0}getSize(D){let $=this.data;if(typeof HTMLVideoElement<"u"&&$ instanceof HTMLVideoElement)D.set($.videoWidth,$.videoHeight,0);else if(typeof VideoFrame<"u"&&$ instanceof VideoFrame)D.set($.displayWidth,$.displayHeight,0);else if($!==null)D.set($.width||0,$.height||0,$.depth||0);else D.set(0,0,0);return D}set needsUpdate(D){if(D===!0)this.version++}toJSON(D){let $=D===void 0||typeof D==="string";if(!$&&D.images[this.uuid]!==void 0)return D.images[this.uuid];let Y={uuid:this.uuid,url:""},X=this.data;if(X!==null){let N;if(Array.isArray(X)){N=[];for(let K=0,M=X.length;K<M;K++)if(X[K].isDataTexture)N.push(s$(X[K].image));else N.push(s$(X[K]))}else N=s$(X);Y.url=N}if(!$)D.images[this.uuid]=Y;return Y}}function s$(D){if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap)return EX.getDataURL(D);else if(D.data)return{data:Array.from(D.data),width:D.width,height:D.height,type:D.data.constructor.name};else return b7("Texture: Unable to serialize Texture."),{}}var DJ=0,a$=new a;class D5 extends V0{constructor(D=D5.DEFAULT_IMAGE,$=D5.DEFAULT_MAPPING,Y=1001,X=1001,N=1006,K=1008,M=1023,J=1009,Z=D5.DEFAULT_ANISOTROPY,Q=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:DJ++}),this.uuid=c0(),this.name="",this.source=new v4(D),this.mipmaps=[],this.mapping=$,this.channel=0,this.wrapS=Y,this.wrapT=X,this.magFilter=N,this.minFilter=K,this.anisotropy=Z,this.format=M,this.internalFormat=null,this.type=J,this.offset=new g7(0,0),this.repeat=new g7(1,1),this.center=new g7(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new n7,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=Q,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=D&&D.depth&&D.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(a$).x}get height(){return this.source.getSize(a$).y}get depth(){return this.source.getSize(a$).z}get image(){return this.source.data}set image(D){this.source.data=D}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(D,$){this.updateRanges.push({start:D,count:$})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(D){return this.name=D.name,this.source=D.source,this.mipmaps=D.mipmaps.slice(0),this.mapping=D.mapping,this.channel=D.channel,this.wrapS=D.wrapS,this.wrapT=D.wrapT,this.magFilter=D.magFilter,this.minFilter=D.minFilter,this.anisotropy=D.anisotropy,this.format=D.format,this.internalFormat=D.internalFormat,this.type=D.type,this.normalized=D.normalized,this.offset.copy(D.offset),this.repeat.copy(D.repeat),this.center.copy(D.center),this.rotation=D.rotation,this.matrixAutoUpdate=D.matrixAutoUpdate,this.matrix.copy(D.matrix),this.generateMipmaps=D.generateMipmaps,this.mipmapsAutoUpdate=D.mipmapsAutoUpdate,this.premultiplyAlpha=D.premultiplyAlpha,this.flipY=D.flipY,this.unpackAlignment=D.unpackAlignment,this.colorSpace=D.colorSpace,this.renderTarget=D.renderTarget,this.isRenderTargetTexture=D.isRenderTargetTexture,this.isPMREMTexture=D.isPMREMTexture,this.isArrayTexture=D.isArrayTexture,this.userData=JSON.parse(JSON.stringify(D.userData)),this.needsUpdate=!0,this}setValues(D){for(let $ in D){let Y=D[$];if(Y===void 0){b7(`Texture.setValues(): parameter '${$}' has value of undefined.`);continue}let X=this[$];if(X===void 0){b7(`Texture.setValues(): property '${$}' does not exist.`);continue}if(X&&Y&&(X.isVector2&&Y.isVector2))X.copy(Y);else if(X&&Y&&(X.isVector3&&Y.isVector3))X.copy(Y);else if(X&&Y&&(X.isMatrix3&&Y.isMatrix3))X.copy(Y);else this[$]=Y}}toJSON(D){let $=D===void 0||typeof D==="string";if(!$&&D.textures[this.uuid]!==void 0)return D.textures[this.uuid];let Y={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(D).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Y.userData=this.userData;if(!$)D.textures[this.uuid]=Y;return Y}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(D){if(this.mapping!==300)return D;if(D.applyMatrix3(this.matrix),D.x<0||D.x>1)switch(this.wrapS){case 1000:D.x=D.x-Math.floor(D.x);break;case 1001:D.x=D.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(D.x)%2)===1)D.x=Math.ceil(D.x)-D.x;else D.x=D.x-Math.floor(D.x);break}if(D.y<0||D.y>1)switch(this.wrapT){case 1000:D.y=D.y-Math.floor(D.y);break;case 1001:D.y=D.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(D.y)%2)===1)D.y=Math.ceil(D.y)-D.y;else D.y=D.y-Math.floor(D.y);break}if(this.flipY)D.y=1-D.y;return D}set needsUpdate(D){if(D===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(D){if(D===!0)this.pmremVersion++}}D5.DEFAULT_IMAGE=null;D5.DEFAULT_MAPPING=300;D5.DEFAULT_ANISOTROPY=1;class E3{static{this.prototype.isVector4=!0}constructor(D=0,$=0,Y=0,X=1){this.x=D,this.y=$,this.z=Y,this.w=X}get width(){return this.z}set width(D){this.z=D}get height(){return this.w}set height(D){this.w=D}set(D,$,Y,X){return this.x=D,this.y=$,this.z=Y,this.w=X,this}setScalar(D){return this.x=D,this.y=D,this.z=D,this.w=D,this}setX(D){return this.x=D,this}setY(D){return this.y=D,this}setZ(D){return this.z=D,this}setW(D){return this.w=D,this}setComponent(D,$){switch(D){case 0:this.x=$;break;case 1:this.y=$;break;case 2:this.z=$;break;case 3:this.w=$;break;default:throw Error("THREE.Vector4: index is out of range: "+D)}return this}getComponent(D){switch(D){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+D)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(D){return this.x=D.x,this.y=D.y,this.z=D.z,this.w=D.w!==void 0?D.w:1,this}add(D){return this.x+=D.x,this.y+=D.y,this.z+=D.z,this.w+=D.w,this}addScalar(D){return this.x+=D,this.y+=D,this.z+=D,this.w+=D,this}addVectors(D,$){return this.x=D.x+$.x,this.y=D.y+$.y,this.z=D.z+$.z,this.w=D.w+$.w,this}addScaledVector(D,$){return this.x+=D.x*$,this.y+=D.y*$,this.z+=D.z*$,this.w+=D.w*$,this}sub(D){return this.x-=D.x,this.y-=D.y,this.z-=D.z,this.w-=D.w,this}subScalar(D){return this.x-=D,this.y-=D,this.z-=D,this.w-=D,this}subVectors(D,$){return this.x=D.x-$.x,this.y=D.y-$.y,this.z=D.z-$.z,this.w=D.w-$.w,this}multiply(D){return this.x*=D.x,this.y*=D.y,this.z*=D.z,this.w*=D.w,this}multiplyScalar(D){return this.x*=D,this.y*=D,this.z*=D,this.w*=D,this}applyMatrix4(D){let $=this.x,Y=this.y,X=this.z,N=this.w,K=D.elements;return this.x=K[0]*$+K[4]*Y+K[8]*X+K[12]*N,this.y=K[1]*$+K[5]*Y+K[9]*X+K[13]*N,this.z=K[2]*$+K[6]*Y+K[10]*X+K[14]*N,this.w=K[3]*$+K[7]*Y+K[11]*X+K[15]*N,this}divide(D){return this.x/=D.x,this.y/=D.y,this.z/=D.z,this.w/=D.w,this}divideScalar(D){return this.multiplyScalar(1/D)}setAxisAngleFromQuaternion(D){this.w=2*Math.acos(D.w);let $=Math.sqrt(1-D.w*D.w);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=D.x/$,this.y=D.y/$,this.z=D.z/$;return this}setAxisAngleFromRotationMatrix(D){let $,Y,X,N,K=0.01,M=0.1,J=D.elements,Z=J[0],Q=J[4],H=J[8],G=J[1],W=J[5],E=J[9],F=J[2],R=J[6],C=J[10];if(Math.abs(Q-G)<0.01&&Math.abs(H-F)<0.01&&Math.abs(E-R)<0.01){if(Math.abs(Q+G)<0.1&&Math.abs(H+F)<0.1&&Math.abs(E+R)<0.1&&Math.abs(Z+W+C-3)<0.1)return this.set(1,0,0,0),this;$=Math.PI;let B=(Z+1)/2,V=(W+1)/2,O=(C+1)/2,k=(Q+G)/4,P=(H+F)/4,L=(E+R)/4;if(B>V&&B>O)if(B<0.01)Y=0,X=0.707106781,N=0.707106781;else Y=Math.sqrt(B),X=k/Y,N=P/Y;else if(V>O)if(V<0.01)Y=0.707106781,X=0,N=0.707106781;else X=Math.sqrt(V),Y=k/X,N=L/X;else if(O<0.01)Y=0.707106781,X=0.707106781,N=0;else N=Math.sqrt(O),Y=P/N,X=L/N;return this.set(Y,X,N,$),this}let U=Math.sqrt((R-E)*(R-E)+(H-F)*(H-F)+(G-Q)*(G-Q));if(Math.abs(U)<0.001)U=1;return this.x=(R-E)/U,this.y=(H-F)/U,this.z=(G-Q)/U,this.w=Math.acos((Z+W+C-1)/2),this}setFromMatrixPosition(D){let $=D.elements;return this.x=$[12],this.y=$[13],this.z=$[14],this.w=$[15],this}min(D){return this.x=Math.min(this.x,D.x),this.y=Math.min(this.y,D.y),this.z=Math.min(this.z,D.z),this.w=Math.min(this.w,D.w),this}max(D){return this.x=Math.max(this.x,D.x),this.y=Math.max(this.y,D.y),this.z=Math.max(this.z,D.z),this.w=Math.max(this.w,D.w),this}clamp(D,$){return this.x=M3(this.x,D.x,$.x),this.y=M3(this.y,D.y,$.y),this.z=M3(this.z,D.z,$.z),this.w=M3(this.w,D.w,$.w),this}clampScalar(D,$){return this.x=M3(this.x,D,$),this.y=M3(this.y,D,$),this.z=M3(this.z,D,$),this.w=M3(this.w,D,$),this}clampLength(D,$){let Y=this.length();return this.divideScalar(Y||1).multiplyScalar(M3(Y,D,$))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(D){return this.x*D.x+this.y*D.y+this.z*D.z+this.w*D.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(D){return this.normalize().multiplyScalar(D)}lerp(D,$){return this.x+=(D.x-this.x)*$,this.y+=(D.y-this.y)*$,this.z+=(D.z-this.z)*$,this.w+=(D.w-this.w)*$,this}lerpVectors(D,$,Y){return this.x=D.x+($.x-D.x)*Y,this.y=D.y+($.y-D.y)*Y,this.z=D.z+($.z-D.z)*Y,this.w=D.w+($.w-D.w)*Y,this}equals(D){return D.x===this.x&&D.y===this.y&&D.z===this.z&&D.w===this.w}fromArray(D,$=0){return this.x=D[$],this.y=D[$+1],this.z=D[$+2],this.w=D[$+3],this}toArray(D=[],$=0){return D[$]=this.x,D[$+1]=this.y,D[$+2]=this.z,D[$+3]=this.w,D}fromBufferAttribute(D,$){return this.x=D.getX($),this.y=D.getY($),this.z=D.getZ($),this.w=D.getW($),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class CX extends V0{constructor(D=1,$=1,Y={}){super();Y=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},Y),this.isRenderTarget=!0,this.width=D,this.height=$,this.depth=Y.depth,this.scissor=new E3(0,0,D,$),this.scissorTest=!1,this.viewport=new E3(0,0,D,$),this.textures=[];let X=Y.count;for(let N=0;N<X;N++)this.textures[N]=new D5({width:D,height:$,depth:Y.depth}),this.textures[N].isRenderTargetTexture=!0,this.textures[N].renderTarget=this;this._setTextureOptions(Y),this.depthBuffer=Y.depthBuffer,this.stencilBuffer=Y.stencilBuffer,this.resolveColorBuffer=Y.resolveColorBuffer,this.resolveDepthBuffer=Y.resolveDepthBuffer,this.resolveStencilBuffer=Y.resolveStencilBuffer,this.storeMultisampledColorBuffer=Y.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=Y.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=Y.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=Y.depthTexture,this.samples=Y.samples,this.multiview=Y.multiview,this.useArrayDepthTexture=Y.useArrayDepthTexture}_setTextureOptions(D={}){let $={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(D.mapping!==void 0)$.mapping=D.mapping;if(D.wrapS!==void 0)$.wrapS=D.wrapS;if(D.wrapT!==void 0)$.wrapT=D.wrapT;if(D.wrapR!==void 0)$.wrapR=D.wrapR;if(D.magFilter!==void 0)$.magFilter=D.magFilter;if(D.minFilter!==void 0)$.minFilter=D.minFilter;if(D.format!==void 0)$.format=D.format;if(D.type!==void 0)$.type=D.type;if(D.anisotropy!==void 0)$.anisotropy=D.anisotropy;if(D.colorSpace!==void 0)$.colorSpace=D.colorSpace;if(D.flipY!==void 0)$.flipY=D.flipY;if(D.generateMipmaps!==void 0)$.generateMipmaps=D.generateMipmaps;if(D.mipmapsAutoUpdate!==void 0)$.mipmapsAutoUpdate=D.mipmapsAutoUpdate;if(D.internalFormat!==void 0)$.internalFormat=D.internalFormat;for(let Y=0;Y<this.textures.length;Y++)this.textures[Y].setValues($)}get texture(){return this.textures[0]}set texture(D){this.textures[0]=D}set depthTexture(D){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(D!==null&&D.renderTarget===null)D.renderTarget=this;this._depthTexture=D}get depthTexture(){return this._depthTexture}setSize(D,$,Y=1){if(this.width!==D||this.height!==$||this.depth!==Y){this.width=D,this.height=$,this.depth=Y;for(let X=0,N=this.textures.length;X<N;X++)if(this.textures[X].image.width=D,this.textures[X].image.height=$,this.textures[X].image.depth=Y,this.textures[X].isData3DTexture!==!0)this.textures[X].isArrayTexture=this.textures[X].image.depth>1;this.dispose()}this.viewport.set(0,0,D,$),this.scissor.set(0,0,D,$)}clone(){return new this.constructor().copy(this)}copy(D){this.width=D.width,this.height=D.height,this.depth=D.depth,this.scissor.copy(D.scissor),this.scissorTest=D.scissorTest,this.viewport.copy(D.viewport),this.textures.length=0;for(let $=0,Y=D.textures.length;$<Y;$++){this.textures[$]=D.textures[$].clone(),this.textures[$].isRenderTargetTexture=!0,this.textures[$].renderTarget=this;let X=Object.assign({},D.textures[$].image);this.textures[$].source=new v4(X)}if(this.depthBuffer=D.depthBuffer,this.stencilBuffer=D.stencilBuffer,this.resolveColorBuffer=D.resolveColorBuffer,this.resolveDepthBuffer=D.resolveDepthBuffer,this.resolveStencilBuffer=D.resolveStencilBuffer,this.storeMultisampledColorBuffer=D.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=D.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=D.storeMultisampledStencilBuffer,D.depthTexture!==null)if(D.depthTexture.renderTarget===D){let $=D.depthTexture.clone();$.renderTarget=null,this.depthTexture=$}else this.depthTexture=D.depthTexture;else this.depthTexture=null;return this.samples=D.samples,this.multiview=D.multiview,this.useArrayDepthTexture=D.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class w3 extends CX{constructor(D=1,$=1,Y={}){super(D,$,Y);this.isWebGLRenderTarget=!0}}class dD extends D5{constructor(D=null,$=1,Y=1,X=1){super(null);this.isDataArrayTexture=!0,this.image={data:D,width:$,height:Y,depth:X},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(D){return super.copy(D),this.wrapR=D.wrapR,this}addLayerUpdate(D){this.layerUpdates.add(D)}clearLayerUpdates(){this.layerUpdates.clear()}}class BX extends D5{constructor(D=null,$=1,Y=1,X=1){super(null);this.isData3DTexture=!0,this.image={data:D,width:$,height:Y,depth:X},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(D){return super.copy(D),this.wrapR=D.wrapR,this}}class h7{static{this.prototype.isMatrix4=!0}constructor(D,$,Y,X,N,K,M,J,Z,Q,H,G,W,E,F,R){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],D!==void 0)this.set(D,$,Y,X,N,K,M,J,Z,Q,H,G,W,E,F,R)}set(D,$,Y,X,N,K,M,J,Z,Q,H,G,W,E,F,R){let C=this.elements;return C[0]=D,C[4]=$,C[8]=Y,C[12]=X,C[1]=N,C[5]=K,C[9]=M,C[13]=J,C[2]=Z,C[6]=Q,C[10]=H,C[14]=G,C[3]=W,C[7]=E,C[11]=F,C[15]=R,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new h7().fromArray(this.elements)}copy(D){let $=this.elements,Y=D.elements;return $[0]=Y[0],$[1]=Y[1],$[2]=Y[2],$[3]=Y[3],$[4]=Y[4],$[5]=Y[5],$[6]=Y[6],$[7]=Y[7],$[8]=Y[8],$[9]=Y[9],$[10]=Y[10],$[11]=Y[11],$[12]=Y[12],$[13]=Y[13],$[14]=Y[14],$[15]=Y[15],this}copyPosition(D){let $=this.elements,Y=D.elements;return $[12]=Y[12],$[13]=Y[13],$[14]=Y[14],this}setFromMatrix3(D){let $=D.elements;return this.set($[0],$[3],$[6],0,$[1],$[4],$[7],0,$[2],$[5],$[8],0,0,0,0,1),this}extractBasis(D,$,Y){if(this.determinantAffine()===0)return D.set(1,0,0),$.set(0,1,0),Y.set(0,0,1),this;return D.setFromMatrixColumn(this,0),$.setFromMatrixColumn(this,1),Y.setFromMatrixColumn(this,2),this}makeBasis(D,$,Y){return this.set(D.x,$.x,Y.x,0,D.y,$.y,Y.y,0,D.z,$.z,Y.z,0,0,0,0,1),this}extractRotation(D){if(D.determinantAffine()===0)return this.identity();let $=this.elements,Y=D.elements,X=1/w2.setFromMatrixColumn(D,0).length(),N=1/w2.setFromMatrixColumn(D,1).length(),K=1/w2.setFromMatrixColumn(D,2).length();return $[0]=Y[0]*X,$[1]=Y[1]*X,$[2]=Y[2]*X,$[3]=0,$[4]=Y[4]*N,$[5]=Y[5]*N,$[6]=Y[6]*N,$[7]=0,$[8]=Y[8]*K,$[9]=Y[9]*K,$[10]=Y[10]*K,$[11]=0,$[12]=0,$[13]=0,$[14]=0,$[15]=1,this}makeRotationFromEuler(D){let $=this.elements,Y=D.x,X=D.y,N=D.z,K=Math.cos(Y),M=Math.sin(Y),J=Math.cos(X),Z=Math.sin(X),Q=Math.cos(N),H=Math.sin(N);if(D.order==="XYZ"){let G=K*Q,W=K*H,E=M*Q,F=M*H;$[0]=J*Q,$[4]=-J*H,$[8]=Z,$[1]=W+E*Z,$[5]=G-F*Z,$[9]=-M*J,$[2]=F-G*Z,$[6]=E+W*Z,$[10]=K*J}else if(D.order==="YXZ"){let G=J*Q,W=J*H,E=Z*Q,F=Z*H;$[0]=G+F*M,$[4]=E*M-W,$[8]=K*Z,$[1]=K*H,$[5]=K*Q,$[9]=-M,$[2]=W*M-E,$[6]=F+G*M,$[10]=K*J}else if(D.order==="ZXY"){let G=J*Q,W=J*H,E=Z*Q,F=Z*H;$[0]=G-F*M,$[4]=-K*H,$[8]=E+W*M,$[1]=W+E*M,$[5]=K*Q,$[9]=F-G*M,$[2]=-K*Z,$[6]=M,$[10]=K*J}else if(D.order==="ZYX"){let G=K*Q,W=K*H,E=M*Q,F=M*H;$[0]=J*Q,$[4]=E*Z-W,$[8]=G*Z+F,$[1]=J*H,$[5]=F*Z+G,$[9]=W*Z-E,$[2]=-Z,$[6]=M*J,$[10]=K*J}else if(D.order==="YZX"){let G=K*J,W=K*Z,E=M*J,F=M*Z;$[0]=J*Q,$[4]=F-G*H,$[8]=E*H+W,$[1]=H,$[5]=K*Q,$[9]=-M*Q,$[2]=-Z*Q,$[6]=W*H+E,$[10]=G-F*H}else if(D.order==="XZY"){let G=K*J,W=K*Z,E=M*J,F=M*Z;$[0]=J*Q,$[4]=-H,$[8]=Z*Q,$[1]=G*H+F,$[5]=K*Q,$[9]=W*H-E,$[2]=E*H-W,$[6]=M*Q,$[10]=F*H+G}return $[3]=0,$[7]=0,$[11]=0,$[12]=0,$[13]=0,$[14]=0,$[15]=1,this}makeRotationFromQuaternion(D){return this.compose($J,D,YJ)}lookAt(D,$,Y){let X=this.elements;if(z5.subVectors(D,$),z5.lengthSq()===0)z5.z=1;if(z5.normalize(),y0.crossVectors(Y,z5),y0.lengthSq()===0){if(Math.abs(Y.z)===1)z5.x+=0.0001;else z5.z+=0.0001;z5.normalize(),y0.crossVectors(Y,z5)}return y0.normalize(),WD.crossVectors(z5,y0),X[0]=y0.x,X[4]=WD.x,X[8]=z5.x,X[1]=y0.y,X[5]=WD.y,X[9]=z5.y,X[2]=y0.z,X[6]=WD.z,X[10]=z5.z,this}multiply(D){return this.multiplyMatrices(this,D)}premultiply(D){return this.multiplyMatrices(D,this)}multiplyMatrices(D,$){let Y=D.elements,X=$.elements,N=this.elements,K=Y[0],M=Y[4],J=Y[8],Z=Y[12],Q=Y[1],H=Y[5],G=Y[9],W=Y[13],E=Y[2],F=Y[6],R=Y[10],C=Y[14],U=Y[3],B=Y[7],V=Y[11],O=Y[15],k=X[0],P=X[4],L=X[8],A=X[12],T=X[1],z=X[5],_=X[9],j=X[13],f=X[2],S=X[6],h=X[10],v=X[14],u=X[3],$6=X[7],d=X[11],r=X[15];return N[0]=K*k+M*T+J*f+Z*u,N[4]=K*P+M*z+J*S+Z*$6,N[8]=K*L+M*_+J*h+Z*d,N[12]=K*A+M*j+J*v+Z*r,N[1]=Q*k+H*T+G*f+W*u,N[5]=Q*P+H*z+G*S+W*$6,N[9]=Q*L+H*_+G*h+W*d,N[13]=Q*A+H*j+G*v+W*r,N[2]=E*k+F*T+R*f+C*u,N[6]=E*P+F*z+R*S+C*$6,N[10]=E*L+F*_+R*h+C*d,N[14]=E*A+F*j+R*v+C*r,N[3]=U*k+B*T+V*f+O*u,N[7]=U*P+B*z+V*S+O*$6,N[11]=U*L+B*_+V*h+O*d,N[15]=U*A+B*j+V*v+O*r,this}multiplyScalar(D){let $=this.elements;return $[0]*=D,$[4]*=D,$[8]*=D,$[12]*=D,$[1]*=D,$[5]*=D,$[9]*=D,$[13]*=D,$[2]*=D,$[6]*=D,$[10]*=D,$[14]*=D,$[3]*=D,$[7]*=D,$[11]*=D,$[15]*=D,this}determinant(){let D=this.elements,$=D[0],Y=D[4],X=D[8],N=D[12],K=D[1],M=D[5],J=D[9],Z=D[13],Q=D[2],H=D[6],G=D[10],W=D[14],E=D[3],F=D[7],R=D[11],C=D[15],U=J*W-Z*G,B=M*W-Z*H,V=M*G-J*H,O=K*W-Z*Q,k=K*G-J*Q,P=K*H-M*Q;return $*(F*U-R*B+C*V)-Y*(E*U-R*O+C*k)+X*(E*B-F*O+C*P)-N*(E*V-F*k+R*P)}determinantAffine(){let D=this.elements,$=D[0],Y=D[4],X=D[8],N=D[1],K=D[5],M=D[9],J=D[2],Z=D[6],Q=D[10];return $*(K*Q-M*Z)-Y*(N*Q-M*J)+X*(N*Z-K*J)}transpose(){let D=this.elements,$;return $=D[1],D[1]=D[4],D[4]=$,$=D[2],D[2]=D[8],D[8]=$,$=D[6],D[6]=D[9],D[9]=$,$=D[3],D[3]=D[12],D[12]=$,$=D[7],D[7]=D[13],D[13]=$,$=D[11],D[11]=D[14],D[14]=$,this}setPosition(D,$,Y){let X=this.elements;if(D.isVector3)X[12]=D.x,X[13]=D.y,X[14]=D.z;else X[12]=D,X[13]=$,X[14]=Y;return this}invert(){let D=this.elements,$=D[0],Y=D[1],X=D[2],N=D[3],K=D[4],M=D[5],J=D[6],Z=D[7],Q=D[8],H=D[9],G=D[10],W=D[11],E=D[12],F=D[13],R=D[14],C=D[15],U=$*M-Y*K,B=$*J-X*K,V=$*Z-N*K,O=Y*J-X*M,k=Y*Z-N*M,P=X*Z-N*J,L=Q*F-H*E,A=Q*R-G*E,T=Q*C-W*E,z=H*R-G*F,_=H*C-W*F,j=G*C-W*R,f=U*j-B*_+V*z+O*T-k*A+P*L;if(f===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/f;return D[0]=(M*j-J*_+Z*z)*S,D[1]=(X*_-Y*j-N*z)*S,D[2]=(F*P-R*k+C*O)*S,D[3]=(G*k-H*P-W*O)*S,D[4]=(J*T-K*j-Z*A)*S,D[5]=($*j-X*T+N*A)*S,D[6]=(R*V-E*P-C*B)*S,D[7]=(Q*P-G*V+W*B)*S,D[8]=(K*_-M*T+Z*L)*S,D[9]=(Y*T-$*_-N*L)*S,D[10]=(E*k-F*V+C*U)*S,D[11]=(H*V-Q*k-W*U)*S,D[12]=(M*A-K*z-J*L)*S,D[13]=($*z-Y*A+X*L)*S,D[14]=(F*B-E*O-R*U)*S,D[15]=(Q*O-H*B+G*U)*S,this}scale(D){let $=this.elements,Y=D.x,X=D.y,N=D.z;return $[0]*=Y,$[4]*=X,$[8]*=N,$[1]*=Y,$[5]*=X,$[9]*=N,$[2]*=Y,$[6]*=X,$[10]*=N,$[3]*=Y,$[7]*=X,$[11]*=N,this}getMaxScaleOnAxis(){let D=this.elements,$=D[0]*D[0]+D[1]*D[1]+D[2]*D[2],Y=D[4]*D[4]+D[5]*D[5]+D[6]*D[6],X=D[8]*D[8]+D[9]*D[9]+D[10]*D[10];return Math.sqrt(Math.max($,Y,X))}makeTranslation(D,$,Y){if(D.isVector3)this.set(1,0,0,D.x,0,1,0,D.y,0,0,1,D.z,0,0,0,1);else this.set(1,0,0,D,0,1,0,$,0,0,1,Y,0,0,0,1);return this}makeRotationX(D){let $=Math.cos(D),Y=Math.sin(D);return this.set(1,0,0,0,0,$,-Y,0,0,Y,$,0,0,0,0,1),this}makeRotationY(D){let $=Math.cos(D),Y=Math.sin(D);return this.set($,0,Y,0,0,1,0,0,-Y,0,$,0,0,0,0,1),this}makeRotationZ(D){let $=Math.cos(D),Y=Math.sin(D);return this.set($,-Y,0,0,Y,$,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(D,$){let Y=Math.cos($),X=Math.sin($),N=1-Y,K=D.x,M=D.y,J=D.z,Z=N*K,Q=N*M;return this.set(Z*K+Y,Z*M-X*J,Z*J+X*M,0,Z*M+X*J,Q*M+Y,Q*J-X*K,0,Z*J-X*M,Q*J+X*K,N*J*J+Y,0,0,0,0,1),this}makeScale(D,$,Y){return this.set(D,0,0,0,0,$,0,0,0,0,Y,0,0,0,0,1),this}makeShear(D,$,Y,X,N,K){return this.set(1,Y,N,0,D,1,K,0,$,X,1,0,0,0,0,1),this}compose(D,$,Y){let X=this.elements,N=$._x,K=$._y,M=$._z,J=$._w,Z=N+N,Q=K+K,H=M+M,G=N*Z,W=N*Q,E=N*H,F=K*Q,R=K*H,C=M*H,U=J*Z,B=J*Q,V=J*H,O=Y.x,k=Y.y,P=Y.z;return X[0]=(1-(F+C))*O,X[1]=(W+V)*O,X[2]=(E-B)*O,X[3]=0,X[4]=(W-V)*k,X[5]=(1-(G+C))*k,X[6]=(R+U)*k,X[7]=0,X[8]=(E+B)*P,X[9]=(R-U)*P,X[10]=(1-(G+F))*P,X[11]=0,X[12]=D.x,X[13]=D.y,X[14]=D.z,X[15]=1,this}decompose(D,$,Y){let X=this.elements;D.x=X[12],D.y=X[13],D.z=X[14];let N=this.determinantAffine();if(N===0)return Y.set(1,1,1),$.identity(),this;let K=w2.set(X[0],X[1],X[2]).length(),M=w2.set(X[4],X[5],X[6]).length(),J=w2.set(X[8],X[9],X[10]).length();if(N<0)K=-K;p5.copy(this);let Z=1/K,Q=1/M,H=1/J;return p5.elements[0]*=Z,p5.elements[1]*=Z,p5.elements[2]*=Z,p5.elements[4]*=Q,p5.elements[5]*=Q,p5.elements[6]*=Q,p5.elements[8]*=H,p5.elements[9]*=H,p5.elements[10]*=H,$.setFromRotationMatrix(p5),Y.x=K,Y.y=M,Y.z=J,this}makePerspective(D,$,Y,X,N,K,M=2000,J=!1){let Z=this.elements,Q=2*N/($-D),H=2*N/(Y-X),G=($+D)/($-D),W=(Y+X)/(Y-X),E,F;if(J)E=N/(K-N),F=K*N/(K-N);else if(M===2000)E=-(K+N)/(K-N),F=-2*K*N/(K-N);else if(M===2001)E=-K/(K-N),F=-K*N/(K-N);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+M);return Z[0]=Q,Z[4]=0,Z[8]=G,Z[12]=0,Z[1]=0,Z[5]=H,Z[9]=W,Z[13]=0,Z[2]=0,Z[6]=0,Z[10]=E,Z[14]=F,Z[3]=0,Z[7]=0,Z[11]=-1,Z[15]=0,this}makeOrthographic(D,$,Y,X,N,K,M=2000,J=!1){let Z=this.elements,Q=2/($-D),H=2/(Y-X),G=-($+D)/($-D),W=-(Y+X)/(Y-X),E,F;if(J)E=1/(K-N),F=K/(K-N);else if(M===2000)E=-2/(K-N),F=-(K+N)/(K-N);else if(M===2001)E=-1/(K-N),F=-N/(K-N);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+M);return Z[0]=Q,Z[4]=0,Z[8]=0,Z[12]=G,Z[1]=0,Z[5]=H,Z[9]=0,Z[13]=W,Z[2]=0,Z[6]=0,Z[10]=E,Z[14]=F,Z[3]=0,Z[7]=0,Z[11]=0,Z[15]=1,this}equals(D){let $=this.elements,Y=D.elements;for(let X=0;X<16;X++)if($[X]!==Y[X])return!1;return!0}fromArray(D,$=0){for(let Y=0;Y<16;Y++)this.elements[Y]=D[Y+$];return this}toArray(D=[],$=0){let Y=this.elements;return D[$]=Y[0],D[$+1]=Y[1],D[$+2]=Y[2],D[$+3]=Y[3],D[$+4]=Y[4],D[$+5]=Y[5],D[$+6]=Y[6],D[$+7]=Y[7],D[$+8]=Y[8],D[$+9]=Y[9],D[$+10]=Y[10],D[$+11]=Y[11],D[$+12]=Y[12],D[$+13]=Y[13],D[$+14]=Y[14],D[$+15]=Y[15],D}}var w2=new a,p5=new h7,$J=new a(0,0,0),YJ=new a(1,1,1),y0=new a,WD=new a,z5=new a,o8=new h7,s8=new C3;class c5{constructor(D=0,$=0,Y=0,X=c5.DEFAULT_ORDER){this.isEuler=!0,this._x=D,this._y=$,this._z=Y,this._order=X}get x(){return this._x}set x(D){this._x=D,this._onChangeCallback()}get y(){return this._y}set y(D){this._y=D,this._onChangeCallback()}get z(){return this._z}set z(D){this._z=D,this._onChangeCallback()}get order(){return this._order}set order(D){this._order=D,this._onChangeCallback()}set(D,$,Y,X=this._order){return this._x=D,this._y=$,this._z=Y,this._order=X,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(D){return this._x=D._x,this._y=D._y,this._z=D._z,this._order=D._order,this._onChangeCallback(),this}setFromRotationMatrix(D,$=this._order,Y=!0){let X=D.elements,N=X[0],K=X[4],M=X[8],J=X[1],Z=X[5],Q=X[9],H=X[2],G=X[6],W=X[10];switch($){case"XYZ":if(this._y=Math.asin(M3(M,-1,1)),Math.abs(M)<0.9999999)this._x=Math.atan2(-Q,W),this._z=Math.atan2(-K,N);else this._x=Math.atan2(G,Z),this._z=0;break;case"YXZ":if(this._x=Math.asin(-M3(Q,-1,1)),Math.abs(Q)<0.9999999)this._y=Math.atan2(M,W),this._z=Math.atan2(J,Z);else this._y=Math.atan2(-H,N),this._z=0;break;case"ZXY":if(this._x=Math.asin(M3(G,-1,1)),Math.abs(G)<0.9999999)this._y=Math.atan2(-H,W),this._z=Math.atan2(-K,Z);else this._y=0,this._z=Math.atan2(J,N);break;case"ZYX":if(this._y=Math.asin(-M3(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(G,W),this._z=Math.atan2(J,N);else this._x=0,this._z=Math.atan2(-K,Z);break;case"YZX":if(this._z=Math.asin(M3(J,-1,1)),Math.abs(J)<0.9999999)this._x=Math.atan2(-Q,Z),this._y=Math.atan2(-H,N);else this._x=0,this._y=Math.atan2(M,W);break;case"XZY":if(this._z=Math.asin(-M3(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(G,Z),this._y=Math.atan2(M,N);else this._x=Math.atan2(-Q,W),this._y=0;break;default:b7("Euler: .setFromRotationMatrix() encountered an unknown order: "+$)}if(this._order=$,Y===!0)this._onChangeCallback();return this}setFromQuaternion(D,$,Y){return o8.makeRotationFromQuaternion(D),this.setFromRotationMatrix(o8,$,Y)}setFromVector3(D,$=this._order){return this.set(D.x,D.y,D.z,$)}reorder(D){return s8.setFromEuler(this),this.setFromQuaternion(s8,D)}equals(D){return D._x===this._x&&D._y===this._y&&D._z===this._z&&D._order===this._order}fromArray(D){if(this._x=D[0],this._y=D[1],this._z=D[2],D[3]!==void 0)this._order=D[3];return this._onChangeCallback(),this}toArray(D=[],$=0){return D[$]=this._x,D[$+1]=this._y,D[$+2]=this._z,D[$+3]=this._order,D}_onChange(D){return this._onChangeCallback=D,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}c5.DEFAULT_ORDER="XYZ";class cD{constructor(){this.mask=1}set(D){this.mask=(1<<D|0)>>>0}enable(D){this.mask|=1<<D|0}enableAll(){this.mask=-1}toggle(D){this.mask^=1<<D|0}disable(D){this.mask&=~(1<<D|0)}disableAll(){this.mask=0}test(D){return(this.mask&D.mask)!==0}isEnabled(D){return(this.mask&(1<<D|0))!==0}}var XJ=0,a8=new a,f2=new C3,H0=new h7,GD=new a,F4=new a,NJ=new a,KJ=new C3,r8=new a(1,0,0),t8=new a(0,1,0),e8=new a(0,0,1),DN={type:"added"},MJ={type:"removed"},v2={type:"childadded",child:null},r$={type:"childremoved",child:null};class m3 extends V0{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:XJ++}),this.uuid=c0(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=m3.DEFAULT_UP.clone();let D=new a,$=new c5,Y=new C3,X=new a(1,1,1);function N(){Y.setFromEuler($,!1)}function K(){$.setFromQuaternion(Y,void 0,!1)}$._onChange(N),Y._onChange(K),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:D},rotation:{configurable:!0,enumerable:!0,value:$},quaternion:{configurable:!0,enumerable:!0,value:Y},scale:{configurable:!0,enumerable:!0,value:X},modelViewMatrix:{value:new h7},normalMatrix:{value:new n7}}),this.matrix=new h7,this.matrixWorld=new h7,this.matrixAutoUpdate=m3.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=m3.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cD,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(D){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(D),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(D){return this.quaternion.premultiply(D),this}setRotationFromAxisAngle(D,$){this.quaternion.setFromAxisAngle(D,$)}setRotationFromEuler(D){this.quaternion.setFromEuler(D,!0)}setRotationFromMatrix(D){this.quaternion.setFromRotationMatrix(D)}setRotationFromQuaternion(D){this.quaternion.copy(D)}rotateOnAxis(D,$){return f2.setFromAxisAngle(D,$),this.quaternion.multiply(f2),this}rotateOnWorldAxis(D,$){return f2.setFromAxisAngle(D,$),this.quaternion.premultiply(f2),this}rotateX(D){return this.rotateOnAxis(r8,D)}rotateY(D){return this.rotateOnAxis(t8,D)}rotateZ(D){return this.rotateOnAxis(e8,D)}translateOnAxis(D,$){return a8.copy(D).applyQuaternion(this.quaternion),this.position.add(a8.multiplyScalar($)),this}translateX(D){return this.translateOnAxis(r8,D)}translateY(D){return this.translateOnAxis(t8,D)}translateZ(D){return this.translateOnAxis(e8,D)}localToWorld(D){return this.updateWorldMatrix(!0,!1),D.applyMatrix4(this.matrixWorld)}worldToLocal(D){return this.updateWorldMatrix(!0,!1),D.applyMatrix4(H0.copy(this.matrixWorld).invert())}lookAt(D,$,Y){if(D.isVector3)GD.copy(D);else GD.set(D,$,Y);let X=this.parent;if(this.updateWorldMatrix(!0,!1),F4.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)H0.lookAt(F4,GD,this.up);else H0.lookAt(GD,F4,this.up);if(this.quaternion.setFromRotationMatrix(H0),X)H0.extractRotation(X.matrixWorld),f2.setFromRotationMatrix(H0),this.quaternion.premultiply(f2.invert())}add(D){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.add(arguments[$]);return this}if(D===this)return l7("Object3D.add: object can't be added as a child of itself.",D),this;if(D&&D.isObject3D)D.removeFromParent(),D.parent=this,this.children.push(D),D.dispatchEvent(DN),v2.child=D,this.dispatchEvent(v2),v2.child=null;else l7("Object3D.add: object not an instance of THREE.Object3D.",D);return this}remove(D){if(arguments.length>1){for(let Y=0;Y<arguments.length;Y++)this.remove(arguments[Y]);return this}let $=this.children.indexOf(D);if($!==-1)D.parent=null,this.children.splice($,1),D.dispatchEvent(MJ),r$.child=D,this.dispatchEvent(r$),r$.child=null;return this}removeFromParent(){let D=this.parent;if(D!==null)D.remove(this);return this}clear(){return this.remove(...this.children)}attach(D){if(this.updateWorldMatrix(!0,!1),H0.copy(this.matrixWorld).invert(),D.parent!==null)D.parent.updateWorldMatrix(!0,!1),H0.multiply(D.parent.matrixWorld);return D.applyMatrix4(H0),D.removeFromParent(),D.parent=this,this.children.push(D),D.updateWorldMatrix(!1,!0),D.dispatchEvent(DN),v2.child=D,this.dispatchEvent(v2),v2.child=null,this}getObjectById(D){return this.getObjectByProperty("id",D)}getObjectByName(D){return this.getObjectByProperty("name",D)}getObjectByProperty(D,$){if(this[D]===$)return this;for(let Y=0,X=this.children.length;Y<X;Y++){let K=this.children[Y].getObjectByProperty(D,$);if(K!==void 0)return K}return}getObjectsByProperty(D,$,Y=[]){if(this[D]===$)Y.push(this);let X=this.children;for(let N=0,K=X.length;N<K;N++)X[N].getObjectsByProperty(D,$,Y);return Y}getWorldPosition(D){return this.updateWorldMatrix(!0,!1),D.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(D){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(F4,D,NJ),D}getWorldScale(D){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(F4,KJ,D),D}getWorldDirection(D){this.updateWorldMatrix(!0,!1);let $=this.matrixWorld.elements;return D.set($[8],$[9],$[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(D){D(this);let $=this.children;for(let Y=0,X=$.length;Y<X;Y++)$[Y].traverse(D)}traverseVisible(D){if(this.visible===!1)return;D(this);let $=this.children;for(let Y=0,X=$.length;Y<X;Y++)$[Y].traverseVisible(D)}traverseAncestors(D){let $=this.parent;if($!==null)D($),$.traverseAncestors(D)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let D=this.pivot;if(D!==null){let{x:$,y:Y,z:X}=D,N=this.matrix.elements;N[12]+=$-N[0]*$-N[4]*Y-N[8]*X,N[13]+=Y-N[1]*$-N[5]*Y-N[9]*X,N[14]+=X-N[2]*$-N[6]*Y-N[10]*X}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(D){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||D){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,D=!0}let $=this.children;for(let Y=0,X=$.length;Y<X;Y++)$[Y].updateMatrixWorld(D)}updateWorldMatrix(D,$,Y=!1){let X=this.parent;if(D===!0&&X!==null)X.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||Y){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,Y=!0}if($===!0){let N=this.children;for(let K=0,M=N.length;K<M;K++)N[K].updateWorldMatrix(!1,!0,Y)}}toJSON(D){let $=D===void 0||typeof D==="string",Y={};if($)D={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Y.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let X={};if(X.uuid=this.uuid,X.type=this.type,X.name=this.name,X.castShadow=this.castShadow,X.receiveShadow=this.receiveShadow,X.visible=this.visible,X.frustumCulled=this.frustumCulled,X.renderOrder=this.renderOrder,X.static=this.static,X.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)X.userData=this.userData;if(X.layers=this.layers.mask,X.matrix=this.matrix.toArray(),X.up=this.up.toArray(),this.pivot!==null)X.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)X.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)X.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(X.type="InstancedMesh",X.count=this.count,X.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)X.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(X.type="BatchedMesh",X.perObjectFrustumCulled=this.perObjectFrustumCulled,X.sortObjects=this.sortObjects,X.drawRanges=this._drawRanges,X.reservedRanges=this._reservedRanges,X.geometryInfo=this._geometryInfo.map((M)=>({...M,boundingBox:M.boundingBox?M.boundingBox.toJSON():void 0,boundingSphere:M.boundingSphere?M.boundingSphere.toJSON():void 0})),X.instanceInfo=this._instanceInfo.map((M)=>({...M})),X.availableInstanceIds=this._availableInstanceIds.slice(),X.availableGeometryIds=this._availableGeometryIds.slice(),X.nextIndexStart=this._nextIndexStart,X.nextVertexStart=this._nextVertexStart,X.geometryCount=this._geometryCount,X.maxInstanceCount=this._maxInstanceCount,X.maxVertexCount=this._maxVertexCount,X.maxIndexCount=this._maxIndexCount,X.geometryInitialized=this._geometryInitialized,X.matricesTexture=this._matricesTexture.toJSON(D),X.indirectTexture=this._indirectTexture.toJSON(D),this._colorsTexture!==null)X.colorsTexture=this._colorsTexture.toJSON(D);if(this.boundingSphere!==null)X.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)X.boundingBox=this.boundingBox.toJSON()}function N(M,J){if(M[J.uuid]===void 0)M[J.uuid]=J.toJSON(D);return J.uuid}if(this.isScene){if(this.background){if(this.background.isColor)X.background=this.background.toJSON();else if(this.background.isTexture)X.background=this.background.toJSON(D).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)X.environment=this.environment.toJSON(D).uuid}else if(this.isMesh||this.isLine||this.isPoints){X.geometry=N(D.geometries,this.geometry);let M=this.geometry.parameters;if(M!==void 0&&M.shapes!==void 0){let J=M.shapes;if(Array.isArray(J))for(let Z=0,Q=J.length;Z<Q;Z++){let H=J[Z];N(D.shapes,H)}else N(D.shapes,J)}}if(this.isSkinnedMesh){if(X.bindMode=this.bindMode,X.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)N(D.skeletons,this.skeleton),X.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let M=[];for(let J=0,Z=this.material.length;J<Z;J++)M.push(N(D.materials,this.material[J]));X.material=M}else X.material=N(D.materials,this.material);if(this.children.length>0){X.children=[];for(let M=0;M<this.children.length;M++)X.children.push(this.children[M].toJSON(D).object)}if(this.animations.length>0){X.animations=[];for(let M=0;M<this.animations.length;M++){let J=this.animations[M];X.animations.push(N(D.animations,J))}}if($){let M=K(D.geometries),J=K(D.materials),Z=K(D.textures),Q=K(D.images),H=K(D.shapes),G=K(D.skeletons),W=K(D.animations),E=K(D.nodes);if(M.length>0)Y.geometries=M;if(J.length>0)Y.materials=J;if(Z.length>0)Y.textures=Z;if(Q.length>0)Y.images=Q;if(H.length>0)Y.shapes=H;if(G.length>0)Y.skeletons=G;if(W.length>0)Y.animations=W;if(E.length>0)Y.nodes=E}return Y.object=X,Y;function K(M){let J=[];for(let Z in M){let Q=M[Z];delete Q.metadata,J.push(Q)}return J}}clone(D){return new this.constructor().copy(this,D)}copy(D,$=!0){if(this.name=D.name,this.up.copy(D.up),this.position.copy(D.position),this.rotation.order=D.rotation.order,this.quaternion.copy(D.quaternion),this.scale.copy(D.scale),this.pivot=D.pivot!==null?D.pivot.clone():null,this.matrix.copy(D.matrix),this.matrixWorld.copy(D.matrixWorld),this.matrixAutoUpdate=D.matrixAutoUpdate,this.matrixWorldAutoUpdate=D.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=D.matrixWorldNeedsUpdate,this.layers.mask=D.layers.mask,this.visible=D.visible,this.castShadow=D.castShadow,this.receiveShadow=D.receiveShadow,this.frustumCulled=D.frustumCulled,this.renderOrder=D.renderOrder,this.static=D.static,this.animations=D.animations.slice(),this.userData=JSON.parse(JSON.stringify(D.userData)),$===!0)for(let Y=0;Y<D.children.length;Y++){let X=D.children[Y];this.add(X.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}m3.DEFAULT_UP=new a(0,1,0);m3.DEFAULT_MATRIX_AUTO_UPDATE=!0;m3.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class u0 extends m3{constructor(){super();this.isGroup=!0,this.type="Group"}}var JJ={type:"move"};class y4{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new u0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new u0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new a,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new a;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new u0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new a,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new a,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(D){if(this._targetRay!==null)this._targetRay.dispatchEvent(D);if(this._grip!==null)this._grip.dispatchEvent(D);if(this._hand!==null)this._hand.dispatchEvent(D);return this}connect(D){if(D&&D.hand){let $=this._hand;if($)for(let Y of D.hand.values())this._getHandJoint($,Y)}return this.dispatchEvent({type:"connected",data:D}),this}disconnect(D){if(this.dispatchEvent({type:"disconnected",data:D}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(D,$,Y){let X=null,N=null,K=null,M=this._targetRay,J=this._grip,Z=this._hand;if(D&&$.session.visibilityState!=="visible-blurred"){if(Z&&D.hand){K=!0;for(let F of D.hand.values()){let R=$.getJointPose(F,Y),C=this._getHandJoint(Z,F);if(R!==null)C.matrix.fromArray(R.transform.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale),C.matrixWorldNeedsUpdate=!0,C.jointRadius=R.radius;C.visible=R!==null}let Q=Z.joints["index-finger-tip"],H=Z.joints["thumb-tip"],G=Q.position.distanceTo(H.position),W=0.02,E=0.005;if(Z.inputState.pinching&&G>W+E)Z.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:D.handedness,target:this});else if(!Z.inputState.pinching&&G<=W-E)Z.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:D.handedness,target:this})}else if(J!==null&&D.gripSpace){if(N=$.getPose(D.gripSpace,Y),N!==null){if(J.matrix.fromArray(N.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.matrixWorldNeedsUpdate=!0,N.linearVelocity)J.hasLinearVelocity=!0,J.linearVelocity.copy(N.linearVelocity);else J.hasLinearVelocity=!1;if(N.angularVelocity)J.hasAngularVelocity=!0,J.angularVelocity.copy(N.angularVelocity);else J.hasAngularVelocity=!1;if(J.eventsEnabled)J.dispatchEvent({type:"gripUpdated",data:D,target:this})}}if(M!==null){if(X=$.getPose(D.targetRaySpace,Y),X===null&&N!==null)X=N;if(X!==null){if(M.matrix.fromArray(X.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.matrixWorldNeedsUpdate=!0,X.linearVelocity)M.hasLinearVelocity=!0,M.linearVelocity.copy(X.linearVelocity);else M.hasLinearVelocity=!1;if(X.angularVelocity)M.hasAngularVelocity=!0,M.angularVelocity.copy(X.angularVelocity);else M.hasAngularVelocity=!1;this.dispatchEvent(JJ)}}}if(M!==null)M.visible=X!==null;if(J!==null)J.visible=N!==null;if(Z!==null)Z.visible=K!==null;return this}_getHandJoint(D,$){if(D.joints[$.jointName]===void 0){let Y=new u0;Y.matrixAutoUpdate=!1,Y.visible=!1,D.joints[$.jointName]=Y,D.add(Y)}return D.joints[$.jointName]}}var q1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},b0={h:0,s:0,l:0},HD={h:0,s:0,l:0};function t$(D,$,Y){if(Y<0)Y+=1;if(Y>1)Y-=1;if(Y<0.16666666666666666)return D+($-D)*6*Y;if(Y<0.5)return $;if(Y<0.6666666666666666)return D+($-D)*6*(0.6666666666666666-Y);return D}class j7{constructor(D,$,Y){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(D,$,Y)}set(D,$,Y){if($===void 0&&Y===void 0){let X=D;if(X&&X.isColor)this.copy(X);else if(typeof X==="number")this.setHex(X);else if(typeof X==="string")this.setStyle(X)}else this.setRGB(D,$,Y);return this}setScalar(D){return this.r=D,this.g=D,this.b=D,this}setHex(D,$="srgb"){return D=Math.floor(D),this.r=(D>>16&255)/255,this.g=(D>>8&255)/255,this.b=(D&255)/255,N3.colorSpaceToWorking(this,$),this}setRGB(D,$,Y,X=N3.workingColorSpace){return this.r=D,this.g=$,this.b=Y,N3.colorSpaceToWorking(this,X),this}setHSL(D,$,Y,X=N3.workingColorSpace){if(D=rM(D,1),$=M3($,0,1),Y=M3(Y,0,1),$===0)this.r=this.g=this.b=Y;else{let N=Y<=0.5?Y*(1+$):Y+$-Y*$,K=2*Y-N;this.r=t$(K,N,D+0.3333333333333333),this.g=t$(K,N,D),this.b=t$(K,N,D-0.3333333333333333)}return N3.colorSpaceToWorking(this,X),this}setStyle(D,$="srgb"){function Y(N){if(N===void 0)return;if(parseFloat(N)<1)b7("Color: Alpha component of "+D+" will be ignored.")}let X;if(X=/^(\w+)\(([^\)]*)\)/.exec(D)){let N,K=X[1],M=X[2];switch(K){case"rgb":case"rgba":if(N=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(M))return Y(N[4]),this.setRGB(Math.min(255,parseInt(N[1],10))/255,Math.min(255,parseInt(N[2],10))/255,Math.min(255,parseInt(N[3],10))/255,$);if(N=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(M))return Y(N[4]),this.setRGB(Math.min(100,parseFloat(N[1]))/100,Math.min(100,parseFloat(N[2]))/100,Math.min(100,parseFloat(N[3]))/100,$);break;case"hsl":case"hsla":if(N=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(M))return Y(N[4]),this.setHSL(parseFloat(N[1])/360,parseFloat(N[2])/100,parseFloat(N[3])/100,$);break;default:b7("Color: Unknown color model "+D)}}else if(X=/^\#([A-Fa-f\d]+)$/.exec(D)){let N=X[1],K=N.length;if(K===3)return this.setRGB(parseInt(N.charAt(0),16)/15,parseInt(N.charAt(1),16)/15,parseInt(N.charAt(2),16)/15,$);else if(K===6)return this.setHex(parseInt(N,16),$);else b7("Color: Invalid hex color "+D)}else if(D&&D.length>0)return this.setColorName(D,$);return this}setColorName(D,$="srgb"){let Y=q1[D.toLowerCase()];if(Y!==void 0)this.setHex(Y,$);else b7("Color: Unknown color "+D);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(D){return this.r=D.r,this.g=D.g,this.b=D.b,this}copySRGBToLinear(D){return this.r=F0(D.r),this.g=F0(D.g),this.b=F0(D.b),this}copyLinearToSRGB(D){return this.r=c2(D.r),this.g=c2(D.g),this.b=c2(D.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(D="srgb"){return N3.workingToColorSpace(J5.copy(this),D),Math.round(M3(J5.r*255,0,255))*65536+Math.round(M3(J5.g*255,0,255))*256+Math.round(M3(J5.b*255,0,255))}getHexString(D="srgb"){return("000000"+this.getHex(D).toString(16)).slice(-6)}getHSL(D,$=N3.workingColorSpace){N3.workingToColorSpace(J5.copy(this),$);let{r:Y,g:X,b:N}=J5,K=Math.max(Y,X,N),M=Math.min(Y,X,N),J,Z,Q=(M+K)/2;if(M===K)J=0,Z=0;else{let H=K-M;switch(Z=Q<=0.5?H/(K+M):H/(2-K-M),K){case Y:J=(X-N)/H+(X<N?6:0);break;case X:J=(N-Y)/H+2;break;case N:J=(Y-X)/H+4;break}J/=6}return D.h=J,D.s=Z,D.l=Q,D}getRGB(D,$=N3.workingColorSpace){return N3.workingToColorSpace(J5.copy(this),$),D.r=J5.r,D.g=J5.g,D.b=J5.b,D}getStyle(D="srgb"){N3.workingToColorSpace(J5.copy(this),D);let{r:$,g:Y,b:X}=J5;if(D!=="srgb")return`color(${D} ${$.toFixed(3)} ${Y.toFixed(3)} ${X.toFixed(3)})`;return`rgb(${Math.round($*255)},${Math.round(Y*255)},${Math.round(X*255)})`}offsetHSL(D,$,Y){return this.getHSL(b0),this.setHSL(b0.h+D,b0.s+$,b0.l+Y)}add(D){return this.r+=D.r,this.g+=D.g,this.b+=D.b,this}addColors(D,$){return this.r=D.r+$.r,this.g=D.g+$.g,this.b=D.b+$.b,this}addScalar(D){return this.r+=D,this.g+=D,this.b+=D,this}sub(D){return this.r=Math.max(0,this.r-D.r),this.g=Math.max(0,this.g-D.g),this.b=Math.max(0,this.b-D.b),this}multiply(D){return this.r*=D.r,this.g*=D.g,this.b*=D.b,this}multiplyScalar(D){return this.r*=D,this.g*=D,this.b*=D,this}lerp(D,$){return this.r+=(D.r-this.r)*$,this.g+=(D.g-this.g)*$,this.b+=(D.b-this.b)*$,this}lerpColors(D,$,Y){return this.r=D.r+($.r-D.r)*Y,this.g=D.g+($.g-D.g)*Y,this.b=D.b+($.b-D.b)*Y,this}lerpHSL(D,$){this.getHSL(b0),D.getHSL(HD);let Y=n$(b0.h,HD.h,$),X=n$(b0.s,HD.s,$),N=n$(b0.l,HD.l,$);return this.setHSL(Y,X,N),this}setFromVector3(D){return this.r=D.x,this.g=D.y,this.b=D.z,this}applyMatrix3(D){let $=this.r,Y=this.g,X=this.b,N=D.elements;return this.r=N[0]*$+N[3]*Y+N[6]*X,this.g=N[1]*$+N[4]*Y+N[7]*X,this.b=N[2]*$+N[5]*Y+N[8]*X,this}equals(D){return D.r===this.r&&D.g===this.g&&D.b===this.b}fromArray(D,$=0){return this.r=D[$],this.g=D[$+1],this.b=D[$+2],this}toArray(D=[],$=0){return D[$]=this.r,D[$+1]=this.g,D[$+2]=this.b,D}fromBufferAttribute(D,$){return this.r=D.getX($),this.g=D.getY($),this.b=D.getZ($),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var J5=new j7;j7.NAMES=q1;class b4{constructor(D,$=0.00025){this.isFogExp2=!0,this.name="",this.color=new j7(D),this.density=$}clone(){return new b4(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class H2 extends m3{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new c5,this.environmentIntensity=1,this.environmentRotation=new c5,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(D,$){return super.copy(D,$),this.background=D.background!==null?D.background.clone():null,this.environment=D.environment!==null?D.environment.clone():null,this.fog=D.fog!==null?D.fog.clone():null,this.backgroundBlurriness=D.backgroundBlurriness,this.backgroundIntensity=D.backgroundIntensity,this.backgroundRotation.copy(D.backgroundRotation),this.environmentIntensity=D.environmentIntensity,this.environmentRotation.copy(D.environmentRotation),this.overrideMaterial=D.overrideMaterial!==null?D.overrideMaterial.clone():null,this.matrixAutoUpdate=D.matrixAutoUpdate,this}toJSON(D){let $=super.toJSON(D);if(this.fog!==null)$.object.fog=this.fog.toJSON();return $.object.backgroundBlurriness=this.backgroundBlurriness,$.object.backgroundIntensity=this.backgroundIntensity,$.object.backgroundRotation=this.backgroundRotation.toArray(),$.object.environmentIntensity=this.environmentIntensity,$.object.environmentRotation=this.environmentRotation.toArray(),$}}var l5=new a,U0=new a,e$=new a,E0=new a,y2=new a,b2=new a,$N=new a,DY=new a,$Y=new a,YY=new a,XY=new E3,NY=new E3,KY=new E3;class v5{constructor(D=new a,$=new a,Y=new a){this.a=D,this.b=$,this.c=Y}static getNormal(D,$,Y,X){X.subVectors(Y,$),l5.subVectors(D,$),X.cross(l5);let N=X.lengthSq();if(N>0)return X.multiplyScalar(1/Math.sqrt(N));return X.set(0,0,0)}static getBarycoord(D,$,Y,X,N){l5.subVectors(X,$),U0.subVectors(Y,$),e$.subVectors(D,$);let K=l5.dot(l5),M=l5.dot(U0),J=l5.dot(e$),Z=U0.dot(U0),Q=U0.dot(e$),H=K*Z-M*M;if(H===0)return N.set(0,0,0),null;let G=1/H,W=(Z*J-M*Q)*G,E=(K*Q-M*J)*G;return N.set(1-W-E,E,W)}static containsPoint(D,$,Y,X){if(this.getBarycoord(D,$,Y,X,E0)===null)return!1;return E0.x>=0&&E0.y>=0&&E0.x+E0.y<=1}static getInterpolation(D,$,Y,X,N,K,M,J){if(this.getBarycoord(D,$,Y,X,E0)===null){if(J.x=0,J.y=0,"z"in J)J.z=0;if("w"in J)J.w=0;return null}return J.setScalar(0),J.addScaledVector(N,E0.x),J.addScaledVector(K,E0.y),J.addScaledVector(M,E0.z),J}static getInterpolatedAttribute(D,$,Y,X,N,K){return XY.setScalar(0),NY.setScalar(0),KY.setScalar(0),XY.fromBufferAttribute(D,$),NY.fromBufferAttribute(D,Y),KY.fromBufferAttribute(D,X),K.setScalar(0),K.addScaledVector(XY,N.x),K.addScaledVector(NY,N.y),K.addScaledVector(KY,N.z),K}static isFrontFacing(D,$,Y,X){return l5.subVectors(Y,$),U0.subVectors(D,$),l5.cross(U0).dot(X)<0}set(D,$,Y){return this.a.copy(D),this.b.copy($),this.c.copy(Y),this}setFromPointsAndIndices(D,$,Y,X){return this.a.copy(D[$]),this.b.copy(D[Y]),this.c.copy(D[X]),this}setFromAttributeAndIndices(D,$,Y,X){return this.a.fromBufferAttribute(D,$),this.b.fromBufferAttribute(D,Y),this.c.fromBufferAttribute(D,X),this}clone(){return new this.constructor().copy(this)}copy(D){return this.a.copy(D.a),this.b.copy(D.b),this.c.copy(D.c),this}getArea(){return l5.subVectors(this.c,this.b),U0.subVectors(this.a,this.b),l5.cross(U0).length()*0.5}getMidpoint(D){return D.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(D){return v5.getNormal(this.a,this.b,this.c,D)}getPlane(D){return D.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(D,$){return v5.getBarycoord(D,this.a,this.b,this.c,$)}getInterpolation(D,$,Y,X,N){return v5.getInterpolation(D,this.a,this.b,this.c,$,Y,X,N)}containsPoint(D){return v5.containsPoint(D,this.a,this.b,this.c)}isFrontFacing(D){return v5.isFrontFacing(this.a,this.b,this.c,D)}intersectsBox(D){return D.intersectsTriangle(this)}closestPointToPoint(D,$){let Y=this.a,X=this.b,N=this.c,K,M;y2.subVectors(X,Y),b2.subVectors(N,Y),DY.subVectors(D,Y);let J=y2.dot(DY),Z=b2.dot(DY);if(J<=0&&Z<=0)return $.copy(Y);$Y.subVectors(D,X);let Q=y2.dot($Y),H=b2.dot($Y);if(Q>=0&&H<=Q)return $.copy(X);let G=J*H-Q*Z;if(G<=0&&J>=0&&Q<=0&&J-Q>0)return K=J/(J-Q),$.copy(Y).addScaledVector(y2,K);YY.subVectors(D,N);let W=y2.dot(YY),E=b2.dot(YY);if(E>=0&&W<=E)return $.copy(N);let F=W*Z-J*E;if(F<=0&&Z>=0&&E<=0)return M=Z/(Z-E),$.copy(Y).addScaledVector(b2,M);let R=Q*E-W*H;if(R<=0&&H-Q>=0&&W-E>=0)return $N.subVectors(N,X),M=(H-Q)/(H-Q+(W-E)),$.copy(X).addScaledVector($N,M);let C=1/(R+F+G);return K=F*C,M=G*C,$.copy(Y).addScaledVector(y2,K).addScaledVector(b2,M)}equals(D){return D.a.equals(this.a)&&D.b.equals(this.b)&&D.c.equals(this.c)}}class N0{constructor(D=new a(1/0,1/0,1/0),$=new a(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=D,this.max=$}set(D,$){return this.min.copy(D),this.max.copy($),this}setFromArray(D){this.makeEmpty();for(let $=0,Y=D.length;$<Y;$+=3)this.expandByPoint(d5.fromArray(D,$));return this}setFromBufferAttribute(D){this.makeEmpty();for(let $=0,Y=D.count;$<Y;$++)this.expandByPoint(d5.fromBufferAttribute(D,$));return this}setFromPoints(D){this.makeEmpty();for(let $=0,Y=D.length;$<Y;$++)this.expandByPoint(D[$]);return this}setFromCenterAndSize(D,$){let Y=d5.copy($).multiplyScalar(0.5);return this.min.copy(D).sub(Y),this.max.copy(D).add(Y),this}setFromObject(D,$=!1){return this.makeEmpty(),this.expandByObject(D,$)}clone(){return new this.constructor().copy(this)}copy(D){return this.min.copy(D.min),this.max.copy(D.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(D){return this.isEmpty()?D.set(0,0,0):D.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(D){return this.isEmpty()?D.set(0,0,0):D.subVectors(this.max,this.min)}expandByPoint(D){return this.min.min(D),this.max.max(D),this}expandByVector(D){return this.min.sub(D),this.max.add(D),this}expandByScalar(D){return this.min.addScalar(-D),this.max.addScalar(D),this}expandByObject(D,$=!1){D.updateWorldMatrix(!1,!1);let Y=D.geometry;if(Y!==void 0){let N=Y.getAttribute("position");if($===!0&&N!==void 0&&D.isInstancedMesh!==!0&&D.isBatchedMesh!==!0)for(let K=0,M=N.count;K<M;K++){if(D.isMesh===!0)D.getVertexPosition(K,d5);else d5.fromBufferAttribute(N,K);d5.applyMatrix4(D.matrixWorld),this.expandByPoint(d5)}else{if(D.boundingBox!==void 0){if(D.boundingBox===null)D.computeBoundingBox();UD.copy(D.boundingBox)}else{if(Y.boundingBox===null)Y.computeBoundingBox();UD.copy(Y.boundingBox)}UD.applyMatrix4(D.matrixWorld),this.union(UD)}}let X=D.children;for(let N=0,K=X.length;N<K;N++)this.expandByObject(X[N],$);return this}containsPoint(D){return D.x>=this.min.x&&D.x<=this.max.x&&D.y>=this.min.y&&D.y<=this.max.y&&D.z>=this.min.z&&D.z<=this.max.z}containsBox(D){return this.min.x<=D.min.x&&D.max.x<=this.max.x&&this.min.y<=D.min.y&&D.max.y<=this.max.y&&this.min.z<=D.min.z&&D.max.z<=this.max.z}getParameter(D,$){return $.set((D.x-this.min.x)/(this.max.x-this.min.x),(D.y-this.min.y)/(this.max.y-this.min.y),(D.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(D){return D.max.x>=this.min.x&&D.min.x<=this.max.x&&D.max.y>=this.min.y&&D.min.y<=this.max.y&&D.max.z>=this.min.z&&D.min.z<=this.max.z}intersectsSphere(D){return this.clampPoint(D.center,d5),d5.distanceToSquared(D.center)<=D.radius*D.radius}intersectsPlane(D){let $,Y;if(D.normal.x>0)$=D.normal.x*this.min.x,Y=D.normal.x*this.max.x;else $=D.normal.x*this.max.x,Y=D.normal.x*this.min.x;if(D.normal.y>0)$+=D.normal.y*this.min.y,Y+=D.normal.y*this.max.y;else $+=D.normal.y*this.max.y,Y+=D.normal.y*this.min.y;if(D.normal.z>0)$+=D.normal.z*this.min.z,Y+=D.normal.z*this.max.z;else $+=D.normal.z*this.max.z,Y+=D.normal.z*this.min.z;return $<=-D.constant&&Y>=-D.constant}intersectsTriangle(D){if(this.isEmpty())return!1;this.getCenter(O4),ED.subVectors(this.max,O4),h2.subVectors(D.a,O4),x2.subVectors(D.b,O4),g2.subVectors(D.c,O4),h0.subVectors(x2,h2),x0.subVectors(g2,x2),K2.subVectors(h2,g2);let $=[0,-h0.z,h0.y,0,-x0.z,x0.y,0,-K2.z,K2.y,h0.z,0,-h0.x,x0.z,0,-x0.x,K2.z,0,-K2.x,-h0.y,h0.x,0,-x0.y,x0.x,0,-K2.y,K2.x,0];if(!MY($,h2,x2,g2,ED))return!1;if($=[1,0,0,0,1,0,0,0,1],!MY($,h2,x2,g2,ED))return!1;return CD.crossVectors(h0,x0),$=[CD.x,CD.y,CD.z],MY($,h2,x2,g2,ED)}clampPoint(D,$){return $.copy(D).clamp(this.min,this.max)}distanceToPoint(D){return this.clampPoint(D,d5).distanceTo(D)}getBoundingSphere(D){if(this.isEmpty())D.makeEmpty();else this.getCenter(D.center),D.radius=this.getSize(d5).length()*0.5;return D}intersect(D){if(this.min.max(D.min),this.max.min(D.max),this.isEmpty())this.makeEmpty();return this}union(D){return this.min.min(D.min),this.max.max(D.max),this}applyMatrix4(D){if(this.isEmpty())return this;return C0[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(D),C0[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(D),C0[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(D),C0[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(D),C0[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(D),C0[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(D),C0[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(D),C0[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(D),this.setFromPoints(C0),this}translate(D){return this.min.add(D),this.max.add(D),this}equals(D){return D.min.equals(this.min)&&D.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(D){return this.min.fromArray(D.min),this.max.fromArray(D.max),this}}var C0=[new a,new a,new a,new a,new a,new a,new a,new a],d5=new a,UD=new N0,h2=new a,x2=new a,g2=new a,h0=new a,x0=new a,K2=new a,O4=new a,ED=new a,CD=new a,M2=new a;function MY(D,$,Y,X,N){for(let K=0,M=D.length-3;K<=M;K+=3){M2.fromArray(D,K);let J=N.x*Math.abs(M2.x)+N.y*Math.abs(M2.y)+N.z*Math.abs(M2.z),Z=$.dot(M2),Q=Y.dot(M2),H=X.dot(M2);if(Math.max(-Math.max(Z,Q,H),Math.min(Z,Q,H))>J)return!1}return!0}var y3=new a,BD=new g7,QJ=0;class T3 extends V0{constructor(D,$,Y=!1){super();if(Array.isArray(D))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:QJ++}),this.name="",this.array=D,this.itemSize=$,this.count=D!==void 0?D.length/$:0,this.normalized=Y,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=D!==void 0?lD(D):void 0}onUploadCallback(){}set needsUpdate(D){if(D===!0)this.version++}setUsage(D){return this.usage=D,this}addUpdateRange(D,$){this.updateRanges.push({start:D,count:$})}clearUpdateRanges(){this.updateRanges.length=0}copy(D){return this.name=D.name,this.array=new D.array.constructor(D.array),this.itemSize=D.itemSize,this.count=D.count,this.normalized=D.normalized,this.usage=D.usage,this.gpuType=D.gpuType,this._normalizationScale=D._normalizationScale,this}copyAt(D,$,Y){D*=this.itemSize,Y*=$.itemSize;for(let X=0,N=this.itemSize;X<N;X++)this.array[D+X]=$.array[Y+X];return this}copyArray(D){return this.array.set(D),this}applyMatrix3(D){if(this.itemSize===2)for(let $=0,Y=this.count;$<Y;$++)BD.fromBufferAttribute(this,$),BD.applyMatrix3(D),this.setXY($,BD.x,BD.y);else if(this.itemSize===3)for(let $=0,Y=this.count;$<Y;$++)y3.fromBufferAttribute(this,$),y3.applyMatrix3(D),this.setXYZ($,y3.x,y3.y,y3.z);return this}applyMatrix4(D){for(let $=0,Y=this.count;$<Y;$++)y3.fromBufferAttribute(this,$),y3.applyMatrix4(D),this.setXYZ($,y3.x,y3.y,y3.z);return this}applyNormalMatrix(D){for(let $=0,Y=this.count;$<Y;$++)y3.fromBufferAttribute(this,$),y3.applyNormalMatrix(D),this.setXYZ($,y3.x,y3.y,y3.z);return this}transformDirection(D){for(let $=0,Y=this.count;$<Y;$++)y3.fromBufferAttribute(this,$),y3.transformDirection(D),this.setXYZ($,y3.x,y3.y,y3.z);return this}set(D,$=0){return this.array.set(D,$),this}getComponent(D,$){let Y=this.array[D*this.itemSize+$];if(this.normalized)Y=this._denormalize(Y);return Y}setComponent(D,$,Y){if(this.normalized)Y=this._normalize(Y);return this.array[D*this.itemSize+$]=Y,this}getX(D){let $=this.array[D*this.itemSize];if(this.normalized)$=this._denormalize($);return $}setX(D,$){if(this.normalized)$=this._normalize($);return this.array[D*this.itemSize]=$,this}getY(D){let $=this.array[D*this.itemSize+1];if(this.normalized)$=this._denormalize($);return $}setY(D,$){if(this.normalized)$=this._normalize($);return this.array[D*this.itemSize+1]=$,this}getZ(D){let $=this.array[D*this.itemSize+2];if(this.normalized)$=this._denormalize($);return $}setZ(D,$){if(this.normalized)$=this._normalize($);return this.array[D*this.itemSize+2]=$,this}getW(D){let $=this.array[D*this.itemSize+3];if(this.normalized)$=this._denormalize($);return $}setW(D,$){if(this.normalized)$=this._normalize($);return this.array[D*this.itemSize+3]=$,this}setXY(D,$,Y){if(D*=this.itemSize,this.normalized)$=this._normalize($),Y=this._normalize(Y);return this.array[D+0]=$,this.array[D+1]=Y,this}setXYZ(D,$,Y,X){if(D*=this.itemSize,this.normalized)$=this._normalize($),Y=this._normalize(Y),X=this._normalize(X);return this.array[D+0]=$,this.array[D+1]=Y,this.array[D+2]=X,this}setXYZW(D,$,Y,X,N){if(D*=this.itemSize,this.normalized)$=this._normalize($),Y=this._normalize(Y),X=this._normalize(X),N=this._normalize(N);return this.array[D+0]=$,this.array[D+1]=Y,this.array[D+2]=X,this.array[D+3]=N,this}onUpload(D){return this.onUploadCallback=D,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let D={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return D.name=this.name,D.usage=this.usage,D.gpuType=this.gpuType,D}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(D){let $=this._normalizationScale;return $!==void 0?Math.max(D/$,-1):F1(D,this.array)}_normalize(D){let $=this._normalizationScale;return $!==void 0?Math.round(D*$):O1(D,this.array)}}class e2 extends T3{constructor(D,$,Y){super(new Uint16Array(D),$,Y)}}class nD extends T3{constructor(D,$,Y){super(new Uint32Array(D),$,Y)}}class Y3 extends T3{constructor(D,$,Y){super(new Float32Array(D),$,Y)}}var ZJ=new N0,q4=new a,JY=new a;class A0{constructor(D=new a,$=-1){this.isSphere=!0,this.center=D,this.radius=$}set(D,$){return this.center.copy(D),this.radius=$,this}setFromPoints(D,$){let Y=this.center;if($!==void 0)Y.copy($);else ZJ.setFromPoints(D).getCenter(Y);let X=0;for(let N=0,K=D.length;N<K;N++)X=Math.max(X,Y.distanceToSquared(D[N]));return this.radius=Math.sqrt(X),this}copy(D){return this.center.copy(D.center),this.radius=D.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(D){return D.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(D){return D.distanceTo(this.center)-this.radius}intersectsSphere(D){let $=this.radius+D.radius;return D.center.distanceToSquared(this.center)<=$*$}intersectsBox(D){return D.intersectsSphere(this)}intersectsPlane(D){return Math.abs(D.distanceToPoint(this.center))<=this.radius}clampPoint(D,$){let Y=this.center.distanceToSquared(D);if($.copy(D),Y>this.radius*this.radius)$.sub(this.center).normalize(),$.multiplyScalar(this.radius).add(this.center);return $}getBoundingBox(D){if(this.isEmpty())return D.makeEmpty(),D;return D.set(this.center,this.center),D.expandByScalar(this.radius),D}applyMatrix4(D){return this.center.applyMatrix4(D),this.radius=this.radius*D.getMaxScaleOnAxis(),this}translate(D){return this.center.add(D),this}expandByPoint(D){if(this.isEmpty())return this.center.copy(D),this.radius=0,this;q4.subVectors(D,this.center);let $=q4.lengthSq();if($>this.radius*this.radius){let Y=Math.sqrt($),X=(Y-this.radius)*0.5;this.center.addScaledVector(q4,X/Y),this.radius+=X}return this}union(D){if(D.isEmpty())return this;if(this.isEmpty())return this.copy(D),this;if(this.center.equals(D.center)===!0)this.radius=Math.max(this.radius,D.radius);else JY.subVectors(D.center,this.center).setLength(D.radius),this.expandByPoint(q4.copy(D.center).add(JY)),this.expandByPoint(q4.copy(D.center).sub(JY));return this}equals(D){return D.center.equals(this.center)&&D.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(D){return this.radius=D.radius,this.center.fromArray(D.center),this}}var LJ=0,f5=new h7,QY=new m3,u2=new a,k5=new N0,R4=new N0,s3=new a;class G3 extends V0{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:LJ++}),this.uuid=c0(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(D){if(Array.isArray(D))this.index=new((sM(D))?nD:e2)(D,1);else this.index=D;return this}setIndirect(D,$=0){return this.indirect=D,this.indirectOffset=$,this}getIndirect(){return this.indirect}getAttribute(D){return this.attributes[D]}setAttribute(D,$){return this.attributes[D]=$,this}deleteAttribute(D){return delete this.attributes[D],this}hasAttribute(D){return this.attributes[D]!==void 0}addGroup(D,$,Y=0){this.groups.push({start:D,count:$,materialIndex:Y})}clearGroups(){this.groups=[]}setDrawRange(D,$){this.drawRange.start=D,this.drawRange.count=$}applyMatrix4(D){let $=this.attributes.position;if($!==void 0)$.applyMatrix4(D),$.needsUpdate=!0;let Y=this.attributes.normal;if(Y!==void 0){let N=new n7().getNormalMatrix(D);Y.applyNormalMatrix(N),Y.needsUpdate=!0}let X=this.attributes.tangent;if(X!==void 0)X.transformDirection(D),X.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(D){return f5.makeRotationFromQuaternion(D),this.applyMatrix4(f5),this}rotateX(D){return f5.makeRotationX(D),this.applyMatrix4(f5),this}rotateY(D){return f5.makeRotationY(D),this.applyMatrix4(f5),this}rotateZ(D){return f5.makeRotationZ(D),this.applyMatrix4(f5),this}translate(D,$,Y){return f5.makeTranslation(D,$,Y),this.applyMatrix4(f5),this}scale(D,$,Y){return f5.makeScale(D,$,Y),this.applyMatrix4(f5),this}lookAt(D){return QY.lookAt(D),QY.updateMatrix(),this.applyMatrix4(QY.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(u2).negate(),this.translate(u2.x,u2.y,u2.z),this}setFromPoints(D){let $=this.getAttribute("position");if($===void 0){let Y=[];for(let X=0,N=D.length;X<N;X++){let K=D[X];Y.push(K.x,K.y,K.z||0)}this.setAttribute("position",new Y3(Y,3))}else{let Y=Math.min(D.length,$.count);for(let X=0;X<Y;X++){let N=D[X];$.setXYZ(X,N.x,N.y,N.z||0)}if(D.length>$.count)b7("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");$.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new N0;let D=this.attributes.position,$=this.morphAttributes.position;if(D&&D.isGLBufferAttribute){l7("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new a(-1/0,-1/0,-1/0),new a(1/0,1/0,1/0));return}if(D!==void 0){if(this.boundingBox.setFromBufferAttribute(D),$)for(let Y=0,X=$.length;Y<X;Y++){let N=$[Y];if(k5.setFromBufferAttribute(N),this.morphTargetsRelative)s3.addVectors(this.boundingBox.min,k5.min),this.boundingBox.expandByPoint(s3),s3.addVectors(this.boundingBox.max,k5.max),this.boundingBox.expandByPoint(s3);else this.boundingBox.expandByPoint(k5.min),this.boundingBox.expandByPoint(k5.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))l7('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new A0;let D=this.attributes.position,$=this.morphAttributes.position;if(D&&D.isGLBufferAttribute){l7("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new a,1/0);return}if(D){let Y=this.boundingSphere.center;if(k5.setFromBufferAttribute(D),$)for(let N=0,K=$.length;N<K;N++){let M=$[N];if(R4.setFromBufferAttribute(M),this.morphTargetsRelative)s3.addVectors(k5.min,R4.min),k5.expandByPoint(s3),s3.addVectors(k5.max,R4.max),k5.expandByPoint(s3);else k5.expandByPoint(R4.min),k5.expandByPoint(R4.max)}k5.getCenter(Y);let X=0;for(let N=0,K=D.count;N<K;N++)s3.fromBufferAttribute(D,N),X=Math.max(X,Y.distanceToSquared(s3));if($)for(let N=0,K=$.length;N<K;N++){let M=$[N],J=this.morphTargetsRelative;for(let Z=0,Q=M.count;Z<Q;Z++){if(s3.fromBufferAttribute(M,Z),J)u2.fromBufferAttribute(D,Z),s3.add(u2);X=Math.max(X,Y.distanceToSquared(s3))}}if(this.boundingSphere.radius=Math.sqrt(X),isNaN(this.boundingSphere.radius))l7('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let D=this.index,$=this.attributes;if(D===null||$.position===void 0||$.normal===void 0||$.uv===void 0){l7("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Y,normal:X,uv:N}=$,K=this.getAttribute("tangent");if(K===void 0||K.count!==Y.count)K=new T3(new Float32Array(4*Y.count),4),this.setAttribute("tangent",K);let M=[],J=[],Z=new Uint8Array(Y.count);for(let A=0;A<Y.count;A++)M[A]=new a,J[A]=new a;let Q=new a,H=new a,G=new a,W=new g7,E=new g7,F=new g7,R=new a,C=new a;function U(A,T,z){Z[A]=Z[T]=Z[z]=1,Q.fromBufferAttribute(Y,A),H.fromBufferAttribute(Y,T),G.fromBufferAttribute(Y,z),W.fromBufferAttribute(N,A),E.fromBufferAttribute(N,T),F.fromBufferAttribute(N,z),H.sub(Q),G.sub(Q),E.sub(W),F.sub(W);let _=1/(E.x*F.y-F.x*E.y);if(!isFinite(_))return;R.copy(H).multiplyScalar(F.y).addScaledVector(G,-E.y).multiplyScalar(_),C.copy(G).multiplyScalar(E.x).addScaledVector(H,-F.x).multiplyScalar(_),M[A].add(R),M[T].add(R),M[z].add(R),J[A].add(C),J[T].add(C),J[z].add(C)}let B=this.groups;if(B.length===0)B=[{start:0,count:D.count}];for(let A=0,T=B.length;A<T;++A){let z=B[A],_=z.start,j=z.count;for(let f=_,S=_+j;f<S;f+=3)U(D.getX(f+0),D.getX(f+1),D.getX(f+2))}let V=new a,O=new a,k=new a,P=new a;function L(A){k.fromBufferAttribute(X,A),P.copy(k);let T=M[A];V.copy(T),V.sub(k.multiplyScalar(k.dot(T))).normalize(),O.crossVectors(P,T);let _=O.dot(J[A])<0?-1:1;K.setXYZW(A,V.x,V.y,V.z,_)}for(let A=0,T=Y.count;A<T;++A)if(Z[A])L(A);this._transformed=!0}computeVertexNormals(){let D=this.index,$=this.getAttribute("position");if($!==void 0){let Y=this.getAttribute("normal");if(Y===void 0||Y.count!==$.count)Y=new T3(new Float32Array($.count*3),3),this.setAttribute("normal",Y);else for(let G=0,W=Y.count;G<W;G++)Y.setXYZ(G,0,0,0);let X=new a,N=new a,K=new a,M=new a,J=new a,Z=new a,Q=new a,H=new a;if(D)for(let G=0,W=D.count;G<W;G+=3){let E=D.getX(G+0),F=D.getX(G+1),R=D.getX(G+2);X.fromBufferAttribute($,E),N.fromBufferAttribute($,F),K.fromBufferAttribute($,R),Q.subVectors(K,N),H.subVectors(X,N),Q.cross(H),M.fromBufferAttribute(Y,E),J.fromBufferAttribute(Y,F),Z.fromBufferAttribute(Y,R),M.add(Q),J.add(Q),Z.add(Q),Y.setXYZ(E,M.x,M.y,M.z),Y.setXYZ(F,J.x,J.y,J.z),Y.setXYZ(R,Z.x,Z.y,Z.z)}else for(let G=0,W=$.count;G<W;G+=3)X.fromBufferAttribute($,G+0),N.fromBufferAttribute($,G+1),K.fromBufferAttribute($,G+2),Q.subVectors(K,N),H.subVectors(X,N),Q.cross(H),Y.setXYZ(G+0,Q.x,Q.y,Q.z),Y.setXYZ(G+1,Q.x,Q.y,Q.z),Y.setXYZ(G+2,Q.x,Q.y,Q.z);this.normalizeNormals(),Y.needsUpdate=!0}}normalizeNormals(){let D=this.attributes.normal;for(let $=0,Y=D.count;$<Y;$++)s3.fromBufferAttribute(D,$),s3.normalize(),D.setXYZ($,s3.x,s3.y,s3.z)}toNonIndexed(){function D(M,J){let{array:Z,itemSize:Q,normalized:H}=M,G=new Z.constructor(J.length*Q),W=0,E=0;for(let F=0,R=J.length;F<R;F++){if(M.isInterleavedBufferAttribute)W=J[F]*M.data.stride+M.offset;else W=J[F]*Q;for(let C=0;C<Q;C++)G[E++]=Z[W++]}return new T3(G,Q,H)}if(this.index===null)return b7("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let $=new G3,Y=this.index.array,X=this.attributes;for(let M in X){let J=X[M],Z=D(J,Y);$.setAttribute(M,Z)}let N=this.morphAttributes;for(let M in N){let J=[],Z=N[M];for(let Q=0,H=Z.length;Q<H;Q++){let G=Z[Q],W=D(G,Y);J.push(W)}$.morphAttributes[M]=J}$.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;for(let M=0,J=K.length;M<J;M++){let Z=K[M];$.addGroup(Z.start,Z.count,Z.materialIndex)}return $}toJSON(){let D={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(D.uuid=this.uuid,D.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,D.name=this.name,Object.keys(this.userData).length>0)D.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let J=this.parameters;for(let Z in J)if(J[Z]!==void 0)D[Z]=J[Z];return D}D.data={attributes:{}};let $=this.index;if($!==null)D.data.index={type:$.array.constructor.name,array:Array.prototype.slice.call($.array)};let Y=this.attributes;for(let J in Y){let Z=Y[J];D.data.attributes[J]=Z.toJSON(D.data)}let X={},N=!1;for(let J in this.morphAttributes){let Z=this.morphAttributes[J],Q=[];for(let H=0,G=Z.length;H<G;H++){let W=Z[H];Q.push(W.toJSON(D.data))}if(Q.length>0)X[J]=Q,N=!0}if(N)D.data.morphAttributes=X,D.data.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;if(K.length>0)D.data.groups=JSON.parse(JSON.stringify(K));let M=this.boundingSphere;if(M!==null)D.data.boundingSphere=M.toJSON();return D}clone(){return new this.constructor().copy(this)}copy(D){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let $={};this.name=D.name;let Y=D.index;if(Y!==null)this.setIndex(Y.clone());let X=D.attributes;for(let Z in X){let Q=X[Z];this.setAttribute(Z,Q.clone($))}let N=D.morphAttributes;for(let Z in N){let Q=[],H=N[Z];for(let G=0,W=H.length;G<W;G++)Q.push(H[G].clone($));this.morphAttributes[Z]=Q}this.morphTargetsRelative=D.morphTargetsRelative;let K=D.groups;for(let Z=0,Q=K.length;Z<Q;Z++){let H=K[Z];this.addGroup(H.start,H.count,H.materialIndex)}let M=D.boundingBox;if(M!==null)this.boundingBox=M.clone();let J=D.boundingSphere;if(J!==null)this.boundingSphere=J.clone();return this.drawRange.start=D.drawRange.start,this.drawRange.count=D.drawRange.count,this.userData=D.userData,this._transformed=D._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class FX{constructor(D,$){this.isInterleavedBuffer=!0,this.array=D,this.stride=$,this.count=D!==void 0?D.length/$:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=c0()}onUploadCallback(){}set needsUpdate(D){if(D===!0)this.version++}setUsage(D){return this.usage=D,this}addUpdateRange(D,$){this.updateRanges.push({start:D,count:$})}clearUpdateRanges(){this.updateRanges.length=0}copy(D){return this.array=new D.array.constructor(D.array),this.count=D.count,this.stride=D.stride,this.usage=D.usage,this}copyAt(D,$,Y){D*=this.stride,Y*=$.stride;for(let X=0,N=this.stride;X<N;X++)this.array[D+X]=$.array[Y+X];return this}set(D,$=0){return this.array.set(D,$),this}clone(D){if(D.arrayBuffers===void 0)D.arrayBuffers={};let $=YN(this.array);if(D.arrayBuffers[$]===void 0)D.arrayBuffers[$]=this.array.slice(0).buffer;let Y=new this.array.constructor(D.arrayBuffers[$]),X=new this.constructor(Y,this.stride);return X.setUsage(this.usage),X}onUpload(D){return this.onUploadCallback=D,this}toJSON(D){if(D.arrayBuffers===void 0)D.arrayBuffers={};let $=YN(this.array);if(D.arrayBuffers[$]===void 0)D.arrayBuffers[$]=Array.from(new Uint32Array(this.array.slice(0).buffer));let Y={uuid:this.uuid,buffer:$,type:this.array.constructor.name,stride:this.stride};return Y.usage=this.usage,Y}}function YN(D){if(D.buffer._uuid===void 0)D.buffer._uuid=c0();if(D.byteOffset===0&&D.byteLength===D.buffer.byteLength)return D.buffer._uuid;return D.buffer._uuid+":"+D.byteOffset+":"+D.byteLength}var U5=new a;class n0{constructor(D,$,Y,X=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=D,this.itemSize=$,this.offset=Y,this.normalized=X,this._normalizationScale=D!==void 0?lD(D.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(D){this.data.needsUpdate=D}applyMatrix4(D){for(let $=0,Y=this.data.count;$<Y;$++)U5.fromBufferAttribute(this,$),U5.applyMatrix4(D),this.setXYZ($,U5.x,U5.y,U5.z);return this}applyNormalMatrix(D){for(let $=0,Y=this.count;$<Y;$++)U5.fromBufferAttribute(this,$),U5.applyNormalMatrix(D),this.setXYZ($,U5.x,U5.y,U5.z);return this}transformDirection(D){for(let $=0,Y=this.count;$<Y;$++)U5.fromBufferAttribute(this,$),U5.transformDirection(D),this.setXYZ($,U5.x,U5.y,U5.z);return this}getComponent(D,$){let Y=this.array[D*this.data.stride+this.offset+$];if(this.normalized)Y=this._denormalize(Y);return Y}setComponent(D,$,Y){if(this.normalized)Y=this._normalize(Y);return this.data.array[D*this.data.stride+this.offset+$]=Y,this}setX(D,$){if(this.normalized)$=this._normalize($);return this.data.array[D*this.data.stride+this.offset]=$,this}setY(D,$){if(this.normalized)$=this._normalize($);return this.data.array[D*this.data.stride+this.offset+1]=$,this}setZ(D,$){if(this.normalized)$=this._normalize($);return this.data.array[D*this.data.stride+this.offset+2]=$,this}setW(D,$){if(this.normalized)$=this._normalize($);return this.data.array[D*this.data.stride+this.offset+3]=$,this}getX(D){let $=this.data.array[D*this.data.stride+this.offset];if(this.normalized)$=this._denormalize($);return $}getY(D){let $=this.data.array[D*this.data.stride+this.offset+1];if(this.normalized)$=this._denormalize($);return $}getZ(D){let $=this.data.array[D*this.data.stride+this.offset+2];if(this.normalized)$=this._denormalize($);return $}getW(D){let $=this.data.array[D*this.data.stride+this.offset+3];if(this.normalized)$=this._denormalize($);return $}setXY(D,$,Y){if(D=D*this.data.stride+this.offset,this.normalized)$=this._normalize($),Y=this._normalize(Y);return this.data.array[D+0]=$,this.data.array[D+1]=Y,this}setXYZ(D,$,Y,X){if(D=D*this.data.stride+this.offset,this.normalized)$=this._normalize($),Y=this._normalize(Y),X=this._normalize(X);return this.data.array[D+0]=$,this.data.array[D+1]=Y,this.data.array[D+2]=X,this}setXYZW(D,$,Y,X,N){if(D=D*this.data.stride+this.offset,this.normalized)$=this._normalize($),Y=this._normalize(Y),X=this._normalize(X),N=this._normalize(N);return this.data.array[D+0]=$,this.data.array[D+1]=Y,this.data.array[D+2]=X,this.data.array[D+3]=N,this}clone(D){if(D===void 0){z4("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let $=[];for(let Y=0;Y<this.count;Y++){let X=Y*this.data.stride+this.offset;for(let N=0;N<this.itemSize;N++)$.push(this.data.array[X+N])}return new T3(new this.array.constructor($),this.itemSize,this.normalized)}else{if(D.interleavedBuffers===void 0)D.interleavedBuffers={};if(D.interleavedBuffers[this.data.uuid]===void 0)D.interleavedBuffers[this.data.uuid]=this.data.clone(D);return new n0(D.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(D){if(D===void 0){z4("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let $=[];for(let Y=0;Y<this.count;Y++){let X=Y*this.data.stride+this.offset;for(let N=0;N<this.itemSize;N++)$.push(this.data.array[X+N])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:$,normalized:this.normalized}}else{if(D.interleavedBuffers===void 0)D.interleavedBuffers={};if(D.interleavedBuffers[this.data.uuid]===void 0)D.interleavedBuffers[this.data.uuid]=this.data.toJSON(D);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(D){let $=this._normalizationScale;return $!==void 0?Math.max(D/$,-1):F1(D,this.data.array)}_normalize(D){let $=this._normalizationScale;return $!==void 0?Math.round(D*$):O1(D,this.data.array)}}var ZY=new a,WJ=new a,GJ=new n7;class Y0{constructor(D=new a(1,0,0),$=0){this.isPlane=!0,this.normal=D,this.constant=$}set(D,$){return this.normal.copy(D),this.constant=$,this}setComponents(D,$,Y,X){return this.normal.set(D,$,Y),this.constant=X,this}setFromNormalAndCoplanarPoint(D,$){return this.normal.copy(D),this.constant=-$.dot(this.normal),this}setFromCoplanarPoints(D,$,Y){let X=ZY.subVectors(Y,$).cross(WJ.subVectors(D,$)).normalize();return this.setFromNormalAndCoplanarPoint(X,D),this}copy(D){return this.normal.copy(D.normal),this.constant=D.constant,this}normalize(){let D=1/this.normal.length();return this.normal.multiplyScalar(D),this.constant*=D,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(D){return this.normal.dot(D)+this.constant}distanceToSphere(D){return this.distanceToPoint(D.center)-D.radius}projectPoint(D,$){return $.copy(D).addScaledVector(this.normal,-this.distanceToPoint(D))}intersectLine(D,$,Y=!0){let X=D.delta(ZY),N=this.normal.dot(X);if(N===0){if(this.distanceToPoint(D.start)===0)return $.copy(D.start);return null}let K=-(D.start.dot(this.normal)+this.constant)/N;if(Y===!0&&(K<0||K>1))return null;return $.copy(D.start).addScaledVector(X,K)}intersectsLine(D){let $=this.distanceToPoint(D.start),Y=this.distanceToPoint(D.end);return $<0&&Y>0||Y<0&&$>0}intersectsBox(D){return D.intersectsPlane(this)}intersectsSphere(D){return D.intersectsPlane(this)}coplanarPoint(D){return D.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(D,$){let Y=$||GJ.getNormalMatrix(D),X=this.coplanarPoint(ZY).applyMatrix4(D),N=this.normal.applyMatrix3(Y).normalize();return this.constant=-X.dot(N),this}translate(D){return this.constant-=D.dot(this.normal),this}equals(D){return D.normal.equals(this.normal)&&D.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(D){return this.normal.fromArray(D.normal),this.constant=D.constant,this}}var HJ=0;class U2 extends V0{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:HJ++}),this.uuid=c0(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new j7(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(D){if(this._alphaTest>0!==D>0)this.version++;this._alphaTest=D}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(D){if(D===void 0)return;for(let $ in D){let Y=D[$];if(Y===void 0){b7(`Material: parameter '${$}' has value of undefined.`);continue}let X=this[$];if(X===void 0){b7(`Material: '${$}' is not a property of THREE.${this.type}.`);continue}if(X&&X.isColor)X.set(Y);else if(X&&X.isVector2&&(Y&&Y.isVector2)||X&&X.isEuler&&(Y&&Y.isEuler)||X&&X.isVector3&&(Y&&Y.isVector3))X.copy(Y);else this[$]=Y}}toJSON(D){let $=D===void 0||typeof D==="string";if($)D={textures:{},images:{}};let Y={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(Y.uuid=this.uuid,Y.type=this.type,Y.blending=this.blending,Y.side=this.side,Y.shadowSide=this.shadowSide,Y.vertexColors=this.vertexColors,Y.opacity=this.opacity,Y.transparent=this.transparent,Y.blendSrc=this.blendSrc,Y.blendDst=this.blendDst,Y.blendEquation=this.blendEquation,Y.blendSrcAlpha=this.blendSrcAlpha,Y.blendDstAlpha=this.blendDstAlpha,Y.blendEquationAlpha=this.blendEquationAlpha,Y.blendColor=this.blendColor.getHex(),Y.blendAlpha=this.blendAlpha,Y.depthFunc=this.depthFunc,Y.depthTest=this.depthTest,Y.depthWrite=this.depthWrite,Y.colorWrite=this.colorWrite,Y.clipIntersection=this.clipIntersection,Y.clipShadows=this.clipShadows,Y.stencilWriteMask=this.stencilWriteMask,Y.stencilFunc=this.stencilFunc,Y.stencilRef=this.stencilRef,Y.stencilFuncMask=this.stencilFuncMask,Y.stencilFail=this.stencilFail,Y.stencilZFail=this.stencilZFail,Y.stencilZPass=this.stencilZPass,Y.stencilWrite=this.stencilWrite,Y.polygonOffset=this.polygonOffset,Y.polygonOffsetFactor=this.polygonOffsetFactor,Y.polygonOffsetUnits=this.polygonOffsetUnits,Y.dithering=this.dithering,Y.alphaTest=this.alphaTest,Y.alphaHash=this.alphaHash,Y.alphaToCoverage=this.alphaToCoverage,Y.premultipliedAlpha=this.premultipliedAlpha,Y.forceSinglePass=this.forceSinglePass,Y.allowOverride=this.allowOverride,Y.visible=this.visible,Y.toneMapped=this.toneMapped,Y.name=this.name,this.color&&this.color.isColor)Y.color=this.color.getHex();if(this.roughness!==void 0)Y.roughness=this.roughness;if(this.metalness!==void 0)Y.metalness=this.metalness;if(this.sheen!==void 0)Y.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Y.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Y.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Y.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)Y.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Y.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Y.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Y.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Y.shininess=this.shininess;if(this.clearcoat!==void 0)Y.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Y.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)Y.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)Y.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(D).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Y.clearcoatMap=this.clearcoatMap.toJSON(D).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Y.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(D).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Y.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(D).uuid,Y.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)Y.sheenColorMap=this.sheenColorMap.toJSON(D).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)Y.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(D).uuid;if(this.dispersion!==void 0)Y.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)Y.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)Y.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Y.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)Y.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)Y.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Y.iridescenceMap=this.iridescenceMap.toJSON(D).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Y.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(D).uuid;if(this.anisotropy!==void 0)Y.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Y.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Y.anisotropyMap=this.anisotropyMap.toJSON(D).uuid;if(this.map&&this.map.isTexture)Y.map=this.map.toJSON(D).uuid;if(this.matcap&&this.matcap.isTexture)Y.matcap=this.matcap.toJSON(D).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Y.alphaMap=this.alphaMap.toJSON(D).uuid;if(this.lightMap&&this.lightMap.isTexture)Y.lightMap=this.lightMap.toJSON(D).uuid,Y.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Y.aoMap=this.aoMap.toJSON(D).uuid,Y.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Y.bumpMap=this.bumpMap.toJSON(D).uuid,Y.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Y.normalMap=this.normalMap.toJSON(D).uuid,Y.normalMapType=this.normalMapType,Y.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Y.displacementMap=this.displacementMap.toJSON(D).uuid,Y.displacementScale=this.displacementScale,Y.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Y.roughnessMap=this.roughnessMap.toJSON(D).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Y.metalnessMap=this.metalnessMap.toJSON(D).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Y.emissiveMap=this.emissiveMap.toJSON(D).uuid;if(this.specularMap&&this.specularMap.isTexture)Y.specularMap=this.specularMap.toJSON(D).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Y.specularIntensityMap=this.specularIntensityMap.toJSON(D).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Y.specularColorMap=this.specularColorMap.toJSON(D).uuid;if(this.envMap&&this.envMap.isTexture){if(Y.envMap=this.envMap.toJSON(D).uuid,this.combine!==void 0)Y.combine=this.combine}if(this.envMapRotation!==void 0)Y.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Y.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Y.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Y.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Y.gradientMap=this.gradientMap.toJSON(D).uuid;if(this.transmission!==void 0)Y.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Y.transmissionMap=this.transmissionMap.toJSON(D).uuid;if(this.thickness!==void 0)Y.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Y.thicknessMap=this.thicknessMap.toJSON(D).uuid;if(this.attenuationDistance!==void 0)Y.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Y.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Y.size=this.size;if(this.sizeAttenuation!==void 0)Y.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)Y.clippingPlanes=this.clippingPlanes.map((N)=>N.toJSON());if(this.rotation!==void 0)Y.rotation=this.rotation;if(this.depthPacking!==void 0)Y.depthPacking=this.depthPacking;if(this.linewidth!==void 0)Y.linewidth=this.linewidth;if(this.linecap!==void 0)Y.linecap=this.linecap;if(this.linejoin!==void 0)Y.linejoin=this.linejoin;if(this.dashSize!==void 0)Y.dashSize=this.dashSize;if(this.gapSize!==void 0)Y.gapSize=this.gapSize;if(this.scale!==void 0)Y.scale=this.scale;if(this.wireframe!==void 0)Y.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)Y.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)Y.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)Y.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)Y.flatShading=this.flatShading;if(this.fog!==void 0)Y.fog=this.fog;if(Object.keys(this.userData).length>0)Y.userData=this.userData;function X(N){let K=[];for(let M in N){let J=N[M];delete J.metadata,K.push(J)}return K}if($){let N=X(D.textures),K=X(D.images);if(N.length>0)Y.textures=N;if(K.length>0)Y.images=K}return Y}fromJSON(D,$){if(D.uuid!==void 0)this.uuid=D.uuid;if(D.name!==void 0)this.name=D.name;if(D.color!==void 0&&this.color!==void 0)this.color.setHex(D.color);if(D.roughness!==void 0)this.roughness=D.roughness;if(D.metalness!==void 0)this.metalness=D.metalness;if(D.sheen!==void 0)this.sheen=D.sheen;if(D.sheenColor!==void 0)this.sheenColor=new j7().setHex(D.sheenColor);if(D.sheenRoughness!==void 0)this.sheenRoughness=D.sheenRoughness;if(D.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(D.emissive);if(D.specular!==void 0&&this.specular!==void 0)this.specular.setHex(D.specular);if(D.specularIntensity!==void 0)this.specularIntensity=D.specularIntensity;if(D.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(D.specularColor);if(D.shininess!==void 0)this.shininess=D.shininess;if(D.clearcoat!==void 0)this.clearcoat=D.clearcoat;if(D.clearcoatRoughness!==void 0)this.clearcoatRoughness=D.clearcoatRoughness;if(D.diffuseRoughness!==void 0)this.diffuseRoughness=D.diffuseRoughness;if(D.dispersion!==void 0)this.dispersion=D.dispersion;if(D.retroreflectivity!==void 0)this.retroreflectivity=D.retroreflectivity;if(D.iridescence!==void 0)this.iridescence=D.iridescence;if(D.iridescenceIOR!==void 0)this.iridescenceIOR=D.iridescenceIOR;if(D.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=D.iridescenceThicknessMinimum;if(D.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=D.iridescenceThicknessMaximum;if(D.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=D.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=D.iridescenceThicknessRange[1];if(D.transmission!==void 0)this.transmission=D.transmission;if(D.thickness!==void 0)this.thickness=D.thickness;if(D.attenuationDistance!==void 0)this.attenuationDistance=D.attenuationDistance;if(D.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(D.attenuationColor);if(D.anisotropy!==void 0)this.anisotropy=D.anisotropy;if(D.anisotropyRotation!==void 0)this.anisotropyRotation=D.anisotropyRotation;if(D.fog!==void 0)this.fog=D.fog;if(D.flatShading!==void 0)this.flatShading=D.flatShading;if(D.blending!==void 0)this.blending=D.blending;if(D.combine!==void 0)this.combine=D.combine;if(D.side!==void 0)this.side=D.side;if(D.shadowSide!==void 0)this.shadowSide=D.shadowSide;if(D.opacity!==void 0)this.opacity=D.opacity;if(D.transparent!==void 0)this.transparent=D.transparent;if(D.alphaTest!==void 0)this.alphaTest=D.alphaTest;if(D.alphaHash!==void 0)this.alphaHash=D.alphaHash;if(D.depthFunc!==void 0)this.depthFunc=D.depthFunc;if(D.depthTest!==void 0)this.depthTest=D.depthTest;if(D.depthWrite!==void 0)this.depthWrite=D.depthWrite;if(D.colorWrite!==void 0)this.colorWrite=D.colorWrite;if(D.clippingPlanes!==void 0)this.clippingPlanes=D.clippingPlanes.map((Y)=>new Y0().fromJSON(Y));if(D.clipIntersection!==void 0)this.clipIntersection=D.clipIntersection;if(D.clipShadows!==void 0)this.clipShadows=D.clipShadows;if(D.depthPacking!==void 0)this.depthPacking=D.depthPacking;if(D.blendSrc!==void 0)this.blendSrc=D.blendSrc;if(D.blendDst!==void 0)this.blendDst=D.blendDst;if(D.blendEquation!==void 0)this.blendEquation=D.blendEquation;if(D.blendSrcAlpha!==void 0)this.blendSrcAlpha=D.blendSrcAlpha;if(D.blendDstAlpha!==void 0)this.blendDstAlpha=D.blendDstAlpha;if(D.blendEquationAlpha!==void 0)this.blendEquationAlpha=D.blendEquationAlpha;if(D.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(D.blendColor);if(D.blendAlpha!==void 0)this.blendAlpha=D.blendAlpha;if(D.stencilWriteMask!==void 0)this.stencilWriteMask=D.stencilWriteMask;if(D.stencilFunc!==void 0)this.stencilFunc=D.stencilFunc;if(D.stencilRef!==void 0)this.stencilRef=D.stencilRef;if(D.stencilFuncMask!==void 0)this.stencilFuncMask=D.stencilFuncMask;if(D.stencilFail!==void 0)this.stencilFail=D.stencilFail;if(D.stencilZFail!==void 0)this.stencilZFail=D.stencilZFail;if(D.stencilZPass!==void 0)this.stencilZPass=D.stencilZPass;if(D.stencilWrite!==void 0)this.stencilWrite=D.stencilWrite;if(D.wireframe!==void 0)this.wireframe=D.wireframe;if(D.wireframeLinewidth!==void 0)this.wireframeLinewidth=D.wireframeLinewidth;if(D.wireframeLinecap!==void 0)this.wireframeLinecap=D.wireframeLinecap;if(D.wireframeLinejoin!==void 0)this.wireframeLinejoin=D.wireframeLinejoin;if(D.rotation!==void 0)this.rotation=D.rotation;if(D.linewidth!==void 0)this.linewidth=D.linewidth;if(D.linecap!==void 0)this.linecap=D.linecap;if(D.linejoin!==void 0)this.linejoin=D.linejoin;if(D.dashSize!==void 0)this.dashSize=D.dashSize;if(D.gapSize!==void 0)this.gapSize=D.gapSize;if(D.scale!==void 0)this.scale=D.scale;if(D.polygonOffset!==void 0)this.polygonOffset=D.polygonOffset;if(D.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=D.polygonOffsetFactor;if(D.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=D.polygonOffsetUnits;if(D.dithering!==void 0)this.dithering=D.dithering;if(D.alphaToCoverage!==void 0)this.alphaToCoverage=D.alphaToCoverage;if(D.premultipliedAlpha!==void 0)this.premultipliedAlpha=D.premultipliedAlpha;if(D.forceSinglePass!==void 0)this.forceSinglePass=D.forceSinglePass;if(D.allowOverride!==void 0)this.allowOverride=D.allowOverride;if(D.visible!==void 0)this.visible=D.visible;if(D.toneMapped!==void 0)this.toneMapped=D.toneMapped;if(D.userData!==void 0)this.userData=D.userData;if(D.vertexColors!==void 0)if(typeof D.vertexColors==="number")this.vertexColors=D.vertexColors>0;else this.vertexColors=D.vertexColors;if(D.size!==void 0)this.size=D.size;if(D.sizeAttenuation!==void 0)this.sizeAttenuation=D.sizeAttenuation;if(D.map!==void 0)this.map=$[D.map]||null;if(D.matcap!==void 0)this.matcap=$[D.matcap]||null;if(D.alphaMap!==void 0)this.alphaMap=$[D.alphaMap]||null;if(D.bumpMap!==void 0)this.bumpMap=$[D.bumpMap]||null;if(D.bumpScale!==void 0)this.bumpScale=D.bumpScale;if(D.normalMap!==void 0)this.normalMap=$[D.normalMap]||null;if(D.normalMapType!==void 0)this.normalMapType=D.normalMapType;if(D.normalScale!==void 0){let Y=D.normalScale;if(Array.isArray(Y)===!1)Y=[Y,Y];this.normalScale=new g7().fromArray(Y)}if(D.displacementMap!==void 0)this.displacementMap=$[D.displacementMap]||null;if(D.displacementScale!==void 0)this.displacementScale=D.displacementScale;if(D.displacementBias!==void 0)this.displacementBias=D.displacementBias;if(D.roughnessMap!==void 0)this.roughnessMap=$[D.roughnessMap]||null;if(D.metalnessMap!==void 0)this.metalnessMap=$[D.metalnessMap]||null;if(D.emissiveMap!==void 0)this.emissiveMap=$[D.emissiveMap]||null;if(D.emissiveIntensity!==void 0)this.emissiveIntensity=D.emissiveIntensity;if(D.specularMap!==void 0)this.specularMap=$[D.specularMap]||null;if(D.specularIntensityMap!==void 0)this.specularIntensityMap=$[D.specularIntensityMap]||null;if(D.specularColorMap!==void 0)this.specularColorMap=$[D.specularColorMap]||null;if(D.envMap!==void 0)this.envMap=$[D.envMap]||null;if(D.envMapRotation!==void 0)this.envMapRotation.fromArray(D.envMapRotation);if(D.envMapIntensity!==void 0)this.envMapIntensity=D.envMapIntensity;if(D.reflectivity!==void 0)this.reflectivity=D.reflectivity;if(D.refractionRatio!==void 0)this.refractionRatio=D.refractionRatio;if(D.lightMap!==void 0)this.lightMap=$[D.lightMap]||null;if(D.lightMapIntensity!==void 0)this.lightMapIntensity=D.lightMapIntensity;if(D.aoMap!==void 0)this.aoMap=$[D.aoMap]||null;if(D.aoMapIntensity!==void 0)this.aoMapIntensity=D.aoMapIntensity;if(D.gradientMap!==void 0)this.gradientMap=$[D.gradientMap]||null;if(D.clearcoatMap!==void 0)this.clearcoatMap=$[D.clearcoatMap]||null;if(D.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=$[D.clearcoatRoughnessMap]||null;if(D.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=$[D.clearcoatNormalMap]||null;if(D.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new g7().fromArray(D.clearcoatNormalScale);if(D.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=$[D.diffuseRoughnessMap]||null;if(D.iridescenceMap!==void 0)this.iridescenceMap=$[D.iridescenceMap]||null;if(D.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=$[D.iridescenceThicknessMap]||null;if(D.transmissionMap!==void 0)this.transmissionMap=$[D.transmissionMap]||null;if(D.thicknessMap!==void 0)this.thicknessMap=$[D.thicknessMap]||null;if(D.anisotropyMap!==void 0)this.anisotropyMap=$[D.anisotropyMap]||null;if(D.sheenColorMap!==void 0)this.sheenColorMap=$[D.sheenColorMap]||null;if(D.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=$[D.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(D){this.name=D.name,this.blending=D.blending,this.side=D.side,this.vertexColors=D.vertexColors,this.opacity=D.opacity,this.transparent=D.transparent,this.blendSrc=D.blendSrc,this.blendDst=D.blendDst,this.blendEquation=D.blendEquation,this.blendSrcAlpha=D.blendSrcAlpha,this.blendDstAlpha=D.blendDstAlpha,this.blendEquationAlpha=D.blendEquationAlpha,this.blendColor.copy(D.blendColor),this.blendAlpha=D.blendAlpha,this.depthFunc=D.depthFunc,this.depthTest=D.depthTest,this.depthWrite=D.depthWrite,this.stencilWriteMask=D.stencilWriteMask,this.stencilFunc=D.stencilFunc,this.stencilRef=D.stencilRef,this.stencilFuncMask=D.stencilFuncMask,this.stencilFail=D.stencilFail,this.stencilZFail=D.stencilZFail,this.stencilZPass=D.stencilZPass,this.stencilWrite=D.stencilWrite;let $=D.clippingPlanes,Y=null;if($!==null){let X=$.length;Y=Array(X);for(let N=0;N!==X;++N)Y[N]=$[N].clone()}return this.clippingPlanes=Y,this.clipIntersection=D.clipIntersection,this.clipShadows=D.clipShadows,this.shadowSide=D.shadowSide,this.colorWrite=D.colorWrite,this.precision=D.precision,this.polygonOffset=D.polygonOffset,this.polygonOffsetFactor=D.polygonOffsetFactor,this.polygonOffsetUnits=D.polygonOffsetUnits,this.dithering=D.dithering,this.alphaTest=D.alphaTest,this.alphaHash=D.alphaHash,this.alphaToCoverage=D.alphaToCoverage,this.premultipliedAlpha=D.premultipliedAlpha,this.forceSinglePass=D.forceSinglePass,this.allowOverride=D.allowOverride,this.visible=D.visible,this.toneMapped=D.toneMapped,this.userData=JSON.parse(JSON.stringify(D.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(D){if(D===!0)this.version++}}var B0=new a,LY=new a,FD=new a,OD=new a;class iD{constructor(D=new a,$=new a(0,0,-1)){this.origin=D,this.direction=$}set(D,$){return this.origin.copy(D),this.direction.copy($),this}copy(D){return this.origin.copy(D.origin),this.direction.copy(D.direction),this}at(D,$){return $.copy(this.origin).addScaledVector(this.direction,D)}lookAt(D){return this.direction.copy(D).sub(this.origin).normalize(),this}recast(D){return this.origin.copy(this.at(D,B0)),this}closestPointToPoint(D,$){$.subVectors(D,this.origin);let Y=$.dot(this.direction);if(Y<0)return $.copy(this.origin);return $.copy(this.origin).addScaledVector(this.direction,Y)}distanceToPoint(D){return Math.sqrt(this.distanceSqToPoint(D))}distanceSqToPoint(D){let $=B0.subVectors(D,this.origin).dot(this.direction);if($<0)return this.origin.distanceToSquared(D);return B0.copy(this.origin).addScaledVector(this.direction,$),B0.distanceToSquared(D)}distanceSqToSegment(D,$,Y,X){LY.copy(D).add($).multiplyScalar(0.5),FD.copy($).sub(D).normalize(),OD.copy(this.origin).sub(LY);let N=D.distanceTo($)*0.5,K=-this.direction.dot(FD),M=OD.dot(this.direction),J=-OD.dot(FD),Z=OD.lengthSq(),Q=Math.abs(1-K*K),H,G,W,E;if(Q>0)if(H=K*J-M,G=K*M-J,E=N*Q,H>=0)if(G>=-E)if(G<=E){let F=1/Q;H*=F,G*=F,W=H*(H+K*G+2*M)+G*(K*H+G+2*J)+Z}else G=N,H=Math.max(0,-(K*G+M)),W=-H*H+G*(G+2*J)+Z;else G=-N,H=Math.max(0,-(K*G+M)),W=-H*H+G*(G+2*J)+Z;else if(G<=-E)H=Math.max(0,-(-K*N+M)),G=H>0?-N:Math.min(Math.max(-N,-J),N),W=-H*H+G*(G+2*J)+Z;else if(G<=E)H=0,G=Math.min(Math.max(-N,-J),N),W=G*(G+2*J)+Z;else H=Math.max(0,-(K*N+M)),G=H>0?N:Math.min(Math.max(-N,-J),N),W=-H*H+G*(G+2*J)+Z;else G=K>0?-N:N,H=Math.max(0,-(K*G+M)),W=-H*H+G*(G+2*J)+Z;if(Y)Y.copy(this.origin).addScaledVector(this.direction,H);if(X)X.copy(LY).addScaledVector(FD,G);return W}intersectSphere(D,$){if(D.radius<0)return null;B0.subVectors(D.center,this.origin);let Y=B0.dot(this.direction),X=B0.dot(B0)-Y*Y,N=D.radius*D.radius;if(X>N)return null;let K=Math.sqrt(N-X),M=Y-K,J=Y+K;if(J<0)return null;if(M<0)return this.at(J,$);return this.at(M,$)}intersectsSphere(D){if(D.radius<0)return!1;return this.distanceSqToPoint(D.center)<=D.radius*D.radius}distanceToPlane(D){let $=D.normal.dot(this.direction);if($===0){if(D.distanceToPoint(this.origin)===0)return 0;return null}let Y=-(this.origin.dot(D.normal)+D.constant)/$;return Y>=0?Y:null}intersectPlane(D,$){let Y=this.distanceToPlane(D);if(Y===null)return null;return this.at(Y,$)}intersectsPlane(D){let $=D.distanceToPoint(this.origin);if($===0)return!0;if(D.normal.dot(this.direction)*$<0)return!0;return!1}intersectBox(D,$){let Y,X,N,K,M,J,Z=1/this.direction.x,Q=1/this.direction.y,H=1/this.direction.z,G=this.origin;if(Z>=0)Y=(D.min.x-G.x)*Z,X=(D.max.x-G.x)*Z;else Y=(D.max.x-G.x)*Z,X=(D.min.x-G.x)*Z;if(Q>=0)N=(D.min.y-G.y)*Q,K=(D.max.y-G.y)*Q;else N=(D.max.y-G.y)*Q,K=(D.min.y-G.y)*Q;if(Y>K||N>X)return null;if(N>Y||isNaN(Y))Y=N;if(K<X||isNaN(X))X=K;if(H>=0)M=(D.min.z-G.z)*H,J=(D.max.z-G.z)*H;else M=(D.max.z-G.z)*H,J=(D.min.z-G.z)*H;if(Y>J||M>X)return null;if(M>Y||Y!==Y)Y=M;if(J<X||X!==X)X=J;if(X<0)return null;return this.at(Y>=0?Y:X,$)}intersectsBox(D){return this.intersectBox(D,B0)!==null}intersectTriangle(D,$,Y,X,N){let K=this.origin,M=this.direction,J=M.x,Z=M.y,Q=M.z,H=D.x-K.x,G=D.y-K.y,W=D.z-K.z,E=$.x-K.x,F=$.y-K.y,R=$.z-K.z,C=Y.x-K.x,U=Y.y-K.y,B=Y.z-K.z,V=Math.abs(J),O=Math.abs(Z),k=Math.abs(Q),P,L,A,T,z,_,j,f,S,h,v,u;if(V>=O&&V>=k)if(A=J,_=H,S=E,u=C,J>=0)P=Z,L=Q,T=G,z=W,j=F,f=R,h=U,v=B;else P=Q,L=Z,T=W,z=G,j=R,f=F,h=B,v=U;else if(O>=k)if(A=Z,_=G,S=F,u=U,Z>=0)P=Q,L=J,T=W,z=H,j=R,f=E,h=B,v=C;else P=J,L=Q,T=H,z=W,j=E,f=R,h=C,v=B;else if(A=Q,_=W,S=R,u=B,Q>=0)P=J,L=Z,T=H,z=G,j=E,f=F,h=C,v=U;else P=Z,L=J,T=G,z=H,j=F,f=E,h=U,v=C;if(A===0)return null;let $6=P/A,d=L/A,r=1/A,q=T-$6*_,x=z-d*_,g=j-$6*S,y=f-d*S,o=h-$6*u,A6=v-d*u,E6=o*y-A6*g,X6=q*A6-x*o,N6=g*x-y*q;if(X){if(E6<0||X6<0||N6<0)return null}else if((E6<0||X6<0||N6<0)&&(E6>0||X6>0||N6>0))return null;let e=E6+X6+N6;if(e===0)return null;let p=r*(E6*_+X6*S+N6*u);if(e>0?p<0:p>0)return null;return this.at(p/e,N)}applyMatrix4(D){return this.origin.applyMatrix4(D),this.direction.transformDirection(D),this}equals(D){return D.origin.equals(this.origin)&&D.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class h4 extends U2{constructor(D){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new j7(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new c5,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(D)}copy(D){return super.copy(D),this.color.copy(D.color),this.map=D.map,this.lightMap=D.lightMap,this.lightMapIntensity=D.lightMapIntensity,this.aoMap=D.aoMap,this.aoMapIntensity=D.aoMapIntensity,this.specularMap=D.specularMap,this.alphaMap=D.alphaMap,this.envMap=D.envMap,this.envMapRotation.copy(D.envMapRotation),this.combine=D.combine,this.reflectivity=D.reflectivity,this.refractionRatio=D.refractionRatio,this.wireframe=D.wireframe,this.wireframeLinewidth=D.wireframeLinewidth,this.wireframeLinecap=D.wireframeLinecap,this.wireframeLinejoin=D.wireframeLinejoin,this.fog=D.fog,this}}var XN=new h7,J2=new iD,qD=new A0,NN=new a,RD=new a,PD=new a,_D=new a,WY=new a,VD=new a,KN=new a,AD=new a;class Z3 extends m3{constructor(D=new G3,$=new h4){super();this.isMesh=!0,this.type="Mesh",this.geometry=D,this.material=$,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(D,$){if(super.copy(D,$),D.morphTargetInfluences!==void 0)this.morphTargetInfluences=D.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(D.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},D.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(D.material)?D.material.slice():D.material,this.geometry=D.geometry,this}updateMorphTargets(){let $=this.geometry.morphAttributes,Y=Object.keys($);if(Y.length>0){let X=$[Y[0]];if(X!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let N=0,K=X.length;N<K;N++){let M=X[N].name||String(N);this.morphTargetInfluences.push(0),this.morphTargetDictionary[M]=N}}}}getVertexPosition(D,$){let Y=this.geometry,X=Y.attributes.position,N=Y.morphAttributes.position,K=Y.morphTargetsRelative;$.fromBufferAttribute(X,D);let M=this.morphTargetInfluences;if(N&&M){VD.set(0,0,0);for(let J=0,Z=N.length;J<Z;J++){let Q=M[J],H=N[J];if(Q===0)continue;if(WY.fromBufferAttribute(H,D),K)VD.addScaledVector(WY,Q);else VD.addScaledVector(WY.sub($),Q)}$.add(VD)}return $}intersectsFrustum(D){return D.intersectsObject(this)}raycast(D,$){let Y=this.geometry,X=this.material,N=this.matrixWorld;if(X===void 0)return;if(Y.boundingSphere===null)Y.computeBoundingSphere();if(qD.copy(Y.boundingSphere),qD.applyMatrix4(N),J2.copy(D.ray).recast(D.near),qD.containsPoint(J2.origin)===!1){if(J2.intersectSphere(qD,NN)===null)return;if(J2.origin.distanceToSquared(NN)>(D.far-D.near)**2)return}if(XN.copy(N).invert(),J2.copy(D.ray).applyMatrix4(XN),Y.boundingBox!==null){if(J2.intersectsBox(Y.boundingBox)===!1)return}this._computeIntersections(D,$,J2)}_computeIntersections(D,$,Y){let X,N=this.geometry,K=this.material,M=N.index,J=N.attributes.position,Z=N.attributes.uv,Q=N.attributes.uv1,H=N.attributes.normal,G=N.groups,W=N.drawRange;if(M!==null)if(Array.isArray(K))for(let E=0,F=G.length;E<F;E++){let R=G[E],C=K[R.materialIndex],U=Math.max(R.start,W.start),B=Math.min(M.count,Math.min(R.start+R.count,W.start+W.count));for(let V=U,O=B;V<O;V+=3){let k=M.getX(V),P=M.getX(V+1),L=M.getX(V+2);if(X=ID(this,C,D,Y,Z,Q,H,k,P,L),X)X.faceIndex=Math.floor(V/3),X.face.materialIndex=R.materialIndex,$.push(X)}}else{let E=Math.max(0,W.start),F=Math.min(M.count,W.start+W.count);for(let R=E,C=F;R<C;R+=3){let U=M.getX(R),B=M.getX(R+1),V=M.getX(R+2);if(X=ID(this,K,D,Y,Z,Q,H,U,B,V),X)X.faceIndex=Math.floor(R/3),$.push(X)}}else if(J!==void 0)if(Array.isArray(K))for(let E=0,F=G.length;E<F;E++){let R=G[E],C=K[R.materialIndex],U=Math.max(R.start,W.start),B=Math.min(J.count,Math.min(R.start+R.count,W.start+W.count));for(let V=U,O=B;V<O;V+=3){let k=V,P=V+1,L=V+2;if(X=ID(this,C,D,Y,Z,Q,H,k,P,L),X)X.faceIndex=Math.floor(V/3),X.face.materialIndex=R.materialIndex,$.push(X)}}else{let E=Math.max(0,W.start),F=Math.min(J.count,W.start+W.count);for(let R=E,C=F;R<C;R+=3){let U=R,B=R+1,V=R+2;if(X=ID(this,K,D,Y,Z,Q,H,U,B,V),X)X.faceIndex=Math.floor(R/3),$.push(X)}}}}function UJ(D,$,Y,X,N,K,M,J){let Z;if($.side===1)Z=X.intersectTriangle(M,K,N,!0,J);else Z=X.intersectTriangle(N,K,M,$.side===0,J);if(Z===null)return null;AD.copy(J),AD.applyMatrix4(D.matrixWorld);let Q=Y.ray.origin.distanceTo(AD);if(Q<Y.near||Q>Y.far)return null;return{distance:Q,point:AD.clone(),object:D}}function ID(D,$,Y,X,N,K,M,J,Z,Q){D.getVertexPosition(J,RD),D.getVertexPosition(Z,PD),D.getVertexPosition(Q,_D);let H=UJ(D,$,Y,X,RD,PD,_D,KN);if(H){let G=new a;if(v5.getBarycoord(KN,RD,PD,_D,G),N)H.uv=v5.getInterpolatedAttribute(N,J,Z,Q,G,new g7);if(K)H.uv1=v5.getInterpolatedAttribute(K,J,Z,Q,G,new g7);if(M){if(H.normal=v5.getInterpolatedAttribute(M,J,Z,Q,G,new a),H.normal.dot(X.direction)>0)H.normal.multiplyScalar(-1)}let W={a:J,b:Z,c:Q,normal:new a,materialIndex:0};v5.getNormal(RD,PD,_D,W.normal),H.face=W,H.barycoord=G}return H}var P4=new E3,MN=new E3,JN=new E3,EJ=new E3,QN=new h7,zD=new a,GY=new A0,ZN=new h7,HY=new iD;class oD extends Z3{constructor(D,$){super(D,$);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new h7,this.bindMatrixInverse=new h7,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let D=this.geometry;if(this.boundingBox===null)this.boundingBox=new N0;this.boundingBox.makeEmpty();let $=D.getAttribute("position");for(let Y=0;Y<$.count;Y++)this.getVertexPosition(Y,zD),this.boundingBox.expandByPoint(zD)}computeBoundingSphere(){let D=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new A0;this.boundingSphere.makeEmpty();let $=D.getAttribute("position");for(let Y=0;Y<$.count;Y++)this.getVertexPosition(Y,zD),this.boundingSphere.expandByPoint(zD)}copy(D,$){return super.copy(D,$),this.bindMode=D.bindMode,this.bindMatrix.copy(D.bindMatrix),this.bindMatrixInverse.copy(D.bindMatrixInverse),this.skeleton=D.skeleton,this.boundingBox=D.boundingBox!==null?D.boundingBox.clone():null,this.boundingSphere=D.boundingSphere!==null?D.boundingSphere.clone():null,this}raycast(D,$){let Y=this.material,X=this.matrixWorld;if(Y===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(GY.copy(this.boundingSphere),GY.applyMatrix4(X),D.ray.intersectsSphere(GY)===!1)return;if(ZN.copy(X).invert(),HY.copy(D.ray).applyMatrix4(ZN),this.boundingBox!==null){if(HY.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(D,$,HY)}getVertexPosition(D,$){return super.getVertexPosition(D,$),this.applyBoneTransform(D,$),$}bind(D,$){if(this.skeleton=D,$===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),$=this.matrixWorld;this.bindMatrix.copy($),this.bindMatrixInverse.copy($).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let D=new E3,$=this.geometry.attributes.skinWeight;for(let Y=0,X=$.count;Y<X;Y++){D.fromBufferAttribute($,Y);let N=1/D.manhattanLength();if(N!==1/0)D.multiplyScalar(N);else D.set(1,0,0,0);$.setXYZW(Y,D.x,D.y,D.z,D.w)}}updateMatrixWorld(D){if(super.updateMatrixWorld(D),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else b7("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(D,$){let Y=this.skeleton,X=this.geometry;if(MN.fromBufferAttribute(X.attributes.skinIndex,D),JN.fromBufferAttribute(X.attributes.skinWeight,D),$.isVector4)P4.copy($),$.set(0,0,0,0);else P4.set($.x,$.y,$.z,1),$.set(0,0,0);P4.applyMatrix4(this.bindMatrix);for(let N=0;N<4;N++){let K=JN.getComponent(N);if(K!==0){let M=MN.getComponent(N);QN.multiplyMatrices(Y.bones[M].matrixWorld,Y.boneInverses[M]),$.addScaledVector(EJ.copy(P4).applyMatrix4(QN),K)}}if($.isVector4)$.w=P4.w;return $.applyMatrix4(this.bindMatrixInverse)}}class x4 extends m3{constructor(){super();this.isBone=!0,this.type="Bone"}}class T5 extends D5{constructor(D=null,$=1,Y=1,X,N,K,M,J,Z=1003,Q=1003,H,G){super(null,K,M,J,Z,Q,X,N,H,G);this.isDataTexture=!0,this.image={data:D,width:$,height:Y},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var LN=new h7,CJ=new h7;class g4{constructor(D=[],$=[]){this.uuid=c0(),this.bones=D.slice(0),this.boneInverses=$,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let D=this.bones,$=this.boneInverses;if(this.boneMatrices=new Float32Array(D.length*16),$.length===0)this.calculateInverses();else if(D.length!==$.length){b7("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let Y=0,X=this.bones.length;Y<X;Y++)this.boneInverses.push(new h7)}}calculateInverses(){this.boneInverses.length=0;for(let D=0,$=this.bones.length;D<$;D++){let Y=new h7;if(this.bones[D])Y.copy(this.bones[D].matrixWorld).invert();this.boneInverses.push(Y)}}pose(){for(let D=0,$=this.bones.length;D<$;D++){let Y=this.bones[D];if(Y)Y.matrixWorld.copy(this.boneInverses[D]).invert()}for(let D=0,$=this.bones.length;D<$;D++){let Y=this.bones[D];if(Y){if(Y.parent&&Y.parent.isBone)Y.matrix.copy(Y.parent.matrixWorld).invert(),Y.matrix.multiply(Y.matrixWorld);else Y.matrix.copy(Y.matrixWorld);Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)}}}update(){let D=this.bones,$=this.boneInverses,Y=this.boneMatrices,X=this.boneTexture;for(let N=0,K=D.length;N<K;N++){let M=D[N]?D[N].matrixWorld:CJ;LN.multiplyMatrices(M,$[N]),LN.toArray(Y,N*16)}if(X!==null)X.needsUpdate=!0}clone(){return new g4(this.bones,this.boneInverses)}computeBoneTexture(){let D=Math.sqrt(this.bones.length*4);D=Math.ceil(D/4)*4,D=Math.max(D,4);let $=new Float32Array(D*D*4);$.set(this.boneMatrices);let Y=new T5($,D,D,1023,1015);return Y.needsUpdate=!0,this.boneMatrices=$,this.boneTexture=Y,this}getBoneByName(D){for(let $=0,Y=this.bones.length;$<Y;$++){let X=this.bones[$];if(X.name===D)return X}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null;if(this.previousBoneTexture!==null)this.previousBoneTexture.dispose(),this.previousBoneTexture=null}fromJSON(D,$){this.uuid=D.uuid;for(let Y=0,X=D.bones.length;Y<X;Y++){let N=D.bones[Y],K=$[N];if(K===void 0)b7("Skeleton: No bone found with UUID:",N),K=new x4;this.bones.push(K),this.boneInverses.push(new h7().fromArray(D.boneInverses[Y]))}return this.init(),this}toJSON(){let D={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};D.uuid=this.uuid;let $=this.bones,Y=this.boneInverses;for(let X=0,N=$.length;X<N;X++){let K=$[X];D.bones.push(K.uuid);let M=Y[X];D.boneInverses.push(M.toArray())}return D}}class i2 extends T3{constructor(D,$,Y,X=1){super(D,$,Y);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=X}copy(D){return super.copy(D),this.meshPerAttribute=D.meshPerAttribute,this}toJSON(){let D=super.toJSON();return D.meshPerAttribute=this.meshPerAttribute,D.isInstancedBufferAttribute=!0,D}}var m2=new h7,WN=new h7,kD=[],GN=new N0,BJ=new h7,_4=new Z3,V4=new A0;class sD extends Z3{constructor(D,$,Y){super(D,$);this.isInstancedMesh=!0,this.instanceMatrix=new i2(new Float32Array(Y*16),16),this.instanceColor=null,this.morphTexture=null,this.count=Y,this.boundingBox=null,this.boundingSphere=null;for(let X=0;X<Y;X++)this.setMatrixAt(X,BJ)}computeBoundingBox(){let D=this.geometry,$=this.count;if(this.boundingBox===null)this.boundingBox=new N0;if(D.boundingBox===null)D.computeBoundingBox();this.boundingBox.makeEmpty();for(let Y=0;Y<$;Y++)this.getMatrixAt(Y,m2),GN.copy(D.boundingBox).applyMatrix4(m2),this.boundingBox.union(GN)}computeBoundingSphere(){let D=this.geometry,$=this.count;if(this.boundingSphere===null)this.boundingSphere=new A0;if(D.boundingSphere===null)D.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let Y=0;Y<$;Y++)this.getMatrixAt(Y,m2),V4.copy(D.boundingSphere).applyMatrix4(m2),this.boundingSphere.union(V4)}copy(D,$){return super.copy(D,$),this.instanceMatrix.copy(D.instanceMatrix),this.morphTexture=D.morphTexture!==null?D.morphTexture.clone():null,this.instanceColor=D.instanceColor!==null?D.instanceColor.clone():null,this.count=D.count,this.boundingBox=D.boundingBox!==null?D.boundingBox.clone():null,this.boundingSphere=D.boundingSphere!==null?D.boundingSphere.clone():null,this}getColorAt(D,$){if(this.instanceColor===null)return $.setRGB(1,1,1);else return $.fromArray(this.instanceColor.array,D*3)}getMatrixAt(D,$){return $.fromArray(this.instanceMatrix.array,D*16)}getMorphAt(D,$){let Y=$.morphTargetInfluences,X=this.morphTexture.source.data.data,N=Y.length+1,K=D*N+1;for(let M=0;M<Y.length;M++)Y[M]=X[K+M]}raycast(D,$){let Y=this.matrixWorld,X=this.count;if(_4.geometry=this.geometry,_4.material=this.material,_4.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(V4.copy(this.boundingSphere),V4.applyMatrix4(Y),D.ray.intersectsSphere(V4)===!1)return;for(let N=0;N<X;N++){this.getMatrixAt(N,m2),WN.multiplyMatrices(Y,m2),_4.matrixWorld=WN,_4.raycast(D,kD);for(let K=0,M=kD.length;K<M;K++){let J=kD[K];J.instanceId=N,J.object=this,$.push(J)}kD.length=0}}setColorAt(D,$){if(this.instanceColor===null)this.instanceColor=new i2(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return $.toArray(this.instanceColor.array,D*3),this}setMatrixAt(D,$){return $.toArray(this.instanceMatrix.array,D*16),this}setMorphAt(D,$){let Y=$.morphTargetInfluences,X=Y.length+1;if(this.morphTexture===null)this.morphTexture=new T5(new Float32Array(X*this.count),X,this.count,1028,1015);let N=this.morphTexture.source.data.data,K=0;for(let Z=0;Z<Y.length;Z++)K+=Y[Z];let M=this.geometry.morphTargetsRelative?1:1-K,J=X*D;return N[J]=M,N.set(Y,J+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var Q2=new A0,FJ=new g7(0.5,0.5),TD=new a;class O0{constructor(D=new Y0,$=new Y0,Y=new Y0,X=new Y0,N=new Y0,K=new Y0){this.planes=[D,$,Y,X,N,K]}set(D,$,Y,X,N,K){let M=this.planes;return M[0].copy(D),M[1].copy($),M[2].copy(Y),M[3].copy(X),M[4].copy(N),M[5].copy(K),this}copy(D){let $=this.planes;for(let Y=0;Y<6;Y++)$[Y].copy(D.planes[Y]);return this}setFromProjectionMatrix(D,$=2000,Y=!1){let X=this.planes,N=D.elements,K=N[0],M=N[1],J=N[2],Z=N[3],Q=N[4],H=N[5],G=N[6],W=N[7],E=N[8],F=N[9],R=N[10],C=N[11],U=N[12],B=N[13],V=N[14],O=N[15];if(X[0].setComponents(Z-K,W-Q,C-E,O-U).normalize(),X[1].setComponents(Z+K,W+Q,C+E,O+U).normalize(),X[2].setComponents(Z+M,W+H,C+F,O+B).normalize(),X[3].setComponents(Z-M,W-H,C-F,O-B).normalize(),Y)X[4].setComponents(J,G,R,V).normalize(),X[5].setComponents(Z-J,W-G,C-R,O-V).normalize();else if(X[4].setComponents(Z-J,W-G,C-R,O-V).normalize(),$===2000)X[5].setComponents(Z+J,W+G,C+R,O+V).normalize();else if($===2001)X[5].setComponents(J,G,R,V).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+$);return this}intersectsObject(D){if(D.boundingSphere!==void 0){if(D.boundingSphere===null)D.computeBoundingSphere();Q2.copy(D.boundingSphere).applyMatrix4(D.matrixWorld)}else{let $=D.geometry;if($.boundingSphere===null)$.computeBoundingSphere();Q2.copy($.boundingSphere).applyMatrix4(D.matrixWorld)}return this.intersectsSphere(Q2)}intersectsSprite(D){Q2.center.set(0,0,0);let $=FJ.distanceTo(D.center);return Q2.radius=0.7071067811865476+$,Q2.applyMatrix4(D.matrixWorld),this.intersectsSphere(Q2)}intersectsSphere(D){let $=this.planes,Y=D.center,X=-D.radius;for(let N=0;N<6;N++)if($[N].distanceToPoint(Y)<X)return!1;return!0}intersectsBox(D){let $=this.planes;for(let Y=0;Y<6;Y++){let X=$[Y];if(TD.x=X.normal.x>0?D.max.x:D.min.x,TD.y=X.normal.y>0?D.max.y:D.min.y,TD.z=X.normal.z>0?D.max.z:D.min.z,X.distanceToPoint(TD)<0)return!1}return!0}containsPoint(D){let $=this.planes;for(let Y=0;Y<6;Y++)if($[Y].distanceToPoint(D)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var HN=new h7;class aD{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(D){let $=D.cameras,Y=this._frustums;for(let X=0;X<$.length;X++){let N=$[X];if(HN.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Y[X]===void 0)Y[X]=new O0;Y[X].setFromProjectionMatrix(HN,N.coordinateSystem,N.reversedDepth)}return this._count=$.length,this}getFrustum(D){return this._frustums[D]}intersectsObject(D){let $=this._frustums;for(let Y=0;Y<this._count;Y++)if($[Y].intersectsObject(D))return!0;return!1}intersectsSprite(D){let $=this._frustums;for(let Y=0;Y<this._count;Y++)if($[Y].intersectsSprite(D))return!0;return!1}intersectsSphere(D){let $=this._frustums;for(let Y=0;Y<this._count;Y++)if($[Y].intersectsSphere(D))return!0;return!1}intersectsBox(D){let $=this._frustums;for(let Y=0;Y<this._count;Y++)if($[Y].intersectsBox(D))return!0;return!1}containsPoint(D){let $=this._frustums;for(let Y=0;Y<this._count;Y++)if($[Y].containsPoint(D))return!0;return!1}copy(D){this.coordinateSystem=D.coordinateSystem;let $=this._frustums,Y=D._frustums;for(let X=0;X<D._count;X++){if($[X]===void 0)$[X]=new O0;$[X].copy(Y[X])}return this._count=D._count,this}clone(){return new aD().copy(this)}}class rD extends D5{constructor(D=[],$=301,Y,X,N,K,M,J,Z,Q){super(D,$,Y,X,N,K,M,J,Z,Q);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(D){this.image=D}}class u4 extends D5{constructor(D,$,Y,X,N,K,M,J,Z){super(D,$,Y,X,N,K,M,J,Z);this.isCanvasTexture=!0,this.needsUpdate=!0}}class i0 extends D5{constructor(D,$,Y=1014,X,N,K,M=1003,J=1003,Z,Q=1026,H=1){if(Q!==1026&&Q!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let G={width:D,height:$,depth:H};super(G,X,N,K,M,J,Q,Y,Z);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(D){return super.copy(D),this.source=new v4(Object.assign({},D.image)),this.compareFunction=D.compareFunction,this}toJSON(D){let $=super.toJSON(D);return $.compareFunction=this.compareFunction,$}}class tD extends i0{constructor(D,$=1014,Y=301,X,N,K=1003,M=1003,J,Z=1026){let Q={width:D,height:D,depth:1},H=[Q,Q,Q,Q,Q,Q];super(D,D,$,Y,X,N,K,M,J,Z);this.image=H,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(D){this.image=D}}class eD extends D5{constructor(D=null){super();this.sourceTexture=D,this.isExternalTexture=!0}copy(D){return super.copy(D),this.sourceTexture=D.sourceTexture,this}}class D4 extends G3{constructor(D=1,$=1,Y=1,X=1,N=1,K=1){super();this.type="BoxGeometry",this.parameters={width:D,height:$,depth:Y,widthSegments:X,heightSegments:N,depthSegments:K};let M=this;X=Math.floor(X),N=Math.floor(N),K=Math.floor(K);let J=[],Z=[],Q=[],H=[],G=0,W=0;E("z","y","x",-1,-1,Y,$,D,K,N,0),E("z","y","x",1,-1,Y,$,-D,K,N,1),E("x","z","y",1,1,D,Y,$,X,K,2),E("x","z","y",1,-1,D,Y,-$,X,K,3),E("x","y","z",1,-1,D,$,Y,X,N,4),E("x","y","z",-1,-1,D,$,-Y,X,N,5),this.setIndex(J),this.setAttribute("position",new Y3(Z,3)),this.setAttribute("normal",new Y3(Q,3)),this.setAttribute("uv",new Y3(H,2));function E(F,R,C,U,B,V,O,k,P,L,A){let T=V/P,z=O/L,_=V/2,j=O/2,f=k/2,S=P+1,h=L+1,v=0,u=0,$6=new a;for(let d=0;d<h;d++){let r=d*z-j;for(let q=0;q<S;q++){let x=q*T-_;$6[F]=x*U,$6[R]=r*B,$6[C]=f,Z.push($6.x,$6.y,$6.z),$6[F]=0,$6[R]=0,$6[C]=k>0?1:-1,Q.push($6.x,$6.y,$6.z),H.push(q/P),H.push(1-d/L),v+=1}}for(let d=0;d<L;d++)for(let r=0;r<P;r++){let q=G+r+S*d,x=G+r+S*(d+1),g=G+(r+1)+S*(d+1),y=G+(r+1)+S*d;J.push(q,x,y),J.push(x,g,y),u+=6}M.addGroup(W,u,A),W+=u,G+=v}}copy(D){return super.copy(D),this.parameters=Object.assign({},D.parameters),this}static fromJSON(D){return new D4(D.width,D.height,D.depth,D.widthSegments,D.heightSegments,D.depthSegments)}}class E2 extends G3{constructor(D=1,$=1,Y=1,X=1){super();this.type="PlaneGeometry",this.parameters={width:D,height:$,widthSegments:Y,heightSegments:X};let N=D/2,K=$/2,M=Math.floor(Y),J=Math.floor(X),Z=M+1,Q=J+1,H=D/M,G=$/J,W=[],E=[],F=[],R=[];for(let C=0;C<Q;C++){let U=C*G-K;for(let B=0;B<Z;B++){let V=B*H-N;E.push(V,-U,0),F.push(0,0,1),R.push(B/M),R.push(1-C/J)}}for(let C=0;C<J;C++)for(let U=0;U<M;U++){let B=U+Z*C,V=U+Z*(C+1),O=U+1+Z*(C+1),k=U+1+Z*C;W.push(B,V,k),W.push(V,O,k)}this.setIndex(W),this.setAttribute("position",new Y3(E,3)),this.setAttribute("normal",new Y3(F,3)),this.setAttribute("uv",new Y3(R,2))}copy(D){return super.copy(D),this.parameters=Object.assign({},D.parameters),this}static fromJSON(D){return new E2(D.width,D.height,D.widthSegments,D.heightSegments)}}class m4 extends G3{constructor(D=1,$=32,Y=16,X=0,N=Math.PI*2,K=0,M=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:D,widthSegments:$,heightSegments:Y,phiStart:X,phiLength:N,thetaStart:K,thetaLength:M},$=Math.max(3,Math.floor($)),Y=Math.max(2,Math.floor(Y));let J=Math.min(K+M,Math.PI),Z=0,Q=[],H=new a,G=new a,W=[],E=[],F=[],R=[];for(let C=0;C<=Y;C++){let U=[],B=C/Y,V=K+B*M,O=D*Math.cos(V),k=Math.sqrt(D*D-O*O),P=0;if(C===0&&K===0)P=0.5/$;else if(C===Y&&J===Math.PI)P=-0.5/$;for(let L=0;L<=$;L++){let A=L/$,T=X+A*N;H.x=-k*Math.cos(T),H.y=O,H.z=k*Math.sin(T),E.push(H.x,H.y,H.z),G.copy(H).normalize(),F.push(G.x,G.y,G.z),R.push(A+P,1-B),U.push(Z++)}Q.push(U)}for(let C=0;C<Y;C++)for(let U=0;U<$;U++){let B=Q[C][U+1],V=Q[C][U],O=Q[C+1][U],k=Q[C+1][U+1];if(C!==0||K>0)W.push(B,V,k);if(C!==Y-1||J<Math.PI)W.push(V,O,k)}this.setIndex(W),this.setAttribute("position",new Y3(E,3)),this.setAttribute("normal",new Y3(F,3)),this.setAttribute("uv",new Y3(R,2))}copy(D){return super.copy(D),this.parameters=Object.assign({},D.parameters),this}static fromJSON(D){return new m4(D.radius,D.widthSegments,D.heightSegments,D.phiStart,D.phiLength,D.thetaStart,D.thetaLength)}}function C2(D){let $={};for(let Y in D){$[Y]={};for(let X in D[Y]){let N=D[Y][X];if(UN(N))if(N.isRenderTargetTexture)b7("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),$[Y][X]=null;else $[Y][X]=N.clone();else if(Array.isArray(N))if(UN(N[0])){let K=[];for(let M=0,J=N.length;M<J;M++)K[M]=N[M].clone();$[Y][X]=K}else $[Y][X]=N.slice();else $[Y][X]=N}}return $}function L5(D){let $={};for(let Y=0;Y<D.length;Y++){let X=C2(D[Y]);for(let N in X)$[N]=X[N]}return $}function UN(D){return D&&(D.isColor||D.isMatrix3||D.isMatrix4||D.isVector2||D.isVector3||D.isVector4||D.isTexture||D.isQuaternion)}function OJ(D){let $=[];for(let Y=0;Y<D.length;Y++)$.push(D[Y].clone());return $}function OX(D){let $=D.getRenderTarget();if($===null)return D.outputColorSpace;if($.isXRRenderTarget===!0)return $.texture.colorSpace;return N3.workingColorSpace}var R1={clone:C2,merge:L5},qJ=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,RJ=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class A3 extends U2{constructor(D){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qJ,this.fragmentShader=RJ,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,D!==void 0)this.setValues(D)}copy(D){return super.copy(D),this.fragmentShader=D.fragmentShader,this.vertexShader=D.vertexShader,this.uniforms=C2(D.uniforms),this.uniformsGroups=OJ(D.uniformsGroups),this.defines=Object.assign({},D.defines),this.wireframe=D.wireframe,this.wireframeLinewidth=D.wireframeLinewidth,this.fog=D.fog,this.lights=D.lights,this.clipping=D.clipping,this.extensions=Object.assign({},D.extensions),this.glslVersion=D.glslVersion,this.defaultAttributeValues=Object.assign({},D.defaultAttributeValues),this.index0AttributeName=D.index0AttributeName,this.uniformsNeedUpdate=D.uniformsNeedUpdate,this}toJSON(D){let $=super.toJSON(D);$.glslVersion=this.glslVersion,$.uniforms={};for(let X in this.uniforms){let K=this.uniforms[X].value;if(K&&K.isTexture)$.uniforms[X]={type:"t",value:K.toJSON(D).uuid};else if(K&&K.isColor)$.uniforms[X]={type:"c",value:K.getHex()};else if(K&&K.isVector2)$.uniforms[X]={type:"v2",value:K.toArray()};else if(K&&K.isVector3)$.uniforms[X]={type:"v3",value:K.toArray()};else if(K&&K.isVector4)$.uniforms[X]={type:"v4",value:K.toArray()};else if(K&&K.isMatrix3)$.uniforms[X]={type:"m3",value:K.toArray()};else if(K&&K.isMatrix4)$.uniforms[X]={type:"m4",value:K.toArray()};else $.uniforms[X]={value:K}}if(Object.keys(this.defines).length>0)$.defines=this.defines;$.vertexShader=this.vertexShader,$.fragmentShader=this.fragmentShader,$.lights=this.lights,$.clipping=this.clipping;let Y={};for(let X in this.extensions)if(this.extensions[X]===!0)Y[X]=!0;if(Object.keys(Y).length>0)$.extensions=Y;return $}fromJSON(D,$){if(super.fromJSON(D,$),D.uniforms!==void 0)for(let Y in D.uniforms){let X=D.uniforms[Y];switch(this.uniforms[Y]={},X.type){case"t":this.uniforms[Y].value=$[X.value]||null;break;case"c":this.uniforms[Y].value=new j7().setHex(X.value);break;case"v2":this.uniforms[Y].value=new g7().fromArray(X.value);break;case"v3":this.uniforms[Y].value=new a().fromArray(X.value);break;case"v4":this.uniforms[Y].value=new E3().fromArray(X.value);break;case"m3":this.uniforms[Y].value=new n7().fromArray(X.value);break;case"m4":this.uniforms[Y].value=new h7().fromArray(X.value);break;default:this.uniforms[Y].value=X.value}}if(D.defines!==void 0)this.defines=D.defines;if(D.vertexShader!==void 0)this.vertexShader=D.vertexShader;if(D.fragmentShader!==void 0)this.fragmentShader=D.fragmentShader;if(D.glslVersion!==void 0)this.glslVersion=D.glslVersion;if(D.extensions!==void 0)for(let Y in D.extensions)this.extensions[Y]=D.extensions[Y];if(D.lights!==void 0)this.lights=D.lights;if(D.clipping!==void 0)this.clipping=D.clipping;return this}}class qX extends A3{constructor(D){super(D);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class b5 extends U2{constructor(D){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new j7(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new j7(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new g7(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new c5,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(D)}copy(D){return super.copy(D),this.defines={STANDARD:""},this.color.copy(D.color),this.roughness=D.roughness,this.metalness=D.metalness,this.map=D.map,this.lightMap=D.lightMap,this.lightMapIntensity=D.lightMapIntensity,this.aoMap=D.aoMap,this.aoMapIntensity=D.aoMapIntensity,this.emissive.copy(D.emissive),this.emissiveMap=D.emissiveMap,this.emissiveIntensity=D.emissiveIntensity,this.bumpMap=D.bumpMap,this.bumpScale=D.bumpScale,this.normalMap=D.normalMap,this.normalMapType=D.normalMapType,this.normalScale.copy(D.normalScale),this.displacementMap=D.displacementMap,this.displacementScale=D.displacementScale,this.displacementBias=D.displacementBias,this.roughnessMap=D.roughnessMap,this.metalnessMap=D.metalnessMap,this.alphaMap=D.alphaMap,this.envMap=D.envMap,this.envMapRotation.copy(D.envMapRotation),this.envMapIntensity=D.envMapIntensity,this.wireframe=D.wireframe,this.wireframeLinewidth=D.wireframeLinewidth,this.wireframeLinecap=D.wireframeLinecap,this.wireframeLinejoin=D.wireframeLinejoin,this.flatShading=D.flatShading,this.fog=D.fog,this}}class RX extends U2{constructor(D){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(D)}copy(D){return super.copy(D),this.depthPacking=D.depthPacking,this.map=D.map,this.alphaMap=D.alphaMap,this.displacementMap=D.displacementMap,this.displacementScale=D.displacementScale,this.displacementBias=D.displacementBias,this.wireframe=D.wireframe,this.wireframeLinewidth=D.wireframeLinewidth,this}}class PX extends U2{constructor(D){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(D)}copy(D){return super.copy(D),this.map=D.map,this.alphaMap=D.alphaMap,this.displacementMap=D.displacementMap,this.displacementScale=D.displacementScale,this.displacementBias=D.displacementBias,this}}function p2(D,$){if(!D||D.constructor===$)return D;if(typeof $.BYTES_PER_ELEMENT==="number")return new $(D);return Array.prototype.slice.call(D)}function SD(D){return D!==void 0&&D.inTangents!==void 0&&D.outTangents!==void 0}class B2{constructor(D,$,Y,X){this.parameterPositions=D,this._cachedIndex=0,this.resultBuffer=X!==void 0?X:new $.constructor(Y),this.sampleValues=$,this.valueSize=Y,this.settings=null,this.DefaultSettings_={}}evaluate(D){let $=this.parameterPositions,Y=this._cachedIndex,X=$[Y],N=$[Y-1];Y:{D:{let K;$:{X:if(!(D<X)){for(let M=Y+2;;){if(X===void 0){if(D<N)break X;return Y=$.length,this._cachedIndex=Y,this.copySampleValue_(Y-1)}if(Y===M)break;if(N=X,X=$[++Y],D<X)break D}K=$.length;break $}if(!(D>=N)){let M=$[1];if(D<M)Y=2,N=M;for(let J=Y-2;;){if(N===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Y===J)break;if(X=N,N=$[--Y-1],D>=N)break D}K=Y,Y=0;break $}break Y}while(Y<K){let M=Y+K>>>1;if(D<$[M])K=M;else Y=M+1}if(X=$[Y],N=$[Y-1],N===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(X===void 0)return Y=$.length,this._cachedIndex=Y,this.copySampleValue_(Y-1)}this._cachedIndex=Y,this.intervalChanged_(Y,N,X)}return this.interpolate_(Y,N,D,X)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(D){let $=this.resultBuffer,Y=this.sampleValues,X=this.valueSize,N=D*X;for(let K=0;K!==X;++K)$[K]=Y[N+K];return $}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class _X extends B2{constructor(D,$,Y,X){super(D,$,Y,X);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(D,$,Y){let X=this.parameterPositions,N=D-2,K=D+1,M=X[N],J=X[K];if(M===void 0)switch(this.getSettings_().endingStart){case 2401:N=D,M=2*$-Y;break;case 2402:N=X.length-2,M=$+X[N]-X[N+1];break;default:N=D,M=Y}if(J===void 0)switch(this.getSettings_().endingEnd){case 2401:K=D,J=2*Y-$;break;case 2402:K=1,J=Y+X[1]-X[0];break;default:K=D-1,J=$}let Z=(Y-$)*0.5,Q=this.valueSize;this._weightPrev=Z/($-M),this._weightNext=Z/(J-Y),this._offsetPrev=N*Q,this._offsetNext=K*Q}interpolate_(D,$,Y,X){let N=this.resultBuffer,K=this.sampleValues,M=this.valueSize,J=D*M,Z=J-M,Q=this._offsetPrev,H=this._offsetNext,G=this._weightPrev,W=this._weightNext,E=(Y-$)/(X-$),F=E*E,R=F*E,C=-G*R+2*G*F-G*E,U=(1+G)*R+(-1.5-2*G)*F+(-0.5+G)*E+1,B=(-1-W)*R+(1.5+W)*F+0.5*E,V=W*R-W*F;for(let O=0;O!==M;++O)N[O]=C*K[Q+O]+U*K[Z+O]+B*K[J+O]+V*K[H+O];return N}}class VX extends B2{constructor(D,$,Y,X){super(D,$,Y,X)}interpolate_(D,$,Y,X){let N=this.resultBuffer,K=this.sampleValues,M=this.valueSize,J=D*M,Z=J-M,Q=(Y-$)/(X-$),H=1-Q;for(let G=0;G!==M;++G)N[G]=K[Z+G]*H+K[J+G]*Q;return N}}class AX extends B2{constructor(D,$,Y,X){super(D,$,Y,X)}interpolate_(D){return this.copySampleValue_(D-1)}}class IX extends B2{interpolate_(D,$,Y,X){let N=this.resultBuffer,K=this.sampleValues,M=this.valueSize,J=D*M,Z=J-M,Q=this.inTangents,H=this.outTangents;if(!Q||!H){let E=(Y-$)/(X-$),F=1-E;for(let R=0;R!==M;++R)N[R]=K[Z+R]*F+K[J+R]*E;return N}let G=M*2,W=D-1;for(let E=0;E!==M;++E){let F=K[Z+E],R=K[J+E],C=W*G+E*2,U=H[C],B=H[C+1],V=D*G+E*2,O=Q[V],k=Q[V+1],P=_J(Y,$,U,O,X);N[E]=P1(P,F,B,k,R)}return N}}function P1(D,$,Y,X,N){let K=1-D;return K*K*K*$+3*K*K*D*Y+3*K*D*D*X+D*D*D*N}function PJ(D,$,Y,X,N){let K=1-D;return 3*K*K*(Y-$)+6*K*D*(X-Y)+3*D*D*(N-X)}function _J(D,$,Y,X,N){let K=(D-$)/(N-$);for(let M=0;M<8;M++){let J=P1(K,$,Y,X,N)-D;if(Math.abs(J)<0.0000000001)break;let Z=PJ(K,$,Y,X,N);if(Math.abs(Z)<0.0000000001)break;K=Math.max(0,Math.min(1,K-J/Z))}return K}class h5{constructor(D,$,Y,X){if(D===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if($===void 0||$.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+D);this.name=D,this.times=p2($,this.TimeBufferType),this.values=p2(Y,this.ValueBufferType),this.setInterpolation(X||this.DefaultInterpolation)}static toJSON(D){let $=D.constructor,Y;if($.toJSON!==this.toJSON)Y=$.toJSON(D);else{Y={name:D.name,times:p2(D.times,Array),values:p2(D.values,Array)};let X=D.getInterpolation();if(X!==D.DefaultInterpolation)Y.interpolation=X;if(SD(D.settings))Y.settings={inTangents:p2(D.settings.inTangents,Array),outTangents:p2(D.settings.outTangents,Array)}}return Y.type=D.ValueTypeName,Y}InterpolantFactoryMethodDiscrete(D){return new AX(this.times,this.values,this.getValueSize(),D)}InterpolantFactoryMethodLinear(D){return new VX(this.times,this.values,this.getValueSize(),D)}InterpolantFactoryMethodSmooth(D){return new _X(this.times,this.values,this.getValueSize(),D)}InterpolantFactoryMethodBezier(D){let $=new IX(this.times,this.values,this.getValueSize(),D);if(this.settings)$.inTangents=this.settings.inTangents,$.outTangents=this.settings.outTangents;return $}setInterpolation(D){let $;switch(D){case 2300:$=this.InterpolantFactoryMethodDiscrete;break;case 2301:$=this.InterpolantFactoryMethodLinear;break;case 2302:$=this.InterpolantFactoryMethodSmooth;break;case 2303:$=this.InterpolantFactoryMethodBezier;break}if($===void 0){let Y="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(D!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(Y);return b7("KeyframeTrack:",Y),this}return this.createInterpolant=$,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(D){if(D!==0){let $=this.times;for(let Y=0,X=$.length;Y!==X;++Y)$[Y]+=D;if(SD(this.settings))EN(this.settings.inTangents,D),EN(this.settings.outTangents,D)}return this}scale(D){if(D!==1){let $=this.times;for(let Y=0,X=$.length;Y!==X;++Y)$[Y]*=D;if(SD(this.settings))CN(this.settings.inTangents,D),CN(this.settings.outTangents,D)}return this}trim(D,$){let Y=this.times,X=Y.length,N=0,K=X-1;while(N!==X&&Y[N]<D)++N;while(K!==-1&&Y[K]>$)--K;if(++K,N!==0||K!==X){if(N>=K)K=Math.max(K,1),N=K-1;let M=this.getValueSize();this.times=Y.slice(N,K),this.values=this.values.slice(N*M,K*M)}return this}validate(){let D=!0,$=this.getValueSize();if($-Math.floor($)!==0)l7("KeyframeTrack: Invalid value size in track.",this),D=!1;let Y=this.times,X=this.values,N=Y.length;if(N===0)l7("KeyframeTrack: Track is empty.",this),D=!1;let K=null;for(let M=0;M!==N;M++){let J=Y[M];if(typeof J==="number"&&isNaN(J)){l7("KeyframeTrack: Time is not a valid number.",this,M,J),D=!1;break}if(K!==null&&K>J){l7("KeyframeTrack: Out of order keys.",this,M,J,K),D=!1;break}K=J}if(X!==void 0){if(aM(X))for(let M=0,J=X.length;M!==J;++M){let Z=X[M];if(isNaN(Z)){l7("KeyframeTrack: Value is not a valid number.",this,M,Z),D=!1;break}}}return D}optimize(){let D=this.times.slice(),$=this.values.slice(),Y=this.getValueSize(),X=this.getInterpolation()===2302,N=D.length-1,K=1;for(let M=1;M<N;++M){let J=!1,Z=D[M],Q=D[M+1];if(Z!==Q&&(M!==1||Z!==D[0]))if(!X){let H=M*Y,G=H-Y,W=H+Y;for(let E=0;E!==Y;++E){let F=$[H+E];if(F!==$[G+E]||F!==$[W+E]){J=!0;break}}}else J=!0;if(J){if(M!==K){D[K]=D[M];let H=M*Y,G=K*Y;for(let W=0;W!==Y;++W)$[G+W]=$[H+W]}++K}}if(N>0){D[K]=D[N];for(let M=N*Y,J=K*Y,Z=0;Z!==Y;++Z)$[J+Z]=$[M+Z];++K}if(K!==D.length)this.times=D.slice(0,K),this.values=$.slice(0,K*Y);else this.times=D,this.values=$;return this}clone(){let D=this.times.slice(),$=this.values.slice(),X=new this.constructor(this.name,D,$);if(X.createInterpolant=this.createInterpolant,SD(this.settings))X.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return X}}function EN(D,$){for(let Y=0,X=D.length;Y!==X;Y+=2)D[Y]+=$}function CN(D,$){for(let Y=0,X=D.length;Y!==X;Y+=2)D[Y]*=$}h5.prototype.ValueTypeName="";h5.prototype.TimeBufferType=Float32Array;h5.prototype.ValueBufferType=Float32Array;h5.prototype.DefaultInterpolation=2301;class F2 extends h5{constructor(D,$,Y){super(D,$,Y)}}F2.prototype.ValueTypeName="bool";F2.prototype.ValueBufferType=Array;F2.prototype.DefaultInterpolation=2300;F2.prototype.InterpolantFactoryMethodLinear=void 0;F2.prototype.InterpolantFactoryMethodSmooth=void 0;class zX extends h5{constructor(D,$,Y,X){super(D,$,Y,X)}}zX.prototype.ValueTypeName="color";class kX extends h5{constructor(D,$,Y,X){super(D,$,Y,X)}}kX.prototype.ValueTypeName="number";class TX extends B2{constructor(D,$,Y,X){super(D,$,Y,X)}interpolate_(D,$,Y,X){let N=this.resultBuffer,K=this.sampleValues,M=this.valueSize,J=(Y-$)/(X-$),Z=D*M;for(let Q=Z+M;Z!==Q;Z+=4)C3.slerpFlat(N,0,K,Z-M,K,Z,J);return N}}class D$ extends h5{constructor(D,$,Y,X){super(D,$,Y,X)}InterpolantFactoryMethodLinear(D){return new TX(this.times,this.values,this.getValueSize(),D)}}D$.prototype.ValueTypeName="quaternion";D$.prototype.InterpolantFactoryMethodSmooth=void 0;class O2 extends h5{constructor(D,$,Y){super(D,$,Y)}}O2.prototype.ValueTypeName="string";O2.prototype.ValueBufferType=Array;O2.prototype.DefaultInterpolation=2300;O2.prototype.InterpolantFactoryMethodLinear=void 0;O2.prototype.InterpolantFactoryMethodSmooth=void 0;class SX extends h5{constructor(D,$,Y,X){super(D,$,Y,X)}}SX.prototype.ValueTypeName="vector";class jX{constructor(D,$,Y){let X=this,N=!1,K=0,M=0,J=void 0,Z=[];this.onStart=void 0,this.onLoad=D,this.onProgress=$,this.onError=Y,this._abortController=null,this.itemStart=function(Q){if(M++,N===!1){if(X.onStart!==void 0)X.onStart(Q,K,M)}N=!0},this.itemEnd=function(Q){if(K++,X.onProgress!==void 0)X.onProgress(Q,K,M);if(K===M){if(N=!1,X.onLoad!==void 0)X.onLoad()}},this.itemError=function(Q){if(X.onError!==void 0)X.onError(Q)},this.resolveURL=function(Q){if(Q=Q.normalize("NFC"),J)return J(Q);return Q},this.setURLModifier=function(Q){return J=Q,this},this.addHandler=function(Q,H){return Z.push(Q,H),this},this.removeHandler=function(Q){let H=Z.indexOf(Q);if(H!==-1)Z.splice(H,2);return this},this.getHandler=function(Q){for(let H=0,G=Z.length;H<G;H+=2){let W=Z[H],E=Z[H+1];if(W.global)W.lastIndex=0;if(W.test(Q))return E}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var _1=new jX;class wX{constructor(D){if(this.manager=D!==void 0?D:_1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(D,$){let Y=this;return new Promise(function(X,N){Y.load(D,X,$,N)})}parse(){}setCrossOrigin(D){return this.crossOrigin=D,this}setWithCredentials(D){return this.withCredentials=D,this}setPath(D){return this.path=D,this}setResourcePath(D){return this.resourcePath=D,this}setRequestHeader(D){return this.requestHeader=D,this}setPriority(D){return this.priority=D,this}setCache(D){return this.cache=D,this}abort(){return this}}wX.DEFAULT_MATERIAL_NAME="__DEFAULT";class $$ extends m3{static registerNode(D){this.prototype._lightNode=D}constructor(D,$=1){super();this.isLight=!0,this.type="Light",this.color=new j7(D),this.intensity=$}copy(D,$){return super.copy(D,$),this.color.copy(D.color),this.intensity=D.intensity,this}toJSON(D){let $=super.toJSON(D);return $.object.color=this.color.getHex(),$.object.intensity=this.intensity,$}}class Y$ extends $${constructor(D,$,Y){super(D,Y);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(m3.DEFAULT_UP),this.updateMatrix(),this.groundColor=new j7($)}copy(D,$){return super.copy(D,$),this.groundColor.copy(D.groundColor),this}toJSON(D){let $=super.toJSON(D);return $.object.groundColor=this.groundColor.getHex(),$}}var UY=new h7,BN=new a,FN=new a;class fX{constructor(D){this.camera=D,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new g7(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new h7,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new O0,this._frameExtents=new g7(1,1),this._viewportCount=1,this._viewports=[new E3(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(D){let $=this.camera;BN.setFromMatrixPosition(D.matrixWorld),$.position.copy(BN),FN.setFromMatrixPosition(D.target.matrixWorld),$.lookAt(FN),$.updateMatrixWorld(),this._updateMatrix($,this.matrix,this._frustum)}_updateMatrix(D,$,Y,X){UY.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Y.setFromProjectionMatrix(UY,D.coordinateSystem,D.reversedDepth);let N=this._frameExtents,K=X?X.z/N.x:1,M=X?X.w/N.y:1,J=X?X.x/N.x:0,Z=X?X.y/N.y:0;if(D.coordinateSystem===2001||D.reversedDepth)$.set(0.5*K,0,0,0.5*K+J,0,0.5*M,0,0.5*M+Z,0,0,1,0,0,0,0,1);else $.set(0.5*K,0,0,0.5*K+J,0,0.5*M,0,0.5*M+Z,0,0,0.5,0.5,0,0,0,1);$.multiply(UY)}getViewport(D){return this._viewports[D]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(D){return this.camera=D.camera.clone(),this.intensity=D.intensity,this.bias=D.bias,this.radius=D.radius,this.autoUpdate=D.autoUpdate,this.needsUpdate=D.needsUpdate,this.normalBias=D.normalBias,this.blurSamples=D.blurSamples,this.mapSize.copy(D.mapSize),this.mapType=D.mapType,this.biasNode=D.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let D={};return D.intensity=this.intensity,D.bias=this.bias,D.normalBias=this.normalBias,D.radius=this.radius,D.blurSamples=this.blurSamples,D.mapSize=this.mapSize.toArray(),D.mapType=this.mapType,D.camera=this.camera.toJSON(!1).object,delete D.camera.matrix,D}}var jD=new a,wD=new C3,$0=new a;class X$ extends m3{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new h7,this.projectionMatrix=new h7,this.projectionMatrixInverse=new h7,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(D,$){return super.copy(D,$),this.matrixWorldInverse.copy(D.matrixWorldInverse),this.projectionMatrix.copy(D.projectionMatrix),this.projectionMatrixInverse.copy(D.projectionMatrixInverse),this.coordinateSystem=D.coordinateSystem,this}getWorldDirection(D){return super.getWorldDirection(D).negate()}updateMatrixWorld(D){if(super.updateMatrixWorld(D),this.matrixWorld.decompose(jD,wD,$0),$0.x===1&&$0.y===1&&$0.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(jD,wD,$0.set(1,1,1)).invert()}updateWorldMatrix(D,$,Y=!1){if(super.updateWorldMatrix(D,$,Y),this.matrixWorld.decompose(jD,wD,$0),$0.x===1&&$0.y===1&&$0.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(jD,wD,$0.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var g0=new a,ON=new g7,qN=new g7;class R5 extends X${constructor(D=50,$=1,Y=0.1,X=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=D,this.zoom=1,this.near=Y,this.far=X,this.focus=10,this.aspect=$,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(D,$){return super.copy(D,$),this.fov=D.fov,this.zoom=D.zoom,this.near=D.near,this.far=D.far,this.focus=D.focus,this.aspect=D.aspect,this.view=D.view===null?null:Object.assign({},D.view),this.filmGauge=D.filmGauge,this.filmOffset=D.filmOffset,this}setFocalLength(D){let $=0.5*this.getFilmHeight()/D;this.fov=fD*2*Math.atan($),this.updateProjectionMatrix()}getFocalLength(){let D=Math.tan(c$*0.5*this.fov);return 0.5*this.getFilmHeight()/D}getEffectiveFOV(){return fD*2*Math.atan(Math.tan(c$*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(D,$,Y){g0.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(g0.x,g0.y).multiplyScalar(-D/g0.z),g0.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Y.set(g0.x,g0.y).multiplyScalar(-D/g0.z)}getViewSize(D,$){return this.getViewBounds(D,ON,qN),$.subVectors(qN,ON)}setViewOffset(D,$,Y,X,N,K){if(this.aspect=D/$,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=D,this.view.fullHeight=$,this.view.offsetX=Y,this.view.offsetY=X,this.view.width=N,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let D=this.near,$=D*Math.tan(c$*0.5*this.fov)/this.zoom,Y=2*$,X=this.aspect*Y,N=-0.5*X,K=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:J,fullHeight:Z}=K;N+=K.offsetX*X/J,$-=K.offsetY*Y/Z,X*=K.width/J,Y*=K.height/Z}let M=this.filmOffset;if(M!==0)N+=D*M/this.getFilmWidth();this.projectionMatrix.makePerspective(N,N+X,$,$-Y,D,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(D){let $=super.toJSON(D);if($.object.fov=this.fov,$.object.zoom=this.zoom,$.object.near=this.near,$.object.far=this.far,$.object.focus=this.focus,$.object.aspect=this.aspect,this.view!==null)$.object.view=Object.assign({},this.view);return $.object.filmGauge=this.filmGauge,$.object.filmOffset=this.filmOffset,$}}class o0 extends X${constructor(D=-1,$=1,Y=1,X=-1,N=0.1,K=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=D,this.right=$,this.top=Y,this.bottom=X,this.near=N,this.far=K,this.updateProjectionMatrix()}copy(D,$){return super.copy(D,$),this.left=D.left,this.right=D.right,this.top=D.top,this.bottom=D.bottom,this.near=D.near,this.far=D.far,this.zoom=D.zoom,this.view=D.view===null?null:Object.assign({},D.view),this}setViewOffset(D,$,Y,X,N,K){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=D,this.view.fullHeight=$,this.view.offsetX=Y,this.view.offsetY=X,this.view.width=N,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let D=(this.right-this.left)/(2*this.zoom),$=(this.top-this.bottom)/(2*this.zoom),Y=(this.right+this.left)/2,X=(this.top+this.bottom)/2,N=Y-D,K=Y+D,M=X+$,J=X-$;if(this.view!==null&&this.view.enabled){let Z=(this.right-this.left)/this.view.fullWidth/this.zoom,Q=(this.top-this.bottom)/this.view.fullHeight/this.zoom;N+=Z*this.view.offsetX,K=N+Z*this.view.width,M-=Q*this.view.offsetY,J=M-Q*this.view.height}this.projectionMatrix.makeOrthographic(N,K,M,J,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(D){let $=super.toJSON(D);if($.object.zoom=this.zoom,$.object.left=this.left,$.object.right=this.right,$.object.top=this.top,$.object.bottom=this.bottom,$.object.near=this.near,$.object.far=this.far,this.view!==null)$.object.view=Object.assign({},this.view);return $}}class V1 extends fX{constructor(){super(new o0(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class N$ extends $${constructor(D,$){super(D,$);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(m3.DEFAULT_UP),this.updateMatrix(),this.target=new m3,this.shadow=new V1}dispose(){super.dispose(),this.shadow.dispose()}copy(D){return super.copy(D),this.target=D.target.clone(),this.shadow=D.shadow.clone(),this}toJSON(D){let $=super.toJSON(D);return $.object.shadow=this.shadow.toJSON(),$.object.target=this.target.uuid,$}}class K$ extends G3{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(D){return super.copy(D),this.instanceCount=D.instanceCount,this}toJSON(){let D=super.toJSON();return D.instanceCount=this.instanceCount,D.isInstancedBufferGeometry=!0,D}}var l2=-90,d2=1;class p4 extends m3{constructor(D,$,Y){super();this.type="CubeCamera",this.renderTarget=Y,this.coordinateSystem=null,this.activeMipmapLevel=0;let X=new R5(l2,d2,D,$);X.layers=this.layers,this.add(X);let N=new R5(l2,d2,D,$);N.layers=this.layers,this.add(N);let K=new R5(l2,d2,D,$);K.layers=this.layers,this.add(K);let M=new R5(l2,d2,D,$);M.layers=this.layers,this.add(M);let J=new R5(l2,d2,D,$);J.layers=this.layers,this.add(J);let Z=new R5(l2,d2,D,$);Z.layers=this.layers,this.add(Z)}updateCoordinateSystem(){let D=this.coordinateSystem,$=this.children.concat(),[Y,X,N,K,M,J]=$;for(let Z of $)this.remove(Z);if(D===2000)Y.up.set(0,1,0),Y.lookAt(1,0,0),X.up.set(0,1,0),X.lookAt(-1,0,0),N.up.set(0,0,-1),N.lookAt(0,1,0),K.up.set(0,0,1),K.lookAt(0,-1,0),M.up.set(0,1,0),M.lookAt(0,0,1),J.up.set(0,1,0),J.lookAt(0,0,-1);else if(D===2001)Y.up.set(0,-1,0),Y.lookAt(-1,0,0),X.up.set(0,-1,0),X.lookAt(1,0,0),N.up.set(0,0,1),N.lookAt(0,1,0),K.up.set(0,0,-1),K.lookAt(0,-1,0),M.up.set(0,-1,0),M.lookAt(0,0,1),J.up.set(0,-1,0),J.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+D);for(let Z of $)this.add(Z),Z.updateMatrixWorld()}update(D,$){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Y,activeMipmapLevel:X}=this;if(this.coordinateSystem!==D.coordinateSystem)this.coordinateSystem=D.coordinateSystem,this.updateCoordinateSystem();let[N,K,M,J,Z,Q]=this.children,H=D.getRenderTarget(),G=D.getActiveCubeFace(),W=D.getActiveMipmapLevel(),E=D.xr.enabled;D.xr.enabled=!1;let F=Y.texture.mipmapsAutoUpdate;Y.texture.mipmapsAutoUpdate=!1;let R=!1;if(D.isWebGLRenderer===!0)R=D.state.buffers.depth.getReversed();else R=D.reversedDepthBuffer;if(D.setRenderTarget(Y,0,X),R&&D.autoClear===!1)D.clearDepth();if(D.render($,N),D.setRenderTarget(Y,1,X),R&&D.autoClear===!1)D.clearDepth();if(D.render($,K),D.setRenderTarget(Y,2,X),R&&D.autoClear===!1)D.clearDepth();if(D.render($,M),D.setRenderTarget(Y,3,X),R&&D.autoClear===!1)D.clearDepth();if(D.render($,J),D.setRenderTarget(Y,4,X),R&&D.autoClear===!1)D.clearDepth();if(D.render($,Z),Y.texture.mipmapsAutoUpdate=F,D.setRenderTarget(Y,5,X),R&&D.autoClear===!1)D.clearDepth();D.render($,Q),D.setRenderTarget(H,G,W),D.xr.enabled=E,Y.texture.needsPMREMUpdate=!0}}class vX extends R5{constructor(D=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=D,this.perCameraFrustumCulled=!1}}var yX="\\[\\]\\.:\\/",VJ=new RegExp("["+yX+"]","g"),bX="[^"+yX+"]",AJ="[^"+yX.replace("\\.","")+"]",IJ=/((?:WC+[\/:])*)/.source.replace("WC",bX),zJ=/(WCOD+)?/.source.replace("WCOD",AJ),kJ=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bX),TJ=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bX),SJ=new RegExp("^"+IJ+zJ+kJ+TJ+"$"),jJ=["material","materials","bones","map"];class A1{constructor(D,$,Y){let X=Y||H3.parseTrackName($);this._targetGroup=D,this._bindings=D.subscribe_($,X)}getValue(D,$){this.bind();let Y=this._targetGroup.nCachedObjects_,X=this._bindings[Y];if(X!==void 0)X.getValue(D,$)}setValue(D,$){let Y=this._bindings;for(let X=this._targetGroup.nCachedObjects_,N=Y.length;X!==N;++X)Y[X].setValue(D,$)}bind(){let D=this._bindings;for(let $=this._targetGroup.nCachedObjects_,Y=D.length;$!==Y;++$)D[$].bind()}unbind(){let D=this._bindings;for(let $=this._targetGroup.nCachedObjects_,Y=D.length;$!==Y;++$)D[$].unbind()}}class H3{constructor(D,$,Y){this.path=$,this.parsedPath=Y||H3.parseTrackName($),this.node=H3.findNode(D,this.parsedPath.nodeName),this.rootNode=D,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(D,$,Y){if(!(D&&D.isAnimationObjectGroup))return new H3(D,$,Y);else return new H3.Composite(D,$,Y)}static sanitizeNodeName(D){return D.replace(/\s/g,"_").replace(VJ,"")}static parseTrackName(D){let $=SJ.exec(D);if($===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+D);let Y={nodeName:$[2],objectName:$[3],objectIndex:$[4],propertyName:$[5],propertyIndex:$[6]},X=Y.nodeName&&Y.nodeName.lastIndexOf(".");if(X!==void 0&&X!==-1){let N=Y.nodeName.substring(X+1);if(jJ.indexOf(N)!==-1)Y.nodeName=Y.nodeName.substring(0,X),Y.objectName=N}if(Y.propertyName===null||Y.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+D);return Y}static findNode(D,$){if($===void 0||$===""||$==="."||$===-1||$===D.name||$===D.uuid)return D;if(D.skeleton){let Y=D.skeleton.getBoneByName($);if(Y!==void 0)return Y}if(D.children){let Y=function(N){for(let K=0;K<N.length;K++){let M=N[K];if(M.name===$||M.uuid===$)return M;let J=Y(M.children);if(J)return J}return null},X=Y(D.children);if(X)return X}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(D,$){D[$]=this.targetObject[this.propertyName]}_getValue_array(D,$){let Y=this.resolvedProperty;for(let X=0,N=Y.length;X!==N;++X)D[$++]=Y[X]}_getValue_arrayElement(D,$){D[$]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(D,$){this.resolvedProperty.toArray(D,$)}_setValue_direct(D,$){this.targetObject[this.propertyName]=D[$]}_setValue_direct_setNeedsUpdate(D,$){this.targetObject[this.propertyName]=D[$],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(D,$){this.targetObject[this.propertyName]=D[$],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(D,$){let Y=this.resolvedProperty;for(let X=0,N=Y.length;X!==N;++X)Y[X]=D[$++]}_setValue_array_setNeedsUpdate(D,$){let Y=this.resolvedProperty;for(let X=0,N=Y.length;X!==N;++X)Y[X]=D[$++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(D,$){let Y=this.resolvedProperty;for(let X=0,N=Y.length;X!==N;++X)Y[X]=D[$++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(D,$){this.resolvedProperty[this.propertyIndex]=D[$]}_setValue_arrayElement_setNeedsUpdate(D,$){this.resolvedProperty[this.propertyIndex]=D[$],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(D,$){this.resolvedProperty[this.propertyIndex]=D[$],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(D,$){this.resolvedProperty.fromArray(D,$)}_setValue_fromArray_setNeedsUpdate(D,$){this.resolvedProperty.fromArray(D,$),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(D,$){this.resolvedProperty.fromArray(D,$),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(D,$){this.bind(),this.getValue(D,$)}_setValue_unbound(D,$){this.bind(),this.setValue(D,$)}bind(){let D=this.node,$=this.parsedPath,Y=$.objectName,X=$.propertyName,N=$.propertyIndex;if(!D)D=H3.findNode(this.rootNode,$.nodeName),this.node=D;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!D){b7("PropertyBinding: No target node found for track: "+this.path+".");return}if(Y){let Z=$.objectIndex;switch(Y){case"materials":if(!D.material){l7("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!D.material.materials){l7("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}D=D.material.materials;break;case"bones":if(!D.skeleton){l7("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}D=D.skeleton.bones;for(let Q=0;Q<D.length;Q++)if(D[Q].name===Z){Z=Q;break}break;case"map":if("map"in D){D=D.map;break}if(!D.material){l7("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!D.material.map){l7("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}D=D.material.map;break;default:if(D[Y]===void 0){l7("PropertyBinding: Can not bind to objectName of node undefined.",this);return}D=D[Y]}if(Z!==void 0){if(D[Z]===void 0){l7("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,D);return}D=D[Z]}}let K=D[X];if(K===void 0){let Z=$.nodeName;l7("PropertyBinding: Trying to update property for track: "+Z+"."+X+" but it wasn't found.",D);return}let M=this.Versioning.None;if(this.targetObject=D,D.isMaterial===!0)M=this.Versioning.NeedsUpdate;else if(D.isObject3D===!0)M=this.Versioning.MatrixWorldNeedsUpdate;let J=this.BindingType.Direct;if(N!==void 0){if(X==="morphTargetInfluences"){if(!D.geometry){l7("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!D.geometry.morphAttributes){l7("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(D.morphTargetDictionary[N]!==void 0)N=D.morphTargetDictionary[N]}J=this.BindingType.ArrayElement,this.resolvedProperty=K,this.propertyIndex=N}else if(K.fromArray!==void 0&&K.toArray!==void 0)J=this.BindingType.HasFromToArray,this.resolvedProperty=K;else if(Array.isArray(K))J=this.BindingType.EntireArray,this.resolvedProperty=K;else this.propertyName=X;this.getValue=this.GetterByBindingType[J],this.setValue=this.SetterByBindingTypeAndVersioning[J][M]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}H3.Composite=A1;H3.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};H3.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};H3.prototype.GetterByBindingType=[H3.prototype._getValue_direct,H3.prototype._getValue_array,H3.prototype._getValue_arrayElement,H3.prototype._getValue_toArray];H3.prototype.SetterByBindingTypeAndVersioning=[[H3.prototype._setValue_direct,H3.prototype._setValue_direct_setNeedsUpdate,H3.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[H3.prototype._setValue_array,H3.prototype._setValue_array_setNeedsUpdate,H3.prototype._setValue_array_setMatrixWorldNeedsUpdate],[H3.prototype._setValue_arrayElement,H3.prototype._setValue_arrayElement_setNeedsUpdate,H3.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[H3.prototype._setValue_fromArray,H3.prototype._setValue_fromArray_setNeedsUpdate,H3.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yE=new Float32Array(1);class M$ extends FX{constructor(D,$,Y=1){super(D,$);this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=Y}copy(D){return super.copy(D),this.meshPerAttribute=D.meshPerAttribute,this}clone(D){let $=super.clone(D);return $.meshPerAttribute=this.meshPerAttribute,$}toJSON(D){let $=super.toJSON(D);return $.isInstancedInterleavedBuffer=!0,$.meshPerAttribute=this.meshPerAttribute,$}}class I1{static{this.prototype.isMatrix2=!0}constructor(D,$,Y,X){if(this.elements=[1,0,0,1],D!==void 0)this.set(D,$,Y,X)}identity(){return this.set(1,0,0,1),this}fromArray(D,$=0){for(let Y=0;Y<4;Y++)this.elements[Y]=D[Y+$];return this}set(D,$,Y,X){let N=this.elements;return N[0]=D,N[2]=$,N[1]=Y,N[3]=X,this}}function hX(D,$,Y,X){let N=wJ(X);switch(Y){case 1021:return D*$;case 1028:return D*$/N.components*N.byteLength;case 1029:return D*$/N.components*N.byteLength;case 1030:return D*$*2/N.components*N.byteLength;case 1031:return D*$*2/N.components*N.byteLength;case 1022:return D*$*3/N.components*N.byteLength;case 1023:return D*$*4/N.components*N.byteLength;case 1033:return D*$*4/N.components*N.byteLength;case 33776:case 33777:return Math.floor((D+3)/4)*Math.floor(($+3)/4)*8;case 33778:case 33779:return Math.floor((D+3)/4)*Math.floor(($+3)/4)*16;case 35841:case 35843:return Math.max(D,16)*Math.max($,8)/4;case 35840:case 35842:return Math.max(D,8)*Math.max($,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((D+3)/4)*Math.floor(($+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((D+3)/4)*Math.floor(($+3)/4)*16;case 37808:return Math.floor((D+3)/4)*Math.floor(($+3)/4)*16;case 37809:return Math.floor((D+4)/5)*Math.floor(($+3)/4)*16;case 37810:return Math.floor((D+4)/5)*Math.floor(($+4)/5)*16;case 37811:return Math.floor((D+5)/6)*Math.floor(($+4)/5)*16;case 37812:return Math.floor((D+5)/6)*Math.floor(($+5)/6)*16;case 37813:return Math.floor((D+7)/8)*Math.floor(($+4)/5)*16;case 37814:return Math.floor((D+7)/8)*Math.floor(($+5)/6)*16;case 37815:return Math.floor((D+7)/8)*Math.floor(($+7)/8)*16;case 37816:return Math.floor((D+9)/10)*Math.floor(($+4)/5)*16;case 37817:return Math.floor((D+9)/10)*Math.floor(($+5)/6)*16;case 37818:return Math.floor((D+9)/10)*Math.floor(($+7)/8)*16;case 37819:return Math.floor((D+9)/10)*Math.floor(($+9)/10)*16;case 37820:return Math.floor((D+11)/12)*Math.floor(($+9)/10)*16;case 37821:return Math.floor((D+11)/12)*Math.floor(($+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(D/4)*Math.ceil($/4)*16;case 36283:case 36284:return Math.ceil(D/4)*Math.ceil($/4)*8;case 36285:case 36286:return Math.ceil(D/4)*Math.ceil($/4)*16}throw Error(`Unable to determine texture byte length for ${Y} format.`)}function wJ(D){switch(D){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${D}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)b7("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function o1(){let D=null,$=!1,Y=null,X=null;function N(K,M){X=D.requestAnimationFrame(N),Y(K,M)}return{start:function(){if($===!0)return;if(Y===null)return;if(D===null)return;X=D.requestAnimationFrame(N),$=!0},stop:function(){if(D!==null)D.cancelAnimationFrame(X);$=!1},setAnimationLoop:function(K){Y=K},setContext:function(K){D=K}}}function fJ(D){let $=new WeakMap;function Y(J,Z){let{array:Q,usage:H}=J,G=Q.byteLength,W=D.createBuffer();D.bindBuffer(Z,W),D.bufferData(Z,Q,H),J.onUploadCallback();let E;if(Q instanceof Float32Array)E=D.FLOAT;else if(typeof Float16Array<"u"&&Q instanceof Float16Array)E=D.HALF_FLOAT;else if(Q instanceof Uint16Array)if(J.isFloat16BufferAttribute)E=D.HALF_FLOAT;else E=D.UNSIGNED_SHORT;else if(Q instanceof Int16Array)E=D.SHORT;else if(Q instanceof Uint32Array)E=D.UNSIGNED_INT;else if(Q instanceof Int32Array)E=D.INT;else if(Q instanceof Int8Array)E=D.BYTE;else if(Q instanceof Uint8Array)E=D.UNSIGNED_BYTE;else if(Q instanceof Uint8ClampedArray)E=D.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+Q);return{buffer:W,type:E,bytesPerElement:Q.BYTES_PER_ELEMENT,version:J.version,size:G}}function X(J,Z,Q){let{array:H,updateRanges:G}=Z;if(D.bindBuffer(Q,J),G.length===0)D.bufferSubData(Q,0,H);else{G.sort((E,F)=>E.start-F.start);let W=0;for(let E=1;E<G.length;E++){let F=G[W],R=G[E];if(R.start<=F.start+F.count+1)F.count=Math.max(F.count,R.start+R.count-F.start);else++W,G[W]=R}G.length=W+1;for(let E=0,F=G.length;E<F;E++){let R=G[E];D.bufferSubData(Q,R.start*H.BYTES_PER_ELEMENT,H,R.start,R.count)}Z.clearUpdateRanges()}Z.onUploadCallback()}function N(J){if(J.isInterleavedBufferAttribute)J=J.data;return $.get(J)}function K(J){if(J.isInterleavedBufferAttribute)J=J.data;let Z=$.get(J);if(Z)D.deleteBuffer(Z.buffer),$.delete(J)}function M(J,Z){if(J.isInterleavedBufferAttribute)J=J.data;if(J.isGLBufferAttribute){let H=$.get(J);if(!H||H.version<J.version)$.set(J,{buffer:J.buffer,type:J.type,bytesPerElement:J.elementSize,version:J.version});return}let Q=$.get(J);if(Q===void 0)$.set(J,Y(J,Z));else if(Q.version<J.version){if(Q.size!==J.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");X(Q.buffer,J,Z),Q.version=J.version}}return{get:N,remove:K,update:M}}var vJ=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yJ=`#ifdef USE_ALPHAHASH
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
#endif`,bJ=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hJ=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xJ=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gJ=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uJ=`#ifdef USE_AOMAP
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
#endif`,mJ=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pJ=`#ifdef USE_BATCHING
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
#endif`,lJ=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dJ=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cJ=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nJ=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iJ=`#ifdef USE_IRIDESCENCE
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
#endif`,oJ=`#ifdef USE_BUMPMAP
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
#endif`,sJ=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,aJ=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rJ=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tJ=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eJ=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,DQ=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$Q=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,YQ=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,XQ=`#define PI 3.141592653589793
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
} // validated`,NQ=`vec3 transformedNormal = objectNormal;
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
#endif`,KQ=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,MQ=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,JQ=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,QQ=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ZQ="gl_FragColor = linearToOutputTexel( gl_FragColor );",LQ=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,WQ=`#ifdef USE_ENVMAP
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
#endif`,GQ=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,HQ=`#ifdef USE_ENVMAP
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
#endif`,UQ=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,EQ=`#ifdef USE_ENVMAP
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
#endif`,CQ=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,BQ=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,FQ=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,OQ=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qQ=`#ifdef USE_GRADIENTMAP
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
}`,RQ=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,PQ=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_Q=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,VQ=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,AQ=`#ifdef USE_ENVMAP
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
#endif`,IQ=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zQ=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kQ=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,TQ=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,SQ=`PhysicalMaterial material;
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
#endif`,jQ=`uniform sampler2D dfgLUT;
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
}`,wQ=`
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
#endif`,fQ=`#if defined( RE_IndirectDiffuse )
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
#endif`,vQ=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yQ=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,bQ=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hQ=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xQ=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gQ=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uQ=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mQ=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pQ=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lQ=`#if defined( USE_POINTS_UV )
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
#endif`,dQ=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cQ=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nQ=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,iQ=`#if defined( USE_MORPHCOLORS )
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
#endif`,oQ=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sQ=`#ifdef USE_MORPHTARGETS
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
#endif`,aQ=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rQ=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tQ=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eQ=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,DZ=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$Z=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,YZ=`#ifdef USE_NORMALMAP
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
#endif`,XZ=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,NZ=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,KZ=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,MZ=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,JZ=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,QZ=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ZZ=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,LZ=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,WZ=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,GZ=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,HZ=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,UZ=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,EZ=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,CZ=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,BZ=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,FZ=`float getShadowMask() {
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
}`,OZ=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qZ=`#ifdef USE_SKINNING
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
#endif`,RZ=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,PZ=`#ifdef USE_SKINNING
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
#endif`,_Z=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,VZ=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,AZ=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,IZ=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zZ=`#ifdef USE_TRANSMISSION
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
#endif`,kZ=`#ifdef USE_TRANSMISSION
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
#endif`,TZ=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SZ=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jZ=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wZ=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fZ=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vZ=`uniform sampler2D t2D;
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
}`,yZ=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bZ=`uniform float backgroundBlurriness;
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
}`,hZ=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xZ=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gZ=`#include <common>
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
}`,uZ=`#if DEPTH_PACKING == 3200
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
}`,mZ=`#define DISTANCE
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
}`,pZ=`#define DISTANCE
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
}`,lZ=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dZ=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cZ=`uniform float scale;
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
}`,nZ=`uniform vec3 diffuse;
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
}`,iZ=`#include <common>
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
}`,oZ=`uniform vec3 diffuse;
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
}`,sZ=`#define LAMBERT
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
}`,aZ=`#define LAMBERT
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
}`,rZ=`#define MATCAP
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
}`,tZ=`#define MATCAP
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
}`,eZ=`#define NORMAL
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
}`,DL=`#define NORMAL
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
}`,$L=`#define PHONG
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
}`,YL=`#define PHONG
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
}`,XL=`#define STANDARD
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
}`,NL=`#define STANDARD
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
}`,KL=`#define TOON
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
}`,ML=`#define TOON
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
}`,JL=`uniform float size;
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
}`,QL=`uniform vec3 diffuse;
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
}`,ZL=`#include <common>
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
}`,LL=`uniform vec3 color;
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
}`,WL=`uniform float rotation;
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
}`,GL=`uniform vec3 diffuse;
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
}`,D3={alphahash_fragment:vJ,alphahash_pars_fragment:yJ,alphamap_fragment:bJ,alphamap_pars_fragment:hJ,alphatest_fragment:xJ,alphatest_pars_fragment:gJ,aomap_fragment:uJ,aomap_pars_fragment:mJ,batching_pars_vertex:pJ,batching_vertex:lJ,begin_vertex:dJ,beginnormal_vertex:cJ,bsdfs:nJ,iridescence_fragment:iJ,bumpmap_pars_fragment:oJ,clipping_planes_fragment:sJ,clipping_planes_pars_fragment:aJ,clipping_planes_pars_vertex:rJ,clipping_planes_vertex:tJ,color_fragment:eJ,color_pars_fragment:DQ,color_pars_vertex:$Q,color_vertex:YQ,common:XQ,defaultnormal_vertex:NQ,displacementmap_pars_vertex:KQ,displacementmap_vertex:MQ,emissivemap_fragment:JQ,emissivemap_pars_fragment:QQ,colorspace_fragment:ZQ,colorspace_pars_fragment:LQ,envmap_fragment:WQ,envmap_common_pars_fragment:GQ,envmap_pars_fragment:HQ,envmap_pars_vertex:UQ,envmap_physical_pars_fragment:AQ,envmap_vertex:EQ,fog_vertex:CQ,fog_pars_vertex:BQ,fog_fragment:FQ,fog_pars_fragment:OQ,gradientmap_pars_fragment:qQ,lightmap_pars_fragment:RQ,lights_lambert_fragment:PQ,lights_lambert_pars_fragment:_Q,lights_pars_begin:VQ,lights_toon_fragment:IQ,lights_toon_pars_fragment:zQ,lights_phong_fragment:kQ,lights_phong_pars_fragment:TQ,lights_physical_fragment:SQ,lights_physical_pars_fragment:jQ,lights_fragment_begin:wQ,lights_fragment_maps:fQ,lights_fragment_end:vQ,lightprobes_pars_fragment:yQ,logdepthbuf_fragment:bQ,logdepthbuf_pars_fragment:hQ,logdepthbuf_pars_vertex:xQ,logdepthbuf_vertex:gQ,map_fragment:uQ,map_pars_fragment:mQ,map_particle_fragment:pQ,map_particle_pars_fragment:lQ,metalnessmap_fragment:dQ,metalnessmap_pars_fragment:cQ,morphinstance_vertex:nQ,morphcolor_vertex:iQ,morphnormal_vertex:oQ,morphtarget_pars_vertex:sQ,morphtarget_vertex:aQ,normal_fragment_begin:rQ,normal_fragment_maps:tQ,normal_pars_fragment:eQ,normal_pars_vertex:DZ,normal_vertex:$Z,normalmap_pars_fragment:YZ,clearcoat_normal_fragment_begin:XZ,clearcoat_normal_fragment_maps:NZ,clearcoat_pars_fragment:KZ,iridescence_pars_fragment:MZ,opaque_fragment:JZ,packing:QZ,premultiplied_alpha_fragment:ZZ,project_vertex:LZ,dithering_fragment:WZ,dithering_pars_fragment:GZ,roughnessmap_fragment:HZ,roughnessmap_pars_fragment:UZ,shadowmap_pars_fragment:EZ,shadowmap_pars_vertex:CZ,shadowmap_vertex:BZ,shadowmask_pars_fragment:FZ,skinbase_vertex:OZ,skinning_pars_vertex:qZ,skinning_vertex:RZ,skinnormal_vertex:PZ,specularmap_fragment:_Z,specularmap_pars_fragment:VZ,tonemapping_fragment:AZ,tonemapping_pars_fragment:IZ,transmission_fragment:zZ,transmission_pars_fragment:kZ,uv_pars_fragment:TZ,uv_pars_vertex:SZ,uv_vertex:jZ,worldpos_vertex:wZ,background_vert:fZ,background_frag:vZ,backgroundCube_vert:yZ,backgroundCube_frag:bZ,cube_vert:hZ,cube_frag:xZ,depth_vert:gZ,depth_frag:uZ,distance_vert:mZ,distance_frag:pZ,equirect_vert:lZ,equirect_frag:dZ,linedashed_vert:cZ,linedashed_frag:nZ,meshbasic_vert:iZ,meshbasic_frag:oZ,meshlambert_vert:sZ,meshlambert_frag:aZ,meshmatcap_vert:rZ,meshmatcap_frag:tZ,meshnormal_vert:eZ,meshnormal_frag:DL,meshphong_vert:$L,meshphong_frag:YL,meshphysical_vert:XL,meshphysical_frag:NL,meshtoon_vert:KL,meshtoon_frag:ML,points_vert:JL,points_frag:QL,shadow_vert:ZL,shadow_frag:LL,sprite_vert:WL,sprite_frag:GL},q7={common:{diffuse:{value:new j7(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new n7},alphaMap:{value:null},alphaMapTransform:{value:new n7},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new n7}},envmap:{envMap:{value:null},envMapRotation:{value:new n7},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new n7}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new n7}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new n7},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new n7},normalScale:{value:new g7(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new n7},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new n7}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new n7}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new n7}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new j7(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new j7(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new n7},alphaTest:{value:0},uvTransform:{value:new n7}},sprite:{diffuse:{value:new j7(16777215)},opacity:{value:1},center:{value:new g7(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new n7},alphaMap:{value:null},alphaMapTransform:{value:new n7},alphaTest:{value:0}}},M0={basic:{uniforms:L5([q7.common,q7.specularmap,q7.envmap,q7.aomap,q7.lightmap,q7.fog]),vertexShader:D3.meshbasic_vert,fragmentShader:D3.meshbasic_frag},lambert:{uniforms:L5([q7.common,q7.specularmap,q7.envmap,q7.aomap,q7.lightmap,q7.emissivemap,q7.bumpmap,q7.normalmap,q7.displacementmap,q7.fog,q7.lights,{emissive:{value:new j7(0)},envMapIntensity:{value:1}}]),vertexShader:D3.meshlambert_vert,fragmentShader:D3.meshlambert_frag},phong:{uniforms:L5([q7.common,q7.specularmap,q7.envmap,q7.aomap,q7.lightmap,q7.emissivemap,q7.bumpmap,q7.normalmap,q7.displacementmap,q7.fog,q7.lights,{emissive:{value:new j7(0)},specular:{value:new j7(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:D3.meshphong_vert,fragmentShader:D3.meshphong_frag},standard:{uniforms:L5([q7.common,q7.envmap,q7.aomap,q7.lightmap,q7.emissivemap,q7.bumpmap,q7.normalmap,q7.displacementmap,q7.roughnessmap,q7.metalnessmap,q7.fog,q7.lights,{emissive:{value:new j7(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:D3.meshphysical_vert,fragmentShader:D3.meshphysical_frag},toon:{uniforms:L5([q7.common,q7.aomap,q7.lightmap,q7.emissivemap,q7.bumpmap,q7.normalmap,q7.displacementmap,q7.gradientmap,q7.fog,q7.lights,{emissive:{value:new j7(0)}}]),vertexShader:D3.meshtoon_vert,fragmentShader:D3.meshtoon_frag},matcap:{uniforms:L5([q7.common,q7.bumpmap,q7.normalmap,q7.displacementmap,q7.fog,{matcap:{value:null}}]),vertexShader:D3.meshmatcap_vert,fragmentShader:D3.meshmatcap_frag},points:{uniforms:L5([q7.points,q7.fog]),vertexShader:D3.points_vert,fragmentShader:D3.points_frag},dashed:{uniforms:L5([q7.common,q7.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:D3.linedashed_vert,fragmentShader:D3.linedashed_frag},depth:{uniforms:L5([q7.common,q7.displacementmap]),vertexShader:D3.depth_vert,fragmentShader:D3.depth_frag},normal:{uniforms:L5([q7.common,q7.bumpmap,q7.normalmap,q7.displacementmap,{opacity:{value:1}}]),vertexShader:D3.meshnormal_vert,fragmentShader:D3.meshnormal_frag},sprite:{uniforms:L5([q7.sprite,q7.fog]),vertexShader:D3.sprite_vert,fragmentShader:D3.sprite_frag},background:{uniforms:{uvTransform:{value:new n7},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:D3.background_vert,fragmentShader:D3.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new n7}},vertexShader:D3.backgroundCube_vert,fragmentShader:D3.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:D3.cube_vert,fragmentShader:D3.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:D3.equirect_vert,fragmentShader:D3.equirect_frag},distance:{uniforms:L5([q7.common,q7.displacementmap,{referencePosition:{value:new a},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:D3.distance_vert,fragmentShader:D3.distance_frag},shadow:{uniforms:L5([q7.lights,q7.fog,{color:{value:new j7(0)},opacity:{value:1}}]),vertexShader:D3.shadow_vert,fragmentShader:D3.shadow_frag}};M0.physical={uniforms:L5([M0.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new n7},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new n7},clearcoatNormalScale:{value:new g7(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new n7},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new n7},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new n7},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new n7},sheen:{value:0},sheenColor:{value:new j7(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new n7},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new n7},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new n7},transmissionSamplerSize:{value:new g7},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new n7},attenuationDistance:{value:0},attenuationColor:{value:new j7(0)},specularColor:{value:new j7(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new n7},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new n7},anisotropyVector:{value:new g7},anisotropyMap:{value:null},anisotropyMapTransform:{value:new n7}}]),vertexShader:D3.meshphysical_vert,fragmentShader:D3.meshphysical_frag};var J$={r:0,b:0,g:0},HL=new h7,s1=new n7;s1.set(-1,0,0,0,1,0,0,0,1);function UL(D,$,Y,X,N,K){let M=new j7(0),J=N===!0?0:1,Z,Q,H=null,G=0,W=null;function E(B){let V=B.isScene===!0?B.background:null;if(V&&V.isTexture){let O=B.backgroundBlurriness>0;V=$.get(V,O)}return V}function F(B){let V=!1,O=E(B);if(O===null)C(M,J);else if(O&&O.isColor)C(O,1),V=!0;let k=D.xr.getEnvironmentBlendMode();if(k==="additive")Y.buffers.color.setClear(0,0,0,1,K);else if(k==="alpha-blend")Y.buffers.color.setClear(0,0,0,0,K);if(D.autoClear||V)Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),D.clear(D.autoClearColor,D.autoClearDepth,D.autoClearStencil)}function R(B,V){let O=E(V);if(O&&O.isCubeTexture){if(Q===void 0)Q=new Z3(new D4(1,1,1),new A3({name:"BackgroundCubeMaterial",uniforms:C2(M0.backgroundCube.uniforms),vertexShader:M0.backgroundCube.vertexShader,fragmentShader:M0.backgroundCube.fragmentShader,side:Q5,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Q.geometry.deleteAttribute("normal"),Q.geometry.deleteAttribute("uv"),Q.onBeforeRender=function(k,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(Q.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),X.update(Q);if(Q.material.uniforms.envMap.value=O,Q.material.uniforms.backgroundBlurriness.value=V.backgroundBlurriness,Q.material.uniforms.backgroundIntensity.value=V.backgroundIntensity,Q.material.uniforms.backgroundRotation.value.setFromMatrix4(HL.makeRotationFromEuler(V.backgroundRotation)).transpose(),O.isRenderTargetTexture===!1)Q.material.uniforms.backgroundRotation.value.premultiply(s1);if(Q.material.toneMapped=N3.getTransfer(O.colorSpace)!==O3,H!==O||G!==O.version||W!==D.toneMapping)Q.material.needsUpdate=!0,H=O,G=O.version,W=D.toneMapping;Q.layers.enableAll(),B.unshift(Q,Q.geometry,Q.material,0,0,null)}else if(O&&O.isTexture){if(Z===void 0)Z=new Z3(new E2(2,2),new A3({name:"BackgroundMaterial",uniforms:C2(M0.background.uniforms),vertexShader:M0.background.vertexShader,fragmentShader:M0.background.fragmentShader,side:s2,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Z.geometry.deleteAttribute("normal"),Object.defineProperty(Z.material,"map",{get:function(){return this.uniforms.t2D.value}}),X.update(Z);if(Z.material.uniforms.t2D.value=O,Z.material.uniforms.backgroundIntensity.value=V.backgroundIntensity,Z.material.toneMapped=N3.getTransfer(O.colorSpace)!==O3,O.matrixAutoUpdate===!0)O.updateMatrix();if(Z.material.uniforms.uvTransform.value.copy(O.matrix),H!==O||G!==O.version||W!==D.toneMapping)Z.material.needsUpdate=!0,H=O,G=O.version,W=D.toneMapping;Z.layers.enableAll(),B.unshift(Z,Z.geometry,Z.material,0,0,null)}}function C(B,V){B.getRGB(J$,OX(D)),Y.buffers.color.setClear(J$.r,J$.g,J$.b,V,K)}function U(){if(Q!==void 0)Q.geometry.dispose(),Q.material.dispose(),Q=void 0;if(Z!==void 0)Z.geometry.dispose(),Z.material.dispose(),Z=void 0}return{getClearColor:function(){return M},setClearColor:function(B,V=1){M.set(B),J=V,C(M,J)},getClearAlpha:function(){return J},setClearAlpha:function(B){J=B,C(M,J)},render:F,addToRenderList:R,dispose:U}}function EL(D,$){let Y=D.getParameter(D.MAX_VERTEX_ATTRIBS),X={},N=W(null),K=N,M=!1;function J(_,j,f,S,h){let v=!1,u=G(_,S,f,j);if(K!==u)K=u,Q(K.object);if(v=E(_,S,f,h),v)F(_,S,f,h);if(h!==null)$.update(h,D.ELEMENT_ARRAY_BUFFER);if(v||M){if(M=!1,O(_,j,f,S),h!==null)D.bindBuffer(D.ELEMENT_ARRAY_BUFFER,$.get(h).buffer)}}function Z(){return D.createVertexArray()}function Q(_){return D.bindVertexArray(_)}function H(_){return D.deleteVertexArray(_)}function G(_,j,f,S){let h=S.wireframe===!0,v=X[j.id];if(v===void 0)v={},X[j.id]=v;let u=_.isInstancedMesh===!0?_.id:0,$6=v[u];if($6===void 0)$6={},v[u]=$6;let d=$6[f.id];if(d===void 0)d={},$6[f.id]=d;let r=d[h];if(r===void 0)r=W(Z()),d[h]=r;return r}function W(_){let j=[],f=[],S=[];for(let h=0;h<Y;h++)j[h]=0,f[h]=0,S[h]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:f,attributeDivisors:S,object:_,attributes:{},index:null}}function E(_,j,f,S){let h=K.attributes,v=j.attributes,u=0,$6=f.getAttributes();for(let d in $6)if($6[d].location>=0){let q=h[d],x=v[d];if(x===void 0){if(d==="instanceMatrix"&&_.instanceMatrix)x=_.instanceMatrix;if(d==="instanceColor"&&_.instanceColor)x=_.instanceColor}if(q===void 0)return!0;if(q.attribute!==x)return!0;if(x&&q.data!==x.data)return!0;u++}if(K.attributesNum!==u)return!0;if(K.index!==S)return!0;return!1}function F(_,j,f,S){let h={},v=j.attributes,u=0,$6=f.getAttributes();for(let d in $6)if($6[d].location>=0){let q=v[d];if(q===void 0){if(d==="instanceMatrix"&&_.instanceMatrix)q=_.instanceMatrix;if(d==="instanceColor"&&_.instanceColor)q=_.instanceColor}let x={};if(x.attribute=q,q&&q.data)x.data=q.data;h[d]=x,u++}K.attributes=h,K.attributesNum=u,K.index=S}function R(){let _=K.newAttributes;for(let j=0,f=_.length;j<f;j++)_[j]=0}function C(_){U(_,0)}function U(_,j){let{newAttributes:f,enabledAttributes:S,attributeDivisors:h}=K;if(f[_]=1,S[_]===0)D.enableVertexAttribArray(_),S[_]=1;if(h[_]!==j)D.vertexAttribDivisor(_,j),h[_]=j}function B(){let{newAttributes:_,enabledAttributes:j}=K;for(let f=0,S=j.length;f<S;f++)if(j[f]!==_[f])D.disableVertexAttribArray(f),j[f]=0}function V(_,j,f,S,h,v,u){if(u===!0)D.vertexAttribIPointer(_,j,f,h,v);else D.vertexAttribPointer(_,j,f,S,h,v)}function O(_,j,f,S){R();let h=S.attributes,v=f.getAttributes(),u=j.defaultAttributeValues;for(let $6 in v){let d=v[$6];if(d.location>=0){let r=h[$6];if(r===void 0){if($6==="instanceMatrix"&&_.instanceMatrix)r=_.instanceMatrix;if($6==="instanceColor"&&_.instanceColor)r=_.instanceColor}if(r!==void 0){let{normalized:q,itemSize:x}=r,g=$.get(r);if(g===void 0)continue;let{buffer:y,type:o,bytesPerElement:A6}=g,E6=o===D.INT||o===D.UNSIGNED_INT||r.gpuType===AY;if(r.isInterleavedBufferAttribute){let X6=r.data,N6=X6.isInterleavedBuffer===!0?X6.stride:X6.itemSize,e=r.offset;if(X6.isInstancedInterleavedBuffer||X6.isInstancedBufferAttribute){for(let p=0;p<d.locationSize;p++)U(d.location+p,X6.meshPerAttribute);if(_.isInstancedMesh!==!0&&S._maxInstanceCount===void 0)S._maxInstanceCount=X6.meshPerAttribute*X6.count}else for(let p=0;p<d.locationSize;p++)C(d.location+p);D.bindBuffer(D.ARRAY_BUFFER,y);for(let p=0;p<d.locationSize;p++)V(d.location+p,x/d.locationSize,o,q,N6*A6,(e+x/d.locationSize*p)*A6,E6)}else{if(r.isInstancedBufferAttribute){for(let X6=0;X6<d.locationSize;X6++)U(d.location+X6,r.meshPerAttribute);if(_.isInstancedMesh!==!0&&S._maxInstanceCount===void 0)S._maxInstanceCount=r.meshPerAttribute*r.count}else for(let X6=0;X6<d.locationSize;X6++)C(d.location+X6);D.bindBuffer(D.ARRAY_BUFFER,y);for(let X6=0;X6<d.locationSize;X6++)V(d.location+X6,x/d.locationSize,o,q,x*A6,x/d.locationSize*X6*A6,E6)}}else if(u!==void 0){let q=u[$6];if(q!==void 0)switch(q.length){case 2:D.vertexAttrib2fv(d.location,q);break;case 3:D.vertexAttrib3fv(d.location,q);break;case 4:D.vertexAttrib4fv(d.location,q);break;default:D.vertexAttrib1fv(d.location,q)}}}}B()}function k(){T();for(let _ in X){let j=X[_];for(let f in j){let S=j[f];for(let h in S){let v=S[h];for(let u in v)H(v[u].object),delete v[u];delete S[h]}}delete X[_]}}function P(_){if(X[_.id]===void 0)return;let j=X[_.id];for(let f in j){let S=j[f];for(let h in S){let v=S[h];for(let u in v)H(v[u].object),delete v[u];delete S[h]}}delete X[_.id]}function L(_){for(let j in X){let f=X[j];for(let S in f){let h=f[S];if(h[_.id]===void 0)continue;let v=h[_.id];for(let u in v)H(v[u].object),delete v[u];delete h[_.id]}}}function A(_){for(let j in X){let f=X[j],S=_.isInstancedMesh===!0?_.id:0,h=f[S];if(h===void 0)continue;for(let v in h){let u=h[v];for(let $6 in u)H(u[$6].object),delete u[$6];delete h[v]}if(delete f[S],Object.keys(f).length===0)delete X[j]}}function T(){if(z(),M=!0,K===N)return;K=N,Q(K.object)}function z(){N.geometry=null,N.program=null,N.wireframe=!1}return{setup:J,reset:T,resetDefaultState:z,dispose:k,releaseStatesOfGeometry:P,releaseStatesOfObject:A,releaseStatesOfProgram:L,initAttributes:R,enableAttribute:C,disableUnusedAttributes:B}}function CL(D,$,Y){let X;function N(Z){X=Z}function K(Z,Q){D.drawArrays(X,Z,Q),Y.update(Q,X,1)}function M(Z,Q,H){if(H===0)return;D.drawArraysInstanced(X,Z,Q,H),Y.update(Q,X,H)}function J(Z,Q,H){if(H===0)return;$.get("WEBGL_multi_draw").multiDrawArraysWEBGL(X,Z,0,Q,0,H);let W=0;for(let E=0;E<H;E++)W+=Q[E];Y.update(W,X,1)}this.setMode=N,this.render=K,this.renderInstances=M,this.renderMultiDraw=J}function BL(D,$,Y,X){let N;function K(){if(N!==void 0)return N;if($.has("EXT_texture_filter_anisotropic")===!0){let L=$.get("EXT_texture_filter_anisotropic");N=D.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else N=0;return N}function M(L){if(L!==h3&&X.convert(L)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function J(L){let A=L===$5&&($.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float"));if(L!==j3&&L!==o5&&!A&&X.convert(L)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function Z(L){if(L==="highp"){if(D.getShaderPrecisionFormat(D.VERTEX_SHADER,D.HIGH_FLOAT).precision>0&&D.getShaderPrecisionFormat(D.FRAGMENT_SHADER,D.HIGH_FLOAT).precision>0)return"highp";L="mediump"}if(L==="mediump"){if(D.getShaderPrecisionFormat(D.VERTEX_SHADER,D.MEDIUM_FLOAT).precision>0&&D.getShaderPrecisionFormat(D.FRAGMENT_SHADER,D.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let Q=Y.precision!==void 0?Y.precision:"highp",H=Z(Q);if(H!==Q)b7("WebGLRenderer:",Q,"not supported, using",H,"instead."),Q=H;let G=Y.reversedDepthBuffer===!0&&$.has("EXT_clip_control"),W=Y.logarithmicDepthBuffer===!0&&G===!1;if(Y.reversedDepthBuffer===!0&&G===!1)b7("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(Y.logarithmicDepthBuffer===!0&&G===!0)b7("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let E=D.getParameter(D.MAX_TEXTURE_IMAGE_UNITS),F=D.getParameter(D.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=D.getParameter(D.MAX_TEXTURE_SIZE),C=D.getParameter(D.MAX_CUBE_MAP_TEXTURE_SIZE),U=D.getParameter(D.MAX_VERTEX_ATTRIBS),B=D.getParameter(D.MAX_VERTEX_UNIFORM_VECTORS),V=D.getParameter(D.MAX_VARYING_VECTORS),O=D.getParameter(D.MAX_FRAGMENT_UNIFORM_VECTORS),k=D.getParameter(D.MAX_SAMPLES),P=D.getParameter(D.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:K,getMaxPrecision:Z,textureFormatReadable:M,textureTypeReadable:J,precision:Q,logarithmicDepthBuffer:W,reversedDepthBuffer:G,maxTextures:E,maxVertexTextures:F,maxTextureSize:R,maxCubemapSize:C,maxAttributes:U,maxVertexUniforms:B,maxVaryings:V,maxFragmentUniforms:O,maxSamples:k,samples:P}}function FL(D){let $=this,Y=null,X=0,N=!1,K=!1,M=new Y0,J=new n7,Z={value:null,needsUpdate:!1};this.uniform=Z,this.numPlanes=0,this.numIntersection=0,this.init=function(G,W){let E=G.length!==0||W||X!==0||N;return N=W,X=G.length,E},this.beginShadows=function(){K=!0,H(null)},this.endShadows=function(){K=!1},this.setGlobalState=function(G,W){Y=H(G,W,0)},this.setState=function(G,W,E){let{clippingPlanes:F,clipIntersection:R,clipShadows:C}=G,U=D.get(G);if(!N||F===null||F.length===0||K&&!C)if(K)H(null);else Q();else{let B=K?0:X,V=B*4,O=U.clippingState||null;Z.value=O,O=H(F,W,V,E);for(let k=0;k!==V;++k)O[k]=Y[k];U.clippingState=O,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=B}};function Q(){if(Z.value!==Y)Z.value=Y,Z.needsUpdate=X>0;$.numPlanes=X,$.numIntersection=0}function H(G,W,E,F){let R=G!==null?G.length:0,C=null;if(R!==0){if(C=Z.value,F!==!0||C===null){let U=E+R*4,B=W.matrixWorldInverse;if(J.getNormalMatrix(B),C===null||C.length<U)C=new Float32Array(U);for(let V=0,O=E;V!==R;++V,O+=4)M.copy(G[V]).applyMatrix4(B,J),M.normal.toArray(C,O),C[O+3]=M.constant}Z.value=C,Z.needsUpdate=!0}return $.numPlanes=R,$.numIntersection=0,C}}class L$ extends w3{constructor(D=1,$={}){super(D,D,$);this.isWebGLCubeRenderTarget=!0;let Y={width:D,height:D,depth:1},X=[Y,Y,Y,Y,Y,Y];this.texture=new rD(X),this._setTextureOptions($),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(D,$){this.texture.type=$.type,this.texture.colorSpace=$.colorSpace,this.texture.generateMipmaps=$.generateMipmaps,this.texture.minFilter=$.minFilter,this.texture.magFilter=$.magFilter;let Y={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},X=new D4(5,5,5),N=new A3({name:"CubemapFromEquirect",uniforms:C2(Y.uniforms),vertexShader:Y.vertexShader,fragmentShader:Y.fragmentShader,side:Q5,blending:n5});N.uniforms.tEquirect.value=$;let K=new Z3(X,N),M=$.minFilter;if($.minFilter===Z5)$.minFilter=V3;return new p4(1,10,this).update(D,K),$.minFilter=M,K.geometry.dispose(),K.material.dispose(),this}clear(D,$=!0,Y=!0,X=!0){let N=D.getRenderTarget();for(let K=0;K<6;K++)D.setRenderTarget(this,K),D.clear($,Y,X);D.setRenderTarget(N)}}var z1=256,OL=3,qL=20,a1=256,r1=16,RL=3,PL=new a,_L=new j7;class Z${constructor(D){this._renderer=D,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new p4(1,10,null),this._boxMesh=new Z3(new D4(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(D,$=0,Y=0.1,X=100,N={}){let{size:K=256,position:M=PL}=N,J=this._renderer;this._setSize(K);let Z=this._allocateTarget(),Q=this._getSourceTarget(!0);if($>0)Q.texture.mipmapsAutoUpdate=!1;let{autoClear:H,autoClearColor:G,autoClearDepth:W,autoClearStencil:E}=J,F=D.background;if(J.autoClear=!0,J.autoClearColor=!0,J.autoClearDepth=!0,J.autoClearStencil=!0,F===null)D.background=J.getClearColor(_L);let R=new p4(Y,X,Q);if(R.position.copy(M),R.update(J,D),J.autoClear=H,J.autoClearColor=G,J.autoClearDepth=W,J.autoClearStencil=E,D.background=F,$>0)Q.texture.mipmapsAutoUpdate=!0,this._blur(Z,$);return this._applyPMREM(Z),Z}fromEquirectangular(D,$=null){return this._fromTexture(D,$)}fromCubemap(D,$=null){return this._fromTexture(D,$)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=S1(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=T1(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(D,$){return $>0?1-Math.sqrt(1-D/$):0}_setSize(D){this._cubeSize=Math.max(z1,B1(D))}_fromTexture(D,$){if(D.mapping===j4||D.mapping===a2)this._setSize(D.image.length===0?z1:D.image[0].width||D.image[0].image.width);else this._setSize(D.image.width/4);let Y=$||this._allocateTarget();return this._textureToCubemap(D),this._applyPMREM(Y),Y}_allocateTarget(){let D=this._cubeSize,$=k1(D,!1,!1),Y=Math.log2(D)-OL;for(let X=0;X<=Y;X++)$.texture.mipmaps.push({width:D>>X,height:D>>X});return $.texture.name="PMREM",$.texture.isPMREMTexture=!0,$}_getSourceTarget(D=!1){let $=this._cubeSize,Y=this._sourceTarget;if(Y===null||Y.width!==$||D&&Y.depthBuffer===!1){if(Y!==null)Y.dispose();this._sourceTarget=k1($,!0,D)}return this._sourceTarget}_compileMaterial(D){this._boxMesh.material=D,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(D,$,Y){let X=this._boxMesh,N=this._cubeCamera;X.material=Y,N.renderTarget=D,N.activeMipmapLevel=$;let K=D.width>>$;D.viewport.set(0,0,K,K),N.update(this._renderer,X),D.viewport.set(0,0,D.width,D.height)}_textureToCubemap(D){let $;if(D.mapping===j4||D.mapping===a2){if(this._cubemapMaterial===null)this._cubemapMaterial=S1();$=this._cubemapMaterial,$.uniforms.flipEnvMap.value=D.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=T1();$=this._equirectMaterial}$.uniforms.envMap.value=D,this._renderCube(this._getSourceTarget(),0,$)}_applyPMREM(D){if(this._ggxMaterial===null)this._ggxMaterial=VL(),this._integrationMaterial=AL();let $=this._cubeSize,Y=D.texture.mipmaps.length-1,X=this._ggxMaterial.uniforms;X.envMap.value=this._sourceTarget.texture;let N=this._integrationMaterial.uniforms;N.envMap.value=this._sourceTarget.texture,N.sourceLod.value=Math.log2($/r1);for(let K=0;K<=Y;K++){let M=Z$.lodToRoughness(K,Y);if(K>Y-RL)N.roughness.value=M,this._renderCube(D,K,this._integrationMaterial);else{let J=M>0?Math.log2($)+0.5*Math.log2(6/(a1*Math.pow(M,4)))+0.5:0;X.roughness.value=M,X.lodBias.value=J,this._renderCube(D,K,this._ggxMaterial)}}}_blur(D,$){if(this._blurMaterial===null)this._blurMaterial=IL();let Y=this._blurMaterial,X=Y.uniforms,N=this._sourceTarget;X.sigma.value=Math.min($,Math.PI)/Math.SQRT2,X.envMap.value=N.texture,this._renderCube(D,0,Y),X.envMap.value=D.texture,this._renderCube(N,0,Y)}}function k1(D,$,Y){return new L$(D,{minFilter:Z5,generateMipmaps:$,type:$5,colorSpace:QX,depthBuffer:Y})}function n4(D,$,Y){return new A3({name:D,uniforms:$,vertexShader:D3.cube_vert,fragmentShader:Y,side:Q5,blending:n5,depthTest:!1,depthWrite:!1})}function VL(){return n4("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${a1}u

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
	`)}function AL(){return n4("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:r1}},`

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
	`)}function IL(){return n4("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qL}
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
	`)}function T1(){return n4("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function S1(){return n4("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function zL(D){let $=new WeakMap,Y=new WeakMap,X=null;function N(W,E=!1){if(W===null||W===void 0)return null;if(E)return M(W);return K(W)}function K(W){if(W&&W.isTexture){let E=W.mapping;if(E===vD||E===yD)if($.has(W)){let F=$.get(W).texture;return J(F,W.mapping)}else{let F=W.image;if(F&&F.height>0){let R=new L$(F.height);return R.fromEquirectangularTexture(D,W),$.set(W,R),W.addEventListener("dispose",Q),J(R.texture,W.mapping)}else return null}}return W}function M(W){if(W&&W.isTexture&&W.isPMREMTexture!==!0){let E=W.mapping,F=E===vD||E===yD,R=E===j4||E===a2;if(F||R){let C=Y.get(W),U=C!==void 0?C.texture.pmremVersion:0;if(W.isRenderTargetTexture&&W.pmremVersion!==U){if(X===null)X=new Z$(D);return C=F?X.fromEquirectangular(W,C):X.fromCubemap(W,C),C.texture.pmremVersion=W.pmremVersion,Y.set(W,C),C.texture}else if(C!==void 0)return C.texture;else{let B=W.image;if(F&&B&&B.height>0||R&&B&&Z(B)){if(X===null)X=new Z$(D);return C=F?X.fromEquirectangular(W):X.fromCubemap(W),C.texture.pmremVersion=W.pmremVersion,Y.set(W,C),W.addEventListener("dispose",H),C.texture}else return null}}}return W}function J(W,E){if(E===vD)W.mapping=j4;else if(E===yD)W.mapping=a2;return W}function Z(W){let E=0,F=6;for(let R=0;R<F;R++)if(W[R]!==void 0)E++;return E===F}function Q(W){let E=W.target;E.removeEventListener("dispose",Q);let F=$.get(E);if(F!==void 0)$.delete(E),F.dispose()}function H(W){let E=W.target;E.removeEventListener("dispose",H);let F=Y.get(E);if(F!==void 0)Y.delete(E),F.dispose()}function G(){if($=new WeakMap,Y=new WeakMap,X!==null)X.dispose(),X=null}return{get:N,dispose:G}}function kL(D){let $={};function Y(X){if($[X]!==void 0)return $[X];let N=D.getExtension(X);return $[X]=N,N}return{has:function(X){return Y(X)!==null},init:function(){Y("EXT_color_buffer_float"),Y("WEBGL_clip_cull_distance"),Y("OES_texture_float_linear"),Y("EXT_color_buffer_half_float"),Y("WEBGL_multisampled_render_to_texture"),Y("WEBGL_render_shared_exponent")},get:function(X){let N=Y(X);if(N===null)A4("WebGLRenderer: "+X+" extension not supported.");return N}}}function TL(D,$,Y,X){let N={},K=new WeakMap,M=new FinalizationRegistry((F)=>delete N[F]);function J(F){Z(F.target)}function Z(F){if(F.index!==null)$.remove(F.index);for(let C in F.attributes)$.remove(F.attributes[C]);F.removeEventListener("dispose",J),delete N[F.id],M.unregister(F);let R=K.get(F);if(R)$.remove(R),K.delete(F);if(X.releaseStatesOfGeometry(F),F.isInstancedBufferGeometry===!0)delete F._maxInstanceCount;Y.memory.geometries--}function Q(F,R){if(N[R.id]!==void 0)return R;return R.addEventListener("dispose",J),N[R.id]=new WeakRef(R),M.register(R,R.id,R),Y.memory.geometries++,R}function H(F){let R=F.attributes;for(let C in R)$.update(R[C],D.ARRAY_BUFFER)}function G(F){let R=F.index,C=F.attributes.position,U=0;if(C===void 0)return;let B=R!==null?R.array.length:C.array.length/3-1,O=new(C.count>=65535?nD:e2)(Math.ceil(B/3)*6,1),k=O.array;if(R!==null){let L=R.array;U=R.version;for(let A=0,T=0;A<B;A+=3){let z=L[A+0],_=L[A+1],j=L[A+2];k[T++]=z,k[T++]=_,k[T++]=_,k[T++]=j,k[T++]=j,k[T++]=z}}else{U=C.version;for(let L=0,A=0;L<B;L+=3){let T=L+0,z=L+1,_=L+2;k[A++]=T,k[A++]=z,k[A++]=z,k[A++]=_,k[A++]=_,k[A++]=T}}O.version=U;let P=K.get(F);if(P)$.remove(P);K.set(F,O)}function W(F){let R=K.get(F);if(R){let C=F.index;if(C!==null){if(R.version<C.version)G(F)}}else G(F);return K.get(F)}function E(){for(let F in N){let R=N[F].deref();if(R!==void 0)Z(R)}}return{get:Q,update:H,getWireframeAttribute:W,dispose:E}}function SL(D,$,Y){let X;function N(G){X=G}let K,M;function J(G){K=G.type,M=G.bytesPerElement}function Z(G,W){D.drawElements(X,W,K,G*M),Y.update(W,X,1)}function Q(G,W,E){if(E===0)return;D.drawElementsInstanced(X,W,K,G*M,E),Y.update(W,X,E)}function H(G,W,E){if(E===0)return;$.get("WEBGL_multi_draw").multiDrawElementsWEBGL(X,W,0,K,G,0,E);let R=0;for(let C=0;C<E;C++)R+=W[C];Y.update(R,X,1)}this.setMode=N,this.setIndex=J,this.render=Z,this.renderInstances=Q,this.renderMultiDraw=H}function jL(D){let $={geometries:0,textures:0},Y={frame:0,calls:0,triangles:0,points:0,lines:0};function X(K,M,J){switch(Y.calls++,M){case D.TRIANGLES:Y.triangles+=J*(K/3);break;case D.LINES:Y.lines+=J*(K/2);break;case D.LINE_STRIP:Y.lines+=J*(K-1);break;case D.LINE_LOOP:Y.lines+=J*K;break;case D.POINTS:Y.points+=J*K;break;default:l7("WebGLInfo: Unknown draw mode:",M);break}}function N(){Y.calls=0,Y.triangles=0,Y.points=0,Y.lines=0}return{memory:$,render:Y,programs:null,autoReset:!0,reset:N,update:X}}function wL(D,$,Y){let X=new WeakMap,N=new E3;function K(M,J,Z){let Q=M.morphTargetInfluences,H=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,G=H!==void 0?H.length:0,W=X.get(J);if(W===void 0||W.count!==G){let T=function(){L.dispose(),X.delete(J),J.removeEventListener("dispose",T)};if(W!==void 0)W.texture.dispose();let E=J.morphAttributes.position!==void 0,F=J.morphAttributes.normal!==void 0,R=J.morphAttributes.color!==void 0,C=J.morphAttributes.position||[],U=J.morphAttributes.normal||[],B=J.morphAttributes.color||[],V=0;if(E===!0)V=1;if(F===!0)V=2;if(R===!0)V=3;let O=J.attributes.position.count*V,k=1;if(O>$.maxTextureSize)k=Math.ceil(O/$.maxTextureSize),O=$.maxTextureSize;let P=new Float32Array(O*k*4*G),L=new dD(P,O,k,G);L.type=o5,L.needsUpdate=!0;let A=V*4;for(let z=0;z<G;z++){let _=C[z],j=U[z],f=B[z],S=O*k*4*z;for(let h=0;h<_.count;h++){let v=h*A;if(E===!0)N.fromBufferAttribute(_,h),P[S+v+0]=N.x,P[S+v+1]=N.y,P[S+v+2]=N.z,P[S+v+3]=0;if(F===!0)N.fromBufferAttribute(j,h),P[S+v+4]=N.x,P[S+v+5]=N.y,P[S+v+6]=N.z,P[S+v+7]=0;if(R===!0)N.fromBufferAttribute(f,h),P[S+v+8]=N.x,P[S+v+9]=N.y,P[S+v+10]=N.z,P[S+v+11]=f.itemSize===4?N.w:1}}W={count:G,texture:L,size:new g7(O,k)},X.set(J,W),J.addEventListener("dispose",T)}if(M.isInstancedMesh===!0&&M.morphTexture!==null)Z.getUniforms().setValue(D,"morphTexture",M.morphTexture,Y);else{let E=0;for(let R=0;R<Q.length;R++)E+=Q[R];let F=J.morphTargetsRelative?1:1-E;Z.getUniforms().setValue(D,"morphTargetBaseInfluence",F),Z.getUniforms().setValue(D,"morphTargetInfluences",Q)}Z.getUniforms().setValue(D,"morphTargetsTexture",W.texture,Y),Z.getUniforms().setValue(D,"morphTargetsTextureSize",W.size)}return{update:K}}function fL(D,$,Y,X,N){let K=new WeakMap;function M(Q){let H=N.render.frame,G=Q.geometry,W=$.get(Q,G);if(K.get(W)!==H)$.update(W),K.set(W,H);if(Q.isInstancedMesh){if(Q.hasEventListener("dispose",Z)===!1)Q.addEventListener("dispose",Z);if(K.get(Q)!==H){if(Y.update(Q.instanceMatrix,D.ARRAY_BUFFER),Q.instanceColor!==null)Y.update(Q.instanceColor,D.ARRAY_BUFFER);K.set(Q,H)}}if(Q.isSkinnedMesh){let E=Q.skeleton;if(K.get(E)!==H)E.update(),K.set(E,H)}return W}function J(){K=new WeakMap}function Z(Q){let H=Q.target;if(H.removeEventListener("dispose",Z),X.releaseStatesOfObject(H),Y.remove(H.instanceMatrix),H.instanceColor!==null)Y.remove(H.instanceColor)}return{update:M,dispose:J}}var vL={[qY]:"LINEAR_TONE_MAPPING",[RY]:"REINHARD_TONE_MAPPING",[PY]:"CINEON_TONE_MAPPING",[T4]:"ACES_FILMIC_TONE_MAPPING",[S4]:"AGX_TONE_MAPPING",[VY]:"NEUTRAL_TONE_MAPPING",[_Y]:"CUSTOM_TONE_MAPPING"};function yL(D,$,Y,X,N,K){let M=new w3($,Y,{type:D,depthBuffer:N,stencilBuffer:K,samples:X?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),J=null,Z=null,Q=null,H=new G3;H.setAttribute("position",new Y3([-1,3,0,-1,-1,0,3,-1,0],3)),H.setAttribute("uv",new Y3([0,2,0,0,2,0],2));let G=new qX({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),W=new Z3(H,G),E=new o0(-1,1,1,-1,0,1),F=null,R=null,C=!1,U,B=null,V=[],O=!1;this.setSize=function(k,P){if(M.setSize(k,P),J!==null)J.setSize(k,P);if(Z!==null)Z.setSize(k,P);for(let L=0;L<V.length;L++){let A=V[L];if(A.setSize)A.setSize(k,P)}},this.setEffects=function(k){V=k,O=V.length>0&&V[0].isRenderPass===!0;let{width:P,height:L}=M;if(V.length>0&&J===null)J=new w3(P,L,{type:$5,depthBuffer:!1,stencilBuffer:!1}),Z=new w3(P,L,{type:$5,depthBuffer:!1,stencilBuffer:!1});let A=N===!0&&V.some((T)=>T.needsDepthTexture===!0);if(A!==(M.depthTexture!==null)){if(A===!0&&Q===null){if(Q=new i0(P,L),K===!0)Q.format=d0,Q.type=L2}M.dispose(),M.depthTexture=A?Q:null,M.resolveDepthBuffer=A,M.storeMultisampledDepthBuffer=A}for(let T=0;T<V.length;T++){let z=V[T];if(z.setSize)z.setSize(P,L);if(A&&z.needsDepthTexture===!0&&z.setDepthTexture)z.setDepthTexture(Q)}},this.begin=function(k,P){if(C)return!1;if(k.toneMapping===X0&&V.length===0)return!1;if(B=P,P!==null){let{width:L,height:A}=P;if(M.width!==L||M.height!==A)this.setSize(L,A)}if(O===!1)k.setRenderTarget(M);return U=k.toneMapping,k.toneMapping=X0,!0},this.hasRenderPass=function(){return O},this.end=function(k,P){k.toneMapping=U,C=!0;let L=M,A=J;for(let T=0;T<V.length;T++){let z=V[T];if(z.enabled===!1)continue;if(z.render(k,A,L,P),z.needsSwap!==!1)L=A,A=A===J?Z:J}if(F!==k.outputColorSpace||R!==k.toneMapping){if(F=k.outputColorSpace,R=k.toneMapping,G.defines={},N3.getTransfer(F)===O3)G.defines.SRGB_TRANSFER="";let T=vL[R];if(T)G.defines[T]="";G.needsUpdate=!0}G.uniforms.tDiffuse.value=L.texture,k.setRenderTarget(B),k.render(W,E),B=null,C=!1},this.isCompositing=function(){return C},this.dispose=function(){if(M.dispose(),J!==null)J.dispose();if(Z!==null)Z.dispose();H.dispose(),G.dispose()}}var t1=new D5,e1=new i0(1,1),D9=new tD(1),$9=new dD,Y9=new BX,X9=new rD,j1=[],w1=[],f1=new Float32Array(16),v1=new Float32Array(9),y1=new Float32Array(4);function $4(D,$,Y){let X=D[0];if(X<=0||X>0)return D;let N=$*Y,K=j1[N];if(K===void 0)K=new Float32Array(N),j1[N]=K;if($!==0){X.toArray(K,0);for(let M=1,J=0;M!==$;++M)J+=Y,D[M].toArray(K,J)}return K}function p3(D,$){if(D.length!==$.length)return!1;for(let Y=0,X=D.length;Y<X;Y++)if(D[Y]!==$[Y])return!1;return!0}function l3(D,$){for(let Y=0,X=$.length;Y<X;Y++)D[Y]=$[Y]}function W$(D,$){let Y=w1[$];if(Y===void 0)Y=new Int32Array($),w1[$]=Y;for(let X=0;X!==$;++X)Y[X]=D.allocateTextureUnit();return Y}function bL(D,$){let Y=this.cache;if(Y[0]===$)return;D.uniform1f(this.addr,$),Y[0]=$}function hL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y)D.uniform2f(this.addr,$.x,$.y),Y[0]=$.x,Y[1]=$.y}else{if(p3(Y,$))return;D.uniform2fv(this.addr,$),l3(Y,$)}}function xL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y||Y[2]!==$.z)D.uniform3f(this.addr,$.x,$.y,$.z),Y[0]=$.x,Y[1]=$.y,Y[2]=$.z}else if($.r!==void 0){if(Y[0]!==$.r||Y[1]!==$.g||Y[2]!==$.b)D.uniform3f(this.addr,$.r,$.g,$.b),Y[0]=$.r,Y[1]=$.g,Y[2]=$.b}else{if(p3(Y,$))return;D.uniform3fv(this.addr,$),l3(Y,$)}}function gL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y||Y[2]!==$.z||Y[3]!==$.w)D.uniform4f(this.addr,$.x,$.y,$.z,$.w),Y[0]=$.x,Y[1]=$.y,Y[2]=$.z,Y[3]=$.w}else{if(p3(Y,$))return;D.uniform4fv(this.addr,$),l3(Y,$)}}function uL(D,$){let Y=this.cache,X=$.elements;if(X===void 0){if(p3(Y,$))return;D.uniformMatrix2fv(this.addr,!1,$),l3(Y,$)}else{if(p3(Y,X))return;y1.set(X),D.uniformMatrix2fv(this.addr,!1,y1),l3(Y,X)}}function mL(D,$){let Y=this.cache,X=$.elements;if(X===void 0){if(p3(Y,$))return;D.uniformMatrix3fv(this.addr,!1,$),l3(Y,$)}else{if(p3(Y,X))return;v1.set(X),D.uniformMatrix3fv(this.addr,!1,v1),l3(Y,X)}}function pL(D,$){let Y=this.cache,X=$.elements;if(X===void 0){if(p3(Y,$))return;D.uniformMatrix4fv(this.addr,!1,$),l3(Y,$)}else{if(p3(Y,X))return;f1.set(X),D.uniformMatrix4fv(this.addr,!1,f1),l3(Y,X)}}function lL(D,$){let Y=this.cache;if(Y[0]===$)return;D.uniform1i(this.addr,$),Y[0]=$}function dL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y)D.uniform2i(this.addr,$.x,$.y),Y[0]=$.x,Y[1]=$.y}else{if(p3(Y,$))return;D.uniform2iv(this.addr,$),l3(Y,$)}}function cL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y||Y[2]!==$.z)D.uniform3i(this.addr,$.x,$.y,$.z),Y[0]=$.x,Y[1]=$.y,Y[2]=$.z}else{if(p3(Y,$))return;D.uniform3iv(this.addr,$),l3(Y,$)}}function nL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y||Y[2]!==$.z||Y[3]!==$.w)D.uniform4i(this.addr,$.x,$.y,$.z,$.w),Y[0]=$.x,Y[1]=$.y,Y[2]=$.z,Y[3]=$.w}else{if(p3(Y,$))return;D.uniform4iv(this.addr,$),l3(Y,$)}}function iL(D,$){let Y=this.cache;if(Y[0]===$)return;D.uniform1ui(this.addr,$),Y[0]=$}function oL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y)D.uniform2ui(this.addr,$.x,$.y),Y[0]=$.x,Y[1]=$.y}else{if(p3(Y,$))return;D.uniform2uiv(this.addr,$),l3(Y,$)}}function sL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y||Y[2]!==$.z)D.uniform3ui(this.addr,$.x,$.y,$.z),Y[0]=$.x,Y[1]=$.y,Y[2]=$.z}else{if(p3(Y,$))return;D.uniform3uiv(this.addr,$),l3(Y,$)}}function aL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y||Y[2]!==$.z||Y[3]!==$.w)D.uniform4ui(this.addr,$.x,$.y,$.z,$.w),Y[0]=$.x,Y[1]=$.y,Y[2]=$.z,Y[3]=$.w}else{if(p3(Y,$))return;D.uniform4uiv(this.addr,$),l3(Y,$)}}function G$(D){if(D.version===0)D.compareFunction=GX,D.needsUpdate=!0;return D}function rL(D,$,Y){let X=this.cache,N=Y.allocateTextureUnit();if(X[0]!==N)D.uniform1i(this.addr,N),X[0]=N;let K;if(this.type===D.SAMPLER_2D_SHADOW)K=G$(e1);else K=t1;Y.setTexture2D($||K,N)}function tL(D,$,Y){let X=this.cache,N=Y.allocateTextureUnit();if(X[0]!==N)D.uniform1i(this.addr,N),X[0]=N;Y.setTexture3D($||Y9,N)}function eL(D,$,Y){let X=this.cache,N=Y.allocateTextureUnit();if(X[0]!==N)D.uniform1i(this.addr,N),X[0]=N;let K;if(this.type===D.SAMPLER_CUBE_SHADOW)K=G$(D9);else K=X9;Y.setTextureCube($||K,N)}function DW(D,$,Y){let X=this.cache,N=Y.allocateTextureUnit();if(X[0]!==N)D.uniform1i(this.addr,N),X[0]=N;Y.setTexture2DArray($||$9,N)}function $W(D){switch(D){case 5126:return bL;case 35664:return hL;case 35665:return xL;case 35666:return gL;case 35674:return uL;case 35675:return mL;case 35676:return pL;case 5124:case 35670:return lL;case 35667:case 35671:return dL;case 35668:case 35672:return cL;case 35669:case 35673:return nL;case 5125:return iL;case 36294:return oL;case 36295:return sL;case 36296:return aL;case 35678:case 36198:case 36298:case 36306:case 35682:return rL;case 35679:case 36299:case 36307:return tL;case 35680:case 36300:case 36308:case 36293:return eL;case 36289:case 36303:case 36311:case 36292:return DW}}function YW(D,$){D.uniform1fv(this.addr,$)}function XW(D,$){let Y=$4($,this.size,2);D.uniform2fv(this.addr,Y)}function NW(D,$){let Y=$4($,this.size,3);D.uniform3fv(this.addr,Y)}function KW(D,$){let Y=$4($,this.size,4);D.uniform4fv(this.addr,Y)}function MW(D,$){let Y=$4($,this.size,4);D.uniformMatrix2fv(this.addr,!1,Y)}function JW(D,$){let Y=$4($,this.size,9);D.uniformMatrix3fv(this.addr,!1,Y)}function QW(D,$){let Y=$4($,this.size,16);D.uniformMatrix4fv(this.addr,!1,Y)}function ZW(D,$){D.uniform1iv(this.addr,$)}function LW(D,$){D.uniform2iv(this.addr,$)}function WW(D,$){D.uniform3iv(this.addr,$)}function GW(D,$){D.uniform4iv(this.addr,$)}function HW(D,$){D.uniform1uiv(this.addr,$)}function UW(D,$){D.uniform2uiv(this.addr,$)}function EW(D,$){D.uniform3uiv(this.addr,$)}function CW(D,$){D.uniform4uiv(this.addr,$)}function BW(D,$,Y){let X=this.cache,N=$.length,K=W$(Y,N);if(!p3(X,K))D.uniform1iv(this.addr,K),l3(X,K);let M;if(this.type===D.SAMPLER_2D_SHADOW)M=G$(e1);else M=t1;for(let J=0;J!==N;++J)Y.setTexture2D($[J]||M,K[J])}function FW(D,$,Y){let X=this.cache,N=$.length,K=W$(Y,N);if(!p3(X,K))D.uniform1iv(this.addr,K),l3(X,K);for(let M=0;M!==N;++M)Y.setTexture3D($[M]||Y9,K[M])}function OW(D,$,Y){let X=this.cache,N=$.length,K=W$(Y,N);if(!p3(X,K))D.uniform1iv(this.addr,K),l3(X,K);let M;if(this.type===D.SAMPLER_CUBE_SHADOW)M=G$(D9);else M=X9;for(let J=0;J!==N;++J)Y.setTextureCube($[J]||M,K[J])}function qW(D,$,Y){let X=this.cache,N=$.length,K=W$(Y,N);if(!p3(X,K))D.uniform1iv(this.addr,K),l3(X,K);for(let M=0;M!==N;++M)Y.setTexture2DArray($[M]||$9,K[M])}function RW(D){switch(D){case 5126:return YW;case 35664:return XW;case 35665:return NW;case 35666:return KW;case 35674:return MW;case 35675:return JW;case 35676:return QW;case 5124:case 35670:return ZW;case 35667:case 35671:return LW;case 35668:case 35672:return WW;case 35669:case 35673:return GW;case 5125:return HW;case 36294:return UW;case 36295:return EW;case 36296:return CW;case 35678:case 36198:case 36298:case 36306:case 35682:return BW;case 35679:case 36299:case 36307:return FW;case 35680:case 36300:case 36308:case 36293:return OW;case 36289:case 36303:case 36311:case 36292:return qW}}class N9{constructor(D,$,Y){this.id=D,this.addr=Y,this.cache=[],this.type=$.type,this.setValue=$W($.type)}}class K9{constructor(D,$,Y){this.id=D,this.addr=Y,this.cache=[],this.type=$.type,this.size=$.size,this.setValue=RW($.type)}}class M9{constructor(D){this.id=D,this.seq=[],this.map={}}setValue(D,$,Y){let X=this.seq;for(let N=0,K=X.length;N!==K;++N){let M=X[N];M.setValue(D,$[M.id],Y)}}}var xX=/(\w+)(\])?(\[|\.)?/g;function b1(D,$){D.seq.push($),D.map[$.id]=$}function PW(D,$,Y){let X=D.name,N=X.length;xX.lastIndex=0;while(!0){let K=xX.exec(X),M=xX.lastIndex,J=K[1],Z=K[2]==="]",Q=K[3];if(Z)J=J|0;if(Q===void 0||Q==="["&&M+2===N){b1(Y,Q===void 0?new N9(J,D,$):new K9(J,D,$));break}else{let G=Y.map[J];if(G===void 0)G=new M9(J),b1(Y,G);Y=G}}}class c4{constructor(D,$){this.seq=[],this.map={};let Y=D.getProgramParameter($,D.ACTIVE_UNIFORMS);for(let K=0;K<Y;++K){let M=D.getActiveUniform($,K),J=D.getUniformLocation($,M.name);PW(M,J,this)}let X=[],N=[];for(let K of this.seq)if(K.type===D.SAMPLER_2D_SHADOW||K.type===D.SAMPLER_CUBE_SHADOW||K.type===D.SAMPLER_2D_ARRAY_SHADOW)X.push(K);else N.push(K);if(X.length>0)this.seq=X.concat(N)}setValue(D,$,Y,X){let N=this.map[$];if(N!==void 0)N.setValue(D,Y,X)}setOptional(D,$,Y){let X=$[Y];if(X!==void 0)this.setValue(D,Y,X)}static upload(D,$,Y,X){for(let N=0,K=$.length;N!==K;++N){let M=$[N],J=Y[M.id];if(J.needsUpdate!==!1)M.setValue(D,J.value,X)}}static seqWithValue(D,$){let Y=[];for(let X=0,N=D.length;X!==N;++X){let K=D[X];if(K.id in $)Y.push(K)}return Y}}function h1(D,$,Y){let X=D.createShader($);return D.shaderSource(X,Y),D.compileShader(X),X}var _W=37297,VW=0;function AW(D,$){let Y=D.split(`
`),X=[],N=Math.max($-6,0),K=Math.min($+6,Y.length);for(let M=N;M<K;M++){let J=M+1;X.push(`${J===$?">":" "} ${J}: ${Y[M]}`)}return X.join(`
`)}var x1=new n7;function IW(D){N3._getMatrix(x1,N3.workingColorSpace,D);let $=`mat3( ${x1.elements.map((Y)=>Y.toFixed(4))} )`;switch(N3.getTransfer(D)){case ZX:return[$,"LinearTransferOETF"];case O3:return[$,"sRGBTransferOETF"];default:return b7("WebGLProgram: Unsupported color space: ",D),[$,"LinearTransferOETF"]}}function g1(D,$,Y){let X=D.getShaderParameter($,D.COMPILE_STATUS),K=(D.getShaderInfoLog($)||"").trim();if(X&&K==="")return"";let M=/ERROR: 0:(\d+)/.exec(K);if(M){let J=parseInt(M[1]);return Y.toUpperCase()+`

`+K+`

`+AW(D.getShaderSource($),J)}else return K}function zW(D,$){let Y=IW($);return[`vec4 ${D}( vec4 value ) {`,`	return ${Y[1]}( vec4( ${Y[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var kW={[qY]:"Linear",[RY]:"Reinhard",[PY]:"Cineon",[T4]:"ACESFilmic",[S4]:"AgX",[VY]:"Neutral",[_Y]:"Custom"};function TW(D,$){let Y=kW[$];if(Y===void 0)return b7("WebGLProgram: Unsupported toneMapping:",$),"vec3 "+D+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+D+"( vec3 color ) { return "+Y+"ToneMapping( color ); }"}var Q$=new a;function SW(){N3.getLuminanceCoefficients(Q$);let D=Q$.x.toFixed(4),$=Q$.y.toFixed(4),Y=Q$.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${D}, ${$}, ${Y} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function jW(D){return[D.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",D.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(d4).join(`
`)}function wW(D){let $=[];for(let Y in D){let X=D[Y];if(X===!1)continue;$.push("#define "+Y+" "+X)}return $.join(`
`)}function fW(D,$){let Y={},X=D.getProgramParameter($,D.ACTIVE_ATTRIBUTES);for(let N=0;N<X;N++){let K=D.getActiveAttrib($,N),M=K.name,J=1;if(K.type===D.FLOAT_MAT2)J=2;if(K.type===D.FLOAT_MAT3)J=3;if(K.type===D.FLOAT_MAT4)J=4;Y[M]={type:K.type,location:D.getAttribLocation($,M),locationSize:J}}return Y}function d4(D){return D!==""}function u1(D,$){let Y=$.numSpotLightShadows+$.numSpotLightMaps-$.numSpotLightShadowsWithMaps;return D.replace(/NUM_SUN_LIGHTS/g,$.numSunLights).replace(/NUM_DIR_LIGHTS/g,$.numDirLights).replace(/NUM_SPOT_LIGHTS/g,$.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,$.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Y).replace(/NUM_RECT_AREA_LIGHTS/g,$.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,$.numPointLights).replace(/NUM_HEMI_LIGHTS/g,$.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,$.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,$.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,$.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,$.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,$.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,$.numLightProbeGrids)}function m1(D,$){return D.replace(/NUM_CLIPPING_PLANES/g,$.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,$.numClippingPlanes-$.numClipIntersection)}var vW=/^[ \t]*#include +<([\w\d./]+)>/gm;function uX(D){return D.replace(vW,yW)}function yW(D,$){let Y=D3[$];if(Y===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+$+">");return uX(Y)}var bW=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function p1(D){return D.replace(bW,hW)}function hW(D,$,Y,X){let N="";for(let K=parseInt($);K<parseInt(Y);K++)N+=X.replace(/\[\s*i\s*\]/g,"[ "+K+" ]").replace(/UNROLLED_LOOP_INDEX/g,K);return N}function l1(D){let $=`precision ${D.precision} float;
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
#define LOW_PRECISION`;return $}var xW={[Z2]:"SHADOWMAP_TYPE_PCF",[o2]:"SHADOWMAP_TYPE_VSM"};function gW(D){return xW[D.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var uW={[a2]:"ENVMAP_MODE_REFRACTION"};function mW(D){if(D.envMap===!1)return"ENVMAP_MODE_REFLECTION";return uW[D.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pW={[sN]:"ENVMAP_BLENDING_MULTIPLY",[aN]:"ENVMAP_BLENDING_MIX",[rN]:"ENVMAP_BLENDING_ADD"};function lW(D){if(D.envMap===!1)return"ENVMAP_BLENDING_NONE";return pW[D.combine]||"ENVMAP_BLENDING_NONE"}function dW(D,$,Y,X){let N=D.getContext(),K=Y.defines,M=Y.vertexShader,J=Y.fragmentShader,Z=gW(Y),Q=Y.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",H=mW(Y),G=lW(Y),W=jW(Y),E=wW(K),F=N.createProgram(),R,C,U=Y.glslVersion?"#version "+Y.glslVersion+`
`:"";if(Y.isRawShaderMaterial){if(R=["#define SHADER_TYPE "+Y.shaderType,"#define SHADER_NAME "+Y.shaderName,E].filter(d4).join(`
`),R.length>0)R+=`
`;if(C=["#define SHADER_TYPE "+Y.shaderType,"#define SHADER_NAME "+Y.shaderName,E].filter(d4).join(`
`),C.length>0)C+=`
`}else R=[l1(Y),"#define SHADER_TYPE "+Y.shaderType,"#define SHADER_NAME "+Y.shaderName,E,Y.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Y.batching?"#define USE_BATCHING":"",Y.batchingColor?"#define USE_BATCHING_COLOR":"",Y.instancing?"#define USE_INSTANCING":"",Y.instancingColor?"#define USE_INSTANCING_COLOR":"",Y.instancingMorph?"#define USE_INSTANCING_MORPH":"",Y.useFog&&Y.fog?"#define USE_FOG":"",Y.useFog&&Y.fogExp2?"#define FOG_EXP2":"",Y.map?"#define USE_MAP":"",Y.envMap?"#define USE_ENVMAP":"",Y.envMap?"#define "+H:"",Y.lightMap?"#define USE_LIGHTMAP":"",Y.aoMap?"#define USE_AOMAP":"",Y.bumpMap?"#define USE_BUMPMAP":"",Y.normalMap?"#define USE_NORMALMAP":"",Y.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Y.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Y.displacementMap?"#define USE_DISPLACEMENTMAP":"",Y.emissiveMap?"#define USE_EMISSIVEMAP":"",Y.anisotropy?"#define USE_ANISOTROPY":"",Y.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Y.clearcoatMap?"#define USE_CLEARCOATMAP":"",Y.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Y.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Y.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",Y.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Y.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Y.specularMap?"#define USE_SPECULARMAP":"",Y.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Y.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Y.roughnessMap?"#define USE_ROUGHNESSMAP":"",Y.metalnessMap?"#define USE_METALNESSMAP":"",Y.alphaMap?"#define USE_ALPHAMAP":"",Y.alphaHash?"#define USE_ALPHAHASH":"",Y.transmission?"#define USE_TRANSMISSION":"",Y.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Y.thicknessMap?"#define USE_THICKNESSMAP":"",Y.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Y.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Y.mapUv?"#define MAP_UV "+Y.mapUv:"",Y.alphaMapUv?"#define ALPHAMAP_UV "+Y.alphaMapUv:"",Y.lightMapUv?"#define LIGHTMAP_UV "+Y.lightMapUv:"",Y.aoMapUv?"#define AOMAP_UV "+Y.aoMapUv:"",Y.emissiveMapUv?"#define EMISSIVEMAP_UV "+Y.emissiveMapUv:"",Y.bumpMapUv?"#define BUMPMAP_UV "+Y.bumpMapUv:"",Y.normalMapUv?"#define NORMALMAP_UV "+Y.normalMapUv:"",Y.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Y.displacementMapUv:"",Y.metalnessMapUv?"#define METALNESSMAP_UV "+Y.metalnessMapUv:"",Y.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Y.roughnessMapUv:"",Y.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Y.anisotropyMapUv:"",Y.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Y.clearcoatMapUv:"",Y.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Y.clearcoatNormalMapUv:"",Y.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Y.clearcoatRoughnessMapUv:"",Y.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+Y.diffuseRoughnessMapUv:"",Y.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Y.iridescenceMapUv:"",Y.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Y.iridescenceThicknessMapUv:"",Y.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Y.sheenColorMapUv:"",Y.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Y.sheenRoughnessMapUv:"",Y.specularMapUv?"#define SPECULARMAP_UV "+Y.specularMapUv:"",Y.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Y.specularColorMapUv:"",Y.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Y.specularIntensityMapUv:"",Y.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Y.transmissionMapUv:"",Y.thicknessMapUv?"#define THICKNESSMAP_UV "+Y.thicknessMapUv:"",Y.vertexTangents&&Y.flatShading===!1?"#define USE_TANGENT":"",Y.vertexNormals?"#define HAS_NORMAL":"",Y.vertexColors?"#define USE_COLOR":"",Y.vertexAlphas?"#define USE_COLOR_ALPHA":"",Y.vertexUv1s?"#define USE_UV1":"",Y.vertexUv2s?"#define USE_UV2":"",Y.vertexUv3s?"#define USE_UV3":"",Y.pointsUvs?"#define USE_POINTS_UV":"",Y.flatShading?"#define FLAT_SHADED":"",Y.skinning?"#define USE_SKINNING":"",Y.morphTargets?"#define USE_MORPHTARGETS":"",Y.morphNormals&&Y.flatShading===!1?"#define USE_MORPHNORMALS":"",Y.morphColors?"#define USE_MORPHCOLORS":"",Y.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Y.morphTextureStride:"",Y.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Y.morphTargetsCount:"",Y.doubleSided?"#define DOUBLE_SIDED":"",Y.flipSided?"#define FLIP_SIDED":"",Y.shadowMapEnabled?"#define USE_SHADOWMAP":"",Y.shadowMapEnabled?"#define "+Z:"",Y.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Y.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Y.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Y.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(d4).join(`
`),C=[l1(Y),"#define SHADER_TYPE "+Y.shaderType,"#define SHADER_NAME "+Y.shaderName,E,Y.useFog&&Y.fog?"#define USE_FOG":"",Y.useFog&&Y.fogExp2?"#define FOG_EXP2":"",Y.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Y.map?"#define USE_MAP":"",Y.matcap?"#define USE_MATCAP":"",Y.envMap?"#define USE_ENVMAP":"",Y.envMap?"#define "+Q:"",Y.envMap?"#define "+H:"",Y.envMap?"#define "+G:"",Y.envMapPMREM?"#define ENVMAP_MAX_LOD "+Y.envMapMaxLod+".0":"",Y.envMapPMREM?"#define ENVMAP_SIZE "+Y.envMapSize+".0":"",Y.lightMap?"#define USE_LIGHTMAP":"",Y.aoMap?"#define USE_AOMAP":"",Y.bumpMap?"#define USE_BUMPMAP":"",Y.normalMap?"#define USE_NORMALMAP":"",Y.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Y.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Y.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",Y.emissiveMap?"#define USE_EMISSIVEMAP":"",Y.anisotropy?"#define USE_ANISOTROPY":"",Y.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Y.clearcoat?"#define USE_CLEARCOAT":"",Y.clearcoatMap?"#define USE_CLEARCOATMAP":"",Y.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Y.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Y.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",Y.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",Y.dispersion?"#define USE_DISPERSION":"",Y.retroreflection?"#define USE_RETROREFLECTION":"",Y.iridescence?"#define USE_IRIDESCENCE":"",Y.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Y.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Y.specularMap?"#define USE_SPECULARMAP":"",Y.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Y.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Y.roughnessMap?"#define USE_ROUGHNESSMAP":"",Y.metalnessMap?"#define USE_METALNESSMAP":"",Y.alphaMap?"#define USE_ALPHAMAP":"",Y.alphaTest?"#define USE_ALPHATEST":"",Y.alphaHash?"#define USE_ALPHAHASH":"",Y.sheen?"#define USE_SHEEN":"",Y.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Y.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Y.transmission?"#define USE_TRANSMISSION":"",Y.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Y.thicknessMap?"#define USE_THICKNESSMAP":"",Y.vertexTangents&&Y.flatShading===!1?"#define USE_TANGENT":"",Y.vertexColors||Y.instancingColor?"#define USE_COLOR":"",Y.vertexAlphas||Y.batchingColor?"#define USE_COLOR_ALPHA":"",Y.vertexUv1s?"#define USE_UV1":"",Y.vertexUv2s?"#define USE_UV2":"",Y.vertexUv3s?"#define USE_UV3":"",Y.pointsUvs?"#define USE_POINTS_UV":"",Y.gradientMap?"#define USE_GRADIENTMAP":"",Y.flatShading?"#define FLAT_SHADED":"",Y.doubleSided?"#define DOUBLE_SIDED":"",Y.flipSided?"#define FLIP_SIDED":"",Y.shadowMapEnabled?"#define USE_SHADOWMAP":"",Y.shadowMapEnabled?"#define "+Z:"",Y.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Y.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Y.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Y.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Y.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Y.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Y.toneMapping!==X0?"#define TONE_MAPPING":"",Y.toneMapping!==X0?D3.tonemapping_pars_fragment:"",Y.toneMapping!==X0?TW("toneMapping",Y.toneMapping):"",Y.dithering?"#define DITHERING":"",Y.opaque?"#define OPAQUE":"",D3.colorspace_pars_fragment,zW("linearToOutputTexel",Y.outputColorSpace),SW(),Y.useDepthPacking?"#define DEPTH_PACKING "+Y.depthPacking:"",`
`].filter(d4).join(`
`);if(M=uX(M),M=u1(M,Y),M=m1(M,Y),J=uX(J),J=u1(J,Y),J=m1(J,Y),M=p1(M),J=p1(J),Y.isRawShaderMaterial!==!0)U=`#version 300 es
`,R=[W,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,C=["#define varying in",Y.glslVersion===HX?"":"layout(location = 0) out highp vec4 pc_fragColor;",Y.glslVersion===HX?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+C;let B=U+R+M,V=U+C+J,O=h1(N,N.VERTEX_SHADER,B),k=h1(N,N.FRAGMENT_SHADER,V);if(N.attachShader(F,O),N.attachShader(F,k),Y.index0AttributeName!==void 0)N.bindAttribLocation(F,0,Y.index0AttributeName);else if(Y.hasPositionAttribute===!0)N.bindAttribLocation(F,0,"position");N.linkProgram(F);function P(z){if(D.debug.checkShaderErrors){let _=N.getProgramInfoLog(F)||"",j=N.getShaderInfoLog(O)||"",f=N.getShaderInfoLog(k)||"",S=_.trim(),h=j.trim(),v=f.trim(),u=!0,$6=!0;if(N.getProgramParameter(F,N.LINK_STATUS)===!1)if(u=!1,typeof D.debug.onShaderError==="function")D.debug.onShaderError(N,F,O,k);else{let d=g1(N,O,"vertex"),r=g1(N,k,"fragment");l7("WebGLProgram: Shader Error "+N.getError()+" - VALIDATE_STATUS "+N.getProgramParameter(F,N.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+S+`
`+d+`
`+r)}else if(S!=="")b7("WebGLProgram: Program Info Log:",S);else if(h===""||v==="")$6=!1;if($6)z.diagnostics={runnable:u,programLog:S,vertexShader:{log:h,prefix:R},fragmentShader:{log:v,prefix:C}}}N.deleteShader(O),N.deleteShader(k),L=new c4(N,F),A=fW(N,F)}let L;this.getUniforms=function(){if(L===void 0)P(this);return L};let A;this.getAttributes=function(){if(A===void 0)P(this);return A};let T=Y.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(T===!1)T=N.getProgramParameter(F,_W);return T},this.destroy=function(){X.releaseStatesOfProgram(this),N.deleteProgram(F),this.program=void 0},this.type=Y.shaderType,this.name=Y.shaderName,this.id=VW++,this.cacheKey=$,this.usedTimes=1,this.program=F,this.vertexShader=O,this.fragmentShader=k,this}var cW=0;class J9{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(D,$,Y){let X=this._getShaderCacheForMaterial(D);if(X.has($)===!1)X.add($),$.usedTimes++;if(X.has(Y)===!1)X.add(Y),Y.usedTimes++;return this}remove(D){let $=this.materialCache.get(D);for(let Y of $)if(Y.usedTimes--,Y.usedTimes===0)this.shaderCache.delete(Y.code);return this.materialCache.delete(D),this}getVertexShaderStage(D){return this._getShaderStage(D.vertexShader)}getFragmentShaderStage(D){return this._getShaderStage(D.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(D){let $=this.materialCache,Y=$.get(D);if(Y===void 0)Y=new Set,$.set(D,Y);return Y}_getShaderStage(D){let $=this.shaderCache,Y=$.get(D);if(Y===void 0)Y=new Q9(D),$.set(D,Y);return Y}}class Q9{constructor(D){this.id=cW++,this.code=D,this.usedTimes=0}}function nW(D){return D===W2||D===mD||D===pD}function iW(D,$,Y,X,N,K){let M=new cD,J=new J9,Z=new Set,Q=[],H=new Map,G=X.logarithmicDepthBuffer,W={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(L){if(Z.add(L),L===0)return"uv";return`uv${L}`}function F(L,A,T,z,_,j){let f=z.fog,S=_.geometry,h=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?z.environment:null,v=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap,u=$.get(L.envMap||h,v),$6=W[L.type],d=X.precision;if(L.precision!==null){if(d=X.getMaxPrecision(L.precision),d!==L.precision)b7("WebGLProgram.getParameters:",L.precision,"not supported, using",d,"instead.")}let r=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,q=r!==void 0?r.length:0,x=0;if(S.morphAttributes.position!==void 0)x=1;if(S.morphAttributes.normal!==void 0)x=2;if(S.morphAttributes.color!==void 0)x=3;let g,y,o,A6;if($6){let i6=M0[$6];g=i6.vertexShader,y=i6.fragmentShader}else{g=L.vertexShader,y=L.fragmentShader;let i6=J.getVertexShaderStage(L),b6=J.getFragmentShaderStage(L);J.update(L,i6,b6),o=i6.id,A6=b6.id}let E6=D.getRenderTarget(),X6=D.state.buffers.depth.getReversed(),N6=_.isInstancedMesh===!0,e=_.isBatchedMesh===!0,p=!!L.map,w6=!!L.matcap,_6=!!u,n6=_6&&u.isPMREMTexture===!0,b=!!L.aoMap,v6=!!L.lightMap,Q6=!!L.bumpMap&&L.wireframe===!1,M6=!!L.normalMap,O6=!!L.displacementMap,C6=!!L.emissiveMap,G6=!!L.metalnessMap,U6=!!L.roughnessMap,m=L.anisotropy>0,j6=L.clearcoat>0,d6=L.diffuseRoughness>0,$7=L.dispersion>0,h6=L.retroreflectivity>0,X7=L.iridescence>0,s6=L.sheen>0,M7=L.transmission>0,Y7=m&&!!L.anisotropyMap,l=j6&&!!L.clearcoatMap,I=j6&&!!L.clearcoatNormalMap,c=j6&&!!L.clearcoatRoughnessMap,D6=d6&&!!L.diffuseRoughnessMap,t=X7&&!!L.iridescenceMap,W6=X7&&!!L.iridescenceThicknessMap,q6=s6&&!!L.sheenColorMap,s=s6&&!!L.sheenRoughnessMap,n=!!L.specularMap,Y6=!!L.specularColorMap,i=!!L.specularIntensityMap,H6=M7&&!!L.transmissionMap,L6=M7&&!!L.thicknessMap,z6=!!L.gradientMap,P6=!!L.alphaMap,B6=L.alphaTest>0,I6=!!L.alphaHash,u6=!!L.extensions,S6=X0;if(L.toneMapped){if(E6===null||E6.isXRRenderTarget===!0)S6=D.toneMapping}let g6=n6?u.isCompressedCubeTexture?u.image[0].mipmaps:u.mipmaps:null,o6={shaderID:$6,shaderType:L.type,shaderName:L.name,vertexShader:g,fragmentShader:y,defines:L.defines,customVertexShaderID:o,customFragmentShaderID:A6,isRawShaderMaterial:L.isRawShaderMaterial===!0,glslVersion:L.glslVersion,precision:d,batching:e,batchingColor:e&&_._colorsTexture!==null,instancing:N6,instancingColor:N6&&_.instanceColor!==null,instancingMorph:N6&&_.morphTexture!==null,outputColorSpace:E6===null?D.outputColorSpace:E6.isXRRenderTarget===!0?E6.texture.colorSpace:N3.workingColorSpace,alphaToCoverage:!!L.alphaToCoverage,map:p,matcap:w6,envMap:_6,envMapMode:_6&&u.mapping,envMapPMREM:n6,envMapMaxLod:n6?g6.length-1:null,envMapSize:n6?g6[0].width:null,aoMap:b,lightMap:v6,bumpMap:Q6,normalMap:M6,displacementMap:O6,emissiveMap:C6,normalMapObjectSpace:M6&&L.normalMapType===J1,normalMapTangentSpace:M6&&L.normalMapType===JX,packedNormalMap:M6&&L.normalMapType===JX&&nW(L.normalMap.format),metalnessMap:G6,roughnessMap:U6,anisotropy:m,anisotropyMap:Y7,clearcoat:j6,clearcoatMap:l,clearcoatNormalMap:I,clearcoatRoughnessMap:c,diffuseRoughness:d6,diffuseRoughnessMap:D6,dispersion:$7,retroreflection:h6,iridescence:X7,iridescenceMap:t,iridescenceThicknessMap:W6,sheen:s6,sheenColorMap:q6,sheenRoughnessMap:s,specularMap:n,specularColorMap:Y6,specularIntensityMap:i,transmission:M7,transmissionMap:H6,thicknessMap:L6,gradientMap:z6,opaque:L.transparent===!1&&L.blending===k4&&L.alphaToCoverage===!1,alphaMap:P6,alphaTest:B6,alphaHash:I6,combine:L.combine,mapUv:p&&E(L.map.channel),aoMapUv:b&&E(L.aoMap.channel),lightMapUv:v6&&E(L.lightMap.channel),bumpMapUv:Q6&&E(L.bumpMap.channel),normalMapUv:M6&&E(L.normalMap.channel),displacementMapUv:O6&&E(L.displacementMap.channel),emissiveMapUv:C6&&E(L.emissiveMap.channel),metalnessMapUv:G6&&E(L.metalnessMap.channel),roughnessMapUv:U6&&E(L.roughnessMap.channel),anisotropyMapUv:Y7&&E(L.anisotropyMap.channel),clearcoatMapUv:l&&E(L.clearcoatMap.channel),clearcoatNormalMapUv:I&&E(L.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:c&&E(L.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:D6&&E(L.diffuseRoughnessMap.channel),iridescenceMapUv:t&&E(L.iridescenceMap.channel),iridescenceThicknessMapUv:W6&&E(L.iridescenceThicknessMap.channel),sheenColorMapUv:q6&&E(L.sheenColorMap.channel),sheenRoughnessMapUv:s&&E(L.sheenRoughnessMap.channel),specularMapUv:n&&E(L.specularMap.channel),specularColorMapUv:Y6&&E(L.specularColorMap.channel),specularIntensityMapUv:i&&E(L.specularIntensityMap.channel),transmissionMapUv:H6&&E(L.transmissionMap.channel),thicknessMapUv:L6&&E(L.thicknessMap.channel),alphaMapUv:P6&&E(L.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(M6||m),vertexNormals:!!S.attributes.normal,vertexColors:L.vertexColors,vertexAlphas:L.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!S.attributes.uv&&(p||P6),fog:!!f,useFog:L.fog===!0,fogExp2:!!f&&f.isFogExp2,flatShading:L.wireframe===!1&&(L.flatShading===!0||S.attributes.normal===void 0&&M6===!1&&(L.isMeshLambertMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isMeshPhysicalMaterial)),sizeAttenuation:L.sizeAttenuation===!0,logarithmicDepthBuffer:G,reversedDepthBuffer:X6,skinning:_.isSkinnedMesh===!0,hasPositionAttribute:S.attributes.position!==void 0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:x,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:j.filter((i6)=>i6.texture!==null).length,numClippingPlanes:K.numPlanes,numClipIntersection:K.numIntersection,dithering:L.dithering,shadowMapEnabled:D.shadowMap.enabled&&T.length>0,shadowMapType:D.shadowMap.type,toneMapping:S6,decodeVideoTexture:p&&L.map.isVideoTexture===!0&&N3.getTransfer(L.map.colorSpace)===O3,decodeVideoTextureEmissive:C6&&L.emissiveMap.isVideoTexture===!0&&N3.getTransfer(L.emissiveMap.colorSpace)===O3,premultipliedAlpha:L.premultipliedAlpha,doubleSided:L.side===b3,flipSided:L.side===Q5,useDepthPacking:L.depthPacking>=0,depthPacking:L.depthPacking||0,index0AttributeName:L.index0AttributeName,extensionClipCullDistance:u6&&L.extensions.clipCullDistance===!0&&Y.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(u6&&L.extensions.multiDraw===!0||e)&&Y.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Y.has("KHR_parallel_shader_compile"),customProgramCacheKey:L.customProgramCacheKey()};return o6.vertexUv1s=Z.has(1),o6.vertexUv2s=Z.has(2),o6.vertexUv3s=Z.has(3),Z.clear(),o6}function R(L){let A=[];if(L.shaderID)A.push(L.shaderID);else A.push(L.customVertexShaderID),A.push(L.customFragmentShaderID);if(L.defines!==void 0)for(let T in L.defines)A.push(T),A.push(L.defines[T]);if(L.isRawShaderMaterial===!1)C(A,L),U(A,L),A.push(D.outputColorSpace);return A.push(L.customProgramCacheKey),A.join()}function C(L,A){L.push(A.precision),L.push(A.outputColorSpace),L.push(A.envMapMode),L.push(A.envMapPMREM),L.push(A.envMapMaxLod),L.push(A.envMapSize),L.push(A.mapUv),L.push(A.alphaMapUv),L.push(A.lightMapUv),L.push(A.aoMapUv),L.push(A.bumpMapUv),L.push(A.normalMapUv),L.push(A.displacementMapUv),L.push(A.emissiveMapUv),L.push(A.metalnessMapUv),L.push(A.roughnessMapUv),L.push(A.anisotropyMapUv),L.push(A.clearcoatMapUv),L.push(A.clearcoatNormalMapUv),L.push(A.clearcoatRoughnessMapUv),L.push(A.diffuseRoughnessMapUv),L.push(A.iridescenceMapUv),L.push(A.iridescenceThicknessMapUv),L.push(A.sheenColorMapUv),L.push(A.sheenRoughnessMapUv),L.push(A.specularMapUv),L.push(A.specularColorMapUv),L.push(A.specularIntensityMapUv),L.push(A.transmissionMapUv),L.push(A.thicknessMapUv),L.push(A.combine),L.push(A.fogExp2),L.push(A.sizeAttenuation),L.push(A.morphTargetsCount),L.push(A.numSunLights),L.push(A.numDirLights),L.push(A.numPointLights),L.push(A.numSpotLights),L.push(A.numSpotLightMaps),L.push(A.numHemiLights),L.push(A.numRectAreaLights),L.push(A.numSunLightShadows),L.push(A.numDirLightShadows),L.push(A.numPointLightShadows),L.push(A.numSpotLightShadows),L.push(A.numSpotLightShadowsWithMaps),L.push(A.numLightProbes),L.push(A.numLightProbeGrids),L.push(A.shadowMapType),L.push(A.toneMapping),L.push(A.numClippingPlanes),L.push(A.numClipIntersection),L.push(A.depthPacking)}function U(L,A){if(M.disableAll(),A.instancing)M.enable(0);if(A.instancingColor)M.enable(1);if(A.instancingMorph)M.enable(2);if(A.matcap)M.enable(3);if(A.envMap)M.enable(4);if(A.normalMapObjectSpace)M.enable(5);if(A.normalMapTangentSpace)M.enable(6);if(A.clearcoat)M.enable(7);if(A.iridescence)M.enable(8);if(A.alphaTest)M.enable(9);if(A.vertexColors)M.enable(10);if(A.vertexAlphas)M.enable(11);if(A.vertexUv1s)M.enable(12);if(A.vertexUv2s)M.enable(13);if(A.vertexUv3s)M.enable(14);if(A.vertexTangents)M.enable(15);if(A.anisotropy)M.enable(16);if(A.alphaHash)M.enable(17);if(A.batching)M.enable(18);if(A.dispersion)M.enable(19);if(A.retroreflection)M.enable(24);if(A.diffuseRoughness)M.enable(25);if(A.batchingColor)M.enable(20);if(A.gradientMap)M.enable(21);if(A.packedNormalMap)M.enable(22);if(A.vertexNormals)M.enable(23);if(L.push(M.mask),M.disableAll(),A.fog)M.enable(0);if(A.useFog)M.enable(1);if(A.flatShading)M.enable(2);if(A.logarithmicDepthBuffer)M.enable(3);if(A.reversedDepthBuffer)M.enable(4);if(A.skinning)M.enable(5);if(A.morphTargets)M.enable(6);if(A.morphNormals)M.enable(7);if(A.morphColors)M.enable(8);if(A.premultipliedAlpha)M.enable(9);if(A.shadowMapEnabled)M.enable(10);if(A.doubleSided)M.enable(11);if(A.flipSided)M.enable(12);if(A.useDepthPacking)M.enable(13);if(A.dithering)M.enable(14);if(A.transmission)M.enable(15);if(A.sheen)M.enable(16);if(A.opaque)M.enable(17);if(A.pointsUvs)M.enable(18);if(A.decodeVideoTexture)M.enable(19);if(A.decodeVideoTextureEmissive)M.enable(20);if(A.alphaToCoverage)M.enable(21);if(A.numLightProbeGrids>0)M.enable(22);if(A.hasPositionAttribute)M.enable(23);L.push(M.mask)}function B(L){let A=W[L.type],T;if(A){let z=M0[A];T=R1.clone(z.uniforms)}else T=L.uniforms;return T}function V(L,A){let T=H.get(A);if(T!==void 0)++T.usedTimes;else T=new dW(D,A,L,N),Q.push(T),H.set(A,T);return T}function O(L){if(--L.usedTimes===0){let A=Q.indexOf(L);Q[A]=Q[Q.length-1],Q.pop(),H.delete(L.cacheKey),L.destroy()}}function k(L){J.remove(L)}function P(){J.dispose()}return{getParameters:F,getProgramCacheKey:R,getUniforms:B,acquireProgram:V,releaseProgram:O,releaseShaderCache:k,programs:Q,dispose:P}}function oW(){let D=new WeakMap;function $(M){return D.has(M)}function Y(M){let J=D.get(M);if(J===void 0)J={},D.set(M,J);return J}function X(M){D.delete(M)}function N(M,J,Z){D.get(M)[J]=Z}function K(){D=new WeakMap}return{has:$,get:Y,remove:X,update:N,dispose:K}}function sW(D,$){if(D.groupOrder!==$.groupOrder)return D.groupOrder-$.groupOrder;else if(D.renderOrder!==$.renderOrder)return D.renderOrder-$.renderOrder;else if(D.material.id!==$.material.id)return D.material.id-$.material.id;else if(D.materialVariant!==$.materialVariant)return D.materialVariant-$.materialVariant;else if(D.z!==$.z)return D.z-$.z;else return D.id-$.id}function d1(D,$){if(D.groupOrder!==$.groupOrder)return D.groupOrder-$.groupOrder;else if(D.renderOrder!==$.renderOrder)return D.renderOrder-$.renderOrder;else if(D.z!==$.z)return $.z-D.z;else return D.id-$.id}function c1(){let D=[],$=0,Y=[],X=[],N=[];function K(){$=0,Y.length=0,X.length=0,N.length=0}function M(W){let E=0;if(W.isInstancedMesh)E+=2;if(W.isSkinnedMesh)E+=1;return E}function J(W,E,F,R,C,U){let B=D[$];if(B===void 0)B={id:W.id,object:W,geometry:E,material:F,materialVariant:M(W),groupOrder:R,renderOrder:W.renderOrder,z:C,group:U},D[$]=B;else B.id=W.id,B.object=W,B.geometry=E,B.material=F,B.materialVariant=M(W),B.groupOrder=R,B.renderOrder=W.renderOrder,B.z=C,B.group=U;return $++,B}function Z(W,E,F,R,C,U,B){if(B.reversedDepth===!0)C=-C;let V=J(W,E,F,R,C,U);if(F.transmission>0)X.push(V);else if(F.transparent===!0)N.push(V);else Y.push(V)}function Q(W,E,F,R,C,U){let B=J(W,E,F,R,C,U);if(F.transmission>0)X.unshift(B);else if(F.transparent===!0)N.unshift(B);else Y.unshift(B)}function H(W,E){if(Y.length>1)Y.sort(W||sW);if(X.length>1)X.sort(E||d1);if(N.length>1)N.sort(E||d1)}function G(){for(let W=$,E=D.length;W<E;W++){let F=D[W];if(F.id===null)break;F.id=null,F.object=null,F.geometry=null,F.material=null,F.group=null}}return{opaque:Y,transmissive:X,transparent:N,init:K,push:Z,unshift:Q,finish:G,sort:H}}function aW(){let D=new WeakMap;function $(X,N){let K=D.get(X),M;if(K===void 0)M=new c1,D.set(X,[M]);else if(N>=K.length)M=new c1,K.push(M);else M=K[N];return M}function Y(){D=new WeakMap}return{get:$,dispose:Y}}function rW(){let D={};return{get:function($){if(D[$.id]!==void 0)return D[$.id];let Y;switch($.type){case"SunLight":case"DirectionalLight":Y={direction:new a,color:new j7};break;case"SpotLight":Y={position:new a,direction:new a,color:new j7,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Y={position:new a,color:new j7,distance:0,decay:0};break;case"HemisphereLight":Y={direction:new a,skyColor:new j7,groundColor:new j7};break;case"RectAreaLight":Y={color:new j7,position:new a,halfWidth:new a,halfHeight:new a};break}return D[$.id]=Y,Y}}}function tW(){let D={};return{get:function($){if(D[$.id]!==void 0)return D[$.id];let Y;switch($.type){case"SunLight":case"DirectionalLight":Y={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new g7};break;case"SpotLight":Y={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new g7};break;case"PointLight":Y={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new g7,shadowCameraNear:1,shadowCameraFar:1000};break}return D[$.id]=Y,Y}}}var eW=0;function DG(D,$){return($.castShadow?2:0)-(D.castShadow?2:0)+($.map?1:0)-(D.map?1:0)}function $G(D){let $=new rW,Y=tW(),X={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let Q=0;Q<9;Q++)X.probe.push(new a);let N=new a,K=new h7,M=new h7;function J(Q){let H=0,G=0,W=0;for(let j=0;j<9;j++)X.probe[j].set(0,0,0);let E=0,F=0,R=0,C=0,U=0,B=0,V=0,O=0,k=0,P=0,L=0,A=0,T=0,z=0;Q.sort(DG);for(let j=0,f=Q.length;j<f;j++){let S=Q[j],h=S.color,v=S.intensity,u=S.distance,$6=null;if(S.shadow&&S.shadow.map)if(S.shadow.map.texture.format===W2)$6=S.shadow.map.texture;else $6=S.shadow.map.depthTexture||S.shadow.map.texture;if(S.isAmbientLight)H+=h.r*v,G+=h.g*v,W+=h.b*v;else if(S.isLightProbe){for(let d=0;d<9;d++)X.probe[d].addScaledVector(S.sh.coefficients[d],v);z++}else if(S.isSunLight){let d=$.get(S);if(d.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let r=S.shadow,q=Y.get(S);q.shadowIntensity=r.intensity,q.shadowBias=r.bias,q.shadowNormalBias=r.normalBias,q.shadowRadius=r.radius,q.shadowMapSize.copy(r.mapSize).multiply(r.getFrameExtents()),X.sunShadow[F]=q,X.sunShadowMap[F]=$6;let x=r.getViewportCount();for(let g=0;g<x;g++)X.sunShadowMatrix[R+g]=r.getMatrix(g),X.sunShadowCascade[R+g]=r._cascadeData[g];R+=x,F++}X.sun[E]=d,E++}else if(S.isDirectionalLight){let d=$.get(S);if(d.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let r=S.shadow,q=Y.get(S);q.shadowIntensity=r.intensity,q.shadowBias=r.bias,q.shadowNormalBias=r.normalBias,q.shadowRadius=r.radius,q.shadowMapSize=r.mapSize,X.directionalShadow[C]=q,X.directionalShadowMap[C]=$6,X.directionalShadowMatrix[C]=S.shadow.matrix,k++}X.directional[C]=d,C++}else if(S.isSpotLight){let d=$.get(S);d.position.setFromMatrixPosition(S.matrixWorld),d.color.copy(h).multiplyScalar(v),d.distance=u,d.coneCos=Math.cos(S.angle),d.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),d.decay=S.decay,X.spot[B]=d;let r=S.shadow;if(S.map){if(X.spotLightMap[A]=S.map,A++,r.updateMatrices(S),S.castShadow)T++}if(X.spotLightMatrix[B]=r.matrix,S.castShadow){let q=Y.get(S);q.shadowIntensity=r.intensity,q.shadowBias=r.bias,q.shadowNormalBias=r.normalBias,q.shadowRadius=r.radius,q.shadowMapSize=r.mapSize,X.spotShadow[B]=q,X.spotShadowMap[B]=$6,L++}B++}else if(S.isRectAreaLight){let d=$.get(S);d.color.copy(h).multiplyScalar(v),d.halfWidth.set(S.width*0.5,0,0),d.halfHeight.set(0,S.height*0.5,0),X.rectArea[V]=d,V++}else if(S.isPointLight){let d=$.get(S);if(d.color.copy(S.color).multiplyScalar(S.intensity),d.distance=S.distance,d.decay=S.decay,S.castShadow){let r=S.shadow,q=Y.get(S);q.shadowIntensity=r.intensity,q.shadowBias=r.bias,q.shadowNormalBias=r.normalBias,q.shadowRadius=r.radius,q.shadowMapSize=r.mapSize,q.shadowCameraNear=r.camera.near,q.shadowCameraFar=r.camera.far,X.pointShadow[U]=q,X.pointShadowMap[U]=$6,X.pointShadowMatrix[U]=S.shadow.matrix,P++}X.point[U]=d,U++}else if(S.isHemisphereLight){let d=$.get(S);d.skyColor.copy(S.color).multiplyScalar(v),d.groundColor.copy(S.groundColor).multiplyScalar(v),X.hemi[O]=d,O++}}if(V>0)if(D.has("OES_texture_float_linear")===!0)X.rectAreaLTC1=q7.LTC_FLOAT_1,X.rectAreaLTC2=q7.LTC_FLOAT_2;else X.rectAreaLTC1=q7.LTC_HALF_1,X.rectAreaLTC2=q7.LTC_HALF_2;X.ambient[0]=H,X.ambient[1]=G,X.ambient[2]=W;let _=X.hash;if(_.sunLength!==E||_.directionalLength!==C||_.pointLength!==U||_.spotLength!==B||_.rectAreaLength!==V||_.hemiLength!==O||_.numSunShadows!==F||_.numDirectionalShadows!==k||_.numPointShadows!==P||_.numSpotShadows!==L||_.numSpotMaps!==A||_.numLightProbes!==z)X.sun.length=E,X.directional.length=C,X.spot.length=B,X.rectArea.length=V,X.point.length=U,X.hemi.length=O,X.sunShadow.length=F,X.sunShadowMap.length=F,X.sunShadowMatrix.length=R,X.sunShadowCascade.length=R,X.directionalShadow.length=k,X.directionalShadowMap.length=k,X.directionalShadowMatrix.length=k,X.pointShadow.length=P,X.pointShadowMap.length=P,X.pointShadowMatrix.length=P,X.spotShadow.length=L,X.spotShadowMap.length=L,X.spotLightMatrix.length=L+A-T,X.spotLightMap.length=A,X.numSpotLightShadowsWithMaps=T,X.numLightProbes=z,_.sunLength=E,_.directionalLength=C,_.pointLength=U,_.spotLength=B,_.rectAreaLength=V,_.hemiLength=O,_.numSunShadows=F,_.numDirectionalShadows=k,_.numPointShadows=P,_.numSpotShadows=L,_.numSpotMaps=A,_.numLightProbes=z,X.version=eW++}function Z(Q,H){let G=0,W=0,E=0,F=0,R=0,C=0,U=H.matrixWorldInverse;for(let B=0,V=Q.length;B<V;B++){let O=Q[B];if(O.isSunLight){let k=X.sun[G];k.direction.setFromMatrixPosition(O.matrixWorld),k.direction.transformDirection(U),G++}else if(O.isDirectionalLight){let k=X.directional[W];k.direction.setFromMatrixPosition(O.matrixWorld),N.setFromMatrixPosition(O.target.matrixWorld),k.direction.sub(N),k.direction.transformDirection(U),W++}else if(O.isSpotLight){let k=X.spot[F];k.position.setFromMatrixPosition(O.matrixWorld),k.position.applyMatrix4(U),k.direction.setFromMatrixPosition(O.matrixWorld),N.setFromMatrixPosition(O.target.matrixWorld),k.direction.sub(N),k.direction.transformDirection(U),F++}else if(O.isRectAreaLight){let k=X.rectArea[R];k.position.setFromMatrixPosition(O.matrixWorld),k.position.applyMatrix4(U),M.identity(),K.copy(O.matrixWorld),K.premultiply(U),M.extractRotation(K),k.halfWidth.set(O.width*0.5,0,0),k.halfHeight.set(0,O.height*0.5,0),k.halfWidth.applyMatrix4(M),k.halfHeight.applyMatrix4(M),R++}else if(O.isPointLight){let k=X.point[E];k.position.setFromMatrixPosition(O.matrixWorld),k.position.applyMatrix4(U),E++}else if(O.isHemisphereLight){let k=X.hemi[C];k.direction.setFromMatrixPosition(O.matrixWorld),k.direction.transformDirection(U),C++}}}return{setup:J,setupView:Z,state:X}}function n1(D){let $=new $G(D),Y=[],X=[],N=[];function K(G){H.camera=G,Y.length=0,X.length=0,N.length=0}function M(G){if(G.isLightProbeGrid)N.push(G);else Y.push(G)}function J(G){X.push(G)}function Z(){$.setup(Y),N.sort((G,W)=>G.priority-W.priority||G.id-W.id)}function Q(G){$.setupView(Y,G)}let H={lightsArray:Y,shadowsArray:X,lightProbeGridArray:N,camera:null,lights:$,transmissionRenderTarget:{},textureUnits:0};return{init:K,state:H,setupLights:Z,setupLightsView:Q,pushLight:M,pushShadow:J}}function YG(D){let $=new WeakMap;function Y(N,K=0){let M=$.get(N),J;if(M===void 0)J=new n1(D),$.set(N,[J]);else if(K>=M.length)J=new n1(D),M.push(J);else J=M[K];return J}function X(){$=new WeakMap}return{get:Y,dispose:X}}var XG=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,NG=`uniform sampler2D shadow_pass;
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
}`,KG=[new a(1,0,0),new a(-1,0,0),new a(0,1,0),new a(0,-1,0),new a(0,0,1),new a(0,0,-1)],MG=[new a(0,-1,0),new a(0,-1,0),new a(0,0,1),new a(0,0,-1),new a(0,-1,0),new a(0,-1,0)],i1=new h7,l4=new a,gX=new a;function JG(D,$,Y){let X=new O0,N=new g7,K=new g7,M=new E3,J=new RX,Z=new PX,Q={},H=Y.maxTextureSize,G={[s2]:Q5,[Q5]:s2,[b3]:b3},W=new A3({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new g7},radius:{value:4}},vertexShader:XG,fragmentShader:NG}),E=W.clone();E.defines.HORIZONTAL_PASS=1;let F=new G3;F.setAttribute("position",new T3(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let R=new Z3(F,W),C=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Z2;let U=this.type;this.render=function(P,L,A){if(C.enabled===!1)return;if(C.autoUpdate===!1&&C.needsUpdate===!1)return;if(P.length===0)return;if(this.type===VN)b7("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Z2;let T=D.getRenderTarget(),z=D.getActiveCubeFace(),_=D.getActiveMipmapLevel(),j=D.state;if(j.setBlending(n5),j.buffers.depth.getReversed()===!0)j.buffers.color.setClear(0,0,0,0);else j.buffers.color.setClear(1,1,1,1);j.buffers.depth.setTest(!0),j.setScissorTest(!1);let f=U!==this.type;if(f)L.traverse(function(S){if(S.material)if(Array.isArray(S.material))S.material.forEach((h)=>h.needsUpdate=!0);else S.material.needsUpdate=!0});for(let S=0,h=P.length;S<h;S++){let v=P[S],u=v.shadow;if(u===void 0){b7("WebGLShadowMap:",v,"has no shadow.");continue}if(u.autoUpdate===!1&&u.needsUpdate===!1)continue;N.copy(u.mapSize);let $6=u.getFrameExtents();if(N.multiply($6),K.copy(u.mapSize),N.x>H||N.y>H){if(N.x>H)K.x=Math.floor(H/$6.x),N.x=K.x*$6.x,u.mapSize.x=K.x;if(N.y>H)K.y=Math.floor(H/$6.y),N.y=K.y*$6.y,u.mapSize.y=K.y}let d=D.state.buffers.depth.getReversed();if(u.camera._reversedDepth=d,u.map===null||f===!0){if(u.map!==null){if(u.map.depthTexture!==null)u.map.depthTexture.dispose(),u.map.depthTexture=null;u.map.dispose()}if(this.type===o2){if(v.isPointLight){b7("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}u.map=new w3(N.x,N.y,{format:W2,type:$5,minFilter:V3,magFilter:V3,generateMipmaps:!1}),u.map.texture.name=v.name+".shadowMap",u.map.depthTexture=new i0(N.x,N.y,o5),u.map.depthTexture.name=v.name+".shadowMapDepth",u.map.depthTexture.format=r2,u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=i5,u.map.depthTexture.magFilter=i5}else{if(v.isPointLight)u.map=new L$(N.x),u.map.depthTexture=new tD(N.x,l0);else u.map=new w3(N.x,N.y),u.map.depthTexture=new i0(N.x,N.y,l0);if(u.map.depthTexture.name=v.name+".shadowMap",u.map.depthTexture.format=r2,this.type===Z2)u.map.depthTexture.compareFunction=d?WX:LX,u.map.depthTexture.minFilter=V3,u.map.depthTexture.magFilter=V3;else u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=i5,u.map.depthTexture.magFilter=i5}u.camera.updateProjectionMatrix()}if(u.map.isWebGLCubeRenderTarget!==!0&&(u.map.width!==N.x||u.map.height!==N.y))u.map.setSize(N.x,N.y);let r=u.map.isWebGLCubeRenderTarget?6:u.getViewportCount();if(v.isPointLight!==!0)u.updateMatrices(v,A);let q=(u.camera.layers.mask&4294967294)!==0?u.camera.layers:A.layers;for(let x=0;x<r;x++){let g=u.getCamera(x);if(v.isPointLight){let{camera:y,matrix:o}=u,A6=v.distance||y.far;if(A6!==y.far)y.far=A6,y.updateProjectionMatrix();l4.setFromMatrixPosition(v.matrixWorld),y.position.copy(l4),gX.copy(y.position),gX.add(KG[x]),y.up.copy(MG[x]),y.lookAt(gX),y.updateMatrixWorld(),o.makeTranslation(-l4.x,-l4.y,-l4.z),i1.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),u._frustum.setFromProjectionMatrix(i1,y.coordinateSystem,y.reversedDepth)}if(u.map.isWebGLCubeRenderTarget)D.setRenderTarget(u.map,x),D.clear();else{if(x===0)D.setRenderTarget(u.map),D.clear();let y=u.getViewport(x);M.set(K.x*y.x,K.y*y.y,K.x*y.z,K.y*y.w),j.viewport(M)}X=u.getFrustum(x),O(L,A,g,v,q,this.type)}if(u.isPointLightShadow!==!0&&this.type===o2)B(u,A);u.needsUpdate=!1}U=this.type,C.needsUpdate=!1,D.setRenderTarget(T,z,_)};function B(P,L){let A=$.update(R);if(W.defines.VSM_SAMPLES!==P.blurSamples)W.defines.VSM_SAMPLES=P.blurSamples,E.defines.VSM_SAMPLES=P.blurSamples,W.needsUpdate=!0,E.needsUpdate=!0;if(P.mapPass===null)P.mapPass=new w3(N.x,N.y,{format:W2,type:$5});else if(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)P.mapPass.setSize(P.map.width,P.map.height);W.uniforms.shadow_pass.value=P.map.depthTexture,W.uniforms.resolution.value.set(P.map.width,P.map.height),W.uniforms.radius.value=P.radius,D.setRenderTarget(P.mapPass),D.clear(),D.renderBufferDirect(L,null,A,W,R,null),E.uniforms.shadow_pass.value=P.mapPass.texture,E.uniforms.resolution.value.set(P.map.width,P.map.height),E.uniforms.radius.value=P.radius,D.setRenderTarget(P.map),D.clear(),D.renderBufferDirect(L,null,A,E,R,null)}function V(P,L,A,T){let z=null,_=A.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(_!==void 0)z=_;else if(z=A.isPointLight===!0?Z:J,D.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let j=z.uuid,f=L.uuid,S=Q[j];if(S===void 0)S={},Q[j]=S;let h=S[f];if(h===void 0)h=z.clone(),S[f]=h,L.addEventListener("dispose",k);z=h}if(z.visible=L.visible,z.wireframe=L.wireframe,T===o2)z.side=L.shadowSide!==null?L.shadowSide:L.side;else z.side=L.shadowSide!==null?L.shadowSide:G[L.side];if(z.alphaMap=L.alphaMap,z.alphaTest=L.alphaToCoverage===!0?0.5:L.alphaTest,z.map=L.map,z.clipShadows=L.clipShadows,z.clippingPlanes=L.clippingPlanes,z.clipIntersection=L.clipIntersection,z.displacementMap=L.displacementMap,z.displacementScale=L.displacementScale,z.displacementBias=L.displacementBias,z.wireframeLinewidth=L.wireframeLinewidth,z.linewidth=L.linewidth,A.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let j=D.properties.get(z);j.light=A}return z}function O(P,L,A,T,z,_){if(P.visible===!1)return;if(P.layers.test(z)&&(P.isMesh||P.isLine||P.isPoints)){if((P.castShadow||P.receiveShadow&&_===o2)&&(!P.frustumCulled||P.intersectsFrustum(X))){P.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,P.matrixWorld);let S=$.update(P),h=P.material;if(Array.isArray(h)){let v=S.groups;for(let u=0,$6=v.length;u<$6;u++){let d=v[u],r=h[d.materialIndex];if(r&&r.visible){let q=V(P,r,T,_);P.onBeforeShadow(D,P,L,A,S,q,d),D.renderBufferDirect(A,null,S,q,P,d),P.onAfterShadow(D,P,L,A,S,q,d)}}}else if(h.visible){let v=V(P,h,T,_);P.onBeforeShadow(D,P,L,A,S,v,null),D.renderBufferDirect(A,null,S,v,P,null),P.onAfterShadow(D,P,L,A,S,v,null)}}}let f=P.children;for(let S=0,h=f.length;S<h;S++)O(f[S],L,A,T,z,_)}function k(P){P.target.removeEventListener("dispose",k);for(let A in Q){let T=Q[A],z=P.target.uuid;if(z in T)T[z].dispose(),delete T[z]}}}function QG(D,$){function Y(){let i=!1,H6=new E3,L6=null,z6=new E3(0,0,0,0);return{setMask:function(P6){if(L6!==P6&&!i)D.colorMask(P6,P6,P6,P6),L6=P6},setLocked:function(P6){i=P6},setClear:function(P6,B6,I6,u6,S6){if(S6===!0)P6*=u6,B6*=u6,I6*=u6;if(H6.set(P6,B6,I6,u6),z6.equals(H6)===!1)D.clearColor(P6,B6,I6,u6),z6.copy(H6)},reset:function(){i=!1,L6=null,z6.set(-1,0,0,0)}}}function X(){let i=!1,H6=!1,L6=null,z6=null,P6=null;return{setReversed:function(B6){if(H6!==B6){let I6=$.get("EXT_clip_control");if(B6)I6.clipControlEXT(I6.LOWER_LEFT_EXT,I6.ZERO_TO_ONE_EXT);else I6.clipControlEXT(I6.LOWER_LEFT_EXT,I6.NEGATIVE_ONE_TO_ONE_EXT);H6=B6;let u6=P6;P6=null,this.setClear(u6)}},getReversed:function(){return H6},setTest:function(B6){if(B6)X6(D.DEPTH_TEST);else N6(D.DEPTH_TEST)},setMask:function(B6){if(L6!==B6&&!i)D.depthMask(B6),L6=B6},setFunc:function(B6){if(H6)B6=C1[B6];if(z6!==B6){switch(B6){case pN:D.depthFunc(D.NEVER);break;case lN:D.depthFunc(D.ALWAYS);break;case dN:D.depthFunc(D.LESS);break;case OY:D.depthFunc(D.LEQUAL);break;case cN:D.depthFunc(D.EQUAL);break;case nN:D.depthFunc(D.GEQUAL);break;case iN:D.depthFunc(D.GREATER);break;case oN:D.depthFunc(D.NOTEQUAL);break;default:D.depthFunc(D.LEQUAL)}z6=B6}},setLocked:function(B6){i=B6},setClear:function(B6){if(P6!==B6){if(P6=B6,H6)B6=1-B6;D.clearDepth(B6)}},reset:function(){i=!1,L6=null,z6=null,P6=null,H6=!1}}}function N(){let i=!1,H6=null,L6=null,z6=null,P6=null,B6=null,I6=null,u6=null,S6=null;return{setTest:function(g6){if(!i)if(g6)X6(D.STENCIL_TEST);else N6(D.STENCIL_TEST)},setMask:function(g6){if(H6!==g6&&!i)D.stencilMask(g6),H6=g6},setFunc:function(g6,o6,i6){if(L6!==g6||z6!==o6||P6!==i6)D.stencilFunc(g6,o6,i6),L6=g6,z6=o6,P6=i6},setOp:function(g6,o6,i6){if(B6!==g6||I6!==o6||u6!==i6)D.stencilOp(g6,o6,i6),B6=g6,I6=o6,u6=i6},setLocked:function(g6){i=g6},setClear:function(g6){if(S6!==g6)D.clearStencil(g6),S6=g6},reset:function(){i=!1,H6=null,L6=null,z6=null,P6=null,B6=null,I6=null,u6=null,S6=null}}}let K=new Y,M=new X,J=new N,Z={},Q=new WeakMap,H={},G={},W={},E=new WeakMap,F=[],R=null,C=!1,U=null,B=null,V=null,O=null,k=null,P=null,L=null,A=new j7(0,0,0),T=0,z=!1,_=null,j=null,f=null,S=null,h=null,v=D.getParameter(D.MAX_COMBINED_TEXTURE_IMAGE_UNITS),u=!1,$6=0,d=D.getParameter(D.VERSION);if(d.indexOf("WebGL")!==-1)$6=parseFloat(/^WebGL (\d)/.exec(d)[1]),u=$6>=1;else if(d.indexOf("OpenGL ES")!==-1)$6=parseFloat(/^OpenGL ES (\d)/.exec(d)[1]),u=$6>=2;let r=null,q={},x=D.getParameter(D.SCISSOR_BOX),g=D.getParameter(D.VIEWPORT),y=new E3().fromArray(x),o=new E3().fromArray(g);function A6(i,H6,L6,z6){let P6=new Uint8Array(4),B6=D.createTexture();D.bindTexture(i,B6),D.texParameteri(i,D.TEXTURE_MIN_FILTER,D.NEAREST),D.texParameteri(i,D.TEXTURE_MAG_FILTER,D.NEAREST);for(let I6=0;I6<L6;I6++)if(i===D.TEXTURE_3D||i===D.TEXTURE_2D_ARRAY)D.texImage3D(H6,0,D.RGBA,1,1,z6,0,D.RGBA,D.UNSIGNED_BYTE,P6);else D.texImage2D(H6+I6,0,D.RGBA,1,1,0,D.RGBA,D.UNSIGNED_BYTE,P6);return B6}let E6={};E6[D.TEXTURE_2D]=A6(D.TEXTURE_2D,D.TEXTURE_2D,1),E6[D.TEXTURE_CUBE_MAP]=A6(D.TEXTURE_CUBE_MAP,D.TEXTURE_CUBE_MAP_POSITIVE_X,6),E6[D.TEXTURE_2D_ARRAY]=A6(D.TEXTURE_2D_ARRAY,D.TEXTURE_2D_ARRAY,1,1),E6[D.TEXTURE_3D]=A6(D.TEXTURE_3D,D.TEXTURE_3D,1,1),K.setClear(0,0,0,1),M.setClear(1),J.setClear(0),X6(D.DEPTH_TEST),M.setFunc(OY),Q6(!1),M6(EY),X6(D.CULL_FACE),b(n5);function X6(i){if(H[i]!==!0)D.enable(i),H[i]=!0}function N6(i){if(H[i]!==!1)D.disable(i),H[i]=!1}function e(i,H6){if(W[i]!==H6){if(D.bindFramebuffer(i,H6),W[i]=H6,i===D.DRAW_FRAMEBUFFER)W[D.FRAMEBUFFER]=H6;if(i===D.FRAMEBUFFER)W[D.DRAW_FRAMEBUFFER]=H6;return!0}return!1}function p(i,H6){let L6=F,z6=!1;if(i){if(L6=E.get(H6),L6===void 0)L6=[],E.set(H6,L6);let P6=i.textures;if(L6.length!==P6.length||L6[0]!==D.COLOR_ATTACHMENT0){for(let B6=0,I6=P6.length;B6<I6;B6++)L6[B6]=D.COLOR_ATTACHMENT0+B6;L6.length=P6.length,z6=!0}}else if(L6[0]!==D.BACK)L6[0]=D.BACK,z6=!0;if(z6)D.drawBuffers(L6)}function w6(i){if(R!==i)return D.useProgram(i),R=i,!0;return!1}let _6={[m0]:D.FUNC_ADD,[AN]:D.FUNC_SUBTRACT,[IN]:D.FUNC_REVERSE_SUBTRACT};_6[zN]=D.MIN,_6[kN]=D.MAX;let n6={[TN]:D.ZERO,[y5]:D.ONE,[SN]:D.SRC_COLOR,[wN]:D.SRC_ALPHA,[hN]:D.SRC_ALPHA_SATURATE,[yN]:D.DST_COLOR,[fN]:D.DST_ALPHA,[jN]:D.ONE_MINUS_SRC_COLOR,[R0]:D.ONE_MINUS_SRC_ALPHA,[bN]:D.ONE_MINUS_DST_COLOR,[vN]:D.ONE_MINUS_DST_ALPHA,[xN]:D.CONSTANT_COLOR,[gN]:D.ONE_MINUS_CONSTANT_COLOR,[uN]:D.CONSTANT_ALPHA,[mN]:D.ONE_MINUS_CONSTANT_ALPHA};function b(i,H6,L6,z6,P6,B6,I6,u6,S6,g6){if(i===n5){if(C===!0)N6(D.BLEND),C=!1;return}if(C===!1)X6(D.BLEND),C=!0;if(i!==q0){if(i!==U||g6!==z){if(B!==m0||k!==m0)D.blendEquation(D.FUNC_ADD),B=m0,k=m0;if(g6)switch(i){case k4:D.blendFuncSeparate(D.ONE,D.ONE_MINUS_SRC_ALPHA,D.ONE,D.ONE_MINUS_SRC_ALPHA);break;case CY:D.blendFunc(D.ONE,D.ONE);break;case BY:D.blendFuncSeparate(D.ZERO,D.ONE_MINUS_SRC_COLOR,D.ZERO,D.ONE);break;case FY:D.blendFuncSeparate(D.DST_COLOR,D.ONE_MINUS_SRC_ALPHA,D.ZERO,D.ONE);break;default:l7("WebGLState: Invalid blending: ",i);break}else switch(i){case k4:D.blendFuncSeparate(D.SRC_ALPHA,D.ONE_MINUS_SRC_ALPHA,D.ONE,D.ONE_MINUS_SRC_ALPHA);break;case CY:D.blendFuncSeparate(D.SRC_ALPHA,D.ONE,D.ONE,D.ONE);break;case BY:l7("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case FY:l7("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:l7("WebGLState: Invalid blending: ",i);break}V=null,O=null,P=null,L=null,A.set(0,0,0),T=0,U=i,z=g6}return}if(P6=P6||H6,B6=B6||L6,I6=I6||z6,H6!==B||P6!==k)D.blendEquationSeparate(_6[H6],_6[P6]),B=H6,k=P6;if(L6!==V||z6!==O||B6!==P||I6!==L)D.blendFuncSeparate(n6[L6],n6[z6],n6[B6],n6[I6]),V=L6,O=z6,P=B6,L=I6;if(u6.equals(A)===!1||S6!==T)D.blendColor(u6.r,u6.g,u6.b,S6),A.copy(u6),T=S6;U=i,z=!1}function v6(i,H6){i.side===b3?N6(D.CULL_FACE):X6(D.CULL_FACE);let L6=i.side===Q5;if(H6)L6=!L6;Q6(L6),i.blending===k4&&i.transparent===!1?b(n5):b(i.blending,i.blendEquation,i.blendSrc,i.blendDst,i.blendEquationAlpha,i.blendSrcAlpha,i.blendDstAlpha,i.blendColor,i.blendAlpha,i.premultipliedAlpha),M.setFunc(i.depthFunc),M.setTest(i.depthTest),M.setMask(i.depthWrite),K.setMask(i.colorWrite);let z6=i.stencilWrite;if(J.setTest(z6),z6)J.setMask(i.stencilWriteMask),J.setFunc(i.stencilFunc,i.stencilRef,i.stencilFuncMask),J.setOp(i.stencilFail,i.stencilZFail,i.stencilZPass);C6(i.polygonOffset,i.polygonOffsetFactor,i.polygonOffsetUnits),i.alphaToCoverage===!0?X6(D.SAMPLE_ALPHA_TO_COVERAGE):N6(D.SAMPLE_ALPHA_TO_COVERAGE)}function Q6(i){if(_!==i){if(i)D.frontFace(D.CW);else D.frontFace(D.CCW);_=i}}function M6(i){if(i!==PN){if(X6(D.CULL_FACE),i!==j)if(i===EY)D.cullFace(D.BACK);else if(i===_N)D.cullFace(D.FRONT);else D.cullFace(D.FRONT_AND_BACK)}else N6(D.CULL_FACE);j=i}function O6(i){if(i!==f){if(u)D.lineWidth(i);f=i}}function C6(i,H6,L6){if(i){if(X6(D.POLYGON_OFFSET_FILL),S!==H6||h!==L6){if(S=H6,h=L6,M.getReversed())H6=-H6,L6=-L6;D.polygonOffset(H6,L6)}}else N6(D.POLYGON_OFFSET_FILL)}function G6(i){if(i)X6(D.SCISSOR_TEST);else N6(D.SCISSOR_TEST)}function U6(i){if(i===void 0)i=D.TEXTURE0+v-1;if(r!==i)D.activeTexture(i),r=i}function m(i,H6,L6){if(L6===void 0)if(r===null)L6=D.TEXTURE0+v-1;else L6=r;let z6=q[L6];if(z6===void 0)z6={type:void 0,texture:void 0},q[L6]=z6;if(z6.type!==i||z6.texture!==H6){if(r!==L6)D.activeTexture(L6),r=L6;D.bindTexture(i,H6||E6[i]),z6.type=i,z6.texture=H6}}function j6(){let i=q[r];if(i!==void 0&&i.type!==void 0)D.bindTexture(i.type,null),i.type=void 0,i.texture=void 0}function d6(){try{D.compressedTexImage2D(...arguments)}catch(i){l7("WebGLState:",i)}}function $7(){try{D.compressedTexImage3D(...arguments)}catch(i){l7("WebGLState:",i)}}function h6(){try{D.texSubImage2D(...arguments)}catch(i){l7("WebGLState:",i)}}function X7(){try{D.texSubImage3D(...arguments)}catch(i){l7("WebGLState:",i)}}function s6(){try{D.compressedTexSubImage2D(...arguments)}catch(i){l7("WebGLState:",i)}}function M7(){try{D.compressedTexSubImage3D(...arguments)}catch(i){l7("WebGLState:",i)}}function Y7(){try{D.texStorage2D(...arguments)}catch(i){l7("WebGLState:",i)}}function l(){try{D.texStorage3D(...arguments)}catch(i){l7("WebGLState:",i)}}function I(){try{D.texImage2D(...arguments)}catch(i){l7("WebGLState:",i)}}function c(){try{D.texImage3D(...arguments)}catch(i){l7("WebGLState:",i)}}function D6(i){if(G[i]!==void 0)return G[i];else return D.getParameter(i)}function t(i,H6){if(G[i]!==H6)D.pixelStorei(i,H6),G[i]=H6}function W6(i){if(y.equals(i)===!1)D.scissor(i.x,i.y,i.z,i.w),y.copy(i)}function q6(i){if(o.equals(i)===!1)D.viewport(i.x,i.y,i.z,i.w),o.copy(i)}function s(i,H6){let L6=Q.get(H6);if(L6===void 0)L6=new WeakMap,Q.set(H6,L6);let z6=L6.get(i);if(z6===void 0)z6=D.getUniformBlockIndex(H6,i.name),D.uniformBlockBinding(H6,z6,z6),L6.set(i,z6)}function n(i,H6,L6){let P6=Q.get(H6).get(i);if(Z[P6]!==L6)D.bindBufferBase(D.UNIFORM_BUFFER,P6,L6),Z[P6]=L6}function Y6(){D.disable(D.BLEND),D.disable(D.CULL_FACE),D.disable(D.DEPTH_TEST),D.disable(D.POLYGON_OFFSET_FILL),D.disable(D.SCISSOR_TEST),D.disable(D.STENCIL_TEST),D.disable(D.SAMPLE_ALPHA_TO_COVERAGE),D.blendEquation(D.FUNC_ADD),D.blendFunc(D.ONE,D.ZERO),D.blendFuncSeparate(D.ONE,D.ZERO,D.ONE,D.ZERO),D.blendColor(0,0,0,0),D.colorMask(!0,!0,!0,!0),D.clearColor(0,0,0,0),D.depthMask(!0),D.depthFunc(D.LESS),M.setReversed(!1),D.clearDepth(1),D.stencilMask(4294967295),D.stencilFunc(D.ALWAYS,0,4294967295),D.stencilOp(D.KEEP,D.KEEP,D.KEEP),D.clearStencil(0),D.cullFace(D.BACK),D.frontFace(D.CCW),D.polygonOffset(0,0),D.activeTexture(D.TEXTURE0),D.bindFramebuffer(D.FRAMEBUFFER,null),D.bindFramebuffer(D.DRAW_FRAMEBUFFER,null),D.bindFramebuffer(D.READ_FRAMEBUFFER,null),D.useProgram(null),D.lineWidth(1),D.scissor(0,0,D.canvas.width,D.canvas.height),D.viewport(0,0,D.canvas.width,D.canvas.height),D.pixelStorei(D.PACK_ALIGNMENT,4),D.pixelStorei(D.UNPACK_ALIGNMENT,4),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,!1),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),D.pixelStorei(D.UNPACK_COLORSPACE_CONVERSION_WEBGL,D.BROWSER_DEFAULT_WEBGL),D.pixelStorei(D.PACK_ROW_LENGTH,0),D.pixelStorei(D.PACK_SKIP_PIXELS,0),D.pixelStorei(D.PACK_SKIP_ROWS,0),D.pixelStorei(D.UNPACK_ROW_LENGTH,0),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,0),D.pixelStorei(D.UNPACK_SKIP_PIXELS,0),D.pixelStorei(D.UNPACK_SKIP_ROWS,0),D.pixelStorei(D.UNPACK_SKIP_IMAGES,0),H={},G={},r=null,q={},W={},Z={},E=new WeakMap,F=[],R=null,C=!1,U=null,B=null,V=null,O=null,k=null,P=null,L=null,A=new j7(0,0,0),T=0,z=!1,_=null,j=null,f=null,S=null,h=null,y.set(0,0,D.canvas.width,D.canvas.height),o.set(0,0,D.canvas.width,D.canvas.height),K.reset(),M.reset(),J.reset()}return{buffers:{color:K,depth:M,stencil:J},enable:X6,disable:N6,bindFramebuffer:e,drawBuffers:p,useProgram:w6,setBlending:b,setMaterial:v6,setFlipSided:Q6,setCullFace:M6,setLineWidth:O6,setPolygonOffset:C6,setScissorTest:G6,activeTexture:U6,bindTexture:m,unbindTexture:j6,compressedTexImage2D:d6,compressedTexImage3D:$7,texImage2D:I,texImage3D:c,pixelStorei:t,getParameter:D6,updateUBOMapping:s,uniformBlockBinding:n,texStorage2D:Y7,texStorage3D:l,texSubImage2D:h6,texSubImage3D:X7,compressedTexSubImage2D:s6,compressedTexSubImage3D:M7,scissor:W6,viewport:q6,reset:Y6}}function ZG(D,$,Y,X,N,K,M){let J=$.has("WEBGL_multisampled_render_to_texture")?$.get("WEBGL_multisampled_render_to_texture"):null,Z=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),Q=new g7,H=new WeakMap,G=new Set,W,E=new WeakMap,F=new Set,R=new FinalizationRegistry((l)=>F.delete(l)),C=!1;try{C=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(l){}function U(l,I){return C?new OffscreenCanvas(l,I):I4("canvas")}function B(l,I,c){let D6=1,t=Y7(l);if(t.width>c||t.height>c)D6=c/Math.max(t.width,t.height);if(D6<1)if(typeof HTMLImageElement<"u"&&l instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&l instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&l instanceof ImageBitmap||typeof VideoFrame<"u"&&l instanceof VideoFrame){let W6=Math.floor(D6*t.width),q6=Math.floor(D6*t.height);if(W===void 0)W=U(W6,q6);let s=I?U(W6,q6):W;return s.width=W6,s.height=q6,s.getContext("2d").drawImage(l,0,0,W6,q6),b7("WebGLRenderer: Texture has been resized from ("+t.width+"x"+t.height+") to ("+W6+"x"+q6+")."),s}else{if("data"in l)b7("WebGLRenderer: Image in DataTexture is too big ("+t.width+"x"+t.height+").");return l}return l}function V(l){return l.generateMipmaps}function O(l){D.generateMipmap(l)}function k(l){if(l.isWebGLCubeRenderTarget)return D.TEXTURE_CUBE_MAP;if(l.isWebGL3DRenderTarget)return D.TEXTURE_3D;if(l.isWebGLArrayRenderTarget||l.isCompressedArrayTexture)return D.TEXTURE_2D_ARRAY;return D.TEXTURE_2D}function P(l,I,c,D6,t,W6=!1){if(l!==null){if(D[l]!==void 0)return D[l];b7("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+l+"'")}let q6;if(D6){if(q6=$.get("EXT_texture_norm16"),!q6)b7("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let s=I;if(I===D.RED){if(c===D.FLOAT)s=D.R32F;if(c===D.HALF_FLOAT)s=D.R16F;if(c===D.UNSIGNED_BYTE)s=D.R8;if(c===D.UNSIGNED_SHORT&&q6)s=q6.R16_EXT;if(c===D.SHORT&&q6)s=q6.R16_SNORM_EXT}if(I===D.RED_INTEGER){if(c===D.UNSIGNED_BYTE)s=D.R8UI;if(c===D.UNSIGNED_SHORT)s=D.R16UI;if(c===D.UNSIGNED_INT)s=D.R32UI;if(c===D.BYTE)s=D.R8I;if(c===D.SHORT)s=D.R16I;if(c===D.INT)s=D.R32I}if(I===D.RG){if(c===D.FLOAT)s=D.RG32F;if(c===D.HALF_FLOAT)s=D.RG16F;if(c===D.UNSIGNED_BYTE)s=D.RG8;if(c===D.UNSIGNED_SHORT&&q6)s=q6.RG16_EXT;if(c===D.SHORT&&q6)s=q6.RG16_SNORM_EXT}if(I===D.RG_INTEGER){if(c===D.UNSIGNED_BYTE)s=D.RG8UI;if(c===D.UNSIGNED_SHORT)s=D.RG16UI;if(c===D.UNSIGNED_INT)s=D.RG32UI;if(c===D.BYTE)s=D.RG8I;if(c===D.SHORT)s=D.RG16I;if(c===D.INT)s=D.RG32I}if(I===D.RGB_INTEGER){if(c===D.UNSIGNED_BYTE)s=D.RGB8UI;if(c===D.UNSIGNED_SHORT)s=D.RGB16UI;if(c===D.UNSIGNED_INT)s=D.RGB32UI;if(c===D.BYTE)s=D.RGB8I;if(c===D.SHORT)s=D.RGB16I;if(c===D.INT)s=D.RGB32I}if(I===D.RGBA_INTEGER){if(c===D.UNSIGNED_BYTE)s=D.RGBA8UI;if(c===D.UNSIGNED_SHORT)s=D.RGBA16UI;if(c===D.UNSIGNED_INT)s=D.RGBA32UI;if(c===D.BYTE)s=D.RGBA8I;if(c===D.SHORT)s=D.RGBA16I;if(c===D.INT)s=D.RGBA32I}if(I===D.RGB){if(c===D.UNSIGNED_SHORT&&q6)s=q6.RGB16_EXT;if(c===D.SHORT&&q6)s=q6.RGB16_SNORM_EXT;if(c===D.UNSIGNED_INT_5_9_9_9_REV)s=D.RGB9_E5;if(c===D.UNSIGNED_INT_10F_11F_11F_REV)s=D.R11F_G11F_B10F}if(I===D.RGBA){let n=W6?ZX:N3.getTransfer(t);if(c===D.FLOAT)s=D.RGBA32F;if(c===D.HALF_FLOAT)s=D.RGBA16F;if(c===D.UNSIGNED_BYTE)s=n===O3?D.SRGB8_ALPHA8:D.RGBA8;if(c===D.UNSIGNED_SHORT&&q6)s=q6.RGBA16_EXT;if(c===D.SHORT&&q6)s=q6.RGBA16_SNORM_EXT;if(c===D.UNSIGNED_SHORT_4_4_4_4)s=D.RGBA4;if(c===D.UNSIGNED_SHORT_5_5_5_1)s=D.RGB5_A1}if(s===D.R16F||s===D.R32F||s===D.RG16F||s===D.RG32F||s===D.RGBA16F||s===D.RGBA32F)$.get("EXT_color_buffer_float");return s}function L(l,I){let c;if(l){if(I===null||I===l0||I===L2)c=D.DEPTH24_STENCIL8;else if(I===o5)c=D.DEPTH32F_STENCIL8;else if(I===f4)c=D.DEPTH24_STENCIL8,b7("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(I===null||I===l0||I===L2)c=D.DEPTH_COMPONENT24;else if(I===o5)c=D.DEPTH_COMPONENT32F;else if(I===f4)c=D.DEPTH_COMPONENT16;return c}function A(l,I){if(V(l)===!0||l.isFramebufferTexture&&l.minFilter!==i5&&l.minFilter!==V3)return Math.log2(Math.max(I.width,I.height))+1;else if(l.mipmaps.length>0)return l.mipmaps.length;else if(l.isCompressedTexture&&Array.isArray(l.image))return I.mipmaps.length;else return 1}function T(l){let I=new WeakRef(l);X.get(l).__ref=I,F.add(I),R.register(l,I,I)}function z(l){let I=X.get(l).__ref;if(I===void 0)return;F.delete(I),R.unregister(I)}function _(l){f(l.target)}function j(l){S(l.target)}function f(l){if(l.removeEventListener("dispose",_),z(l),v(l),l.isVideoTexture)H.delete(l);if(l.isHTMLTexture)G.delete(l)}function S(l){l.removeEventListener("dispose",j),z(l),$6(l)}function h(){for(let l of F){let I=l.deref();if(I===void 0)continue;if(I.isRenderTarget===!0)S(I);else f(I)}F.clear(),G.clear()}function v(l){let I=X.get(l);if(I.__webglInit===void 0)return;let c=l.source,D6=E.get(c);if(D6){let t=D6[I.__cacheKey];if(t.usedTimes--,t.usedTimes===0)u(l);if(Object.keys(D6).length===0)E.delete(c)}X.remove(l)}function u(l){let I=X.get(l);D.deleteTexture(I.__webglTexture);let c=l.source,D6=E.get(c);delete D6[I.__cacheKey],M.memory.textures--}function $6(l){let I=X.get(l);if(I.__depthDisposeCallback)I.__depthDisposeCallback();let c=l.depthTexture;if(c&&c.renderTarget===l)f(c);if(l.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(I.__webglFramebuffer[t]))for(let W6=0;W6<I.__webglFramebuffer[t].length;W6++)D.deleteFramebuffer(I.__webglFramebuffer[t][W6]);else D.deleteFramebuffer(I.__webglFramebuffer[t]);if(I.__webglDepthbuffer)D.deleteRenderbuffer(I.__webglDepthbuffer[t])}else{if(Array.isArray(I.__webglFramebuffer))for(let t=0;t<I.__webglFramebuffer.length;t++)D.deleteFramebuffer(I.__webglFramebuffer[t]);else D.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer)D.deleteRenderbuffer(I.__webglDepthbuffer);if(I.__webglMultisampledFramebuffer)D.deleteFramebuffer(I.__webglMultisampledFramebuffer);if(I.__webglColorRenderbuffer){for(let t=0;t<I.__webglColorRenderbuffer.length;t++)if(I.__webglColorRenderbuffer[t])D.deleteRenderbuffer(I.__webglColorRenderbuffer[t])}if(I.__webglDepthRenderbuffer)D.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let D6=l.textures;for(let t=0,W6=D6.length;t<W6;t++){let q6=X.get(D6[t]);if(q6.__webglTexture)D.deleteTexture(q6.__webglTexture),M.memory.textures--;X.remove(D6[t])}X.remove(l)}let d=0;function r(){d=0}function q(){return d}function x(l){d=l}function g(){let l=d;if(l>=N.maxTextures)b7("WebGLTextures: Trying to use "+(l+1)+" texture units while this GPU supports only "+N.maxTextures);return d+=1,l}function y(l){let I=[];return I.push(l.wrapS),I.push(l.wrapT),I.push(l.wrapR||0),I.push(l.magFilter),I.push(l.minFilter),I.push(l.anisotropy),I.push(l.internalFormat),I.push(l.format),I.push(l.type),I.push(l.generateMipmaps),I.push(l.mipmapsAutoUpdate),I.push(l.premultiplyAlpha),I.push(l.flipY),I.push(l.unpackAlignment),I.push(l.colorSpace),I.join()}function o(l,I){let c=X.get(l);if(l.isVideoTexture)s6(l);if(l.isRenderTargetTexture===!1&&l.isExternalTexture!==!0&&l.version>0&&c.__version!==l.version){let D6=l.image;if(D6===null)b7("WebGLRenderer: Texture marked for update but no image data found.");else if(D6.complete===!1)b7("WebGLRenderer: Texture marked for update but image is incomplete");else{v6(c,l,I);return}}else if(l.isExternalTexture)c.__webglTexture=l.sourceTexture?l.sourceTexture:null;Y.bindTexture(D.TEXTURE_2D,c.__webglTexture,D.TEXTURE0+I)}function A6(l,I){let c=X.get(l);if(l.isRenderTargetTexture===!1&&l.version>0&&c.__version!==l.version){v6(c,l,I);return}else if(l.isExternalTexture)c.__webglTexture=l.sourceTexture?l.sourceTexture:null;Y.bindTexture(D.TEXTURE_2D_ARRAY,c.__webglTexture,D.TEXTURE0+I)}function E6(l,I){let c=X.get(l);if(l.isRenderTargetTexture===!1&&l.version>0&&c.__version!==l.version){v6(c,l,I);return}Y.bindTexture(D.TEXTURE_3D,c.__webglTexture,D.TEXTURE0+I)}function X6(l,I){let c=X.get(l);if(l.version>0&&c.__version!==l.version){Q6(c,l,I);return}Y.bindTexture(D.TEXTURE_CUBE_MAP,c.__webglTexture,D.TEXTURE0+I)}let N6={[p0]:D.REPEAT,[P0]:D.CLAMP_TO_EDGE,[tN]:D.MIRRORED_REPEAT},e={[i5]:D.NEAREST,[eN]:D.NEAREST_MIPMAP_NEAREST,[w4]:D.NEAREST_MIPMAP_LINEAR,[V3]:D.LINEAR,[bD]:D.LINEAR_MIPMAP_NEAREST,[Z5]:D.LINEAR_MIPMAP_LINEAR},p={[Q1]:D.NEVER,[GX]:D.ALWAYS,[Z1]:D.LESS,[LX]:D.LEQUAL,[L1]:D.EQUAL,[WX]:D.GEQUAL,[W1]:D.GREATER,[G1]:D.NOTEQUAL};function w6(l,I){if(I.type===o5&&$.has("OES_texture_float_linear")===!1&&(I.magFilter===V3||I.magFilter===bD||I.magFilter===w4||I.magFilter===Z5||I.minFilter===V3||I.minFilter===bD||I.minFilter===w4||I.minFilter===Z5))b7("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(D.texParameteri(l,D.TEXTURE_WRAP_S,N6[I.wrapS]),D.texParameteri(l,D.TEXTURE_WRAP_T,N6[I.wrapT]),l===D.TEXTURE_3D||l===D.TEXTURE_2D_ARRAY)D.texParameteri(l,D.TEXTURE_WRAP_R,N6[I.wrapR]);if(D.texParameteri(l,D.TEXTURE_MAG_FILTER,e[I.magFilter]),D.texParameteri(l,D.TEXTURE_MIN_FILTER,e[I.minFilter]),I.compareFunction)D.texParameteri(l,D.TEXTURE_COMPARE_MODE,D.COMPARE_REF_TO_TEXTURE),D.texParameteri(l,D.TEXTURE_COMPARE_FUNC,p[I.compareFunction]);if($.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===i5)return;if(I.minFilter!==w4&&I.minFilter!==Z5)return;if(I.type===o5&&$.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||X.get(I).__currentAnisotropy){let c=$.get("EXT_texture_filter_anisotropic");D.texParameterf(l,c.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,N.getMaxAnisotropy())),X.get(I).__currentAnisotropy=I.anisotropy}}}function _6(l,I){let c=!1;if(l.__webglInit===void 0)l.__webglInit=!0,I.addEventListener("dispose",_),T(I);let D6=I.source,t=E.get(D6);if(t===void 0)t={},E.set(D6,t);let W6=y(I);if(W6!==l.__cacheKey){if(t[W6]===void 0)t[W6]={texture:D.createTexture(),usedTimes:0},M.memory.textures++,c=!0;t[W6].usedTimes++;let q6=t[l.__cacheKey];if(q6!==void 0){if(t[l.__cacheKey].usedTimes--,q6.usedTimes===0)u(I)}l.__cacheKey=W6,l.__webglTexture=t[W6].texture}return c}function n6(l,I,c){return Math.floor(Math.floor(l/c)/I)}function b(l,I,c,D6){let W6=l.updateRanges;if(W6.length===0)Y.texSubImage2D(D.TEXTURE_2D,0,0,0,I.width,I.height,c,D6,I.data);else{W6.sort((i,H6)=>i.start-H6.start);let q6=0;for(let i=1;i<W6.length;i++){let H6=W6[q6],L6=W6[i],z6=H6.start+H6.count,P6=n6(L6.start,I.width,4),B6=n6(H6.start,I.width,4);if(L6.start<=z6+1&&P6===B6&&n6(L6.start+L6.count-1,I.width,4)===P6)H6.count=Math.max(H6.count,L6.start+L6.count-H6.start);else++q6,W6[q6]=L6}W6.length=q6+1;let s=Y.getParameter(D.UNPACK_ROW_LENGTH),n=Y.getParameter(D.UNPACK_SKIP_PIXELS),Y6=Y.getParameter(D.UNPACK_SKIP_ROWS);Y.pixelStorei(D.UNPACK_ROW_LENGTH,I.width);for(let i=0,H6=W6.length;i<H6;i++){let L6=W6[i],z6=Math.floor(L6.start/4),P6=Math.ceil(L6.count/4),B6=z6%I.width,I6=Math.floor(z6/I.width),u6=P6,S6=1;Y.pixelStorei(D.UNPACK_SKIP_PIXELS,B6),Y.pixelStorei(D.UNPACK_SKIP_ROWS,I6),Y.texSubImage2D(D.TEXTURE_2D,0,B6,I6,u6,1,c,D6,I.data)}l.clearUpdateRanges(),Y.pixelStorei(D.UNPACK_ROW_LENGTH,s),Y.pixelStorei(D.UNPACK_SKIP_PIXELS,n),Y.pixelStorei(D.UNPACK_SKIP_ROWS,Y6)}}function v6(l,I,c){let D6=D.TEXTURE_2D;if(I.isDataArrayTexture||I.isCompressedArrayTexture)D6=D.TEXTURE_2D_ARRAY;if(I.isData3DTexture)D6=D.TEXTURE_3D;let t=_6(l,I),W6=I.source;Y.bindTexture(D6,l.__webglTexture,D.TEXTURE0+c);let q6=X.get(W6);if(W6.version!==q6.__version||t===!0){if(Y.activeTexture(D.TEXTURE0+c),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let S6=N3.getPrimaries(N3.workingColorSpace),g6=I.colorSpace===G2?null:N3.getPrimaries(I.colorSpace),o6=I.colorSpace===G2||S6===g6?D.NONE:D.BROWSER_DEFAULT_WEBGL;Y.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,I.flipY),Y.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),Y.pixelStorei(D.UNPACK_COLORSPACE_CONVERSION_WEBGL,o6)}Y.pixelStorei(D.UNPACK_ALIGNMENT,I.unpackAlignment);let n=B(I.image,!1,N.maxTextureSize);n=M7(I,n);let Y6=K.convert(I.format,I.colorSpace),i=K.convert(I.type),H6=P(I.internalFormat,Y6,i,I.normalized,I.colorSpace,I.isVideoTexture);w6(D6,I);let L6,z6=I.mipmaps,P6=I.isVideoTexture!==!0,B6=q6.__version===void 0||t===!0,I6=W6.dataReady,u6=A(I,n);if(I.isDepthTexture){if(H6=L(I.format===d0,I.type),B6)if(P6)Y.texStorage2D(D.TEXTURE_2D,1,H6,n.width,n.height);else Y.texImage2D(D.TEXTURE_2D,0,H6,n.width,n.height,0,Y6,i,null)}else if(I.isDataTexture)if(z6.length>0){if(P6&&B6)Y.texStorage2D(D.TEXTURE_2D,u6,H6,z6[0].width,z6[0].height);for(let S6=0,g6=z6.length;S6<g6;S6++)if(L6=z6[S6],P6){if(I6)Y.texSubImage2D(D.TEXTURE_2D,S6,0,0,L6.width,L6.height,Y6,i,L6.data)}else Y.texImage2D(D.TEXTURE_2D,S6,H6,L6.width,L6.height,0,Y6,i,L6.data);I.generateMipmaps=!1}else if(P6){if(B6)Y.texStorage2D(D.TEXTURE_2D,u6,H6,n.width,n.height);if(I6)b(I,n,Y6,i)}else Y.texImage2D(D.TEXTURE_2D,0,H6,n.width,n.height,0,Y6,i,n.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){if(P6&&B6)Y.texStorage3D(D.TEXTURE_2D_ARRAY,u6,H6,z6[0].width,z6[0].height,n.depth);for(let S6=0,g6=z6.length;S6<g6;S6++)if(L6=z6[S6],I.format!==h3)if(Y6!==null)if(P6){if(I6)if(I.layerUpdates.size>0){let o6=hX(L6.width,L6.height,I.format,I.type);for(let i6 of I.layerUpdates){let b6=L6.data.subarray(i6*o6/L6.data.BYTES_PER_ELEMENT,(i6+1)*o6/L6.data.BYTES_PER_ELEMENT);Y.compressedTexSubImage3D(D.TEXTURE_2D_ARRAY,S6,0,0,i6,L6.width,L6.height,1,Y6,b6)}}else Y.compressedTexSubImage3D(D.TEXTURE_2D_ARRAY,S6,0,0,0,L6.width,L6.height,n.depth,Y6,L6.data)}else Y.compressedTexImage3D(D.TEXTURE_2D_ARRAY,S6,H6,L6.width,L6.height,n.depth,0,L6.data,0,0);else b7("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(P6){if(I6)Y.texSubImage3D(D.TEXTURE_2D_ARRAY,S6,0,0,0,L6.width,L6.height,n.depth,Y6,i,L6.data)}else Y.texImage3D(D.TEXTURE_2D_ARRAY,S6,H6,L6.width,L6.height,n.depth,0,Y6,i,L6.data);if(I.layerUpdates.size>0)I.clearLayerUpdates()}else{if(P6&&B6)Y.texStorage2D(D.TEXTURE_2D,u6,H6,z6[0].width,z6[0].height);for(let S6=0,g6=z6.length;S6<g6;S6++)if(L6=z6[S6],I.format!==h3)if(Y6!==null)if(P6){if(I6)Y.compressedTexSubImage2D(D.TEXTURE_2D,S6,0,0,L6.width,L6.height,Y6,L6.data)}else Y.compressedTexImage2D(D.TEXTURE_2D,S6,H6,L6.width,L6.height,0,L6.data);else b7("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(P6){if(I6)Y.texSubImage2D(D.TEXTURE_2D,S6,0,0,L6.width,L6.height,Y6,i,L6.data)}else Y.texImage2D(D.TEXTURE_2D,S6,H6,L6.width,L6.height,0,Y6,i,L6.data)}else if(I.isDataArrayTexture)if(P6){if(B6)Y.texStorage3D(D.TEXTURE_2D_ARRAY,u6,H6,n.width,n.height,n.depth);if(I6)if(I.layerUpdates.size>0){let S6=hX(n.width,n.height,I.format,I.type);for(let g6 of I.layerUpdates){let o6=n.data.subarray(g6*S6/n.data.BYTES_PER_ELEMENT,(g6+1)*S6/n.data.BYTES_PER_ELEMENT);Y.texSubImage3D(D.TEXTURE_2D_ARRAY,0,0,0,g6,n.width,n.height,1,Y6,i,o6)}I.clearLayerUpdates()}else Y.texSubImage3D(D.TEXTURE_2D_ARRAY,0,0,0,0,n.width,n.height,n.depth,Y6,i,n.data)}else Y.texImage3D(D.TEXTURE_2D_ARRAY,0,H6,n.width,n.height,n.depth,0,Y6,i,n.data);else if(I.isData3DTexture)if(P6){if(B6)Y.texStorage3D(D.TEXTURE_3D,u6,H6,n.width,n.height,n.depth);if(I6)Y.texSubImage3D(D.TEXTURE_3D,0,0,0,0,n.width,n.height,n.depth,Y6,i,n.data)}else Y.texImage3D(D.TEXTURE_3D,0,H6,n.width,n.height,n.depth,0,Y6,i,n.data);else if(I.isFramebufferTexture){if(B6)if(P6)Y.texStorage2D(D.TEXTURE_2D,u6,H6,n.width,n.height);else{let{width:S6,height:g6}=n;for(let o6=0;o6<u6;o6++)Y.texImage2D(D.TEXTURE_2D,o6,H6,S6,g6,0,Y6,i,null),S6>>=1,g6>>=1}}else if(I.isHTMLTexture){if("texElementImage2D"in D){let S6=D.canvas;if(!S6.hasAttribute("layoutsubtree"))S6.setAttribute("layoutsubtree","true");if(n.parentNode!==S6){S6.appendChild(n),G.add(I),S6.onpaint=(g6)=>{let o6=g6.changedElements;for(let i6 of G)if(o6.includes(i6.image))i6.needsUpdate=!0},S6.requestPaint();return}if(D.texElementImage2D.length===3)D.texElementImage2D(D.TEXTURE_2D,D.RGBA8,n);else{let{RGBA:o6,RGBA:i6,UNSIGNED_BYTE:b6}=D;D.texElementImage2D(D.TEXTURE_2D,0,o6,i6,b6,n)}D.texParameteri(D.TEXTURE_2D,D.TEXTURE_MIN_FILTER,D.LINEAR),D.texParameteri(D.TEXTURE_2D,D.TEXTURE_WRAP_S,D.CLAMP_TO_EDGE),D.texParameteri(D.TEXTURE_2D,D.TEXTURE_WRAP_T,D.CLAMP_TO_EDGE)}}else if(z6.length>0){if(P6&&B6){let S6=Y7(z6[0]);Y.texStorage2D(D.TEXTURE_2D,u6,H6,S6.width,S6.height)}for(let S6=0,g6=z6.length;S6<g6;S6++)if(L6=z6[S6],P6){if(I6)Y.texSubImage2D(D.TEXTURE_2D,S6,0,0,Y6,i,L6)}else Y.texImage2D(D.TEXTURE_2D,S6,H6,Y6,i,L6);I.generateMipmaps=!1}else if(P6){if(B6){let S6=Y7(n);Y.texStorage2D(D.TEXTURE_2D,u6,H6,S6.width,S6.height)}if(I6)Y.texSubImage2D(D.TEXTURE_2D,0,0,0,Y6,i,n)}else Y.texImage2D(D.TEXTURE_2D,0,H6,Y6,i,n);if(V(I)&&I.mipmapsAutoUpdate===!0)O(D6);if(q6.__version=W6.version,I.onUpdate)I.onUpdate(I)}l.__version=I.version}function Q6(l,I,c){if(I.image.length!==6)return;let D6=_6(l,I),t=I.source;Y.bindTexture(D.TEXTURE_CUBE_MAP,l.__webglTexture,D.TEXTURE0+c);let W6=X.get(t);if(t.version!==W6.__version||D6===!0){Y.activeTexture(D.TEXTURE0+c);let q6=N3.getPrimaries(N3.workingColorSpace),s=I.colorSpace===G2?null:N3.getPrimaries(I.colorSpace),n=I.colorSpace===G2||q6===s?D.NONE:D.BROWSER_DEFAULT_WEBGL;Y.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,I.flipY),Y.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),Y.pixelStorei(D.UNPACK_ALIGNMENT,I.unpackAlignment),Y.pixelStorei(D.UNPACK_COLORSPACE_CONVERSION_WEBGL,n);let Y6=I.isCompressedTexture||I.image[0].isCompressedTexture,i=I.image[0]&&I.image[0].isDataTexture,H6=[];for(let i6=0;i6<6;i6++){if(!Y6&&!i)H6[i6]=B(I.image[i6],!0,N.maxCubemapSize);else H6[i6]=i?I.image[i6].image:I.image[i6];H6[i6]=M7(I,H6[i6])}let L6=H6[0],z6=K.convert(I.format,I.colorSpace),P6=K.convert(I.type),B6=P(I.internalFormat,z6,P6,I.normalized,I.colorSpace),I6=I.isVideoTexture!==!0,u6=W6.__version===void 0||D6===!0,S6=t.dataReady,g6=A(I,L6);w6(D.TEXTURE_CUBE_MAP,I);let o6;if(I.isDepthTexture){if(B6=L(I.format===d0,I.type),u6)if(I6)Y.texStorage2D(D.TEXTURE_CUBE_MAP,1,B6,L6.width,L6.height);else for(let i6=0;i6<6;i6++)Y.texImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+i6,0,B6,L6.width,L6.height,0,z6,P6,null)}else if(Y6){if(I6&&u6)Y.texStorage2D(D.TEXTURE_CUBE_MAP,g6,B6,L6.width,L6.height);for(let i6=0;i6<6;i6++){o6=H6[i6].mipmaps;for(let b6=0;b6<o6.length;b6++){let a6=o6[b6];if(I.format!==h3)if(z6!==null)if(I6){if(S6)Y.compressedTexSubImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+i6,b6,0,0,a6.width,a6.height,z6,a6.data)}else Y.compressedTexImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+i6,b6,B6,a6.width,a6.height,0,a6.data);else b7("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(I6){if(S6)Y.texSubImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+i6,b6,0,0,a6.width,a6.height,z6,P6,a6.data)}else Y.texImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+i6,b6,B6,a6.width,a6.height,0,z6,P6,a6.data)}}}else{if(o6=I.mipmaps,I6&&u6){if(o6.length>0)g6++;let i6=Y7(H6[0]);Y.texStorage2D(D.TEXTURE_CUBE_MAP,g6,B6,i6.width,i6.height)}for(let i6=0;i6<6;i6++)if(i){if(I6){if(S6)Y.texSubImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+i6,0,0,0,H6[i6].width,H6[i6].height,z6,P6,H6[i6].data)}else Y.texImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+i6,0,B6,H6[i6].width,H6[i6].height,0,z6,P6,H6[i6].data);for(let b6=0;b6<o6.length;b6++){let U7=o6[b6].image[i6].image;if(I6){if(S6)Y.texSubImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+i6,b6+1,0,0,U7.width,U7.height,z6,P6,U7.data)}else Y.texImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+i6,b6+1,B6,U7.width,U7.height,0,z6,P6,U7.data)}}else{if(I6){if(S6)Y.texSubImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+i6,0,0,0,z6,P6,H6[i6])}else Y.texImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+i6,0,B6,z6,P6,H6[i6]);for(let b6=0;b6<o6.length;b6++){let a6=o6[b6];if(I6){if(S6)Y.texSubImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+i6,b6+1,0,0,z6,P6,a6.image[i6])}else Y.texImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+i6,b6+1,B6,z6,P6,a6.image[i6])}}}if(V(I)&&I.mipmapsAutoUpdate===!0)O(D.TEXTURE_CUBE_MAP);if(W6.__version=t.version,I.onUpdate)I.onUpdate(I)}l.__version=I.version}function M6(l,I,c,D6,t,W6){let q6=K.convert(c.format,c.colorSpace),s=K.convert(c.type),n=P(c.internalFormat,q6,s,c.normalized,c.colorSpace),Y6=X.get(I),i=X.get(c);if(i.__renderTarget=I,!Y6.__hasExternalTextures){let H6=Math.max(1,I.width>>W6),L6=Math.max(1,I.height>>W6);if(t===D.TEXTURE_3D||t===D.TEXTURE_2D_ARRAY)Y.texImage3D(t,W6,n,H6,L6,I.depth,0,q6,s,null);else Y.texImage2D(t,W6,n,H6,L6,0,q6,s,null)}if(Y.bindFramebuffer(D.FRAMEBUFFER,l),X7(I))J.framebufferTexture2DMultisampleEXT(D.FRAMEBUFFER,D6,t,i.__webglTexture,0,h6(I));else if(t===D.TEXTURE_2D||t>=D.TEXTURE_CUBE_MAP_POSITIVE_X&&t<=D.TEXTURE_CUBE_MAP_NEGATIVE_Z)D.framebufferTexture2D(D.FRAMEBUFFER,D6,t,i.__webglTexture,W6);Y.bindFramebuffer(D.FRAMEBUFFER,null)}function O6(l,I,c){if(D.bindRenderbuffer(D.RENDERBUFFER,l),I.depthBuffer){let D6=I.depthTexture,t=D6&&D6.isDepthTexture?D6.type:null,W6=L(I.stencilBuffer,t),q6=I.stencilBuffer?D.DEPTH_STENCIL_ATTACHMENT:D.DEPTH_ATTACHMENT;if(X7(I))J.renderbufferStorageMultisampleEXT(D.RENDERBUFFER,h6(I),W6,I.width,I.height);else if(c)D.renderbufferStorageMultisample(D.RENDERBUFFER,h6(I),W6,I.width,I.height);else D.renderbufferStorage(D.RENDERBUFFER,W6,I.width,I.height);D.framebufferRenderbuffer(D.FRAMEBUFFER,q6,D.RENDERBUFFER,l)}else{let D6=I.textures;for(let t=0;t<D6.length;t++){let W6=D6[t],q6=K.convert(W6.format,W6.colorSpace),s=K.convert(W6.type),n=P(W6.internalFormat,q6,s,W6.normalized,W6.colorSpace);if(X7(I))J.renderbufferStorageMultisampleEXT(D.RENDERBUFFER,h6(I),n,I.width,I.height);else if(c)D.renderbufferStorageMultisample(D.RENDERBUFFER,h6(I),n,I.width,I.height);else D.renderbufferStorage(D.RENDERBUFFER,n,I.width,I.height)}}D.bindRenderbuffer(D.RENDERBUFFER,null)}function C6(l,I,c){let D6=I.isWebGLCubeRenderTarget===!0;if(Y.bindFramebuffer(D.FRAMEBUFFER,l),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let t=X.get(I.depthTexture);t.__renderTarget=I;let W6=D6?I.depthTexture.image[0]:I.depthTexture.image;if(!t.__webglTexture||W6.width!==I.width||W6.height!==I.height)W6.width=I.width,W6.height=I.height,I.depthTexture.needsUpdate=!0;if(D6)X6(I.depthTexture,0);else o(I.depthTexture,0);let q6=t.__webglTexture,s=h6(I),n=D6?D.TEXTURE_CUBE_MAP_POSITIVE_X+c:D.TEXTURE_2D,Y6=I.depthTexture.format===d0?D.DEPTH_STENCIL_ATTACHMENT:D.DEPTH_ATTACHMENT;if(I.depthTexture.format===r2)if(X7(I))J.framebufferTexture2DMultisampleEXT(D.FRAMEBUFFER,Y6,n,q6,0,s);else D.framebufferTexture2D(D.FRAMEBUFFER,Y6,n,q6,0);else if(I.depthTexture.format===d0)if(X7(I))J.framebufferTexture2DMultisampleEXT(D.FRAMEBUFFER,Y6,n,q6,0,s);else D.framebufferTexture2D(D.FRAMEBUFFER,Y6,n,q6,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function G6(l){let I=X.get(l),c=l.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==l.depthTexture){let D6=l.depthTexture;if(I.__depthDisposeCallback)I.__depthDisposeCallback();if(D6){let t=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,D6.removeEventListener("dispose",t)};D6.addEventListener("dispose",t),I.__depthDisposeCallback=t}I.__boundDepthTexture=D6}if(l.depthTexture&&!I.__autoAllocateDepthBuffer)if(c)for(let D6=0;D6<6;D6++)C6(I.__webglFramebuffer[D6],l,D6);else if(l.texture.mipmaps.length>0)C6(I.__webglFramebuffer[0],l,0);else C6(I.__webglFramebuffer,l,0);else if(c){I.__webglDepthbuffer=[];for(let D6=0;D6<6;D6++)if(Y.bindFramebuffer(D.FRAMEBUFFER,I.__webglFramebuffer[D6]),I.__webglDepthbuffer[D6]===void 0)I.__webglDepthbuffer[D6]=D.createRenderbuffer(),O6(I.__webglDepthbuffer[D6],l,!1);else{let t=l.stencilBuffer?D.DEPTH_STENCIL_ATTACHMENT:D.DEPTH_ATTACHMENT,W6=I.__webglDepthbuffer[D6];D.bindRenderbuffer(D.RENDERBUFFER,W6),D.framebufferRenderbuffer(D.FRAMEBUFFER,t,D.RENDERBUFFER,W6)}}else{if(l.texture.mipmaps.length>0)Y.bindFramebuffer(D.FRAMEBUFFER,I.__webglFramebuffer[0]);else Y.bindFramebuffer(D.FRAMEBUFFER,I.__webglFramebuffer);if(I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=D.createRenderbuffer(),O6(I.__webglDepthbuffer,l,!1);else{let t=l.stencilBuffer?D.DEPTH_STENCIL_ATTACHMENT:D.DEPTH_ATTACHMENT,W6=I.__webglDepthbuffer;D.bindRenderbuffer(D.RENDERBUFFER,W6),D.framebufferRenderbuffer(D.FRAMEBUFFER,t,D.RENDERBUFFER,W6)}}Y.bindFramebuffer(D.FRAMEBUFFER,null)}function U6(l,I,c){let D6=X.get(l);if(I!==void 0)M6(D6.__webglFramebuffer,l,l.texture,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,0);if(c!==void 0)G6(l)}function m(l){let I=l.texture,c=X.get(l),D6=X.get(I);l.addEventListener("dispose",j),T(l);let t=l.textures,W6=l.isWebGLCubeRenderTarget===!0,q6=t.length>1;if(!q6){if(D6.__webglTexture===void 0)D6.__webglTexture=D.createTexture();D6.__version=I.version,M.memory.textures++}if(W6){c.__webglFramebuffer=[];for(let s=0;s<6;s++)if(I.mipmaps.length>0){c.__webglFramebuffer[s]=[];for(let n=0;n<I.mipmaps.length;n++)c.__webglFramebuffer[s][n]=D.createFramebuffer()}else c.__webglFramebuffer[s]=D.createFramebuffer()}else{if(I.mipmaps.length>0){c.__webglFramebuffer=[];for(let s=0;s<I.mipmaps.length;s++)c.__webglFramebuffer[s]=D.createFramebuffer()}else c.__webglFramebuffer=D.createFramebuffer();if(q6)for(let s=0,n=t.length;s<n;s++){let Y6=X.get(t[s]);if(Y6.__webglTexture===void 0)Y6.__webglTexture=D.createTexture(),M.memory.textures++}if(l.samples>0&&X7(l)===!1){c.__webglMultisampledFramebuffer=D.createFramebuffer(),c.__webglColorRenderbuffer=[],Y.bindFramebuffer(D.FRAMEBUFFER,c.__webglMultisampledFramebuffer);for(let s=0;s<t.length;s++){let n=t[s];c.__webglColorRenderbuffer[s]=D.createRenderbuffer(),D.bindRenderbuffer(D.RENDERBUFFER,c.__webglColorRenderbuffer[s]);let Y6=K.convert(n.format,n.colorSpace),i=K.convert(n.type),H6=P(n.internalFormat,Y6,i,n.normalized,n.colorSpace,l.isXRRenderTarget===!0),L6=h6(l);D.renderbufferStorageMultisample(D.RENDERBUFFER,L6,H6,l.width,l.height),D.framebufferRenderbuffer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+s,D.RENDERBUFFER,c.__webglColorRenderbuffer[s])}if(D.bindRenderbuffer(D.RENDERBUFFER,null),l.depthBuffer)c.__webglDepthRenderbuffer=D.createRenderbuffer(),O6(c.__webglDepthRenderbuffer,l,!0);Y.bindFramebuffer(D.FRAMEBUFFER,null)}}if(W6){Y.bindTexture(D.TEXTURE_CUBE_MAP,D6.__webglTexture),w6(D.TEXTURE_CUBE_MAP,I);for(let s=0;s<6;s++)if(I.mipmaps.length>0)for(let n=0;n<I.mipmaps.length;n++)M6(c.__webglFramebuffer[s][n],l,I,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+s,n);else M6(c.__webglFramebuffer[s],l,I,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+s,0);if(V(I))O(D.TEXTURE_CUBE_MAP);else if(I.mipmaps.length>0)D.texParameteri(D.TEXTURE_CUBE_MAP,D.TEXTURE_MAX_LEVEL,I.mipmaps.length-1);Y.unbindTexture()}else if(q6){for(let s=0,n=t.length;s<n;s++){let Y6=t[s],i=X.get(Y6),H6=D.TEXTURE_2D;if(l.isWebGL3DRenderTarget||l.isWebGLArrayRenderTarget)H6=l.isWebGL3DRenderTarget?D.TEXTURE_3D:D.TEXTURE_2D_ARRAY;if(Y.bindTexture(H6,i.__webglTexture),w6(H6,Y6),M6(c.__webglFramebuffer,l,Y6,D.COLOR_ATTACHMENT0+s,H6,0),V(Y6))O(H6)}Y.unbindTexture()}else{let s=D.TEXTURE_2D;if(l.isWebGL3DRenderTarget||l.isWebGLArrayRenderTarget)s=l.isWebGL3DRenderTarget?D.TEXTURE_3D:D.TEXTURE_2D_ARRAY;if(Y.bindTexture(s,D6.__webglTexture),w6(s,I),I.mipmaps.length>0)for(let n=0;n<I.mipmaps.length;n++)M6(c.__webglFramebuffer[n],l,I,D.COLOR_ATTACHMENT0,s,n);else M6(c.__webglFramebuffer,l,I,D.COLOR_ATTACHMENT0,s,0);if(V(I))O(s);else if(I.mipmaps.length>0)D.texParameteri(s,D.TEXTURE_MAX_LEVEL,I.mipmaps.length-1);Y.unbindTexture()}if(l.depthBuffer)G6(l)}function j6(l){let I=l.textures;for(let c=0,D6=I.length;c<D6;c++){let t=I[c];if(V(t)&&t.mipmapsAutoUpdate===!0){let W6=k(l),q6=X.get(t).__webglTexture;Y.bindTexture(W6,q6),O(W6),Y.unbindTexture()}}}let d6=[];function $7(l){if(l.samples>0){if(X7(l)===!1){let{textures:I,width:c,height:D6}=l,t=D.COLOR_BUFFER_BIT,W6=l.stencilBuffer?D.DEPTH_STENCIL_ATTACHMENT:D.DEPTH_ATTACHMENT,q6=X.get(l),s=I.length>1;if(s)for(let Y6=0;Y6<I.length;Y6++)Y.bindFramebuffer(D.FRAMEBUFFER,q6.__webglMultisampledFramebuffer),D.framebufferRenderbuffer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Y6,D.RENDERBUFFER,null),Y.bindFramebuffer(D.FRAMEBUFFER,q6.__webglFramebuffer),D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0+Y6,D.TEXTURE_2D,null,0);if(Y.bindFramebuffer(D.READ_FRAMEBUFFER,q6.__webglMultisampledFramebuffer),l.texture.mipmaps.length>0)Y.bindFramebuffer(D.DRAW_FRAMEBUFFER,q6.__webglFramebuffer[0]);else Y.bindFramebuffer(D.DRAW_FRAMEBUFFER,q6.__webglFramebuffer);for(let Y6=0;Y6<I.length;Y6++){if(l.resolveDepthBuffer){if(l.depthBuffer)t|=D.DEPTH_BUFFER_BIT;if(l.stencilBuffer&&l.resolveStencilBuffer)t|=D.STENCIL_BUFFER_BIT}if(s){D.framebufferRenderbuffer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.RENDERBUFFER,q6.__webglColorRenderbuffer[Y6]);let i=X.get(I[Y6]).__webglTexture;D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,i,0)}if(D.blitFramebuffer(0,0,c,D6,0,0,c,D6,t,D.NEAREST),Z===!0){if(d6.length=0,d6.push(D.COLOR_ATTACHMENT0+Y6),l.depthBuffer&&l.storeMultisampledDepthBuffer===!1)d6.push(W6);D.invalidateFramebuffer(D.READ_FRAMEBUFFER,d6)}}if(Y.bindFramebuffer(D.READ_FRAMEBUFFER,null),Y.bindFramebuffer(D.DRAW_FRAMEBUFFER,null),s)for(let Y6=0;Y6<I.length;Y6++){Y.bindFramebuffer(D.FRAMEBUFFER,q6.__webglMultisampledFramebuffer),D.framebufferRenderbuffer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Y6,D.RENDERBUFFER,q6.__webglColorRenderbuffer[Y6]);let i=X.get(I[Y6]).__webglTexture;Y.bindFramebuffer(D.FRAMEBUFFER,q6.__webglFramebuffer),D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0+Y6,D.TEXTURE_2D,i,0)}Y.bindFramebuffer(D.DRAW_FRAMEBUFFER,q6.__webglMultisampledFramebuffer)}else if(l.depthBuffer&&l.storeMultisampledDepthBuffer===!1&&Z){let I=l.stencilBuffer?D.DEPTH_STENCIL_ATTACHMENT:D.DEPTH_ATTACHMENT;D.invalidateFramebuffer(D.DRAW_FRAMEBUFFER,[I])}}}function h6(l){return Math.min(N.maxSamples,l.samples)}function X7(l){let I=X.get(l);return l.samples>0&&$.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function s6(l){let I=M.render.frame;if(H.get(l)!==I)H.set(l,I),l.update()}function M7(l,I){let{colorSpace:c,format:D6,type:t}=l;if(l.isCompressedTexture===!0||l.isVideoTexture===!0)return I;if(c!==QX&&c!==G2)if(N3.getTransfer(c)===O3){if(D6!==h3||t!==j3)b7("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else l7("WebGLTextures: Unsupported texture color space:",c);return I}function Y7(l){if(typeof HTMLImageElement<"u"&&l instanceof HTMLImageElement)Q.width=l.naturalWidth||l.width,Q.height=l.naturalHeight||l.height;else if(typeof VideoFrame<"u"&&l instanceof VideoFrame)Q.width=l.displayWidth,Q.height=l.displayHeight;else Q.width=l.width,Q.height=l.height;return Q}this.allocateTextureUnit=g,this.resetTextureUnits=r,this.getTextureUnits=q,this.setTextureUnits=x,this.setTexture2D=o,this.setTexture2DArray=A6,this.setTexture3D=E6,this.setTextureCube=X6,this.rebindTextures=U6,this.setupRenderTarget=m,this.updateRenderTargetMipmap=j6,this.updateMultisampleRenderTarget=$7,this.setupDepthRenderbuffer=G6,this.setupFrameBufferTexture=M6,this.useMultisampledRTT=X7,this.dispose=h}function LG(D,$){function Y(X,N=G2){let K,M=N3.getTransfer(N);if(X===j3)return D.UNSIGNED_BYTE;if(X===IY)return D.UNSIGNED_SHORT_4_4_4_4;if(X===zY)return D.UNSIGNED_SHORT_5_5_5_1;if(X===Y1)return D.UNSIGNED_INT_5_9_9_9_REV;if(X===X1)return D.UNSIGNED_INT_10F_11F_11F_REV;if(X===D1)return D.BYTE;if(X===$1)return D.SHORT;if(X===f4)return D.UNSIGNED_SHORT;if(X===AY)return D.INT;if(X===l0)return D.UNSIGNED_INT;if(X===o5)return D.FLOAT;if(X===$5)return D.HALF_FLOAT;if(X===N1)return D.ALPHA;if(X===K1)return D.RGB;if(X===h3)return D.RGBA;if(X===r2)return D.DEPTH_COMPONENT;if(X===d0)return D.DEPTH_STENCIL;if(X===M1)return D.RED;if(X===kY)return D.RED_INTEGER;if(X===W2)return D.RG;if(X===TY)return D.RG_INTEGER;if(X===SY)return D.RGBA_INTEGER;if(X===hD||X===xD||X===gD||X===uD)if(M===O3)if(K=$.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if(X===hD)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(X===xD)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(X===gD)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(X===uD)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=$.get("WEBGL_compressed_texture_s3tc"),K!==null){if(X===hD)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if(X===xD)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(X===gD)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(X===uD)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(X===jY||X===wY||X===fY||X===vY)if(K=$.get("WEBGL_compressed_texture_pvrtc"),K!==null){if(X===jY)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(X===wY)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(X===fY)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(X===vY)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(X===yY||X===bY||X===hY||X===xY||X===gY||X===mD||X===uY)if(K=$.get("WEBGL_compressed_texture_etc"),K!==null){if(X===yY||X===bY)return M===O3?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if(X===hY)return M===O3?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC;if(X===xY)return K.COMPRESSED_R11_EAC;if(X===gY)return K.COMPRESSED_SIGNED_R11_EAC;if(X===mD)return K.COMPRESSED_RG11_EAC;if(X===uY)return K.COMPRESSED_SIGNED_RG11_EAC}else return null;if(X===mY||X===pY||X===lY||X===dY||X===cY||X===nY||X===iY||X===oY||X===sY||X===aY||X===rY||X===tY||X===eY||X===DX)if(K=$.get("WEBGL_compressed_texture_astc"),K!==null){if(X===mY)return M===O3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if(X===pY)return M===O3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if(X===lY)return M===O3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if(X===dY)return M===O3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if(X===cY)return M===O3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if(X===nY)return M===O3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if(X===iY)return M===O3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if(X===oY)return M===O3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if(X===sY)return M===O3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if(X===aY)return M===O3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if(X===rY)return M===O3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if(X===tY)return M===O3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if(X===eY)return M===O3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if(X===DX)return M===O3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(X===$X||X===YX||X===XX)if(K=$.get("EXT_texture_compression_bptc"),K!==null){if(X===$X)return M===O3?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(X===YX)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(X===XX)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(X===NX||X===KX||X===pD||X===MX)if(K=$.get("EXT_texture_compression_rgtc"),K!==null){if(X===NX)return K.COMPRESSED_RED_RGTC1_EXT;if(X===KX)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(X===pD)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if(X===MX)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(X===L2)return D.UNSIGNED_INT_24_8;return D[X]!==void 0?D[X]:null}return{convert:Y}}var WG=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GG=`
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

}`;class Z9{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(D,$){if(this.texture===null){let Y=new eD(D.texture);if(D.depthNear!==$.depthNear||D.depthFar!==$.depthFar)this.depthNear=D.depthNear,this.depthFar=D.depthFar;this.texture=Y}}getMesh(D){if(this.texture!==null){if(this.mesh===null){let $=D.cameras[0].viewport,Y=new A3({vertexShader:WG,fragmentShader:GG,uniforms:{depthColor:{value:this.texture},depthWidth:{value:$.z},depthHeight:{value:$.w}}});this.mesh=new Z3(new E2(20,20),Y)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class L9 extends V0{constructor(D,$){super();let Y=this,X=null,N=1,K=null,M="local-floor",J=1,Z=null,Q=null,H=null,G=null,W=null,E=null,F=typeof XRWebGLBinding<"u",R=new Z9,C={},U=$.getContextAttributes(),B=null,V=null,O=[],k=[],P=new g7,L=null,A=null,T=new R5;T.viewport=new E3;let z=new R5;z.viewport=new E3;let _=[T,z],j=new vX,f=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(g){let y=O[g];if(y===void 0)y=new y4,O[g]=y;return y.getTargetRaySpace()},this.getControllerGrip=function(g){let y=O[g];if(y===void 0)y=new y4,O[g]=y;return y.getGripSpace()},this.getHand=function(g){let y=O[g];if(y===void 0)y=new y4,O[g]=y;return y.getHandSpace()};function h(g){let y=k.indexOf(g.inputSource);if(y===-1)return;let o=O[y];if(o!==void 0)o.update(g.inputSource,g.frame,Z||K),o.dispatchEvent({type:g.type,data:g.inputSource})}function v(){X.removeEventListener("select",h),X.removeEventListener("selectstart",h),X.removeEventListener("selectend",h),X.removeEventListener("squeeze",h),X.removeEventListener("squeezestart",h),X.removeEventListener("squeezeend",h),X.removeEventListener("end",v),X.removeEventListener("inputsourceschange",u);for(let g=0;g<O.length;g++){let y=k[g];if(y===null)continue;k[g]=null,O[g].disconnect(y)}f=null,S=null,R.reset();for(let g in C)delete C[g];if(D.setRenderTarget(B),W=null,G=null,H=null,X=null,V=null,x.stop(),Y.isPresenting=!1,D.setPixelRatio(L),D.setSize(P.width,P.height,!1),A!==null){let g=A.camera;g.fov=A.fov,g.zoom=A.zoom,g.updateProjectionMatrix(),A=null}Y.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(g){if(N=g,Y.isPresenting===!0)b7("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(g){if(M=g,Y.isPresenting===!0)b7("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return Z||K},this.setReferenceSpace=function(g){Z=g},this.getBaseLayer=function(){return G!==null?G:W},this.getBinding=function(){if(H===null&&F)H=new XRWebGLBinding(X,$);return H},this.getFrame=function(){return E},this.getSession=function(){return X},this.setSession=async function(g){if(X=g,X!==null){if(B=D.getRenderTarget(),X.addEventListener("select",h),X.addEventListener("selectstart",h),X.addEventListener("selectend",h),X.addEventListener("squeeze",h),X.addEventListener("squeezestart",h),X.addEventListener("squeezeend",h),X.addEventListener("end",v),X.addEventListener("inputsourceschange",u),U.xrCompatible!==!0)await $.makeXRCompatible();if(L=D.getPixelRatio(),D.getSize(P),!(F&&("createProjectionLayer"in XRWebGLBinding.prototype))){let o={antialias:U.antialias,alpha:!0,depth:U.depth,stencil:U.stencil,framebufferScaleFactor:N};W=new XRWebGLLayer(X,$,o),X.updateRenderState({baseLayer:W}),D.setPixelRatio(1),D.setSize(W.framebufferWidth,W.framebufferHeight,!1),V=new w3(W.framebufferWidth,W.framebufferHeight,{format:h3,type:j3,colorSpace:D.outputColorSpace,stencilBuffer:U.stencil,resolveDepthBuffer:W.ignoreDepthValues===!1,resolveStencilBuffer:W.ignoreDepthValues===!1,storeMultisampledDepthBuffer:W.ignoreDepthValues===!1,storeMultisampledStencilBuffer:W.ignoreDepthValues===!1})}else{let o=null,A6=null,E6=null;if(U.depth)E6=U.stencil?$.DEPTH24_STENCIL8:$.DEPTH_COMPONENT24,o=U.stencil?d0:r2,A6=U.stencil?L2:l0;let X6={colorFormat:$.RGBA8,depthFormat:E6,scaleFactor:N};H=this.getBinding(),G=H.createProjectionLayer(X6),X.updateRenderState({layers:[G]}),D.setPixelRatio(1),D.setSize(G.textureWidth,G.textureHeight,!1),V=new w3(G.textureWidth,G.textureHeight,{format:h3,type:j3,depthTexture:new i0(G.textureWidth,G.textureHeight,A6,void 0,void 0,void 0,void 0,void 0,void 0,o),stencilBuffer:U.stencil,colorSpace:D.outputColorSpace,samples:U.antialias?4:0,resolveDepthBuffer:G.ignoreDepthValues===!1,resolveStencilBuffer:G.ignoreDepthValues===!1,storeMultisampledDepthBuffer:G.ignoreDepthValues===!1,storeMultisampledStencilBuffer:G.ignoreDepthValues===!1})}V.isXRRenderTarget=!0,this.setFoveation(J),Z=null,K=await X.requestReferenceSpace(M),x.setContext(X),x.start(),Y.isPresenting=!0,Y.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(X!==null)return X.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function u(g){for(let y=0;y<g.removed.length;y++){let o=g.removed[y],A6=k.indexOf(o);if(A6>=0)k[A6]=null,O[A6].disconnect(o)}for(let y=0;y<g.added.length;y++){let o=g.added[y],A6=k.indexOf(o);if(A6===-1){for(let X6=0;X6<O.length;X6++)if(X6>=k.length){k.push(o),A6=X6;break}else if(k[X6]===null){k[X6]=o,A6=X6;break}if(A6===-1)break}let E6=O[A6];if(E6)E6.connect(o)}}function $6(g,y){if(y===null)g.matrixWorld.copy(g.matrix);else g.matrixWorld.multiplyMatrices(y.matrixWorld,g.matrix);g.matrixWorldInverse.copy(g.matrixWorld).invert()}this.updateCamera=function(g){if(X===null)return;let{near:y,far:o}=g;if(R.texture!==null){if(R.depthNear>0)y=R.depthNear;if(R.depthFar>0)o=R.depthFar}if(j.near=z.near=T.near=y,j.far=z.far=T.far=o,f!==j.near||S!==j.far)X.updateRenderState({depthNear:j.near,depthFar:j.far}),f=j.near,S=j.far;j.layers.mask=g.layers.mask|6,T.layers.mask=j.layers.mask&-5,z.layers.mask=j.layers.mask&-3;let A6=g.parent,E6=j.cameras;$6(j,A6);for(let X6=0;X6<E6.length;X6++)$6(E6[X6],A6);if(j.projectionMatrix.copy(T.projectionMatrix),j.projectionMatrixInverse.copy(T.projectionMatrixInverse),A===null&&g.isPerspectiveCamera)A={camera:g,fov:g.fov,zoom:g.zoom};d(g,j,A6)};function d(g,y,o){if(o===null)g.matrix.copy(y.matrixWorld);else g.matrix.copy(o.matrixWorld),g.matrix.invert(),g.matrix.multiply(y.matrixWorld);if(g.matrix.decompose(g.position,g.quaternion,g.scale),g.updateMatrixWorld(!0),g.projectionMatrix.copy(y.projectionMatrix),g.projectionMatrixInverse.copy(y.projectionMatrixInverse),g.isPerspectiveCamera)g.fov=fD*2*Math.atan(1/g.projectionMatrix.elements[5]),g.zoom=1}this.getCamera=function(){return j},this.getFoveation=function(){if(G===null&&W===null)return;return J},this.setFoveation=function(g){if(J=g,G!==null)G.fixedFoveation=g;if(W!==null&&W.fixedFoveation!==void 0)W.fixedFoveation=g},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(j)},this.getCameraTexture=function(g){return C[g]};let r=null;function q(g,y){if(Q=y.getViewerPose(Z||K),E=y,Q!==null){let o=Q.views;if(W!==null)D.setRenderTargetFramebuffer(V,W.framebuffer),D.setRenderTarget(V);let A6=!1;if(o.length!==j.cameras.length)j.cameras.length=0,A6=!0;for(let e=0;e<o.length;e++){let p=o[e],w6=null;if(W!==null)w6=W.getViewport(p);else{let n6=H.getViewSubImage(G,p);if(w6=n6.viewport,e===0)D.setRenderTargetTextures(V,n6.colorTexture,n6.depthStencilTexture),D.setRenderTarget(V)}let _6=_[e];if(_6===void 0)_6=new R5,_6.layers.enable(e),_6.viewport=new E3,_[e]=_6;if(_6.matrix.fromArray(p.transform.matrix),_6.matrix.decompose(_6.position,_6.quaternion,_6.scale),_6.projectionMatrix.fromArray(p.projectionMatrix),_6.projectionMatrixInverse.copy(_6.projectionMatrix).invert(),_6.viewport.set(w6.x,w6.y,w6.width,w6.height),e===0)j.matrix.copy(_6.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale);if(A6===!0)j.cameras.push(_6)}let E6=X.enabledFeatures;if(E6&&E6.includes("depth-sensing")&&X.depthUsage=="gpu-optimized"&&F){H=Y.getBinding();let e=H.getDepthInformation(o[0]);if(e&&e.isValid&&e.texture)R.init(e,X.renderState)}if(E6&&E6.includes("camera-access")&&F){D.state.unbindTexture(),H=Y.getBinding();for(let e=0;e<o.length;e++){let p=o[e].camera;if(p){let w6=C[p];if(!w6)w6=new eD,C[p]=w6;let _6=H.getCameraImage(p);w6.sourceTexture=_6}}}}for(let o=0;o<O.length;o++){let A6=k[o],E6=O[o];if(A6!==null&&E6!==void 0)E6.update(A6,y,Z||K)}if(r)r(g,y);if(y.detectedPlanes)Y.dispatchEvent({type:"planesdetected",data:y});E=null}let x=new o1;x.setAnimationLoop(q),this.setAnimationLoop=function(g){r=g},this.dispose=function(){}}}var HG=new h7,W9=new n7;W9.set(-1,0,0,0,1,0,0,0,1);function UG(D,$){function Y(C,U){if(C.matrixAutoUpdate===!0)C.updateMatrix();U.value.copy(C.matrix)}function X(C,U){if(U.color.getRGB(C.fogColor.value,OX(D)),U.isFog)C.fogNear.value=U.near,C.fogFar.value=U.far;else if(U.isFogExp2)C.fogDensity.value=U.density}function N(C,U,B,V,O){if(U.isNodeMaterial)U.uniformsNeedUpdate=!1;else if(U.isMeshBasicMaterial)K(C,U);else if(U.isMeshLambertMaterial){if(K(C,U),U.envMap)C.envMapIntensity.value=U.envMapIntensity}else if(U.isMeshToonMaterial)K(C,U),G(C,U);else if(U.isMeshPhongMaterial){if(K(C,U),H(C,U),U.envMap)C.envMapIntensity.value=U.envMapIntensity}else if(U.isMeshStandardMaterial){if(K(C,U),W(C,U),U.isMeshPhysicalMaterial)E(C,U,O)}else if(U.isMeshMatcapMaterial)K(C,U),F(C,U);else if(U.isMeshDepthMaterial)K(C,U);else if(U.isMeshDistanceMaterial)K(C,U),R(C,U);else if(U.isMeshNormalMaterial)K(C,U);else if(U.isLineBasicMaterial){if(M(C,U),U.isLineDashedMaterial)J(C,U)}else if(U.isPointsMaterial)Z(C,U,B,V);else if(U.isSpriteMaterial)Q(C,U);else if(U.isShadowMaterial)C.color.value.copy(U.color),C.opacity.value=U.opacity;else if(U.isShaderMaterial)U.uniformsNeedUpdate=!1}function K(C,U){if(C.opacity.value=U.opacity,U.color)C.diffuse.value.copy(U.color);if(U.emissive)C.emissive.value.copy(U.emissive).multiplyScalar(U.emissiveIntensity);if(U.map)C.map.value=U.map,Y(U.map,C.mapTransform);if(U.alphaMap)C.alphaMap.value=U.alphaMap,Y(U.alphaMap,C.alphaMapTransform);if(U.bumpMap){if(C.bumpMap.value=U.bumpMap,Y(U.bumpMap,C.bumpMapTransform),C.bumpScale.value=U.bumpScale,U.side===Q5)C.bumpScale.value*=-1}if(U.normalMap){if(C.normalMap.value=U.normalMap,Y(U.normalMap,C.normalMapTransform),C.normalScale.value.copy(U.normalScale),U.side===Q5)C.normalScale.value.negate()}if(U.displacementMap)C.displacementMap.value=U.displacementMap,Y(U.displacementMap,C.displacementMapTransform),C.displacementScale.value=U.displacementScale,C.displacementBias.value=U.displacementBias;if(U.emissiveMap)C.emissiveMap.value=U.emissiveMap,Y(U.emissiveMap,C.emissiveMapTransform);if(U.specularMap)C.specularMap.value=U.specularMap,Y(U.specularMap,C.specularMapTransform);if(U.alphaTest>0)C.alphaTest.value=U.alphaTest;let B=$.get(U),V=B.envMap,O=B.envMapRotation;if(V){if(C.envMap.value=V,C.envMapRotation.value.setFromMatrix4(HG.makeRotationFromEuler(O)).transpose(),V.isCubeTexture&&V.isRenderTargetTexture===!1)C.envMapRotation.value.premultiply(W9);C.reflectivity.value=U.reflectivity,C.ior.value=U.ior,C.refractionRatio.value=U.refractionRatio}if(U.lightMap)C.lightMap.value=U.lightMap,C.lightMapIntensity.value=U.lightMapIntensity,Y(U.lightMap,C.lightMapTransform);if(U.aoMap)C.aoMap.value=U.aoMap,C.aoMapIntensity.value=U.aoMapIntensity,Y(U.aoMap,C.aoMapTransform)}function M(C,U){if(C.diffuse.value.copy(U.color),C.opacity.value=U.opacity,U.map)C.map.value=U.map,Y(U.map,C.mapTransform)}function J(C,U){C.dashSize.value=U.dashSize,C.totalSize.value=U.dashSize+U.gapSize,C.scale.value=U.scale}function Z(C,U,B,V){if(C.diffuse.value.copy(U.color),C.opacity.value=U.opacity,C.size.value=U.size*B,C.scale.value=V*0.5,U.map)C.map.value=U.map,Y(U.map,C.uvTransform);if(U.alphaMap)C.alphaMap.value=U.alphaMap,Y(U.alphaMap,C.alphaMapTransform);if(U.alphaTest>0)C.alphaTest.value=U.alphaTest}function Q(C,U){if(C.diffuse.value.copy(U.color),C.opacity.value=U.opacity,C.rotation.value=U.rotation,U.map)C.map.value=U.map,Y(U.map,C.mapTransform);if(U.alphaMap)C.alphaMap.value=U.alphaMap,Y(U.alphaMap,C.alphaMapTransform);if(U.alphaTest>0)C.alphaTest.value=U.alphaTest}function H(C,U){C.specular.value.copy(U.specular),C.shininess.value=Math.max(U.shininess,0.0001)}function G(C,U){if(U.gradientMap)C.gradientMap.value=U.gradientMap}function W(C,U){if(C.metalness.value=U.metalness,U.metalnessMap)C.metalnessMap.value=U.metalnessMap,Y(U.metalnessMap,C.metalnessMapTransform);if(C.roughness.value=U.roughness,U.roughnessMap)C.roughnessMap.value=U.roughnessMap,Y(U.roughnessMap,C.roughnessMapTransform);if(U.envMap)C.envMapIntensity.value=U.envMapIntensity}function E(C,U,B){if(C.ior.value=U.ior,U.diffuseRoughness>0){if(C.diffuseRoughness.value=U.diffuseRoughness,U.diffuseRoughnessMap)C.diffuseRoughnessMap.value=U.diffuseRoughnessMap,Y(U.diffuseRoughnessMap,C.diffuseRoughnessMapTransform)}if(U.sheen>0){if(C.sheenColor.value.copy(U.sheenColor).multiplyScalar(U.sheen),C.sheenRoughness.value=U.sheenRoughness,U.sheenColorMap)C.sheenColorMap.value=U.sheenColorMap,Y(U.sheenColorMap,C.sheenColorMapTransform);if(U.sheenRoughnessMap)C.sheenRoughnessMap.value=U.sheenRoughnessMap,Y(U.sheenRoughnessMap,C.sheenRoughnessMapTransform)}if(U.clearcoat>0){if(C.clearcoat.value=U.clearcoat,C.clearcoatRoughness.value=U.clearcoatRoughness,U.clearcoatMap)C.clearcoatMap.value=U.clearcoatMap,Y(U.clearcoatMap,C.clearcoatMapTransform);if(U.clearcoatRoughnessMap)C.clearcoatRoughnessMap.value=U.clearcoatRoughnessMap,Y(U.clearcoatRoughnessMap,C.clearcoatRoughnessMapTransform);if(U.clearcoatNormalMap){if(C.clearcoatNormalMap.value=U.clearcoatNormalMap,Y(U.clearcoatNormalMap,C.clearcoatNormalMapTransform),C.clearcoatNormalScale.value.copy(U.clearcoatNormalScale),U.side===Q5)C.clearcoatNormalScale.value.negate()}}if(U.dispersion>0)C.dispersion.value=U.dispersion;if(U.retroreflectivity>0)C.retroreflectivity.value=U.retroreflectivity;if(U.iridescence>0){if(C.iridescence.value=U.iridescence,C.iridescenceIOR.value=U.iridescenceIOR,C.iridescenceThicknessMinimum.value=U.iridescenceThicknessMinimum,C.iridescenceThicknessMaximum.value=U.iridescenceThicknessMaximum,U.iridescenceMap)C.iridescenceMap.value=U.iridescenceMap,Y(U.iridescenceMap,C.iridescenceMapTransform);if(U.iridescenceThicknessMap)C.iridescenceThicknessMap.value=U.iridescenceThicknessMap,Y(U.iridescenceThicknessMap,C.iridescenceThicknessMapTransform)}if(U.transmission>0){if(C.transmission.value=U.transmission,C.transmissionSamplerMap.value=B.texture,C.transmissionSamplerSize.value.set(B.width,B.height),U.transmissionMap)C.transmissionMap.value=U.transmissionMap,Y(U.transmissionMap,C.transmissionMapTransform);if(C.thickness.value=U.thickness,U.thicknessMap)C.thicknessMap.value=U.thicknessMap,Y(U.thicknessMap,C.thicknessMapTransform);C.attenuationDistance.value=U.attenuationDistance,C.attenuationColor.value.copy(U.attenuationColor)}if(U.anisotropy>0){if(C.anisotropyVector.value.set(U.anisotropy*Math.cos(U.anisotropyRotation),U.anisotropy*Math.sin(U.anisotropyRotation)),U.anisotropyMap)C.anisotropyMap.value=U.anisotropyMap,Y(U.anisotropyMap,C.anisotropyMapTransform)}if(C.specularIntensity.value=U.specularIntensity,C.specularColor.value.copy(U.specularColor),U.specularColorMap)C.specularColorMap.value=U.specularColorMap,Y(U.specularColorMap,C.specularColorMapTransform);if(U.specularIntensityMap)C.specularIntensityMap.value=U.specularIntensityMap,Y(U.specularIntensityMap,C.specularIntensityMapTransform)}function F(C,U){if(U.matcap)C.matcap.value=U.matcap}function R(C,U){let B=$.get(U).light;C.referencePosition.value.setFromMatrixPosition(B.matrixWorld),C.nearDistance.value=B.shadow.camera.near,C.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:X,refreshMaterialUniforms:N}}function EG(D,$,Y,X){let N={},K={};function M(B,V){let O=V.program;X.uniformBlockBinding(B,O,N[B.id])}function J(B,V){let O=N[B.id];if(O===void 0)F(B),O=Z(B),N[B.id]=O,B.addEventListener("dispose",C);let k=V.program;X.updateUBOMapping(B,k);let P=$.render.frame;if(K[B.id]!==P)Q(B),K[B.id]=P}function Z(B){let V=D.createBuffer(),O=B.__size,k=B.usage;return D.bindBuffer(D.UNIFORM_BUFFER,V),D.bufferData(D.UNIFORM_BUFFER,O,k),D.bindBuffer(D.UNIFORM_BUFFER,null),V}function Q(B){let V=N[B.id],O=B.uniforms,k=B.__cache;D.bindBuffer(D.UNIFORM_BUFFER,V);for(let P=0,L=O.length;P<L;P++){let A=O[P];if(Array.isArray(A))for(let T=0,z=A.length;T<z;T++)H(A[T],P,T,k);else H(A,P,0,k)}D.bindBuffer(D.UNIFORM_BUFFER,null)}function H(B,V,O,k){if(W(B,V,O,k)===!0){let{__offset:P,value:L}=B;if(Array.isArray(L)){let A=0;for(let T=0;T<L.length;T++){let z=L[T],_=R(z,!0);G(z,B.__data,A),A+=_.storage/Float32Array.BYTES_PER_ELEMENT}}else G(L,B.__data,0);D.bufferSubData(D.UNIFORM_BUFFER,P,B.__data)}}function G(B,V,O){if(typeof B==="number"||typeof B==="boolean")V[O]=B;else if(B.isMatrix3)V[O]=B.elements[0],V[O+1]=B.elements[1],V[O+2]=B.elements[2],V[O+3]=0,V[O+4]=B.elements[3],V[O+5]=B.elements[4],V[O+6]=B.elements[5],V[O+7]=0,V[O+8]=B.elements[6],V[O+9]=B.elements[7],V[O+10]=B.elements[8],V[O+11]=0;else if(ArrayBuffer.isView(B))V.set(B.subarray(0,V.length-O),O);else B.toArray(V,O)}function W(B,V,O,k){let P=B.value,L=V+"_"+O;if(Array.isArray(P)){if(k[L]===void 0)k[L]=[];let A=k[L],T=!1;for(let z=0;z<P.length;z++)if(E(P[z],A,z)===!0)T=!0;return T}return E(P,k,L)}function E(B,V,O){if(V[O]===void 0){if(typeof B==="number"||typeof B==="boolean")V[O]=B;else if(ArrayBuffer.isView(B))V[O]=B.slice();else V[O]=B.clone();return!0}else{let k=V[O];if(typeof B==="number"||typeof B==="boolean"){if(k!==B)return V[O]=B,!0}else if(ArrayBuffer.isView(B))return!0;else if(k.equals(B)===!1)return k.copy(B),!0}return!1}function F(B){let V=B.uniforms,O=0,k=16;for(let L=0,A=V.length;L<A;L++){let T=Array.isArray(V[L])?V[L]:[V[L]];for(let z=0,_=T.length;z<_;z++){let j=T[z],f=Array.isArray(j.value)?j.value:[j.value],S=Array.isArray(V[L])||Array.isArray(j.value),h=O;for(let u=0,$6=f.length;u<$6;u++){let d=f[u],r=R(d,S),q=O%k,x=q%r.boundary,g=q+x;if(O+=x,g!==0&&k-g<r.storage)O+=k-g;if(u===0)h=O;O+=r.storage}let v=j.type==="int"?Int32Array:j.type==="uint"?Uint32Array:Float32Array;j.__data=new v((O-h)/Float32Array.BYTES_PER_ELEMENT),j.__offset=h}}let P=O%k;if(P>0)O+=k-P;return B.__size=O,B.__cache={},this}function R(B,V){let O={boundary:0,storage:0};if(typeof B==="number"||typeof B==="boolean")O.boundary=4,O.storage=4;else if(B.isVector2)O.boundary=8,O.storage=8;else if(B.isVector3||B.isColor)O.boundary=16,O.storage=12;else if(B.isVector4)O.boundary=16,O.storage=16;else if(B.isMatrix3)O.boundary=16,O.storage=48;else if(B.isMatrix4)O.boundary=16,O.storage=64;else if(B.isTexture)b7("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(B))O.boundary=16,O.storage=B.byteLength;else b7("WebGLRenderer: Unsupported uniform value type.",B);if(V===!0)O.boundary=16,O.storage=Math.ceil(O.storage/16)*16;return O}function C(B){let V=B.target;V.removeEventListener("dispose",C),D.deleteBuffer(N[V.id]),delete N[V.id],delete K[V.id]}function U(){for(let B in N)D.deleteBuffer(N[B]);N={},K={}}return{bind:M,update:J,dispose:U}}var CG=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),K0=null;function BG(){if(K0===null)K0=new T5(CG,16,16,W2,$5),K0.name="DFG_LUT",K0.minFilter=V3,K0.magFilter=V3,K0.wrapS=P0,K0.wrapT=P0,K0.generateMipmaps=!1,K0.needsUpdate=!0;return K0}class mX{constructor(D={}){let{canvas:$=H1(),context:Y=null,depth:X=!0,stencil:N=!1,alpha:K=!1,antialias:M=!1,premultipliedAlpha:J=!0,preserveDrawingBuffer:Z=!1,powerPreference:Q="default",failIfMajorPerformanceCaveat:H=!1,reversedDepthBuffer:G=!1,outputBufferType:W=j3}=D;this.isWebGLRenderer=!0;let E;if(Y!==null){if(typeof WebGLRenderingContext<"u"&&Y instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=Y.getContextAttributes().alpha}else E=K;let F=W,R=new Set([SY,TY,kY]),C=new Set([j3,l0,f4,L2,IY,zY]),U=new Uint32Array(4),B=new Int32Array(4),V={textures:[],min:[],max:[],resolution:[]},O=null,k=null,P=[],L=[],A=null;this.domElement=$,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=X0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,z=!1,_=null,j=null,f=null,S=null;this._outputColorSpace=t2;let h=0,v=0,u=null,$6=-1,d=null,r=new E3,q=new E3,x=null,g=new j7(0),y=0,o=$.width,A6=$.height,E6=1,X6=null,N6=null,e=new E3(0,0,o,A6),p=new E3(0,0,o,A6),w6=!1,_6=new O0,n6=new aD,b=!1,v6=!1,Q6=new h7,M6=new a,O6=new E3,C6={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},G6=!1;function U6(){return u===null?E6:1}let m=Y;function j6(w,K6){return $.getContext(w,K6)}let d6,$7,h6,X7,s6,M7,Y7,l,I,c,D6,t,W6,q6,s,n,Y6,i,H6,L6,z6,P6,B6;try{let w={alpha:!0,depth:X,stencil:N,antialias:M,premultipliedAlpha:J,preserveDrawingBuffer:Z,powerPreference:Q,failIfMajorPerformanceCaveat:H};if("setAttribute"in $)$.setAttribute("data-engine",`three.js r${RN}`);if($.addEventListener("webglcontextlost",S6,!1),$.addEventListener("webglcontextrestored",g6,!1),$.addEventListener("webglcontextcreationerror",o6,!1),m===null){if(m=j6("webgl2",w),m===null)if(j6("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}I6()}catch(w){throw $.removeEventListener("webglcontextlost",S6,!1),$.removeEventListener("webglcontextrestored",g6,!1),$.removeEventListener("webglcontextcreationerror",o6,!1),l7("WebGLRenderer: "+w.message),w}function I6(){if(d6=new kL(m),d6.init(),z6=new LG(m,d6),$7=new BL(m,d6,D,z6),h6=new QG(m,d6),$7.reversedDepthBuffer&&G)h6.buffers.depth.setReversed(!0);j=m.createFramebuffer(),f=m.createFramebuffer(),S=m.createFramebuffer(),X7=new jL(m),s6=new oW,M7=new ZG(m,d6,h6,s6,$7,z6,X7),Y7=new zL(T),l=new fJ(m),P6=new EL(m,l),I=new TL(m,l,X7,P6),c=new fL(m,I,l,P6,X7),i=new wL(m,$7,M7),s=new FL(s6),D6=new iW(T,Y7,d6,$7,P6,s),t=new UG(T,s6),W6=new aW,q6=new YG(d6),Y6=new UL(T,Y7,h6,c,E,J),n=new JG(T,c,$7),B6=new EG(m,X7,$7,h6),H6=new CL(m,d6,X7),L6=new SL(m,d6,X7),X7.programs=D6.programs,T.capabilities=$7,T.extensions=d6,T.properties=s6,T.renderLists=W6,T.shadowMap=n,T.state=h6,T.info=X7}if(F!==j3)A=new yL(F,$.width,$.height,M,X,N);let u6=new L9(T,m);this.xr=u6,this.getContext=function(){return m},this.getContextAttributes=function(){return m.getContextAttributes()},this.forceContextLoss=function(){let w=d6.get("WEBGL_lose_context");if(w)w.loseContext()},this.forceContextRestore=function(){let w=d6.get("WEBGL_lose_context");if(w)w.restoreContext()},this.getPixelRatio=function(){return E6},this.setPixelRatio=function(w){if(w===void 0)return;E6=w,this.setSize(o,A6,!1)},this.getSize=function(w){return w.set(o,A6)},this.setSize=function(w,K6,k6=!0){if(u6.isPresenting){b7("WebGLRenderer: Can't change size while VR device is presenting.");return}if(o=w,A6=K6,$.width=Math.floor(w*E6),$.height=Math.floor(K6*E6),k6===!0)$.style.width=w+"px",$.style.height=K6+"px";if(A!==null)A.setSize($.width,$.height);this.setViewport(0,0,w,K6)},this.getDrawingBufferSize=function(w){return w.set(o*E6,A6*E6).floor()},this.setDrawingBufferSize=function(w,K6,k6){o=w,A6=K6,E6=k6,$.width=Math.floor(w*k6),$.height=Math.floor(K6*k6),this.setViewport(0,0,w,K6)},this.setEffects=function(w){if(F===j3){l7("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let K6=0;K6<w.length;K6++)if(w[K6].isOutputPass===!0){b7("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(r)},this.getViewport=function(w){return w.copy(e)},this.setViewport=function(w,K6,k6,F6){if(w.isVector4)e.set(w.x,w.y,w.z,w.w);else e.set(w,K6,k6,F6);h6.viewport(r.copy(e).multiplyScalar(U6()).round())},this.getScissor=function(w){return w.copy(p)},this.setScissor=function(w,K6,k6,F6){if(w.isVector4)p.set(w.x,w.y,w.z,w.w);else p.set(w,K6,k6,F6);h6.scissor(q.copy(p).multiplyScalar(U6()).round())},this.getScissorTest=function(){return w6},this.setScissorTest=function(w){h6.setScissorTest(w6=w)},this.setOpaqueSort=function(w){X6=w},this.setTransparentSort=function(w){N6=w},this.getClearColor=function(w){return w.copy(Y6.getClearColor())},this.setClearColor=function(){Y6.setClearColor(...arguments)},this.getClearAlpha=function(){return Y6.getClearAlpha()},this.setClearAlpha=function(){Y6.setClearAlpha(...arguments)},this.clear=function(w=!0,K6=!0,k6=!0){let F6=0;if(w){let R6=!1;if(u!==null){let D7=u.texture.format;R6=R.has(D7)}if(R6){let D7=u.texture.type,Q7=C.has(D7),K7=Y6.getClearColor(),L7=Y6.getClearAlpha(),O7=K7.r,S7=K7.g,d7=K7.b;if(Q7)U[0]=O7,U[1]=S7,U[2]=d7,U[3]=L7,m.clearBufferuiv(m.COLOR,0,U);else B[0]=O7,B[1]=S7,B[2]=d7,B[3]=L7,m.clearBufferiv(m.COLOR,0,B)}else F6|=m.COLOR_BUFFER_BIT}if(K6)F6|=m.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(k6)F6|=m.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(F6!==0)m.clear(F6)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),_=w},this.dispose=function(){$.removeEventListener("webglcontextlost",S6,!1),$.removeEventListener("webglcontextrestored",g6,!1),$.removeEventListener("webglcontextcreationerror",o6,!1),Y6.dispose(),W6.dispose(),q6.dispose(),M7.dispose(),s6.dispose(),Y7.dispose(),c.dispose(),I.dispose(),P6.dispose(),B6.dispose(),D6.dispose(),u6.dispose(),u6.removeEventListener("sessionstart",Z6),u6.removeEventListener("sessionend",N7),m6.stop()};function S6(w){w.preventDefault(),z4("WebGLRenderer: Context Lost."),z=!0}function g6(){z4("WebGLRenderer: Context Restored."),z=!1;let w=X7.autoReset,K6=n.enabled,k6=n.autoUpdate,F6=n.needsUpdate,R6=n.type;I6(),X7.autoReset=w,n.enabled=K6,n.autoUpdate=k6,n.needsUpdate=F6,n.type=R6}function o6(w){l7("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function i6(w){let K6=w.target;K6.removeEventListener("dispose",i6),b6(K6)}function b6(w){a6(w),s6.remove(w)}function a6(w){let K6=s6.get(w).programs;if(K6!==void 0){if(K6.forEach(function(k6){D6.releaseProgram(k6)}),w.isShaderMaterial)D6.releaseShaderCache(w)}}this.renderBufferDirect=function(w,K6,k6,F6,R6,D7){if(K6===null)K6=C6;let Q7=R6.isMesh&&R6.matrixWorld.determinantAffine()<0,K7=x7(w,K6,k6,F6,R6);h6.setMaterial(F6,Q7);let L7=k6.index,O7=1;if(F6.wireframe===!0){if(L7=I.getWireframeAttribute(k6),L7===void 0)return;O7=2}let S7=k6.drawRange,d7=k6.attributes.position,H7=S7.start*O7,c7=(S7.start+S7.count)*O7;if(D7!==null)H7=Math.max(H7,D7.start*O7),c7=Math.min(c7,(D7.start+D7.count)*O7);if(L7!==null)H7=Math.max(H7,0),c7=Math.min(c7,L7.count);else if(d7!==void 0&&d7!==null)H7=Math.max(H7,0),c7=Math.min(c7,d7.count);let U3=c7-H7;if(U3<0||U3===1/0)return;P6.setup(R6,F6,K7,k6,L7);let $3,o7=H6;if(L7!==null)$3=l.get(L7),o7=L6,o7.setIndex($3);if(R6.isMesh)if(F6.wireframe===!0)h6.setLineWidth(F6.wireframeLinewidth*U6()),o7.setMode(m.LINES);else o7.setMode(m.TRIANGLES);else if(R6.isLine){let F3=F6.linewidth;if(F3===void 0)F3=1;if(h6.setLineWidth(F3*U6()),R6.isLineSegments)o7.setMode(m.LINES);else if(R6.isLineLoop)o7.setMode(m.LINE_LOOP);else o7.setMode(m.LINE_STRIP)}else if(R6.isPoints)o7.setMode(m.POINTS);else if(R6.isSprite)o7.setMode(m.TRIANGLES);if(R6.isBatchedMesh)if(!d6.get("WEBGL_multi_draw")){let{_multiDrawStarts:F3,_multiDrawCounts:P7,_multiDrawCount:z3}=R6,Q3=L7?l.get(L7).bytesPerElement:1,t5=s6.get(F6).currentProgram.getUniforms();for(let g3=0;g3<z3;g3++)t5.setValue(m,"_gl_DrawID",g3),o7.render(F3[g3]/Q3,P7[g3])}else o7.renderMultiDraw(R6._multiDrawStarts,R6._multiDrawCounts,R6._multiDrawCount);else if(R6.isInstancedMesh)o7.renderInstances(H7,U3,R6.count);else if(k6.isInstancedBufferGeometry){let F3=k6._maxInstanceCount!==void 0?k6._maxInstanceCount:1/0,P7=Math.min(k6.instanceCount,F3);o7.renderInstances(H7,U3,P7)}else o7.render(H7,U3)};function U7(w,K6,k6,F6){if(_!==null&&w.isNodeMaterial)_.setObject(F6,w);if(b===!0)s.setState(w,k6,!1);if(w.transparent===!0&&w.side===b3&&w.forceSinglePass===!1)w.side=Q5,w.needsUpdate=!0,B7(w,K6,F6),w.side=s2,w.needsUpdate=!0,B7(w,K6,F6),w.side=b3;else B7(w,K6,F6)}this.compile=function(w,K6,k6=null){if(k6===null)k6=w;if(_!==null)_.renderStart(w,K6,k6);if(k=q6.get(k6),k.init(K6),L.push(k),k6.traverseVisible(function(R6){if(R6.isLight&&R6.layers.test(K6.layers)){if(k.pushLight(R6),R6.castShadow)k.pushShadow(R6)}}),w!==k6)w.traverseVisible(function(R6){if(R6.isLight&&R6.layers.test(K6.layers)){if(k.pushLight(R6),R6.castShadow)k.pushShadow(R6)}});if(k.setupLights(),_!==null)_.updateLights(k.state.lightsArray);if(v6=this.localClippingEnabled,b=s.init(this.clippingPlanes,v6),b===!0)s.setGlobalState(this.clippingPlanes,K6);if(_!==null)n.render(k.state.shadowsArray,k6,K6);let F6=new Set;if(w.traverse(function(R6){if(!(R6.isMesh||R6.isPoints||R6.isLine||R6.isSprite))return;let D7=R6.material;if(D7)if(Array.isArray(D7))for(let Q7=0;Q7<D7.length;Q7++){let K7=D7[Q7];U7(K7,k6,K6,R6),F6.add(K7)}else U7(D7,k6,K6,R6),F6.add(D7)}),k=L.pop(),_!==null)_.renderEnd();return F6},this.compileAsync=function(w,K6,k6=null){let F6=this.compile(w,K6,k6);return new Promise((R6)=>{function D7(){if(F6.forEach(function(Q7){let L7=s6.get(Q7).currentProgram;if(L7===void 0||L7.isReady())F6.delete(Q7)}),F6.size===0){R6(w);return}setTimeout(D7,10)}if(d6.get("KHR_parallel_shader_compile")!==null)D7();else setTimeout(D7,10)})};let F7=null;function w7(w){if(F7)F7(w)}function Z6(){m6.stop()}function N7(){m6.start()}let m6=new o1;if(m6.setAnimationLoop(w7),typeof self<"u")m6.setContext(self);this.setAnimationLoop=function(w){F7=w,u6.setAnimationLoop(w),w===null?m6.stop():m6.start()},u6.addEventListener("sessionstart",Z6),u6.addEventListener("sessionend",N7),this.render=function(w,K6){if(K6!==void 0&&K6.isCamera!==!0){l7("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(_!==null)_.renderStart(w,K6);let k6=u6.enabled===!0&&u6.isPresenting===!0,F6=A!==null&&(u===null||k6)&&A.begin(T,u);if(w.matrixWorldAutoUpdate===!0)w.updateMatrixWorld();if(K6.parent===null&&K6.matrixWorldAutoUpdate===!0)K6.updateMatrixWorld();if(u6.enabled===!0&&u6.isPresenting===!0&&(A===null||A.isCompositing()===!1)){if(u6.cameraAutoUpdate===!0)u6.updateCamera(K6);K6=u6.getCamera()}if(w.isScene===!0)w.onBeforeRender(T,w,K6,u);if(k=q6.get(w,L.length),k.init(K6),k.state.textureUnits=M7.getTextureUnits(),L.push(k),Q6.multiplyMatrices(K6.projectionMatrix,K6.matrixWorldInverse),K6.isArrayCamera)n6.setFromArrayCamera(K6);else _6.setFromProjectionMatrix(Q6,UX,K6.reversedDepth);if(v6=this.localClippingEnabled,b=s.init(this.clippingPlanes,v6),O=W6.get(w,P.length),O.init(),P.push(O),this.info.render.frame++,u6.enabled===!0&&u6.isPresenting===!0){let Q7=T.xr.getDepthSensingMesh();if(Q7!==null)T6(Q7,K6,-1/0,T.sortObjects)}if(T6(w,K6,0,T.sortObjects),O.finish(),_!==null)_.updateLights(k.state.lightsArray);if(T.sortObjects===!0)O.sort(X6,N6);if(G6=u6.enabled===!1||u6.isPresenting===!1||u6.hasDepthSensing()===!1,G6)Y6.addToRenderList(O,w);if(this.info.autoReset===!0)this.info.reset();if(b===!0)s.beginShadows();let R6=k.state.shadowsArray;if(n.render(R6,w,K6),b===!0)s.endShadows();if((F6&&A.hasRenderPass())===!1){let{opaque:Q7,transmissive:K7}=O;if(k.setupLights(),K6.isArrayCamera){let L7=K6.cameras;if(K7.length>0)for(let O7=0,S7=L7.length;O7<S7;O7++){let d7=L7[O7];r6(Q7,K7,w,d7)}if(G6)Y6.render(w);for(let O7=0,S7=L7.length;O7<S7;O7++){let d7=L7[O7];p6(O,w,d7,d7.viewport)}}else{if(K7.length>0)r6(Q7,K7,w,K6);if(G6)Y6.render(w);p6(O,w,K6)}}if(u!==null&&v===0)M7.updateMultisampleRenderTarget(u),M7.updateRenderTargetMipmap(u);if(F6)A.end(T);if(w.isScene===!0)w.onAfterRender(T,w,K6);if(P6.resetDefaultState(),$6=-1,d=null,L.pop(),L.length>0){if(k=L[L.length-1],M7.setTextureUnits(k.state.textureUnits),b===!0)s.setGlobalState(T.clippingPlanes,k.state.camera)}else k=null;if(P.pop(),P.length>0)O=P[P.length-1];else O=null;if(_!==null)_.renderEnd()};function T6(w,K6,k6,F6){if(w.visible===!1)return;if(w.layers.test(K6.layers)){if(w.isGroup)k6=w.renderOrder;else if(w.isLOD){if(w.autoUpdate===!0)w.update(K6)}else if(w.isLight){if(k.pushLight(w),w.castShadow)k.pushShadow(w)}else if(w.isSprite){let Q7=K6.isArrayCamera?n6:_6;if(!w.frustumCulled||w.intersectsFrustum(Q7)){if(F6)O6.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Q6);let K7=c.update(w),L7=w.material;if(L7.visible)O.push(w,K7,L7,k6,O6.z,null,K6)}}else if(w.isMesh||w.isLine||w.isPoints){let Q7=K6.isArrayCamera?n6:_6;if(!w.frustumCulled||w.intersectsFrustum(Q7)){let K7=c.update(w),L7=w.material;if(F6){if(w.boundingSphere!==void 0){if(w.boundingSphere===null)w.computeBoundingSphere();O6.copy(w.boundingSphere.center)}else{if(K7.boundingSphere===null)K7.computeBoundingSphere();O6.copy(K7.boundingSphere.center)}O6.applyMatrix4(w.matrixWorld).applyMatrix4(Q6)}if(Array.isArray(L7)){let O7=K7.groups;for(let S7=0,d7=O7.length;S7<d7;S7++){let H7=O7[S7],c7=L7[H7.materialIndex];if(c7&&c7.visible)O.push(w,K7,c7,k6,O6.z,H7,K6)}}else if(L7.visible)O.push(w,K7,L7,k6,O6.z,null,K6)}}}let D7=w.children;for(let Q7=0,K7=D7.length;Q7<K7;Q7++)T6(D7[Q7],K6,k6,F6)}function p6(w,K6,k6,F6){let{opaque:R6,transmissive:D7,transparent:Q7}=w;if(k.setupLightsView(k6),b===!0)s.setGlobalState(T.clippingPlanes,k6);if(F6)h6.viewport(r.copy(F6));if(R6.length>0)y6(R6,K6,k6);if(D7.length>0)y6(D7,K6,k6);if(Q7.length>0)y6(Q7,K6,k6);h6.buffers.depth.setTest(!0),h6.buffers.depth.setMask(!0),h6.buffers.color.setMask(!0),h6.setPolygonOffset(!1)}function r6(w,K6,k6,F6){if((k6.isScene===!0?k6.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[F6.id]===void 0){let H7=d6.has("EXT_color_buffer_half_float")||d6.has("EXT_color_buffer_float");k.state.transmissionRenderTarget[F6.id]=new w3(1,1,{generateMipmaps:!0,type:H7?$5:j3,minFilter:Z5,samples:Math.max(4,$7.samples),stencilBuffer:N,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:N3.workingColorSpace})}let D7=k.state.transmissionRenderTarget[F6.id],Q7=F6.viewport||r;D7.setSize(Q7.z*T.transmissionResolutionScale,Q7.w*T.transmissionResolutionScale);let K7=T.getRenderTarget(),L7=T.getActiveCubeFace(),O7=T.getActiveMipmapLevel();if(T.setRenderTarget(D7),T.getClearColor(g),y=T.getClearAlpha(),y<1)T.setClearColor(16777215,0.5);if(T.clear(),G6)Y6.render(k6);let S7=T.toneMapping;T.toneMapping=X0;let d7=F6.viewport;if(F6.viewport!==void 0)F6.viewport=void 0;if(k.setupLightsView(F6),b===!0)s.setGlobalState(T.clippingPlanes,F6);if(y6(w,k6,F6),M7.updateMultisampleRenderTarget(D7),M7.updateRenderTargetMipmap(D7),d6.has("WEBGL_multisampled_render_to_texture")===!1){let H7=!1;for(let c7=0,U3=K6.length;c7<U3;c7++){let $3=K6[c7],{object:o7,geometry:F3,material:P7,group:z3}=$3;if(P7.side===b3&&o7.layers.test(F6.layers)){let Q3=P7.side;P7.side=Q5,P7.needsUpdate=!0,J7(o7,k6,F6,F3,P7,z3),P7.side=Q3,P7.needsUpdate=!0,H7=!0}}if(H7===!0)M7.updateMultisampleRenderTarget(D7),M7.updateRenderTargetMipmap(D7)}if(T.setRenderTarget(K7,L7,O7),T.setClearColor(g,y),d7!==void 0)F6.viewport=d7;T.toneMapping=S7}function y6(w,K6,k6){let F6=K6.isScene===!0?K6.overrideMaterial:null;for(let R6=0,D7=w.length;R6<D7;R6++){let Q7=w[R6],{object:K7,geometry:L7,group:O7}=Q7,S7=Q7.material;if(S7.allowOverride===!0&&F6!==null)S7=F6;if(K7.layers.test(k6.layers))J7(K7,K6,k6,L7,S7,O7)}}function J7(w,K6,k6,F6,R6,D7){if(_!==null&&R6.isNodeMaterial)_.setObject(w,R6);if(w.onBeforeRender(T,K6,k6,F6,R6,D7),w.modelViewMatrix.multiplyMatrices(k6.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),R6.onBeforeRender(T,K6,k6,F6,w,D7),R6.transparent===!0&&R6.side===b3&&R6.forceSinglePass===!1)R6.side=Q5,R6.needsUpdate=!0,T.renderBufferDirect(k6,K6,F6,R6,w,D7),R6.side=s2,R6.needsUpdate=!0,T.renderBufferDirect(k6,K6,F6,R6,w,D7),R6.side=b3;else T.renderBufferDirect(k6,K6,F6,R6,w,D7);w.onAfterRender(T,K6,k6,F6,R6,D7)}function E7(w){let K6=0;for(let k6 of w)if(k6.texture!==null)K6++;return K6}function B7(w,K6,k6){if(K6.isScene!==!0)K6=C6;let F6=s6.get(w),R6=k.state.lights,D7=k.state.shadowsArray,Q7=R6.state.version,K7=D6.getParameters(w,R6.state,D7,K6,k6,k.state.lightProbeGridArray),L7=D6.getProgramCacheKey(K7),O7=F6.programs;F6.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?K6.environment:null,F6.fog=K6.fog;let S7=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;if(F6.envMap=Y7.get(w.envMap||F6.environment,S7),F6.envMapRotation=F6.environment!==null&&w.envMap===null?K6.environmentRotation:w.envMapRotation,O7===void 0)w.addEventListener("dispose",i6),O7=new Map,F6.programs=O7,F6.programVariants=new Map;let d7=O7.get(L7);if(d7!==void 0){if(F6.currentProgram===d7&&F6.lightsStateVersion===Q7)return y7(w,K7),d7}else{if(K7.uniforms=D6.getUniforms(w),_!==null&&w.isNodeMaterial)_.build(w,k6,K7);w.onBeforeCompile(K7,T),d7=D6.acquireProgram(K7,L7),O7.set(L7,d7),F6.uniforms=K7.uniforms}let H7=F6.uniforms;if(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)H7.clippingPlanes=s.uniform;if(y7(w,K7),F6.needsLights=m7(w),F6.lightsStateVersion=Q7,F6.needsLights)H7.ambientLightColor.value=R6.state.ambient,H7.lightProbe.value=R6.state.probe,H7.sunLights.value=R6.state.sun,H7.sunLightShadows.value=R6.state.sunShadow,H7.directionalLights.value=R6.state.directional,H7.directionalLightShadows.value=R6.state.directionalShadow,H7.spotLights.value=R6.state.spot,H7.spotLightShadows.value=R6.state.spotShadow,H7.rectAreaLights.value=R6.state.rectArea,H7.ltc_1.value=R6.state.rectAreaLTC1,H7.ltc_2.value=R6.state.rectAreaLTC2,H7.pointLights.value=R6.state.point,H7.pointLightShadows.value=R6.state.pointShadow,H7.hemisphereLights.value=R6.state.hemi,H7.sunShadowMatrix.value=R6.state.sunShadowMatrix,H7.sunShadowCascade.value=R6.state.sunShadowCascade,H7.directionalShadowMatrix.value=R6.state.directionalShadowMatrix,H7.spotLightMatrix.value=R6.state.spotLightMatrix,H7.spotLightMap.value=R6.state.spotLightMap,H7.pointShadowMatrix.value=R6.state.pointShadowMatrix;return F6.numLightProbeGrids=E7(k.state.lightProbeGridArray),F6.currentProgram=d7,F6.uniformsList=null,d7}function R7(w,K6,k6,F6,R6){let D7=s6.get(w),Q7=D7.currentProgram.id+","+F6+","+R6,K7=D7.programVariants.get(Q7);if(K7===void 0)K7=B7(w,K6,k6),D7.programVariants.set(Q7,K7);else D7.currentProgram=K7,D7.uniformsList=null,D7.outputColorSpace=F6,D7.toneMapping=R6;return K7}function k7(w){if(w.uniformsList===null){let K6=w.currentProgram.getUniforms();w.uniformsList=c4.seqWithValue(K6.seq,w.uniforms)}return w.uniformsList}function y7(w,K6){let k6=s6.get(w);k6.outputColorSpace=K6.outputColorSpace,k6.batching=K6.batching,k6.batchingColor=K6.batchingColor,k6.instancing=K6.instancing,k6.instancingColor=K6.instancingColor,k6.instancingMorph=K6.instancingMorph,k6.skinning=K6.skinning,k6.morphTargets=K6.morphTargets,k6.morphNormals=K6.morphNormals,k6.morphColors=K6.morphColors,k6.morphTargetsCount=K6.morphTargetsCount,k6.numClippingPlanes=K6.numClippingPlanes,k6.numIntersection=K6.numClipIntersection,k6.vertexAlphas=K6.vertexAlphas,k6.vertexTangents=K6.vertexTangents,k6.toneMapping=K6.toneMapping}function x7(w,K6,k6,F6,R6){if(K6.isScene!==!0)K6=C6;M7.resetTextureUnits();let D7=K6.fog,Q7=F6.isMeshStandardMaterial||F6.isMeshLambertMaterial||F6.isMeshPhongMaterial?K6.environment:null,K7=u===null?T.outputColorSpace:u.isXRRenderTarget===!0?u.texture.colorSpace:N3.workingColorSpace,L7=F6.isMeshStandardMaterial||F6.isMeshLambertMaterial&&!F6.envMap||F6.isMeshPhongMaterial&&!F6.envMap,O7=Y7.get(F6.envMap||Q7,L7),S7=F6.vertexColors===!0&&!!k6.attributes.color&&k6.attributes.color.itemSize===4,d7=!!k6.attributes.tangent&&(!!F6.normalMap||F6.anisotropy>0),H7=!!k6.morphAttributes.position,c7=!!k6.morphAttributes.normal,U3=!!k6.morphAttributes.color,$3=X0;if(F6.toneMapped){if(u===null||u.isXRRenderTarget===!0)$3=T.toneMapping}let o7=k6.morphAttributes.position||k6.morphAttributes.normal||k6.morphAttributes.color,F3=o7!==void 0?o7.length:0,P7=s6.get(F6),z3=k.state.lights;if(b===!0){if(v6===!0||w!==d){let P3=w===d&&F6.id===$6;s.setState(F6,w,P3)}}let Q3=!1,t5=!1;if(F6.version===P7.__version){if(P7.needsLights&&P7.lightsStateVersion!==z3.state.version)Q3=!0;else if(R6.isBatchedMesh&&P7.batching===!1)Q3=!0;else if(!R6.isBatchedMesh&&P7.batching===!0)Q3=!0;else if(R6.isBatchedMesh&&P7.batchingColor===!0&&R6._colorsTexture===null)Q3=!0;else if(R6.isBatchedMesh&&P7.batchingColor===!1&&R6._colorsTexture!==null)Q3=!0;else if(R6.isInstancedMesh&&P7.instancing===!1)Q3=!0;else if(!R6.isInstancedMesh&&P7.instancing===!0)Q3=!0;else if(R6.isSkinnedMesh&&P7.skinning===!1)Q3=!0;else if(!R6.isSkinnedMesh&&P7.skinning===!0)Q3=!0;else if(R6.isInstancedMesh&&P7.instancingColor===!0&&R6.instanceColor===null)Q3=!0;else if(R6.isInstancedMesh&&P7.instancingColor===!1&&R6.instanceColor!==null)Q3=!0;else if(R6.isInstancedMesh&&P7.instancingMorph===!0&&R6.morphTexture===null)Q3=!0;else if(R6.isInstancedMesh&&P7.instancingMorph===!1&&R6.morphTexture!==null)Q3=!0;else if(P7.envMap!==O7)Q3=!0;else if(F6.fog===!0&&P7.fog!==D7)Q3=!0;else if(P7.numClippingPlanes!==void 0&&(P7.numClippingPlanes!==s.numPlanes||P7.numIntersection!==s.numIntersection))Q3=!0;else if(P7.vertexAlphas!==S7)Q3=!0;else if(P7.vertexTangents!==d7)Q3=!0;else if(P7.morphTargets!==H7)Q3=!0;else if(P7.morphNormals!==c7)Q3=!0;else if(P7.morphColors!==U3)Q3=!0;else if(P7.morphTargetsCount!==F3)Q3=!0;else if(P7.numLightProbeGrids!==E7(k.state.lightProbeGridArray))Q3=!0;else if(P7.outputColorSpace!==K7||P7.toneMapping!==$3)t5=!0}else Q3=!0,P7.__version=F6.version;let g3=P7.currentProgram;if(Q3===!0||t5===!0){if(g3=t5===!0?R7(F6,K6,R6,K7,$3):B7(F6,K6,R6),_&&F6.isNodeMaterial)_.onUpdateProgram(F6,g3,P7)}let e5=!1,u5=!1,W0=!1,K3=g3.getUniforms(),u3=P7.uniforms;if(h6.useProgram(g3.program))e5=!0,u5=!0,W0=!0;if(F6.id!==$6)$6=F6.id,u5=!0;if(e5||d!==w){if(h6.buffers.depth.getReversed()&&w.reversedDepth!==!0)w._reversedDepth=!0,w.updateProjectionMatrix();K3.setValue(m,"projectionMatrix",w.projectionMatrix),K3.setValue(m,"viewMatrix",w.matrixWorldInverse);let v3=K3.map.cameraPosition;if(v3!==void 0)v3.setValue(m,M6.setFromMatrixPosition(w.matrixWorld));if($7.logarithmicDepthBuffer)K3.setValue(m,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2));if(F6.isMeshPhongMaterial||F6.isMeshToonMaterial||F6.isMeshLambertMaterial||F6.isMeshBasicMaterial||F6.isMeshStandardMaterial||F6.isShaderMaterial)K3.setValue(m,"isOrthographic",w.isOrthographicCamera===!0);if(d!==w)d=w,u5=!0,W0=!0}if(P7.needsLights){if(z3.state.sunShadowMap.length>0)K3.setValue(m,"sunShadowMap",z3.state.sunShadowMap,M7);if(z3.state.directionalShadowMap.length>0)K3.setValue(m,"directionalShadowMap",z3.state.directionalShadowMap,M7);if(z3.state.spotShadowMap.length>0)K3.setValue(m,"spotShadowMap",z3.state.spotShadowMap,M7);if(z3.state.pointShadowMap.length>0)K3.setValue(m,"pointShadowMap",z3.state.pointShadowMap,M7)}if(R6.isSkinnedMesh){K3.setOptional(m,R6,"bindMatrix"),K3.setOptional(m,R6,"bindMatrixInverse");let P3=R6.skeleton;if(P3){if(P3.boneTexture===null)P3.computeBoneTexture();K3.setValue(m,"boneTexture",P3.boneTexture,M7)}}if(R6.isBatchedMesh){if(K3.setOptional(m,R6,"batchingTexture"),K3.setValue(m,"batchingTexture",R6._matricesTexture,M7),K3.setOptional(m,R6,"batchingIdTexture"),K3.setValue(m,"batchingIdTexture",R6._indirectTexture,M7),K3.setOptional(m,R6,"batchingColorTexture"),R6._colorsTexture!==null)K3.setValue(m,"batchingColorTexture",R6._colorsTexture,M7)}let I5=k6.morphAttributes;if(I5.position!==void 0||I5.normal!==void 0||I5.color!==void 0)i.update(R6,k6,g3);if(u5||P7.receiveShadow!==R6.receiveShadow)P7.receiveShadow=R6.receiveShadow,K3.setValue(m,"receiveShadow",R6.receiveShadow);if((F6.isMeshStandardMaterial||F6.isMeshLambertMaterial||F6.isMeshPhongMaterial)&&F6.envMap===null&&K6.environment!==null)u3.envMapIntensity.value=K6.environmentIntensity;if(u3.dfgLUT!==void 0)u3.dfgLUT.value=BG();if(u5){if(K3.setValue(m,"toneMappingExposure",T.toneMappingExposure),P7.needsLights)f7(u3,W0);if(D7&&F6.fog===!0)t.refreshFogUniforms(u3,D7);if(t.refreshMaterialUniforms(u3,F6,E6,A6,k.state.transmissionRenderTarget[w.id]),P7.needsLights&&P7.numLightProbeGrids>0){let P3=V,v3=0;for(let m5 of k.state.lightProbeGridArray){if(m5.texture===null)continue;P3.textures[v3]=m5.texture,P3.min[v3]=m5.boundingBox.min,P3.max[v3]=m5.boundingBox.max,P3.resolution[v3]=m5.resolution,v3++}for(let m5 in P3)P3[m5].length=v3;u3.probesSH.value=P3.textures,u3.probesMin.value=P3.min,u3.probesMax.value=P3.max,u3.probesResolution.value=P3.resolution}c4.upload(m,k7(P7),u3,M7)}if(F6.isShaderMaterial&&F6.uniformsNeedUpdate===!0)c4.upload(m,k7(P7),u3,M7),F6.uniformsNeedUpdate=!1;if(F6.isSpriteMaterial)K3.setValue(m,"center",R6.center);if(K3.setValue(m,"modelViewMatrix",R6.modelViewMatrix),K3.setValue(m,"normalMatrix",R6.normalMatrix),K3.setValue(m,"modelMatrix",R6.matrixWorld),F6.uniformsGroups!==void 0){let P3=F6.uniformsGroups;for(let v3=0,m5=P3.length;v3<m5;v3++){let LD=P3[v3];B6.update(LD,g3),B6.bind(LD,g3)}}return g3}function f7(w,K6){w.ambientLightColor.needsUpdate=K6,w.lightProbe.needsUpdate=K6,w.sunLights.needsUpdate=K6,w.sunLightShadows.needsUpdate=K6,w.directionalLights.needsUpdate=K6,w.directionalLightShadows.needsUpdate=K6,w.pointLights.needsUpdate=K6,w.pointLightShadows.needsUpdate=K6,w.spotLights.needsUpdate=K6,w.spotLightShadows.needsUpdate=K6,w.rectAreaLights.needsUpdate=K6,w.hemisphereLights.needsUpdate=K6}function m7(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return h},this.getActiveMipmapLevel=function(){return v},this.getRenderTarget=function(){return u},this.setRenderTargetTextures=function(w,K6,k6){let F6=s6.get(w);if(F6.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,F6.__autoAllocateDepthBuffer===!1)F6.__useRenderToTexture=!1;s6.get(w.texture).__webglTexture=K6,s6.get(w.depthTexture).__webglTexture=F6.__autoAllocateDepthBuffer?void 0:k6,F6.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,K6){let k6=s6.get(w);k6.__webglFramebuffer=K6,k6.__useDefaultFramebuffer=K6===void 0},this.setRenderTarget=function(w,K6=0,k6=0){u=w,h=K6,v=k6;let F6=null,R6=!1,D7=!1;if(w){let K7=s6.get(w);if(K7.__useDefaultFramebuffer!==void 0){h6.bindFramebuffer(m.FRAMEBUFFER,K7.__webglFramebuffer),r.copy(w.viewport),q.copy(w.scissor),x=w.scissorTest,h6.viewport(r),h6.scissor(q),h6.setScissorTest(x),$6=-1;return}else if(K7.__webglFramebuffer===void 0)M7.setupRenderTarget(w);else if(K7.__hasExternalTextures)M7.rebindTextures(w,s6.get(w.texture).__webglTexture,s6.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let S7=w.depthTexture;if(K7.__boundDepthTexture!==S7){if(S7!==null&&s6.has(S7)&&(w.width!==S7.image.width||w.height!==S7.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");M7.setupDepthRenderbuffer(w)}}let L7=w.texture;if(L7.isData3DTexture||L7.isDataArrayTexture||L7.isCompressedArrayTexture)D7=!0;let O7=s6.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget){if(Array.isArray(O7[K6]))F6=O7[K6][k6];else F6=O7[K6];R6=!0}else if(w.samples>0&&M7.useMultisampledRTT(w)===!1)F6=s6.get(w).__webglMultisampledFramebuffer;else if(Array.isArray(O7))F6=O7[k6];else F6=O7;r.copy(w.viewport),q.copy(w.scissor),x=w.scissorTest}else r.copy(e).multiplyScalar(E6).floor(),q.copy(p).multiplyScalar(E6).floor(),x=w6;if(k6!==0)F6=j;if(h6.bindFramebuffer(m.FRAMEBUFFER,F6))h6.drawBuffers(w,F6);if(h6.viewport(r),h6.scissor(q),h6.setScissorTest(x),R6){let K7=s6.get(w.texture);m.framebufferTexture2D(m.FRAMEBUFFER,m.COLOR_ATTACHMENT0,m.TEXTURE_CUBE_MAP_POSITIVE_X+K6,K7.__webglTexture,k6)}else if(D7){let K7=K6;for(let L7=0;L7<w.textures.length;L7++){let O7=s6.get(w.textures[L7]);m.framebufferTextureLayer(m.FRAMEBUFFER,m.COLOR_ATTACHMENT0+L7,O7.__webglTexture,k6,K7)}}else if(w!==null&&k6!==0){let K7=s6.get(w.texture);m.framebufferTexture2D(m.FRAMEBUFFER,m.COLOR_ATTACHMENT0,m.TEXTURE_2D,K7.__webglTexture,k6)}$6=-1};function i7(w){let K6=s6.get(w);if(K6.__readFormat!==w.format||K6.__readType!==w.type)K6.__readFormat=w.format,K6.__readType=w.type,K6.__formatReadable=$7.textureFormatReadable(w.format),K6.__typeReadable=$7.textureTypeReadable(w.type);return K6}if(this.readRenderTargetPixels=function(w,K6,k6,F6,R6,D7,Q7,K7=0){if(!(w&&w.isWebGLRenderTarget)){l7("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let L7=s6.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Q7!==void 0){if(L7=L7[Q7],Array.isArray(L7))L7=L7[0]}if(L7){h6.bindFramebuffer(m.FRAMEBUFFER,L7);try{let O7=w.textures[K7],S7=O7.format,d7=O7.type;if(w.textures.length>1)m.readBuffer(m.COLOR_ATTACHMENT0+K7);let H7=i7(O7);if(H7.__formatReadable===!1){l7("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(H7.__typeReadable===!1){l7("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(K6>=0&&K6<=w.width-F6&&(k6>=0&&k6<=w.height-R6))m.readPixels(K6,k6,F6,R6,z6.convert(S7),z6.convert(d7),D7)}finally{let O7=u!==null?s6.get(u).__webglFramebuffer:null;h6.bindFramebuffer(m.FRAMEBUFFER,O7)}}},this.readRenderTargetPixelsAsync=async function(w,K6,k6,F6,R6,D7,Q7,K7=0){if(!(w&&w.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let L7=s6.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Q7!==void 0){if(L7=L7[Q7],Array.isArray(L7))L7=L7[0]}if(L7)if(K6>=0&&K6<=w.width-F6&&(k6>=0&&k6<=w.height-R6)){h6.bindFramebuffer(m.FRAMEBUFFER,L7);let O7=w.textures[K7],S7=O7.format,d7=O7.type;if(w.textures.length>1)m.readBuffer(m.COLOR_ATTACHMENT0+K7);let H7=i7(O7);if(H7.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(H7.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let c7=m.createBuffer();m.bindBuffer(m.PIXEL_PACK_BUFFER,c7),m.bufferData(m.PIXEL_PACK_BUFFER,D7.byteLength,m.STREAM_READ),m.readPixels(K6,k6,F6,R6,z6.convert(S7),z6.convert(d7),0),m.bindBuffer(m.PIXEL_PACK_BUFFER,null);let U3=u!==null?s6.get(u).__webglFramebuffer:null;h6.bindFramebuffer(m.FRAMEBUFFER,U3);let $3=m.fenceSync(m.SYNC_GPU_COMMANDS_COMPLETE,0);return m.flush(),await E1(m,$3,4),m.bindBuffer(m.PIXEL_PACK_BUFFER,c7),m.getBufferSubData(m.PIXEL_PACK_BUFFER,0,D7),m.bindBuffer(m.PIXEL_PACK_BUFFER,null),m.deleteBuffer(c7),m.deleteSync($3),D7}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,K6=null,k6=0){let F6=Math.pow(2,-k6),R6=Math.floor(w.image.width*F6),D7=Math.floor(w.image.height*F6),Q7=K6!==null?K6.x:0,K7=K6!==null?K6.y:0;M7.setTexture2D(w,0),m.copyTexSubImage2D(m.TEXTURE_2D,k6,0,0,Q7,K7,R6,D7),h6.unbindTexture()},this.copyTextureToTexture=function(w,K6,k6=null,F6=null,R6=0,D7=0){let Q7,K7,L7,O7,S7,d7,H7,c7,U3,$3=w.isCompressedTexture?w.mipmaps[D7]:w.image;if(k6!==null)Q7=k6.max.x-k6.min.x,K7=k6.max.y-k6.min.y,L7=k6.isBox3?k6.max.z-k6.min.z:1,O7=k6.min.x,S7=k6.min.y,d7=k6.isBox3?k6.min.z:0;else{let K3=Math.pow(2,-R6);if(Q7=Math.floor($3.width*K3),K7=Math.floor($3.height*K3),w.isDataArrayTexture)L7=$3.depth;else if(w.isData3DTexture)L7=Math.floor($3.depth*K3);else L7=1;O7=0,S7=0,d7=0}if(F6!==null)H7=F6.x,c7=F6.y,U3=F6.z;else H7=0,c7=0,U3=0;let o7=z6.convert(K6.format),F3=z6.convert(K6.type),P7;if(K6.isData3DTexture)M7.setTexture3D(K6,0),P7=m.TEXTURE_3D;else if(K6.isDataArrayTexture||K6.isCompressedArrayTexture)M7.setTexture2DArray(K6,0),P7=m.TEXTURE_2D_ARRAY;else M7.setTexture2D(K6,0),P7=m.TEXTURE_2D;h6.activeTexture(m.TEXTURE0),h6.pixelStorei(m.UNPACK_FLIP_Y_WEBGL,K6.flipY),h6.pixelStorei(m.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K6.premultiplyAlpha),h6.pixelStorei(m.UNPACK_ALIGNMENT,K6.unpackAlignment);let z3=h6.getParameter(m.UNPACK_ROW_LENGTH),Q3=h6.getParameter(m.UNPACK_IMAGE_HEIGHT),t5=h6.getParameter(m.UNPACK_SKIP_PIXELS),g3=h6.getParameter(m.UNPACK_SKIP_ROWS),e5=h6.getParameter(m.UNPACK_SKIP_IMAGES);h6.pixelStorei(m.UNPACK_ROW_LENGTH,$3.width),h6.pixelStorei(m.UNPACK_IMAGE_HEIGHT,$3.height),h6.pixelStorei(m.UNPACK_SKIP_PIXELS,O7),h6.pixelStorei(m.UNPACK_SKIP_ROWS,S7),h6.pixelStorei(m.UNPACK_SKIP_IMAGES,d7);let u5=w.isDataArrayTexture||w.isData3DTexture,W0=K6.isDataArrayTexture||K6.isData3DTexture;if(w.isDepthTexture){let K3=s6.get(w),u3=s6.get(K6),I5=s6.get(K3.__renderTarget),P3=s6.get(u3.__renderTarget);h6.bindFramebuffer(m.READ_FRAMEBUFFER,I5.__webglFramebuffer),h6.bindFramebuffer(m.DRAW_FRAMEBUFFER,P3.__webglFramebuffer);for(let v3=0;v3<L7;v3++){if(u5)m.framebufferTextureLayer(m.READ_FRAMEBUFFER,m.COLOR_ATTACHMENT0,s6.get(w).__webglTexture,R6,d7+v3),m.framebufferTextureLayer(m.DRAW_FRAMEBUFFER,m.COLOR_ATTACHMENT0,s6.get(K6).__webglTexture,D7,U3+v3);m.blitFramebuffer(O7,S7,O7+Q7,S7+K7,H7,c7,H7+Q7,c7+K7,m.DEPTH_BUFFER_BIT,m.NEAREST)}h6.bindFramebuffer(m.READ_FRAMEBUFFER,null),h6.bindFramebuffer(m.DRAW_FRAMEBUFFER,null)}else if(R6!==0||w.isRenderTargetTexture||s6.has(w)){let K3=s6.get(w),u3=s6.get(K6);h6.bindFramebuffer(m.READ_FRAMEBUFFER,f),h6.bindFramebuffer(m.DRAW_FRAMEBUFFER,S);for(let I5=0;I5<L7;I5++){if(u5)m.framebufferTextureLayer(m.READ_FRAMEBUFFER,m.COLOR_ATTACHMENT0,K3.__webglTexture,R6,d7+I5);else m.framebufferTexture2D(m.READ_FRAMEBUFFER,m.COLOR_ATTACHMENT0,m.TEXTURE_2D,K3.__webglTexture,R6);if(W0)m.framebufferTextureLayer(m.DRAW_FRAMEBUFFER,m.COLOR_ATTACHMENT0,u3.__webglTexture,D7,U3+I5);else m.framebufferTexture2D(m.DRAW_FRAMEBUFFER,m.COLOR_ATTACHMENT0,m.TEXTURE_2D,u3.__webglTexture,D7);if(R6!==0)m.blitFramebuffer(O7,S7,O7+Q7,S7+K7,H7,c7,H7+Q7,c7+K7,m.COLOR_BUFFER_BIT,m.NEAREST);else if(W0)m.copyTexSubImage3D(P7,D7,H7,c7,U3+I5,O7,S7,Q7,K7);else m.copyTexSubImage2D(P7,D7,H7,c7,O7,S7,Q7,K7)}h6.bindFramebuffer(m.READ_FRAMEBUFFER,null),h6.bindFramebuffer(m.DRAW_FRAMEBUFFER,null)}else if(W0)if(w.isDataTexture||w.isData3DTexture)m.texSubImage3D(P7,D7,H7,c7,U3,Q7,K7,L7,o7,F3,$3.data);else if(K6.isCompressedArrayTexture)m.compressedTexSubImage3D(P7,D7,H7,c7,U3,Q7,K7,L7,o7,$3.data);else m.texSubImage3D(P7,D7,H7,c7,U3,Q7,K7,L7,o7,F3,$3);else if(w.isDataTexture)m.texSubImage2D(m.TEXTURE_2D,D7,H7,c7,Q7,K7,o7,F3,$3.data);else if(w.isCompressedTexture)m.compressedTexSubImage2D(m.TEXTURE_2D,D7,H7,c7,$3.width,$3.height,o7,$3.data);else m.texSubImage2D(m.TEXTURE_2D,D7,H7,c7,Q7,K7,o7,F3,$3);if(h6.pixelStorei(m.UNPACK_ROW_LENGTH,z3),h6.pixelStorei(m.UNPACK_IMAGE_HEIGHT,Q3),h6.pixelStorei(m.UNPACK_SKIP_PIXELS,t5),h6.pixelStorei(m.UNPACK_SKIP_ROWS,g3),h6.pixelStorei(m.UNPACK_SKIP_IMAGES,e5),D7===0&&K6.generateMipmaps===!0&&K6.mipmapsAutoUpdate===!0)m.generateMipmap(P7);h6.unbindTexture()},this.initRenderTarget=function(w){if(s6.get(w).__webglFramebuffer===void 0)M7.setupRenderTarget(w)},this.initTexture=function(w){if(w.isCubeTexture)M7.setTextureCube(w,0);else if(w.isData3DTexture)M7.setTexture3D(w,0);else if(w.isDataArrayTexture||w.isCompressedArrayTexture)M7.setTexture2DArray(w,0);else M7.setTexture2D(w,0);h6.unbindTexture()},this.resetState=function(){h=0,v=0,u=null,h6.reset(),P6.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return UX}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(D){this._outputColorSpace=D;let $=this.getContext();$.drawingBufferColorSpace=N3._getDrawingBufferColorSpace(D),$.unpackColorSpace=N3._getUnpackColorSpace()}}var d3={sim:{hz:60,maxSteps:8},world:{sunAzimuthDeg:24,sunElevationDeg:9,defaultSpot:"goldenHour"},camera:{fov:55,near:0.1,far:2000},render:{exposure:1,toneMapping:"aces"},debug:{warmupFrames:30}},pX={low:{tier:"low",dprCap:1.25,antialias:!1,shadows:!0,shadowMapSize:1024,waterGrid:128,maxParticles:600,post:!1,bloom:!1},medium:{tier:"medium",dprCap:1.5,antialias:!1,shadows:!0,shadowMapSize:1024,waterGrid:192,maxParticles:1500,post:!0,bloom:!0},high:{tier:"high",dprCap:2,antialias:!0,shadows:!0,shadowMapSize:2048,waterGrid:256,maxParticles:3000,post:!0,bloom:!0}};function G9(){if(typeof navigator>"u")return"high";let D=navigator.userAgent,$=navigator.maxTouchPoints>0,Y=/iPhone|iPod/.test(D),X=/iPad/.test(D)||/Macintosh/.test(D)&&navigator.maxTouchPoints>1;if(Y)return(typeof screen<"u"?Math.max(screen.width,screen.height):844)<800?"low":"medium";if(X)return"medium";if($||/Android|Mobile/i.test(D)){let N=navigator.deviceMemory,K=navigator.hardwareConcurrency||4;return N!==void 0&&N<4||K<=4?"low":"medium"}return"high"}function I0(){let D=d3.world.sunAzimuthDeg*Math.PI/180,$=d3.world.sunElevationDeg*Math.PI/180;return{x:Math.sin(D)*Math.cos($),y:Math.sin($),z:Math.cos(D)*Math.cos($)}}function q3(D){let $=D>>>0||2654435769;return()=>{$=$+1831565813>>>0;let Y=$;return Y=Math.imul(Y^Y>>>15,Y|1),Y^=Y+Math.imul(Y^Y>>>7,Y|61),((Y^Y>>>14)>>>0)/4294967296}}var V6=(D,$,Y)=>D<$?$:D>Y?Y:D,T7=(D,$,Y)=>D+($-D)*Y,l6=(D,$,Y)=>{let X=V6((Y-D)/($-D),0,1);return X*X*(3-2*X)},FG=(D=0,$=0)=>({x:D,y:$}),a3=(D=0,$=0,Y=0)=>({x:D,y:$,z:Y}),i4=()=>({x:0,y:0,z:0,w:1});function o4(D,$=i4()){return $.x=0,$.y=Math.sin(D/2),$.z=0,$.w=Math.cos(D/2),$}function s0(D,$,Y,X=i4()){let N=Math.cos(D/2),K=Math.sin(D/2),M=Math.cos($/2),J=Math.sin($/2),Z=Math.cos(Y/2),Q=Math.sin(Y/2);return X.w=N*M*Z+K*J*Q,X.x=N*J*Z+K*M*Q,X.y=K*M*Z-N*J*Q,X.z=N*M*Q-K*J*Z,X}function H9(D,$,Y,X){return X.x=D.x+($.x-D.x)*Y,X.y=D.y+($.y-D.y)*Y,X.z=D.z+($.z-D.z)*Y,X}function U9(D,$,Y,X){let K=D.x*$.x+D.y*$.y+D.z*$.z+D.w*$.w<0?-1:1;X.x=D.x+($.x*K-D.x)*Y,X.y=D.y+($.y*K-D.y)*Y,X.z=D.z+($.z*K-D.z)*Y,X.w=D.w+($.w*K-D.w)*Y;let M=Math.hypot(X.x,X.y,X.z,X.w)||1;return X.x/=M,X.y/=M,X.z/=M,X.w/=M,X}function z0(){return{count:0,front:null,back:null,center:FG(0.5,0.6),spread:0,angle:0}}function lX(D,$="state"){if(typeof D==="number")return Number.isFinite(D)?null:$;if(D&&typeof D==="object")for(let[Y,X]of Object.entries(D)){let N=lX(X,`${$}.${Y}`);if(N)return N}return null}function E9(D,$,Y,X){X.t=D.t+($.t-D.t)*Y,X.tick=$.tick,X.run=$.run,X.score=$.score,X.input=$.input,X.events=$.events;let N=X.board.pos,K=X.board.quat,M=X.rider.pos,J=X.rider.quat;return Object.assign(X.board,$.board),Object.assign(X.rider,$.rider),X.board.pos=H9(D.board.pos,$.board.pos,Y,N),X.board.quat=U9(D.board.quat,$.board.quat,Y,K),X.rider.pos=H9(D.rider.pos,$.rider.pos,Y,M),X.rider.quat=U9(D.rider.quat,$.rider.quat,Y,J),X}var OG=["menu","runup","throw","mount","skim","wave","air","wipeout","summary"],qG=["low","medium","high"],RG=["barrel","exit","spin","link","bridge","air"];function C9(D){let $=0,Y=0,X=0,N=0,K=0;return(M)=>{let{board:J,run:Z}=M;for(let Q of M.events)if(Q.type==="phase"){if(Q.to==="wave")Y+=1,$=0}else if(Q.type==="pump"&&Q.down&&Z.phase==="skim")$+=1;else if(Q.type==="score"){if(D==="link"&&Q.kind==="link")return!0;if(D==="exit"&&Q.label==="CLEAN EXIT!")return!0}if(J.airborne){let Q=J.yaw-K;Q-=Math.round(Q/(2*Math.PI))*2*Math.PI,N+=Math.abs(Q)}else N=0;switch(K=J.yaw,X=J.airborne&&Z.phase==="air"?X+0.016666666666666666:0,D){case"barrel":return(Z.barrel??0)>0.3;case"spin":return X>0.2&&N>Math.PI/2;case"air":return X>=0.25;case"bridge":return Y>=1&&Z.phase==="skim"&&M.rider.onBoard&&!J.airborne&&$>=3&&J.vel.z>-6&&Z.runTime>8;default:return!1}}}var PG={runup:2,throw:6,mount:7,skim:9,wave:14,air:16,summary:24};function B9(D){let $=new URLSearchParams(D),Y=(H)=>$.get(H)==="1"||$.get(H)==="true",X=(H,G)=>{let W=$.get(H);if(W===null||W==="")return G;let E=Number(W);return Number.isFinite(E)?E:G},N=$.get("phase"),K=N&&OG.includes(N)?N:null,M=$.get("q"),J=M&&qG.includes(M)?M:null,Z=["auto","expert","clumsy"].find((H)=>H===$.get("pilot"))??null,Q=Y("autopilot")||Y("replaydemo")||Z!==null;return{pilot:Z??(Q?"auto":null),until:RG.find((H)=>H===$.get("until"))??null,untilMax:Math.max(1,X("untilmax",60)),phase:K,t:X("t",K?PG[K]??0:0),seed:Math.floor(X("seed",1)),autopilot:Q,freeze:Y("freeze"),quality:J,stats:Y("stats"),timescale:Math.max(0.05,X("timescale",1)),warmup:Math.max(0,Math.floor(X("warmup",d3.debug.warmupFrames))),nohud:Y("nohud"),adapt:$.get("adapt")==="1"||$.get("adapt")!=="0"&&!Y("freeze")&&!Q&&!Y("manual")&&!$.get("dpr"),dpr:$.get("dpr")?Math.max(0.5,Math.min(4,X("dpr",1))):null,manual:Y("manual"),replaydemo:Y("replaydemo"),replayName:$.get("name")??void 0,day:$.get("day")!==null&&Number.isFinite(Number($.get("day")))&&$.get("day")!==""?Math.floor(Number($.get("day"))):null,tier:["glassy","small","fun","solid","epic","monumental"].find((H)=>H===$.get("tier"))??null,free:Y("free"),seedGiven:$.get("seed")!==null&&$.get("seed")!==""}}function _G(D){window.addEventListener("error",($)=>D.push(String($.error?.stack??$.message))),window.addEventListener("unhandledrejection",($)=>D.push(`unhandledrejection: ${String($.reason?.stack??$.reason)}`))}function F9(D,$){let Y=[];_G(Y);let X={ready:!1,frame:0,get state(){return $.getState()},options:D,fps:0,errors:Y,setPhase:(N,K)=>$.setPhase(N,K),setPaused:(N)=>$.setPaused(N),renderStats:()=>$.renderStats(),nanPath:()=>lX($.getState()),phaseLog:[],advance:(N)=>$.advance?$.advance(N):Promise.resolve(),runUntil:(N,K)=>$.runUntil?$.runUntil(N,K):Promise.reject(Error("runUntil: no live run")),eventCounts:{}};return window.__skim=X,X}function O9(){let D=new Float32Array(240),$=new Float32Array(240),Y=new Float32Array(240),X=0,N=0,K=(J,Z,Q)=>{let H=Math.min(Q,N);if(H===0)return 0;for(let W=0;W<H;W++)Y[W]=J[(X-1-W+240)%240];let G=Y.subarray(0,H);return G.sort(),G[Math.min(H-1,Math.max(0,Math.round(Z*(H-1))))]},M=(J,Z)=>{let Q=Math.min(Z,N);if(Q===0)return 0;let H=0;for(let G=0;G<Q;G++)H+=J[(X-1-G+240)%240];return H/Q};return{push(J,Z){D[X]=J,$[X]=Z,X=(X+1)%240,N=Math.min(N+1,240)},reset(){N=0},interval:(J,Z=240)=>K(D,J,Z),meanInterval:(J=240)=>M(D,J),cpu:(J,Z=240)=>K($,J,Z),meanCpu:(J=240)=>M($,J),count:()=>N}}var VG=20,AG=17.6,H$=[2,1.75,1.5,1.33,1.25,1.1,1];function q9(D,$){let Y=new Float32Array(60),X=0,N=0,K=D.maxDpr(),M=K,J=90,Z=0,Q=0,H=300,G=0,W=M,E=null,F=0,R=!1,C=0,U=1200,B="ok",V=()=>K>=1.5?1.25:Math.min(K,1),O=(T,z)=>{let _=T;for(let j=0;j<z;j++){let f=V();for(let S of H$)if(S<_-0.01){f=Math.max(S,V());break}_=f}return _},k=(T)=>{for(let z=H$.length-1;z>=0;z--)if(H$[z]>T+0.01)return Math.min(H$[z],K);return K},P=()=>{N=0,X=0,Z=0,Q=0},L=(T)=>{M=T,D.setDpr(T),P(),J=45},A=()=>{let T=0;for(let z=0;z<N;z++)T+=Y[z];return N?T/N:0};return{enabled:$.enabled,frame(T){if(!$.enabled)return;if(T>250||T<=0)return;let z=D.maxDpr();if(Math.abs(z-K)>0.01)K=z,E=null,L(K);if(J>0){J--;return}if(Y[X]=T,X=(X+1)%Y.length,N=Math.min(N+1,Y.length),N<Y.length)return;if(C>0){C--,B="hold (not fill-bound)";return}let _=A();if(_>VG){if(Q=0,Z++,G>0){G=0,H=Math.min(H*2,3600),L(W),B="probe undone";return}if(Z<30)return;if(E===null)E=M,F=_,R=!1;else if(_<F*0.93)R=!0;if(M>V()+0.01){L(O(M,_>30?2:1)),B="dpr ↓";return}if(!R){L(E),E=null,C=U,U=Math.min(U*2,14400),B="hold (not fill-bound)";return}if(Z>=90&&!$.tierPinned&&D.tier()!=="low")D.setTier(D.tier()==="high"?"medium":"low"),K=D.maxDpr(),E=null,L(K),J=120,B="tier ↓";return}if(Z=0,E=null,G>0)G--;if(_<AG){if(Q++,Q>=H&&M<K-0.01){W=M,G=180,L(k(M)),B="probe ↑";return}if(G===0)B="ok"}else Q=0},reset(){P(),J=Math.max(J,60),E=null},dpr:()=>M,status:()=>$.enabled?B:"off"}}function R9(){let D=document.createElement("div");D.id="skim-stats",D.style.cssText="position:fixed;left:calc(env(safe-area-inset-left) + 76px);top:calc(env(safe-area-inset-top) + 6px);z-index:99;font:600 12px/1.35 ui-monospace,Menlo,monospace;color:#fff;background:rgba(0,0,0,.62);padding:6px 8px;border-radius:6px;white-space:pre;pointer-events:auto;-webkit-user-select:none;user-select:none",document.body.appendChild(D);let $=!0;D.addEventListener("pointerdown",(X)=>{X.stopPropagation(),$=!$,D.style.fontSize=$?"12px":"9px"});let Y=0;return{update(X){let N=performance.now();if(N-Y<500)return;Y=N;let{stats:K,gpu:M}=X,J=M&&M.total!==void 0?`gpu ${M.total.toFixed(1)}ms (scene ${(M.scene??0).toFixed(1)} post ${(M.post??0).toFixed(1)})
`:"";D.textContent=`${X.fps.toFixed(0).padStart(3)} fps   ${X.tier.toUpperCase()}  dpr ${X.dpr.toFixed(2)}
frame p50 ${K.interval(0.5).toFixed(1)}  p95 ${K.interval(0.95).toFixed(1)}  max ${K.interval(1).toFixed(0)} ms
cpu   p50 ${K.cpu(0.5).toFixed(1)}  p95 ${K.cpu(0.95).toFixed(1)} ms
`+J+`calls ${X.calls}  tris ${(X.triangles/1000).toFixed(0)}k  tex ${X.textures}  prog ${X.programs}
${X.width}×${X.height}px  adapt: ${X.adaptive}
${X.phase}${X.extra?"  "+X.extra:""}`}}}var q2=4,S5=10,P5=0.293,IG=14.5,zG=-5.3,kG=6.8,TG=kG,cX=0.55,nX=1.9,iX=0.9,oX=1.5,SG=1.15,jG=1.35,wG=0.44,fG=0.12,vG=32,yG=10,bG=20,hG=20,xG=10,gG=3.2,uG=1.2,s4=(D,$)=>Math.sqrt(D*D+$*$)-$,dX=14,mG=37,P9=1.3,pG=5.6,lG=0.5,dG=-12,cG=-28,nG=0.48,iG=58,_9=3.3,oG=[0.72,1,0.92,0.78,0.88,0.7],V9={morningGlass:{size:0.85,chop:0.55},goldenHour:{size:1,chop:1},southSwell:{size:1.12,chop:1.35}};function A9(D,$,Y={}){let X=V9[$]??V9.goldenHour,N=Math.min(Math.max(Y.sizeScale??1,cX),nX),K=TG*Math.min(Math.max(Y.periodScale??1,iX),oX),M=q3(D*7919+13),J=Math.PI*2,Z=[{id:0,amplitude:0.055*X.chop,wavelength:31,phase:M()*J,dirX:0.14,dirZ:-0.99,tStart:-1e9,tEnd:1e9},{id:1,amplitude:0.04*X.chop,wavelength:13,phase:M()*J,dirX:-0.31,dirZ:-0.95,tStart:-1e9,tEnd:1e9},{id:2,amplitude:0.026*X.chop,wavelength:7.3,phase:M()*J,dirX:0.5,dirZ:-0.866,tStart:-1e9,tEnd:1e9},{id:3,amplitude:0.016*X.chop,wavelength:4.1,phase:M()*J,dirX:-0.64,dirZ:-0.768,tStart:-1e9,tEnd:1e9}],Q=(L,A)=>q3((Math.imul(D|0,73856093)^Math.imul(L|0,19349663)^Math.imul(A,83492791))>>>0)(),H=(L)=>(L%6+6)%6===0,G=(L)=>-3.6-1.8*Q(L,3),W=(L)=>Math.sqrt(mG-G(L)),E=(L)=>dX+L*K,F=E(0)+W(0)/P5,R=new Map;function C(L){let A=R.get(L);if(A)return A;let T=H(L),z=H(L-1),_=((L+1)%6+6)%6,j=Math.min(1,oG[_]*(T?1:0.88+0.24*Q(L,1))),f=H(L+1),S=T||f,h=(0.4+1.5*j*j)*X.size*(T?0.95+0.1*Q(L,2):1)*(S?Math.min(N,SG):z?Math.min(N,jG):N),v=T?G(L):-2.2-3.4*j-1.2*Q(L,3),u=Q(L,5)<0.5?-1:1,$6=T?26+8*Q(L,5):z?cG-6*Q(L,5):f?(Q(L,5)-0.5)*150:u*(yG+bG*Q(L,10)),d=9+3*h+gG*Math.max(0,h-uG)**2,r=T?1:Math.max(1,Math.sqrt((d+15.5)/vG)),q=(T?lG+0.06*Q(L,4):z?nG+0.06*Q(L,4):wG+fG*Q(L,4))*r,x=Math.abs($6)+hG+xG*Q(L,6),g=W(L)-P9*P5,y=T?Math.max(v+g*g+q*s4($6,6),d+6):f?Math.max(13+6*h+3*Q(L,6),d+8):d+q*s4(z?iG:x,6),o;if(T)o=E(L)+W(L)/P5;else if(z){let A6=y-q*s4(dG-$6,6);o=E(L-1)+P9+pG+Math.sqrt(Math.max(A6-v,1))/P5}else o=F+L*K+(Q(L,7)-0.5)*2.4;if(A={id:L,tApex:o,height:h,size:j,peakX:$6,breakZ:y,breakZMin:d,peelSlope:q,apexZ:v,oblique:T?0.0015:z?0:(Q(L,8)-0.5)*0.012,phase:L===0?0:Q(L,9)*J},R.size>256)R.clear();return R.set(L,A),A}let U=6,B=new Float64Array(U).fill(NaN),V=Array(U).fill([]),O=0;function k(L){for(let f=0;f<U;f++)if(B[f]===L)return V[f];let A=L+zG/P5,T=L+IG/P5,z=Math.floor((A-F-8)/K),_=Math.ceil((T-F+8)/K),j=[];for(let f=z;f<=_;f++){let S=C(f);if(S.tApex>A&&S.tApex<T)j.push(S)}j.sort((f,S)=>f.tApex-S.tApex);while(j.length>S5)j.pop();return B[O]=L,V[O]=j,O=(O+1)%U,j}let P=(L)=>L.tApex-Math.sqrt(L.breakZ-L.apexZ)/P5;return{seed:D,spot:$,trains:()=>Z,setWaves:k,runStart(L){let A=6*K,T=Math.ceil((L-(dX-_9))/A-0.000000001);return dX-_9+T*A},nextSetIn(L){let A=Math.floor((L-F)/K)-1;for(let T=A;T<A+14;T++){let z=C(T);if(z.size<0.8)continue;let _=P(z);if(_>=L)return _-L}return 0}}}var sG=`
#ifndef SKIM_WATER_CHUNK
#define SKIM_WATER_CHUNK
#define WATER_MAX_TRAINS ${q2}
#define WATER_MAX_WAVES ${S5}
#define WATER_B ${P5.toFixed(4)}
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
  float tLim = 0.55 * max(still, 0.02);
  float trough = -tLim * (1.0 - 2.0 / (exp(2.0 * (0.13 * Hc * sP * (1.0 - sB)) / tLim) + 1.0)) * waterSech2((d + 1.7 * Lf + 1.6) / 2.6);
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
  float noFoamA = 1.0;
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
    noFoamA *= 1.0 - W * (1.0 - 0.86 * waterSS(0.08, 0.9, max(tp, 0.0) / 2.8));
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
  s.foam = s.depth > 0.0 ? clamp(1.0 - noFoamA + 0.5 * brk + 0.8 * front, 0.0, 1.0) * wetD : 0.0;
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
`;function I9(){let D={uWaterTime:{value:0},uTrainA:{value:Array(q2*4).fill(0)},uTrainD:{value:Array(q2*2).fill(0)},uWaveA:{value:Array(S5*4).fill(0)},uWaveB:{value:Array(S5*4).fill(0)},uWaveC:{value:Array(S5*4).fill(0)}};return{glsl:sG,uniforms:D}}var z9=9.81,R2=P5,aX=0.55,a4=0.08,k9=0.559,k0=(D,$,Y)=>D+($-D)*Y;function sX(D){let $=Math.exp(-Math.abs(D)),Y=$*$;return 4*Y/((1+Y)*(1+Y))}function aG(D){return 1-2/(Math.exp(2*D)+1)}function T9(D){return Math.max(D,0)+Math.log(1+Math.exp(-Math.abs(D)))}function r4(D,$){let Y=-0.006*$+0.058*T9(-$/2)-0.0402-0.276*T9(($-24)/6);return V6(Y,-9,3)}var rG=()=>({q:0,zA:0,zc:0,d:0,zBk:0,tauB:0,sB:0,Hc:0,Hpre:0,Lf:1,Lb:1,toe:1,hump:0,film:0,u:0,fade:0,c:0});function t4(D,$,Y,X,N,K){let M=D.phase,J=R2*(D.tApex-X)+D.oblique*$,Z=D.apexZ+l6(5,1.5,J)*(1.2*Math.sin(0.19*$+M)+0.6*Math.sin(0.47*$+2.3*M)),Q=Math.max(J,0),H=Z+Q*Q,G=Y-H,W=D.breakZ-D.peelSlope*s4($-D.peakX,6),E=0.5*(W+D.breakZMin+Math.sqrt((W-D.breakZMin)*(W-D.breakZMin)+4)),R=(Math.sqrt(E-Z)-J)/R2,C=0.55+0.45*Math.exp(-(($-D.peakX)/70)*(($-D.peakX)/70)),U=l6(14.5,13,J),B=l6(-5.3,-4.2,J),V=0.5+0.5*l6(170,E+3,H),O=l6(0.55,1.6,R),k=k0(0.3,1,l6(Z+8,E,H))*l6(Z+0.5,Z+7,H),P=D.height*C*U*V,L=P*k0(1,0.58,O)*k,A=l6(-7,-0.6,R),T=l6(-0.8,0.05,R),z=k0(k0(7,0.85*L+0.15,A),0.34*L+0.06,T);z=k0(z,L+0.3,O);let _=k0(9,3+1.5*L,A),j=sX(G/(G<0?z:_)),f=l6(0.7,1.3,R)*(1-l6(1.6,3.6,R)),S=0.16*P*k*f*sX((G+0.9*P)/(0.7*P+0.2)),h=0.55*Math.max(N,0.02),v=-h*aG(0.13*L*A*(1-O)/h)*sX((G+1.7*z+1.6)/2.6),u=Math.min(1.2,0.35*(H-Z)),$6=J>0?H-u:Z+aX*J*J,d=Y-$6,q=(0.035+0.07*V6(D.height/1.4,0,1))*(J>0?1:Math.exp(0.45*J)),x=d>0?q*(1-Math.exp(-d/2)):Math.max(q*d/2,-0.3);return K.q=J,K.zA=Z,K.zc=H,K.d=G,K.zBk=E,K.tauB=R,K.sB=O,K.Hc=L,K.Hpre=P,K.Lf=z,K.Lb=_,K.toe=2*z+0.4+1.3*P*f,K.hump=L*j+S+v,K.film=k0(-0.3,x,B*U),K.u=d,K.fade=B*U,K.c=2*Q*R2,K}function S9(D){return l6(-0.5,-0.1,D.tauB)*(1-l6(1.25,1.75,D.tauB))*l6(0.2,0.45,D.Hc)}function tG(D){return k0(1.75,-0.75,l6(-0.35,0.85,D.tauB))}var j9=(D,$)=>{let Y=I9(),X=rG(),N=[],K=6,M=new Float64Array(6).fill(NaN),J=[,,,,,,].fill(N),Z=0,Q=(B)=>{for(let k=0;k<6;k++)if(M[k]===B)return J[k];let V=$.setWaves?$.setWaves(B):N,O=V.length>S5?V.slice(0,S5):V;return M[Z]=B,J[Z]=O,Z=(Z+1)%6,O};function H(B,V,O,k){let P=$.trains(O),L=0;for(let A=0;A<P.length&&A<q2;A++){let T=P[A],z=2*Math.PI/T.wavelength;L+=T.amplitude*Math.sin(z*(T.dirX*B+T.dirZ*V)-Math.sqrt(z9*z)*O+T.phase)}return L*l6(0.15,1.6,k)}function G(B,V,O){let k=r4(B,V),P=-k,L=Q(O),A=-0.3,T=0;for(let _=0;_<L.length;_++){let j=t4(L[_],B,V,O,P,X);if(j.film>A)A=j.film;T+=j.hump}let z=Math.max(H(B,V,O,P),k+A);return z+V6((z-k)/0.12,0,1)*T}function W(B,V,O){return Math.max(G(B,V,O),r4(B,V))}function E(B,V,O,k){let P=(T,z)=>{let _=t4(B,V,0,T,1,X),j=_.zc,f=G(V,j,T);_=t4(B,V,j,T,-r4(V,j),X);let S=S9(_),h=tG(_),v=0.78*(1-k9)*_.Hc,u=0.8*_.Lf+v+v*Math.cos(h),$6=k9*_.Hc+v*Math.sin(h);return z.x=V,z.z=j-S*u,z.y=f+S*($6-_.Hc),_},L=0.02;P(O+0.02,F);let A=P(O,k.pos);return k.vel.x=0,k.vel.y=(F.y-k.pos.y)/0.02,k.vel.z=(F.z-k.pos.z)/0.02,k.waveId=B.id,k.strength=S9(A),k.whitewash=l6(0.55,1,A.tauB)*A.fade,k.crestZ=A.zc,k.height=A.Hc,k.speed=A.c,k.sinceBreak=A.tauB,k}let F={x:0,y:0,z:0},R=()=>({waveId:-1,strength:0,whitewash:0,pos:{x:0,y:0,z:0},vel:{x:0,y:0,z:0},crestZ:0,height:0,speed:0,sinceBreak:-1000});function C(B,V,O,k){let P=k??{height:0,normal:{x:0,y:1,z:0},velocity:{x:0,y:0,z:0},foam:0,breaking:0,depth:0,wetness:0,seabed:0},L=r4(B,V),A=-L,T=Q(O),z=-0.3,_=0,j=1,f=1,S=0,h=0,v=0.7*l6(-5,0.5,V),u=0,$6=0,d=0,r=null,q=1e9;for(let p=0;p<T.length;p++){let w6=T[p],_6=t4(w6,B,V,O,A,X);if(_6.film>z)z=_6.film;_+=_6.hump;let n6=(Math.sqrt(Math.max(V-_6.zA,0))-_6.q)/R2,b=_6.d>0?_6.tauB-n6:_6.tauB,v6=l6(0.55,1,b)*l6(-_6.toe,-_6.toe+0.4,_6.d)*Math.exp(-Math.max(n6,0)/4.5)*_6.fade;j*=1-v6,f*=1-v6*(1-0.86*l6(0.08,0.9,Math.max(n6,0)/2.8));let Q6=_6.d<0?_6.toe:0.8*_6.Lb,M6=l6(-0.6,0,_6.tauB)*(1-0.6*l6(1.5,6,_6.tauB))*Math.exp(-(_6.d/Q6)*(_6.d/Q6))*l6(0.08,0.3,_6.Hc);if(M6>S)S=M6;let O6=_6.u>0?Math.exp(-_6.u/0.7)*(_6.q>0?1:Math.exp(0.6*_6.q))*_6.fade*l6(0.4,1.4,_6.tauB):0;if(O6>h)h=O6;let C6=_6.q>0?l6(0,0.3,_6.u):l6(_6.zA-0.3,_6.zA+0.5,V),G6=(-Math.sqrt(Math.max(V-_6.zA,0)/aX)-_6.q)/R2,U6=C6*(1-0.85*l6(0,16,G6))*_6.fade;if(U6>v)v=U6;let m=Math.max(A,0.25)+Math.max(_6.hump,0);u-=_6.c*Math.min(Math.max(_6.hump,0)/m,1.1);let j6=_6.u>0?Math.exp(-_6.u/6)*_6.fade:0;if(j6>d)d=j6,$6=_6.q>0?-_6.c:-2*aX*_6.q*R2;let d6=Math.abs(_6.d)+(_6.q>0?0:1000);if(d6<q)q=d6,r=w6}let x=Math.max(H(B,V,O,A),L+z),g=V6((x-L)/0.12,0,1),y=x+g*_,o=y-L,A6=V6(o/0.02,0,1);P.height=Math.max(y,L),P.depth=o,P.seabed=L,P.breaking=o>0?S*g:0,P.foam=o>0?V6(1-f+0.5*S+0.8*h,0,1)*A6:0,P.wetness=Math.max(v,A6);let E6=W(B+a4,V,O)-W(B-a4,V,O),X6=W(B,V+a4,O)-W(B,V-a4,O);eG(P.normal,-E6,2*a4,-X6);let N6=l6(0.5,0.1,A)*A6;P.velocity.x=0,P.velocity.y=o>0?(W(B,V,O+0.02)-P.height)/0.02:0,P.velocity.z=o>0?k0(u*g,$6*d+u*g,N6):0;let e=P.lip??(P.lip=R());if(r)E(r,B,O,e);else e.waveId=-1,e.strength=0,e.whitewash=0,e.sinceBreak=-1000;return P}function U(B,V){let O=Q(V),k=[];for(let P of O){let L=t4(P,B,0,V,1,X);if(L.q<=0.3||L.fade<=0)continue;let A=P.apexZ+L.q*L.q,T=(P.breakZ-A)/P.peelSlope,z=T>0?Math.sqrt((T+6)*(T+6)-36):-1,_=A<P.breakZMin+0.5;k.push({id:P.id,crestZ:L.zc,height:L.Hc,speed:L.c,breaking:l6(-0.6,0.2,L.tauB),xMin:-1e4,xMax:1e4,peakX:P.peakX,breakXMin:_?-1e4:z>=0?P.peakX-z:1,breakXMax:_?1e4:z>=0?P.peakX+z:-1,atX:B})}return k.sort((P,L)=>P.crestZ-L.crestZ),k}return{seed:D,sets:$,sample:C,heightAt:W,seabedAt:r4,waves:(B)=>U(0,B),wavesAt:U,lipAt(B,V,O,k){let P=Q(O);for(let L=0;L<P.length;L++)if(P[L].id===B)return E(P[L],V,O,k??R());return null},shader:Y,updateUniforms(B){let V=Y.uniforms;V.uWaterTime.value=B;let O=$.trains(B),k=V.uTrainA.value,P=V.uTrainD.value;for(let _=0;_<q2;_++){let j=O[_],f=j?2*Math.PI/j.wavelength:1;k[_*4+0]=j?j.amplitude:0,k[_*4+1]=f,k[_*4+2]=Math.sqrt(z9*f),k[_*4+3]=j?j.phase:0,P[_*2+0]=j?j.dirX:0,P[_*2+1]=j?j.dirZ:-1}let L=Q(B),A=V.uWaveA.value,T=V.uWaveB.value,z=V.uWaveC.value;for(let _=0;_<S5;_++){let j=L[_];A[_*4+0]=j?R2*(j.tApex-B):0,A[_*4+1]=j?j.peakX:0,A[_*4+2]=j?j.height:0,A[_*4+3]=j?j.apexZ:0,T[_*4+0]=j?j.breakZ:40,T[_*4+1]=j?j.peelSlope:0.5,T[_*4+2]=j?j.oblique:0,T[_*4+3]=j?j.phase:0,z[_*4+0]=j?j.breakZMin:20,z[_*4+1]=j?V6(j.height/1.4,0,1):0,z[_*4+2]=j?1:0,z[_*4+3]=j?(j.id%64+64)%64:0}}}};function eG(D,$,Y,X){let N=Math.hypot($,Y,X)||1;D.x=$/N,D.y=Y/N,D.z=X/N}var L3={input:{defaultAspect:1.7777777777777777,flickWindowMs:120,velWindowMs:80,staleMs:70,historyMs:320,palmPx:110,roleDy:0.07,strideMin:0.05,strideFull:0.2,reverse:0.025,strideMinMs:110,strideMaxMs:650,flickMin:0.045,flickMinSpeed:0.3,throwGuardMs:350,mountSoloMs:140,pumpBackHeldMs:110,popV:0.9,popVFull:2.6,popTravel:0.045,popCooldownMs:450,popReleaseV:0.7,popPairMs:160,tapTravel:0.03,tapMs:300,keySteerRate:5,keyTrimRate:1.2,keyFront:{x:0.5,y:0.42},keyBack:{x:0.5,y:0.72},keyThrowSpeed:2.6},control:{maxTwist:0.5,maxSlide:0.13,slideRecenter:2.2,deadzone:0.1,maxTrim:0.12,steerRate:10,spreadNeutral:0.3,spreadWide:0.55},run:{startZ:-13,jog:2.5,capSloppy:7.2,capMax:9.4,strideKick:1.3,decay:1,accel:11,autoFrac:0.88,rhythmHold:0.8,strideLength:4.4,autoThrowDepth:0.06,autoThrowZ:7},throw:{softSpeed:0.8,perfectSpeed:1.6,perfectAngle:0.3,digAngle:0.85,ahead:1.6,side:-0.35,perfectBoost:0.9,flatBoost:0.5,softFactor:0.72,digSpeed:2.6,okBoost:-0.3,lateFactor:0.8,earlyPerfect:0.1,latePerfect:0.14,earlyGood:0.26,lateGood:0.34,lateOk:0.7,bufferDist:5,wetness:0.75,chase:1.1},mount:{minTime:0.12,perfectMin:0.2,perfectMax:1.5,goodMin:-0.35,goodMax:2.4,reachMax:4.5,lateGrace:0.6,lateSketchy:0.35,spreadMin:0.12,spreadMax:0.8,keepPerfect:1,keepGood:0.96,keepSketchy:0.8,perfectBonus:0.7,jumpTime:0.2,jumpHeight:0.32,timeout:4},board:{g:9.81,rideHeight:0.04,maxSpeed:22,slopeGain:0.85,maxSlope:1.3,dragBase:0.2,dragQuad:0.0075,dragSlow:0.85,slowSpeed0:3.4,slowSpeed1:1.2,dragDamp:2.4,dragDry:9.5,dryDepth:0.004,dragFree:1.25,planeSpeed:3.2,sinkSpeed:1.2,sinkDepth0:0.3,sinkDepth1:1,dragSink:1.8,deepDepth0:2.15,deepDepth1:3.8,dragDeep:4.5,pushBase:0.12,pushBreak:1.5,pushLow:0.35,pushLift0:0.35,pushLift1:0.9,punchKeep:0.35,punchSpeed0:3.5,punchSpeed1:7,faceDrive:5.5,faceSlope0:0.1,faceSlope1:0.4,faceSpeed:10.5,flatPump:0.3,flatPumpFade:0.55,flatPumpRecover:2.5,flatPumpMin:2.5,flatPumpMax:9,barrelWave:0.9,barrelTau0:-0.3,barrelTau1:1.25,barrelD0:0.1,barrelD1:1,barrelDH:1.3,barrelSpeed:3.5,barrelAlong:2.2,barrelGrace:0.25,barrelSeat:0.35,barrelSeatH:0.5,barrelHold:5,barrelHoldMax:6,barrelDrive:10,barrelDriveSpeed:9.5,barrelDriveTrim:5,barrelClip:0.45,barrelMin:0.5,barrelBoost:1.8,barrelGrab:0,catchWave:0.7,catchBack:1.8,catchFront:2.5,catchOver:0.6,catchRate:2.5,stallDrag:6,stallFloor:3.4,stallAfter:0.18,stallWave:0.6,carryOver:0.3,carryAhead:1.6,carryGrip:0.25,carryBreaking:0.12,carryBelow:3,carrySpeed:3.4,carryRate:2.2,swingSpeed:1,swingRate:4.5,grip:7.5,gripFree:1.6,carveKeep:0.9,carveDrag:0.55,turnRate:2.3,turnRateFast:1.7,pivotBoost:0.45,edgeRate:9,edgeLean:0.5,trimDrag:0.25,pumpDeadband:0.015,pumpDrive:0.95,pumpMash:0.8,pumpFloat:0.55,pumpKick:1,pumpKickSlope:0.22,pumpBog:0.6,pumpFlat:0.14,pumpRhythm:0.42,pumpMashPenalty:0.12,gAir:9.2,launchMinVy:2,launchRelV:1.8,popBase:1.5,popStrength:1.2,popKeep:1,popLip:1.2,popMemory:0.3,popMaxVy:6.2,popHold:0.45,popClimbMax:4.2,popClimbDecay:11,airPitchRange:0.55,airPitchRate:7,airAssist:0.6,airPush:1.6,airYawRate:1.1,spinTwist:1.5,spinRate:7,spinMin:2.3,airDrag:0.02,wobbleDecay:0.6,wobbleRecover:0.25,wobbleWipe:0.45,wobbleSteerWipe:0.9,wobbleSteerTime:0.5,wobbleSteerWobble:0.5,slamBreaking:0.7,slamClosing:6,slamSpeed:4.7,slamCooldown:1.6},landing:{pitchTol:0.24,yawTol:0.7,impactFree:6.5,impactScale:7,zoneWhitewash:1.6,zoneDry:0.6,perfect:0.45,good:1,sketchy:2.5,hopTime:0.4,boostPerfect:1.6,boostGood:0.6,sketchyKeep:0.7,transition:0.45},state:{waveLift:0.28,waveSlope:0.14,waveDepth:0.25,waveOff:0.7,stallSpeed:1.1,stallTime:0.6,shallowDepth:0.2,shallowSpeed:2.4,shallowTime:0.3,washTime:3,handsOffTime:0.35,handsPopGrace:0.6,handsLandGrace:0.4,handsMountGrace:1.2,wipeoutTime:1.6,endingTime:1.25,endingSplashAt:0.5,endingStepAt:0.3,endingStep2At:0.62,restartDelay:0.25,airPhaseTime:0.7,airPhaseClear:0.9,airPhaseLate:0.85,slowMoVy0:4.6,slowMoVy1:5.8,slowMoScale:0.42,slowMoApex0:1.4,slowMoApex1:3.4},score:{perMetre:3,maxMultiplier:9,flowSpeedMin:5.5,flowSpeedFull:10,flowRate:0.17,flowDrainSpeed:4,flowDrain:0.07,flowPerfectLanding:1,flowGoodLanding:0.6,flowBonus:0.25,flowWrap:0.5,perfectThrow:100,goodThrow:40,cleanMount:100,goodMount:40,airPerMetreHigh:120,airMinHeight:0.35,landPerfect:100,landGood:55,landSketchy:20,landPerMetre:10,comboStep:0.5,wrap:300,wrapMinOut:14,wrapBack:8,wrapWaveTime:0.9,soulCarve:150,soulTime:1.4,soulLift:0.35,soulVy:0.9,soulSpeed:6,soulCooldown:3.5,spin:170,spinPow:1.6,flowSpin:0.35,pocket:60,pocketTick:0.75,pocketLead:12,pocketTau:2.4,pocketGrace:0.5,flowPocket:0.3,barrel:150,barrelTick:0.5,barrelRamp:2,barrelTicks:6,barrelExit:900,barrelExitTick:250,flowBarrel:0.15,link:250,linkTime:0.6,linkSpeed:5.5,linkLaunchVy:2.5,linkMinWave:0.5,flowLink:0.6,storageKey:"skimline.bests.v1"},auto:{strideEvery:0.26,front:{x:0.5,y:0.42},back:{x:0.5,y:0.72},aspect:1.7777777777777777,steerGain:2.2,faceAngle:0.5,cruiseWeave:0.3,faceTime:1.1,pocketAir:5,pocketWrap:13,lineMax:0.5,minWave:0.3,airsBeforeWrap:1,wrapDepth:2,wrapSpeed:4.2,wrapZ:62,meetDepth:1.95,meetTime:4.4,meetSpeed:3.2,bridgeSpeed:3.6,bridgeFade:0.15,bridgeGap:60,bridgeDepth:0.7,bridgeMax:9,bridgeMeet:2.4,wrapLead:0.4,wrapMinWave:0.75,surfTheta:0.85,surfGain:2.2,surfFrac:0.5,pocketDist:4.5,pocketGain:0.03,surfFast:7.5,surfSlow:4.5,surfSlowDrop:0.25,surfMin:0.9,surfMax:4.5,surfMaxX:30,bigAirTime:0.75,ollieMax:0.65,spinMargin:0.3,barrelMinWave:1,pocketBarrel:12,barrelWait:2.8,barrelDepth:0.4,barrelStay:1,barrelGainP:2.2,barrelGainD:1.2,barrelKeepSpeed:4.3,barrelTheta:1.2,barrelSet:0.5,barrelWaitTheta:0.9,barrelPeelMax:11,barrelCut:2.6,barrelCutEnd:1.7,barrelFat:99,lineMaxBarrel:0.9,againSpeed:6.5,boreAgain:5.2,loops:1,loopsExpert:3,ollieLook:0.2,airMinSpeed:6.2,homeDepth:1.55,popMinRise:0.9,popFall:0.45,popLook:0.14}};var f6=L3.board,x5=L3.control,r3=L3.landing;function Y5(D){if(!Number.isFinite(D))return 0;if(D=(D+Math.PI)%(2*Math.PI),D<0)D+=2*Math.PI;return D-Math.PI}function U$(D,$,Y,X,N,K=0.4){let M=Math.sin(X)*K,J=Math.cos(X)*K;return V6((D.heightAt($+M,Y+J,N)-D.heightAt($-M,Y-J,N))/(2*K),-f6.maxSlope*2,f6.maxSlope*2)}function DD(D,$,Y,X,N,K,M=0.05){return(D.heightAt($+X*M,Y+N*M,K+M)-D.heightAt($,Y,K))/M}function e4(D,$){let{board:Y,rider:X,run:N}=D;if(N.phase==="wipeout"||N.phase==="summary")return;for(let K of D.events)if(K.type==="wipeout")return;if(X.onBoard){let K=(Math.abs(Y.edge)>0.15?-Math.sign(Y.edge):X.stance==="goofy"?-1:1)*1.8;X.vel.x=Y.vel.x*0.75+Math.cos(Y.yaw)*K,X.vel.y=2.4,X.vel.z=Y.vel.z*0.75-Math.sin(Y.yaw)*K}if(X.onBoard=!1,Y.attach==="ridden")Y.attach="free";Y.airborne=!1,Y.airTime=0,Y.pumping=!1,Y.wobble=0,D.events.push({type:"wipeout",t:D.t,pos:{...X.pos},reason:$}),D.events.push({type:"splash",t:D.t,pos:{...X.pos},vel:{x:X.vel.x*0.4,y:4,z:X.vel.z*0.4},intensity:1,kind:"wipeout"})}function DH(D){if(D.airTime<r3.hopTime)return"good";let $=D.dry?r3.zoneDry:D.whitewash?r3.zoneWhitewash:1,Y=Math.abs(D.pitchErr)/(r3.pitchTol*$)+0.5*Math.abs(D.yawErr)/(r3.yawTol*$)+Math.max(0,D.impact-r3.impactFree)/r3.impactScale;if(D.placed===0)return Y<r3.sketchy?"sketchy":"bad";if(D.dry)return Y<r3.sketchy?"sketchy":"bad";if(Y<r3.perfect&&D.placed===2)return"perfect";if(Y<r3.good)return"good";if(Y<r3.sketchy)return"sketchy";return"bad"}var w9=(D)=>{let{water:$}=D,Y=$.sample(0,0,0),X=!1,N=0,K=0.5,M=0.6,J=0,Z=0,Q=0,H=0,G=0,W=0,E=0,F=-10,R=0,C=null,U=-10,B=!1,V=-10,O=!1,k=0.6,P=0,L=0,A=0,T=0,z=0,_=0,j=0,f=-10,S=-10,h=0,v=0;function u(){X=!1,J=0,Z=Q=H=0,G=W=E=0,F=-10,R=0,C=null,U=-10,B=!1,V=-10,O=!1,_=j=0,f=-10,S=-10,h=0,v=0,$6=0,d=0,r=q=0,x=0,g=1}let $6=0,d=0,r=0,q=0,x=0,g=1;function y(X6,N6,e){let p=X6.board;if((p.wobble??0)>f6.wobbleWipe){e4(X6,e);return}p.wobble=Math.max(p.wobble??0,N6)}function o(X6,N6){let e=X6.pair,p=0;if(e.count>=2&&e.front&&e.back){if(!X||J===0)N=e.angle,K=e.center.x,M=e.center.y,X=!0;else if(J===1)N=e.angle-G,K=e.center.x-W,M=e.center.y+E;let w6=Y5(e.angle-N),_6=e.center.x-K;G=w6,W=_6,E=M-e.center.y,K+=_6*Math.min(1,N6/x5.slideRecenter);let n6=w6/x5.maxTwist+_6/x5.maxSlide;n6=Math.abs(n6)<x5.deadzone?0:(n6-Math.sign(n6)*x5.deadzone)/(1-x5.deadzone),Q=V6(n6,-1,1),H=V6((M-e.center.y)/x5.maxTrim,-1,1),p=1}else if(e.count===1)p=e.front?1:-1;else X=!1,Q=0,H=0,G=W=E=0;if(e.steer!==void 0&&Number.isFinite(e.steer))Q=V6(e.steer,-1,1);return J=e.count,p}function A6(X6,N6,e){let{board:p}=X6,w6=X6.t,_6=N6.pair;p.airTime+=e;let n6=0;if(_6.count>=2&&p.attach==="ridden"){if(V=w6,!O)O=!0,k=_6.center.y,P=_6.angle;n6=V6((k-_6.center.y)/x5.maxTrim,-1,1);let h6=_6.steer!==void 0?V6(_6.steer,-1,1):Y5(_6.angle-P)/x5.maxTwist,X7=V6(h6,-1,1),M7=-(Math.abs(h6)>=f6.spinTwist&&p.airTime>0.08?Math.sign(h6)*f6.spinRate:X7*f6.airYawRate)*e;p.yaw=Y5(p.yaw+M7),$6+=M7}else O=!1;let b=Math.sin(p.yaw),v6=Math.cos(p.yaw);p.vel.x+=b*f6.airPush*n6*e,p.vel.z+=v6*f6.airPush*n6*e,p.vel.y-=f6.gAir*e;let Q6=Math.max(0,1-f6.airDrag*e);p.vel.x*=Q6,p.vel.z*=Q6;let M6=p.pos.x,O6=p.pos.z;if(p.pos.x+=p.vel.x*e,p.pos.y+=p.vel.y*e,p.pos.z+=p.vel.z*e,p.pos.y>z)z=p.pos.y;p.speed=Math.hypot(p.vel.x,p.vel.z),X6.run.distance+=p.speed*e;let C6=0.12,G6=U$($,p.pos.x+p.vel.x*C6,p.pos.z+p.vel.z*C6,p.yaw,w6),U6=-Math.atan(G6),m=f6.airAssist*U6+n6*f6.airPitchRange;_+=(m-_)*Math.min(1,f6.airPitchRate*e),j+=(0-j)*Math.min(1,6*e),p.edge*=Math.max(0,1-5*e),s0(p.yaw,_,j,p.quat);let j6=$.heightAt(p.pos.x,p.pos.z,w6)+f6.rideHeight,d6=$.heightAt(M6,O6,w6-e)+f6.rideHeight,$7=e>0?V6((j6-d6)/e,-15,15):0;if(p.pos.y<=j6&&p.vel.y-$7<=0&&p.airTime>0.04){$.sample(p.pos.x,p.pos.z,w6,Y);let h6=U$($,p.pos.x,p.pos.z,p.yaw,w6),X7=Math.abs(_- -Math.atan(h6)),s6=p.speed>1.5?Math.abs(Y5(Math.atan2(p.vel.x,p.vel.z)-p.yaw)):0,M7=Math.abs($6)>=f6.spinMin;if(M7)s6=Math.min(s6,Math.PI-s6);let Y7=M7?Math.round(Math.abs($6)/Math.PI):0,l=Math.max(0,$7-p.vel.y),c=p.attach==="ridden"&&w6-V<=0.1?B?2:1:0,D6=Y.depth<=f6.dryDepth,t=p.airTime,W6=p.attach==="ridden"?DH({pitchErr:X7,yawErr:s6,impact:l,airTime:t,placed:c,dry:D6,whitewash:Y.breaking>0.5||Y.foam>0.6}):"good";p.airborne=!1,p.pos.y=j6;let q6=DD($,p.pos.x,p.pos.z,p.vel.x,p.vel.z,w6),s=V6(-q6/Math.max(p.speed,2.5),0,0.6),n=p.speed+r3.transition*l*s;if(W6==="perfect")n+=r3.boostPerfect;else if(W6==="good")n+=t>=r3.hopTime?r3.boostGood:0;else if(W6==="sketchy")n*=r3.sketchyKeep;n=V6(n,0,f6.maxSpeed);let Y6=p.speed>0.001?n/p.speed:0;p.vel.x*=Y6,p.vel.z*=Y6,p.vel.y=V6($7,-6,6),p.speed=n,p.depth=Y.depth;let i=Math.max(0,z-A),H6=Math.hypot(p.pos.x-L,p.pos.z-T);if(p.airTime=0,S=w6,X=!1,Z=Q=0,R=0,B=!1,p.attach==="ridden"){if(X6.events.push(Y7>0?{type:"land",t:w6,pos:{...p.pos},grade:W6,airTime:t,height:i,distance:H6,spin:Y7}:{type:"land",t:w6,pos:{...p.pos},grade:W6,airTime:t,height:i,distance:H6}),t>=r3.hopTime||W6==="sketchy"||W6==="bad")X6.events.push({type:"judgement",t:w6,what:"landing",grade:W6});if(X6.events.push({type:"splash",t:w6,pos:{...p.pos},vel:{x:p.vel.x*0.3,y:2+l*0.4,z:p.vel.z*0.3},intensity:V6(0.35+l/8,0,1),kind:"land"}),W6==="bad")e4(X6,c===0?"no feet down":"bad landing");else if(W6==="sketchy")y(X6,1,"lost it")}}}function E6(X6,N6,e,p){let{board:w6}=X6;w6.airborne=!0,w6.airTime=0,w6.vel.y=V6(N6,0.5,f6.popMaxVy),L=w6.pos.x,A=w6.pos.y,T=w6.pos.z,z=w6.pos.y,$6=0,B=!1,V=e?X6.t:-10,O=!1,w6.pumping=!1,X6.events.push({type:"launch",t:X6.t,pos:{...w6.pos},vel:{...w6.vel}}),X6.events.push({type:"splash",t:X6.t,pos:{...w6.pos},vel:{x:w6.vel.x*0.35,y:2+N6*0.5,z:w6.vel.z*0.35},intensity:V6(0.4+N6/8+p*0.3,0,1),kind:"lip"})}return{reset(X6){u(),X6.board.wobble=0,L=X6.board.pos.x,A=X6.board.pos.y,T=X6.board.pos.z,z=A},step(X6,N6,e){let{board:p,rider:w6}=X6,_6=X6.t;if(p.wobble===void 0)p.wobble=0;if(p.attach==="held"){p.pos.x=w6.pos.x-0.35,p.pos.y=w6.pos.y+0.95,p.pos.z=w6.pos.z+0.1,p.vel.x=w6.vel.x,p.vel.y=w6.vel.y,p.vel.z=w6.vel.z,p.speed=0,p.airborne=!1,p.depth=0,p.edge=0,p.pumping=!1,s0(0,-0.25,1.35,p.quat);return}if(e<=0)return;let n6=p.attach==="ridden",b=null,v6=0,Q6=!1;if(n6){if(!p.airborne)v6=o(N6,e);for(let y6 of N6.events){if(y6.type==="pumpPress")Q6=!0;if(y6.type==="pumpPress"){if(p.airborne)continue;let E7=DD($,p.pos.x,p.pos.z,p.vel.x,p.vel.z,_6)/Math.max(p.speed,2.5),B7;if(E7<-f6.pumpDeadband*2)B7=0.2+f6.pumpKick*l6(0.02,f6.pumpKickSlope,-E7);else if(E7>f6.pumpDeadband*3)B7=-f6.pumpBog*l6(0.03,f6.pumpKickSlope,E7);else B7=_6-F>=f6.pumpRhythm?f6.pumpFlat:-f6.pumpMashPenalty;F=_6;let R7=Math.max(0,p.speed+B7),k7=p.speed>0.001?R7/p.speed:1;if(p.vel.x*=k7,p.vel.z*=k7,(p.wobble??0)>0)p.wobble=(p.wobble??0)*f6.wobbleRecover;if(X6.events.push({type:"pump",t:_6,down:!0}),B7>0.3&&Y.depth>f6.dryDepth)X6.events.push({type:"splash",t:_6,pos:{...p.pos},vel:{x:0,y:1.5,z:0},intensity:V6(B7*0.5,0,0.7),kind:"board"})}else if(y6.type==="pumpRelease"){if(!p.airborne)X6.events.push({type:"pump",t:_6,down:!1})}else if(y6.type==="pop"){if(!p.airborne)b=V6(y6.strength,0,1)}else if(y6.type==="land"){if(p.airborne)B=!0}}}if(p.airborne){r=q=0,X6.run.barrel=0,X6.run.curl=void 0,A6(X6,N6,e);return}x=n6&&v6===-1?x+e:0,$.sample(p.pos.x,p.pos.z,_6,Y),p.depth=Y.depth;let M6=Math.max(Y.normal.y,0.25),O6=-Y.normal.x/M6,C6=-Y.normal.z/M6,G6=Math.hypot(O6,C6);if(G6>f6.maxSlope)O6*=f6.maxSlope/G6,C6*=f6.maxSlope/G6;if(!Number.isFinite(O6)||!Number.isFinite(C6))O6=C6=0;let U6=p.vel.x,m=p.vel.z,j6=Math.hypot(U6,m),d6=p.wobble??0,$7=Y.depth<=f6.dryDepth,h6=!1,X7=!1,s6=Y.lip,M7=!!s6&&s6.waveId>=0,Y7=M7?s6.sinceBreak:-1000,l=M7?s6.crestZ-p.pos.z:1000,I=M7?s6.height/T7(1,0.58,l6(0.55,1.6,Y7)):0,c=M7?s6.speed:0,D6=n6?Math.max(l6(f6.stallAfter,f6.stallAfter+0.2,x),V6(-p.trim,0,1)):0,t=!1;if(n6&&M7&&I>=f6.barrelWave&&j6>f6.barrelSpeed&&l>f6.barrelD0&&l<f6.barrelD1+f6.barrelDH*I){if(Y7>f6.barrelTau0&&Y7<f6.barrelTau1){let y6=0;if($.wavesAt){for(let J7 of $.wavesAt(p.pos.x,_6))if(J7.id===s6.waveId)y6=J7.peakX??0}X7=U6*(p.pos.x>=y6?1:-1)>f6.barrelAlong}else if(Y7>=f6.barrelTau1&&r>0)t=!0}if(X7)q=0,r+=e;else if(r>0){if(q+=e,t||q>f6.barrelGrace||!n6){if(t)y(X6,f6.barrelClip,"clipped by the lip");else if(n6&&r>=f6.barrelMin&&j6>f6.barrelSpeed){let y6=Math.min(f6.maxSpeed,j6+f6.barrelBoost)/j6;U6*=y6,m*=y6}r=0}}X6.run.barrel=r;let W6;if(n6&&M7&&$.lipAt&&s6.height>=f6.stallWave&&l>-1&&l<8&&Y7<4){let y6=$.lipAt(s6.waveId,p.pos.x-1.5,_6)?.sinceBreak,J7=y6===void 0?void 0:$.lipAt(s6.waveId,p.pos.x+1.5,_6)?.sinceBreak;if(y6!==void 0&&J7!==void 0){let E7=Math.abs(J7-y6)/3;if(E7>0.04)W6=V6(-Y7/E7,-40,40)}}X6.run.curl=W6;let q6=!1;if(n6){Z+=(Q-Z)*Math.min(1,x5.steerRate*e);let y6=V6(Z+d6*0.55*Math.sin(_6*13.7),-1.2,1.2),J7=T7(f6.turnRate,f6.turnRateFast,l6(7,14,j6))*l6(0.3,3,j6)*(1+f6.pivotBoost*Math.max(0,-H));if(p.yaw=Y5(p.yaw-y6*J7*e),j6>f6.swingSpeed&&U6*Math.sin(p.yaw)+m*Math.cos(p.yaw)<-0.25*j6){let B7=Y5(Math.atan2(U6,m)-p.yaw),R7=Math.abs(Math.abs(B7)-Math.PI)<0.3?Math.abs(y6)>0.1?-Math.sign(y6):1:Math.sign(B7);p.yaw=Y5(p.yaw+R7*Math.min(Math.abs(B7),f6.swingRate*e)),q6=!0}let E7=V6(-y6,-1,1)*(0.35+0.65*l6(2,8,j6));if(p.edge+=(E7-p.edge)*Math.min(1,f6.edgeRate*e),p.trim+=(H-p.trim)*Math.min(1,10*e),p.pumping=v6===1&&_6-F<0.4,d6>f6.wobbleSteerWobble&&Math.abs(Q)>f6.wobbleSteerWipe){if(h+=e,h>f6.wobbleSteerTime)e4(X6,"caught a rail")}else h=0}else if(p.edge*=Math.max(0,1-5*e),p.trim*=Math.max(0,1-5*e),p.pumping=!1,j6>1){let y6=Math.atan2(U6,m);p.yaw=Y5(p.yaw+Y5(y6-p.yaw)*Math.min(1,2*e))}let s=Math.sin(p.yaw),n=Math.cos(p.yaw),Y6=Math.cos(p.yaw),i=-Math.sin(p.yaw),H6=X7?0:-f6.g*f6.slopeGain*O6,L6=X7?0:-f6.g*f6.slopeGain*C6;if(!$7){let y6=Y.velocity.x,J7=Y.velocity.z;if(!Number.isFinite(y6)||!Number.isFinite(J7))y6=J7=0;let E7=Math.hypot(y6,J7);if(E7>12)y6*=12/E7,J7*=12/E7;let B7=V6(Y.breaking,0,1),R7=U6*y6+m*J7<0,k7=R7&&Y.lip&&Y.lip.waveId>=0?l6(0.05,0.7,Y.lip.sinceBreak):1,y7=R7&&n6?T7(1,f6.punchKeep,l6(f6.punchSpeed0,f6.punchSpeed1,j6)):1,x7=B7*(R7?T7(f6.pushLow,1,l6(f6.pushLift0,f6.pushLift1,Y.height))*k7*y7:1)*(X7?f6.barrelGrab:1);if(H6+=f6.pushBase*y6+f6.pushBreak*x7*(y6-U6),L6+=f6.pushBase*J7+f6.pushBreak*x7*(J7-m),n6&&B7>f6.carryBreaking&&E7>0.5){let f7=(U6*y6+m*J7)/E7,m7=Math.max(0,(Math.sin(p.yaw)*y6+Math.cos(p.yaw)*J7)/E7),i7=Math.max(f6.carrySpeed,M7&&Y7>0?c+f6.carryOver+f6.carryAhead*l6(0.6,0.95,m7):0);if(f7<i7&&j6<Math.max(f6.carryBelow,i7-0.4)){let w=f6.carryRate*l6(f6.carryBreaking,0.5,B7)*(i7-f7);H6+=w*y6/E7,L6+=w*J7/E7,h6=!0}}if(n6&&!X7&&B7>f6.slamBreaking&&_6-f>f6.slamCooldown){if((U6-y6)*s+(m-J7)*n>f6.slamClosing&&-(y6*s+J7*n)>1.5&&j6<f6.slamSpeed&&_6-S>0.5)f=_6,U6*=0.85,m*=0.85,X6.events.push({type:"splash",t:_6,pos:{...p.pos},vel:{x:y6*0.5,y:3.5,z:J7*0.5},intensity:0.9,kind:"board"}),y(X6,0.7,"eaten by whitewash")}}if(n6){if(h6)d=0,p.carried=(p.carried??0)+e;else if((p.carried??0)>0){if(d+=e,d>0.6)p.carried=0}}if(n6&&G6>f6.faceSlope0&&Y.height>0.15&&j6>1){let y6=-(s*O6+n*C6)/Math.max(G6,0.000001);if(y6>0){let J7=f6.faceDrive*l6(f6.faceSlope0,f6.faceSlope1,G6)*Math.min(1,y6*1.5)*V6(1-j6/f6.faceSpeed,0,1)*(v6===1?1:0.6)*(1-0.6*V6(Y.breaking,0,1)*(X7?0:1))*(1-D6);H6+=s*J7,L6+=n*J7}}if(n6&&M7&&Y7<0&&I>=f6.catchWave&&l>-f6.catchBack&&l<f6.catchFront){let y6=-n,J7=-m;if(y6>0.5&&J7<c+f6.catchOver){let E7=f6.catchRate*(c+f6.catchOver-J7)*l6(0.5,0.85,y6)*(1-D6);L6-=E7}}if(X7&&v6===1){let y6=f6.barrelDrive*V6(1-j6/(f6.barrelDriveSpeed+f6.barrelDriveTrim*V6(p.trim,0,1)),0,1)*(1-D6);H6+=s*y6,L6+=n*y6}if(g=Math.min(1,g+e/f6.flatPumpRecover),Q6){if(n6&&!$7&&j6>f6.flatPumpMin&&j6<f6.flatPumpMax){let y6=(j6+f6.flatPump*g)/j6;U6*=y6,m*=y6}g*=f6.flatPumpFade}let z6=p.vel.y,P6=V6(z6/Math.max(j6,2.5),-0.3,0.3);if(n6&&j6>1.2&&Math.abs(P6)>f6.pumpDeadband){let y6=0;if(v6===1)y6=P6<0?-f6.g*f6.pumpDrive*P6:-f6.g*f6.pumpMash*P6;else if(v6===-1)y6=f6.g*f6.slopeGain*f6.pumpFloat*P6;H6+=y6*U6/j6,L6+=y6*m/j6}U6+=H6*e,m+=L6*e;let B6=U6*s+m*n,I6=U6*Y6+m*i,u6=Math.hypot(B6,I6);if(!q6)I6*=Math.exp(-(n6?f6.grip*(1-0.6*d6)*(h6?f6.carryGrip:1):f6.gripFree)*e);let S6=Math.hypot(B6,I6);if(n6&&S6>0.0001){let y6=(S6+(u6-S6)*f6.carveKeep)/S6;B6*=y6,I6*=y6}let g6=Math.hypot(B6,I6),o6;if($7)o6=T7(f6.dragDry,f6.dragDamp,l6(0.3,0.9,Y.wetness));else{let y6=n6?1-V6(Y.breaking,0,1):1;o6=f6.dragBase+f6.dragQuad*g6*g6+f6.dragSlow*y6*l6(f6.slowSpeed0,f6.slowSpeed1,g6),o6+=f6.dragSink*y6*l6(f6.sinkDepth0,f6.sinkDepth1,Y.depth)*l6(f6.planeSpeed,f6.sinkSpeed,g6),o6+=f6.dragDeep*l6(f6.deepDepth0,f6.deepDepth1,-Y.seabed)}if(n6){if(o6+=f6.carveDrag*p.edge*p.edge+1.2*d6,o6+=f6.trimDrag*(p.trim<0?-p.trim:-p.trim*l6(4,9,g6)),D6>0&&M7&&I>=f6.stallWave&&l>-1&&l<8&&Y7<f6.barrelTau1)o6+=f6.stallDrag*D6*l6(f6.stallFloor,f6.stallFloor+1.5,g6)}else o6+=f6.dragFree;if(g6>0.00001){let y6=Math.max(0,1-Math.max(o6,0)*e/g6);B6*=y6,I6*=y6,g6*=y6}if(g6>f6.maxSpeed)B6*=f6.maxSpeed/g6,I6*=f6.maxSpeed/g6,g6=f6.maxSpeed;if(U6=B6*s+I6*Y6,m=B6*n+I6*i,!Number.isFinite(U6)||!Number.isFinite(m))U6=m=g6=0;let i6=0;if(X7)i6=V6(-c-m+f6.barrelHold*(s6.crestZ-(f6.barrelSeat+f6.barrelSeatH*I)-p.pos.z),-f6.barrelHoldMax,f6.barrelHoldMax);let b6=p.pos.x+U6*e,a6=p.pos.z+(m+i6)*e,U7=$.heightAt(b6,a6,_6)+f6.rideHeight,F7=V6((U7-p.pos.y)/e,-15,15),w7=p.vel.y;p.vel.x=U6,p.vel.z=m,p.speed=g6;let Z6=p.attach==="ridden",N7=Z6&&!X7&&g6>3&&X6.run.phase!=="mount"&&w7>f6.launchMinVy&&w7-f6.gAir*e-F7>f6.launchRelV;if(b!==null)C=b,U=_6;let m6=V6(Y.breaking,0,1),T6=0;if(C!==null&&Z6)if(_6-U>f6.popHold)C=null;else{let y6=d6>0.5?0.5:1,J7=V6(R,0,f6.popClimbMax);T6=Math.min((f6.popBase+f6.popStrength*C)*y6+f6.popKeep*J7+f6.popLip*m6*l6(0.5,2.5,J7),f6.popMaxVy);let E7=F7<T6-0.3;for(let B7=1;E7&&B7<=4;B7++){let R7=0.07*B7;E7=$.heightAt(b6+U6*R7,a6+m*R7,_6+R7)+f6.rideHeight<U7+T6*R7-0.5*f6.gAir*R7*R7}b=E7?C:null}else b=null;if(Z6&&(b!==null||N7)){let y6=w7;if(b!==null||C!==null)y6=Math.max(T6,N7?w7:0);C=null,p.pos.x=b6,p.pos.z=a6,E6(X6,y6,N6.pair.count>=2,m6),p.pos.y=Math.max(U7,p.pos.y+p.vel.y*e),z=p.pos.y,_=-Math.atan(O6*s+C6*n),X6.run.distance+=g6*e;return}p.pos.x=b6,p.pos.y=U7,p.pos.z=a6,p.vel.y=T7(w7,F7,0.6),R=Math.max(p.vel.y,R-f6.popClimbDecay*e);let p6=-Math.atan(O6*s+C6*n)+p.trim*0.05,r6=Math.atan(O6*Y6+C6*i)*0.85-p.edge*f6.edgeLean+d6*0.2*Math.sin(_6*17.3);if(_+=(p6-_)*Math.min(1,18*e),j+=(r6-j)*Math.min(1,18*e),s0(p.yaw,_,j,p.quat),d6>0)p.wobble=Math.max(0,d6-f6.wobbleDecay*(1+0.5*l6(x5.spreadNeutral,x5.spreadWide,N6.pair.spread))*e);if(Z6){if(X6.run.distance+=g6*e,g6>X6.run.topSpeed)X6.run.topSpeed=g6;if(v-=e,v<=0&&!$7&&g6>4&&Math.abs(p.edge)>0.3){v=0.2;let y6=p.edge>0?1:-1;X6.events.push({type:"splash",t:_6,pos:{x:p.pos.x+Y6*0.25*y6,y:p.pos.y,z:p.pos.z+i*0.25*y6},vel:{x:-Y6*y6*g6*0.35,y:1.2+g6*0.12,z:-i*y6*g6*0.35},intensity:V6(Math.abs(p.edge)*l6(4,11,g6),0,0.8),kind:"rail"})}}}}};var W7=L3.auto,P2=L3.control,E$=L3.mount,rX=L3.throw,g5=L3.board,f9=(D)=>y9(D,!1),v9=(D)=>y9(D,!0),y9=(D,$)=>{let Y=0,X=1,N=0,K=!1,M=(Q6)=>{if(Q6<W7.againSpeed||N>=($?W7.loopsExpert:W7.loops))return!1;return N+=1,!0},{water:J}=D,Z=z0(),Q=J.sample(0,0,0),H=(W7.back.y-W7.front.y)/2,G=(W7.front.x+W7.back.x)/2,W=(W7.front.y+W7.back.y)/2,E=-1,F=-1,R="left",C=-10,U=!1,B=0,V=0,O=0,k=0,P="out",L=1,A=0,T=0,z=0,_=0,j=0,f=!1,S=0,h=0,v=!1,u=-10,$6=-10,d=!1,r=0,q=-1000,x=0,g=!1,y=!1,o=!1,A6=0,E6=0;function X6(Q6,M6){let O6=null;for(let C6 of Q6)if(C6.height>=W7.wrapMinWave&&C6.crestZ>M6+4&&C6.crestZ<M6+W7.bridgeGap&&(!O6||C6.crestZ<O6.crestZ))O6=C6;return O6}let N6=!1;function e(){y=!1,N6=!1,o=!1,E6=0,r=0,q=-1000,x=0,g=!1,F=-1,R="left",C=-10,U=!1,B=0,V=0,O=0,k=0,P="out",L=1,T=z=_=0,j=0,N=0,K=!1,f=!1,S=0,h=0,v=!1,u=$6=-10,d=!1}let p=(Q6,M6,O6,C6)=>({id:Q6,x:M6,y:O6,vx:0,vy:0,startX:M6,startY:O6,startT:C6,force:0.5});function w6(Q6){let M6=O,O6=Math.sin(M6)*H/W7.aspect,C6=Math.cos(M6)*H,G6=W+k;if(Z.count=B,Z.front=B===2?p(1,G+O6,G6-C6,Q6):null,Z.back=B>=1?p(2,G-O6,G6+C6,Q6):null,B===2)Z.center.x=G,Z.center.y=G6,Z.spread=H*2,Z.angle=M6;else if(B===1)Z.center.x=G-O6,Z.center.y=G6+C6}function _6(Q6,M6,O6){let C6=J.heightAt(Q6,M6,O6),G6=C6;for(let m=1;m<=16;m+=1)G6=Math.min(G6,J.heightAt(Q6,M6-m,O6));let U6=G6+W7.surfFrac*(C6-G6);for(let m=0.25;m<=16;m+=0.25)if(J.heightAt(Q6,M6-m,O6)<=U6)return m;return 3}function n6(Q6,M6){let O6=Q6.board,C6=null;for(let G6 of M6){if(G6.height<W7.minWave||G6.crestZ<O6.pos.z+0.5||O6.pos.x<G6.xMin||O6.pos.x>G6.xMax)continue;let U6=(G6.crestZ-O6.pos.z)/Math.max(O6.vel.z+G6.speed,1);if(!C6||U6<C6.tMeet)C6={w:G6,tMeet:U6}}return C6}function b(Q6,M6,O6){let C6=J.lipAt?J.lipAt(Q6,M6,O6):null;return!!C6&&C6.sinceBreak>-1.3}function v6(Q6,M6,O6){let C6=J.lipAt?J.lipAt(Q6,M6,O6):null;return $&&!!C6&&C6.sinceBreak<-W7.barrelFat}return{kind:"autopilot",poll(Q6,M6){let O6=[],{run:C6,board:G6,rider:U6}=M6;if(C6.runTime<E)e();E=C6.runTime;let m=G6.attach==="ridden"&&(C6.phase==="throw"||C6.phase==="mount"||C6.phase==="skim"||C6.phase==="wave"||C6.phase==="air");if(C6.phase==="runup"){if(B=0,Q6-F>=W7.strideEvery)F=Q6,R=R==="left"?"right":"left",O6.push({type:"stride",t:Q6,foot:R,strength:1,rhythm:1});if(J.sample(U6.pos.x+rX.side,U6.pos.z+rX.ahead+0.4,Q6,Q),(Q.depth>0.004||Q.wetness>=rX.wetness)&&Q6-C>0.6)C=Q6,O6.push({type:"throwFlick",t:Q6,speed:2.4,angle:0,vx:0,vy:-2.4})}else if(C6.phase==="throw"&&!m){let j6=G6.pos.z-U6.pos.z,d6=(E$.perfectMin+E$.perfectMax)/2;if(!U&&C6.phaseTime>=E$.minTime+0.02&&j6<=d6+0.25&&j6>=E$.perfectMin+0.05)U=!0,B=2,O=0,k=0,V=3,w6(Q6),O6.push({type:"mountPlace",t:Q6,front:{x:Z.front.x,y:Z.front.y},back:{x:Z.back.x,y:Z.back.y}})}else if(m&&G6.airborne){if(!v)d=!1,B=0;if(!d&&G6.airTime>0.12&&(G6.vel.y<1.2||$&&G6.vel.y>3)){if(d=!0,B=2,O=0,k=0,V=1,w6(Q6),O6.push({type:"land",t:Q6,front:{x:Z.front.x,y:Z.front.y},back:{x:Z.back.x,y:Z.back.y}}),Y=0,$){let j6=Math.max(0,G6.pos.y-J.heightAt(G6.pos.x+G6.vel.x*0.5,G6.pos.z+G6.vel.z*0.5,Q6+0.5)),d6=(G6.vel.y+Math.sqrt(G6.vel.y*G6.vel.y+2*g5.gAir*j6))/g5.gAir,$7=Math.min(4,Math.floor((d6-W7.spinMargin)*g5.spinRate/Math.PI));if($7>=1)Y=$7*Math.PI/g5.spinRate,X=G6.vel.x>=0?1:-1}}else if(d&&V<=0){if(Y>0)Y-=0.016666666666666666,O=Y>0?X*P2.maxTwist*(g5.spinTwist+0.3):0;let j6=0.12,d6=U$(J,G6.pos.x+G6.vel.x*j6,G6.pos.z+G6.vel.z*j6,G6.yaw,Q6),$7=V6((1-g5.airAssist)*-Math.atan(d6)/g5.airPitchRange,-1,1);k+=V6(-$7*P2.maxTrim-k,-0.008333333333333333,0.008333333333333333)}}else if(m){if(v){for(let B6 of M6.events)if(B6.type==="land"&&(B6.airTime??0)>=W7.bigAirTime)j+=1;O=0,k=0,V=2,B=2,S=0}if(B===0)B=2,O=0,k=0,V=2;let j6=G6.speed,d6=-J.seabedAt(G6.pos.x,G6.pos.z),$7=J.wavesAt?J.wavesAt(G6.pos.x,Q6):J.waves(Q6);J.sample(G6.pos.x,G6.pos.z,Q6,Q);let{breaking:h6,lip:X7}=Q,s6=X7&&X7.waveId>=0?X7.sinceBreak:-1000,M7=X7?X7.waveId:-1,Y7=P==="out"?n6(M6,$7):null,l=Y7?G6.pos.z+Math.max(G6.vel.z,0)*Y7.tMeet:0,I=$?W7.bridgeFade:0.55,c=Y7!==null&&-J.seabedAt(G6.pos.x,l)<W7.meetDepth&&Y7.tMeet<W7.meetTime&&j6-I*Y7.tMeet>W7.meetSpeed;if(P==="out"){let B6=Y7!==null&&j6-0.55*Y7.tMeet<W7.airMinSpeed&&-J.seabedAt(G6.pos.x,l)>1.1,I6=j>=W7.airsBeforeWrap||B6;if(f=I6&&(Y7===null||Y7.w.height>=W7.wrapMinWave),E6>0)E6-=0.016666666666666666;else if(d6>W7.wrapDepth||G6.pos.z>W7.wrapZ||j>=1&&!c||d6>W7.homeDepth&&!c||j6<W7.wrapSpeed&&G6.pos.z>10&&C6.phase!=="mount"&&(!Y7||Y7.tMeet>0.8)&&!($&&c&&j6>W7.bridgeSpeed)){if(P="home",L=G6.pos.x>0?-1:1,$&&j6>W7.bridgeSpeed&&N<W7.loopsExpert&&X6($7,G6.pos.z))o=!0,A6=0}else if(Y7&&I6&&c&&Y7.w.height>=W7.wrapMinWave&&!b(Y7.w.id,G6.pos.x,Q6+Y7.tMeet)&&!v6(Y7.w.id,G6.pos.x,Q6+Y7.tMeet)){let u6=Y7.w.peakX;L=u6!==void 0?G6.pos.x>=u6?1:-1:G6.pos.x>0?-1:1;let S6=g5.turnRate*0.85,g6=Y7.w.crestZ-_6(G6.pos.x,Y7.w.crestZ,Q6)-G6.pos.z,o6=j6/S6+Y7.w.speed*(Math.PI/2/S6)+W7.wrapLead+($?0.6*V6(7.5-j6,0,3):0);if(g6<=o6&&g6>0.3*o6)P="turn",A=Y7.w.id,T=0,z=0,_=0,r=0,x=0,g=!1,q=-1000,y=!1}}let D6=P==="turn"||P==="surf"?$7.find((B6)=>B6.id===A)??null:null;if((P==="turn"||P==="surf")&&!D6)P="home";if($&&P!=="home"&&(G6.carried??0)>0.25)P="home",L=G6.pos.x>0?-1:1,N6=!0;if(P==="home"&&N6&&(G6.carried??0)===0&&j6>W7.boreAgain&&d6>0.3){if(N6=!1,M(W7.againSpeed))P="out",j=0}if(P!=="home")o=!1;if(o){A6+=0.016666666666666666;let B6=X6($7,G6.pos.z);if(!B6||j6<W7.bridgeSpeed-0.5||d6<0.2||A6>W7.bridgeMax)o=!1;else{let I6=(B6.crestZ-G6.pos.z)/(j6+B6.speed);if(I6<W7.bridgeMeet&&-J.seabedAt(G6.pos.x,G6.pos.z+j6*I6)<W7.meetDepth)o=!1,P="out",E6=1.6,N+=1,j=Math.max(j,W7.airsBeforeWrap)}}if(P==="home"&&K){if(K=!1,d6>0.15&&M(j6))P="out",j=0}let t,W6=0,q6=!1,s=!1,n=-1000,Y6=!1;if(P==="home"&&o)t=L*(Math.PI/2+V6((d6-W7.bridgeDepth)*1.2,-0.5,0.6));else if(P==="home")if(t=Math.PI,Math.abs(Y5(t-G6.yaw))>1.2)W6=L;else t=Y5(Math.PI+0.22*Math.sin(C6.runTime*1.6)*(G6.depth>0.12?1:0));else if(P==="turn"&&D6)if(t=L*(Math.PI-W7.surfTheta),Math.abs(Y5(t-G6.yaw))>0.3)W6=L;else P="surf",K=!0;else if(P==="surf"&&D6){let B6=(G6.pos.y-g5.rideHeight)/Math.max(D6.height,0.3),I6=D6.breakXMin??1,u6=D6.breakXMax??-1,S6=I6<=u6?L>0?u6:I6:D6.peakX??G6.pos.x-L*W7.pocketDist,g6=L*(G6.pos.x-S6),o6=W7.surfFrac+V6((g6-W7.pocketDist)*W7.pocketGain,-0.2,0.1)-W7.surfSlowDrop*V6((W7.surfFast-j6)/(W7.surfFast-W7.surfSlow),0,1),i6=V6(W7.surfTheta+W7.surfGain*(o6-B6),0.15,1.45),b6=M7===A?null:J.lipAt?J.lipAt(A,G6.pos.x,Q6):null,a6=M7===A?s6:b6?b6.sinceBreak:-1000;n=a6;let U7=(C6.barrel??0)>0;if(U7)x+=0.016666666666666666;else if(x>0.3)g=!0;let F7=J.lipAt?J.lipAt(A,G6.pos.x+L*3,Q6):null,w7=F7&&a6>-100?3/Math.max(a6-F7.sinceBreak,0.05):1000;if(q6=$&&!g&&D6.height>=W7.barrelMinWave*0.75&&a6>-W7.barrelWait&&a6<g5.barrelTau1&&(U7||w7<W7.barrelPeelMax),s=$&&!g&&D6.height>=W7.barrelMinWave*0.75&&w7<W7.barrelPeelMax&&d6>0.35,!y&&s&&a6<-W7.barrelCut&&a6>-100&&T>0.4)y=!0;else if(y&&(!s||a6>-W7.barrelCutEnd))y=!1;if(q6){let Z6=q>-100?(a6-q)*60:0,N7=J.lipAt?J.lipAt(A,G6.pos.x+L*8,Q6):null,m6=J.lipAt?J.lipAt(A,G6.pos.x+L*12,Q6):null,T6=!!N7&&!!m6&&4/Math.max(N7.sinceBreak-m6.sinceBreak,0.05)>W7.barrelPeelMax,p6=x>=W7.barrelStay||T6?-1:W7.barrelDepth;if(Y6=U7&&p6<0,r=(U7||B6<0.75)&&j6>W7.barrelKeepSpeed?V6(W7.barrelGainP*(p6-a6)-W7.barrelGainD*Z6,0,1)*V6((j6-W7.barrelKeepSpeed)/1.2,0,1):0,U7||a6>-W7.barrelSet)i6=W7.barrelTheta;else i6=Math.min(i6,W7.barrelWaitTheta)}else r=0;if(q=a6,t=(y?-L:L)*(Math.PI-i6),T+=0.016666666666666666,z=D6.crestZ<G6.pos.z-0.3||(q6?D6.crestZ-G6.pos.z>7:B6<0.08)?z+0.016666666666666666:0,z>0.6)P="home";_=B6>0.82&&j6<D6.speed+1.2?_+0.016666666666666666:0}else if(Y7&&Y7.tMeet<W7.faceTime)if(f)t=L*0.35;else{let B6=Y7.w.breakXMin??1,I6=Y7.w.breakXMax??-1,u6=Y7.w.peakX;t=(B6<=I6&&G6.pos.x>B6-1&&G6.pos.x<I6+1?G6.pos.x-B6<I6-G6.pos.x?-1:1:u6!==void 0?G6.pos.x>=u6?1:-1:(Y7.w.id+M6.run.seed)%2===0?1:-1)*W7.faceAngle}else if(Y7&&Y7.w.peakX!==void 0&&Y7.w.height>=W7.wrapMinWave&&Y7.tMeet<6){let B6=(J.wavesAt?J.wavesAt(G6.pos.x,Q6+Y7.tMeet):$7).find((a6)=>a6.id===Y7.w.id)??Y7.w,I6=Y7.w.peakX,u6=G6.pos.x>=I6?1:-1,S6=B6.breakXMin??1,g6=B6.breakXMax??-1,i6=(S6<=g6?u6>0?g6:S6:I6)+u6*(f?$&&Y7.w.height>=W7.barrelMinWave*0.75?W7.pocketBarrel:W7.pocketWrap:W7.pocketAir),b6=$&&N>0?W7.lineMaxBarrel:W7.lineMax;t=V6(Math.atan2(i6-G6.pos.x,Math.max(l-G6.pos.z,4)),-b6,b6)}else t=W7.cruiseWeave*Math.sin(C6.runTime*1.25+M6.run.seed)-($?V6(G6.pos.x/40,-1,1)*W7.lineMax:0);let i=W6!==0?-W6:V6(-W7.steerGain*Y5(t-G6.yaw),-1,1);if((G6.wobble??0)>0.3)i*=0.5;let H6=DD(J,G6.pos.x,G6.pos.z,G6.vel.x,G6.vel.z,Q6),L6=H6/Math.max(j6,2.5),z6=B===2;if(B===2&&L6>0.05&&Q6-u>0.12)z6=!1;else if(B===1&&L6<0.02&&Q6-$6>0.1)z6=!0;if(B===2&&Math.abs(L6)<0.02&&Q6-u>g5.pumpRhythm+0.2&&j6>2.5&&j6<9&&V<=0&&W6===0)z6=!1;if((G6.wobble??0)>0.2&&B===2&&Q6-u>0.15)z6=!1;if(B===1&&(G6.wobble??0)>0.2&&Q6-$6>0.08)z6=!0;if(C6.phase==="mount"||V>0)z6=B===2;if(W6!==0&&Math.abs(O-i*P2.maxTwist)>0.05)z6=!0;if((P==="surf"||P==="turn")&&Math.abs(O-i*P2.maxTwist)>0.08)z6=!0;if(q6)z6=!0;let P6=!1;if(P==="out"&&j6>4.5&&V<=0&&!(f&&Y7!==null&&Y7.tMeet<2)){if(H6>S)S=H6;let B6=W7.popLook,I6=G6.pos.x+G6.vel.x*B6,u6=G6.pos.z+G6.vel.z*B6,S6=DD(J,I6,u6,G6.vel.x,G6.vel.z,Q6+B6);if((G6.pos.y-g5.rideHeight>0.3*(Y7?Y7.w.height:1)||G6.pos.y>0.45)&&S>W7.popMinRise&&H6>0.05&&S6<W7.popFall*S)P6=!0;let o6=W7.ollieLook;if(J.sample(G6.pos.x+G6.vel.x*o6,G6.pos.z+G6.vel.z*o6,Q6+o6,Q),Q.breaking>0.55&&Q.height-G6.pos.y<W7.ollieMax&&-Q.velocity.z*Math.cos(G6.yaw)>1.2&&h6<0.5)P6=!0;if(H6<=0){if(h+=0.016666666666666666,h>0.25)S=0}else h=0}else S=0;if(P==="surf"&&D6&&T>W7.surfMin&&V<=0){let B6=s&&n<-2?1.8:0.5;if(q6?d6<0.16||_>B6||!(C6.barrel??0)&&Math.abs(G6.pos.x)>W7.surfMaxX+10&&L*G6.pos.x>0:h6>0.3||D6.breaking>0.9&&T>1.6||T>W7.surfMax||d6<0.4||Math.abs(G6.pos.x)>W7.surfMaxX||_>B6)if(P6=!0,K=!1,M(j6))P="out",j=0;else P="home"}if(P6)O6.push({type:"pop",t:Q6,strength:1}),B=0,S=0;else if(z6&&B===1)B=2,u=Q6,O6.push({type:"pumpPress",t:Q6});else if(!z6&&B===2)B=1,$6=Q6,O6.push({type:"pumpRelease",t:Q6});if(B===2&&V<=0){let B6=i*P2.maxTwist;O+=V6(B6-O,-0.058333333333333334,0.058333333333333334);let I6=P==="surf"?Y6&&r<=0?-P2.maxTrim:r*P2.maxTrim:0;k+=V6(I6-k,-(r>0||Y6||k>0.001?1.2:0.3)/60,(r>0||k<-0.001?1.2:0.3)/60)}}else B=0;if(V>0)V--;if(v=m&&G6.airborne,B===0)Z.count=0,Z.front=Z.back=null;else w6(Q6);return{pair:Z,events:O6}},dispose(){}}};var $H=1.7777777777777777,C$={x:0.85,y:0.6},B$={x:0.15,y:0.72},b9=0.1,h9=0.035;function x9(D,$={}){let{water:Y}=D,X=($.seed??D.seed)*7919+13,N=0,K=q3(X),M=z0(),J=Y.sample(0,0,0),Z=1/0,Q=0,H=-1,G=0,W=0,E="left",F=0,R=-1,C=!1,U=-1,B=!1,V=0,O=0,k=0,P=0,L=0,A="out",T=1,z=-1,_=0,j=0,f=0.8,S=0,h=0,v=0,u=(q,x)=>q+(x-q)*K(),$6=(q,x,g)=>({id:q,x:x.x,y:x.y,vx:0,vy:0,startX:x.x,startY:x.y,startT:g,force:0.5});function d(){K=q3(X+101*N++),Q=u(0.25,0.8),H=-1,G=0,W=0,F=u(-0.4,0.4),R=-1,C=!1,U=-1,B=!1,V=O=L=0,k=0,P=0,A="out",T=K()<0.5?1:-1,z=-1,_=j=S=0,f=u(0.6,1),h=u(4,8),v=0}function r(q,x,g){let y={x:C$.x+h9*g,y:C$.y+b9*g},o={x:B$.x+h9*g,y:B$.y-b9*g};if(M.count=x,M.front=x===2?$6(1,y,q):null,M.back=x>=1?$6(2,o,q):null,x===2){M.center.x=(y.x+o.x)/2,M.center.y=(y.y+o.y)/2;let A6=(y.x-o.x)*$H,E6=o.y-y.y;M.spread=Math.hypot(A6,E6),M.angle=Math.atan2(A6,E6)}else if(x===1)M.center.x=o.x,M.center.y=o.y}return{kind:"autopilot",poll(q,x){let g=[],{run:y,board:o,rider:A6}=x;if(y.runTime<Z)d();Z=y.runTime;let E6=y.runTime,X6=0.016666666666666666;if(y.phase==="runup"){if(E6>=Q){let N6=H<0?0:E6-H,e=0.6;if(N6>=0.11&&N6<=0.65){if(G>0)e=V6(1-Math.abs(N6-G)/Math.max(N6,G),0,1);G=N6}else if(H>=0)e=0.3,G=0;E=E==="left"?"right":"left",g.push({type:"stride",t:q,foot:E,strength:u(0.3,1),rhythm:e*0.9}),H=E6,W=E6+0.08,Q=E6+(K()<0.12?u(0.5,0.9):1/u(2,6))}if(!C&&o.attach==="held"){let N6=Math.max(A6.vel.z,1),e=99;for(let w6=0;w6<=12;w6+=0.25)if(Y.sample(A6.pos.x-0.35,A6.pos.z+1.6+w6,q,J),J.depth>0.004||J.wetness>=0.75){e=w6;break}if(e<=0&&R<0)R=E6;if(F<0?e/N6<=-F:R>=0&&E6-R>=F){C=!0;let w6=u(0.7,2.6),_6=(K()+K()-1)*0.45;g.push({type:"throwFlick",t:q,speed:w6,angle:_6,vx:Math.sin(_6)*w6,vy:-Math.cos(_6)*w6})}}r(q,E6<W?1:0,0)}else if(y.phase==="throw"&&!A6.onBoard){let N6=o.pos.z-A6.pos.z;if(U<0&&y.phaseTime>=0.14&&N6<=1.25)U=E6+u(0.15,0.3);if(!B&&U>=0&&E6>=U){B=!0,r(q,2,0);let e=()=>(K()-0.5)*0.06;g.push({type:"mountPlace",t:q,front:{x:C$.x+e(),y:C$.y+e()},back:{x:B$.x+e(),y:B$.y+e()}})}else r(q,B?2:0,0)}else if(A6.onBoard&&(y.phase==="throw"||y.phase==="mount"||y.phase==="skim"||y.phase==="wave"||y.phase==="air")){S+=X6;let N6=Y.wavesAt?Y.wavesAt(o.pos.x,q):Y.waves(q),e=null;for(let b of N6)if(b.height>=0.6&&Math.abs(b.crestZ-o.pos.z)<7&&(!e||Math.abs(b.crestZ-o.pos.z)<Math.abs(e.crestZ-o.pos.z)))e=b;let p=o.pos.y>0.3;if(A==="out"){if(e&&(p||e.crestZ-o.pos.z<6)&&e.crestZ>o.pos.z-1&&z<0)z=E6+u(0.1,0.4);if(z>=0&&E6>=z)A="turn",S=0,z=-1;else if(o.depth>1.6||o.speed<4&&o.pos.z>12||o.pos.z>55)A="home",S=0}else if(A==="turn"){if(Math.abs(Y5(T*(Math.PI-f)-o.yaw))<0.35||S>2.5)A="surf",S=0,_=j=0}else if(A==="surf"){if(_+=X6,j=y.phase==="wave"?0:j+X6,j>1||_>7||o.depth<0.25)A="home",S=0}else if(A==="home"){if(S>1.5&&o.depth<0.5&&o.depth>0.03&&o.speed>4.6&&Math.cos(o.yaw)<-0.5)A="out",S=0,T=-T,z=-1}let w6=A==="out"?0.25*Math.sin(E6*0.9+T):A==="home"?T*Math.PI:T*(Math.PI-f),_6=Y5(w6-o.yaw);if(A!=="out"&&Math.abs(_6)>2.4)_6=T*Math.abs(_6);if(E6>=P)k=u(-0.4,0.6),P=E6+u(0.6,1.4);L+=((K()-0.5)*0.7-L)*0.2;let n6=V6(-1.6*_6*(1+k),-1.3,1.3)+L;if(O+=(n6-O)*Math.min(1,X6/0.16),V+=V6(O-V,-5*X6,5*X6),E6>=h)v=E6+u(0.1,0.26),h=E6+u(3,6);r(q,E6<v&&!o.airborne?0:2,o.airborne?V*0.3:V)}else if(r(q,0,0),(y.phase==="summary"||y.phase==="wipeout")&&y.phaseTime>1.2&&y.phaseTime<1.2+X6*1.5)g.push({type:"tap",t:q,x:0.5,y:0.5});return{pair:M,events:g}},dispose(){}}}var J0=L3.run,S3=L3.throw,X5=L3.mount,tX=J0.startZ;function g9(D,$,Y=0){let X=Math.max(0,-Y),N=Math.max(0,Y);if(N>S3.lateOk)return"late";if(X>S3.earlyGood||N>S3.lateGood)return"ok";if(X>S3.earlyPerfect||N>S3.latePerfect)return"good";return D>=S3.softSpeed&&Math.abs($)<=S3.perfectAngle?"perfect":"good"}function YH(D,$,Y){if(D>X5.goodMax)return null;let X;if($>X5.lateSketchy)X="sketchy";else if(D>=X5.perfectMin&&D<=X5.perfectMax)X="perfect";else X="good";if(Y<X5.spreadMin||Y>X5.spreadMax)X=X==="perfect"?"good":X;return X}var u9=(D)=>{let{water:$}=D,Y=$.sample(0,0,0),X=0,N=!1,K=10,M=0,J=0,Z="ok",Q=!1,H=0.3,G=null,W=null,E=0,F=-1,R=0,C=0,U=!1,B=0;function V(){B=0,X=0,N=!1,K=10,M=0,J=0,Z="ok",Q=!1,H=0.3,G=null,W=null,E=0,F=-1,U=!1}function O(L,A,T){for(let z=0;z<=12;z+=0.5)if($.sample(L,A+z,T,Y),Y.depth>0.004||Y.wetness>=S3.wetness)return z;return 1/0}function k(L,A,T,z){let{board:_,rider:j}=L;W=T,B=A,L.run.throwIn=void 0,_.attach="free",_.airborne=!1,_.pos.x=j.pos.x+S3.side,_.pos.z=j.pos.z+S3.ahead,_.pos.y=$.heightAt(_.pos.x,_.pos.z,L.t)+L3.board.rideHeight;let f=T==="perfect"?A+S3.perfectBoost:T==="good"?A+S3.flatBoost:T==="ok"?A+S3.okBoost:A*S3.lateFactor,S=T==="perfect"?0:V6(-z*0.3,-0.22,0.22);_.yaw=S,_.speed=f,_.vel.x=Math.sin(S)*f,_.vel.y=0,_.vel.z=Math.cos(S)*f,_.edge=0,_.trim=0;let h=T==="perfect"?"perfect":T==="good"?"good":T==="ok"?"sketchy":"bad";L.events.push({type:"judgement",t:L.t,what:"throw",grade:h}),L.events.push({type:"splash",t:L.t,pos:{..._.pos},vel:{x:0,y:1.2,z:f*0.3},intensity:0.45,kind:"board"})}function P(L,A){if(L.rider.pose!==A)L.rider.pose=A,L.rider.poseTime=0}return{reset:V,step(L,A,T){let{rider:z,board:_,run:j}=L;if(j.throwIn!==void 0&&(j.phase!=="runup"||_.attach!=="held"))j.throwIn=void 0;z.poseTime+=T;let f=L.t;if(!z.onBoard&&(j.phase==="runup"||j.phase==="throw")){let S=z.vel.z,h=(v)=>{_.attach="ridden";let u=v==="perfect"?X5.keepPerfect:v==="good"?X5.keepGood:X5.keepSketchy,$6=Math.max(_.speed,0.5*(_.speed+Math.max(S,B)))*u+(v==="perfect"?X5.perfectBonus:0),d=_.speed>0.001?$6/_.speed:0;if(_.vel.x*=d,_.vel.z*=d,_.speed=$6,_.yaw*=0.3,_.vel.x=Math.sin(_.yaw)*$6,_.vel.z=Math.cos(_.yaw)*$6,z.onBoard=!0,F=0,R=z.pos.x-_.pos.x,C=z.pos.z-_.pos.z,P(L,v==="sketchy"?"stumble":"jumpOn"),v==="sketchy")_.wobble=Math.max(_.wobble??0,0.3);L.events.push({type:"judgement",t:f,what:"mount",grade:v}),L.events.push({type:"splash",t:f,pos:{..._.pos},vel:{x:0,y:2,z:$6*0.45},intensity:v==="perfect"?0.75:0.55,kind:"board"})};if(j.phase==="runup"){if(K+=T,A.pair.count>0)N=!0;for(let v of A.events)if(v.type==="stride")N=!0,X=T7(X,V6(v.rhythm,0,1),0.45),K=0;else if(v.type==="throwFlick"&&_.attach==="held"){N=!0;let u=O(z.pos.x+S3.side,z.pos.z+S3.ahead,f);if(u<=0)k(L,S,g9(v.speed,v.angle,J),v.angle),P(L,"throw");else if(u<=S3.bufferDist)G=v,Z=g9(v.speed,v.angle,-u/Math.max(S,3))}}else{for(let v of A.events)if(v.type==="mountPlace")Q=!0,H=Math.hypot((v.front.x-v.back.x)*L3.input.defaultAspect,v.front.y-v.back.y);if(A.pair.count>=2&&!Q)Q=!0,H=A.pair.spread;if(Q&&_.attach==="free"&&j.phaseTime>=X5.minTime){let v=YH(_.pos.z-z.pos.z,E,H);if(v)h(v)}}if(!z.onBoard)if(j.phase==="runup"){M+=((K<J0.rhythmHold?X:0)-M)*Math.min(1,4*T);let v=N?J0.capMax*(J0.autoFrac+(1-J0.autoFrac)*M):J0.jog;if(S=S<v?Math.min(v,S+J0.accel*T):Math.max(v,S-J0.decay*T),_.attach==="held"){let u=O(z.pos.x+S3.side,z.pos.z+S3.ahead,f);if(J=u<=0?J+T:0,j.throwIn=u<=0?-J:Number.isFinite(u)?u/Math.max(S,3):void 0,G){if(u<=0)k(L,S,Z,G.angle),G=null,P(L,"throw");else if(u>S3.bufferDist+2)G=null}if(_.attach==="held")if(J>S3.lateOk||z.pos.z>J0.autoThrowZ)k(L,S,"late",0),P(L,"throw");else P(L,"run")}}else{if(z.pose==="throw"&&z.poseTime>0.22)P(L,"run");let v=_.pos.z-z.pos.z;if(B<=0)B=S;if(S=Math.min(S+6*T,Math.max(S,B+S3.chase)),v<X5.perfectMin){if(S=Math.min(S,Math.max(_.speed+(v-0.1)*4,0)),E+=T,E>X5.lateGrace||_.speed<1.2)h("sketchy")}else if(j.phaseTime>X5.timeout)if(v<=X5.reachMax)h("sketchy");else e4(L,"missed the board")}if(!z.onBoard&&L.run.phase!=="wipeout"&&!L.events.some((v)=>v.type==="wipeout")){z.vel.x=0,z.vel.y=0,z.vel.z=S;let v=z.stride;if(z.stride=(z.stride+S*T/J0.strideLength)%1,Math.floor(v*2)!==Math.floor(z.stride*2)){let u=z.stride<0.5?"left":"right";if(L.events.push({type:"footstep",t:f,foot:u,pos:{...z.pos}}),$.sample(z.pos.x,z.pos.z,f,Y),Y.depth>0.01)L.events.push({type:"splash",t:f,pos:{...z.pos},vel:{x:0,y:1.5,z:S*0.3},intensity:V6(0.2+Y.depth*2,0,0.6),kind:"board"})}z.pos.z+=S*T,z.pos.y=$.seabedAt(z.pos.x,z.pos.z),o4(0,z.quat),z.crouch=z.pose==="throw"?0.45:0.1,z.lean=0}}if(z.onBoard){let S=0,h=0,v=0;if(F>=0){F+=T;let q=V6(F/X5.jumpTime,0,1),x=1-l6(0,1,q);if(S=R*x,v=C*x,h=X5.jumpHeight*Math.sin(Math.PI*q),q>=1)F=-1}z.pos.x=_.pos.x+S,z.pos.y=_.pos.y+h,z.pos.z=_.pos.z+v,z.vel.x=_.vel.x,z.vel.y=_.vel.y,z.vel.z=_.vel.z,o4(_.yaw,z.quat),z.lean=_.edge;let u=_.wobble??0,$6=j.wrapped===!0&&_.depth<0.12&&_.vel.z<0;if(j.phase==="summary"||$6)P(L,"glide");else if(_.airborne)P(L,"air");else if(z.pose==="air")P(L,u>0.5?"stumble":"land");else if((z.pose==="jumpOn"||z.pose==="land")&&z.poseTime<0.4);else if(u>0.3)P(L,"stumble");else if(z.pose==="stumble"&&z.poseTime<0.3);else if(Math.abs(_.edge)>0.35)P(L,"carve");else P(L,_.pumping?"pump":"ride");let d=L.input.count===1&&L.input.front===null,r=z.pose==="pump"?0.78:z.pose==="air"?0.6:z.pose==="jumpOn"||z.pose==="land"?0.85:z.pose==="stumble"?0.55:z.pose==="glide"?0.15:z.pose==="carve"?0.5:d?0.15:0.35;z.crouch+=(r-z.crouch)*V6(T*10,0,1)}else if(j.phase==="wipeout"||j.phase==="summary"||j.ending){if(j.phase==="wipeout")P(L,"wipeout");if(!U)U=!0,F=-1;let S=Math.max($.heightAt(z.pos.x,z.pos.z,f),$.seabedAt(z.pos.x,z.pos.z));if(z.vel.y-=9.8*T,z.pos.x+=z.vel.x*T,z.pos.y+=z.vel.y*T,z.pos.z+=z.vel.z*T,z.pos.y<=S){z.pos.y=S,z.vel.y=0;let h=Math.max(0,1-3.5*T);z.vel.x*=h,z.vel.z*=h}z.crouch+=(0.7-z.crouch)*V6(T*8,0,1),z.lean*=Math.max(0,1-4*T)}}}};var I7=L3.score;function l9(){try{return typeof localStorage<"u"?localStorage:null}catch{return null}}function m9(){let D={score:0,distance:0,airTime:0,airHeight:0};try{let $=l9()?.getItem(I7.storageKey);if(!$)return D;let Y=JSON.parse($);for(let X of Object.keys(D)){let N=Y[X];if(typeof N==="number"&&Number.isFinite(N)&&N>0)D[X]=N}}catch{}return D}function XH(D){try{l9()?.setItem(I7.storageKey,JSON.stringify(D))}catch{}}function Q0(D,$){D.flow+=$;while(D.flow>=1&&D.multiplier<I7.maxMultiplier)D.flow-=1,D.multiplier+=1;if(D.multiplier>=I7.maxMultiplier&&D.flow>1)D.flow=1;if(D.flow<0)D.flow=0}function F$(D){D.multiplier=1,D.flow=0,D.combo=0}function p9(D,$,Y,X){let N=D==="perfect"?I7.landPerfect:D==="good"?I7.landGood:D==="sketchy"?I7.landSketchy:0;if(D==="bad")return 0;if(D==="sketchy")return N;return Math.round((N*(1+$)+I7.landPerMetre*Y)*(1+I7.comboStep*Math.max(0,X-1)))}function d9(D){let $=D.water,Y=0,X=0,N=0,K=-1,M=0,J=0,Z=[],Q=0,H=m9(),G=0,W=!0,E=0,F=0,R=1,C=0,U=0,B=0,V=0,O=0,k=0,P=0;return{stats:()=>({bestAirHeight:E,bestAirTime:F,maxMultiplier:R,barrels:C,bestBarrel:U,previousBest:H.score}),commit(L){let A={score:Math.max(H.score,L.score.total),distance:Math.max(H.distance,L.run.distance),airTime:Math.max(H.airTime,F),airHeight:Math.max(H.airHeight,E)};XH(A)},reset(L){if(H=m9(),H.score>L.score.best)L.score.best=H.score;G=L.board.pos.y,W=!0,E=0,F=0,R=L.score.multiplier,C=0,U=0,B=0,V=0,O=0,k=0,P=0,Y=X=N=0,K=-1,M=J=0,Z.length=0,Q=0},step(L,A,T){let{score:z,board:_,run:j}=L,f=L.t,S=(x)=>{if(Z.includes(x))return;if(Z.push(x),Z.length>1)J+=1,Q0(z,I7.flowLink),h("link",I7.link*J*z.multiplier,`LINK ×${J+1}`,"perfect")},h=(x,g,y,o)=>{let A6=Math.round(g);if(x==="distance")z.distancePoints+=A6;else z.trickPoints+=A6;L.events.push({type:"score",t:f,kind:x,points:A6,label:y,grade:o})},v=_.attach==="ridden";if(v){z.distancePoints+=_.speed*T*I7.perMetre*z.multiplier;let x=I7.flowRate*l6(I7.flowSpeedMin,I7.flowSpeedFull,_.speed);if(x>0)Q0(z,x*T);else if(_.speed<I7.flowDrainSpeed&&!_.airborne)Q0(z,-I7.flowDrain*T)}let u=!1,$6=L.events.length;for(let x=0;x<$6;x++){let g=L.events[x];if(g.type==="judgement"){if(g.what==="throw")if(g.grade==="perfect")h("perfectThrow",I7.perfectThrow,"PERFECT THROW!",g.grade),Q0(z,I7.flowBonus);else if(g.grade==="good")h("goodThrow",I7.goodThrow,"GOOD THROW",g.grade);else if(g.grade==="sketchy")h("stumble",0,"OK THROW",g.grade);else h("stumble",0,"LATE THROW",g.grade);else if(g.what==="mount")if(g.grade==="perfect")h("cleanMount",I7.cleanMount,"CLEAN MOUNT!",g.grade),Q0(z,I7.flowBonus);else if(g.grade==="good")h("sloppyMount",I7.goodMount,"GOOD MOUNT",g.grade);else h("stumble",0,"LATE MOUNT",g.grade),F$(z)}else if(g.type==="launch"){if(G=g.pos.y,W=!1,v&&$.wavesAt)for(let y of $.wavesAt(g.pos.x,f)){let o=y.crestZ-g.pos.z;if(y.height>=I7.linkMinWave&&o>-2&&o<7&&g.pos.y>0.3&&_.speed>I7.linkSpeed&&g.vel.y>I7.linkLaunchVy){S(y.id);break}}}else if(g.type==="land"){u=!0,W=!0;let y=g.airTime??0;if(y>F)F=y;if((g.height??0)>E)E=g.height??0;if(y<L3.landing.hopTime&&g.grade!=="sketchy"&&g.grade!=="bad")continue;if(g.grade==="perfect"||g.grade==="good"){z.combo+=1,Q0(z,g.grade==="perfect"?I7.flowPerfectLanding:I7.flowGoodLanding),h("cleanLanding",p9(g.grade,y,g.distance??0,z.combo),g.grade==="perfect"?"CLEAN LANDING!":"LANDED",g.grade);let o=g.spin??0;if(o>0)h("spin",I7.spin*Math.pow(o,I7.spinPow)*(1+I7.comboStep*(z.combo-1))*z.multiplier,`${o*180}!`,g.grade),Q0(z,I7.flowSpin*o)}else if(g.grade==="sketchy")F$(z),h("sketchyLanding",p9(g.grade,y,0,1),"SKETCHY!",g.grade)}else if(g.type==="wipeout")F$(z)}if(v&&_.airborne&&!W&&_.vel.y<=0){W=!0;let x=_.pos.y-G;if(x>E)E=x;if(x>=I7.airMinHeight)h("air",I7.airPerMetreHigh*x,x>=1.6?"BIG AIR!":"AIR!")}let d=_.wobble??0;if(v&&!u&&d>P+0.3&&j.phase!=="throw"&&j.phase!=="mount")F$(z),h("stumble",0,"WOBBLE!","sketchy");if(P=d,v&&!_.airborne){if(_.pos.z>B)B=_.pos.z;if(!j.wrapped&&B>=I7.wrapMinOut&&_.vel.z<-1.5&&!((_.carried??0)>0)){if(j.phase==="wave")V+=T;if(V>=I7.wrapWaveTime&&_.pos.z<=B-I7.wrapBack)j.wrapped=!0,Q0(z,I7.flowWrap),h("wrap",I7.wrap,"WRAP!","perfect")}if(j.phase==="wave"&&_.pos.y>I7.soulLift&&Math.abs(_.vel.y)<I7.soulVy&&_.speed>I7.soulSpeed){if(O+=T,O>=I7.soulTime&&f>=k)k=f+I7.soulCooldown,O=0,h("soulCarve",I7.soulCarve,"SOUL CARVE!","perfect")}else O=Math.max(0,O-2*T)}let r=j.barrel??0;if(r>0){if(r>=I7.barrelTick&&r>U)U=r;if(r>=I7.barrelTick*(Q+1)){if(Q+=1,Q===1)C+=1;if(Q<=I7.barrelTicks)Q0(z,I7.flowBarrel);if(Q<=I7.barrelTicks)h("barrel",I7.barrel*Math.min(Q,I7.barrelRamp)*z.multiplier,Q>=3?"DEEP BARREL!":"BARREL!","perfect")}}else{if(Q>0&&v&&_.speed>4&&(_.wobble??0)<0.3)h("barrel",(I7.barrelExit+I7.barrelExitTick*Math.min(Q,I7.barrelTicks))*z.multiplier,"CLEAN EXIT!","perfect");Q=0}let q=!1;if(v&&!_.airborne&&j.phase==="wave"&&_.pos.y>0.3&&$.wavesAt)for(let x of $.wavesAt(_.pos.x,f)){if(x.height<I7.linkMinWave)continue;let g=x.crestZ-_.pos.z;if(g<-0.5||g>7)continue;if(x.id===K)M+=_.speed>I7.linkSpeed?T:0;else K=x.id,M=0;if(M>=I7.linkTime)S(x.id);let y=x.breakXMin??1,o=x.breakXMax??-1;if(y<=o&&y>-9000){let A6=_.pos.x>y&&_.pos.x<o,E6=Math.min(Math.abs(_.pos.x-y),Math.abs(_.pos.x-o));if(!A6&&E6<I7.pocketLead&&_.speed>I7.soulSpeed)q=!0}break}if(!q&&v&&!_.airborne&&j.phase==="wave"&&!(j.barrel??0)&&_.speed>I7.soulSpeed&&$.wavesAt&&$.lipAt)for(let x of $.wavesAt(_.pos.x,f)){let g=x.crestZ-_.pos.z;if(x.height<I7.linkMinWave||g<-0.5||g>7)continue;let y=$.lipAt(x.id,_.pos.x,f);if(y&&y.sinceBreak>-I7.pocketTau&&y.sinceBreak<0.2)q=!0;break}if(q){if(X=0,Y+=T,Y>=I7.pocketTick)Y-=I7.pocketTick,N+=1,Q0(z,I7.flowPocket),h("pocket",I7.pocket*N*z.multiplier,N>=4?"DEEP POCKET!":"POCKET!",N>=4?"perfect":"good")}else if(v&&!_.airborne){if(X+=T,X>I7.pocketGrace)Y=N=0}if(z.multiplier>R)R=z.multiplier;if(z.total=Math.round(z.distancePoints+z.trickPoints),z.total>z.best)z.best=z.total}}}var W3=L3.state,eX=L3.board.rideHeight;function c9(D,$){return{t:0,tick:0,timeScale:1,run:{phase:"menu",phaseTime:0,runTime:0,seed:D,spot:$,distance:0,topSpeed:0,airs:0,summary:null,wrapped:!1},board:{pos:a3(),vel:a3(),quat:i4(),speed:0,yaw:0,edge:0,trim:0,pumping:!1,airborne:!1,airTime:0,depth:0,attach:"held",wobble:0},rider:{pos:a3(),vel:a3(),quat:i4(),pose:"idle",poseTime:0,crouch:0,lean:0,stride:0,onBoard:!1,stance:"regular"},score:{total:0,distancePoints:0,trickPoints:0,multiplier:1,flow:0,combo:0,best:0},input:z0(),events:[]}}var n9=(D)=>{let{water:$}=D,Y=c9(D.seed,D.spot),X=u9(D),N=w9(D),K=d9(D),M=[X,N,K],J=$.sample(0,0,0),Z={pair:z0(),events:[]},Q=0,H=0,G=0,W=0,E=0,F=0,R=!1,C=null,U="",B=0,V=!1,O=!1,k=null,P=0,L=new Map,A=[],T=null;function z(q){let x=Y.run.phase;if(x===q)return;Y.run.phase=q,Y.run.phaseTime=0,Y.events.push({type:"phase",t:Y.t,from:x,to:q})}function _(){let q=K.stats();return{distance:Y.run.distance,topSpeed:Y.run.topSpeed,airs:Y.run.airs,bestAirTime:Math.max(Q,T?0:q.bestAirTime),trickPoints:Y.score.trickPoints,bonuses:A.slice(),total:Y.score.total,newBest:Y.score.total>B&&Y.score.total>0,bestAirHeight:T?T.bestAirHeight:q.bestAirHeight,maxMultiplier:T?T.maxMultiplier:q.maxMultiplier,previousBest:B,endReason:U,barrels:T?0:q.barrels,bestBarrel:T?0:q.bestBarrel}}function j(){let q=Y.score.best,x=Y.t,g=Y.tick;Object.assign(Y,c9(Y.run.seed,Y.run.spot)),Y.t=x,Y.tick=g,Y.score.best=q,Y.run.phase="runup",Y.rider.pos=a3(0,$.seabedAt(0,tX),tX),Y.rider.vel.z=L3.run.jog,Y.rider.pose="run",Q=0,H=0,G=0,W=E=F=0,R=!1,U="",V=!1,T=null,A.length=0;for(let y of M)y.reset(Y);B=Math.max(Y.score.best,K.stats().previousBest),N.step(Y,Z,0)}function f(){let q=Y.board;if(q.depth<W3.waveDepth)return!1;if(q.pos.y-eX>W3.waveLift)return!0;return $.sample(q.pos.x,q.pos.z,Y.t,J),Math.hypot(J.normal.x,J.normal.z)/Math.max(J.normal.y,0.2)>W3.waveSlope}function S(){let q=Y.rider.pos.x,x=$.wavesAt?$.wavesAt(q,Y.t):$.waves(Y.t);for(let g of x){let y=L.get(g.id)??!1,o=g.breaking>0.5;if(o&&!y&&g.height>0.2&&g.crestZ>4)Y.events.push({type:"waveBreak",t:Y.t,pos:{x:q,y:$.heightAt(q,g.crestZ,Y.t),z:g.crestZ},size:g.height});L.set(g.id,o)}if(L.size>64)L.clear()}function h(q,x=!0){let{run:g,rider:y,board:o}=Y;if(U=q,g.ending={reason:q,time:0},y.onBoard){let E6=Math.sin(o.yaw),X6=Math.cos(o.yaw),N6=y.stance==="goofy"?-1:1;if(q==="sank")y.vel.x=o.vel.x*0.5+X6*N6*1,y.vel.y=1.6,y.vel.z=o.vel.z*0.5-E6*N6*1;else{let e=q==="stalled"?3.4:2.2;y.vel.x=E6*e-X6*N6*0.6,y.vel.y=0,y.vel.z=X6*e+E6*N6*0.6}}if(y.onBoard=!1,y.pose=q==="sank"||q==="stalled"||q==="washed in"?"stumble":"glide",y.poseTime=0,o.attach==="ridden")o.attach="free";if(o.airborne=!1,o.airTime=0,o.pumping=!1,o.wobble=0,q==="sank"||q==="stalled"){let E6=q==="stalled"?0.35:0.5;o.vel.x*=E6,o.vel.z*=E6,o.speed*=E6}if(!x)return;let A6=Y.t;if(q==="sank")Y.events.push({type:"score",t:A6,kind:"wipeout",points:0,label:"SUNK!",grade:"bad"}),Y.events.push({type:"splash",t:A6,pos:{...o.pos},vel:{x:o.vel.x*0.3,y:2.2,z:o.vel.z*0.3},intensity:0.7,kind:"board"});else if(q==="stalled")Y.events.push({type:"score",t:A6,kind:"stumble",points:0,label:o.depth>0.05?"BOGGED!":"STALLED!",grade:"sketchy"}),Y.events.push({type:"splash",t:A6,pos:{...o.pos},vel:{x:o.vel.x,y:1.4,z:o.vel.z},intensity:0.8,kind:"board"});else if(q==="glide-out")Y.events.push({type:"score",t:A6,kind:"wrap",points:0,label:"NICE RIDE!",grade:"good"});else if(q==="stepped off")Y.events.push({type:"score",t:A6,kind:"wrap",points:0,label:"STEPPED OFF",grade:"good"});else if(q==="washed in")Y.events.push({type:"score",t:A6,kind:"stumble",points:0,label:"WASHED IN!",grade:"sketchy"}),Y.events.push({type:"splash",t:A6,pos:{...o.pos},vel:{x:o.vel.x*0.3,y:2.2,z:o.vel.z*0.3},intensity:0.8,kind:"board"})}function v(q){let x=Y.run.ending;if(!x)return;let g=x.time;x.time+=q;let{rider:y,t:o}=Y,A6=(E6)=>g<E6&&x.time>=E6;if(x.reason==="sank"){if(A6(W3.endingSplashAt)){let E6={x:y.pos.x,y:$.heightAt(y.pos.x,y.pos.z,o),z:y.pos.z};Y.events.push({type:"splash",t:o,pos:E6,vel:{x:y.vel.x*0.4,y:3,z:y.vel.z*0.4},intensity:0.85,kind:"wipeout"})}}else{let E6=A6(W3.endingStepAt);if(E6||A6(W3.endingStep2At)){if(Y.events.push({type:"footstep",t:o,foot:E6?"right":"left",pos:{...y.pos}}),$.sample(y.pos.x,y.pos.z,o,J),J.depth>0.01)Y.events.push({type:"splash",t:o,pos:{...y.pos},vel:{x:y.vel.x*0.3,y:1.5,z:y.vel.z*0.3},intensity:V6(0.2+J.depth*2,0,0.6),kind:"board"})}}}function u(q){if(!Y.run.ending&&Y.rider.onBoard)h(q,!1);U=q,z("summary")}function $6(q){let{run:x,board:g}=Y;for(let y of Y.events)if(y.type==="judgement"&&y.what==="throw"&&x.phase==="runup")z("throw");else if(y.type==="judgement"&&y.what==="mount"&&x.phase==="throw")z("mount");else if(y.type==="launch"&&x.phase!=="wipeout"&&x.phase!=="summary"){if(P=y.vel.y,2*y.vel.y/L3.board.gAir>=W3.airPhaseTime)z("air")}else if(y.type==="land"){let o=y.airTime??0;if(o>=L3.landing.hopTime)x.airs+=1;if(o>Q)Q=o;if(x.phase==="air")H=0,z(f()?"wave":"skim")}else if(y.type==="wipeout"&&x.phase!=="summary"&&x.phase!=="wipeout")U=y.reason,z("wipeout");if(g.airborne&&g.attach==="ridden"&&(x.phase==="skim"||x.phase==="wave"||x.phase==="mount")){if(g.airTime>=W3.airPhaseLate&&g.pos.y-$.heightAt(g.pos.x,g.pos.z,Y.t)>W3.airPhaseClear)z("air");return}switch(x.phase){case"mount":if(x.phaseTime>0.5)z("skim");break;case"skim":case"wave":{if(x.ending){if(v(q),x.ending.time>=W3.endingTime)z("summary");break}let y=f();if(x.phase==="skim"){if(y)H=0,z("wave")}else if(H=y?0:H+q,H>W3.waveOff)z("skim");if(G=g.speed<W3.stallSpeed?G+q:0,G>W3.stallTime&&x.phaseTime>0.25){h(x.wrapped?"glide-out":g.depth>0.4?"sank":"stalled");break}if(W=g.depth<W3.shallowDepth&&g.speed<W3.shallowSpeed?W+q:0,W>W3.shallowTime){h("glide-out");break}if((g.carried??0)>W3.washTime){h("washed in");break}let o=C;if(o){if(o.pair.count>0)R=!0;for(let E6 of o.events)if(E6.type==="pop")F=W3.handsPopGrace;for(let E6 of Y.events)if(E6.type==="land")F=Math.max(F,W3.handsLandGrace);if(F=Math.max(0,F-q),E=o.pair.count===0&&F<=0&&(R||x.phaseTime>W3.handsMountGrace)?E+q:0,E>W3.handsOffTime)h("stepped off")}break}case"wipeout":if(x.phaseTime>W3.wipeoutTime)z("summary");break;default:break}}function d(q,x){let g=$.waves(q).filter((e)=>e.height>0.2&&e.crestZ>14&&e.crestZ<110&&x>=e.xMin&&x<=e.xMax),y=g.find((e)=>e.crestZ>22)??g[0]??null,o=y?y.crestZ:35,A6=-1/0,E6=o;for(let e=-6;e<=6;e+=0.25){let p=$.heightAt(x,E6+e,q);if(p>A6)A6=p,o=E6+e}let X6=o-3,N6=-1/0;for(let e=0.6;e<=9;e+=0.2){let p=o-e,w6=($.heightAt(x,p+0.3,q)-$.heightAt(x,p-0.3,q))/0.6,_6=$.heightAt(x,p,q),n6=w6+(_6>0.35*A6?0.05:0);if(n6>N6)N6=n6,X6=p}return{crestZ:o,faceZ:X6,crestH:A6}}let r={state:Y,step(q,x){if(Y.events.length=0,Y.t+=q,Y.tick+=1,Y.run.phaseTime+=q,Y.run.phase!=="summary"&&Y.run.phase!=="menu")Y.run.runTime+=q;if(Y.input=x.pair,Y.run.phase==="menu"){if(k!==null)Y.t=k;else if($.sets.runStart)Y.t=$.sets.runStart(Y.t);j(),Y.events.push({type:"reset",t:Y.t,reason:"restart"},{type:"phase",t:Y.t,from:"menu",to:"runup"})}let g=x.events.some((N6)=>N6.type==="tap");if(Y.run.phase==="summary"){if(N.step(Y,Z,q),X.step(Y,Z,q),v(q),Y.run.phaseTime>W3.restartDelay&&g)r.restart();return}if(Y.run.ending)x=Z;if(Y.run.phase==="wipeout"&&Y.run.phaseTime>W3.restartDelay&&g){r.restart();return}X.step(Y,x,q);let y=Y.board.pos.x,o=Y.board.pos.y,A6=Y.board.pos.z;if(N.step(Y,x,q),Y.rider.onBoard)Y.rider.pos.x+=Y.board.pos.x-y,Y.rider.pos.y+=Y.board.pos.y-o,Y.rider.pos.z+=Y.board.pos.z-A6;if(C=x,$6(q),S(),$.sets.nextSetIn)Y.run.nextSetIn=$.sets.nextSetIn(Y.t);K.step(Y,x,q);for(let N6 of Y.events)if(N6.type==="score"&&N6.kind!=="distance"&&N6.points>0)A.push({label:N6.label,points:N6.points});if(Y.run.phase==="summary"){if(Y.run.summary=_(),!V&&!O)K.commit(Y)}let E6=1,X6=Y.board;if(X6.airborne&&X6.attach==="ridden"&&Y.run.phase==="air"){let N6=V6((P-W3.slowMoVy0)/(W3.slowMoVy1-W3.slowMoVy0),0,1),e=1-V6((Math.abs(X6.vel.y)-W3.slowMoApex0)/(W3.slowMoApex1-W3.slowMoApex0),0,1);E6=1-(1-W3.slowMoScale)*N6*e*e*(3-2*e)}if(Y.timeScale+=(E6-Y.timeScale)*Math.min(1,q*14),Math.abs(Y.timeScale-1)<0.002)Y.timeScale=1},restart(q,x){if(q!==void 0)Y.run.seed=q;if(x!==void 0)k=x!==null&&Number.isFinite(x)?x:null;let g=Y.run.phase;if(k!==null)Y.t=k;else if($.sets.runStart)Y.t=$.sets.runStart(Y.t);j(),Y.events.push({type:"reset",t:Y.t,reason:"restart"},{type:"phase",t:Y.t,from:g,to:"runup"})},setReplay(q){O=q},applyCheckpoint(q){let{board:x,rider:g,run:y,score:o}=Y;if(y.phase==="menu")return 0;let A6=y.phase!==q.phase||x.attach!==q.attach||g.onBoard!==q.onBoard||x.airborne!==q.airborne,E6=(p,w6,_6)=>Math.abs(Math.round(p*_6)-w6),X6=E6(x.yaw,q.yaw,1e4);if(X6>31416)X6=62832-X6;let N6=Math.max(E6(x.pos.x,q.bx,100),E6(x.pos.y,q.by,100),E6(x.pos.z,q.bz,100),E6(x.vel.x,q.vx,100),E6(x.vel.y,q.vy,100),E6(x.vel.z,q.vz,100),X6);if(!q.onBoard)N6=Math.max(N6,E6(g.pos.x,q.rx,100),E6(g.pos.z,q.rz,100),E6(g.vel.z,q.rv,100));let e=0;if(A6||N6>2){if(e=A6?2:1,A6){if(y.phase==="summary"||y.phase==="wipeout")y.summary=null,g.pose=q.onBoard?"ride":"run",g.poseTime=0;if(x.attach=q.attach,x.airborne=q.airborne,g.onBoard=q.onBoard,q.onBoard)y.ending=null;z(q.phase)}let p=q.bx/100-x.pos.x,w6=q.by/100-x.pos.y,_6=q.bz/100-x.pos.z;if(x.attach!=="held")x.pos.x+=p,x.pos.y+=w6,x.pos.z+=_6,x.vel.x=q.vx/100,x.vel.y=q.vy/100,x.vel.z=q.vz/100,x.yaw=q.yaw/1e4,x.speed=Math.hypot(x.vel.x,x.vel.z);if(q.onBoard)g.pos.x+=p,g.pos.y+=w6,g.pos.z+=_6;else g.pos.x=q.rx/100,g.pos.z=q.rz/100,g.pos.y=$.seabedAt(g.pos.x,g.pos.z),g.vel.z=q.rv/100;if(A6){if(N.reset(Y),q.onBoard)X.reset(Y)}}if(y.airs!==q.airs||o.total!==q.total||y.wrapped===!0!==q.wrapped){if(e===0)e=1;y.airs=q.airs,y.wrapped=q.wrapped,o.trickPoints+=q.total-o.total,o.total=q.total}if(Math.abs(y.distance*100-q.dist)>50)y.distance=q.dist/100;return e},endReplay(q){if(Y.run.phase!=="summary")u(U||"replay"),Y.board.airborne=!1;let x=Y.run.summary??_();Y.run.summary={...x,total:q.total,distance:q.distance,airs:q.airs,bestAirTime:q.bestAirTime,topSpeed:q.topSpeed,trickPoints:q.trickPoints,newBest:!1},Y.score.total=q.total,Y.score.trickPoints=q.trickPoints,Y.score.distancePoints=Math.max(0,q.total-q.trickPoints),Y.run.distance=q.distance,Y.run.airs=q.airs,Y.run.topSpeed=q.topSpeed},setPhase(q,x){let g=Y.run.phase;if(x!==void 0)Y.t=x;j(),V=!0,Y.events.length=0,Y.events.push({type:"reset",t:Y.t,reason:"teleport"});let{rider:y,board:o,run:A6,score:E6}=Y,X6=Y.t,N6=(e,p,w6,_6,n6)=>{o.attach="ridden",y.onBoard=!0,o.pos=a3(e,$.heightAt(e,p,X6)+eX,p),o.speed=w6,o.yaw=_6,o.edge=n6,o.vel=a3(Math.sin(_6)*w6,0,Math.cos(_6)*w6),$.sample(e,p,X6,J),o.depth=J.depth;let b=0.4,v6=Math.sin(_6),Q6=Math.cos(_6),M6=($.heightAt(e+v6*b,p+Q6*b,X6)-$.heightAt(e-v6*b,p-Q6*b,X6))/(2*b),O6=($.heightAt(e+Q6*b,p-v6*b,X6)-$.heightAt(e-Q6*b,p+v6*b,X6))/(2*b);s0(_6,-Math.atan(V6(M6,-1.5,1.5)),Math.atan(V6(O6,-1.5,1.5))*0.85-n6*L3.board.edgeLean,o.quat),y.pos={...o.pos},y.vel={...o.vel},o4(_6,y.quat),y.lean=n6,y.crouch=0.35,A6.distance=Math.max(0,p),A6.topSpeed=Math.max(w6,9)};switch(q){case"menu":case"runup":y.pos.z=-12,y.pos.y=$.seabedAt(0,-12),y.vel.z=7,y.stride=0.3,N.step(Y,Z,0);break;case"throw":y.pos.z=-0.3,y.pos.y=$.seabedAt(0,-0.3),y.vel.z=8,y.pose="throw",y.poseTime=0.12,y.stride=0.55,y.crouch=0.45,o.attach="free",o.pos=a3(-0.35,$.heightAt(-0.35,1.2,X6)+eX,1.2),o.speed=10,o.vel=a3(0,0,10),o.yaw=0,s0(0,0,0,o.quat),Y.events.push({type:"judgement",t:X6,what:"throw",grade:"perfect"}),Y.events.push({type:"score",t:X6,kind:"perfectThrow",points:100,label:"PERFECT THROW!",grade:"perfect"}),Y.events.push({type:"splash",t:X6,pos:{...o.pos},vel:a3(0,1.2,3),intensity:0.45,kind:"board"}),E6.trickPoints=100,E6.flow=0.25;break;case"mount":N6(0,5,9.5,0,0),y.pose="jumpOn",y.poseTime=0.15,y.crouch=0.8,Y.events.push({type:"judgement",t:X6,what:"mount",grade:"perfect"}),Y.events.push({type:"score",t:X6,kind:"cleanMount",points:100,label:"CLEAN MOUNT!",grade:"perfect"}),Y.events.push({type:"splash",t:X6,pos:{...o.pos},vel:a3(0,2,4),intensity:0.7,kind:"board"}),E6.trickPoints=200,E6.flow=0.5;break;case"skim":N6(0,14,10.5,0,0),y.pose="ride",E6.distancePoints=180,E6.trickPoints=200,E6.multiplier=2,E6.flow=0.6;break;case"wave":{let e=d(X6,-1.5);N6(-1.5,e.faceZ,8.5,0.55,0.7),y.pose="carve",y.crouch=0.5,E6.distancePoints=620,E6.trickPoints=200,E6.multiplier=3,E6.flow=0.4;break}case"air":{let p=d(X6,0).crestZ-0.4;N6(0,p,8,0.25,0);let w6=o.pos.y;o.airborne=!0,o.airTime=0.45,o.pos.y+=1.9,o.vel.y=1,s0(0.25,-0.2,0.15,o.quat),y.pos={...o.pos},y.vel={...o.vel},y.pose="air",y.crouch=0.6,E6.distancePoints=1184,E6.trickPoints=600,E6.multiplier=6,E6.flow=0.35,E6.combo=1,Y.events.push({type:"launch",t:X6,pos:a3(0,w6,p),vel:{...o.vel}}),Y.events.push({type:"splash",t:X6,pos:a3(0,w6,p),vel:a3(0,4,0),intensity:1,kind:"lip"});break}case"wipeout":N6(0,20,3,0.4,0),y.onBoard=!1,o.attach="free",y.pose="wipeout",y.vel=a3(o.vel.x*0.75+Math.cos(o.yaw)*1.8,2.4,o.vel.z*0.75-Math.sin(o.yaw)*1.8),U="debug",Y.events.push({type:"wipeout",t:X6,pos:{...o.pos},reason:"debug"});break;case"summary":N6(0,12,2.5,2.6,0.2),y.crouch=0.15,h("glide-out",!1),A6.ending={reason:"glide-out",time:2},o.speed=0,o.vel=a3(0,0,0),y.pos.x+=Math.sin(o.yaw)*0.55-Math.cos(o.yaw)*0.25,y.pos.z+=Math.cos(o.yaw)*0.55+Math.sin(o.yaw)*0.25,y.pos.y=Math.max($.heightAt(y.pos.x,y.pos.z,X6),$.seabedAt(y.pos.x,y.pos.z)),y.vel=a3(0,0,0),A6.distance=82.9,A6.topSpeed=11.4,A6.airs=2,A6.runTime=21,A6.wrapped=!0,Q=0.9,U="glide-out",T={bestAirHeight:1.8,maxMultiplier:6},E6.distancePoints=1184,E6.trickPoints=600,E6.multiplier=6,E6.flow=0.2,A.push({label:"PERFECT THROW!",points:100},{label:"CLEAN MOUNT!",points:100},{label:"CLEAN LANDING!",points:400});break}if(E6.total=Math.round(E6.distancePoints+E6.trickPoints),E6.best=Math.max(E6.best,E6.total),A6.phase=q==="menu"?"runup":q,A6.phaseTime=0,N.reset(Y),K.reset(Y),q==="summary")A6.summary=_();Y.events.push({type:"phase",t:X6,from:g,to:A6.phase})}};return r};var NH=[3],i9=[1,2];var X8=12,o9=["morningGlass","goldenHour","southSwell"],s9=["menu","runup","throw","mount","skim","wave","air","wipeout","summary"],a9=["held","free","ridden"];var r7=(D,$,Y)=>{let X=Math.round(D);return Number.isFinite(X)?(X<$?$:X>Y?Y:X)+0:$},$D=(D)=>r7(D*255,0,255),a0=(D)=>r7(D*4095,0,4095),N5={stride:0,throwFlick:1,mountPlace:2,pumpPress:3,pumpRelease:4,pop:5,land:6,release:7,tap:8},r9=[[1,1,1],[2,2],[2,2,2,2],[],[],[1],[2,2,2,2],[],[1,1]];function KH(D){switch(D.type){case"stride":return[N5.stride,D.foot==="right"?1:0,$D(D.strength),$D(D.rhythm)];case"throwFlick":return[N5.throwFlick,r7(D.speed*1000,0,65535),r7(D.angle*1e4,-32768,32767)+32768];case"mountPlace":return[N5.mountPlace,a0(D.front.x),a0(D.front.y),a0(D.back.x),a0(D.back.y)];case"pumpPress":return[N5.pumpPress];case"pumpRelease":return[N5.pumpRelease];case"pop":return[N5.pop,$D(D.strength)];case"land":return[N5.land,a0(D.front.x),a0(D.front.y),a0(D.back.x),a0(D.back.y)];case"release":return[N5.release];case"tap":return[N5.tap,$D(D.x),$D(D.y)]}}function MH(D,$){let Y=D[1]??0,X=D[2]??0,N=D[3]??0,K=D[4]??0;switch(D[0]){case N5.stride:return{type:"stride",t:$,foot:Y?"right":"left",strength:X/255,rhythm:N/255};case N5.throwFlick:{let M=Y/1000,J=(X-32768)/1e4;return{type:"throwFlick",t:$,speed:M,angle:J,vx:Math.sin(J)*M,vy:-Math.cos(J)*M}}case N5.mountPlace:return{type:"mountPlace",t:$,front:{x:Y/4095,y:X/4095},back:{x:N/4095,y:K/4095}};case N5.pumpPress:return{type:"pumpPress",t:$};case N5.pumpRelease:return{type:"pumpRelease",t:$};case N5.pop:return{type:"pop",t:$,strength:Y/255};case N5.land:return{type:"land",t:$,front:{x:Y/4095,y:X/4095},back:{x:N/4095,y:K/4095}};case N5.tap:return{type:"tap",t:$,x:Y/255,y:X/255};default:return{type:"release",t:$}}}var JH=0.85,O$=(D,$,Y,X)=>$!==void 0&&Math.abs(D-$)<=JH&&$>=Y&&$<=X?$:r7(D,Y,X);function QH(D,$){let Y=D.pair,X=Y.front!==null,N=Y.back!==null;return{count:r7(Y.count,0,2),front:X,back:N,cx:O$(Y.center.x*1024,$?.cx,-1024,2048),cy:O$(Y.center.y*1024,$?.cy,-1024,2048),spread:O$(Y.spread*256,$?.spread,0,1023),angle:O$(Y.angle*512,$?.angle,-1609,1609),steer:Y.steer===void 0||!Number.isFinite(Y.steer)?-128:r7(Y.steer*64,-64,64),events:D.events.slice(0,8).map(KH)}}function $8(D,$){let Y=D.cx/1024,X=D.cy/1024,N=D.spread/256,K=D.angle/512,M=D.front&&D.back,J=M?Math.sin(K)*N/2/1.7777777777777777:0,Z=M?Math.cos(K)*N/2:0,Q=(G,W,E)=>({id:G,x:W,y:E,vx:0,vy:0,startX:W,startY:E,startT:$,force:0.5}),H={pair:{count:D.count,front:D.front?Q(1,Y+J,X-Z):null,back:D.back?Q(2,Y-J,X+Z):null,center:{x:Y,y:X},spread:N,angle:K},events:D.events.map((G)=>MH(G,$))};if(D.steer!==-128)H.pair.steer=D.steer/64;return H}var N8={count:0,front:!1,back:!1,cx:0,cy:0,spread:0,angle:0,steer:-128,events:[]};function s5(D){if(typeof D!=="string")return"";let $=Array.from(D.normalize("NFKC")).filter((Y)=>/[\p{L}\p{N} _.'-]/u.test(Y)).join("");return Array.from($.replace(/\s+/g," ").trim()).slice(0,12).join("").trim()}function ZH(D){let $=D.board,Y=D.rider.onBoard?{pos:$.pos,vel:$.vel}:D.rider;return{phase:D.run.phase,attach:$.attach,onBoard:D.rider.onBoard,airborne:$.airborne,wrapped:D.run.wrapped===!0,bx:r7($.pos.x*100,-1e5,1e5),by:r7($.pos.y*100,-1e4,1e4),bz:r7($.pos.z*100,-1e5,1e5),vx:r7($.vel.x*100,-6000,6000),vy:r7($.vel.y*100,-6000,6000),vz:r7($.vel.z*100,-6000,6000),yaw:r7($.yaw*1e4,-31416,31416),rx:r7(Y.pos.x*100,-1e5,1e5),rz:r7(Y.pos.z*100,-1e5,1e5),rv:r7(Y.vel.z*100,-6000,6000),airs:r7(D.run.airs,0,255),total:r7(D.score.total,0,9999999),dist:r7(D.run.distance*100,0,1e7)}}function LH(D){let $=D.run.summary;if(!$)return null;return K8({total:$.total,distance:$.distance,airs:$.airs,bestAirTime:$.bestAirTime,topSpeed:$.topSpeed,trickPoints:$.trickPoints})}var D8=(D,$)=>Number.isFinite(D)?Number(D.toFixed($)):0;function K8(D){return{total:r7(D.total,0,9999999),distance:r7(D8(D.distance,1)*10,0,1e6)/10,airs:r7(D.airs,0,255),bestAirTime:r7(D8(D.bestAirTime,1)*10,0,600)/10,topSpeed:r7(D8(D.topSpeed*3.6,0),0,250)/3.6,trickPoints:r7(D.trickPoints,0,9999999)}}function t9(D){let $=null,Y=[],X=0,N=!1,K,M={last:null,begin(){$=[],Y=[],X=D.state.t,N=!1,K=void 0},cancel(){$=null},get recording(){return $!==null},step(J,Z){let Q=D.state,H=QH(Z,K);K=H,D.step(J,$8(H,Q.t));for(let W of Q.events){if(W.type!=="reset")continue;if(W.reason==="restart")M.begin();else M.cancel();return}if(!$)return;if($.length<5400)$.push(H);else N=!0;if(!N&&$.length%30===0)Y.push(ZH(Q));let G=Q.run.phase==="summary"?LH(Q):null;if(G)M.last={seed:Q.run.seed,spot:Q.run.spot,startT:X,stance:Q.rider.stance,name:"",summary:G,frames:N?[]:$,every:30,checkpoints:N?[]:Y},$=null}};return M}function M8(D,$){let Y=0,X=!1,N={soft:0,hard:0},K=()=>{if(X)return;X=!0,$.endReplay?.(D.summary)};return{stats:N,get tick(){return Y},get done(){return X},step(M){if(X){$.step(M,$8(N8,$.state.t));return}if(Y>=D.frames.length){K();return}if($.step(M,$8(D.frames[Y],$.state.t)),Y++,Y%D.every===0){let J=D.checkpoints[Y/D.every-1];if(J&&Y<D.frames.length){let Z=$.applyCheckpoint?.(J)??0;if(Z===1)N.soft++;else if(Z===2)N.hard++}}if(Y>=D.frames.length)K()}}}class R${buf=new Uint8Array(1024);len=0;grow(D){if(this.len+D<=this.buf.length)return;let $=new Uint8Array(Math.max(this.buf.length*2,this.len+D));$.set(this.buf),this.buf=$}u8(D){this.grow(1),this.buf[this.len++]=D&255}u16(D){this.u8(D),this.u8(D>>>8)}vu(D){let $=Math.max(0,Math.floor(D));while($>=128)this.u8($%128|128),$=Math.floor($/128);this.u8($)}vi(D){this.vu(D<0?-2*D-1:2*D)}f64(D){this.grow(8),new DataView(this.buf.buffer).setFloat64(this.len,D,!0),this.len+=8}bytes(D){this.grow(D.length),this.buf.set(D,this.len),this.len+=D.length}done(){return this.buf.slice(0,this.len)}}class J8{buf;end;pos=0;constructor(D,$=D.length){this.buf=D;this.end=$}get left(){return this.end-this.pos}u8(){if(this.pos>=this.end)throw Error("replay: truncated");return this.buf[this.pos++]}u16(){return this.u8()|this.u8()<<8}vu(){let D=0,$=1;for(let Y=0;Y<5;Y++){let X=this.u8();if(D+=(X&127)*$,X<128)return D;$*=128}throw Error("replay: bad varint")}vi(){let D=this.vu();return D%2?-(D+1)/2:D/2}f64(){if(this.left<8)throw Error("replay: truncated");let D=new DataView(this.buf.buffer,this.buf.byteOffset+this.pos,8).getFloat64(0,!0);return this.pos+=8,D}bytes(D){if(D<0||D>this.left)throw Error("replay: truncated");let $=this.buf.subarray(this.pos,this.pos+D);return this.pos+=D,$}}function e9(D){let $=2166136261;for(let Y=0;Y<D.length;Y++)$^=D[Y],$=Math.imul($,16777619);return $>>>0}function WH(D){let $=new R$,Y=N8,X=0,N=()=>{while(X>0){let K=Math.min(X,128);$.u8(128|K-1),X-=K}};for(let K of D){let M=0;if(K.angle!==Y.angle)M|=1;if(K.cx!==Y.cx)M|=2;if(K.cy!==Y.cy)M|=4;if(K.spread!==Y.spread)M|=8;if(K.count!==Y.count||K.front!==Y.front||K.back!==Y.back)M|=16;if(K.steer!==Y.steer)M|=32;if(K.events.length)M|=64;if(!M){X++;continue}if(N(),$.u8(M),M&1)$.vi(K.angle-Y.angle);if(M&2)$.vi(K.cx-Y.cx);if(M&4)$.vi(K.cy-Y.cy);if(M&8)$.vi(K.spread-Y.spread);if(M&16)$.u8(K.count|(K.front?4:0)|(K.back?8:0));if(M&32)$.u8(K.steer+128);if(M&64){$.u8(K.events.length);for(let J of K.events){let Z=r9[J[0]];$.u8(J[0]),Z.forEach((Q,H)=>Q===1?$.u8(J[H+1]):$.u16(J[H+1]))}}Y=K}return N(),$.done()}function GH(D,$){let Y=new J8(D),X=[],N=N8;while(X.length<$){let K=Y.u8();if(K&128){let J=(K&127)+1;if(X.length+J>$)throw Error("replay: too many ticks");let Z=N.events.length?{...N,events:[]}:N;for(let Q=0;Q<J;Q++)X.push(Z);N=Z;continue}if(!K)throw Error("replay: empty record");let M={...N,events:[]};if(K&1)M.angle=r7(N.angle+Y.vi(),-1609,1609);if(K&2)M.cx=r7(N.cx+Y.vi(),-1024,2048);if(K&4)M.cy=r7(N.cy+Y.vi(),-1024,2048);if(K&8)M.spread=r7(N.spread+Y.vi(),0,1023);if(K&16){let J=Y.u8();M.count=Math.min(J&3,2),M.front=(J&4)!==0,M.back=(J&8)!==0}if(K&32){let J=Y.u8()-128;M.steer=J===-128?-128:r7(J,-64,64)}if(K&64){let J=Y.u8();if(J>8)throw Error("replay: too many gestures");for(let Z=0;Z<J;Z++){let Q=Y.u8(),H=r9[Q];if(!H)throw Error("replay: unknown gesture");let G=[Q];for(let W of H)G.push(W===1?Y.u8():Y.u16());M.events.push(G)}}X.push(M),N=M}if(Y.left!==0)throw Error("replay: trailing input bytes");return X}var DK=["bx","by","bz","vx","vy","vz","yaw","rx","rz","rv","total","dist"],$K={bx:1e5,by:1e4,bz:1e5,vx:6000,vy:6000,vz:6000,yaw:31416,rx:1e5,rz:1e5,rv:6000,total:9999999,dist:1e7};function HH(D,$=!0){let Y=new R$;Y.vu(r7(D.seed,0,2147483647)),Y.u8(Math.max(0,o9.indexOf(D.spot))),Y.f64(D.startT),Y.u8(D.stance==="goofy"?1:0);let X=new TextEncoder().encode(s5(D.name));Y.u8(X.length),Y.bytes(X);let N=K8(D.summary);Y.vu(N.total),Y.vu(Math.round(N.distance*10)),Y.u8(N.airs),Y.vu(Math.round(N.bestAirTime*10)),Y.vu(Math.round(N.topSpeed*3.6)),Y.vu(N.trickPoints),Y.vu(D.frames.length);let K=WH(D.frames);Y.vu(K.length),Y.bytes(K),Y.u8(r7(D.every,1,255)),Y.vu(D.checkpoints.length);let M={bx:0,by:0,bz:0,vx:0,vy:0,vz:0,yaw:0,rx:0,rz:0,rv:0,total:0,dist:0};for(let H of D.checkpoints){Y.u8(s9.indexOf(H.phase)|a9.indexOf(H.attach)<<4|(H.onBoard?64:0)|(H.airborne?128:0)),Y.u8((H.wrapped?1:0)|(H.onBoard?0:2)),Y.u8(r7(H.airs,0,255));for(let G of DK){if(H.onBoard&&(G==="rx"||G==="rz"||G==="rv"))continue;let W=$K[G],E=r7(H[G],G==="total"||G==="dist"?0:-W,W);Y.vi(E-M[G]),M[G]=E}if(H.onBoard)M.rx=M.bx,M.rz=M.bz,M.rv=M.vz}if(!$);else if(D.daily&&D.daily.day>0)Y.vu(r7(D.daily.day,1,1e7)),Y.u8(r7(Math.round(D.daily.sizeScale*100),30,255)),Y.u8(r7(Math.round(D.daily.periodScale*100),50,255));else Y.vu(0);let J=Y.done(),Z=new R$;Z.bytes(J);let Q=e9(J);return Z.u16(Q&65535),Z.u16(Q>>>16),Z.done()}function UH(D,$){if(D.length<12)throw Error("replay: too short");let Y=D.subarray(0,D.length-4),X=D.subarray(D.length-4);if((X[0]|X[1]<<8|X[2]<<16|X[3]<<24)>>>0!==e9(Y))throw Error("replay: checksum");let K=new J8(Y),M=r7(K.vu(),0,2147483647),J=o9[K.u8()];if(!J)throw Error("replay: spot");let Z=K.f64();if(!Number.isFinite(Z)||Z<0||Z>1e7)throw Error("replay: start time");let Q=K.u8()===1?"goofy":"regular",H=K.u8();if(H>48)throw Error("replay: name");let G="";try{G=s5(new TextDecoder("utf-8",{fatal:!0}).decode(K.bytes(H)))}catch{G=""}let W=K8({total:K.vu(),distance:K.vu()/10,airs:K.u8(),bestAirTime:K.vu()/10,topSpeed:K.vu()/3.6,trickPoints:K.vu()}),E=K.vu();if(E>5400)throw Error("replay: too long");let F=GH(K.bytes(K.vu()),E),R=K.u8();if(R<1)throw Error("replay: checkpoint interval");let C=K.vu();if(C>Math.floor(E/R))throw Error("replay: too many checkpoints");let U=[],B={bx:0,by:0,bz:0,vx:0,vy:0,vz:0,yaw:0,rx:0,rz:0,rv:0,total:0,dist:0};for(let O=0;O<C;O++){let k=K.u8(),P=K.u8(),L=s9[k&15],A=a9[k>>4&3];if(!L||!A||L==="menu")throw Error("replay: checkpoint state");let T=(k&64)!==0,z=K.u8();for(let _ of DK){if(T&&(_==="rx"||_==="rz"||_==="rv"))continue;let j=$K[_];B[_]=r7(B[_]+K.vi(),_==="total"||_==="dist"?0:-j,j)}if(T)B.rx=B.bx,B.rz=B.bz,B.rv=B.vz;U.push({phase:L,attach:A,onBoard:T,airborne:(k&128)!==0,wrapped:(P&1)!==0,airs:z,bx:B.bx,by:B.by,bz:B.bz,vx:B.vx,vy:B.vy,vz:B.vz,yaw:B.yaw,rx:B.rx,rz:B.rz,rv:B.rv,total:B.total,dist:B.dist})}let V;if($){let O=r7(K.vu(),0,1e7);if(O>0){let k=K.u8()/100,P=K.u8()/100;if(k<0.3||P<0.5)throw Error("replay: conditions");V={day:O,sizeScale:k,periodScale:P}}}if(K.left!==0)throw Error("replay: trailing bytes");return V?{seed:M,spot:J,startT:Z,stance:Q,name:G,summary:W,frames:F,every:R,checkpoints:U,daily:V}:{seed:M,spot:J,startT:Z,stance:Q,name:G,summary:W,frames:F,every:R,checkpoints:U}}async function YK(D,$,Y){let X=D.writable.getWriter();X.write($).catch(()=>{}),X.close().catch(()=>{});let N=D.readable.getReader(),K=[],M=0;for(;;){let{done:Q,value:H}=await N.read();if(Q)break;if(M+=H.length,M>Y)throw N.cancel().catch(()=>{}),Error("replay: inflates too large");K.push(H)}let J=new Uint8Array(M),Z=0;for(let Q of K)J.set(Q,Z),Z+=Q.length;return J}var XK=()=>globalThis,r0="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";function EH(D){let $="";for(let Y=0;Y<D.length;Y+=3){let X=D[Y],N=D[Y+1],K=D[Y+2];if($+=r0[X>>2]+r0[(X&3)<<4|(N??0)>>4],N!==void 0)$+=r0[(N&15)<<2|(K??0)>>6];if(K!==void 0)$+=r0[K&63]}return $}function CH(D){if(!/^[A-Za-z0-9_-]+$/.test(D)||D.length%4===1)throw Error("replay: not base64url");let $=new Uint8Array(Math.floor(D.length*3/4)),Y=0;for(let X=0;X<D.length;X+=4){let N=r0.indexOf(D[X]),K=r0.indexOf(D[X+1]??"A"),M=r0.indexOf(D[X+2]??"A"),J=r0.indexOf(D[X+3]??"A");if($[Y++]=N<<2|K>>4,X+2<D.length)$[Y++]=(K&15)<<4|M>>2;if(X+3<D.length)$[Y++]=(M&3)<<6|J}return $}async function q$(D,$,Y=4){let X=HH(D,Y>=4),N=0,K=XK().CompressionStream;if($&&K)try{let J=await YK(new K("deflate-raw"),X,1048576);if(J.length<X.length)X=J,N=1}catch{}let M=new Uint8Array(X.length+2);return M[0]=Y,M[1]=N,M.set(X,2),EH(M)}async function Q8(D,$={}){let Y=$.compress!==!1;if($.version!==void 0&&$.version!==4)return q$(D,Y,$.version);let X=await q$(D,Y);if(X.length<=6000)return X;let N={...D,every:D.every*2,checkpoints:D.checkpoints.filter((K,M)=>M%2===1)};if(N.every<=255){if(X=await q$(N,Y),X.length<=6000)return X}return q$({...D,frames:[],checkpoints:[]},Y)}async function NK(D){try{if(typeof D!=="string"||D.length<8||D.length>12000)return null;let $=CH(D),Y=$[0];if(Y!==4&&!NH.includes(Y)&&!i9.includes(Y))return null;let X=$[1];if(X&-2)return null;let N=$.subarray(2);if(X&1){let M=XK().DecompressionStream;if(!M)return null;N=await YK(new M("deflate-raw"),N,65536)}let K=UH(N,Y>=4);if(K&&i9.includes(Y))return{...K,frames:[],checkpoints:[]};return K}catch{return null}}function Z8(D){let $=/(?:^|[#&])r=([A-Za-z0-9_-]+)/.exec(D);return $?$[1]:null}var Y8=(D)=>Math.round(D).toLocaleString("en-US");function KK(D){let $=D.airs===1?"1 air":`${D.airs} airs`;return`I scored ${Y8(D.total)} on Skimline \uD83C\uDFC4 (${Math.round(D.distance)} m, ${$}). Beat it:`}var MK=999;function JK(D){let $=/(?:^|[#&])k=(\d{1,3})(?:&|$)/.exec(D);if(!$)return null;let Y=Math.min(MK,Number($[1]));if(!(Y>=2))return null;let X=/(?:^|[#&])vt=(\d{1,9})(?:&|$)/.exec(D),N=/(?:^|[#&])vs=([^&]{0,120})/.exec(D),K="";try{K=N?s5(decodeURIComponent(N[1])):""}catch{K=""}return{shot:Y,vs:K,vsTotal:X?Number(X[1]):0}}function QK(D){let $=Math.max(2,Math.min(MK,Math.round(D.shot))),Y=s5(D.vs);return`&k=${$}&vt=${Math.max(0,Math.round(D.vsTotal))}${Y?`&vs=${encodeURIComponent(Y)}`:""}`}function ZK(D,$){let Y=s5($.vs);return`${Y?`I beat ${Y}'s`:"I beat your"} ${Y8($.vsTotal)} with ${Y8(D)} on Skimline \uD83C\uDFC4 Same waves, rally shot ${$.shot}. Your turn:`}var L8=86400000,LK=28800000,W8=Math.floor(Date.UTC(2026,11,13)/L8),BH=1.8,WK="skimline.daily.v1",FH=5,G8=["glassy","small","fun","solid","epic","monumental"],H8={glassy:"GLASSY",small:"SMALL",fun:"FUN",solid:"SOLID",epic:"EPIC",monumental:"MONUMENTAL"},OH={glassy:0,small:0.68,fun:0.82,solid:1.08,epic:1.3,monumental:1.6},qH={glassy:["Knee-high and like glass. Long skims, clean lines.","Barely a ripple. A day for style.","Small, smooth and endless shallows."],small:["Waist-high peelers. Easy to catch, easy to link.","Friendly little walls all morning.","Small and playful. Keep your speed."],fun:["Head-high and clean. The classic session.","Proper faces, plenty of shoulders.","Fun-sized sets rolling through."],solid:["Overhead sets. Real airs on offer.","Solid swell. The lip throws.","Strong lines stacking to the horizon."],epic:["Big sets, long hang time. Go.","The swell has arrived. Huge ramps.","Epic. Double-overhead bombs out back."],monumental:["A once-a-season swell. Mountains.","Monumental. The whole bay is moving.","The day they will talk about."]},RH=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],PH=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function j5(D,$){let Y=(Math.imul(D|0,2654435761)^Math.imul(($|0)+2135587861,2246822507))>>>0;return Y^=Y>>>15,Y=Math.imul(Y,739982445)>>>0,Y^=Y>>>12,Y=Math.imul(Y,695872825)>>>0,Y^=Y>>>15,(Y>>>0)/4294967296}function GK(D){return Math.floor((D-LK)/L8)-W8+1}var HK=(D)=>D+W8-1;function _H(D){let $=new Date(HK(D)*L8+LK);return`${RH[$.getUTCDay()]} ${$.getUTCDate()} ${PH[$.getUTCMonth()]}`}function VH(D){let $=j5(D,11),Y=$<0.6?[5,6,0][Math.floor($/0.6*3)]:Math.floor(j5(D,12)*7),X=j5(D,13);return{peak:Y,strength:0.34+0.62*X*X}}var AH=[0.5,1,0.6];function IH(D){let $=D*70-4-W8+1,Y=1+Math.floor(j5(D,21)*8);return $+Y*7+(j5(D,22)<0.5?0:6)}function UK(D){let $=HK(D),Y=Math.floor($/5),X=($-Y*5)/5,K=0.52+0.36*(j5(Y,2)+(j5(Y+1,2)-j5(Y,2))*(X*X*(3-2*X)))+0.08*j5(D,1),M=Math.floor(($+4)/7);for(let Z=M-1;Z<=M+1;Z++){let Q=VH(Z),H=Z*7-4+Q.peak,G=$-H;if(G>=-1&&G<=1)K+=Q.strength*AH[G+1]}if(($%4+4)%4===0)K=Math.max(K,0.72+0.1*j5(D,3));K=Math.min(K,1.55);let J=Math.floor(($+4)/70);for(let Z=J-1;Z<=J+1;Z++){let Q=D-IH(Z);if(Q===0)K=1.65+0.15*j5(Z,23);else if(Q===-1)K=Math.max(K,1.4);else if(Q===-2)K=Math.max(K,1.15);else if(Q===1)K=Math.max(K,1.2)}return Math.round(Math.min(Math.max(K,cX),Math.min(BH,nX))*100)/100}function P$(D){let $="glassy";for(let Y of G8)if(D>=OH[Y])$=Y;return $}var EK=(D)=>H8[D],zH=1.15;function kH(D){let $=0.95+0.22*(D-0.6);return Math.round(Math.min(Math.max($,Math.max(0.95,iX)),Math.min(zH,oX))*100)/100}function _$(D){let $=UK(D),Y=P$($),X=qH[Y];return{day:D,dateLabel:_H(D),seed:1+Math.floor(j5(D,31)*2147483646),tier:Y,tierLabel:H8[Y],waveFt:Math.max(1,Math.round($*6)),sizeScale:$,periodScale:kH($),blurb:X[Math.floor(j5(D,32)*X.length)]}}function TH(D,$=FH){let Y=[];for(let X=1;X<=$;X++){let N=_$(D+X);Y.push({day:N.day,dateLabel:N.dateLabel,tier:N.tier,tierLabel:N.tierLabel,waveFt:N.waveFt})}return Y}function CK(D,$){for(let Y=$;Y<$+400;Y++)if(P$(UK(Y))===D)return Y;return null}var SH=45,BK=()=>({v:1,days:{},tierBest:{},lastDay:0,streak:0});function FK(){try{return typeof localStorage<"u"?localStorage:null}catch{return null}}var Y4=(D,$=1e9)=>typeof D==="number"&&Number.isFinite(D)&&D>=0?Math.min(Math.floor(D),$):null;function jH(D){let $=BK();if(!D)return $;try{let Y=JSON.parse(D);if(!Y||typeof Y!=="object"||Y.v!==1)return $;if(Y.days&&typeof Y.days==="object")for(let[X,N]of Object.entries(Y.days)){let K=Number(X);if(!Number.isInteger(K)||!N||typeof N!=="object")continue;let M=Y4(N.score),J=Y4(N.attempts,1e6);if(M===null||J===null)continue;$.days[String(K)]={score:M,attempts:J,firstRun:N.firstRun===null?null:Y4(N.firstRun)}}if(Y.tierBest&&typeof Y.tierBest==="object")for(let X of G8){let N=Y4(Y.tierBest[X]);if(N!==null&&N>0)$.tierBest[X]=N}$.lastDay=Y4(Y.lastDay,1e7)??0,$.streak=Y4(Y.streak,1e6)??0}catch{}return $}function U8(D=FK()){try{return jH(D?.getItem(WK))}catch{return BK()}}function OK(D,$=FK()){try{$?.setItem(WK,JSON.stringify(D))}catch{}}function E8(D,$){return D.lastDay===$||D.lastDay===$-1?D.streak:0}function qK(D,$,Y){let X=Math.max(0,Math.round(Number.isFinite(Y)?Y:0)),N=String($.day),K=D.days[N],M=!K||X>K.score,J=K?{score:Math.max(K.score,X),firstRun:K.firstRun??X,attempts:K.attempts+1}:{score:X,firstRun:X,attempts:1},Z={};for(let[E,F]of Object.entries(D.days))if(Number(E)>$.day-SH)Z[E]=F;Z[N]=J;let Q=D.tierBest[$.tier]??0,H={...D.tierBest,[$.tier]:Math.max(Q,X)},{lastDay:G,streak:W}=D;if($.day>G)W=G===$.day-1?W+1:1,G=$.day;return{store:{v:1,days:Z,tierBest:H,lastDay:G,streak:W},best:J,isBest:M,tierBest:H[$.tier],isTierBest:X>Q}}function RK(D,$){return{today:_$($),forecast:TH($),best:D.days[String($)]??{score:0,firstRun:null,attempts:0},streak:E8(D,$),yesterdayBest:D.days[String($-1)]?.score??null}}var wH={runup:"\uD83C\uDFC3",throw:"\uD83C\uDFC3",mount:"\uD83D\uDFE6",skim:"\uD83D\uDFE6",wave:"\uD83C\uDF0A",air:"\uD83D\uDE80",wipeout:"\uD83D\uDCA5"};function PK(D,$=0.5,Y=3,X=12){let N={wipeout:5,air:4,wave:3,skim:2,mount:2,throw:1,runup:1},K=Math.max(1,Math.round(Y/$)),M="";for(let J=0,Z=0;J<D.length&&Z<X;J+=K,Z++){let Q=null;for(let H=J;H<Math.min(J+K,D.length);H++){let G=D[H];if(N[G]!==void 0&&(Q===null||N[G]>N[Q]))Q=G}if(Q)M+=wH[Q]??""}return M}var fH=(D)=>Math.round(D).toLocaleString("en-US");function _K(D){let $="\uD83C\uDF0A".repeat(G8.indexOf(D.tier)+1),Y=[fH(D.score),`try ${Math.max(1,Math.round(D.attempts))}`];if(D.streak>=2)Y.push(`\uD83D\uDD25${Math.round(D.streak)}`);let X=[`Skimline #${D.day} · ${H8[D.tier]} ${$}`,Y.join(" · ")];if(D.shape)X.push(D.shape);return X.join(`
`)}var v7=L3.input,X4=-1000;function vH(D){let{run:$,board:Y,rider:X}=D;switch($.phase){case"runup":return"run";case"throw":return X.onBoard?"ride":"mount";case"mount":case"skim":case"wave":case"air":if(Y.attach!=="ridden")return"ui";return Y.airborne?"air":"ride";default:return"ui"}}function yH(D={}){let $=D.aspect??v7.defaultAspect,Y=new Map,X=new Set,N=z0(),K=[],M="ui",J=0,Z=0,Q=!1,H=-1e9,G=0,W=null,E=!1,F="right",R=0,C=!1,U=0,B=!1,V=-1,O=-1e9,k=[],P=new Set,L="R",A=!1,T=0,z=0,_=!1,j=!1,f=(b)=>{if(b>Z)Z=b},S=(b)=>K.push(b),h=()=>{let b=0;for(let v6 of Y.values())if(v6.kind!=="virtual")b++;return b},v=(b)=>{for(let v6 of Y.values())if(v6.role===b)return v6;return null},u=(b)=>{for(let v6 of Y.values())if(v6!==b)return v6;return null};function $6(b,v6,Q6){let M6=b.hist,O6=M6.length;if(O6<2)return{vx:0,vy:0};let C6=M6[O6-1];if(Q6-C6.ms>v7.staleMs)return{vx:0,vy:0};let G6=C6;for(let m=O6-2;m>=0;m--){let j6=M6[m];if(C6.ms-j6.ms>v6)break;G6=j6}let U6=(C6.ms-G6.ms)/1000;if(U6<0.004)return{vx:0,vy:0};return{vx:(C6.x-G6.x)/U6,vy:(C6.y-G6.y)/U6}}function d(b,v6){let Q6=(v6.x-b.x)*$,M6=v6.y-b.y;if(b.path+=Math.hypot(Q6,M6),b.x=v6.x,b.y=v6.y,v6.pressure&&v6.pressure>0)b.force=v6.pressure;b.hist.push({x:v6.x,y:v6.y,ms:v6.ms});while(b.hist.length>2&&(v6.ms-b.hist[0].ms>v7.historyMs||b.hist.length>48))b.hist.shift()}function r(b,v6,Q6,M6,O6){return{id:b,kind:v6,x:Q6,y:M6,startX:Q6,startY:M6,startMs:O6,startT:J,force:0.5,role:null,hist:[{x:Q6,y:M6,ms:O6}],dir:0,strokeY:M6,strokeMs:O6,extY:M6,path:0}}function q(){Y.delete(X4)}function x(b){if(Y.has(X4)||Y.size>=2)return;let v6=b.role==="back"?"front":"back",Q6=V6(b.y+(v6==="back"?0.3:-0.3),0.05,0.95),M6=r(X4,"virtual",b.x,Q6,Z);M6.role=v6,Y.set(X4,M6),Q=!0}function g(b,v6){let Q6=u(b);if(!Q6){b.role=v6??"front",Q=!1;return}if(v6)b.role=v6,Q6.role=v6==="front"?"back":"front";else if(!Q){let M6=b.y-Q6.y,O6=Math.abs(M6)>v7.roleDy?M6<0:b.x<Q6.x;b.role=O6?"front":"back",Q6.role=O6?"back":"front"}else b.role=Q6.role==="front"?"back":"front";Q=!0}let y=(b)=>({x:b.x,y:b.y});function o(b,v6,Q6,M6){let O6=Q6-H,C6=0.6;if(O6>=v7.strideMinMs&&O6<=v7.strideMaxMs){if(G>0)C6=V6(1-Math.abs(O6-G)/Math.max(O6,G),0,1);G=O6}else C6=H<-1e8?0.6:0.3,G=0;let G6=M6??b?.id??null,U6=G6!==W;if(U6&&W!==null)E=!0;if(!U6&&E)C6*=0.7;else if(!E)C6*=0.9;W=G6,H=Q6,F=M6?M6==="L"?"left":"right":F==="left"?"right":"left",S({type:"stride",t:J,foot:F,strength:V6(v6/v7.strideFull,0.3,1),rhythm:V6(C6,0,1)})}function A6(b,v6,Q6,M6){if(C||M6-R<v7.throwGuardMs)return;C=!0,U=M6,S({type:"throwFlick",t:J,speed:b,angle:Math.atan2(v6*$,-Q6),vx:v6,vy:Q6})}function E6(b){if(Z-O<v7.popCooldownMs)return;O=Z,k.length=0,S({type:"pop",t:J,strength:V6(b,0.25,1)})}function X6(b,v6){let Q6=b.y;if(b.dir===0){if(Q6-b.strokeY>0.012)b.dir=1;else if(b.strokeY-Q6>0.012)b.dir=-1;b.extY=Q6;return}if(b.dir>0){if(Q6>=b.extY)b.extY=Q6;else if(b.extY-Q6>v7.reverse){let M6=b.extY-b.strokeY;if(M==="run"&&M6>=v7.strideMin)o(b,M6,v6);b.dir=-1,b.strokeY=b.extY,b.strokeMs=v6,b.extY=Q6}}else if(Q6<=b.extY)b.extY=Q6;else if(Q6-b.extY>v7.reverse)b.dir=1,b.strokeY=b.extY,b.strokeMs=v6,b.extY=Q6}function N6(b,v6,Q6){let M6=$6(b,v7.flickWindowMs,v6);Y.delete(b.id);let O6=u(b)??null,C6=Math.hypot((b.x-b.startX)*$,b.y-b.startY),G6=v6-b.startMs;if(!Q6){if(M==="run"){if(b.dir>0&&b.extY-b.strokeY>=v7.strideMin)o(b,b.extY-b.strokeY,v6);else if(b.dir<0&&b.strokeY-b.y>=v7.flickMin){let U6=Math.max((v6-b.strokeMs)/1000,0.016),m=(b.strokeY-b.y)/U6,j6=Math.max(Math.hypot(M6.vx*$,M6.vy),0.5*m),d6=Math.hypot(M6.vx,M6.vy)>0.001;if(j6>=v7.flickMinSpeed)A6(j6,d6?M6.vx:b.x-b.startX,d6?M6.vy:b.y-b.startY,v6)}}if(M==="ride"&&b.kind!=="virtual"){let U6=-M6.vy;if(U6>v7.popReleaseV){let m=O6&&O6.kind!=="virtual"?O6:null,j6=m?-$6(m,v7.velWindowMs,v6).vy:0,d6=k.find(($7)=>v6-$7.ms<=v7.popPairMs);if(m?j6>v7.popReleaseV*0.8:d6!==void 0||O6!==null&&O6.kind==="virtual"||e(b))E6((Math.max(U6,j6,d6?.v??0)-v7.popV)/(v7.popVFull-v7.popV)+0.25);else k.push({role:b.role,ms:v6,v:U6})}}if(C6<v7.tapTravel&&G6<v7.tapMs)S({type:"tap",t:J,x:b.x,y:b.y})}if(M==="ride"&&b.role==="front"&&O6)S({type:"pumpRelease",t:J});if(M!=="ride")q();if(h()===0&&!Y.has(X4))Q=!1,S({type:"release",t:J});if(V>=0&&h()===0)V=-1}function e(b){return b.kind==="mouse"}function p(b){let v6=v("front"),Q6=v("back");if(N.count=Y.size,N.front=v6?w6(v6,b):null,N.back=Q6?w6(Q6,b):null,v6&&Q6){N.center.x=(v6.x+Q6.x)/2,N.center.y=(v6.y+Q6.y)/2;let M6=(v6.x-Q6.x)*$,O6=Q6.y-v6.y;N.spread=Math.hypot(M6,O6),N.angle=Math.atan2(M6,O6)}else if(v6||Q6){let M6=v6??Q6;N.center.x=M6.x,N.center.y=M6.y}if(N.steer!==void 0)delete N.steer}function w6(b,v6){let Q6=$6(b,v7.velWindowMs,v6);return{id:b.id,x:b.x,y:b.y,vx:Q6.vx,vy:Q6.vy,startX:b.startX,startY:b.startY,startT:b.startT,force:b.force}}function _6(b){let v6=P.has("ArrowLeft")||P.has("KeyA"),Q6=P.has("ArrowRight")||P.has("KeyD"),M6=P.has("ArrowDown")||P.has("KeyS"),O6=P.has("ArrowUp")||P.has("KeyW"),C6=(Q6?1:0)-(v6?1:0);if(T+=V6(C6-T,-v7.keySteerRate*b,v7.keySteerRate*b),M!=="ride"&&M!=="air"){T=0,z=0,_=!1,j=!1;return}if(M==="ride"){if(_)z=0;_=!1;let j6=(P.has("KeyQ")?1:0)-(P.has("KeyE")?1:0);if(z+=V6(j6*L3.control.maxTrim-z,-v7.keyTrimRate*b,v7.keyTrimRate*b),M6!==j)j=M6,S({type:M6?"pumpPress":"pumpRelease",t:J})}else{let j6=(O6?-1:0)+(M6?1:0);z+=V6(j6*0.1-z,-0.6*b,0.6*b),j=M6}let G6=M==="ride"?!0:_,U6=M==="ride"?!0:_,m=(j6,d6,$7)=>({id:j6,x:d6,y:$7,vx:0,vy:0,startX:d6,startY:$7,startT:J,force:0.5});N.count=G6?U6?2:1:0,N.front=G6&&U6?m(-1,v7.keyFront.x,v7.keyFront.y+z):null,N.back=G6?m(-2,v7.keyBack.x,v7.keyBack.y+z):null,N.center.x=0.5,N.center.y=(v7.keyFront.y+v7.keyBack.y)/2+z,N.spread=v7.keyBack.y-v7.keyFront.y,N.angle=0,N.steer=T}return{get mode(){return M},get activeCount(){return Y.size},setAspect(b){if(Number.isFinite(b)&&b>0.2&&b<6)$=b},down(b){f(b.ms);let v6=b.kind??"touch";if(v6==="touch"&&(b.size??0)>v7.palmPx){X.add(b.id);return}let Q6=Y.get(b.id);if(Q6)N6(Q6,b.ms,!0);if(v6==="mouse"){for(let d6 of[...Y.values()])if(d6.kind==="mouse")N6(d6,b.ms,!0)}else q();if(h()>=2){X.add(b.id);return}X.delete(b.id);let M6=r(b.id,v6,b.x,b.y,b.ms);if(b.pressure&&b.pressure>0)M6.force=b.pressure;let O6=u(M6)??[...Y.values()][0]??null;Y.set(b.id,M6);let C6=v6==="mouse"?b.shift?"back":"front":null;g(M6,C6);let G6=v6==="mouse"&&(M==="mount"||M==="ride"||M==="air"),U6=Y.size===2;if(G6)x(M6);let m=v("front"),j6=v("back");if(M==="mount")if(m&&j6){if(!B)B=!0,S({type:"mountPlace",t:J,front:y(m),back:y(j6)});V=-1}else V=b.ms;else if(M==="air"){if(m&&j6)S({type:"land",t:J,front:y(m),back:y(j6)})}else if(M==="ride"){if(m&&j6&&M6.role==="front"){if(v6==="mouse"?U6||O6!==null:O6!==null&&b.ms-O6.startMs>=v7.pumpBackHeldMs)S({type:"pumpPress",t:J})}}},move(b){f(b.ms);let v6=Y.get(b.id);if(!v6)return;d(v6,b),X6(v6,b.ms)},up(b){f(b.ms);let v6=Y.get(b.id);if(!v6){X.delete(b.id);return}if(b.x!==v6.x||b.y!==v6.y)d(v6,b),X6(v6,b.ms);N6(v6,b.ms,!1)},cancel(b,v6){f(v6);let Q6=Y.get(b);if(!Q6){X.delete(b);return}N6(Q6,v6,!0)},cancelAll(b){f(b);for(let v6 of[...Y.values()])if(v6.kind!=="virtual")N6(v6,b,!0);q(),X.clear(),P.clear(),Q=!1},key(b,v6,Q6){if(!(b==="ArrowLeft"||b==="ArrowRight"||b==="ArrowUp"||b==="ArrowDown"||b==="KeyA"||b==="KeyD"||b==="KeyW"||b==="KeyS"||b==="Space"||b==="Enter"||b==="KeyR"||b==="KeyQ"||b==="KeyE"))return!1;if(f(Q6),!v6)return P.delete(b),!0;if(P.has(b))return!0;P.add(b),A=!0;let O6=b==="ArrowDown"||b==="KeyS",C6=b==="ArrowUp"||b==="KeyW";switch(M){case"run":if(O6)o(null,v7.strideFull,Q6,L=L==="L"?"R":"L");else if(C6)A6(v7.keyThrowSpeed,0,-v7.keyThrowSpeed,Q6);break;case"mount":if(b==="Space"&&!B)B=!0,S({type:"mountPlace",t:J,front:{...v7.keyFront},back:{...v7.keyBack}});break;case"ride":if(C6||b==="Space")E6(0.85);break;case"air":if((b==="Space"||O6)&&!_)_=!0,S({type:"land",t:J,front:{...v7.keyFront},back:{...v7.keyBack}});break;case"ui":if(b==="Enter"||b==="KeyR"||b==="Space")S({type:"tap",t:J,x:0.5,y:0.5});break}return!0},poll(b,v6){let Q6=V6(b-J,0,0.25);J=b,Z+=Q6*1000*0.999;let M6=vH(v6);if(M6!==M){if(M6==="run"){H=-1e9,G=0,W=null,E=!1,C=!1,R=Z;for(let C6 of Y.values())C6.dir=0,C6.strokeY=C6.extY=C6.y,C6.strokeMs=Z}if(M6==="mount")B=!1,V=-1;if(M6==="run"||M6==="ui"||M6==="mount")q();if(M6==="air")_=!1;M=M6}if(M==="run"&&C&&Z-U>700)C=!1;if(M==="mount"&&!B&&V>=0&&Z-V>=v7.mountSoloMs){let C6=[...Y.values()].find((G6)=>G6.kind!=="virtual");if(C6)B=!0,S({type:"mountPlace",t:b,front:y(C6),back:y(C6)});V=-1}if(M==="ride"&&Y.size===2&&Z-O>=v7.popCooldownMs){let C6=1/0,G6=1/0,U6=0;for(let m of Y.values()){if(m.kind==="virtual")continue;U6++;let j6=$6(m,v7.velWindowMs,Z);C6=Math.min(C6,-j6.vy);let d6=m.y;for(let $7 of m.hist)if(Z-$7.ms<=220&&$7.y>d6)d6=$7.y;G6=Math.min(G6,d6-m.y)}if(U6>0&&C6>v7.popV&&G6>=v7.popTravel)E6((C6-v7.popV)/(v7.popVFull-v7.popV)+0.25)}for(let C6=k.length-1;C6>=0;C6--)if(Z-k[C6].ms>v7.popPairMs)k.splice(C6,1);if(p(Z),A&&h()===0&&!Y.has(X4))_6(Q6);let O6=K;K=[];for(let C6 of O6)C6.t=b;return{pair:N,events:O6}}}}var VK=(D)=>{let $=yH(),Y=D.getBoundingClientRect(),X=()=>{Y=D.getBoundingClientRect(),$.setAspect(Y.width/Math.max(Y.height,1))};X(),D.style.touchAction="none";let N=(R)=>({id:R.pointerId,x:V6((R.clientX-Y.left)/Math.max(Y.width,1),0,1),y:V6((R.clientY-Y.top)/Math.max(Y.height,1),0,1),ms:R.timeStamp,kind:R.pointerType==="mouse"?"mouse":R.pointerType==="pen"?"pen":"touch",size:Math.max(R.width||0,R.height||0),shift:R.shiftKey,pressure:R.pointerType==="mouse"?0:R.pressure});function K(R){if(R.pointerType==="mouse"&&R.button!==0)return;R.preventDefault(),X();try{D.setPointerCapture(R.pointerId)}catch{}$.down(N(R))}function M(R){if(R.pointerType==="mouse"&&R.buttons===0)return;R.preventDefault();let C=typeof R.getCoalescedEvents==="function"?R.getCoalescedEvents():[];if(C.length>1)for(let U of C)$.move(N(U));else $.move(N(R))}function J(R){R.preventDefault(),$.up(N(R))}function Z(R){$.cancel(R.pointerId,R.timeStamp)}function Q(){$.cancelAll(performance.now())}function H(){if(document.hidden)Q()}let G=(R)=>R instanceof HTMLElement&&(R.isContentEditable||/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(R.tagName));function W(R){if(R.metaKey||R.ctrlKey||R.altKey||G(R.target))return;if($.key(R.code,!0,R.timeStamp))R.preventDefault()}function E(R){$.key(R.code,!1,R.timeStamp)}let F={passive:!1};return D.addEventListener("pointerdown",K,F),D.addEventListener("pointermove",M,F),D.addEventListener("pointerup",J,F),D.addEventListener("pointercancel",Z,F),D.addEventListener("lostpointercapture",Z,F),window.addEventListener("resize",X),window.addEventListener("blur",Q),document.addEventListener("visibilitychange",H),window.addEventListener("keydown",W,F),window.addEventListener("keyup",E,F),{kind:"touch",poll:(R,C)=>$.poll(R,C),dispose(){D.removeEventListener("pointerdown",K,F),D.removeEventListener("pointermove",M,F),D.removeEventListener("pointerup",J,F),D.removeEventListener("pointercancel",Z,F),D.removeEventListener("lostpointercapture",Z,F),window.removeEventListener("resize",X),window.removeEventListener("blur",Q),document.removeEventListener("visibilitychange",H),window.removeEventListener("keydown",W,F),window.removeEventListener("keyup",E,F)}}};function IK(D,$){try{let Y=globalThis.localStorage?.getItem(D);if(Y)return{...$,...JSON.parse(Y)}}catch{}return{...$}}function AK(D,$){try{globalThis.localStorage?.setItem(D,JSON.stringify($))}catch{}}var V$=IK("skimline.settings.v1",{music:!0,sfx:!0,controls:!1}),YD=IK("skimline.skills.v1",{swipe:0,flick:0,place:0,pump:0,land:0,steer:0,jump:0,hold:0,face:0,spin:0,curl:0,stall:0,drive:0,tube:0}),C8=new Set,c3={get(){return V$},set(D){Object.assign(V$,D),AK("skimline.settings.v1",V$);for(let $ of C8)$(V$)},subscribe(D){return C8.add(D),()=>C8.delete(D)},skill(D){return YD[D]??0},learnt(D){return(YD[D]??0)>=3},practised(D){YD[D]=Math.min(99,(YD[D]??0)+1),AK("skimline.skills.v1",YD)}};var zK=0.9,kK=1,TK=0.28,bH=84,A$=(D)=>440*2**((D-69)/12);function hH(D){let $=Math.floor(D.sampleRate*3),Y=q3(6033681),X=()=>D.createBuffer(1,$,D.sampleRate),N=X(),K=X(),M=X(),J=N.getChannelData(0),Z=K.getChannelData(0),Q=M.getChannelData(0),H=0,G=0,W=0,E=0,F=0,R=0,C=0,U=0;for(let V=0;V<$;V++){let O=Y()*2-1;J[V]=O*0.9,H=0.99886*H+O*0.0555179,G=0.99332*G+O*0.0750759,W=0.969*W+O*0.153852,E=0.8665*E+O*0.3104856,F=0.55*F+O*0.5329522,R=-0.7616*R-O*0.016898,Z[V]=(H+G+W+E+F+R+C+O*0.5362)*0.11,C=O*0.115926,U=(U+0.02*O)/1.02,Q[V]=U*3.5}let B=Math.floor(D.sampleRate*0.05);for(let V of[J,Z,Q])for(let O=0;O<B;O++){let k=O/B;V[O]=V[O]*k+V[$-B+O]*(1-k)}return{white:N,pink:K,brown:M}}function xH(D,$,Y){let X=Math.floor(D.sampleRate*$),N=D.createBuffer(2,X,D.sampleRate),K=q3(518119);for(let M=0;M<2;M++){let J=N.getChannelData(M);for(let Z=0;Z<X;Z++){let Q=Z/X,H=1+0.35*Math.sin(Z*0.0105+M)*Math.exp(-Q*9);J[Z]=(K()*2-1)*(1-Q)**Y*H*0.6}}return N}function gH(D,$){let{white:Y,pink:X,brown:N}=hH(D),K=q3(658704),M=D.createGain();M.gain.value=zK;let J=D.createDynamicsCompressor();J.threshold.value=-8,J.knee.value=4,J.ratio.value=20,J.attack.value=0.002,J.release.value=0.2;let Z=D.createGain();Z.gain.value=0.92,M.connect(J).connect(Z).connect($);let Q=D.createGain();Q.gain.value=kK,Q.connect(M);let H=D.createGain();H.gain.value=TK;let G=D.createBiquadFilter();G.type="lowpass",G.frequency.value=3800,G.Q.value=0.4,H.connect(G).connect(M);let W=D.createConvolver();W.buffer=xH(D,2.2,3.2);let E=D.createGain();E.gain.value=0.5,W.connect(E);let F=D.createGain();F.gain.value=0.35,F.connect(W),E.connect(H);let R=D.createGain();R.gain.value=1;let C=D.createConvolver();C.buffer=W.buffer;let U=D.createGain();U.gain.value=0.35,R.connect(C).connect(U).connect(Q);let B=(Q6,M6)=>{if(!Q6)return M6;let O6=D.createStereoPanner();return O6.pan.value=V6(Q6,-1,1),O6.connect(M6),O6};function V(Q6,M6){let O6=D.createBufferSource();O6.buffer=M6.buf??Y,O6.playbackRate.value=M6.rate??1;let C6=D.createBiquadFilter();C6.type=M6.type??"bandpass",C6.Q.value=M6.q??0.9;let G6=M6.attack??0.004,U6=Q6+G6+M6.decay;if(C6.frequency.setValueAtTime(M6.f0,Q6),M6.f1!==void 0)C6.frequency.exponentialRampToValueAtTime(Math.max(20,M6.f1),U6);let m=D.createGain();m.gain.setValueAtTime(0.0001,Q6),m.gain.linearRampToValueAtTime(M6.gain,Q6+G6),m.gain.exponentialRampToValueAtTime(0.0001,U6),O6.connect(C6).connect(m).connect(B(M6.pan??0,M6.dest??Q));let j6=K()*(O6.buffer.duration-0.1-Math.min(2.5,M6.decay+G6));O6.start(Q6,Math.max(0,j6)),O6.stop(U6+0.05)}function O(Q6,M6){let O6=D.createOscillator();O6.type=M6.type??"sine",O6.frequency.setValueAtTime(M6.f0,Q6);let C6=M6.attack??0.003,G6=Q6+C6+M6.decay;if(M6.f1!==void 0)O6.frequency.exponentialRampToValueAtTime(Math.max(10,M6.f1),G6);if(M6.detune)O6.detune.value=M6.detune;let U6=D.createGain();U6.gain.setValueAtTime(0.0001,Q6),U6.gain.linearRampToValueAtTime(M6.gain,Q6+C6),U6.gain.exponentialRampToValueAtTime(0.0001,G6);let m=U6;if(M6.lp){let j6=D.createBiquadFilter();j6.type="lowpass",j6.frequency.value=M6.lp,U6.connect(j6),m=j6}O6.connect(U6),m.connect(B(M6.pan??0,M6.dest??Q)),O6.start(Q6),O6.stop(G6+0.05)}let k=(Q6,M6)=>{let O6=D.createBufferSource();return O6.buffer=Q6,O6.loop=!0,O6.start(0,M6),O6},P=(Q6,M6,O6=0.7)=>{let C6=D.createBiquadFilter();return C6.type=Q6,C6.frequency.value=M6,C6.Q.value=O6,C6},L=(Q6=0)=>{let M6=D.createGain();return M6.gain.value=Q6,M6},A=P("lowpass",320,0.5),T=L();k(N,0.3).connect(A).connect(T).connect(Q);let z=[],_=[];for(let Q6 of[-1,1]){let M6=P("bandpass",900,0.55),O6=L();k(X,Q6<0?0.2:1.7).connect(M6).connect(O6).connect(B(Q6*0.55,Q)),z.push(M6),_.push(O6)}let j=P("highpass",1500,0.6),f=P("bandpass",3200,0.8),S=L();k(Y,0.9).connect(j).connect(f).connect(S).connect(Q);let h=P("bandpass",1500,2.2),v=L();k(Y,2.1).connect(h).connect(v).connect(Q);let u=0.12;function $6(Q6,M6){let O6=0.5+0.3*Math.sin(M6*2*Math.PI/7.3)+0.2*Math.sin(M6*2*Math.PI/11.9+1.3),C6=V6(Q6.surf,0,1);T.gain.setTargetAtTime(0.32*(0.45+0.55*C6)*(0.75+0.25*O6),M6,0.4);for(let G6=0;G6<2;G6++){let U6=G6===0?O6:0.5+0.3*Math.sin(M6*2*Math.PI/8.1+2)+0.2*Math.sin(M6*2*Math.PI/13.7);_[G6].gain.setTargetAtTime(0.16*(0.3+0.7*C6)*(0.35+0.65*U6),M6,0.35),z[G6].frequency.setTargetAtTime(600+900*Q6.near+500*U6,M6,0.5)}S.gain.setTargetAtTime(0.22*V6(Q6.hiss,0,1),M6,u),f.frequency.setTargetAtTime(2200+2600*V6(Q6.hissTone,0,1),M6,u),v.gain.setTargetAtTime(0.3*V6(Q6.carve,0,1),M6,0.06),h.frequency.setTargetAtTime(1200+3000*V6(Q6.edge,0,1),M6,0.06)}function d(Q6,M6,O6={}){let C6=O6.volume??1,G6=O6.pan??0,U6=O6.rate??1,m=V6(O6.size??0.6,0,1),j6=0.94+K()*0.12;switch(Q6){case"footstep":V(M6,{type:"lowpass",f0:900*j6,f1:280,q:0.6,decay:0.08,gain:0.32*C6,pan:G6}),O(M6,{f0:105*j6*U6,f1:55,decay:0.07,gain:0.22*C6,pan:G6});break;case"stepWet":V(M6,{f0:1300*j6,f1:700,q:1.1,decay:0.07,gain:0.34*C6,pan:G6}),V(M6+0.01,{type:"highpass",f0:3200*j6,q:0.5,attack:0.01,decay:0.16,gain:0.12*C6,pan:G6}),O(M6,{f0:140*j6,f1:70,decay:0.05,gain:0.18*C6,pan:G6});break;case"throw":V(M6,{f0:500,f1:2200,q:1.3,attack:0.07,decay:0.18,gain:0.28*C6,pan:G6});break;case"boardSlap":V(M6,{f0:1700*j6,q:0.8,attack:0.002,decay:0.09,gain:0.75*C6,pan:G6}),O(M6,{type:"triangle",f0:230*j6,f1:85,decay:0.08,gain:0.38*C6,pan:G6}),V(M6+0.02,{type:"highpass",f0:2400,attack:0.02,decay:0.5,gain:0.2*C6,pan:G6});break;case"shhhk":V(M6,{f0:3400*j6,f1:1700,q:0.9,attack:0.03,decay:0.38,gain:0.34*C6,pan:G6});break;case"spray":V(M6,{type:"highpass",f0:3800*j6,q:0.4,attack:0.03,decay:0.25+0.3*m,gain:0.16*C6*(0.4+m),pan:G6});break;case"splash":V(M6,{type:"lowpass",f0:5200,f1:1100,q:0.6,attack:0.006,decay:0.3+0.45*m,gain:0.42*C6*(0.4+0.6*m),pan:G6}),V(M6+0.03,{type:"highpass",f0:2800,attack:0.02,decay:0.4+0.4*m,gain:0.15*C6*m,pan:G6});break;case"pop":O(M6,{f0:130,f1:300,attack:0.01,decay:0.13,gain:0.32*C6,pan:G6}),V(M6,{f0:1100,f1:3800,q:0.9,attack:0.02,decay:0.28,gain:0.3*C6,pan:G6});break;case"mount":O(M6,{f0:110*j6,f1:50,decay:0.16,gain:0.55*C6,pan:G6}),V(M6,{type:"lowpass",f0:900,f1:300,decay:0.1,gain:0.35*C6,pan:G6}),V(M6+0.015,{type:"highpass",f0:2600,attack:0.01,decay:0.3,gain:0.14*C6,pan:G6});break;case"land":O(M6,{f0:95,f1:42,decay:0.18+0.1*m,gain:(0.35+0.3*m)*C6,pan:G6}),V(M6,{type:"lowpass",f0:3600,f1:600,q:0.6,attack:0.004,decay:0.45+0.3*m,gain:(0.35+0.3*m)*C6,pan:G6}),V(M6+0.04,{type:"highpass",f0:3000,attack:0.02,decay:0.6,gain:0.18*C6,pan:G6});break;case"pumpWhump":O(M6,{f0:75,f1:55,attack:0.02,decay:0.12,gain:0.18*C6,pan:G6});break;case"wipeout":V(M6,{type:"lowpass",f0:4200,f1:260,q:0.5,attack:0.015,decay:1.4,gain:0.7*C6,pan:G6}),O(M6,{f0:70,f1:32,decay:0.55,gain:0.5*C6,pan:G6});for(let d6=0;d6<5;d6++){let $7=M6+0.35+d6*0.09+K()*0.05,h6=380+K()*420;O($7,{f0:h6,f1:h6*1.8,decay:0.05,gain:0.05*C6,pan:G6,lp:1800})}break;case"waveCrash":{let d6=1.4+1.8*m;V(M6,{type:"lowpass",f0:2600+1600*m,f1:650,q:0.5,attack:0.18,decay:d6,gain:0.5*C6*(0.4+0.6*m),pan:G6}),V(M6+0.05,{buf:N,type:"lowpass",f0:240,q:0.6,attack:0.3,decay:d6*1.1,gain:0.6*C6*m,pan:G6*0.5}),V(M6+0.12,{type:"highpass",f0:3500,attack:0.1,decay:d6*0.7,gain:0.1*C6*m,pan:-G6*0.4});break}case"uiTap":O(M6,{f0:1250,decay:0.035,gain:0.12*C6}),O(M6+0.012,{f0:1870,decay:0.03,gain:0.06*C6});break;case"callout":V(M6,{f0:900,f1:4200,q:1.2,attack:0.05,decay:0.12,gain:0.12*C6}),O(M6+0.04,{type:"triangle",f0:1568,decay:0.08,gain:0.07*C6});break;case"perfect":{[64,68,71,75,78,83].forEach(($7,h6)=>{let X7=M6+h6*0.028;for(let[s6,M7,Y7]of[["triangle",-6,0.075],["sine",7,0.06]])O(X7,{type:s6,f0:A$($7),detune:M7,attack:0.006,decay:0.95-h6*0.06,gain:Y7*C6,lp:5200}),O(X7,{type:s6,f0:A$($7),detune:M7,attack:0.006,decay:0.9,gain:Y7*0.8*C6,dest:R})});break}}}let r=[{root:40,tones:[52,56,59,63]},{root:37,tones:[49,52,56,59]},{root:33,tones:[45,49,52,56]},{root:35,tones:[47,51,54,57]}],q=[64,66,68,71,73,76,78,80],x=[[0,1,2,3,2,1,2,3],[0,2,1,3,0,2,3,2],[0,-1,2,-1,3,2,-1,1],[0,1,2,1,3,1,2,1]],g=q3(20863),y=60/bH/2,o=0,A6=0,E6=x[0],X6=!1,N6=H;function e(Q6,M6,O6,C6=2600){let G6=A$(M6),U6=D.createBiquadFilter();U6.type="lowpass",U6.Q.value=2.2,U6.frequency.setValueAtTime(C6,Q6),U6.frequency.exponentialRampToValueAtTime(420,Q6+0.35);let m=D.createGain();m.gain.setValueAtTime(0.0001,Q6),m.gain.linearRampToValueAtTime(O6,Q6+0.004),m.gain.exponentialRampToValueAtTime(0.0001,Q6+0.9),U6.connect(m),m.connect(N6),m.connect(F);for(let[j6,d6,$7]of[["sawtooth",-5+g()*4,0.6],["square",4+g()*4,0.35]]){let h6=D.createOscillator();h6.type=j6,h6.frequency.value=G6,h6.detune.value=d6;let X7=D.createGain();X7.gain.value=$7,h6.connect(X7).connect(U6),h6.start(Q6),h6.stop(Q6+0.95)}}function p(Q6,M6,O6){O(Q6,{type:"triangle",f0:A$(M6),attack:0.01,decay:O6,gain:0.42,dest:N6,lp:600})}function w6(Q6,M6){e(Q6,M6,0.22,3600),e(Q6+y*0.5,M6,0.12,3000)}function _6(Q6,M6=0.5){O(Q6,{f0:120,f1:42,attack:0.002,decay:0.22,gain:M6,dest:N6})}function n6(Q6){V(Q6,{f0:1900,q:3,decay:0.05,gain:0.22,dest:N6}),O(Q6,{type:"triangle",f0:820,decay:0.03,gain:0.08,dest:N6})}function b(Q6,M6){V(Q6,{type:"highpass",f0:6500,q:0.6,attack:0.012,decay:0.05,gain:M6?0.1:0.06,dest:N6})}function v6(Q6){let M6=Math.floor(o/8)%r.length,O6=o%8,C6=r[M6],G6=O6%2===1?Q6+y*0.16:Q6;if(O6===0){if(g()<0.35)E6=x[Math.floor(g()*x.length)];if(M6%2===0)X6=g()<0.55}let U6=E6[O6];if(U6>=0)e(G6,C6.tones[U6]+12,O6===0?0.2:0.13);if(O6===0)p(Q6,C6.root,y*3);if(O6===3)p(G6,C6.root+12,y*0.9);if(O6===4)p(Q6,C6.root+7,y*2.5);if(O6===0||O6===5)_6(G6,O6===0?0.5:0.35);if(O6===2||O6===6)n6(Q6);if(b(G6,O6%2===0),X6&&(O6===1||O6===4||O6===6)&&g()<0.6)w6(G6,q[Math.floor(g()*q.length)]);o++}return{ctx:D,sfxBus:Q,musicBus:H,master:M,cue:d,beds:$6,scheduleMusic(Q6,M6){if(M6!==void 0&&A6<M6)A6=M6+0.05;let O6=0;while(A6<Q6&&O6++<64)v6(A6),A6+=y},resetMusicClock(Q6){A6=Q6,o=0}}}var uH={perfect:0.35,good:0.5,sketchy:0.8,bad:1};function SK(){let D=null,$=null,Y=!1,X=c3.get().music,N=c3.get().sfx,K=!1,M=null,J=45,Z=0.3,Q=0,H=0,G=!1,W=()=>!!D&&D.state==="running";function E(){if(!$||!D)return;let O=D.currentTime;$.master.gain.setTargetAtTime(Y?0:zK,O,0.05),$.sfxBus.gain.setTargetAtTime(N?kK:0,O,0.05),$.musicBus.gain.setTargetAtTime(X?TK:0,O,0.3)}c3.subscribe((O)=>{if(X=O.music,N=O.sfx,X&&D)$?.resetMusicClock(D.currentTime+0.1);E()});function F(){if(D)return D;let O=window.AudioContext??window.webkitAudioContext;if(!O)return null;try{let k=navigator;if(k.audioSession)k.audioSession.type="ambient"}catch{}return D=new O({latencyHint:"interactive"}),$=gH(D,D.destination),E(),D}let R=(O)=>{if(O.target instanceof Element&&O.target.closest("#hud button"))V.play("uiTap")};document.addEventListener("click",R,!0);let C=()=>{if(!D)return;if(document.hidden)D.suspend().catch(()=>{});else if(!K)D.resume().catch(()=>{})};document.addEventListener("visibilitychange",C),window.addEventListener("pagehide",C);let U=()=>{if(D&&D.state!=="running"&&!K&&!document.hidden)V.unlock()};window.addEventListener("pointerup",U,!0),window.addEventListener("touchend",U,!0);function B(O,k,P){let L=$,A=k.rider.pos.x,T=(z)=>V6(-(z-A)/25,-0.8,0.8);switch(O.type){case"footstep":{let z=O.pos.z>-1.5;L.cue(z?"stepWet":"footstep",P,{volume:0.8,pan:O.foot==="left"?-0.12:0.12});break}case"judgement":if(O.what==="throw")L.cue("throw",P,{volume:0.9}),L.cue("boardSlap",P+0.14,{volume:O.grade==="perfect"?1:0.8});else if(O.what==="mount")L.cue("mount",P,{volume:O.grade==="bad"||O.grade==="sketchy"?1:0.85});if(O.grade==="perfect")L.cue("perfect",P+0.06,{volume:0.9});break;case"score":if(O.kind!=="distance"&&O.label)L.cue("callout",P+0.02,{volume:0.8});break;case"splash":if(O.kind==="rail")L.cue("spray",P,{size:O.intensity,pan:T(O.pos.x)});else if(O.kind==="lip")L.cue("spray",P,{size:1,volume:1.2,pan:T(O.pos.x)});else if(O.kind==="board")L.cue("shhhk",P,{volume:0.4+0.6*O.intensity});break;case"launch":L.cue("pop",P);break;case"land":L.cue("land",P,{size:uH[O.grade]});break;case"wipeout":L.cue("wipeout",P);break;case"pump":if(O.down)L.cue("pumpWhump",P);break;case"waveBreak":{J=O.pos.z;let z=V6(O.size/2,0.15,1);Z=Math.min(1,Z+0.25*z);let _=Math.hypot(O.pos.x-k.rider.pos.x,O.pos.z-k.rider.pos.z),j=V6(1.15-_/70,0.15,1);L.cue("waveCrash",P,{size:z,volume:j,pan:T(O.pos.x)});break}default:break}}let V={unlock(){let O=F();if(!O)return Promise.resolve();if(O.state==="running")return Promise.resolve();return M??=(async()=>{try{let k=O.createBuffer(1,1,O.sampleRate),P=O.createBufferSource();P.buffer=k,P.connect(O.destination),P.start(0),await O.resume()}catch{}finally{M=null}})(),M},update(O,k){if(!D||!$||!W())return;let P=D.currentTime;if(!G)G=!0,$.resetMusicClock(P+0.15);for(let q of k.events)B(q,O,P);let L=Math.max(0,Math.min(0.1,P-H));H=P,Z=Math.max(0.25,Z-L*0.03);let A=O.board,T=O.rider.pos.z,z=V6(1-Math.abs(J-T)/70,0,1),_=A.attach==="ridden"&&!A.airborne,j=A.attach==="free"&&A.speed>0.5,f=A.depth>0.005,S=V6(A.speed/12,0,1),h=_||j?S*(f?1:0.45)*(j?0.7:1):0,v=Math.abs(A.edge),u=Math.abs(A.edge-Q)/Math.max(L,0.008333333333333333);Q=A.edge;let $6=_?V6(v*S*1.2+u*0.08,0,1):0,d=O.run.phase,r=V6(Z*(0.55+0.45*z)+(d==="summary"?-0.1:0),0,1);if($.beds({surf:r,near:z,hiss:h,hissTone:S,carve:$6,edge:v},P),X)$.scheduleMusic(P+0.3,P)},play(O,k){if(!$||!D||!W())return;$.cue(O,D.currentTime,{volume:k?.volume,pan:k?.pan,rate:k?.rate})},setMuted(O){Y=O,E()},setMusic(O){c3.set({music:O})},suspend(){K=!0,D?.suspend().catch(()=>{})},resume(){if(K=!1,D&&!document.hidden)D.resume().then(()=>$?.resetMusicClock(D.currentTime+0.1)).catch(()=>{})},dispose(){document.removeEventListener("click",R,!0),document.removeEventListener("visibilitychange",C),window.removeEventListener("pagehide",C),window.removeEventListener("pointerup",U,!0),window.removeEventListener("touchend",U,!0),D?.close().catch(()=>{}),D=null,$=null}};return V}var XD=(D)=>void D?.catch(()=>{});function mH(){let D=globalThis.Capacitor,$=D?.Plugins?.Haptics;if(!$||!D?.isNativePlatform?.())return null;let Y={light:"LIGHT",medium:"MEDIUM",heavy:"HEAVY"},X={success:"SUCCESS",warning:"WARNING",error:"ERROR"};return{name:"capacitor",impact:(N)=>XD($.impact({style:Y[N]})),notify:(N)=>XD($.notification({type:X[N]})),selection:()=>{XD($.selectionStart()),XD($.selectionChanged()),XD($.selectionEnd())}}}function pH(){let D=typeof navigator<"u"?navigator:null;if(!D||typeof D.vibrate!=="function")return null;let $=(Y)=>{try{D.vibrate(Y)}catch{}};return{name:"vibrate",impact:(Y)=>$(Y==="light"?8:Y==="medium"?16:32),notify:(Y)=>$(Y==="success"?[10,40,18]:Y==="warning"?[20,60,20]:[40,50,40]),selection:()=>$(4)}}var lH={name:"none",impact(){},notify(){},selection(){}};function dH(){return mH()??pH()??lH}var cH=45;function jK(){let D=null,$=-1e9,Y=1,X=()=>D&&D.name!=="none"?D:D=dH(),N=(M=!1)=>{let J=typeof performance<"u"?performance.now():0;if(!M&&J-$<cH)return!1;return $=J,!0},K={impact(M){if(N(M==="heavy"))X().impact(M)},notify(M){if(N(!0))X().notify(M)},selection(){if(N())X().selection()},update(M,J){if(J.frozen||J.paused){Y=M.score.multiplier;return}for(let Z of J.events)switch(Z.type){case"judgement":if(Z.grade==="perfect")K.notify("success");else if(Z.what==="mount")K.impact(Z.grade==="good"?"medium":"heavy");else if(Z.what==="throw")K.impact("light");break;case"launch":K.impact("light");break;case"land":K.impact(Z.grade==="perfect"||Z.grade==="good"?"medium":"heavy");break;case"wipeout":K.notify("error");break;case"pump":if(Z.down)K.selection();break;case"reset":Y=M.score.multiplier;break;default:break}if(M.score.multiplier>Y)K.impact("light");Y=M.score.multiplier}};return K}var u7=(D)=>D<0?0:D>1?1:D,I$=(D)=>1-(1-u7(D))**3,T0=(D)=>{let $=u7(D);return $<0.5?4*$*$*$:1-(-2*$+2)**3/2},B8=(D,$=1.9)=>{let Y=u7(D)-1;return 1+($+1)*Y*Y*Y+$*Y*Y};var R3={x:50,y:48},B3={x:50,y:104},nH=`<svg viewBox="0 0 100 150" aria-hidden="true">
  <g class="c-board">
    <path class="c-deck" d="M50 12C76 12 86 42 86 76C86 114 74 138 50 138C26 138 14 114 14 76C14 42 24 12 50 12Z"
      fill="rgba(10,34,58,0.42)" stroke="#fff" stroke-width="2.6"/>
    <path d="M50 22V128" stroke="rgba(255,255,255,0.22)" stroke-width="1.6" stroke-dasharray="3 4"/>
    <circle cx="${R3.x}" cy="${R3.y}" r="10" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.55)" stroke-width="1.6" stroke-dasharray="3 2.5"/>
    <circle cx="${B3.x}" cy="${B3.y}" r="10" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.55)" stroke-width="1.6" stroke-dasharray="3 2.5"/>
    <text x="64" y="${R3.y+3}" font-size="9" font-weight="800" font-style="italic" fill="#9fdcff">F</text>
    <text x="64" y="${B3.y+3}" font-size="9" font-weight="800" font-style="italic" fill="#fff" opacity="0.8">B</text>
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
</svg>`;function F8(D,$){let Y=document.createElement("div");Y.className=`hud-coach ${$}`,Y.innerHTML=nH;let X=document.createElement("div");X.className="c-cap ink-sm",Y.appendChild(X),D.appendChild(Y);let N=(P)=>Y.querySelector(P),K=N(".c-board"),M=N(".c-ghostF"),J=N(".c-ghostB"),Z=N(".c-liveF"),Q=N(".c-liveB"),H=N(".c-liveDrag"),G=N(".c-streak"),W=N(".c-flash"),E=new Map,F=(P,L,A)=>{let T=E.get(P);if(!T)E.set(P,T=new Map);if(T.get(L)===A)return;T.set(L,A),P.setAttribute(L,A)},R=(P)=>P.toFixed(2),C="",U="",B=(P,L,A,T,z)=>{F(P,"transform",`translate(${R(L)} ${R(A)}) scale(${R(T)})`),F(P,"opacity",R(z))},V=(P,L,A,T=1,z=1)=>{F(K,"transform",`translate(${R(L)} ${R(A)}) rotate(${R(P)} 50 75) translate(50 ${B3.y+30}) scale(${R(T)} ${R(T*z)}) translate(-50 ${-(B3.y+30)})`)},O=(P,L,A,T)=>{let z=L*Math.PI/180,_=P.x-50,j=P.y-75;return{x:50+_*Math.cos(z)-j*Math.sin(z)+A,y:75+_*Math.sin(z)+j*Math.cos(z)+T}};function k(P,L,A,T,z,_){let j=R(A);if(j!==U)Y.style.setProperty("opacity",j),Y.style.setProperty("visibility",A>0.01?"visible":"hidden"),U=j;if(_!==C)X.textContent=_,C=_,Y.classList.toggle("two",_.includes(`
`));if(A<=0.01)return;let f=!!T&&T.count>=2,S=!!T&&T.count>0,h=S?0.3:1,v=0,u=0,$6=0,d=1,r=1,q={x:R3.x,y:R3.y,s:1,op:0},x={x:B3.x,y:B3.y,s:1,op:0},g=null;switch(P){case"swipe":{let X6=Math.floor(L/0.85),N6=L%0.85/0.85,e=X6%2===0?38:62,p=T0(u7((N6-0.12)/0.6)),w6=u7(N6/0.12)*(1-u7((N6-0.8)/0.2)),_6=30+90*p;q={x:e,y:_6,s:1,op:w6},g={x:e,y0:30,y1:_6,op:w6*0.8},d=0.94;break}case"flick":{let X6=L%1.4/1.4,N6=I$(u7((X6-0.35)/0.15)),e=u7(X6/0.1)*(1-u7((X6-0.62)/0.12)),p=122-100*N6;q={x:50,y:p,s:N6<0.01?0.88:1,op:e},g={x:50,y0:122,y1:p,op:e*0.8},$6=-26*I$(u7((X6-0.42)/0.3)),d=1-0.18*u7((X6-0.42)/0.3);break}case"place":case"land":case"title":{let E6=P==="title"?2.6:1.9,X6=L%E6,N6=B8(X6/0.3,1.6),e=B8((X6-0.18)/0.3,1.6),p=1-u7((X6-(E6-0.3))/0.3);x={x:B3.x,y:B3.y,s:1.9-0.9*N6,op:u7(X6/0.1)*p},q={x:R3.x,y:R3.y,s:1.9-0.9*e,op:u7((X6-0.18)/0.1)*p};let w6=u7((X6-0.4)/0.25);if(d=1+0.05*Math.sin(w6*Math.PI),P==="title"){let _6=u7((X6-0.75)/1.4);v=16*Math.sin(_6*Math.PI*2)*(1-u7((X6-2.1)/0.3));let n6=O(R3,v,0,0),b=O(B3,v,0,0);q={...q,x:n6.x,y:n6.y},x={...x,x:b.x,y:b.y}}break}case"steer":{let X6=Math.floor(L/1.3)%4,N6=L%1.3/1.3,e=T0(u7(N6/0.4))*(1-T0(u7((N6-0.7)/0.3))),p=X6%2===0?1:-1;if(X6<2)v=p*24*e;else u=p*14*e;let w6=O(R3,v,u,0),_6=O(B3,v,u,0);q={x:w6.x,y:w6.y,s:1,op:u7(L/0.2)},x={x:_6.x,y:_6.y,s:1,op:u7(L/0.2)};break}case"pump":{let X6=L%0.8/0.8,N6=X6<0.25?I$(X6/0.25):1-T0((X6-0.25)/0.55);r=1-0.07*N6;let e={x:R3.x,y:B3.y+30-(B3.y+30-R3.y)*r};q={x:e.x,y:e.y,s:1.3-0.35*N6,op:0.45+0.55*N6},x={x:B3.x,y:B3.y,s:1,op:1};break}case"jump":{let X6=L%1.3/1.3,N6=I$(u7((X6-0.3)/0.14)),e=1-u7((X6-0.55)/0.15),p=u7((X6-0.85)/0.15);q={x:R3.x,y:R3.y-30*N6*(1-p),s:1,op:Math.max(e,p)},x={x:B3.x,y:B3.y-30*N6*(1-p),s:1,op:Math.max(e,p)},d=1+0.16*Math.sin(u7((X6-0.32)/0.45)*Math.PI),$6=-8*Math.sin(u7((X6-0.32)/0.45)*Math.PI);break}case"hold":{let X6=L%2.8,N6=u7((X6-1.7)/0.25)*(1-u7((X6-2.45)/0.3)),e=1+0.06*Math.sin(X6*7)*(1-N6);q={x:R3.x,y:R3.y-10*N6,s:e+0.5*N6,op:u7(L/0.15)*(1-0.65*N6)},x={x:B3.x,y:B3.y-10*N6,s:e+0.5*N6,op:u7(L/0.15)*(1-0.65*N6)},d=1-0.12*N6,$6=8*N6;break}case"face":{let X6=Math.floor(L/2.2),N6=L%2.2/2.2,e=T0(u7(N6/0.3))*(1-T0(u7((N6-0.8)/0.2)));v=(X6%2===0?1:-1)*30*e;let p=O(R3,v,0,0),w6=O(B3,v,0,0);q={x:p.x,y:p.y,s:1,op:u7(L/0.2)},x={x:w6.x,y:w6.y,s:1,op:u7(L/0.2)};let _6=O({x:50,y:136},v,0,0);g={x:_6.x,y0:_6.y+2,y1:_6.y+4+18*e,op:0.7*e};break}case"spin":{let X6=L%1.9,N6=T0(u7((X6-0.35)/0.8));v=360*N6,d=1+0.1*Math.sin(N6*Math.PI);let e=O(R3,v,0,0),p=O(B3,v,0,0);q={x:e.x,y:e.y,s:1,op:u7(X6/0.15)},x={x:p.x,y:p.y,s:1,op:u7(X6/0.15)};break}case"curl":{let X6=L%2.4/2.4,N6=T0(u7(X6/0.25));v=-55*N6,u=4*Math.sin(X6*Math.PI*2)*N6;let e=O(R3,v,u,0),p=O(B3,v,u,0);q={x:e.x,y:e.y,s:1,op:u7(L/0.2)},x={x:p.x,y:p.y,s:1,op:u7(L/0.2)};let w6=O({x:50,y:136},v,u,0);g={x:w6.x,y0:w6.y+2,y1:w6.y+4+14*N6,op:0.6*N6*(1-u7((X6-0.85)/0.15))};break}case"tube":{let E6=L%1.6,X6=1+0.07*Math.sin(E6/1.6*Math.PI*2);q={x:R3.x,y:R3.y,s:X6,op:u7(L/0.15)},x={x:B3.x,y:B3.y,s:X6,op:u7(L/0.15)},v=-8;break}case"stall":case"drive":{let X6=L%1.6/1.6,N6=P==="stall"?1:-1,e=T0(u7((X6-0.15)/0.35)),p=u7(X6/0.1)*(1-u7((X6-0.8)/0.15)),w6=16*e*N6;if(q={x:R3.x,y:R3.y+w6,s:1,op:p},x={x:B3.x,y:B3.y+w6,s:1,op:p},g={x:50,y0:R3.y,y1:R3.y+w6,op:p*0.55},P==="stall")r=1-0.06*e,$6=6*e;else $6=-12*e,d=1+0.06*e;break}case"mirror":break}if(f&&T)v=T.twist*26,u=T.slide*16,$6=-(T.trim??0)*12,d=1,r=T.pumping?0.93:1;if(V(v,u,$6,d,r),B(M,q.x,q.y,q.s,q.op*h),B(J,x.x,x.y,x.s,x.op*h),g)F(G,"x1",R(g.x)),F(G,"x2",R(g.x)),F(G,"y1",R(g.y0)),F(G,"y2",R(g.y1)),F(G,"opacity",R(g.op*h));else F(G,"opacity","0");F(Z,"cx",String(R3.x)),F(Z,"cy",String(R3.y)),F(Q,"cx",String(B3.x)),F(Q,"cy",String(B3.y));let y=f||!!T&&T.count===1&&T.hasFront&&P!=="swipe"&&P!=="flick",o=f||!!T&&T.count===1&&T.hasBack;F(Z,"opacity",y?"1":S&&T.hasBack&&!T.hasFront?"0.5":"0"),F(Z,"fill",y?"#25a6ff":"none"),F(Q,"opacity",o?"1":"0");let A6=!!T&&T.count===1&&(P==="swipe"||P==="flick");if(F(H,"opacity",A6?"1":"0"),A6&&T)F(H,"cx",R(Math.max(10,Math.min(90,50+T.dragX*160)))),F(H,"cy",R(Math.max(12,Math.min(138,75+T.dragY*160))));if(z>=0&&z<1){let E6=0.6+0.5*B8(z/0.35,2);F(W,"transform",`translate(50 75) scale(${R(E6)}) translate(-50 -75)`),F(W,"opacity",R(u7(z/0.1)*(1-u7((z-0.65)/0.35))))}else F(W,"opacity","0")}return{el:Y,render:k}}var wK=3,iH=0.3,oH=0.28,fK=2,vK=1.6;var sH=new Set(["skim","wave","air","wipeout"]),aH={perfectThrow:"perfect",goodThrow:"good",cleanMount:"banner",sloppyMount:"warn",air:"info",cleanLanding:"perfect",sketchyLanding:"warn",wrap:"banner",soulCarve:"banner",spin:"perfect",pocket:"good",barrel:"banner",stumble:"warn",wipeout:"bad"},rH={spin:"spin",pocket:"pocket",barrel:"barrel"},tH={"CLEAN EXIT!":{style:"banner",cls:"exit"},"POCKET!":{style:"info",cls:"pocket"},"WASHED IN!":{style:"bad",cls:"wash"},"STEPPED OFF":{style:"warn",cls:"end"},"LATE MOUNT":{style:"warn",cls:"meh"},"OK THROW":{style:"warn",cls:"meh"},"LATE THROW":{style:"warn",cls:"meh"}},eH={bad:5000,banner:700,perfect:500,good:250,warn:200,info:120},DU=new Set(["perfectThrow","goodThrow"]),$U=new Set(["OK THROW","LATE THROW"]),ND={earlyPerfect:0.1,latePerfect:0.14,earlyGood:0.26,lateGood:0.34,lateOk:0.7},yK=1.15,YU={perfect:"PERFECT",good:"GOOD",sketchy:"OK",bad:"LATE"},M4=["glassy","small","fun","solid","epic","monumental"],z$={glassy:"#aee9ff",small:"#7cd0ff",fun:"#3fb4ff",solid:"#4f8bff",epic:"#ffc23a",monumental:"#ff6a8a"},O8=new Set(["epic","monumental"]);var bK={swipe:["Swipe to run","Tap ↓ to run"],flick:["Flick at the waterline","↑ at the waterline"],place:["Both fingers down","Space: feet on"],land:["Fingers down to land","Space to land"],hold:[`Keep both fingers down
Lifting both ends the run`,"Keep riding"],steer:["Twist to steer","←/→ to steer"],pump:["Flat water? Press front to pump","Flat water? Tap ↓ to pump"],face:["Point down the face for speed","←/→ down the face for speed"],jump:["Flick both at the lip to jump","Space at the lip to jump"],spin:["Twist hard in the air to spin","Hold ←/→ in the air to spin"],curl:["Ride ahead of the curl","Ride ahead of the curl"],stall:["Slide back to stall","Hold Q to stall"],tube:["Hold your line","Hold your line"],drive:["Slide forward to drive out","Hold E to drive out"],title:["Your fingers are feet","Arrows + Space ride"],mirror:["",""]},XU=0.88,NU=0.75;var KU=0.5,MU=0.13,JU=0.35,QU=0.5,hK=[['<path d="M12 3v15M6.5 12.5L12 18l5.5-5.5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',"SWIPE DOWN","TAP ↓ ↓","RUN"],['<path d="M12 21V6M6.5 11.5L12 6l5.5 5.5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',"FLICK UP","↑","THROW"],['<circle cx="7.5" cy="16" r="3.6" fill="#fff"/><circle cx="16.5" cy="8" r="3.6" fill="#7cd0ff"/>',"TWO FINGERS","SPACE","FEET ON"],['<path d="M5 15A8 8 0 0 1 18 7" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M20.5 3.5l.4 6.4-6-1.6z" fill="#fff"/><circle cx="12" cy="17" r="2.4" fill="#7cd0ff"/>',"TWIST / SLIDE","← / →","STEER"],['<circle cx="12" cy="12" r="3.6" fill="#7cd0ff"/><circle cx="12" cy="12" r="8.5" fill="none" stroke="#fff" stroke-width="2.2"/>',"PRESS FRONT","TAP ↓","PUMP"],['<path d="M3 19Q10 3 19 9" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M21.5 10.5l-6.3 1.6 2.4-6z" fill="#fff"/>',"FLICK PAIR UP","SPACE / ↑","JUMP"],['<circle cx="7.5" cy="7" r="3" fill="#fff"/><circle cx="16.5" cy="7" r="3" fill="#7cd0ff"/><path d="M12 10v10M8.5 16.5L12 20l3.5-3.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',"SLIDE BACK","HOLD Q","STALL"],['<circle cx="7.5" cy="17" r="3" fill="#fff"/><circle cx="16.5" cy="17" r="3" fill="#7cd0ff"/><path d="M12 14V4M8.5 7.5L12 4l3.5 3.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',"SLIDE FORWARD","HOLD E","DRIVE"]],R8=0.5,xK=new Set(["curl","stall","tube","drive"]),oK=1.25,k$=3*R8,gK=oK-0.35,ZU={glassy:"TRICKS + LINKS · NO BARRELS",small:"LINKS + AIRS",fun:"BARRELS ON",solid:"BARRELS ON · BIG AIRS",epic:"DEEP BARRELS",monumental:"DEEP BARRELS · HUGE AIRS"},J3=(D)=>V6(D,0,1),_5=(D)=>1-(1-J3(D))**3,uK=(D)=>J3(D)**3;var N4=(D,$=1.9)=>{let Y=J3(D)-1;return 1+($+1)*Y*Y*Y+$*Y*Y},f3=(D)=>Math.round(D).toLocaleString("en-US"),LU=(D)=>String(Math.round(D));var mK=new WeakMap;function C7(D,$,Y){let X=mK.get(D);if(!X)mK.set(D,X=new Map);if(X.get($)===Y)return;X.set($,Y),D.style.setProperty($,Y)}var pK=new WeakMap;function V5(D,$){if(pK.get(D)===$)return;pK.set(D,$),D.textContent=$}var lK=new WeakMap;function dK(D,$,Y){let X=lK.get(D);if(!X)lK.set(D,X=new Map);if(X.get($)===Y)return;X.set($,Y),D.setAttribute($,Y)}function t6(D,$,Y,X){let N=document.createElement(D);if($)N.className=$;if(X)N.textContent=X;return Y?.appendChild(N),N}function WU(D){switch(D){case void 0:case"":case"replay":return null;case"glide-out":return{head:"RODE IT OUT",tip:"Glided all the way in"};case"washed in":return{head:"WASHED IN",tip:"The whitewash carried you in"};case"stepped off":return{head:"STEPPED OFF",tip:"You lifted both fingers"};case"sank":return{head:"SANK",tip:"Too slow in deep water"};case"stalled":return{head:"STALLED",tip:"Out of speed — pump on flat water"};case"clipped by the lip":return{head:"CLIPPED BY THE LIP",tip:"Slide forward to drive out sooner"};default:{let $=D.trim();return{head:"WIPED OUT",tip:$?$[0].toUpperCase()+$.slice(1):""}}}}var GU=(D)=>{let $=D.trim().toLowerCase();return M4.includes($)?$:null},cK=(D)=>`${D>=10?Math.round(D):Math.round(D*2)/2} FT`,HU=(D)=>(D.trim().split(/[\s,·]+/)[0]??"").slice(0,3).toUpperCase();function K4(D,$,Y,X=1){let N=q3(45317+X*7919),K=(G,W)=>G+(W-G)*N(),M=[],J=26;for(let G=0;G<=26;G++){let W=G/26;M.push(`${(10+W*375).toFixed(1)},${(18-W*8+Math.sin(W*3.1)*3+K(-1.6,1.6)).toFixed(1)}`)}for(let G=0;G<6;G++){let W=12+G*10.5+K(-1.5,1.5);M.push(`${K(372,399).toFixed(1)},${W.toFixed(1)}`,`${K(352,378).toFixed(1)},${(W+5).toFixed(1)}`)}for(let G=26;G>=0;G--){let W=G/26;M.push(`${(10+W*370).toFixed(1)},${(80-W*12-Math.sin(W*2.7)*3+K(-2,2)).toFixed(1)}`)}for(let G=5;G>=0;G--){let W=20+G*10.5+K(-1.5,1.5);M.push(`${K(0,10).toFixed(1)},${(W+4).toFixed(1)}`,`${K(10,22).toFixed(1)},${W.toFixed(1)}`)}let Z=`M${M.join("L")}Z`,Q=[];for(let G=0;G<9;G++){let W=K(16,74),E=K(20,80);while(E<360){let F=K(30,120),R=Math.min(380,E+F),C=-(R-E)*0.022,U=K(0.8,2.6),B=N()<0.55;Q.push(`<path d="M${E.toFixed(1)} ${(W-E*0.022).toFixed(1)}l${(R-E).toFixed(1)} ${C.toFixed(1)}" stroke="${B?"rgba(255,255,255,0.22)":"rgba(0,24,70,0.22)"}" stroke-width="${U.toFixed(1)}" stroke-linecap="round"/>`),E=R+K(8,50)}}let H=[];for(let G=0;G<4;G++)H.push(`<ellipse cx="${K(380,398).toFixed(1)}" cy="${K(8,70).toFixed(1)}" rx="${K(1.5,4).toFixed(1)}" ry="${K(1,2).toFixed(1)}" fill="url(#${D})"/>`);return`<svg viewBox="0 0 400 90" preserveAspectRatio="none" aria-hidden="true">
    <defs><linearGradient id="${D}" x1="0" y1="0" x2="0.15" y2="1">
      <stop offset="0" stop-color="${$}"/><stop offset="1" stop-color="${Y}"/></linearGradient></defs>
    <path fill="rgba(6,34,80,0.5)" transform="translate(3 6)" d="${Z}"/>
    <path fill="url(#${D})" d="${Z}"/>
    <g fill="none">${Q.join("")}</g>${H.join("")}
  </svg>`}var UU=`<svg viewBox="0 0 44 44" aria-hidden="true">
  <circle cx="22" cy="22" r="18" fill="rgba(10,30,50,0.18)" stroke="rgba(6,24,44,0.35)" stroke-width="5"/>
  <circle cx="22" cy="22" r="18" fill="none" stroke="#fff" stroke-width="2.4"/>
  <rect x="16.2" y="14.5" width="3.6" height="15" rx="1.8" fill="#fff"/>
  <rect x="24.2" y="14.5" width="3.6" height="15" rx="1.8" fill="#fff"/>
</svg>`,q8='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4a8 8 0 1 1-7.4 5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M3 3.5l2 6 5.6-2.6z" fill="currentColor"/></svg>',EU='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M7.5 8L12 3.5 16.5 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 12v8h14v-8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',CU='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg>',nK="skimline.name",BU='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="8" width="11" height="8" rx="4" fill="none" stroke="#fff" stroke-width="2.6" transform="rotate(-30 8 12)"/><rect x="10.5" y="8" width="11" height="8" rx="4" fill="none" stroke="#7cd0ff" stroke-width="2.6" transform="rotate(-30 16 12)"/></svg>',FU='<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="hudFlame" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff5a1f"/><stop offset="1" stop-color="#ffd84a"/></linearGradient></defs><path d="M12 1.5c1 4.6 6.5 6.6 6.5 13a6.5 6.5 0 0 1-13 0c0-3.2 1.8-5.3 3.2-6.4.1 2.1 1 3.4 2.3 3.6-.6-4 .2-7.4 1-10.2z" fill="url(#hudFlame)" stroke="#5a1a00" stroke-width="1.2"/><path d="M12 13.5c.6 1.9 2.6 2.6 2.6 4.8a2.6 2.6 0 0 1-5.2 0c0-1.4.9-2.4 1.6-2.9 0 .9.4 1.4.9 1.5-.2-1.4 0-2.5.1-3.4z" fill="#fff6c8"/></svg>';function iK(D,$){let Y=0.32+0.136*V6(D,0,5);return`<svg viewBox="0 0 40 26" aria-hidden="true"><g transform="translate(0 25) scale(1 ${Y.toFixed(3)}) translate(0 -25)">
    <path d="M0 25C8 25 11 19 14 12C17 5 23 1 30 2C35.5 2.8 39 7 37 11C35 8.6 31 8 29 11.5C27 15 28 21 33 25Z" fill="${$}" stroke="#0b2a4a" stroke-width="${(1.6/Y).toFixed(2)}" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>
    <path d="M14 13C17 6.5 23 3 29.5 3.6" fill="none" stroke="#fff" stroke-width="1.6" vector-effect="non-scaling-stroke" stroke-linecap="round" opacity="0.85"/>
  </g></svg>`}var OU='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#14202c"/><path d="M9 7l6 5-6 5z" fill="#fff"/></svg>';function sK(){let D=null,$=[],Y=(J6)=>{for(let x6 of $)x6(J6)},X=0,N=0,K=!0,M=!1,J,Z,Q,H=[],G,W,E,F,R,C,U,B,V,O,k,P,L,A,T,z,_,j=[],f,S=0,h=0,v=0,u=-10,$6=1,d=0,r=-10,q=2*Math.PI*21,x=[],g=0,y,o=0,A6=0,E6=-10,X6=0,N6,e,p,w6=0,_6=-10,n6,b,v6,Q6,M6,O6,C6,G6,U6=0,m=-10,j6="",d6=0,$7=null,h6=null,X7,s6=-1,M7=null,Y7=null,l=0,I=0,c=0,D6=0,t=0,W6=!1,q6=new Set,s=1.7777777777777777,n=0,Y6=0.5,i=0,H6=0,L6=0,z6=!1,P6=!1,B6=0,I6=0,u6=0,S6=0,g6=!1,o6=!1,i6=0,b6=0,a6=!0,U7=-10,F7,w7,Z6,N7=0,m6=0,T6=-10,p6=null,r6=1,y6=!1,J7=0,E7=[],B7=[],R7=!1,k7=0,y7=!1,x7=-1,f7=null,m7=null,i7=(J6)=>J6?{name:s5(J6.name),total:Math.max(0,Math.round(Number(J6.total)||0)),rally:J6.rally&&Number(J6.rally.shot)>=2?{shot:Math.min(999,Math.round(Number(J6.rally.shot))),vs:s5(J6.rally.vs),vsTotal:Math.max(0,Math.round(Number(J6.rally.vsTotal)||0))}:null}:null,w=null,K6=null,k6=0,F6=-10,R6,D7,Q7,K7,L7,O7,S7,d7,H7,c7,U3,$3=()=>{try{let J6=localStorage.getItem(nK);return J6===null?null:s5(J6)}catch{return null}},o7=(J6)=>s5(J6).toUpperCase();function F3(J6){U3.textContent=J6,F6=X}function P7(){K6=null;let J6=++k6;if(!w)return;w($3()??"").then((x6)=>{if(J6===k6)K6=x6},()=>{})}function z3(J6){try{let x6=document.createElement("textarea");x6.value=J6,x6.setAttribute("readonly",""),x6.style.cssText="position:fixed;left:-99px;top:0;opacity:0",document.body.appendChild(x6),x6.select();let e6=document.execCommand("copy");return x6.remove(),e6}catch{return!1}}async function Q3(){let J6=K6;if(!J6&&w)J6=await w($3()??"").catch(()=>null);if(!J6){F3("NOTHING TO SHARE YET");return}let x6=navigator;if(typeof x6.share==="function")try{await x6.share({title:J6.title,text:J6.text,url:J6.url});return}catch(c6){if(c6?.name==="AbortError")return}let e6=`${J6.text} ${J6.url}`;try{await navigator.clipboard.writeText(e6),F3("LINK COPIED")}catch{F3(z3(e6)?"LINK COPIED":"COULD NOT COPY THE LINK")}}let t5=!1;function g3(J6){t5=J6,H7.value=$3()??"",d7.classList.add("show"),O.classList.add("naming"),H7.focus()}function e5(J6){if(!d7.classList.contains("show"))return;if(d7.classList.remove("show"),O.classList.remove("naming"),H7.blur(),!J6)return;try{localStorage.setItem(nK,s5(H7.value))}catch{}if(u5(),P7(),t5)Q3()}function u5(){let J6=$3();V5(c7,J6?`SHARING AS ${J6.toUpperCase()}  ✎`:"ADD YOUR NAME  ✎")}function W0(J6){Z=t6("div","hud-score",J6);let x6=t6("div","hud-score-col",Z);Q=t6("div","hud-total ink",x6,"0");let e6=t6("div","hud-flow",x6);H=[];for(let c6=0;c6<wK;c6++)H.push(t6("i","",t6("b","",e6)));N6=t6("div","hud-link",x6),t6("i","",N6).innerHTML=BU,t6("span","",N6,"LINK"),e=t6("b","ink-sm",N6),p=t6("em","ink-sm",N6),G=t6("div","hud-mult",Z),G.innerHTML=`<svg viewBox="0 0 50 50" aria-hidden="true">
      <circle cx="25" cy="25" r="21" fill="rgba(8,26,46,0.28)" stroke="rgba(255,255,255,0.32)" stroke-width="3.2"/>
      <circle class="arc" cx="25" cy="25" r="21" fill="none" stroke="#25a6ff" stroke-width="3.6" stroke-linecap="round"
        transform="rotate(-90 25 25)" stroke-dasharray="${q.toFixed(2)}" stroke-dashoffset="${q.toFixed(2)}"/>
    </svg>`,E=G.querySelector("circle.arc"),F=t6("i","hud-mult-flash",G),W=t6("span","ink",G,"x1")}function K3(J6){n6=t6("div","hud-throw",J6),n6.innerHTML=`<svg viewBox="-30 -30 60 60" aria-hidden="true">
      <circle r="12" fill="rgba(8,26,46,0.3)" stroke="rgba(6,24,44,0.45)" stroke-width="4.6"/>
      <circle class="glow" r="12" fill="none" stroke="#ffd84a" stroke-width="5" opacity="0"/>
      <circle class="target" r="12" fill="none" stroke="#fff" stroke-width="2.2"/>
      <path d="M0 6V-5M-4.4 -0.6L0 -5l4.4 4.4" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      <circle class="close" r="20" fill="none" stroke="#fff" stroke-width="2.4"/>
    </svg>`,b=n6.querySelector("circle.close"),v6=n6.querySelector("circle.target"),Q6=n6.querySelector("circle.glow"),M6=t6("div","lbl ink",n6),O6=t6("div","grade ink",n6),C6=t6("span","",O6),G6=t6("small","",O6)}function u3(J6){F7=t6("div","hud-barrel",J6),t6("span","lbl ink-sm",F7,"BARREL");let x6=t6("div","bar",F7);w7=t6("i","",x6);for(let e6=1;e6<=2;e6++)C7(t6("b","",x6),"left",`${e6*R8/k$*100}%`);C7(t6("b","lim",x6),"left",`${oK/k$*100}%`),t6("span","deep ink-sm",F7,"DEEP"),Z6=t6("div","drive ink",F7,"DRIVE!")}function I5(J6){let x6=J6.run.barrel??0,e6=x6>0&&!y6&&!M;if(x6>0)m6=x6;if(N7=V6(N7+(e6?1:-1)*N*(e6?10:4),0,1),C7(F7,"opacity",N7.toFixed(3)),C7(F7,"visibility",N7>0.01?"visible":"hidden"),N7<=0.01)return;let c6=J3(m6/k$),V7=m6>=gK;C7(w7,"transform",`scaleX(${c6.toFixed(3)})`),C7(w7,"background",V7?"linear-gradient(90deg, #ffb02e, #ff6a3a)":"linear-gradient(90deg, #2fd6c0, #7dffe8)"),F7.classList.toggle("deep",m6>=k$);let Z7=V7&&e6?0.75+0.25*Math.cos(X*18):0;C7(Z6,"opacity",Z7.toFixed(3)),C7(Z6,"transform",`translateX(-50%) scale(${(1+0.08*Math.cos(X*18)).toFixed(3)})`)}function P3(J6){C=t6("div","hud-hints",J6),U=F8(C,"play")}function v3(J6){O=t6("div","hud-summary",J6),k=t6("div","card",O),A=t6("div","hud-newbest ink",void 0,"NEW BEST!"),P=t6("div","actions",O);let x6=t6("button","hud-again",P);x6.innerHTML=`${q8}<span>RIDE AGAIN</span>`,x6.setAttribute("aria-label","Ride again"),x6.addEventListener("click",()=>Y("restart")),K7=x6,L7=t6("button","hud-again hud-share"),L7.innerHTML=`${EU}<span>SHARE</span>`,L7.setAttribute("aria-label","Share this run"),L7.addEventListener("click",()=>{if($3()===null)g3(!0);else Q3()}),P.insertBefore(L7,x6),S7=t6("button","hud-again hud-share",P),S7.innerHTML=`${q8}<span>WATCH AGAIN</span>`,S7.addEventListener("click",()=>Y("watch")),O7=t6("button","hud-again hud-beat",P),O7.innerHTML=`${CU}<span>BEAT IT</span>`,O7.setAttribute("aria-label","Beat this score"),O7.addEventListener("click",()=>Y("beat")),d7=t6("div","hud-name",O),H7=t6("input","",d7),H7.type="text",H7.maxLength=X8,H7.placeholder="YOUR NAME",H7.autocomplete="off",H7.spellcheck=!1,H7.setAttribute("autocapitalize","characters"),H7.setAttribute("autocorrect","off"),H7.setAttribute("enterkeyhint","done"),H7.setAttribute("aria-label","Your name (optional)");for(let c6 of["keydown","keyup","keypress"])H7.addEventListener(c6,(V7)=>{if(V7.stopPropagation(),c6==="keydown"&&V7.key==="Enter")e5(!0);else if(c6==="keydown"&&V7.key==="Escape")e5(!1)});H7.addEventListener("input",()=>{let c6=Array.from(H7.value).filter((V7)=>/[\p{L}\p{N} _.'-]/u.test(V7)).slice(0,X8).join("");if(c6!==H7.value)H7.value=c6}),t6("button","hud-name-ok",d7,"OK").addEventListener("click",()=>e5(!0)),c7=t6("button","hud-name-chip",O),c7.addEventListener("click",()=>g3(!1)),U3=t6("div","hud-toast",O),O.addEventListener("pointerdown",(c6)=>{if(c6.target===O)e5(!1)}),L=t6("button","hud-skip",J6),L.innerHTML=`${OU}<span>SKIP</span>`,L.addEventListener("click",()=>Y("skip"))}function m5(J6){R6=t6("div","hud-replay",J6);let x6=t6("div","tag",R6);t6("i","",x6),t6("span","",x6,"REPLAY"),D7=t6("div","line ink",R6),Q7=t6("div","hud-target ink-sm",J6)}function LD(J6){let x6=f7!==null&&!y6&&J6.run.phase!=="summary";if(C7(R6,"display",x6?"flex":"none"),x6){let c6=R6.querySelector(".tag i");C7(c6,"opacity",(0.45+0.55*(0.5+0.5*Math.cos(X*5))).toFixed(3)),L.classList.add("show"),C7(L,"opacity","1")}else if(f7!==null)L.classList.remove("show");C7(Q7,"display",m7!==null&&!y6?"block":"none");let e6=X-F6;C7(U3,"opacity",(e6<2.4?J3(e6/0.12)*J3((2.4-e6)/0.3):0).toFixed(3))}function fM(J6){T=t6("div","hud-title",J6);let x6=t6("div","logo",T);t6("div","banner",x6).innerHTML=K4("brushTitle","#45b6ff","#0f63c4"),t6("div","word ink-xl",x6,"SKIMLINE"),t6("div","sub ink-sm",T,"SKIMBOARD SURF");let e6=typeof matchMedia==="function"&&matchMedia("(pointer: coarse)").matches;t6("div","tap ink",T,e6?"TAP TO START":"PRESS ENTER TO START"),B=F8(T,"title"),X7=t6("div","hud-daily",T)}function vM(J6){z=t6("div","hud-sheet",J6);let x6=t6("div","sheet-card",z);t6("h2","",x6,"PAUSED");let e6=t6("button","hud-again",x6);e6.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg><span>RESUME</span>',e6.addEventListener("click",()=>m$(!1));let c6=t6("div","sheet-row",x6),V7=t6("button","sheet-btn",c6);V7.innerHTML=`${q8}<span>RESTART</span>`,V7.addEventListener("click",()=>{M=!1,z.classList.remove("show"),J.classList.remove("hidden"),Y("restart")}),_=t6("button","sheet-btn toggle",c6),_.addEventListener("click",()=>c3.set({music:!c3.get().music})),f=t6("button","sheet-btn toggle",c6),f.addEventListener("click",()=>c3.set({sfx:!c3.get().sfx})),V=t6("button","sheet-btn toggle",c6),V.addEventListener("click",()=>c3.set({controls:!c3.get().controls}));let Z7=()=>{let _7=c3.get();_.innerHTML=`<span>MUSIC</span><b>${_7.music?"ON":"OFF"}</b>`,f.innerHTML=`<span>SOUND</span><b>${_7.sfx?"ON":"OFF"}</b>`,V.innerHTML=`<span>SHOW CONTROLS</span><b>${_7.controls?"ON":"OFF"}</b>`,V.classList.toggle("off",!_7.controls),_.classList.toggle("off",!_7.music),f.classList.toggle("off",!_7.sfx)};Z7(),c3.subscribe(Z7),t6("div","sheet-howto-title",x6,"HOW TO PLAY");let A7=t6("div","sheet-howto",x6);j=hK.map(([_7])=>{let p7=t6("div","cell",A7);return t6("div","ico",p7).innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${_7}</svg>`,{gesture:t6("b","",p7),action:t6("span","",p7)}}),g8()}function g8(){let J6=!f0;try{J6=!f0&&(window.matchMedia("(pointer: coarse)").matches||!window.matchMedia("(pointer: fine)").matches)}catch{}hK.forEach(([,x6,e6,c6],V7)=>{let Z7=j[V7];if(!Z7)return;V5(Z7.gesture,J6?x6:e6),V5(Z7.action,c6)})}function m$(J6){if(J6===M)return;if(M=J6,J6)g8();z.classList.toggle("show",J6),J.classList.toggle("hidden",J6),Y(J6?"pause":"resume")}let f0=!1,u8=(J6)=>{if(f0=!0,J6.key==="Escape"||J6.key==="p"||J6.key==="P")m$(!M);else if((J6.key==="Enter"||J6.key===" ")&&y7&&x7<0)x7=X},m8=()=>{if(y7&&x7<0)x7=X};async function yM(){let J6=document.fonts;if(!J6?.load)return;let x6=[J6.load('italic 900 32px "Skim Display"',"SKIMLINE 0123456789x!"),J6.load('italic 800 20px "Skim Condensed"',"RUN SUMMARY 0123456789"),J6.load('700 16px "Skim Condensed"',"TOTAL DISTANCE 0123456789")];await Promise.race([Promise.all(x6).catch(()=>{}),new Promise((e6)=>setTimeout(e6,2500))])}let bM='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-3-6.2" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/><path d="M19.6 1.8l.3 6.6-6.4-1.4z" fill="#fff"/></svg>';function hM(J6,x6,e6,c6){if(x6==="barrel")return K4(e6,"#4fe6cf","#0c7f95",c6);if(x6==="exit")return K4(e6,"#ffe066","#ff8a1f",c6);if(x6==="wash")return K4(e6,"#9cc6de","#4a7fa6",c6);return J6==="bad"?K4(e6,"#ff7a5c","#c22d2d",c6):K4(e6,"#3fb0ff","#1366c9",c6)}function p$(J6,x6,e6,c6=0,V7=""){if(!R)return;let Z7=Math.max(0.6,e6),A7=x.filter((e7)=>X<=e7.until),_7=A7.find((e7)=>e7.text===J6);if(_7){if(X-_7.born<0.3&&c6===0)return;if(_7.count++,_7.points+=c6,_7.rank+=c6,_7.until=Math.max(_7.until,X+Z7),_7.pop=X,_7.ptsEl&&_7.points>0)_7.ptsEl.textContent=`+${f3(_7.points)}`;if(!_7.badge)_7.badge=t6("span","x",_7.el.querySelector(".text")??_7.el);_7.badge.textContent=` ×${_7.count}`;return}let p7=J6.replace(/^DEEP /,"");for(let e7 of A7)if(e7.text!==J6&&e7.text.replace(/^DEEP /,"")===p7)e7.until=Math.min(e7.until,X),e7.evicted=!0;A7=A7.filter((e7)=>X<e7.until||e7.until!==X);let X3=eH[x6]+c6+(V7==="exit"?3000:0);if(A7.length>=fK){let e7=A7[A7.length-1];for(let D0 of A7)if(D0.rank<e7.rank)e7=D0;if(X3<=e7.rank){o++,A6+=c6,E6=X;return}e7.until=Math.min(e7.until,X),e7.evicted=!0}let t7=t6("div",`hud-co ${x6}${V7?` ${V7}`:""}`,R);if(x6==="banner"||x6==="bad"){let e7=`brush${g++}`;t6("div","banner",t7).innerHTML=hM(x6,V7,e7,g),t6("div","text ink",t7,J6)}else{let e7=J6.split(" "),D0=x6==="perfect"&&e7.length>=2?[e7.slice(0,Math.ceil(e7.length/2)).join(" "),e7.slice(Math.ceil(e7.length/2)).join(" ")]:[J6],q5=t6("div","text ink",t7);if(V7==="spin")t6("i","ico",q5).innerHTML=bM;D0.forEach((N2,v0)=>{if(v0)q5.appendChild(document.createElement("br"));q5.appendChild(document.createTextNode(N2))})}let w5=c6>0?t6("div","pts ink-sm",t7,`+${f3(c6)}`):null,O5=t7.offsetHeight||40;x.unshift({el:t7,style:x6,text:J6,born:X,until:X+Z7,y:0,height:O5,rank:X3,points:c6,count:1,pop:-10,ptsEl:w5,badge:null,evicted:!1});while(x.length>fK+2)x.pop().el.remove()}function xM(){let J6=0;for(let e6=0;e6<x.length;e6++){let c6=x[e6],V7=X-c6.born,Z7=c6.evicted?0.12:oH;if(X>c6.until+Z7){c6.el.remove(),x.splice(e6--,1);continue}c6.y=V7<0.000001?J6:c6.y+(J6-c6.y)*Math.min(1,N*16);let A7=V7/iH,_7=J3((X-c6.until)/Z7),p7=0,X3=1,t7=0,w5=1;if(c6.style==="banner"||c6.style==="bad"){t7=-7;let q5=_5(A7*1.25),N2=c6.el.firstElementChild;C7(N2,"transform",`scaleX(${(q5*(1-uK(_7))).toFixed(3)})`),C7(N2,"transform-origin",_7>0?"100% 50%":"0% 50%");let v0=J3((V7-0.06)/0.22),B4=c6.el.children[1];C7(B4,"transform",`translateX(${((1-N4(v0,1.4))*-1.5+_7*1.2).toFixed(3)}em)`),C7(B4,"opacity",(J3(v0*3)*(1-_7)).toFixed(3)),X3=1+0.12*(1-_5(A7))}else t7=-5,X3=A7<1?1.75-0.75*N4(A7,2.4):1,w5=J3(A7*4)*(1-_7),p7=-2.2*uK(_7),t7+=(1-_5(A7))*-6;let O5=(X-c6.pop)/0.25;if(O5<1)X3*=1+0.16*Math.sin(O5*Math.PI);let e7=c6.el.querySelector(".ico");if(e7)C7(e7,"transform",`rotate(${(-540*(1-_5(V7/0.55))).toFixed(1)}deg)`);if(c6.ptsEl){let q5=J3((V7-0.12)/0.2);C7(c6.ptsEl,"opacity",(q5*(1-_7)).toFixed(3)),C7(c6.ptsEl,"transform",`translateY(${((1-_5(q5))*0.6).toFixed(3)}em)`)}C7(c6.el,"opacity",w5.toFixed(3)),C7(c6.el,"transform",`translate(${p7.toFixed(3)}em, ${c6.y.toFixed(1)}px) rotate(${t7.toFixed(2)}deg) scale(${X3.toFixed(3)})`);let D0=c6.ptsEl&&(c6.style==="banner"||c6.style==="bad")?c6.height*0.35:0;if(!c6.evicted)J6+=(c6.height*1.2+D0+6)*(1-_7)}let x6=X-E6;if(o>0&&x6>vK)o=0,A6=0;if(o>0){V5(y,A6>0?`+${o} MORE  ·  +${f3(A6)}`:`+${o} MORE`),X6=x6<0.000001&&X6===0?J6:X6+(J6-X6)*Math.min(1,N*16);let e6=J3(x6/0.18);C7(y,"opacity",(J3(x6/0.08)*(1-J3((x6-vK+0.25)/0.25))).toFixed(3)),C7(y,"transform",`translate(0, ${X6.toFixed(1)}px) rotate(-5deg) scale(${(1.25-0.25*N4(e6,2)).toFixed(3)})`)}else C7(y,"opacity","0"),X6=0}function gM(J6){let x6=J6.run.throwIn;return typeof x6==="number"&&Number.isFinite(x6)?x6:99}function uM(J6){let e6=J6.run.phase==="runup"&&J6.board.attach==="held"&&!J6.rider.onBoard&&!M&&!y7&&!y6,c6=e6?gM(J6):99,V7=-c6,Z7=e6&&c6<yK&&V7<ND.lateOk,A7=X-m,_7=A7<1;if(U6=V6(U6+(Z7||_7?1:-1)*N*8,0,1),_7)U6=Math.max(U6,1-J3((A7-0.8)/0.2));if(C7(n6,"opacity",U6.toFixed(3)),C7(n6,"visibility",U6>0.01?"visible":"hidden"),U6<=0.01)return;let p7="#ffffff",X3=0,t7="";if(_7)p7=j6==="perfect"?"#ffd84a":j6==="good"?"#6fe39a":j6==="sketchy"?"#ffffff":"#ff9a4a",dK(b,"r","12"),X3=j6==="perfect"||j6==="good"?1-J3(A7/0.6):0;else{let w5=12*(1+1.5*J3(c6/yK));dK(b,"r",w5.toFixed(2));let O5=V7>=-ND.earlyPerfect&&V7<=ND.latePerfect,e7=V7>=-ND.earlyGood&&V7<=ND.lateGood;if(p7=O5?"#ffd84a":e7?"#6fe39a":V7>0?"#ff9a4a":"#ffffff",X3=O5?0.85+0.15*Math.cos(X*30):e7?0.35:0,e7)t7=f0?"↑ NOW!":"FLICK!";else if(V7>0)t7=f0?"↑ LATE!":"LATE!"}if(C7(b,"stroke",p7),C7(Q6,"stroke",p7),C7(Q6,"opacity",X3.toFixed(3)),C7(v6,"stroke",_7?p7:"#ffffff"),V5(M6,t7),C7(M6,"color",p7),C7(M6,"opacity",t7&&!_7?"1":"0"),_7){let w5=YU[j6]??"";V5(C6,w5),V5(G6,d6>0?` +${f3(d6)}`:""),O6.className=`grade ink ${j6}`;let O5=J3(A7/0.16);C7(O6,"opacity",(J3(A7/0.05)*(1-J3((A7-0.75)/0.25))).toFixed(3)),C7(O6,"transform",`translate(-50%, 0) rotate(-6deg) scale(${(1.9-0.9*N4(O5,2.2)).toFixed(3)})`);let e7=1+0.35*_5(A7/0.35)*(1-J3((A7-0.35)/0.4));C7(n6.firstElementChild,"transform",`scale(${e7.toFixed(3)})`)}else C7(O6,"opacity","0"),C7(n6.firstElementChild,"transform","scale(1)")}function F5(J6){if(f7)return;if(q6.has(J6))return;if(q6.add(J6),Y7===J6||J6==="land"&&Y7==="land")l$(Y7);c3.practised(J6)}let H5=(J6)=>c3.get().controls||!c3.learnt(J6);function mM(J6){let x6=J6.run,e6=x6.barrel??0,c6=x6.curl;if(J6.board.airborne)return null;if(e6>=gK||c6!==void 0&&c6<0&&e6>0)return H5("drive")?"drive":null;if(c6===void 0)return null;if(e6>0||c6>=0&&c6<=2)return H5("tube")?"tube":H5("drive")?"drive":null;if(c6<0)return null;if(x6.phase!=="wave"||!(c3.learnt("steer")&&c3.learnt("face")))return null;if(c6>6)return H5("curl")?"curl":null;return H5("stall")?"stall":null}function pM(J6){let x6=J6.run.phase,e6=J6.input.count;if(J6.run.ending)return null;switch(x6){case"runup":if(c===0&&H5("swipe"))return"swipe";return H5("flick")?"flick":null;case"throw":case"mount":return e6<2&&H5("place")?"place":null;case"skim":case"wave":{let c6=mM(J6);if(c6)return c6;if(x6==="skim"&&a6&&J6.run.runTime<14&&J6.run.airs===0&&!f0&&H5("hold")&&u6<2.6&&!q6.has("hold")&&J6.run.phaseTime<5)return"hold";if(H5("steer")&&!z6){let V7=J6.run.nextSetIn,Z7=x6==="skim"&&J6.run.phaseTime<6.5,A7=V7!==void 0?V7>0&&V7<4:x6==="skim"&&J6.run.phaseTime>9&&J6.run.phaseTime<13;if(Z7||A7)return"steer"}if(x6==="wave"){if(H5("face")&&!g6&&J6.run.phaseTime<4)return"face";return H5("jump")&&!P6?"jump":null}if(t<4&&H5("pump")&&(J6.run.phaseTime<11||J6.board.speed<5.5))return"pump";return null}case"air":if(e6<2)return H5("land")?"land":null;return H5("spin")&&!o6?"spin":null;default:return null}}let VE=(J6,x6)=>J6.kind===x6.kind;function lM(J6){let x6=J6.run.phase,e6=J6.input.count;if(x6==="runup"&&e6>0&&D6===0){if(c++,c===1&&Y7==="swipe")l$("swipe")}let c6=J6.run.curl;if(c6!==void 0&&c6>0&&c6<10&&J6.board.trim<-0.4)i6+=N;else i6=Math.max(0,i6-N);if(i6>0.3||(J6.run.barrel??0)>0)F5("stall");if(c6!==void 0&&c6>2&&c6<12)b6+=N;else b6=0;if(b6>1)F5("curl");if((J6.run.barrel??0)>=R8)F5("tube");if((x6==="skim"||x6==="wave")&&e6>=2&&!J6.run.ending){if(S6+=N,S6>2.2)F5("hold")}else S6=0;D6=e6;let V7=J6.board.pumping;if((x6==="skim"||x6==="wave")&&V7!==W6){if(t++,t===4&&Y7==="pump")l$("pump");if(t>=4)F5("pump")}W6=V7;let Z7=J6.input,A7=Z7.count>=2&&!!Z7.front&&!!Z7.back;if(A7&&i<2)n=Z7.angle,Y6=Z7.center.x;if(i=Z7.count,Z7.steer!==void 0&&Number.isFinite(Z7.steer))H6=V6(Z7.steer,-1,1);else if(A7){let _7=Math.atan2(Math.sin(Z7.angle-n),Math.cos(Z7.angle-n));B6=V6(_7/KU,-1,1),I6=V6((Z7.center.x-Y6)/MU,-1,1),H6=V6(B6+I6,-1,1)}else H6=0;if(Z7.steer!==void 0&&Number.isFinite(Z7.steer))B6=H6,I6=0;else if(!A7)B6=I6=0;if((x6==="skim"||x6==="wave")&&Math.abs(H6)>JU){if(L6+=N,L6>=QU){if(z6=!0,F5("steer"),x6==="wave")g6=!0,F5("face")}}else L6=Math.max(0,L6-N)}function dM(J6,x6){switch(J6.kind){case"none":return null;case"place":return x6==="air"?"land":"place";default:return J6.kind}}function l$(J6){if(f7)return;T6=X,p6=J6}function cM(J6){let x6=J6.run.phase,e6=y6||M||y7||!!f7||X<U7,c6=e6?null:M7?dM(M7,x6):pM(J6),V7=p6==="swipe"?0.4:NU,Z7=p6!==null&&X-T6<V7;if(Z7&&!e6&&c6!=="drive")c6=p6;let A7=!1;if(!c6&&!e6&&(x6==="skim"||x6==="wave")&&!J6.run.ending&&Math.abs(H6)>0.5)c6="mirror",A7=!0;if(M)l=0;let _7=Y7;if(c6&&_7&&c6!==_7&&xK.has(c6)&&xK.has(_7)&&l>0.5)if(c6==="drive"||X-I>0.7)Y7=c6,I=X;else c6=_7;if(c6!==_7&&Y7!==c6){if(l=Math.max(0,l-N*7),l<=0)Y7=c6,I=X}else l=Math.min(1,l+N*5);let p7=Y7,X3=p7?l*XU:0;r6+=((A7?0.62:1)-r6)*Math.min(1,N*6),C7(U.el,"transform",`scale(${r6.toFixed(3)})`);let t7=J6.input,w5=t7.count>0&&!f7?{count:t7.count,hasFront:!!t7.front,hasBack:!!t7.back,twist:B6,slide:I6,pumping:J6.board.pumping,trim:V6(J6.board.trim,-1,1),dragX:t7.front?t7.front.x-t7.front.startX:t7.back?t7.back.x-t7.back.startX:0,dragY:t7.front?t7.front.y-t7.front.startY:t7.back?t7.back.y-t7.back.startY:0}:null,O5=Z7&&p7===p6?(X-T6)/V7:-1;if(p7==="hold"&&l>0.5)u6+=N;let e7=p7?bK[p7][f0?1:0]:"";U.render(p7??"mirror",X-I,X3,w5,O5,e7)}function nM(J6,x6){let e6=J6.score,c6=sH.has(J6.run.phase)&&!y6?1:0;if(v=x6?c6:V6(v+Math.sign(c6-v)*N*5,0,1),C7(Z,"opacity",v.toFixed(3)),C7(Z,"transform",`translateY(${((1-_5(v))*-1.2).toFixed(3)}em)`),e6.total>h+40&&!x6)u=X;if(h=e6.total,x6||Math.abs(e6.total-S)<1)S=e6.total;else S+=(e6.total-S)*Math.min(1,N*9)+Math.sign(e6.total-S)*Math.min(Math.abs(e6.total-S),N*30);V5(Q,LU(S));let V7=(X-u)/0.3;if(C7(Q,"transform",`scale(${(V7<1?1+0.18*Math.sin(V7*Math.PI):1).toFixed(3)})`),e6.multiplier>$6&&!x6)r=X,d=0;if(x6||e6.multiplier<$6)d=e6.flow;if($6=e6.multiplier,d+=(e6.flow-d)*Math.min(1,N*8),x6)d=e6.flow;V5(W,`x${e6.multiplier}`),C7(E,"stroke-dashoffset",(q*(1-J3(d))).toFixed(2));let Z7=(X-r)/0.45,A7=Z7<1?1+0.38*Math.sin(Z7*Math.PI)*(1-Z7*0.6):1;C7(G,"transform",`scale(${A7.toFixed(3)})`),C7(F,"opacity",(Z7<1?0.9*(1-Z7):0).toFixed(3)),C7(F,"transform",`translate(-50%, -50%) scale(${(Z7<1?1+0.9*_5(Z7):1).toFixed(3)})`);let _7=J3(d)*wK;if(H.forEach((p7,X3)=>C7(p7,"transform",`scaleX(${J3(_7-X3).toFixed(3)})`)),C7(N6,"display",w6>=2?"flex":"none"),w6>=2){V5(e,`×${w6}`);let p7=(X-_6)/0.4;C7(N6,"transform",`scale(${(p7<1?1+0.35*Math.sin(J3(p7)*Math.PI):1).toFixed(3)})`),C7(N6,"opacity",(X-_6<2.5?1:0.72).toFixed(2));let X3=X-_6;C7(p,"opacity",(J3(X3/0.1)*(1-J3((X3-1.3)/0.3))).toFixed(3))}}function p8(){if(!y6)return;let J6=X-J7,x6=_5(J6/0.24);C7(k,"transform",`translateX(${((1-x6)*3).toFixed(3)}em)`),C7(k,"opacity",J3(J6/0.12).toFixed(3)),B7.forEach((Z7,A7)=>{let _7=J3((J6-0.08-A7*0.025)/0.16);C7(Z7,"opacity",_7.toFixed(3)),C7(Z7,"transform",`translateX(${((1-_5(_7))*1.2).toFixed(3)}em)`)});for(let Z7 of E7){let A7=_5((J6-Z7.at)/0.28);V5(Z7.el,Z7.fmt(Z7.value*A7))}let e6=k.querySelector(".bar i");if(e6)C7(e6,"transform",`scaleX(${(Number(e6.dataset.v??0)*_5((J6-0.15)/0.3)).toFixed(3)})`);let c6=(J6-0.3)/0.14;C7(A,"display",R7?"block":"none"),C7(A,"opacity",J3(c6*3).toFixed(3)),C7(A,"transform",`rotate(-9deg) scale(${(c6<1?2.3-1.3*_5(c6):1+0.03*Math.sin((J6-0.44)*5)).toFixed(3)})`);let V7=N4((J6-0.18)/0.22,1.6);C7(P,"opacity",J3((J6-0.18)/0.1).toFixed(3)),C7(P,"transform",`translateY(${((1-V7)*1.5).toFixed(3)}em)`),C7(L,"opacity",J3((J6-0.22)/0.12).toFixed(3))}function iM(J6){if(!y7)return;if(x7<0&&J6.run.phase!=="runup"&&J6.run.phase!=="menu")x7=X;let x6=x7<0?0:J3((X-x7)/0.3);if(x6>=1){y7=!1,C7(T,"display","none");return}C7(T,"display","flex"),C7(T,"opacity",(1-x6).toFixed(3));let e6=T.querySelector(".logo"),c6=N4(X/0.4,1.6);if(C7(e6,"transform",`rotate(-6deg) scale(${((0.6+0.4*c6)*(1+x6*0.25)).toFixed(3)})`),B.render("title",X,0.9,null,-1,bK.title[f0?1:0]),C7(X7,"display",h6?"flex":"none"),h6){if(s6<0)s6=X;let Z7=_5((X-s6)/0.35);C7(X7,"transform",`translate(${((1-Z7)*4).toFixed(3)}em, -50%) skewX(-4deg)`),C7(X7,"opacity",J3((X-s6)/0.15).toFixed(3));let A7=X7.querySelector(".streak svg");if(A7)C7(A7,"transform",`scale(${(1+0.06*Math.sin(X*9)).toFixed(3)}, ${(1+0.1*Math.sin(X*7)).toFixed(3)})`)}let V7=T.querySelector(".tap");C7(V7,"opacity",(0.55+0.45*(0.5+0.5*Math.cos(X*4))).toFixed(3)),C7(V7,"transform",`scale(${(1+0.04*Math.cos(X*4)).toFixed(3)})`)}function l8(J6){X7.replaceChildren();let x6=J6.today,e6=M4.includes(x6.tier)?x6.tier:"fun";X7.classList.toggle("rare",O8.has(e6));let c6=t6("div","dh",X7);if(t6("span","",c6,"TODAY'S SURF"),J6.streak>0){let p7=t6("i","streak",c6);p7.innerHTML=FU,t6("b","",p7,String(J6.streak)),p7.setAttribute("aria-label",`${J6.streak} day streak`)}let V7=t6("div","dt",X7);t6("i","wg",V7).innerHTML=iK(M4.indexOf(e6),z$[e6]);let Z7=t6("b",`ink${x6.tierLabel.length>7?" long":""}`,V7,x6.tierLabel.toUpperCase());if(C7(Z7,"color",z$[e6]),t6("span","ft",V7,cK(x6.waveFt)),x6.blurb)t6("div","db",X7,x6.blurb);t6("div",`dg${e6==="glassy"?" none":""}`,X7,ZU[e6]);let A7=J6.best;t6("div","ds",X7,A7.attempts>0?`BEST ${f3(A7.score)}  ·  ${A7.attempts} RUN${A7.attempts===1?"":"S"}`:"FIRST RIDE OF THE DAY");let _7=t6("div","df",X7);for(let p7 of J6.forecast.slice(0,5)){let X3=M4.includes(p7.tier)?p7.tier:"fun",t7=t6("div",`fc${O8.has(X3)?" rare":""}${p7.day===x6.day?" today":""}`,_7);t6("span","",t7,p7.day===x6.day?"TODAY":HU(p7.dateLabel)),t6("i","",t7).innerHTML=iK(M4.indexOf(X3),O8.has(X3)?z$[X3]:"rgba(255,255,255,0.88)"),t6("b","",t7,cK(p7.waveFt))}}function oM(J6){let x6=(A7)=>A7[0].toUpperCase()+A7.slice(1),e6={glassy:1,small:2,fun:3,solid:5,epic:8,monumental:14},c6={glassy:"Mirror-flat. Long glides, tiny waves.",small:"Knee-high and friendly. Link a few.",fun:"Waist-high peelers. Good day to learn.",solid:"Chest-high sets. Pick your wave.",epic:"Overhead sets and long walls. Go big.",monumental:"Swell of the year. Everyone is out."},V7=["Sat","Sun","Mon","Tue","Wed"],Z7=[J6,"solid","fun",J6==="epic"?"monumental":"epic","small"];return{today:{day:100,dateLabel:"Sat 13 Dec",seed:1,tier:J6,tierLabel:x6(J6),waveFt:e6[J6],sizeScale:1,periodScale:1,blurb:c6[J6]},forecast:Z7.map((A7,_7)=>({day:100+_7,dateLabel:`${V7[_7]} ${13+_7} Dec`,tier:A7,tierLabel:x6(A7),waveFt:e6[A7]})),best:{score:2340,firstRun:1120,attempts:3},streak:4,yesterdayBest:1980}}let d$=!1,C4={async init(J6){D=J6,J6.replaceChildren(),J6.classList.add("hud"),J=t6("button","hud-pause",J6),J.innerHTML=UU,J.setAttribute("aria-label","Pause"),J.addEventListener("click",()=>m$(!M)),W0(J6),R=t6("div","hud-callouts",J6),y=t6("div","hud-tally ink-sm",R),K3(J6),u3(J6),P3(J6),v3(J6),m5(J6),fM(J6),vM(J6);let x6=window.__skim?.options;if(y7=!!x6&&!x6.phase&&!x6.autopilot&&!f7,!y7)C7(T,"display","none");C7(X7,"display","none"),u5();try{let e6=new URLSearchParams(location.search).get("hudDaily");if(e6&&M4.includes(e6))h6=oM(e6),l8(h6),d$=!0}catch{}window.addEventListener("pointerdown",m8,{capture:!0,passive:!0}),window.addEventListener("keydown",u8),window.__skimHud=C4,await yM()},update(J6,x6){if(!D)return;N=Math.min(x6.dt,0.1)/V6(J6.timeScale||1,0.2,1),X+=N;let e6=!1;for(let Z7 of x6.events)switch(Z7.type){case"reset":e6=!0;for(let A7 of x)A7.el.remove();x.length=0,c=0,t=0,q6=new Set,z6=!1,L6=0,l=0,Y7=null,P6=!1,p6=null,u6=0,S6=0,g6=!1,o6=!1,i6=b6=0,a6=!0,U7=-10,w6=0,o=0,A6=0,m=-10,U6=0,$7=null;break;case"score":if(Z7.kind==="link"){let A7=Number(/(\d+)/.exec(Z7.label??"")?.[1]??w6+1);w6=Math.max(w6+1,Number.isFinite(A7)?A7:0),_6=X,V5(p,Z7.points>0?`+${f3(Z7.points)}`:"");break}if(Z7.kind==="spin")o6=!0,F5("spin");if(Z7.kind==="barrel"&&Z7.label==="CLEAN EXIT!")F5("drive"),U7=X+1.6;if(DU.has(Z7.kind)||Z7.label&&$U.has(Z7.label)){d6+=Z7.points;break}if(Z7.kind!=="distance"&&Z7.label){let A7=tH[Z7.label],_7=A7?.style??aH[Z7.kind]??"info",p7=A7?.cls??rH[Z7.kind]??"";p$(Z7.label,_7,p7==="exit"?2.2:p7==="pocket"&&_7==="info"?0.8:_7==="info"?1:1.5,Z7.points,p7)}break;case"wipeout":C4.callout("WIPEOUT!","bad",1.8);break;case"judgement":if(Z7.what==="throw")m=X,j6=Z7.grade,d6=0;if(Z7.grade==="perfect"||Z7.grade==="good")if(Z7.what==="throw")F5("flick");else if(Z7.what==="mount")F5("place");else F5("land");break;case"phase":if(Z7.from==="skim"&&Z7.to!=="skim")a6=!1;if(Z7.from==="runup"&&Z7.to==="throw"&&c>=1)F5("swipe");break;case"launch":P6=!0,F5("jump");break}let c6=J6.run.ending?.reason??null;if(c6!==$7){if(c6==="stepped off")p$("STEPPED OFF","warn",1.6,0,"end");$7=c6}if(k7=J6.score.best,x6.width>0&&x6.height>0)s=x6.width/x6.height;lM(J6);let V7=J6.run.phase==="summary"&&J6.run.summary!==null;if(V7&&!y6)C4.showSummary(J6.run.summary);else if(!V7&&y6)C4.hideSummary();nM(J6,e6),xM(),uM(J6),I5(J6),cM(J6),p8(),LD(J6),iM(J6),C7(D,"visibility",K?"visible":"hidden")},callout(J6,x6,e6=1.4){p$(J6,x6,e6)},setFingerHint(J6){M7=J6.kind==="none"?null:J6},showSummary(J6){if(d$&&!J6.daily&&h6){let s7=h6.best;J6={...J6,daily:{day:h6.today.day,tierLabel:h6.today.tierLabel,best:Math.max(s7.score,J6.total),isBest:J6.total>s7.score,attempts:s7.attempts+1,firstRun:s7.firstRun??J6.total}}}y6=!0,J7=X,k.replaceChildren(),E7=[],B7=[];let x6=f7!==null,e6=m7;R7=J6.newBest&&!x6,t6("h2","",k,x6?o7(f7.name)?`${o7(f7.name)}'S RUN`:"SHARED RUN":"RUN SUMMARY");let c6=t6("div","body",k),V7=(s7,_3,k3,G0)=>{E7.push({el:s7,value:_3,fmt:k3,at:G0}),s7.textContent=k3(0)},Z7=(s7,_3="")=>{let k3=t6("div",`row ${_3}`,c6);return B7.push(k3),t6("span","",k3,s7),t6("b","",k3)},A7=t6("div","row head total",c6);if(B7.push(A7),t6("span","",A7,"SCORE"),V7(t6("b","",A7),J6.total,f3,0.1),A7.appendChild(A),e6&&!x6){let s7=J6.total-e6.total,_3=o7(e6.name),k3=t6("div",`row verdict ${s7>0?"win":"lose"}`,c6);B7.push(k3),t6("span","",k3,s7>0?_3?`YOU BEAT ${_3}!`:"YOU BEAT IT!":s7===0?_3?`TIED WITH ${_3}`:"A TIE":`${f3(-s7)} SHORT OF ${_3||"THE TARGET"}`),t6("b","",k3,s7>0?`+${f3(s7)}`:f3(e6.total))}let _7=!!e6&&!x6&&J6.total>e6.total;L7.classList.toggle("hud-return",_7),V5(L7.querySelector("span"),_7?"SEND IT BACK":"SHARE"),L7.setAttribute("aria-label",_7?"Send your score back":"Share this run");let p7=WU(J6.endReason);if(p7){let s7=t6("div","row reason",c6);if(B7.push(s7),t6("span","",s7,p7.head),p7.tip)t6("em","",s7,p7.tip)}let X3=x6?void 0:J6.daily;if(X3){let s7=GU(X3.tierLabel),_3=t6("div","row daily",c6);B7.push(_3);let k3=t6("span","",_3,`TODAY · ${X3.tierLabel.toUpperCase()}`);if(s7)C7(k3,"color",z$[s7]);t6("b","",_3,`RUN ${Math.max(1,X3.attempts)}`);let G0=t6("div","row daily2",c6);B7.push(G0),t6("span","",G0,"TODAY'S BEST"),t6("b","",G0,X3.firstRun!==null&&X3.attempts>1?`${f3(X3.best)}  ·  1ST RUN ${f3(X3.firstRun)}`:f3(X3.best))}V7(Z7("DISTANCE"),J6.distance,(s7)=>`${s7.toFixed(1)} m`,0.11),V7(Z7("TOP SPEED"),J6.topSpeed*3.6,(s7)=>`${s7.toFixed(0)} km/h`,0.12),V7(Z7("AIRS"),J6.airs,(s7)=>`${Math.round(s7)}${J6.airs>0?`  ·  ${J6.bestAirTime.toFixed(1)}s best`:""}`,0.14);let t7=J6.barrels??0,w5=J6.bestBarrel??0;if(t7>0)V7(Z7("BARRELS","accent2"),t7,(s7)=>`${Math.round(s7)}  ·  ${w5.toFixed(1)}s longest`,0.15);V7(Z7("TRICK POINTS","accent"),J6.trickPoints,f3,0.16);let O5=t6("div","bar",c6);B7.push(O5);let e7=t6("i","",O5);e7.dataset.v=String(J3(J6.total>0?J6.trickPoints/J6.total:0));let D0=new Map;for(let s7 of J6.bonuses){let _3=s7.label.replace(/!+$/,""),k3=D0.get(_3)??{n:0,pts:0};k3.n++,k3.pts+=s7.points,D0.set(_3,k3)}let q5=[...D0].sort((s7,_3)=>_3[1].pts-s7[1].pts),N2=X3?3:5,v0=q5.length>N2?q5.slice(0,N2-1):q5;if(v0.forEach(([s7,_3],k3)=>{V7(Z7(_3.n>1?`${s7} ×${_3.n}`:s7,"bonus"),_3.pts,(G0)=>`+${f3(G0)}`,0.18+k3*0.02)}),q5.length>v0.length){let s7=q5.slice(v0.length),_3=s7.reduce((k3,[,G0])=>k3+G0.pts,0);V7(Z7(`+${s7.length} MORE BONUSES`,"bonus"),_3,(k3)=>`+${f3(k3)}`,0.28)}if(!J6.newBest&&!x6&&!X3)V5(Z7("BEST","best"),f3(Math.max(k7,J6.total)));let B4=!J6.newBest&&!!X3?.isBest;if(R7=R7||B4,A.textContent=J6.newBest?"NEW BEST!":"NEW DAILY BEST!",A.classList.toggle("daily",B4),O.classList.add("show"),O.classList.toggle("replay",x6),L.classList.toggle("show",!x6&&!w),C7(K7,"display",x6?"none":"flex"),C7(L7,"display",x6||!w?"none":"flex"),C7(c7,"display",x6||!w?"none":"block"),C7(S7,"display",x6?"flex":"none"),C7(O7,"display",x6?"flex":"none"),!x6)P7();p8()},hideSummary(){e5(!1),F6=-10,y6=!1,O?.classList.remove("show"),L?.classList.remove("show")},setVisible(J6){K=J6,D?.classList.toggle("hud-hidden",!J6)},onAction(J6){$.push(J6)},setReplay(J6){if(f7=i7(J6),D?.classList.toggle("replaying",f7!==null),!f7){L?.classList.remove("show");return}if(y7=!1,T)C7(T,"display","none");let x6=o7(f7.name),e6=f7.rally;if(D7)D7.textContent=e6?`RALLY ${e6.shot} · ${x6||"THEY"} BEAT ${o7(e6.vs)?`${o7(e6.vs)}'S `:""}${f3(e6.vsTotal)} WITH ${f3(f7.total)} — HIT IT BACK?`:`${x6||"THIS RUN"} SCORED ${f3(f7.total)} — CAN YOU BEAT IT?`},setChallenge(J6){if(m7=i7(J6),Q7)Q7.textContent=m7?`${m7.rally?`RALLY ${m7.rally.shot}  ·  `:""}TARGET ${f3(m7.total)}${o7(m7.name)?`  ·  ${o7(m7.name)}`:""}`:""},setShare(J6){w=J6},setDaily(J6){if(!J6?.today||d$)return;if(h6=J6,X7)l8(J6)},dispose(){window.removeEventListener("pointerdown",m8,{capture:!0}),window.removeEventListener("keydown",u8),D?.replaceChildren(),D=null,$.length=0,x.length=0}};return C4}function aK(D){let $=new URLSearchParams(D).get("gpu");return $==="mesh"?"mesh":$==="1"||$==="pass"?"pass":"off"}function rK(D,$){let Y=D.getContext(),X=$==="off"?null:Y.getExtension("EXT_disjoint_timer_query_webgl2"),N=[],K=[],M={},J={},Z=null,Q=new WeakSet,H=(E)=>{if(!X||Z)return;let F=K.pop()??Y.createQuery();if(!F)return;Y.beginQuery(X.TIME_ELAPSED_EXT,F),Z={q:F,label:E}},G=()=>{if(!X||!Z)return;Y.endQuery(X.TIME_ELAPSED_EXT),N.push(Z),Z=null},W=(E)=>{if(E.name)return E.name;let F=E.material,C=E.geometry?.attributes?.position?.count??0,U=E.parent,B="";while(U&&!U.isScene){if(U.name){B=U.name+"/";break}U=U.parent}return`${B}${F?.name||F?.type||E.type}#${C}`};return{mode:$,supported:!!X,begin:H,end:G,poll(){if(!X)return;let E=Y.getParameter(X.GPU_DISJOINT_EXT),F=!1;while(N.length){let C=N[0];if(!Y.getQueryParameter(C.q,Y.QUERY_RESULT_AVAILABLE))break;N.shift();let U=Y.getQueryParameter(C.q,Y.QUERY_RESULT);if(K.push(C.q),!E)M[C.label]=(M[C.label]??0)+U/1e6;F=!0}if(!F)return;let R=0;for(let C in M){let U=M[C];R+=U,J[C]=J[C]===void 0?U:J[C]*0.9+U*0.1,M[C]=0}J.total=J.total===void 0?R:J.total*0.9+R*0.1},read(){return{...J}},hookScene(E){if(!X||$!=="mesh")return;E.traverse((F)=>{let R=F;if(!(R.isMesh||R.isPoints||R.isSprite||R.isLine)||Q.has(F))return;Q.add(F);let C=W(F),U=F.onBeforeRender,B=F.onAfterRender;F.onBeforeRender=function(...V){U.apply(this,V),H(C)},F.onAfterRender=function(...V){G(),B.apply(this,V)}})}}}var KD=6,T$=80,qU=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,RU=`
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
}`,PU=`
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
}`,_U=`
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
}`,VU=`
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
}`,AU=`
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
}`;function P8(D,$=4){try{let Y=new w3(4,4,{type:$5,samples:$}),X=D.getRenderTarget();D.setRenderTarget(Y);let N=D.getContext(),K=N.checkFramebufferStatus(N.FRAMEBUFFER)===N.FRAMEBUFFER_COMPLETE;return D.setRenderTarget(X),Y.dispose(),K}catch{return!1}}function IU(D,$,Y,X,N=!0){let K=$,M=2,J=2,Z=N&&P8(D),Q=new G3;Q.setAttribute("position",new Y3([-1,-1,0,3,-1,0,-1,3,0],3));let H=new H2,G=new o0(-1,1,1,-1,0,1),W=new Z3(Q);W.frustumCulled=!1,H.add(W);let E={type:N?$5:j3,format:h3,minFilter:V3,magFilter:V3,wrapS:P0,wrapT:P0,generateMipmaps:!1,stencilBuffer:!1},F=typeof location<"u"?new URLSearchParams(location.search):null,R=F?.get("msaa")?Number(F.get("msaa")):null,C=F?.get("bloom")==="0",U=(f)=>!Z||!f.post?0:R!==null?R:f.tier==="high"?4:f.tier==="medium"?2:0,B=new w3(M,J,{...E,depthBuffer:!0,samples:U(K)}),V=[],O=(f,S,h=qU)=>new A3({vertexShader:h,fragmentShader:f,uniforms:S,depthTest:!1,depthWrite:!1,blending:n5,toneMapped:!1}),k=O(RU,{uTex:{value:null},uTexel:{value:new g7},uThreshold:{value:1},uKnee:{value:0.6}}),P=O(PU,{uTex:{value:null},uTexel:{value:new g7}}),L=O(_U,{uTex:{value:null},uTexel:{value:new g7},uWeight:{value:1}});L.blending=q0,L.blendEquation=m0,L.blendSrc=y5,L.blendDst=y5,L.transparent=!0;let A=O(AU,{uScene:{value:null},uBloom:{value:null},uBloomStrength:{value:0},uSunUv:{value:new g7(0.5,0.5)},uSunOn:{value:0},uAspect:{value:1.7777777777777777},uFlare:{value:1},uTime:{value:0},uVignette:{value:0.34}},VU);A.toneMapped=!0;let T=new a,z=new a;function _(){for(let v of V)v.dispose();if(V=[],!K.bloom||!K.post||C)return;let f=K.tier==="high"?6:5,S=M,h=J;for(let v=0;v<f;v++)if(S=Math.max(2,Math.floor(S/2)),h=Math.max(2,Math.floor(h/2)),V.push(new w3(S,h,{...E,depthBuffer:!1})),Math.min(S,h)<=8)break}function j(f,S){W.material=f,D.setRenderTarget(S),D.render(H,G)}return{render(f,S,h,v){let u=D.autoClear;if(D.autoClear=!0,D.setRenderTarget(B),X.mode==="pass")X.begin("scene");if(D.render(S,h),X.mode==="pass")X.end(),X.begin("post");let $6=D.info.autoReset;D.info.autoReset=!1,D.autoClear=!1;let d=V.length;if(d>0){k.uniforms.uTex.value=B.texture,k.uniforms.uTexel.value.set(1/M,1/J),j(k,V[0]);for(let g=1;g<d;g++){let y=V[g-1];P.uniforms.uTex.value=y.texture,P.uniforms.uTexel.value.set(1/y.width,1/y.height),j(P,V[g])}for(let g=d-2;g>=0;g--){let y=V[g+1];L.uniforms.uTex.value=y.texture,L.uniforms.uTexel.value.set(1/y.width,1/y.height),L.uniforms.uWeight.value=1,j(L,V[g])}}let r=A.uniforms;r.uScene.value=B.texture,r.uBloom.value=d>0?V[0].texture:null,r.uBloomStrength.value=d>0?0.36/d:0,r.uAspect.value=M/J,r.uTime.value=v.time,h.getWorldDirection(z);let q=z.x*Y.x+z.y*Y.y+z.z*Y.z,x=0;if(q>0.05){T.set(h.position.x+Y.x*1000,h.position.y+Y.y*1000,h.position.z+Y.z*1000).project(h);let g=Math.max(Math.abs(T.x),Math.abs(T.y));x=1-Math.min(Math.max((g-0.9)/0.1,0),1),r.uSunUv.value.set(T.x*0.5+0.5,T.y*0.5+0.5)}if(r.uSunOn.value=x,r.uFlare.value=K.post?1:0,j(A,null),X.mode==="pass")X.end();D.info.autoReset=$6,D.autoClear=u},setSize(f,S,h){let v=Math.max(2,Math.floor(f*h)),u=Math.max(2,Math.floor(S*h));if(v===M&&u===J&&V.length>0===(K.bloom&&K.post&&!C))return;M=v,J=u,B.setSize(M,J),_()},setQuality(f){let S=U(f);if(K=f,B.samples!==S)B.dispose(),B=new w3(M,J,{...E,depthBuffer:!0,samples:S});_()},dispose(){B.dispose();for(let f of V)f.dispose();V=[],k.dispose(),P.dispose(),L.dispose(),A.dispose(),Q.dispose()}}}var tK=(D,$)=>{let Y=new mX({canvas:D,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance",stencil:!1});if(!Y.capabilities.isWebGL2)throw Error("WebGL2 is required");Y.outputColorSpace=t2,Y.toneMapping=d3.render.toneMapping==="agx"?S4:T4,Y.toneMappingExposure=d3.render.exposure,Y.shadowMap.enabled=$.shadows,Y.shadowMap.type=Z2,Y.setClearColor(new j7(15185292),1);let X=rK(Y,typeof location<"u"?aK(location.search):"off"),N=new H2,K=new R5(d3.camera.fov,1.7777777777777777,d3.camera.near,d3.camera.far);K.position.set(0,2,-30),K.lookAt(0,1,0);let M=I0(),J=new N$(new j7(1,0.75,0.5),7.5);J.castShadow=$.shadows,J.shadow.mapSize.set($.shadowMapSize,$.shadowMapSize);let Z=J.shadow.camera;Z.left=-KD,Z.right=KD,Z.top=KD,Z.bottom=-KD,Z.near=1,Z.far=T$*2,Z.updateProjectionMatrix(),J.shadow.bias=-0.0005,J.shadow.normalBias=0.02,J.shadow.radius=2.2,N.add(J,J.target);let Q=new Y$(new j7(0.62,0.76,1),new j7(1,0.7,0.46),1.25);N.add(Q),N.fog=new b4(new j7(0.78,0.42,0.27),0.0013);let H=new a(M.x,M.y,M.z).normalize(),G=new a(0,1,0).cross(H).normalize(),W=new a().crossVectors(H,G).normalize(),E=new a,F=null,R=null,C=1,U=1,B=1,V=null,O=[],k=[],P=(_)=>{_.preventDefault();for(let j of O)j()},L=()=>{C=U=0,z.resize();for(let _ of k)_()};D.addEventListener("webglcontextlost",P,!1),D.addEventListener("webglcontextrestored",L,!1);let A=Y.getContext(),T={halfFloatRT:P8(Y,0),msaaHalfFloat:P8(Y,4),floatLinear:Y.extensions.has("OES_texture_float_linear"),timerQuery:Y.extensions.has("EXT_disjoint_timer_query_webgl2"),maxTextureSize:Y.capabilities.maxTextureSize,maxSamples:Y.capabilities.maxSamples,renderer:(()=>{let _=A.getExtension("WEBGL_debug_renderer_info");return String(_?A.getParameter(_.UNMASKED_RENDERER_WEBGL):A.getParameter(A.RENDERER))})()},z={caps:T,gl:Y,scene:N,camera:K,sun:J,hemi:Q,sunDirection:M,quality:$,setPostChain(_){if(F&&F!==_)F.dispose();if(_!==R)R=null;F=_,F?.setSize(C,U,B)},setQuality(_){if(z.quality=_,Y.shadowMap.enabled=_.shadows,J.castShadow=_.shadows,J.shadow.mapSize.x!==_.shadowMapSize)J.shadow.mapSize.set(_.shadowMapSize,_.shadowMapSize),J.shadow.map?.dispose(),J.shadow.map=null;R?.setQuality(_),z.resize()},resize(){let _=Math.max(1,D.clientWidth||window.innerWidth),j=Math.max(1,D.clientHeight||window.innerHeight),f=V??Math.min(window.devicePixelRatio||1,z.quality.dprCap);if(_===C&&j===U&&f===B)return;C=_,U=j,B=f,Y.setPixelRatio(B),Y.setSize(_,j,!1),K.aspect=_/j,K.updateProjectionMatrix(),F?.setSize(_,j,B)},render(_,j){let f=2*KD/J.shadow.mapSize.x;E.set(j.x,j.y+1.3,j.z);let S=Math.round(E.dot(G)/f)*f,h=Math.round(E.dot(W)/f)*f,v=E.dot(H);if(E.set(G.x*S+W.x*h+H.x*v,G.y*S+W.y*h+H.y*v,G.z*S+W.z*h+H.z*v),J.target.position.copy(E),J.position.set(E.x+H.x*T$,E.y+H.y*T$,E.z+H.z*T$),J.target.updateMatrixWorld(),X.mode==="mesh")X.hookScene(N);if(F)F.render(Y,N,K,_);else Y.setRenderTarget(null),Y.render(N,K);X.poll()},setDprOverride(_){V=_===null?null:Math.max(0.5,Math.min(_,4)),z.resize()},gpuTimes(){return X.supported?X.read():null},onContextLost(_){O.push(_)},onContextRestored(_){k.push(_)},stats(){return{calls:Y.info.render.calls,triangles:Y.info.render.triangles,textures:Y.info.memory.textures,programs:Y.info.programs?.length??0}},dispose(){D.removeEventListener("webglcontextlost",P,!1),D.removeEventListener("webglcontextrestored",L,!1),F?.dispose(),Y.dispose()}};z.resize();{if(!T.halfFloatRT)console.warn("[skim] RGBA16F not renderable: 8-bit post chain (no HDR bloom)");R=IU(Y,$,M,X,T.halfFloatRT),z.setPostChain(R)}return z};var S$=1.117,zU=0.0005,kU=7411,MD=512,_8=8,eK=`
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
  vec2 uv = vec2(atan(dir.x, dir.z) * 0.15915494 + uSkyCloudRot, el * ${(1/S$).toFixed(6)});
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
`,TU=`
precision highp float;
precision highp sampler2D;
${eK}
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
  for (int i = 0; i < ${MD}; i++) {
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
  float el = vUv.y * ${S$.toFixed(4)};
  vec3 d = vec3(sin(az) * cos(el), sin(el), cos(az) * cos(el));
  float fadeTop = smoothstep(${S$.toFixed(4)}, ${(S$-0.12).toFixed(4)}, el);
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
`,SU=(D)=>Math.min(1,Math.max(0,D));function jU(){let D=q3(kU),$=I0(),Y=Math.atan2($.x,$.z),X=new Float32Array(MD*2*4),N=0,K=Math.PI/180,M=(G,W,E,F,R,C,U)=>{if(N>=MD)return;let B=Math.cos(W),V=N*4;X[V]=Math.sin(G)*B,X[V+1]=Math.sin(W),X[V+2]=Math.cos(G)*B,X[V+3]=E;let O=(MD+N)*4;X[O]=F,X[O+1]=R,X[O+2]=C,X[O+3]=U,N++},J=(G,W,E,F,R,C)=>{let U=Math.atan2(Math.sin(G-Y),Math.cos(G-Y)),B=E/2+7*K;if(Math.abs(U)<B&&W<24*K)U=(U<0?-1:1)*B,G=Y+U;let V=D(),O=D()*0.6-0.3;for(let P=0;P<C;P++){let L=(P+0.5)/C*2-1+(D()-0.5)*(1.2/C),A=Math.max(0,1-Math.pow(Math.abs(L-O),1.6)),T=F*(0.27+0.3*A)*(0.85+0.3*D()),z=W+T*0.5+A*F*0.38*D();M(G+L*E*0.5/Math.cos(z),z,T,W,R,V,F)}let k=C>=7?3:1;for(let P=0;P<k;P++){let L=O+(D()-0.5)*0.45,A=F*(0.34+0.12*D()),T=W+F*(0.55+0.25*D());M(G+L*E*0.5/Math.cos(T),T,A,W,R,V,F)}},Z=14;for(let G=0;G<Z;G++){let W=(G+0.15+D()*0.7)/Z*Math.PI*2;J(W,(7+D()*12)*K,(14+D()*12)*K,(6.5+D()*5)*K,0.1+D()*0.16,10+Math.floor(D()*4))}let Q=9;for(let G=0;G<Q;G++){let W=(G+D()*0.9)/Q*Math.PI*2;J(W,(2.4+D()*3.6)*K,(15+D()*16)*K,(1+D()*1)*K,0.5+D()*0.2,12+Math.floor(D()*4))}for(let G=0;G<26;G++){let W=D()*Math.PI*2,E=(6+D()*D()*34)*K,F=(1.6+D()*2.2)*K,R=SU(0.42-E*0.8+D()*0.15),C=2+D()*0.99,U=2+Math.floor(D()*3);for(let B=0;B<U;B++)M(W+B*F*1.3/Math.cos(E),E+(D()-0.5)*F*0.4,F*(1-B*0.15),E-F*0.8,R,C,F*2)}let H=4;for(let G=0;G<H;G++){let W=(G+0.2+D()*0.6)/H*Math.PI*2+0.5;J(W,(25+D()*12)*K,(20+D()*14)*K,(8+D()*5)*K,0.03+D()*0.06,8+Math.floor(D()*2))}return{data:X,count:N}}function wU(){let D=I0(),$=new w3(2048,512,{type:$5,format:h3,minFilter:V3,magFilter:V3,wrapS:p0,wrapT:P0,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),Y={uSunDir:{value:new a(D.x,D.y,D.z)},uSunColor:{value:new j7(1,0.78,0.52).multiplyScalar(6)},uSkyZenith:{value:new j7(0.1,0.25,0.42)},uSkyMid:{value:new j7(0.46,0.4,0.42)},uSkyHorizon:{value:new j7(0.82,0.385,0.215)},uSkyHaze:{value:new j7(0.84,0.44,0.27)},uSkyGlow:{value:new j7(1,0.48,0.18)},uSkyCloudTex:{value:$.texture},uSkyCloudRot:{value:0}};return{glsl:eK,uniforms:Y,cloudTarget:$}}function DM(){let D=wU(),$=null,Y=null,X=null,N=null,K=null,M=new o0(-1,1,1,-1,0,1);async function J(){for(let Q=0;Q<_8;Q++)Z(Q,Q+1),Y?.renderer.gl.getContext().flush(),await new Promise((H)=>setTimeout(H,0))}function Z(Q=0,H=_8){if(!Y||!K)return;let G=Y.renderer.gl,W=D.cloudTarget,E=G.getRenderTarget(),F=G.autoClear;G.autoClear=!1;let R=Math.ceil(W.width/_8);W.scissorTest=!0;for(let C=Q;C<H;C++)W.scissor.set(C*R,0,Math.min(R,W.width-C*R),W.height),G.setRenderTarget(W),G.render(K,M);W.scissorTest=!1,W.scissor.set(0,0,W.width,W.height),G.setRenderTarget(E),G.autoClear=F}return{name:"sky",shader:D,async init(Q){Y=Q;let G=Q.quality.tier==="low"?1536:Q.quality.tier==="high"?4096:2560;if(D.cloudTarget.setSize(G,G/4),Q.renderer.caps&&!Q.renderer.caps.halfFloatRT)D.cloudTarget.texture.type=j3;let W=jU();X=new T5(W.data,MD,2,h3,o5),X.minFilter=i5,X.magFilter=i5,X.generateMipmaps=!1,X.needsUpdate=!0,N=new A3({uniforms:{...D.uniforms,uPuffs:{value:X},uPuffCount:{value:W.count}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:TU,depthTest:!1,depthWrite:!1,blending:n5,toneMapped:!1}),N.uniforms.uSkyCloudTex={value:null},K=new H2;let E=new Z3(new E2(2,2),N);E.frustumCulled=!1,K.add(E),await J();let F=new A3({side:Q5,depthWrite:!1,depthTest:!1,uniforms:{...D.uniforms},vertexShader:`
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
          }`});$=new Z3(new m4(1,32,16),F),$.frustumCulled=!1,$.renderOrder=-1000,Q.scene.add($)},update(Q,H){D.uniforms.uSkyCloudRot.value=H.time*zU*0.15915494},onContextRestored(){Z()},dispose(){if($&&Y)Y.scene.remove($),$.geometry.dispose(),$.material.dispose();if(K)K.children[0]?.geometry.dispose();N?.dispose(),X?.dispose(),D.cloudTarget.dispose(),$=null,K=null,N=null,X=null}}}var t0=-46,JD=44,XM=84,j$=JD+XM;function w$(D,$,Y){let X=Math.imul(D,374761393)+Math.imul($,668265263)+Math.imul(Y,1442695041)|0;return X=Math.imul(X^X>>>13,1274126177),X^=X>>>16,(X>>>0)/4294967296}function A8(D,$,Y,X=0){let N=Math.floor(D),K=Math.floor($),M=D-N,J=$-K;M=M*M*(3-2*M),J=J*J*(3-2*J);let Z=(E)=>X>0?(E%X+X)%X:E,Q=w$(Z(N),Z(K),Y),H=w$(Z(N+1),Z(K),Y),G=w$(Z(N),Z(K+1),Y),W=w$(Z(N+1),Z(K+1),Y);return Q+(H-Q)*M+(G-Q)*J+(Q-H-G+W)*M*J}function e0(D,$,Y,X=4){let N=0.5,K=0,M=0;for(let J=0;J<X;J++)K+=N*A8(D,$,Y+J*17),M+=N,D=D*2.03+11.3,$=$*2.03+7.7,N*=0.5;return K/M}function fU(D,$){let X=new Float32Array(65536),N=new Float32Array(65536),K=q3(D^20905),M=new Float32Array(65536);for(let Q=0;Q<65536;Q++)M[Q]=K();for(let Q=0;Q<256;Q++)for(let H=0;H<256;H++){let G=H/256,W=Q/256,E=0,F=0,R=0.5;for(let B=0,V=4;B<5;B++,V*=2)E+=R*A8(G*V,W*V,D+B*31,V),R*=0.5;R=0.5;for(let B=0,V=3;B<4;B++,V*=2)F+=R*A8(G*V,W*V,D+200+B*13,V),R*=0.5;let C=Q*256+H,U=(M[C]*2+M[Q*256+(H+1)%256]+M[(Q+1)%256*256+H])/4;X[C]=E*0.75+U*0.2,N[C]=F/0.9375}let J=new Uint8Array(262144);for(let Q=0;Q<256;Q++)for(let H=0;H<256;H++){let G=Q*256+H,W=X[Q*256+(H+1)%256]-X[Q*256+(H+256-1)%256],E=X[(Q+1)%256*256+H]-X[(Q+256-1)%256*256+H];J[G*4]=V6(128+W*420,0,255),J[G*4+1]=V6(128+E*420,0,255),J[G*4+2]=V6(N[G]*255,0,255),J[G*4+3]=M[G]*255}let Z=new T5(J,256,256,h3,j3);return Z.wrapS=Z.wrapT=p0,Z.minFilter=Z5,Z.magFilter=V3,Z.generateMipmaps=!0,Z.anisotropy=$,Z.needsUpdate=!0,Z}class I8{pos=[];col=[];sway=[];nrm=[];tri(D,$,Y,X,N=0,K=N,M=N,J=0,Z,Q,H){if(this.pos.push(D.x,D.y,D.z,$.x,$.y,$.z,Y.x,Y.y,Y.z),Z&&Q&&H)this.nrm.push(Z.x,Z.y,Z.z,Q.x,Q.y,Q.z,H.x,H.y,H.z);else{let G=$.x-D.x,W=$.y-D.y,E=$.z-D.z,F=Y.x-D.x,R=Y.y-D.y,C=Y.z-D.z,U=W*C-E*R,B=E*F-G*C,V=G*R-W*F,O=Math.hypot(U,B,V)||1;U/=O,B/=O,V/=O,this.nrm.push(U,B,V,U,B,V,U,B,V)}for(let G=0;G<3;G++)this.col.push(X[0],X[1],X[2]);this.sway.push(N,J,K,J,M,J)}quad(D,$,Y,X,N,K=0,M=0){this.tri(D,$,Y,N,K,K,K,M),this.tri(D,Y,X,N,K,K,K,M)}box(D,$,Y,X,N,K,M,J,Z=0,Q=0,H=0){let G=new h7().makeRotationY(M);if(Z!==0)G.multiply(new h7().makeRotationX(Z));let W=(R,C,U)=>new a(R*X*0.5,C*N*0.5,U*K*0.5).applyMatrix4(G).add(new a(D,$,Y)),E=[W(-1,-1,-1),W(1,-1,-1),W(1,1,-1),W(-1,1,-1),W(-1,-1,1),W(1,-1,1),W(1,1,1),W(-1,1,1)],F=(R,C,U,B)=>this.quad(E[R],E[C],E[U],E[B],J,Q,H);F(4,5,6,7),F(1,0,3,2),F(5,1,2,6),F(0,4,7,3),F(7,6,2,3),F(0,1,5,4)}build(){let D=new G3;return D.setAttribute("position",new Y3(this.pos,3)),D.setAttribute("color",new Y3(this.col,3)),D.setAttribute("aSway",new Y3(this.sway,2)),D.setAttribute("normal",new Y3(this.nrm,3)),D.computeBoundingSphere(),D}}var n3=(D,$)=>[D[0]*$,D[1]*$,D[2]*$],J4=(D,$,Y)=>[D[0]+($[0]-D[0])*Y,D[1]+($[1]-D[1])*Y,D[2]+($[2]-D[2])*Y];function vU(D,$,Y,X,N,K){let M=(7.5+$()*4.5)*K,J=$()*Math.PI*2,Z=(0.5+$()*2)*K,Q=$()*6.283,H=7,G=6,W=(B)=>new a(Y+Math.cos(J)*Z*B*B,X-0.3+(M+0.3)*B,N+Math.sin(J)*Z*B*B),E=(B)=>K*(0.24-0.11*B+0.1*Math.max(0,1-B*7)),F=[0.085,0.06,0.045];for(let B=0;B<7;B++){let V=B/7,O=(B+1)/7,k=W(V),P=W(O),L=E(V),A=E(O),T=n3(F,B%2?0.82:1);for(let z=0;z<6;z++){let _=z/6*Math.PI*2,j=(z+1)/6*Math.PI*2,f=(r,q,x)=>new a(r.x+Math.cos(x)*q,r.y,r.z+Math.sin(x)*q),S=V*V*0.25,h=O*O*0.25,v=f(k,L,_),u=f(k,L,j),$6=f(P,A,j),d=f(P,A,_);D.tri(v,$6,u,T,S,h,S,Q),D.tri(v,d,$6,T,S,h,h,Q)}}let R=W(1),C=12+Math.floor($()*4),U=7;for(let B=0;B<C;B++){let V=B/C*Math.PI*2+$()*0.5,O=$(),k=-0.35+1.45*O*O+0.25*$(),L=(3+$()*1.3)*K/U,A=0.13+$()*0.1,T=(0.85+$()*0.3)*K,z=J4([0.012,0.022,0.008],[0.03,0.046,0.012],$()),_=k<-0.1?J4(z,[0.1,0.07,0.03],0.6):z,j=new a(-Math.sin(V),0,Math.cos(V)),f=[R.clone()];for(let S=1;S<=U;S++){let h=new a(Math.cos(k)*Math.cos(V),Math.sin(k),Math.cos(k)*Math.sin(V));f.push(f[S-1].clone().addScaledVector(h,L)),k-=A*(0.55+0.22*S)}for(let S=0;S<U;S++){let h=f[S],v=f[S+1],u=h.clone().add(v).multiplyScalar(0.5),$6=v.clone().sub(h).normalize(),d=T*Math.pow(Math.sin(Math.PI*(S+0.75)/(U+0.7)),0.7),r=0.35+0.65*S/U,q=0.35+0.65*(S+1)/U;for(let x of[-1,1])for(let g=0;g<2;g++){let y=g===0?h:u,o=g===0?u:v,A6=y.clone().add(o).multiplyScalar(0.5).addScaledVector(j,x*d*0.8).addScaledVector($6,d*0.3);A6.y-=d*0.55,D.tri(y,o,A6,_,r,q,q+0.15,Q)}}}}function $M(D,$,Y,X,N,K){let M=J4([0.03,0.05,0.02],[0.09,0.1,0.035],$()),J=0.55+$()*0.35,Z=Math.floor($()*1000),Q=(W)=>{let E=K*(0.75+0.5*e0(W.x*2+W.y*3+5,W.z*2-W.y+9,Z,2));return new a(Y+W.x*E,X+Math.max(W.y,-0.2)*E*J,N+W.z*E)},H=[new a(1,0,0),new a(-1,0,0),new a(0,1,0),new a(0,-1,0),new a(0,0,1),new a(0,0,-1)],G=[[0,2,4],[4,2,1],[1,2,5],[5,2,0],[4,3,0],[1,3,4],[5,3,1],[0,3,5]];for(let W of G){let E=H[W[0]],F=H[W[1]],R=H[W[2]];if(E.y<0||F.y<0||R.y<0)continue;let C=E.clone().add(F).normalize(),U=F.clone().add(R).normalize(),B=R.clone().add(E).normalize();for(let[V,O,k]of[[E,C,B],[C,F,U],[B,U,R],[C,U,B]])D.tri(Q(V),Q(O),Q(k),n3(M,0.8+0.4*$()),0.04,0.04,0.04,Z,V,O,k)}}function YM(D,$,Y,X,N,K,M,J,Z){let Q=new h7().makeRotationY(J),H=(U,B,V)=>new a(U,B,V).applyMatrix4(Q).add(new a($,Y,X)),G=H(-N/2,0,K/2),W=H(N/2,0,K/2),E=H(N/2,0,-K/2),F=H(-N/2,0,-K/2),R=H(-N/2,M,0),C=H(N/2,M,0);D.quad(G,W,C,R,Z),D.quad(E,F,R,C,n3(Z,0.85)),D.tri(W,E,C,n3(Z,0.7)),D.tri(F,G,R,n3(Z,0.7))}function yU(D,$,Y,X,N,K){let M=7+$()*5,J=5.5+$()*2,Z=3+$()*1.6,Q=1+$()*1.2,H=[[0.34,0.3,0.25],[0.17,0.23,0.26],[0.36,0.23,0.15],[0.24,0.26,0.2],[0.38,0.34,0.29]],G=[[0.16,0.085,0.06],[0.09,0.09,0.1],[0.2,0.12,0.08]],W=H[Math.floor($()*H.length)],E=G[Math.floor($()*G.length)],F=new h7().makeRotationY(K),R=(A,T)=>new a(A,0,T).applyMatrix4(F),C=[0.16,0.115,0.085];for(let A of[-1,1])for(let T of[-1,1]){let z=R(A*(M/2-0.4),T*(J/2-0.4));D.box(Y+z.x,X+Q/2-0.5,N+z.z,0.3,Q+1,0.3,K,C)}D.box(Y,X+Q+Z/2,N,M,Z,J,K,W),YM(D,Y,X+Q+Z,N,M+0.9,J+0.9,1.5+$()*0.9,K,E);let U=R(0,J/2+1.1);D.box(Y+U.x,X+Q-0.08,N+U.z,M,0.16,2.2,K,C);let B=R(0,J/2+2.15);D.box(Y+B.x,X+Q+0.95,N+B.z,M,0.08,0.08,K,[0.4,0.38,0.34]);let V=R(M*0.5+1.6,-0.6);D.box(Y+V.x,X+Q+Z*0.4,N+V.z,3.2,Z*0.8,J*0.7,K,n3(W,0.9)),YM(D,Y+V.x,X+Q+Z*0.8,N+V.z,3.9,J*0.7+0.7,1,K,E);let O=R(0,J/2+1);D.box(Y+O.x,X+Q+Z-0.25,N+O.z,M*0.9,0.1,2.3,K,n3(E,1.2),0.16);for(let A=0;A<=4;A++){let T=R((A/4-0.5)*(M-0.1),J/2+2.15);D.box(Y+T.x,X+Q+0.48,N+T.z,0.08,0.95,0.08,K,[0.4,0.38,0.34])}let k=R(0,J/2+0.02);D.box(Y+k.x,X+Q+Z-0.14,N+k.z,M+0.1,0.28,0.1,K,n3(W,0.45)),D.box(Y,X+Q+0.1,N,M+0.06,0.2,J+0.06,K,n3(W,0.5));let P=R(-M*0.28,-J*0.2);D.box(Y+P.x,X+Q+Z+1.3,N+P.z,0.7,1.6,0.7,K,n3(E,1.4));let L=3+Math.floor($()*2);for(let A=0;A<L;A++){let T=((A+0.5)/L-0.5)*(M-1.2),z=R(T,J/2+0.03),_=$()<0.4,j=A===1;D.box(Y+z.x,X+Q+(j?1.05:1.55),N+z.z,j?1:1.3,j?2.1:1.1,0.06,K,_?[1.6,0.95,0.4]:[0.03,0.04,0.06]);let f=R(T,J/2+0.01);if(D.box(Y+f.x,X+Q+(j?1.08:1.55),N+f.z,j?1.25:1.55,j?2.25:1.35,0.05,K,[0.42,0.4,0.36]),!j){let S=R(T,J/2+0.12);D.box(Y+S.x,X+Q+0.92,N+S.z,1.6,0.07,0.22,K,[0.42,0.4,0.36])}}}function f$(D,$,Y,X,N){let K=new h7().makeRotationY(N),M=(P,L)=>new a(P,0,L).applyMatrix4(K),J=[0.3,0.24,0.18],Z=[0.2,0.36,0.42],Q=[0.52,0.5,0.46],H=2.3;for(let P of[-1,1])for(let L of[-1,1]){let A=M(P*1.45,L*1.45);D.box($+A.x,Y+1.15-0.4,X+A.z,0.2,3.0999999999999996,0.2,N,J)}for(let P of[-1,1]){let L=M(0,P*1.45);D.box($+L.x,Y+1.15,X+L.z,3.4,0.1,0.1,N,J,0)}D.box($,Y+2.3,X,3.9,0.18,3.9,N,J);let G=M(0,-0.45);D.box($+G.x,Y+2.3+1.15,X+G.z,2.7,2.2,2.5,N,Z);let W=M(0,0.82);D.box($+W.x,Y+2.3+1.5,X+W.z,2.2,0.7,0.06,N,[0.06,0.09,0.12]),D.box($+G.x,Y+2.3+2.4,X+G.z+0.2,3.7,0.14,3.9,N,Q,0.07);let E=M(0,1.9);D.box($+E.x,Y+2.3+0.95,X+E.z,3.9,0.07,0.07,N,Q);for(let P of[-1,1]){let L=M(P*1.9,1.9);D.box($+L.x,Y+2.3+0.5,X+L.z,0.08,0.95,0.08,N,Q)}let F=5.4,R=Math.atan2(2.3,F*0.94),C=M(-1.95-F*Math.cos(R)/2,1.2),U=new h7().makeRotationY(N).multiply(new h7().makeRotationZ(R)),B=(P,L,A)=>new a(P,L,A).applyMatrix4(U).add(new a($+C.x,Y+1.15,X+C.z)),V=(P,L,A,T,z)=>{let _=F/2,j=B(-_,L,A),f=B(_,L,A),S=B(_,L,T),h=B(-_,L,T),v=B(-_,P,A),u=B(_,P,A),$6=B(_,P,T),d=B(-_,P,T);D.quad(j,h,S,f,z),D.quad(v,u,$6,d,n3(z,0.7)),D.quad(v,j,f,u,n3(z,0.8)),D.quad(h,d,$6,S,n3(z,0.8))};V(-0.08,0.02,-0.6,0.6,J),V(0.85,0.92,-0.62,-0.56,Q),V(0.85,0.92,0.56,0.62,Q);let O=M(1.2,-1.4);D.box($+O.x,Y+2.3+3.6,X+O.z,0.06,2.6,0.06,N,Q);let k=M(1.65,-1.4);D.box($+k.x,Y+2.3+4.55,X+k.z,0.85,0.5,0.03,N,[0.95,0.2,0.08],0,0.45,1.3)}function V8(D,$,Y,X,N,K,M,J,Z,Q){let W=N-Y,E=K-X,F=Math.hypot(W,E),R=W/F,C=E/F,U=[];for(let k=0;k<=44;k++)for(let P=0;P<=10;P++){let L=k/44,A=P/10*2-1,T=(e0(L*4,$*3.1,$)-0.5)*M*0.6,z=Y+W*L-C*(A*M*0.5+T),_=X+E*L+R*(A*M*0.5+T),j=l6(0,Z,L)*Math.pow(l6(1,1-Q,L),0.7),f=Math.pow(Math.max(0,1-A*A),1.3),S=e0(L*6+3,A*1.6+5,$+7,4),h=e0(L*1.7+9,0.5,$+3,2);U.push(new a(z,J*j*f*(0.25+0.7*S+0.6*h)-1.5,_))}let B=(k,P)=>U[V6(k,0,44)*11+V6(P,0,10)],V=[];for(let k=0;k<=44;k++)for(let P=0;P<=10;P++){let L=B(k+1,P).clone().sub(B(k-1,P)),T=B(k,P+1).clone().sub(B(k,P-1)).cross(L).normalize();if(T.y<0)T.negate();V.push(T)}let O=(k,P)=>V[k*11+P];for(let k=0;k<44;k++)for(let P=0;P<10;P++){let L=B(k,P),A=B(k+1,P),T=B(k+1,P+1),z=B(k,P+1),_=e0(k*0.35,P*0.5,$+99,3),j=J4([0.055,0.075,0.04],[0.12,0.11,0.06],_);D.tri(L,T,A,j,0,0,0,0,O(k,P),O(k+1,P+1),O(k+1,P)),D.tri(L,z,T,j,0,0,0,0,O(k,P),O(k,P+1),O(k+1,P+1))}}function NM(){let D=null,$=[],Y=[],X={value:0},N=null,K=null,M=0,J={height:0,normal:{x:0,y:1,z:0},velocity:{x:0,y:0,z:0},foam:0,breaking:0,depth:0,wetness:0,seabed:0},Z=[],Q=[];function H(z,_,j,f,S,h=0,v=1){let u=I0(),$6=Math.hypot(u.x,u.z),d=-u.x/$6,r=-u.z/$6,q=-r*j,x=d*j,g=(y,o)=>{let A6=z+d*f*y+q*o,E6=_+r*f*y+x*o;return[A6,R(A6,E6)+0.03+0.05*Math.min(f/30,1),E6,S+(h-S)*y]};for(let y=0;y<v;y++){let o=y/v,A6=(y+1)/v,E6=[g(o,-1),g(o,1),g(A6,1),g(A6,-1)];for(let X6 of[0,1,2,0,2,3]){let N6=E6[X6];Z.push(N6[0],N6[1],N6[2]),Q.push(0.05,0.03,0.06,N6[3])}}}let G=new h7,W=new a,E=new a,F=new a;function R(z,_){let j=D.water.seabedAt(z,_);if(_>=t0)return j;let f=l6(t0,t0-34,_),S=e0(z*0.021+40,_*0.034+9,11),h=e0(z*0.0062+3,_*0.0105+17,23,3),v=l6(-105,-320,_);return j+f*(0.6+7.5*S*h)+v*(5+30*h)}function C(z,_){if(_>=t0)return 0;let j=l6(t0-4,t0-30,_),f=e0(z*0.021+40,_*0.034+9,11),S=l6(-95,-170,_);return V6(j*l6(0.38,0.62,f)+S,0,1)}function U(z){let _=[],j=[];for(let x=-1500;x<-700;x+=100)_.push(x);for(let x=-700;x<-60;x+=20)_.push(x);for(let x=-60;x<60;x+=2)_.push(x);for(let x=60;x<700;x+=20)_.push(x);for(let x=700;x<=1500;x+=100)_.push(x);for(let x=-340;x<-50;x+=10)j.push(x);for(let x=-50;x<-14;x+=3)j.push(x);for(let x=-14;x<30;x+=1)j.push(x);for(let x=30;x<=130;x+=5)j.push(x);let f=_.length,S=j.length,h=new Float32Array(f*S*3),v=new Float32Array(f*S);for(let x=0;x<S;x++)for(let g=0;g<f;g++){let y=(x*f+g)*3;h[y]=_[g],h[y+1]=R(_[g],j[x]),h[y+2]=j[x],v[x*f+g]=C(_[g],j[x])}let u=[];for(let x=0;x<S-1;x++)for(let g=0;g<f-1;g++){let y=x*f+g,o=y+1,A6=y+f,E6=A6+1;u.push(y,A6,o,o,A6,E6)}let $6=new G3;$6.setAttribute("position",new Y3(h,3)),$6.setAttribute("aVeg",new Y3(v,1)),$6.setIndex(u),$6.computeVertexNormals();let d=fU(z.seed*0+1337,Math.min(z.quality.tier==="low"?2:8,z.renderer.gl.capabilities.getMaxAnisotropy()));Y.push(d);let r=new b5({color:new j7(1,1,1),roughness:0.95,metalness:0,fog:!1});r.onBeforeCompile=(x)=>{Object.assign(x.uniforms,z.water.shader.uniforms,z.sky.uniforms,{uSandTex:{value:d}}),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
attribute float aVeg;
varying vec3 vSandWorld;
varying vec3 vSandNrm;
varying float vVeg;`).replace("#include <project_vertex>",`#include <project_vertex>
vSandWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
vSandNrm = normalize(mat3(modelMatrix) * normal);
vVeg = aVeg;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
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
          #include <opaque_fragment>`)},r.customProgramCacheKey=()=>"skim-sand-v1";let q=new Z3($6,r);return q.receiveShadow=!0,q.frustumCulled=!1,q}function B(z){let _=new b5({vertexColors:!0,roughness:0.92,metalness:0,side:b3,fog:!1});return _.onBeforeCompile=(j)=>{Object.assign(j.uniforms,z.sky.uniforms,{uSceneTime:X}),j.vertexShader=j.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aSway;
uniform float uSceneTime;
varying vec3 vScWorld;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          {
            float ph = aSway.y + uSceneTime * 1.15;
            transformed.x += sin(ph + position.y * 0.35) * 0.24 * aSway.x;
            transformed.z += cos(ph * 0.83 + position.x * 0.3) * 0.17 * aSway.x;
            transformed.y += sin(ph * 1.7 + position.x * 0.9) * 0.08 * aSway.x;
          }`).replace("#include <project_vertex>",`#include <project_vertex>
vScWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),j.fragmentShader=j.fragmentShader.replace("#include <common>",`#include <common>
${z.sky.glsl}
varying vec3 vScWorld;`).replace("#include <opaque_fragment>",`outgoingLight = skyFog(outgoingLight, vScWorld, cameraPosition);
outgoingLight = mix(outgoingLight, uSkyHaze * 0.92, smoothstep(40.0, 420.0, distance(vScWorld, cameraPosition)) * 0.42);
#include <opaque_fragment>`)},_.customProgramCacheKey=()=>"skim-scenery-v1",_}function V(z){let _=new I8,j=q3(90210);for(let[$6,d]of[[-58,-25],[46,-27],[-260,-27],[250,-27]])H($6+1,d+1,2.2,2.5,0.55,0.55,1),H($6,d,1.9,20,0.5,0,4);f$(_,-58,R(-58,-25),-25,0.25),f$(_,46,R(46,-27),-27,-0.2),f$(_,-260,R(-260,-27),-27,0.1),f$(_,250,R(250,-27),-27,0);let f=($6,d,r)=>{vU(_,j,$6,R($6,d),d,r),H($6,d,0.3*r,26*r,0.5,0.35,5);let q=I0(),x=Math.hypot(q.x,q.z);H($6-q.x/x*24*r,d-q.z/x*24*r,2.6*r,14*r,0.4,0,3)},S=[[-84,9,1.15],[72,8,1.15],[-170,6,1],[150,6,1],[-20,3,1.05],[-330,5,0.95],[300,5,0.95]];for(let[$6,d,r]of S)for(let q=0;q<d;q++)f($6+(j()-0.5)*60,-40-j()*26,r*(0.8+j()*0.45));for(let $6=0;$6<12;$6++)f((j()-0.5)*1100,-52-j()*50,0.8+j()*0.4);let h=[-128,-96,-30,18,96,132,196,-215,-290,330];for(let $6 of h){let d=-66-j()*16,r=$6+(j()-0.5)*10;yU(_,j,r,R(r,d)+0.2,d,(j()-0.5)*0.5),H(r+2,d+2,6.5,4,0.6,0.6,1),H(r,d,5.5,22,0.55,0,4)}for(let $6=0;$6<150;$6++){let d=(j()-0.5)*760,r=t0-8-j()*85;if(C(d,r)<0.3)continue;let q=1.2+j()*j()*4.5;if($M(_,j,d,R(d,r)-0.1,r,q),j()<0.5)$M(_,j,d+q*(0.6+j()),R(d+q,r+1)-0.1,r+1,q*(0.5+j()*0.4))}for(let $6=0;$6<520;$6++){let d=(j()-0.5)*520,r=t0-1-j()*j()*40;if(C(d,r)<0.15&&j()<0.75)continue;let q=R(d,r),x=4+Math.floor(j()*3),g=0.45+j()*0.6,y=J4([0.07,0.085,0.03],[0.2,0.17,0.07],j()),o=j()*6.283;for(let A6=0;A6<x;A6++){let E6=j()*6.283,X6=0.25+j()*0.45,N6=d+(j()-0.5)*0.4,e=r+(j()-0.5)*0.4,p=0.07;_.tri(new a(N6-Math.sin(E6)*0.07,q-0.05,e+Math.cos(E6)*0.07),new a(N6+Math.sin(E6)*0.07,q-0.05,e-Math.cos(E6)*0.07),new a(N6+Math.cos(E6)*X6,q+g,e+Math.sin(E6)*X6),y,0,0,0.35,o)}}V8(_,5,-1050,-700,-760,420,330,64,0.3,0.35),V8(_,9,1150,-700,1000,330,340,56,0.3,0.35),V8(_,14,-1700,-640,1700,-690,520,62,0.04,0.04);let v=_.build(),u=new Z3(v,B(z));return u.frustumCulled=!1,u}function O(z){let _=new I8,j=q3(4242+z.seed*0),f=I0(),S=Math.hypot(f.x,f.z),h=-f.x/S,v=-f.z/S,u=Math.min(1/Math.tan(Math.asin(f.y)),7),$6=(X6,N6,e,p)=>{let w6=p*u,_6=-v*e,n6=h*e,b=R(X6,N6)+0.006,v6=R(X6+h*w6,N6+v*w6)+0.006,Q6=[[X6-_6,b,N6-n6,0.5],[X6+_6,b,N6+n6,0.5],[X6+_6*0.6+h*w6,v6,N6+n6*0.6+v*w6,0],[X6-_6*0.6+h*w6,v6,N6-n6*0.6+v*w6,0]];for(let M6 of[0,1,2,0,2,3]){let O6=Q6[M6];Z.push(O6[0],O6[1],O6[2]),Q.push(0.05,0.035,0.05,O6[3])}},d=()=>{let X6=j(),N6=(j()-0.5)*(j()<0.6?36:110),e;if(X6<0.34)e=-9.5+(j()+j()-1)*2.2+Math.sin(N6*0.21)*1.1;else if(X6<0.6)e=-21+(j()+j()-1)*3+Math.sin(N6*0.13+2)*1.6;else e=-42+j()*46;return[N6,e]},r=[[0.2,0.17,0.15],[0.36,0.3,0.25],[0.5,0.45,0.4],[0.12,0.11,0.11],[0.62,0.56,0.5]];for(let X6=0;X6<520;X6++){let[N6,e]=d(),p=R(N6,e),w6=0.012+j()*j()*0.05,_6=w6*(0.45+j()*0.4),n6=n3(r[Math.floor(j()*r.length)],0.8+j()*0.4),b=j()*6.283,v6=()=>0.75+j()*0.5,Q6=[];for(let C6=0;C6<4;C6++){let G6=b+C6/4*Math.PI*2;Q6.push(new a(N6+Math.cos(G6)*w6*v6(),p+_6*0.25,e+Math.sin(G6)*w6*v6()))}let M6=new a(N6,p+_6,e),O6=new a(N6,p-_6*0.3,e);for(let C6=0;C6<4;C6++)_.tri(Q6[C6],M6,Q6[(C6+1)%4],n6),_.tri(Q6[(C6+1)%4],O6,Q6[C6],n3(n6,0.7));$6(N6,e,w6*0.9,_6)}let q=[[0.85,0.78,0.7],[0.8,0.62,0.55],[0.9,0.86,0.8],[0.7,0.55,0.42]];for(let X6=0;X6<170;X6++){let[N6,e]=d(),p=R(N6,e),w6=0.018+j()*0.03,_6=q[Math.floor(j()*q.length)],n6=j()*6.283,b=new a(N6-Math.cos(n6)*w6*0.7,p+0.002,e-Math.sin(n6)*w6*0.7),v6=new a(N6,p+w6*0.45,e),Q6=[];for(let M6=0;M6<=4;M6++){let O6=n6+(M6/4*2-1)*1.25;Q6.push(new a(N6+Math.cos(O6)*w6,p+0.002,e+Math.sin(O6)*w6))}for(let M6=0;M6<4;M6++){let O6=n3(_6,M6%2?0.82:1.05);_.tri(Q6[M6],v6,Q6[M6+1],O6)}_.tri(b,v6,Q6[0],n3(_6,0.8)),_.tri(Q6[4],v6,b,n3(_6,0.8)),$6(N6,e,w6*0.9,w6*0.45)}for(let X6=0;X6<46;X6++){let[N6,e]=d(),p=4+Math.floor(j()*5),w6=J4([0.07,0.06,0.03],[0.16,0.12,0.04],j());for(let _6=0;_6<p;_6++){let n6=j()*6.283,b=N6+(j()-0.5)*0.12,v6=e+(j()-0.5)*0.12,Q6=0.008+j()*0.014,M6=4,O6=0.05+j()*0.08;for(let C6=0;C6<M6;C6++){let G6=b+Math.cos(n6)*O6,U6=v6+Math.sin(n6)*O6,m=-Math.sin(n6)*Q6,j6=Math.cos(n6)*Q6,d6=R(b,v6)+0.004+Math.sin(C6/M6*Math.PI)*0.012,$7=R(G6,U6)+0.004+Math.sin((C6+1)/M6*Math.PI)*0.012;_.quad(new a(b-m,d6,v6-j6),new a(b+m,d6,v6+j6),new a(G6+m,$7,U6+j6),new a(G6-m,$7,U6-j6),n3(w6,0.8+j()*0.4)),b=G6,v6=U6,n6+=(j()-0.5)*1.5}}$6(N6,e,0.1,0.018)}let x=_.build();x.deleteAttribute("aSway");let g=new b5({vertexColors:!0,roughness:0.8,metalness:0,side:b3}),y=new Z3(x,g);y.receiveShadow=!0,y.frustumCulled=!1;let o=new G3;o.setAttribute("position",new Y3(Z,3)),o.setAttribute("color",new Y3(Q,4));let A6=new h4({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),E6=new Z3(o,A6);return E6.frustumCulled=!1,E6.renderOrder=1,[y,E6]}function k(z){let _=new G3,j=0.19,f=0.29;_.setAttribute("position",new Y3([-0.19,0,-0.29,0.19,0,-0.29,0.19,0,0.29,-0.19,0,0.29],3)),_.setIndex([0,2,1,0,3,2]),K=new i2(new Float32Array(j$*4),4),K.setUsage(_0),_.setAttribute("aFoot",K);let S=new A3({uniforms:{...z.sky.uniforms,uFootTime:X,uFootLit:{value:1}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,blending:q0,blendSrc:y5,blendDst:R0,vertexShader:`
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
        }`}),h=new sD(_,S,j$);h.instanceMatrix.setUsage(_0),h.frustumCulled=!1,h.renderOrder=2,G.makeScale(0,0,0);for(let v=0;v<j$;v++)h.setMatrixAt(v,G);return h}function P(z,_,j,f,S,h,v,u,$6){if(!N||!K||!D)return;let d=0.2,r=D.water.seabedAt(_,j),q=-(D.water.seabedAt(_+d,j)-D.water.seabedAt(_-d,j))/(2*d),x=-(D.water.seabedAt(_,j+d)-D.water.seabedAt(_,j-d))/(2*d);E.set(q,1,x).normalize(),F.set(f,0,S),W.crossVectors(E,F).normalize(),F.crossVectors(W,E).normalize(),G.makeBasis(W,E,F),G.setPosition(_+E.x*0.012,r+0.012,j+E.z*0.012),N.setMatrixAt(z,G),K.setXYZW(z,u,h?1:-1,v,$6),N.instanceMatrix.needsUpdate=!0,K.needsUpdate=!0}function L(){if(!N||!K)return;G.makeScale(0,0,0);for(let z=JD;z<j$;z++)N.setMatrixAt(z,G),K.setXYZW(z,0,1,0,0);N.instanceMatrix.needsUpdate=!0,K.needsUpdate=!0,M=0}function A(z,_,j,f,S,h,v=1){if(!D)return;let u=D.water.sample(z,_,h,J);if(u.depth>0.03)return;let $6=S?1:-1,d=f*0.1*$6,r=-j*0.1*$6;P(JD+M%XM,z+d,_+r,j,f,S,v,h,u.wetness>0.35?1:0),M++}function T(){let z=q3(777),_=0,j=[-10.6,-12.8,-15.5,-19],f=Math.floor(JD/j.length);for(let S of j){let h=-6+z()*5,v=S+(z()-0.5),u=Math.PI/2+(z()-0.5)*0.5;if(z()<0.5)h=-h+3,u+=Math.PI;for(let $6=0;$6<f&&_<JD;$6++){let d=Math.sin(u),r=Math.cos(u),q=$6%2===0,x=q?1:-1;P(_++,h+r*0.09*x,v-d*0.09*x,d,r,q,0.5+z()*0.25,-1000,0),h+=d*0.7,v+=r*0.7,u+=(z()-0.5)*0.25+(S-v)*0.05*Math.sign(d)}}}return{name:"beach",init(z){D=z;let _=U(z),j=V(z),f=O(z);N=k(z),T(),$.push(_,j,...f,N);for(let S of $)z.scene.add(S)},update(z,_){if(X.value=_.time,!D)return;let j=z.rider,f=j.vel.x,S=j.vel.z,h=Math.hypot(f,S);if(h>0.3)f/=h,S/=h;else f=0,S=1;for(let v of _.events)if(v.type==="reset"){L();let u=z.run.phase;if(u==="runup"||u==="throw"||u==="mount"||u==="menu"){let $6=u==="menu"?0:16;for(let d=$6;d>=1;d--){let r=d*0.98-0.25;A(j.pos.x-f*r,j.pos.z-S*r,f,S,d%2===0,_.time-d*0.16)}}}else if(v.type==="footstep")A(v.pos.x,v.pos.z,f,S,v.foot==="left",v.t)},dispose(){if(D)for(let z of $)D.scene.remove(z);for(let z of $)z.geometry.dispose(),z.material.dispose();for(let z of Y)z.dispose();$.length=0,Y.length=0,N=null,K=null,D=null}}}var v$=null;function z8(D){if(v$&&v$.seed===D)return v$.tex;let $=q3(D*2654435+977),Y=256,X=new Float32Array(Y*Y);for(let k=0;k<X.length;k++)X[k]=$();let N=(k,P,L,A)=>{let T=Math.floor(k),z=Math.floor(P),_=k-T,j=P-z,f=_*_*(3-2*_),S=j*j*(3-2*j),h=(T%L+L)%L,v=(h+1)%L,u=(z%L+L)%L,$6=(u+1)%L,d=(y,o)=>X[(o*37+A*101)%Y*Y+(y*53+A*17)%Y],r=d(h,u),q=d(v,u),x=d(h,$6),g=d(v,$6);return r+(q-r)*f+(x-r)*S+(r-q-x+g)*f*S},K=(k,P,L,A,T)=>{let z=0,_=0.5,j=0;for(let f=0;f<A;f++)z+=_*N(k*L,P*L,L,T+f),j+=_,_*=0.5,L*=2;return z/j},M=new Float32Array(8192);for(let k=0;k<M.length;k++)M[k]=$();let J=(k,P,L,A,T)=>{let z=k*L,_=P*L,j=Math.floor(z),f=Math.floor(_),S=9,h=9;for(let v=-1;v<=1;v++)for(let u=-1;u<=1;u++){let $6=((j+u)%L+L)%L,r=((((f+v)%L+L)%L+A*7)%64*64+($6+A*13)%64)*2,q=j+u+M[r]-z,x=f+v+M[r+1]-_,g=Math.sqrt(q*q+x*x);if(g<S)h=S,S=g;else if(g<h)h=g}T[0]=S,T[1]=h},Z=(k,P,L)=>{let A=V6((L-k)/(P-k),0,1);return A*A*(3-2*A)},Q=256,H=new Float32Array(Q*Q);for(let k=0;k<Q;k++)for(let P=0;P<Q;P++)H[k*Q+P]=K(P/Q,k/Q,6,5,0);let G=new Uint8Array(Q*Q*4),W=new Float32Array(Q*Q),E=new Float32Array(Q*Q),F=0;for(let k=0;k<Q;k++)for(let P=0;P<Q;P++){let L=(P+Q-1)%Q,A=(P+1)%Q,T=(k+Q-1)%Q,z=(k+1)%Q,_=H[k*Q+A]-H[k*Q+L],j=H[z*Q+P]-H[T*Q+P];W[k*Q+P]=_,E[k*Q+P]=j,F+=_*_+j*j}let R=Math.sqrt(F/(2*Q*Q))||1;for(let k=0;k<Q;k++)for(let P=0;P<Q;P++){let L=(k*Q+P)*4;G[L]=V6(Math.round(W[k*Q+P]/(3*R)*127.5+127.5),0,255),G[L+1]=V6(Math.round(E[k*Q+P]/(3*R)*127.5+127.5),0,255),G[L+2]=Math.round(V6((H[k*Q+P]-0.2)/0.6,0,1)*255),G[L+3]=Math.round(V6((K(P/Q,k/Q,3,4,9)-0.2)/0.6,0,1)*255)}let C=512,U=new Uint8Array(C*C*4),B=[0,0];for(let k=0;k<C;k++)for(let P=0;P<C;P++){let L=P/C,A=k/C,T=L+0.035*(K(L,A,4,3,20)-0.5),z=A+0.035*(K(L,A,4,3,31)-0.5),_=K(L,A,4,4,40);J(T,z,22,1,B);let j=Z(0.05,0.5,B[0]);J(T,z,47,2,B);let f=1-Z(0.1,0.62,B[0]),S=V6(0.62*K(L,A,9,4,50)+0.38*(1-j)+0.12*(f-0.5),0,1),h=0,v=(k*C+P)*4;U[v]=Math.round(S*255),U[v+1]=Math.round(V6(h,0,1)*255),U[v+2]=Math.round(V6((_-0.25)/0.5,0,1)*255),U[v+3]=Math.round(f*255)}let V=(k,P)=>{let L=new T5(k,P,P,h3,j3);return L.wrapS=L.wrapT=p0,L.magFilter=V3,L.minFilter=Z5,L.generateMipmaps=!0,L.anisotropy=4,L.needsUpdate=!0,L},O={noise:V(G,Q),foam:V(U,C)};return v$={seed:D,tex:O},O}var _2=56,y$=2.6,KM=0.22,a5=9,Q4=3,i3=7,MM=1.5;function JM(){let D=null,$=null,Y=null,X=null,N=null,K=[],M=0,J=null,Z=null,Q=null,H=null,G=[];function W(R){if(K.unshift(R),K.length>_2)K.length=_2}function E(R){K.length=0;let C=R.board;if(C.attach==="held"||C.airborne||C.speed<1)return;let U=Math.sin(C.yaw),B=Math.cos(C.yaw),V=F(R),O=KM/C.speed;for(let k=_2-1;k>=0;k--){let P=k*O*2.2;if(P>y$)continue;let L=-C.edge*0.22*P*P*C.speed;W({x:C.pos.x-U*C.speed*P+B*L,z:C.pos.z-B*C.speed*P-U*L,dx:U,dz:B,t:R.t-P,strength:V})}}function F(R){let C=R.board;if(C.attach==="held"||C.airborne)return 0;return V6((C.speed-0.8)/6,0,1)*(C.attach==="ridden"?1:0.75)}return{name:"foam",init(R){D=R;let C=z8(R.seed),U=new G3;X=new T3(new Float32Array(_2*a5*3),3),N=new T3(new Float32Array(_2*a5*4),4),X.setUsage(_0),N.setUsage(_0),U.setAttribute("position",X),U.setAttribute("aux",N);let B=[];for(let k=0;k<_2-1;k++)for(let P=0;P<a5-1;P++){let L=k*a5+P,A=L+a5;B.push(L,L+1,A,L+1,A+1,A)}U.setIndex(B),Y=new A3({side:b3,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,uniforms:{...R.sky.uniforms,uFoamTex:{value:C.foam},uNoiseTex:{value:C.noise},uMaxAge:{value:y$}},vertexShader:`
          attribute vec4 aux;
          varying vec4 vAux;
          varying vec3 vWorld;
          void main() {
            vAux = aux;
            vWorld = position;
            gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
          }`,fragmentShader:`
          ${R.sky.glsl}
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
          }`}),$=new Z3(U,Y),$.frustumCulled=!1,$.renderOrder=3,$.visible=!1,R.scene.add($);let V=new G3;Q=new T3(new Float32Array(Q4*i3*i3*3),3),H=new T3(new Float32Array(Q4*i3*i3*4),4),Q.setUsage(_0),H.setUsage(_0),V.setAttribute("position",Q),V.setAttribute("aux",H);let O=[];for(let k=0;k<Q4;k++){let P=k*i3*i3;for(let L=0;L<i3-1;L++)for(let A=0;A<i3-1;A++){let T=P+L*i3+A,z=T+i3;O.push(T,T+1,z,T+1,z+1,z)}}V.setIndex(O),Z=new A3({side:b3,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,uniforms:{...R.sky.uniforms,uFoamTex:{value:C.foam},uNoiseTex:{value:C.noise}},vertexShader:`
          attribute vec4 aux;
          varying vec4 vAux;
          varying vec3 vWorld;
          void main() {
            vAux = aux;
            vWorld = position;
            gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
          }`,fragmentShader:`
          ${R.sky.glsl}
          uniform sampler2D uFoamTex;
          uniform sampler2D uNoiseTex;
          varying vec4 vAux;
          varying vec3 vWorld;
          void main() {
            float a01 = vAux.z;
            float r = length(vAux.xy);
            if (r > 1.0 || vAux.w <= 0.0) discard;
            vec2 w = vWorld.xz;
            vec4 n1 = texture2D(uNoiseTex, w * 0.23 + 0.17);
            vec4 n2 = texture2D(uNoiseTex, w * 0.71 + 0.53);
            float bub = texture2D(uFoamTex, w * 0.6).r * 0.6 + texture2D(uFoamTex, w * 1.5 + 0.37).r * 0.4;
            float lump = n1.b * 0.55 + n2.b * 0.45;
            // the front runs out fast then slows; it wobbles and breaks up as it goes
            float rf = 0.12 + 0.8 * (1.0 - exp(-3.2 * a01)) + (n1.a - 0.5) * 0.1;
            float bw = 0.045 + 0.07 * a01;
            float band = exp(-pow((r - rf) / bw, 2.0));
            float bandMask = band * smoothstep(0.25 + 0.5 * a01, 0.6 + 0.4 * a01, lump * 0.55 + bub * 0.45 + 0.15);
            // a second, fainter ripple chasing it
            float rf2 = 0.05 + 0.55 * (1.0 - exp(-2.2 * a01));
            float band2 = exp(-pow((r - rf2) / (bw * 0.8), 2.0)) * 0.5 * smoothstep(0.45, 0.75, lump + 0.1);
            // churned centre: solid at first, tearing to veins, gone by half life
            float core = (1.0 - smoothstep(0.0, rf * 0.85, r)) * (1.0 - smoothstep(0.05, 0.6, a01));
            float coreMask = smoothstep(1.0 - 1.05 * core, 1.3 - 1.05 * core, lump * 0.5 + bub * 0.5 + 0.1);
            float v = min(abs(texture2D(uNoiseTex, w * 0.45 + (n1.ba - 0.5) * 0.3).b - 0.5), abs(n2.a - 0.5) * 1.5 + 0.012);
            float vw = 0.06 * (1.0 - smoothstep(0.0, rf, r)) * smoothstep(0.1, 0.3, a01) * (1.0 - smoothstep(0.4, 0.95, a01));
            float veins = (1.0 - smoothstep(vw * 0.45, vw + 0.0005, v)) * smoothstep(0.008, 0.025, vw) * 0.7;
            float foam = clamp(max(max(bandMask, band2), max(coreMask, veins)), 0.0, 1.0);
            float alpha = foam * vAux.w * (1.0 - a01 * a01) * (1.0 - smoothstep(0.9, 1.0, r));
            if (alpha < 0.004) discard;
            vec2 sl = (n1.rg - 0.5) + 0.8 * (n2.rg - 0.5);
            vec3 Nf = normalize(vec3(-sl.x * 1.6, 1.0, -sl.y * 1.6));
            float lit = clamp(dot(Nf, uSunDir) * 1.5 + 0.3, 0.0, 1.0);
            float fold = mix(1.0, smoothstep(0.3, 0.65, lump), coreMask);
            vec3 up = skyColor(vec3(0.0, 1.0, 0.0));
            vec3 shore = skyColor(normalize(vec3(-uSunDir.x, 0.14, -uSunDir.z)));
            vec3 light = mix(shore * vec3(0.8, 0.9, 1.0) * 0.7, mix(shore, up, 0.5) * 0.95, fold) + uSunColor * 0.2 * lit * (0.3 + 0.7 * fold);
            vec3 col = vec3(0.9, 0.93, 0.94) * light * mix(0.82, 1.0, smoothstep(0.25, 0.7, bub));
            col = skyFog(col, vWorld, cameraPosition);
            gl_FragColor = vec4(col, alpha * 0.95);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`}),J=new Z3(V,Z),J.frustumCulled=!1,J.renderOrder=3,J.visible=!1,R.scene.add(J)},update(R,C){if(!$||!D||!X||!N)return;let U=!1;for(let T of C.events)if(T.type==="reset")U=!0;if(U||C.time<M-0.000001)E(R),G.length=0;M=C.time;let B=R.board;for(let T of C.events){if(T.type!=="splash"||T.kind!=="land"&&!(T.kind==="board"&&T.intensity>0.8))continue;if(D.water.sample(T.pos.x,T.pos.z,C.time).depth<0.04)continue;let z=V6(T.intensity,0.2,1);if(G.unshift({x:T.pos.x,z:T.pos.z,t:U?C.time-0.3:C.time,radius:1.3+2.1*z,strength:0.55+0.45*z,vx:T.vel.x*0.5,vz:T.vel.z*0.5}),G.length>Q4)G.length=Q4}while(G.length&&C.time-G[G.length-1].t>MM)G.pop();if(J&&Q&&H){if(J.visible=G.length>0,G.length>0){let T=Q.array,z=H.array;for(let _=0;_<Q4;_++){let j=G[_],f=_*i3*i3;if(!j){for(let d=0;d<i3*i3;d++)z[(f+d)*4+3]=0;continue}let S=Math.max(C.time-j.t,0),h=Math.min(S/MM,1),v=(1-Math.exp(-2.5*S))/2.5,u=j.x+j.vx*v,$6=j.z+j.vz*v;for(let d=0;d<i3;d++)for(let r=0;r<i3;r++){let q=r/(i3-1)*2-1,x=d/(i3-1)*2-1,g=u+q*j.radius,y=$6+x*j.radius,o=f+d*i3+r;T[o*3]=g,T[o*3+1]=D.water.heightAt(g,y,C.time)+0.015,T[o*3+2]=y,z[o*4]=q,z[o*4+1]=x,z[o*4+2]=h,z[o*4+3]=j.strength}}Q.needsUpdate=!0,H.needsUpdate=!0}}let V=F(R),O=K[0];if(V>0&&(!O||Math.hypot(B.pos.x-O.x,B.pos.z-O.z)>KM))W({x:B.pos.x,z:B.pos.z,dx:Math.sin(B.yaw),dz:Math.cos(B.yaw),t:C.time,strength:V});while(K.length&&C.time-K[K.length-1].t>y$)K.pop();if(K.length<2){$.visible=!1;return}$.visible=!0;let k=D.water,P=X.array,L=N.array,A=C.time;for(let T=0;T<_2;T++){let z=K[Math.min(T,K.length-1)],_=z.x,j=z.z,f=z.dx,S=z.dz,h=Math.max(A-z.t,0),v=z.strength;if(T===0&&V>0)f=Math.sin(B.yaw),S=Math.cos(B.yaw),_=B.pos.x-f*0.35,j=B.pos.z-S*0.35,h=0,v=V;if(T>=K.length)v=0;let u=Math.min(0.14+1.25*Math.pow(h,0.85),2.4),$6=Math.min(h/y$,1),d=1e9,r=-1e9;for(let x=0;x<a5;x++){let g=x/(a5-1)*2-1,y=_+S*u*g,o=j-f*u*g,A6=Math.abs(g),E6=Math.exp(-(((A6-0.86)/0.18)**2))*(1-$6)*0.035,X6=(T*a5+x)*3,N6=k.heightAt(y,o,A);d=Math.min(d,N6),r=Math.max(r,N6),P[X6]=y,P[X6+1]=N6+0.012+E6*v,P[X6+2]=o;let e=(T*a5+x)*4;L[e]=g,L[e+1]=h,L[e+2]=v,L[e+3]=u}let q=1-l6(0.1,0.3,(r-d)/(2*u+0.3));if(q<1)for(let x=0;x<a5;x++)L[(T*a5+x)*4+2]=v*q}X.needsUpdate=!0,N.needsUpdate=!0},dispose(){if($&&D)D.scene.remove($),$.geometry.dispose(),Y?.dispose();if(J&&D)D.scene.remove(J),J.geometry.dispose(),Z?.dispose();J=null,Z=null,G.length=0,$=null,Y=null,K.length=0}}}var bU=-14,hU=56,xU=12,gU=44,QM=1900;function uU(D){let $=Math.max(0.4,D/256),Y=[],X=bU;for(;X<xU;X+=0.45/$)Y.push(X);for(;X<gU;X+=0.2/$)Y.push(X);for(;X<hU;X+=0.4/$)Y.push(X);for(let E=0.4/$;X<QM;E*=1.07,X+=E)Y.push(X);Y.push(X);let N=[],K=0;for(let E=0.45/$;K<QM;E*=1.06)K+=E,N.push(K);let M=[...N.slice().reverse().map((E)=>-E),0,...N],J=M.length,Z=Y.length,Q=new Float32Array(J*Z*3);for(let E=0;E<Z;E++)for(let F=0;F<J;F++){let R=(E*J+F)*3;Q[R]=M[F],Q[R+1]=0,Q[R+2]=Y[E]}let H=new Uint32Array((J-1)*(Z-1)*6),G=0;for(let E=0;E<Z-1;E++)for(let F=0;F<J-1;F++){let R=E*J+F,C=R+J,U=R+1,B=C+1;H[G++]=R,H[G++]=C,H[G++]=U,H[G++]=U,H[G++]=C,H[G++]=B}let W=new G3;return W.setAttribute("position",new T3(Q,3)),W.setIndex(new T3(H,1)),W}var D2=(D,$,Y)=>{let X=Math.min(Math.max((Y-D)/($-D),0),1);return X*X*(3-2*X)},Z4=(D,$,Y)=>D+($-D)*Y,mU=(D)=>{let $=Math.exp(-Math.abs(D)),Y=$*$;return 4*Y/((1+Y)*(1+Y))};function k8(D,$,Y){let X=D2(0.55,1.6,$),N=D2(-7,-0.6,$),K=D2(-0.8,0.05,$),M=Z4(Z4(Z4(7,0.85*D+0.15,N),0.34*D+0.06,K),D+0.3,X),J=Z4(9,3+1.5*D,N),Z=D2(-1.05,-0.5,$)*(1-D2(1.25,1.75,$))*D2(0.2,0.45,D),Q=Z4(1.9,-0.75,D2(-0.95,0.25,$))-0.15*D2(0.25,1.2,$),H=D/Z4(1,0.58,X),G=Math.min(0.42*H+0.14,0.52*D+0.1),W=0.8*M+G,E=0.559*D,F=0.3*D;return Y.k=Z,Y.ahead=(1-Z)*-F+Z*(W+G*Math.cos(Q)),Y.up=(1-Z)*D*mU(F/J)+Z*(E+G*Math.sin(Q))-D,Y.r=G,Y.cAhead=W,Y.cUp=E-D,Y.theta=Q,Y}var pU=`
varying vec3 vWorld;
varying vec3 vN;
varying vec2 vRest;
varying vec4 vA; // depth, whitewash, gate, hump height above base
varying vec4 vB; // lipU, Hc (dominant wave), tauB, d
varying vec4 vC; // whitewash age 0..1, breaking, pile, wave id
varying vec4 vD; // surface flow along z (m/s), swash front, swash lace amount (per vertex), fresh bore mass
varying float vTube; // 0..1 under a thrown lip (per wave in the vertex shader: interpolating the dominant wave's clock across a change of wave draws lines)
varying vec3 vAmbUp;
varying vec3 vAmbShore;
varying vec3 vAmbSun;
uniform sampler2D uNoiseTex;
uniform vec2 uWavePeel[WATER_MAX_WAVES];
// (Perf) camera frustum side/near planes (world, normals inward) + camera x: vertices far enough
// outside that no triangle touching them can reach the screen skip the wave field entirely
uniform vec4 uCullPlanes[5];
uniform vec2 uBoardXZ; // the board (far away when held): the raised foam parts round it instead of burying it
uniform float uCullOn;
uniform float uGridDx; // mesh column spacing at the camera (m)

// The thrown lip as DRAWN (render-side; sim/waterGLSL.ts waterLip() is the older, tighter one). It is
// timed and sized to the barrel the game plays (sim/tuning.ts board.barrel*): the rider sits
// 0.35 + 0.5·H m shoreward of the crest from 0.3 s before the column starts to break until 1.25 s
// after, so the sheet starts to pitch a second before the break, is overhead by −0.3 s, has come
// right round by +0.25 s and stays up until the column collapses. The tube is ≈ 0.84·H + 0.28 m
// across (a crouched rider fits a 1.2 m wave). Sheet vertices come from the rest band
// d ∈ (−0.8·Lf, Hc) round the crest; the tip is the row at d = 0.3·Hc, so the underside and the
// top get about the same number of mesh rows. KEEP IN STEP with lipTipRender() below.
// Returns the displacement (shoreward, up); lipU: 0 off the lip → ±1 at the tip (top side > 0,
// underside < 0); nrm: analytic normal × weight of the sheet's AIR side (finite differences facet).
#define OCEAN_ROW_PULL 0.95
// Mesh rows are pulled toward each crest (main(): rest d = D·(1 − a·exp(−D²/sg²)) for a row D m from
// it before the pull). This is the inverse near the crest (cubic approximation): a coordinate in
// which the rows are evenly spaced, so the lip's arcs get even segments instead of long ones at the tip.
float oceanRowInv(float d, float q, float sg) {
  float a = OCEAN_ROW_PULL * waterSS(1.0, 2.4, q) * waterSS(11.5, 9.5, q);
  if (a < 0.05) return d;
  float p = (1.0 - a) * sg * sg / a;
  float h = 0.5 * d * sg * sg / a;
  float s = sqrt(h * h + p * p * p / 27.0);
  float A = h + s;
  float B = h - s;
  return sign(A) * pow(abs(A), 1.0 / 3.0) + sign(B) * pow(abs(B), 1.0 / 3.0);
}
float oceanLipKappa(WaterWave v) {
  return waterSS(-1.05, -0.5, v.tauB) * (1.0 - waterSS(1.25, 1.75, v.tauB)) * waterSS(0.2, 0.45, v.Hc);
}
vec2 oceanLip(WaterWave v, float sg, out float lipU, out vec4 nrm) {
  lipU = 0.0;
  nrm = vec4(0.0);
  float kappa = oceanLipKappa(v);
  float wf = 0.8 * v.Lf;
  float wb = v.Hc;
  if (kappa < 0.002 || v.d <= -wf || v.d >= wb) return vec2(0.0);
  float thTip = mix(1.9, -0.75, waterSS(-0.95, 0.25, v.tauB)) - 0.15 * waterSS(0.25, 1.2, v.tauB);
  float yJ = WATER_LIP_JOIN * v.Hc;
  float Hu = v.Hc / mix(1.0, 0.58, v.sB);
  float rin = min(0.42 * Hu + 0.14, 0.52 * v.Hc + 0.1);
  vec2 ct = vec2(wf + rin, yJ);
  float d0 = 0.3 * wb;
  float g = oceanRowInv(v.d, v.q, sg);
  float g0 = oceanRowInv(d0, v.q, sg);
  vec2 rest = vec2(-v.d, v.Hc * waterSech2(v.d / (v.d < 0.0 ? v.Lf : v.Lb)));
  vec2 tgt;
  if (v.d <= d0) {
    // underside: tip → tube ceiling → joins the face at polar angle π
    float uu = (g0 - g) / (g0 - oceanRowInv(-wf, v.q, sg));
    float th = mix(thTip, 3.14159265, uu);
    tgt = ct + rin * vec2(cos(th), sin(th));
    lipU = -(1.0 - uu);
    nrm = vec4(0.0, -sin(th), cos(th), 1.0) * (kappa * (1.0 - waterSS(0.72, 1.0, uu)));
  } else {
    float vv = (g - g0) / (oceanRowInv(wb, v.q, sg) - g0);
    const float thTop = 1.92;
    float th0 = 0.14 * v.Hc;
    float rA = rin + th0 * waterSS(0.0, 0.9, thTop - thTip);
    vec2 pA = ct + rA * vec2(cos(thTop), sin(thTop));
    if (vv < 0.55) {
      // top side: arc from the tip back over the tube, thickening
      float th = mix(thTip, thTop, vv / 0.55);
      float r = rin + th0 * waterSS(0.0, 0.9, th - thTip);
      tgt = ct + r * vec2(cos(th), sin(th));
      nrm = vec4(0.0, sin(th), -cos(th), 1.0) * (kappa * (1.0 - waterSS(0.6, 1.0, vv / 0.55)));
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
    vec4 ln;
    lip += oceanLip(v, 2.6 + 1.3 * uWaveA[i].z, lu, ln);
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
      vA = vec4(0.0); vB = vec4(0.0); vC = vec4(0.0); vD = vec4(0.0); vTube = 0.0;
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
    float a = OCEAN_ROW_PULL * waterSS(1.0, 2.4, c.y) * waterSS(11.5, 9.5, c.y);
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
  float ageDen = 1e-4;
  float boreK = 0.0;
  vec4 lipN = vec4(0.0);
  float tube = 0.0;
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
    vec4 ln;
    float sgW = 2.6 + 1.3 * uWaveA[i].z;
    lip += oceanLip(v, sgW, lu, ln);
    lipU += lu;
    lipN += ln;
    float reach = 1.25 * v.Hc + 0.5;
    tube = max(tube, waterSS(-0.7, -0.2, v.tauB) * (1.0 - waterSS(1.25, 1.75, v.tauB)) * waterSS(0.3, 0.8, v.Hc) * waterSS(-reach - 1.2, -reach + 0.2, v.d) * (1.0 - waterSS(0.0, 0.3 * v.Hc, v.d)));
    WaterWave vx = waterWave(i, xzX, t, stillX);
    filmX = max(filmX, vx.film);
    humpsX += vx.hump;
    float lux;
    lipX += oceanLip(vx, sgW, lux, ln);
    WaterWave vz = waterWave(i, xzZ, t, stillZ);
    filmZ = max(filmZ, vz.film);
    humpsZ += vz.hump;
    float luz;
    lipZ += oceanLip(vz, sgW, luz, ln);
    float tp = (sqrt(max(xz.y - v.zA, 0.0)) - v.q) / WATER_B;
    float tauLoc = v.d > 0.0 ? v.tauB - tp : v.tauB;
    float W = waterSS(0.55, 1.0, tauLoc) * waterSS(-v.toe, -v.toe + 0.4, v.d) * exp(-max(tp, 0.0) / 4.5) * v.fade;
    noFoam *= 1.0 - W;
    ageW += W * clamp(max(tp, 0.0) / 2.8, 0.0, 1.0);
    ageDen += W;
    float bw = v.d < 0.0 ? v.toe : 0.8 * v.Lb;
    brk = max(brk, waterSS(-0.6, 0.0, v.tauB) * (1.0 - 0.6 * waterSS(1.5, 6.0, v.tauB)) * exp(-(v.d / bw) * (v.d / bw)) * waterSS(0.08, 0.3, v.Hc));
    float sc = abs(v.d) / (v.d < 0.0 ? v.toe : 2.0 * v.Lb) + (v.q > 0.0 ? 0.0 : 100.0);
    if (sc < best) {
      best = sc;
      dom = vec4(0.0, v.Hc, v.tauB, v.d);
      domAge = tp;
      domId = uWaveC[i].w;
      pileAmt = waterSS(0.7, 1.15, v.tauB) * (1.0 - waterSS(1.6, 3.2, v.tauB)) * exp(-pow((v.d + 0.9 * v.Hpre) / (1.2 * v.Hpre + 0.3), 2.0));
      // the tumbling mass at the head of the bore: from its toe to a little behind the crest
      boreK = waterSS(0.9, 1.5, v.tauB) * waterSS(-v.toe, -v.toe + 0.5, v.d) * (1.0 - waterSS(0.15 * v.Lb, 1.1 * v.Lb, v.d)) * waterSS(0.12, 0.45, v.Hc) * v.fade;
    }
  }
  ageW /= ageDen; // W-weighted time since the bore passed, 0 fresh .. 1 old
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
  float lnw = clamp(lipN.w, 0.0, 1.0) * gate;
  if (lnw > 0.001) vN = normalize(mix(vN, lipN.xyz / max(lipN.w, 1e-4), lnw));

  // whitewash is a turbulent, puffed-up mass (render only; physics rides the smooth bore)
  float churn = (1.0 - noFoam) * (1.0 - 0.8 * ageW) * gate;
  vec2 buv = vec2(xz.x, dom.w);
  // (lumps the mesh columns cannot carry — they widen away from the camera — are left to the shading:
  // displaced, they are what turns a distant pile into polygons)
  float colDx = uGridDx + 0.057 * abs(xz.x - modelMatrix[3].x);
  float lumpA = 1.0 - smoothstep(2.3, 4.7, colDx);
  float lumpB = 1.0 - smoothstep(0.85, 1.7, colDx);
  float tn = (lumpA * (texture2D(uNoiseTex, buv * 0.07 + vec2(0.0, 0.03 * t)).b - 0.42) + 0.5 * lumpB * (texture2D(uNoiseTex, buv * 0.19 + vec2(0.02 * t, 0.05 * t) + 0.37).b - 0.42)) / 1.5 + 0.42;
  p.y += churn * (0.06 + 0.26 * dom.y) * (tn - 0.42) * 1.5;
  // ... and its head is a rolling, lumpy wall: billows stand up off it and bulge out over its toe
  boreK *= gate * smoothstep(0.7, 2.3, length(xz - uBoardXZ)) * lumpB;
  float tn2 = texture2D(uNoiseTex, buv * vec2(0.11, 0.16) + vec2(0.013 * t, 0.07 * t) + 0.71).a;
  float boreH = min(dom.y, 1.1); // (big swell) the billows do not scale with a 3 m bore: the mesh cannot carry them
  p.y += boreK * (0.07 + 0.32 * boreH) * (0.25 + 1.5 * (tn - 0.3));
  p.z -= boreK * (0.05 + 0.3 * boreH) * (tn2 - 0.25);
  // (shallows) the lumps never dig the surface into the sand: there they would show as shards poking through it
  p.y = max(p.y, min(raw + gate * lip.y, b + 0.03));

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
  vD = vec4(flowZ, frontV, laceV, boreK);
  vTube = tube * gate;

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
`,lU=`
uniform sampler2D uNoiseTex;
uniform sampler2D uFoamTex;
uniform float uDebug;
uniform float uBarrel; // 0..1 the rider is in the tube
varying vec3 vWorld;
varying vec3 vN;
varying vec2 vRest;
varying vec4 vA;
varying vec4 vB;
varying vec4 vC;
varying vec4 vD;
varying float vTube;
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
  float backSide = step(dot(N, V), 0.0); // looking at the sheet's water side (the thrown lip from underneath)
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
  // looking down the line (the barrel view) the drawn-out ripples are seen end-on and only show the mesh: calm them
  faceAmt *= (1.0 - 0.9 * smoothstep(0.55, 0.92, abs(V.x))) * (1.0 - 0.6 * smoothstep(0.0, 0.25, lipA));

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
  aBody = max(aBody, smoothstep(0.12, 0.5, hump)); // a wave is solid water: the (HDR) sun never shows through its face

  // ── subsurface glow: only where the water is thin and back-lit — the top third and the lip ──
  vec3 sunH = normalize(vec3(uSunDir.x, 0.0, uSunDir.z));
  float back = pow(clamp(dot(-V, sunH) * 0.5 + 0.5, 0.0, 1.0), 1.5);
  float under = smoothstep(0.15, -0.35, N.y); // the lip's underside / tube ceiling
  float thin = smoothstep(0.1, 1.0, rel);
  float sssAmt = thin * (0.3 + 0.7 * steep) * smoothstep(0.25, 0.9, Hc) * (0.4 + 0.6 * back);
  float lipEdge = smoothstep(0.35, 1.0, lipA);
  // a shore-break's finger-high lip is just water: only a real wave's sheet glows / goes glassy
  float lipBig = smoothstep(0.3, 0.8, Hc);
  sssAmt = max(sssAmt, lipA * mix(1.0, 0.5, under) * (0.45 + 0.55 * back) * lipBig);
  vec3 sssCol = mix(vec3(0.17, 0.37, 0.31), vec3(0.3, 0.52, 0.36), lipEdge * step(0.0, lipU));
  vec3 sss = sssCol * uSunColor * 0.105 * sssAmt * (1.0 - 0.25 * lipEdge);
  body += sss;
  aBody = max(aBody, sssAmt);
  // the thrown sheet is thin glass: you see through it
  aBody = mix(aBody, 0.62, smoothstep(0.72, 1.0, lipA) * step(0.0, lipU) * lipBig);
  // the tube ceiling mirrors the dark water below it, not the sky
  refl = mix(refl, body * 0.8, max(under, smoothstep(0.0, 0.1, -lipU)));
  // under the thrown sheet the face sees the glowing ceiling, not the sky or the sun
  float tubeCov = vTube * (1.0 - clamp(lipA * 4.0, 0.0, 1.0));
  refl = mix(refl, body * 0.8 + vec3(0.2, 0.45, 0.3) * uSunColor * 0.05, 0.85 * tubeCov);
  spec *= (1.0 - tubeCov) * (1.0 - smoothstep(0.0, 0.08, -lipU));

  vec3 col = mix(body, refl, fres) + spec * (1.0 - under);
  float alpha = fres + (1.0 - fres) * aBody;

  // ── inside the tube: the sun comes THROUGH the thrown sheet. Deep teal where it leaves the face,
  // green then gold as it thins toward the tip, streaked along the throw and falling with it ──
  float ceilK = smoothstep(0.03, 0.22, mix(-lipU, lipA, backSide)) * lipBig;
  float thinT = smoothstep(0.1, 0.95, lipA);
  float st1 = texture2D(uNoiseTex, vec2(vRest.x * 0.37, lipA * 0.05 - t * 0.2)).b;
  float st2 = texture2D(uNoiseTex, vec2(vRest.x * 1.3 + 0.3, lipA * 0.09 - t * 0.33)).a;
  float streak = st1 * 0.6 + st2 * 0.4;
  if (ceilK > 0.001) {
    vec3 trans = mix(vec3(0.05, 0.26, 0.23), vec3(0.3, 0.6, 0.36), thinT);
    trans = mix(trans, vec3(0.8, 0.8, 0.42), thinT * thinT * smoothstep(0.4, 0.8, streak) * 0.6);
    float glow = (0.012 + 0.068 * thinT) * (0.35 + 1.3 * streak) * (1.0 + 0.35 * uBarrel);
    // dark ribs: thicker folds in the sheet block the light
    glow *= 1.0 - 0.4 * smoothstep(0.55, 0.3, st2) * (1.0 - 0.5 * thinT);
    vec3 tubeCol = col * mix(0.85, 0.45, thinT) + trans * uSunColor * glow;
    col = mix(col, tubeCol, ceilK);
    // the falling part is threaded with white water
    float veil = thinT * thinT * smoothstep(0.5, 0.8, st2 * 0.6 + st1 * 0.5) * (1.0 - backSide);
    col = mix(col, vec3(0.86, 0.92, 0.9) * (vAmbUp * 0.7 + uSunColor * 0.12), 0.55 * veil * ceilK);
    alpha = mix(alpha, mix(1.0, 0.88, thinT * thinT), ceilK);
  }

  // ── foam ──
  float age = vC.x;
  float cover = W * (1.0 - 0.86 * smoothstep(0.08, 0.9, age));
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
  float ln = texture2D(uNoiseTex, vec2(vRest.x * 0.55, lipA * 0.07 + vRest.x * 0.03)).b * 0.5 + texture2D(uNoiseTex, vec2(vRest.x * 2.3 + 0.19, lipA * 0.11 - 0.05 * t)).a * 0.3 + fa.a * 0.2;
  float fall = smoothstep(0.15, 1.15, tauB);
  float lcov = smoothstep(0.3, 0.9, lipA) * (0.05 + 1.15 * fall) * lipS;
  float lipWhite = smoothstep(0.75 - 1.25 * lcov, 1.55 - 1.25 * lcov, ln + 0.2) * smoothstep(0.0, 0.25, lcov);
  lipWhite = max(lipWhite, max(smoothstep(0.95, 1.4, tauB) * smoothstep(0.05, 0.6, lipA), smoothstep(0.45, 1.0, W + 0.3 * (ln - 0.5)) * onLip));
  float edgeT = 0.998 - 0.04 * ln * smoothstep(-0.4, 0.3, tauB);
  float lipFeather = lipS * smoothstep(edgeT - 0.06, edgeT - 0.012, lipA) * (0.2 + 0.8 * fall);
  float lipFoam = max(lipWhite, lipFeather);
  float lipCut = lipS * smoothstep(edgeT - 0.012, edgeT, lipA);
  // the hem whitens as it falls (the torn strands themselves are spray: render/particles.ts)
  float rag = smoothstep(0.9, 1.0, lipA) * (0.3 + 0.7 * fall) * lipBig;
  float outside = lipU > 0.0 ? 1.0 - backSide : backSide;
  lipFoam = max(lipFoam, rag * smoothstep(0.25, 0.7, streak + 0.35 * rag) * (0.35 + 0.65 * fall));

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
  // (the hand-over is staggered across the beach by a slow noise, so the whole swash never pulses at once)
  float pho = texture2D(uNoiseTex, vRest * 0.012 + 0.23).a * 1.7;
  float p1 = fract(t / 2.6 + pho);
  float p2 = fract(t / 2.6 + pho + 0.5);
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
  float bore = vD.w * solid; // the fresh tumbling head: tall cauliflower billows
  // second, tighter layer of billows riding on the big ones
  float caul = 1.0 - abs(2.0 * l3.a - 1.0);
  float hgt = mix(lump, lump * 0.72 + caul * 0.28, max(bore, 0.6 * smoothstep(0.35, 0.95, cover) * solid));
  float relief = max(thick, 0.6 * solid);
  vec3 Nf = normalize(N + vec3(-lslope.x, 0.0, -lslope.y) * (0.35 + 1.1 * relief + 1.3 * bore) + vec3(fa.r - 0.5, 0.0, fb.r - 0.5) * 0.6);
  float lit = clamp(dot(Nf, uSunDir) * 1.0 + 0.5, 0.0, 1.0);
  float fold = mix(1.0, smoothstep(0.1, 0.62, hgt), relief); // 0 deep in a fold .. 1 on a billow top
  // low sun: a billow standing between here and the sun puts this foam in its shadow
  vec2 sdir = normalize(uSunDir.xz);
  float hs = texture2D(uNoiseTex, (buv + sdir * 1.1) * 0.07 + vec2(0.0, 0.03 * t)).b + 0.55 * texture2D(uNoiseTex, (buv + sdir * 0.45) * 0.19 + vec2(0.02 * t, 0.05 * t) + 0.37).b;
  float shadow = smoothstep(0.0, 0.4, hs - (l1.b + 0.55 * l2.b)) * max(relief, bore) * 0.8;
  float pores = mix(0.8, 1.0, smoothstep(0.25, 0.7, bub));
  vec3 shade = mix(vAmbShore, vAmbUp, 0.5) * vec3(0.76, 0.95, 1.0) * 0.66;
  vec3 open = mix(vAmbShore, vAmbUp, 0.5) * 0.92 + vAmbSun * 0.2;
  vec3 foamLight = mix(shade, open, 0.22 + 0.78 * fold * (0.45 + 0.55 * clamp(Nf.y, 0.0, 1.0)) * (1.0 - 0.5 * shadow)) + uSunColor * 0.2 * lit * (0.3 + 0.7 * fold) * (1.0 - 0.8 * shadow) * (1.0 + 0.5 * bore);
  vec3 foamCol = vec3(0.9, 0.93, 0.94) * foamLight * pores;
  // the thrown sheet is thin: sunlight comes through it
  foamCol += vec3(0.75, 0.95, 0.8) * uSunColor * 0.07 * back * smoothstep(0.05, 0.5, lipA);

  // between the patches the water is full of bubbles: milky green, matt — not a mirror with holes in it
  float aer = smoothstep(0.04, 0.45, cover) * smoothstep(0.02, 0.1, W) * (1.0 - onLip);
  col = mix(col, vec3(0.5, 0.69, 0.67) * light * mix(0.8, 1.15, lump), 0.6 * aer);
  alpha = max(alpha, 0.9 * aer);
  // foam is thin at its torn edges, thick in the middle of a patch
  foamCol *= mix(0.86, 1.0, smoothstep(0.3, 1.0, white) + (1.0 - step(0.001, white)));
  col = mix(col, foamCol, foam);
  alpha = mix(alpha, 1.0, foam);
  alpha *= 1.0 - lipCut;
  // in the barrel a camera just outside the falling curtain looks through it: the sheet opens round the lens (a cutaway), it never walls the view off
  alpha *= mix(1.0, smoothstep(1.5, 7.0, dist), outside * clamp(lipA * 30.0, 0.0, 1.0) * lipBig * uBarrel);
  // ... and the falling half of the curtain right beside the lens (seen from inside too) thins out instead of slabbing across the frame
  alpha *= mix(1.0, smoothstep(0.5, 2.4, dist), smoothstep(0.45, 0.85, lipA) * lipBig * uBarrel);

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
`;function ZM(){let D=null,$=null,Y=null,X=null,N=null,K=new a,M=new a,J=1,Z=new O0,Q=new h7,H=[0,1,2,3,5],G=(E,F,R)=>{if(!Y)return;Q.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),Z.setFromProjectionMatrix(Q);let C=Y.uniforms.uCullPlanes.value;for(let U=0;U<H.length;U++){let B=Z.planes[H[U]];C[U*4]=B.normal.x,C[U*4+1]=B.normal.y,C[U*4+2]=B.normal.z,C[U*4+3]=B.constant}};function W(E){if(!D||!Y)return;if($)D.scene.remove($),$.geometry.dispose();$=new Z3(uU(E.waterGrid),Y),Y.uniforms.uGridDx.value=0.45/Math.max(0.4,E.waterGrid/256),$.frustumCulled=!1,$.renderOrder=1,$.onBeforeRender=G,D.scene.add($)}return{name:"water",init(E){D=E;let F=z8(E.seed);if(Y=new A3({side:b3,transparent:!0,depthWrite:!0,defines:E.quality.tier==="low"?{OCEAN_LOW:""}:{},uniforms:{...E.water.shader.uniforms,...E.sky.uniforms,uNoiseTex:{value:F.noise},uFoamTex:{value:F.foam},uWavePeel:{value:Array(S5*2).fill(1e5)},uCullPlanes:{value:Array(20).fill(0)},uBarrel:{value:0},uBoardXZ:{value:new g7(1e5,1e5)},uGridDx:{value:0.45},uCullOn:{value:typeof location<"u"&&/[?&]wcull=0/.test(location.search)?0:1},uDebug:{value:typeof location<"u"?Number(new URLSearchParams(location.search).get("odbg")??0)||0:0}},vertexShader:`${E.water.shader.glsl}
${E.sky.glsl}
${pU}`,fragmentShader:`${E.water.shader.glsl}
${E.sky.glsl}
${lU}`}),W(E.quality),typeof location<"u"){let R=new URLSearchParams(location.search),C=R.get("ocamrel"),U=C??R.get("ocam"),B=U?U.split(",").map(Number):[];if(B.length===6&&B.every(Number.isFinite)){X=B;let{scene:V,camera:O}=E;N=V.onBeforeRender,V.onBeforeRender=(...k)=>{if(N?.apply(V,k),C)O.position.set(M.x+J*B[0],M.y+B[1],M.z+B[2]),O.lookAt(K.set(M.x+J*B[3],M.y+B[4],M.z+B[5]));else O.position.set(B[0],B[1],B[2]),O.lookAt(K.set(B[3],B[4],B[5]));O.updateMatrixWorld(!0)}}}},update(E,F){if(!$||!D||!Y)return;let R=E.board;if(M.set(R.pos.x,R.pos.y,R.pos.z),Math.abs(R.vel.x)>0.5)J=R.vel.x>0?1:-1;Y.uniforms.uBoardXZ.value.set(R.attach==="held"?1e5:R.pos.x,R.attach==="held"?1e5:R.pos.z);let C=(E.run.barrel??0)>0?1:0,U=Y.uniforms.uBarrel;U.value=F.frozen||F.dt<=0?C:U.value+(C-U.value)*(1-Math.exp(-F.dt*6));let B=Y.uniforms.uWavePeel.value,V=D.water.sets.setWaves?.(F.time)??[];for(let k=0;k<S5;k++){let P=V[k],L=1e5,A=1e5;if(P){let T=P5*(P.tApex-F.time)+P5*0.1,z=(P.breakZ-(P.apexZ+T*T))/P.peelSlope;if(T>0&&z>0&&P.apexZ+T*T>P.breakZMin+1){let _=Math.sqrt((z+6)*(z+6)-36);L=P.peakX-_,A=P.peakX+_}}B[k*2]=L,B[k*2+1]=A}let O=X?X[0]:D.camera.position.x;$.position.x=Math.round(O/0.5)*0.5,$.updateMatrixWorld()},onQualityChange(E){if(Y)Y.defines=E.tier==="low"?{OCEAN_LOW:""}:{},Y.needsUpdate=!0;W(E)},dispose(){if($&&D)D.scene.remove($),$.geometry.dispose();Y?.dispose(),$=null,Y=null}}}var T8=9.81,Z0=16,S8={x:0.5,y:0,z:1.6},S0=1.32,j8=0.25,A5=0,w8=1,V2=2,QD=3,LM=4,dU=5,$2=192,f8=$2*4,WM=$2*2;function cU(){let D=new Uint8Array(f8*WM*4),$=q3(90210),Y=(Q,H,G)=>{let W=Math.imul(Q|0,374761393)+Math.imul(H|0,668265263)+Math.imul(G|0,1274126177)|0;return W=Math.imul(W^W>>>13,1103515245),((W^W>>>16)>>>0)/4294967296},X=(Q,H,G)=>{let W=Math.floor(Q),E=Math.floor(H),F=Q-W,R=H-E,C=F*F*(3-2*F),U=R*R*(3-2*R),B=Y(W,E,G),V=Y(W+1,E,G),O=Y(W,E+1,G),k=Y(W+1,E+1,G);return B+(V-B)*C+(O-B)*U+(B-V-O+k)*C*U},N=(Q,H,G,W=4)=>{let E=0,F=0.5,R=0;for(let C=0;C<W;C++)E+=F*X(Q,H,G+C*17),R+=F,Q*=2.03,H*=2.03,F*=0.5;return E/R},K=l6,M=[],J=[];for(let Q=0;Q<2;Q++){let H=[],G=16;for(let E=0;E<16;E++){let F=$()*Math.PI*2,R=Math.sqrt($())*0.68;H.push({x:Math.cos(F)*R,y:Math.sin(F)*R,r:0.035+$()*$()*0.085})}M.push(H);let W=[];for(let E=0;E<6;E++){let F=$()*Math.PI*2,R=$()*0.42;W.push({x:Math.cos(F)*R,y:Math.sin(F)*R,r:0.22+$()*0.22})}J.push(W)}for(let Q=0;Q<2;Q++)for(let H=0;H<4;H++){let G=100+H*31+Q*57;for(let W=0;W<$2;W++)for(let E=0;E<$2;E++){let F=(E+0.5)/$2*2-1,R=(W+0.5)/$2*2-1,C=Math.hypot(F,R),U=K(0.97,0.8,Math.max(Math.abs(F),Math.abs(R)))*K(1.12,0.92,C),B=0,V=0,O=0.5;if(H===0&&Q===0)B=K(0.92,0.35,C),B=B*B*(3-2*B)*0.75+0.25*Math.exp(-C*C*6),B*=K(1,0.85,C),V=Math.exp(-((F+0.22)*(F+0.22)+(R-0.25)*(R-0.25))*28),O=0.55+0.45*K(0.9,0,C);else if(H===0){for(let P of M[1]){let L=Math.hypot(F-P.x,R-P.y)/P.r;B=Math.max(B,K(1,0.6,L)),V=Math.max(V,Math.exp(-L*L*5)*(P.r<0.12?1:0.5))}O=0.7}else if(H===1){let P=0;for(let T of J[Q]){let z=Math.hypot(F-T.x,R-T.y)/T.r;P+=Math.exp(-z*z*1.1)}let L=N(F*3.2+9,R*3.2+4,G),A=N(F*9+2,R*9+7,G+5,3);P=P*0.55+(L-0.5)*0.9,B=K(0.3,0.42,P)*(0.72+0.28*K(0.3,0.6,A)),B*=1-K(0.62,0.42,P)*K(0.5,0.36,A)*0.9,V=K(0.68,0.85,A)*K(0.4,0.7,P),O=0.35+0.65*K(0.25,0.75,A*0.6+P*0.4)}else if(H===2){let P=(N(R*1.4+3,1.5,G,2)-0.5)*0.5,L=F+P,A=N(L*3.1+11,R*1.25+5,G,4),T=N(L*9+3,R*3.6+1,G+9,3),z=0.8-0.28*R*R-0.12*R,_=Math.hypot(L/Math.max(z,0.05),R/0.92)+(T-0.5)*0.9+(A-0.5)*0.5,j=K(0.95,0.6,_)*K(0.98,0.8,C),f=0.47+0.12*R;B=K(f-0.03,f+0.035,A*0.72+T*0.28)*j;let S=K(0.6,0.78,N(L*13+7,R*13+2,G+21,2))*K(0.42,0.56,A)*j;B=Math.max(B,S*0.9),V=S,O=0.4+0.6*K(0.4,0.75,T)}else{let P=N(F*2.2+5,R*2.2+8,G,4),L=N(F*5.5+1,R*5.5+3,G+3,3);B=Math.exp(-C*C*2.6)*V6(0.25+1.5*(P-0.3)+0.5*(L-0.5),0,1)*K(1,0.62,C),V=0,O=0.45+0.55*L}B*=U;let k=((Q*$2+W)*f8+H*$2+E)*4;D[k]=Math.round(V6(B,0,1)*255),D[k+1]=Math.round(V6(V*B,0,1)*255),D[k+2]=Math.round(V6(O,0,1)*255),D[k+3]=255}}let Z=new T5(D,f8,WM,h3,j3);return Z.magFilter=V3,Z.minFilter=Z5,Z.generateMipmaps=!0,Z.needsUpdate=!0,Z}var nU=`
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
`,iU=`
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
`,oU=`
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
`,sU=`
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
`;function GM(){let D=null,$=null,Y=null,X=null,N=null,K=null,M=null,J=new Float32Array(0),Z=0,Q=0,H=-1,G=0,W=q3(1),E=0,F=!0,R=1,C=1,U=0,B=0,V={rail:0,nose:0,tail:0,lip:0,drip:0,curtain:0,sandKick:0,heroWash:0,heroLip:0,barrel:0,ball:0},O=0,k=typeof location<"u"?new URLSearchParams(location.search):null,P=k?.get("barrel")==="1",L=k?.get("spit")==="1",A=0,T=0,z=!1,_=[],j=[0,0,0,0,0,0,0,0],f={height:0,normal:{x:0,y:1,z:0},velocity:{x:0,y:0,z:0},foam:0,breaking:0,depth:0,wetness:0,seabed:0},S={waveId:-1,strength:0,whitewash:0,pos:{x:0,y:0,z:0},vel:{x:0,y:0,z:0},crestZ:0,height:0,speed:0,sinceBreak:-1000},h={waveId:-1,strength:0,whitewash:0,pos:{x:0,y:0,z:0},vel:{x:0,y:0,z:0},crestZ:0,height:0,speed:0,sinceBreak:-1000},v={k:0,ahead:0,up:0,r:0,cAhead:0,cUp:0,theta:0},u={k:0,ahead:0,up:0,r:0,cAhead:0,cUp:0,theta:0};function $6(I,c,D6){let t=D.water,W6=t.lipAt(I,c,D6,S);if(!W6)return null;let q6=k8(W6.height,W6.sinceBreak,v),s=t.heightAt(c,W6.crestZ,D6);W6.pos.z=W6.crestZ-q6.ahead,W6.pos.y=s+q6.up,W6.strength=q6.k*l6(-0.7,-0.2,W6.sinceBreak);let n=t.lipAt(I,c,D6+0.03,h);if(n){let Y6=k8(n.height,n.sinceBreak,u);W6.vel.z=(n.crestZ-Y6.ahead-W6.pos.z)/0.03,W6.vel.y=(Y6.up-q6.up)/0.03}return W6}let d=new a,r=new g7(0,0.12),q=(I,c)=>I+(c-I)*W(),x=(I,c)=>{V[I]+=c;let D6=Math.floor(V[I]);return V[I]-=D6,D6},g=(I)=>{let c=I*R,D6=Math.floor(c);return D6+(W()<c-D6?1:0)};function y(I,c,D6,t,W6,q6,s,n,Y6,i,H6,L6,z6,P6){if(Z===0)return;let B6=Q;Q=(Q+1)%Z;let I6=B6*Z0;if(J[I6]=D6,J[I6+1]=t,J[I6+2]=W6,J[I6+3]=q6,J[I6+4]=s,J[I6+5]=n,J[I6+6]=Y6,J[I6+7]=i,J[I6+8]=H6*C,J[I6+9]=(c+W()*0.998)*0.5,J[I6+10]=I,J[I6+11]=z6,J[I6+12]=P6,J[I6+13]=L6,H<0)H=B6;G++}let o=(I,c,D6,t,W6,q6,s,n=1)=>y(A5,0,I,c,D6,t,W6,q6,s,q(0.55,1.15),q(0.008,0.02)*n,q(0.8,1),q(0.25,0.7),1),A6=(I,c,D6,t,W6,q6,s,n=1)=>y(A5,1,I,c,D6,t,W6,q6,s,q(0.5,1),q(0.07,0.15)*n,q(0.75,1),q(0.5,1.1),1),E6=(I,c,D6,t,W6,q6,s,n=1)=>y(w8,W()<0.5?0:1,I,c,D6,t,W6,q6,s,q(0.3,0.55),q(0.05,0.1)*n,q(0.6,0.85),q(0.9,1.8),1),X6=(I,c,D6,t,W6,q6,s,n=1)=>y(V2,W()<0.5?0:1,I,c,D6,t,W6,q6,s,q(0.4,0.75),q(0.09,0.2)*n,q(0.7,0.95),q(0.6,1.3),1),N6=(I,c,D6,t,W6,q6,s,n=1,Y6=1)=>y(QD,W()<0.5?0:1,I,c,D6,t,W6,q6,s,q(0.9,1.9),q(0.22,0.5)*n,q(0.16,0.3)*Y6,q(1.6,2.8),q(0.03,0.12));function e(I,c,D6,t,W6,q6){let s=V6(D6,0.05,1.5),n=g(q6*s);for(let Y6=0;Y6<n;Y6++){let i=W()*Math.PI*2,H6=Math.sqrt(W())*t,L6=q(0.4,1.25),z6=c.x*q(0.5,1.1)+Math.cos(i)*H6,P6=c.z*q(0.5,1.1)+Math.sin(i)*H6,B6=Math.max(c.y,0.6)*L6+W()*t*0.5,I6=I.x+Math.cos(i)*W()*0.22,u6=I.z+Math.sin(i)*W()*0.22,S6=I.y+0.03+W()*0.06,g6=W();if(g6<0.46)o(I6,S6,u6,z6*1.15,B6*1.2,P6*1.15,W6);else if(g6<0.68)A6(I6,S6,u6,z6,B6,P6,W6,0.8+0.5*s);else if(g6<0.86)X6(I6,S6,u6,z6*0.9,B6*0.9,P6*0.9,W6,0.7+0.6*s);else if(g6<0.95)E6(I6,S6,u6,z6*0.6,B6*0.6,P6*0.6,W6,0.7+0.6*s);else N6(I6,S6+0.1,u6,z6*0.3,B6*0.35,P6*0.3,W6,0.7+0.8*s)}}function p(I,c,D6,t){let W6=V6(D6,0.1,1.2),q6=g(220*W6);for(let s=0;s<q6;s++){let n=W()*Math.PI*2,Y6=Math.cos(n),i=Math.sin(n),H6=q(1.6,5.2)*(0.5+0.7*W6),L6=q(1,4.4)*(0.5+0.7*W6),z6=q(0.25,0.6),P6=I.x+Y6*z6,B6=I.z+i*z6*1.6,I6=I.y+0.03,u6=Y6*H6+c.x*0.5,S6=i*H6+c.z*0.5,g6=W();if(g6<0.42)o(P6,I6,B6,u6*1.2,L6*1.25,S6*1.2,t,1.1);else if(g6<0.72)A6(P6,I6,B6,u6,L6,S6,t,1.2);else if(g6<0.86)X6(P6,I6,B6,u6,L6*0.9,S6,t,0.8+0.3*W6);else if(g6<0.95)E6(P6,I6,B6,u6*0.6,L6*0.6,S6*0.6,t,1.2);else N6(P6,I6+0.15,B6,u6*0.35,L6*0.3,S6*0.35,t,1.2+W6)}}function w6(I,c,D6){let t=g(420);for(let W6=0;W6<t;W6++){let q6=W()*Math.PI*2,s=q(0.25,1.45),n=q(2,7.5),Y6=Math.cos(s)*n,i=Math.sin(s)*n,H6=Math.cos(q6)*Y6+c.x*0.6,L6=Math.sin(q6)*Y6+c.z*0.6,z6=I.x+Math.cos(q6)*W()*0.4,P6=I.z+Math.sin(q6)*W()*0.4,B6=I.y+0.05+W()*0.2,I6=W();if(I6<0.4)o(z6,B6,P6,H6*1.15,i*1.15,L6*1.15,D6,1.2);else if(I6<0.6)A6(z6,B6,P6,H6,i,L6,D6,1.4);else if(I6<0.82)X6(z6,B6,P6,H6,i,L6,D6,1.5);else if(I6<0.93)E6(z6,B6,P6,H6*0.6,i*0.7,L6*0.6,D6,1.5);else N6(z6,B6+0.2,P6,H6*0.3,i*0.3,L6*0.3,D6,2.2,1.2)}}function _6(I,c,D6,t){let W6=V6(D6,0.1,1.5),q6=g(26*W6);for(let n=0;n<q6;n++){let Y6=W()*Math.PI*2,i=q(0.2,1.3),H6=Math.cos(Y6)*i+c.x,L6=Math.sin(Y6)*i+c.z,z6=q(0.6,2.4)*(0.6+0.4*W6)+c.y;y(LM,1,I.x+Math.cos(Y6)*0.06,I.y+0.03,I.z+Math.sin(Y6)*0.06,H6,z6,L6,t,q(0.35,0.7),q(0.07,0.15),q(0.8,1),q(0.8,1.6),1)}let s=g(9*W6);for(let n=0;n<s;n++)y(dU,W()<0.5?0:1,I.x+q(-0.1,0.1),I.y+0.08,I.z+q(-0.1,0.1),c.x*0.4+q(-0.3,0.3),q(0.2,0.7),c.z*0.4+q(-0.3,0.3),t,q(0.7,1.3),q(0.24,0.44),q(0.26,0.42),2.5,0.05)}function n6(I,c){if(!$)return;let D6=c.intensity??1,t=c.count??24,W6=c.vel??{x:0,y:1.5,z:0},q6=c.spread??2;if(I==="sand")_6(c.pos,{x:W6.x,y:0,z:W6.z},D6*(t/16),E);else if(I==="mist"){let s=g(t*D6*0.5);for(let n=0;n<s;n++)N6(c.pos.x+q(-0.3,0.3),c.pos.y+q(0,0.3),c.pos.z+q(-0.3,0.3),W6.x+q(-1,1)*q6*0.3,W6.y*q(0.3,1),W6.z+q(-1,1)*q6*0.3,E,1+D6)}else if(I==="wake")e(c.pos,{x:W6.x,y:Math.min(W6.y,1),z:W6.z},D6,q6*0.5,E,t);else e(c.pos,W6,D6,q6,E,t)}function b(I,c,D6,t,W6){let q6=D,s=I.board,n=D6-c;if(s.attach==="held"||n<=0)return;let Y6=s.speed,i=Math.sin(s.yaw),H6=Math.cos(s.yaw),L6=i,z6=H6,P6=H6,B6=-i,I6=s.pos.x,u6=s.pos.y,S6=s.pos.z;if(W6>0){if(I6-=s.vel.x*W6,S6-=s.vel.z*W6,!s.airborne)u6+=q6.water.heightAt(I6,S6,t)-q6.water.heightAt(s.pos.x,s.pos.z,t+W6)}if(s.airborne){let m7=s.airTime-W6;if(m7>0&&m7<0.55){let i7=(1-m7/0.55)*V6(Y6/8,0.3,1.2),w=u6,K6=x("drip",260*i7*n*R);for(let k6=0;k6<K6;k6++){let F6=W(),R6=c+n*F6,D7=q(-0.6,0.3),Q7=I6+L6*D7*S0*0.5+P6*q(-0.22,0.22)-s.vel.x*(D6-R6),K7=S6+z6*D7*S0*0.5+B6*q(-0.22,0.22)-s.vel.z*(D6-R6),L7=s.vel.x*q(0.55,0.95)+q(-0.6,0.6),O7=s.vel.z*q(0.55,0.95)+q(-0.6,0.6),S7=s.vel.y*q(0.2,0.8)+q(-0.5,0.6);if(W()<0.7)o(Q7,w-0.05,K7,L7,S7,O7,R6);else A6(Q7,w-0.05,K7,L7,S7,O7,R6,0.8)}}return}if(Y6<1.2)return;let g6=s.depth,o6=s.attach==="ridden",i6=l6(0,0.012,g6),b6=0.6+0.4*l6(0.02,0.25,g6),a6=l6(1.5,9.5,Y6)*(o6?1:0.5);if(i6<0.05){q6.water.sample(I6,S6,t,f);let m7=x("sandKick",70*a6*n*R);for(let i7=0;i7<m7;i7++){let w=W(),K6=c+n*w,k6=W()<0.5?-1:1,F6=I6+P6*k6*0.22+L6*q(-0.5,0.4)-s.vel.x*(D6-K6),R6=S6+B6*k6*0.22+z6*q(-0.5,0.4)-s.vel.z*(D6-K6),D7=q(0.3,1.4);y(LM,1,F6,u6+0.02,R6,P6*k6*D7+s.vel.x*0.25,q(0.4,1.6),B6*k6*D7+s.vel.z*0.25,K6,q(0.3,0.6),q(0.03,0.07),q(0.6,0.9)*(1-f.wetness*0.5),1.2,1)}return}let U7=V6(s.edge,-1,1),F7=Math.abs(U7),w7=a6*i6*b6;if(w7<=0.01)return;q6.water.sample(I6,S6,t,f);let Z6=f.normal.x,N7=f.normal.y,m6=f.normal.z,T6=L6*Z6+z6*m6,p6=L6-Z6*T6,r6=-N7*T6,y6=z6-m6*T6,J7=Math.hypot(p6,r6,y6)||1;p6/=J7,r6/=J7,y6/=J7,T6=P6*Z6+B6*m6;let E7=P6-Z6*T6,B7=-N7*T6,R7=B6-m6*T6;J7=Math.hypot(E7,B7,R7)||1,E7/=J7,B7/=J7,R7/=J7;let k7=0.35+0.065*Y6,y7=x("rail",900*w7*(1+1.2*F7)*n*R);for(let m7=0;m7<y7;m7++){let i7=c+n*W(),w=W()<0.5?-1:1;if(W()<F7*0.8)w=U7>0?-1:1;let K6=(U7>0?-1:1)===w,k6=K6?1+0.6*F7:1-0.45*F7,F6=T7(-0.3,0.4,W())*S0,R6=D6-i7,D7=w*(j8+W()*0.05),Q7=I6+p6*F6+E7*D7+Z6*0.03-s.vel.x*R6,K7=S6+y6*F6+R7*D7+m6*0.03-s.vel.z*R6,L7=u6+r6*F6+B7*D7+0.02+W()*0.03,O7=W(),S7=q(0.28,0.5+0.4*O7)*(K6?1+0.35*F7:1),d7=(2+3.2*O7)*k7*k6*(0.6+0.4*b6),H7=d7*Math.cos(S7),c7=d7*Math.sin(S7)*(K6?1+0.35*F7:1),U3=Y6*q(0.3,0.6),$3=p6*U3+E7*w*H7+Z6*c7,o7=r6*U3+B7*w*H7+N7*c7,F3=y6*U3+R7*w*H7+m6*c7,P7=W(),z3=(0.75+0.04*Y6)*(0.85+0.25*k6);if(O7>0.62&&P7<0.75)if(P7<0.5)o(Q7,L7,K7,$3*1.1,o7*1.3,F3*1.1,i7);else A6(Q7,L7,K7,$3,o7*1.15,F3,i7,z3*0.8);else if(P7<0.3)A6(Q7,L7,K7,$3,o7,F3,i7,z3*0.8);else if(P7<0.86)X6(Q7,L7,K7,$3,o7,F3,i7,z3);else if(P7<0.95)E6(Q7,L7,K7,$3*0.8,o7*0.7,F3*0.8,i7,z3);else N6(Q7,L7+0.1,K7,$3*0.45,o7*0.4+0.3,F3*0.45,i7,0.7*z3,0.8)}let x7=x("nose",110*w7*l6(5,11,Y6)*n*R);for(let m7=0;m7<x7;m7++){let i7=c+n*W(),w=D6-i7,K6=q(-0.16,0.16),k6=I6+p6*S0*0.46+E7*K6-s.vel.x*w,F6=S6+y6*S0*0.46+R7*K6-s.vel.z*w,R6=u6+r6*S0*0.46+0.02,D7=Y6*q(0.7,1.05),Q7=K6*q(5,12),K7=q(0.5,1.8),L7=p6*D7+E7*Q7+Z6*K7,O7=r6*D7+N7*K7,S7=y6*D7+R7*Q7+m6*K7;if(W()<0.65)o(k6,R6,F6,L7,O7,S7,i7,0.9);else A6(k6,R6,F6,L7*0.9,O7*0.8,S7*0.9,i7,0.6)}let f7=x("tail",(40+90*F7)*w7*n*R);for(let m7=0;m7<f7;m7++){let i7=c+n*W(),w=D6-i7,K6=q(-0.2,0.2),k6=I6-p6*S0*0.5+E7*K6-s.vel.x*w,F6=S6-y6*S0*0.5+R7*K6-s.vel.z*w,R6=u6-r6*S0*0.5+0.03,D7=q(0.8,2.4)*k7*(1+0.6*F7),Q7=Y6*q(0.1,0.4);if(W()<0.4)N6(k6,R6+0.1,F6,p6*Q7*0.5+q(-0.4,0.4),q(0.3,1),y6*Q7*0.5+q(-0.4,0.4),i7,0.7+0.03*Y6,0.7);else A6(k6,R6,F6,p6*Q7+Z6*D7+q(-0.6,0.6),r6*Q7+N7*D7,y6*Q7+m6*D7+q(-0.6,0.6),i7,0.8)}}function v6(I,c){for(let D6=_.length-1;D6>=0;D6--){let t=_[D6],W6=Math.max(I,t.t0),q6=Math.min(c,t.t0+t.dur);if(q6>W6){let s=x("curtain",2300*t.strength*(q6-W6)*R),n=Math.hypot(t.vx,t.vz)||1,Y6=t.vx/n,i=t.vz/n;for(let H6=0;H6<s;H6++){let L6=W6+(q6-W6)*W(),z6=L6-t.t0,P6=1-z6/t.dur,B6=q(-0.3,0.3),I6=t.px+t.vx*z6-Y6*0.5+-i*B6,u6=t.pz+t.vz*z6-i*0.5+Y6*B6,S6=t.py+t.vy*z6-0.5*T8*z6*z6-0.08,g6=t.vy-T8*z6,o6=q(0.4,1),i6=q(0.3,1.05),b6=t.vx*o6+-i*q(-1.1,1.1)+q(-0.4,0.4),a6=t.vz*o6+Y6*q(-1.1,1.1)+q(-0.4,0.4),U7=Math.max(g6,1.5)*i6+q(-0.3,1.2),F7=W();if(F7<0.5)y(A5,0,I6,S6,u6,b6,U7,a6,L6,q(0.9,1.7),q(0.008,0.022),q(0.8,1),q(0.3,0.8),1);else if(F7<0.8)y(A5,1,I6,S6,u6,b6,U7,a6,L6,q(0.8,1.5),q(0.08,0.17),q(0.7,0.95),q(0.6,1.2),1);else if(F7<0.93)y(V2,W()<0.5?0:1,I6,S6,u6,b6,U7*0.95,a6,L6,q(0.6,1.1),q(0.1,0.2)*(0.6+0.6*P6),q(0.6,0.9),q(0.7,1.3),1);else if(F7<0.97)E6(I6,S6,u6,b6*0.7,U7*0.6,a6*0.7,L6,1.3);else N6(I6,S6,u6,b6*0.4,U7*0.35,a6*0.4,L6,1.6,1.1)}}if(c>t.t0+t.dur)_.splice(D6,1)}}function Q6(I,c,D6,t,W6,q6,s=0){let n=D.water,Y6=$6(I,c,t);if(!Y6)return;let i=Math.hypot(Y6.pos.x-W6,Y6.pos.z-q6),H6=1+i*0.03,L6=V6(Y6.height,0.15,2.5),z6=Y6.strength;if(z6>0.04){let I6=1+Math.floor(W()*2.4*z6+0.5);for(let u6=0;u6<I6;u6++){let S6=Y6.pos.x+q(-0.6,0.6),g6=Y6.pos.y+q(0,0.25)*L6,o6=Y6.pos.z+q(-0.3,0.3),i6=q(0.5,1.05),b6=q(-0.9,0.9),a6=Y6.vel.z*i6+q(-0.6,0.6),U7=q(0.4,2.4)*(0.45+0.4*L6)*(0.4+0.6*z6),F7=W();if(F7<0.34+0.14*s)y(QD,W()<0.5?0:1,S6,g6+0.15,o6,b6*0.5,U7*0.5+0.4+0.5*s,a6*0.4,D6,q(1.2,2.4)*(1+0.25*s),q(0.3,0.6)*L6*H6*(1+1.5*s),q(0.24,0.4)*z6*(1+0.35*s),q(1.4,2.4),q(0.02,0.1));else if(F7<(i>22?0.85:0.6))y(A5,1,S6,g6,o6,b6,U7,a6,D6,q(0.7,1.3),q(0.07,0.13)*H6,q(0.65,0.9),q(0.6,1.2),1);else if(F7<0.85)y(V2,W()<0.5?0:1,S6,g6,o6,b6,U7*0.8,a6,D6,q(0.5,0.95),q(0.08,0.15)*(0.6+0.4*L6)*H6,q(0.6,0.9),q(0.8,1.4),1);else y(A5,0,S6,g6,o6,b6*1.3,U7*1.25,a6,D6,q(0.7,1.3),q(0.016,0.034)*H6,q(0.7,1),q(0.3,0.7),1)}}let P6=1-0.7*l6(2,7,Y6.sinceBreak),B6=Y6.whitewash*P6*l6(0.12,0.55,L6);if(B6>0.05&&W()<B6+0.15){let I6=Y6.crestZ-q(-0.3,1)*(0.5+L6),u6=c+q(-0.5,0.5),S6=n.heightAt(u6,I6,t)+0.06,g6=-Y6.speed*q(0.4,0.95),o6=W();if(o6<0.42)y(QD,W()<0.5?0:1,u6,S6+0.2*L6,I6,q(-0.4,0.4),q(0.4,1.7)+0.4*s,g6*0.45,D6,q(1.4,2.8),q(0.32,0.62)*L6*H6*(1+1.4*s),q(0.22,0.38)*B6*(1+0.35*s),q(1.5,2.5),q(0.01,0.06));else if(o6<(i>22?0.9:0.75))y(A5,1,u6,S6,I6,q(-1,1),q(1.2,4)*(0.45+0.5*L6),g6+q(-1,1),D6,q(0.5,1),q(0.07,0.13)*H6,q(0.6,0.88),q(0.7,1.3),1);else if(o6<0.9)y(V2,W()<0.5?0:1,u6,S6,I6,q(-0.8,0.8),q(1.2,3.4)*(0.45+0.5*L6),g6+q(-0.6,0.6),D6,q(0.45,0.85),q(0.08,0.14)*(0.6+0.4*L6)*H6,q(0.55,0.85),q(0.9,1.5),1);else y(w8,W()<0.5?0:1,u6,S6,I6,q(-0.8,0.8),q(0.8,2.6)*(0.5+0.5*L6),g6+q(-0.6,0.6),D6,q(0.4,0.8),q(0.09,0.17)*(0.6+0.4*L6)*H6,q(0.5,0.8),q(1,1.8),1)}}function M6(I,c,D6){let t=D,W6=t.water;if(!W6.lipAt)return;let q6=c-I,s=t.camera;s.getWorldDirection(d);let n=s.position.x,Y6=s.position.z,i=Math.abs(d.z)<=0.25,H6=i?0:V6(d.x/d.z,-2.5,2.5),L6=W6.wavesAt?W6.wavesAt(n,D6):W6.waves(D6);for(let z6=0;z6<L6.length&&z6<j.length;z6++){let P6=L6[z6],B6=P6.crestZ-Y6,I6=i?Math.abs(B6)-30:B6*(d.z>=0?1:-1);if(I6<=-30||I6>=170)continue;let u6=P6.breakXMin??-1e4,S6=P6.breakXMax??1e4;if(u6>S6&&P6.breaking<0.05)continue;let g6=Math.max(Math.abs(B6),4),o6=i?55:Math.min(40+g6*0.7,100),i6=i?n+(d.x>=0?40:-40):n+H6*B6,b6=Math.max(u6,i6-o6),a6=Math.min(S6,i6+o6),U7=1/(1+g6*0.012);if(a6>b6){j[z6]+=Math.min((a6-b6)*5.5*U7,360)*q6*R;let Z6=Math.floor(j[z6]);j[z6]-=Z6;while(Z6-- >0)Q6(P6.id,q(b6,a6),I+q6*W(),D6,n,Y6)}for(let Z6=0;Z6<2;Z6++){let N7=u6>S6?P6.peakX??i6:Z6===0?u6:S6;if(Math.abs(N7)>5000||N7<i6-o6-8||N7>i6+o6+8)continue;let m6=x("lip",110*U7*q6*R);while(m6-- >0)Q6(P6.id,N7+q(-9,9),I+q6*W(),D6,n,Y6);if(u6>S6)break}let F7=A,w7=T;if(Math.abs(P6.crestZ-w7)<34&&z){let Z6=Math.max(u6,F7-18),N7=Math.min(S6,F7+18);if(N7>Z6){let m6=x("heroWash",(N7-Z6)*13*q6*R);while(m6-- >0)Q6(P6.id,q(Z6,N7),I+q6*W(),D6,n,Y6,1)}for(let m6=0;m6<2;m6++){let T6=u6>S6?P6.peakX??F7:m6===0?u6:S6;if(Math.abs(T6-F7)>24)continue;let p6=x("heroLip",170*q6*R),r6=u6>S6?0:m6===0?-1:1;while(p6-- >0)Q6(P6.id,T6+r6*1.5+q(-3.5,3.5),I+q6*W(),D6,n,Y6,1);if(u6>S6)break}}}}function O6(I,c,D6){let t=D.water;if(!t.wavesAt||!t.lipAt)return null;for(let W6 of t.wavesAt(I,D6)){let q6=W6.crestZ-c;if(q6<-1||q6>7)continue;return W6.id}return null}function C6(I,c,D6,t,W6){let q6=D.water,s=I.board,n=D6-c;if(n<=0)return;let Y6=s.pos.x-s.vel.x*W6,i=s.pos.z-s.vel.z*W6,H6=O6(Y6,i,t);if(H6===null)return;let L6=s.vel.x>=0?1:-1,z6=q6.lipAt(H6,Y6,t,S),P6=z6?z6.sinceBreak:-10,B6=q6.lipAt(H6,Y6-L6*2,t,h),I6=B6?(B6.sinceBreak-P6)/2:0;if(z6&&I6>0.03&&P6>-0.6&&P6<1.3){let S6=Math.min(1/I6,14),g6=Y6-L6*V6((1.3-P6)/I6,1.2,14),o6=$6(H6,g6,t);if(o6){let i6=Math.max(v.r,0.3),b6=o6.crestZ-v.cAhead,a6=o6.pos.y-v.up+v.cUp,U7=x("ball",190*n*R);while(U7-- >0){let F7=c+n*W(),w7=g6-L6*q(-0.3,1.6),Z6=a6+q(-0.9,0.8)*i6,N7=b6+q(-0.9,0.9)*i6,m6=L6*S6*q(0.7,1),T6=q(-0.6,1.2),p6=-o6.speed*q(0.7,1)+q(-0.5,0.5),r6=W();if(r6<0.55)y(QD,W()<0.5?0:1,w7,Z6,N7,m6,T6,p6,F7,q(0.45,0.85),q(0.7,1.3)*i6,q(0.3,0.5),q(1.2,1.9),q(0.02,0.08));else if(r6<0.85)y(w8,W()<0.5?0:1,w7,Z6,N7,m6,T6+0.5,p6,F7,q(0.35,0.7),q(0.12,0.26)*(0.6+0.4*i6),q(0.6,0.9),q(1,1.8),1);else y(A5,1,w7,Z6,N7,m6*1.1,T6+1,p6,F7,q(0.4,0.8),q(0.06,0.12),q(0.6,0.9),q(0.5,1),1)}}}let u6=x("barrel",420*n*R);while(u6-- >0){let S6=Y6+L6*q(-3,7.5),g6=c+n*W(),o6=$6(H6,S6,t);if(!o6||o6.strength<0.12)continue;let i6=S6,b6=o6.pos.y-q(0,0.08),a6=o6.pos.z+q(-0.06,0.1),U7=q(-0.25,0.25),F7=Math.min(o6.vel.y,0)*q(0.6,1)-q(0.2,1.4),w7=o6.vel.z*q(0.55,1),Z6=W();if(Z6<0.3)y(V2,W()<0.5?0:1,i6,b6,a6,U7,F7,w7,g6,q(0.25,0.45),q(0.04,0.09),q(0.4,0.7)*o6.strength,q(0.4,0.9),1);else if(Z6<0.85)y(A5,0,i6,b6,a6,U7*1.5,F7,w7,g6,q(0.4,0.8),q(0.01,0.026),q(0.8,1),q(0.2,0.6),1);else y(A5,1,i6,b6,a6,U7,F7,w7,g6,q(0.35,0.7),q(0.06,0.12),q(0.6,0.9),q(0.5,1),1)}}function G6(I,c,D6){let t=I.board,W6=t.vel.x>=0?1:-1,q6=t.pos.x-t.vel.x*D6,s=t.pos.z-t.vel.z*D6,n=g(300);for(let Y6=0;Y6<n;Y6++){let i=q6-W6*q(0.3,3.2),H6=t.pos.y+q(0.15,1),L6=s+q(-0.35,0.7),z6=q(8,18),P6=W6*z6,B6=q(-0.6,2.4),I6=t.vel.z*0.5+q(-1.4,0.8),u6=W();if(u6<0.3)y(QD,W()<0.5?0:1,i,H6,L6,P6,B6+0.6,I6,c,q(0.8,1.5),q(0.35,0.8),q(0.1,0.2),q(1.3,2.2),q(0.02,0.1));else if(u6<0.7)y(A5,1,i,H6,L6,P6*0.9,B6,I6,c,q(0.6,1.1),q(0.08,0.17),q(0.7,0.95),q(0.7,1.4),1);else if(u6<0.88)y(A5,0,i,H6,L6,P6*1.15,B6*1.2,I6,c,q(0.6,1.2),q(0.012,0.028),q(0.8,1),q(0.3,0.7),1);else y(V2,W()<0.5?0:1,i,H6,L6,P6*0.8,B6,I6,c,q(0.4,0.8),q(0.1,0.2),q(0.6,0.9),q(0.8,1.4),1)}}function U6(I,c,D6,t){let W6=Math.hypot(c.x,c.z)||1,q6=c.x/W6,s=c.z/W6,n=g(150*D6);for(let Y6=0;Y6<n;Y6++){let i=q(-1,1),H6=i*1.9,L6=I.x-s*H6+q6*q(-0.4,0.2),z6=I.z+q6*H6+s*q(-0.4,0.2),P6=I.y+q(-0.05,0.1),B6=q(2.2,6.2)*(1-0.6*Math.abs(i))*(0.6+0.5*D6),I6=q(0.2,0.6),u6=c.x*I6-s*i*q(0.5,2.2),S6=c.z*I6+q6*i*q(0.5,2.2),g6=W();if(g6<0.4)y(V2,W()<0.5?0:1,L6,P6,z6,u6,B6,S6,t,q(0.5,0.95),q(0.1,0.22),q(0.65,0.9),q(0.7,1.3),1);else if(g6<0.68)y(A5,1,L6,P6,z6,u6,B6*1.05,S6,t,q(0.7,1.3),q(0.08,0.16),q(0.7,0.95),q(0.6,1.2),1);else if(g6<0.9)y(A5,0,L6,P6,z6,u6*1.2,B6*1.25,S6,t,q(0.8,1.5),q(0.01,0.024),q(0.8,1),q(0.3,0.7),1);else N6(L6,P6+0.1,z6,u6*0.4,B6*0.3+0.4,S6*0.4,t,1.5,1.1)}}function m(I,c,D6,t,W6){let q6=D,s=c.board;switch(I.type){case"splash":{let n=t?0.16:0,Y6={x:I.pos.x,y:I.pos.y,z:I.pos.z};if(t&&I.kind!=="lip")Y6.x-=s.vel.x*n,Y6.z-=s.vel.z*n;if(I.kind==="lip"){if(t&&s.airborne)n=Math.max(s.airTime,0.05);let i=E-n;e(Y6,{x:I.vel.x,y:I.vel.y*1.1+1,z:I.vel.z},I.intensity,1.8,i,70)}else if(I.kind==="land"){p(Y6,I.vel,I.intensity,E-n);let i=g(26*I.intensity);for(let H6=0;H6<i;H6++){let L6=W()*Math.PI*2,z6=q(1.5,4.5)*(0.5+I.intensity);N6(Y6.x+Math.cos(L6)*0.4,Y6.y+0.12,Y6.z+Math.sin(L6)*0.5,Math.cos(L6)*z6+I.vel.x*0.6,q(0.2,0.9),Math.sin(L6)*z6+I.vel.z*0.6,E-n,1.2+I.intensity,1.1)}}else if(I.kind==="wipeout")w6(Y6,I.vel,E-n);else if(I.kind==="rail")e(Y6,I.vel,I.intensity,1.2,E-n,60);else if(q6.water.sample(Y6.x,Y6.z,D6,f),f.depth>0.004)Y6.y=Math.max(Y6.y,f.height),e(Y6,I.vel,I.intensity,1.2+1.6*I.intensity,E-n,80);else _6(Y6,{x:I.vel.x*0.2,y:0,z:I.vel.z*0.2},I.intensity,E-n);break}case"launch":{let n=E,Y6=I.vel.y;if(t&&s.airborne&&s.airTime>0.02)n=E-s.airTime,Y6=(s.pos.y-I.pos.y)/s.airTime+0.5*T8*s.airTime;let i=Math.hypot(I.vel.x,I.vel.z);_.push({t0:n,dur:0.34,px:I.pos.x,py:I.pos.y,pz:I.pos.z,vx:I.vel.x,vy:Math.max(Y6,2),vz:I.vel.z,strength:V6(0.35+i/14+Y6/12,0.3,1.3)});let H6=I.pos.y-0.25;if(H6>0&&Y6>2.2)U6(I.pos,{x:I.vel.x,y:Y6,z:I.vel.z},V6(0.3+H6*0.5+Y6/12,0.3,1.2),n);break}case"wipeout":{let n=!1;for(let Y6 of W6)if(Y6.type==="splash"&&Y6.kind==="wipeout")n=!0;if(!n)w6({x:I.pos.x,y:q6.water.heightAt(I.pos.x,I.pos.z,D6),z:I.pos.z},{x:s.vel.x*0.4,y:0,z:s.vel.z*0.4},E-(t?0.22:0));break}case"pump":if(I.down&&!s.airborne&&s.depth>0.005&&s.attach==="ridden"){let n=Math.sin(s.yaw),Y6=Math.cos(s.yaw),i=V6(s.speed/10,0.3,1);for(let H6 of[-1,1])e({x:s.pos.x+Y6*H6*0.25+n*0.3,y:s.pos.y,z:s.pos.z-n*H6*0.25+Y6*0.3},{x:Y6*H6*2.2+s.vel.x*0.3,y:1.8,z:-n*H6*2.2+s.vel.z*0.3},0.55*i,1,E,60)}break;case"judgement":{if(I.what!=="mount"||s.depth<=0.004)break;let n=Math.sin(s.yaw),Y6=Math.cos(s.yaw),i=V6(s.speed/9,0.5,1.2)*(I.grade==="perfect"?1:I.grade==="good"?0.85:0.7),H6=E-(t?0.12:0),L6=g(150*i);for(let z6=0;z6<L6;z6++){let P6=z6&1?1:-1,B6=W(),I6=q(-0.45,0.5),u6=s.pos.x+Y6*P6*(j8+0.04)+n*I6,S6=s.pos.z-n*P6*(j8+0.04)+Y6*I6,g6=q(0.3,0.75),o6=(2.4+3.4*B6)*i,i6=o6*Math.cos(g6),b6=o6*Math.sin(g6),a6=s.speed*q(0.35,0.7),U7=Y6*P6*i6+n*a6,F7=-n*P6*i6+Y6*a6,w7=W();if(w7<0.45)X6(u6,s.pos.y+0.02,S6,U7,b6,F7,H6,1.25);else if(w7<0.75)A6(u6,s.pos.y+0.02,S6,U7,b6*1.1,F7,H6,1);else if(w7<0.92)o(u6,s.pos.y+0.02,S6,U7*1.15,b6*1.3,F7*1.15,H6);else N6(u6,s.pos.y+0.12,S6,U7*0.4,b6*0.4+0.3,F7*0.4,H6,0.9,0.9)}break}case"footstep":{if(q6.water.sample(I.pos.x,I.pos.z,D6,f),f.depth<=0.01)_6({x:I.pos.x,y:f.seabed,z:I.pos.z},{x:0,y:0,z:-0.6},0.9*(1-0.6*f.wetness),E);break}case"waveBreak":{let n=V6(I.size/1.4,0.3,1.5),Y6=g(50*n);for(let i=0;i<Y6;i++){let H6=I.pos.x+q(-4,4),L6=I.pos.z+q(-0.6,0.6);if(W()<0.5)N6(H6,I.pos.y+0.2,L6,q(-0.5,0.5),q(0.8,2.6),q(-2.5,-0.5),E,2.4*n,1.1);else A6(H6,I.pos.y,L6,q(-1.2,1.2),q(1.5,4.5)*n,q(-3.5,-1),E,1.5)}break}default:break}}function j6(){for(let I=0;I<Z;I++)J[I*Z0+7]=0;if(Q=0,E=0,_.length=0,V.rail=V.nose=V.tail=V.lip=V.drip=V.curtain=V.sandKick=V.heroWash=V.heroLip=V.barrel=V.ball=0,j.fill(0),D)W=q3(D.seed*31+7);if(M)M.clearUpdateRanges(),M.needsUpdate=!0;H=-1,G=0}function d6(){if(!M||G===0)return;if(G>=Z)M.clearUpdateRanges();else if(H+G<=Z)M.addUpdateRange(H*Z0,G*Z0);else M.addUpdateRange(H*Z0,(Z-H)*Z0),M.addUpdateRange(0,(H+G-Z)*Z0);M.needsUpdate=!0,H=-1,G=0}function $7(I){let c=V6(I.maxParticles/3000,0.05,2);R=Math.pow(c,0.72),C=V6(Math.pow(c,-0.22),1,1.5)}function h6(I){Z=Math.max(64,Math.floor(I.quality.maxParticles)),J=new Float32Array(Z*Z0),$7(I.quality);let c=new K$;c.setAttribute("position",new Y3([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),c.setIndex([0,1,2,0,2,3]),M=new M$(J,Z0,1),c.setAttribute("aPos",new n0(M,3,0)),c.setAttribute("aVel",new n0(M,3,3)),c.setAttribute("aTime",new n0(M,4,6)),c.setAttribute("aKind",new n0(M,4,10)),c.instanceCount=Z,K??=cU(),X=new A3({vertexShader:`${I.water.shader.glsl}
${I.sky.glsl}
${nU}`,fragmentShader:iU,uniforms:{...I.water.shader.uniforms,...I.sky.uniforms,uAtlas:{value:K},uNow:{value:0},uWind:{value:new a(S8.x,S8.y,S8.z)},uPixel:{value:0.001},uGlintColor:{value:new a(2.6,2.1,1.5)}},transparent:!0,depthWrite:!1,depthTest:!0,blending:q0,blendSrc:y5,blendDst:R0,blendSrcAlpha:y5,blendDstAlpha:R0}),$=new Z3(c,X),$.frustumCulled=!1,$.renderOrder=6,$.name="particles",I.scene.add($)}function X7(I){let D6=q3(4242),t=[],W6=[],q6=[];for(let n=0;n<72;n++){let Y6=(n+D6()*0.9)/72*Math.PI*2,i=D6(),H6=0.16+D6()*0.3,L6=0.0035+D6()*0.0045,z6=[[-1,0],[1,0],[1,1],[-1,1]];for(let[B6,I6]of z6)t.push(B6,I6,0),W6.push(Y6,i,H6,L6);let P6=n*4;q6.push(P6,P6+1,P6+2,P6,P6+2,P6+3)}let s=new G3;s.setAttribute("position",new Y3(t,3)),s.setAttribute("aLine",new Y3(W6,4)),s.setIndex(q6),N=new A3({vertexShader:oU,fragmentShader:sU,uniforms:{uCenter:{value:new g7(0,0.12)},uAspect:{value:1.7777777777777777},uTime:{value:0},uIntensity:{value:0}},transparent:!0,depthWrite:!1,depthTest:!1,blending:q0,blendSrc:y5,blendDst:R0,blendSrcAlpha:y5,blendDstAlpha:R0}),Y=new Z3(s,N),Y.frustumCulled=!1,Y.renderOrder=50,Y.name="speedLines",Y.visible=!1,I.scene.add(Y)}function s6(){if(D){if($)D.scene.remove($);if(Y)D.scene.remove(Y)}$?.geometry.dispose(),X?.dispose(),Y?.geometry.dispose(),N?.dispose(),$=null,Y=null,X=null,N=null,M=null}function M7(I,c){E=3.4;let W6=Math.round(72);for(let q6=W6;q6>0;q6--){let s=(q6-1)*0.03333333333333333,n=E-q6*0.03333333333333333,Y6=E-s;if(M6(n,Y6,c-s),s<1.5)b(I,n,Y6,c-s,s);if(s<0.7&&((I.run.barrel??0)>0||P)&&!I.board.airborne)C6(I,n,Y6,c-s,s)}if(L)G6(I,E-0.22,0.22)}function Y7(I,c){if(!Y||!N||!D)return;let D6=I.board,t=I.run.phase,W6=0;if((t==="skim"||t==="wave"||t==="air"||t==="mount")&&D6.attach==="ridden"){let i=V6((I.score.multiplier-1+I.score.flow)/3,0,1),H6=D6.vel.z<-1?l6(4,16,D6.pos.z):1;W6=l6(8.5,12,D6.speed)*(0.5+0.5*i)*H6}if(W6=Math.max(W6,U),c.frozen||F)B=W6;else B+=(W6-B)*(1-Math.exp(-c.dt*5));let q6=N.uniforms;q6.uIntensity.value=B,q6.uTime.value=c.time,q6.uAspect.value=c.width/Math.max(c.height,1);let s=Math.hypot(D6.vel.x,D6.vel.z),n=0,Y6=0.12;if(s>1){if(d.set(D6.pos.x+D6.vel.x/s*300,D6.pos.y+2,D6.pos.z+D6.vel.z/s*300).project(D.camera),d.z<1&&Number.isFinite(d.x)&&Number.isFinite(d.y))n=V6(d.x,-0.45,0.45),Y6=V6(d.y,-0.2,0.4)}if(c.frozen||c.dt<=0)r.set(n,Y6);else r.lerp(l.set(n,Y6),1-Math.exp(-c.dt*4));q6.uCenter.value.copy(r),Y.visible=B>0.01}let l=new g7;return{name:"particles",init(I){D=I,h6(I),X7(I),j6(),F=!0},emit:n6,setSpeedLines(I){U=V6(I,0,1)},update(I,c){if(!$||!X||!D)return;let D6=!1;for(let n of c.events)if(n.type==="reset")D6=!0;if(D6)j6(),F=!0;let t=F;if(A=I.rider.pos.x,T=I.rider.pos.z,z=I.run.phase!=="summary",F)F=!1,M7(I,c.time);else if(!c.frozen&&c.dt>0){let n=E;E+=c.dt,M6(n,E,c.time),b(I,n,E,c.time,0);let Y6=I.run.barrel??0,i=I.board.attach==="ridden"&&!I.board.airborne;if((Y6>0||P)&&i)C6(I,n,E,c.time,0);if(O>=0.4&&Y6===0&&i)G6(I,E,0);O=Y6}if(t)O=I.run.barrel??0;if(t||!c.frozen){for(let n of c.events)m(n,I,c.time,t,c.events);v6(t?-1:E-c.dt,E)}d6();let q6=X.uniforms;q6.uNow.value=E;let s=D.camera.fov*Math.PI/180;q6.uPixel.value=2*Math.tan(s/2)/Math.max(c.height*c.dpr,1),Y7(I,c)},onQualityChange(I){if(!D)return;if(Math.floor(I.maxParticles)!==Z){let c=D;if($)c.scene.remove($);$?.geometry.dispose(),X?.dispose(),Z=Math.max(64,Math.floor(I.maxParticles)),J=new Float32Array(Z*Z0),h6({...c,quality:I}),j6(),F=!0}$7(I)},onContextRestored(){if(M)M.clearUpdateRanges(),M.needsUpdate=!0;if(K)K.needsUpdate=!0},dispose(){s6(),K?.dispose(),K=null,D=null}}}var a7={hips:0,spine:1,chest:2,neck:3,head:4,clavL:5,armL:6,foreL:7,handL:8,clavR:9,armR:10,foreR:11,handR:12,thighL:13,shinL:14,footL:15,thighR:16,shinR:17,footR:18,kneeL:19,kneeR:20,elbowL:21,elbowR:22},HM=23,T2=9*Math.PI/180,Y2=40*Math.PI/180,G7={hipsY:0.97,spineUp:0.1,chestUp:0.15,neckUp:0.27,headUp:0.08,clavX:0.03,clavUp:0.19,shoulderX:0.168,shoulderUp:0.015,upperArm:0.285,foreArm:0.255,hand:0.1,hipX:0.092,hipDown:0.04,thigh:0.44,shin:0.415,ankleH:0.075,footFwd:0.2,footBack:0.06,armRestDir:(D)=>new a(D*Math.sin(Y2),-Math.cos(Y2),0)};function CM(){let D=[],$=new a(0,G7.hipsY,0),Y=$.clone().add(new a(0,G7.spineUp,0)),X=Y.clone().add(new a(0,G7.chestUp,0)),N=X.clone().add(new a(0,G7.neckUp,0)),K=N.clone().add(new a(0,G7.headUp,0));D[a7.hips]=$,D[a7.spine]=Y,D[a7.chest]=X,D[a7.neck]=N,D[a7.head]=K;for(let M of[1,-1]){let J=M>0?0:4,Z=X.clone().add(new a(M*G7.clavX,G7.clavUp,0)),Q=Z.clone().add(new a(M*G7.shoulderX,G7.shoulderUp,0)),H=G7.armRestDir(M),G=Q.clone().addScaledVector(H,G7.upperArm),W=G.clone().addScaledVector(H,G7.foreArm);D[a7.clavL+J]=Z,D[a7.armL+J]=Q,D[a7.foreL+J]=G,D[a7.handL+J]=W;let E=M>0?0:3,F=new a(M*G7.hipX,G7.hipsY-G7.hipDown,0);D[a7.thighL+E]=F,D[a7.shinL+E]=new a(F.x,F.y-G7.thigh,0),D[a7.footL+E]=new a(F.x,F.y-G7.thigh-G7.shin,0),D[a7.kneeL+(M>0?0:1)]=D[a7.shinL+E].clone(),D[a7.elbowL+(M>0?0:1)]=G.clone()}return D}function x$(D,$){let Y=$*G7.hipX,X=G7.hipsY-G7.hipDown,N=Math.cos($*T2),K=Math.sin($*T2),M=D.x-Y,J=D.y-X;return D.set(Y+M*N-J*K,X+M*K+J*N,D.z)}var BM=[[a7.thighL,a7.shinL,a7.footL,a7.kneeL],[a7.thighR,a7.shinR,a7.footR,a7.kneeR]];function FM(){let D=CM();return BM.forEach(($,Y)=>$.forEach((X)=>x$(D[X],Y===0?1:-1))),D}class OM{pos=[];col=[];mat=[];si=[];sw=[];idx=[];vert(D,$,Y,X){let N=this.pos.length/3;this.pos.push(D.x,D.y,D.z),this.col.push($.r,$.g,$.b),this.mat.push(Y);let K=X[1]??1,M=X[3]??0,J=K+M||1;return this.si.push(X[0]??0,X[2]??0,X[4]??0,X[6]??0),this.sw.push(K/J,M/J,0,0),N}loft(D,$,Y,X,N,K){let M=X.length,J=this.pos.length/3,Z=new a;for(let U of Y){let B=2/(U.n??2);for(let V of X){let O=Math.cos(V),k=Math.sin(V),P=Math.sign(O)*Math.pow(Math.abs(O),B)*U.ru,L=Math.sign(k)*Math.pow(Math.abs(k),B)*(k>=0?U.rv:U.rvb??U.rv);if(U.f){let A=U.f(V,P,L);P+=A[0],L+=A[1]}Z.copy(U.c).addScaledVector(D,P).addScaledVector($,L),this.vert(Z,U.colf?U.colf(V):U.col,U.mat,U.w)}}let Q=(U)=>new a(this.pos[U*3],this.pos[U*3+1],this.pos[U*3+2]),H=Q(J),G=Q(J+1),W=Q(J+M),F=G.clone().sub(H).cross(W.clone().sub(H)).dot(H.clone().sub(Y[0].c))<0,R=(U,B,V)=>F?this.idx.push(U,V,B):this.idx.push(U,B,V);for(let U=0;U<Y.length-1;U++)for(let B=0;B<M;B++){let V=(B+1)%M,O=J+U*M+B,k=J+U*M+V,P=O+M,L=k+M;R(O,k,P),R(k,L,P)}let C=(U,B,V,O)=>{let k=Y[U],P=k.c.clone().sub(Y[B].c).normalize(),L=this.vert(k.c.clone().addScaledVector(P,V),k.col,k.mat,k.w),A=J+U*M;for(let T=0;T<M;T++){let z=(T+1)%M;if(O)R(A+z,A+T,L);else R(A+T,A+z,L)}};if(N!==null)C(0,1,N,!0);if(K!==null)C(Y.length-1,Y.length-2,K,!1)}build(){let D=new G3;return D.setAttribute("position",new Y3(this.pos,3)),D.setAttribute("color",new Y3(this.col,3)),D.setAttribute("aMat",new Y3(this.mat,1)),D.setAttribute("skinIndex",new e2(this.si,4)),D.setAttribute("skinWeight",new Y3(this.sw,4)),D.setIndex(this.idx),D.computeVertexNormals(),y8(D),D}}function y8(D,$=0.0002){let Y=D.getAttribute("position"),X=D.getAttribute("normal"),N=new Map,K=1/$;for(let J=0;J<Y.count;J++){let Z=`${Math.round(Y.getX(J)*K)},${Math.round(Y.getY(J)*K)},${Math.round(Y.getZ(J)*K)}`,Q=N.get(Z);if(Q)Q.push(J);else N.set(Z,[J])}let M=new a;for(let J of N.values()){if(J.length<2)continue;M.set(0,0,0);for(let Z of J)M.x+=X.getX(Z),M.y+=X.getY(Z),M.z+=X.getZ(Z);if(M.lengthSq()<0.000000000001)continue;M.normalize();for(let Z of J)X.setXYZ(Z,M.x,M.y,M.z)}X.needsUpdate=!0}var L4=(D)=>Array.from({length:D},($,Y)=>Y/D*Math.PI*2),W4=(D,$,Y)=>{let X=Math.min(1,Math.max(0,(Y-D)/($-D)));return X*X*(3-2*X)},G4=(D,$,Y)=>D+($-D)*Y,A2=(D,$=1)=>new j7().setHex(D).multiplyScalar($),I2={skin:0,cloth:1,hair:2,gear:3},aU=0.4,b$=[[1.553,0.02,0.018,0.02,0.05],[1.565,0.04,0.032,0.046,0.042],[1.58,0.056,0.046,0.068,0.03],[1.6,0.066,0.058,0.084,0.02],[1.625,0.072,0.068,0.094,0.013],[1.65,0.075,0.074,0.099,0.009],[1.675,0.077,0.078,0.102,0.006],[1.7,0.078,0.081,0.103,0.004],[1.725,0.076,0.079,0.1,0.003],[1.745,0.069,0.071,0.091,0.002],[1.762,0.056,0.058,0.075,0.001],[1.774,0.036,0.038,0.05,0]];function UM(D){let $=0;while($<b$.length-2&&D>b$[$+1][0])$++;let Y=b$[$],X=b$[$+1],N=Math.min(1,Math.max(0,(D-Y[0])/(X[0]-Y[0])));return[G4(Y[1],X[1],N),G4(Y[2],X[2],N),G4(Y[3],X[3],N),G4(Y[4],X[4],N)]}var E5=(D,$)=>Math.exp(-(D*D)/($*$)),t3=1.1,qM=1.535,v8=(D)=>qM+(D-1.553)*t3;function z2(D,$,Y,X){let N=X.b[0]-X.a[0],K=X.b[1]-X.a[1],M=X.b[2]-X.a[2],J=N*N+K*K+M*M,Z=X.r1-X.r2,Q=J-Z*Z,H=1/J,G=D-X.a[0],W=$-X.a[1],E=Y-X.a[2],F=G*N+W*K+E*M,R=F-J,C=G*J-N*F,U=W*J-K*F,B=E*J-M*F,V=C*C+U*U+B*B,O=F*F*J,k=R*R*J,P=Math.sign(Z)*Z*Z*V,L;if(Math.sign(R)*Q*k>P)L=Math.sqrt(V+k)*H-X.r2;else if(Math.sign(F)*Q*O<P)L=Math.sqrt(V+O)*H-X.r1;else L=(Math.sqrt(V*Q*H)+F*Z)*H-X.r1;if(X.cut!==void 0)L=Math.max(L,F/Math.sqrt(J)-X.cut);return L}function h$(D,$,Y,X){let N=D-X.c[0],K=$-X.c[1],M=Y-X.c[2],J=N/X.r[0],Z=K/X.r[1],Q=M/X.r[2],H=Math.sqrt(J*J+Z*Z+Q*Q),G=J/X.r[0],W=Z/X.r[1],E=Q/X.r[2],F=Math.sqrt(G*G+W*W+E*E);return F<0.000000001?-Math.min(X.r[0],X.r[1],X.r[2]):H*(H-1)/F}var k2=(D,$,Y)=>{let X=Math.max(Y-Math.abs(D-$),0)/Y;return Math.min(D,$)-X*X*Y*0.25};function rU(){let D=G7.clavX+G7.shoulderX,$=G7.hipsY+G7.spineUp+G7.chestUp+G7.clavUp+G7.shoulderUp,Y=G7.hipX,X=G7.hipsY-G7.hipDown,N=Math.sin(Y2),K=Math.cos(Y2),M=Math.cos(T2),J=Math.sin(T2),Z=(k,P=0)=>[D+N*k,$-K*k,P],Q=[{a:Z(0.09),b:Z(0.275),r1:0.049,r2:0.04},{a:Z(0.13,0.012),b:Z(0.225,0.01),r1:0.037,r2:0.035},{a:Z(0.14,-0.012),b:Z(0.24,-0.008),r1:0.036,r2:0.034},{a:Z(0.285),b:Z(0.535),r1:0.0405,r2:0.0255},{a:Z(0.31,0.007),b:Z(0.4,0.005),r1:0.04,r2:0.034},{a:Z(0.545,0.015),b:Z(0.628,0.022),r1:0.0165,r2:0.0152},{a:Z(0.545,-0.013),b:Z(0.626,-0.022),r1:0.016,r2:0.0138},{a:Z(0.56,0.026),b:Z(0.588,0.037),r1:0.015,r2:0.013}],H=[{a:[0,1.42,-0.006],b:[0,1.63,-0.014],r1:0.063,r2:0.056}],G={c:[0,1.4,0],r:[0.13,0.09,0.085]},W=[{a:[Y,0.87,0],b:[Y,0.505,0.004],r1:0.078,r2:0.055},{a:[Y+0.004,0.8,0.014],b:[Y,0.6,0.012],r1:0.062,r2:0.05},{a:[Y,0.495,0.013],b:[Y,0.468,0.011],r1:0.049,r2:0.047},{a:[Y,0.47,0.002],b:[Y,0.092,0],r1:0.05,r2:0.0315},{a:[Y+0.002,0.405,-0.021],b:[Y,0.27,-0.014],r1:0.05,r2:0.039},{a:[Y,0.042,-0.034],b:[Y,0.036,0.02],r1:0.036,r2:0.034},{a:[Y-0.012,0.034,0],b:[Y-0.018,0.02,0.15],r1:0.032,r2:0.02},{a:[Y+0.014,0.03,0],b:[Y+0.024,0.018,0.134],r1:0.03,r2:0.018},{a:[Y-0.022,0.016,0.172],b:[Y+0.028,0.014,0.15],r1:0.015,r2:0.012}],E=[{c:[0,1.31,0.004],r:[0.178,0.165,0.104]},{c:[0,1.1,-0.004],r:[0.142,0.17,0.084]},{c:[0,0.985,-0.008],r:[0.172,0.19,0.108]}],F=[{a:[-0.14,1.42,-0.004],b:[0.14,1.42,-0.004],r1:0.07,r2:0.07},{a:[0.13,1.44,-0.01],b:[0.0001,1.5,-0.012],r1:0.045,r2:0.056},{a:Z(-0.02),b:Z(0.21),r1:0.056,r2:0.056,cut:0.205}],R={c:[0,0.925,-0.01],r:[0.154,0.105,0.1]},C={a:[Y,0.9,0],b:[Y,0.54,0],r1:0.086,r2:0.078},U=0.91,B=0.566,V={d:0,g:0};return{field:(k,P,L)=>{let A=Math.abs(k),T=A-Y,z=P-X,_=Y+T*M+z*J,j=X-T*J+z*M,f=h$(A,P,L,G);for(let g of H)f=k2(f,z2(A,P,L,g),0.03);let S=1e9;for(let g of Q)S=S>1e8?z2(A,P,L,g):k2(S,z2(A,P,L,g),0.022);f=k2(f,S,0.03);let h=1e9;for(let g of W)h=h>1e8?z2(_,j,L,g):k2(h,z2(_,j,L,g),0.028);h=Math.max(h,0.003-j),f=Math.min(f,h);let v=1e9;for(let g of E)v=v>1e8?h$(A,P,L,g):k2(v,h$(A,P,L,g),0.045);for(let g of F)v=k2(v,z2(A,P,L,g),0.05);v=Math.max(v,0.91-P);let u=k,$6=P-1.512,d=L-0.012;v=Math.max(v,0.084-Math.sqrt(u*u+$6*$6+d*d));let r=k2(h$(A,P,L,R),Math.max(z2(_,j,L,C),0.566-j),0.045);r=Math.max(r,Math.min(0.012-A,0.83-P));let q=f,x=0;if(v<q)q=v,x=1;if(r<q)q=r,x=2;return V.d=q,V.g=x,q},out:V}}function tU(D,$,Y,X){let[N,K,M]=Y,J=N+1,Z=K+1,Q=new Float32Array(J*Z*(M+1));for(let U=0;U<=M;U++)for(let B=0;B<=K;B++)for(let V=0;V<=N;V++)Q[V+J*(B+Z*U)]=D($[0]+V*X,$[1]+B*X,$[2]+U*X);let H=new Int32Array(N*K*M).fill(-1),G=[],W=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],F=new Float64Array(8);for(let U=0;U<M;U++)for(let B=0;B<K;B++)for(let V=0;V<N;V++){let O=0;for(let T=0;T<8;T++)if(F[T]=Q[V+W[T][0]+J*(B+W[T][1]+Z*(U+W[T][2]))],F[T]<0)O++;if(O===0||O===8)continue;let k=0,P=0,L=0,A=0;for(let[T,z]of E){let _=F[T],j=F[z];if(_<0===j<0)continue;let f=_/(_-j);k+=W[T][0]+(W[z][0]-W[T][0])*f,P+=W[T][1]+(W[z][1]-W[T][1])*f,L+=W[T][2]+(W[z][2]-W[T][2])*f,A++}H[V+N*(B+K*U)]=G.length/3,G.push($[0]+(V+k/A)*X,$[1]+(B+P/A)*X,$[2]+(U+L/A)*X)}let R=[],C=(U,B,V)=>H[U+N*(B+K*V)];for(let U=1;U<M;U++)for(let B=1;B<K;B++)for(let V=1;V<N;V++){let O=Q[V+J*(B+Z*U)];if(O<0!==Q[V+1+J*(B+Z*U)]<0)R.push(C(V,B-1,U-1),C(V,B,U-1),C(V,B,U),C(V,B-1,U));if(O<0!==Q[V+J*(B+1+Z*U)]<0)R.push(C(V-1,B,U-1),C(V,B,U-1),C(V,B,U),C(V-1,B,U));if(O<0!==Q[V+J*(B+Z*(U+1))]<0)R.push(C(V-1,B-1,U),C(V,B-1,U),C(V,B,U),C(V-1,B,U))}return{pos:G,quads:R}}var eU=0.0215;function DE(D,$,Y,X){let{field:N,out:K}=rU(),M=eU,J=[-0.68,-0.03,-0.2],Z=[Math.ceil(1.36/M),Math.ceil(1.7/M),Math.ceil(0.46/M)],{pos:Q,quads:H}=tU(N,J,Z,M),G=Q.length/3,W=Array(G*3),E=(f,S,h,v,u)=>{u[0]=N(f+v,S,h)-N(f-v,S,h),u[1]=N(f,S+v,h)-N(f,S-v,h),u[2]=N(f,S,h+v)-N(f,S,h-v);let $6=Math.hypot(u[0],u[1],u[2])||1;u[0]/=$6,u[1]/=$6,u[2]/=$6},F=[0,0,0],R=Array.from({length:G},()=>[]);for(let f=0;f<H.length;f+=4)for(let S=0;S<4;S++){let h=H[f+S],v=H[f+(S+1)%4];R[h].push(v),R[v].push(h)}for(let f=0;f<3;f++){let S=Q.slice();for(let h=0;h<G;h++){let v=R[h];if(!v.length)continue;let u=0,$6=0,d=0;for(let r of v)u+=Q[r*3],$6+=Q[r*3+1],d+=Q[r*3+2];S[h*3]=Q[h*3]*0.5+u/v.length*0.5,S[h*3+1]=Q[h*3+1]*0.5+$6/v.length*0.5,S[h*3+2]=Q[h*3+2]*0.5+d/v.length*0.5}for(let h=0;h<G;h++){let v=S[h*3],u=S[h*3+1],$6=S[h*3+2];for(let d=0;d<2;d++){let r=N(v,u,$6);E(v,u,$6,0.002,F);let q=Math.max(-M*0.5,Math.min(M*0.5,r));v-=F[0]*q,u-=F[1]*q,$6-=F[2]*q}Q[h*3]=v,Q[h*3+1]=u,Q[h*3+2]=$6}}let C=FM(),U=a7,B=[],V=(f,S,h,v,u=0,$6=1)=>B.push({bone:f,a:S,b:h,r:v,k:$6,side:u}),O=(f,S,h)=>new a(f,S,h);V(U.hips,O(-0.09,0.945,0),O(0.09,0.945,0),0.12),V(U.hips,O(0,0.95,0),O(0,1.04,0),0.13),V(U.spine,O(0,1.08,0),O(0,1.2,0),0.125),V(U.chest,O(0,1.23,0),O(0,1.42,0),0.13),V(U.chest,O(-0.08,1.41,0),O(0.08,1.41,0),0.12),V(U.neck,C[U.neck],C[U.head],0.05),V(U.head,O(0,1.6,0),O(0,1.72,0),0.09);for(let f of[1,-1]){let S=f>0?0:4,h=f>0?0:3,v=f>0?0:1,u=G7.armRestDir(f);V(U.clavL+S,C[U.clavL+S],C[U.armL+S],0.06,f),V(U.armL+S,C[U.armL+S].clone().addScaledVector(u,0.03),C[U.foreL+S],0.047,f),V(U.foreL+S,C[U.foreL+S],C[U.handL+S],0.038,f),V(U.handL+S,C[U.handL+S],C[U.handL+S].clone().addScaledVector(u,0.1),0.03,f),V(U.elbowL+v,C[U.foreL+S],C[U.foreL+S],0.04,f,1.8);let $6=C[U.thighL+h],d=C[U.shinL+h],r=C[U.footL+h];V(U.thighL+h,$6.clone().lerp(d,0.16),d,0.074,f),V(U.shinL+h,d,r,0.05,f),V(U.footL+h,r,x$(O(f*G7.hipX,0.025,0.14),f),0.04,f),V(U.kneeL+v,d,d,0.052,f,1.8)}let k=0.04,P=new a,L=new a,A=new a,T=new Float64Array(HM),z=D.pos.length/3;for(let f=0;f<G;f++){let S=Q[f*3],h=Q[f*3+1],v=Q[f*3+2];N(S,h,v);let u=K.g;E(S,h,v,0.004,F),W[f*3]=F[0],W[f*3+1]=F[1],W[f*3+2]=F[2],P.set(S,h,v),T.fill(0);for(let q of B){L.copy(q.b).sub(q.a),A.copy(P).sub(q.a);let x=L.lengthSq(),g=x>0?Math.min(1,Math.max(0,A.dot(L)/x)):0,y=A.addScaledVector(L,-g).length(),o=Math.max(0,y*q.k-q.r)/k,A6=Math.exp(-o*o);if(q.side!==0)A6*=W4(-0.012,0.012,q.side*S);if(A6>T[q.bone])T[q.bone]=A6}let $6=[];for(let q=0;q<4;q++){let x=-1,g=0.000001;for(let y=0;y<HM;y++)if(T[y]>g)g=T[y],x=y;if(x<0)break;$6.push(x,g),T[x]=0}if(!$6.length)$6.push(U.hips,1);let d=0;for(let q=1;q<$6.length;q+=2)d+=$6[q];D.pos.push(S,h,v);let r=u===0?$:u===1?Y:X;D.col.push(r.r,r.g,r.b),D.mat.push(aU+0.02*u),D.si.push($6[0]??0,$6[2]??0,$6[4]??0,$6[6]??0),D.sw.push(($6[1]??0)/d,($6[3]??0)/d,($6[5]??0)/d,($6[7]??0)/d)}let _=(f,S,h)=>{let v=Q[S*3]-Q[f*3],u=Q[S*3+1]-Q[f*3+1],$6=Q[S*3+2]-Q[f*3+2],d=Q[h*3]-Q[f*3],r=Q[h*3+1]-Q[f*3+1],q=Q[h*3+2]-Q[f*3+2],x=u*q-$6*r,g=$6*d-v*q,y=v*r-u*d;if(x*(W[f*3]+W[S*3]+W[h*3])+g*(W[f*3+1]+W[S*3+1]+W[h*3+1])+y*(W[f*3+2]+W[S*3+2]+W[h*3+2])>=0)D.idx.push(z+f,z+S,z+h);else D.idx.push(z+f,z+h,z+S)},j=(f,S)=>(Q[f*3]-Q[S*3])**2+(Q[f*3+1]-Q[S*3+1])**2+(Q[f*3+2]-Q[S*3+2])**2;for(let f=0;f<H.length;f+=4){let S=H[f],h=H[f+1],v=H[f+2],u=H[f+3];if(S<0||h<0||v<0||u<0)continue;if(j(S,v)<=j(h,u))_(S,h,v),_(S,v,u);else _(S,h,u),_(h,v,u)}return{normals:W}}function $E(){let D=new OM,$=new a(1,0,0),Y=new a(0,1,0),X=new a(0,0,1),N=a7,K=new j7(0.25,0.168,0.124),M=new j7(0.37,0.38,0.4),J=A2(2568255),Z=A2(3116963),Q=A2(15328472),H=A2(14182474),G=A2(1184790),W=(B,V)=>B.clone().multiplyScalar(V),E=[];for(let B=0;B<360;)E.push(B*Math.PI/180),B+=B>=52.5&&B<127.5?7.5:B>=30&&B<150?11.25:22.5;{let V=[1.553,1.563,1.575,1.589,1.603,1.616,1.627,1.637,1.649,1.662,1.674,1.686,1.697,1.712,1.728,1.745,1.76,1.772].map((O)=>{let[k,P,L,A]=UM(O),T=O<1.622?0:O<1.638?(O-1.622)/0.016:Math.max(0,1-(O-1.638)/0.062)*0.9+0.1*E5(O-1.638,0.02),z=E5(O-1.674,0.011),_=E5(O-1.697,0.009),j=E5(O-1.604,0.008),f=E5(O-1.57,0.012),S=O<1.58?0.85:1;return{c:new a(0,v8(O),A*t3),ru:k*t3,rv:P*t3,rvb:L*t3,n:2.2,col:W(K,S),mat:I2.skin,w:O<1.57?[N.head,0.85,N.neck,0.15]:[N.head,1],f:(h,v,u)=>{if(u<=0)return[0,0];let $6=v/t3,d=Math.abs($6);return[0,(0.023*T*E5($6,0.0125)+-0.0095*z*E5(d-0.031,0.016)+0.0058*_*W4(0.062,0.045,d)+0.0045*j*E5($6,0.022)+0.004*f*E5($6,0.025)+0.0048*E5(O-1.648,0.018)*E5(d-0.047,0.02)-0.002*E5(O-1.612,0.014)*E5(d-0.04,0.015))*t3]}}});D.loft($,X,V,E,0.004,0.007);for(let O of[1,-1]){let k=(P,L,A)=>({c:new a(O*P*t3,v8(1.655),(-0.012-(P-0.07)*0.5)*t3),ru:L*t3,rv:A*t3,col:W(K,0.92),mat:I2.skin,w:[N.head,1]});D.loft(Y,X,[k(0.068,0.014,0.012),k(0.082,0.021,0.014),k(0.088,0.017,0.009)],L4(8),null,0.002)}}{let B=A2(2365200),V=A2(4862496),k=[1.592,1.61,1.63,1.65,1.67,1.69,1.708,1.724,1.74,1.756,1.77,1.782,1.792].map((P)=>{let[L,A,T,z]=UM(Math.min(P,1.774)),_=P>1.774?Math.max(0.35,1-(P-1.774)*28):1,j=(f)=>{let S=Math.abs(f-Math.PI/2);if(S>Math.PI)S=Math.PI*2-S;let h=G4(1.724,1.6,W4(0.55,2.3,S))+0.004*Math.sin(f*5)-0.008*E5(S-0.75,0.25),v=W4(h-0.006,h+0.012,P),u=Math.sin(f*5+P*60)*Math.sin(P*90+f*2),$6=W4(1.69,1.76,P),d=0.02*E5(S,0.8)*W4(1.71,1.75,P);return{m:v,lump:u,off:G4(-0.01,0.015+0.02*$6+0.0065*u+d,v)}};return{c:new a(0,v8(P),z*t3),ru:L*_*t3,rv:A*_*t3,rvb:T*_*t3,n:2.2,col:B,mat:I2.hair,w:[N.head,1],f:(f,S,h)=>{let v=Math.hypot(S,h)||1,u=j(f).off*t3*1.25;return[S/v*u,h/v*u]},colf:(f)=>B.clone().lerp(V,Math.max(0,j(f).lump)*0.8+0.1)}});D.loft($,X,k,L4(30).map((P)=>P+0.05236),null,0.006)}{let B=[[0.096,0.03],[0.1,0.0415],[0.135,0.043],[0.139,0.032]];for(let V of[1,-1]){let O=x$(new a(V*G7.hipX+1,G7.hipsY-G7.hipDown,0),V).sub(new a(V*G7.hipX,G7.hipsY-G7.hipDown,0));D.loft(O,X,B.map((k)=>({c:x$(new a(V*G7.hipX,k[0],0),V),ru:k[1],rv:k[1]+0.003,col:G,mat:V>0?3.5:I2.gear,w:[V>0?N.shinL:N.shinR,1]})),L4(12),null,null)}}for(let B of[1,-1]){let V=B>0?0:4,O=N.foreL+V,k=N.handL+V,P=G7.armRestDir(B),L=new a(B*Math.cos(Y2),Math.sin(Y2),0),A=new a(B*(G7.clavX+G7.shoulderX),G7.hipsY+G7.spineUp+G7.chestUp+G7.clavUp+G7.shoulderUp,0),T=(h)=>A.clone().addScaledVector(P,h);[[0.031,0.07,0.0095],[0.0105,0.078,0.0098],[-0.0105,0.072,0.0093],[-0.03,0.056,0.0082]].forEach(([h,v,u],$6)=>{let d=0.32+$6*0.09,r=T(0.626).addScaledVector(X,h).addScaledVector(L,-0.002),q=d*1.6,x=L.clone().multiplyScalar(Math.cos(q)).addScaledVector(P,Math.sin(q)),g=[],y=d*0.4;for(let o=0;o<4;o++){let A6=o===0?1.18:o===1?1.06:1-0.1*(o-1);g.push({c:r.clone().addScaledVector(L,o===0?0.003:0),ru:u*A6,rv:u*A6*1.05,col:K,mat:I2.skin,w:[k,1]});let E6=v*(o===0?0.42:o===1?0.33:0.25);r.addScaledVector(P,Math.cos(y)*E6).addScaledVector(L,-Math.sin(y)*E6),y+=d}D.loft(x,X,g,L4(6),null,u*0.7)});let _=P.clone().multiplyScalar(0.8).addScaledVector(X,0.55).addScaledVector(L,-0.35).normalize(),j=new a().crossVectors(_,X).normalize(),f=new a().crossVectors(j,_).normalize(),S=T(0.568).addScaledVector(X,0.03).addScaledVector(L,-0.006);if(D.loft(j,f,[0,0.032,0.058,0.076].map((h,v)=>({c:S.clone().addScaledVector(_,h).addScaledVector(L,-0.004*v),ru:0.0135-v*0.0013,rv:0.014-v*0.0013,col:K,mat:I2.skin,w:[k,1]})),L4(6),null,0.007),B>0){let h=[[0.486,0.024],[0.49,0.0335],[0.512,0.0325],[0.516,0.023]];D.loft(L,X,h.map((v)=>({c:T(v[0]),ru:v[1],rv:v[1]+0.004,col:G,mat:I2.gear,w:[O,1]})),L4(10),null,null)}}let F=D.pos.length/3,R=DE(D,K,M,J),C=D.build(),U=C.getAttribute("normal");for(let B=0;B<R.normals.length/3;B++)U.setXYZ(F+B,R.normals[B*3],R.normals[B*3+1],R.normals[B*3+2]);return C}var g$=(D)=>{let $=new j7().setHex(D);return`${$.r.toFixed(4)}, ${$.g.toFixed(4)}, ${$.b.toFixed(4)}`},YE=G7.clavX+G7.shoulderX,XE=G7.hipsY+G7.spineUp+G7.chestUp+G7.clavUp+G7.shoulderUp,EM=G7.hipsY-G7.hipDown,NE="0.2500, 0.1680, 0.1240",KE="0.3700, 0.3800, 0.4000",ME=g$(2568255),JE=g$(15328472),QE=g$(3116963),ZE=g$(14182474);function RM(){let D=$E(),$=CM(),X=FM().map((J,Z)=>{let Q=new x4;return Q.name=Object.keys(a7)[Z]??`b${Z}`,Q.position.copy(J),Q});BM.forEach((J,Z)=>J.forEach((Q)=>X[Q].quaternion.setFromAxisAngle(new a(0,0,1),(Z===0?1:-1)*T2)));let N={uRimColor:{value:new j7(1,0.7,0.45)},uSunView:{value:new a(0,0.2,-1)},uGoofy:{value:0},uTime:{value:0},uFlutter:{value:0}},K=new b5({vertexColors:!0,roughness:0.7,metalness:0});K.onBeforeCompile=(J)=>{J.uniforms.uRimColor=N.uRimColor,J.uniforms.uSunView=N.uSunView,J.uniforms.uGoofy=N.uGoofy,J.uniforms.uTime=N.uTime,J.uniforms.uFlutter=N.uFlutter,J.vertexShader=J.vertexShader.replace("#include <common>",`#include <common>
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
          vec2 apv = vec2(axr - ${YE.toFixed(4)}, vRest.y - ${XE.toFixed(4)});
          float at = apv.x * ${Math.sin(Y2).toFixed(5)} - apv.y * ${Math.cos(Y2).toFixed(5)};
          float perp = sqrt(max(dot(apv, apv) - at * at, 0.0) + vRest.z * vRest.z);
          vec2 lq = vec2(axr - ${G7.hipX.toFixed(4)}, vRest.y - ${EM.toFixed(4)});
          float ly = ${EM.toFixed(4)} - lq.x * ${Math.sin(T2).toFixed(5)} + lq.y * ${Math.cos(T2).toFixed(5)};
          if (at > 0.12 && perp < 0.075) gMat = at < 0.195 ? 1.0 : 0.0;
          else if (vRest.y > 0.898) gMat = vRest.y < 1.56 && length(vRest - vec3(0.0, 1.512, 0.012)) > 0.079 && !(vRest.y > 1.455 && length(vec2(vRest.x, vRest.z + 0.01)) < 0.0705) ? 1.0 : 0.0;
          else gMat = ly > 0.557 ? 1.1 : 0.0;
          diffuseColor.rgb = gMat < 0.5 ? vec3(${NE}) : gMat < 1.05 ? vec3(${KE}) : vec3(${ME});
          if (gMat > 1.05) {
            // board-short stripes along the (bind-pose splayed) leg
            float e = 0.0012;
            float white = smoothstep(0.685 + e, 0.685 - e, ly) * smoothstep(0.596 - e, 0.596 + e, ly);
            float teal = smoothstep(0.672 + e, 0.672 - e, ly) * smoothstep(0.622 - e, 0.622 + e, ly);
            float coral = smoothstep(0.612 + e, 0.612 - e, ly) * smoothstep(0.596 - e, 0.596 + e, ly);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${JE}), white);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${QE}), teal);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${ZE}), coral);
          }
        }
        float skinMask = 1.0 - smoothstep(0.2, 0.8, gMat);
        if (vMat < 0.2 && vRest.y > 1.54 && vRest.z > 0.03) {
          // face paint in rest space: eyes, brows, mouth
          vec2 fp = vec2(abs(vRest.x) / ${t3.toFixed(3)}, 1.553 + (vRest.y - ${qM.toFixed(3)}) / ${t3.toFixed(3)});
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
        #include <opaque_fragment>`)};let M=new oD(D,K);M.name="rider-body";for(let J of X)M.add(J);return M.updateMatrixWorld(!0),M.bind(new g4(X)),M.castShadow=!0,M.receiveShadow=!0,M.frustumCulled=!1,{mesh:M,bones:X,rest:$,material:K,uniforms:N,triangles:(D.getIndex()?.count??0)/3,dispose(){D.dispose(),K.dispose(),M.skeleton.dispose()}}}var W5={length:1.32,halfWidth:0.262,thickness:0.02,y0:-0.026,deckY:-0.016,plug:[0,-0.015,-0.6]},u$=(D,$,Y)=>{let X=Math.min(1,Math.max(0,(Y-D)/($-D)));return X*X*(3-2*X)};function b8(D){let $=Math.min(1,Math.max(0,D)),Y=Math.sin(Math.PI*Math.pow($,0.9));return W5.halfWidth*Math.pow(Math.max(Y,0),0.56)*(1-0.2*u$(0.5,1,$))*(1-0.1*u$(0.4,0,$))}function LE(D){let $=u$(0.5,1,D),Y=u$(0.22,0,D);return 0.06*$*$+0.01*Y*Y}function WE(){let $=[-1,-0.8,-0.55,-0.28,0,0.28,0.55,0.8,1],Y=[30,60,90].map((Z)=>Z*Math.PI/180),X=[],N=[],K=[],M=$.length+Y.length*2;for(let Z of[1,-1]){let Q=X.length/3;for(let H=0;H<=36;H++){let G=0.5-0.5*Math.cos(Math.PI*H/36),W=(G-0.5)*W5.length,E=b8(G),F=Math.min(W5.thickness/2,E),R=W5.y0+LE(G),C=[];for(let U=Y.length-1;U>=0;U--)C.push([-(E-F+F*Math.sin(Y[U])),F*Math.cos(Y[U])]);for(let U of $)C.push([U*(E-F),F]);for(let U of Y)C.push([E-F+F*Math.sin(U),F*Math.cos(U)]);for(let[U,B]of C){X.push(U,R+Z*B,W);let V=0.5+U/0.28*0.5;N.push(Z>0?0.01+0.48*V:0.51+0.48*(1-V),G)}}for(let H=0;H<36;H++)for(let G=0;G<M-1;G++){let W=Q+H*M+G,E=W+1,F=W+M,R=F+1;if(Z>0)K.push(W,F,E,E,F,R);else K.push(W,E,F,E,R,F)}}let J=new G3;return J.setAttribute("position",new Y3(X,3)),J.setAttribute("uv",new Y3(N,2)),J.setIndex(K),J.computeVertexNormals(),y8(J),J}function GE(){let X=document.createElement("canvas"),N=document.createElement("canvas");X.width=N.width=1024,X.height=N.height=1024;let K=X.getContext("2d"),M=N.getContext("2d"),J=(F,R)=>F*512+(0.01+0.48*(0.5+(F?-R:R)/0.28*0.5))*1024,Z=(F)=>(1-F)*1024,Q=(F,R,C,U=0,B=1)=>{F.beginPath();let V=96;for(let O=0;O<=V;O++){let k=U+(B-U)*O/V,P=Math.max(0,b8(k)-C);if(O===0)F.moveTo(J(R,P),Z(k));else F.lineTo(J(R,P),Z(k))}for(let O=V;O>=0;O--){let k=U+(B-U)*O/V;F.lineTo(J(R,-Math.max(0,b8(k)-C)),Z(k))}F.closePath()},H=(F,R,C,U,B,V)=>{F.fillStyle=V,F.beginPath(),F.moveTo(J(R,-0.3),Z(C-U*0.3)),F.lineTo(J(R,0.3),Z(C+U*0.3)),F.lineTo(J(R,0.3),Z(C+U*0.3+B)),F.lineTo(J(R,-0.3),Z(C-U*0.3+B)),F.closePath(),F.fill()};M.fillStyle="rgb(0,46,0)",M.fillRect(0,0,1024,1024),K.fillStyle="#1f7f95",K.fillRect(0,0,512,1024),K.save(),Q(K,0,0.014),K.clip();let G=K.createLinearGradient(0,Z(1),0,Z(0));G.addColorStop(0,"#f4efe2"),G.addColorStop(1,"#e7e1d2"),K.fillStyle=G,K.fillRect(0,0,512,1024),H(K,0,0.8,0.35,0.05,"#1f7f95"),H(K,0,0.862,0.35,0.018,"#e0603f"),H(K,0,0.893,0.35,0.2,"#232c3b"),K.fillStyle="#e0603f",K.beginPath(),K.arc(J(0,0),Z(0.72),15,0,Math.PI*2),K.fill(),K.strokeStyle="#232c3b",K.lineWidth=3;for(let F=0;F<3;F++)K.beginPath(),K.arc(J(0,0),Z(0.72)+8,24+F*9,Math.PI*1.15,Math.PI*1.85),K.stroke();K.restore(),K.strokeStyle="#e0603f",K.lineWidth=3,Q(K,0,0.03),K.stroke();let W=(F,R)=>{F.fillStyle=R;for(let B of[-1,1]){F.save(),Q(F,0,0.045,0.045,0.43),F.clip();let V=J(0,B*0.006),O=J(0,B*0.3);F.fillRect(Math.min(V,O),Z(0.43),Math.abs(O-V),Z(0.045)-Z(0.43)),F.restore()}let C=Z(0.66),U=Z(0.56);F.beginPath(),F.roundRect(J(0,-0.12),C,J(0,0.12)-J(0,-0.12),U-C,14),F.fill()};W(K,"#23262b"),W(M,"rgb(0,225,0)"),K.save(),K.beginPath(),Q(K,0,0.045,0.045,0.43),K.clip(),K.strokeStyle="rgba(255,255,255,0.08)",K.lineWidth=2;for(let F=-40;F<80;F++)K.beginPath(),K.moveTo(F*18,Z(0.03)),K.lineTo(F*18+500,Z(0.03)-500),K.moveTo(F*18,Z(0.03)),K.lineTo(F*18-500,Z(0.03)-500),K.stroke();K.restore(),K.fillStyle="#1f7f95",K.fillRect(J(0,-0.2),Z(0.105),J(0,0.2)-J(0,-0.2),7),K.strokeStyle="rgba(255,255,255,0.1)",K.lineWidth=2;for(let F=1;F<6;F++)K.beginPath(),K.moveTo(J(0,-0.12),Z(0.66)+F*13),K.lineTo(J(0,0.12),Z(0.66)+F*13),K.stroke();K.fillStyle="#232c3b",K.fillRect(512,0,512,1024),K.save(),Q(K,1,0.012),K.clip();let E=K.createLinearGradient(0,Z(1),0,Z(0));return E.addColorStop(0,"#f0a23c"),E.addColorStop(0.55,"#e0603f"),E.addColorStop(1,"#b9383f"),K.fillStyle=E,K.fillRect(512,0,512,1024),H(K,1,0.14,0.55,0.11,"#232c3b"),H(K,1,0.275,0.55,0.025,"#f4efe2"),H(K,1,0.33,0.55,0.14,"#1f7f95"),H(K,1,0.5,0.55,0.02,"#f4efe2"),H(K,1,0.74,0.55,0.035,"#f4efe2"),H(K,1,0.8,0.55,0.3,"#232c3b"),K.fillStyle="#f4efe2",K.beginPath(),K.arc(J(1,0),Z(0.62),46,0,Math.PI*2),K.fill(),K.fillStyle="#e0603f",K.beginPath(),K.arc(J(1,0),Z(0.62),30,Math.PI,0),K.fill(),K.restore(),{color:X,rough:N}}function PM(D,$){let Y=WE(),{color:X,rough:N}=GE(),K=new u4(X);K.colorSpace=t2,K.anisotropy=$,K.minFilter=Z5;let M=new u4(N);M.anisotropy=$;let J=new b5({map:K,roughnessMap:M,roughness:1,metalness:0});J.onBeforeCompile=(Q)=>{Object.assign(Q.uniforms,D.uniforms),Q.vertexShader=Q.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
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
        #include <opaque_fragment>`)};let Z=new Z3(Y,J);return Z.name="rider-board",Z.castShadow=!0,Z.receiveShadow=!0,{mesh:Z,triangles:(Y.getIndex()?.count??0)/3,dispose(){Y.dispose(),J.dispose(),K.dispose(),M.dispose()}}}var B5={chest:new a,hips:new a,valid:!1},o3=0,j0=1,ZD=Math.PI*2,h8=(G7.thigh+G7.shin)*0.995,HE=(G7.upperArm+G7.foreArm)*0.995,$R=new a(1,0,0),H4=new a(0,1,0),TM=new a(0,0,1),UE=new c5,EE=new h7,I3=new C3,z7=new a,K5=new a,X2=new a,C5=new a,U4=new a,_M=new a;function x3(D,$,Y,X){return D.setFromEuler(UE.set(Y,$,X,"YXZ"))}function E4(D,$,Y){if(C5.copy($).normalize(),U4.copy(Y).addScaledVector(C5,-Y.dot(C5)),U4.lengthSq()<0.00000001)U4.set(C5.y,C5.z,C5.x).addScaledVector(C5,-(C5.x*C5.y+C5.y*C5.z+C5.z*C5.x));return U4.normalize(),_M.crossVectors(C5,U4),D.setFromRotationMatrix(EE.makeBasis(C5,U4,_M))}var VM=E4(new C3,new a(0,-1,0),TM).invert(),AM=[1,-1].map((D)=>E4(new C3,G7.armRestDir(D),new a(0,0,-1)).invert());function IM(D,$,Y,X,N,K,M){z7.copy($).sub(D);let J=z7.length();if(J<0.0001)z7.set(0,-1,0),J=0.0001;if(z7.multiplyScalar(1/J),J>K)J=K,$.copy(D).addScaledVector(z7,J);let Z=V6((Y*Y+J*J-X*X)/(2*Y*J),-1,1),Q=Math.sqrt(1-Z*Z);if(K5.copy(N).addScaledVector(z7,-N.dot(z7)),K5.lengthSq()<0.00000001)K5.set(z7.y,z7.z,z7.x).addScaledVector(z7,-(z7.x*z7.y+z7.y*z7.z+z7.z*z7.x));K5.normalize(),M.copy(D).addScaledVector(z7,Y*Z).addScaledVector(K5,Y*Q)}class w0{hip=new a;hipQ=new C3;spPitch=0;spRoll=0;spTwist=0;headYaw=0;headPitch=0;footP=[new a,new a];footQ=[new C3,new C3];knee=[new a,new a];handP=[new a,new a];elbow=[new a,new a];handAbs=[new a,new a];handAbsW=[0,0];planted=0;clear(){this.hip.set(0,0,0),this.hipQ.set(0,0,0,0),this.spPitch=this.spRoll=this.spTwist=this.headYaw=this.headPitch=this.planted=0;for(let D=0;D<2;D++)this.footP[D].set(0,0,0),this.footQ[D].set(0,0,0,0),this.knee[D].set(0,0,0),this.handP[D].set(0,0,0),this.elbow[D].set(0,0,0),this.handAbs[D].set(0,0,0),this.handAbsW[D]=0;return this}add(D,$){let Y=(X,N)=>{let K=X.x*N.x+X.y*N.y+X.z*N.z+X.w*N.w<0?-$:$;X.x+=N.x*K,X.y+=N.y*K,X.z+=N.z*K,X.w+=N.w*K};this.hip.addScaledVector(D.hip,$),Y(this.hipQ,D.hipQ),this.spPitch+=D.spPitch*$,this.spRoll+=D.spRoll*$,this.spTwist+=D.spTwist*$,this.headYaw+=D.headYaw*$,this.headPitch+=D.headPitch*$,this.planted+=D.planted*$;for(let X=0;X<2;X++)this.footP[X].addScaledVector(D.footP[X],$),Y(this.footQ[X],D.footQ[X]),this.knee[X].addScaledVector(D.knee[X],$),this.handP[X].addScaledVector(D.handP[X],$),this.elbow[X].addScaledVector(D.elbow[X],$),this.handAbs[X].addScaledVector(D.handAbs[X],$*D.handAbsW[X]),this.handAbsW[X]+=D.handAbsW[X]*$;return this}finish(){this.hipQ.normalize();for(let D=0;D<2;D++)if(this.footQ[D].normalize(),this.handAbsW[D]>0.0001)this.handAbs[D].multiplyScalar(1/this.handAbsW[D]);return this}shift(D){this.hip.add(D);for(let $=0;$<2;$++)this.footP[$].add(D),this.handAbs[$].add(D);return this}}var G5={run:0,ride:1,air:2,wipe:3,glide:4,end:5},CE={idle:G5.run,run:G5.run,throw:G5.run,jumpOn:G5.ride,ride:G5.ride,carve:G5.ride,pump:G5.ride,land:G5.ride,stumble:G5.ride,air:G5.air,wipeout:G5.wipe,glide:G5.glide},zM=[10,16,16,14,4,9],BE=1.28,S2=[-0.3,0.13,0.1,-0.25,0.05,-1.95];if(typeof location<"u"){let D=new URLSearchParams(location.search).get("carry");if(D)D.split(",").forEach(($,Y)=>S2[Y]=Number($))}var x8=(D,$,Y,X)=>D+($-D)*(1-Math.exp(-Y*X)),FE=(D)=>D-Math.floor(D),kM=(D,$,Y,X,N)=>{let K=1-N;return K*K*K*D+3*K*K*N*$+3*K*N*N*Y+N*N*N*X};function SM(){let D=null,$=null,Y=null,X=new u0;X.name="rider-root";let N=null,K=14,M=5,J=!0,Z=[1,0,0,0,0,0],Q=[new w0,new w0,new w0,new w0,new w0,new w0],H=new w0,G=new w0,W=!1,E=!0,F=new a,R=new a,C=10,U=0.3,B=new a,V=new C3,O=10,k=0,P=0,L=0,A=0,T=1,z=0,_=0,j=0,f=0,S=0,h=typeof location<"u"&&new URLSearchParams(location.search).get("revert")==="1",v=typeof location<"u"&&new URLSearchParams(location.search).get("barrel")==="1",u=0,$6=0,d=0,r,q=0,x=0,g=[new a,new a],y=[new a,new a],o=new a,A6=new a,E6=new a,X6=!1,N6=new a,e=new C3,p=new C3,w6=new h7,_6=new h7,n6=new a,b=new C3,v6=new h7,Q6=new C3,M6=new a,O6=new a,C6=new C3,G6=new a(1,1,1),U6={st:null,time:0,sgn:1,front:o3,speedN:0,crouch:0,trim:0,toe:0,lean:0,depth:0},m=(Z6,N7)=>{return z7.set(Z6,0,N7).applyQuaternion(e),(D?D.water.heightAt(N6.x+z7.x,N6.z+z7.z,U6.time):N6.y)-N6.y},j6=(Z6,N7,m6,T6,p6,r6)=>{Z6.footP[N7].set(m6,W5.deckY+G7.ankleH,T6).applyMatrix4(v6),Z6.footQ[N7].copy(Q6).multiply(x3(I3,p6,0,0)),Z6.knee[N7].set(0,0.15,1).applyQuaternion(Z6.footQ[N7]).addScaledVector(z7.set(0,0,r6).applyQuaternion(Q6),1)},d6=(Z6,N7,m6,T6,p6,r6)=>{let{sgn:y6,front:J7}=U6,E7=1-J7;j6(Z6,J7,y6*0.05,0.22,-y6*0.92,0.04),j6(Z6,E7,y6*0.075,-0.33,-y6*1.42,0.1);let B7=1-0.75*k;X2.set((U6.lean*r6+M6.x*0.18)*B7,1,M6.z*0.14*B7).normalize(),Z6.hip.set(y6*0.02,W5.deckY,-0.07+U6.trim*0.09).applyMatrix4(v6).addScaledVector(X2,N7),Z6.hip.x+=y6*p6,Z6.hipQ.setFromUnitVectors(H4,X2).multiply(x3(I3,m6,T6,0)),Z6.planted=1},$7=(Z6)=>{let{sgn:N7,front:m6}=U6,T6=U6.st.rider.poseTime,p6=Math.max(U6.toe,0),r6=Math.max(-U6.toe,0),y6=P,J7=L,E7=Math.max(j,f),B7=V6(T7(U6.crouch,Math.min(U6.crouch,0.5),k)+0.08*U6.speedN+0.28*y6+0.1*Math.abs(U6.toe)+0.3*E7+0.55*S,0,1.1),R7=-N7*(1.12-0.12*r6)+0.2*q;if(d6(Z6,T7(0.83,0.63,B7)-0.13*S,R7,0.08+0.16*B7,0.04+0.11*B7-0.06*p6+0.05*r6+N7*0.05*J7*Math.sin(T6*13),0.5),Z6.spPitch=0.12+0.38*B7+0.2*p6-0.1*r6+0.08*U6.speedN,Z6.spTwist=N7*(0.5+0.12*p6-0.1*r6)+0.35*q,Z6.spRoll=-N7*U6.trim*0.12+0.4*J7*Math.sin(T6*13+1),Z6.headYaw=V6(-(R7+Z6.spTwist)+0.5*q,-1.25,1.25),Z6.headPitch=-0.35*Z6.spPitch,S>0.01){Z6.spPitch+=0.22*S;let k7=m(0.8,0)>=m(-0.8,0)?1:-1,y7=1-m6,x7=k7*0.62,f7=-0.12;Z6.handAbs[y7].set(x7,m(x7,f7)+0.03,f7),Z6.handAbsW[y7]=0.9*S}Z6.headYaw=V6(Z6.headYaw+N7*1.5*f,-1.3,1.3);for(let k7=0;k7<2;k7++){let y7=k7===o3?1:-1,x7=k7===m6,f7=Z6.handP[k7],m7=V6(Math.max(U6.speedN*0.9,Math.abs(U6.lean),J7,k),0,1);if(x7)f7.set(y7*(0.33+0.07*m7),-0.27+0.1*m7,0.17);else f7.set(y7*(0.34+0.08*m7),-0.31+0.09*m7,0.1);if(x7)f7.lerp(z7.set(y7*0.36,-0.04,0.26),p6);else f7.lerp(z7.set(y7*0.3,-0.5,0.3),p6);f7.lerp(z7.set(y7*0.34,-0.1,0.36),r6),f7.lerp(z7.set(y7*0.42,-0.34,x7?0.16:0.04),k*0.8),f7.lerp(z7.set(y7*0.5,-0.12+0.05*Math.sin(U6.time*9+k7*2)*f,x7?0.2:-0.02),E7*0.85),f7.y-=0.16*(U6.crouch-0.35)+0.16*y6-0.05*U6.speedN,f7.x+=y7*0.04*y6,f7.z-=0.07*U6.speedN;let i7=T6*15+k7*Math.PI;f7.y+=0.26*J7*Math.sin(i7)+0.018*Math.sin(U6.time*2.3+k7*2.1)*(0.4+U6.speedN),f7.z+=0.2*J7*Math.cos(i7)+0.014*Math.sin(U6.time*1.7+k7),Z6.elbow[k7].set(0,-1,-0.55)}},h6=(Z6)=>{let N7=U6.sgn,m6=Math.sin(U6.time*1.3);d6(Z6,0.8-0.012*m6,-N7*0.95,0.04,0.02,0.4),Z6.spPitch=0.1,Z6.spTwist=N7*0.4,Z6.spRoll=0.02*m6,Z6.headYaw=N7*0.45,Z6.headPitch=-0.05;for(let T6=0;T6<2;T6++){let p6=T6===o3?1:-1;Z6.handP[T6].set(p6*(0.2+0.015*m6),-0.46,0.08),Z6.elbow[T6].set(p6*0.3,-0.4,-1)}},X7=(Z6)=>{let{sgn:N7,front:m6}=U6,T6=U6.st.board.airTime,p6=l6(0.04,0.3,T6),r6=Math.abs(_),y6=-N7*1.05;d6(Z6,T7(0.78,0.43,p6),y6,0.1+0.15*p6,0.03+0.05*p6,0.15);for(let J7=0;J7<2;J7++)Z6.knee[J7].addScaledVector(z7.set(0,0,J7===m6?0.5:-0.5).applyQuaternion(Q6),p6);Z6.spPitch=0.25+0.45*p6,Z6.spTwist=N7*0.45,Z6.headYaw=V6(-(y6+Z6.spTwist),-1.2,1.2),Z6.headPitch=0.1*p6;for(let J7=0;J7<2;J7++){let E7=J7===o3?1:-1;if(J7===m6)Z6.handP[J7].set(E7*0.22,-0.45,0.3),Z6.handAbs[J7].set(-N7*(W5.halfWidth-0.01),W5.deckY+0.05,0).applyMatrix4(v6),Z6.handAbsW[J7]=p6*z*(1-r6),Z6.elbow[J7].set(E7*0.6,-0.3,-0.6);else Z6.handP[J7].set(E7*0.4,T7(0,0.2,p6),-0.06),Z6.elbow[J7].set(0,-1,-0.4);Z6.handP[J7].lerp(z7.set(E7*0.1+0.16*Math.sign(_),-0.24,0.24),r6)}Z6.spTwist+=0.45*_,Z6.headYaw=V6(Z6.headYaw+0.7*_,-1.3,1.3)},s6=(Z6)=>{let N7=U6.sgn,m6=U6.st.rider.poseTime,T6=Math.max(0,-m(0,0)),p6=l6(0.45,0.02,T6)*l6(0.08,0.4,m6),r6=l6(2,3,m6)*p6,y6=1-0.85*p6,J7=0.025*Math.sin(U6.time*2.2),E7=Math.max(0.3-U6.depth,-0.42)+J7;Z6.hip.set(0,T7(T7(T7(0.8,0.45,l6(0,0.3,m6)),0.1+J7,p6),E7,r6),0.1*p6),x3(Z6.hipQ,-N7*0.5*Math.min(m6*2,1)*(1-r6),T7(T7(Math.min(m6*5.5,1.7),1.48,p6),-0.15,r6),0.7*Math.sin(m6*3.2)*(1-p6)),Z6.spPitch=0.3*Math.sin(m6*9)*y6-0.25*p6*(1-r6)+0.3*r6,Z6.spTwist=0.4*Math.sin(m6*7+1)*y6,Z6.headPitch=-0.45*p6*(1-r6)+0.1*r6,Z6.headYaw=0.5*r6*Math.sin(U6.time*1.1);for(let B7=0;B7<2;B7++){let R7=B7===o3?1:-1;Z6.handP[B7].set(R7*(0.36+0.08*p6),0.22+0.2*Math.sin(m6*17+B7*2)*y6+0.1*p6,0.15+0.2*Math.cos(m6*13+B7)*y6),Z6.handP[B7].lerp(z7.set(R7*0.36,-0.3+0.03*Math.sin(U6.time*2.6+B7*2),0.26),r6),Z6.elbow[B7].set(R7*0.4,-0.6,-0.6),z7.set(R7*0.13,-0.66+0.14*Math.sin(m6*15+B7*3)*y6,0.1+0.3*Math.cos(m6*11+B7*3)*y6-0.12*p6),z7.lerp(K5.set(R7*0.2,-0.36,0.5),r6),Z6.footP[B7].copy(z7.applyQuaternion(Z6.hipQ)).add(Z6.hip),Z6.footQ[B7].copy(Z6.hipQ).multiply(x3(I3,R7*0.3*r6,T7(0.7,0.2,r6),0)),Z6.knee[B7].set(R7*(0.2+0.5*r6),0.6*r6,1).applyQuaternion(Z6.hipQ)}Z6.planted=0},M7=(Z6)=>{let{sgn:N7,front:m6}=U6;Z6.hip.set(0,0.98,0),x3(Z6.hipQ,-N7*0.55,0.12,0),Z6.spPitch=0.05,Z6.spTwist=N7*0.25,Z6.headYaw=N7*0.3,Z6.headPitch=0.25;for(let T6=0;T6<2;T6++){let p6=T6===o3?1:-1,r6=T6===m6;if(r6)Z6.handP[T6].set(p6*0.3,-0.16,0.3);else Z6.handP[T6].set(p6*0.42,-0.1,-0.16);if(Z6.elbow[T6].set(p6*0.3,-1,-0.6),r6)z7.set(p6*0.1,-0.62,0.42);else z7.set(p6*0.1,-0.5,-0.4);Z6.footP[T6].copy(z7.applyQuaternion(I3.setFromAxisAngle(H4,-N7*0.25))).add(Z6.hip),x3(Z6.footQ[T6],-N7*0.5,r6?0.25:1,0),Z6.knee[T6].set(0,0,1)}Z6.planted=0},Y7=(Z6,N7,m6,T6)=>{for(let r6=0;r6<2;r6++){let y6=r6===o3?1:-1,J7=FE(N7+(r6===o3?0:0.5)),E7,B7,R7;if(J7<0.36){let k7=J7/0.36,y7=T7(0.36,-0.5,k7);if(R7=k7<0.15?T7(-0.2,0,k7/0.15):l6(0.5,1,k7),R7>0)E7=G7.ankleH*Math.cos(R7)+0.13*Math.sin(R7),B7=y7+0.13+G7.ankleH*Math.sin(R7)-0.13*Math.cos(R7);else E7=G7.ankleH+0.02*-R7*5,B7=y7}else{let k7=(J7-0.36)/0.64;B7=kM(-0.377,-0.62,0.52,0.36,k7),E7=kM(0.15,0.25+0.42*m6,0.26+0.22*m6,0.095,k7),R7=T7(1,-0.2,l6(0.2,1,k7))}Z6.footP[r6].set(y6*0.07,T7(E7,G7.ankleH,T6),T7(B7,0,T6)).lerp(z7.set(y6*0.1,G7.ankleH,0),T6),x3(Z6.footQ[r6],y6*0.12*T6,R7*(1-T6),0),Z6.knee[r6].set(y6*0.06,0.1,1)}},l=(Z6)=>{let N7=U6.st.rider,m6=Math.hypot(N7.vel.x,N7.vel.z),T6=V6(m6/8,0,1),p6=1-l6(0.3,1.6,m6),r6=N7.stride,y6=Math.cos(ZD*r6),J7=Math.sin(ZD*r6),E7=A;Y7(Z6,r6,T6,p6);let B7=T7(G7.hipsY-0.06-0.02*T6+0.03*T6*Math.cos(2*ZD*r6+0.9),G7.hipsY-0.02,p6)-0.1*E7;Z6.hip.set(0.012*J7*T6,B7,0.03);let R7=-0.13*T6*y6*(1-p6);x3(Z6.hipQ,R7,(0.12+0.13*T6)*(1-p6)+0.25*E7,0.05*T6*J7*(1-p6)),Z6.spPitch=(0.1+0.13*T6)*(1-p6)+0.5*E7,Z6.spTwist=0.3*T6*y6*(1-p6)-0.25*E7,Z6.spRoll=-0.04*T6*J7,Z6.headYaw=-0.5*(Z6.spTwist+R7),Z6.headPitch=-(0.18+0.2*T6)*(1-p6)-0.35*E7;let k7=0.5-0.5*y6;Z6.handP[o3].set(0.05,-0.36,-0.2).lerp(z7.set(-0.05,-0.2,0.27),k7).lerp(z7.set(0.07,-0.5,0.03),p6),Z6.handP[o3].lerp(z7.set(0.16,-0.4,-0.14),E7),Z6.elbow[o3].set(0.3,-0.4-0.3*E7,-1),Z6.handP[j0].set(-0.05,-0.36,-0.2).lerp(z7.set(0.05,-0.2,0.27),1-k7).lerp(z7.set(-0.07,-0.5,0.03),p6),Z6.handP[j0].lerp(z7.set(-0.04,-0.36,0.44),E7),Z6.elbow[j0].set(-0.5,-0.4,-1),O6.set(S2[0],S2[1],S2[2]).applyQuaternion(I3.setFromAxisAngle(H4,R7*0.5)).add(Z6.hip),O6.y+=0.012*Math.cos(2*ZD*r6)*T6,x3(C6,S2[3]+0.03*J7*T6,S2[4]+0.03*y6*T6,S2[5]+0.03*J7*T6),z7.set(W5.halfWidth-0.03,W5.y0,0.04).applyQuaternion(C6),K5.set(-(W5.halfWidth-0.03),W5.y0,0.04).applyQuaternion(C6),Z6.handAbs[j0].copy(z7.y<K5.y?z7:K5).add(O6),Z6.handAbs[j0].y+=0.06,Z6.handAbs[j0].x-=0.02,Z6.handAbsW[j0]=T,Z6.planted=0},c=[l,$7,X7,s6,h6,(Z6)=>{let N7=U6.st.run.ending;if(!N7)return h6(Z6);let m6=U6.sgn,T6=N7.time;if(N7.reason==="sank"||N7.reason==="washed in"){let k7=m(0,0),y7=l6(0,0.5,T6),x7=l6(0.85,1.35,T6),f7=l6(0.45,0.7,T6)*(1-x7),m7=l6(0.7,1.1,k7),i7=0.03*Math.sin(U6.time*2.4)*m7,w=Math.max(k7-0.08,0.3)-0.3*f7,K6=-m6*T7(1.1,0.75,x7);Z6.hip.set(0,T7(T7(0.84,w,y7*y7),G7.hipsY-0.02+i7,x7),0),x3(Z6.hipQ,K6,T7(-1.2*y7,0.05,x7),0.22*Math.sin(T6*5)*y7*(1-x7)),Z6.spPitch=T7(-0.25*y7+0.5*f7,0.1,x7),Z6.spTwist=m6*0.3*(1-x7),Z6.headPitch=T7(0.45*y7,-0.08,x7),Z6.headYaw=m6*0.55*x7;let k6=1-l6(0.45,0.7,T6);for(let F6=0;F6<2;F6++){let R6=F6===o3?1:-1,D7=T6*13+F6*Math.PI,Q7=Z6.handP[F6];Q7.set(R6*0.4,0.42,0.12).lerp(z7.set(R6*0.48,0.2+0.3*Math.sin(D7),0.12+0.3*Math.cos(D7)),k6),Q7.lerp(z7.set(R6*0.5,V6(k7-1.4,-0.5,-0.06)+0.02*Math.sin(U6.time*2.6+F6*2),0.2+0.05*Math.sin(U6.time*2.1+F6*2)),x7),Z6.elbow[F6].set(R6*0.4,-0.7,-0.5),z7.set(R6*0.14,-0.72+0.22*y7,0.1+0.38*y7+0.16*Math.sin(T6*11+F6*3)*y7).applyQuaternion(Z6.hipQ).add(Z6.hip),K5.set(R6*0.12,G7.ankleH+m7*0.04*Math.sin(U6.time*3+F6*Math.PI),0).applyAxisAngle(H4,K6),Z6.footP[F6].copy(z7).lerp(K5,x7),Z6.footQ[F6].copy(Z6.hipQ).multiply(x3(I3,0,0.6,0)).slerp(x3(I3,K6+R6*0.12,0.5*m7,0),x7),Z6.knee[F6].set(R6*0.1,0.25,1).applyQuaternion(Z6.hipQ)}Z6.planted=0;return}let p6=N7.reason!=="stalled",r6=N7.reason==="stepped off",y6=r6?l6(1.05,1.4,T6):l6(0.62,0.95,T6);Y7(Z6,0.5+(Math.min(T6,r6?1.4:1)-0.3)/(r6?0.76:0.64),r6?0.12:p6?0.2:0.42,y6);let J7=l6(0,0.32,T6),E7=p6?0:l6(0,0.18,T6)*(1-l6(0.45,1,T6)),B7=-m6*1.1*(1-J7);Z6.hip.set(0,G7.hipsY-0.03-0.08*E7-0.03*(1-y6),0.03),x3(Z6.hipQ,B7,0.08+0.42*E7,0),Z6.spPitch=0.08+0.45*E7+(p6?0:0.16*y6),Z6.spTwist=m6*0.4*(1-J7),Z6.headPitch=r6?0.12:p6?-0.12*y6:-0.3*E7+0.22*y6,Z6.headYaw=r6?-m6*0.9*l6(1,1.6,T6):p6?0:m6*0.3*y6;let R7=p6&&!r6&&N7.reason!=="replay"?l6(0.4,0.75,T6)*(1-l6(2.8,3.4,T6)):0;for(let k7=0;k7<2;k7++){let y7=k7===o3?1:-1,x7=Z6.handP[k7];if(x7.set(y7*0.09,-0.5,0.03+(r6?y7*0.1*Math.sin(T6*8.3)*(1-y6):0)),Z6.elbow[k7].set(y7*0.3,-0.4,-1),x7.lerp(z7.set(y7*0.4,-0.02+0.16*Math.sin(T6*16+k7*Math.PI),0.36),E7),k7===U6.front&&R7>0)x7.lerp(z7.set(y7*0.2,0.5+0.03*Math.sin(T6*9)*(1-l6(0.8,1.6,T6)),0.1),R7),Z6.elbow[k7].set(y7*1,-0.2,-0.3)}Z6.planted=0}],D6=new a,t=new a,W6=new a,q6=new a,s=new a,n=new C3,Y6=new C3,i=new C3,H6=new C3,L6=new C3,z6=new a,P6=new a,B6=new a,I6=new a,u6=new a,S6=new a,g6=new a,o6=new C3,i6=(Z6)=>{if(!$)return;let N7=$.bones,m6=(T6,p6,r6)=>{let y6=N7[T6];y6.position.copy(p6),y6.quaternion.copy(r6)};if(Z6.planted>0.5)for(let T6=0;T6<3;T6++)for(let p6=0;p6<2;p6++){D6.set((p6===o3?1:-1)*G7.hipX,-G7.hipDown,0).applyQuaternion(Z6.hipQ).add(Z6.hip),z7.copy(Z6.footP[p6]).sub(D6);let r6=z7.length();if(r6>h8)Z6.hip.addScaledVector(z7,(r6-h8)/r6)}m6(a7.hips,Z6.hip,Z6.hipQ),t.set(0,G7.spineUp,0).applyQuaternion(Z6.hipQ).add(Z6.hip),n.copy(Z6.hipQ).multiply(x3(I3,Z6.spTwist*0.35,Z6.spPitch*0.45,Z6.spRoll*0.5)),m6(a7.spine,t,n),W6.set(0,G7.chestUp,0).applyQuaternion(n).add(t),Y6.copy(n).multiply(x3(I3,Z6.spTwist*0.65,Z6.spPitch*0.55,Z6.spRoll*0.5)),m6(a7.chest,W6,Y6),q6.set(0,G7.neckUp,0).applyQuaternion(Y6).add(W6),i.copy(Y6).multiply(x3(I3,Z6.headYaw*0.4,Z6.headPitch*0.4,0)),m6(a7.neck,q6,i),s.set(0,G7.headUp,0).applyQuaternion(i).add(q6),H6.copy(i).multiply(x3(I3,Z6.headYaw*0.6,Z6.headPitch*0.6,0)),m6(a7.head,s,H6);for(let T6=0;T6<2;T6++){let p6=T6===o3?1:-1,r6=T6===o3?0:4,y6=T6===o3?0:3,J7=Z6.handP[T6];X2.copy(J7).add(g[T6]);let E7=V6((X2.y+0.1)/0.45,-0.15,1)*0.32;if(z6.set(p6*G7.clavX,G7.clavUp,0).applyQuaternion(Y6).add(W6),L6.copy(Y6).multiply(I3.setFromAxisAngle(TM,p6*E7)),m6(a7.clavL+r6,z6,L6),P6.set(p6*G7.shoulderX,G7.shoulderUp,0).applyQuaternion(L6).add(z6),B6.copy(X2).applyQuaternion(Y6).add(P6),Z6.handAbsW[T6]>0)B6.lerp(Z6.handAbs[T6],V6(Z6.handAbsW[T6],0,1));g6.copy(Z6.elbow[T6]).applyQuaternion(Y6),IM(P6,B6,G7.upperArm,G7.foreArm,g6,HE,I6),E4(o6,z7.copy(I6).sub(P6),g6).multiply(AM[T6]),m6(a7.armL+r6,P6,o6),E4(I3,z7.copy(B6).sub(I6),g6).multiply(AM[T6]),m6(a7.foreL+r6,I6,I3),m6(a7.elbowL+T6,I6,o6.slerp(I3,0.5)),m6(a7.handL+r6,B6,I3),D6.set(p6*G7.hipX,-G7.hipDown,0).applyQuaternion(Z6.hipQ).add(Z6.hip),S6.copy(Z6.footP[T6]),g6.copy(Z6.knee[T6]),IM(D6,S6,G7.thigh,G7.shin,g6,h8,u6),E4(o6,z7.copy(u6).sub(D6),g6).multiply(VM),m6(a7.thighL+y6,D6,o6),E4(I3,z7.copy(S6).sub(u6),g6).multiply(VM),m6(a7.shinL+y6,u6,I3),m6(a7.kneeL+T6,u6,o6.slerp(I3,0.5)),m6(a7.footL+y6,S6,Z6.footQ[T6])}},b6=new a,a6=new a,U7=new a,F7=new a,w7=(Z6)=>{if(!N||!$)return;if(N.visible=Z6,!Z6)return;let N7=N.geometry.getAttribute("position"),m6=N.geometry.getAttribute("normal"),T6=U6.front===o3?3:0,p6=z7.copy($.bones[a7.footL+T6].position);p6.y+=0.04,p6.applyMatrix4(w6);let r6=K5.set(W5.plug[0],W5.plug[1],W5.plug[2]).applyQuaternion(b).add(n6),y6=p6.distanceTo(r6);if(y6>2.6){N.visible=!1;return}let J7=Math.max(0.04,(1.15-y6)*0.45),E7=X2.copy(p6).add(r6).multiplyScalar(0.5);E7.y=Math.max(Math.min(p6.y,r6.y)-J7,Math.min(p6.y,r6.y)-0.3,n6.y-0.02);let B7=b6,R7=a6,k7=U7,y7=F7;for(let x7=0;x7<K;x7++){let f7=x7/(K-1),m7=1-f7;if(B7.set(0,0,0).addScaledVector(p6,m7*m7).addScaledVector(E7,2*m7*f7).addScaledVector(r6,f7*f7),R7.set(0,0,0).addScaledVector(p6,-2*m7).addScaledVector(E7,2*m7-2*f7).addScaledVector(r6,2*f7).normalize(),k7.crossVectors(R7,H4),k7.lengthSq()<0.000001)k7.set(1,0,0);k7.normalize(),y7.crossVectors(R7,k7);for(let i7=0;i7<M;i7++){let w=i7/M*ZD,K6=Math.cos(w),k6=Math.sin(w),F6=k7.x*K6+y7.x*k6,R6=k7.y*K6+y7.y*k6,D7=k7.z*K6+y7.z*k6,Q7=x7*M+i7;N7.setXYZ(Q7,B7.x+F6*0.006,B7.y+R6*0.006,B7.z+D7*0.006),m6.setXYZ(Q7,F6,R6,D7)}}N7.needsUpdate=!0,m6.needsUpdate=!0};return{name:"rider",init(Z6){D=Z6,r=Z6.water.sample(0,0,0),$=RM(),Y=PM(Z6.sky,Math.min(8,Z6.renderer.gl.capabilities.getMaxAnisotropy())),X.add($.mesh);let N7=new G3,m6=K*M;N7.setAttribute("position",new T3(new Float32Array(m6*3),3)),N7.setAttribute("normal",new T3(new Float32Array(m6*3),3));let T6=[];for(let p6=0;p6<K-1;p6++)for(let r6=0;r6<M;r6++){let y6=p6*M+r6,J7=p6*M+(r6+1)%M;T6.push(y6,y6+M,J7,J7,y6+M,J7+M)}N7.setIndex(T6),N=new Z3(N7,new b5({color:1382428,roughness:0.5,side:b3})),N.frustumCulled=!1,N.castShadow=!1,Z6.scene.add(X,Y.mesh,N),J=!0,B5.valid=!1},update(Z6,N7){if(!D||!$||!Y)return;let{rider:m6,board:T6}=Z6,p6=Z6.run.ending??null,r6=N7.dt,y6=J;J=!1;for(let w of N7.events)if(w.type==="reset")y6=!0;if(U6.st=Z6,U6.time=N7.time,U6.sgn=m6.stance==="regular"?1:-1,U6.front=m6.stance==="regular"?o3:j0,U6.speedN=V6(T6.speed/12,0,1),U6.crouch=m6.crouch,U6.trim=T6.trim,m6.onBoard)N6.set(T6.pos.x,T6.pos.y,T6.pos.z);else if(N6.set(m6.pos.x,m6.pos.y,m6.pos.z),m6.pose==="wipeout")N6.y=Math.max(N6.y,D.water.heightAt(N6.x,N6.z,N7.time)-0.12);else if(p6){let w=D.water.heightAt(N6.x,N6.z,N7.time),K6=Math.max(D.water.seabedAt(N6.x,N6.z),w-BE);N6.y=T7(N6.y,K6,p6.reason==="sank"||p6.reason==="washed in"?l6(0.3,0.8,p6.time):l6(0.03,0.3,p6.time))}U6.depth=Math.max(0,D.water.heightAt(N6.x,N6.z,N7.time)-D.water.seabedAt(N6.x,N6.z));let J7=2*Math.atan2(m6.quat.y,m6.quat.w);e.setFromAxisAngle(H4,J7),p.copy(e).invert(),w6.compose(N6,e,G6),_6.copy(w6).invert();let E7=T6.attach==="held",B7=p6&&!m6.onBoard&&m6.pose!=="wipeout"?G5.end:CE[m6.pose]??G5.run;if(y6){C=O=10;for(let w=0;w<Z.length;w++)Z[w]=w===B7?1:0;k=m6.pose==="jumpOn"?1:0,P=0,L=m6.pose==="stumble"?1:0,A=m6.pose==="throw"?1:0,T=E7?1:0,z=T6.airborne?1:0,$6=q=0;for(let w=0;w<2;w++)g[w].set(0,0,0),y[w].set(0,0,0);X6=!1,A6.set(0,0,0),E6.set(0,0,0)}else{if(m6.onBoard&&!W){R.copy(F).sub(N6).applyQuaternion(p),C=0,U=V6(0.16+R.length()/6,0.2,0.42);for(let w=0;w<Z.length;w++)Z[w]=w===B7?1:0}if(!E7&&E)B.copy(n6),V.copy(b),O=0}C+=r6,O+=r6;let R7=(w,K6,k6)=>y6?K6:x8(w,K6,k6,r6);k=R7(k,m6.pose==="jumpOn"?1:0,9),P=R7(P,m6.pose==="land"?Math.sin(Math.PI*V6(m6.poseTime/0.4,0,1)):0,22),L=R7(L,Math.max(m6.pose==="stumble"?1:0,m6.onBoard?V6((T6.wobble??0)*1.6,0,1):0),8),A=R7(A,m6.pose==="throw"?1:0,18),T=R7(T,E7?1:0,30),D.water.sample(T6.pos.x,T6.pos.z,N7.time,r),d=R7(d,E7?0:0.03*l6(0.2,0.8,r.foam),10);let k7=T6.pos.y-r.height;if(z=R7(z,T6.airborne?l6(0.05,0.25,T6.airTime)*l6(0.25,0.8,k7):0,12),y6)x=T6.yaw;if(r6>0){let w=T6.yaw-x;w=Math.atan2(Math.sin(w),Math.cos(w)),q=x8(q,V6(w/r6,-2,2)*(m6.onBoard?1:0),8,r6);let K6=w/r6;_=x8(_,m6.onBoard&&T6.airborne?Math.sign(K6)*l6(2.5,5.5,Math.abs(K6)):0,12,r6),x=T6.yaw}for(let w of N7.events)if(w.type==="land"&&(w.spin??0)%2===1)j=1;let y7=m6.onBoard&&!T6.airborne?-(T6.vel.x*Math.sin(T6.yaw)+T6.vel.z*Math.cos(T6.yaw)):0;if(y6)_=j=0;j=h?1:R7(j,0,3.2),f=R7(f,l6(0.4,1.4,y7),6),S=R7(S,m6.onBoard&&!T6.airborne&&((Z6.run.barrel??0)>0||v)?1:0,7);for(let w=0;w<Z.length;w++){let K6=w===B7?1:0;Z[w]=R7(Z[w],K6,K6?zM[w]:zM[B7])}if(!E7){if(n6.set(T6.pos.x,T6.pos.y,T6.pos.z),b.set(T6.quat.x,T6.quat.y,T6.quat.z,T6.quat.w),z>0.001)b.multiply(x3(I3,0,-0.24*z,U6.sgn*0.3*z));if(!T6.airborne)n6.y+=d;if(p6){if(p6.reason==="sank"){let w=l6(0,0.25,p6.time)*(1-l6(0.7,1.3,p6.time));b.multiply(x3(I3,0,0.3*w,U6.sgn*0.14*w)),n6.y+=-0.07*w+0.012*Math.sin(N7.time*2.3)*l6(1,1.5,p6.time)}else if(p6.reason==="stalled"){let w=l6(0,0.07,p6.time)*(1-l6(0.1,0.45,p6.time));b.multiply(x3(I3,0,0.1*w,0))}}if(O<0.24){let w=l6(0,0.24,O);z7.copy(B).addScaledVector(K5.set(m6.vel.x,0,m6.vel.z),O),n6.lerpVectors(z7,n6,w),n6.y+=0.05*Math.sin(Math.PI*w),b.copy(I3.copy(V).slerp(b,l6(0,0.7,w)))}}v6.compose(n6,b,G6).premultiply(_6),Q6.copy(p).multiply(b),M6.set(0,1,0).applyQuaternion(Q6);let x7=m6.onBoard&&!T6.airborne?V6(m6.lean,-1,1):0;if(y6)u=x7;else if(r6>0){let w=Math.min(r6,0.03333333333333333);$6+=(-(u-x7)*110-$6*15)*w,u+=$6*w}U6.lean=V6(u,-1.2,1.2),U6.toe=-U6.sgn*U6.lean,G.clear();let f7=0;for(let w=0;w<c.length;w++){let K6=Z[w];if(K6<0.002)continue;c[w](Q[w].clear()),G.add(Q[w],K6),f7+=K6}if(G.finish(),f7>0&&Math.abs(f7-1)>0.0001){let w=1/f7;G.hip.multiplyScalar(w),G.spPitch*=w,G.spRoll*=w,G.spTwist*=w,G.headYaw*=w,G.headPitch*=w,G.planted*=w;for(let K6=0;K6<2;K6++)G.footP[K6].multiplyScalar(w),G.knee[K6].multiplyScalar(w),G.handP[K6].multiplyScalar(w),G.elbow[K6].multiplyScalar(w),G.handAbsW[K6]*=w}if(C<U){let w=C/U,K6=l6(0,1,w),k6=X2.copy(R).multiplyScalar(1-K6);k6.y+=(0.16+0.06*R.length())*Math.sin(Math.PI*w);let F6=new a().copy(k6),R6=1-l6(0,0.3,w),D7=l6(0.4,1,w),Q7=Q[G5.ride];if($7(Q7.clear()),G.clear(),R6>0.001){let K7=Q[G5.run];l(K7.clear()),K7.handAbsW[j0]=0,K7.shift(F6),G.add(K7,R6)}M7(H.clear()),H.shift(F6),G.add(H,1-R6-D7),G.add(Q7,D7),G.finish(),G.planted=D7>0.98?1:0}if(r6>0&&X6){let w=Math.min(r6,0.03333333333333333);if(z7.copy(B5.chest).sub(o).multiplyScalar(1/r6),K5.copy(z7).sub(A6).multiplyScalar(1/r6),A6.copy(z7),K5.lengthSq()>3600)K5.setLength(60);E6.lerp(K5,1-Math.exp(-r6*18)),z7.copy(E6).applyQuaternion(p).applyQuaternion(I3.copy(Y6).invert());for(let K6=0;K6<2;K6++){let k6=g[K6],F6=y[K6];if(F6.addScaledVector(k6,-130*w).addScaledVector(F6,-13*w).addScaledVector(z7,-0.9*w),k6.addScaledVector(F6,w),k6.lengthSq()>0.019600000000000003)k6.setLength(0.14)}}if(i6(G),E7)n6.copy(O6).applyMatrix4(w6),b.copy(e).multiply(C6);if(X.position.copy(N6),X.quaternion.copy(e),X.updateMatrixWorld(!0),Y.mesh.position.copy(n6),Y.mesh.quaternion.copy(b),o.copy(B5.chest),B5.chest.copy(W6).applyMatrix4(w6),B5.hips.copy(G.hip).applyMatrix4(w6),!X6||y6)o.copy(B5.chest);X6=!0,B5.valid=!0,w7(m6.onBoard||m6.pose==="wipeout"||p6!==null);let m7=D.renderer.sunDirection;$.uniforms.uSunView.value.set(m7.x,m7.y,m7.z).transformDirection(D.camera.matrixWorldInverse);let i7=D.renderer.sun;$.uniforms.uRimColor.value.copy(i7.color).multiplyScalar(i7.intensity*0.42),$.uniforms.uGoofy.value=U6.sgn<0?1:0,$.uniforms.uTime.value=N7.time,$.uniforms.uFlutter.value=V6((m6.onBoard?T6.speed:Math.hypot(m6.vel.x,m6.vel.z))/11,0,1),W=m6.onBoard,E=E7,F.copy(N6)},dispose(){if(D&&$&&Y&&N)D.scene.remove(X,Y.mesh,N),N.geometry.dispose(),N.material.dispose(),$.dispose(),Y.dispose();B5.valid=!1,D=null,$=null,Y=null,N=null}}}var OE={menu:"runup",runup:"runup",throw:"runup",mount:"chase",skim:"chase",wave:"wave",air:"air",wipeout:"chase",summary:"summary"},jM=0.3,e3=(D)=>Math.atan2(Math.sin(D),Math.cos(D)),r5=(D,$)=>1-Math.exp(-D*$);function wM(){let D=null,$=null,Y=!0,X=0,N=new a,K=new a,M=new a,J=new a,Z=new a,Q=new a,H=Math.PI,G=4,W=1.5,E=d3.camera.fov,F=0,R=-1,C=-1,U,B=0,V=0,O=0,k=-10,P="chase",L=!1,A=0,T=-1,z=1,_=0,j=-1,f=1,S=null,h=!1,v=null,u=0,$6=0,d=0,r=0,q=1,x=[[0.26,1,1],[0.42,1,0.8],[0.1,0.9,0.8],[0.26,0.62,0.7],[0.05,0.6,0.65],[-0.12,0.7,0.9],[-0.25,0.6,1.1],[-0.12,0.5,0.8],[-0.3,0.45,1.2],[0.55,0.7,0.6],[0.2,0.42,0.6]],g=0,y=0.26,o=1,A6=1,E6=-10,X6=-10,N6=new a,e=(U6,m,j6,d6)=>{let $7=D.water,h6=M.y+0.95,X7=NaN;for(let s6=0;s6<=8;s6++){let M7=s6*0.105;N6.set(T7(U6,M.x,M7),T7(m,h6,M7),T7(j6,M.z,M7));let Y7=$7.sample(N6.x,N6.z,d6,U);if(N6.y<Y7.height+(s6===0?0.28:0.08))return!0;let l=Y7.lip;if(!l||l.waveId<0||N6.z>l.crestZ+0.4){X7=NaN;continue}let I=N6.z-l.pos.z;if(l.strength<=0.05){if(l.whitewash>0.5&&I>-0.2)return!0;X7=NaN;continue}let c=V6(I/Math.max(0.2,l.crestZ-l.pos.z),0,1),D6=T7(l.pos.y,Math.max(l.pos.y,l.height),c);if(s6===0){if(I>-0.35&&N6.y>D6-0.45)return!0}else{if(I>=0&&N6.y>D6-0.2)return!0;if(X7===X7&&X7<0!==I<0&&N6.y>l.pos.y-0.3)return!0}X7=I}return!1},p=0,w6=!1,_6=-10,n6=()=>{if(h=!1,v!==null)h=v;else try{h=globalThis.__skim?.replay?.().mode==="replay"}catch{h=!1}},b={az:Math.PI,dist:4,height:1.5,lookUp:0.9,lookAhead:3,fov:55,rate:4},v6=(U6,m)=>{let j6=X<T?A*((T-X)/z):0;if(U6>=j6)A=U6,z=Math.max(m,0.001),T=X+m},Q6=(U6,m)=>{_=U6,f=Math.max(m,0.001),j=X+m},M6=(U6,m,j6)=>{let $7=D.water.sample(U6,m,j6,U),h6=$7.height,X7=$7.lip;if(p<0.5&&X7&&X7.waveId>=0&&X7.strength>0.05&&m>X7.pos.z-0.7&&m<X7.crestZ+0.4)h6=Math.max(h6,X7.pos.y+0.15,X7.height);return h6},O6=(U6,m,j6)=>{let{rider:d6,board:$7}=m,h6=d6.onBoard?$7.yaw:0;if(d6.onBoard&&!$7.airborne&&Math.abs(Math.sin(h6))>0.14&&Math.cos(h6)>-0.2)R=Math.sign(Math.sin(h6));if(U6==="wave"){let s6=d6.pos.z-2.2,M7=j6.sample(d6.pos.x+3.2,s6,m.t,U).breaking+U.foam*0.5,Y7=j6.sample(d6.pos.x-3.2,s6,m.t,U).breaking+U.foam*0.5,l=Math.abs(M7-Y7)>0.3?M7<Y7?1:-1:R;if(l!==C&&(Math.abs(M7-Y7)>0.3||m.run.phaseTime<0.05))C=l}else if(U6!=="air"||L)C=R},C6=(U6,m,j6)=>{let{rider:d6,board:$7,run:h6,score:X7}=m,s6=d6.onBoard?V6($7.speed/12,0,1):0,M7=V6((X7.multiplier-1)/5+X7.flow*0.2,0,1),Y7=d3.camera.fov,l=0,I=0;for(let q6 of j6.waves(m.t))if(q6.crestZ>d6.pos.z+1.5){l=1-V6((q6.crestZ-d6.pos.z-4)/30,0,1),I=Math.min(q6.height,2.5);break}let c=h6.phase==="wipeout",D6=U6==="wave"?1:0,t=d6.onBoard&&$7.airborne?Math.max(0,$7.pos.y-j6.heightAt($7.pos.x,$7.pos.z,m.t)):0,W6=l6(0.15,1,t);return b.az=e3(d+Math.PI),b.dist=2.75+0.8*s6+0.35*M7+0.45*D6+1*W6+(c?0.6:0),b.height=Math.max(-0.5,1.25+0.15*s6+0.32*I*l+0.2*D6-0.7*t),b.lookUp=c?0.25:T7(0.55+0.4*I*l+0.1*D6,0.5,W6),b.lookAhead=c?0.5:T7(3+3*l-0.8*D6,1.5,W6),b.fov=Y7+3*s6+7*s6*M7+5*W6,b.rate=h6.phase==="mount"?5:3.2+3.5*(1-l6(0,0.9,X-_6)),d},G6=(U6,m,j6)=>{let{rider:d6,board:$7,run:h6,score:X7}=m,s6=d6.onBoard?V6($7.speed/12,0,1):0,M7=V6((X7.multiplier-1)/5+X7.flow*0.2,0,1),Y7=d6.onBoard?$7.yaw:0,l=d3.camera.fov,I=0,c=0;for(let D6 of j6.waves(m.t))if(D6.crestZ>d6.pos.z+1.5){I=1-V6((D6.crestZ-d6.pos.z-4)/30,0,1),c=Math.min(D6.height,2.5);break}switch(U6){case"runup":{let D6=$7.attach==="free";b.az=Math.PI+0.05,b.dist=D6?3.1:3.6,b.height=D6?1.25:1.55,b.lookUp=0.92,b.lookAhead=3,b.fov=l,b.rate=4;break}case"chase":{let D6=h6.phase==="wipeout",t=e3(Y7);if(b.az=Math.PI+t*(0.45+0.55*l6(1,2.5,Math.abs(t)))+0.05*Math.cos(t),b.dist=2.65+0.8*s6+0.35*M7+(D6?0.6:0),b.height=1.2+0.15*s6+0.32*c*I,b.lookUp=D6?0.25:0.55+0.4*c*I,b.lookAhead=D6?0.5:3+3*I,b.fov=l+3*s6+7*s6*M7,b.rate=h6.phase==="mount"?5:3.2,h&&!D6&&h6.phase!=="mount")b.az+=0.6*Math.sin(m.t*0.4),b.height*=T7(1,0.62,0.5+0.5*Math.sin(m.t*0.27+1));break}case"wave":{let D6=Math.abs(Math.sin(Y7)),t=V6(0.5+0.45*D6,0.5,0.95);b.az=Math.PI-C*t,b.dist=3.9+0.6*s6+0.4*M7,b.height=1.45+0.15*s6,b.lookUp=0.7,b.lookAhead=1.2,b.fov=l+2+6*s6*M7,b.rate=2.6;break}case"air":{let D6=$7.pos.y-j6.heightAt($7.pos.x,$7.pos.z,m.t),t=Math.max(B,l6(0.9,1.6,D6)*l6(0.45,0.7,$7.airTime));if(B=t,G6(P,m,j6),b.az=b.az+e3(C*1.25-b.az)*t,b.dist=T7(b.dist,4.7,t),b.height=T7(b.height,-1.1,t),b.lookUp=T7(b.lookUp,0.3,t),b.lookAhead=T7(b.lookAhead,0,t),b.fov=T7(b.fov,l+7,t),b.rate=T7(3.2,4.6,t),h){let W6=1-V6(m.timeScale,0,1);b.az+=C*0.7*$7.airTime*t,b.dist-=1.1*W6*t,b.fov-=6*W6*t}V=t;break}case"orbit":case"summary":{let D6=h6.ending??null;b.az=0.85-0.1*(U6!=="summary"?m.t:D6?D6.time-L3.state.endingTime:h6.phaseTime);let t=!d6.onBoard&&(!D6||D6.reason==="sank"||D6.reason==="washed in");b.dist=t?3.5:D6?4:4.3,b.height=t?1.35:D6?1.5:1.7,b.lookUp=t?0.2:D6?0.7:0.78,b.lookAhead=0,b.fov=l-3,b.rate=D6&&h6.phase!=="summary"?2.8:1.8;break}}return Y7};return{name:"camera",init(U6){if(D=U6,Y=!0,U=U6.water.sample(0,0,0),typeof location<"u"){let m=new URLSearchParams(location.search).get("cam");if(m){let d6=m.split(",").map(Number);if(d6.length>=3&&d6.every(Number.isFinite))S=d6}w6=new URLSearchParams(location.search).get("barrel")==="1";let j6=new URLSearchParams(location.search).get("cine");if(j6!==null)v=j6!=="0"}n6()},update(U6,m){if(!D)return;X=m.time;let{water:j6,camera:d6}=D,$7=m.dt;for(let n of m.events)if(n.type==="reset")Y=!0,n6();else if(n.type==="land"){let Y6=n.grade;if(_6=n.t,O>0.5)k=n.t;v6(Y6==="perfect"?0.04:Y6==="good"?0.06:Y6==="sketchy"?0.1:0.15,Y6==="perfect"?0.25:0.4),Q6(-2.5-3.5*l6(0.7,1.5,n.airTime??0),0.35)}else if(n.type==="wipeout")v6(0.16,0.55);else if(n.type==="launch")B=l6(0.7,1,2*n.vel.y/9.81),Q6(2+3*B,0.4);else if(n.type==="judgement"&&n.what==="mount")v6(n.grade==="perfect"?0.02:0.045,0.22);let h6=$??(U6.run.ending&&U6.run.phase!=="wipeout"?"summary":OE[U6.run.phase]);if(h6==="chase"||h6==="wave")P=h6,B=0;if(O=V,V=0,L=Y,Y&&h6==="air")B=1;O6(h6,U6,j6);{let n=U6.board,Y6=u;if(U6.rider.onBoard){if(Math.hypot(n.vel.x,n.vel.z)>1.2)Y6=Math.atan2(n.vel.x,n.vel.z);else if(Y)Y6=n.yaw}else if(h6==="runup")Y6=0;if(Y)u=e3(Y6);else if($7>0)u=e3(u+V6(e3(Y6-u)*r5(14,$7),-4*$7,4*$7))}let X7=!h&&!S&&(h6==="chase"||h6==="wave"||h6==="air");{let n=U6.rider.onBoard?U6.board.pos:U6.rider.pos;if(B5.valid)M.set(B5.hips.x,n.y,B5.hips.z);else M.set(n.x,n.y,n.z)}let s6=M,M7=U6.rider.onBoard&&!U6.board.airborne&&((U6.run.barrel??0)>0||w6)&&(h6==="chase"||h6==="wave");if(M7)E6=X;let Y7=M7||!Y&&!S&&U6.rider.onBoard&&p>0.05&&X-E6<1.3&&e(M.x-Math.sin(u)*3,M.y+1.2,M.z-Math.cos(u)*3,m.time);p=Y?Y7?1:0:p+((Y7?1:0)-p)*r5(9,$7);let l=1;{let n=U6.board,Y6=Math.hypot(n.vel.x,n.vel.z),i=0;if(U6.rider.onBoard&&!n.airborne&&Y6>1.2){for(let P6 of j6.wavesAt?j6.wavesAt(n.pos.x,U6.t):j6.waves(U6.t)){let B6=P6.crestZ-n.pos.z;if(P6.height<0.35||B6<-0.5)continue;let I6=1-l6(0.6*P6.height+1.2,1.6*P6.height+3.5,B6);if(I6>i)i=I6,l=P6.height}if(i*=l6(0.35,0.7,Math.abs(n.vel.x)/Y6),Math.abs(n.vel.x)>0.6)q=Math.sign(n.vel.x)}let H6=Math.max(i,Y7?1:0);if(r=Y?H6:r+(H6-r)*r5(6,$7),Y7&&!S){let P6=V6((l-0.8)/2.2,0,1),B6=2.2+0.9*P6,I6=0.62+0.3*P6,u6=(g6)=>{let o6=x[g6],i6=Math.atan2(q,o6[0])+Math.PI;return!e(s6.x+Math.sin(i6)*B6*o6[1],s6.y+I6*o6[2],s6.z+Math.cos(i6)*B6*o6[1],m.time)},S6=!u6(g);if(S6||X-X6>0.5){let g6=-1;for(let o6=0;o6<(S6?x.length:g)&&g6<0;o6++)if(o6!==g&&u6(o6))g6=o6;if(g6>=0)g=g6,X6=X}}else if(!Y7&&p<0.05)g=0;let L6=x[g],z6=Y?1:r5(9,$7);y+=(L6[0]-y)*z6,o+=(L6[1]-o)*z6,A6+=(L6[2]-A6)*z6,d=e3(u+e3(Math.atan2(q,T7(0.26,y,p))-u)*l6(0,1,Math.max(r,p)))}let I=X7?C6(h6,U6,j6):G6(h6,U6,j6);if(p>0.002){let n=l6(0,1,p),Y6=V6((l-0.8)/2.2,0,1);b.az=b.az+e3(d+Math.PI-b.az)*n,b.dist=T7(b.dist,(2.2+0.9*Y6)*o,n),b.height=T7(b.height,(0.62+0.3*Y6)*A6,n),b.lookUp=T7(b.lookUp,0.85+0.35*Y6,n),b.lookAhead=T7(b.lookAhead,3.5,n),b.fov=T7(b.fov,d3.camera.fov+10,n),b.rate=T7(b.rate,7,n)}let c=I+e3(d-I)*l6(0,1,p);if(S)b.az=(S[0]??180)*Math.PI/180,b.height=S[1]??1.4,b.dist=S[2]??3,b.fov=S[3]??40,b.lookUp=S[4]??0.95,b.lookAhead=0;let D6=U6.rider.onBoard?U6.board.pos:U6.rider.pos;if(B5.valid)M.set(B5.hips.x,D6.y,B5.hips.z);else M.set(D6.x,D6.y,D6.z);let t=b.height;if(h6==="air"&&!S&&!X7&&V>0){let n=M.x+Math.sin(b.az)*b.dist,Y6=M.z+Math.cos(b.az)*b.dist,i=Math.max(-0.85,j6.heightAt(n,Y6,m.time)+1-M.y);t=T7(b.height+1.1*V,i,V)}if(Y)N.copy(M),H=b.az,$6=0,G=b.dist,W=t,E=b.fov;else if($7>0){let n=r5(14,$7);N.x+=(M.x-N.x)*n,N.z+=(M.z-N.z)*n,N.y+=(M.y-N.y)*r5(h6==="air"?9:6,$7);let Y6=r5(b.rate,$7);if(X7){let i=Math.min($7,0.03333333333333333);$6+=(e3(b.az-H)*40-$6*7.6)*i,H=e3(H+$6*i);let H6=e3(H-b.az);if(Math.abs(H6)>jM){if(H=e3(b.az+Math.sign(H6)*jM),$6*H6>0)$6=0}}else $6=0,H=e3(H+e3(b.az-H)*r5(b.rate*(h6==="air"?1:0.3+0.7*l6(0.2,1.6,X-k)),$7));G+=(b.dist-G)*Y6,W+=(t-W)*Y6,E+=(b.fov-E)*r5(3,$7)}if(J.set(N.x+Math.sin(c)*b.lookAhead,N.y+b.lookUp,N.z+Math.cos(c)*b.lookAhead),Y)K.copy(J);else if($7>0)K.lerp(J,r5(7,$7));Z.set(N.x+Math.sin(H)*G,N.y+W,N.z+Math.cos(H)*G);let W6=M6(Z.x,Z.z,m.time)+0.45-Z.y;if(!S){let n=N.y+0.9;for(let Y6=1;Y6<=5;Y6++){let i=Y6*0.15;Q.set(T7(Z.x,N.x,i),0,T7(Z.z,N.z,i));let H6=M6(Q.x,Q.z,m.time)+0.22;W6=Math.max(W6,(H6-n*i)/(1-i)-Z.y)}}if(W6=Math.max(0,W6),Y)F=W6;else if($7>0)F+=(W6-F)*r5(W6>F?16:2.2,$7);if(Z.y+=Math.max(F,W6>F?T7(F,W6,0.5):F),Z.y=Math.max(Z.y,M6(Z.x,Z.z,m.time)+0.3),p>0.5&&!S){let n=j6.sample(Z.x,Z.z,m.time,U),Y6=n.lip;if(Y6&&Y6.waveId>=0&&Y6.strength>0.05&&Z.z>Y6.pos.z-0.35&&Z.z<Y6.crestZ+0.4)Z.y=Math.max(n.height+0.3,Math.min(Z.y,Y6.pos.y-0.25))}Y=!1,globalThis.__skimCam={live:X7,cine:h,offDeg:e3(H-u-Math.PI)*180/Math.PI,headingDeg:u*180/Math.PI,note:`tube=${g} wall=${r.toFixed(2)} H=${l.toFixed(1)}`},d6.position.copy(Z);let q6=X7?V6(e3(b.az-H)*0.16,-0.05,0.05):0;if(m.time<T){let n=A*l6(0,1,(T-m.time)/z),Y6=m.time;d6.position.x+=(Math.sin(Y6*61.3)+0.6*Math.sin(Y6*127.1+1.3))*n*0.6,d6.position.y+=(Math.sin(Y6*79.7+0.7)+0.6*Math.sin(Y6*143.3+2.1))*n*0.6,q6+=Math.sin(Y6*53.9+0.4)*n*0.22}if(d6.up.set(0,1,0),d6.lookAt(K),q6!==0)d6.rotateZ(q6);let s=V6(E+(m.time<j?_*l6(0,1,(j-m.time)/f):0),25,85);if(Math.abs(d6.fov-s)>0.01)d6.fov=s,d6.updateProjectionMatrix()},shake(U6,m){v6(U6,m)},punchFov(U6,m){Q6(U6,m)},setMode(U6){$=U6},setCinematic(U6){v=U6,n6()},dispose(){D=null}}}var L0=1/d3.sim.hz,qE=new g7;function RE(){let D=(Y)=>Y.preventDefault(),$={passive:!1};for(let Y of["gesturestart","gesturechange","gestureend","contextmenu","dblclick","selectstart","dragstart"])document.addEventListener(Y,D,$);document.addEventListener("touchmove",D,$),document.addEventListener("touchstart",(Y)=>{if(!(Y.target instanceof HTMLElement&&Y.target.closest("button, input")))Y.preventDefault()},$)}async function PE(){let D=B9(location.search),$=document.getElementById("game"),Y=document.getElementById("hud");RE();let X=pX[D.quality??G9()],N=D.phase?null:Z8(location.hash),K=N?await NK(N):null;if(N&&!K)history.replaceState(null,"",location.pathname+location.search);let M=GK(Date.now()),J=D.day??(D.tier?CK(D.tier,1):null),Q=!K&&(J!==null||!(D.phase||D.seedGiven||D.free||D.autopilot||D.manual))?_$(J??M):null,H=U8(),G=K?K.seed:Q&&!(D.autopilot&&D.seedGiven)?Q.seed:D.seed,W=K?K.spot:d3.world.defaultSpot,E=K?.daily??(Q?{day:Q.day,sizeScale:Q.sizeScale,periodScale:Q.periodScale}:null),F=A9(G,W,E??void 0),R=j9(G,F),C=Q&&F.runStart?F.runStart(0):null,U={sample:0,lipAt:0};{let b6=R.sample.bind(R);R.sample=(U7,F7,w7,Z6)=>{return U.sample++,b6(U7,F7,w7,Z6)};let a6=R.lipAt?.bind(R);if(a6)R.lipAt=(U7,F7,w7,Z6)=>{return U.lipAt++,a6(U7,F7,w7,Z6)}}let B={water:R,seed:G,spot:W},V=n9(B),O=V.state,k=()=>D.pilot==="expert"?v9(B):D.pilot==="clumsy"?x9(B):D.autopilot?f9(B):VK($),P=K?null:k(),L=K?"replay":"play",A=K?M8(K,V):null,T=t9(V),z=[],_=0,j=!1,f=!1,S=D.freeze?D.warmup:0,h=!1,v=!0,u=[],$6=0,d=[],r=structuredClone(O),q=structuredClone(O),x=()=>{r.t=O.t,Object.assign(r.board.pos,O.board.pos),Object.assign(r.board.quat,O.board.quat),Object.assign(r.rider.pos,O.rider.pos),Object.assign(r.rider.quat,O.rider.quat)},g=()=>{for(let b6 of O.events){z.push(b6);let a6=N6.eventCounts;if(a6)a6[b6.type]=(a6[b6.type]??0)+1;if(b6.type==="phase")N6.phaseLog.push({phase:b6.to,t:b6.t,frame:N6.frame});else if(b6.type==="reset")x()}},y=tK($,X);if(D.dpr)y.setDprOverride?.(D.dpr);let o=O9(),A6=0,E6=0,X6={sample:0,lipAt:0},N6=F9(D,{getState:()=>O,setPhase(b6,a6){if(T.cancel(),V.setPhase(b6,a6),g(),x(),_=0,N6.ready=!1,D.freeze)S=D.warmup;return new Promise((U7)=>u.push(U7))},setPaused:(b6)=>{j=b6},renderStats:()=>y.stats(),advance(b6){return $6+=Math.max(0,Math.floor(b6)),$6>0?new Promise((a6)=>d.push(a6)):Promise.resolve()},runUntil(b6,a6){let U7=o6(b6,a6??60);if(N6.ready=!1,D.freeze)S=D.warmup;return new Promise((F7)=>u.push(()=>F7(U7)))}}),e=[],p={track(b6,a6){return e.push(b6.catch((U7)=>N6.errors.push(`asset ${a6??"?"}: ${String(U7)}`))),b6}},w6=DM(),_6=GM(),n6=wM(),b=[w6,NM(),ZM(),JM(),SM(),_6,n6],v6={renderer:y,scene:y.scene,camera:y.camera,water:R,sky:w6.shader,particles:_6,quality:X,assets:p,seed:G},Q6={modules:{},firstFrame:0,ready:0},M6=/[?&]gpu(sync)?=/.test(location.search),O6=/[?&]gpusync=1/.test(location.search),C6=0,G6=new Uint8Array(4),U6=new Set((new URLSearchParams(location.search).get("hide")??"").split(",").filter(Boolean)),m=[],j6=document.getElementById("boot"),d6=0;for(let b6 of b){j6?.style.setProperty("--p",`${Math.round(++d6/(b.length+2)*100)}%`),await new Promise((F7)=>setTimeout(F7,0));let a6=performance.now(),U7=new Set(y.scene.children);if(await b6.init(v6),U6.has(b6.name)){for(let F7 of y.scene.children)if(!U7.has(F7))m.push(F7)}if(M6)y.gl.getContext().readPixels(0,0,1,1,6408,5121,G6);Q6.modules[b6.name]=performance.now()-a6}{let b6=performance.now();j6?.style.setProperty("--p","92%");let a6=new w3(1,1,{type:$5}),U7=y.gl.getRenderTarget();y.gl.setRenderTarget(a6);try{await y.gl.compileAsync(y.scene,y.camera)}catch{}y.gl.setRenderTarget(U7),a6.dispose(),Q6.modules.compile=performance.now()-b6}let $7=()=>Math.min(window.devicePixelRatio||1,y.quality.dprCap),h6=(b6)=>{if(b6===X.tier)return;X=pX[b6],v6.quality=X,y.setQuality(X);for(let a6 of b)a6.onQualityChange?.(X)},X7=q9({maxDpr:$7,setDpr:(b6)=>y.setDprOverride?.(b6>=$7()-0.01?null:b6),tier:()=>X.tier,setTier:h6},{enabled:D.adapt!==!1&&!D.dpr&&!!y.setDprOverride,tierPinned:D.quality!==null}),s6=sK();if(await s6.init(Y),D.nohud)s6.setVisible(!1);let M7=SK(),Y7=jK();if(document.fonts?.ready)p.track(document.fonts.ready,"fonts");if(O.t=D.t,K)V.setReplay?.(!0),V.restart(G,K.startT),O.rider.stance=K.stance;else if(D.phase)V.setPhase(D.phase,D.t);else{if(C!==null)V.restart(G,C);else V.restart(G);T.begin()}g(),r=structuredClone(O),q=structuredClone(O);let l=()=>{if(j)j=!1,M7.resume();g(),x(),_=0},I=()=>{if(!A||A.done)return;while(!A.done)A.step(L0);l()},c=()=>{if(Q)s6.setDaily?.(RK(H,Q.day))};c();let D6=null,t=()=>{let b6=O.run.summary;if(!Q||L!=="play"||!b6||b6.daily)return;let a6=J===null,U7=qK(a6?H:U8(null),Q,b6.total);if(a6)H=U7.store,OK(H);b6.daily={day:Q.day,tierLabel:Q.tierLabel,best:U7.best.score,isBest:U7.isBest,attempts:U7.best.attempts,firstRun:U7.best.firstRun},D6={score:b6.total,attempts:U7.best.attempts,streak:E8(U7.store,Q.day)},c()};if(K?.daily)s6.callout(`DAY #${K.daily.day} · ${EK(P$(K.daily.sizeScale))}`,"good",2.5);let W6=K?JK(location.hash):null,q6=K?{name:K.name,total:K.summary.total,...W6?{rally:W6}:{}}:null;if(q6)s6.setReplay?.(q6);else if(N)s6.callout("THAT REPLAY LINK IS NOT VALID","warn",3);s6.setShare?.(async(b6)=>{let a6=T.last;if(!a6)return null;let U7=await Q8(E?{...a6,name:b6,daily:E}:{...a6,name:b6});if(L==="challenge"&&K&&a6.summary.total>K.summary.total){let w7={shot:(W6?.shot??1)+1,vs:K.name,vsTotal:K.summary.total};return{url:`${location.origin}${location.pathname}#r=${U7}${QK(w7)}`,title:"Skimline",text:ZK(a6.summary.total,w7)}}let F7=Q&&D6&&L==="play"?_K({day:Q.day,tier:Q.tier,score:a6.summary.total,attempts:D6.attempts,streak:D6.streak,shape:PK(a6.checkpoints.map((w7)=>w7.phase),a6.every*L0)}):KK(a6.summary);return{url:`${location.origin}${location.pathname}#r=${U7}`,title:"Skimline",text:F7}}),s6.onAction((b6)=>{switch(b6){case"pause":j=!0,M7.suspend();break;case"resume":j=!1,M7.resume();break;case"restart":case"skip":if(L==="replay"){if(b6==="skip")I();break}V.restart(),T.begin(),l();break;case"watch":if(L!=="replay"||!K)break;A=M8(K,V),V.restart(G,K.startT),O.rider.stance=K.stance,l();break;case"beat":if(L!=="replay"||!K)break;L="challenge",A=null,V.setReplay?.(!1),P??=k(),s6.setReplay?.(null),s6.setChallenge?.(q6),V.restart(G,K.startT),T.begin(),l();break;default:break}}),window.addEventListener("keydown",(b6)=>{if(L==="replay"&&b6.key==="Enter"&&!(b6.target instanceof HTMLInputElement))I()}),window.addEventListener("hashchange",()=>{let b6=Z8(location.hash);if(b6&&b6!==N)location.reload()}),N6.replay=()=>({mode:L,tick:A?.tick??0,ticks:K?.frames.length??0,done:A?.done??!1,soft:A?.stats.soft??0,hard:A?.stats.hard??0});let s=null,n=()=>void M7.unlock();window.addEventListener("pointerup",n,{once:!0}),window.addEventListener("touchend",n,{once:!0});let Y6=()=>v=!0;window.addEventListener("resize",Y6),window.addEventListener("orientationchange",Y6),window.visualViewport?.addEventListener("resize",Y6),document.addEventListener("visibilitychange",()=>{if(document.hidden)M7.suspend();else if(!j)M7.resume();I6=performance.now(),_=0,X7.reset(),o.reset()}),window.addEventListener("pageshow",(b6)=>{if(!b6.persisted)return;I6=performance.now(),_=0,v=!0,X7.reset()}),y.onContextLost(()=>{f=!0,A6++,M7.suspend()}),y.onContextRestored(()=>{f=!1,E6++,v=!0,I6=performance.now(),_=0;for(let b6 of b)b6.onContextRestored?.();if(!j&&!document.hidden)M7.resume();X7.reset()});let i=D.stats?R9():null,H6=new g7;N6.perf=()=>{let b6=y.gl.getDrawingBufferSize(H6);return{tier:X.tier,dpr:y.gl.getPixelRatio(),width:b6.x,height:b6.y,adaptive:X7.status(),frame:{p50:o.interval(0.5),p95:o.interval(0.95),p99:o.interval(0.99),max:o.interval(1),mean:o.meanInterval(),n:o.count()},cpu:{p50:o.cpu(0.5),p95:o.cpu(0.95),mean:o.meanCpu()},gpu:y.gpuTimes?.()??null,waterCalls:{...X6},contextLost:A6,contextRestored:E6,boot:Q6}},N6.setTier=(b6)=>{h6(b6),X7.reset()},N6.loseContext=async(b6=500)=>{let a6=y.gl.getContext().getExtension("WEBGL_lose_context");if(!a6)return!1;let U7=N6.frame;a6.loseContext(),await new Promise((w7)=>setTimeout(w7,b6)),a6.restoreContext();let F7=performance.now();while(performance.now()-F7<1e4)if(await new Promise((w7)=>setTimeout(w7,50)),!f&&N6.frame>U7+5)return!0;return!1};let L6=-1,z6=()=>{if(L6===e.length)return;let b6=e.length;L6=b6,h=!1,Promise.all(e).then(()=>{if(e.length===b6)h=!0;else z6()})},P6={frame:0,time:O.t,dt:0,alpha:1,events:z,frozen:D.freeze,paused:!1,width:1,height:1,dpr:1},B6=P6,I6=performance.now(),u6=0,S6=I6;function g6(){if(x(),A)A.step(L0);else if(P)T.step(L0,P.poll(O.t,O));if(O.run.phase==="summary")t();if(g(),D.replaydemo&&T.last&&T.last!==s){let b6=s=T.last;Q8(E?{...b6,name:D.replayName??"",daily:E}:{...b6,name:D.replayName??""}).then((a6)=>{N6.shareUrl=`${location.origin}${location.pathname}#r=${a6}`,console.log(`share ${N6.shareUrl}`)})}}function o6(b6,a6){let U7=typeof b6==="function"?b6:C9(b6),F7=0,w7=!1,Z6=Math.ceil(a6*60);while(!w7&&F7<Z6&&(P||A)&&O.run.phase!=="summary")g6(),F7++,w7=U7(O);if(x(),_=0,F7>0)z=[{type:"reset",t:O.t,reason:"teleport"},...O.events];return{hit:w7,t:O.t,runTime:O.run.runTime,ticks:F7,phase:O.run.phase}}if(D.until){let b6=o6(D.until,D.untilMax??60);console.log(`until=${D.until}: ${b6.hit?"hit":"MISSED"} at run time ${b6.runTime.toFixed(2)} s (t=${b6.t.toFixed(2)}, ${b6.phase})`),N6.until=b6}function i6(b6){requestAnimationFrame(i6);let a6=b6-I6,U7=Math.min(a6/1000,0.1);if(I6=b6,f)return;let F7=performance.now();if(U.sample=0,U.lipAt=0,v)v=!1,y.resize();z6();let w7=0,Z6=1;if(D.freeze){if(S>0)w7=L0}else if(!j){w7=(D.manual?$6>0?L0:0:U7)*D.timescale*O.timeScale,_+=w7;let p6=0,r6=d3.sim.maxSteps*Math.ceil(D.timescale);while(_>=L0&&p6<r6)g6(),_-=L0,p6++;if(_>=L0)_=0;Z6=_/L0}E9(r,O,D.freeze||j?1:Z6,q);let N7=y.gl.getDrawingBufferSize(qE);B6.frame=N6.frame,B6.time=q.t,B6.dt=w7,B6.alpha=Z6,B6.events=z,B6.paused=j,B6.dpr=y.gl.getPixelRatio(),B6.width=N7.x/B6.dpr,B6.height=N7.y/B6.dpr,R.updateUniforms(P6.time);for(let T6 of b)T6.update(q,P6);for(let T6 of m)T6.visible=!1;if(s6.update(q,P6),M7.update(q,P6),Y7.update(q,P6),y.render(P6,q.rider.pos),O6){let T6=performance.now();y.gl.getContext().readPixels(0,0,1,1,6408,5121,G6),C6=performance.now()-T6}if(z=[],N6.frame++,$6>0&&--$6===0){let T6=d;d=[];for(let p6 of T6)p6()}if(u6++,b6-S6>=1000)N6.fps=u6*1000/(b6-S6),u6=0,S6=b6;X6.sample=U.sample,X6.lipAt=U.lipAt;let m6=performance.now()-F7-C6;if(o.push(a6,m6),N6.perfLog?.push(a6,m6,C6),!Q6.firstFrame)Q6.firstFrame=b6;if(!j&&!D.freeze)X7.frame(a6);if(i){let T6=y.stats();i.update({fps:N6.fps,frame:N6.frame,stats:o,tier:X.tier,dpr:B6.dpr,width:N7.x,height:N7.y,adaptive:X7.status(),...T6,gpu:y.gpuTimes?.()??null,phase:`${q.run.phase} t=${q.t.toFixed(1)}`,extra:`water ${U.sample}/${U.lipAt}`})}if(D.freeze&&S>0)S--;else if(!N6.ready&&h){if(N6.ready=!0,!Q6.ready)Q6.ready=performance.now();j6?.remove(),_E();let T6=u;u=[];for(let p6 of T6)p6()}}requestAnimationFrame(i6)}function _E(){if(!document.querySelector('meta[name="skim-sw"]')||!("serviceWorker"in navigator))return;if(location.protocol!=="https:"&&location.hostname!=="localhost"&&location.hostname!=="127.0.0.1")return;navigator.serviceWorker.register("./sw.js").catch(()=>{})}PE().catch((D)=>{let $=String(D?.stack??D);console.error($),document.getElementById("boot")?.remove();let Y=document.getElementById("fatal");if(Y)Y.textContent=/WebGL2/i.test($)?`Skimline needs WebGL 2 (iOS 15+ Safari, current Chrome/Firefox/Edge).

`+$:$});

//# debugId=8F1B26B5B106B45464756E2164756E21
//# sourceMappingURL=chunk-63bcns3z.js.map
