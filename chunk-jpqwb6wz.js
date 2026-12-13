var WN="187";var ZN=0,q$=1,GN=2;var I2=1,EN=2,U0=3,B0=0,d3=1,P3=2,R5=0,d0=1,_$=2,P$=3,A$=4,u5=5;var K2=100,HN=101,UN=102,BN=103,CN=104,FN=200,Q5=201,ON=202,RN=203,qN=204,m5=205,_N=206,PN=207,AN=208,VN=209,IN=210,kN=211,TN=212,zN=213,SN=214,wN=0,jN=1,vN=2,V$=3,fN=4,yN=5,bN=6,hN=7,xN=0,gN=1,uN=2,k5=0,I$=1,k$=2,T$=3,c0=4,z$=5,n0=6,S$=7;var i0=301,C0=302,cD=303,nD=304,M2=1000,p5=1001,mN=1002,q5=1003,pN=1004;var o0=1005;var L3=1006,iD=1007;var c3=1008;var H3=1009,lN=1010,dN=1011,s0=1012,w$=1013,J2=1014,_5=1015,b3=1016,j$=1017,v$=1018,k2=1020,cN=35902,nN=35899,iN=1021,oN=1022,O3=1023,F0=1026,L2=1027,sN=1028,f$=1029,T2=1030,y$=1031;var b$=1033,oD=33776,sD=33777,aD=33778,rD=33779,h$=35840,x$=35841,g$=35842,u$=35843,m$=36196,p$=37492,l$=37496,d$=37488,c$=37489,tD=37490,n$=37491,i$=37808,o$=37809,s$=37810,a$=37811,r$=37812,t$=37813,e$=37814,DY=37815,$Y=37816,YY=37817,XY=37818,NY=37819,KY=37820,MY=37821,JY=36492,LY=36494,QY=36495,WY=36283,ZY=36284,eD=36285,GY=36286;var EY=0,aN=1,z2="",O0="srgb",HY="srgb-linear",UY="linear",M3="srgb";var rN=512,tN=513,eN=514,BY=515,D8=516,$8=517,CY=518,FY=519;var S2=35048;var OY="300 es",RY=2000;function dK(D){for(let $=D.length-1;$>=0;--$)if(D[$]>=65535)return!0;return!1}function cK(D){return ArrayBuffer.isView(D)&&!(D instanceof DataView)}function p0(D){return document.createElementNS("http://www.w3.org/1999/xhtml",D)}function Y8(){let D=p0("canvas");return D.style.display="block",D}var vX={},E0=null;function l0(...D){let $="THREE."+D.shift();if(E0)E0("log",$,...D);else console.log($,...D)}function X8(D){let $=D[0];if(typeof $==="string"&&$.startsWith("TSL:")){let Y=D[1];if(Y&&Y.isStackTrace)D[0]+=" "+Y.getLocation();else D[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return D}function P7(...D){D=X8(D);let $="THREE."+D.shift();if(E0)E0("warn",$,...D);else{let Y=D[0];if(Y&&Y.isStackTrace)console.warn(Y.getError($));else console.warn($,...D)}}function T7(...D){D=X8(D);let $="THREE."+D.shift();if(E0)E0("error",$,...D);else{let Y=D[0];if(Y&&Y.isStackTrace)console.error(Y.getError($));else console.error($,...D)}}function m0(...D){let $=D.join(" ");if($ in vX)return;vX[$]=!0,P7(...D)}function N8(D,$,Y){return new Promise(function(X,N){function K(){switch(D.clientWaitSync($,D.SYNC_FLUSH_COMMANDS_BIT,0)){case D.WAIT_FAILED:N();break;case D.TIMEOUT_EXPIRED:setTimeout(K,Y);break;default:X()}}setTimeout(K,Y)})}var K8={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class l5{addEventListener(D,$){if(this._listeners===void 0)this._listeners={};let Y=this._listeners;if(Y[D]===void 0)Y[D]=[];if(Y[D].indexOf($)===-1)Y[D].push($)}hasEventListener(D,$){let Y=this._listeners;if(Y===void 0)return!1;return Y[D]!==void 0&&Y[D].indexOf($)!==-1}removeEventListener(D,$){let Y=this._listeners;if(Y===void 0)return;let X=Y[D];if(X!==void 0){let N=X.indexOf($);if(N!==-1)X.splice(N,1)}}dispatchEvent(D){let $=this._listeners;if($===void 0)return;let Y=$[D.type];if(Y!==void 0){D.target=this;let X=Y.slice(0);for(let N=0,K=X.length;N<K;N++)X[N].call(this,D);D.target=null}}}var p3=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var r4=Math.PI/180,dD=180/Math.PI;function Q2(){let D=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Y=Math.random()*4294967295|0,X=Math.random()*4294967295|0;return(p3[D&255]+p3[D>>8&255]+p3[D>>16&255]+p3[D>>24&255]+"-"+p3[$&255]+p3[$>>8&255]+"-"+p3[$>>16&15|64]+p3[$>>24&255]+"-"+p3[Y&63|128]+p3[Y>>8&255]+"-"+p3[Y>>16&255]+p3[Y>>24&255]+p3[X&255]+p3[X>>8&255]+p3[X>>16&255]+p3[X>>24&255]).toLowerCase()}function s7(D,$,Y){return Math.max($,Math.min(Y,D))}function nK(D,$){return(D%$+$)%$}function t4(D,$,Y){return(1-Y)*D+Y*$}function M8(D){return Math.pow(2,Math.floor(Math.log(D)/Math.LN2))}function D4(D){switch(D.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function J8(D,$){if($.constructor===Float32Array)return D;let Y=D4($);if(Y===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(D/Y,-1)}function L8(D,$){if($.constructor===Float32Array)return D;let Y=D4($);if(Y===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(D*Y)}class v7{static{this.prototype.isVector2=!0}constructor(D=0,$=0){this.x=D,this.y=$}get width(){return this.x}set width(D){this.x=D}get height(){return this.y}set height(D){this.y=D}set(D,$){return this.x=D,this.y=$,this}setScalar(D){return this.x=D,this.y=D,this}setX(D){return this.x=D,this}setY(D){return this.y=D,this}setComponent(D,$){switch(D){case 0:this.x=$;break;case 1:this.y=$;break;default:throw Error("THREE.Vector2: index is out of range: "+D)}return this}getComponent(D){switch(D){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+D)}}clone(){return new this.constructor(this.x,this.y)}copy(D){return this.x=D.x,this.y=D.y,this}add(D){return this.x+=D.x,this.y+=D.y,this}addScalar(D){return this.x+=D,this.y+=D,this}addVectors(D,$){return this.x=D.x+$.x,this.y=D.y+$.y,this}addScaledVector(D,$){return this.x+=D.x*$,this.y+=D.y*$,this}sub(D){return this.x-=D.x,this.y-=D.y,this}subScalar(D){return this.x-=D,this.y-=D,this}subVectors(D,$){return this.x=D.x-$.x,this.y=D.y-$.y,this}multiply(D){return this.x*=D.x,this.y*=D.y,this}multiplyScalar(D){return this.x*=D,this.y*=D,this}divide(D){return this.x/=D.x,this.y/=D.y,this}divideScalar(D){return this.multiplyScalar(1/D)}applyMatrix3(D){let $=this.x,Y=this.y,X=D.elements;return this.x=X[0]*$+X[3]*Y+X[6],this.y=X[1]*$+X[4]*Y+X[7],this}min(D){return this.x=Math.min(this.x,D.x),this.y=Math.min(this.y,D.y),this}max(D){return this.x=Math.max(this.x,D.x),this.y=Math.max(this.y,D.y),this}clamp(D,$){return this.x=s7(this.x,D.x,$.x),this.y=s7(this.y,D.y,$.y),this}clampScalar(D,$){return this.x=s7(this.x,D,$),this.y=s7(this.y,D,$),this}clampLength(D,$){let Y=this.length();return this.divideScalar(Y||1).multiplyScalar(s7(Y,D,$))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(D){return this.x*D.x+this.y*D.y}cross(D){return this.x*D.y-this.y*D.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(D){let $=Math.sqrt(this.lengthSq()*D.lengthSq());if($===0)return Math.PI/2;let Y=this.dot(D)/$;return Math.acos(s7(Y,-1,1))}distanceTo(D){return Math.sqrt(this.distanceToSquared(D))}distanceToSquared(D){let $=this.x-D.x,Y=this.y-D.y;return $*$+Y*Y}manhattanDistanceTo(D){return Math.abs(this.x-D.x)+Math.abs(this.y-D.y)}setLength(D){return this.normalize().multiplyScalar(D)}lerp(D,$){return this.x+=(D.x-this.x)*$,this.y+=(D.y-this.y)*$,this}lerpVectors(D,$,Y){return this.x=D.x+($.x-D.x)*Y,this.y=D.y+($.y-D.y)*Y,this}equals(D){return D.x===this.x&&D.y===this.y}fromArray(D,$=0){return this.x=D[$],this.y=D[$+1],this}toArray(D=[],$=0){return D[$]=this.x,D[$+1]=this.y,D}fromBufferAttribute(D,$){return this.x=D.getX($),this.y=D.getY($),this}rotateAround(D,$){let Y=Math.cos($),X=Math.sin($),N=this.x-D.x,K=this.y-D.y;return this.x=N*Y-K*X+D.x,this.y=N*X+K*Y+D.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class N3{constructor(D=0,$=0,Y=0,X=1){this.isQuaternion=!0,this._x=D,this._y=$,this._z=Y,this._w=X}static slerpFlat(D,$,Y,X,N,K,M){let J=Y[X+0],L=Y[X+1],Q=Y[X+2],B=Y[X+3],Z=N[K+0],W=N[K+1],O=N[K+2],C=N[K+3];if(B!==C||J!==Z||L!==W||Q!==O){let R=J*Z+L*W+Q*O+B*C;if(R<0)Z=-Z,W=-W,O=-O,C=-C,R=-R;let G=1-M;if(R<0.9995){let E=Math.acos(R),q=Math.sin(E);G=Math.sin(G*E)/q,M=Math.sin(M*E)/q,J=J*G+Z*M,L=L*G+W*M,Q=Q*G+O*M,B=B*G+C*M}else{J=J*G+Z*M,L=L*G+W*M,Q=Q*G+O*M,B=B*G+C*M;let E=1/Math.sqrt(J*J+L*L+Q*Q+B*B);J*=E,L*=E,Q*=E,B*=E}}D[$]=J,D[$+1]=L,D[$+2]=Q,D[$+3]=B}static multiplyQuaternionsFlat(D,$,Y,X,N,K){let M=Y[X],J=Y[X+1],L=Y[X+2],Q=Y[X+3],B=N[K],Z=N[K+1],W=N[K+2],O=N[K+3];return D[$]=M*O+Q*B+J*W-L*Z,D[$+1]=J*O+Q*Z+L*B-M*W,D[$+2]=L*O+Q*W+M*Z-J*B,D[$+3]=Q*O-M*B-J*Z-L*W,D}get x(){return this._x}set x(D){this._x=D,this._onChangeCallback()}get y(){return this._y}set y(D){this._y=D,this._onChangeCallback()}get z(){return this._z}set z(D){this._z=D,this._onChangeCallback()}get w(){return this._w}set w(D){this._w=D,this._onChangeCallback()}set(D,$,Y,X){return this._x=D,this._y=$,this._z=Y,this._w=X,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(D){return this._x=D.x,this._y=D.y,this._z=D.z,this._w=D.w,this._onChangeCallback(),this}setFromEuler(D,$=!0){let{_x:Y,_y:X,_z:N,_order:K}=D,M=Math.cos,J=Math.sin,L=M(Y/2),Q=M(X/2),B=M(N/2),Z=J(Y/2),W=J(X/2),O=J(N/2);switch(K){case"XYZ":this._x=Z*Q*B+L*W*O,this._y=L*W*B-Z*Q*O,this._z=L*Q*O+Z*W*B,this._w=L*Q*B-Z*W*O;break;case"YXZ":this._x=Z*Q*B+L*W*O,this._y=L*W*B-Z*Q*O,this._z=L*Q*O-Z*W*B,this._w=L*Q*B+Z*W*O;break;case"ZXY":this._x=Z*Q*B-L*W*O,this._y=L*W*B+Z*Q*O,this._z=L*Q*O+Z*W*B,this._w=L*Q*B-Z*W*O;break;case"ZYX":this._x=Z*Q*B-L*W*O,this._y=L*W*B+Z*Q*O,this._z=L*Q*O-Z*W*B,this._w=L*Q*B+Z*W*O;break;case"YZX":this._x=Z*Q*B+L*W*O,this._y=L*W*B+Z*Q*O,this._z=L*Q*O-Z*W*B,this._w=L*Q*B-Z*W*O;break;case"XZY":this._x=Z*Q*B-L*W*O,this._y=L*W*B-Z*Q*O,this._z=L*Q*O+Z*W*B,this._w=L*Q*B+Z*W*O;break;default:P7("Quaternion: .setFromEuler() encountered an unknown order: "+K)}if($===!0)this._onChangeCallback();return this}setFromAxisAngle(D,$){let Y=$/2,X=Math.sin(Y);return this._x=D.x*X,this._y=D.y*X,this._z=D.z*X,this._w=Math.cos(Y),this._onChangeCallback(),this}setFromRotationMatrix(D){let $=D.elements,Y=$[0],X=$[4],N=$[8],K=$[1],M=$[5],J=$[9],L=$[2],Q=$[6],B=$[10],Z=Y+M+B;if(Z>0){let W=0.5/Math.sqrt(Z+1);this._w=0.25/W,this._x=(Q-J)*W,this._y=(N-L)*W,this._z=(K-X)*W}else if(Y>M&&Y>B){let W=2*Math.sqrt(1+Y-M-B);this._w=(Q-J)/W,this._x=0.25*W,this._y=(X+K)/W,this._z=(N+L)/W}else if(M>B){let W=2*Math.sqrt(1+M-Y-B);this._w=(N-L)/W,this._x=(X+K)/W,this._y=0.25*W,this._z=(J+Q)/W}else{let W=2*Math.sqrt(1+B-Y-M);this._w=(K-X)/W,this._x=(N+L)/W,this._y=(J+Q)/W,this._z=0.25*W}return this._onChangeCallback(),this}setFromUnitVectors(D,$){let Y=D.dot($)+1;if(Y<0.00000001)if(Y=0,Math.abs(D.x)>Math.abs(D.z))this._x=-D.y,this._y=D.x,this._z=0,this._w=Y;else this._x=0,this._y=-D.z,this._z=D.y,this._w=Y;else this._x=D.y*$.z-D.z*$.y,this._y=D.z*$.x-D.x*$.z,this._z=D.x*$.y-D.y*$.x,this._w=Y;return this.normalize()}angleTo(D){return 2*Math.acos(Math.abs(s7(this.dot(D),-1,1)))}rotateTowards(D,$){let Y=this.angleTo(D);if(Y===0)return this;let X=Math.min(1,$/Y);return this.slerp(D,X),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(D){return this._x*D._x+this._y*D._y+this._z*D._z+this._w*D._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let D=this.length();if(D===0)this._x=0,this._y=0,this._z=0,this._w=1;else D=1/D,this._x=this._x*D,this._y=this._y*D,this._z=this._z*D,this._w=this._w*D;return this._onChangeCallback(),this}multiply(D){return this.multiplyQuaternions(this,D)}premultiply(D){return this.multiplyQuaternions(D,this)}multiplyQuaternions(D,$){let{_x:Y,_y:X,_z:N,_w:K}=D,M=$._x,J=$._y,L=$._z,Q=$._w;return this._x=Y*Q+K*M+X*L-N*J,this._y=X*Q+K*J+N*M-Y*L,this._z=N*Q+K*L+Y*J-X*M,this._w=K*Q-Y*M-X*J-N*L,this._onChangeCallback(),this}slerp(D,$){let{_x:Y,_y:X,_z:N,_w:K}=D,M=this.dot(D);if(M<0)Y=-Y,X=-X,N=-N,K=-K,M=-M;let J=1-$;if(M<0.9995){let L=Math.acos(M),Q=Math.sin(L);J=Math.sin(J*L)/Q,$=Math.sin($*L)/Q,this._x=this._x*J+Y*$,this._y=this._y*J+X*$,this._z=this._z*J+N*$,this._w=this._w*J+K*$,this._onChangeCallback()}else this._x=this._x*J+Y*$,this._y=this._y*J+X*$,this._z=this._z*J+N*$,this._w=this._w*J+K*$,this.normalize();return this}slerpQuaternions(D,$,Y){return this.copy(D).slerp($,Y)}random(){let D=2*Math.PI*Math.random(),$=2*Math.PI*Math.random(),Y=Math.random(),X=Math.sqrt(1-Y),N=Math.sqrt(Y);return this.set(X*Math.sin(D),X*Math.cos(D),N*Math.sin($),N*Math.cos($))}equals(D){return D._x===this._x&&D._y===this._y&&D._z===this._z&&D._w===this._w}fromArray(D,$=0){return this._x=D[$],this._y=D[$+1],this._z=D[$+2],this._w=D[$+3],this._onChangeCallback(),this}toArray(D=[],$=0){return D[$]=this._x,D[$+1]=this._y,D[$+2]=this._z,D[$+3]=this._w,D}fromBufferAttribute(D,$){return this._x=D.getX($),this._y=D.getY($),this._z=D.getZ($),this._w=D.getW($),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(D){return this._onChangeCallback=D,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class i{static{this.prototype.isVector3=!0}constructor(D=0,$=0,Y=0){this.x=D,this.y=$,this.z=Y}set(D,$,Y){if(Y===void 0)Y=this.z;return this.x=D,this.y=$,this.z=Y,this}setScalar(D){return this.x=D,this.y=D,this.z=D,this}setX(D){return this.x=D,this}setY(D){return this.y=D,this}setZ(D){return this.z=D,this}setComponent(D,$){switch(D){case 0:this.x=$;break;case 1:this.y=$;break;case 2:this.z=$;break;default:throw Error("THREE.Vector3: index is out of range: "+D)}return this}getComponent(D){switch(D){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+D)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(D){return this.x=D.x,this.y=D.y,this.z=D.z,this}add(D){return this.x+=D.x,this.y+=D.y,this.z+=D.z,this}addScalar(D){return this.x+=D,this.y+=D,this.z+=D,this}addVectors(D,$){return this.x=D.x+$.x,this.y=D.y+$.y,this.z=D.z+$.z,this}addScaledVector(D,$){return this.x+=D.x*$,this.y+=D.y*$,this.z+=D.z*$,this}sub(D){return this.x-=D.x,this.y-=D.y,this.z-=D.z,this}subScalar(D){return this.x-=D,this.y-=D,this.z-=D,this}subVectors(D,$){return this.x=D.x-$.x,this.y=D.y-$.y,this.z=D.z-$.z,this}multiply(D){return this.x*=D.x,this.y*=D.y,this.z*=D.z,this}multiplyScalar(D){return this.x*=D,this.y*=D,this.z*=D,this}multiplyVectors(D,$){return this.x=D.x*$.x,this.y=D.y*$.y,this.z=D.z*$.z,this}applyEuler(D){return this.applyQuaternion(fX.setFromEuler(D))}applyAxisAngle(D,$){return this.applyQuaternion(fX.setFromAxisAngle(D,$))}applyMatrix3(D){let $=this.x,Y=this.y,X=this.z,N=D.elements;return this.x=N[0]*$+N[3]*Y+N[6]*X,this.y=N[1]*$+N[4]*Y+N[7]*X,this.z=N[2]*$+N[5]*Y+N[8]*X,this}applyNormalMatrix(D){return this.applyMatrix3(D).normalize()}applyMatrix4(D){let $=this.x,Y=this.y,X=this.z,N=D.elements,K=1/(N[3]*$+N[7]*Y+N[11]*X+N[15]);return this.x=(N[0]*$+N[4]*Y+N[8]*X+N[12])*K,this.y=(N[1]*$+N[5]*Y+N[9]*X+N[13])*K,this.z=(N[2]*$+N[6]*Y+N[10]*X+N[14])*K,this}applyQuaternion(D){let $=this.x,Y=this.y,X=this.z,N=D.x,K=D.y,M=D.z,J=D.w,L=2*(K*X-M*Y),Q=2*(M*$-N*X),B=2*(N*Y-K*$);return this.x=$+J*L+K*B-M*Q,this.y=Y+J*Q+M*L-N*B,this.z=X+J*B+N*Q-K*L,this}project(D){return this.applyMatrix4(D.matrixWorldInverse).applyMatrix4(D.projectionMatrix)}unproject(D){return this.applyMatrix4(D.projectionMatrixInverse).applyMatrix4(D.matrixWorld)}transformDirection(D){let $=this.x,Y=this.y,X=this.z,N=D.elements;return this.x=N[0]*$+N[4]*Y+N[8]*X,this.y=N[1]*$+N[5]*Y+N[9]*X,this.z=N[2]*$+N[6]*Y+N[10]*X,this.normalize()}divide(D){return this.x/=D.x,this.y/=D.y,this.z/=D.z,this}divideScalar(D){return this.multiplyScalar(1/D)}min(D){return this.x=Math.min(this.x,D.x),this.y=Math.min(this.y,D.y),this.z=Math.min(this.z,D.z),this}max(D){return this.x=Math.max(this.x,D.x),this.y=Math.max(this.y,D.y),this.z=Math.max(this.z,D.z),this}clamp(D,$){return this.x=s7(this.x,D.x,$.x),this.y=s7(this.y,D.y,$.y),this.z=s7(this.z,D.z,$.z),this}clampScalar(D,$){return this.x=s7(this.x,D,$),this.y=s7(this.y,D,$),this.z=s7(this.z,D,$),this}clampLength(D,$){let Y=this.length();return this.divideScalar(Y||1).multiplyScalar(s7(Y,D,$))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(D){return this.x*D.x+this.y*D.y+this.z*D.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(D){return this.normalize().multiplyScalar(D)}lerp(D,$){return this.x+=(D.x-this.x)*$,this.y+=(D.y-this.y)*$,this.z+=(D.z-this.z)*$,this}lerpVectors(D,$,Y){return this.x=D.x+($.x-D.x)*Y,this.y=D.y+($.y-D.y)*Y,this.z=D.z+($.z-D.z)*Y,this}cross(D){return this.crossVectors(this,D)}crossVectors(D,$){let{x:Y,y:X,z:N}=D,K=$.x,M=$.y,J=$.z;return this.x=X*J-N*M,this.y=N*K-Y*J,this.z=Y*M-X*K,this}projectOnVector(D){let $=D.lengthSq();if($===0)return this.set(0,0,0);let Y=D.dot(this)/$;return this.copy(D).multiplyScalar(Y)}projectOnPlane(D){return e4.copy(this).projectOnVector(D),this.sub(e4)}reflect(D){return this.sub(e4.copy(D).multiplyScalar(2*this.dot(D)))}angleTo(D){let $=Math.sqrt(this.lengthSq()*D.lengthSq());if($===0)return Math.PI/2;let Y=this.dot(D)/$;return Math.acos(s7(Y,-1,1))}distanceTo(D){return Math.sqrt(this.distanceToSquared(D))}distanceToSquared(D){let $=this.x-D.x,Y=this.y-D.y,X=this.z-D.z;return $*$+Y*Y+X*X}manhattanDistanceTo(D){return Math.abs(this.x-D.x)+Math.abs(this.y-D.y)+Math.abs(this.z-D.z)}setFromSpherical(D){return this.setFromSphericalCoords(D.radius,D.phi,D.theta)}setFromSphericalCoords(D,$,Y){let X=Math.sin($)*D;return this.x=X*Math.sin(Y),this.y=Math.cos($)*D,this.z=X*Math.cos(Y),this}setFromCylindrical(D){return this.setFromCylindricalCoords(D.radius,D.theta,D.y)}setFromCylindricalCoords(D,$,Y){return this.x=D*Math.sin($),this.y=Y,this.z=D*Math.cos($),this}setFromMatrixPosition(D){let $=D.elements;return this.x=$[12],this.y=$[13],this.z=$[14],this}setFromMatrixScale(D){let $=this.setFromMatrixColumn(D,0).length(),Y=this.setFromMatrixColumn(D,1).length(),X=this.setFromMatrixColumn(D,2).length();return this.x=$,this.y=Y,this.z=X,this}setFromMatrixColumn(D,$){return this.fromArray(D.elements,$*4)}setFromMatrix3Column(D,$){return this.fromArray(D.elements,$*3)}setFromEuler(D){return this.x=D._x,this.y=D._y,this.z=D._z,this}setFromColor(D){return this.x=D.r,this.y=D.g,this.z=D.b,this}equals(D){return D.x===this.x&&D.y===this.y&&D.z===this.z}fromArray(D,$=0){return this.x=D[$],this.y=D[$+1],this.z=D[$+2],this}toArray(D=[],$=0){return D[$]=this.x,D[$+1]=this.y,D[$+2]=this.z,D}fromBufferAttribute(D,$){return this.x=D.getX($),this.y=D.getY($),this.z=D.getZ($),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let D=Math.random()*Math.PI*2,$=Math.random()*2-1,Y=Math.sqrt(1-$*$);return this.x=Y*Math.cos(D),this.y=$,this.z=Y*Math.sin(D),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var e4=new i,fX=new N3;class f7{static{this.prototype.isMatrix3=!0}constructor(D,$,Y,X,N,K,M,J,L){if(this.elements=[1,0,0,0,1,0,0,0,1],D!==void 0)this.set(D,$,Y,X,N,K,M,J,L)}set(D,$,Y,X,N,K,M,J,L){let Q=this.elements;return Q[0]=D,Q[1]=X,Q[2]=M,Q[3]=$,Q[4]=N,Q[5]=J,Q[6]=Y,Q[7]=K,Q[8]=L,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(D){let $=this.elements,Y=D.elements;return $[0]=Y[0],$[1]=Y[1],$[2]=Y[2],$[3]=Y[3],$[4]=Y[4],$[5]=Y[5],$[6]=Y[6],$[7]=Y[7],$[8]=Y[8],this}extractBasis(D,$,Y){return D.setFromMatrix3Column(this,0),$.setFromMatrix3Column(this,1),Y.setFromMatrix3Column(this,2),this}setFromMatrix4(D){let $=D.elements;return this.set($[0],$[4],$[8],$[1],$[5],$[9],$[2],$[6],$[10]),this}multiply(D){return this.multiplyMatrices(this,D)}premultiply(D){return this.multiplyMatrices(D,this)}multiplyMatrices(D,$){let Y=D.elements,X=$.elements,N=this.elements,K=Y[0],M=Y[3],J=Y[6],L=Y[1],Q=Y[4],B=Y[7],Z=Y[2],W=Y[5],O=Y[8],C=X[0],R=X[3],G=X[6],E=X[1],q=X[4],F=X[7],U=X[2],A=X[5],P=X[8];return N[0]=K*C+M*E+J*U,N[3]=K*R+M*q+J*A,N[6]=K*G+M*F+J*P,N[1]=L*C+Q*E+B*U,N[4]=L*R+Q*q+B*A,N[7]=L*G+Q*F+B*P,N[2]=Z*C+W*E+O*U,N[5]=Z*R+W*q+O*A,N[8]=Z*G+W*F+O*P,this}multiplyScalar(D){let $=this.elements;return $[0]*=D,$[3]*=D,$[6]*=D,$[1]*=D,$[4]*=D,$[7]*=D,$[2]*=D,$[5]*=D,$[8]*=D,this}determinant(){let D=this.elements,$=D[0],Y=D[1],X=D[2],N=D[3],K=D[4],M=D[5],J=D[6],L=D[7],Q=D[8];return $*K*Q-$*M*L-Y*N*Q+Y*M*J+X*N*L-X*K*J}invert(){let D=this.elements,$=D[0],Y=D[1],X=D[2],N=D[3],K=D[4],M=D[5],J=D[6],L=D[7],Q=D[8],B=Q*K-M*L,Z=M*J-Q*N,W=L*N-K*J,O=$*B+Y*Z+X*W;if(O===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/O;return D[0]=B*C,D[1]=(X*L-Q*Y)*C,D[2]=(M*Y-X*K)*C,D[3]=Z*C,D[4]=(Q*$-X*J)*C,D[5]=(X*N-M*$)*C,D[6]=W*C,D[7]=(Y*J-L*$)*C,D[8]=(K*$-Y*N)*C,this}transpose(){let D,$=this.elements;return D=$[1],$[1]=$[3],$[3]=D,D=$[2],$[2]=$[6],$[6]=D,D=$[5],$[5]=$[7],$[7]=D,this}getNormalMatrix(D){return this.setFromMatrix4(D).invert().transpose()}transposeIntoArray(D){let $=this.elements;return D[0]=$[0],D[1]=$[3],D[2]=$[6],D[3]=$[1],D[4]=$[4],D[5]=$[7],D[6]=$[2],D[7]=$[5],D[8]=$[8],this}setUvTransform(D,$,Y,X,N,K,M){let J=Math.cos(N),L=Math.sin(N);return this.set(Y*J,Y*L,-Y*(J*K+L*M)+K+D,-X*L,X*J,-X*(-L*K+J*M)+M+$,0,0,1),this}scale(D,$){return m0("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(D$.makeScale(D,$)),this}rotate(D){return m0("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(D$.makeRotation(-D)),this}translate(D,$){return m0("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(D$.makeTranslation(D,$)),this}makeTranslation(D,$){if(D.isVector2)this.set(1,0,D.x,0,1,D.y,0,0,1);else this.set(1,0,D,0,1,$,0,0,1);return this}makeRotation(D){let $=Math.cos(D),Y=Math.sin(D);return this.set($,-Y,0,Y,$,0,0,0,1),this}makeScale(D,$){return this.set(D,0,0,0,$,0,0,0,1),this}equals(D){let $=this.elements,Y=D.elements;for(let X=0;X<9;X++)if($[X]!==Y[X])return!1;return!0}fromArray(D,$=0){for(let Y=0;Y<9;Y++)this.elements[Y]=D[Y+$];return this}toArray(D=[],$=0){let Y=this.elements;return D[$]=Y[0],D[$+1]=Y[1],D[$+2]=Y[2],D[$+3]=Y[3],D[$+4]=Y[4],D[$+5]=Y[5],D[$+6]=Y[6],D[$+7]=Y[7],D[$+8]=Y[8],D}clone(){return new this.constructor().fromArray(this.elements)}}var D$=new f7,yX=new f7().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),bX=new f7().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function iK(){let D={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(N,K,M){if(this.enabled===!1||K===M||!K||!M)return N;if(this.spaces[K].transfer==="srgb")N.r=x5(N.r),N.g=x5(N.g),N.b=x5(N.b);if(this.spaces[K].primaries!==this.spaces[M].primaries)N.applyMatrix3(this.spaces[K].toXYZ),N.applyMatrix3(this.spaces[M].fromXYZ);if(this.spaces[M].transfer==="srgb")N.r=G0(N.r),N.g=G0(N.g),N.b=G0(N.b);return N},workingToColorSpace:function(N,K){return this.convert(N,this.workingColorSpace,K)},colorSpaceToWorking:function(N,K){return this.convert(N,K,this.workingColorSpace)},getPrimaries:function(N){return this.spaces[N].primaries},getTransfer:function(N){if(N==="")return"linear";return this.spaces[N].transfer},getToneMappingMode:function(N){return this.spaces[N].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(N,K=this.workingColorSpace){return N.fromArray(this.spaces[K].luminanceCoefficients)},define:function(N){Object.assign(this.spaces,N)},_getMatrix:function(N,K,M){return N.copy(this.spaces[M].fromXYZ).multiply(this.spaces[K].toXYZ)},_getDrawingBufferColorSpace:function(N){return this.spaces[N].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(N=this.workingColorSpace){return this.spaces[N].workingColorSpaceConfig.unpackColorSpace}},$=[0.64,0.33,0.3,0.6,0.15,0.06],Y=[0.2126,0.7152,0.0722],X=[0.3127,0.329];return D.define({["srgb-linear"]:{primaries:$,whitePoint:X,transfer:"linear",toXYZ:yX,fromXYZ:bX,luminanceCoefficients:Y,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:$,whitePoint:X,transfer:"srgb",toXYZ:yX,fromXYZ:bX,luminanceCoefficients:Y,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),D}var c7=iK();function x5(D){return D<0.04045?D*0.0773993808:Math.pow(D*0.9478672986+0.0521327014,2.4)}function G0(D){return D<0.0031308?D*12.92:1.055*Math.pow(D,0.41666)-0.055}var t2;class qY{static getDataURL(D,$="image/png"){if(/^data:/i.test(D.src))return D.src;if(typeof HTMLCanvasElement>"u")return D.src;let Y;if(D instanceof HTMLCanvasElement)Y=D;else{if(t2===void 0)t2=p0("canvas");t2.width=D.width,t2.height=D.height;let X=t2.getContext("2d");if(D instanceof ImageData)X.putImageData(D,0,0);else X.drawImage(D,0,0,D.width,D.height);Y=t2}return Y.toDataURL($)}static sRGBToLinear(D){if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap){let $=p0("canvas");$.width=D.width,$.height=D.height;let Y=$.getContext("2d");Y.drawImage(D,0,0,D.width,D.height);let X=Y.getImageData(0,0,D.width,D.height),N=X.data;for(let K=0;K<N.length;K++)N[K]=x5(N[K]/255)*255;return Y.putImageData(X,0,0),$}else if(D.data){let $=D.data.slice(0);for(let Y=0;Y<$.length;Y++)if($ instanceof Uint8Array||$ instanceof Uint8ClampedArray)$[Y]=Math.floor(x5($[Y]/255)*255);else $[Y]=x5($[Y]);return{data:$,width:D.width,height:D.height}}else return P7("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),D}}var oK=0;class a0{constructor(D=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:oK++}),this.uuid=Q2(),this.data=D,this.dataReady=!0,this.version=0}getSize(D){let $=this.data;if(typeof HTMLVideoElement<"u"&&$ instanceof HTMLVideoElement)D.set($.videoWidth,$.videoHeight,0);else if(typeof VideoFrame<"u"&&$ instanceof VideoFrame)D.set($.displayWidth,$.displayHeight,0);else if($!==null)D.set($.width||0,$.height||0,$.depth||0);else D.set(0,0,0);return D}set needsUpdate(D){if(D===!0)this.version++}toJSON(D){let $=D===void 0||typeof D==="string";if(!$&&D.images[this.uuid]!==void 0)return D.images[this.uuid];let Y={uuid:this.uuid,url:""},X=this.data;if(X!==null){let N;if(Array.isArray(X)){N=[];for(let K=0,M=X.length;K<M;K++)if(X[K].isDataTexture)N.push($$(X[K].image));else N.push($$(X[K]))}else N=$$(X);Y.url=N}if(!$)D.images[this.uuid]=Y;return Y}}function $$(D){if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap)return qY.getDataURL(D);else if(D.data)return{data:Array.from(D.data),width:D.width,height:D.height,type:D.data.constructor.name};else return P7("Texture: Unable to serialize Texture."),{}}var sK=0,Y$=new i;class y3 extends l5{constructor(D=y3.DEFAULT_IMAGE,$=y3.DEFAULT_MAPPING,Y=1001,X=1001,N=1006,K=1008,M=1023,J=1009,L=y3.DEFAULT_ANISOTROPY,Q=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:sK++}),this.uuid=Q2(),this.name="",this.source=new a0(D),this.mipmaps=[],this.mapping=$,this.channel=0,this.wrapS=Y,this.wrapT=X,this.magFilter=N,this.minFilter=K,this.anisotropy=L,this.format=M,this.internalFormat=null,this.type=J,this.offset=new v7(0,0),this.repeat=new v7(1,1),this.center=new v7(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new f7,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=Q,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=D&&D.depth&&D.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Y$).x}get height(){return this.source.getSize(Y$).y}get depth(){return this.source.getSize(Y$).z}get image(){return this.source.data}set image(D){this.source.data=D}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(D,$){this.updateRanges.push({start:D,count:$})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(D){return this.name=D.name,this.source=D.source,this.mipmaps=D.mipmaps.slice(0),this.mapping=D.mapping,this.channel=D.channel,this.wrapS=D.wrapS,this.wrapT=D.wrapT,this.magFilter=D.magFilter,this.minFilter=D.minFilter,this.anisotropy=D.anisotropy,this.format=D.format,this.internalFormat=D.internalFormat,this.type=D.type,this.normalized=D.normalized,this.offset.copy(D.offset),this.repeat.copy(D.repeat),this.center.copy(D.center),this.rotation=D.rotation,this.matrixAutoUpdate=D.matrixAutoUpdate,this.matrix.copy(D.matrix),this.generateMipmaps=D.generateMipmaps,this.mipmapsAutoUpdate=D.mipmapsAutoUpdate,this.premultiplyAlpha=D.premultiplyAlpha,this.flipY=D.flipY,this.unpackAlignment=D.unpackAlignment,this.colorSpace=D.colorSpace,this.renderTarget=D.renderTarget,this.isRenderTargetTexture=D.isRenderTargetTexture,this.isPMREMTexture=D.isPMREMTexture,this.isArrayTexture=D.isArrayTexture,this.userData=JSON.parse(JSON.stringify(D.userData)),this.needsUpdate=!0,this}setValues(D){for(let $ in D){let Y=D[$];if(Y===void 0){P7(`Texture.setValues(): parameter '${$}' has value of undefined.`);continue}let X=this[$];if(X===void 0){P7(`Texture.setValues(): property '${$}' does not exist.`);continue}if(X&&Y&&(X.isVector2&&Y.isVector2))X.copy(Y);else if(X&&Y&&(X.isVector3&&Y.isVector3))X.copy(Y);else if(X&&Y&&(X.isMatrix3&&Y.isMatrix3))X.copy(Y);else this[$]=Y}}toJSON(D){let $=D===void 0||typeof D==="string";if(!$&&D.textures[this.uuid]!==void 0)return D.textures[this.uuid];let Y={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(D).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Y.userData=this.userData;if(!$)D.textures[this.uuid]=Y;return Y}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(D){if(this.mapping!==300)return D;if(D.applyMatrix3(this.matrix),D.x<0||D.x>1)switch(this.wrapS){case 1000:D.x=D.x-Math.floor(D.x);break;case 1001:D.x=D.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(D.x)%2)===1)D.x=Math.ceil(D.x)-D.x;else D.x=D.x-Math.floor(D.x);break}if(D.y<0||D.y>1)switch(this.wrapT){case 1000:D.y=D.y-Math.floor(D.y);break;case 1001:D.y=D.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(D.y)%2)===1)D.y=Math.ceil(D.y)-D.y;else D.y=D.y-Math.floor(D.y);break}if(this.flipY)D.y=1-D.y;return D}set needsUpdate(D){if(D===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(D){if(D===!0)this.pmremVersion++}}y3.DEFAULT_IMAGE=null;y3.DEFAULT_MAPPING=300;y3.DEFAULT_ANISOTROPY=1;class X3{static{this.prototype.isVector4=!0}constructor(D=0,$=0,Y=0,X=1){this.x=D,this.y=$,this.z=Y,this.w=X}get width(){return this.z}set width(D){this.z=D}get height(){return this.w}set height(D){this.w=D}set(D,$,Y,X){return this.x=D,this.y=$,this.z=Y,this.w=X,this}setScalar(D){return this.x=D,this.y=D,this.z=D,this.w=D,this}setX(D){return this.x=D,this}setY(D){return this.y=D,this}setZ(D){return this.z=D,this}setW(D){return this.w=D,this}setComponent(D,$){switch(D){case 0:this.x=$;break;case 1:this.y=$;break;case 2:this.z=$;break;case 3:this.w=$;break;default:throw Error("THREE.Vector4: index is out of range: "+D)}return this}getComponent(D){switch(D){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+D)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(D){return this.x=D.x,this.y=D.y,this.z=D.z,this.w=D.w!==void 0?D.w:1,this}add(D){return this.x+=D.x,this.y+=D.y,this.z+=D.z,this.w+=D.w,this}addScalar(D){return this.x+=D,this.y+=D,this.z+=D,this.w+=D,this}addVectors(D,$){return this.x=D.x+$.x,this.y=D.y+$.y,this.z=D.z+$.z,this.w=D.w+$.w,this}addScaledVector(D,$){return this.x+=D.x*$,this.y+=D.y*$,this.z+=D.z*$,this.w+=D.w*$,this}sub(D){return this.x-=D.x,this.y-=D.y,this.z-=D.z,this.w-=D.w,this}subScalar(D){return this.x-=D,this.y-=D,this.z-=D,this.w-=D,this}subVectors(D,$){return this.x=D.x-$.x,this.y=D.y-$.y,this.z=D.z-$.z,this.w=D.w-$.w,this}multiply(D){return this.x*=D.x,this.y*=D.y,this.z*=D.z,this.w*=D.w,this}multiplyScalar(D){return this.x*=D,this.y*=D,this.z*=D,this.w*=D,this}applyMatrix4(D){let $=this.x,Y=this.y,X=this.z,N=this.w,K=D.elements;return this.x=K[0]*$+K[4]*Y+K[8]*X+K[12]*N,this.y=K[1]*$+K[5]*Y+K[9]*X+K[13]*N,this.z=K[2]*$+K[6]*Y+K[10]*X+K[14]*N,this.w=K[3]*$+K[7]*Y+K[11]*X+K[15]*N,this}divide(D){return this.x/=D.x,this.y/=D.y,this.z/=D.z,this.w/=D.w,this}divideScalar(D){return this.multiplyScalar(1/D)}setAxisAngleFromQuaternion(D){this.w=2*Math.acos(D.w);let $=Math.sqrt(1-D.w*D.w);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=D.x/$,this.y=D.y/$,this.z=D.z/$;return this}setAxisAngleFromRotationMatrix(D){let $,Y,X,N,K=0.01,M=0.1,J=D.elements,L=J[0],Q=J[4],B=J[8],Z=J[1],W=J[5],O=J[9],C=J[2],R=J[6],G=J[10];if(Math.abs(Q-Z)<0.01&&Math.abs(B-C)<0.01&&Math.abs(O-R)<0.01){if(Math.abs(Q+Z)<0.1&&Math.abs(B+C)<0.1&&Math.abs(O+R)<0.1&&Math.abs(L+W+G-3)<0.1)return this.set(1,0,0,0),this;$=Math.PI;let q=(L+1)/2,F=(W+1)/2,U=(G+1)/2,A=(Q+Z)/4,P=(B+C)/4,H=(O+R)/4;if(q>F&&q>U)if(q<0.01)Y=0,X=0.707106781,N=0.707106781;else Y=Math.sqrt(q),X=A/Y,N=P/Y;else if(F>U)if(F<0.01)Y=0.707106781,X=0,N=0.707106781;else X=Math.sqrt(F),Y=A/X,N=H/X;else if(U<0.01)Y=0.707106781,X=0.707106781,N=0;else N=Math.sqrt(U),Y=P/N,X=H/N;return this.set(Y,X,N,$),this}let E=Math.sqrt((R-O)*(R-O)+(B-C)*(B-C)+(Z-Q)*(Z-Q));if(Math.abs(E)<0.001)E=1;return this.x=(R-O)/E,this.y=(B-C)/E,this.z=(Z-Q)/E,this.w=Math.acos((L+W+G-1)/2),this}setFromMatrixPosition(D){let $=D.elements;return this.x=$[12],this.y=$[13],this.z=$[14],this.w=$[15],this}min(D){return this.x=Math.min(this.x,D.x),this.y=Math.min(this.y,D.y),this.z=Math.min(this.z,D.z),this.w=Math.min(this.w,D.w),this}max(D){return this.x=Math.max(this.x,D.x),this.y=Math.max(this.y,D.y),this.z=Math.max(this.z,D.z),this.w=Math.max(this.w,D.w),this}clamp(D,$){return this.x=s7(this.x,D.x,$.x),this.y=s7(this.y,D.y,$.y),this.z=s7(this.z,D.z,$.z),this.w=s7(this.w,D.w,$.w),this}clampScalar(D,$){return this.x=s7(this.x,D,$),this.y=s7(this.y,D,$),this.z=s7(this.z,D,$),this.w=s7(this.w,D,$),this}clampLength(D,$){let Y=this.length();return this.divideScalar(Y||1).multiplyScalar(s7(Y,D,$))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(D){return this.x*D.x+this.y*D.y+this.z*D.z+this.w*D.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(D){return this.normalize().multiplyScalar(D)}lerp(D,$){return this.x+=(D.x-this.x)*$,this.y+=(D.y-this.y)*$,this.z+=(D.z-this.z)*$,this.w+=(D.w-this.w)*$,this}lerpVectors(D,$,Y){return this.x=D.x+($.x-D.x)*Y,this.y=D.y+($.y-D.y)*Y,this.z=D.z+($.z-D.z)*Y,this.w=D.w+($.w-D.w)*Y,this}equals(D){return D.x===this.x&&D.y===this.y&&D.z===this.z&&D.w===this.w}fromArray(D,$=0){return this.x=D[$],this.y=D[$+1],this.z=D[$+2],this.w=D[$+3],this}toArray(D=[],$=0){return D[$]=this.x,D[$+1]=this.y,D[$+2]=this.z,D[$+3]=this.w,D}fromBufferAttribute(D,$){return this.x=D.getX($),this.y=D.getY($),this.z=D.getZ($),this.w=D.getW($),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _Y extends l5{constructor(D=1,$=1,Y={}){super();Y=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},Y),this.isRenderTarget=!0,this.width=D,this.height=$,this.depth=Y.depth,this.scissor=new X3(0,0,D,$),this.scissorTest=!1,this.viewport=new X3(0,0,D,$),this.textures=[];let X=Y.count;for(let N=0;N<X;N++)this.textures[N]=new y3({width:D,height:$,depth:Y.depth}),this.textures[N].isRenderTargetTexture=!0,this.textures[N].renderTarget=this;this._setTextureOptions(Y),this.depthBuffer=Y.depthBuffer,this.stencilBuffer=Y.stencilBuffer,this.resolveColorBuffer=Y.resolveColorBuffer,this.resolveDepthBuffer=Y.resolveDepthBuffer,this.resolveStencilBuffer=Y.resolveStencilBuffer,this.storeMultisampledColorBuffer=Y.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=Y.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=Y.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=Y.depthTexture,this.samples=Y.samples,this.multiview=Y.multiview,this.useArrayDepthTexture=Y.useArrayDepthTexture}_setTextureOptions(D={}){let $={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(D.mapping!==void 0)$.mapping=D.mapping;if(D.wrapS!==void 0)$.wrapS=D.wrapS;if(D.wrapT!==void 0)$.wrapT=D.wrapT;if(D.wrapR!==void 0)$.wrapR=D.wrapR;if(D.magFilter!==void 0)$.magFilter=D.magFilter;if(D.minFilter!==void 0)$.minFilter=D.minFilter;if(D.format!==void 0)$.format=D.format;if(D.type!==void 0)$.type=D.type;if(D.anisotropy!==void 0)$.anisotropy=D.anisotropy;if(D.colorSpace!==void 0)$.colorSpace=D.colorSpace;if(D.flipY!==void 0)$.flipY=D.flipY;if(D.generateMipmaps!==void 0)$.generateMipmaps=D.generateMipmaps;if(D.mipmapsAutoUpdate!==void 0)$.mipmapsAutoUpdate=D.mipmapsAutoUpdate;if(D.internalFormat!==void 0)$.internalFormat=D.internalFormat;for(let Y=0;Y<this.textures.length;Y++)this.textures[Y].setValues($)}get texture(){return this.textures[0]}set texture(D){this.textures[0]=D}set depthTexture(D){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(D!==null&&D.renderTarget===null)D.renderTarget=this;this._depthTexture=D}get depthTexture(){return this._depthTexture}setSize(D,$,Y=1){if(this.width!==D||this.height!==$||this.depth!==Y){this.width=D,this.height=$,this.depth=Y;for(let X=0,N=this.textures.length;X<N;X++)if(this.textures[X].image.width=D,this.textures[X].image.height=$,this.textures[X].image.depth=Y,this.textures[X].isData3DTexture!==!0)this.textures[X].isArrayTexture=this.textures[X].image.depth>1;this.dispose()}this.viewport.set(0,0,D,$),this.scissor.set(0,0,D,$)}clone(){return new this.constructor().copy(this)}copy(D){this.width=D.width,this.height=D.height,this.depth=D.depth,this.scissor.copy(D.scissor),this.scissorTest=D.scissorTest,this.viewport.copy(D.viewport),this.textures.length=0;for(let $=0,Y=D.textures.length;$<Y;$++){this.textures[$]=D.textures[$].clone(),this.textures[$].isRenderTargetTexture=!0,this.textures[$].renderTarget=this;let X=Object.assign({},D.textures[$].image);this.textures[$].source=new a0(X)}if(this.depthBuffer=D.depthBuffer,this.stencilBuffer=D.stencilBuffer,this.resolveColorBuffer=D.resolveColorBuffer,this.resolveDepthBuffer=D.resolveDepthBuffer,this.resolveStencilBuffer=D.resolveStencilBuffer,this.storeMultisampledColorBuffer=D.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=D.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=D.storeMultisampledStencilBuffer,D.depthTexture!==null)if(D.depthTexture.renderTarget===D){let $=D.depthTexture.clone();$.renderTarget=null,this.depthTexture=$}else this.depthTexture=D.depthTexture;else this.depthTexture=null;return this.samples=D.samples,this.multiview=D.multiview,this.useArrayDepthTexture=D.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class U3 extends _Y{constructor(D=1,$=1,Y={}){super(D,$,Y);this.isWebGLRenderTarget=!0}}class $4 extends y3{constructor(D=null,$=1,Y=1,X=1){super(null);this.isDataArrayTexture=!0,this.image={data:D,width:$,height:Y,depth:X},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(D){return super.copy(D),this.wrapR=D.wrapR,this}addLayerUpdate(D){this.layerUpdates.add(D)}clearLayerUpdates(){this.layerUpdates.clear()}}class PY extends y3{constructor(D=null,$=1,Y=1,X=1){super(null);this.isData3DTexture=!0,this.image={data:D,width:$,height:Y,depth:X},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(D){return super.copy(D),this.wrapR=D.wrapR,this}}class A7{static{this.prototype.isMatrix4=!0}constructor(D,$,Y,X,N,K,M,J,L,Q,B,Z,W,O,C,R){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],D!==void 0)this.set(D,$,Y,X,N,K,M,J,L,Q,B,Z,W,O,C,R)}set(D,$,Y,X,N,K,M,J,L,Q,B,Z,W,O,C,R){let G=this.elements;return G[0]=D,G[4]=$,G[8]=Y,G[12]=X,G[1]=N,G[5]=K,G[9]=M,G[13]=J,G[2]=L,G[6]=Q,G[10]=B,G[14]=Z,G[3]=W,G[7]=O,G[11]=C,G[15]=R,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new A7().fromArray(this.elements)}copy(D){let $=this.elements,Y=D.elements;return $[0]=Y[0],$[1]=Y[1],$[2]=Y[2],$[3]=Y[3],$[4]=Y[4],$[5]=Y[5],$[6]=Y[6],$[7]=Y[7],$[8]=Y[8],$[9]=Y[9],$[10]=Y[10],$[11]=Y[11],$[12]=Y[12],$[13]=Y[13],$[14]=Y[14],$[15]=Y[15],this}copyPosition(D){let $=this.elements,Y=D.elements;return $[12]=Y[12],$[13]=Y[13],$[14]=Y[14],this}setFromMatrix3(D){let $=D.elements;return this.set($[0],$[3],$[6],0,$[1],$[4],$[7],0,$[2],$[5],$[8],0,0,0,0,1),this}extractBasis(D,$,Y){if(this.determinantAffine()===0)return D.set(1,0,0),$.set(0,1,0),Y.set(0,0,1),this;return D.setFromMatrixColumn(this,0),$.setFromMatrixColumn(this,1),Y.setFromMatrixColumn(this,2),this}makeBasis(D,$,Y){return this.set(D.x,$.x,Y.x,0,D.y,$.y,Y.y,0,D.z,$.z,Y.z,0,0,0,0,1),this}extractRotation(D){if(D.determinantAffine()===0)return this.identity();let $=this.elements,Y=D.elements,X=1/e2.setFromMatrixColumn(D,0).length(),N=1/e2.setFromMatrixColumn(D,1).length(),K=1/e2.setFromMatrixColumn(D,2).length();return $[0]=Y[0]*X,$[1]=Y[1]*X,$[2]=Y[2]*X,$[3]=0,$[4]=Y[4]*N,$[5]=Y[5]*N,$[6]=Y[6]*N,$[7]=0,$[8]=Y[8]*K,$[9]=Y[9]*K,$[10]=Y[10]*K,$[11]=0,$[12]=0,$[13]=0,$[14]=0,$[15]=1,this}makeRotationFromEuler(D){let $=this.elements,Y=D.x,X=D.y,N=D.z,K=Math.cos(Y),M=Math.sin(Y),J=Math.cos(X),L=Math.sin(X),Q=Math.cos(N),B=Math.sin(N);if(D.order==="XYZ"){let Z=K*Q,W=K*B,O=M*Q,C=M*B;$[0]=J*Q,$[4]=-J*B,$[8]=L,$[1]=W+O*L,$[5]=Z-C*L,$[9]=-M*J,$[2]=C-Z*L,$[6]=O+W*L,$[10]=K*J}else if(D.order==="YXZ"){let Z=J*Q,W=J*B,O=L*Q,C=L*B;$[0]=Z+C*M,$[4]=O*M-W,$[8]=K*L,$[1]=K*B,$[5]=K*Q,$[9]=-M,$[2]=W*M-O,$[6]=C+Z*M,$[10]=K*J}else if(D.order==="ZXY"){let Z=J*Q,W=J*B,O=L*Q,C=L*B;$[0]=Z-C*M,$[4]=-K*B,$[8]=O+W*M,$[1]=W+O*M,$[5]=K*Q,$[9]=C-Z*M,$[2]=-K*L,$[6]=M,$[10]=K*J}else if(D.order==="ZYX"){let Z=K*Q,W=K*B,O=M*Q,C=M*B;$[0]=J*Q,$[4]=O*L-W,$[8]=Z*L+C,$[1]=J*B,$[5]=C*L+Z,$[9]=W*L-O,$[2]=-L,$[6]=M*J,$[10]=K*J}else if(D.order==="YZX"){let Z=K*J,W=K*L,O=M*J,C=M*L;$[0]=J*Q,$[4]=C-Z*B,$[8]=O*B+W,$[1]=B,$[5]=K*Q,$[9]=-M*Q,$[2]=-L*Q,$[6]=W*B+O,$[10]=Z-C*B}else if(D.order==="XZY"){let Z=K*J,W=K*L,O=M*J,C=M*L;$[0]=J*Q,$[4]=-B,$[8]=L*Q,$[1]=Z*B+C,$[5]=K*Q,$[9]=W*B-O,$[2]=O*B-W,$[6]=M*Q,$[10]=C*B+Z}return $[3]=0,$[7]=0,$[11]=0,$[12]=0,$[13]=0,$[14]=0,$[15]=1,this}makeRotationFromQuaternion(D){return this.compose(aK,D,rK)}lookAt(D,$,Y){let X=this.elements;if(X5.subVectors(D,$),X5.lengthSq()===0)X5.z=1;if(X5.normalize(),e5.crossVectors(Y,X5),e5.lengthSq()===0){if(Math.abs(Y.z)===1)X5.x+=0.0001;else X5.z+=0.0001;X5.normalize(),e5.crossVectors(Y,X5)}return e5.normalize(),_D.crossVectors(X5,e5),X[0]=e5.x,X[4]=_D.x,X[8]=X5.x,X[1]=e5.y,X[5]=_D.y,X[9]=X5.y,X[2]=e5.z,X[6]=_D.z,X[10]=X5.z,this}multiply(D){return this.multiplyMatrices(this,D)}premultiply(D){return this.multiplyMatrices(D,this)}multiplyMatrices(D,$){let Y=D.elements,X=$.elements,N=this.elements,K=Y[0],M=Y[4],J=Y[8],L=Y[12],Q=Y[1],B=Y[5],Z=Y[9],W=Y[13],O=Y[2],C=Y[6],R=Y[10],G=Y[14],E=Y[3],q=Y[7],F=Y[11],U=Y[15],A=X[0],P=X[4],H=X[8],_=X[12],k=X[1],j=X[5],I=X[9],w=X[13],V=X[2],z=X[6],f=X[10],T=X[14],y=X[3],o=X[7],v=X[11],p=X[15];return N[0]=K*A+M*k+J*V+L*y,N[4]=K*P+M*j+J*z+L*o,N[8]=K*H+M*I+J*f+L*v,N[12]=K*_+M*w+J*T+L*p,N[1]=Q*A+B*k+Z*V+W*y,N[5]=Q*P+B*j+Z*z+W*o,N[9]=Q*H+B*I+Z*f+W*v,N[13]=Q*_+B*w+Z*T+W*p,N[2]=O*A+C*k+R*V+G*y,N[6]=O*P+C*j+R*z+G*o,N[10]=O*H+C*I+R*f+G*v,N[14]=O*_+C*w+R*T+G*p,N[3]=E*A+q*k+F*V+U*y,N[7]=E*P+q*j+F*z+U*o,N[11]=E*H+q*I+F*f+U*v,N[15]=E*_+q*w+F*T+U*p,this}multiplyScalar(D){let $=this.elements;return $[0]*=D,$[4]*=D,$[8]*=D,$[12]*=D,$[1]*=D,$[5]*=D,$[9]*=D,$[13]*=D,$[2]*=D,$[6]*=D,$[10]*=D,$[14]*=D,$[3]*=D,$[7]*=D,$[11]*=D,$[15]*=D,this}determinant(){let D=this.elements,$=D[0],Y=D[4],X=D[8],N=D[12],K=D[1],M=D[5],J=D[9],L=D[13],Q=D[2],B=D[6],Z=D[10],W=D[14],O=D[3],C=D[7],R=D[11],G=D[15],E=J*W-L*Z,q=M*W-L*B,F=M*Z-J*B,U=K*W-L*Q,A=K*Z-J*Q,P=K*B-M*Q;return $*(C*E-R*q+G*F)-Y*(O*E-R*U+G*A)+X*(O*q-C*U+G*P)-N*(O*F-C*A+R*P)}determinantAffine(){let D=this.elements,$=D[0],Y=D[4],X=D[8],N=D[1],K=D[5],M=D[9],J=D[2],L=D[6],Q=D[10];return $*(K*Q-M*L)-Y*(N*Q-M*J)+X*(N*L-K*J)}transpose(){let D=this.elements,$;return $=D[1],D[1]=D[4],D[4]=$,$=D[2],D[2]=D[8],D[8]=$,$=D[6],D[6]=D[9],D[9]=$,$=D[3],D[3]=D[12],D[12]=$,$=D[7],D[7]=D[13],D[13]=$,$=D[11],D[11]=D[14],D[14]=$,this}setPosition(D,$,Y){let X=this.elements;if(D.isVector3)X[12]=D.x,X[13]=D.y,X[14]=D.z;else X[12]=D,X[13]=$,X[14]=Y;return this}invert(){let D=this.elements,$=D[0],Y=D[1],X=D[2],N=D[3],K=D[4],M=D[5],J=D[6],L=D[7],Q=D[8],B=D[9],Z=D[10],W=D[11],O=D[12],C=D[13],R=D[14],G=D[15],E=$*M-Y*K,q=$*J-X*K,F=$*L-N*K,U=Y*J-X*M,A=Y*L-N*M,P=X*L-N*J,H=Q*C-B*O,_=Q*R-Z*O,k=Q*G-W*O,j=B*R-Z*C,I=B*G-W*C,w=Z*G-W*R,V=E*w-q*I+F*j+U*k-A*_+P*H;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/V;return D[0]=(M*w-J*I+L*j)*z,D[1]=(X*I-Y*w-N*j)*z,D[2]=(C*P-R*A+G*U)*z,D[3]=(Z*A-B*P-W*U)*z,D[4]=(J*k-K*w-L*_)*z,D[5]=($*w-X*k+N*_)*z,D[6]=(R*F-O*P-G*q)*z,D[7]=(Q*P-Z*F+W*q)*z,D[8]=(K*I-M*k+L*H)*z,D[9]=(Y*k-$*I-N*H)*z,D[10]=(O*A-C*F+G*E)*z,D[11]=(B*F-Q*A-W*E)*z,D[12]=(M*_-K*j-J*H)*z,D[13]=($*j-Y*_+X*H)*z,D[14]=(C*q-O*U-R*E)*z,D[15]=(Q*U-B*q+Z*E)*z,this}scale(D){let $=this.elements,Y=D.x,X=D.y,N=D.z;return $[0]*=Y,$[4]*=X,$[8]*=N,$[1]*=Y,$[5]*=X,$[9]*=N,$[2]*=Y,$[6]*=X,$[10]*=N,$[3]*=Y,$[7]*=X,$[11]*=N,this}getMaxScaleOnAxis(){let D=this.elements,$=D[0]*D[0]+D[1]*D[1]+D[2]*D[2],Y=D[4]*D[4]+D[5]*D[5]+D[6]*D[6],X=D[8]*D[8]+D[9]*D[9]+D[10]*D[10];return Math.sqrt(Math.max($,Y,X))}makeTranslation(D,$,Y){if(D.isVector3)this.set(1,0,0,D.x,0,1,0,D.y,0,0,1,D.z,0,0,0,1);else this.set(1,0,0,D,0,1,0,$,0,0,1,Y,0,0,0,1);return this}makeRotationX(D){let $=Math.cos(D),Y=Math.sin(D);return this.set(1,0,0,0,0,$,-Y,0,0,Y,$,0,0,0,0,1),this}makeRotationY(D){let $=Math.cos(D),Y=Math.sin(D);return this.set($,0,Y,0,0,1,0,0,-Y,0,$,0,0,0,0,1),this}makeRotationZ(D){let $=Math.cos(D),Y=Math.sin(D);return this.set($,-Y,0,0,Y,$,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(D,$){let Y=Math.cos($),X=Math.sin($),N=1-Y,K=D.x,M=D.y,J=D.z,L=N*K,Q=N*M;return this.set(L*K+Y,L*M-X*J,L*J+X*M,0,L*M+X*J,Q*M+Y,Q*J-X*K,0,L*J-X*M,Q*J+X*K,N*J*J+Y,0,0,0,0,1),this}makeScale(D,$,Y){return this.set(D,0,0,0,0,$,0,0,0,0,Y,0,0,0,0,1),this}makeShear(D,$,Y,X,N,K){return this.set(1,Y,N,0,D,1,K,0,$,X,1,0,0,0,0,1),this}compose(D,$,Y){let X=this.elements,N=$._x,K=$._y,M=$._z,J=$._w,L=N+N,Q=K+K,B=M+M,Z=N*L,W=N*Q,O=N*B,C=K*Q,R=K*B,G=M*B,E=J*L,q=J*Q,F=J*B,U=Y.x,A=Y.y,P=Y.z;return X[0]=(1-(C+G))*U,X[1]=(W+F)*U,X[2]=(O-q)*U,X[3]=0,X[4]=(W-F)*A,X[5]=(1-(Z+G))*A,X[6]=(R+E)*A,X[7]=0,X[8]=(O+q)*P,X[9]=(R-E)*P,X[10]=(1-(Z+C))*P,X[11]=0,X[12]=D.x,X[13]=D.y,X[14]=D.z,X[15]=1,this}decompose(D,$,Y){let X=this.elements;D.x=X[12],D.y=X[13],D.z=X[14];let N=this.determinantAffine();if(N===0)return Y.set(1,1,1),$.identity(),this;let K=e2.set(X[0],X[1],X[2]).length(),M=e2.set(X[4],X[5],X[6]).length(),J=e2.set(X[8],X[9],X[10]).length();if(N<0)K=-K;B5.copy(this);let L=1/K,Q=1/M,B=1/J;return B5.elements[0]*=L,B5.elements[1]*=L,B5.elements[2]*=L,B5.elements[4]*=Q,B5.elements[5]*=Q,B5.elements[6]*=Q,B5.elements[8]*=B,B5.elements[9]*=B,B5.elements[10]*=B,$.setFromRotationMatrix(B5),Y.x=K,Y.y=M,Y.z=J,this}makePerspective(D,$,Y,X,N,K,M=2000,J=!1){let L=this.elements,Q=2*N/($-D),B=2*N/(Y-X),Z=($+D)/($-D),W=(Y+X)/(Y-X),O,C;if(J)O=N/(K-N),C=K*N/(K-N);else if(M===2000)O=-(K+N)/(K-N),C=-2*K*N/(K-N);else if(M===2001)O=-K/(K-N),C=-K*N/(K-N);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+M);return L[0]=Q,L[4]=0,L[8]=Z,L[12]=0,L[1]=0,L[5]=B,L[9]=W,L[13]=0,L[2]=0,L[6]=0,L[10]=O,L[14]=C,L[3]=0,L[7]=0,L[11]=-1,L[15]=0,this}makeOrthographic(D,$,Y,X,N,K,M=2000,J=!1){let L=this.elements,Q=2/($-D),B=2/(Y-X),Z=-($+D)/($-D),W=-(Y+X)/(Y-X),O,C;if(J)O=1/(K-N),C=K/(K-N);else if(M===2000)O=-2/(K-N),C=-(K+N)/(K-N);else if(M===2001)O=-1/(K-N),C=-N/(K-N);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+M);return L[0]=Q,L[4]=0,L[8]=0,L[12]=Z,L[1]=0,L[5]=B,L[9]=0,L[13]=W,L[2]=0,L[6]=0,L[10]=O,L[14]=C,L[3]=0,L[7]=0,L[11]=0,L[15]=1,this}equals(D){let $=this.elements,Y=D.elements;for(let X=0;X<16;X++)if($[X]!==Y[X])return!1;return!0}fromArray(D,$=0){for(let Y=0;Y<16;Y++)this.elements[Y]=D[Y+$];return this}toArray(D=[],$=0){let Y=this.elements;return D[$]=Y[0],D[$+1]=Y[1],D[$+2]=Y[2],D[$+3]=Y[3],D[$+4]=Y[4],D[$+5]=Y[5],D[$+6]=Y[6],D[$+7]=Y[7],D[$+8]=Y[8],D[$+9]=Y[9],D[$+10]=Y[10],D[$+11]=Y[11],D[$+12]=Y[12],D[$+13]=Y[13],D[$+14]=Y[14],D[$+15]=Y[15],D}}var e2=new i,B5=new A7,aK=new i(0,0,0),rK=new i(1,1,1),e5=new i,_D=new i,X5=new i,hX=new A7,xX=new N3;class O5{constructor(D=0,$=0,Y=0,X=O5.DEFAULT_ORDER){this.isEuler=!0,this._x=D,this._y=$,this._z=Y,this._order=X}get x(){return this._x}set x(D){this._x=D,this._onChangeCallback()}get y(){return this._y}set y(D){this._y=D,this._onChangeCallback()}get z(){return this._z}set z(D){this._z=D,this._onChangeCallback()}get order(){return this._order}set order(D){this._order=D,this._onChangeCallback()}set(D,$,Y,X=this._order){return this._x=D,this._y=$,this._z=Y,this._order=X,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(D){return this._x=D._x,this._y=D._y,this._z=D._z,this._order=D._order,this._onChangeCallback(),this}setFromRotationMatrix(D,$=this._order,Y=!0){let X=D.elements,N=X[0],K=X[4],M=X[8],J=X[1],L=X[5],Q=X[9],B=X[2],Z=X[6],W=X[10];switch($){case"XYZ":if(this._y=Math.asin(s7(M,-1,1)),Math.abs(M)<0.9999999)this._x=Math.atan2(-Q,W),this._z=Math.atan2(-K,N);else this._x=Math.atan2(Z,L),this._z=0;break;case"YXZ":if(this._x=Math.asin(-s7(Q,-1,1)),Math.abs(Q)<0.9999999)this._y=Math.atan2(M,W),this._z=Math.atan2(J,L);else this._y=Math.atan2(-B,N),this._z=0;break;case"ZXY":if(this._x=Math.asin(s7(Z,-1,1)),Math.abs(Z)<0.9999999)this._y=Math.atan2(-B,W),this._z=Math.atan2(-K,L);else this._y=0,this._z=Math.atan2(J,N);break;case"ZYX":if(this._y=Math.asin(-s7(B,-1,1)),Math.abs(B)<0.9999999)this._x=Math.atan2(Z,W),this._z=Math.atan2(J,N);else this._x=0,this._z=Math.atan2(-K,L);break;case"YZX":if(this._z=Math.asin(s7(J,-1,1)),Math.abs(J)<0.9999999)this._x=Math.atan2(-Q,L),this._y=Math.atan2(-B,N);else this._x=0,this._y=Math.atan2(M,W);break;case"XZY":if(this._z=Math.asin(-s7(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(Z,L),this._y=Math.atan2(M,N);else this._x=Math.atan2(-Q,W),this._y=0;break;default:P7("Euler: .setFromRotationMatrix() encountered an unknown order: "+$)}if(this._order=$,Y===!0)this._onChangeCallback();return this}setFromQuaternion(D,$,Y){return hX.makeRotationFromQuaternion(D),this.setFromRotationMatrix(hX,$,Y)}setFromVector3(D,$=this._order){return this.set(D.x,D.y,D.z,$)}reorder(D){return xX.setFromEuler(this),this.setFromQuaternion(xX,D)}equals(D){return D._x===this._x&&D._y===this._y&&D._z===this._z&&D._order===this._order}fromArray(D){if(this._x=D[0],this._y=D[1],this._z=D[2],D[3]!==void 0)this._order=D[3];return this._onChangeCallback(),this}toArray(D=[],$=0){return D[$]=this._x,D[$+1]=this._y,D[$+2]=this._z,D[$+3]=this._order,D}_onChange(D){return this._onChangeCallback=D,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}O5.DEFAULT_ORDER="XYZ";class Y4{constructor(){this.mask=1}set(D){this.mask=(1<<D|0)>>>0}enable(D){this.mask|=1<<D|0}enableAll(){this.mask=-1}toggle(D){this.mask^=1<<D|0}disable(D){this.mask&=~(1<<D|0)}disableAll(){this.mask=0}test(D){return(this.mask&D.mask)!==0}isEnabled(D){return(this.mask&(1<<D|0))!==0}}var tK=0,gX=new i,D0=new N3,v5=new A7,PD=new i,f0=new i,eK=new i,D9=new N3,uX=new i(1,0,0),mX=new i(0,1,0),pX=new i(0,0,1),lX={type:"added"},$9={type:"removed"},$0={type:"childadded",child:null},X$={type:"childremoved",child:null};class _3 extends l5{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:tK++}),this.uuid=Q2(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_3.DEFAULT_UP.clone();let D=new i,$=new O5,Y=new N3,X=new i(1,1,1);function N(){Y.setFromEuler($,!1)}function K(){$.setFromQuaternion(Y,void 0,!1)}$._onChange(N),Y._onChange(K),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:D},rotation:{configurable:!0,enumerable:!0,value:$},quaternion:{configurable:!0,enumerable:!0,value:Y},scale:{configurable:!0,enumerable:!0,value:X},modelViewMatrix:{value:new A7},normalMatrix:{value:new f7}}),this.matrix=new A7,this.matrixWorld=new A7,this.matrixAutoUpdate=_3.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_3.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Y4,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(D){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(D),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(D){return this.quaternion.premultiply(D),this}setRotationFromAxisAngle(D,$){this.quaternion.setFromAxisAngle(D,$)}setRotationFromEuler(D){this.quaternion.setFromEuler(D,!0)}setRotationFromMatrix(D){this.quaternion.setFromRotationMatrix(D)}setRotationFromQuaternion(D){this.quaternion.copy(D)}rotateOnAxis(D,$){return D0.setFromAxisAngle(D,$),this.quaternion.multiply(D0),this}rotateOnWorldAxis(D,$){return D0.setFromAxisAngle(D,$),this.quaternion.premultiply(D0),this}rotateX(D){return this.rotateOnAxis(uX,D)}rotateY(D){return this.rotateOnAxis(mX,D)}rotateZ(D){return this.rotateOnAxis(pX,D)}translateOnAxis(D,$){return gX.copy(D).applyQuaternion(this.quaternion),this.position.add(gX.multiplyScalar($)),this}translateX(D){return this.translateOnAxis(uX,D)}translateY(D){return this.translateOnAxis(mX,D)}translateZ(D){return this.translateOnAxis(pX,D)}localToWorld(D){return this.updateWorldMatrix(!0,!1),D.applyMatrix4(this.matrixWorld)}worldToLocal(D){return this.updateWorldMatrix(!0,!1),D.applyMatrix4(v5.copy(this.matrixWorld).invert())}lookAt(D,$,Y){if(D.isVector3)PD.copy(D);else PD.set(D,$,Y);let X=this.parent;if(this.updateWorldMatrix(!0,!1),f0.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)v5.lookAt(f0,PD,this.up);else v5.lookAt(PD,f0,this.up);if(this.quaternion.setFromRotationMatrix(v5),X)v5.extractRotation(X.matrixWorld),D0.setFromRotationMatrix(v5),this.quaternion.premultiply(D0.invert())}add(D){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.add(arguments[$]);return this}if(D===this)return T7("Object3D.add: object can't be added as a child of itself.",D),this;if(D&&D.isObject3D)D.removeFromParent(),D.parent=this,this.children.push(D),D.dispatchEvent(lX),$0.child=D,this.dispatchEvent($0),$0.child=null;else T7("Object3D.add: object not an instance of THREE.Object3D.",D);return this}remove(D){if(arguments.length>1){for(let Y=0;Y<arguments.length;Y++)this.remove(arguments[Y]);return this}let $=this.children.indexOf(D);if($!==-1)D.parent=null,this.children.splice($,1),D.dispatchEvent($9),X$.child=D,this.dispatchEvent(X$),X$.child=null;return this}removeFromParent(){let D=this.parent;if(D!==null)D.remove(this);return this}clear(){return this.remove(...this.children)}attach(D){if(this.updateWorldMatrix(!0,!1),v5.copy(this.matrixWorld).invert(),D.parent!==null)D.parent.updateWorldMatrix(!0,!1),v5.multiply(D.parent.matrixWorld);return D.applyMatrix4(v5),D.removeFromParent(),D.parent=this,this.children.push(D),D.updateWorldMatrix(!1,!0),D.dispatchEvent(lX),$0.child=D,this.dispatchEvent($0),$0.child=null,this}getObjectById(D){return this.getObjectByProperty("id",D)}getObjectByName(D){return this.getObjectByProperty("name",D)}getObjectByProperty(D,$){if(this[D]===$)return this;for(let Y=0,X=this.children.length;Y<X;Y++){let K=this.children[Y].getObjectByProperty(D,$);if(K!==void 0)return K}return}getObjectsByProperty(D,$,Y=[]){if(this[D]===$)Y.push(this);let X=this.children;for(let N=0,K=X.length;N<K;N++)X[N].getObjectsByProperty(D,$,Y);return Y}getWorldPosition(D){return this.updateWorldMatrix(!0,!1),D.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(D){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(f0,D,eK),D}getWorldScale(D){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(f0,D9,D),D}getWorldDirection(D){this.updateWorldMatrix(!0,!1);let $=this.matrixWorld.elements;return D.set($[8],$[9],$[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(D){D(this);let $=this.children;for(let Y=0,X=$.length;Y<X;Y++)$[Y].traverse(D)}traverseVisible(D){if(this.visible===!1)return;D(this);let $=this.children;for(let Y=0,X=$.length;Y<X;Y++)$[Y].traverseVisible(D)}traverseAncestors(D){let $=this.parent;if($!==null)D($),$.traverseAncestors(D)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let D=this.pivot;if(D!==null){let{x:$,y:Y,z:X}=D,N=this.matrix.elements;N[12]+=$-N[0]*$-N[4]*Y-N[8]*X,N[13]+=Y-N[1]*$-N[5]*Y-N[9]*X,N[14]+=X-N[2]*$-N[6]*Y-N[10]*X}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(D){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||D){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,D=!0}let $=this.children;for(let Y=0,X=$.length;Y<X;Y++)$[Y].updateMatrixWorld(D)}updateWorldMatrix(D,$,Y=!1){let X=this.parent;if(D===!0&&X!==null)X.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||Y){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,Y=!0}if($===!0){let N=this.children;for(let K=0,M=N.length;K<M;K++)N[K].updateWorldMatrix(!1,!0,Y)}}toJSON(D){let $=D===void 0||typeof D==="string",Y={};if($)D={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Y.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let X={};if(X.uuid=this.uuid,X.type=this.type,X.name=this.name,X.castShadow=this.castShadow,X.receiveShadow=this.receiveShadow,X.visible=this.visible,X.frustumCulled=this.frustumCulled,X.renderOrder=this.renderOrder,X.static=this.static,X.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)X.userData=this.userData;if(X.layers=this.layers.mask,X.matrix=this.matrix.toArray(),X.up=this.up.toArray(),this.pivot!==null)X.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)X.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)X.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(X.type="InstancedMesh",X.count=this.count,X.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)X.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(X.type="BatchedMesh",X.perObjectFrustumCulled=this.perObjectFrustumCulled,X.sortObjects=this.sortObjects,X.drawRanges=this._drawRanges,X.reservedRanges=this._reservedRanges,X.geometryInfo=this._geometryInfo.map((M)=>({...M,boundingBox:M.boundingBox?M.boundingBox.toJSON():void 0,boundingSphere:M.boundingSphere?M.boundingSphere.toJSON():void 0})),X.instanceInfo=this._instanceInfo.map((M)=>({...M})),X.availableInstanceIds=this._availableInstanceIds.slice(),X.availableGeometryIds=this._availableGeometryIds.slice(),X.nextIndexStart=this._nextIndexStart,X.nextVertexStart=this._nextVertexStart,X.geometryCount=this._geometryCount,X.maxInstanceCount=this._maxInstanceCount,X.maxVertexCount=this._maxVertexCount,X.maxIndexCount=this._maxIndexCount,X.geometryInitialized=this._geometryInitialized,X.matricesTexture=this._matricesTexture.toJSON(D),X.indirectTexture=this._indirectTexture.toJSON(D),this._colorsTexture!==null)X.colorsTexture=this._colorsTexture.toJSON(D);if(this.boundingSphere!==null)X.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)X.boundingBox=this.boundingBox.toJSON()}function N(M,J){if(M[J.uuid]===void 0)M[J.uuid]=J.toJSON(D);return J.uuid}if(this.isScene){if(this.background){if(this.background.isColor)X.background=this.background.toJSON();else if(this.background.isTexture)X.background=this.background.toJSON(D).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)X.environment=this.environment.toJSON(D).uuid}else if(this.isMesh||this.isLine||this.isPoints){X.geometry=N(D.geometries,this.geometry);let M=this.geometry.parameters;if(M!==void 0&&M.shapes!==void 0){let J=M.shapes;if(Array.isArray(J))for(let L=0,Q=J.length;L<Q;L++){let B=J[L];N(D.shapes,B)}else N(D.shapes,J)}}if(this.isSkinnedMesh){if(X.bindMode=this.bindMode,X.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)N(D.skeletons,this.skeleton),X.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let M=[];for(let J=0,L=this.material.length;J<L;J++)M.push(N(D.materials,this.material[J]));X.material=M}else X.material=N(D.materials,this.material);if(this.children.length>0){X.children=[];for(let M=0;M<this.children.length;M++)X.children.push(this.children[M].toJSON(D).object)}if(this.animations.length>0){X.animations=[];for(let M=0;M<this.animations.length;M++){let J=this.animations[M];X.animations.push(N(D.animations,J))}}if($){let M=K(D.geometries),J=K(D.materials),L=K(D.textures),Q=K(D.images),B=K(D.shapes),Z=K(D.skeletons),W=K(D.animations),O=K(D.nodes);if(M.length>0)Y.geometries=M;if(J.length>0)Y.materials=J;if(L.length>0)Y.textures=L;if(Q.length>0)Y.images=Q;if(B.length>0)Y.shapes=B;if(Z.length>0)Y.skeletons=Z;if(W.length>0)Y.animations=W;if(O.length>0)Y.nodes=O}return Y.object=X,Y;function K(M){let J=[];for(let L in M){let Q=M[L];delete Q.metadata,J.push(Q)}return J}}clone(D){return new this.constructor().copy(this,D)}copy(D,$=!0){if(this.name=D.name,this.up.copy(D.up),this.position.copy(D.position),this.rotation.order=D.rotation.order,this.quaternion.copy(D.quaternion),this.scale.copy(D.scale),this.pivot=D.pivot!==null?D.pivot.clone():null,this.matrix.copy(D.matrix),this.matrixWorld.copy(D.matrixWorld),this.matrixAutoUpdate=D.matrixAutoUpdate,this.matrixWorldAutoUpdate=D.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=D.matrixWorldNeedsUpdate,this.layers.mask=D.layers.mask,this.visible=D.visible,this.castShadow=D.castShadow,this.receiveShadow=D.receiveShadow,this.frustumCulled=D.frustumCulled,this.renderOrder=D.renderOrder,this.static=D.static,this.animations=D.animations.slice(),this.userData=JSON.parse(JSON.stringify(D.userData)),$===!0)for(let Y=0;Y<D.children.length;Y++){let X=D.children[Y];this.add(X.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}_3.DEFAULT_UP=new i(0,1,0);_3.DEFAULT_MATRIX_AUTO_UPDATE=!0;_3.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class N2 extends _3{constructor(){super();this.isGroup=!0,this.type="Group"}}var Y9={type:"move"};class r0{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new N2,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new N2,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new i,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new i;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new N2,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new i,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new i,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(D){if(this._targetRay!==null)this._targetRay.dispatchEvent(D);if(this._grip!==null)this._grip.dispatchEvent(D);if(this._hand!==null)this._hand.dispatchEvent(D);return this}connect(D){if(D&&D.hand){let $=this._hand;if($)for(let Y of D.hand.values())this._getHandJoint($,Y)}return this.dispatchEvent({type:"connected",data:D}),this}disconnect(D){if(this.dispatchEvent({type:"disconnected",data:D}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(D,$,Y){let X=null,N=null,K=null,M=this._targetRay,J=this._grip,L=this._hand;if(D&&$.session.visibilityState!=="visible-blurred"){if(L&&D.hand){K=!0;for(let C of D.hand.values()){let R=$.getJointPose(C,Y),G=this._getHandJoint(L,C);if(R!==null)G.matrix.fromArray(R.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.matrixWorldNeedsUpdate=!0,G.jointRadius=R.radius;G.visible=R!==null}let Q=L.joints["index-finger-tip"],B=L.joints["thumb-tip"],Z=Q.position.distanceTo(B.position),W=0.02,O=0.005;if(L.inputState.pinching&&Z>W+O)L.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:D.handedness,target:this});else if(!L.inputState.pinching&&Z<=W-O)L.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:D.handedness,target:this})}else if(J!==null&&D.gripSpace){if(N=$.getPose(D.gripSpace,Y),N!==null){if(J.matrix.fromArray(N.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.matrixWorldNeedsUpdate=!0,N.linearVelocity)J.hasLinearVelocity=!0,J.linearVelocity.copy(N.linearVelocity);else J.hasLinearVelocity=!1;if(N.angularVelocity)J.hasAngularVelocity=!0,J.angularVelocity.copy(N.angularVelocity);else J.hasAngularVelocity=!1;if(J.eventsEnabled)J.dispatchEvent({type:"gripUpdated",data:D,target:this})}}if(M!==null){if(X=$.getPose(D.targetRaySpace,Y),X===null&&N!==null)X=N;if(X!==null){if(M.matrix.fromArray(X.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.matrixWorldNeedsUpdate=!0,X.linearVelocity)M.hasLinearVelocity=!0,M.linearVelocity.copy(X.linearVelocity);else M.hasLinearVelocity=!1;if(X.angularVelocity)M.hasAngularVelocity=!0,M.angularVelocity.copy(X.angularVelocity);else M.hasAngularVelocity=!1;this.dispatchEvent(Y9)}}}if(M!==null)M.visible=X!==null;if(J!==null)J.visible=N!==null;if(L!==null)L.visible=K!==null;return this}_getHandJoint(D,$){if(D.joints[$.jointName]===void 0){let Y=new N2;Y.matrixAutoUpdate=!1,Y.visible=!1,D.joints[$.jointName]=Y,D.add(Y)}return D.joints[$.jointName]}}var Q8={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},D2={h:0,s:0,l:0},AD={h:0,s:0,l:0};function N$(D,$,Y){if(Y<0)Y+=1;if(Y>1)Y-=1;if(Y<0.16666666666666666)return D+($-D)*6*Y;if(Y<0.5)return $;if(Y<0.6666666666666666)return D+($-D)*6*(0.6666666666666666-Y);return D}class O7{constructor(D,$,Y){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(D,$,Y)}set(D,$,Y){if($===void 0&&Y===void 0){let X=D;if(X&&X.isColor)this.copy(X);else if(typeof X==="number")this.setHex(X);else if(typeof X==="string")this.setStyle(X)}else this.setRGB(D,$,Y);return this}setScalar(D){return this.r=D,this.g=D,this.b=D,this}setHex(D,$="srgb"){return D=Math.floor(D),this.r=(D>>16&255)/255,this.g=(D>>8&255)/255,this.b=(D&255)/255,c7.colorSpaceToWorking(this,$),this}setRGB(D,$,Y,X=c7.workingColorSpace){return this.r=D,this.g=$,this.b=Y,c7.colorSpaceToWorking(this,X),this}setHSL(D,$,Y,X=c7.workingColorSpace){if(D=nK(D,1),$=s7($,0,1),Y=s7(Y,0,1),$===0)this.r=this.g=this.b=Y;else{let N=Y<=0.5?Y*(1+$):Y+$-Y*$,K=2*Y-N;this.r=N$(K,N,D+0.3333333333333333),this.g=N$(K,N,D),this.b=N$(K,N,D-0.3333333333333333)}return c7.colorSpaceToWorking(this,X),this}setStyle(D,$="srgb"){function Y(N){if(N===void 0)return;if(parseFloat(N)<1)P7("Color: Alpha component of "+D+" will be ignored.")}let X;if(X=/^(\w+)\(([^\)]*)\)/.exec(D)){let N,K=X[1],M=X[2];switch(K){case"rgb":case"rgba":if(N=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(M))return Y(N[4]),this.setRGB(Math.min(255,parseInt(N[1],10))/255,Math.min(255,parseInt(N[2],10))/255,Math.min(255,parseInt(N[3],10))/255,$);if(N=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(M))return Y(N[4]),this.setRGB(Math.min(100,parseFloat(N[1]))/100,Math.min(100,parseFloat(N[2]))/100,Math.min(100,parseFloat(N[3]))/100,$);break;case"hsl":case"hsla":if(N=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(M))return Y(N[4]),this.setHSL(parseFloat(N[1])/360,parseFloat(N[2])/100,parseFloat(N[3])/100,$);break;default:P7("Color: Unknown color model "+D)}}else if(X=/^\#([A-Fa-f\d]+)$/.exec(D)){let N=X[1],K=N.length;if(K===3)return this.setRGB(parseInt(N.charAt(0),16)/15,parseInt(N.charAt(1),16)/15,parseInt(N.charAt(2),16)/15,$);else if(K===6)return this.setHex(parseInt(N,16),$);else P7("Color: Invalid hex color "+D)}else if(D&&D.length>0)return this.setColorName(D,$);return this}setColorName(D,$="srgb"){let Y=Q8[D.toLowerCase()];if(Y!==void 0)this.setHex(Y,$);else P7("Color: Unknown color "+D);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(D){return this.r=D.r,this.g=D.g,this.b=D.b,this}copySRGBToLinear(D){return this.r=x5(D.r),this.g=x5(D.g),this.b=x5(D.b),this}copyLinearToSRGB(D){return this.r=G0(D.r),this.g=G0(D.g),this.b=G0(D.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(D="srgb"){return c7.workingToColorSpace(l3.copy(this),D),Math.round(s7(l3.r*255,0,255))*65536+Math.round(s7(l3.g*255,0,255))*256+Math.round(s7(l3.b*255,0,255))}getHexString(D="srgb"){return("000000"+this.getHex(D).toString(16)).slice(-6)}getHSL(D,$=c7.workingColorSpace){c7.workingToColorSpace(l3.copy(this),$);let{r:Y,g:X,b:N}=l3,K=Math.max(Y,X,N),M=Math.min(Y,X,N),J,L,Q=(M+K)/2;if(M===K)J=0,L=0;else{let B=K-M;switch(L=Q<=0.5?B/(K+M):B/(2-K-M),K){case Y:J=(X-N)/B+(X<N?6:0);break;case X:J=(N-Y)/B+2;break;case N:J=(Y-X)/B+4;break}J/=6}return D.h=J,D.s=L,D.l=Q,D}getRGB(D,$=c7.workingColorSpace){return c7.workingToColorSpace(l3.copy(this),$),D.r=l3.r,D.g=l3.g,D.b=l3.b,D}getStyle(D="srgb"){c7.workingToColorSpace(l3.copy(this),D);let{r:$,g:Y,b:X}=l3;if(D!=="srgb")return`color(${D} ${$.toFixed(3)} ${Y.toFixed(3)} ${X.toFixed(3)})`;return`rgb(${Math.round($*255)},${Math.round(Y*255)},${Math.round(X*255)})`}offsetHSL(D,$,Y){return this.getHSL(D2),this.setHSL(D2.h+D,D2.s+$,D2.l+Y)}add(D){return this.r+=D.r,this.g+=D.g,this.b+=D.b,this}addColors(D,$){return this.r=D.r+$.r,this.g=D.g+$.g,this.b=D.b+$.b,this}addScalar(D){return this.r+=D,this.g+=D,this.b+=D,this}sub(D){return this.r=Math.max(0,this.r-D.r),this.g=Math.max(0,this.g-D.g),this.b=Math.max(0,this.b-D.b),this}multiply(D){return this.r*=D.r,this.g*=D.g,this.b*=D.b,this}multiplyScalar(D){return this.r*=D,this.g*=D,this.b*=D,this}lerp(D,$){return this.r+=(D.r-this.r)*$,this.g+=(D.g-this.g)*$,this.b+=(D.b-this.b)*$,this}lerpColors(D,$,Y){return this.r=D.r+($.r-D.r)*Y,this.g=D.g+($.g-D.g)*Y,this.b=D.b+($.b-D.b)*Y,this}lerpHSL(D,$){this.getHSL(D2),D.getHSL(AD);let Y=t4(D2.h,AD.h,$),X=t4(D2.s,AD.s,$),N=t4(D2.l,AD.l,$);return this.setHSL(Y,X,N),this}setFromVector3(D){return this.r=D.x,this.g=D.y,this.b=D.z,this}applyMatrix3(D){let $=this.r,Y=this.g,X=this.b,N=D.elements;return this.r=N[0]*$+N[3]*Y+N[6]*X,this.g=N[1]*$+N[4]*Y+N[7]*X,this.b=N[2]*$+N[5]*Y+N[8]*X,this}equals(D){return D.r===this.r&&D.g===this.g&&D.b===this.b}fromArray(D,$=0){return this.r=D[$],this.g=D[$+1],this.b=D[$+2],this}toArray(D=[],$=0){return D[$]=this.r,D[$+1]=this.g,D[$+2]=this.b,D}fromBufferAttribute(D,$){return this.r=D.getX($),this.g=D.getY($),this.b=D.getZ($),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var l3=new O7;O7.NAMES=Q8;class t0{constructor(D,$=0.00025){this.isFogExp2=!0,this.name="",this.color=new O7(D),this.density=$}clone(){return new t0(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class w2 extends _3{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new O5,this.environmentIntensity=1,this.environmentRotation=new O5,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(D,$){return super.copy(D,$),this.background=D.background!==null?D.background.clone():null,this.environment=D.environment!==null?D.environment.clone():null,this.fog=D.fog!==null?D.fog.clone():null,this.backgroundBlurriness=D.backgroundBlurriness,this.backgroundIntensity=D.backgroundIntensity,this.backgroundRotation.copy(D.backgroundRotation),this.environmentIntensity=D.environmentIntensity,this.environmentRotation.copy(D.environmentRotation),this.overrideMaterial=D.overrideMaterial!==null?D.overrideMaterial.clone():null,this.matrixAutoUpdate=D.matrixAutoUpdate,this}toJSON(D){let $=super.toJSON(D);if(this.fog!==null)$.object.fog=this.fog.toJSON();return $.object.backgroundBlurriness=this.backgroundBlurriness,$.object.backgroundIntensity=this.backgroundIntensity,$.object.backgroundRotation=this.backgroundRotation.toArray(),$.object.environmentIntensity=this.environmentIntensity,$.object.environmentRotation=this.environmentRotation.toArray(),$}}var C5=new i,f5=new i,K$=new i,y5=new i,Y0=new i,X0=new i,dX=new i,M$=new i,J$=new i,L$=new i,Q$=new X3,W$=new X3,Z$=new X3;class L5{constructor(D=new i,$=new i,Y=new i){this.a=D,this.b=$,this.c=Y}static getNormal(D,$,Y,X){X.subVectors(Y,$),C5.subVectors(D,$),X.cross(C5);let N=X.lengthSq();if(N>0)return X.multiplyScalar(1/Math.sqrt(N));return X.set(0,0,0)}static getBarycoord(D,$,Y,X,N){C5.subVectors(X,$),f5.subVectors(Y,$),K$.subVectors(D,$);let K=C5.dot(C5),M=C5.dot(f5),J=C5.dot(K$),L=f5.dot(f5),Q=f5.dot(K$),B=K*L-M*M;if(B===0)return N.set(0,0,0),null;let Z=1/B,W=(L*J-M*Q)*Z,O=(K*Q-M*J)*Z;return N.set(1-W-O,O,W)}static containsPoint(D,$,Y,X){if(this.getBarycoord(D,$,Y,X,y5)===null)return!1;return y5.x>=0&&y5.y>=0&&y5.x+y5.y<=1}static getInterpolation(D,$,Y,X,N,K,M,J){if(this.getBarycoord(D,$,Y,X,y5)===null){if(J.x=0,J.y=0,"z"in J)J.z=0;if("w"in J)J.w=0;return null}return J.setScalar(0),J.addScaledVector(N,y5.x),J.addScaledVector(K,y5.y),J.addScaledVector(M,y5.z),J}static getInterpolatedAttribute(D,$,Y,X,N,K){return Q$.setScalar(0),W$.setScalar(0),Z$.setScalar(0),Q$.fromBufferAttribute(D,$),W$.fromBufferAttribute(D,Y),Z$.fromBufferAttribute(D,X),K.setScalar(0),K.addScaledVector(Q$,N.x),K.addScaledVector(W$,N.y),K.addScaledVector(Z$,N.z),K}static isFrontFacing(D,$,Y,X){return C5.subVectors(Y,$),f5.subVectors(D,$),C5.cross(f5).dot(X)<0}set(D,$,Y){return this.a.copy(D),this.b.copy($),this.c.copy(Y),this}setFromPointsAndIndices(D,$,Y,X){return this.a.copy(D[$]),this.b.copy(D[Y]),this.c.copy(D[X]),this}setFromAttributeAndIndices(D,$,Y,X){return this.a.fromBufferAttribute(D,$),this.b.fromBufferAttribute(D,Y),this.c.fromBufferAttribute(D,X),this}clone(){return new this.constructor().copy(this)}copy(D){return this.a.copy(D.a),this.b.copy(D.b),this.c.copy(D.c),this}getArea(){return C5.subVectors(this.c,this.b),f5.subVectors(this.a,this.b),C5.cross(f5).length()*0.5}getMidpoint(D){return D.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(D){return L5.getNormal(this.a,this.b,this.c,D)}getPlane(D){return D.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(D,$){return L5.getBarycoord(D,this.a,this.b,this.c,$)}getInterpolation(D,$,Y,X,N){return L5.getInterpolation(D,this.a,this.b,this.c,$,Y,X,N)}containsPoint(D){return L5.containsPoint(D,this.a,this.b,this.c)}isFrontFacing(D){return L5.isFrontFacing(this.a,this.b,this.c,D)}intersectsBox(D){return D.intersectsTriangle(this)}closestPointToPoint(D,$){let Y=this.a,X=this.b,N=this.c,K,M;Y0.subVectors(X,Y),X0.subVectors(N,Y),M$.subVectors(D,Y);let J=Y0.dot(M$),L=X0.dot(M$);if(J<=0&&L<=0)return $.copy(Y);J$.subVectors(D,X);let Q=Y0.dot(J$),B=X0.dot(J$);if(Q>=0&&B<=Q)return $.copy(X);let Z=J*B-Q*L;if(Z<=0&&J>=0&&Q<=0&&J-Q>0)return K=J/(J-Q),$.copy(Y).addScaledVector(Y0,K);L$.subVectors(D,N);let W=Y0.dot(L$),O=X0.dot(L$);if(O>=0&&W<=O)return $.copy(N);let C=W*L-J*O;if(C<=0&&L>=0&&O<=0)return M=L/(L-O),$.copy(Y).addScaledVector(X0,M);let R=Q*O-W*B;if(R<=0&&B-Q>=0&&W-O>=0)return dX.subVectors(N,X),M=(B-Q)/(B-Q+(W-O)),$.copy(X).addScaledVector(dX,M);let G=1/(R+C+Z);return K=C*G,M=Z*G,$.copy(Y).addScaledVector(Y0,K).addScaledVector(X0,M)}equals(D){return D.a.equals(this.a)&&D.b.equals(this.b)&&D.c.equals(this.c)}}class T5{constructor(D=new i(1/0,1/0,1/0),$=new i(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=D,this.max=$}set(D,$){return this.min.copy(D),this.max.copy($),this}setFromArray(D){this.makeEmpty();for(let $=0,Y=D.length;$<Y;$+=3)this.expandByPoint(F5.fromArray(D,$));return this}setFromBufferAttribute(D){this.makeEmpty();for(let $=0,Y=D.count;$<Y;$++)this.expandByPoint(F5.fromBufferAttribute(D,$));return this}setFromPoints(D){this.makeEmpty();for(let $=0,Y=D.length;$<Y;$++)this.expandByPoint(D[$]);return this}setFromCenterAndSize(D,$){let Y=F5.copy($).multiplyScalar(0.5);return this.min.copy(D).sub(Y),this.max.copy(D).add(Y),this}setFromObject(D,$=!1){return this.makeEmpty(),this.expandByObject(D,$)}clone(){return new this.constructor().copy(this)}copy(D){return this.min.copy(D.min),this.max.copy(D.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(D){return this.isEmpty()?D.set(0,0,0):D.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(D){return this.isEmpty()?D.set(0,0,0):D.subVectors(this.max,this.min)}expandByPoint(D){return this.min.min(D),this.max.max(D),this}expandByVector(D){return this.min.sub(D),this.max.add(D),this}expandByScalar(D){return this.min.addScalar(-D),this.max.addScalar(D),this}expandByObject(D,$=!1){D.updateWorldMatrix(!1,!1);let Y=D.geometry;if(Y!==void 0){let N=Y.getAttribute("position");if($===!0&&N!==void 0&&D.isInstancedMesh!==!0&&D.isBatchedMesh!==!0)for(let K=0,M=N.count;K<M;K++){if(D.isMesh===!0)D.getVertexPosition(K,F5);else F5.fromBufferAttribute(N,K);F5.applyMatrix4(D.matrixWorld),this.expandByPoint(F5)}else{if(D.boundingBox!==void 0){if(D.boundingBox===null)D.computeBoundingBox();VD.copy(D.boundingBox)}else{if(Y.boundingBox===null)Y.computeBoundingBox();VD.copy(Y.boundingBox)}VD.applyMatrix4(D.matrixWorld),this.union(VD)}}let X=D.children;for(let N=0,K=X.length;N<K;N++)this.expandByObject(X[N],$);return this}containsPoint(D){return D.x>=this.min.x&&D.x<=this.max.x&&D.y>=this.min.y&&D.y<=this.max.y&&D.z>=this.min.z&&D.z<=this.max.z}containsBox(D){return this.min.x<=D.min.x&&D.max.x<=this.max.x&&this.min.y<=D.min.y&&D.max.y<=this.max.y&&this.min.z<=D.min.z&&D.max.z<=this.max.z}getParameter(D,$){return $.set((D.x-this.min.x)/(this.max.x-this.min.x),(D.y-this.min.y)/(this.max.y-this.min.y),(D.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(D){return D.max.x>=this.min.x&&D.min.x<=this.max.x&&D.max.y>=this.min.y&&D.min.y<=this.max.y&&D.max.z>=this.min.z&&D.min.z<=this.max.z}intersectsSphere(D){return this.clampPoint(D.center,F5),F5.distanceToSquared(D.center)<=D.radius*D.radius}intersectsPlane(D){let $,Y;if(D.normal.x>0)$=D.normal.x*this.min.x,Y=D.normal.x*this.max.x;else $=D.normal.x*this.max.x,Y=D.normal.x*this.min.x;if(D.normal.y>0)$+=D.normal.y*this.min.y,Y+=D.normal.y*this.max.y;else $+=D.normal.y*this.max.y,Y+=D.normal.y*this.min.y;if(D.normal.z>0)$+=D.normal.z*this.min.z,Y+=D.normal.z*this.max.z;else $+=D.normal.z*this.max.z,Y+=D.normal.z*this.min.z;return $<=-D.constant&&Y>=-D.constant}intersectsTriangle(D){if(this.isEmpty())return!1;this.getCenter(y0),ID.subVectors(this.max,y0),N0.subVectors(D.a,y0),K0.subVectors(D.b,y0),M0.subVectors(D.c,y0),$2.subVectors(K0,N0),Y2.subVectors(M0,K0),_2.subVectors(N0,M0);let $=[0,-$2.z,$2.y,0,-Y2.z,Y2.y,0,-_2.z,_2.y,$2.z,0,-$2.x,Y2.z,0,-Y2.x,_2.z,0,-_2.x,-$2.y,$2.x,0,-Y2.y,Y2.x,0,-_2.y,_2.x,0];if(!G$($,N0,K0,M0,ID))return!1;if($=[1,0,0,0,1,0,0,0,1],!G$($,N0,K0,M0,ID))return!1;return kD.crossVectors($2,Y2),$=[kD.x,kD.y,kD.z],G$($,N0,K0,M0,ID)}clampPoint(D,$){return $.copy(D).clamp(this.min,this.max)}distanceToPoint(D){return this.clampPoint(D,F5).distanceTo(D)}getBoundingSphere(D){if(this.isEmpty())D.makeEmpty();else this.getCenter(D.center),D.radius=this.getSize(F5).length()*0.5;return D}intersect(D){if(this.min.max(D.min),this.max.min(D.max),this.isEmpty())this.makeEmpty();return this}union(D){return this.min.min(D.min),this.max.max(D.max),this}applyMatrix4(D){if(this.isEmpty())return this;return b5[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(D),b5[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(D),b5[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(D),b5[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(D),b5[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(D),b5[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(D),b5[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(D),b5[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(D),this.setFromPoints(b5),this}translate(D){return this.min.add(D),this.max.add(D),this}equals(D){return D.min.equals(this.min)&&D.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(D){return this.min.fromArray(D.min),this.max.fromArray(D.max),this}}var b5=[new i,new i,new i,new i,new i,new i,new i,new i],F5=new i,VD=new T5,N0=new i,K0=new i,M0=new i,$2=new i,Y2=new i,_2=new i,y0=new i,ID=new i,kD=new i,P2=new i;function G$(D,$,Y,X,N){for(let K=0,M=D.length-3;K<=M;K+=3){P2.fromArray(D,K);let J=N.x*Math.abs(P2.x)+N.y*Math.abs(P2.y)+N.z*Math.abs(P2.z),L=$.dot(P2),Q=Y.dot(P2),B=X.dot(P2);if(Math.max(-Math.max(L,Q,B),Math.min(L,Q,B))>J)return!1}return!0}var C3=new i,TD=new v7,X9=0;class F3 extends l5{constructor(D,$,Y=!1){super();if(Array.isArray(D))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:X9++}),this.name="",this.array=D,this.itemSize=$,this.count=D!==void 0?D.length/$:0,this.normalized=Y,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=D!==void 0?D4(D):void 0}onUploadCallback(){}set needsUpdate(D){if(D===!0)this.version++}setUsage(D){return this.usage=D,this}addUpdateRange(D,$){this.updateRanges.push({start:D,count:$})}clearUpdateRanges(){this.updateRanges.length=0}copy(D){return this.name=D.name,this.array=new D.array.constructor(D.array),this.itemSize=D.itemSize,this.count=D.count,this.normalized=D.normalized,this.usage=D.usage,this.gpuType=D.gpuType,this._normalizationScale=D._normalizationScale,this}copyAt(D,$,Y){D*=this.itemSize,Y*=$.itemSize;for(let X=0,N=this.itemSize;X<N;X++)this.array[D+X]=$.array[Y+X];return this}copyArray(D){return this.array.set(D),this}applyMatrix3(D){if(this.itemSize===2)for(let $=0,Y=this.count;$<Y;$++)TD.fromBufferAttribute(this,$),TD.applyMatrix3(D),this.setXY($,TD.x,TD.y);else if(this.itemSize===3)for(let $=0,Y=this.count;$<Y;$++)C3.fromBufferAttribute(this,$),C3.applyMatrix3(D),this.setXYZ($,C3.x,C3.y,C3.z);return this}applyMatrix4(D){for(let $=0,Y=this.count;$<Y;$++)C3.fromBufferAttribute(this,$),C3.applyMatrix4(D),this.setXYZ($,C3.x,C3.y,C3.z);return this}applyNormalMatrix(D){for(let $=0,Y=this.count;$<Y;$++)C3.fromBufferAttribute(this,$),C3.applyNormalMatrix(D),this.setXYZ($,C3.x,C3.y,C3.z);return this}transformDirection(D){for(let $=0,Y=this.count;$<Y;$++)C3.fromBufferAttribute(this,$),C3.transformDirection(D),this.setXYZ($,C3.x,C3.y,C3.z);return this}set(D,$=0){return this.array.set(D,$),this}getComponent(D,$){let Y=this.array[D*this.itemSize+$];if(this.normalized)Y=this._denormalize(Y);return Y}setComponent(D,$,Y){if(this.normalized)Y=this._normalize(Y);return this.array[D*this.itemSize+$]=Y,this}getX(D){let $=this.array[D*this.itemSize];if(this.normalized)$=this._denormalize($);return $}setX(D,$){if(this.normalized)$=this._normalize($);return this.array[D*this.itemSize]=$,this}getY(D){let $=this.array[D*this.itemSize+1];if(this.normalized)$=this._denormalize($);return $}setY(D,$){if(this.normalized)$=this._normalize($);return this.array[D*this.itemSize+1]=$,this}getZ(D){let $=this.array[D*this.itemSize+2];if(this.normalized)$=this._denormalize($);return $}setZ(D,$){if(this.normalized)$=this._normalize($);return this.array[D*this.itemSize+2]=$,this}getW(D){let $=this.array[D*this.itemSize+3];if(this.normalized)$=this._denormalize($);return $}setW(D,$){if(this.normalized)$=this._normalize($);return this.array[D*this.itemSize+3]=$,this}setXY(D,$,Y){if(D*=this.itemSize,this.normalized)$=this._normalize($),Y=this._normalize(Y);return this.array[D+0]=$,this.array[D+1]=Y,this}setXYZ(D,$,Y,X){if(D*=this.itemSize,this.normalized)$=this._normalize($),Y=this._normalize(Y),X=this._normalize(X);return this.array[D+0]=$,this.array[D+1]=Y,this.array[D+2]=X,this}setXYZW(D,$,Y,X,N){if(D*=this.itemSize,this.normalized)$=this._normalize($),Y=this._normalize(Y),X=this._normalize(X),N=this._normalize(N);return this.array[D+0]=$,this.array[D+1]=Y,this.array[D+2]=X,this.array[D+3]=N,this}onUpload(D){return this.onUploadCallback=D,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let D={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return D.name=this.name,D.usage=this.usage,D.gpuType=this.gpuType,D}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(D){let $=this._normalizationScale;return $!==void 0?Math.max(D/$,-1):J8(D,this.array)}_normalize(D){let $=this._normalizationScale;return $!==void 0?Math.round(D*$):L8(D,this.array)}}class R0 extends F3{constructor(D,$,Y){super(new Uint16Array(D),$,Y)}}class X4 extends F3{constructor(D,$,Y){super(new Uint32Array(D),$,Y)}}class l7 extends F3{constructor(D,$,Y){super(new Float32Array(D),$,Y)}}var N9=new T5,b0=new i,E$=new i;class d5{constructor(D=new i,$=-1){this.isSphere=!0,this.center=D,this.radius=$}set(D,$){return this.center.copy(D),this.radius=$,this}setFromPoints(D,$){let Y=this.center;if($!==void 0)Y.copy($);else N9.setFromPoints(D).getCenter(Y);let X=0;for(let N=0,K=D.length;N<K;N++)X=Math.max(X,Y.distanceToSquared(D[N]));return this.radius=Math.sqrt(X),this}copy(D){return this.center.copy(D.center),this.radius=D.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(D){return D.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(D){return D.distanceTo(this.center)-this.radius}intersectsSphere(D){let $=this.radius+D.radius;return D.center.distanceToSquared(this.center)<=$*$}intersectsBox(D){return D.intersectsSphere(this)}intersectsPlane(D){return Math.abs(D.distanceToPoint(this.center))<=this.radius}clampPoint(D,$){let Y=this.center.distanceToSquared(D);if($.copy(D),Y>this.radius*this.radius)$.sub(this.center).normalize(),$.multiplyScalar(this.radius).add(this.center);return $}getBoundingBox(D){if(this.isEmpty())return D.makeEmpty(),D;return D.set(this.center,this.center),D.expandByScalar(this.radius),D}applyMatrix4(D){return this.center.applyMatrix4(D),this.radius=this.radius*D.getMaxScaleOnAxis(),this}translate(D){return this.center.add(D),this}expandByPoint(D){if(this.isEmpty())return this.center.copy(D),this.radius=0,this;b0.subVectors(D,this.center);let $=b0.lengthSq();if($>this.radius*this.radius){let Y=Math.sqrt($),X=(Y-this.radius)*0.5;this.center.addScaledVector(b0,X/Y),this.radius+=X}return this}union(D){if(D.isEmpty())return this;if(this.isEmpty())return this.copy(D),this;if(this.center.equals(D.center)===!0)this.radius=Math.max(this.radius,D.radius);else E$.subVectors(D.center,this.center).setLength(D.radius),this.expandByPoint(b0.copy(D.center).add(E$)),this.expandByPoint(b0.copy(D.center).sub(E$));return this}equals(D){return D.center.equals(this.center)&&D.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(D){return this.radius=D.radius,this.center.fromArray(D.center),this}}var K9=0,J5=new A7,H$=new _3,J0=new i,N5=new T5,h0=new T5,S3=new i;class Y3 extends l5{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:K9++}),this.uuid=Q2(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(D){if(Array.isArray(D))this.index=new((dK(D))?X4:R0)(D,1);else this.index=D;return this}setIndirect(D,$=0){return this.indirect=D,this.indirectOffset=$,this}getIndirect(){return this.indirect}getAttribute(D){return this.attributes[D]}setAttribute(D,$){return this.attributes[D]=$,this}deleteAttribute(D){return delete this.attributes[D],this}hasAttribute(D){return this.attributes[D]!==void 0}addGroup(D,$,Y=0){this.groups.push({start:D,count:$,materialIndex:Y})}clearGroups(){this.groups=[]}setDrawRange(D,$){this.drawRange.start=D,this.drawRange.count=$}applyMatrix4(D){let $=this.attributes.position;if($!==void 0)$.applyMatrix4(D),$.needsUpdate=!0;let Y=this.attributes.normal;if(Y!==void 0){let N=new f7().getNormalMatrix(D);Y.applyNormalMatrix(N),Y.needsUpdate=!0}let X=this.attributes.tangent;if(X!==void 0)X.transformDirection(D),X.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(D){return J5.makeRotationFromQuaternion(D),this.applyMatrix4(J5),this}rotateX(D){return J5.makeRotationX(D),this.applyMatrix4(J5),this}rotateY(D){return J5.makeRotationY(D),this.applyMatrix4(J5),this}rotateZ(D){return J5.makeRotationZ(D),this.applyMatrix4(J5),this}translate(D,$,Y){return J5.makeTranslation(D,$,Y),this.applyMatrix4(J5),this}scale(D,$,Y){return J5.makeScale(D,$,Y),this.applyMatrix4(J5),this}lookAt(D){return H$.lookAt(D),H$.updateMatrix(),this.applyMatrix4(H$.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(J0).negate(),this.translate(J0.x,J0.y,J0.z),this}setFromPoints(D){let $=this.getAttribute("position");if($===void 0){let Y=[];for(let X=0,N=D.length;X<N;X++){let K=D[X];Y.push(K.x,K.y,K.z||0)}this.setAttribute("position",new l7(Y,3))}else{let Y=Math.min(D.length,$.count);for(let X=0;X<Y;X++){let N=D[X];$.setXYZ(X,N.x,N.y,N.z||0)}if(D.length>$.count)P7("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");$.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new T5;let D=this.attributes.position,$=this.morphAttributes.position;if(D&&D.isGLBufferAttribute){T7("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new i(-1/0,-1/0,-1/0),new i(1/0,1/0,1/0));return}if(D!==void 0){if(this.boundingBox.setFromBufferAttribute(D),$)for(let Y=0,X=$.length;Y<X;Y++){let N=$[Y];if(N5.setFromBufferAttribute(N),this.morphTargetsRelative)S3.addVectors(this.boundingBox.min,N5.min),this.boundingBox.expandByPoint(S3),S3.addVectors(this.boundingBox.max,N5.max),this.boundingBox.expandByPoint(S3);else this.boundingBox.expandByPoint(N5.min),this.boundingBox.expandByPoint(N5.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))T7('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new d5;let D=this.attributes.position,$=this.morphAttributes.position;if(D&&D.isGLBufferAttribute){T7("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new i,1/0);return}if(D){let Y=this.boundingSphere.center;if(N5.setFromBufferAttribute(D),$)for(let N=0,K=$.length;N<K;N++){let M=$[N];if(h0.setFromBufferAttribute(M),this.morphTargetsRelative)S3.addVectors(N5.min,h0.min),N5.expandByPoint(S3),S3.addVectors(N5.max,h0.max),N5.expandByPoint(S3);else N5.expandByPoint(h0.min),N5.expandByPoint(h0.max)}N5.getCenter(Y);let X=0;for(let N=0,K=D.count;N<K;N++)S3.fromBufferAttribute(D,N),X=Math.max(X,Y.distanceToSquared(S3));if($)for(let N=0,K=$.length;N<K;N++){let M=$[N],J=this.morphTargetsRelative;for(let L=0,Q=M.count;L<Q;L++){if(S3.fromBufferAttribute(M,L),J)J0.fromBufferAttribute(D,L),S3.add(J0);X=Math.max(X,Y.distanceToSquared(S3))}}if(this.boundingSphere.radius=Math.sqrt(X),isNaN(this.boundingSphere.radius))T7('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let D=this.index,$=this.attributes;if(D===null||$.position===void 0||$.normal===void 0||$.uv===void 0){T7("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Y,normal:X,uv:N}=$,K=this.getAttribute("tangent");if(K===void 0||K.count!==Y.count)K=new F3(new Float32Array(4*Y.count),4),this.setAttribute("tangent",K);let M=[],J=[],L=new Uint8Array(Y.count);for(let _=0;_<Y.count;_++)M[_]=new i,J[_]=new i;let Q=new i,B=new i,Z=new i,W=new v7,O=new v7,C=new v7,R=new i,G=new i;function E(_,k,j){L[_]=L[k]=L[j]=1,Q.fromBufferAttribute(Y,_),B.fromBufferAttribute(Y,k),Z.fromBufferAttribute(Y,j),W.fromBufferAttribute(N,_),O.fromBufferAttribute(N,k),C.fromBufferAttribute(N,j),B.sub(Q),Z.sub(Q),O.sub(W),C.sub(W);let I=1/(O.x*C.y-C.x*O.y);if(!isFinite(I))return;R.copy(B).multiplyScalar(C.y).addScaledVector(Z,-O.y).multiplyScalar(I),G.copy(Z).multiplyScalar(O.x).addScaledVector(B,-C.x).multiplyScalar(I),M[_].add(R),M[k].add(R),M[j].add(R),J[_].add(G),J[k].add(G),J[j].add(G)}let q=this.groups;if(q.length===0)q=[{start:0,count:D.count}];for(let _=0,k=q.length;_<k;++_){let j=q[_],I=j.start,w=j.count;for(let V=I,z=I+w;V<z;V+=3)E(D.getX(V+0),D.getX(V+1),D.getX(V+2))}let F=new i,U=new i,A=new i,P=new i;function H(_){A.fromBufferAttribute(X,_),P.copy(A);let k=M[_];F.copy(k),F.sub(A.multiplyScalar(A.dot(k))).normalize(),U.crossVectors(P,k);let I=U.dot(J[_])<0?-1:1;K.setXYZW(_,F.x,F.y,F.z,I)}for(let _=0,k=Y.count;_<k;++_)if(L[_])H(_);this._transformed=!0}computeVertexNormals(){let D=this.index,$=this.getAttribute("position");if($!==void 0){let Y=this.getAttribute("normal");if(Y===void 0||Y.count!==$.count)Y=new F3(new Float32Array($.count*3),3),this.setAttribute("normal",Y);else for(let Z=0,W=Y.count;Z<W;Z++)Y.setXYZ(Z,0,0,0);let X=new i,N=new i,K=new i,M=new i,J=new i,L=new i,Q=new i,B=new i;if(D)for(let Z=0,W=D.count;Z<W;Z+=3){let O=D.getX(Z+0),C=D.getX(Z+1),R=D.getX(Z+2);X.fromBufferAttribute($,O),N.fromBufferAttribute($,C),K.fromBufferAttribute($,R),Q.subVectors(K,N),B.subVectors(X,N),Q.cross(B),M.fromBufferAttribute(Y,O),J.fromBufferAttribute(Y,C),L.fromBufferAttribute(Y,R),M.add(Q),J.add(Q),L.add(Q),Y.setXYZ(O,M.x,M.y,M.z),Y.setXYZ(C,J.x,J.y,J.z),Y.setXYZ(R,L.x,L.y,L.z)}else for(let Z=0,W=$.count;Z<W;Z+=3)X.fromBufferAttribute($,Z+0),N.fromBufferAttribute($,Z+1),K.fromBufferAttribute($,Z+2),Q.subVectors(K,N),B.subVectors(X,N),Q.cross(B),Y.setXYZ(Z+0,Q.x,Q.y,Q.z),Y.setXYZ(Z+1,Q.x,Q.y,Q.z),Y.setXYZ(Z+2,Q.x,Q.y,Q.z);this.normalizeNormals(),Y.needsUpdate=!0}}normalizeNormals(){let D=this.attributes.normal;for(let $=0,Y=D.count;$<Y;$++)S3.fromBufferAttribute(D,$),S3.normalize(),D.setXYZ($,S3.x,S3.y,S3.z)}toNonIndexed(){function D(M,J){let{array:L,itemSize:Q,normalized:B}=M,Z=new L.constructor(J.length*Q),W=0,O=0;for(let C=0,R=J.length;C<R;C++){if(M.isInterleavedBufferAttribute)W=J[C]*M.data.stride+M.offset;else W=J[C]*Q;for(let G=0;G<Q;G++)Z[O++]=L[W++]}return new F3(Z,Q,B)}if(this.index===null)return P7("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let $=new Y3,Y=this.index.array,X=this.attributes;for(let M in X){let J=X[M],L=D(J,Y);$.setAttribute(M,L)}let N=this.morphAttributes;for(let M in N){let J=[],L=N[M];for(let Q=0,B=L.length;Q<B;Q++){let Z=L[Q],W=D(Z,Y);J.push(W)}$.morphAttributes[M]=J}$.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;for(let M=0,J=K.length;M<J;M++){let L=K[M];$.addGroup(L.start,L.count,L.materialIndex)}return $}toJSON(){let D={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(D.uuid=this.uuid,D.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,D.name=this.name,Object.keys(this.userData).length>0)D.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let J=this.parameters;for(let L in J)if(J[L]!==void 0)D[L]=J[L];return D}D.data={attributes:{}};let $=this.index;if($!==null)D.data.index={type:$.array.constructor.name,array:Array.prototype.slice.call($.array)};let Y=this.attributes;for(let J in Y){let L=Y[J];D.data.attributes[J]=L.toJSON(D.data)}let X={},N=!1;for(let J in this.morphAttributes){let L=this.morphAttributes[J],Q=[];for(let B=0,Z=L.length;B<Z;B++){let W=L[B];Q.push(W.toJSON(D.data))}if(Q.length>0)X[J]=Q,N=!0}if(N)D.data.morphAttributes=X,D.data.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;if(K.length>0)D.data.groups=JSON.parse(JSON.stringify(K));let M=this.boundingSphere;if(M!==null)D.data.boundingSphere=M.toJSON();return D}clone(){return new this.constructor().copy(this)}copy(D){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let $={};this.name=D.name;let Y=D.index;if(Y!==null)this.setIndex(Y.clone());let X=D.attributes;for(let L in X){let Q=X[L];this.setAttribute(L,Q.clone($))}let N=D.morphAttributes;for(let L in N){let Q=[],B=N[L];for(let Z=0,W=B.length;Z<W;Z++)Q.push(B[Z].clone($));this.morphAttributes[L]=Q}this.morphTargetsRelative=D.morphTargetsRelative;let K=D.groups;for(let L=0,Q=K.length;L<Q;L++){let B=K[L];this.addGroup(B.start,B.count,B.materialIndex)}let M=D.boundingBox;if(M!==null)this.boundingBox=M.clone();let J=D.boundingSphere;if(J!==null)this.boundingSphere=J.clone();return this.drawRange.start=D.drawRange.start,this.drawRange.count=D.drawRange.count,this.userData=D.userData,this._transformed=D._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class AY{constructor(D,$){this.isInterleavedBuffer=!0,this.array=D,this.stride=$,this.count=D!==void 0?D.length/$:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Q2()}onUploadCallback(){}set needsUpdate(D){if(D===!0)this.version++}setUsage(D){return this.usage=D,this}addUpdateRange(D,$){this.updateRanges.push({start:D,count:$})}clearUpdateRanges(){this.updateRanges.length=0}copy(D){return this.array=new D.array.constructor(D.array),this.count=D.count,this.stride=D.stride,this.usage=D.usage,this}copyAt(D,$,Y){D*=this.stride,Y*=$.stride;for(let X=0,N=this.stride;X<N;X++)this.array[D+X]=$.array[Y+X];return this}set(D,$=0){return this.array.set(D,$),this}clone(D){if(D.arrayBuffers===void 0)D.arrayBuffers={};let $=cX(this.array);if(D.arrayBuffers[$]===void 0)D.arrayBuffers[$]=this.array.slice(0).buffer;let Y=new this.array.constructor(D.arrayBuffers[$]),X=new this.constructor(Y,this.stride);return X.setUsage(this.usage),X}onUpload(D){return this.onUploadCallback=D,this}toJSON(D){if(D.arrayBuffers===void 0)D.arrayBuffers={};let $=cX(this.array);if(D.arrayBuffers[$]===void 0)D.arrayBuffers[$]=Array.from(new Uint32Array(this.array.slice(0).buffer));let Y={uuid:this.uuid,buffer:$,type:this.array.constructor.name,stride:this.stride};return Y.usage=this.usage,Y}}function cX(D){if(D.buffer._uuid===void 0)D.buffer._uuid=Q2();if(D.byteOffset===0&&D.byteLength===D.buffer.byteLength)return D.buffer._uuid;return D.buffer._uuid+":"+D.byteOffset+":"+D.byteLength}var a3=new i;class W2{constructor(D,$,Y,X=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=D,this.itemSize=$,this.offset=Y,this.normalized=X,this._normalizationScale=D!==void 0?D4(D.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(D){this.data.needsUpdate=D}applyMatrix4(D){for(let $=0,Y=this.data.count;$<Y;$++)a3.fromBufferAttribute(this,$),a3.applyMatrix4(D),this.setXYZ($,a3.x,a3.y,a3.z);return this}applyNormalMatrix(D){for(let $=0,Y=this.count;$<Y;$++)a3.fromBufferAttribute(this,$),a3.applyNormalMatrix(D),this.setXYZ($,a3.x,a3.y,a3.z);return this}transformDirection(D){for(let $=0,Y=this.count;$<Y;$++)a3.fromBufferAttribute(this,$),a3.transformDirection(D),this.setXYZ($,a3.x,a3.y,a3.z);return this}getComponent(D,$){let Y=this.array[D*this.data.stride+this.offset+$];if(this.normalized)Y=this._denormalize(Y);return Y}setComponent(D,$,Y){if(this.normalized)Y=this._normalize(Y);return this.data.array[D*this.data.stride+this.offset+$]=Y,this}setX(D,$){if(this.normalized)$=this._normalize($);return this.data.array[D*this.data.stride+this.offset]=$,this}setY(D,$){if(this.normalized)$=this._normalize($);return this.data.array[D*this.data.stride+this.offset+1]=$,this}setZ(D,$){if(this.normalized)$=this._normalize($);return this.data.array[D*this.data.stride+this.offset+2]=$,this}setW(D,$){if(this.normalized)$=this._normalize($);return this.data.array[D*this.data.stride+this.offset+3]=$,this}getX(D){let $=this.data.array[D*this.data.stride+this.offset];if(this.normalized)$=this._denormalize($);return $}getY(D){let $=this.data.array[D*this.data.stride+this.offset+1];if(this.normalized)$=this._denormalize($);return $}getZ(D){let $=this.data.array[D*this.data.stride+this.offset+2];if(this.normalized)$=this._denormalize($);return $}getW(D){let $=this.data.array[D*this.data.stride+this.offset+3];if(this.normalized)$=this._denormalize($);return $}setXY(D,$,Y){if(D=D*this.data.stride+this.offset,this.normalized)$=this._normalize($),Y=this._normalize(Y);return this.data.array[D+0]=$,this.data.array[D+1]=Y,this}setXYZ(D,$,Y,X){if(D=D*this.data.stride+this.offset,this.normalized)$=this._normalize($),Y=this._normalize(Y),X=this._normalize(X);return this.data.array[D+0]=$,this.data.array[D+1]=Y,this.data.array[D+2]=X,this}setXYZW(D,$,Y,X,N){if(D=D*this.data.stride+this.offset,this.normalized)$=this._normalize($),Y=this._normalize(Y),X=this._normalize(X),N=this._normalize(N);return this.data.array[D+0]=$,this.data.array[D+1]=Y,this.data.array[D+2]=X,this.data.array[D+3]=N,this}clone(D){if(D===void 0){l0("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let $=[];for(let Y=0;Y<this.count;Y++){let X=Y*this.data.stride+this.offset;for(let N=0;N<this.itemSize;N++)$.push(this.data.array[X+N])}return new F3(new this.array.constructor($),this.itemSize,this.normalized)}else{if(D.interleavedBuffers===void 0)D.interleavedBuffers={};if(D.interleavedBuffers[this.data.uuid]===void 0)D.interleavedBuffers[this.data.uuid]=this.data.clone(D);return new W2(D.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(D){if(D===void 0){l0("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let $=[];for(let Y=0;Y<this.count;Y++){let X=Y*this.data.stride+this.offset;for(let N=0;N<this.itemSize;N++)$.push(this.data.array[X+N])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:$,normalized:this.normalized}}else{if(D.interleavedBuffers===void 0)D.interleavedBuffers={};if(D.interleavedBuffers[this.data.uuid]===void 0)D.interleavedBuffers[this.data.uuid]=this.data.toJSON(D);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(D){let $=this._normalizationScale;return $!==void 0?Math.max(D/$,-1):J8(D,this.data.array)}_normalize(D){let $=this._normalizationScale;return $!==void 0?Math.round(D*$):L8(D,this.data.array)}}var U$=new i,M9=new i,J9=new f7;class I5{constructor(D=new i(1,0,0),$=0){this.isPlane=!0,this.normal=D,this.constant=$}set(D,$){return this.normal.copy(D),this.constant=$,this}setComponents(D,$,Y,X){return this.normal.set(D,$,Y),this.constant=X,this}setFromNormalAndCoplanarPoint(D,$){return this.normal.copy(D),this.constant=-$.dot(this.normal),this}setFromCoplanarPoints(D,$,Y){let X=U$.subVectors(Y,$).cross(M9.subVectors(D,$)).normalize();return this.setFromNormalAndCoplanarPoint(X,D),this}copy(D){return this.normal.copy(D.normal),this.constant=D.constant,this}normalize(){let D=1/this.normal.length();return this.normal.multiplyScalar(D),this.constant*=D,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(D){return this.normal.dot(D)+this.constant}distanceToSphere(D){return this.distanceToPoint(D.center)-D.radius}projectPoint(D,$){return $.copy(D).addScaledVector(this.normal,-this.distanceToPoint(D))}intersectLine(D,$,Y=!0){let X=D.delta(U$),N=this.normal.dot(X);if(N===0){if(this.distanceToPoint(D.start)===0)return $.copy(D.start);return null}let K=-(D.start.dot(this.normal)+this.constant)/N;if(Y===!0&&(K<0||K>1))return null;return $.copy(D.start).addScaledVector(X,K)}intersectsLine(D){let $=this.distanceToPoint(D.start),Y=this.distanceToPoint(D.end);return $<0&&Y>0||Y<0&&$>0}intersectsBox(D){return D.intersectsPlane(this)}intersectsSphere(D){return D.intersectsPlane(this)}coplanarPoint(D){return D.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(D,$){let Y=$||J9.getNormalMatrix(D),X=this.coplanarPoint(U$).applyMatrix4(D),N=this.normal.applyMatrix3(Y).normalize();return this.constant=-X.dot(N),this}translate(D){return this.constant-=D.dot(this.normal),this}equals(D){return D.normal.equals(this.normal)&&D.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(D){return this.normal.fromArray(D.normal),this.constant=D.constant,this}}var L9=0;class j2 extends l5{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:L9++}),this.uuid=Q2(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new O7(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(D){if(this._alphaTest>0!==D>0)this.version++;this._alphaTest=D}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(D){if(D===void 0)return;for(let $ in D){let Y=D[$];if(Y===void 0){P7(`Material: parameter '${$}' has value of undefined.`);continue}let X=this[$];if(X===void 0){P7(`Material: '${$}' is not a property of THREE.${this.type}.`);continue}if(X&&X.isColor)X.set(Y);else if(X&&X.isVector2&&(Y&&Y.isVector2)||X&&X.isEuler&&(Y&&Y.isEuler)||X&&X.isVector3&&(Y&&Y.isVector3))X.copy(Y);else this[$]=Y}}toJSON(D){let $=D===void 0||typeof D==="string";if($)D={textures:{},images:{}};let Y={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(Y.uuid=this.uuid,Y.type=this.type,Y.blending=this.blending,Y.side=this.side,Y.shadowSide=this.shadowSide,Y.vertexColors=this.vertexColors,Y.opacity=this.opacity,Y.transparent=this.transparent,Y.blendSrc=this.blendSrc,Y.blendDst=this.blendDst,Y.blendEquation=this.blendEquation,Y.blendSrcAlpha=this.blendSrcAlpha,Y.blendDstAlpha=this.blendDstAlpha,Y.blendEquationAlpha=this.blendEquationAlpha,Y.blendColor=this.blendColor.getHex(),Y.blendAlpha=this.blendAlpha,Y.depthFunc=this.depthFunc,Y.depthTest=this.depthTest,Y.depthWrite=this.depthWrite,Y.colorWrite=this.colorWrite,Y.clipIntersection=this.clipIntersection,Y.clipShadows=this.clipShadows,Y.stencilWriteMask=this.stencilWriteMask,Y.stencilFunc=this.stencilFunc,Y.stencilRef=this.stencilRef,Y.stencilFuncMask=this.stencilFuncMask,Y.stencilFail=this.stencilFail,Y.stencilZFail=this.stencilZFail,Y.stencilZPass=this.stencilZPass,Y.stencilWrite=this.stencilWrite,Y.polygonOffset=this.polygonOffset,Y.polygonOffsetFactor=this.polygonOffsetFactor,Y.polygonOffsetUnits=this.polygonOffsetUnits,Y.dithering=this.dithering,Y.alphaTest=this.alphaTest,Y.alphaHash=this.alphaHash,Y.alphaToCoverage=this.alphaToCoverage,Y.premultipliedAlpha=this.premultipliedAlpha,Y.forceSinglePass=this.forceSinglePass,Y.allowOverride=this.allowOverride,Y.visible=this.visible,Y.toneMapped=this.toneMapped,Y.name=this.name,this.color&&this.color.isColor)Y.color=this.color.getHex();if(this.roughness!==void 0)Y.roughness=this.roughness;if(this.metalness!==void 0)Y.metalness=this.metalness;if(this.sheen!==void 0)Y.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Y.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Y.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Y.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)Y.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Y.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Y.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Y.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Y.shininess=this.shininess;if(this.clearcoat!==void 0)Y.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Y.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)Y.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)Y.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(D).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Y.clearcoatMap=this.clearcoatMap.toJSON(D).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Y.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(D).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Y.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(D).uuid,Y.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)Y.sheenColorMap=this.sheenColorMap.toJSON(D).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)Y.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(D).uuid;if(this.dispersion!==void 0)Y.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)Y.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)Y.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Y.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)Y.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)Y.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Y.iridescenceMap=this.iridescenceMap.toJSON(D).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Y.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(D).uuid;if(this.anisotropy!==void 0)Y.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Y.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Y.anisotropyMap=this.anisotropyMap.toJSON(D).uuid;if(this.map&&this.map.isTexture)Y.map=this.map.toJSON(D).uuid;if(this.matcap&&this.matcap.isTexture)Y.matcap=this.matcap.toJSON(D).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Y.alphaMap=this.alphaMap.toJSON(D).uuid;if(this.lightMap&&this.lightMap.isTexture)Y.lightMap=this.lightMap.toJSON(D).uuid,Y.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Y.aoMap=this.aoMap.toJSON(D).uuid,Y.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Y.bumpMap=this.bumpMap.toJSON(D).uuid,Y.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Y.normalMap=this.normalMap.toJSON(D).uuid,Y.normalMapType=this.normalMapType,Y.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Y.displacementMap=this.displacementMap.toJSON(D).uuid,Y.displacementScale=this.displacementScale,Y.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Y.roughnessMap=this.roughnessMap.toJSON(D).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Y.metalnessMap=this.metalnessMap.toJSON(D).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Y.emissiveMap=this.emissiveMap.toJSON(D).uuid;if(this.specularMap&&this.specularMap.isTexture)Y.specularMap=this.specularMap.toJSON(D).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Y.specularIntensityMap=this.specularIntensityMap.toJSON(D).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Y.specularColorMap=this.specularColorMap.toJSON(D).uuid;if(this.envMap&&this.envMap.isTexture){if(Y.envMap=this.envMap.toJSON(D).uuid,this.combine!==void 0)Y.combine=this.combine}if(this.envMapRotation!==void 0)Y.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Y.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Y.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Y.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Y.gradientMap=this.gradientMap.toJSON(D).uuid;if(this.transmission!==void 0)Y.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Y.transmissionMap=this.transmissionMap.toJSON(D).uuid;if(this.thickness!==void 0)Y.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Y.thicknessMap=this.thicknessMap.toJSON(D).uuid;if(this.attenuationDistance!==void 0)Y.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Y.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Y.size=this.size;if(this.sizeAttenuation!==void 0)Y.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)Y.clippingPlanes=this.clippingPlanes.map((N)=>N.toJSON());if(this.rotation!==void 0)Y.rotation=this.rotation;if(this.depthPacking!==void 0)Y.depthPacking=this.depthPacking;if(this.linewidth!==void 0)Y.linewidth=this.linewidth;if(this.linecap!==void 0)Y.linecap=this.linecap;if(this.linejoin!==void 0)Y.linejoin=this.linejoin;if(this.dashSize!==void 0)Y.dashSize=this.dashSize;if(this.gapSize!==void 0)Y.gapSize=this.gapSize;if(this.scale!==void 0)Y.scale=this.scale;if(this.wireframe!==void 0)Y.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)Y.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)Y.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)Y.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)Y.flatShading=this.flatShading;if(this.fog!==void 0)Y.fog=this.fog;if(Object.keys(this.userData).length>0)Y.userData=this.userData;function X(N){let K=[];for(let M in N){let J=N[M];delete J.metadata,K.push(J)}return K}if($){let N=X(D.textures),K=X(D.images);if(N.length>0)Y.textures=N;if(K.length>0)Y.images=K}return Y}fromJSON(D,$){if(D.uuid!==void 0)this.uuid=D.uuid;if(D.name!==void 0)this.name=D.name;if(D.color!==void 0&&this.color!==void 0)this.color.setHex(D.color);if(D.roughness!==void 0)this.roughness=D.roughness;if(D.metalness!==void 0)this.metalness=D.metalness;if(D.sheen!==void 0)this.sheen=D.sheen;if(D.sheenColor!==void 0)this.sheenColor=new O7().setHex(D.sheenColor);if(D.sheenRoughness!==void 0)this.sheenRoughness=D.sheenRoughness;if(D.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(D.emissive);if(D.specular!==void 0&&this.specular!==void 0)this.specular.setHex(D.specular);if(D.specularIntensity!==void 0)this.specularIntensity=D.specularIntensity;if(D.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(D.specularColor);if(D.shininess!==void 0)this.shininess=D.shininess;if(D.clearcoat!==void 0)this.clearcoat=D.clearcoat;if(D.clearcoatRoughness!==void 0)this.clearcoatRoughness=D.clearcoatRoughness;if(D.diffuseRoughness!==void 0)this.diffuseRoughness=D.diffuseRoughness;if(D.dispersion!==void 0)this.dispersion=D.dispersion;if(D.retroreflectivity!==void 0)this.retroreflectivity=D.retroreflectivity;if(D.iridescence!==void 0)this.iridescence=D.iridescence;if(D.iridescenceIOR!==void 0)this.iridescenceIOR=D.iridescenceIOR;if(D.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=D.iridescenceThicknessMinimum;if(D.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=D.iridescenceThicknessMaximum;if(D.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=D.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=D.iridescenceThicknessRange[1];if(D.transmission!==void 0)this.transmission=D.transmission;if(D.thickness!==void 0)this.thickness=D.thickness;if(D.attenuationDistance!==void 0)this.attenuationDistance=D.attenuationDistance;if(D.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(D.attenuationColor);if(D.anisotropy!==void 0)this.anisotropy=D.anisotropy;if(D.anisotropyRotation!==void 0)this.anisotropyRotation=D.anisotropyRotation;if(D.fog!==void 0)this.fog=D.fog;if(D.flatShading!==void 0)this.flatShading=D.flatShading;if(D.blending!==void 0)this.blending=D.blending;if(D.combine!==void 0)this.combine=D.combine;if(D.side!==void 0)this.side=D.side;if(D.shadowSide!==void 0)this.shadowSide=D.shadowSide;if(D.opacity!==void 0)this.opacity=D.opacity;if(D.transparent!==void 0)this.transparent=D.transparent;if(D.alphaTest!==void 0)this.alphaTest=D.alphaTest;if(D.alphaHash!==void 0)this.alphaHash=D.alphaHash;if(D.depthFunc!==void 0)this.depthFunc=D.depthFunc;if(D.depthTest!==void 0)this.depthTest=D.depthTest;if(D.depthWrite!==void 0)this.depthWrite=D.depthWrite;if(D.colorWrite!==void 0)this.colorWrite=D.colorWrite;if(D.clippingPlanes!==void 0)this.clippingPlanes=D.clippingPlanes.map((Y)=>new I5().fromJSON(Y));if(D.clipIntersection!==void 0)this.clipIntersection=D.clipIntersection;if(D.clipShadows!==void 0)this.clipShadows=D.clipShadows;if(D.depthPacking!==void 0)this.depthPacking=D.depthPacking;if(D.blendSrc!==void 0)this.blendSrc=D.blendSrc;if(D.blendDst!==void 0)this.blendDst=D.blendDst;if(D.blendEquation!==void 0)this.blendEquation=D.blendEquation;if(D.blendSrcAlpha!==void 0)this.blendSrcAlpha=D.blendSrcAlpha;if(D.blendDstAlpha!==void 0)this.blendDstAlpha=D.blendDstAlpha;if(D.blendEquationAlpha!==void 0)this.blendEquationAlpha=D.blendEquationAlpha;if(D.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(D.blendColor);if(D.blendAlpha!==void 0)this.blendAlpha=D.blendAlpha;if(D.stencilWriteMask!==void 0)this.stencilWriteMask=D.stencilWriteMask;if(D.stencilFunc!==void 0)this.stencilFunc=D.stencilFunc;if(D.stencilRef!==void 0)this.stencilRef=D.stencilRef;if(D.stencilFuncMask!==void 0)this.stencilFuncMask=D.stencilFuncMask;if(D.stencilFail!==void 0)this.stencilFail=D.stencilFail;if(D.stencilZFail!==void 0)this.stencilZFail=D.stencilZFail;if(D.stencilZPass!==void 0)this.stencilZPass=D.stencilZPass;if(D.stencilWrite!==void 0)this.stencilWrite=D.stencilWrite;if(D.wireframe!==void 0)this.wireframe=D.wireframe;if(D.wireframeLinewidth!==void 0)this.wireframeLinewidth=D.wireframeLinewidth;if(D.wireframeLinecap!==void 0)this.wireframeLinecap=D.wireframeLinecap;if(D.wireframeLinejoin!==void 0)this.wireframeLinejoin=D.wireframeLinejoin;if(D.rotation!==void 0)this.rotation=D.rotation;if(D.linewidth!==void 0)this.linewidth=D.linewidth;if(D.linecap!==void 0)this.linecap=D.linecap;if(D.linejoin!==void 0)this.linejoin=D.linejoin;if(D.dashSize!==void 0)this.dashSize=D.dashSize;if(D.gapSize!==void 0)this.gapSize=D.gapSize;if(D.scale!==void 0)this.scale=D.scale;if(D.polygonOffset!==void 0)this.polygonOffset=D.polygonOffset;if(D.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=D.polygonOffsetFactor;if(D.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=D.polygonOffsetUnits;if(D.dithering!==void 0)this.dithering=D.dithering;if(D.alphaToCoverage!==void 0)this.alphaToCoverage=D.alphaToCoverage;if(D.premultipliedAlpha!==void 0)this.premultipliedAlpha=D.premultipliedAlpha;if(D.forceSinglePass!==void 0)this.forceSinglePass=D.forceSinglePass;if(D.allowOverride!==void 0)this.allowOverride=D.allowOverride;if(D.visible!==void 0)this.visible=D.visible;if(D.toneMapped!==void 0)this.toneMapped=D.toneMapped;if(D.userData!==void 0)this.userData=D.userData;if(D.vertexColors!==void 0)if(typeof D.vertexColors==="number")this.vertexColors=D.vertexColors>0;else this.vertexColors=D.vertexColors;if(D.size!==void 0)this.size=D.size;if(D.sizeAttenuation!==void 0)this.sizeAttenuation=D.sizeAttenuation;if(D.map!==void 0)this.map=$[D.map]||null;if(D.matcap!==void 0)this.matcap=$[D.matcap]||null;if(D.alphaMap!==void 0)this.alphaMap=$[D.alphaMap]||null;if(D.bumpMap!==void 0)this.bumpMap=$[D.bumpMap]||null;if(D.bumpScale!==void 0)this.bumpScale=D.bumpScale;if(D.normalMap!==void 0)this.normalMap=$[D.normalMap]||null;if(D.normalMapType!==void 0)this.normalMapType=D.normalMapType;if(D.normalScale!==void 0){let Y=D.normalScale;if(Array.isArray(Y)===!1)Y=[Y,Y];this.normalScale=new v7().fromArray(Y)}if(D.displacementMap!==void 0)this.displacementMap=$[D.displacementMap]||null;if(D.displacementScale!==void 0)this.displacementScale=D.displacementScale;if(D.displacementBias!==void 0)this.displacementBias=D.displacementBias;if(D.roughnessMap!==void 0)this.roughnessMap=$[D.roughnessMap]||null;if(D.metalnessMap!==void 0)this.metalnessMap=$[D.metalnessMap]||null;if(D.emissiveMap!==void 0)this.emissiveMap=$[D.emissiveMap]||null;if(D.emissiveIntensity!==void 0)this.emissiveIntensity=D.emissiveIntensity;if(D.specularMap!==void 0)this.specularMap=$[D.specularMap]||null;if(D.specularIntensityMap!==void 0)this.specularIntensityMap=$[D.specularIntensityMap]||null;if(D.specularColorMap!==void 0)this.specularColorMap=$[D.specularColorMap]||null;if(D.envMap!==void 0)this.envMap=$[D.envMap]||null;if(D.envMapRotation!==void 0)this.envMapRotation.fromArray(D.envMapRotation);if(D.envMapIntensity!==void 0)this.envMapIntensity=D.envMapIntensity;if(D.reflectivity!==void 0)this.reflectivity=D.reflectivity;if(D.refractionRatio!==void 0)this.refractionRatio=D.refractionRatio;if(D.lightMap!==void 0)this.lightMap=$[D.lightMap]||null;if(D.lightMapIntensity!==void 0)this.lightMapIntensity=D.lightMapIntensity;if(D.aoMap!==void 0)this.aoMap=$[D.aoMap]||null;if(D.aoMapIntensity!==void 0)this.aoMapIntensity=D.aoMapIntensity;if(D.gradientMap!==void 0)this.gradientMap=$[D.gradientMap]||null;if(D.clearcoatMap!==void 0)this.clearcoatMap=$[D.clearcoatMap]||null;if(D.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=$[D.clearcoatRoughnessMap]||null;if(D.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=$[D.clearcoatNormalMap]||null;if(D.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new v7().fromArray(D.clearcoatNormalScale);if(D.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=$[D.diffuseRoughnessMap]||null;if(D.iridescenceMap!==void 0)this.iridescenceMap=$[D.iridescenceMap]||null;if(D.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=$[D.iridescenceThicknessMap]||null;if(D.transmissionMap!==void 0)this.transmissionMap=$[D.transmissionMap]||null;if(D.thicknessMap!==void 0)this.thicknessMap=$[D.thicknessMap]||null;if(D.anisotropyMap!==void 0)this.anisotropyMap=$[D.anisotropyMap]||null;if(D.sheenColorMap!==void 0)this.sheenColorMap=$[D.sheenColorMap]||null;if(D.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=$[D.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(D){this.name=D.name,this.blending=D.blending,this.side=D.side,this.vertexColors=D.vertexColors,this.opacity=D.opacity,this.transparent=D.transparent,this.blendSrc=D.blendSrc,this.blendDst=D.blendDst,this.blendEquation=D.blendEquation,this.blendSrcAlpha=D.blendSrcAlpha,this.blendDstAlpha=D.blendDstAlpha,this.blendEquationAlpha=D.blendEquationAlpha,this.blendColor.copy(D.blendColor),this.blendAlpha=D.blendAlpha,this.depthFunc=D.depthFunc,this.depthTest=D.depthTest,this.depthWrite=D.depthWrite,this.stencilWriteMask=D.stencilWriteMask,this.stencilFunc=D.stencilFunc,this.stencilRef=D.stencilRef,this.stencilFuncMask=D.stencilFuncMask,this.stencilFail=D.stencilFail,this.stencilZFail=D.stencilZFail,this.stencilZPass=D.stencilZPass,this.stencilWrite=D.stencilWrite;let $=D.clippingPlanes,Y=null;if($!==null){let X=$.length;Y=Array(X);for(let N=0;N!==X;++N)Y[N]=$[N].clone()}return this.clippingPlanes=Y,this.clipIntersection=D.clipIntersection,this.clipShadows=D.clipShadows,this.shadowSide=D.shadowSide,this.colorWrite=D.colorWrite,this.precision=D.precision,this.polygonOffset=D.polygonOffset,this.polygonOffsetFactor=D.polygonOffsetFactor,this.polygonOffsetUnits=D.polygonOffsetUnits,this.dithering=D.dithering,this.alphaTest=D.alphaTest,this.alphaHash=D.alphaHash,this.alphaToCoverage=D.alphaToCoverage,this.premultipliedAlpha=D.premultipliedAlpha,this.forceSinglePass=D.forceSinglePass,this.allowOverride=D.allowOverride,this.visible=D.visible,this.toneMapped=D.toneMapped,this.userData=JSON.parse(JSON.stringify(D.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(D){if(D===!0)this.version++}}var h5=new i,B$=new i,zD=new i,SD=new i;class N4{constructor(D=new i,$=new i(0,0,-1)){this.origin=D,this.direction=$}set(D,$){return this.origin.copy(D),this.direction.copy($),this}copy(D){return this.origin.copy(D.origin),this.direction.copy(D.direction),this}at(D,$){return $.copy(this.origin).addScaledVector(this.direction,D)}lookAt(D){return this.direction.copy(D).sub(this.origin).normalize(),this}recast(D){return this.origin.copy(this.at(D,h5)),this}closestPointToPoint(D,$){$.subVectors(D,this.origin);let Y=$.dot(this.direction);if(Y<0)return $.copy(this.origin);return $.copy(this.origin).addScaledVector(this.direction,Y)}distanceToPoint(D){return Math.sqrt(this.distanceSqToPoint(D))}distanceSqToPoint(D){let $=h5.subVectors(D,this.origin).dot(this.direction);if($<0)return this.origin.distanceToSquared(D);return h5.copy(this.origin).addScaledVector(this.direction,$),h5.distanceToSquared(D)}distanceSqToSegment(D,$,Y,X){B$.copy(D).add($).multiplyScalar(0.5),zD.copy($).sub(D).normalize(),SD.copy(this.origin).sub(B$);let N=D.distanceTo($)*0.5,K=-this.direction.dot(zD),M=SD.dot(this.direction),J=-SD.dot(zD),L=SD.lengthSq(),Q=Math.abs(1-K*K),B,Z,W,O;if(Q>0)if(B=K*J-M,Z=K*M-J,O=N*Q,B>=0)if(Z>=-O)if(Z<=O){let C=1/Q;B*=C,Z*=C,W=B*(B+K*Z+2*M)+Z*(K*B+Z+2*J)+L}else Z=N,B=Math.max(0,-(K*Z+M)),W=-B*B+Z*(Z+2*J)+L;else Z=-N,B=Math.max(0,-(K*Z+M)),W=-B*B+Z*(Z+2*J)+L;else if(Z<=-O)B=Math.max(0,-(-K*N+M)),Z=B>0?-N:Math.min(Math.max(-N,-J),N),W=-B*B+Z*(Z+2*J)+L;else if(Z<=O)B=0,Z=Math.min(Math.max(-N,-J),N),W=Z*(Z+2*J)+L;else B=Math.max(0,-(K*N+M)),Z=B>0?N:Math.min(Math.max(-N,-J),N),W=-B*B+Z*(Z+2*J)+L;else Z=K>0?-N:N,B=Math.max(0,-(K*Z+M)),W=-B*B+Z*(Z+2*J)+L;if(Y)Y.copy(this.origin).addScaledVector(this.direction,B);if(X)X.copy(B$).addScaledVector(zD,Z);return W}intersectSphere(D,$){if(D.radius<0)return null;h5.subVectors(D.center,this.origin);let Y=h5.dot(this.direction),X=h5.dot(h5)-Y*Y,N=D.radius*D.radius;if(X>N)return null;let K=Math.sqrt(N-X),M=Y-K,J=Y+K;if(J<0)return null;if(M<0)return this.at(J,$);return this.at(M,$)}intersectsSphere(D){if(D.radius<0)return!1;return this.distanceSqToPoint(D.center)<=D.radius*D.radius}distanceToPlane(D){let $=D.normal.dot(this.direction);if($===0){if(D.distanceToPoint(this.origin)===0)return 0;return null}let Y=-(this.origin.dot(D.normal)+D.constant)/$;return Y>=0?Y:null}intersectPlane(D,$){let Y=this.distanceToPlane(D);if(Y===null)return null;return this.at(Y,$)}intersectsPlane(D){let $=D.distanceToPoint(this.origin);if($===0)return!0;if(D.normal.dot(this.direction)*$<0)return!0;return!1}intersectBox(D,$){let Y,X,N,K,M,J,L=1/this.direction.x,Q=1/this.direction.y,B=1/this.direction.z,Z=this.origin;if(L>=0)Y=(D.min.x-Z.x)*L,X=(D.max.x-Z.x)*L;else Y=(D.max.x-Z.x)*L,X=(D.min.x-Z.x)*L;if(Q>=0)N=(D.min.y-Z.y)*Q,K=(D.max.y-Z.y)*Q;else N=(D.max.y-Z.y)*Q,K=(D.min.y-Z.y)*Q;if(Y>K||N>X)return null;if(N>Y||isNaN(Y))Y=N;if(K<X||isNaN(X))X=K;if(B>=0)M=(D.min.z-Z.z)*B,J=(D.max.z-Z.z)*B;else M=(D.max.z-Z.z)*B,J=(D.min.z-Z.z)*B;if(Y>J||M>X)return null;if(M>Y||Y!==Y)Y=M;if(J<X||X!==X)X=J;if(X<0)return null;return this.at(Y>=0?Y:X,$)}intersectsBox(D){return this.intersectBox(D,h5)!==null}intersectTriangle(D,$,Y,X,N){let K=this.origin,M=this.direction,J=M.x,L=M.y,Q=M.z,B=D.x-K.x,Z=D.y-K.y,W=D.z-K.z,O=$.x-K.x,C=$.y-K.y,R=$.z-K.z,G=Y.x-K.x,E=Y.y-K.y,q=Y.z-K.z,F=Math.abs(J),U=Math.abs(L),A=Math.abs(Q),P,H,_,k,j,I,w,V,z,f,T,y;if(F>=U&&F>=A)if(_=J,I=B,z=O,y=G,J>=0)P=L,H=Q,k=Z,j=W,w=C,V=R,f=E,T=q;else P=Q,H=L,k=W,j=Z,w=R,V=C,f=q,T=E;else if(U>=A)if(_=L,I=Z,z=C,y=E,L>=0)P=Q,H=J,k=W,j=B,w=R,V=O,f=q,T=G;else P=J,H=Q,k=B,j=W,w=O,V=R,f=G,T=q;else if(_=Q,I=W,z=R,y=q,Q>=0)P=J,H=L,k=B,j=Z,w=O,V=C,f=G,T=E;else P=L,H=J,k=Z,j=B,w=C,V=O,f=E,T=G;if(_===0)return null;let o=P/_,v=H/_,p=1/_,l=k-o*I,x=j-v*I,b=w-o*z,d=V-v*z,h=f-o*y,N6=T-v*y,U6=h*d-N6*b,M6=l*N6-x*h,q6=b*x-d*l;if(X){if(U6<0||M6<0||q6<0)return null}else if((U6<0||M6<0||q6<0)&&(U6>0||M6>0||q6>0))return null;let E6=U6+M6+q6;if(E6===0)return null;let g6=p*(U6*I+M6*z+q6*y);if(E6>0?g6<0:g6>0)return null;return this.at(g6/E6,N)}applyMatrix4(D){return this.origin.applyMatrix4(D),this.direction.transformDirection(D),this}equals(D){return D.origin.equals(this.origin)&&D.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class e0 extends j2{constructor(D){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new O7(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new O5,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(D)}copy(D){return super.copy(D),this.color.copy(D.color),this.map=D.map,this.lightMap=D.lightMap,this.lightMapIntensity=D.lightMapIntensity,this.aoMap=D.aoMap,this.aoMapIntensity=D.aoMapIntensity,this.specularMap=D.specularMap,this.alphaMap=D.alphaMap,this.envMap=D.envMap,this.envMapRotation.copy(D.envMapRotation),this.combine=D.combine,this.reflectivity=D.reflectivity,this.refractionRatio=D.refractionRatio,this.wireframe=D.wireframe,this.wireframeLinewidth=D.wireframeLinewidth,this.wireframeLinecap=D.wireframeLinecap,this.wireframeLinejoin=D.wireframeLinejoin,this.fog=D.fog,this}}var nX=new A7,A2=new N4,wD=new d5,iX=new i,jD=new i,vD=new i,fD=new i,C$=new i,yD=new i,oX=new i,bD=new i;class a7 extends _3{constructor(D=new Y3,$=new e0){super();this.isMesh=!0,this.type="Mesh",this.geometry=D,this.material=$,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(D,$){if(super.copy(D,$),D.morphTargetInfluences!==void 0)this.morphTargetInfluences=D.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(D.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},D.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(D.material)?D.material.slice():D.material,this.geometry=D.geometry,this}updateMorphTargets(){let $=this.geometry.morphAttributes,Y=Object.keys($);if(Y.length>0){let X=$[Y[0]];if(X!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let N=0,K=X.length;N<K;N++){let M=X[N].name||String(N);this.morphTargetInfluences.push(0),this.morphTargetDictionary[M]=N}}}}getVertexPosition(D,$){let Y=this.geometry,X=Y.attributes.position,N=Y.morphAttributes.position,K=Y.morphTargetsRelative;$.fromBufferAttribute(X,D);let M=this.morphTargetInfluences;if(N&&M){yD.set(0,0,0);for(let J=0,L=N.length;J<L;J++){let Q=M[J],B=N[J];if(Q===0)continue;if(C$.fromBufferAttribute(B,D),K)yD.addScaledVector(C$,Q);else yD.addScaledVector(C$.sub($),Q)}$.add(yD)}return $}intersectsFrustum(D){return D.intersectsObject(this)}raycast(D,$){let Y=this.geometry,X=this.material,N=this.matrixWorld;if(X===void 0)return;if(Y.boundingSphere===null)Y.computeBoundingSphere();if(wD.copy(Y.boundingSphere),wD.applyMatrix4(N),A2.copy(D.ray).recast(D.near),wD.containsPoint(A2.origin)===!1){if(A2.intersectSphere(wD,iX)===null)return;if(A2.origin.distanceToSquared(iX)>(D.far-D.near)**2)return}if(nX.copy(N).invert(),A2.copy(D.ray).applyMatrix4(nX),Y.boundingBox!==null){if(A2.intersectsBox(Y.boundingBox)===!1)return}this._computeIntersections(D,$,A2)}_computeIntersections(D,$,Y){let X,N=this.geometry,K=this.material,M=N.index,J=N.attributes.position,L=N.attributes.uv,Q=N.attributes.uv1,B=N.attributes.normal,Z=N.groups,W=N.drawRange;if(M!==null)if(Array.isArray(K))for(let O=0,C=Z.length;O<C;O++){let R=Z[O],G=K[R.materialIndex],E=Math.max(R.start,W.start),q=Math.min(M.count,Math.min(R.start+R.count,W.start+W.count));for(let F=E,U=q;F<U;F+=3){let A=M.getX(F),P=M.getX(F+1),H=M.getX(F+2);if(X=hD(this,G,D,Y,L,Q,B,A,P,H),X)X.faceIndex=Math.floor(F/3),X.face.materialIndex=R.materialIndex,$.push(X)}}else{let O=Math.max(0,W.start),C=Math.min(M.count,W.start+W.count);for(let R=O,G=C;R<G;R+=3){let E=M.getX(R),q=M.getX(R+1),F=M.getX(R+2);if(X=hD(this,K,D,Y,L,Q,B,E,q,F),X)X.faceIndex=Math.floor(R/3),$.push(X)}}else if(J!==void 0)if(Array.isArray(K))for(let O=0,C=Z.length;O<C;O++){let R=Z[O],G=K[R.materialIndex],E=Math.max(R.start,W.start),q=Math.min(J.count,Math.min(R.start+R.count,W.start+W.count));for(let F=E,U=q;F<U;F+=3){let A=F,P=F+1,H=F+2;if(X=hD(this,G,D,Y,L,Q,B,A,P,H),X)X.faceIndex=Math.floor(F/3),X.face.materialIndex=R.materialIndex,$.push(X)}}else{let O=Math.max(0,W.start),C=Math.min(J.count,W.start+W.count);for(let R=O,G=C;R<G;R+=3){let E=R,q=R+1,F=R+2;if(X=hD(this,K,D,Y,L,Q,B,E,q,F),X)X.faceIndex=Math.floor(R/3),$.push(X)}}}}function Q9(D,$,Y,X,N,K,M,J){let L;if($.side===1)L=X.intersectTriangle(M,K,N,!0,J);else L=X.intersectTriangle(N,K,M,$.side===0,J);if(L===null)return null;bD.copy(J),bD.applyMatrix4(D.matrixWorld);let Q=Y.ray.origin.distanceTo(bD);if(Q<Y.near||Q>Y.far)return null;return{distance:Q,point:bD.clone(),object:D}}function hD(D,$,Y,X,N,K,M,J,L,Q){D.getVertexPosition(J,jD),D.getVertexPosition(L,vD),D.getVertexPosition(Q,fD);let B=Q9(D,$,Y,X,jD,vD,fD,oX);if(B){let Z=new i;if(L5.getBarycoord(oX,jD,vD,fD,Z),N)B.uv=L5.getInterpolatedAttribute(N,J,L,Q,Z,new v7);if(K)B.uv1=L5.getInterpolatedAttribute(K,J,L,Q,Z,new v7);if(M){if(B.normal=L5.getInterpolatedAttribute(M,J,L,Q,Z,new i),B.normal.dot(X.direction)>0)B.normal.multiplyScalar(-1)}let W={a:J,b:L,c:Q,normal:new i,materialIndex:0};L5.getNormal(jD,vD,fD,W.normal),B.face=W,B.barycoord=Z}return B}var x0=new X3,sX=new X3,aX=new X3,W9=new X3,rX=new A7,xD=new i,F$=new d5,tX=new A7,O$=new N4;class K4 extends a7{constructor(D,$){super(D,$);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new A7,this.bindMatrixInverse=new A7,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let D=this.geometry;if(this.boundingBox===null)this.boundingBox=new T5;this.boundingBox.makeEmpty();let $=D.getAttribute("position");for(let Y=0;Y<$.count;Y++)this.getVertexPosition(Y,xD),this.boundingBox.expandByPoint(xD)}computeBoundingSphere(){let D=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new d5;this.boundingSphere.makeEmpty();let $=D.getAttribute("position");for(let Y=0;Y<$.count;Y++)this.getVertexPosition(Y,xD),this.boundingSphere.expandByPoint(xD)}copy(D,$){return super.copy(D,$),this.bindMode=D.bindMode,this.bindMatrix.copy(D.bindMatrix),this.bindMatrixInverse.copy(D.bindMatrixInverse),this.skeleton=D.skeleton,this.boundingBox=D.boundingBox!==null?D.boundingBox.clone():null,this.boundingSphere=D.boundingSphere!==null?D.boundingSphere.clone():null,this}raycast(D,$){let Y=this.material,X=this.matrixWorld;if(Y===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(F$.copy(this.boundingSphere),F$.applyMatrix4(X),D.ray.intersectsSphere(F$)===!1)return;if(tX.copy(X).invert(),O$.copy(D.ray).applyMatrix4(tX),this.boundingBox!==null){if(O$.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(D,$,O$)}getVertexPosition(D,$){return super.getVertexPosition(D,$),this.applyBoneTransform(D,$),$}bind(D,$){if(this.skeleton=D,$===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),$=this.matrixWorld;this.bindMatrix.copy($),this.bindMatrixInverse.copy($).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let D=new X3,$=this.geometry.attributes.skinWeight;for(let Y=0,X=$.count;Y<X;Y++){D.fromBufferAttribute($,Y);let N=1/D.manhattanLength();if(N!==1/0)D.multiplyScalar(N);else D.set(1,0,0,0);$.setXYZW(Y,D.x,D.y,D.z,D.w)}}updateMatrixWorld(D){if(super.updateMatrixWorld(D),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else P7("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(D,$){let Y=this.skeleton,X=this.geometry;if(sX.fromBufferAttribute(X.attributes.skinIndex,D),aX.fromBufferAttribute(X.attributes.skinWeight,D),$.isVector4)x0.copy($),$.set(0,0,0,0);else x0.set($.x,$.y,$.z,1),$.set(0,0,0);x0.applyMatrix4(this.bindMatrix);for(let N=0;N<4;N++){let K=aX.getComponent(N);if(K!==0){let M=sX.getComponent(N);rX.multiplyMatrices(Y.bones[M].matrixWorld,Y.boneInverses[M]),$.addScaledVector(W9.copy(x0).applyMatrix4(rX),K)}}if($.isVector4)$.w=x0.w;return $.applyMatrix4(this.bindMatrixInverse)}}class DD extends _3{constructor(){super();this.isBone=!0,this.type="Bone"}}class K5 extends y3{constructor(D=null,$=1,Y=1,X,N,K,M,J,L=1003,Q=1003,B,Z){super(null,K,M,J,L,Q,X,N,B,Z);this.isDataTexture=!0,this.image={data:D,width:$,height:Y},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var eX=new A7,Z9=new A7;class $D{constructor(D=[],$=[]){this.uuid=Q2(),this.bones=D.slice(0),this.boneInverses=$,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let D=this.bones,$=this.boneInverses;if(this.boneMatrices=new Float32Array(D.length*16),$.length===0)this.calculateInverses();else if(D.length!==$.length){P7("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let Y=0,X=this.bones.length;Y<X;Y++)this.boneInverses.push(new A7)}}calculateInverses(){this.boneInverses.length=0;for(let D=0,$=this.bones.length;D<$;D++){let Y=new A7;if(this.bones[D])Y.copy(this.bones[D].matrixWorld).invert();this.boneInverses.push(Y)}}pose(){for(let D=0,$=this.bones.length;D<$;D++){let Y=this.bones[D];if(Y)Y.matrixWorld.copy(this.boneInverses[D]).invert()}for(let D=0,$=this.bones.length;D<$;D++){let Y=this.bones[D];if(Y){if(Y.parent&&Y.parent.isBone)Y.matrix.copy(Y.parent.matrixWorld).invert(),Y.matrix.multiply(Y.matrixWorld);else Y.matrix.copy(Y.matrixWorld);Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)}}}update(){let D=this.bones,$=this.boneInverses,Y=this.boneMatrices,X=this.boneTexture;for(let N=0,K=D.length;N<K;N++){let M=D[N]?D[N].matrixWorld:Z9;eX.multiplyMatrices(M,$[N]),eX.toArray(Y,N*16)}if(X!==null)X.needsUpdate=!0}clone(){return new $D(this.bones,this.boneInverses)}computeBoneTexture(){let D=Math.sqrt(this.bones.length*4);D=Math.ceil(D/4)*4,D=Math.max(D,4);let $=new Float32Array(D*D*4);$.set(this.boneMatrices);let Y=new K5($,D,D,1023,1015);return Y.needsUpdate=!0,this.boneMatrices=$,this.boneTexture=Y,this}getBoneByName(D){for(let $=0,Y=this.bones.length;$<Y;$++){let X=this.bones[$];if(X.name===D)return X}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null;if(this.previousBoneTexture!==null)this.previousBoneTexture.dispose(),this.previousBoneTexture=null}fromJSON(D,$){this.uuid=D.uuid;for(let Y=0,X=D.bones.length;Y<X;Y++){let N=D.bones[Y],K=$[N];if(K===void 0)P7("Skeleton: No bone found with UUID:",N),K=new DD;this.bones.push(K),this.boneInverses.push(new A7().fromArray(D.boneInverses[Y]))}return this.init(),this}toJSON(){let D={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};D.uuid=this.uuid;let $=this.bones,Y=this.boneInverses;for(let X=0,N=$.length;X<N;X++){let K=$[X];D.bones.push(K.uuid);let M=Y[X];D.boneInverses.push(M.toArray())}return D}}class H0 extends F3{constructor(D,$,Y,X=1){super(D,$,Y);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=X}copy(D){return super.copy(D),this.meshPerAttribute=D.meshPerAttribute,this}toJSON(){let D=super.toJSON();return D.meshPerAttribute=this.meshPerAttribute,D.isInstancedBufferAttribute=!0,D}}var L0=new A7,DN=new A7,gD=[],$N=new T5,G9=new A7,g0=new a7,u0=new d5;class M4 extends a7{constructor(D,$,Y){super(D,$);this.isInstancedMesh=!0,this.instanceMatrix=new H0(new Float32Array(Y*16),16),this.instanceColor=null,this.morphTexture=null,this.count=Y,this.boundingBox=null,this.boundingSphere=null;for(let X=0;X<Y;X++)this.setMatrixAt(X,G9)}computeBoundingBox(){let D=this.geometry,$=this.count;if(this.boundingBox===null)this.boundingBox=new T5;if(D.boundingBox===null)D.computeBoundingBox();this.boundingBox.makeEmpty();for(let Y=0;Y<$;Y++)this.getMatrixAt(Y,L0),$N.copy(D.boundingBox).applyMatrix4(L0),this.boundingBox.union($N)}computeBoundingSphere(){let D=this.geometry,$=this.count;if(this.boundingSphere===null)this.boundingSphere=new d5;if(D.boundingSphere===null)D.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let Y=0;Y<$;Y++)this.getMatrixAt(Y,L0),u0.copy(D.boundingSphere).applyMatrix4(L0),this.boundingSphere.union(u0)}copy(D,$){return super.copy(D,$),this.instanceMatrix.copy(D.instanceMatrix),this.morphTexture=D.morphTexture!==null?D.morphTexture.clone():null,this.instanceColor=D.instanceColor!==null?D.instanceColor.clone():null,this.count=D.count,this.boundingBox=D.boundingBox!==null?D.boundingBox.clone():null,this.boundingSphere=D.boundingSphere!==null?D.boundingSphere.clone():null,this}getColorAt(D,$){if(this.instanceColor===null)return $.setRGB(1,1,1);else return $.fromArray(this.instanceColor.array,D*3)}getMatrixAt(D,$){return $.fromArray(this.instanceMatrix.array,D*16)}getMorphAt(D,$){let Y=$.morphTargetInfluences,X=this.morphTexture.source.data.data,N=Y.length+1,K=D*N+1;for(let M=0;M<Y.length;M++)Y[M]=X[K+M]}raycast(D,$){let Y=this.matrixWorld,X=this.count;if(g0.geometry=this.geometry,g0.material=this.material,g0.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(u0.copy(this.boundingSphere),u0.applyMatrix4(Y),D.ray.intersectsSphere(u0)===!1)return;for(let N=0;N<X;N++){this.getMatrixAt(N,L0),DN.multiplyMatrices(Y,L0),g0.matrixWorld=DN,g0.raycast(D,gD);for(let K=0,M=gD.length;K<M;K++){let J=gD[K];J.instanceId=N,J.object=this,$.push(J)}gD.length=0}}setColorAt(D,$){if(this.instanceColor===null)this.instanceColor=new H0(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return $.toArray(this.instanceColor.array,D*3),this}setMatrixAt(D,$){return $.toArray(this.instanceMatrix.array,D*16),this}setMorphAt(D,$){let Y=$.morphTargetInfluences,X=Y.length+1;if(this.morphTexture===null)this.morphTexture=new K5(new Float32Array(X*this.count),X,this.count,1028,1015);let N=this.morphTexture.source.data.data,K=0;for(let L=0;L<Y.length;L++)K+=Y[L];let M=this.geometry.morphTargetsRelative?1:1-K,J=X*D;return N[J]=M,N.set(Y,J+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var V2=new d5,E9=new v7(0.5,0.5),uD=new i;class g5{constructor(D=new I5,$=new I5,Y=new I5,X=new I5,N=new I5,K=new I5){this.planes=[D,$,Y,X,N,K]}set(D,$,Y,X,N,K){let M=this.planes;return M[0].copy(D),M[1].copy($),M[2].copy(Y),M[3].copy(X),M[4].copy(N),M[5].copy(K),this}copy(D){let $=this.planes;for(let Y=0;Y<6;Y++)$[Y].copy(D.planes[Y]);return this}setFromProjectionMatrix(D,$=2000,Y=!1){let X=this.planes,N=D.elements,K=N[0],M=N[1],J=N[2],L=N[3],Q=N[4],B=N[5],Z=N[6],W=N[7],O=N[8],C=N[9],R=N[10],G=N[11],E=N[12],q=N[13],F=N[14],U=N[15];if(X[0].setComponents(L-K,W-Q,G-O,U-E).normalize(),X[1].setComponents(L+K,W+Q,G+O,U+E).normalize(),X[2].setComponents(L+M,W+B,G+C,U+q).normalize(),X[3].setComponents(L-M,W-B,G-C,U-q).normalize(),Y)X[4].setComponents(J,Z,R,F).normalize(),X[5].setComponents(L-J,W-Z,G-R,U-F).normalize();else if(X[4].setComponents(L-J,W-Z,G-R,U-F).normalize(),$===2000)X[5].setComponents(L+J,W+Z,G+R,U+F).normalize();else if($===2001)X[5].setComponents(J,Z,R,F).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+$);return this}intersectsObject(D){if(D.boundingSphere!==void 0){if(D.boundingSphere===null)D.computeBoundingSphere();V2.copy(D.boundingSphere).applyMatrix4(D.matrixWorld)}else{let $=D.geometry;if($.boundingSphere===null)$.computeBoundingSphere();V2.copy($.boundingSphere).applyMatrix4(D.matrixWorld)}return this.intersectsSphere(V2)}intersectsSprite(D){V2.center.set(0,0,0);let $=E9.distanceTo(D.center);return V2.radius=0.7071067811865476+$,V2.applyMatrix4(D.matrixWorld),this.intersectsSphere(V2)}intersectsSphere(D){let $=this.planes,Y=D.center,X=-D.radius;for(let N=0;N<6;N++)if($[N].distanceToPoint(Y)<X)return!1;return!0}intersectsBox(D){let $=this.planes;for(let Y=0;Y<6;Y++){let X=$[Y];if(uD.x=X.normal.x>0?D.max.x:D.min.x,uD.y=X.normal.y>0?D.max.y:D.min.y,uD.z=X.normal.z>0?D.max.z:D.min.z,X.distanceToPoint(uD)<0)return!1}return!0}containsPoint(D){let $=this.planes;for(let Y=0;Y<6;Y++)if($[Y].distanceToPoint(D)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var YN=new A7;class J4{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(D){let $=D.cameras,Y=this._frustums;for(let X=0;X<$.length;X++){let N=$[X];if(YN.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Y[X]===void 0)Y[X]=new g5;Y[X].setFromProjectionMatrix(YN,N.coordinateSystem,N.reversedDepth)}return this._count=$.length,this}getFrustum(D){return this._frustums[D]}intersectsObject(D){let $=this._frustums;for(let Y=0;Y<this._count;Y++)if($[Y].intersectsObject(D))return!0;return!1}intersectsSprite(D){let $=this._frustums;for(let Y=0;Y<this._count;Y++)if($[Y].intersectsSprite(D))return!0;return!1}intersectsSphere(D){let $=this._frustums;for(let Y=0;Y<this._count;Y++)if($[Y].intersectsSphere(D))return!0;return!1}intersectsBox(D){let $=this._frustums;for(let Y=0;Y<this._count;Y++)if($[Y].intersectsBox(D))return!0;return!1}containsPoint(D){let $=this._frustums;for(let Y=0;Y<this._count;Y++)if($[Y].containsPoint(D))return!0;return!1}copy(D){this.coordinateSystem=D.coordinateSystem;let $=this._frustums,Y=D._frustums;for(let X=0;X<D._count;X++){if($[X]===void 0)$[X]=new g5;$[X].copy(Y[X])}return this._count=D._count,this}clone(){return new J4().copy(this)}}class L4 extends y3{constructor(D=[],$=301,Y,X,N,K,M,J,L,Q){super(D,$,Y,X,N,K,M,J,L,Q);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(D){this.image=D}}class YD extends y3{constructor(D,$,Y,X,N,K,M,J,L){super(D,$,Y,X,N,K,M,J,L);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Z2 extends y3{constructor(D,$,Y=1014,X,N,K,M=1003,J=1003,L,Q=1026,B=1){if(Q!==1026&&Q!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let Z={width:D,height:$,depth:B};super(Z,X,N,K,M,J,Q,Y,L);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(D){return super.copy(D),this.source=new a0(Object.assign({},D.image)),this.compareFunction=D.compareFunction,this}toJSON(D){let $=super.toJSON(D);return $.compareFunction=this.compareFunction,$}}class Q4 extends Z2{constructor(D,$=1014,Y=301,X,N,K=1003,M=1003,J,L=1026){let Q={width:D,height:D,depth:1},B=[Q,Q,Q,Q,Q,Q];super(D,D,$,Y,X,N,K,M,J,L);this.image=B,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(D){this.image=D}}class W4 extends y3{constructor(D=null){super();this.sourceTexture=D,this.isExternalTexture=!0}copy(D){return super.copy(D),this.sourceTexture=D.sourceTexture,this}}class q0 extends Y3{constructor(D=1,$=1,Y=1,X=1,N=1,K=1){super();this.type="BoxGeometry",this.parameters={width:D,height:$,depth:Y,widthSegments:X,heightSegments:N,depthSegments:K};let M=this;X=Math.floor(X),N=Math.floor(N),K=Math.floor(K);let J=[],L=[],Q=[],B=[],Z=0,W=0;O("z","y","x",-1,-1,Y,$,D,K,N,0),O("z","y","x",1,-1,Y,$,-D,K,N,1),O("x","z","y",1,1,D,Y,$,X,K,2),O("x","z","y",1,-1,D,Y,-$,X,K,3),O("x","y","z",1,-1,D,$,Y,X,N,4),O("x","y","z",-1,-1,D,$,-Y,X,N,5),this.setIndex(J),this.setAttribute("position",new l7(L,3)),this.setAttribute("normal",new l7(Q,3)),this.setAttribute("uv",new l7(B,2));function O(C,R,G,E,q,F,U,A,P,H,_){let k=F/P,j=U/H,I=F/2,w=U/2,V=A/2,z=P+1,f=H+1,T=0,y=0,o=new i;for(let v=0;v<f;v++){let p=v*j-w;for(let l=0;l<z;l++){let x=l*k-I;o[C]=x*E,o[R]=p*q,o[G]=V,L.push(o.x,o.y,o.z),o[C]=0,o[R]=0,o[G]=A>0?1:-1,Q.push(o.x,o.y,o.z),B.push(l/P),B.push(1-v/H),T+=1}}for(let v=0;v<H;v++)for(let p=0;p<P;p++){let l=Z+p+z*v,x=Z+p+z*(v+1),b=Z+(p+1)+z*(v+1),d=Z+(p+1)+z*v;J.push(l,x,d),J.push(x,b,d),y+=6}M.addGroup(W,y,_),W+=y,Z+=T}}copy(D){return super.copy(D),this.parameters=Object.assign({},D.parameters),this}static fromJSON(D){return new q0(D.width,D.height,D.depth,D.widthSegments,D.heightSegments,D.depthSegments)}}class v2 extends Y3{constructor(D=1,$=1,Y=1,X=1){super();this.type="PlaneGeometry",this.parameters={width:D,height:$,widthSegments:Y,heightSegments:X};let N=D/2,K=$/2,M=Math.floor(Y),J=Math.floor(X),L=M+1,Q=J+1,B=D/M,Z=$/J,W=[],O=[],C=[],R=[];for(let G=0;G<Q;G++){let E=G*Z-K;for(let q=0;q<L;q++){let F=q*B-N;O.push(F,-E,0),C.push(0,0,1),R.push(q/M),R.push(1-G/J)}}for(let G=0;G<J;G++)for(let E=0;E<M;E++){let q=E+L*G,F=E+L*(G+1),U=E+1+L*(G+1),A=E+1+L*G;W.push(q,F,A),W.push(F,U,A)}this.setIndex(W),this.setAttribute("position",new l7(O,3)),this.setAttribute("normal",new l7(C,3)),this.setAttribute("uv",new l7(R,2))}copy(D){return super.copy(D),this.parameters=Object.assign({},D.parameters),this}static fromJSON(D){return new v2(D.width,D.height,D.widthSegments,D.heightSegments)}}class XD extends Y3{constructor(D=1,$=32,Y=16,X=0,N=Math.PI*2,K=0,M=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:D,widthSegments:$,heightSegments:Y,phiStart:X,phiLength:N,thetaStart:K,thetaLength:M},$=Math.max(3,Math.floor($)),Y=Math.max(2,Math.floor(Y));let J=Math.min(K+M,Math.PI),L=0,Q=[],B=new i,Z=new i,W=[],O=[],C=[],R=[];for(let G=0;G<=Y;G++){let E=[],q=G/Y,F=K+q*M,U=D*Math.cos(F),A=Math.sqrt(D*D-U*U),P=0;if(G===0&&K===0)P=0.5/$;else if(G===Y&&J===Math.PI)P=-0.5/$;for(let H=0;H<=$;H++){let _=H/$,k=X+_*N;B.x=-A*Math.cos(k),B.y=U,B.z=A*Math.sin(k),O.push(B.x,B.y,B.z),Z.copy(B).normalize(),C.push(Z.x,Z.y,Z.z),R.push(_+P,1-q),E.push(L++)}Q.push(E)}for(let G=0;G<Y;G++)for(let E=0;E<$;E++){let q=Q[G][E+1],F=Q[G][E],U=Q[G+1][E],A=Q[G+1][E+1];if(G!==0||K>0)W.push(q,F,A);if(G!==Y-1||J<Math.PI)W.push(F,U,A)}this.setIndex(W),this.setAttribute("position",new l7(O,3)),this.setAttribute("normal",new l7(C,3)),this.setAttribute("uv",new l7(R,2))}copy(D){return super.copy(D),this.parameters=Object.assign({},D.parameters),this}static fromJSON(D){return new XD(D.radius,D.widthSegments,D.heightSegments,D.phiStart,D.phiLength,D.thetaStart,D.thetaLength)}}function f2(D){let $={};for(let Y in D){$[Y]={};for(let X in D[Y]){let N=D[Y][X];if(XN(N))if(N.isRenderTargetTexture)P7("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),$[Y][X]=null;else $[Y][X]=N.clone();else if(Array.isArray(N))if(XN(N[0])){let K=[];for(let M=0,J=N.length;M<J;M++)K[M]=N[M].clone();$[Y][X]=K}else $[Y][X]=N.slice();else $[Y][X]=N}}return $}function n3(D){let $={};for(let Y=0;Y<D.length;Y++){let X=f2(D[Y]);for(let N in X)$[N]=X[N]}return $}function XN(D){return D&&(D.isColor||D.isMatrix3||D.isMatrix4||D.isVector2||D.isVector3||D.isVector4||D.isTexture||D.isQuaternion)}function H9(D){let $=[];for(let Y=0;Y<D.length;Y++)$.push(D[Y].clone());return $}function VY(D){let $=D.getRenderTarget();if($===null)return D.outputColorSpace;if($.isXRRenderTarget===!0)return $.texture.colorSpace;return c7.workingColorSpace}var W8={clone:f2,merge:n3},U9=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,B9=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class E3 extends j2{constructor(D){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=U9,this.fragmentShader=B9,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,D!==void 0)this.setValues(D)}copy(D){return super.copy(D),this.fragmentShader=D.fragmentShader,this.vertexShader=D.vertexShader,this.uniforms=f2(D.uniforms),this.uniformsGroups=H9(D.uniformsGroups),this.defines=Object.assign({},D.defines),this.wireframe=D.wireframe,this.wireframeLinewidth=D.wireframeLinewidth,this.fog=D.fog,this.lights=D.lights,this.clipping=D.clipping,this.extensions=Object.assign({},D.extensions),this.glslVersion=D.glslVersion,this.defaultAttributeValues=Object.assign({},D.defaultAttributeValues),this.index0AttributeName=D.index0AttributeName,this.uniformsNeedUpdate=D.uniformsNeedUpdate,this}toJSON(D){let $=super.toJSON(D);$.glslVersion=this.glslVersion,$.uniforms={};for(let X in this.uniforms){let K=this.uniforms[X].value;if(K&&K.isTexture)$.uniforms[X]={type:"t",value:K.toJSON(D).uuid};else if(K&&K.isColor)$.uniforms[X]={type:"c",value:K.getHex()};else if(K&&K.isVector2)$.uniforms[X]={type:"v2",value:K.toArray()};else if(K&&K.isVector3)$.uniforms[X]={type:"v3",value:K.toArray()};else if(K&&K.isVector4)$.uniforms[X]={type:"v4",value:K.toArray()};else if(K&&K.isMatrix3)$.uniforms[X]={type:"m3",value:K.toArray()};else if(K&&K.isMatrix4)$.uniforms[X]={type:"m4",value:K.toArray()};else $.uniforms[X]={value:K}}if(Object.keys(this.defines).length>0)$.defines=this.defines;$.vertexShader=this.vertexShader,$.fragmentShader=this.fragmentShader,$.lights=this.lights,$.clipping=this.clipping;let Y={};for(let X in this.extensions)if(this.extensions[X]===!0)Y[X]=!0;if(Object.keys(Y).length>0)$.extensions=Y;return $}fromJSON(D,$){if(super.fromJSON(D,$),D.uniforms!==void 0)for(let Y in D.uniforms){let X=D.uniforms[Y];switch(this.uniforms[Y]={},X.type){case"t":this.uniforms[Y].value=$[X.value]||null;break;case"c":this.uniforms[Y].value=new O7().setHex(X.value);break;case"v2":this.uniforms[Y].value=new v7().fromArray(X.value);break;case"v3":this.uniforms[Y].value=new i().fromArray(X.value);break;case"v4":this.uniforms[Y].value=new X3().fromArray(X.value);break;case"m3":this.uniforms[Y].value=new f7().fromArray(X.value);break;case"m4":this.uniforms[Y].value=new A7().fromArray(X.value);break;default:this.uniforms[Y].value=X.value}}if(D.defines!==void 0)this.defines=D.defines;if(D.vertexShader!==void 0)this.vertexShader=D.vertexShader;if(D.fragmentShader!==void 0)this.fragmentShader=D.fragmentShader;if(D.glslVersion!==void 0)this.glslVersion=D.glslVersion;if(D.extensions!==void 0)for(let Y in D.extensions)this.extensions[Y]=D.extensions[Y];if(D.lights!==void 0)this.lights=D.lights;if(D.clipping!==void 0)this.clipping=D.clipping;return this}}class IY extends E3{constructor(D){super(D);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class W5 extends j2{constructor(D){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new O7(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new O7(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new v7(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new O5,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(D)}copy(D){return super.copy(D),this.defines={STANDARD:""},this.color.copy(D.color),this.roughness=D.roughness,this.metalness=D.metalness,this.map=D.map,this.lightMap=D.lightMap,this.lightMapIntensity=D.lightMapIntensity,this.aoMap=D.aoMap,this.aoMapIntensity=D.aoMapIntensity,this.emissive.copy(D.emissive),this.emissiveMap=D.emissiveMap,this.emissiveIntensity=D.emissiveIntensity,this.bumpMap=D.bumpMap,this.bumpScale=D.bumpScale,this.normalMap=D.normalMap,this.normalMapType=D.normalMapType,this.normalScale.copy(D.normalScale),this.displacementMap=D.displacementMap,this.displacementScale=D.displacementScale,this.displacementBias=D.displacementBias,this.roughnessMap=D.roughnessMap,this.metalnessMap=D.metalnessMap,this.alphaMap=D.alphaMap,this.envMap=D.envMap,this.envMapRotation.copy(D.envMapRotation),this.envMapIntensity=D.envMapIntensity,this.wireframe=D.wireframe,this.wireframeLinewidth=D.wireframeLinewidth,this.wireframeLinecap=D.wireframeLinecap,this.wireframeLinejoin=D.wireframeLinejoin,this.flatShading=D.flatShading,this.fog=D.fog,this}}class kY extends j2{constructor(D){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(D)}copy(D){return super.copy(D),this.depthPacking=D.depthPacking,this.map=D.map,this.alphaMap=D.alphaMap,this.displacementMap=D.displacementMap,this.displacementScale=D.displacementScale,this.displacementBias=D.displacementBias,this.wireframe=D.wireframe,this.wireframeLinewidth=D.wireframeLinewidth,this}}class TY extends j2{constructor(D){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(D)}copy(D){return super.copy(D),this.map=D.map,this.alphaMap=D.alphaMap,this.displacementMap=D.displacementMap,this.displacementScale=D.displacementScale,this.displacementBias=D.displacementBias,this}}function Q0(D,$){if(!D||D.constructor===$)return D;if(typeof $.BYTES_PER_ELEMENT==="number")return new $(D);return Array.prototype.slice.call(D)}function mD(D){return D!==void 0&&D.inTangents!==void 0&&D.outTangents!==void 0}class y2{constructor(D,$,Y,X){this.parameterPositions=D,this._cachedIndex=0,this.resultBuffer=X!==void 0?X:new $.constructor(Y),this.sampleValues=$,this.valueSize=Y,this.settings=null,this.DefaultSettings_={}}evaluate(D){let $=this.parameterPositions,Y=this._cachedIndex,X=$[Y],N=$[Y-1];Y:{D:{let K;$:{X:if(!(D<X)){for(let M=Y+2;;){if(X===void 0){if(D<N)break X;return Y=$.length,this._cachedIndex=Y,this.copySampleValue_(Y-1)}if(Y===M)break;if(N=X,X=$[++Y],D<X)break D}K=$.length;break $}if(!(D>=N)){let M=$[1];if(D<M)Y=2,N=M;for(let J=Y-2;;){if(N===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Y===J)break;if(X=N,N=$[--Y-1],D>=N)break D}K=Y,Y=0;break $}break Y}while(Y<K){let M=Y+K>>>1;if(D<$[M])K=M;else Y=M+1}if(X=$[Y],N=$[Y-1],N===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(X===void 0)return Y=$.length,this._cachedIndex=Y,this.copySampleValue_(Y-1)}this._cachedIndex=Y,this.intervalChanged_(Y,N,X)}return this.interpolate_(Y,N,D,X)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(D){let $=this.resultBuffer,Y=this.sampleValues,X=this.valueSize,N=D*X;for(let K=0;K!==X;++K)$[K]=Y[N+K];return $}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class zY extends y2{constructor(D,$,Y,X){super(D,$,Y,X);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(D,$,Y){let X=this.parameterPositions,N=D-2,K=D+1,M=X[N],J=X[K];if(M===void 0)switch(this.getSettings_().endingStart){case 2401:N=D,M=2*$-Y;break;case 2402:N=X.length-2,M=$+X[N]-X[N+1];break;default:N=D,M=Y}if(J===void 0)switch(this.getSettings_().endingEnd){case 2401:K=D,J=2*Y-$;break;case 2402:K=1,J=Y+X[1]-X[0];break;default:K=D-1,J=$}let L=(Y-$)*0.5,Q=this.valueSize;this._weightPrev=L/($-M),this._weightNext=L/(J-Y),this._offsetPrev=N*Q,this._offsetNext=K*Q}interpolate_(D,$,Y,X){let N=this.resultBuffer,K=this.sampleValues,M=this.valueSize,J=D*M,L=J-M,Q=this._offsetPrev,B=this._offsetNext,Z=this._weightPrev,W=this._weightNext,O=(Y-$)/(X-$),C=O*O,R=C*O,G=-Z*R+2*Z*C-Z*O,E=(1+Z)*R+(-1.5-2*Z)*C+(-0.5+Z)*O+1,q=(-1-W)*R+(1.5+W)*C+0.5*O,F=W*R-W*C;for(let U=0;U!==M;++U)N[U]=G*K[Q+U]+E*K[L+U]+q*K[J+U]+F*K[B+U];return N}}class SY extends y2{constructor(D,$,Y,X){super(D,$,Y,X)}interpolate_(D,$,Y,X){let N=this.resultBuffer,K=this.sampleValues,M=this.valueSize,J=D*M,L=J-M,Q=(Y-$)/(X-$),B=1-Q;for(let Z=0;Z!==M;++Z)N[Z]=K[L+Z]*B+K[J+Z]*Q;return N}}class wY extends y2{constructor(D,$,Y,X){super(D,$,Y,X)}interpolate_(D){return this.copySampleValue_(D-1)}}class jY extends y2{interpolate_(D,$,Y,X){let N=this.resultBuffer,K=this.sampleValues,M=this.valueSize,J=D*M,L=J-M,Q=this.inTangents,B=this.outTangents;if(!Q||!B){let O=(Y-$)/(X-$),C=1-O;for(let R=0;R!==M;++R)N[R]=K[L+R]*C+K[J+R]*O;return N}let Z=M*2,W=D-1;for(let O=0;O!==M;++O){let C=K[L+O],R=K[J+O],G=W*Z+O*2,E=B[G],q=B[G+1],F=D*Z+O*2,U=Q[F],A=Q[F+1],P=F9(Y,$,E,U,X);N[O]=Z8(P,C,q,A,R)}return N}}function Z8(D,$,Y,X,N){let K=1-D;return K*K*K*$+3*K*K*D*Y+3*K*D*D*X+D*D*D*N}function C9(D,$,Y,X,N){let K=1-D;return 3*K*K*(Y-$)+6*K*D*(X-Y)+3*D*D*(N-X)}function F9(D,$,Y,X,N){let K=(D-$)/(N-$);for(let M=0;M<8;M++){let J=Z8(K,$,Y,X,N)-D;if(Math.abs(J)<0.0000000001)break;let L=C9(K,$,Y,X,N);if(Math.abs(L)<0.0000000001)break;K=Math.max(0,Math.min(1,K-J/L))}return K}class Z5{constructor(D,$,Y,X){if(D===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if($===void 0||$.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+D);this.name=D,this.times=Q0($,this.TimeBufferType),this.values=Q0(Y,this.ValueBufferType),this.setInterpolation(X||this.DefaultInterpolation)}static toJSON(D){let $=D.constructor,Y;if($.toJSON!==this.toJSON)Y=$.toJSON(D);else{Y={name:D.name,times:Q0(D.times,Array),values:Q0(D.values,Array)};let X=D.getInterpolation();if(X!==D.DefaultInterpolation)Y.interpolation=X;if(mD(D.settings))Y.settings={inTangents:Q0(D.settings.inTangents,Array),outTangents:Q0(D.settings.outTangents,Array)}}return Y.type=D.ValueTypeName,Y}InterpolantFactoryMethodDiscrete(D){return new wY(this.times,this.values,this.getValueSize(),D)}InterpolantFactoryMethodLinear(D){return new SY(this.times,this.values,this.getValueSize(),D)}InterpolantFactoryMethodSmooth(D){return new zY(this.times,this.values,this.getValueSize(),D)}InterpolantFactoryMethodBezier(D){let $=new jY(this.times,this.values,this.getValueSize(),D);if(this.settings)$.inTangents=this.settings.inTangents,$.outTangents=this.settings.outTangents;return $}setInterpolation(D){let $;switch(D){case 2300:$=this.InterpolantFactoryMethodDiscrete;break;case 2301:$=this.InterpolantFactoryMethodLinear;break;case 2302:$=this.InterpolantFactoryMethodSmooth;break;case 2303:$=this.InterpolantFactoryMethodBezier;break}if($===void 0){let Y="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(D!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(Y);return P7("KeyframeTrack:",Y),this}return this.createInterpolant=$,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(D){if(D!==0){let $=this.times;for(let Y=0,X=$.length;Y!==X;++Y)$[Y]+=D;if(mD(this.settings))NN(this.settings.inTangents,D),NN(this.settings.outTangents,D)}return this}scale(D){if(D!==1){let $=this.times;for(let Y=0,X=$.length;Y!==X;++Y)$[Y]*=D;if(mD(this.settings))KN(this.settings.inTangents,D),KN(this.settings.outTangents,D)}return this}trim(D,$){let Y=this.times,X=Y.length,N=0,K=X-1;while(N!==X&&Y[N]<D)++N;while(K!==-1&&Y[K]>$)--K;if(++K,N!==0||K!==X){if(N>=K)K=Math.max(K,1),N=K-1;let M=this.getValueSize();this.times=Y.slice(N,K),this.values=this.values.slice(N*M,K*M)}return this}validate(){let D=!0,$=this.getValueSize();if($-Math.floor($)!==0)T7("KeyframeTrack: Invalid value size in track.",this),D=!1;let Y=this.times,X=this.values,N=Y.length;if(N===0)T7("KeyframeTrack: Track is empty.",this),D=!1;let K=null;for(let M=0;M!==N;M++){let J=Y[M];if(typeof J==="number"&&isNaN(J)){T7("KeyframeTrack: Time is not a valid number.",this,M,J),D=!1;break}if(K!==null&&K>J){T7("KeyframeTrack: Out of order keys.",this,M,J,K),D=!1;break}K=J}if(X!==void 0){if(cK(X))for(let M=0,J=X.length;M!==J;++M){let L=X[M];if(isNaN(L)){T7("KeyframeTrack: Value is not a valid number.",this,M,L),D=!1;break}}}return D}optimize(){let D=this.times.slice(),$=this.values.slice(),Y=this.getValueSize(),X=this.getInterpolation()===2302,N=D.length-1,K=1;for(let M=1;M<N;++M){let J=!1,L=D[M],Q=D[M+1];if(L!==Q&&(M!==1||L!==D[0]))if(!X){let B=M*Y,Z=B-Y,W=B+Y;for(let O=0;O!==Y;++O){let C=$[B+O];if(C!==$[Z+O]||C!==$[W+O]){J=!0;break}}}else J=!0;if(J){if(M!==K){D[K]=D[M];let B=M*Y,Z=K*Y;for(let W=0;W!==Y;++W)$[Z+W]=$[B+W]}++K}}if(N>0){D[K]=D[N];for(let M=N*Y,J=K*Y,L=0;L!==Y;++L)$[J+L]=$[M+L];++K}if(K!==D.length)this.times=D.slice(0,K),this.values=$.slice(0,K*Y);else this.times=D,this.values=$;return this}clone(){let D=this.times.slice(),$=this.values.slice(),X=new this.constructor(this.name,D,$);if(X.createInterpolant=this.createInterpolant,mD(this.settings))X.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return X}}function NN(D,$){for(let Y=0,X=D.length;Y!==X;Y+=2)D[Y]+=$}function KN(D,$){for(let Y=0,X=D.length;Y!==X;Y+=2)D[Y]*=$}Z5.prototype.ValueTypeName="";Z5.prototype.TimeBufferType=Float32Array;Z5.prototype.ValueBufferType=Float32Array;Z5.prototype.DefaultInterpolation=2301;class b2 extends Z5{constructor(D,$,Y){super(D,$,Y)}}b2.prototype.ValueTypeName="bool";b2.prototype.ValueBufferType=Array;b2.prototype.DefaultInterpolation=2300;b2.prototype.InterpolantFactoryMethodLinear=void 0;b2.prototype.InterpolantFactoryMethodSmooth=void 0;class vY extends Z5{constructor(D,$,Y,X){super(D,$,Y,X)}}vY.prototype.ValueTypeName="color";class fY extends Z5{constructor(D,$,Y,X){super(D,$,Y,X)}}fY.prototype.ValueTypeName="number";class yY extends y2{constructor(D,$,Y,X){super(D,$,Y,X)}interpolate_(D,$,Y,X){let N=this.resultBuffer,K=this.sampleValues,M=this.valueSize,J=(Y-$)/(X-$),L=D*M;for(let Q=L+M;L!==Q;L+=4)N3.slerpFlat(N,0,K,L-M,K,L,J);return N}}class Z4 extends Z5{constructor(D,$,Y,X){super(D,$,Y,X)}InterpolantFactoryMethodLinear(D){return new yY(this.times,this.values,this.getValueSize(),D)}}Z4.prototype.ValueTypeName="quaternion";Z4.prototype.InterpolantFactoryMethodSmooth=void 0;class h2 extends Z5{constructor(D,$,Y){super(D,$,Y)}}h2.prototype.ValueTypeName="string";h2.prototype.ValueBufferType=Array;h2.prototype.DefaultInterpolation=2300;h2.prototype.InterpolantFactoryMethodLinear=void 0;h2.prototype.InterpolantFactoryMethodSmooth=void 0;class bY extends Z5{constructor(D,$,Y,X){super(D,$,Y,X)}}bY.prototype.ValueTypeName="vector";class hY{constructor(D,$,Y){let X=this,N=!1,K=0,M=0,J=void 0,L=[];this.onStart=void 0,this.onLoad=D,this.onProgress=$,this.onError=Y,this._abortController=null,this.itemStart=function(Q){if(M++,N===!1){if(X.onStart!==void 0)X.onStart(Q,K,M)}N=!0},this.itemEnd=function(Q){if(K++,X.onProgress!==void 0)X.onProgress(Q,K,M);if(K===M){if(N=!1,X.onLoad!==void 0)X.onLoad()}},this.itemError=function(Q){if(X.onError!==void 0)X.onError(Q)},this.resolveURL=function(Q){if(Q=Q.normalize("NFC"),J)return J(Q);return Q},this.setURLModifier=function(Q){return J=Q,this},this.addHandler=function(Q,B){return L.push(Q,B),this},this.removeHandler=function(Q){let B=L.indexOf(Q);if(B!==-1)L.splice(B,2);return this},this.getHandler=function(Q){for(let B=0,Z=L.length;B<Z;B+=2){let W=L[B],O=L[B+1];if(W.global)W.lastIndex=0;if(W.test(Q))return O}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var G8=new hY;class xY{constructor(D){if(this.manager=D!==void 0?D:G8,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(D,$){let Y=this;return new Promise(function(X,N){Y.load(D,X,$,N)})}parse(){}setCrossOrigin(D){return this.crossOrigin=D,this}setWithCredentials(D){return this.withCredentials=D,this}setPath(D){return this.path=D,this}setResourcePath(D){return this.resourcePath=D,this}setRequestHeader(D){return this.requestHeader=D,this}setPriority(D){return this.priority=D,this}setCache(D){return this.cache=D,this}abort(){return this}}xY.DEFAULT_MATERIAL_NAME="__DEFAULT";class G4 extends _3{static registerNode(D){this.prototype._lightNode=D}constructor(D,$=1){super();this.isLight=!0,this.type="Light",this.color=new O7(D),this.intensity=$}copy(D,$){return super.copy(D,$),this.color.copy(D.color),this.intensity=D.intensity,this}toJSON(D){let $=super.toJSON(D);return $.object.color=this.color.getHex(),$.object.intensity=this.intensity,$}}class E4 extends G4{constructor(D,$,Y){super(D,Y);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_3.DEFAULT_UP),this.updateMatrix(),this.groundColor=new O7($)}copy(D,$){return super.copy(D,$),this.groundColor.copy(D.groundColor),this}toJSON(D){let $=super.toJSON(D);return $.object.groundColor=this.groundColor.getHex(),$}}var R$=new A7,MN=new i,JN=new i;class gY{constructor(D){this.camera=D,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new v7(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new A7,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new g5,this._frameExtents=new v7(1,1),this._viewportCount=1,this._viewports=[new X3(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(D){let $=this.camera;MN.setFromMatrixPosition(D.matrixWorld),$.position.copy(MN),JN.setFromMatrixPosition(D.target.matrixWorld),$.lookAt(JN),$.updateMatrixWorld(),this._updateMatrix($,this.matrix,this._frustum)}_updateMatrix(D,$,Y,X){R$.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Y.setFromProjectionMatrix(R$,D.coordinateSystem,D.reversedDepth);let N=this._frameExtents,K=X?X.z/N.x:1,M=X?X.w/N.y:1,J=X?X.x/N.x:0,L=X?X.y/N.y:0;if(D.coordinateSystem===2001||D.reversedDepth)$.set(0.5*K,0,0,0.5*K+J,0,0.5*M,0,0.5*M+L,0,0,1,0,0,0,0,1);else $.set(0.5*K,0,0,0.5*K+J,0,0.5*M,0,0.5*M+L,0,0,0.5,0.5,0,0,0,1);$.multiply(R$)}getViewport(D){return this._viewports[D]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(D){return this.camera=D.camera.clone(),this.intensity=D.intensity,this.bias=D.bias,this.radius=D.radius,this.autoUpdate=D.autoUpdate,this.needsUpdate=D.needsUpdate,this.normalBias=D.normalBias,this.blurSamples=D.blurSamples,this.mapSize.copy(D.mapSize),this.mapType=D.mapType,this.biasNode=D.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let D={};return D.intensity=this.intensity,D.bias=this.bias,D.normalBias=this.normalBias,D.radius=this.radius,D.blurSamples=this.blurSamples,D.mapSize=this.mapSize.toArray(),D.mapType=this.mapType,D.camera=this.camera.toJSON(!1).object,delete D.camera.matrix,D}}var pD=new i,lD=new N3,V5=new i;class H4 extends _3{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new A7,this.projectionMatrix=new A7,this.projectionMatrixInverse=new A7,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(D,$){return super.copy(D,$),this.matrixWorldInverse.copy(D.matrixWorldInverse),this.projectionMatrix.copy(D.projectionMatrix),this.projectionMatrixInverse.copy(D.projectionMatrixInverse),this.coordinateSystem=D.coordinateSystem,this}getWorldDirection(D){return super.getWorldDirection(D).negate()}updateMatrixWorld(D){if(super.updateMatrixWorld(D),this.matrixWorld.decompose(pD,lD,V5),V5.x===1&&V5.y===1&&V5.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(pD,lD,V5.set(1,1,1)).invert()}updateWorldMatrix(D,$,Y=!1){if(super.updateWorldMatrix(D,$,Y),this.matrixWorld.decompose(pD,lD,V5),V5.x===1&&V5.y===1&&V5.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(pD,lD,V5.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var X2=new i,LN=new v7,QN=new v7;class $5 extends H4{constructor(D=50,$=1,Y=0.1,X=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=D,this.zoom=1,this.near=Y,this.far=X,this.focus=10,this.aspect=$,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(D,$){return super.copy(D,$),this.fov=D.fov,this.zoom=D.zoom,this.near=D.near,this.far=D.far,this.focus=D.focus,this.aspect=D.aspect,this.view=D.view===null?null:Object.assign({},D.view),this.filmGauge=D.filmGauge,this.filmOffset=D.filmOffset,this}setFocalLength(D){let $=0.5*this.getFilmHeight()/D;this.fov=dD*2*Math.atan($),this.updateProjectionMatrix()}getFocalLength(){let D=Math.tan(r4*0.5*this.fov);return 0.5*this.getFilmHeight()/D}getEffectiveFOV(){return dD*2*Math.atan(Math.tan(r4*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(D,$,Y){X2.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(X2.x,X2.y).multiplyScalar(-D/X2.z),X2.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Y.set(X2.x,X2.y).multiplyScalar(-D/X2.z)}getViewSize(D,$){return this.getViewBounds(D,LN,QN),$.subVectors(QN,LN)}setViewOffset(D,$,Y,X,N,K){if(this.aspect=D/$,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=D,this.view.fullHeight=$,this.view.offsetX=Y,this.view.offsetY=X,this.view.width=N,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let D=this.near,$=D*Math.tan(r4*0.5*this.fov)/this.zoom,Y=2*$,X=this.aspect*Y,N=-0.5*X,K=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:J,fullHeight:L}=K;N+=K.offsetX*X/J,$-=K.offsetY*Y/L,X*=K.width/J,Y*=K.height/L}let M=this.filmOffset;if(M!==0)N+=D*M/this.getFilmWidth();this.projectionMatrix.makePerspective(N,N+X,$,$-Y,D,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(D){let $=super.toJSON(D);if($.object.fov=this.fov,$.object.zoom=this.zoom,$.object.near=this.near,$.object.far=this.far,$.object.focus=this.focus,$.object.aspect=this.aspect,this.view!==null)$.object.view=Object.assign({},this.view);return $.object.filmGauge=this.filmGauge,$.object.filmOffset=this.filmOffset,$}}class G2 extends H4{constructor(D=-1,$=1,Y=1,X=-1,N=0.1,K=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=D,this.right=$,this.top=Y,this.bottom=X,this.near=N,this.far=K,this.updateProjectionMatrix()}copy(D,$){return super.copy(D,$),this.left=D.left,this.right=D.right,this.top=D.top,this.bottom=D.bottom,this.near=D.near,this.far=D.far,this.zoom=D.zoom,this.view=D.view===null?null:Object.assign({},D.view),this}setViewOffset(D,$,Y,X,N,K){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=D,this.view.fullHeight=$,this.view.offsetX=Y,this.view.offsetY=X,this.view.width=N,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let D=(this.right-this.left)/(2*this.zoom),$=(this.top-this.bottom)/(2*this.zoom),Y=(this.right+this.left)/2,X=(this.top+this.bottom)/2,N=Y-D,K=Y+D,M=X+$,J=X-$;if(this.view!==null&&this.view.enabled){let L=(this.right-this.left)/this.view.fullWidth/this.zoom,Q=(this.top-this.bottom)/this.view.fullHeight/this.zoom;N+=L*this.view.offsetX,K=N+L*this.view.width,M-=Q*this.view.offsetY,J=M-Q*this.view.height}this.projectionMatrix.makeOrthographic(N,K,M,J,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(D){let $=super.toJSON(D);if($.object.zoom=this.zoom,$.object.left=this.left,$.object.right=this.right,$.object.top=this.top,$.object.bottom=this.bottom,$.object.near=this.near,$.object.far=this.far,this.view!==null)$.object.view=Object.assign({},this.view);return $}}class E8 extends gY{constructor(){super(new G2(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class U4 extends G4{constructor(D,$){super(D,$);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_3.DEFAULT_UP),this.updateMatrix(),this.target=new _3,this.shadow=new E8}dispose(){super.dispose(),this.shadow.dispose()}copy(D){return super.copy(D),this.target=D.target.clone(),this.shadow=D.shadow.clone(),this}toJSON(D){let $=super.toJSON(D);return $.object.shadow=this.shadow.toJSON(),$.object.target=this.target.uuid,$}}class B4 extends Y3{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(D){return super.copy(D),this.instanceCount=D.instanceCount,this}toJSON(){let D=super.toJSON();return D.instanceCount=this.instanceCount,D.isInstancedBufferGeometry=!0,D}}var W0=-90,Z0=1;class ND extends _3{constructor(D,$,Y){super();this.type="CubeCamera",this.renderTarget=Y,this.coordinateSystem=null,this.activeMipmapLevel=0;let X=new $5(W0,Z0,D,$);X.layers=this.layers,this.add(X);let N=new $5(W0,Z0,D,$);N.layers=this.layers,this.add(N);let K=new $5(W0,Z0,D,$);K.layers=this.layers,this.add(K);let M=new $5(W0,Z0,D,$);M.layers=this.layers,this.add(M);let J=new $5(W0,Z0,D,$);J.layers=this.layers,this.add(J);let L=new $5(W0,Z0,D,$);L.layers=this.layers,this.add(L)}updateCoordinateSystem(){let D=this.coordinateSystem,$=this.children.concat(),[Y,X,N,K,M,J]=$;for(let L of $)this.remove(L);if(D===2000)Y.up.set(0,1,0),Y.lookAt(1,0,0),X.up.set(0,1,0),X.lookAt(-1,0,0),N.up.set(0,0,-1),N.lookAt(0,1,0),K.up.set(0,0,1),K.lookAt(0,-1,0),M.up.set(0,1,0),M.lookAt(0,0,1),J.up.set(0,1,0),J.lookAt(0,0,-1);else if(D===2001)Y.up.set(0,-1,0),Y.lookAt(-1,0,0),X.up.set(0,-1,0),X.lookAt(1,0,0),N.up.set(0,0,1),N.lookAt(0,1,0),K.up.set(0,0,-1),K.lookAt(0,-1,0),M.up.set(0,-1,0),M.lookAt(0,0,1),J.up.set(0,-1,0),J.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+D);for(let L of $)this.add(L),L.updateMatrixWorld()}update(D,$){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Y,activeMipmapLevel:X}=this;if(this.coordinateSystem!==D.coordinateSystem)this.coordinateSystem=D.coordinateSystem,this.updateCoordinateSystem();let[N,K,M,J,L,Q]=this.children,B=D.getRenderTarget(),Z=D.getActiveCubeFace(),W=D.getActiveMipmapLevel(),O=D.xr.enabled;D.xr.enabled=!1;let C=Y.texture.mipmapsAutoUpdate;Y.texture.mipmapsAutoUpdate=!1;let R=!1;if(D.isWebGLRenderer===!0)R=D.state.buffers.depth.getReversed();else R=D.reversedDepthBuffer;if(D.setRenderTarget(Y,0,X),R&&D.autoClear===!1)D.clearDepth();if(D.render($,N),D.setRenderTarget(Y,1,X),R&&D.autoClear===!1)D.clearDepth();if(D.render($,K),D.setRenderTarget(Y,2,X),R&&D.autoClear===!1)D.clearDepth();if(D.render($,M),D.setRenderTarget(Y,3,X),R&&D.autoClear===!1)D.clearDepth();if(D.render($,J),D.setRenderTarget(Y,4,X),R&&D.autoClear===!1)D.clearDepth();if(D.render($,L),Y.texture.mipmapsAutoUpdate=C,D.setRenderTarget(Y,5,X),R&&D.autoClear===!1)D.clearDepth();D.render($,Q),D.setRenderTarget(B,Z,W),D.xr.enabled=O,Y.texture.needsPMREMUpdate=!0}}class uY extends $5{constructor(D=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=D,this.perCameraFrustumCulled=!1}}var mY="\\[\\]\\.:\\/",O9=new RegExp("["+mY+"]","g"),pY="[^"+mY+"]",R9="[^"+mY.replace("\\.","")+"]",q9=/((?:WC+[\/:])*)/.source.replace("WC",pY),_9=/(WCOD+)?/.source.replace("WCOD",R9),P9=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pY),A9=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pY),V9=new RegExp("^"+q9+_9+P9+A9+"$"),I9=["material","materials","bones","map"];class H8{constructor(D,$,Y){let X=Y||$3.parseTrackName($);this._targetGroup=D,this._bindings=D.subscribe_($,X)}getValue(D,$){this.bind();let Y=this._targetGroup.nCachedObjects_,X=this._bindings[Y];if(X!==void 0)X.getValue(D,$)}setValue(D,$){let Y=this._bindings;for(let X=this._targetGroup.nCachedObjects_,N=Y.length;X!==N;++X)Y[X].setValue(D,$)}bind(){let D=this._bindings;for(let $=this._targetGroup.nCachedObjects_,Y=D.length;$!==Y;++$)D[$].bind()}unbind(){let D=this._bindings;for(let $=this._targetGroup.nCachedObjects_,Y=D.length;$!==Y;++$)D[$].unbind()}}class $3{constructor(D,$,Y){this.path=$,this.parsedPath=Y||$3.parseTrackName($),this.node=$3.findNode(D,this.parsedPath.nodeName),this.rootNode=D,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(D,$,Y){if(!(D&&D.isAnimationObjectGroup))return new $3(D,$,Y);else return new $3.Composite(D,$,Y)}static sanitizeNodeName(D){return D.replace(/\s/g,"_").replace(O9,"")}static parseTrackName(D){let $=V9.exec(D);if($===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+D);let Y={nodeName:$[2],objectName:$[3],objectIndex:$[4],propertyName:$[5],propertyIndex:$[6]},X=Y.nodeName&&Y.nodeName.lastIndexOf(".");if(X!==void 0&&X!==-1){let N=Y.nodeName.substring(X+1);if(I9.indexOf(N)!==-1)Y.nodeName=Y.nodeName.substring(0,X),Y.objectName=N}if(Y.propertyName===null||Y.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+D);return Y}static findNode(D,$){if($===void 0||$===""||$==="."||$===-1||$===D.name||$===D.uuid)return D;if(D.skeleton){let Y=D.skeleton.getBoneByName($);if(Y!==void 0)return Y}if(D.children){let Y=function(N){for(let K=0;K<N.length;K++){let M=N[K];if(M.name===$||M.uuid===$)return M;let J=Y(M.children);if(J)return J}return null},X=Y(D.children);if(X)return X}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(D,$){D[$]=this.targetObject[this.propertyName]}_getValue_array(D,$){let Y=this.resolvedProperty;for(let X=0,N=Y.length;X!==N;++X)D[$++]=Y[X]}_getValue_arrayElement(D,$){D[$]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(D,$){this.resolvedProperty.toArray(D,$)}_setValue_direct(D,$){this.targetObject[this.propertyName]=D[$]}_setValue_direct_setNeedsUpdate(D,$){this.targetObject[this.propertyName]=D[$],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(D,$){this.targetObject[this.propertyName]=D[$],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(D,$){let Y=this.resolvedProperty;for(let X=0,N=Y.length;X!==N;++X)Y[X]=D[$++]}_setValue_array_setNeedsUpdate(D,$){let Y=this.resolvedProperty;for(let X=0,N=Y.length;X!==N;++X)Y[X]=D[$++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(D,$){let Y=this.resolvedProperty;for(let X=0,N=Y.length;X!==N;++X)Y[X]=D[$++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(D,$){this.resolvedProperty[this.propertyIndex]=D[$]}_setValue_arrayElement_setNeedsUpdate(D,$){this.resolvedProperty[this.propertyIndex]=D[$],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(D,$){this.resolvedProperty[this.propertyIndex]=D[$],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(D,$){this.resolvedProperty.fromArray(D,$)}_setValue_fromArray_setNeedsUpdate(D,$){this.resolvedProperty.fromArray(D,$),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(D,$){this.resolvedProperty.fromArray(D,$),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(D,$){this.bind(),this.getValue(D,$)}_setValue_unbound(D,$){this.bind(),this.setValue(D,$)}bind(){let D=this.node,$=this.parsedPath,Y=$.objectName,X=$.propertyName,N=$.propertyIndex;if(!D)D=$3.findNode(this.rootNode,$.nodeName),this.node=D;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!D){P7("PropertyBinding: No target node found for track: "+this.path+".");return}if(Y){let L=$.objectIndex;switch(Y){case"materials":if(!D.material){T7("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!D.material.materials){T7("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}D=D.material.materials;break;case"bones":if(!D.skeleton){T7("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}D=D.skeleton.bones;for(let Q=0;Q<D.length;Q++)if(D[Q].name===L){L=Q;break}break;case"map":if("map"in D){D=D.map;break}if(!D.material){T7("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!D.material.map){T7("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}D=D.material.map;break;default:if(D[Y]===void 0){T7("PropertyBinding: Can not bind to objectName of node undefined.",this);return}D=D[Y]}if(L!==void 0){if(D[L]===void 0){T7("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,D);return}D=D[L]}}let K=D[X];if(K===void 0){let L=$.nodeName;T7("PropertyBinding: Trying to update property for track: "+L+"."+X+" but it wasn't found.",D);return}let M=this.Versioning.None;if(this.targetObject=D,D.isMaterial===!0)M=this.Versioning.NeedsUpdate;else if(D.isObject3D===!0)M=this.Versioning.MatrixWorldNeedsUpdate;let J=this.BindingType.Direct;if(N!==void 0){if(X==="morphTargetInfluences"){if(!D.geometry){T7("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!D.geometry.morphAttributes){T7("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(D.morphTargetDictionary[N]!==void 0)N=D.morphTargetDictionary[N]}J=this.BindingType.ArrayElement,this.resolvedProperty=K,this.propertyIndex=N}else if(K.fromArray!==void 0&&K.toArray!==void 0)J=this.BindingType.HasFromToArray,this.resolvedProperty=K;else if(Array.isArray(K))J=this.BindingType.EntireArray,this.resolvedProperty=K;else this.propertyName=X;this.getValue=this.GetterByBindingType[J],this.setValue=this.SetterByBindingTypeAndVersioning[J][M]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}$3.Composite=H8;$3.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$3.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$3.prototype.GetterByBindingType=[$3.prototype._getValue_direct,$3.prototype._getValue_array,$3.prototype._getValue_arrayElement,$3.prototype._getValue_toArray];$3.prototype.SetterByBindingTypeAndVersioning=[[$3.prototype._setValue_direct,$3.prototype._setValue_direct_setNeedsUpdate,$3.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$3.prototype._setValue_array,$3.prototype._setValue_array_setNeedsUpdate,$3.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$3.prototype._setValue_arrayElement,$3.prototype._setValue_arrayElement_setNeedsUpdate,$3.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$3.prototype._setValue_fromArray,$3.prototype._setValue_fromArray_setNeedsUpdate,$3.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vG=new Float32Array(1);class C4 extends AY{constructor(D,$,Y=1){super(D,$);this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=Y}copy(D){return super.copy(D),this.meshPerAttribute=D.meshPerAttribute,this}clone(D){let $=super.clone(D);return $.meshPerAttribute=this.meshPerAttribute,$}toJSON(D){let $=super.toJSON(D);return $.isInstancedInterleavedBuffer=!0,$.meshPerAttribute=this.meshPerAttribute,$}}class U8{static{this.prototype.isMatrix2=!0}constructor(D,$,Y,X){if(this.elements=[1,0,0,1],D!==void 0)this.set(D,$,Y,X)}identity(){return this.set(1,0,0,1),this}fromArray(D,$=0){for(let Y=0;Y<4;Y++)this.elements[Y]=D[Y+$];return this}set(D,$,Y,X){let N=this.elements;return N[0]=D,N[2]=$,N[1]=Y,N[3]=X,this}}function lY(D,$,Y,X){let N=k9(X);switch(Y){case 1021:return D*$;case 1028:return D*$/N.components*N.byteLength;case 1029:return D*$/N.components*N.byteLength;case 1030:return D*$*2/N.components*N.byteLength;case 1031:return D*$*2/N.components*N.byteLength;case 1022:return D*$*3/N.components*N.byteLength;case 1023:return D*$*4/N.components*N.byteLength;case 1033:return D*$*4/N.components*N.byteLength;case 33776:case 33777:return Math.floor((D+3)/4)*Math.floor(($+3)/4)*8;case 33778:case 33779:return Math.floor((D+3)/4)*Math.floor(($+3)/4)*16;case 35841:case 35843:return Math.max(D,16)*Math.max($,8)/4;case 35840:case 35842:return Math.max(D,8)*Math.max($,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((D+3)/4)*Math.floor(($+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((D+3)/4)*Math.floor(($+3)/4)*16;case 37808:return Math.floor((D+3)/4)*Math.floor(($+3)/4)*16;case 37809:return Math.floor((D+4)/5)*Math.floor(($+3)/4)*16;case 37810:return Math.floor((D+4)/5)*Math.floor(($+4)/5)*16;case 37811:return Math.floor((D+5)/6)*Math.floor(($+4)/5)*16;case 37812:return Math.floor((D+5)/6)*Math.floor(($+5)/6)*16;case 37813:return Math.floor((D+7)/8)*Math.floor(($+4)/5)*16;case 37814:return Math.floor((D+7)/8)*Math.floor(($+5)/6)*16;case 37815:return Math.floor((D+7)/8)*Math.floor(($+7)/8)*16;case 37816:return Math.floor((D+9)/10)*Math.floor(($+4)/5)*16;case 37817:return Math.floor((D+9)/10)*Math.floor(($+5)/6)*16;case 37818:return Math.floor((D+9)/10)*Math.floor(($+7)/8)*16;case 37819:return Math.floor((D+9)/10)*Math.floor(($+9)/10)*16;case 37820:return Math.floor((D+11)/12)*Math.floor(($+9)/10)*16;case 37821:return Math.floor((D+11)/12)*Math.floor(($+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(D/4)*Math.ceil($/4)*16;case 36283:case 36284:return Math.ceil(D/4)*Math.ceil($/4)*8;case 36285:case 36286:return Math.ceil(D/4)*Math.ceil($/4)*16}throw Error(`Unable to determine texture byte length for ${Y} format.`)}function k9(D){switch(D){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${D}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)P7("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function h8(){let D=null,$=!1,Y=null,X=null;function N(K,M){X=D.requestAnimationFrame(N),Y(K,M)}return{start:function(){if($===!0)return;if(Y===null)return;if(D===null)return;X=D.requestAnimationFrame(N),$=!0},stop:function(){if(D!==null)D.cancelAnimationFrame(X);$=!1},setAnimationLoop:function(K){Y=K},setContext:function(K){D=K}}}function T9(D){let $=new WeakMap;function Y(J,L){let{array:Q,usage:B}=J,Z=Q.byteLength,W=D.createBuffer();D.bindBuffer(L,W),D.bufferData(L,Q,B),J.onUploadCallback();let O;if(Q instanceof Float32Array)O=D.FLOAT;else if(typeof Float16Array<"u"&&Q instanceof Float16Array)O=D.HALF_FLOAT;else if(Q instanceof Uint16Array)if(J.isFloat16BufferAttribute)O=D.HALF_FLOAT;else O=D.UNSIGNED_SHORT;else if(Q instanceof Int16Array)O=D.SHORT;else if(Q instanceof Uint32Array)O=D.UNSIGNED_INT;else if(Q instanceof Int32Array)O=D.INT;else if(Q instanceof Int8Array)O=D.BYTE;else if(Q instanceof Uint8Array)O=D.UNSIGNED_BYTE;else if(Q instanceof Uint8ClampedArray)O=D.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+Q);return{buffer:W,type:O,bytesPerElement:Q.BYTES_PER_ELEMENT,version:J.version,size:Z}}function X(J,L,Q){let{array:B,updateRanges:Z}=L;if(D.bindBuffer(Q,J),Z.length===0)D.bufferSubData(Q,0,B);else{Z.sort((O,C)=>O.start-C.start);let W=0;for(let O=1;O<Z.length;O++){let C=Z[W],R=Z[O];if(R.start<=C.start+C.count+1)C.count=Math.max(C.count,R.start+R.count-C.start);else++W,Z[W]=R}Z.length=W+1;for(let O=0,C=Z.length;O<C;O++){let R=Z[O];D.bufferSubData(Q,R.start*B.BYTES_PER_ELEMENT,B,R.start,R.count)}L.clearUpdateRanges()}L.onUploadCallback()}function N(J){if(J.isInterleavedBufferAttribute)J=J.data;return $.get(J)}function K(J){if(J.isInterleavedBufferAttribute)J=J.data;let L=$.get(J);if(L)D.deleteBuffer(L.buffer),$.delete(J)}function M(J,L){if(J.isInterleavedBufferAttribute)J=J.data;if(J.isGLBufferAttribute){let B=$.get(J);if(!B||B.version<J.version)$.set(J,{buffer:J.buffer,type:J.type,bytesPerElement:J.elementSize,version:J.version});return}let Q=$.get(J);if(Q===void 0)$.set(J,Y(J,L));else if(Q.version<J.version){if(Q.size!==J.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");X(Q.buffer,J,L),Q.version=J.version}}return{get:N,remove:K,update:M}}var z9=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,S9=`#ifdef USE_ALPHAHASH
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
#endif`,w9=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,j9=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v9=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,f9=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y9=`#ifdef USE_AOMAP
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
#endif`,b9=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h9=`#ifdef USE_BATCHING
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
#endif`,x9=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g9=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,u9=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m9=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p9=`#ifdef USE_IRIDESCENCE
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
#endif`,l9=`#ifdef USE_BUMPMAP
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
#endif`,d9=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,c9=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,n9=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,i9=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,o9=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,s9=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,a9=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,r9=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,t9=`#define PI 3.141592653589793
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
} // validated`,e9=`vec3 transformedNormal = objectNormal;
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
#endif`,DM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$M=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,YM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,XM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,NM="gl_FragColor = linearToOutputTexel( gl_FragColor );",KM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,MM=`#ifdef USE_ENVMAP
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
#endif`,JM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,LM=`#ifdef USE_ENVMAP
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
#endif`,QM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,WM=`#ifdef USE_ENVMAP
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
#endif`,ZM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,GM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,EM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,HM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,UM=`#ifdef USE_GRADIENTMAP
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
#endif`,CM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,FM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,OM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,RM=`#ifdef USE_ENVMAP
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
#endif`,qM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_M=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,PM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,AM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,VM=`PhysicalMaterial material;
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
#endif`,IM=`uniform sampler2D dfgLUT;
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
}`,kM=`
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
#endif`,TM=`#if defined( RE_IndirectDiffuse )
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
#endif`,zM=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,SM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xM=`#if defined( USE_POINTS_UV )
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
#endif`,gM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pM=`#if defined( USE_MORPHCOLORS )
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
#endif`,lM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dM=`#ifdef USE_MORPHTARGETS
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
#endif`,cM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,iM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,oM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,aM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rM=`#ifdef USE_NORMALMAP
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
#endif`,tM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,DJ=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$J=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,YJ=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,XJ=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,NJ=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,KJ=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,MJ=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,JJ=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,LJ=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,QJ=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,WJ=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ZJ=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,GJ=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,EJ=`float getShadowMask() {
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
}`,HJ=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,UJ=`#ifdef USE_SKINNING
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
#endif`,CJ=`#ifdef USE_SKINNING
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
#endif`,FJ=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,OJ=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,RJ=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qJ=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_J=`#ifdef USE_TRANSMISSION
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
#endif`,PJ=`#ifdef USE_TRANSMISSION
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
#endif`,AJ=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VJ=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IJ=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kJ=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,TJ=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zJ=`uniform sampler2D t2D;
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
}`,SJ=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wJ=`uniform float backgroundBlurriness;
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
}`,jJ=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vJ=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fJ=`#include <common>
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
}`,yJ=`#if DEPTH_PACKING == 3200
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
}`,bJ=`#define DISTANCE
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
}`,hJ=`#define DISTANCE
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
}`,xJ=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gJ=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uJ=`uniform float scale;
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
}`,mJ=`uniform vec3 diffuse;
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
}`,pJ=`#include <common>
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
}`,lJ=`uniform vec3 diffuse;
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
}`,dJ=`#define LAMBERT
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
}`,cJ=`#define LAMBERT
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
}`,nJ=`#define MATCAP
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
}`,iJ=`#define MATCAP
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
}`,oJ=`#define NORMAL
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
}`,sJ=`#define NORMAL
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
}`,aJ=`#define PHONG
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
}`,rJ=`#define PHONG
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
}`,tJ=`#define STANDARD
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
}`,eJ=`#define STANDARD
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
}`,DL=`#define TOON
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
}`,$L=`#define TOON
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
}`,YL=`uniform float size;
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
}`,XL=`uniform vec3 diffuse;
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
}`,NL=`#include <common>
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
}`,KL=`uniform vec3 color;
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
}`,ML=`uniform float rotation;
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
}`,JL=`uniform vec3 diffuse;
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
}`,u7={alphahash_fragment:z9,alphahash_pars_fragment:S9,alphamap_fragment:w9,alphamap_pars_fragment:j9,alphatest_fragment:v9,alphatest_pars_fragment:f9,aomap_fragment:y9,aomap_pars_fragment:b9,batching_pars_vertex:h9,batching_vertex:x9,begin_vertex:g9,beginnormal_vertex:u9,bsdfs:m9,iridescence_fragment:p9,bumpmap_pars_fragment:l9,clipping_planes_fragment:d9,clipping_planes_pars_fragment:c9,clipping_planes_pars_vertex:n9,clipping_planes_vertex:i9,color_fragment:o9,color_pars_fragment:s9,color_pars_vertex:a9,color_vertex:r9,common:t9,defaultnormal_vertex:e9,displacementmap_pars_vertex:DM,displacementmap_vertex:$M,emissivemap_fragment:YM,emissivemap_pars_fragment:XM,colorspace_fragment:NM,colorspace_pars_fragment:KM,envmap_fragment:MM,envmap_common_pars_fragment:JM,envmap_pars_fragment:LM,envmap_pars_vertex:QM,envmap_physical_pars_fragment:RM,envmap_vertex:WM,fog_vertex:ZM,fog_pars_vertex:GM,fog_fragment:EM,fog_pars_fragment:HM,gradientmap_pars_fragment:UM,lightmap_pars_fragment:BM,lights_lambert_fragment:CM,lights_lambert_pars_fragment:FM,lights_pars_begin:OM,lights_toon_fragment:qM,lights_toon_pars_fragment:_M,lights_phong_fragment:PM,lights_phong_pars_fragment:AM,lights_physical_fragment:VM,lights_physical_pars_fragment:IM,lights_fragment_begin:kM,lights_fragment_maps:TM,lights_fragment_end:zM,lightprobes_pars_fragment:SM,logdepthbuf_fragment:wM,logdepthbuf_pars_fragment:jM,logdepthbuf_pars_vertex:vM,logdepthbuf_vertex:fM,map_fragment:yM,map_pars_fragment:bM,map_particle_fragment:hM,map_particle_pars_fragment:xM,metalnessmap_fragment:gM,metalnessmap_pars_fragment:uM,morphinstance_vertex:mM,morphcolor_vertex:pM,morphnormal_vertex:lM,morphtarget_pars_vertex:dM,morphtarget_vertex:cM,normal_fragment_begin:nM,normal_fragment_maps:iM,normal_pars_fragment:oM,normal_pars_vertex:sM,normal_vertex:aM,normalmap_pars_fragment:rM,clearcoat_normal_fragment_begin:tM,clearcoat_normal_fragment_maps:eM,clearcoat_pars_fragment:DJ,iridescence_pars_fragment:$J,opaque_fragment:YJ,packing:XJ,premultiplied_alpha_fragment:NJ,project_vertex:KJ,dithering_fragment:MJ,dithering_pars_fragment:JJ,roughnessmap_fragment:LJ,roughnessmap_pars_fragment:QJ,shadowmap_pars_fragment:WJ,shadowmap_pars_vertex:ZJ,shadowmap_vertex:GJ,shadowmask_pars_fragment:EJ,skinbase_vertex:HJ,skinning_pars_vertex:UJ,skinning_vertex:BJ,skinnormal_vertex:CJ,specularmap_fragment:FJ,specularmap_pars_fragment:OJ,tonemapping_fragment:RJ,tonemapping_pars_fragment:qJ,transmission_fragment:_J,transmission_pars_fragment:PJ,uv_pars_fragment:AJ,uv_pars_vertex:VJ,uv_vertex:IJ,worldpos_vertex:kJ,background_vert:TJ,background_frag:zJ,backgroundCube_vert:SJ,backgroundCube_frag:wJ,cube_vert:jJ,cube_frag:vJ,depth_vert:fJ,depth_frag:yJ,distance_vert:bJ,distance_frag:hJ,equirect_vert:xJ,equirect_frag:gJ,linedashed_vert:uJ,linedashed_frag:mJ,meshbasic_vert:pJ,meshbasic_frag:lJ,meshlambert_vert:dJ,meshlambert_frag:cJ,meshmatcap_vert:nJ,meshmatcap_frag:iJ,meshnormal_vert:oJ,meshnormal_frag:sJ,meshphong_vert:aJ,meshphong_frag:rJ,meshphysical_vert:tJ,meshphysical_frag:eJ,meshtoon_vert:DL,meshtoon_frag:$L,points_vert:YL,points_frag:XL,shadow_vert:NL,shadow_frag:KL,sprite_vert:ML,sprite_frag:JL},Q7={common:{diffuse:{value:new O7(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new f7},alphaMap:{value:null},alphaMapTransform:{value:new f7},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new f7}},envmap:{envMap:{value:null},envMapRotation:{value:new f7},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new f7}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new f7}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new f7},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new f7},normalScale:{value:new v7(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new f7},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new f7}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new f7}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new f7}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new O7(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new O7(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new f7},alphaTest:{value:0},uvTransform:{value:new f7}},sprite:{diffuse:{value:new O7(16777215)},opacity:{value:1},center:{value:new v7(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new f7},alphaMap:{value:null},alphaMapTransform:{value:new f7},alphaTest:{value:0}}},S5={basic:{uniforms:n3([Q7.common,Q7.specularmap,Q7.envmap,Q7.aomap,Q7.lightmap,Q7.fog]),vertexShader:u7.meshbasic_vert,fragmentShader:u7.meshbasic_frag},lambert:{uniforms:n3([Q7.common,Q7.specularmap,Q7.envmap,Q7.aomap,Q7.lightmap,Q7.emissivemap,Q7.bumpmap,Q7.normalmap,Q7.displacementmap,Q7.fog,Q7.lights,{emissive:{value:new O7(0)},envMapIntensity:{value:1}}]),vertexShader:u7.meshlambert_vert,fragmentShader:u7.meshlambert_frag},phong:{uniforms:n3([Q7.common,Q7.specularmap,Q7.envmap,Q7.aomap,Q7.lightmap,Q7.emissivemap,Q7.bumpmap,Q7.normalmap,Q7.displacementmap,Q7.fog,Q7.lights,{emissive:{value:new O7(0)},specular:{value:new O7(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:u7.meshphong_vert,fragmentShader:u7.meshphong_frag},standard:{uniforms:n3([Q7.common,Q7.envmap,Q7.aomap,Q7.lightmap,Q7.emissivemap,Q7.bumpmap,Q7.normalmap,Q7.displacementmap,Q7.roughnessmap,Q7.metalnessmap,Q7.fog,Q7.lights,{emissive:{value:new O7(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:u7.meshphysical_vert,fragmentShader:u7.meshphysical_frag},toon:{uniforms:n3([Q7.common,Q7.aomap,Q7.lightmap,Q7.emissivemap,Q7.bumpmap,Q7.normalmap,Q7.displacementmap,Q7.gradientmap,Q7.fog,Q7.lights,{emissive:{value:new O7(0)}}]),vertexShader:u7.meshtoon_vert,fragmentShader:u7.meshtoon_frag},matcap:{uniforms:n3([Q7.common,Q7.bumpmap,Q7.normalmap,Q7.displacementmap,Q7.fog,{matcap:{value:null}}]),vertexShader:u7.meshmatcap_vert,fragmentShader:u7.meshmatcap_frag},points:{uniforms:n3([Q7.points,Q7.fog]),vertexShader:u7.points_vert,fragmentShader:u7.points_frag},dashed:{uniforms:n3([Q7.common,Q7.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:u7.linedashed_vert,fragmentShader:u7.linedashed_frag},depth:{uniforms:n3([Q7.common,Q7.displacementmap]),vertexShader:u7.depth_vert,fragmentShader:u7.depth_frag},normal:{uniforms:n3([Q7.common,Q7.bumpmap,Q7.normalmap,Q7.displacementmap,{opacity:{value:1}}]),vertexShader:u7.meshnormal_vert,fragmentShader:u7.meshnormal_frag},sprite:{uniforms:n3([Q7.sprite,Q7.fog]),vertexShader:u7.sprite_vert,fragmentShader:u7.sprite_frag},background:{uniforms:{uvTransform:{value:new f7},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:u7.background_vert,fragmentShader:u7.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new f7}},vertexShader:u7.backgroundCube_vert,fragmentShader:u7.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:u7.cube_vert,fragmentShader:u7.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:u7.equirect_vert,fragmentShader:u7.equirect_frag},distance:{uniforms:n3([Q7.common,Q7.displacementmap,{referencePosition:{value:new i},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:u7.distance_vert,fragmentShader:u7.distance_frag},shadow:{uniforms:n3([Q7.lights,Q7.fog,{color:{value:new O7(0)},opacity:{value:1}}]),vertexShader:u7.shadow_vert,fragmentShader:u7.shadow_frag}};S5.physical={uniforms:n3([S5.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new f7},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new f7},clearcoatNormalScale:{value:new v7(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new f7},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new f7},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new f7},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new f7},sheen:{value:0},sheenColor:{value:new O7(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new f7},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new f7},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new f7},transmissionSamplerSize:{value:new v7},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new f7},attenuationDistance:{value:0},attenuationColor:{value:new O7(0)},specularColor:{value:new O7(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new f7},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new f7},anisotropyVector:{value:new v7},anisotropyMap:{value:null},anisotropyMapTransform:{value:new f7}}]),vertexShader:u7.meshphysical_vert,fragmentShader:u7.meshphysical_frag};var F4={r:0,b:0,g:0},LL=new A7,x8=new f7;x8.set(-1,0,0,0,1,0,0,0,1);function QL(D,$,Y,X,N,K){let M=new O7(0),J=N===!0?0:1,L,Q,B=null,Z=0,W=null;function O(q){let F=q.isScene===!0?q.background:null;if(F&&F.isTexture){let U=q.backgroundBlurriness>0;F=$.get(F,U)}return F}function C(q){let F=!1,U=O(q);if(U===null)G(M,J);else if(U&&U.isColor)G(U,1),F=!0;let A=D.xr.getEnvironmentBlendMode();if(A==="additive")Y.buffers.color.setClear(0,0,0,1,K);else if(A==="alpha-blend")Y.buffers.color.setClear(0,0,0,0,K);if(D.autoClear||F)Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),D.clear(D.autoClearColor,D.autoClearDepth,D.autoClearStencil)}function R(q,F){let U=O(F);if(U&&U.isCubeTexture){if(Q===void 0)Q=new a7(new q0(1,1,1),new E3({name:"BackgroundCubeMaterial",uniforms:f2(S5.backgroundCube.uniforms),vertexShader:S5.backgroundCube.vertexShader,fragmentShader:S5.backgroundCube.fragmentShader,side:d3,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Q.geometry.deleteAttribute("normal"),Q.geometry.deleteAttribute("uv"),Q.onBeforeRender=function(A,P,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(Q.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),X.update(Q);if(Q.material.uniforms.envMap.value=U,Q.material.uniforms.backgroundBlurriness.value=F.backgroundBlurriness,Q.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,Q.material.uniforms.backgroundRotation.value.setFromMatrix4(LL.makeRotationFromEuler(F.backgroundRotation)).transpose(),U.isRenderTargetTexture===!1)Q.material.uniforms.backgroundRotation.value.premultiply(x8);if(Q.material.toneMapped=c7.getTransfer(U.colorSpace)!==M3,B!==U||Z!==U.version||W!==D.toneMapping)Q.material.needsUpdate=!0,B=U,Z=U.version,W=D.toneMapping;Q.layers.enableAll(),q.unshift(Q,Q.geometry,Q.material,0,0,null)}else if(U&&U.isTexture){if(L===void 0)L=new a7(new v2(2,2),new E3({name:"BackgroundMaterial",uniforms:f2(S5.background.uniforms),vertexShader:S5.background.vertexShader,fragmentShader:S5.background.fragmentShader,side:B0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),L.geometry.deleteAttribute("normal"),Object.defineProperty(L.material,"map",{get:function(){return this.uniforms.t2D.value}}),X.update(L);if(L.material.uniforms.t2D.value=U,L.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,L.material.toneMapped=c7.getTransfer(U.colorSpace)!==M3,U.matrixAutoUpdate===!0)U.updateMatrix();if(L.material.uniforms.uvTransform.value.copy(U.matrix),B!==U||Z!==U.version||W!==D.toneMapping)L.material.needsUpdate=!0,B=U,Z=U.version,W=D.toneMapping;L.layers.enableAll(),q.unshift(L,L.geometry,L.material,0,0,null)}}function G(q,F){q.getRGB(F4,VY(D)),Y.buffers.color.setClear(F4.r,F4.g,F4.b,F,K)}function E(){if(Q!==void 0)Q.geometry.dispose(),Q.material.dispose(),Q=void 0;if(L!==void 0)L.geometry.dispose(),L.material.dispose(),L=void 0}return{getClearColor:function(){return M},setClearColor:function(q,F=1){M.set(q),J=F,G(M,J)},getClearAlpha:function(){return J},setClearAlpha:function(q){J=q,G(M,J)},render:C,addToRenderList:R,dispose:E}}function WL(D,$){let Y=D.getParameter(D.MAX_VERTEX_ATTRIBS),X={},N=W(null),K=N,M=!1;function J(I,w,V,z,f){let T=!1,y=Z(I,z,V,w);if(K!==y)K=y,Q(K.object);if(T=O(I,z,V,f),T)C(I,z,V,f);if(f!==null)$.update(f,D.ELEMENT_ARRAY_BUFFER);if(T||M){if(M=!1,U(I,w,V,z),f!==null)D.bindBuffer(D.ELEMENT_ARRAY_BUFFER,$.get(f).buffer)}}function L(){return D.createVertexArray()}function Q(I){return D.bindVertexArray(I)}function B(I){return D.deleteVertexArray(I)}function Z(I,w,V,z){let f=z.wireframe===!0,T=X[w.id];if(T===void 0)T={},X[w.id]=T;let y=I.isInstancedMesh===!0?I.id:0,o=T[y];if(o===void 0)o={},T[y]=o;let v=o[V.id];if(v===void 0)v={},o[V.id]=v;let p=v[f];if(p===void 0)p=W(L()),v[f]=p;return p}function W(I){let w=[],V=[],z=[];for(let f=0;f<Y;f++)w[f]=0,V[f]=0,z[f]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:V,attributeDivisors:z,object:I,attributes:{},index:null}}function O(I,w,V,z){let f=K.attributes,T=w.attributes,y=0,o=V.getAttributes();for(let v in o)if(o[v].location>=0){let l=f[v],x=T[v];if(x===void 0){if(v==="instanceMatrix"&&I.instanceMatrix)x=I.instanceMatrix;if(v==="instanceColor"&&I.instanceColor)x=I.instanceColor}if(l===void 0)return!0;if(l.attribute!==x)return!0;if(x&&l.data!==x.data)return!0;y++}if(K.attributesNum!==y)return!0;if(K.index!==z)return!0;return!1}function C(I,w,V,z){let f={},T=w.attributes,y=0,o=V.getAttributes();for(let v in o)if(o[v].location>=0){let l=T[v];if(l===void 0){if(v==="instanceMatrix"&&I.instanceMatrix)l=I.instanceMatrix;if(v==="instanceColor"&&I.instanceColor)l=I.instanceColor}let x={};if(x.attribute=l,l&&l.data)x.data=l.data;f[v]=x,y++}K.attributes=f,K.attributesNum=y,K.index=z}function R(){let I=K.newAttributes;for(let w=0,V=I.length;w<V;w++)I[w]=0}function G(I){E(I,0)}function E(I,w){let{newAttributes:V,enabledAttributes:z,attributeDivisors:f}=K;if(V[I]=1,z[I]===0)D.enableVertexAttribArray(I),z[I]=1;if(f[I]!==w)D.vertexAttribDivisor(I,w),f[I]=w}function q(){let{newAttributes:I,enabledAttributes:w}=K;for(let V=0,z=w.length;V<z;V++)if(w[V]!==I[V])D.disableVertexAttribArray(V),w[V]=0}function F(I,w,V,z,f,T,y){if(y===!0)D.vertexAttribIPointer(I,w,V,f,T);else D.vertexAttribPointer(I,w,V,z,f,T)}function U(I,w,V,z){R();let f=z.attributes,T=V.getAttributes(),y=w.defaultAttributeValues;for(let o in T){let v=T[o];if(v.location>=0){let p=f[o];if(p===void 0){if(o==="instanceMatrix"&&I.instanceMatrix)p=I.instanceMatrix;if(o==="instanceColor"&&I.instanceColor)p=I.instanceColor}if(p!==void 0){let{normalized:l,itemSize:x}=p,b=$.get(p);if(b===void 0)continue;let{buffer:d,type:h,bytesPerElement:N6}=b,U6=h===D.INT||h===D.UNSIGNED_INT||p.gpuType===w$;if(p.isInterleavedBufferAttribute){let M6=p.data,q6=M6.isInterleavedBuffer===!0?M6.stride:M6.itemSize,E6=p.offset;if(M6.isInstancedInterleavedBuffer||M6.isInstancedBufferAttribute){for(let g6=0;g6<v.locationSize;g6++)E(v.location+g6,M6.meshPerAttribute);if(I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0)z._maxInstanceCount=M6.meshPerAttribute*M6.count}else for(let g6=0;g6<v.locationSize;g6++)G(v.location+g6);D.bindBuffer(D.ARRAY_BUFFER,d);for(let g6=0;g6<v.locationSize;g6++)F(v.location+g6,x/v.locationSize,h,l,q6*N6,(E6+x/v.locationSize*g6)*N6,U6)}else{if(p.isInstancedBufferAttribute){for(let M6=0;M6<v.locationSize;M6++)E(v.location+M6,p.meshPerAttribute);if(I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0)z._maxInstanceCount=p.meshPerAttribute*p.count}else for(let M6=0;M6<v.locationSize;M6++)G(v.location+M6);D.bindBuffer(D.ARRAY_BUFFER,d);for(let M6=0;M6<v.locationSize;M6++)F(v.location+M6,x/v.locationSize,h,l,x*N6,x/v.locationSize*M6*N6,U6)}}else if(y!==void 0){let l=y[o];if(l!==void 0)switch(l.length){case 2:D.vertexAttrib2fv(v.location,l);break;case 3:D.vertexAttrib3fv(v.location,l);break;case 4:D.vertexAttrib4fv(v.location,l);break;default:D.vertexAttrib1fv(v.location,l)}}}}q()}function A(){k();for(let I in X){let w=X[I];for(let V in w){let z=w[V];for(let f in z){let T=z[f];for(let y in T)B(T[y].object),delete T[y];delete z[f]}}delete X[I]}}function P(I){if(X[I.id]===void 0)return;let w=X[I.id];for(let V in w){let z=w[V];for(let f in z){let T=z[f];for(let y in T)B(T[y].object),delete T[y];delete z[f]}}delete X[I.id]}function H(I){for(let w in X){let V=X[w];for(let z in V){let f=V[z];if(f[I.id]===void 0)continue;let T=f[I.id];for(let y in T)B(T[y].object),delete T[y];delete f[I.id]}}}function _(I){for(let w in X){let V=X[w],z=I.isInstancedMesh===!0?I.id:0,f=V[z];if(f===void 0)continue;for(let T in f){let y=f[T];for(let o in y)B(y[o].object),delete y[o];delete f[T]}if(delete V[z],Object.keys(V).length===0)delete X[w]}}function k(){if(j(),M=!0,K===N)return;K=N,Q(K.object)}function j(){N.geometry=null,N.program=null,N.wireframe=!1}return{setup:J,reset:k,resetDefaultState:j,dispose:A,releaseStatesOfGeometry:P,releaseStatesOfObject:_,releaseStatesOfProgram:H,initAttributes:R,enableAttribute:G,disableUnusedAttributes:q}}function ZL(D,$,Y){let X;function N(L){X=L}function K(L,Q){D.drawArrays(X,L,Q),Y.update(Q,X,1)}function M(L,Q,B){if(B===0)return;D.drawArraysInstanced(X,L,Q,B),Y.update(Q,X,B)}function J(L,Q,B){if(B===0)return;$.get("WEBGL_multi_draw").multiDrawArraysWEBGL(X,L,0,Q,0,B);let W=0;for(let O=0;O<B;O++)W+=Q[O];Y.update(W,X,1)}this.setMode=N,this.render=K,this.renderInstances=M,this.renderMultiDraw=J}function GL(D,$,Y,X){let N;function K(){if(N!==void 0)return N;if($.has("EXT_texture_filter_anisotropic")===!0){let H=$.get("EXT_texture_filter_anisotropic");N=D.getParameter(H.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else N=0;return N}function M(H){if(H!==O3&&X.convert(H)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function J(H){let _=H===b3&&($.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float"));if(H!==H3&&H!==_5&&!_&&X.convert(H)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function L(H){if(H==="highp"){if(D.getShaderPrecisionFormat(D.VERTEX_SHADER,D.HIGH_FLOAT).precision>0&&D.getShaderPrecisionFormat(D.FRAGMENT_SHADER,D.HIGH_FLOAT).precision>0)return"highp";H="mediump"}if(H==="mediump"){if(D.getShaderPrecisionFormat(D.VERTEX_SHADER,D.MEDIUM_FLOAT).precision>0&&D.getShaderPrecisionFormat(D.FRAGMENT_SHADER,D.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let Q=Y.precision!==void 0?Y.precision:"highp",B=L(Q);if(B!==Q)P7("WebGLRenderer:",Q,"not supported, using",B,"instead."),Q=B;let Z=Y.reversedDepthBuffer===!0&&$.has("EXT_clip_control"),W=Y.logarithmicDepthBuffer===!0&&Z===!1;if(Y.reversedDepthBuffer===!0&&Z===!1)P7("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(Y.logarithmicDepthBuffer===!0&&Z===!0)P7("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let O=D.getParameter(D.MAX_TEXTURE_IMAGE_UNITS),C=D.getParameter(D.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=D.getParameter(D.MAX_TEXTURE_SIZE),G=D.getParameter(D.MAX_CUBE_MAP_TEXTURE_SIZE),E=D.getParameter(D.MAX_VERTEX_ATTRIBS),q=D.getParameter(D.MAX_VERTEX_UNIFORM_VECTORS),F=D.getParameter(D.MAX_VARYING_VECTORS),U=D.getParameter(D.MAX_FRAGMENT_UNIFORM_VECTORS),A=D.getParameter(D.MAX_SAMPLES),P=D.getParameter(D.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:K,getMaxPrecision:L,textureFormatReadable:M,textureTypeReadable:J,precision:Q,logarithmicDepthBuffer:W,reversedDepthBuffer:Z,maxTextures:O,maxVertexTextures:C,maxTextureSize:R,maxCubemapSize:G,maxAttributes:E,maxVertexUniforms:q,maxVaryings:F,maxFragmentUniforms:U,maxSamples:A,samples:P}}function EL(D){let $=this,Y=null,X=0,N=!1,K=!1,M=new I5,J=new f7,L={value:null,needsUpdate:!1};this.uniform=L,this.numPlanes=0,this.numIntersection=0,this.init=function(Z,W){let O=Z.length!==0||W||X!==0||N;return N=W,X=Z.length,O},this.beginShadows=function(){K=!0,B(null)},this.endShadows=function(){K=!1},this.setGlobalState=function(Z,W){Y=B(Z,W,0)},this.setState=function(Z,W,O){let{clippingPlanes:C,clipIntersection:R,clipShadows:G}=Z,E=D.get(Z);if(!N||C===null||C.length===0||K&&!G)if(K)B(null);else Q();else{let q=K?0:X,F=q*4,U=E.clippingState||null;L.value=U,U=B(C,W,F,O);for(let A=0;A!==F;++A)U[A]=Y[A];E.clippingState=U,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=q}};function Q(){if(L.value!==Y)L.value=Y,L.needsUpdate=X>0;$.numPlanes=X,$.numIntersection=0}function B(Z,W,O,C){let R=Z!==null?Z.length:0,G=null;if(R!==0){if(G=L.value,C!==!0||G===null){let E=O+R*4,q=W.matrixWorldInverse;if(J.getNormalMatrix(q),G===null||G.length<E)G=new Float32Array(E);for(let F=0,U=O;F!==R;++F,U+=4)M.copy(Z[F]).applyMatrix4(q,J),M.normal.toArray(G,U),G[U+3]=M.constant}L.value=G,L.needsUpdate=!0}return $.numPlanes=R,$.numIntersection=0,G}}class q4 extends U3{constructor(D=1,$={}){super(D,D,$);this.isWebGLCubeRenderTarget=!0;let Y={width:D,height:D,depth:1},X=[Y,Y,Y,Y,Y,Y];this.texture=new L4(X),this._setTextureOptions($),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(D,$){this.texture.type=$.type,this.texture.colorSpace=$.colorSpace,this.texture.generateMipmaps=$.generateMipmaps,this.texture.minFilter=$.minFilter,this.texture.magFilter=$.magFilter;let Y={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},X=new q0(5,5,5),N=new E3({name:"CubemapFromEquirect",uniforms:f2(Y.uniforms),vertexShader:Y.vertexShader,fragmentShader:Y.fragmentShader,side:d3,blending:R5});N.uniforms.tEquirect.value=$;let K=new a7(X,N),M=$.minFilter;if($.minFilter===c3)$.minFilter=L3;return new ND(1,10,this).update(D,K),$.minFilter=M,K.geometry.dispose(),K.material.dispose(),this}clear(D,$=!0,Y=!0,X=!0){let N=D.getRenderTarget();for(let K=0;K<6;K++)D.setRenderTarget(this,K),D.clear($,Y,X);D.setRenderTarget(N)}}var B8=256,HL=3,UL=20,g8=256,u8=16,BL=3,CL=new i,FL=new O7;class R4{constructor(D){this._renderer=D,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ND(1,10,null),this._boxMesh=new a7(new q0(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(D,$=0,Y=0.1,X=100,N={}){let{size:K=256,position:M=CL}=N,J=this._renderer;this._setSize(K);let L=this._allocateTarget(),Q=this._getSourceTarget(!0);if($>0)Q.texture.mipmapsAutoUpdate=!1;let{autoClear:B,autoClearColor:Z,autoClearDepth:W,autoClearStencil:O}=J,C=D.background;if(J.autoClear=!0,J.autoClearColor=!0,J.autoClearDepth=!0,J.autoClearStencil=!0,C===null)D.background=J.getClearColor(FL);let R=new ND(Y,X,Q);if(R.position.copy(M),R.update(J,D),J.autoClear=B,J.autoClearColor=Z,J.autoClearDepth=W,J.autoClearStencil=O,D.background=C,$>0)Q.texture.mipmapsAutoUpdate=!0,this._blur(L,$);return this._applyPMREM(L),L}fromEquirectangular(D,$=null){return this._fromTexture(D,$)}fromCubemap(D,$=null){return this._fromTexture(D,$)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=O8(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=F8(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(D,$){return $>0?1-Math.sqrt(1-D/$):0}_setSize(D){this._cubeSize=Math.max(B8,M8(D))}_fromTexture(D,$){if(D.mapping===i0||D.mapping===C0)this._setSize(D.image.length===0?B8:D.image[0].width||D.image[0].image.width);else this._setSize(D.image.width/4);let Y=$||this._allocateTarget();return this._textureToCubemap(D),this._applyPMREM(Y),Y}_allocateTarget(){let D=this._cubeSize,$=C8(D,!1,!1),Y=Math.log2(D)-HL;for(let X=0;X<=Y;X++)$.texture.mipmaps.push({width:D>>X,height:D>>X});return $.texture.name="PMREM",$.texture.isPMREMTexture=!0,$}_getSourceTarget(D=!1){let $=this._cubeSize,Y=this._sourceTarget;if(Y===null||Y.width!==$||D&&Y.depthBuffer===!1){if(Y!==null)Y.dispose();this._sourceTarget=C8($,!0,D)}return this._sourceTarget}_compileMaterial(D){this._boxMesh.material=D,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(D,$,Y){let X=this._boxMesh,N=this._cubeCamera;X.material=Y,N.renderTarget=D,N.activeMipmapLevel=$;let K=D.width>>$;D.viewport.set(0,0,K,K),N.update(this._renderer,X),D.viewport.set(0,0,D.width,D.height)}_textureToCubemap(D){let $;if(D.mapping===i0||D.mapping===C0){if(this._cubemapMaterial===null)this._cubemapMaterial=O8();$=this._cubemapMaterial,$.uniforms.flipEnvMap.value=D.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=F8();$=this._equirectMaterial}$.uniforms.envMap.value=D,this._renderCube(this._getSourceTarget(),0,$)}_applyPMREM(D){if(this._ggxMaterial===null)this._ggxMaterial=OL(),this._integrationMaterial=RL();let $=this._cubeSize,Y=D.texture.mipmaps.length-1,X=this._ggxMaterial.uniforms;X.envMap.value=this._sourceTarget.texture;let N=this._integrationMaterial.uniforms;N.envMap.value=this._sourceTarget.texture,N.sourceLod.value=Math.log2($/u8);for(let K=0;K<=Y;K++){let M=R4.lodToRoughness(K,Y);if(K>Y-BL)N.roughness.value=M,this._renderCube(D,K,this._integrationMaterial);else{let J=M>0?Math.log2($)+0.5*Math.log2(6/(g8*Math.pow(M,4)))+0.5:0;X.roughness.value=M,X.lodBias.value=J,this._renderCube(D,K,this._ggxMaterial)}}}_blur(D,$){if(this._blurMaterial===null)this._blurMaterial=qL();let Y=this._blurMaterial,X=Y.uniforms,N=this._sourceTarget;X.sigma.value=Math.min($,Math.PI)/Math.SQRT2,X.envMap.value=N.texture,this._renderCube(D,0,Y),X.envMap.value=D.texture,this._renderCube(N,0,Y)}}function C8(D,$,Y){return new q4(D,{minFilter:c3,generateMipmaps:$,type:b3,colorSpace:HY,depthBuffer:Y})}function LD(D,$,Y){return new E3({name:D,uniforms:$,vertexShader:u7.cube_vert,fragmentShader:Y,side:d3,blending:R5,depthTest:!1,depthWrite:!1})}function OL(){return LD("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function RL(){return LD("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:u8}},`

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
	`)}function qL(){return LD("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${UL}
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
	`)}function F8(){return LD("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function O8(){return LD("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function _L(D){let $=new WeakMap,Y=new WeakMap,X=null;function N(W,O=!1){if(W===null||W===void 0)return null;if(O)return M(W);return K(W)}function K(W){if(W&&W.isTexture){let O=W.mapping;if(O===cD||O===nD)if($.has(W)){let C=$.get(W).texture;return J(C,W.mapping)}else{let C=W.image;if(C&&C.height>0){let R=new q4(C.height);return R.fromEquirectangularTexture(D,W),$.set(W,R),W.addEventListener("dispose",Q),J(R.texture,W.mapping)}else return null}}return W}function M(W){if(W&&W.isTexture&&W.isPMREMTexture!==!0){let O=W.mapping,C=O===cD||O===nD,R=O===i0||O===C0;if(C||R){let G=Y.get(W),E=G!==void 0?G.texture.pmremVersion:0;if(W.isRenderTargetTexture&&W.pmremVersion!==E){if(X===null)X=new R4(D);return G=C?X.fromEquirectangular(W,G):X.fromCubemap(W,G),G.texture.pmremVersion=W.pmremVersion,Y.set(W,G),G.texture}else if(G!==void 0)return G.texture;else{let q=W.image;if(C&&q&&q.height>0||R&&q&&L(q)){if(X===null)X=new R4(D);return G=C?X.fromEquirectangular(W):X.fromCubemap(W),G.texture.pmremVersion=W.pmremVersion,Y.set(W,G),W.addEventListener("dispose",B),G.texture}else return null}}}return W}function J(W,O){if(O===cD)W.mapping=i0;else if(O===nD)W.mapping=C0;return W}function L(W){let O=0,C=6;for(let R=0;R<C;R++)if(W[R]!==void 0)O++;return O===C}function Q(W){let O=W.target;O.removeEventListener("dispose",Q);let C=$.get(O);if(C!==void 0)$.delete(O),C.dispose()}function B(W){let O=W.target;O.removeEventListener("dispose",B);let C=Y.get(O);if(C!==void 0)Y.delete(O),C.dispose()}function Z(){if($=new WeakMap,Y=new WeakMap,X!==null)X.dispose(),X=null}return{get:N,dispose:Z}}function PL(D){let $={};function Y(X){if($[X]!==void 0)return $[X];let N=D.getExtension(X);return $[X]=N,N}return{has:function(X){return Y(X)!==null},init:function(){Y("EXT_color_buffer_float"),Y("WEBGL_clip_cull_distance"),Y("OES_texture_float_linear"),Y("EXT_color_buffer_half_float"),Y("WEBGL_multisampled_render_to_texture"),Y("WEBGL_render_shared_exponent")},get:function(X){let N=Y(X);if(N===null)m0("WebGLRenderer: "+X+" extension not supported.");return N}}}function AL(D,$,Y,X){let N={},K=new WeakMap,M=new FinalizationRegistry((C)=>delete N[C]);function J(C){L(C.target)}function L(C){if(C.index!==null)$.remove(C.index);for(let G in C.attributes)$.remove(C.attributes[G]);C.removeEventListener("dispose",J),delete N[C.id],M.unregister(C);let R=K.get(C);if(R)$.remove(R),K.delete(C);if(X.releaseStatesOfGeometry(C),C.isInstancedBufferGeometry===!0)delete C._maxInstanceCount;Y.memory.geometries--}function Q(C,R){if(N[R.id]!==void 0)return R;return R.addEventListener("dispose",J),N[R.id]=new WeakRef(R),M.register(R,R.id,R),Y.memory.geometries++,R}function B(C){let R=C.attributes;for(let G in R)$.update(R[G],D.ARRAY_BUFFER)}function Z(C){let R=C.index,G=C.attributes.position,E=0;if(G===void 0)return;let q=R!==null?R.array.length:G.array.length/3-1,U=new(G.count>=65535?X4:R0)(Math.ceil(q/3)*6,1),A=U.array;if(R!==null){let H=R.array;E=R.version;for(let _=0,k=0;_<q;_+=3){let j=H[_+0],I=H[_+1],w=H[_+2];A[k++]=j,A[k++]=I,A[k++]=I,A[k++]=w,A[k++]=w,A[k++]=j}}else{E=G.version;for(let H=0,_=0;H<q;H+=3){let k=H+0,j=H+1,I=H+2;A[_++]=k,A[_++]=j,A[_++]=j,A[_++]=I,A[_++]=I,A[_++]=k}}U.version=E;let P=K.get(C);if(P)$.remove(P);K.set(C,U)}function W(C){let R=K.get(C);if(R){let G=C.index;if(G!==null){if(R.version<G.version)Z(C)}}else Z(C);return K.get(C)}function O(){for(let C in N){let R=N[C].deref();if(R!==void 0)L(R)}}return{get:Q,update:B,getWireframeAttribute:W,dispose:O}}function VL(D,$,Y){let X;function N(Z){X=Z}let K,M;function J(Z){K=Z.type,M=Z.bytesPerElement}function L(Z,W){D.drawElements(X,W,K,Z*M),Y.update(W,X,1)}function Q(Z,W,O){if(O===0)return;D.drawElementsInstanced(X,W,K,Z*M,O),Y.update(W,X,O)}function B(Z,W,O){if(O===0)return;$.get("WEBGL_multi_draw").multiDrawElementsWEBGL(X,W,0,K,Z,0,O);let R=0;for(let G=0;G<O;G++)R+=W[G];Y.update(R,X,1)}this.setMode=N,this.setIndex=J,this.render=L,this.renderInstances=Q,this.renderMultiDraw=B}function IL(D){let $={geometries:0,textures:0},Y={frame:0,calls:0,triangles:0,points:0,lines:0};function X(K,M,J){switch(Y.calls++,M){case D.TRIANGLES:Y.triangles+=J*(K/3);break;case D.LINES:Y.lines+=J*(K/2);break;case D.LINE_STRIP:Y.lines+=J*(K-1);break;case D.LINE_LOOP:Y.lines+=J*K;break;case D.POINTS:Y.points+=J*K;break;default:T7("WebGLInfo: Unknown draw mode:",M);break}}function N(){Y.calls=0,Y.triangles=0,Y.points=0,Y.lines=0}return{memory:$,render:Y,programs:null,autoReset:!0,reset:N,update:X}}function kL(D,$,Y){let X=new WeakMap,N=new X3;function K(M,J,L){let Q=M.morphTargetInfluences,B=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Z=B!==void 0?B.length:0,W=X.get(J);if(W===void 0||W.count!==Z){let k=function(){H.dispose(),X.delete(J),J.removeEventListener("dispose",k)};if(W!==void 0)W.texture.dispose();let O=J.morphAttributes.position!==void 0,C=J.morphAttributes.normal!==void 0,R=J.morphAttributes.color!==void 0,G=J.morphAttributes.position||[],E=J.morphAttributes.normal||[],q=J.morphAttributes.color||[],F=0;if(O===!0)F=1;if(C===!0)F=2;if(R===!0)F=3;let U=J.attributes.position.count*F,A=1;if(U>$.maxTextureSize)A=Math.ceil(U/$.maxTextureSize),U=$.maxTextureSize;let P=new Float32Array(U*A*4*Z),H=new $4(P,U,A,Z);H.type=_5,H.needsUpdate=!0;let _=F*4;for(let j=0;j<Z;j++){let I=G[j],w=E[j],V=q[j],z=U*A*4*j;for(let f=0;f<I.count;f++){let T=f*_;if(O===!0)N.fromBufferAttribute(I,f),P[z+T+0]=N.x,P[z+T+1]=N.y,P[z+T+2]=N.z,P[z+T+3]=0;if(C===!0)N.fromBufferAttribute(w,f),P[z+T+4]=N.x,P[z+T+5]=N.y,P[z+T+6]=N.z,P[z+T+7]=0;if(R===!0)N.fromBufferAttribute(V,f),P[z+T+8]=N.x,P[z+T+9]=N.y,P[z+T+10]=N.z,P[z+T+11]=V.itemSize===4?N.w:1}}W={count:Z,texture:H,size:new v7(U,A)},X.set(J,W),J.addEventListener("dispose",k)}if(M.isInstancedMesh===!0&&M.morphTexture!==null)L.getUniforms().setValue(D,"morphTexture",M.morphTexture,Y);else{let O=0;for(let R=0;R<Q.length;R++)O+=Q[R];let C=J.morphTargetsRelative?1:1-O;L.getUniforms().setValue(D,"morphTargetBaseInfluence",C),L.getUniforms().setValue(D,"morphTargetInfluences",Q)}L.getUniforms().setValue(D,"morphTargetsTexture",W.texture,Y),L.getUniforms().setValue(D,"morphTargetsTextureSize",W.size)}return{update:K}}function TL(D,$,Y,X,N){let K=new WeakMap;function M(Q){let B=N.render.frame,Z=Q.geometry,W=$.get(Q,Z);if(K.get(W)!==B)$.update(W),K.set(W,B);if(Q.isInstancedMesh){if(Q.hasEventListener("dispose",L)===!1)Q.addEventListener("dispose",L);if(K.get(Q)!==B){if(Y.update(Q.instanceMatrix,D.ARRAY_BUFFER),Q.instanceColor!==null)Y.update(Q.instanceColor,D.ARRAY_BUFFER);K.set(Q,B)}}if(Q.isSkinnedMesh){let O=Q.skeleton;if(K.get(O)!==B)O.update(),K.set(O,B)}return W}function J(){K=new WeakMap}function L(Q){let B=Q.target;if(B.removeEventListener("dispose",L),X.releaseStatesOfObject(B),Y.remove(B.instanceMatrix),B.instanceColor!==null)Y.remove(B.instanceColor)}return{update:M,dispose:J}}var zL={[I$]:"LINEAR_TONE_MAPPING",[k$]:"REINHARD_TONE_MAPPING",[T$]:"CINEON_TONE_MAPPING",[c0]:"ACES_FILMIC_TONE_MAPPING",[n0]:"AGX_TONE_MAPPING",[S$]:"NEUTRAL_TONE_MAPPING",[z$]:"CUSTOM_TONE_MAPPING"};function SL(D,$,Y,X,N,K){let M=new U3($,Y,{type:D,depthBuffer:N,stencilBuffer:K,samples:X?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),J=null,L=null,Q=null,B=new Y3;B.setAttribute("position",new l7([-1,3,0,-1,-1,0,3,-1,0],3)),B.setAttribute("uv",new l7([0,2,0,0,2,0],2));let Z=new IY({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),W=new a7(B,Z),O=new G2(-1,1,1,-1,0,1),C=null,R=null,G=!1,E,q=null,F=[],U=!1;this.setSize=function(A,P){if(M.setSize(A,P),J!==null)J.setSize(A,P);if(L!==null)L.setSize(A,P);for(let H=0;H<F.length;H++){let _=F[H];if(_.setSize)_.setSize(A,P)}},this.setEffects=function(A){F=A,U=F.length>0&&F[0].isRenderPass===!0;let{width:P,height:H}=M;if(F.length>0&&J===null)J=new U3(P,H,{type:b3,depthBuffer:!1,stencilBuffer:!1}),L=new U3(P,H,{type:b3,depthBuffer:!1,stencilBuffer:!1});let _=N===!0&&F.some((k)=>k.needsDepthTexture===!0);if(_!==(M.depthTexture!==null)){if(_===!0&&Q===null){if(Q=new Z2(P,H),K===!0)Q.format=L2,Q.type=k2}M.dispose(),M.depthTexture=_?Q:null,M.resolveDepthBuffer=_,M.storeMultisampledDepthBuffer=_}for(let k=0;k<F.length;k++){let j=F[k];if(j.setSize)j.setSize(P,H);if(_&&j.needsDepthTexture===!0&&j.setDepthTexture)j.setDepthTexture(Q)}},this.begin=function(A,P){if(G)return!1;if(A.toneMapping===k5&&F.length===0)return!1;if(q=P,P!==null){let{width:H,height:_}=P;if(M.width!==H||M.height!==_)this.setSize(H,_)}if(U===!1)A.setRenderTarget(M);return E=A.toneMapping,A.toneMapping=k5,!0},this.hasRenderPass=function(){return U},this.end=function(A,P){A.toneMapping=E,G=!0;let H=M,_=J;for(let k=0;k<F.length;k++){let j=F[k];if(j.enabled===!1)continue;if(j.render(A,_,H,P),j.needsSwap!==!1)H=_,_=_===J?L:J}if(C!==A.outputColorSpace||R!==A.toneMapping){if(C=A.outputColorSpace,R=A.toneMapping,Z.defines={},c7.getTransfer(C)===M3)Z.defines.SRGB_TRANSFER="";let k=zL[R];if(k)Z.defines[k]="";Z.needsUpdate=!0}Z.uniforms.tDiffuse.value=H.texture,A.setRenderTarget(q),A.render(W,O),q=null,G=!1},this.isCompositing=function(){return G},this.dispose=function(){if(M.dispose(),J!==null)J.dispose();if(L!==null)L.dispose();B.dispose(),Z.dispose()}}var m8=new y3,p8=new Z2(1,1),l8=new Q4(1),d8=new $4,c8=new PY,n8=new L4,R8=[],q8=[],_8=new Float32Array(16),P8=new Float32Array(9),A8=new Float32Array(4);function _0(D,$,Y){let X=D[0];if(X<=0||X>0)return D;let N=$*Y,K=R8[N];if(K===void 0)K=new Float32Array(N),R8[N]=K;if($!==0){X.toArray(K,0);for(let M=1,J=0;M!==$;++M)J+=Y,D[M].toArray(K,J)}return K}function A3(D,$){if(D.length!==$.length)return!1;for(let Y=0,X=D.length;Y<X;Y++)if(D[Y]!==$[Y])return!1;return!0}function V3(D,$){for(let Y=0,X=$.length;Y<X;Y++)D[Y]=$[Y]}function _4(D,$){let Y=q8[$];if(Y===void 0)Y=new Int32Array($),q8[$]=Y;for(let X=0;X!==$;++X)Y[X]=D.allocateTextureUnit();return Y}function wL(D,$){let Y=this.cache;if(Y[0]===$)return;D.uniform1f(this.addr,$),Y[0]=$}function jL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y)D.uniform2f(this.addr,$.x,$.y),Y[0]=$.x,Y[1]=$.y}else{if(A3(Y,$))return;D.uniform2fv(this.addr,$),V3(Y,$)}}function vL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y||Y[2]!==$.z)D.uniform3f(this.addr,$.x,$.y,$.z),Y[0]=$.x,Y[1]=$.y,Y[2]=$.z}else if($.r!==void 0){if(Y[0]!==$.r||Y[1]!==$.g||Y[2]!==$.b)D.uniform3f(this.addr,$.r,$.g,$.b),Y[0]=$.r,Y[1]=$.g,Y[2]=$.b}else{if(A3(Y,$))return;D.uniform3fv(this.addr,$),V3(Y,$)}}function fL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y||Y[2]!==$.z||Y[3]!==$.w)D.uniform4f(this.addr,$.x,$.y,$.z,$.w),Y[0]=$.x,Y[1]=$.y,Y[2]=$.z,Y[3]=$.w}else{if(A3(Y,$))return;D.uniform4fv(this.addr,$),V3(Y,$)}}function yL(D,$){let Y=this.cache,X=$.elements;if(X===void 0){if(A3(Y,$))return;D.uniformMatrix2fv(this.addr,!1,$),V3(Y,$)}else{if(A3(Y,X))return;A8.set(X),D.uniformMatrix2fv(this.addr,!1,A8),V3(Y,X)}}function bL(D,$){let Y=this.cache,X=$.elements;if(X===void 0){if(A3(Y,$))return;D.uniformMatrix3fv(this.addr,!1,$),V3(Y,$)}else{if(A3(Y,X))return;P8.set(X),D.uniformMatrix3fv(this.addr,!1,P8),V3(Y,X)}}function hL(D,$){let Y=this.cache,X=$.elements;if(X===void 0){if(A3(Y,$))return;D.uniformMatrix4fv(this.addr,!1,$),V3(Y,$)}else{if(A3(Y,X))return;_8.set(X),D.uniformMatrix4fv(this.addr,!1,_8),V3(Y,X)}}function xL(D,$){let Y=this.cache;if(Y[0]===$)return;D.uniform1i(this.addr,$),Y[0]=$}function gL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y)D.uniform2i(this.addr,$.x,$.y),Y[0]=$.x,Y[1]=$.y}else{if(A3(Y,$))return;D.uniform2iv(this.addr,$),V3(Y,$)}}function uL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y||Y[2]!==$.z)D.uniform3i(this.addr,$.x,$.y,$.z),Y[0]=$.x,Y[1]=$.y,Y[2]=$.z}else{if(A3(Y,$))return;D.uniform3iv(this.addr,$),V3(Y,$)}}function mL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y||Y[2]!==$.z||Y[3]!==$.w)D.uniform4i(this.addr,$.x,$.y,$.z,$.w),Y[0]=$.x,Y[1]=$.y,Y[2]=$.z,Y[3]=$.w}else{if(A3(Y,$))return;D.uniform4iv(this.addr,$),V3(Y,$)}}function pL(D,$){let Y=this.cache;if(Y[0]===$)return;D.uniform1ui(this.addr,$),Y[0]=$}function lL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y)D.uniform2ui(this.addr,$.x,$.y),Y[0]=$.x,Y[1]=$.y}else{if(A3(Y,$))return;D.uniform2uiv(this.addr,$),V3(Y,$)}}function dL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y||Y[2]!==$.z)D.uniform3ui(this.addr,$.x,$.y,$.z),Y[0]=$.x,Y[1]=$.y,Y[2]=$.z}else{if(A3(Y,$))return;D.uniform3uiv(this.addr,$),V3(Y,$)}}function cL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y||Y[2]!==$.z||Y[3]!==$.w)D.uniform4ui(this.addr,$.x,$.y,$.z,$.w),Y[0]=$.x,Y[1]=$.y,Y[2]=$.z,Y[3]=$.w}else{if(A3(Y,$))return;D.uniform4uiv(this.addr,$),V3(Y,$)}}function P4(D){if(D.version===0)D.compareFunction=FY,D.needsUpdate=!0;return D}function nL(D,$,Y){let X=this.cache,N=Y.allocateTextureUnit();if(X[0]!==N)D.uniform1i(this.addr,N),X[0]=N;let K;if(this.type===D.SAMPLER_2D_SHADOW)K=P4(p8);else K=m8;Y.setTexture2D($||K,N)}function iL(D,$,Y){let X=this.cache,N=Y.allocateTextureUnit();if(X[0]!==N)D.uniform1i(this.addr,N),X[0]=N;Y.setTexture3D($||c8,N)}function oL(D,$,Y){let X=this.cache,N=Y.allocateTextureUnit();if(X[0]!==N)D.uniform1i(this.addr,N),X[0]=N;let K;if(this.type===D.SAMPLER_CUBE_SHADOW)K=P4(l8);else K=n8;Y.setTextureCube($||K,N)}function sL(D,$,Y){let X=this.cache,N=Y.allocateTextureUnit();if(X[0]!==N)D.uniform1i(this.addr,N),X[0]=N;Y.setTexture2DArray($||d8,N)}function aL(D){switch(D){case 5126:return wL;case 35664:return jL;case 35665:return vL;case 35666:return fL;case 35674:return yL;case 35675:return bL;case 35676:return hL;case 5124:case 35670:return xL;case 35667:case 35671:return gL;case 35668:case 35672:return uL;case 35669:case 35673:return mL;case 5125:return pL;case 36294:return lL;case 36295:return dL;case 36296:return cL;case 35678:case 36198:case 36298:case 36306:case 35682:return nL;case 35679:case 36299:case 36307:return iL;case 35680:case 36300:case 36308:case 36293:return oL;case 36289:case 36303:case 36311:case 36292:return sL}}function rL(D,$){D.uniform1fv(this.addr,$)}function tL(D,$){let Y=_0($,this.size,2);D.uniform2fv(this.addr,Y)}function eL(D,$){let Y=_0($,this.size,3);D.uniform3fv(this.addr,Y)}function DQ(D,$){let Y=_0($,this.size,4);D.uniform4fv(this.addr,Y)}function $Q(D,$){let Y=_0($,this.size,4);D.uniformMatrix2fv(this.addr,!1,Y)}function YQ(D,$){let Y=_0($,this.size,9);D.uniformMatrix3fv(this.addr,!1,Y)}function XQ(D,$){let Y=_0($,this.size,16);D.uniformMatrix4fv(this.addr,!1,Y)}function NQ(D,$){D.uniform1iv(this.addr,$)}function KQ(D,$){D.uniform2iv(this.addr,$)}function MQ(D,$){D.uniform3iv(this.addr,$)}function JQ(D,$){D.uniform4iv(this.addr,$)}function LQ(D,$){D.uniform1uiv(this.addr,$)}function QQ(D,$){D.uniform2uiv(this.addr,$)}function WQ(D,$){D.uniform3uiv(this.addr,$)}function ZQ(D,$){D.uniform4uiv(this.addr,$)}function GQ(D,$,Y){let X=this.cache,N=$.length,K=_4(Y,N);if(!A3(X,K))D.uniform1iv(this.addr,K),V3(X,K);let M;if(this.type===D.SAMPLER_2D_SHADOW)M=P4(p8);else M=m8;for(let J=0;J!==N;++J)Y.setTexture2D($[J]||M,K[J])}function EQ(D,$,Y){let X=this.cache,N=$.length,K=_4(Y,N);if(!A3(X,K))D.uniform1iv(this.addr,K),V3(X,K);for(let M=0;M!==N;++M)Y.setTexture3D($[M]||c8,K[M])}function HQ(D,$,Y){let X=this.cache,N=$.length,K=_4(Y,N);if(!A3(X,K))D.uniform1iv(this.addr,K),V3(X,K);let M;if(this.type===D.SAMPLER_CUBE_SHADOW)M=P4(l8);else M=n8;for(let J=0;J!==N;++J)Y.setTextureCube($[J]||M,K[J])}function UQ(D,$,Y){let X=this.cache,N=$.length,K=_4(Y,N);if(!A3(X,K))D.uniform1iv(this.addr,K),V3(X,K);for(let M=0;M!==N;++M)Y.setTexture2DArray($[M]||d8,K[M])}function BQ(D){switch(D){case 5126:return rL;case 35664:return tL;case 35665:return eL;case 35666:return DQ;case 35674:return $Q;case 35675:return YQ;case 35676:return XQ;case 5124:case 35670:return NQ;case 35667:case 35671:return KQ;case 35668:case 35672:return MQ;case 35669:case 35673:return JQ;case 5125:return LQ;case 36294:return QQ;case 36295:return WQ;case 36296:return ZQ;case 35678:case 36198:case 36298:case 36306:case 35682:return GQ;case 35679:case 36299:case 36307:return EQ;case 35680:case 36300:case 36308:case 36293:return HQ;case 36289:case 36303:case 36311:case 36292:return UQ}}class i8{constructor(D,$,Y){this.id=D,this.addr=Y,this.cache=[],this.type=$.type,this.setValue=aL($.type)}}class o8{constructor(D,$,Y){this.id=D,this.addr=Y,this.cache=[],this.type=$.type,this.size=$.size,this.setValue=BQ($.type)}}class s8{constructor(D){this.id=D,this.seq=[],this.map={}}setValue(D,$,Y){let X=this.seq;for(let N=0,K=X.length;N!==K;++N){let M=X[N];M.setValue(D,$[M.id],Y)}}}var dY=/(\w+)(\])?(\[|\.)?/g;function V8(D,$){D.seq.push($),D.map[$.id]=$}function CQ(D,$,Y){let X=D.name,N=X.length;dY.lastIndex=0;while(!0){let K=dY.exec(X),M=dY.lastIndex,J=K[1],L=K[2]==="]",Q=K[3];if(L)J=J|0;if(Q===void 0||Q==="["&&M+2===N){V8(Y,Q===void 0?new i8(J,D,$):new o8(J,D,$));break}else{let Z=Y.map[J];if(Z===void 0)Z=new s8(J),V8(Y,Z);Y=Z}}}class JD{constructor(D,$){this.seq=[],this.map={};let Y=D.getProgramParameter($,D.ACTIVE_UNIFORMS);for(let K=0;K<Y;++K){let M=D.getActiveUniform($,K),J=D.getUniformLocation($,M.name);CQ(M,J,this)}let X=[],N=[];for(let K of this.seq)if(K.type===D.SAMPLER_2D_SHADOW||K.type===D.SAMPLER_CUBE_SHADOW||K.type===D.SAMPLER_2D_ARRAY_SHADOW)X.push(K);else N.push(K);if(X.length>0)this.seq=X.concat(N)}setValue(D,$,Y,X){let N=this.map[$];if(N!==void 0)N.setValue(D,Y,X)}setOptional(D,$,Y){let X=$[Y];if(X!==void 0)this.setValue(D,Y,X)}static upload(D,$,Y,X){for(let N=0,K=$.length;N!==K;++N){let M=$[N],J=Y[M.id];if(J.needsUpdate!==!1)M.setValue(D,J.value,X)}}static seqWithValue(D,$){let Y=[];for(let X=0,N=D.length;X!==N;++X){let K=D[X];if(K.id in $)Y.push(K)}return Y}}function I8(D,$,Y){let X=D.createShader($);return D.shaderSource(X,Y),D.compileShader(X),X}var FQ=37297,OQ=0;function RQ(D,$){let Y=D.split(`
`),X=[],N=Math.max($-6,0),K=Math.min($+6,Y.length);for(let M=N;M<K;M++){let J=M+1;X.push(`${J===$?">":" "} ${J}: ${Y[M]}`)}return X.join(`
`)}var k8=new f7;function qQ(D){c7._getMatrix(k8,c7.workingColorSpace,D);let $=`mat3( ${k8.elements.map((Y)=>Y.toFixed(4))} )`;switch(c7.getTransfer(D)){case UY:return[$,"LinearTransferOETF"];case M3:return[$,"sRGBTransferOETF"];default:return P7("WebGLProgram: Unsupported color space: ",D),[$,"LinearTransferOETF"]}}function T8(D,$,Y){let X=D.getShaderParameter($,D.COMPILE_STATUS),K=(D.getShaderInfoLog($)||"").trim();if(X&&K==="")return"";let M=/ERROR: 0:(\d+)/.exec(K);if(M){let J=parseInt(M[1]);return Y.toUpperCase()+`

`+K+`

`+RQ(D.getShaderSource($),J)}else return K}function _Q(D,$){let Y=qQ($);return[`vec4 ${D}( vec4 value ) {`,`	return ${Y[1]}( vec4( ${Y[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var PQ={[I$]:"Linear",[k$]:"Reinhard",[T$]:"Cineon",[c0]:"ACESFilmic",[n0]:"AgX",[S$]:"Neutral",[z$]:"Custom"};function AQ(D,$){let Y=PQ[$];if(Y===void 0)return P7("WebGLProgram: Unsupported toneMapping:",$),"vec3 "+D+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+D+"( vec3 color ) { return "+Y+"ToneMapping( color ); }"}var O4=new i;function VQ(){c7.getLuminanceCoefficients(O4);let D=O4.x.toFixed(4),$=O4.y.toFixed(4),Y=O4.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${D}, ${$}, ${Y} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function IQ(D){return[D.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",D.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(MD).join(`
`)}function kQ(D){let $=[];for(let Y in D){let X=D[Y];if(X===!1)continue;$.push("#define "+Y+" "+X)}return $.join(`
`)}function TQ(D,$){let Y={},X=D.getProgramParameter($,D.ACTIVE_ATTRIBUTES);for(let N=0;N<X;N++){let K=D.getActiveAttrib($,N),M=K.name,J=1;if(K.type===D.FLOAT_MAT2)J=2;if(K.type===D.FLOAT_MAT3)J=3;if(K.type===D.FLOAT_MAT4)J=4;Y[M]={type:K.type,location:D.getAttribLocation($,M),locationSize:J}}return Y}function MD(D){return D!==""}function z8(D,$){let Y=$.numSpotLightShadows+$.numSpotLightMaps-$.numSpotLightShadowsWithMaps;return D.replace(/NUM_SUN_LIGHTS/g,$.numSunLights).replace(/NUM_DIR_LIGHTS/g,$.numDirLights).replace(/NUM_SPOT_LIGHTS/g,$.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,$.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Y).replace(/NUM_RECT_AREA_LIGHTS/g,$.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,$.numPointLights).replace(/NUM_HEMI_LIGHTS/g,$.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,$.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,$.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,$.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,$.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,$.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,$.numLightProbeGrids)}function S8(D,$){return D.replace(/NUM_CLIPPING_PLANES/g,$.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,$.numClippingPlanes-$.numClipIntersection)}var zQ=/^[ \t]*#include +<([\w\d./]+)>/gm;function nY(D){return D.replace(zQ,SQ)}function SQ(D,$){let Y=u7[$];if(Y===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+$+">");return nY(Y)}var wQ=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function w8(D){return D.replace(wQ,jQ)}function jQ(D,$,Y,X){let N="";for(let K=parseInt($);K<parseInt(Y);K++)N+=X.replace(/\[\s*i\s*\]/g,"[ "+K+" ]").replace(/UNROLLED_LOOP_INDEX/g,K);return N}function j8(D){let $=`precision ${D.precision} float;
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
#define LOW_PRECISION`;return $}var vQ={[I2]:"SHADOWMAP_TYPE_PCF",[U0]:"SHADOWMAP_TYPE_VSM"};function fQ(D){return vQ[D.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var yQ={[C0]:"ENVMAP_MODE_REFRACTION"};function bQ(D){if(D.envMap===!1)return"ENVMAP_MODE_REFLECTION";return yQ[D.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hQ={[xN]:"ENVMAP_BLENDING_MULTIPLY",[gN]:"ENVMAP_BLENDING_MIX",[uN]:"ENVMAP_BLENDING_ADD"};function xQ(D){if(D.envMap===!1)return"ENVMAP_BLENDING_NONE";return hQ[D.combine]||"ENVMAP_BLENDING_NONE"}function gQ(D,$,Y,X){let N=D.getContext(),K=Y.defines,M=Y.vertexShader,J=Y.fragmentShader,L=fQ(Y),Q=Y.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",B=bQ(Y),Z=xQ(Y),W=IQ(Y),O=kQ(K),C=N.createProgram(),R,G,E=Y.glslVersion?"#version "+Y.glslVersion+`
`:"";if(Y.isRawShaderMaterial){if(R=["#define SHADER_TYPE "+Y.shaderType,"#define SHADER_NAME "+Y.shaderName,O].filter(MD).join(`
`),R.length>0)R+=`
`;if(G=["#define SHADER_TYPE "+Y.shaderType,"#define SHADER_NAME "+Y.shaderName,O].filter(MD).join(`
`),G.length>0)G+=`
`}else R=[j8(Y),"#define SHADER_TYPE "+Y.shaderType,"#define SHADER_NAME "+Y.shaderName,O,Y.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Y.batching?"#define USE_BATCHING":"",Y.batchingColor?"#define USE_BATCHING_COLOR":"",Y.instancing?"#define USE_INSTANCING":"",Y.instancingColor?"#define USE_INSTANCING_COLOR":"",Y.instancingMorph?"#define USE_INSTANCING_MORPH":"",Y.useFog&&Y.fog?"#define USE_FOG":"",Y.useFog&&Y.fogExp2?"#define FOG_EXP2":"",Y.map?"#define USE_MAP":"",Y.envMap?"#define USE_ENVMAP":"",Y.envMap?"#define "+B:"",Y.lightMap?"#define USE_LIGHTMAP":"",Y.aoMap?"#define USE_AOMAP":"",Y.bumpMap?"#define USE_BUMPMAP":"",Y.normalMap?"#define USE_NORMALMAP":"",Y.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Y.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Y.displacementMap?"#define USE_DISPLACEMENTMAP":"",Y.emissiveMap?"#define USE_EMISSIVEMAP":"",Y.anisotropy?"#define USE_ANISOTROPY":"",Y.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Y.clearcoatMap?"#define USE_CLEARCOATMAP":"",Y.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Y.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Y.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",Y.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Y.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Y.specularMap?"#define USE_SPECULARMAP":"",Y.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Y.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Y.roughnessMap?"#define USE_ROUGHNESSMAP":"",Y.metalnessMap?"#define USE_METALNESSMAP":"",Y.alphaMap?"#define USE_ALPHAMAP":"",Y.alphaHash?"#define USE_ALPHAHASH":"",Y.transmission?"#define USE_TRANSMISSION":"",Y.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Y.thicknessMap?"#define USE_THICKNESSMAP":"",Y.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Y.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Y.mapUv?"#define MAP_UV "+Y.mapUv:"",Y.alphaMapUv?"#define ALPHAMAP_UV "+Y.alphaMapUv:"",Y.lightMapUv?"#define LIGHTMAP_UV "+Y.lightMapUv:"",Y.aoMapUv?"#define AOMAP_UV "+Y.aoMapUv:"",Y.emissiveMapUv?"#define EMISSIVEMAP_UV "+Y.emissiveMapUv:"",Y.bumpMapUv?"#define BUMPMAP_UV "+Y.bumpMapUv:"",Y.normalMapUv?"#define NORMALMAP_UV "+Y.normalMapUv:"",Y.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Y.displacementMapUv:"",Y.metalnessMapUv?"#define METALNESSMAP_UV "+Y.metalnessMapUv:"",Y.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Y.roughnessMapUv:"",Y.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Y.anisotropyMapUv:"",Y.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Y.clearcoatMapUv:"",Y.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Y.clearcoatNormalMapUv:"",Y.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Y.clearcoatRoughnessMapUv:"",Y.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+Y.diffuseRoughnessMapUv:"",Y.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Y.iridescenceMapUv:"",Y.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Y.iridescenceThicknessMapUv:"",Y.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Y.sheenColorMapUv:"",Y.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Y.sheenRoughnessMapUv:"",Y.specularMapUv?"#define SPECULARMAP_UV "+Y.specularMapUv:"",Y.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Y.specularColorMapUv:"",Y.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Y.specularIntensityMapUv:"",Y.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Y.transmissionMapUv:"",Y.thicknessMapUv?"#define THICKNESSMAP_UV "+Y.thicknessMapUv:"",Y.vertexTangents&&Y.flatShading===!1?"#define USE_TANGENT":"",Y.vertexNormals?"#define HAS_NORMAL":"",Y.vertexColors?"#define USE_COLOR":"",Y.vertexAlphas?"#define USE_COLOR_ALPHA":"",Y.vertexUv1s?"#define USE_UV1":"",Y.vertexUv2s?"#define USE_UV2":"",Y.vertexUv3s?"#define USE_UV3":"",Y.pointsUvs?"#define USE_POINTS_UV":"",Y.flatShading?"#define FLAT_SHADED":"",Y.skinning?"#define USE_SKINNING":"",Y.morphTargets?"#define USE_MORPHTARGETS":"",Y.morphNormals&&Y.flatShading===!1?"#define USE_MORPHNORMALS":"",Y.morphColors?"#define USE_MORPHCOLORS":"",Y.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Y.morphTextureStride:"",Y.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Y.morphTargetsCount:"",Y.doubleSided?"#define DOUBLE_SIDED":"",Y.flipSided?"#define FLIP_SIDED":"",Y.shadowMapEnabled?"#define USE_SHADOWMAP":"",Y.shadowMapEnabled?"#define "+L:"",Y.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Y.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Y.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Y.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(MD).join(`
`),G=[j8(Y),"#define SHADER_TYPE "+Y.shaderType,"#define SHADER_NAME "+Y.shaderName,O,Y.useFog&&Y.fog?"#define USE_FOG":"",Y.useFog&&Y.fogExp2?"#define FOG_EXP2":"",Y.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Y.map?"#define USE_MAP":"",Y.matcap?"#define USE_MATCAP":"",Y.envMap?"#define USE_ENVMAP":"",Y.envMap?"#define "+Q:"",Y.envMap?"#define "+B:"",Y.envMap?"#define "+Z:"",Y.envMapPMREM?"#define ENVMAP_MAX_LOD "+Y.envMapMaxLod+".0":"",Y.envMapPMREM?"#define ENVMAP_SIZE "+Y.envMapSize+".0":"",Y.lightMap?"#define USE_LIGHTMAP":"",Y.aoMap?"#define USE_AOMAP":"",Y.bumpMap?"#define USE_BUMPMAP":"",Y.normalMap?"#define USE_NORMALMAP":"",Y.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Y.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Y.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",Y.emissiveMap?"#define USE_EMISSIVEMAP":"",Y.anisotropy?"#define USE_ANISOTROPY":"",Y.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Y.clearcoat?"#define USE_CLEARCOAT":"",Y.clearcoatMap?"#define USE_CLEARCOATMAP":"",Y.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Y.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Y.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",Y.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",Y.dispersion?"#define USE_DISPERSION":"",Y.retroreflection?"#define USE_RETROREFLECTION":"",Y.iridescence?"#define USE_IRIDESCENCE":"",Y.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Y.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Y.specularMap?"#define USE_SPECULARMAP":"",Y.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Y.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Y.roughnessMap?"#define USE_ROUGHNESSMAP":"",Y.metalnessMap?"#define USE_METALNESSMAP":"",Y.alphaMap?"#define USE_ALPHAMAP":"",Y.alphaTest?"#define USE_ALPHATEST":"",Y.alphaHash?"#define USE_ALPHAHASH":"",Y.sheen?"#define USE_SHEEN":"",Y.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Y.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Y.transmission?"#define USE_TRANSMISSION":"",Y.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Y.thicknessMap?"#define USE_THICKNESSMAP":"",Y.vertexTangents&&Y.flatShading===!1?"#define USE_TANGENT":"",Y.vertexColors||Y.instancingColor?"#define USE_COLOR":"",Y.vertexAlphas||Y.batchingColor?"#define USE_COLOR_ALPHA":"",Y.vertexUv1s?"#define USE_UV1":"",Y.vertexUv2s?"#define USE_UV2":"",Y.vertexUv3s?"#define USE_UV3":"",Y.pointsUvs?"#define USE_POINTS_UV":"",Y.gradientMap?"#define USE_GRADIENTMAP":"",Y.flatShading?"#define FLAT_SHADED":"",Y.doubleSided?"#define DOUBLE_SIDED":"",Y.flipSided?"#define FLIP_SIDED":"",Y.shadowMapEnabled?"#define USE_SHADOWMAP":"",Y.shadowMapEnabled?"#define "+L:"",Y.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Y.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Y.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Y.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Y.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Y.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Y.toneMapping!==k5?"#define TONE_MAPPING":"",Y.toneMapping!==k5?u7.tonemapping_pars_fragment:"",Y.toneMapping!==k5?AQ("toneMapping",Y.toneMapping):"",Y.dithering?"#define DITHERING":"",Y.opaque?"#define OPAQUE":"",u7.colorspace_pars_fragment,_Q("linearToOutputTexel",Y.outputColorSpace),VQ(),Y.useDepthPacking?"#define DEPTH_PACKING "+Y.depthPacking:"",`
`].filter(MD).join(`
`);if(M=nY(M),M=z8(M,Y),M=S8(M,Y),J=nY(J),J=z8(J,Y),J=S8(J,Y),M=w8(M),J=w8(J),Y.isRawShaderMaterial!==!0)E=`#version 300 es
`,R=[W,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,G=["#define varying in",Y.glslVersion===OY?"":"layout(location = 0) out highp vec4 pc_fragColor;",Y.glslVersion===OY?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+G;let q=E+R+M,F=E+G+J,U=I8(N,N.VERTEX_SHADER,q),A=I8(N,N.FRAGMENT_SHADER,F);if(N.attachShader(C,U),N.attachShader(C,A),Y.index0AttributeName!==void 0)N.bindAttribLocation(C,0,Y.index0AttributeName);else if(Y.hasPositionAttribute===!0)N.bindAttribLocation(C,0,"position");N.linkProgram(C);function P(j){if(D.debug.checkShaderErrors){let I=N.getProgramInfoLog(C)||"",w=N.getShaderInfoLog(U)||"",V=N.getShaderInfoLog(A)||"",z=I.trim(),f=w.trim(),T=V.trim(),y=!0,o=!0;if(N.getProgramParameter(C,N.LINK_STATUS)===!1)if(y=!1,typeof D.debug.onShaderError==="function")D.debug.onShaderError(N,C,U,A);else{let v=T8(N,U,"vertex"),p=T8(N,A,"fragment");T7("WebGLProgram: Shader Error "+N.getError()+" - VALIDATE_STATUS "+N.getProgramParameter(C,N.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+z+`
`+v+`
`+p)}else if(z!=="")P7("WebGLProgram: Program Info Log:",z);else if(f===""||T==="")o=!1;if(o)j.diagnostics={runnable:y,programLog:z,vertexShader:{log:f,prefix:R},fragmentShader:{log:T,prefix:G}}}N.deleteShader(U),N.deleteShader(A),H=new JD(N,C),_=TQ(N,C)}let H;this.getUniforms=function(){if(H===void 0)P(this);return H};let _;this.getAttributes=function(){if(_===void 0)P(this);return _};let k=Y.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(k===!1)k=N.getProgramParameter(C,FQ);return k},this.destroy=function(){X.releaseStatesOfProgram(this),N.deleteProgram(C),this.program=void 0},this.type=Y.shaderType,this.name=Y.shaderName,this.id=OQ++,this.cacheKey=$,this.usedTimes=1,this.program=C,this.vertexShader=U,this.fragmentShader=A,this}var uQ=0;class a8{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(D,$,Y){let X=this._getShaderCacheForMaterial(D);if(X.has($)===!1)X.add($),$.usedTimes++;if(X.has(Y)===!1)X.add(Y),Y.usedTimes++;return this}remove(D){let $=this.materialCache.get(D);for(let Y of $)if(Y.usedTimes--,Y.usedTimes===0)this.shaderCache.delete(Y.code);return this.materialCache.delete(D),this}getVertexShaderStage(D){return this._getShaderStage(D.vertexShader)}getFragmentShaderStage(D){return this._getShaderStage(D.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(D){let $=this.materialCache,Y=$.get(D);if(Y===void 0)Y=new Set,$.set(D,Y);return Y}_getShaderStage(D){let $=this.shaderCache,Y=$.get(D);if(Y===void 0)Y=new r8(D),$.set(D,Y);return Y}}class r8{constructor(D){this.id=uQ++,this.code=D,this.usedTimes=0}}function mQ(D){return D===T2||D===tD||D===eD}function pQ(D,$,Y,X,N,K){let M=new Y4,J=new a8,L=new Set,Q=[],B=new Map,Z=X.logarithmicDepthBuffer,W={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function O(H){if(L.add(H),H===0)return"uv";return`uv${H}`}function C(H,_,k,j,I,w){let V=j.fog,z=I.geometry,f=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?j.environment:null,T=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,y=$.get(H.envMap||f,T),o=W[H.type],v=X.precision;if(H.precision!==null){if(v=X.getMaxPrecision(H.precision),v!==H.precision)P7("WebGLProgram.getParameters:",H.precision,"not supported, using",v,"instead.")}let p=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,l=p!==void 0?p.length:0,x=0;if(z.morphAttributes.position!==void 0)x=1;if(z.morphAttributes.normal!==void 0)x=2;if(z.morphAttributes.color!==void 0)x=3;let b,d,h,N6;if(o){let a=S5[o];b=a.vertexShader,d=a.fragmentShader}else{b=H.vertexShader,d=H.fragmentShader;let a=J.getVertexShaderStage(H),i6=J.getFragmentShaderStage(H);J.update(H,a,i6),h=a.id,N6=i6.id}let U6=D.getRenderTarget(),M6=D.state.buffers.depth.getReversed(),q6=I.isInstancedMesh===!0,E6=I.isBatchedMesh===!0,g6=!!H.map,S6=!!H.matcap,y6=!!y,h6=y6&&y.isPMREMTexture===!0,c=!!H.aoMap,$6=!!H.lightMap,L6=!!H.bumpMap&&H.wireframe===!1,e=!!H.normalMap,_6=!!H.displacementMap,F6=!!H.emissiveMap,n=!!H.metalnessMap,K6=!!H.roughnessMap,m=H.anisotropy>0,H6=H.clearcoat>0,A6=H.diffuseRoughness>0,v6=H.dispersion>0,D6=H.retroreflectivity>0,P6=H.iridescence>0,Z6=H.sheen>0,l6=H.transmission>0,$7=m&&!!H.anisotropyMap,g=H6&&!!H.clearcoatMap,S=H6&&!!H.clearcoatNormalMap,r=H6&&!!H.clearcoatRoughnessMap,B6=A6&&!!H.diffuseRoughnessMap,J6=P6&&!!H.iridescenceMap,T6=P6&&!!H.iridescenceThicknessMap,z6=Z6&&!!H.sheenColorMap,Q6=Z6&&!!H.sheenRoughnessMap,Y6=!!H.specularMap,w6=!!H.specularColorMap,s=!!H.specularIntensityMap,R6=l6&&!!H.transmissionMap,G6=l6&&!!H.thicknessMap,W6=!!H.gradientMap,f6=!!H.alphaMap,b6=H.alphaTest>0,u6=!!H.alphaHash,n6=!!H.extensions,s6=k5;if(H.toneMapped){if(U6===null||U6.isXRRenderTarget===!0)s6=D.toneMapping}let M7=h6?y.isCompressedCubeTexture?y.image[0].mipmaps:y.mipmaps:null,U7={shaderID:o,shaderType:H.type,shaderName:H.name,vertexShader:b,fragmentShader:d,defines:H.defines,customVertexShaderID:h,customFragmentShaderID:N6,isRawShaderMaterial:H.isRawShaderMaterial===!0,glslVersion:H.glslVersion,precision:v,batching:E6,batchingColor:E6&&I._colorsTexture!==null,instancing:q6,instancingColor:q6&&I.instanceColor!==null,instancingMorph:q6&&I.morphTexture!==null,outputColorSpace:U6===null?D.outputColorSpace:U6.isXRRenderTarget===!0?U6.texture.colorSpace:c7.workingColorSpace,alphaToCoverage:!!H.alphaToCoverage,map:g6,matcap:S6,envMap:y6,envMapMode:y6&&y.mapping,envMapPMREM:h6,envMapMaxLod:h6?M7.length-1:null,envMapSize:h6?M7[0].width:null,aoMap:c,lightMap:$6,bumpMap:L6,normalMap:e,displacementMap:_6,emissiveMap:F6,normalMapObjectSpace:e&&H.normalMapType===aN,normalMapTangentSpace:e&&H.normalMapType===EY,packedNormalMap:e&&H.normalMapType===EY&&mQ(H.normalMap.format),metalnessMap:n,roughnessMap:K6,anisotropy:m,anisotropyMap:$7,clearcoat:H6,clearcoatMap:g,clearcoatNormalMap:S,clearcoatRoughnessMap:r,diffuseRoughness:A6,diffuseRoughnessMap:B6,dispersion:v6,retroreflection:D6,iridescence:P6,iridescenceMap:J6,iridescenceThicknessMap:T6,sheen:Z6,sheenColorMap:z6,sheenRoughnessMap:Q6,specularMap:Y6,specularColorMap:w6,specularIntensityMap:s,transmission:l6,transmissionMap:R6,thicknessMap:G6,gradientMap:W6,opaque:H.transparent===!1&&H.blending===d0&&H.alphaToCoverage===!1,alphaMap:f6,alphaTest:b6,alphaHash:u6,combine:H.combine,mapUv:g6&&O(H.map.channel),aoMapUv:c&&O(H.aoMap.channel),lightMapUv:$6&&O(H.lightMap.channel),bumpMapUv:L6&&O(H.bumpMap.channel),normalMapUv:e&&O(H.normalMap.channel),displacementMapUv:_6&&O(H.displacementMap.channel),emissiveMapUv:F6&&O(H.emissiveMap.channel),metalnessMapUv:n&&O(H.metalnessMap.channel),roughnessMapUv:K6&&O(H.roughnessMap.channel),anisotropyMapUv:$7&&O(H.anisotropyMap.channel),clearcoatMapUv:g&&O(H.clearcoatMap.channel),clearcoatNormalMapUv:S&&O(H.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:r&&O(H.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:B6&&O(H.diffuseRoughnessMap.channel),iridescenceMapUv:J6&&O(H.iridescenceMap.channel),iridescenceThicknessMapUv:T6&&O(H.iridescenceThicknessMap.channel),sheenColorMapUv:z6&&O(H.sheenColorMap.channel),sheenRoughnessMapUv:Q6&&O(H.sheenRoughnessMap.channel),specularMapUv:Y6&&O(H.specularMap.channel),specularColorMapUv:w6&&O(H.specularColorMap.channel),specularIntensityMapUv:s&&O(H.specularIntensityMap.channel),transmissionMapUv:R6&&O(H.transmissionMap.channel),thicknessMapUv:G6&&O(H.thicknessMap.channel),alphaMapUv:f6&&O(H.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(e||m),vertexNormals:!!z.attributes.normal,vertexColors:H.vertexColors,vertexAlphas:H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!z.attributes.uv&&(g6||f6),fog:!!V,useFog:H.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:H.wireframe===!1&&(H.flatShading===!0||z.attributes.normal===void 0&&e===!1&&(H.isMeshLambertMaterial||H.isMeshPhongMaterial||H.isMeshStandardMaterial||H.isMeshPhysicalMaterial)),sizeAttenuation:H.sizeAttenuation===!0,logarithmicDepthBuffer:Z,reversedDepthBuffer:M6,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:l,morphTextureStride:x,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:w.filter((a)=>a.texture!==null).length,numClippingPlanes:K.numPlanes,numClipIntersection:K.numIntersection,dithering:H.dithering,shadowMapEnabled:D.shadowMap.enabled&&k.length>0,shadowMapType:D.shadowMap.type,toneMapping:s6,decodeVideoTexture:g6&&H.map.isVideoTexture===!0&&c7.getTransfer(H.map.colorSpace)===M3,decodeVideoTextureEmissive:F6&&H.emissiveMap.isVideoTexture===!0&&c7.getTransfer(H.emissiveMap.colorSpace)===M3,premultipliedAlpha:H.premultipliedAlpha,doubleSided:H.side===P3,flipSided:H.side===d3,useDepthPacking:H.depthPacking>=0,depthPacking:H.depthPacking||0,index0AttributeName:H.index0AttributeName,extensionClipCullDistance:n6&&H.extensions.clipCullDistance===!0&&Y.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(n6&&H.extensions.multiDraw===!0||E6)&&Y.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Y.has("KHR_parallel_shader_compile"),customProgramCacheKey:H.customProgramCacheKey()};return U7.vertexUv1s=L.has(1),U7.vertexUv2s=L.has(2),U7.vertexUv3s=L.has(3),L.clear(),U7}function R(H){let _=[];if(H.shaderID)_.push(H.shaderID);else _.push(H.customVertexShaderID),_.push(H.customFragmentShaderID);if(H.defines!==void 0)for(let k in H.defines)_.push(k),_.push(H.defines[k]);if(H.isRawShaderMaterial===!1)G(_,H),E(_,H),_.push(D.outputColorSpace);return _.push(H.customProgramCacheKey),_.join()}function G(H,_){H.push(_.precision),H.push(_.outputColorSpace),H.push(_.envMapMode),H.push(_.envMapPMREM),H.push(_.envMapMaxLod),H.push(_.envMapSize),H.push(_.mapUv),H.push(_.alphaMapUv),H.push(_.lightMapUv),H.push(_.aoMapUv),H.push(_.bumpMapUv),H.push(_.normalMapUv),H.push(_.displacementMapUv),H.push(_.emissiveMapUv),H.push(_.metalnessMapUv),H.push(_.roughnessMapUv),H.push(_.anisotropyMapUv),H.push(_.clearcoatMapUv),H.push(_.clearcoatNormalMapUv),H.push(_.clearcoatRoughnessMapUv),H.push(_.diffuseRoughnessMapUv),H.push(_.iridescenceMapUv),H.push(_.iridescenceThicknessMapUv),H.push(_.sheenColorMapUv),H.push(_.sheenRoughnessMapUv),H.push(_.specularMapUv),H.push(_.specularColorMapUv),H.push(_.specularIntensityMapUv),H.push(_.transmissionMapUv),H.push(_.thicknessMapUv),H.push(_.combine),H.push(_.fogExp2),H.push(_.sizeAttenuation),H.push(_.morphTargetsCount),H.push(_.numSunLights),H.push(_.numDirLights),H.push(_.numPointLights),H.push(_.numSpotLights),H.push(_.numSpotLightMaps),H.push(_.numHemiLights),H.push(_.numRectAreaLights),H.push(_.numSunLightShadows),H.push(_.numDirLightShadows),H.push(_.numPointLightShadows),H.push(_.numSpotLightShadows),H.push(_.numSpotLightShadowsWithMaps),H.push(_.numLightProbes),H.push(_.numLightProbeGrids),H.push(_.shadowMapType),H.push(_.toneMapping),H.push(_.numClippingPlanes),H.push(_.numClipIntersection),H.push(_.depthPacking)}function E(H,_){if(M.disableAll(),_.instancing)M.enable(0);if(_.instancingColor)M.enable(1);if(_.instancingMorph)M.enable(2);if(_.matcap)M.enable(3);if(_.envMap)M.enable(4);if(_.normalMapObjectSpace)M.enable(5);if(_.normalMapTangentSpace)M.enable(6);if(_.clearcoat)M.enable(7);if(_.iridescence)M.enable(8);if(_.alphaTest)M.enable(9);if(_.vertexColors)M.enable(10);if(_.vertexAlphas)M.enable(11);if(_.vertexUv1s)M.enable(12);if(_.vertexUv2s)M.enable(13);if(_.vertexUv3s)M.enable(14);if(_.vertexTangents)M.enable(15);if(_.anisotropy)M.enable(16);if(_.alphaHash)M.enable(17);if(_.batching)M.enable(18);if(_.dispersion)M.enable(19);if(_.retroreflection)M.enable(24);if(_.diffuseRoughness)M.enable(25);if(_.batchingColor)M.enable(20);if(_.gradientMap)M.enable(21);if(_.packedNormalMap)M.enable(22);if(_.vertexNormals)M.enable(23);if(H.push(M.mask),M.disableAll(),_.fog)M.enable(0);if(_.useFog)M.enable(1);if(_.flatShading)M.enable(2);if(_.logarithmicDepthBuffer)M.enable(3);if(_.reversedDepthBuffer)M.enable(4);if(_.skinning)M.enable(5);if(_.morphTargets)M.enable(6);if(_.morphNormals)M.enable(7);if(_.morphColors)M.enable(8);if(_.premultipliedAlpha)M.enable(9);if(_.shadowMapEnabled)M.enable(10);if(_.doubleSided)M.enable(11);if(_.flipSided)M.enable(12);if(_.useDepthPacking)M.enable(13);if(_.dithering)M.enable(14);if(_.transmission)M.enable(15);if(_.sheen)M.enable(16);if(_.opaque)M.enable(17);if(_.pointsUvs)M.enable(18);if(_.decodeVideoTexture)M.enable(19);if(_.decodeVideoTextureEmissive)M.enable(20);if(_.alphaToCoverage)M.enable(21);if(_.numLightProbeGrids>0)M.enable(22);if(_.hasPositionAttribute)M.enable(23);H.push(M.mask)}function q(H){let _=W[H.type],k;if(_){let j=S5[_];k=W8.clone(j.uniforms)}else k=H.uniforms;return k}function F(H,_){let k=B.get(_);if(k!==void 0)++k.usedTimes;else k=new gQ(D,_,H,N),Q.push(k),B.set(_,k);return k}function U(H){if(--H.usedTimes===0){let _=Q.indexOf(H);Q[_]=Q[Q.length-1],Q.pop(),B.delete(H.cacheKey),H.destroy()}}function A(H){J.remove(H)}function P(){J.dispose()}return{getParameters:C,getProgramCacheKey:R,getUniforms:q,acquireProgram:F,releaseProgram:U,releaseShaderCache:A,programs:Q,dispose:P}}function lQ(){let D=new WeakMap;function $(M){return D.has(M)}function Y(M){let J=D.get(M);if(J===void 0)J={},D.set(M,J);return J}function X(M){D.delete(M)}function N(M,J,L){D.get(M)[J]=L}function K(){D=new WeakMap}return{has:$,get:Y,remove:X,update:N,dispose:K}}function dQ(D,$){if(D.groupOrder!==$.groupOrder)return D.groupOrder-$.groupOrder;else if(D.renderOrder!==$.renderOrder)return D.renderOrder-$.renderOrder;else if(D.material.id!==$.material.id)return D.material.id-$.material.id;else if(D.materialVariant!==$.materialVariant)return D.materialVariant-$.materialVariant;else if(D.z!==$.z)return D.z-$.z;else return D.id-$.id}function v8(D,$){if(D.groupOrder!==$.groupOrder)return D.groupOrder-$.groupOrder;else if(D.renderOrder!==$.renderOrder)return D.renderOrder-$.renderOrder;else if(D.z!==$.z)return $.z-D.z;else return D.id-$.id}function f8(){let D=[],$=0,Y=[],X=[],N=[];function K(){$=0,Y.length=0,X.length=0,N.length=0}function M(W){let O=0;if(W.isInstancedMesh)O+=2;if(W.isSkinnedMesh)O+=1;return O}function J(W,O,C,R,G,E){let q=D[$];if(q===void 0)q={id:W.id,object:W,geometry:O,material:C,materialVariant:M(W),groupOrder:R,renderOrder:W.renderOrder,z:G,group:E},D[$]=q;else q.id=W.id,q.object=W,q.geometry=O,q.material=C,q.materialVariant=M(W),q.groupOrder=R,q.renderOrder=W.renderOrder,q.z=G,q.group=E;return $++,q}function L(W,O,C,R,G,E,q){if(q.reversedDepth===!0)G=-G;let F=J(W,O,C,R,G,E);if(C.transmission>0)X.push(F);else if(C.transparent===!0)N.push(F);else Y.push(F)}function Q(W,O,C,R,G,E){let q=J(W,O,C,R,G,E);if(C.transmission>0)X.unshift(q);else if(C.transparent===!0)N.unshift(q);else Y.unshift(q)}function B(W,O){if(Y.length>1)Y.sort(W||dQ);if(X.length>1)X.sort(O||v8);if(N.length>1)N.sort(O||v8)}function Z(){for(let W=$,O=D.length;W<O;W++){let C=D[W];if(C.id===null)break;C.id=null,C.object=null,C.geometry=null,C.material=null,C.group=null}}return{opaque:Y,transmissive:X,transparent:N,init:K,push:L,unshift:Q,finish:Z,sort:B}}function cQ(){let D=new WeakMap;function $(X,N){let K=D.get(X),M;if(K===void 0)M=new f8,D.set(X,[M]);else if(N>=K.length)M=new f8,K.push(M);else M=K[N];return M}function Y(){D=new WeakMap}return{get:$,dispose:Y}}function nQ(){let D={};return{get:function($){if(D[$.id]!==void 0)return D[$.id];let Y;switch($.type){case"SunLight":case"DirectionalLight":Y={direction:new i,color:new O7};break;case"SpotLight":Y={position:new i,direction:new i,color:new O7,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Y={position:new i,color:new O7,distance:0,decay:0};break;case"HemisphereLight":Y={direction:new i,skyColor:new O7,groundColor:new O7};break;case"RectAreaLight":Y={color:new O7,position:new i,halfWidth:new i,halfHeight:new i};break}return D[$.id]=Y,Y}}}function iQ(){let D={};return{get:function($){if(D[$.id]!==void 0)return D[$.id];let Y;switch($.type){case"SunLight":case"DirectionalLight":Y={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new v7};break;case"SpotLight":Y={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new v7};break;case"PointLight":Y={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new v7,shadowCameraNear:1,shadowCameraFar:1000};break}return D[$.id]=Y,Y}}}var oQ=0;function sQ(D,$){return($.castShadow?2:0)-(D.castShadow?2:0)+($.map?1:0)-(D.map?1:0)}function aQ(D){let $=new nQ,Y=iQ(),X={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let Q=0;Q<9;Q++)X.probe.push(new i);let N=new i,K=new A7,M=new A7;function J(Q){let B=0,Z=0,W=0;for(let w=0;w<9;w++)X.probe[w].set(0,0,0);let O=0,C=0,R=0,G=0,E=0,q=0,F=0,U=0,A=0,P=0,H=0,_=0,k=0,j=0;Q.sort(sQ);for(let w=0,V=Q.length;w<V;w++){let z=Q[w],f=z.color,T=z.intensity,y=z.distance,o=null;if(z.shadow&&z.shadow.map)if(z.shadow.map.texture.format===T2)o=z.shadow.map.texture;else o=z.shadow.map.depthTexture||z.shadow.map.texture;if(z.isAmbientLight)B+=f.r*T,Z+=f.g*T,W+=f.b*T;else if(z.isLightProbe){for(let v=0;v<9;v++)X.probe[v].addScaledVector(z.sh.coefficients[v],T);j++}else if(z.isSunLight){let v=$.get(z);if(v.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let p=z.shadow,l=Y.get(z);l.shadowIntensity=p.intensity,l.shadowBias=p.bias,l.shadowNormalBias=p.normalBias,l.shadowRadius=p.radius,l.shadowMapSize.copy(p.mapSize).multiply(p.getFrameExtents()),X.sunShadow[C]=l,X.sunShadowMap[C]=o;let x=p.getViewportCount();for(let b=0;b<x;b++)X.sunShadowMatrix[R+b]=p.getMatrix(b),X.sunShadowCascade[R+b]=p._cascadeData[b];R+=x,C++}X.sun[O]=v,O++}else if(z.isDirectionalLight){let v=$.get(z);if(v.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let p=z.shadow,l=Y.get(z);l.shadowIntensity=p.intensity,l.shadowBias=p.bias,l.shadowNormalBias=p.normalBias,l.shadowRadius=p.radius,l.shadowMapSize=p.mapSize,X.directionalShadow[G]=l,X.directionalShadowMap[G]=o,X.directionalShadowMatrix[G]=z.shadow.matrix,A++}X.directional[G]=v,G++}else if(z.isSpotLight){let v=$.get(z);v.position.setFromMatrixPosition(z.matrixWorld),v.color.copy(f).multiplyScalar(T),v.distance=y,v.coneCos=Math.cos(z.angle),v.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),v.decay=z.decay,X.spot[q]=v;let p=z.shadow;if(z.map){if(X.spotLightMap[_]=z.map,_++,p.updateMatrices(z),z.castShadow)k++}if(X.spotLightMatrix[q]=p.matrix,z.castShadow){let l=Y.get(z);l.shadowIntensity=p.intensity,l.shadowBias=p.bias,l.shadowNormalBias=p.normalBias,l.shadowRadius=p.radius,l.shadowMapSize=p.mapSize,X.spotShadow[q]=l,X.spotShadowMap[q]=o,H++}q++}else if(z.isRectAreaLight){let v=$.get(z);v.color.copy(f).multiplyScalar(T),v.halfWidth.set(z.width*0.5,0,0),v.halfHeight.set(0,z.height*0.5,0),X.rectArea[F]=v,F++}else if(z.isPointLight){let v=$.get(z);if(v.color.copy(z.color).multiplyScalar(z.intensity),v.distance=z.distance,v.decay=z.decay,z.castShadow){let p=z.shadow,l=Y.get(z);l.shadowIntensity=p.intensity,l.shadowBias=p.bias,l.shadowNormalBias=p.normalBias,l.shadowRadius=p.radius,l.shadowMapSize=p.mapSize,l.shadowCameraNear=p.camera.near,l.shadowCameraFar=p.camera.far,X.pointShadow[E]=l,X.pointShadowMap[E]=o,X.pointShadowMatrix[E]=z.shadow.matrix,P++}X.point[E]=v,E++}else if(z.isHemisphereLight){let v=$.get(z);v.skyColor.copy(z.color).multiplyScalar(T),v.groundColor.copy(z.groundColor).multiplyScalar(T),X.hemi[U]=v,U++}}if(F>0)if(D.has("OES_texture_float_linear")===!0)X.rectAreaLTC1=Q7.LTC_FLOAT_1,X.rectAreaLTC2=Q7.LTC_FLOAT_2;else X.rectAreaLTC1=Q7.LTC_HALF_1,X.rectAreaLTC2=Q7.LTC_HALF_2;X.ambient[0]=B,X.ambient[1]=Z,X.ambient[2]=W;let I=X.hash;if(I.sunLength!==O||I.directionalLength!==G||I.pointLength!==E||I.spotLength!==q||I.rectAreaLength!==F||I.hemiLength!==U||I.numSunShadows!==C||I.numDirectionalShadows!==A||I.numPointShadows!==P||I.numSpotShadows!==H||I.numSpotMaps!==_||I.numLightProbes!==j)X.sun.length=O,X.directional.length=G,X.spot.length=q,X.rectArea.length=F,X.point.length=E,X.hemi.length=U,X.sunShadow.length=C,X.sunShadowMap.length=C,X.sunShadowMatrix.length=R,X.sunShadowCascade.length=R,X.directionalShadow.length=A,X.directionalShadowMap.length=A,X.directionalShadowMatrix.length=A,X.pointShadow.length=P,X.pointShadowMap.length=P,X.pointShadowMatrix.length=P,X.spotShadow.length=H,X.spotShadowMap.length=H,X.spotLightMatrix.length=H+_-k,X.spotLightMap.length=_,X.numSpotLightShadowsWithMaps=k,X.numLightProbes=j,I.sunLength=O,I.directionalLength=G,I.pointLength=E,I.spotLength=q,I.rectAreaLength=F,I.hemiLength=U,I.numSunShadows=C,I.numDirectionalShadows=A,I.numPointShadows=P,I.numSpotShadows=H,I.numSpotMaps=_,I.numLightProbes=j,X.version=oQ++}function L(Q,B){let Z=0,W=0,O=0,C=0,R=0,G=0,E=B.matrixWorldInverse;for(let q=0,F=Q.length;q<F;q++){let U=Q[q];if(U.isSunLight){let A=X.sun[Z];A.direction.setFromMatrixPosition(U.matrixWorld),A.direction.transformDirection(E),Z++}else if(U.isDirectionalLight){let A=X.directional[W];A.direction.setFromMatrixPosition(U.matrixWorld),N.setFromMatrixPosition(U.target.matrixWorld),A.direction.sub(N),A.direction.transformDirection(E),W++}else if(U.isSpotLight){let A=X.spot[C];A.position.setFromMatrixPosition(U.matrixWorld),A.position.applyMatrix4(E),A.direction.setFromMatrixPosition(U.matrixWorld),N.setFromMatrixPosition(U.target.matrixWorld),A.direction.sub(N),A.direction.transformDirection(E),C++}else if(U.isRectAreaLight){let A=X.rectArea[R];A.position.setFromMatrixPosition(U.matrixWorld),A.position.applyMatrix4(E),M.identity(),K.copy(U.matrixWorld),K.premultiply(E),M.extractRotation(K),A.halfWidth.set(U.width*0.5,0,0),A.halfHeight.set(0,U.height*0.5,0),A.halfWidth.applyMatrix4(M),A.halfHeight.applyMatrix4(M),R++}else if(U.isPointLight){let A=X.point[O];A.position.setFromMatrixPosition(U.matrixWorld),A.position.applyMatrix4(E),O++}else if(U.isHemisphereLight){let A=X.hemi[G];A.direction.setFromMatrixPosition(U.matrixWorld),A.direction.transformDirection(E),G++}}}return{setup:J,setupView:L,state:X}}function y8(D){let $=new aQ(D),Y=[],X=[],N=[];function K(Z){B.camera=Z,Y.length=0,X.length=0,N.length=0}function M(Z){if(Z.isLightProbeGrid)N.push(Z);else Y.push(Z)}function J(Z){X.push(Z)}function L(){$.setup(Y),N.sort((Z,W)=>Z.priority-W.priority||Z.id-W.id)}function Q(Z){$.setupView(Y,Z)}let B={lightsArray:Y,shadowsArray:X,lightProbeGridArray:N,camera:null,lights:$,transmissionRenderTarget:{},textureUnits:0};return{init:K,state:B,setupLights:L,setupLightsView:Q,pushLight:M,pushShadow:J}}function rQ(D){let $=new WeakMap;function Y(N,K=0){let M=$.get(N),J;if(M===void 0)J=new y8(D),$.set(N,[J]);else if(K>=M.length)J=new y8(D),M.push(J);else J=M[K];return J}function X(){$=new WeakMap}return{get:Y,dispose:X}}var tQ=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eQ=`uniform sampler2D shadow_pass;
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
}`,DW=[new i(1,0,0),new i(-1,0,0),new i(0,1,0),new i(0,-1,0),new i(0,0,1),new i(0,0,-1)],$W=[new i(0,-1,0),new i(0,-1,0),new i(0,0,1),new i(0,0,-1),new i(0,-1,0),new i(0,-1,0)],b8=new A7,KD=new i,cY=new i;function YW(D,$,Y){let X=new g5,N=new v7,K=new v7,M=new X3,J=new kY,L=new TY,Q={},B=Y.maxTextureSize,Z={[B0]:d3,[d3]:B0,[P3]:P3},W=new E3({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new v7},radius:{value:4}},vertexShader:tQ,fragmentShader:eQ}),O=W.clone();O.defines.HORIZONTAL_PASS=1;let C=new Y3;C.setAttribute("position",new F3(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let R=new a7(C,W),G=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=I2;let E=this.type;this.render=function(P,H,_){if(G.enabled===!1)return;if(G.autoUpdate===!1&&G.needsUpdate===!1)return;if(P.length===0)return;if(this.type===EN)P7("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=I2;let k=D.getRenderTarget(),j=D.getActiveCubeFace(),I=D.getActiveMipmapLevel(),w=D.state;if(w.setBlending(R5),w.buffers.depth.getReversed()===!0)w.buffers.color.setClear(0,0,0,0);else w.buffers.color.setClear(1,1,1,1);w.buffers.depth.setTest(!0),w.setScissorTest(!1);let V=E!==this.type;if(V)H.traverse(function(z){if(z.material)if(Array.isArray(z.material))z.material.forEach((f)=>f.needsUpdate=!0);else z.material.needsUpdate=!0});for(let z=0,f=P.length;z<f;z++){let T=P[z],y=T.shadow;if(y===void 0){P7("WebGLShadowMap:",T,"has no shadow.");continue}if(y.autoUpdate===!1&&y.needsUpdate===!1)continue;N.copy(y.mapSize);let o=y.getFrameExtents();if(N.multiply(o),K.copy(y.mapSize),N.x>B||N.y>B){if(N.x>B)K.x=Math.floor(B/o.x),N.x=K.x*o.x,y.mapSize.x=K.x;if(N.y>B)K.y=Math.floor(B/o.y),N.y=K.y*o.y,y.mapSize.y=K.y}let v=D.state.buffers.depth.getReversed();if(y.camera._reversedDepth=v,y.map===null||V===!0){if(y.map!==null){if(y.map.depthTexture!==null)y.map.depthTexture.dispose(),y.map.depthTexture=null;y.map.dispose()}if(this.type===U0){if(T.isPointLight){P7("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}y.map=new U3(N.x,N.y,{format:T2,type:b3,minFilter:L3,magFilter:L3,generateMipmaps:!1}),y.map.texture.name=T.name+".shadowMap",y.map.depthTexture=new Z2(N.x,N.y,_5),y.map.depthTexture.name=T.name+".shadowMapDepth",y.map.depthTexture.format=F0,y.map.depthTexture.compareFunction=null,y.map.depthTexture.minFilter=q5,y.map.depthTexture.magFilter=q5}else{if(T.isPointLight)y.map=new q4(N.x),y.map.depthTexture=new Q4(N.x,J2);else y.map=new U3(N.x,N.y),y.map.depthTexture=new Z2(N.x,N.y,J2);if(y.map.depthTexture.name=T.name+".shadowMap",y.map.depthTexture.format=F0,this.type===I2)y.map.depthTexture.compareFunction=v?CY:BY,y.map.depthTexture.minFilter=L3,y.map.depthTexture.magFilter=L3;else y.map.depthTexture.compareFunction=null,y.map.depthTexture.minFilter=q5,y.map.depthTexture.magFilter=q5}y.camera.updateProjectionMatrix()}if(y.map.isWebGLCubeRenderTarget!==!0&&(y.map.width!==N.x||y.map.height!==N.y))y.map.setSize(N.x,N.y);let p=y.map.isWebGLCubeRenderTarget?6:y.getViewportCount();if(T.isPointLight!==!0)y.updateMatrices(T,_);let l=(y.camera.layers.mask&4294967294)!==0?y.camera.layers:_.layers;for(let x=0;x<p;x++){let b=y.getCamera(x);if(T.isPointLight){let{camera:d,matrix:h}=y,N6=T.distance||d.far;if(N6!==d.far)d.far=N6,d.updateProjectionMatrix();KD.setFromMatrixPosition(T.matrixWorld),d.position.copy(KD),cY.copy(d.position),cY.add(DW[x]),d.up.copy($W[x]),d.lookAt(cY),d.updateMatrixWorld(),h.makeTranslation(-KD.x,-KD.y,-KD.z),b8.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),y._frustum.setFromProjectionMatrix(b8,d.coordinateSystem,d.reversedDepth)}if(y.map.isWebGLCubeRenderTarget)D.setRenderTarget(y.map,x),D.clear();else{if(x===0)D.setRenderTarget(y.map),D.clear();let d=y.getViewport(x);M.set(K.x*d.x,K.y*d.y,K.x*d.z,K.y*d.w),w.viewport(M)}X=y.getFrustum(x),U(H,_,b,T,l,this.type)}if(y.isPointLightShadow!==!0&&this.type===U0)q(y,_);y.needsUpdate=!1}E=this.type,G.needsUpdate=!1,D.setRenderTarget(k,j,I)};function q(P,H){let _=$.update(R);if(W.defines.VSM_SAMPLES!==P.blurSamples)W.defines.VSM_SAMPLES=P.blurSamples,O.defines.VSM_SAMPLES=P.blurSamples,W.needsUpdate=!0,O.needsUpdate=!0;if(P.mapPass===null)P.mapPass=new U3(N.x,N.y,{format:T2,type:b3});else if(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)P.mapPass.setSize(P.map.width,P.map.height);W.uniforms.shadow_pass.value=P.map.depthTexture,W.uniforms.resolution.value.set(P.map.width,P.map.height),W.uniforms.radius.value=P.radius,D.setRenderTarget(P.mapPass),D.clear(),D.renderBufferDirect(H,null,_,W,R,null),O.uniforms.shadow_pass.value=P.mapPass.texture,O.uniforms.resolution.value.set(P.map.width,P.map.height),O.uniforms.radius.value=P.radius,D.setRenderTarget(P.map),D.clear(),D.renderBufferDirect(H,null,_,O,R,null)}function F(P,H,_,k){let j=null,I=_.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(I!==void 0)j=I;else if(j=_.isPointLight===!0?L:J,D.localClippingEnabled&&H.clipShadows===!0&&Array.isArray(H.clippingPlanes)&&H.clippingPlanes.length!==0||H.displacementMap&&H.displacementScale!==0||H.alphaMap&&H.alphaTest>0||H.map&&H.alphaTest>0||H.alphaToCoverage===!0){let w=j.uuid,V=H.uuid,z=Q[w];if(z===void 0)z={},Q[w]=z;let f=z[V];if(f===void 0)f=j.clone(),z[V]=f,H.addEventListener("dispose",A);j=f}if(j.visible=H.visible,j.wireframe=H.wireframe,k===U0)j.side=H.shadowSide!==null?H.shadowSide:H.side;else j.side=H.shadowSide!==null?H.shadowSide:Z[H.side];if(j.alphaMap=H.alphaMap,j.alphaTest=H.alphaToCoverage===!0?0.5:H.alphaTest,j.map=H.map,j.clipShadows=H.clipShadows,j.clippingPlanes=H.clippingPlanes,j.clipIntersection=H.clipIntersection,j.displacementMap=H.displacementMap,j.displacementScale=H.displacementScale,j.displacementBias=H.displacementBias,j.wireframeLinewidth=H.wireframeLinewidth,j.linewidth=H.linewidth,_.isPointLight===!0&&j.isMeshDistanceMaterial===!0){let w=D.properties.get(j);w.light=_}return j}function U(P,H,_,k,j,I){if(P.visible===!1)return;if(P.layers.test(j)&&(P.isMesh||P.isLine||P.isPoints)){if((P.castShadow||P.receiveShadow&&I===U0)&&(!P.frustumCulled||P.intersectsFrustum(X))){P.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,P.matrixWorld);let z=$.update(P),f=P.material;if(Array.isArray(f)){let T=z.groups;for(let y=0,o=T.length;y<o;y++){let v=T[y],p=f[v.materialIndex];if(p&&p.visible){let l=F(P,p,k,I);P.onBeforeShadow(D,P,H,_,z,l,v),D.renderBufferDirect(_,null,z,l,P,v),P.onAfterShadow(D,P,H,_,z,l,v)}}}else if(f.visible){let T=F(P,f,k,I);P.onBeforeShadow(D,P,H,_,z,T,null),D.renderBufferDirect(_,null,z,T,P,null),P.onAfterShadow(D,P,H,_,z,T,null)}}}let V=P.children;for(let z=0,f=V.length;z<f;z++)U(V[z],H,_,k,j,I)}function A(P){P.target.removeEventListener("dispose",A);for(let _ in Q){let k=Q[_],j=P.target.uuid;if(j in k)k[j].dispose(),delete k[j]}}}function XW(D,$){function Y(){let s=!1,R6=new X3,G6=null,W6=new X3(0,0,0,0);return{setMask:function(f6){if(G6!==f6&&!s)D.colorMask(f6,f6,f6,f6),G6=f6},setLocked:function(f6){s=f6},setClear:function(f6,b6,u6,n6,s6){if(s6===!0)f6*=n6,b6*=n6,u6*=n6;if(R6.set(f6,b6,u6,n6),W6.equals(R6)===!1)D.clearColor(f6,b6,u6,n6),W6.copy(R6)},reset:function(){s=!1,G6=null,W6.set(-1,0,0,0)}}}function X(){let s=!1,R6=!1,G6=null,W6=null,f6=null;return{setReversed:function(b6){if(R6!==b6){let u6=$.get("EXT_clip_control");if(b6)u6.clipControlEXT(u6.LOWER_LEFT_EXT,u6.ZERO_TO_ONE_EXT);else u6.clipControlEXT(u6.LOWER_LEFT_EXT,u6.NEGATIVE_ONE_TO_ONE_EXT);R6=b6;let n6=f6;f6=null,this.setClear(n6)}},getReversed:function(){return R6},setTest:function(b6){if(b6)M6(D.DEPTH_TEST);else q6(D.DEPTH_TEST)},setMask:function(b6){if(G6!==b6&&!s)D.depthMask(b6),G6=b6},setFunc:function(b6){if(R6)b6=K8[b6];if(W6!==b6){switch(b6){case wN:D.depthFunc(D.NEVER);break;case jN:D.depthFunc(D.ALWAYS);break;case vN:D.depthFunc(D.LESS);break;case V$:D.depthFunc(D.LEQUAL);break;case fN:D.depthFunc(D.EQUAL);break;case yN:D.depthFunc(D.GEQUAL);break;case bN:D.depthFunc(D.GREATER);break;case hN:D.depthFunc(D.NOTEQUAL);break;default:D.depthFunc(D.LEQUAL)}W6=b6}},setLocked:function(b6){s=b6},setClear:function(b6){if(f6!==b6){if(f6=b6,R6)b6=1-b6;D.clearDepth(b6)}},reset:function(){s=!1,G6=null,W6=null,f6=null,R6=!1}}}function N(){let s=!1,R6=null,G6=null,W6=null,f6=null,b6=null,u6=null,n6=null,s6=null;return{setTest:function(M7){if(!s)if(M7)M6(D.STENCIL_TEST);else q6(D.STENCIL_TEST)},setMask:function(M7){if(R6!==M7&&!s)D.stencilMask(M7),R6=M7},setFunc:function(M7,U7,a){if(G6!==M7||W6!==U7||f6!==a)D.stencilFunc(M7,U7,a),G6=M7,W6=U7,f6=a},setOp:function(M7,U7,a){if(b6!==M7||u6!==U7||n6!==a)D.stencilOp(M7,U7,a),b6=M7,u6=U7,n6=a},setLocked:function(M7){s=M7},setClear:function(M7){if(s6!==M7)D.clearStencil(M7),s6=M7},reset:function(){s=!1,R6=null,G6=null,W6=null,f6=null,b6=null,u6=null,n6=null,s6=null}}}let K=new Y,M=new X,J=new N,L={},Q=new WeakMap,B={},Z={},W={},O=new WeakMap,C=[],R=null,G=!1,E=null,q=null,F=null,U=null,A=null,P=null,H=null,_=new O7(0,0,0),k=0,j=!1,I=null,w=null,V=null,z=null,f=null,T=D.getParameter(D.MAX_COMBINED_TEXTURE_IMAGE_UNITS),y=!1,o=0,v=D.getParameter(D.VERSION);if(v.indexOf("WebGL")!==-1)o=parseFloat(/^WebGL (\d)/.exec(v)[1]),y=o>=1;else if(v.indexOf("OpenGL ES")!==-1)o=parseFloat(/^OpenGL ES (\d)/.exec(v)[1]),y=o>=2;let p=null,l={},x=D.getParameter(D.SCISSOR_BOX),b=D.getParameter(D.VIEWPORT),d=new X3().fromArray(x),h=new X3().fromArray(b);function N6(s,R6,G6,W6){let f6=new Uint8Array(4),b6=D.createTexture();D.bindTexture(s,b6),D.texParameteri(s,D.TEXTURE_MIN_FILTER,D.NEAREST),D.texParameteri(s,D.TEXTURE_MAG_FILTER,D.NEAREST);for(let u6=0;u6<G6;u6++)if(s===D.TEXTURE_3D||s===D.TEXTURE_2D_ARRAY)D.texImage3D(R6,0,D.RGBA,1,1,W6,0,D.RGBA,D.UNSIGNED_BYTE,f6);else D.texImage2D(R6+u6,0,D.RGBA,1,1,0,D.RGBA,D.UNSIGNED_BYTE,f6);return b6}let U6={};U6[D.TEXTURE_2D]=N6(D.TEXTURE_2D,D.TEXTURE_2D,1),U6[D.TEXTURE_CUBE_MAP]=N6(D.TEXTURE_CUBE_MAP,D.TEXTURE_CUBE_MAP_POSITIVE_X,6),U6[D.TEXTURE_2D_ARRAY]=N6(D.TEXTURE_2D_ARRAY,D.TEXTURE_2D_ARRAY,1,1),U6[D.TEXTURE_3D]=N6(D.TEXTURE_3D,D.TEXTURE_3D,1,1),K.setClear(0,0,0,1),M.setClear(1),J.setClear(0),M6(D.DEPTH_TEST),M.setFunc(V$),L6(!1),e(q$),M6(D.CULL_FACE),c(R5);function M6(s){if(B[s]!==!0)D.enable(s),B[s]=!0}function q6(s){if(B[s]!==!1)D.disable(s),B[s]=!1}function E6(s,R6){if(W[s]!==R6){if(D.bindFramebuffer(s,R6),W[s]=R6,s===D.DRAW_FRAMEBUFFER)W[D.FRAMEBUFFER]=R6;if(s===D.FRAMEBUFFER)W[D.DRAW_FRAMEBUFFER]=R6;return!0}return!1}function g6(s,R6){let G6=C,W6=!1;if(s){if(G6=O.get(R6),G6===void 0)G6=[],O.set(R6,G6);let f6=s.textures;if(G6.length!==f6.length||G6[0]!==D.COLOR_ATTACHMENT0){for(let b6=0,u6=f6.length;b6<u6;b6++)G6[b6]=D.COLOR_ATTACHMENT0+b6;G6.length=f6.length,W6=!0}}else if(G6[0]!==D.BACK)G6[0]=D.BACK,W6=!0;if(W6)D.drawBuffers(G6)}function S6(s){if(R!==s)return D.useProgram(s),R=s,!0;return!1}let y6={[K2]:D.FUNC_ADD,[HN]:D.FUNC_SUBTRACT,[UN]:D.FUNC_REVERSE_SUBTRACT};y6[BN]=D.MIN,y6[CN]=D.MAX;let h6={[FN]:D.ZERO,[Q5]:D.ONE,[ON]:D.SRC_COLOR,[qN]:D.SRC_ALPHA,[IN]:D.SRC_ALPHA_SATURATE,[AN]:D.DST_COLOR,[_N]:D.DST_ALPHA,[RN]:D.ONE_MINUS_SRC_COLOR,[m5]:D.ONE_MINUS_SRC_ALPHA,[VN]:D.ONE_MINUS_DST_COLOR,[PN]:D.ONE_MINUS_DST_ALPHA,[kN]:D.CONSTANT_COLOR,[TN]:D.ONE_MINUS_CONSTANT_COLOR,[zN]:D.CONSTANT_ALPHA,[SN]:D.ONE_MINUS_CONSTANT_ALPHA};function c(s,R6,G6,W6,f6,b6,u6,n6,s6,M7){if(s===R5){if(G===!0)q6(D.BLEND),G=!1;return}if(G===!1)M6(D.BLEND),G=!0;if(s!==u5){if(s!==E||M7!==j){if(q!==K2||A!==K2)D.blendEquation(D.FUNC_ADD),q=K2,A=K2;if(M7)switch(s){case d0:D.blendFuncSeparate(D.ONE,D.ONE_MINUS_SRC_ALPHA,D.ONE,D.ONE_MINUS_SRC_ALPHA);break;case _$:D.blendFunc(D.ONE,D.ONE);break;case P$:D.blendFuncSeparate(D.ZERO,D.ONE_MINUS_SRC_COLOR,D.ZERO,D.ONE);break;case A$:D.blendFuncSeparate(D.DST_COLOR,D.ONE_MINUS_SRC_ALPHA,D.ZERO,D.ONE);break;default:T7("WebGLState: Invalid blending: ",s);break}else switch(s){case d0:D.blendFuncSeparate(D.SRC_ALPHA,D.ONE_MINUS_SRC_ALPHA,D.ONE,D.ONE_MINUS_SRC_ALPHA);break;case _$:D.blendFuncSeparate(D.SRC_ALPHA,D.ONE,D.ONE,D.ONE);break;case P$:T7("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case A$:T7("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:T7("WebGLState: Invalid blending: ",s);break}F=null,U=null,P=null,H=null,_.set(0,0,0),k=0,E=s,j=M7}return}if(f6=f6||R6,b6=b6||G6,u6=u6||W6,R6!==q||f6!==A)D.blendEquationSeparate(y6[R6],y6[f6]),q=R6,A=f6;if(G6!==F||W6!==U||b6!==P||u6!==H)D.blendFuncSeparate(h6[G6],h6[W6],h6[b6],h6[u6]),F=G6,U=W6,P=b6,H=u6;if(n6.equals(_)===!1||s6!==k)D.blendColor(n6.r,n6.g,n6.b,s6),_.copy(n6),k=s6;E=s,j=!1}function $6(s,R6){s.side===P3?q6(D.CULL_FACE):M6(D.CULL_FACE);let G6=s.side===d3;if(R6)G6=!G6;L6(G6),s.blending===d0&&s.transparent===!1?c(R5):c(s.blending,s.blendEquation,s.blendSrc,s.blendDst,s.blendEquationAlpha,s.blendSrcAlpha,s.blendDstAlpha,s.blendColor,s.blendAlpha,s.premultipliedAlpha),M.setFunc(s.depthFunc),M.setTest(s.depthTest),M.setMask(s.depthWrite),K.setMask(s.colorWrite);let W6=s.stencilWrite;if(J.setTest(W6),W6)J.setMask(s.stencilWriteMask),J.setFunc(s.stencilFunc,s.stencilRef,s.stencilFuncMask),J.setOp(s.stencilFail,s.stencilZFail,s.stencilZPass);F6(s.polygonOffset,s.polygonOffsetFactor,s.polygonOffsetUnits),s.alphaToCoverage===!0?M6(D.SAMPLE_ALPHA_TO_COVERAGE):q6(D.SAMPLE_ALPHA_TO_COVERAGE)}function L6(s){if(I!==s){if(s)D.frontFace(D.CW);else D.frontFace(D.CCW);I=s}}function e(s){if(s!==ZN){if(M6(D.CULL_FACE),s!==w)if(s===q$)D.cullFace(D.BACK);else if(s===GN)D.cullFace(D.FRONT);else D.cullFace(D.FRONT_AND_BACK)}else q6(D.CULL_FACE);w=s}function _6(s){if(s!==V){if(y)D.lineWidth(s);V=s}}function F6(s,R6,G6){if(s){if(M6(D.POLYGON_OFFSET_FILL),z!==R6||f!==G6){if(z=R6,f=G6,M.getReversed())R6=-R6,G6=-G6;D.polygonOffset(R6,G6)}}else q6(D.POLYGON_OFFSET_FILL)}function n(s){if(s)M6(D.SCISSOR_TEST);else q6(D.SCISSOR_TEST)}function K6(s){if(s===void 0)s=D.TEXTURE0+T-1;if(p!==s)D.activeTexture(s),p=s}function m(s,R6,G6){if(G6===void 0)if(p===null)G6=D.TEXTURE0+T-1;else G6=p;let W6=l[G6];if(W6===void 0)W6={type:void 0,texture:void 0},l[G6]=W6;if(W6.type!==s||W6.texture!==R6){if(p!==G6)D.activeTexture(G6),p=G6;D.bindTexture(s,R6||U6[s]),W6.type=s,W6.texture=R6}}function H6(){let s=l[p];if(s!==void 0&&s.type!==void 0)D.bindTexture(s.type,null),s.type=void 0,s.texture=void 0}function A6(){try{D.compressedTexImage2D(...arguments)}catch(s){T7("WebGLState:",s)}}function v6(){try{D.compressedTexImage3D(...arguments)}catch(s){T7("WebGLState:",s)}}function D6(){try{D.texSubImage2D(...arguments)}catch(s){T7("WebGLState:",s)}}function P6(){try{D.texSubImage3D(...arguments)}catch(s){T7("WebGLState:",s)}}function Z6(){try{D.compressedTexSubImage2D(...arguments)}catch(s){T7("WebGLState:",s)}}function l6(){try{D.compressedTexSubImage3D(...arguments)}catch(s){T7("WebGLState:",s)}}function $7(){try{D.texStorage2D(...arguments)}catch(s){T7("WebGLState:",s)}}function g(){try{D.texStorage3D(...arguments)}catch(s){T7("WebGLState:",s)}}function S(){try{D.texImage2D(...arguments)}catch(s){T7("WebGLState:",s)}}function r(){try{D.texImage3D(...arguments)}catch(s){T7("WebGLState:",s)}}function B6(s){if(Z[s]!==void 0)return Z[s];else return D.getParameter(s)}function J6(s,R6){if(Z[s]!==R6)D.pixelStorei(s,R6),Z[s]=R6}function T6(s){if(d.equals(s)===!1)D.scissor(s.x,s.y,s.z,s.w),d.copy(s)}function z6(s){if(h.equals(s)===!1)D.viewport(s.x,s.y,s.z,s.w),h.copy(s)}function Q6(s,R6){let G6=Q.get(R6);if(G6===void 0)G6=new WeakMap,Q.set(R6,G6);let W6=G6.get(s);if(W6===void 0)W6=D.getUniformBlockIndex(R6,s.name),D.uniformBlockBinding(R6,W6,W6),G6.set(s,W6)}function Y6(s,R6,G6){let f6=Q.get(R6).get(s);if(L[f6]!==G6)D.bindBufferBase(D.UNIFORM_BUFFER,f6,G6),L[f6]=G6}function w6(){D.disable(D.BLEND),D.disable(D.CULL_FACE),D.disable(D.DEPTH_TEST),D.disable(D.POLYGON_OFFSET_FILL),D.disable(D.SCISSOR_TEST),D.disable(D.STENCIL_TEST),D.disable(D.SAMPLE_ALPHA_TO_COVERAGE),D.blendEquation(D.FUNC_ADD),D.blendFunc(D.ONE,D.ZERO),D.blendFuncSeparate(D.ONE,D.ZERO,D.ONE,D.ZERO),D.blendColor(0,0,0,0),D.colorMask(!0,!0,!0,!0),D.clearColor(0,0,0,0),D.depthMask(!0),D.depthFunc(D.LESS),M.setReversed(!1),D.clearDepth(1),D.stencilMask(4294967295),D.stencilFunc(D.ALWAYS,0,4294967295),D.stencilOp(D.KEEP,D.KEEP,D.KEEP),D.clearStencil(0),D.cullFace(D.BACK),D.frontFace(D.CCW),D.polygonOffset(0,0),D.activeTexture(D.TEXTURE0),D.bindFramebuffer(D.FRAMEBUFFER,null),D.bindFramebuffer(D.DRAW_FRAMEBUFFER,null),D.bindFramebuffer(D.READ_FRAMEBUFFER,null),D.useProgram(null),D.lineWidth(1),D.scissor(0,0,D.canvas.width,D.canvas.height),D.viewport(0,0,D.canvas.width,D.canvas.height),D.pixelStorei(D.PACK_ALIGNMENT,4),D.pixelStorei(D.UNPACK_ALIGNMENT,4),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,!1),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),D.pixelStorei(D.UNPACK_COLORSPACE_CONVERSION_WEBGL,D.BROWSER_DEFAULT_WEBGL),D.pixelStorei(D.PACK_ROW_LENGTH,0),D.pixelStorei(D.PACK_SKIP_PIXELS,0),D.pixelStorei(D.PACK_SKIP_ROWS,0),D.pixelStorei(D.UNPACK_ROW_LENGTH,0),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,0),D.pixelStorei(D.UNPACK_SKIP_PIXELS,0),D.pixelStorei(D.UNPACK_SKIP_ROWS,0),D.pixelStorei(D.UNPACK_SKIP_IMAGES,0),B={},Z={},p=null,l={},W={},L={},O=new WeakMap,C=[],R=null,G=!1,E=null,q=null,F=null,U=null,A=null,P=null,H=null,_=new O7(0,0,0),k=0,j=!1,I=null,w=null,V=null,z=null,f=null,d.set(0,0,D.canvas.width,D.canvas.height),h.set(0,0,D.canvas.width,D.canvas.height),K.reset(),M.reset(),J.reset()}return{buffers:{color:K,depth:M,stencil:J},enable:M6,disable:q6,bindFramebuffer:E6,drawBuffers:g6,useProgram:S6,setBlending:c,setMaterial:$6,setFlipSided:L6,setCullFace:e,setLineWidth:_6,setPolygonOffset:F6,setScissorTest:n,activeTexture:K6,bindTexture:m,unbindTexture:H6,compressedTexImage2D:A6,compressedTexImage3D:v6,texImage2D:S,texImage3D:r,pixelStorei:J6,getParameter:B6,updateUBOMapping:Q6,uniformBlockBinding:Y6,texStorage2D:$7,texStorage3D:g,texSubImage2D:D6,texSubImage3D:P6,compressedTexSubImage2D:Z6,compressedTexSubImage3D:l6,scissor:T6,viewport:z6,reset:w6}}function NW(D,$,Y,X,N,K,M){let J=$.has("WEBGL_multisampled_render_to_texture")?$.get("WEBGL_multisampled_render_to_texture"):null,L=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),Q=new v7,B=new WeakMap,Z=new Set,W,O=new WeakMap,C=new Set,R=new FinalizationRegistry((g)=>C.delete(g)),G=!1;try{G=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(g){}function E(g,S){return G?new OffscreenCanvas(g,S):p0("canvas")}function q(g,S,r){let B6=1,J6=$7(g);if(J6.width>r||J6.height>r)B6=r/Math.max(J6.width,J6.height);if(B6<1)if(typeof HTMLImageElement<"u"&&g instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&g instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&g instanceof ImageBitmap||typeof VideoFrame<"u"&&g instanceof VideoFrame){let T6=Math.floor(B6*J6.width),z6=Math.floor(B6*J6.height);if(W===void 0)W=E(T6,z6);let Q6=S?E(T6,z6):W;return Q6.width=T6,Q6.height=z6,Q6.getContext("2d").drawImage(g,0,0,T6,z6),P7("WebGLRenderer: Texture has been resized from ("+J6.width+"x"+J6.height+") to ("+T6+"x"+z6+")."),Q6}else{if("data"in g)P7("WebGLRenderer: Image in DataTexture is too big ("+J6.width+"x"+J6.height+").");return g}return g}function F(g){return g.generateMipmaps}function U(g){D.generateMipmap(g)}function A(g){if(g.isWebGLCubeRenderTarget)return D.TEXTURE_CUBE_MAP;if(g.isWebGL3DRenderTarget)return D.TEXTURE_3D;if(g.isWebGLArrayRenderTarget||g.isCompressedArrayTexture)return D.TEXTURE_2D_ARRAY;return D.TEXTURE_2D}function P(g,S,r,B6,J6,T6=!1){if(g!==null){if(D[g]!==void 0)return D[g];P7("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+g+"'")}let z6;if(B6){if(z6=$.get("EXT_texture_norm16"),!z6)P7("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Q6=S;if(S===D.RED){if(r===D.FLOAT)Q6=D.R32F;if(r===D.HALF_FLOAT)Q6=D.R16F;if(r===D.UNSIGNED_BYTE)Q6=D.R8;if(r===D.UNSIGNED_SHORT&&z6)Q6=z6.R16_EXT;if(r===D.SHORT&&z6)Q6=z6.R16_SNORM_EXT}if(S===D.RED_INTEGER){if(r===D.UNSIGNED_BYTE)Q6=D.R8UI;if(r===D.UNSIGNED_SHORT)Q6=D.R16UI;if(r===D.UNSIGNED_INT)Q6=D.R32UI;if(r===D.BYTE)Q6=D.R8I;if(r===D.SHORT)Q6=D.R16I;if(r===D.INT)Q6=D.R32I}if(S===D.RG){if(r===D.FLOAT)Q6=D.RG32F;if(r===D.HALF_FLOAT)Q6=D.RG16F;if(r===D.UNSIGNED_BYTE)Q6=D.RG8;if(r===D.UNSIGNED_SHORT&&z6)Q6=z6.RG16_EXT;if(r===D.SHORT&&z6)Q6=z6.RG16_SNORM_EXT}if(S===D.RG_INTEGER){if(r===D.UNSIGNED_BYTE)Q6=D.RG8UI;if(r===D.UNSIGNED_SHORT)Q6=D.RG16UI;if(r===D.UNSIGNED_INT)Q6=D.RG32UI;if(r===D.BYTE)Q6=D.RG8I;if(r===D.SHORT)Q6=D.RG16I;if(r===D.INT)Q6=D.RG32I}if(S===D.RGB_INTEGER){if(r===D.UNSIGNED_BYTE)Q6=D.RGB8UI;if(r===D.UNSIGNED_SHORT)Q6=D.RGB16UI;if(r===D.UNSIGNED_INT)Q6=D.RGB32UI;if(r===D.BYTE)Q6=D.RGB8I;if(r===D.SHORT)Q6=D.RGB16I;if(r===D.INT)Q6=D.RGB32I}if(S===D.RGBA_INTEGER){if(r===D.UNSIGNED_BYTE)Q6=D.RGBA8UI;if(r===D.UNSIGNED_SHORT)Q6=D.RGBA16UI;if(r===D.UNSIGNED_INT)Q6=D.RGBA32UI;if(r===D.BYTE)Q6=D.RGBA8I;if(r===D.SHORT)Q6=D.RGBA16I;if(r===D.INT)Q6=D.RGBA32I}if(S===D.RGB){if(r===D.UNSIGNED_SHORT&&z6)Q6=z6.RGB16_EXT;if(r===D.SHORT&&z6)Q6=z6.RGB16_SNORM_EXT;if(r===D.UNSIGNED_INT_5_9_9_9_REV)Q6=D.RGB9_E5;if(r===D.UNSIGNED_INT_10F_11F_11F_REV)Q6=D.R11F_G11F_B10F}if(S===D.RGBA){let Y6=T6?UY:c7.getTransfer(J6);if(r===D.FLOAT)Q6=D.RGBA32F;if(r===D.HALF_FLOAT)Q6=D.RGBA16F;if(r===D.UNSIGNED_BYTE)Q6=Y6===M3?D.SRGB8_ALPHA8:D.RGBA8;if(r===D.UNSIGNED_SHORT&&z6)Q6=z6.RGBA16_EXT;if(r===D.SHORT&&z6)Q6=z6.RGBA16_SNORM_EXT;if(r===D.UNSIGNED_SHORT_4_4_4_4)Q6=D.RGBA4;if(r===D.UNSIGNED_SHORT_5_5_5_1)Q6=D.RGB5_A1}if(Q6===D.R16F||Q6===D.R32F||Q6===D.RG16F||Q6===D.RG32F||Q6===D.RGBA16F||Q6===D.RGBA32F)$.get("EXT_color_buffer_float");return Q6}function H(g,S){let r;if(g){if(S===null||S===J2||S===k2)r=D.DEPTH24_STENCIL8;else if(S===_5)r=D.DEPTH32F_STENCIL8;else if(S===s0)r=D.DEPTH24_STENCIL8,P7("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(S===null||S===J2||S===k2)r=D.DEPTH_COMPONENT24;else if(S===_5)r=D.DEPTH_COMPONENT32F;else if(S===s0)r=D.DEPTH_COMPONENT16;return r}function _(g,S){if(F(g)===!0||g.isFramebufferTexture&&g.minFilter!==q5&&g.minFilter!==L3)return Math.log2(Math.max(S.width,S.height))+1;else if(g.mipmaps.length>0)return g.mipmaps.length;else if(g.isCompressedTexture&&Array.isArray(g.image))return S.mipmaps.length;else return 1}function k(g){let S=new WeakRef(g);X.get(g).__ref=S,C.add(S),R.register(g,S,S)}function j(g){let S=X.get(g).__ref;if(S===void 0)return;C.delete(S),R.unregister(S)}function I(g){V(g.target)}function w(g){z(g.target)}function V(g){if(g.removeEventListener("dispose",I),j(g),T(g),g.isVideoTexture)B.delete(g);if(g.isHTMLTexture)Z.delete(g)}function z(g){g.removeEventListener("dispose",w),j(g),o(g)}function f(){for(let g of C){let S=g.deref();if(S===void 0)continue;if(S.isRenderTarget===!0)z(S);else V(S)}C.clear(),Z.clear()}function T(g){let S=X.get(g);if(S.__webglInit===void 0)return;let r=g.source,B6=O.get(r);if(B6){let J6=B6[S.__cacheKey];if(J6.usedTimes--,J6.usedTimes===0)y(g);if(Object.keys(B6).length===0)O.delete(r)}X.remove(g)}function y(g){let S=X.get(g);D.deleteTexture(S.__webglTexture);let r=g.source,B6=O.get(r);delete B6[S.__cacheKey],M.memory.textures--}function o(g){let S=X.get(g);if(S.__depthDisposeCallback)S.__depthDisposeCallback();let r=g.depthTexture;if(r&&r.renderTarget===g)V(r);if(g.isWebGLCubeRenderTarget)for(let J6=0;J6<6;J6++){if(Array.isArray(S.__webglFramebuffer[J6]))for(let T6=0;T6<S.__webglFramebuffer[J6].length;T6++)D.deleteFramebuffer(S.__webglFramebuffer[J6][T6]);else D.deleteFramebuffer(S.__webglFramebuffer[J6]);if(S.__webglDepthbuffer)D.deleteRenderbuffer(S.__webglDepthbuffer[J6])}else{if(Array.isArray(S.__webglFramebuffer))for(let J6=0;J6<S.__webglFramebuffer.length;J6++)D.deleteFramebuffer(S.__webglFramebuffer[J6]);else D.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer)D.deleteRenderbuffer(S.__webglDepthbuffer);if(S.__webglMultisampledFramebuffer)D.deleteFramebuffer(S.__webglMultisampledFramebuffer);if(S.__webglColorRenderbuffer){for(let J6=0;J6<S.__webglColorRenderbuffer.length;J6++)if(S.__webglColorRenderbuffer[J6])D.deleteRenderbuffer(S.__webglColorRenderbuffer[J6])}if(S.__webglDepthRenderbuffer)D.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let B6=g.textures;for(let J6=0,T6=B6.length;J6<T6;J6++){let z6=X.get(B6[J6]);if(z6.__webglTexture)D.deleteTexture(z6.__webglTexture),M.memory.textures--;X.remove(B6[J6])}X.remove(g)}let v=0;function p(){v=0}function l(){return v}function x(g){v=g}function b(){let g=v;if(g>=N.maxTextures)P7("WebGLTextures: Trying to use "+(g+1)+" texture units while this GPU supports only "+N.maxTextures);return v+=1,g}function d(g){let S=[];return S.push(g.wrapS),S.push(g.wrapT),S.push(g.wrapR||0),S.push(g.magFilter),S.push(g.minFilter),S.push(g.anisotropy),S.push(g.internalFormat),S.push(g.format),S.push(g.type),S.push(g.generateMipmaps),S.push(g.mipmapsAutoUpdate),S.push(g.premultiplyAlpha),S.push(g.flipY),S.push(g.unpackAlignment),S.push(g.colorSpace),S.join()}function h(g,S){let r=X.get(g);if(g.isVideoTexture)Z6(g);if(g.isRenderTargetTexture===!1&&g.isExternalTexture!==!0&&g.version>0&&r.__version!==g.version){let B6=g.image;if(B6===null)P7("WebGLRenderer: Texture marked for update but no image data found.");else if(B6.complete===!1)P7("WebGLRenderer: Texture marked for update but image is incomplete");else{$6(r,g,S);return}}else if(g.isExternalTexture)r.__webglTexture=g.sourceTexture?g.sourceTexture:null;Y.bindTexture(D.TEXTURE_2D,r.__webglTexture,D.TEXTURE0+S)}function N6(g,S){let r=X.get(g);if(g.isRenderTargetTexture===!1&&g.version>0&&r.__version!==g.version){$6(r,g,S);return}else if(g.isExternalTexture)r.__webglTexture=g.sourceTexture?g.sourceTexture:null;Y.bindTexture(D.TEXTURE_2D_ARRAY,r.__webglTexture,D.TEXTURE0+S)}function U6(g,S){let r=X.get(g);if(g.isRenderTargetTexture===!1&&g.version>0&&r.__version!==g.version){$6(r,g,S);return}Y.bindTexture(D.TEXTURE_3D,r.__webglTexture,D.TEXTURE0+S)}function M6(g,S){let r=X.get(g);if(g.version>0&&r.__version!==g.version){L6(r,g,S);return}Y.bindTexture(D.TEXTURE_CUBE_MAP,r.__webglTexture,D.TEXTURE0+S)}let q6={[M2]:D.REPEAT,[p5]:D.CLAMP_TO_EDGE,[mN]:D.MIRRORED_REPEAT},E6={[q5]:D.NEAREST,[pN]:D.NEAREST_MIPMAP_NEAREST,[o0]:D.NEAREST_MIPMAP_LINEAR,[L3]:D.LINEAR,[iD]:D.LINEAR_MIPMAP_NEAREST,[c3]:D.LINEAR_MIPMAP_LINEAR},g6={[rN]:D.NEVER,[FY]:D.ALWAYS,[tN]:D.LESS,[BY]:D.LEQUAL,[eN]:D.EQUAL,[CY]:D.GEQUAL,[D8]:D.GREATER,[$8]:D.NOTEQUAL};function S6(g,S){if(S.type===_5&&$.has("OES_texture_float_linear")===!1&&(S.magFilter===L3||S.magFilter===iD||S.magFilter===o0||S.magFilter===c3||S.minFilter===L3||S.minFilter===iD||S.minFilter===o0||S.minFilter===c3))P7("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(D.texParameteri(g,D.TEXTURE_WRAP_S,q6[S.wrapS]),D.texParameteri(g,D.TEXTURE_WRAP_T,q6[S.wrapT]),g===D.TEXTURE_3D||g===D.TEXTURE_2D_ARRAY)D.texParameteri(g,D.TEXTURE_WRAP_R,q6[S.wrapR]);if(D.texParameteri(g,D.TEXTURE_MAG_FILTER,E6[S.magFilter]),D.texParameteri(g,D.TEXTURE_MIN_FILTER,E6[S.minFilter]),S.compareFunction)D.texParameteri(g,D.TEXTURE_COMPARE_MODE,D.COMPARE_REF_TO_TEXTURE),D.texParameteri(g,D.TEXTURE_COMPARE_FUNC,g6[S.compareFunction]);if($.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===q5)return;if(S.minFilter!==o0&&S.minFilter!==c3)return;if(S.type===_5&&$.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||X.get(S).__currentAnisotropy){let r=$.get("EXT_texture_filter_anisotropic");D.texParameterf(g,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,N.getMaxAnisotropy())),X.get(S).__currentAnisotropy=S.anisotropy}}}function y6(g,S){let r=!1;if(g.__webglInit===void 0)g.__webglInit=!0,S.addEventListener("dispose",I),k(S);let B6=S.source,J6=O.get(B6);if(J6===void 0)J6={},O.set(B6,J6);let T6=d(S);if(T6!==g.__cacheKey){if(J6[T6]===void 0)J6[T6]={texture:D.createTexture(),usedTimes:0},M.memory.textures++,r=!0;J6[T6].usedTimes++;let z6=J6[g.__cacheKey];if(z6!==void 0){if(J6[g.__cacheKey].usedTimes--,z6.usedTimes===0)y(S)}g.__cacheKey=T6,g.__webglTexture=J6[T6].texture}return r}function h6(g,S,r){return Math.floor(Math.floor(g/r)/S)}function c(g,S,r,B6){let T6=g.updateRanges;if(T6.length===0)Y.texSubImage2D(D.TEXTURE_2D,0,0,0,S.width,S.height,r,B6,S.data);else{T6.sort((s,R6)=>s.start-R6.start);let z6=0;for(let s=1;s<T6.length;s++){let R6=T6[z6],G6=T6[s],W6=R6.start+R6.count,f6=h6(G6.start,S.width,4),b6=h6(R6.start,S.width,4);if(G6.start<=W6+1&&f6===b6&&h6(G6.start+G6.count-1,S.width,4)===f6)R6.count=Math.max(R6.count,G6.start+G6.count-R6.start);else++z6,T6[z6]=G6}T6.length=z6+1;let Q6=Y.getParameter(D.UNPACK_ROW_LENGTH),Y6=Y.getParameter(D.UNPACK_SKIP_PIXELS),w6=Y.getParameter(D.UNPACK_SKIP_ROWS);Y.pixelStorei(D.UNPACK_ROW_LENGTH,S.width);for(let s=0,R6=T6.length;s<R6;s++){let G6=T6[s],W6=Math.floor(G6.start/4),f6=Math.ceil(G6.count/4),b6=W6%S.width,u6=Math.floor(W6/S.width),n6=f6,s6=1;Y.pixelStorei(D.UNPACK_SKIP_PIXELS,b6),Y.pixelStorei(D.UNPACK_SKIP_ROWS,u6),Y.texSubImage2D(D.TEXTURE_2D,0,b6,u6,n6,1,r,B6,S.data)}g.clearUpdateRanges(),Y.pixelStorei(D.UNPACK_ROW_LENGTH,Q6),Y.pixelStorei(D.UNPACK_SKIP_PIXELS,Y6),Y.pixelStorei(D.UNPACK_SKIP_ROWS,w6)}}function $6(g,S,r){let B6=D.TEXTURE_2D;if(S.isDataArrayTexture||S.isCompressedArrayTexture)B6=D.TEXTURE_2D_ARRAY;if(S.isData3DTexture)B6=D.TEXTURE_3D;let J6=y6(g,S),T6=S.source;Y.bindTexture(B6,g.__webglTexture,D.TEXTURE0+r);let z6=X.get(T6);if(T6.version!==z6.__version||J6===!0){if(Y.activeTexture(D.TEXTURE0+r),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let s6=c7.getPrimaries(c7.workingColorSpace),M7=S.colorSpace===z2?null:c7.getPrimaries(S.colorSpace),U7=S.colorSpace===z2||s6===M7?D.NONE:D.BROWSER_DEFAULT_WEBGL;Y.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,S.flipY),Y.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),Y.pixelStorei(D.UNPACK_COLORSPACE_CONVERSION_WEBGL,U7)}Y.pixelStorei(D.UNPACK_ALIGNMENT,S.unpackAlignment);let Y6=q(S.image,!1,N.maxTextureSize);Y6=l6(S,Y6);let w6=K.convert(S.format,S.colorSpace),s=K.convert(S.type),R6=P(S.internalFormat,w6,s,S.normalized,S.colorSpace,S.isVideoTexture);S6(B6,S);let G6,W6=S.mipmaps,f6=S.isVideoTexture!==!0,b6=z6.__version===void 0||J6===!0,u6=T6.dataReady,n6=_(S,Y6);if(S.isDepthTexture){if(R6=H(S.format===L2,S.type),b6)if(f6)Y.texStorage2D(D.TEXTURE_2D,1,R6,Y6.width,Y6.height);else Y.texImage2D(D.TEXTURE_2D,0,R6,Y6.width,Y6.height,0,w6,s,null)}else if(S.isDataTexture)if(W6.length>0){if(f6&&b6)Y.texStorage2D(D.TEXTURE_2D,n6,R6,W6[0].width,W6[0].height);for(let s6=0,M7=W6.length;s6<M7;s6++)if(G6=W6[s6],f6){if(u6)Y.texSubImage2D(D.TEXTURE_2D,s6,0,0,G6.width,G6.height,w6,s,G6.data)}else Y.texImage2D(D.TEXTURE_2D,s6,R6,G6.width,G6.height,0,w6,s,G6.data);S.generateMipmaps=!1}else if(f6){if(b6)Y.texStorage2D(D.TEXTURE_2D,n6,R6,Y6.width,Y6.height);if(u6)c(S,Y6,w6,s)}else Y.texImage2D(D.TEXTURE_2D,0,R6,Y6.width,Y6.height,0,w6,s,Y6.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){if(f6&&b6)Y.texStorage3D(D.TEXTURE_2D_ARRAY,n6,R6,W6[0].width,W6[0].height,Y6.depth);for(let s6=0,M7=W6.length;s6<M7;s6++)if(G6=W6[s6],S.format!==O3)if(w6!==null)if(f6){if(u6)if(S.layerUpdates.size>0){let U7=lY(G6.width,G6.height,S.format,S.type);for(let a of S.layerUpdates){let i6=G6.data.subarray(a*U7/G6.data.BYTES_PER_ELEMENT,(a+1)*U7/G6.data.BYTES_PER_ELEMENT);Y.compressedTexSubImage3D(D.TEXTURE_2D_ARRAY,s6,0,0,a,G6.width,G6.height,1,w6,i6)}}else Y.compressedTexSubImage3D(D.TEXTURE_2D_ARRAY,s6,0,0,0,G6.width,G6.height,Y6.depth,w6,G6.data)}else Y.compressedTexImage3D(D.TEXTURE_2D_ARRAY,s6,R6,G6.width,G6.height,Y6.depth,0,G6.data,0,0);else P7("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(f6){if(u6)Y.texSubImage3D(D.TEXTURE_2D_ARRAY,s6,0,0,0,G6.width,G6.height,Y6.depth,w6,s,G6.data)}else Y.texImage3D(D.TEXTURE_2D_ARRAY,s6,R6,G6.width,G6.height,Y6.depth,0,w6,s,G6.data);if(S.layerUpdates.size>0)S.clearLayerUpdates()}else{if(f6&&b6)Y.texStorage2D(D.TEXTURE_2D,n6,R6,W6[0].width,W6[0].height);for(let s6=0,M7=W6.length;s6<M7;s6++)if(G6=W6[s6],S.format!==O3)if(w6!==null)if(f6){if(u6)Y.compressedTexSubImage2D(D.TEXTURE_2D,s6,0,0,G6.width,G6.height,w6,G6.data)}else Y.compressedTexImage2D(D.TEXTURE_2D,s6,R6,G6.width,G6.height,0,G6.data);else P7("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(f6){if(u6)Y.texSubImage2D(D.TEXTURE_2D,s6,0,0,G6.width,G6.height,w6,s,G6.data)}else Y.texImage2D(D.TEXTURE_2D,s6,R6,G6.width,G6.height,0,w6,s,G6.data)}else if(S.isDataArrayTexture)if(f6){if(b6)Y.texStorage3D(D.TEXTURE_2D_ARRAY,n6,R6,Y6.width,Y6.height,Y6.depth);if(u6)if(S.layerUpdates.size>0){let s6=lY(Y6.width,Y6.height,S.format,S.type);for(let M7 of S.layerUpdates){let U7=Y6.data.subarray(M7*s6/Y6.data.BYTES_PER_ELEMENT,(M7+1)*s6/Y6.data.BYTES_PER_ELEMENT);Y.texSubImage3D(D.TEXTURE_2D_ARRAY,0,0,0,M7,Y6.width,Y6.height,1,w6,s,U7)}S.clearLayerUpdates()}else Y.texSubImage3D(D.TEXTURE_2D_ARRAY,0,0,0,0,Y6.width,Y6.height,Y6.depth,w6,s,Y6.data)}else Y.texImage3D(D.TEXTURE_2D_ARRAY,0,R6,Y6.width,Y6.height,Y6.depth,0,w6,s,Y6.data);else if(S.isData3DTexture)if(f6){if(b6)Y.texStorage3D(D.TEXTURE_3D,n6,R6,Y6.width,Y6.height,Y6.depth);if(u6)Y.texSubImage3D(D.TEXTURE_3D,0,0,0,0,Y6.width,Y6.height,Y6.depth,w6,s,Y6.data)}else Y.texImage3D(D.TEXTURE_3D,0,R6,Y6.width,Y6.height,Y6.depth,0,w6,s,Y6.data);else if(S.isFramebufferTexture){if(b6)if(f6)Y.texStorage2D(D.TEXTURE_2D,n6,R6,Y6.width,Y6.height);else{let{width:s6,height:M7}=Y6;for(let U7=0;U7<n6;U7++)Y.texImage2D(D.TEXTURE_2D,U7,R6,s6,M7,0,w6,s,null),s6>>=1,M7>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in D){let s6=D.canvas;if(!s6.hasAttribute("layoutsubtree"))s6.setAttribute("layoutsubtree","true");if(Y6.parentNode!==s6){s6.appendChild(Y6),Z.add(S),s6.onpaint=(M7)=>{let U7=M7.changedElements;for(let a of Z)if(U7.includes(a.image))a.needsUpdate=!0},s6.requestPaint();return}if(D.texElementImage2D.length===3)D.texElementImage2D(D.TEXTURE_2D,D.RGBA8,Y6);else{let{RGBA:U7,RGBA:a,UNSIGNED_BYTE:i6}=D;D.texElementImage2D(D.TEXTURE_2D,0,U7,a,i6,Y6)}D.texParameteri(D.TEXTURE_2D,D.TEXTURE_MIN_FILTER,D.LINEAR),D.texParameteri(D.TEXTURE_2D,D.TEXTURE_WRAP_S,D.CLAMP_TO_EDGE),D.texParameteri(D.TEXTURE_2D,D.TEXTURE_WRAP_T,D.CLAMP_TO_EDGE)}}else if(W6.length>0){if(f6&&b6){let s6=$7(W6[0]);Y.texStorage2D(D.TEXTURE_2D,n6,R6,s6.width,s6.height)}for(let s6=0,M7=W6.length;s6<M7;s6++)if(G6=W6[s6],f6){if(u6)Y.texSubImage2D(D.TEXTURE_2D,s6,0,0,w6,s,G6)}else Y.texImage2D(D.TEXTURE_2D,s6,R6,w6,s,G6);S.generateMipmaps=!1}else if(f6){if(b6){let s6=$7(Y6);Y.texStorage2D(D.TEXTURE_2D,n6,R6,s6.width,s6.height)}if(u6)Y.texSubImage2D(D.TEXTURE_2D,0,0,0,w6,s,Y6)}else Y.texImage2D(D.TEXTURE_2D,0,R6,w6,s,Y6);if(F(S)&&S.mipmapsAutoUpdate===!0)U(B6);if(z6.__version=T6.version,S.onUpdate)S.onUpdate(S)}g.__version=S.version}function L6(g,S,r){if(S.image.length!==6)return;let B6=y6(g,S),J6=S.source;Y.bindTexture(D.TEXTURE_CUBE_MAP,g.__webglTexture,D.TEXTURE0+r);let T6=X.get(J6);if(J6.version!==T6.__version||B6===!0){Y.activeTexture(D.TEXTURE0+r);let z6=c7.getPrimaries(c7.workingColorSpace),Q6=S.colorSpace===z2?null:c7.getPrimaries(S.colorSpace),Y6=S.colorSpace===z2||z6===Q6?D.NONE:D.BROWSER_DEFAULT_WEBGL;Y.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,S.flipY),Y.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),Y.pixelStorei(D.UNPACK_ALIGNMENT,S.unpackAlignment),Y.pixelStorei(D.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y6);let w6=S.isCompressedTexture||S.image[0].isCompressedTexture,s=S.image[0]&&S.image[0].isDataTexture,R6=[];for(let a=0;a<6;a++){if(!w6&&!s)R6[a]=q(S.image[a],!0,N.maxCubemapSize);else R6[a]=s?S.image[a].image:S.image[a];R6[a]=l6(S,R6[a])}let G6=R6[0],W6=K.convert(S.format,S.colorSpace),f6=K.convert(S.type),b6=P(S.internalFormat,W6,f6,S.normalized,S.colorSpace),u6=S.isVideoTexture!==!0,n6=T6.__version===void 0||B6===!0,s6=J6.dataReady,M7=_(S,G6);S6(D.TEXTURE_CUBE_MAP,S);let U7;if(S.isDepthTexture){if(b6=H(S.format===L2,S.type),n6)if(u6)Y.texStorage2D(D.TEXTURE_CUBE_MAP,1,b6,G6.width,G6.height);else for(let a=0;a<6;a++)Y.texImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,b6,G6.width,G6.height,0,W6,f6,null)}else if(w6){if(u6&&n6)Y.texStorage2D(D.TEXTURE_CUBE_MAP,M7,b6,G6.width,G6.height);for(let a=0;a<6;a++){U7=R6[a].mipmaps;for(let i6=0;i6<U7.length;i6++){let x6=U7[i6];if(S.format!==O3)if(W6!==null)if(u6){if(s6)Y.compressedTexSubImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+a,i6,0,0,x6.width,x6.height,W6,x6.data)}else Y.compressedTexImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+a,i6,b6,x6.width,x6.height,0,x6.data);else P7("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(u6){if(s6)Y.texSubImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+a,i6,0,0,x6.width,x6.height,W6,f6,x6.data)}else Y.texImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+a,i6,b6,x6.width,x6.height,0,W6,f6,x6.data)}}}else{if(U7=S.mipmaps,u6&&n6){if(U7.length>0)M7++;let a=$7(R6[0]);Y.texStorage2D(D.TEXTURE_CUBE_MAP,M7,b6,a.width,a.height)}for(let a=0;a<6;a++)if(s){if(u6){if(s6)Y.texSubImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,0,0,R6[a].width,R6[a].height,W6,f6,R6[a].data)}else Y.texImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,b6,R6[a].width,R6[a].height,0,W6,f6,R6[a].data);for(let i6=0;i6<U7.length;i6++){let j6=U7[i6].image[a].image;if(u6){if(s6)Y.texSubImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+a,i6+1,0,0,j6.width,j6.height,W6,f6,j6.data)}else Y.texImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+a,i6+1,b6,j6.width,j6.height,0,W6,f6,j6.data)}}else{if(u6){if(s6)Y.texSubImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,0,0,W6,f6,R6[a])}else Y.texImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,b6,W6,f6,R6[a]);for(let i6=0;i6<U7.length;i6++){let x6=U7[i6];if(u6){if(s6)Y.texSubImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+a,i6+1,0,0,W6,f6,x6.image[a])}else Y.texImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+a,i6+1,b6,W6,f6,x6.image[a])}}}if(F(S)&&S.mipmapsAutoUpdate===!0)U(D.TEXTURE_CUBE_MAP);if(T6.__version=J6.version,S.onUpdate)S.onUpdate(S)}g.__version=S.version}function e(g,S,r,B6,J6,T6){let z6=K.convert(r.format,r.colorSpace),Q6=K.convert(r.type),Y6=P(r.internalFormat,z6,Q6,r.normalized,r.colorSpace),w6=X.get(S),s=X.get(r);if(s.__renderTarget=S,!w6.__hasExternalTextures){let R6=Math.max(1,S.width>>T6),G6=Math.max(1,S.height>>T6);if(J6===D.TEXTURE_3D||J6===D.TEXTURE_2D_ARRAY)Y.texImage3D(J6,T6,Y6,R6,G6,S.depth,0,z6,Q6,null);else Y.texImage2D(J6,T6,Y6,R6,G6,0,z6,Q6,null)}if(Y.bindFramebuffer(D.FRAMEBUFFER,g),P6(S))J.framebufferTexture2DMultisampleEXT(D.FRAMEBUFFER,B6,J6,s.__webglTexture,0,D6(S));else if(J6===D.TEXTURE_2D||J6>=D.TEXTURE_CUBE_MAP_POSITIVE_X&&J6<=D.TEXTURE_CUBE_MAP_NEGATIVE_Z)D.framebufferTexture2D(D.FRAMEBUFFER,B6,J6,s.__webglTexture,T6);Y.bindFramebuffer(D.FRAMEBUFFER,null)}function _6(g,S,r){if(D.bindRenderbuffer(D.RENDERBUFFER,g),S.depthBuffer){let B6=S.depthTexture,J6=B6&&B6.isDepthTexture?B6.type:null,T6=H(S.stencilBuffer,J6),z6=S.stencilBuffer?D.DEPTH_STENCIL_ATTACHMENT:D.DEPTH_ATTACHMENT;if(P6(S))J.renderbufferStorageMultisampleEXT(D.RENDERBUFFER,D6(S),T6,S.width,S.height);else if(r)D.renderbufferStorageMultisample(D.RENDERBUFFER,D6(S),T6,S.width,S.height);else D.renderbufferStorage(D.RENDERBUFFER,T6,S.width,S.height);D.framebufferRenderbuffer(D.FRAMEBUFFER,z6,D.RENDERBUFFER,g)}else{let B6=S.textures;for(let J6=0;J6<B6.length;J6++){let T6=B6[J6],z6=K.convert(T6.format,T6.colorSpace),Q6=K.convert(T6.type),Y6=P(T6.internalFormat,z6,Q6,T6.normalized,T6.colorSpace);if(P6(S))J.renderbufferStorageMultisampleEXT(D.RENDERBUFFER,D6(S),Y6,S.width,S.height);else if(r)D.renderbufferStorageMultisample(D.RENDERBUFFER,D6(S),Y6,S.width,S.height);else D.renderbufferStorage(D.RENDERBUFFER,Y6,S.width,S.height)}}D.bindRenderbuffer(D.RENDERBUFFER,null)}function F6(g,S,r){let B6=S.isWebGLCubeRenderTarget===!0;if(Y.bindFramebuffer(D.FRAMEBUFFER,g),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J6=X.get(S.depthTexture);J6.__renderTarget=S;let T6=B6?S.depthTexture.image[0]:S.depthTexture.image;if(!J6.__webglTexture||T6.width!==S.width||T6.height!==S.height)T6.width=S.width,T6.height=S.height,S.depthTexture.needsUpdate=!0;if(B6)M6(S.depthTexture,0);else h(S.depthTexture,0);let z6=J6.__webglTexture,Q6=D6(S),Y6=B6?D.TEXTURE_CUBE_MAP_POSITIVE_X+r:D.TEXTURE_2D,w6=S.depthTexture.format===L2?D.DEPTH_STENCIL_ATTACHMENT:D.DEPTH_ATTACHMENT;if(S.depthTexture.format===F0)if(P6(S))J.framebufferTexture2DMultisampleEXT(D.FRAMEBUFFER,w6,Y6,z6,0,Q6);else D.framebufferTexture2D(D.FRAMEBUFFER,w6,Y6,z6,0);else if(S.depthTexture.format===L2)if(P6(S))J.framebufferTexture2DMultisampleEXT(D.FRAMEBUFFER,w6,Y6,z6,0,Q6);else D.framebufferTexture2D(D.FRAMEBUFFER,w6,Y6,z6,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function n(g){let S=X.get(g),r=g.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==g.depthTexture){let B6=g.depthTexture;if(S.__depthDisposeCallback)S.__depthDisposeCallback();if(B6){let J6=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,B6.removeEventListener("dispose",J6)};B6.addEventListener("dispose",J6),S.__depthDisposeCallback=J6}S.__boundDepthTexture=B6}if(g.depthTexture&&!S.__autoAllocateDepthBuffer)if(r)for(let B6=0;B6<6;B6++)F6(S.__webglFramebuffer[B6],g,B6);else if(g.texture.mipmaps.length>0)F6(S.__webglFramebuffer[0],g,0);else F6(S.__webglFramebuffer,g,0);else if(r){S.__webglDepthbuffer=[];for(let B6=0;B6<6;B6++)if(Y.bindFramebuffer(D.FRAMEBUFFER,S.__webglFramebuffer[B6]),S.__webglDepthbuffer[B6]===void 0)S.__webglDepthbuffer[B6]=D.createRenderbuffer(),_6(S.__webglDepthbuffer[B6],g,!1);else{let J6=g.stencilBuffer?D.DEPTH_STENCIL_ATTACHMENT:D.DEPTH_ATTACHMENT,T6=S.__webglDepthbuffer[B6];D.bindRenderbuffer(D.RENDERBUFFER,T6),D.framebufferRenderbuffer(D.FRAMEBUFFER,J6,D.RENDERBUFFER,T6)}}else{if(g.texture.mipmaps.length>0)Y.bindFramebuffer(D.FRAMEBUFFER,S.__webglFramebuffer[0]);else Y.bindFramebuffer(D.FRAMEBUFFER,S.__webglFramebuffer);if(S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=D.createRenderbuffer(),_6(S.__webglDepthbuffer,g,!1);else{let J6=g.stencilBuffer?D.DEPTH_STENCIL_ATTACHMENT:D.DEPTH_ATTACHMENT,T6=S.__webglDepthbuffer;D.bindRenderbuffer(D.RENDERBUFFER,T6),D.framebufferRenderbuffer(D.FRAMEBUFFER,J6,D.RENDERBUFFER,T6)}}Y.bindFramebuffer(D.FRAMEBUFFER,null)}function K6(g,S,r){let B6=X.get(g);if(S!==void 0)e(B6.__webglFramebuffer,g,g.texture,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,0);if(r!==void 0)n(g)}function m(g){let S=g.texture,r=X.get(g),B6=X.get(S);g.addEventListener("dispose",w),k(g);let J6=g.textures,T6=g.isWebGLCubeRenderTarget===!0,z6=J6.length>1;if(!z6){if(B6.__webglTexture===void 0)B6.__webglTexture=D.createTexture();B6.__version=S.version,M.memory.textures++}if(T6){r.__webglFramebuffer=[];for(let Q6=0;Q6<6;Q6++)if(S.mipmaps.length>0){r.__webglFramebuffer[Q6]=[];for(let Y6=0;Y6<S.mipmaps.length;Y6++)r.__webglFramebuffer[Q6][Y6]=D.createFramebuffer()}else r.__webglFramebuffer[Q6]=D.createFramebuffer()}else{if(S.mipmaps.length>0){r.__webglFramebuffer=[];for(let Q6=0;Q6<S.mipmaps.length;Q6++)r.__webglFramebuffer[Q6]=D.createFramebuffer()}else r.__webglFramebuffer=D.createFramebuffer();if(z6)for(let Q6=0,Y6=J6.length;Q6<Y6;Q6++){let w6=X.get(J6[Q6]);if(w6.__webglTexture===void 0)w6.__webglTexture=D.createTexture(),M.memory.textures++}if(g.samples>0&&P6(g)===!1){r.__webglMultisampledFramebuffer=D.createFramebuffer(),r.__webglColorRenderbuffer=[],Y.bindFramebuffer(D.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let Q6=0;Q6<J6.length;Q6++){let Y6=J6[Q6];r.__webglColorRenderbuffer[Q6]=D.createRenderbuffer(),D.bindRenderbuffer(D.RENDERBUFFER,r.__webglColorRenderbuffer[Q6]);let w6=K.convert(Y6.format,Y6.colorSpace),s=K.convert(Y6.type),R6=P(Y6.internalFormat,w6,s,Y6.normalized,Y6.colorSpace,g.isXRRenderTarget===!0),G6=D6(g);D.renderbufferStorageMultisample(D.RENDERBUFFER,G6,R6,g.width,g.height),D.framebufferRenderbuffer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Q6,D.RENDERBUFFER,r.__webglColorRenderbuffer[Q6])}if(D.bindRenderbuffer(D.RENDERBUFFER,null),g.depthBuffer)r.__webglDepthRenderbuffer=D.createRenderbuffer(),_6(r.__webglDepthRenderbuffer,g,!0);Y.bindFramebuffer(D.FRAMEBUFFER,null)}}if(T6){Y.bindTexture(D.TEXTURE_CUBE_MAP,B6.__webglTexture),S6(D.TEXTURE_CUBE_MAP,S);for(let Q6=0;Q6<6;Q6++)if(S.mipmaps.length>0)for(let Y6=0;Y6<S.mipmaps.length;Y6++)e(r.__webglFramebuffer[Q6][Y6],g,S,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+Q6,Y6);else e(r.__webglFramebuffer[Q6],g,S,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+Q6,0);if(F(S))U(D.TEXTURE_CUBE_MAP);else if(S.mipmaps.length>0)D.texParameteri(D.TEXTURE_CUBE_MAP,D.TEXTURE_MAX_LEVEL,S.mipmaps.length-1);Y.unbindTexture()}else if(z6){for(let Q6=0,Y6=J6.length;Q6<Y6;Q6++){let w6=J6[Q6],s=X.get(w6),R6=D.TEXTURE_2D;if(g.isWebGL3DRenderTarget||g.isWebGLArrayRenderTarget)R6=g.isWebGL3DRenderTarget?D.TEXTURE_3D:D.TEXTURE_2D_ARRAY;if(Y.bindTexture(R6,s.__webglTexture),S6(R6,w6),e(r.__webglFramebuffer,g,w6,D.COLOR_ATTACHMENT0+Q6,R6,0),F(w6))U(R6)}Y.unbindTexture()}else{let Q6=D.TEXTURE_2D;if(g.isWebGL3DRenderTarget||g.isWebGLArrayRenderTarget)Q6=g.isWebGL3DRenderTarget?D.TEXTURE_3D:D.TEXTURE_2D_ARRAY;if(Y.bindTexture(Q6,B6.__webglTexture),S6(Q6,S),S.mipmaps.length>0)for(let Y6=0;Y6<S.mipmaps.length;Y6++)e(r.__webglFramebuffer[Y6],g,S,D.COLOR_ATTACHMENT0,Q6,Y6);else e(r.__webglFramebuffer,g,S,D.COLOR_ATTACHMENT0,Q6,0);if(F(S))U(Q6);else if(S.mipmaps.length>0)D.texParameteri(Q6,D.TEXTURE_MAX_LEVEL,S.mipmaps.length-1);Y.unbindTexture()}if(g.depthBuffer)n(g)}function H6(g){let S=g.textures;for(let r=0,B6=S.length;r<B6;r++){let J6=S[r];if(F(J6)&&J6.mipmapsAutoUpdate===!0){let T6=A(g),z6=X.get(J6).__webglTexture;Y.bindTexture(T6,z6),U(T6),Y.unbindTexture()}}}let A6=[];function v6(g){if(g.samples>0){if(P6(g)===!1){let{textures:S,width:r,height:B6}=g,J6=D.COLOR_BUFFER_BIT,T6=g.stencilBuffer?D.DEPTH_STENCIL_ATTACHMENT:D.DEPTH_ATTACHMENT,z6=X.get(g),Q6=S.length>1;if(Q6)for(let w6=0;w6<S.length;w6++)Y.bindFramebuffer(D.FRAMEBUFFER,z6.__webglMultisampledFramebuffer),D.framebufferRenderbuffer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+w6,D.RENDERBUFFER,null),Y.bindFramebuffer(D.FRAMEBUFFER,z6.__webglFramebuffer),D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0+w6,D.TEXTURE_2D,null,0);if(Y.bindFramebuffer(D.READ_FRAMEBUFFER,z6.__webglMultisampledFramebuffer),g.texture.mipmaps.length>0)Y.bindFramebuffer(D.DRAW_FRAMEBUFFER,z6.__webglFramebuffer[0]);else Y.bindFramebuffer(D.DRAW_FRAMEBUFFER,z6.__webglFramebuffer);for(let w6=0;w6<S.length;w6++){if(g.resolveDepthBuffer){if(g.depthBuffer)J6|=D.DEPTH_BUFFER_BIT;if(g.stencilBuffer&&g.resolveStencilBuffer)J6|=D.STENCIL_BUFFER_BIT}if(Q6){D.framebufferRenderbuffer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.RENDERBUFFER,z6.__webglColorRenderbuffer[w6]);let s=X.get(S[w6]).__webglTexture;D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,s,0)}if(D.blitFramebuffer(0,0,r,B6,0,0,r,B6,J6,D.NEAREST),L===!0){if(A6.length=0,A6.push(D.COLOR_ATTACHMENT0+w6),g.depthBuffer&&g.storeMultisampledDepthBuffer===!1)A6.push(T6);D.invalidateFramebuffer(D.READ_FRAMEBUFFER,A6)}}if(Y.bindFramebuffer(D.READ_FRAMEBUFFER,null),Y.bindFramebuffer(D.DRAW_FRAMEBUFFER,null),Q6)for(let w6=0;w6<S.length;w6++){Y.bindFramebuffer(D.FRAMEBUFFER,z6.__webglMultisampledFramebuffer),D.framebufferRenderbuffer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+w6,D.RENDERBUFFER,z6.__webglColorRenderbuffer[w6]);let s=X.get(S[w6]).__webglTexture;Y.bindFramebuffer(D.FRAMEBUFFER,z6.__webglFramebuffer),D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0+w6,D.TEXTURE_2D,s,0)}Y.bindFramebuffer(D.DRAW_FRAMEBUFFER,z6.__webglMultisampledFramebuffer)}else if(g.depthBuffer&&g.storeMultisampledDepthBuffer===!1&&L){let S=g.stencilBuffer?D.DEPTH_STENCIL_ATTACHMENT:D.DEPTH_ATTACHMENT;D.invalidateFramebuffer(D.DRAW_FRAMEBUFFER,[S])}}}function D6(g){return Math.min(N.maxSamples,g.samples)}function P6(g){let S=X.get(g);return g.samples>0&&$.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Z6(g){let S=M.render.frame;if(B.get(g)!==S)B.set(g,S),g.update()}function l6(g,S){let{colorSpace:r,format:B6,type:J6}=g;if(g.isCompressedTexture===!0||g.isVideoTexture===!0)return S;if(r!==HY&&r!==z2)if(c7.getTransfer(r)===M3){if(B6!==O3||J6!==H3)P7("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else T7("WebGLTextures: Unsupported texture color space:",r);return S}function $7(g){if(typeof HTMLImageElement<"u"&&g instanceof HTMLImageElement)Q.width=g.naturalWidth||g.width,Q.height=g.naturalHeight||g.height;else if(typeof VideoFrame<"u"&&g instanceof VideoFrame)Q.width=g.displayWidth,Q.height=g.displayHeight;else Q.width=g.width,Q.height=g.height;return Q}this.allocateTextureUnit=b,this.resetTextureUnits=p,this.getTextureUnits=l,this.setTextureUnits=x,this.setTexture2D=h,this.setTexture2DArray=N6,this.setTexture3D=U6,this.setTextureCube=M6,this.rebindTextures=K6,this.setupRenderTarget=m,this.updateRenderTargetMipmap=H6,this.updateMultisampleRenderTarget=v6,this.setupDepthRenderbuffer=n,this.setupFrameBufferTexture=e,this.useMultisampledRTT=P6,this.dispose=f}function KW(D,$){function Y(X,N=z2){let K,M=c7.getTransfer(N);if(X===H3)return D.UNSIGNED_BYTE;if(X===j$)return D.UNSIGNED_SHORT_4_4_4_4;if(X===v$)return D.UNSIGNED_SHORT_5_5_5_1;if(X===cN)return D.UNSIGNED_INT_5_9_9_9_REV;if(X===nN)return D.UNSIGNED_INT_10F_11F_11F_REV;if(X===lN)return D.BYTE;if(X===dN)return D.SHORT;if(X===s0)return D.UNSIGNED_SHORT;if(X===w$)return D.INT;if(X===J2)return D.UNSIGNED_INT;if(X===_5)return D.FLOAT;if(X===b3)return D.HALF_FLOAT;if(X===iN)return D.ALPHA;if(X===oN)return D.RGB;if(X===O3)return D.RGBA;if(X===F0)return D.DEPTH_COMPONENT;if(X===L2)return D.DEPTH_STENCIL;if(X===sN)return D.RED;if(X===f$)return D.RED_INTEGER;if(X===T2)return D.RG;if(X===y$)return D.RG_INTEGER;if(X===b$)return D.RGBA_INTEGER;if(X===oD||X===sD||X===aD||X===rD)if(M===M3)if(K=$.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if(X===oD)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(X===sD)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(X===aD)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(X===rD)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=$.get("WEBGL_compressed_texture_s3tc"),K!==null){if(X===oD)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if(X===sD)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(X===aD)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(X===rD)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(X===h$||X===x$||X===g$||X===u$)if(K=$.get("WEBGL_compressed_texture_pvrtc"),K!==null){if(X===h$)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(X===x$)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(X===g$)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(X===u$)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(X===m$||X===p$||X===l$||X===d$||X===c$||X===tD||X===n$)if(K=$.get("WEBGL_compressed_texture_etc"),K!==null){if(X===m$||X===p$)return M===M3?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if(X===l$)return M===M3?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC;if(X===d$)return K.COMPRESSED_R11_EAC;if(X===c$)return K.COMPRESSED_SIGNED_R11_EAC;if(X===tD)return K.COMPRESSED_RG11_EAC;if(X===n$)return K.COMPRESSED_SIGNED_RG11_EAC}else return null;if(X===i$||X===o$||X===s$||X===a$||X===r$||X===t$||X===e$||X===DY||X===$Y||X===YY||X===XY||X===NY||X===KY||X===MY)if(K=$.get("WEBGL_compressed_texture_astc"),K!==null){if(X===i$)return M===M3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if(X===o$)return M===M3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if(X===s$)return M===M3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if(X===a$)return M===M3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if(X===r$)return M===M3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if(X===t$)return M===M3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if(X===e$)return M===M3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if(X===DY)return M===M3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if(X===$Y)return M===M3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if(X===YY)return M===M3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if(X===XY)return M===M3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if(X===NY)return M===M3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if(X===KY)return M===M3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if(X===MY)return M===M3?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(X===JY||X===LY||X===QY)if(K=$.get("EXT_texture_compression_bptc"),K!==null){if(X===JY)return M===M3?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(X===LY)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(X===QY)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(X===WY||X===ZY||X===eD||X===GY)if(K=$.get("EXT_texture_compression_rgtc"),K!==null){if(X===WY)return K.COMPRESSED_RED_RGTC1_EXT;if(X===ZY)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(X===eD)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if(X===GY)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(X===k2)return D.UNSIGNED_INT_24_8;return D[X]!==void 0?D[X]:null}return{convert:Y}}var MW=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,JW=`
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

}`;class t8{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(D,$){if(this.texture===null){let Y=new W4(D.texture);if(D.depthNear!==$.depthNear||D.depthFar!==$.depthFar)this.depthNear=D.depthNear,this.depthFar=D.depthFar;this.texture=Y}}getMesh(D){if(this.texture!==null){if(this.mesh===null){let $=D.cameras[0].viewport,Y=new E3({vertexShader:MW,fragmentShader:JW,uniforms:{depthColor:{value:this.texture},depthWidth:{value:$.z},depthHeight:{value:$.w}}});this.mesh=new a7(new v2(20,20),Y)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class e8 extends l5{constructor(D,$){super();let Y=this,X=null,N=1,K=null,M="local-floor",J=1,L=null,Q=null,B=null,Z=null,W=null,O=null,C=typeof XRWebGLBinding<"u",R=new t8,G={},E=$.getContextAttributes(),q=null,F=null,U=[],A=[],P=new v7,H=null,_=null,k=new $5;k.viewport=new X3;let j=new $5;j.viewport=new X3;let I=[k,j],w=new uY,V=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(b){let d=U[b];if(d===void 0)d=new r0,U[b]=d;return d.getTargetRaySpace()},this.getControllerGrip=function(b){let d=U[b];if(d===void 0)d=new r0,U[b]=d;return d.getGripSpace()},this.getHand=function(b){let d=U[b];if(d===void 0)d=new r0,U[b]=d;return d.getHandSpace()};function f(b){let d=A.indexOf(b.inputSource);if(d===-1)return;let h=U[d];if(h!==void 0)h.update(b.inputSource,b.frame,L||K),h.dispatchEvent({type:b.type,data:b.inputSource})}function T(){X.removeEventListener("select",f),X.removeEventListener("selectstart",f),X.removeEventListener("selectend",f),X.removeEventListener("squeeze",f),X.removeEventListener("squeezestart",f),X.removeEventListener("squeezeend",f),X.removeEventListener("end",T),X.removeEventListener("inputsourceschange",y);for(let b=0;b<U.length;b++){let d=A[b];if(d===null)continue;A[b]=null,U[b].disconnect(d)}V=null,z=null,R.reset();for(let b in G)delete G[b];if(D.setRenderTarget(q),W=null,Z=null,B=null,X=null,F=null,x.stop(),Y.isPresenting=!1,D.setPixelRatio(H),D.setSize(P.width,P.height,!1),_!==null){let b=_.camera;b.fov=_.fov,b.zoom=_.zoom,b.updateProjectionMatrix(),_=null}Y.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(b){if(N=b,Y.isPresenting===!0)P7("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(b){if(M=b,Y.isPresenting===!0)P7("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return L||K},this.setReferenceSpace=function(b){L=b},this.getBaseLayer=function(){return Z!==null?Z:W},this.getBinding=function(){if(B===null&&C)B=new XRWebGLBinding(X,$);return B},this.getFrame=function(){return O},this.getSession=function(){return X},this.setSession=async function(b){if(X=b,X!==null){if(q=D.getRenderTarget(),X.addEventListener("select",f),X.addEventListener("selectstart",f),X.addEventListener("selectend",f),X.addEventListener("squeeze",f),X.addEventListener("squeezestart",f),X.addEventListener("squeezeend",f),X.addEventListener("end",T),X.addEventListener("inputsourceschange",y),E.xrCompatible!==!0)await $.makeXRCompatible();if(H=D.getPixelRatio(),D.getSize(P),!(C&&("createProjectionLayer"in XRWebGLBinding.prototype))){let h={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:N};W=new XRWebGLLayer(X,$,h),X.updateRenderState({baseLayer:W}),D.setPixelRatio(1),D.setSize(W.framebufferWidth,W.framebufferHeight,!1),F=new U3(W.framebufferWidth,W.framebufferHeight,{format:O3,type:H3,colorSpace:D.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:W.ignoreDepthValues===!1,resolveStencilBuffer:W.ignoreDepthValues===!1,storeMultisampledDepthBuffer:W.ignoreDepthValues===!1,storeMultisampledStencilBuffer:W.ignoreDepthValues===!1})}else{let h=null,N6=null,U6=null;if(E.depth)U6=E.stencil?$.DEPTH24_STENCIL8:$.DEPTH_COMPONENT24,h=E.stencil?L2:F0,N6=E.stencil?k2:J2;let M6={colorFormat:$.RGBA8,depthFormat:U6,scaleFactor:N};B=this.getBinding(),Z=B.createProjectionLayer(M6),X.updateRenderState({layers:[Z]}),D.setPixelRatio(1),D.setSize(Z.textureWidth,Z.textureHeight,!1),F=new U3(Z.textureWidth,Z.textureHeight,{format:O3,type:H3,depthTexture:new Z2(Z.textureWidth,Z.textureHeight,N6,void 0,void 0,void 0,void 0,void 0,void 0,h),stencilBuffer:E.stencil,colorSpace:D.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:Z.ignoreDepthValues===!1,resolveStencilBuffer:Z.ignoreDepthValues===!1,storeMultisampledDepthBuffer:Z.ignoreDepthValues===!1,storeMultisampledStencilBuffer:Z.ignoreDepthValues===!1})}F.isXRRenderTarget=!0,this.setFoveation(J),L=null,K=await X.requestReferenceSpace(M),x.setContext(X),x.start(),Y.isPresenting=!0,Y.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(X!==null)return X.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function y(b){for(let d=0;d<b.removed.length;d++){let h=b.removed[d],N6=A.indexOf(h);if(N6>=0)A[N6]=null,U[N6].disconnect(h)}for(let d=0;d<b.added.length;d++){let h=b.added[d],N6=A.indexOf(h);if(N6===-1){for(let M6=0;M6<U.length;M6++)if(M6>=A.length){A.push(h),N6=M6;break}else if(A[M6]===null){A[M6]=h,N6=M6;break}if(N6===-1)break}let U6=U[N6];if(U6)U6.connect(h)}}function o(b,d){if(d===null)b.matrixWorld.copy(b.matrix);else b.matrixWorld.multiplyMatrices(d.matrixWorld,b.matrix);b.matrixWorldInverse.copy(b.matrixWorld).invert()}this.updateCamera=function(b){if(X===null)return;let{near:d,far:h}=b;if(R.texture!==null){if(R.depthNear>0)d=R.depthNear;if(R.depthFar>0)h=R.depthFar}if(w.near=j.near=k.near=d,w.far=j.far=k.far=h,V!==w.near||z!==w.far)X.updateRenderState({depthNear:w.near,depthFar:w.far}),V=w.near,z=w.far;w.layers.mask=b.layers.mask|6,k.layers.mask=w.layers.mask&-5,j.layers.mask=w.layers.mask&-3;let N6=b.parent,U6=w.cameras;o(w,N6);for(let M6=0;M6<U6.length;M6++)o(U6[M6],N6);if(w.projectionMatrix.copy(k.projectionMatrix),w.projectionMatrixInverse.copy(k.projectionMatrixInverse),_===null&&b.isPerspectiveCamera)_={camera:b,fov:b.fov,zoom:b.zoom};v(b,w,N6)};function v(b,d,h){if(h===null)b.matrix.copy(d.matrixWorld);else b.matrix.copy(h.matrixWorld),b.matrix.invert(),b.matrix.multiply(d.matrixWorld);if(b.matrix.decompose(b.position,b.quaternion,b.scale),b.updateMatrixWorld(!0),b.projectionMatrix.copy(d.projectionMatrix),b.projectionMatrixInverse.copy(d.projectionMatrixInverse),b.isPerspectiveCamera)b.fov=dD*2*Math.atan(1/b.projectionMatrix.elements[5]),b.zoom=1}this.getCamera=function(){return w},this.getFoveation=function(){if(Z===null&&W===null)return;return J},this.setFoveation=function(b){if(J=b,Z!==null)Z.fixedFoveation=b;if(W!==null&&W.fixedFoveation!==void 0)W.fixedFoveation=b},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(w)},this.getCameraTexture=function(b){return G[b]};let p=null;function l(b,d){if(Q=d.getViewerPose(L||K),O=d,Q!==null){let h=Q.views;if(W!==null)D.setRenderTargetFramebuffer(F,W.framebuffer),D.setRenderTarget(F);let N6=!1;if(h.length!==w.cameras.length)w.cameras.length=0,N6=!0;for(let E6=0;E6<h.length;E6++){let g6=h[E6],S6=null;if(W!==null)S6=W.getViewport(g6);else{let h6=B.getViewSubImage(Z,g6);if(S6=h6.viewport,E6===0)D.setRenderTargetTextures(F,h6.colorTexture,h6.depthStencilTexture),D.setRenderTarget(F)}let y6=I[E6];if(y6===void 0)y6=new $5,y6.layers.enable(E6),y6.viewport=new X3,I[E6]=y6;if(y6.matrix.fromArray(g6.transform.matrix),y6.matrix.decompose(y6.position,y6.quaternion,y6.scale),y6.projectionMatrix.fromArray(g6.projectionMatrix),y6.projectionMatrixInverse.copy(y6.projectionMatrix).invert(),y6.viewport.set(S6.x,S6.y,S6.width,S6.height),E6===0)w.matrix.copy(y6.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale);if(N6===!0)w.cameras.push(y6)}let U6=X.enabledFeatures;if(U6&&U6.includes("depth-sensing")&&X.depthUsage=="gpu-optimized"&&C){B=Y.getBinding();let E6=B.getDepthInformation(h[0]);if(E6&&E6.isValid&&E6.texture)R.init(E6,X.renderState)}if(U6&&U6.includes("camera-access")&&C){D.state.unbindTexture(),B=Y.getBinding();for(let E6=0;E6<h.length;E6++){let g6=h[E6].camera;if(g6){let S6=G[g6];if(!S6)S6=new W4,G[g6]=S6;let y6=B.getCameraImage(g6);S6.sourceTexture=y6}}}}for(let h=0;h<U.length;h++){let N6=A[h],U6=U[h];if(N6!==null&&U6!==void 0)U6.update(N6,d,L||K)}if(p)p(b,d);if(d.detectedPlanes)Y.dispatchEvent({type:"planesdetected",data:d});O=null}let x=new h8;x.setAnimationLoop(l),this.setAnimationLoop=function(b){p=b},this.dispose=function(){}}}var LW=new A7,D1=new f7;D1.set(-1,0,0,0,1,0,0,0,1);function QW(D,$){function Y(G,E){if(G.matrixAutoUpdate===!0)G.updateMatrix();E.value.copy(G.matrix)}function X(G,E){if(E.color.getRGB(G.fogColor.value,VY(D)),E.isFog)G.fogNear.value=E.near,G.fogFar.value=E.far;else if(E.isFogExp2)G.fogDensity.value=E.density}function N(G,E,q,F,U){if(E.isNodeMaterial)E.uniformsNeedUpdate=!1;else if(E.isMeshBasicMaterial)K(G,E);else if(E.isMeshLambertMaterial){if(K(G,E),E.envMap)G.envMapIntensity.value=E.envMapIntensity}else if(E.isMeshToonMaterial)K(G,E),Z(G,E);else if(E.isMeshPhongMaterial){if(K(G,E),B(G,E),E.envMap)G.envMapIntensity.value=E.envMapIntensity}else if(E.isMeshStandardMaterial){if(K(G,E),W(G,E),E.isMeshPhysicalMaterial)O(G,E,U)}else if(E.isMeshMatcapMaterial)K(G,E),C(G,E);else if(E.isMeshDepthMaterial)K(G,E);else if(E.isMeshDistanceMaterial)K(G,E),R(G,E);else if(E.isMeshNormalMaterial)K(G,E);else if(E.isLineBasicMaterial){if(M(G,E),E.isLineDashedMaterial)J(G,E)}else if(E.isPointsMaterial)L(G,E,q,F);else if(E.isSpriteMaterial)Q(G,E);else if(E.isShadowMaterial)G.color.value.copy(E.color),G.opacity.value=E.opacity;else if(E.isShaderMaterial)E.uniformsNeedUpdate=!1}function K(G,E){if(G.opacity.value=E.opacity,E.color)G.diffuse.value.copy(E.color);if(E.emissive)G.emissive.value.copy(E.emissive).multiplyScalar(E.emissiveIntensity);if(E.map)G.map.value=E.map,Y(E.map,G.mapTransform);if(E.alphaMap)G.alphaMap.value=E.alphaMap,Y(E.alphaMap,G.alphaMapTransform);if(E.bumpMap){if(G.bumpMap.value=E.bumpMap,Y(E.bumpMap,G.bumpMapTransform),G.bumpScale.value=E.bumpScale,E.side===d3)G.bumpScale.value*=-1}if(E.normalMap){if(G.normalMap.value=E.normalMap,Y(E.normalMap,G.normalMapTransform),G.normalScale.value.copy(E.normalScale),E.side===d3)G.normalScale.value.negate()}if(E.displacementMap)G.displacementMap.value=E.displacementMap,Y(E.displacementMap,G.displacementMapTransform),G.displacementScale.value=E.displacementScale,G.displacementBias.value=E.displacementBias;if(E.emissiveMap)G.emissiveMap.value=E.emissiveMap,Y(E.emissiveMap,G.emissiveMapTransform);if(E.specularMap)G.specularMap.value=E.specularMap,Y(E.specularMap,G.specularMapTransform);if(E.alphaTest>0)G.alphaTest.value=E.alphaTest;let q=$.get(E),F=q.envMap,U=q.envMapRotation;if(F){if(G.envMap.value=F,G.envMapRotation.value.setFromMatrix4(LW.makeRotationFromEuler(U)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1)G.envMapRotation.value.premultiply(D1);G.reflectivity.value=E.reflectivity,G.ior.value=E.ior,G.refractionRatio.value=E.refractionRatio}if(E.lightMap)G.lightMap.value=E.lightMap,G.lightMapIntensity.value=E.lightMapIntensity,Y(E.lightMap,G.lightMapTransform);if(E.aoMap)G.aoMap.value=E.aoMap,G.aoMapIntensity.value=E.aoMapIntensity,Y(E.aoMap,G.aoMapTransform)}function M(G,E){if(G.diffuse.value.copy(E.color),G.opacity.value=E.opacity,E.map)G.map.value=E.map,Y(E.map,G.mapTransform)}function J(G,E){G.dashSize.value=E.dashSize,G.totalSize.value=E.dashSize+E.gapSize,G.scale.value=E.scale}function L(G,E,q,F){if(G.diffuse.value.copy(E.color),G.opacity.value=E.opacity,G.size.value=E.size*q,G.scale.value=F*0.5,E.map)G.map.value=E.map,Y(E.map,G.uvTransform);if(E.alphaMap)G.alphaMap.value=E.alphaMap,Y(E.alphaMap,G.alphaMapTransform);if(E.alphaTest>0)G.alphaTest.value=E.alphaTest}function Q(G,E){if(G.diffuse.value.copy(E.color),G.opacity.value=E.opacity,G.rotation.value=E.rotation,E.map)G.map.value=E.map,Y(E.map,G.mapTransform);if(E.alphaMap)G.alphaMap.value=E.alphaMap,Y(E.alphaMap,G.alphaMapTransform);if(E.alphaTest>0)G.alphaTest.value=E.alphaTest}function B(G,E){G.specular.value.copy(E.specular),G.shininess.value=Math.max(E.shininess,0.0001)}function Z(G,E){if(E.gradientMap)G.gradientMap.value=E.gradientMap}function W(G,E){if(G.metalness.value=E.metalness,E.metalnessMap)G.metalnessMap.value=E.metalnessMap,Y(E.metalnessMap,G.metalnessMapTransform);if(G.roughness.value=E.roughness,E.roughnessMap)G.roughnessMap.value=E.roughnessMap,Y(E.roughnessMap,G.roughnessMapTransform);if(E.envMap)G.envMapIntensity.value=E.envMapIntensity}function O(G,E,q){if(G.ior.value=E.ior,E.diffuseRoughness>0){if(G.diffuseRoughness.value=E.diffuseRoughness,E.diffuseRoughnessMap)G.diffuseRoughnessMap.value=E.diffuseRoughnessMap,Y(E.diffuseRoughnessMap,G.diffuseRoughnessMapTransform)}if(E.sheen>0){if(G.sheenColor.value.copy(E.sheenColor).multiplyScalar(E.sheen),G.sheenRoughness.value=E.sheenRoughness,E.sheenColorMap)G.sheenColorMap.value=E.sheenColorMap,Y(E.sheenColorMap,G.sheenColorMapTransform);if(E.sheenRoughnessMap)G.sheenRoughnessMap.value=E.sheenRoughnessMap,Y(E.sheenRoughnessMap,G.sheenRoughnessMapTransform)}if(E.clearcoat>0){if(G.clearcoat.value=E.clearcoat,G.clearcoatRoughness.value=E.clearcoatRoughness,E.clearcoatMap)G.clearcoatMap.value=E.clearcoatMap,Y(E.clearcoatMap,G.clearcoatMapTransform);if(E.clearcoatRoughnessMap)G.clearcoatRoughnessMap.value=E.clearcoatRoughnessMap,Y(E.clearcoatRoughnessMap,G.clearcoatRoughnessMapTransform);if(E.clearcoatNormalMap){if(G.clearcoatNormalMap.value=E.clearcoatNormalMap,Y(E.clearcoatNormalMap,G.clearcoatNormalMapTransform),G.clearcoatNormalScale.value.copy(E.clearcoatNormalScale),E.side===d3)G.clearcoatNormalScale.value.negate()}}if(E.dispersion>0)G.dispersion.value=E.dispersion;if(E.retroreflectivity>0)G.retroreflectivity.value=E.retroreflectivity;if(E.iridescence>0){if(G.iridescence.value=E.iridescence,G.iridescenceIOR.value=E.iridescenceIOR,G.iridescenceThicknessMinimum.value=E.iridescenceThicknessMinimum,G.iridescenceThicknessMaximum.value=E.iridescenceThicknessMaximum,E.iridescenceMap)G.iridescenceMap.value=E.iridescenceMap,Y(E.iridescenceMap,G.iridescenceMapTransform);if(E.iridescenceThicknessMap)G.iridescenceThicknessMap.value=E.iridescenceThicknessMap,Y(E.iridescenceThicknessMap,G.iridescenceThicknessMapTransform)}if(E.transmission>0){if(G.transmission.value=E.transmission,G.transmissionSamplerMap.value=q.texture,G.transmissionSamplerSize.value.set(q.width,q.height),E.transmissionMap)G.transmissionMap.value=E.transmissionMap,Y(E.transmissionMap,G.transmissionMapTransform);if(G.thickness.value=E.thickness,E.thicknessMap)G.thicknessMap.value=E.thicknessMap,Y(E.thicknessMap,G.thicknessMapTransform);G.attenuationDistance.value=E.attenuationDistance,G.attenuationColor.value.copy(E.attenuationColor)}if(E.anisotropy>0){if(G.anisotropyVector.value.set(E.anisotropy*Math.cos(E.anisotropyRotation),E.anisotropy*Math.sin(E.anisotropyRotation)),E.anisotropyMap)G.anisotropyMap.value=E.anisotropyMap,Y(E.anisotropyMap,G.anisotropyMapTransform)}if(G.specularIntensity.value=E.specularIntensity,G.specularColor.value.copy(E.specularColor),E.specularColorMap)G.specularColorMap.value=E.specularColorMap,Y(E.specularColorMap,G.specularColorMapTransform);if(E.specularIntensityMap)G.specularIntensityMap.value=E.specularIntensityMap,Y(E.specularIntensityMap,G.specularIntensityMapTransform)}function C(G,E){if(E.matcap)G.matcap.value=E.matcap}function R(G,E){let q=$.get(E).light;G.referencePosition.value.setFromMatrixPosition(q.matrixWorld),G.nearDistance.value=q.shadow.camera.near,G.farDistance.value=q.shadow.camera.far}return{refreshFogUniforms:X,refreshMaterialUniforms:N}}function WW(D,$,Y,X){let N={},K={};function M(q,F){let U=F.program;X.uniformBlockBinding(q,U,N[q.id])}function J(q,F){let U=N[q.id];if(U===void 0)C(q),U=L(q),N[q.id]=U,q.addEventListener("dispose",G);let A=F.program;X.updateUBOMapping(q,A);let P=$.render.frame;if(K[q.id]!==P)Q(q),K[q.id]=P}function L(q){let F=D.createBuffer(),U=q.__size,A=q.usage;return D.bindBuffer(D.UNIFORM_BUFFER,F),D.bufferData(D.UNIFORM_BUFFER,U,A),D.bindBuffer(D.UNIFORM_BUFFER,null),F}function Q(q){let F=N[q.id],U=q.uniforms,A=q.__cache;D.bindBuffer(D.UNIFORM_BUFFER,F);for(let P=0,H=U.length;P<H;P++){let _=U[P];if(Array.isArray(_))for(let k=0,j=_.length;k<j;k++)B(_[k],P,k,A);else B(_,P,0,A)}D.bindBuffer(D.UNIFORM_BUFFER,null)}function B(q,F,U,A){if(W(q,F,U,A)===!0){let{__offset:P,value:H}=q;if(Array.isArray(H)){let _=0;for(let k=0;k<H.length;k++){let j=H[k],I=R(j,!0);Z(j,q.__data,_),_+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else Z(H,q.__data,0);D.bufferSubData(D.UNIFORM_BUFFER,P,q.__data)}}function Z(q,F,U){if(typeof q==="number"||typeof q==="boolean")F[U]=q;else if(q.isMatrix3)F[U]=q.elements[0],F[U+1]=q.elements[1],F[U+2]=q.elements[2],F[U+3]=0,F[U+4]=q.elements[3],F[U+5]=q.elements[4],F[U+6]=q.elements[5],F[U+7]=0,F[U+8]=q.elements[6],F[U+9]=q.elements[7],F[U+10]=q.elements[8],F[U+11]=0;else if(ArrayBuffer.isView(q))F.set(q.subarray(0,F.length-U),U);else q.toArray(F,U)}function W(q,F,U,A){let P=q.value,H=F+"_"+U;if(Array.isArray(P)){if(A[H]===void 0)A[H]=[];let _=A[H],k=!1;for(let j=0;j<P.length;j++)if(O(P[j],_,j)===!0)k=!0;return k}return O(P,A,H)}function O(q,F,U){if(F[U]===void 0){if(typeof q==="number"||typeof q==="boolean")F[U]=q;else if(ArrayBuffer.isView(q))F[U]=q.slice();else F[U]=q.clone();return!0}else{let A=F[U];if(typeof q==="number"||typeof q==="boolean"){if(A!==q)return F[U]=q,!0}else if(ArrayBuffer.isView(q))return!0;else if(A.equals(q)===!1)return A.copy(q),!0}return!1}function C(q){let F=q.uniforms,U=0,A=16;for(let H=0,_=F.length;H<_;H++){let k=Array.isArray(F[H])?F[H]:[F[H]];for(let j=0,I=k.length;j<I;j++){let w=k[j],V=Array.isArray(w.value)?w.value:[w.value],z=Array.isArray(F[H])||Array.isArray(w.value),f=U;for(let y=0,o=V.length;y<o;y++){let v=V[y],p=R(v,z),l=U%A,x=l%p.boundary,b=l+x;if(U+=x,b!==0&&A-b<p.storage)U+=A-b;if(y===0)f=U;U+=p.storage}let T=w.type==="int"?Int32Array:w.type==="uint"?Uint32Array:Float32Array;w.__data=new T((U-f)/Float32Array.BYTES_PER_ELEMENT),w.__offset=f}}let P=U%A;if(P>0)U+=A-P;return q.__size=U,q.__cache={},this}function R(q,F){let U={boundary:0,storage:0};if(typeof q==="number"||typeof q==="boolean")U.boundary=4,U.storage=4;else if(q.isVector2)U.boundary=8,U.storage=8;else if(q.isVector3||q.isColor)U.boundary=16,U.storage=12;else if(q.isVector4)U.boundary=16,U.storage=16;else if(q.isMatrix3)U.boundary=16,U.storage=48;else if(q.isMatrix4)U.boundary=16,U.storage=64;else if(q.isTexture)P7("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(q))U.boundary=16,U.storage=q.byteLength;else P7("WebGLRenderer: Unsupported uniform value type.",q);if(F===!0)U.boundary=16,U.storage=Math.ceil(U.storage/16)*16;return U}function G(q){let F=q.target;F.removeEventListener("dispose",G),D.deleteBuffer(N[F.id]),delete N[F.id],delete K[F.id]}function E(){for(let q in N)D.deleteBuffer(N[q]);N={},K={}}return{bind:M,update:J,dispose:E}}var ZW=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),z5=null;function GW(){if(z5===null)z5=new K5(ZW,16,16,T2,b3),z5.name="DFG_LUT",z5.minFilter=L3,z5.magFilter=L3,z5.wrapS=p5,z5.wrapT=p5,z5.generateMipmaps=!1,z5.needsUpdate=!0;return z5}class iY{constructor(D={}){let{canvas:$=Y8(),context:Y=null,depth:X=!0,stencil:N=!1,alpha:K=!1,antialias:M=!1,premultipliedAlpha:J=!0,preserveDrawingBuffer:L=!1,powerPreference:Q="default",failIfMajorPerformanceCaveat:B=!1,reversedDepthBuffer:Z=!1,outputBufferType:W=H3}=D;this.isWebGLRenderer=!0;let O;if(Y!==null){if(typeof WebGLRenderingContext<"u"&&Y instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");O=Y.getContextAttributes().alpha}else O=K;let C=W,R=new Set([b$,y$,f$]),G=new Set([H3,J2,s0,k2,j$,v$]),E=new Uint32Array(4),q=new Int32Array(4),F={textures:[],min:[],max:[],resolution:[]},U=null,A=null,P=[],H=[],_=null;this.domElement=$,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=k5,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,j=!1,I=null,w=null,V=null,z=null;this._outputColorSpace=O0;let f=0,T=0,y=null,o=-1,v=null,p=new X3,l=new X3,x=null,b=new O7(0),d=0,h=$.width,N6=$.height,U6=1,M6=null,q6=null,E6=new X3(0,0,h,N6),g6=new X3(0,0,h,N6),S6=!1,y6=new g5,h6=new J4,c=!1,$6=!1,L6=new A7,e=new i,_6=new X3,F6={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},n=!1;function K6(){return y===null?U6:1}let m=Y;function H6(u,X6){return $.getContext(u,X6)}let A6,v6,D6,P6,Z6,l6,$7,g,S,r,B6,J6,T6,z6,Q6,Y6,w6,s,R6,G6,W6,f6,b6;try{let u={alpha:!0,depth:X,stencil:N,antialias:M,premultipliedAlpha:J,preserveDrawingBuffer:L,powerPreference:Q,failIfMajorPerformanceCaveat:B};if("setAttribute"in $)$.setAttribute("data-engine",`three.js r${WN}`);if($.addEventListener("webglcontextlost",s6,!1),$.addEventListener("webglcontextrestored",M7,!1),$.addEventListener("webglcontextcreationerror",U7,!1),m===null){if(m=H6("webgl2",u),m===null)if(H6("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}u6()}catch(u){throw $.removeEventListener("webglcontextlost",s6,!1),$.removeEventListener("webglcontextrestored",M7,!1),$.removeEventListener("webglcontextcreationerror",U7,!1),T7("WebGLRenderer: "+u.message),u}function u6(){if(A6=new PL(m),A6.init(),W6=new KW(m,A6),v6=new GL(m,A6,D,W6),D6=new XW(m,A6),v6.reversedDepthBuffer&&Z)D6.buffers.depth.setReversed(!0);w=m.createFramebuffer(),V=m.createFramebuffer(),z=m.createFramebuffer(),P6=new IL(m),Z6=new lQ,l6=new NW(m,A6,D6,Z6,v6,W6,P6),$7=new _L(k),g=new T9(m),f6=new WL(m,g),S=new AL(m,g,P6,f6),r=new TL(m,S,g,f6,P6),s=new kL(m,v6,l6),Q6=new EL(Z6),B6=new pQ(k,$7,A6,v6,f6,Q6),J6=new QW(k,Z6),T6=new cQ,z6=new rQ(A6),w6=new QL(k,$7,D6,r,O,J),Y6=new YW(k,r,v6),b6=new WW(m,P6,v6,D6),R6=new ZL(m,A6,P6),G6=new VL(m,A6,P6),P6.programs=B6.programs,k.capabilities=v6,k.extensions=A6,k.properties=Z6,k.renderLists=T6,k.shadowMap=Y6,k.state=D6,k.info=P6}if(C!==H3)_=new SL(C,$.width,$.height,M,X,N);let n6=new e8(k,m);this.xr=n6,this.getContext=function(){return m},this.getContextAttributes=function(){return m.getContextAttributes()},this.forceContextLoss=function(){let u=A6.get("WEBGL_lose_context");if(u)u.loseContext()},this.forceContextRestore=function(){let u=A6.get("WEBGL_lose_context");if(u)u.restoreContext()},this.getPixelRatio=function(){return U6},this.setPixelRatio=function(u){if(u===void 0)return;U6=u,this.setSize(h,N6,!1)},this.getSize=function(u){return u.set(h,N6)},this.setSize=function(u,X6,I6=!0){if(n6.isPresenting){P7("WebGLRenderer: Can't change size while VR device is presenting.");return}if(h=u,N6=X6,$.width=Math.floor(u*U6),$.height=Math.floor(X6*U6),I6===!0)$.style.width=u+"px",$.style.height=X6+"px";if(_!==null)_.setSize($.width,$.height);this.setViewport(0,0,u,X6)},this.getDrawingBufferSize=function(u){return u.set(h*U6,N6*U6).floor()},this.setDrawingBufferSize=function(u,X6,I6){h=u,N6=X6,U6=I6,$.width=Math.floor(u*I6),$.height=Math.floor(X6*I6),this.setViewport(0,0,u,X6)},this.setEffects=function(u){if(C===H3){T7("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(u){for(let X6=0;X6<u.length;X6++)if(u[X6].isOutputPass===!0){P7("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(u||[])},this.getCurrentViewport=function(u){return u.copy(p)},this.getViewport=function(u){return u.copy(E6)},this.setViewport=function(u,X6,I6,C6){if(u.isVector4)E6.set(u.x,u.y,u.z,u.w);else E6.set(u,X6,I6,C6);D6.viewport(p.copy(E6).multiplyScalar(K6()).round())},this.getScissor=function(u){return u.copy(g6)},this.setScissor=function(u,X6,I6,C6){if(u.isVector4)g6.set(u.x,u.y,u.z,u.w);else g6.set(u,X6,I6,C6);D6.scissor(l.copy(g6).multiplyScalar(K6()).round())},this.getScissorTest=function(){return S6},this.setScissorTest=function(u){D6.setScissorTest(S6=u)},this.setOpaqueSort=function(u){M6=u},this.setTransparentSort=function(u){q6=u},this.getClearColor=function(u){return u.copy(w6.getClearColor())},this.setClearColor=function(){w6.setClearColor(...arguments)},this.getClearAlpha=function(){return w6.getClearAlpha()},this.setClearAlpha=function(){w6.setClearAlpha(...arguments)},this.clear=function(u=!0,X6=!0,I6=!0){let C6=0;if(u){let O6=!1;if(y!==null){let e6=y.texture.format;O6=R.has(e6)}if(O6){let e6=y.texture.type,W7=G.has(e6),D7=w6.getClearColor(),L7=w6.getClearAlpha(),H7=D7.r,w7=D7.g,x7=D7.b;if(W7)E[0]=H7,E[1]=w7,E[2]=x7,E[3]=L7,m.clearBufferuiv(m.COLOR,0,E);else q[0]=H7,q[1]=w7,q[2]=x7,q[3]=L7,m.clearBufferiv(m.COLOR,0,q)}else C6|=m.COLOR_BUFFER_BIT}if(X6)C6|=m.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(I6)C6|=m.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(C6!==0)m.clear(C6)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(u){u.setRenderer(this),I=u},this.dispose=function(){$.removeEventListener("webglcontextlost",s6,!1),$.removeEventListener("webglcontextrestored",M7,!1),$.removeEventListener("webglcontextcreationerror",U7,!1),w6.dispose(),T6.dispose(),z6.dispose(),l6.dispose(),Z6.dispose(),$7.dispose(),r.dispose(),S.dispose(),f6.dispose(),b6.dispose(),B6.dispose(),n6.dispose(),n6.removeEventListener("sessionstart",K7),n6.removeEventListener("sessionend",k7),I7.stop()};function s6(u){u.preventDefault(),l0("WebGLRenderer: Context Lost."),j=!0}function M7(){l0("WebGLRenderer: Context Restored."),j=!1;let u=P6.autoReset,X6=Y6.enabled,I6=Y6.autoUpdate,C6=Y6.needsUpdate,O6=Y6.type;u6(),P6.autoReset=u,Y6.enabled=X6,Y6.autoUpdate=I6,Y6.needsUpdate=C6,Y6.type=O6}function U7(u){T7("WebGLRenderer: A WebGL context could not be created. Reason: ",u.statusMessage)}function a(u){let X6=u.target;X6.removeEventListener("dispose",a),i6(X6)}function i6(u){x6(u),Z6.remove(u)}function x6(u){let X6=Z6.get(u).programs;if(X6!==void 0){if(X6.forEach(function(I6){B6.releaseProgram(I6)}),u.isShaderMaterial)B6.releaseShaderCache(u)}}this.renderBufferDirect=function(u,X6,I6,C6,O6,e6){if(X6===null)X6=F6;let W7=O6.isMesh&&O6.matrixWorld.determinantAffine()<0,D7=h7(u,X6,I6,C6,O6);D6.setMaterial(C6,W7);let L7=I6.index,H7=1;if(C6.wireframe===!0){if(L7=S.getWireframeAttribute(I6),L7===void 0)return;H7=2}let w7=I6.drawRange,x7=I6.attributes.position,t=w7.start*H7,k6=(w7.start+w7.count)*H7;if(e6!==null)t=Math.max(t,e6.start*H7),k6=Math.min(k6,(e6.start+e6.count)*H7);if(L7!==null)t=Math.max(t,0),k6=Math.min(k6,L7.count);else if(x7!==void 0&&x7!==null)t=Math.max(t,0),k6=Math.min(k6,x7.count);let c6=k6-t;if(c6<0||c6===1/0)return;f6.setup(O6,C6,D7,I6,L7);let Y7,r6=R6;if(L7!==null)Y7=g.get(L7),r6=G6,r6.setIndex(Y7);if(O6.isMesh)if(C6.wireframe===!0)D6.setLineWidth(C6.wireframeLinewidth*K6()),r6.setMode(m.LINES);else r6.setMode(m.TRIANGLES);else if(O6.isLine){let J7=C6.linewidth;if(J7===void 0)J7=1;if(D6.setLineWidth(J7*K6()),O6.isLineSegments)r6.setMode(m.LINES);else if(O6.isLineLoop)r6.setMode(m.LINE_LOOP);else r6.setMode(m.LINE_STRIP)}else if(O6.isPoints)r6.setMode(m.POINTS);else if(O6.isSprite)r6.setMode(m.TRIANGLES);if(O6.isBatchedMesh)if(!A6.get("WEBGL_multi_draw")){let{_multiDrawStarts:J7,_multiDrawCounts:X7,_multiDrawCount:b7}=O6,F7=L7?g.get(L7).bytesPerElement:1,o7=Z6.get(C6).currentProgram.getUniforms();for(let r7=0;r7<b7;r7++)o7.setValue(m,"_gl_DrawID",r7),r6.render(J7[r7]/F7,X7[r7])}else r6.renderMultiDraw(O6._multiDrawStarts,O6._multiDrawCounts,O6._multiDrawCount);else if(O6.isInstancedMesh)r6.renderInstances(t,c6,O6.count);else if(I6.isInstancedBufferGeometry){let J7=I6._maxInstanceCount!==void 0?I6._maxInstanceCount:1/0,X7=Math.min(I6.instanceCount,J7);r6.renderInstances(t,c6,X7)}else r6.render(t,c6)};function j6(u,X6,I6,C6){if(I!==null&&u.isNodeMaterial)I.setObject(C6,u);if(c===!0)Q6.setState(u,I6,!1);if(u.transparent===!0&&u.side===P3&&u.forceSinglePass===!1)u.side=d3,u.needsUpdate=!0,p7(u,X6,C6),u.side=B0,u.needsUpdate=!0,p7(u,X6,C6),u.side=P3;else p7(u,X6,C6)}this.compile=function(u,X6,I6=null){if(I6===null)I6=u;if(I!==null)I.renderStart(u,X6,I6);if(A=z6.get(I6),A.init(X6),H.push(A),I6.traverseVisible(function(O6){if(O6.isLight&&O6.layers.test(X6.layers)){if(A.pushLight(O6),O6.castShadow)A.pushShadow(O6)}}),u!==I6)u.traverseVisible(function(O6){if(O6.isLight&&O6.layers.test(X6.layers)){if(A.pushLight(O6),O6.castShadow)A.pushShadow(O6)}});if(A.setupLights(),I!==null)I.updateLights(A.state.lightsArray);if($6=this.localClippingEnabled,c=Q6.init(this.clippingPlanes,$6),c===!0)Q6.setGlobalState(this.clippingPlanes,X6);if(I!==null)Y6.render(A.state.shadowsArray,I6,X6);let C6=new Set;if(u.traverse(function(O6){if(!(O6.isMesh||O6.isPoints||O6.isLine||O6.isSprite))return;let e6=O6.material;if(e6)if(Array.isArray(e6))for(let W7=0;W7<e6.length;W7++){let D7=e6[W7];j6(D7,I6,X6,O6),C6.add(D7)}else j6(e6,I6,X6,O6),C6.add(e6)}),A=H.pop(),I!==null)I.renderEnd();return C6},this.compileAsync=function(u,X6,I6=null){let C6=this.compile(u,X6,I6);return new Promise((O6)=>{function e6(){if(C6.forEach(function(W7){let L7=Z6.get(W7).currentProgram;if(L7===void 0||L7.isReady())C6.delete(W7)}),C6.size===0){O6(u);return}setTimeout(e6,10)}if(A6.get("KHR_parallel_shader_compile")!==null)e6();else setTimeout(e6,10)})};let p6=null;function a6(u){if(p6)p6(u)}function K7(){I7.stop()}function k7(){I7.start()}let I7=new h8;if(I7.setAnimationLoop(a6),typeof self<"u")I7.setContext(self);this.setAnimationLoop=function(u){p6=u,n6.setAnimationLoop(u),u===null?I7.stop():I7.start()},n6.addEventListener("sessionstart",K7),n6.addEventListener("sessionend",k7),this.render=function(u,X6){if(X6!==void 0&&X6.isCamera!==!0){T7("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;if(I!==null)I.renderStart(u,X6);let I6=n6.enabled===!0&&n6.isPresenting===!0,C6=_!==null&&(y===null||I6)&&_.begin(k,y);if(u.matrixWorldAutoUpdate===!0)u.updateMatrixWorld();if(X6.parent===null&&X6.matrixWorldAutoUpdate===!0)X6.updateMatrixWorld();if(n6.enabled===!0&&n6.isPresenting===!0&&(_===null||_.isCompositing()===!1)){if(n6.cameraAutoUpdate===!0)n6.updateCamera(X6);X6=n6.getCamera()}if(u.isScene===!0)u.onBeforeRender(k,u,X6,y);if(A=z6.get(u,H.length),A.init(X6),A.state.textureUnits=l6.getTextureUnits(),H.push(A),L6.multiplyMatrices(X6.projectionMatrix,X6.matrixWorldInverse),X6.isArrayCamera)h6.setFromArrayCamera(X6);else y6.setFromProjectionMatrix(L6,RY,X6.reversedDepth);if($6=this.localClippingEnabled,c=Q6.init(this.clippingPlanes,$6),U=T6.get(u,P.length),U.init(),P.push(U),this.info.render.frame++,n6.enabled===!0&&n6.isPresenting===!0){let W7=k.xr.getDepthSensingMesh();if(W7!==null)B7(W7,X6,-1/0,k.sortObjects)}if(B7(u,X6,0,k.sortObjects),U.finish(),I!==null)I.updateLights(A.state.lightsArray);if(k.sortObjects===!0)U.sort(M6,q6);if(n=n6.enabled===!1||n6.isPresenting===!1||n6.hasDepthSensing()===!1,n)w6.addToRenderList(U,u);if(this.info.autoReset===!0)this.info.reset();if(c===!0)Q6.beginShadows();let O6=A.state.shadowsArray;if(Y6.render(O6,u,X6),c===!0)Q6.endShadows();if((C6&&_.hasRenderPass())===!1){let{opaque:W7,transmissive:D7}=U;if(A.setupLights(),X6.isArrayCamera){let L7=X6.cameras;if(D7.length>0)for(let H7=0,w7=L7.length;H7<w7;H7++){let x7=L7[H7];G7(W7,D7,u,x7)}if(n)w6.render(u);for(let H7=0,w7=L7.length;H7<w7;H7++){let x7=L7[H7];N7(U,u,x7,x7.viewport)}}else{if(D7.length>0)G7(W7,D7,u,X6);if(n)w6.render(u);N7(U,u,X6)}}if(y!==null&&T===0)l6.updateMultisampleRenderTarget(y),l6.updateRenderTargetMipmap(y);if(C6)_.end(k);if(u.isScene===!0)u.onAfterRender(k,u,X6);if(f6.resetDefaultState(),o=-1,v=null,H.pop(),H.length>0){if(A=H[H.length-1],l6.setTextureUnits(A.state.textureUnits),c===!0)Q6.setGlobalState(k.clippingPlanes,A.state.camera)}else A=null;if(P.pop(),P.length>0)U=P[P.length-1];else U=null;if(I!==null)I.renderEnd()};function B7(u,X6,I6,C6){if(u.visible===!1)return;if(u.layers.test(X6.layers)){if(u.isGroup)I6=u.renderOrder;else if(u.isLOD){if(u.autoUpdate===!0)u.update(X6)}else if(u.isLight){if(A.pushLight(u),u.castShadow)A.pushShadow(u)}else if(u.isSprite){let W7=X6.isArrayCamera?h6:y6;if(!u.frustumCulled||u.intersectsFrustum(W7)){if(C6)_6.setFromMatrixPosition(u.matrixWorld).applyMatrix4(L6);let D7=r.update(u),L7=u.material;if(L7.visible)U.push(u,D7,L7,I6,_6.z,null,X6)}}else if(u.isMesh||u.isLine||u.isPoints){let W7=X6.isArrayCamera?h6:y6;if(!u.frustumCulled||u.intersectsFrustum(W7)){let D7=r.update(u),L7=u.material;if(C6){if(u.boundingSphere!==void 0){if(u.boundingSphere===null)u.computeBoundingSphere();_6.copy(u.boundingSphere.center)}else{if(D7.boundingSphere===null)D7.computeBoundingSphere();_6.copy(D7.boundingSphere.center)}_6.applyMatrix4(u.matrixWorld).applyMatrix4(L6)}if(Array.isArray(L7)){let H7=D7.groups;for(let w7=0,x7=H7.length;w7<x7;w7++){let t=H7[w7],k6=L7[t.materialIndex];if(k6&&k6.visible)U.push(u,D7,k6,I6,_6.z,t,X6)}}else if(L7.visible)U.push(u,D7,L7,I6,_6.z,null,X6)}}}let e6=u.children;for(let W7=0,D7=e6.length;W7<D7;W7++)B7(e6[W7],X6,I6,C6)}function N7(u,X6,I6,C6){let{opaque:O6,transmissive:e6,transparent:W7}=u;if(A.setupLightsView(I6),c===!0)Q6.setGlobalState(k.clippingPlanes,I6);if(C6)D6.viewport(p.copy(C6));if(O6.length>0)q7(O6,X6,I6);if(e6.length>0)q7(e6,X6,I6);if(W7.length>0)q7(W7,X6,I6);D6.buffers.depth.setTest(!0),D6.buffers.depth.setMask(!0),D6.buffers.color.setMask(!0),D6.setPolygonOffset(!1)}function G7(u,X6,I6,C6){if((I6.isScene===!0?I6.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[C6.id]===void 0){let t=A6.has("EXT_color_buffer_half_float")||A6.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[C6.id]=new U3(1,1,{generateMipmaps:!0,type:t?b3:H3,minFilter:c3,samples:Math.max(4,v6.samples),stencilBuffer:N,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:c7.workingColorSpace})}let e6=A.state.transmissionRenderTarget[C6.id],W7=C6.viewport||p;e6.setSize(W7.z*k.transmissionResolutionScale,W7.w*k.transmissionResolutionScale);let D7=k.getRenderTarget(),L7=k.getActiveCubeFace(),H7=k.getActiveMipmapLevel();if(k.setRenderTarget(e6),k.getClearColor(b),d=k.getClearAlpha(),d<1)k.setClearColor(16777215,0.5);if(k.clear(),n)w6.render(I6);let w7=k.toneMapping;k.toneMapping=k5;let x7=C6.viewport;if(C6.viewport!==void 0)C6.viewport=void 0;if(A.setupLightsView(C6),c===!0)Q6.setGlobalState(k.clippingPlanes,C6);if(q7(u,I6,C6),l6.updateMultisampleRenderTarget(e6),l6.updateRenderTargetMipmap(e6),A6.has("WEBGL_multisampled_render_to_texture")===!1){let t=!1;for(let k6=0,c6=X6.length;k6<c6;k6++){let Y7=X6[k6],{object:r6,geometry:J7,material:X7,group:b7}=Y7;if(X7.side===P3&&r6.layers.test(C6.layers)){let F7=X7.side;X7.side=d3,X7.needsUpdate=!0,S7(r6,I6,C6,J7,X7,b7),X7.side=F7,X7.needsUpdate=!0,t=!0}}if(t===!0)l6.updateMultisampleRenderTarget(e6),l6.updateRenderTargetMipmap(e6)}if(k.setRenderTarget(D7,L7,H7),k.setClearColor(b,d),x7!==void 0)C6.viewport=x7;k.toneMapping=w7}function q7(u,X6,I6){let C6=X6.isScene===!0?X6.overrideMaterial:null;for(let O6=0,e6=u.length;O6<e6;O6++){let W7=u[O6],{object:D7,geometry:L7,group:H7}=W7,w7=W7.material;if(w7.allowOverride===!0&&C6!==null)w7=C6;if(D7.layers.test(I6.layers))S7(D7,X6,I6,L7,w7,H7)}}function S7(u,X6,I6,C6,O6,e6){if(I!==null&&O6.isNodeMaterial)I.setObject(u,O6);if(u.onBeforeRender(k,X6,I6,C6,O6,e6),u.modelViewMatrix.multiplyMatrices(I6.matrixWorldInverse,u.matrixWorld),u.normalMatrix.getNormalMatrix(u.modelViewMatrix),O6.onBeforeRender(k,X6,I6,C6,u,e6),O6.transparent===!0&&O6.side===P3&&O6.forceSinglePass===!1)O6.side=d3,O6.needsUpdate=!0,k.renderBufferDirect(I6,X6,C6,O6,u,e6),O6.side=B0,O6.needsUpdate=!0,k.renderBufferDirect(I6,X6,C6,O6,u,e6),O6.side=P3;else k.renderBufferDirect(I6,X6,C6,O6,u,e6);u.onAfterRender(k,X6,I6,C6,O6,e6)}function m7(u){let X6=0;for(let I6 of u)if(I6.texture!==null)X6++;return X6}function p7(u,X6,I6){if(X6.isScene!==!0)X6=F6;let C6=Z6.get(u),O6=A.state.lights,e6=A.state.shadowsArray,W7=O6.state.version,D7=B6.getParameters(u,O6.state,e6,X6,I6,A.state.lightProbeGridArray),L7=B6.getProgramCacheKey(D7),H7=C6.programs;C6.environment=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?X6.environment:null,C6.fog=X6.fog;let w7=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap;if(C6.envMap=$7.get(u.envMap||C6.environment,w7),C6.envMapRotation=C6.environment!==null&&u.envMap===null?X6.environmentRotation:u.envMapRotation,H7===void 0)u.addEventListener("dispose",a),H7=new Map,C6.programs=H7,C6.programVariants=new Map;let x7=H7.get(L7);if(x7!==void 0){if(C6.currentProgram===x7&&C6.lightsStateVersion===W7)return i7(u,D7),x7}else{if(D7.uniforms=B6.getUniforms(u),I!==null&&u.isNodeMaterial)I.build(u,I6,D7);u.onBeforeCompile(D7,k),x7=B6.acquireProgram(D7,L7),H7.set(L7,x7),C6.uniforms=D7.uniforms}let t=C6.uniforms;if(!u.isShaderMaterial&&!u.isRawShaderMaterial||u.clipping===!0)t.clippingPlanes=Q6.uniform;if(i7(u,D7),C6.needsLights=Z3(u),C6.lightsStateVersion=W7,C6.needsLights)t.ambientLightColor.value=O6.state.ambient,t.lightProbe.value=O6.state.probe,t.sunLights.value=O6.state.sun,t.sunLightShadows.value=O6.state.sunShadow,t.directionalLights.value=O6.state.directional,t.directionalLightShadows.value=O6.state.directionalShadow,t.spotLights.value=O6.state.spot,t.spotLightShadows.value=O6.state.spotShadow,t.rectAreaLights.value=O6.state.rectArea,t.ltc_1.value=O6.state.rectAreaLTC1,t.ltc_2.value=O6.state.rectAreaLTC2,t.pointLights.value=O6.state.point,t.pointLightShadows.value=O6.state.pointShadow,t.hemisphereLights.value=O6.state.hemi,t.sunShadowMatrix.value=O6.state.sunShadowMatrix,t.sunShadowCascade.value=O6.state.sunShadowCascade,t.directionalShadowMatrix.value=O6.state.directionalShadowMatrix,t.spotLightMatrix.value=O6.state.spotLightMatrix,t.spotLightMap.value=O6.state.spotLightMap,t.pointShadowMatrix.value=O6.state.pointShadowMatrix;return C6.numLightProbeGrids=m7(A.state.lightProbeGridArray),C6.currentProgram=x7,C6.uniformsList=null,x7}function d6(u,X6,I6,C6,O6){let e6=Z6.get(u),W7=e6.currentProgram.id+","+C6+","+O6,D7=e6.programVariants.get(W7);if(D7===void 0)D7=p7(u,X6,I6),e6.programVariants.set(W7,D7);else e6.currentProgram=D7,e6.uniformsList=null,e6.outputColorSpace=C6,e6.toneMapping=O6;return D7}function C7(u){if(u.uniformsList===null){let X6=u.currentProgram.getUniforms();u.uniformsList=JD.seqWithValue(X6.seq,u.uniforms)}return u.uniformsList}function i7(u,X6){let I6=Z6.get(u);I6.outputColorSpace=X6.outputColorSpace,I6.batching=X6.batching,I6.batchingColor=X6.batchingColor,I6.instancing=X6.instancing,I6.instancingColor=X6.instancingColor,I6.instancingMorph=X6.instancingMorph,I6.skinning=X6.skinning,I6.morphTargets=X6.morphTargets,I6.morphNormals=X6.morphNormals,I6.morphColors=X6.morphColors,I6.morphTargetsCount=X6.morphTargetsCount,I6.numClippingPlanes=X6.numClippingPlanes,I6.numIntersection=X6.numClipIntersection,I6.vertexAlphas=X6.vertexAlphas,I6.vertexTangents=X6.vertexTangents,I6.toneMapping=X6.toneMapping}function h7(u,X6,I6,C6,O6){if(X6.isScene!==!0)X6=F6;l6.resetTextureUnits();let e6=X6.fog,W7=C6.isMeshStandardMaterial||C6.isMeshLambertMaterial||C6.isMeshPhongMaterial?X6.environment:null,D7=y===null?k.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:c7.workingColorSpace,L7=C6.isMeshStandardMaterial||C6.isMeshLambertMaterial&&!C6.envMap||C6.isMeshPhongMaterial&&!C6.envMap,H7=$7.get(C6.envMap||W7,L7),w7=C6.vertexColors===!0&&!!I6.attributes.color&&I6.attributes.color.itemSize===4,x7=!!I6.attributes.tangent&&(!!C6.normalMap||C6.anisotropy>0),t=!!I6.morphAttributes.position,k6=!!I6.morphAttributes.normal,c6=!!I6.morphAttributes.color,Y7=k5;if(C6.toneMapped){if(y===null||y.isXRRenderTarget===!0)Y7=k.toneMapping}let r6=I6.morphAttributes.position||I6.morphAttributes.normal||I6.morphAttributes.color,J7=r6!==void 0?r6.length:0,X7=Z6.get(C6),b7=A.state.lights;if(c===!0){if($6===!0||u!==v){let G3=u===v&&C6.id===o;Q6.setState(C6,u,G3)}}let F7=!1,o7=!1;if(C6.version===X7.__version){if(X7.needsLights&&X7.lightsStateVersion!==b7.state.version)F7=!0;else if(O6.isBatchedMesh&&X7.batching===!1)F7=!0;else if(!O6.isBatchedMesh&&X7.batching===!0)F7=!0;else if(O6.isBatchedMesh&&X7.batchingColor===!0&&O6._colorsTexture===null)F7=!0;else if(O6.isBatchedMesh&&X7.batchingColor===!1&&O6._colorsTexture!==null)F7=!0;else if(O6.isInstancedMesh&&X7.instancing===!1)F7=!0;else if(!O6.isInstancedMesh&&X7.instancing===!0)F7=!0;else if(O6.isSkinnedMesh&&X7.skinning===!1)F7=!0;else if(!O6.isSkinnedMesh&&X7.skinning===!0)F7=!0;else if(O6.isInstancedMesh&&X7.instancingColor===!0&&O6.instanceColor===null)F7=!0;else if(O6.isInstancedMesh&&X7.instancingColor===!1&&O6.instanceColor!==null)F7=!0;else if(O6.isInstancedMesh&&X7.instancingMorph===!0&&O6.morphTexture===null)F7=!0;else if(O6.isInstancedMesh&&X7.instancingMorph===!1&&O6.morphTexture!==null)F7=!0;else if(X7.envMap!==H7)F7=!0;else if(C6.fog===!0&&X7.fog!==e6)F7=!0;else if(X7.numClippingPlanes!==void 0&&(X7.numClippingPlanes!==Q6.numPlanes||X7.numIntersection!==Q6.numIntersection))F7=!0;else if(X7.vertexAlphas!==w7)F7=!0;else if(X7.vertexTangents!==x7)F7=!0;else if(X7.morphTargets!==t)F7=!0;else if(X7.morphNormals!==k6)F7=!0;else if(X7.morphColors!==c6)F7=!0;else if(X7.morphTargetsCount!==J7)F7=!0;else if(X7.numLightProbeGrids!==m7(A.state.lightProbeGridArray))F7=!0;else if(X7.outputColorSpace!==D7||X7.toneMapping!==Y7)o7=!0}else F7=!0,X7.__version=C6.version;let r7=X7.currentProgram;if(F7===!0||o7===!0){if(r7=o7===!0?d6(C6,X6,O6,D7,Y7):p7(C6,X6,O6),I&&C6.isNodeMaterial)I.onUpdateProgram(C6,r7,X7)}let D5=!1,j7=!1,t7=!1,R7=r7.getUniforms(),J3=X7.uniforms;if(D6.useProgram(r7.program))D5=!0,j7=!0,t7=!0;if(C6.id!==o)o=C6.id,j7=!0;if(D5||v!==u){if(D6.buffers.depth.getReversed()&&u.reversedDepth!==!0)u._reversedDepth=!0,u.updateProjectionMatrix();R7.setValue(m,"projectionMatrix",u.projectionMatrix),R7.setValue(m,"viewMatrix",u.matrixWorldInverse);let z3=R7.map.cameraPosition;if(z3!==void 0)z3.setValue(m,e.setFromMatrixPosition(u.matrixWorld));if(v6.logarithmicDepthBuffer)R7.setValue(m,"logDepthBufFC",2/(Math.log(u.far+1)/Math.LN2));if(C6.isMeshPhongMaterial||C6.isMeshToonMaterial||C6.isMeshLambertMaterial||C6.isMeshBasicMaterial||C6.isMeshStandardMaterial||C6.isShaderMaterial)R7.setValue(m,"isOrthographic",u.isOrthographicCamera===!0);if(v!==u)v=u,j7=!0,t7=!0}if(X7.needsLights){if(b7.state.sunShadowMap.length>0)R7.setValue(m,"sunShadowMap",b7.state.sunShadowMap,l6);if(b7.state.directionalShadowMap.length>0)R7.setValue(m,"directionalShadowMap",b7.state.directionalShadowMap,l6);if(b7.state.spotShadowMap.length>0)R7.setValue(m,"spotShadowMap",b7.state.spotShadowMap,l6);if(b7.state.pointShadowMap.length>0)R7.setValue(m,"pointShadowMap",b7.state.pointShadowMap,l6)}if(O6.isSkinnedMesh){R7.setOptional(m,O6,"bindMatrix"),R7.setOptional(m,O6,"bindMatrixInverse");let G3=O6.skeleton;if(G3){if(G3.boneTexture===null)G3.computeBoneTexture();R7.setValue(m,"boneTexture",G3.boneTexture,l6)}}if(O6.isBatchedMesh){if(R7.setOptional(m,O6,"batchingTexture"),R7.setValue(m,"batchingTexture",O6._matricesTexture,l6),R7.setOptional(m,O6,"batchingIdTexture"),R7.setValue(m,"batchingIdTexture",O6._indirectTexture,l6),R7.setOptional(m,O6,"batchingColorTexture"),O6._colorsTexture!==null)R7.setValue(m,"batchingColorTexture",O6._colorsTexture,l6)}let U5=I6.morphAttributes;if(U5.position!==void 0||U5.normal!==void 0||U5.color!==void 0)s.update(O6,I6,r7);if(j7||X7.receiveShadow!==O6.receiveShadow)X7.receiveShadow=O6.receiveShadow,R7.setValue(m,"receiveShadow",O6.receiveShadow);if((C6.isMeshStandardMaterial||C6.isMeshLambertMaterial||C6.isMeshPhongMaterial)&&C6.envMap===null&&X6.environment!==null)J3.envMapIntensity.value=X6.environmentIntensity;if(J3.dfgLUT!==void 0)J3.dfgLUT.value=GW();if(j7){if(R7.setValue(m,"toneMappingExposure",k.toneMappingExposure),X7.needsLights)D3(J3,t7);if(e6&&C6.fog===!0)J6.refreshFogUniforms(J3,e6);if(J6.refreshMaterialUniforms(J3,C6,U6,N6,A.state.transmissionRenderTarget[u.id]),X7.needsLights&&X7.numLightProbeGrids>0){let G3=F,z3=0;for(let j5 of A.state.lightProbeGridArray){if(j5.texture===null)continue;G3.textures[z3]=j5.texture,G3.min[z3]=j5.boundingBox.min,G3.max[z3]=j5.boundingBox.max,G3.resolution[z3]=j5.resolution,z3++}for(let j5 in G3)G3[j5].length=z3;J3.probesSH.value=G3.textures,J3.probesMin.value=G3.min,J3.probesMax.value=G3.max,J3.probesResolution.value=G3.resolution}JD.upload(m,C7(X7),J3,l6)}if(C6.isShaderMaterial&&C6.uniformsNeedUpdate===!0)JD.upload(m,C7(X7),J3,l6),C6.uniformsNeedUpdate=!1;if(C6.isSpriteMaterial)R7.setValue(m,"center",O6.center);if(R7.setValue(m,"modelViewMatrix",O6.modelViewMatrix),R7.setValue(m,"normalMatrix",O6.normalMatrix),R7.setValue(m,"modelMatrix",O6.matrixWorld),C6.uniformsGroups!==void 0){let G3=C6.uniformsGroups;for(let z3=0,j5=G3.length;z3<j5;z3++){let jX=G3[z3];b6.update(jX,r7),b6.bind(jX,r7)}}return r7}function D3(u,X6){u.ambientLightColor.needsUpdate=X6,u.lightProbe.needsUpdate=X6,u.sunLights.needsUpdate=X6,u.sunLightShadows.needsUpdate=X6,u.directionalLights.needsUpdate=X6,u.directionalLightShadows.needsUpdate=X6,u.pointLights.needsUpdate=X6,u.pointLightShadows.needsUpdate=X6,u.spotLights.needsUpdate=X6,u.spotLightShadows.needsUpdate=X6,u.rectAreaLights.needsUpdate=X6,u.hemisphereLights.needsUpdate=X6}function Z3(u){return u.isMeshLambertMaterial||u.isMeshToonMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isShadowMaterial||u.isShaderMaterial&&u.lights===!0}this.getActiveCubeFace=function(){return f},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(u,X6,I6){let C6=Z6.get(u);if(C6.__autoAllocateDepthBuffer=u.resolveDepthBuffer===!1,C6.__autoAllocateDepthBuffer===!1)C6.__useRenderToTexture=!1;Z6.get(u.texture).__webglTexture=X6,Z6.get(u.depthTexture).__webglTexture=C6.__autoAllocateDepthBuffer?void 0:I6,C6.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(u,X6){let I6=Z6.get(u);I6.__webglFramebuffer=X6,I6.__useDefaultFramebuffer=X6===void 0},this.setRenderTarget=function(u,X6=0,I6=0){y=u,f=X6,T=I6;let C6=null,O6=!1,e6=!1;if(u){let D7=Z6.get(u);if(D7.__useDefaultFramebuffer!==void 0){D6.bindFramebuffer(m.FRAMEBUFFER,D7.__webglFramebuffer),p.copy(u.viewport),l.copy(u.scissor),x=u.scissorTest,D6.viewport(p),D6.scissor(l),D6.setScissorTest(x),o=-1;return}else if(D7.__webglFramebuffer===void 0)l6.setupRenderTarget(u);else if(D7.__hasExternalTextures)l6.rebindTextures(u,Z6.get(u.texture).__webglTexture,Z6.get(u.depthTexture).__webglTexture);else if(u.depthBuffer){let w7=u.depthTexture;if(D7.__boundDepthTexture!==w7){if(w7!==null&&Z6.has(w7)&&(u.width!==w7.image.width||u.height!==w7.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");l6.setupDepthRenderbuffer(u)}}let L7=u.texture;if(L7.isData3DTexture||L7.isDataArrayTexture||L7.isCompressedArrayTexture)e6=!0;let H7=Z6.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget){if(Array.isArray(H7[X6]))C6=H7[X6][I6];else C6=H7[X6];O6=!0}else if(u.samples>0&&l6.useMultisampledRTT(u)===!1)C6=Z6.get(u).__webglMultisampledFramebuffer;else if(Array.isArray(H7))C6=H7[I6];else C6=H7;p.copy(u.viewport),l.copy(u.scissor),x=u.scissorTest}else p.copy(E6).multiplyScalar(U6).floor(),l.copy(g6).multiplyScalar(U6).floor(),x=S6;if(I6!==0)C6=w;if(D6.bindFramebuffer(m.FRAMEBUFFER,C6))D6.drawBuffers(u,C6);if(D6.viewport(p),D6.scissor(l),D6.setScissorTest(x),O6){let D7=Z6.get(u.texture);m.framebufferTexture2D(m.FRAMEBUFFER,m.COLOR_ATTACHMENT0,m.TEXTURE_CUBE_MAP_POSITIVE_X+X6,D7.__webglTexture,I6)}else if(e6){let D7=X6;for(let L7=0;L7<u.textures.length;L7++){let H7=Z6.get(u.textures[L7]);m.framebufferTextureLayer(m.FRAMEBUFFER,m.COLOR_ATTACHMENT0+L7,H7.__webglTexture,I6,D7)}}else if(u!==null&&I6!==0){let D7=Z6.get(u.texture);m.framebufferTexture2D(m.FRAMEBUFFER,m.COLOR_ATTACHMENT0,m.TEXTURE_2D,D7.__webglTexture,I6)}o=-1};function m3(u){let X6=Z6.get(u);if(X6.__readFormat!==u.format||X6.__readType!==u.type)X6.__readFormat=u.format,X6.__readType=u.type,X6.__formatReadable=v6.textureFormatReadable(u.format),X6.__typeReadable=v6.textureTypeReadable(u.type);return X6}if(this.readRenderTargetPixels=function(u,X6,I6,C6,O6,e6,W7,D7=0){if(!(u&&u.isWebGLRenderTarget)){T7("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let L7=Z6.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&W7!==void 0){if(L7=L7[W7],Array.isArray(L7))L7=L7[0]}if(L7){D6.bindFramebuffer(m.FRAMEBUFFER,L7);try{let H7=u.textures[D7],w7=H7.format,x7=H7.type;if(u.textures.length>1)m.readBuffer(m.COLOR_ATTACHMENT0+D7);let t=m3(H7);if(t.__formatReadable===!1){T7("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(t.__typeReadable===!1){T7("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(X6>=0&&X6<=u.width-C6&&(I6>=0&&I6<=u.height-O6))m.readPixels(X6,I6,C6,O6,W6.convert(w7),W6.convert(x7),e6)}finally{let H7=y!==null?Z6.get(y).__webglFramebuffer:null;D6.bindFramebuffer(m.FRAMEBUFFER,H7)}}},this.readRenderTargetPixelsAsync=async function(u,X6,I6,C6,O6,e6,W7,D7=0){if(!(u&&u.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let L7=Z6.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&W7!==void 0){if(L7=L7[W7],Array.isArray(L7))L7=L7[0]}if(L7)if(X6>=0&&X6<=u.width-C6&&(I6>=0&&I6<=u.height-O6)){D6.bindFramebuffer(m.FRAMEBUFFER,L7);let H7=u.textures[D7],w7=H7.format,x7=H7.type;if(u.textures.length>1)m.readBuffer(m.COLOR_ATTACHMENT0+D7);let t=m3(H7);if(t.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(t.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let k6=m.createBuffer();m.bindBuffer(m.PIXEL_PACK_BUFFER,k6),m.bufferData(m.PIXEL_PACK_BUFFER,e6.byteLength,m.STREAM_READ),m.readPixels(X6,I6,C6,O6,W6.convert(w7),W6.convert(x7),0),m.bindBuffer(m.PIXEL_PACK_BUFFER,null);let c6=y!==null?Z6.get(y).__webglFramebuffer:null;D6.bindFramebuffer(m.FRAMEBUFFER,c6);let Y7=m.fenceSync(m.SYNC_GPU_COMMANDS_COMPLETE,0);return m.flush(),await N8(m,Y7,4),m.bindBuffer(m.PIXEL_PACK_BUFFER,k6),m.getBufferSubData(m.PIXEL_PACK_BUFFER,0,e6),m.bindBuffer(m.PIXEL_PACK_BUFFER,null),m.deleteBuffer(k6),m.deleteSync(Y7),e6}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(u,X6=null,I6=0){let C6=Math.pow(2,-I6),O6=Math.floor(u.image.width*C6),e6=Math.floor(u.image.height*C6),W7=X6!==null?X6.x:0,D7=X6!==null?X6.y:0;l6.setTexture2D(u,0),m.copyTexSubImage2D(m.TEXTURE_2D,I6,0,0,W7,D7,O6,e6),D6.unbindTexture()},this.copyTextureToTexture=function(u,X6,I6=null,C6=null,O6=0,e6=0){let W7,D7,L7,H7,w7,x7,t,k6,c6,Y7=u.isCompressedTexture?u.mipmaps[e6]:u.image;if(I6!==null)W7=I6.max.x-I6.min.x,D7=I6.max.y-I6.min.y,L7=I6.isBox3?I6.max.z-I6.min.z:1,H7=I6.min.x,w7=I6.min.y,x7=I6.isBox3?I6.min.z:0;else{let R7=Math.pow(2,-O6);if(W7=Math.floor(Y7.width*R7),D7=Math.floor(Y7.height*R7),u.isDataArrayTexture)L7=Y7.depth;else if(u.isData3DTexture)L7=Math.floor(Y7.depth*R7);else L7=1;H7=0,w7=0,x7=0}if(C6!==null)t=C6.x,k6=C6.y,c6=C6.z;else t=0,k6=0,c6=0;let r6=W6.convert(X6.format),J7=W6.convert(X6.type),X7;if(X6.isData3DTexture)l6.setTexture3D(X6,0),X7=m.TEXTURE_3D;else if(X6.isDataArrayTexture||X6.isCompressedArrayTexture)l6.setTexture2DArray(X6,0),X7=m.TEXTURE_2D_ARRAY;else l6.setTexture2D(X6,0),X7=m.TEXTURE_2D;D6.activeTexture(m.TEXTURE0),D6.pixelStorei(m.UNPACK_FLIP_Y_WEBGL,X6.flipY),D6.pixelStorei(m.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X6.premultiplyAlpha),D6.pixelStorei(m.UNPACK_ALIGNMENT,X6.unpackAlignment);let b7=D6.getParameter(m.UNPACK_ROW_LENGTH),F7=D6.getParameter(m.UNPACK_IMAGE_HEIGHT),o7=D6.getParameter(m.UNPACK_SKIP_PIXELS),r7=D6.getParameter(m.UNPACK_SKIP_ROWS),D5=D6.getParameter(m.UNPACK_SKIP_IMAGES);D6.pixelStorei(m.UNPACK_ROW_LENGTH,Y7.width),D6.pixelStorei(m.UNPACK_IMAGE_HEIGHT,Y7.height),D6.pixelStorei(m.UNPACK_SKIP_PIXELS,H7),D6.pixelStorei(m.UNPACK_SKIP_ROWS,w7),D6.pixelStorei(m.UNPACK_SKIP_IMAGES,x7);let j7=u.isDataArrayTexture||u.isData3DTexture,t7=X6.isDataArrayTexture||X6.isData3DTexture;if(u.isDepthTexture){let R7=Z6.get(u),J3=Z6.get(X6),U5=Z6.get(R7.__renderTarget),G3=Z6.get(J3.__renderTarget);D6.bindFramebuffer(m.READ_FRAMEBUFFER,U5.__webglFramebuffer),D6.bindFramebuffer(m.DRAW_FRAMEBUFFER,G3.__webglFramebuffer);for(let z3=0;z3<L7;z3++){if(j7)m.framebufferTextureLayer(m.READ_FRAMEBUFFER,m.COLOR_ATTACHMENT0,Z6.get(u).__webglTexture,O6,x7+z3),m.framebufferTextureLayer(m.DRAW_FRAMEBUFFER,m.COLOR_ATTACHMENT0,Z6.get(X6).__webglTexture,e6,c6+z3);m.blitFramebuffer(H7,w7,H7+W7,w7+D7,t,k6,t+W7,k6+D7,m.DEPTH_BUFFER_BIT,m.NEAREST)}D6.bindFramebuffer(m.READ_FRAMEBUFFER,null),D6.bindFramebuffer(m.DRAW_FRAMEBUFFER,null)}else if(O6!==0||u.isRenderTargetTexture||Z6.has(u)){let R7=Z6.get(u),J3=Z6.get(X6);D6.bindFramebuffer(m.READ_FRAMEBUFFER,V),D6.bindFramebuffer(m.DRAW_FRAMEBUFFER,z);for(let U5=0;U5<L7;U5++){if(j7)m.framebufferTextureLayer(m.READ_FRAMEBUFFER,m.COLOR_ATTACHMENT0,R7.__webglTexture,O6,x7+U5);else m.framebufferTexture2D(m.READ_FRAMEBUFFER,m.COLOR_ATTACHMENT0,m.TEXTURE_2D,R7.__webglTexture,O6);if(t7)m.framebufferTextureLayer(m.DRAW_FRAMEBUFFER,m.COLOR_ATTACHMENT0,J3.__webglTexture,e6,c6+U5);else m.framebufferTexture2D(m.DRAW_FRAMEBUFFER,m.COLOR_ATTACHMENT0,m.TEXTURE_2D,J3.__webglTexture,e6);if(O6!==0)m.blitFramebuffer(H7,w7,H7+W7,w7+D7,t,k6,t+W7,k6+D7,m.COLOR_BUFFER_BIT,m.NEAREST);else if(t7)m.copyTexSubImage3D(X7,e6,t,k6,c6+U5,H7,w7,W7,D7);else m.copyTexSubImage2D(X7,e6,t,k6,H7,w7,W7,D7)}D6.bindFramebuffer(m.READ_FRAMEBUFFER,null),D6.bindFramebuffer(m.DRAW_FRAMEBUFFER,null)}else if(t7)if(u.isDataTexture||u.isData3DTexture)m.texSubImage3D(X7,e6,t,k6,c6,W7,D7,L7,r6,J7,Y7.data);else if(X6.isCompressedArrayTexture)m.compressedTexSubImage3D(X7,e6,t,k6,c6,W7,D7,L7,r6,Y7.data);else m.texSubImage3D(X7,e6,t,k6,c6,W7,D7,L7,r6,J7,Y7);else if(u.isDataTexture)m.texSubImage2D(m.TEXTURE_2D,e6,t,k6,W7,D7,r6,J7,Y7.data);else if(u.isCompressedTexture)m.compressedTexSubImage2D(m.TEXTURE_2D,e6,t,k6,Y7.width,Y7.height,r6,Y7.data);else m.texSubImage2D(m.TEXTURE_2D,e6,t,k6,W7,D7,r6,J7,Y7);if(D6.pixelStorei(m.UNPACK_ROW_LENGTH,b7),D6.pixelStorei(m.UNPACK_IMAGE_HEIGHT,F7),D6.pixelStorei(m.UNPACK_SKIP_PIXELS,o7),D6.pixelStorei(m.UNPACK_SKIP_ROWS,r7),D6.pixelStorei(m.UNPACK_SKIP_IMAGES,D5),e6===0&&X6.generateMipmaps===!0&&X6.mipmapsAutoUpdate===!0)m.generateMipmap(X7);D6.unbindTexture()},this.initRenderTarget=function(u){if(Z6.get(u).__webglFramebuffer===void 0)l6.setupRenderTarget(u)},this.initTexture=function(u){if(u.isCubeTexture)l6.setTextureCube(u,0);else if(u.isData3DTexture)l6.setTexture3D(u,0);else if(u.isDataArrayTexture||u.isCompressedArrayTexture)l6.setTexture2DArray(u,0);else l6.setTexture2D(u,0);D6.unbindTexture()},this.resetState=function(){f=0,T=0,y=null,D6.reset(),f6.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return RY}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(D){this._outputColorSpace=D;let $=this.getContext();$.drawingBufferColorSpace=c7._getDrawingBufferColorSpace(D),$.unpackColorSpace=c7._getUnpackColorSpace()}}var h3={sim:{hz:60,maxSteps:8},world:{sunAzimuthDeg:24,sunElevationDeg:9,defaultSpot:"goldenHour"},camera:{fov:55,near:0.1,far:2000},render:{exposure:1,toneMapping:"aces"},debug:{warmupFrames:30}},oY={low:{tier:"low",dprCap:1.25,antialias:!1,shadows:!0,shadowMapSize:1024,waterGrid:128,maxParticles:600,post:!1,bloom:!1},medium:{tier:"medium",dprCap:1.5,antialias:!1,shadows:!0,shadowMapSize:1024,waterGrid:192,maxParticles:1500,post:!0,bloom:!0},high:{tier:"high",dprCap:2,antialias:!0,shadows:!0,shadowMapSize:2048,waterGrid:256,maxParticles:3000,post:!0,bloom:!0}};function $1(){if(typeof navigator>"u")return"high";let D=navigator.userAgent,$=navigator.maxTouchPoints>0,Y=/iPhone|iPod/.test(D),X=/iPad/.test(D)||/Macintosh/.test(D)&&navigator.maxTouchPoints>1;if(Y)return(typeof screen<"u"?Math.max(screen.width,screen.height):844)<800?"low":"medium";if(X)return"medium";if($||/Android|Mobile/i.test(D)){let N=navigator.deviceMemory,K=navigator.hardwareConcurrency||4;return N!==void 0&&N<4||K<=4?"low":"medium"}return"high"}function c5(){let D=h3.world.sunAzimuthDeg*Math.PI/180,$=h3.world.sunElevationDeg*Math.PI/180;return{x:Math.sin(D)*Math.cos($),y:Math.sin($),z:Math.cos(D)*Math.cos($)}}function Q3(D){let $=D>>>0||2654435769;return()=>{$=$+1831565813>>>0;let Y=$;return Y=Math.imul(Y^Y>>>15,Y|1),Y^=Y+Math.imul(Y^Y>>>7,Y|61),((Y^Y>>>14)>>>0)/4294967296}}var V6=(D,$,Y)=>D<$?$:D>Y?Y:D,y7=(D,$,Y)=>D+($-D)*Y,m6=(D,$,Y)=>{let X=V6((Y-D)/($-D),0,1);return X*X*(3-2*X)},EW=(D=0,$=0)=>({x:D,y:$}),w3=(D=0,$=0,Y=0)=>({x:D,y:$,z:Y}),QD=()=>({x:0,y:0,z:0,w:1});function WD(D,$=QD()){return $.x=0,$.y=Math.sin(D/2),$.z=0,$.w=Math.cos(D/2),$}function E2(D,$,Y,X=QD()){let N=Math.cos(D/2),K=Math.sin(D/2),M=Math.cos($/2),J=Math.sin($/2),L=Math.cos(Y/2),Q=Math.sin(Y/2);return X.w=N*M*L+K*J*Q,X.x=N*J*L+K*M*Q,X.y=K*M*L-N*J*Q,X.z=N*M*Q-K*J*L,X}function Y1(D,$,Y,X){return X.x=D.x+($.x-D.x)*Y,X.y=D.y+($.y-D.y)*Y,X.z=D.z+($.z-D.z)*Y,X}function X1(D,$,Y,X){let K=D.x*$.x+D.y*$.y+D.z*$.z+D.w*$.w<0?-1:1;X.x=D.x+($.x*K-D.x)*Y,X.y=D.y+($.y*K-D.y)*Y,X.z=D.z+($.z*K-D.z)*Y,X.w=D.w+($.w*K-D.w)*Y;let M=Math.hypot(X.x,X.y,X.z,X.w)||1;return X.x/=M,X.y/=M,X.z/=M,X.w/=M,X}function x2(){return{count:0,front:null,back:null,center:EW(0.5,0.6),spread:0,angle:0}}function sY(D,$="state"){if(typeof D==="number")return Number.isFinite(D)?null:$;if(D&&typeof D==="object")for(let[Y,X]of Object.entries(D)){let N=sY(X,`${$}.${Y}`);if(N)return N}return null}function N1(D,$,Y,X){X.t=D.t+($.t-D.t)*Y,X.tick=$.tick,X.run=$.run,X.score=$.score,X.input=$.input,X.events=$.events;let N=X.board.pos,K=X.board.quat,M=X.rider.pos,J=X.rider.quat;return Object.assign(X.board,$.board),Object.assign(X.rider,$.rider),X.board.pos=Y1(D.board.pos,$.board.pos,Y,N),X.board.quat=X1(D.board.quat,$.board.quat,Y,K),X.rider.pos=Y1(D.rider.pos,$.rider.pos,Y,M),X.rider.quat=X1(D.rider.quat,$.rider.quat,Y,J),X}var HW=["menu","runup","throw","mount","skim","wave","air","wipeout","summary"],UW=["low","medium","high"],BW={runup:2,throw:6,mount:7,skim:9,wave:14,air:16,summary:24};function K1(D){let $=new URLSearchParams(D),Y=(L)=>$.get(L)==="1"||$.get(L)==="true",X=(L,Q)=>{let B=$.get(L);if(B===null||B==="")return Q;let Z=Number(B);return Number.isFinite(Z)?Z:Q},N=$.get("phase"),K=N&&HW.includes(N)?N:null,M=$.get("q"),J=M&&UW.includes(M)?M:null;return{phase:K,t:X("t",K?BW[K]??0:0),seed:Math.floor(X("seed",1)),autopilot:Y("autopilot")||Y("replaydemo"),freeze:Y("freeze"),quality:J,stats:Y("stats"),timescale:Math.max(0.05,X("timescale",1)),warmup:Math.max(0,Math.floor(X("warmup",h3.debug.warmupFrames))),nohud:Y("nohud"),adapt:$.get("adapt")==="1"||$.get("adapt")!=="0"&&!Y("freeze")&&!Y("autopilot")&&!Y("manual")&&!$.get("dpr"),dpr:$.get("dpr")?Math.max(0.5,Math.min(4,X("dpr",1))):null,manual:Y("manual"),replaydemo:Y("replaydemo"),replayName:$.get("name")??void 0}}function CW(D){window.addEventListener("error",($)=>D.push(String($.error?.stack??$.message))),window.addEventListener("unhandledrejection",($)=>D.push(`unhandledrejection: ${String($.reason?.stack??$.reason)}`))}function M1(D,$){let Y=[];CW(Y);let X={ready:!1,frame:0,get state(){return $.getState()},options:D,fps:0,errors:Y,setPhase:(N,K)=>$.setPhase(N,K),setPaused:(N)=>$.setPaused(N),renderStats:()=>$.renderStats(),nanPath:()=>sY($.getState()),phaseLog:[],advance:(N)=>$.advance?$.advance(N):Promise.resolve(),eventCounts:{}};return window.__skim=X,X}function J1(){let D=new Float32Array(240),$=new Float32Array(240),Y=new Float32Array(240),X=0,N=0,K=(J,L,Q)=>{let B=Math.min(Q,N);if(B===0)return 0;for(let W=0;W<B;W++)Y[W]=J[(X-1-W+240)%240];let Z=Y.subarray(0,B);return Z.sort(),Z[Math.min(B-1,Math.max(0,Math.round(L*(B-1))))]},M=(J,L)=>{let Q=Math.min(L,N);if(Q===0)return 0;let B=0;for(let Z=0;Z<Q;Z++)B+=J[(X-1-Z+240)%240];return B/Q};return{push(J,L){D[X]=J,$[X]=L,X=(X+1)%240,N=Math.min(N+1,240)},reset(){N=0},interval:(J,L=240)=>K(D,J,L),meanInterval:(J=240)=>M(D,J),cpu:(J,L=240)=>K($,J,L),meanCpu:(J=240)=>M($,J),count:()=>N}}var FW=20,OW=17.6,A4=[2,1.75,1.5,1.33,1.25,1.1,1];function L1(D,$){let Y=new Float32Array(60),X=0,N=0,K=D.maxDpr(),M=K,J=90,L=0,Q=0,B=300,Z=0,W=M,O=null,C=0,R=!1,G=0,E=1200,q="ok",F=()=>K>=1.5?1.25:Math.min(K,1),U=(k,j)=>{let I=k;for(let w=0;w<j;w++){let V=F();for(let z of A4)if(z<I-0.01){V=Math.max(z,F());break}I=V}return I},A=(k)=>{for(let j=A4.length-1;j>=0;j--)if(A4[j]>k+0.01)return Math.min(A4[j],K);return K},P=()=>{N=0,X=0,L=0,Q=0},H=(k)=>{M=k,D.setDpr(k),P(),J=45},_=()=>{let k=0;for(let j=0;j<N;j++)k+=Y[j];return N?k/N:0};return{enabled:$.enabled,frame(k){if(!$.enabled)return;if(k>250||k<=0)return;let j=D.maxDpr();if(Math.abs(j-K)>0.01)K=j,O=null,H(K);if(J>0){J--;return}if(Y[X]=k,X=(X+1)%Y.length,N=Math.min(N+1,Y.length),N<Y.length)return;if(G>0){G--,q="hold (not fill-bound)";return}let I=_();if(I>FW){if(Q=0,L++,Z>0){Z=0,B=Math.min(B*2,3600),H(W),q="probe undone";return}if(L<30)return;if(O===null)O=M,C=I,R=!1;else if(I<C*0.93)R=!0;if(M>F()+0.01){H(U(M,I>30?2:1)),q="dpr ↓";return}if(!R){H(O),O=null,G=E,E=Math.min(E*2,14400),q="hold (not fill-bound)";return}if(L>=90&&!$.tierPinned&&D.tier()!=="low")D.setTier(D.tier()==="high"?"medium":"low"),K=D.maxDpr(),O=null,H(K),J=120,q="tier ↓";return}if(L=0,O=null,Z>0)Z--;if(I<OW){if(Q++,Q>=B&&M<K-0.01){W=M,Z=180,H(A(M)),q="probe ↑";return}if(Z===0)q="ok"}else Q=0},reset(){P(),J=Math.max(J,60),O=null},dpr:()=>M,status:()=>$.enabled?q:"off"}}function Q1(){let D=document.createElement("div");D.id="skim-stats",D.style.cssText="position:fixed;left:calc(env(safe-area-inset-left) + 76px);top:calc(env(safe-area-inset-top) + 6px);z-index:99;font:600 12px/1.35 ui-monospace,Menlo,monospace;color:#fff;background:rgba(0,0,0,.62);padding:6px 8px;border-radius:6px;white-space:pre;pointer-events:auto;-webkit-user-select:none;user-select:none",document.body.appendChild(D);let $=!0;D.addEventListener("pointerdown",(X)=>{X.stopPropagation(),$=!$,D.style.fontSize=$?"12px":"9px"});let Y=0;return{update(X){let N=performance.now();if(N-Y<500)return;Y=N;let{stats:K,gpu:M}=X,J=M&&M.total!==void 0?`gpu ${M.total.toFixed(1)}ms (scene ${(M.scene??0).toFixed(1)} post ${(M.post??0).toFixed(1)})
`:"";D.textContent=`${X.fps.toFixed(0).padStart(3)} fps   ${X.tier.toUpperCase()}  dpr ${X.dpr.toFixed(2)}
frame p50 ${K.interval(0.5).toFixed(1)}  p95 ${K.interval(0.95).toFixed(1)}  max ${K.interval(1).toFixed(0)} ms
cpu   p50 ${K.cpu(0.5).toFixed(1)}  p95 ${K.cpu(0.95).toFixed(1)} ms
`+J+`calls ${X.calls}  tris ${(X.triangles/1000).toFixed(0)}k  tex ${X.textures}  prog ${X.programs}
${X.width}×${X.height}px  adapt: ${X.adaptive}
${X.phase}${X.extra?"  "+X.extra:""}`}}}var g2=4,M5=8,Y5=0.293,RW=14.5,qW=-5.3,P0=9.6,V4=(D,$)=>Math.sqrt(D*D+$*$)-$,aY=14,_W=37,W1=1.3,PW=6.1,AW=-12,VW=-16,IW=0.6,Z1=3.3,kW=[0.4,1,0.9,0.62,0.8,0.5],G1={morningGlass:{size:0.85,chop:0.55},goldenHour:{size:1,chop:1},southSwell:{size:1.12,chop:1.35}};function E1(D,$){let Y=G1[$]??G1.goldenHour,X=Q3(D*7919+13),N=Math.PI*2,K=[{id:0,amplitude:0.055*Y.chop,wavelength:31,phase:X()*N,dirX:0.14,dirZ:-0.99,tStart:-1e9,tEnd:1e9},{id:1,amplitude:0.04*Y.chop,wavelength:13,phase:X()*N,dirX:-0.31,dirZ:-0.95,tStart:-1e9,tEnd:1e9},{id:2,amplitude:0.026*Y.chop,wavelength:7.3,phase:X()*N,dirX:0.5,dirZ:-0.866,tStart:-1e9,tEnd:1e9},{id:3,amplitude:0.016*Y.chop,wavelength:4.1,phase:X()*N,dirX:-0.64,dirZ:-0.768,tStart:-1e9,tEnd:1e9}],M=(U,A)=>Q3((Math.imul(D|0,73856093)^Math.imul(U|0,19349663)^Math.imul(A,83492791))>>>0)(),J=(U)=>(U%6+6)%6===0,L=(U)=>-3.6-1.8*M(U,3),Q=(U)=>Math.sqrt(_W-L(U)),B=(U)=>aY+U*P0,Z=B(0)+Q(0)/Y5,W=new Map;function O(U){let A=W.get(U);if(A)return A;let P=J(U),H=J(U-1),_=((U+1)%6+6)%6,k=Math.min(1,kW[_]*(P?1:0.88+0.24*M(U,1))),j=(0.4+1.5*k*k)*Y.size*(P?0.95+0.1*M(U,2):1),I=P?L(U):-2.2-3.4*k-1.2*M(U,3),w=P?0.58+0.08*M(U,4):H?IW+0.06*M(U,4):0.4+0.3*M(U,4),V=P?26+8*M(U,5):H?VW-6*M(U,5):(M(U,5)-0.5)*150,z=Q(U)-W1*Y5,f=P?I+z*z+w*V4(V,6):20+15*j+4*M(U,6),T;if(P)T=B(U)+Q(U)/Y5;else if(H){let y=f-w*V4(AW-V,6);T=B(U-1)+W1+PW+Math.sqrt(Math.max(y-I,1))/Y5}else T=Z+U*P0+(M(U,7)-0.5)*2.4;if(A={id:U,tApex:T,height:j,size:k,peakX:V,breakZ:f,breakZMin:14+4*j,peelSlope:w,apexZ:I,oblique:P?0.0015:H?0:(M(U,8)-0.5)*0.012,phase:U===0?0:M(U,9)*N},W.size>256)W.clear();return W.set(U,A),A}let C=6,R=new Float64Array(C).fill(NaN),G=Array(C).fill([]),E=0;function q(U){for(let j=0;j<C;j++)if(R[j]===U)return G[j];let A=U+qW/Y5,P=U+RW/Y5,H=Math.floor((A-Z-8)/P0),_=Math.ceil((P-Z+8)/P0),k=[];for(let j=H;j<=_;j++){let I=O(j);if(I.tApex>A&&I.tApex<P)k.push(I)}k.sort((j,I)=>j.tApex-I.tApex);while(k.length>M5)k.pop();return R[E]=U,G[E]=k,E=(E+1)%C,k}let F=(U)=>U.tApex-Math.sqrt(U.breakZ-U.apexZ)/Y5;return{seed:D,spot:$,trains:()=>K,setWaves:q,runStart(U){let A=6*P0,P=Math.ceil((U-(aY-Z1))/A-0.000000001);return aY-Z1+P*A},nextSetIn(U){let A=Math.floor((U-Z)/P0)-1;for(let P=A;P<A+14;P++){let H=O(P);if(H.size<0.8)continue;let _=F(H);if(_>=U)return _-U}return 0}}}var TW=`
#ifndef SKIM_WATER_CHUNK
#define SKIM_WATER_CHUNK
#define WATER_MAX_TRAINS ${g2}
#define WATER_MAX_WAVES ${M5}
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
`;function H1(){let D={uWaterTime:{value:0},uTrainA:{value:Array(g2*4).fill(0)},uTrainD:{value:Array(g2*2).fill(0)},uWaveA:{value:Array(M5*4).fill(0)},uWaveB:{value:Array(M5*4).fill(0)},uWaveC:{value:Array(M5*4).fill(0)}};return{glsl:TW,uniforms:D}}var U1=9.81,u2=Y5,tY=0.55,ZD=0.08,B1=0.559,n5=(D,$,Y)=>D+($-D)*Y;function rY(D){let $=Math.exp(-Math.abs(D)),Y=$*$;return 4*Y/((1+Y)*(1+Y))}function C1(D){return Math.max(D,0)+Math.log(1+Math.exp(-Math.abs(D)))}function GD(D,$){let Y=-0.006*$+0.058*C1(-$/2)-0.0402-0.276*C1(($-24)/6);return V6(Y,-9,3)}var zW=()=>({q:0,zA:0,zc:0,d:0,zBk:0,tauB:0,sB:0,Hc:0,Hpre:0,Lf:1,Lb:1,toe:1,hump:0,film:0,u:0,fade:0,c:0});function ED(D,$,Y,X,N,K){let M=D.phase,J=u2*(D.tApex-X)+D.oblique*$,L=D.apexZ+m6(5,1.5,J)*(1.2*Math.sin(0.19*$+M)+0.6*Math.sin(0.47*$+2.3*M)),Q=Math.max(J,0),B=L+Q*Q,Z=Y-B,W=D.breakZ-D.peelSlope*V4($-D.peakX,6),O=0.5*(W+D.breakZMin+Math.sqrt((W-D.breakZMin)*(W-D.breakZMin)+4)),R=(Math.sqrt(O-L)-J)/u2,G=0.55+0.45*Math.exp(-(($-D.peakX)/70)*(($-D.peakX)/70)),E=m6(14.5,13,J),q=m6(-5.3,-4.2,J),F=0.5+0.5*m6(170,O+3,B),U=m6(0.55,1.6,R),A=n5(0.3,1,m6(L+8,O,B))*m6(L+0.5,L+7,B),P=D.height*G*E*F,H=P*n5(1,0.58,U)*A,_=m6(-7,-0.6,R),k=m6(-0.8,0.05,R),j=n5(n5(7,0.85*H+0.15,_),0.34*H+0.06,k);j=n5(j,H+0.3,U);let I=n5(9,3+1.5*H,_),w=rY(Z/(Z<0?j:I)),V=m6(0.7,1.3,R)*(1-m6(1.6,3.6,R)),z=0.16*P*A*V*rY((Z+0.9*P)/(0.7*P+0.2)),f=-0.13*H*_*(1-U)*rY((Z+1.7*j+1.6)/2.6)*m6(0.25,0.9,N),T=Math.min(1.2,0.35*(B-L)),y=J>0?B-T:L+tY*J*J,o=Y-y,p=(0.035+0.07*V6(D.height/1.4,0,1))*(J>0?1:Math.exp(0.45*J)),l=o>0?p*(1-Math.exp(-o/2)):Math.max(p*o/2,-0.3);return K.q=J,K.zA=L,K.zc=B,K.d=Z,K.zBk=O,K.tauB=R,K.sB=U,K.Hc=H,K.Hpre=P,K.Lf=j,K.Lb=I,K.toe=2*j+0.4+1.3*P*V,K.hump=H*w+z+f,K.film=n5(-0.3,l,q*E),K.u=o,K.fade=q*E,K.c=2*Q*u2,K}function F1(D){return m6(-0.5,-0.1,D.tauB)*(1-m6(1.25,1.75,D.tauB))*m6(0.2,0.45,D.Hc)}function SW(D){return n5(1.75,-0.75,m6(-0.35,0.85,D.tauB))}var O1=(D,$)=>{let Y=H1(),X=zW(),N=[],K=6,M=new Float64Array(6).fill(NaN),J=[,,,,,,].fill(N),L=0,Q=(q)=>{for(let A=0;A<6;A++)if(M[A]===q)return J[A];let F=$.setWaves?$.setWaves(q):N,U=F.length>M5?F.slice(0,M5):F;return M[L]=q,J[L]=U,L=(L+1)%6,U};function B(q,F,U,A){let P=$.trains(U),H=0;for(let _=0;_<P.length&&_<g2;_++){let k=P[_],j=2*Math.PI/k.wavelength;H+=k.amplitude*Math.sin(j*(k.dirX*q+k.dirZ*F)-Math.sqrt(U1*j)*U+k.phase)}return H*m6(0.15,1.6,A)}function Z(q,F,U){let A=GD(q,F),P=-A,H=Q(U),_=-0.3,k=0;for(let I=0;I<H.length;I++){let w=ED(H[I],q,F,U,P,X);if(w.film>_)_=w.film;k+=w.hump}let j=Math.max(B(q,F,U,P),A+_);return j+V6((j-A)/0.12,0,1)*k}function W(q,F,U){return Math.max(Z(q,F,U),GD(q,F))}function O(q,F,U,A){let P=(k,j)=>{let I=ED(q,F,0,k,1,X),w=I.zc,V=Z(F,w,k);I=ED(q,F,w,k,-GD(F,w),X);let z=F1(I),f=SW(I),T=0.78*(1-B1)*I.Hc,y=0.8*I.Lf+T+T*Math.cos(f),o=B1*I.Hc+T*Math.sin(f);return j.x=F,j.z=w-z*y,j.y=V+z*(o-I.Hc),I},H=0.02;P(U+0.02,C);let _=P(U,A.pos);return A.vel.x=0,A.vel.y=(C.y-A.pos.y)/0.02,A.vel.z=(C.z-A.pos.z)/0.02,A.waveId=q.id,A.strength=F1(_),A.whitewash=m6(0.55,1,_.tauB)*_.fade,A.crestZ=_.zc,A.height=_.Hc,A.speed=_.c,A.sinceBreak=_.tauB,A}let C={x:0,y:0,z:0},R=()=>({waveId:-1,strength:0,whitewash:0,pos:{x:0,y:0,z:0},vel:{x:0,y:0,z:0},crestZ:0,height:0,speed:0,sinceBreak:-1000});function G(q,F,U,A){let P=A??{height:0,normal:{x:0,y:1,z:0},velocity:{x:0,y:0,z:0},foam:0,breaking:0,depth:0,wetness:0,seabed:0},H=GD(q,F),_=-H,k=Q(U),j=-0.3,I=0,w=1,V=0,z=0,f=0.7*m6(-5,0.5,F),T=0,y=0,o=0,v=null,p=1e9;for(let E6=0;E6<k.length;E6++){let g6=k[E6],S6=ED(g6,q,F,U,_,X);if(S6.film>j)j=S6.film;I+=S6.hump;let y6=(Math.sqrt(Math.max(F-S6.zA,0))-S6.q)/u2,h6=S6.d>0?S6.tauB-y6:S6.tauB,c=m6(0.55,1,h6)*m6(-S6.toe,-S6.toe+0.4,S6.d)*Math.exp(-Math.max(y6,0)/4.5)*S6.fade;w*=1-c;let $6=S6.d<0?S6.toe:0.8*S6.Lb,L6=m6(-0.6,0,S6.tauB)*(1-0.6*m6(1.5,6,S6.tauB))*Math.exp(-(S6.d/$6)*(S6.d/$6))*m6(0.08,0.3,S6.Hc);if(L6>V)V=L6;let e=S6.u>0?Math.exp(-S6.u/0.7)*(S6.q>0?1:Math.exp(0.6*S6.q))*S6.fade*m6(0.4,1.4,S6.tauB):0;if(e>z)z=e;let _6=S6.q>0?m6(0,0.3,S6.u):m6(S6.zA-0.3,S6.zA+0.5,F),F6=(-Math.sqrt(Math.max(F-S6.zA,0)/tY)-S6.q)/u2,n=_6*(1-0.85*m6(0,16,F6))*S6.fade;if(n>f)f=n;let K6=Math.max(_,0.25)+Math.max(S6.hump,0);T-=S6.c*Math.min(Math.max(S6.hump,0)/K6,1.1);let m=S6.u>0?Math.exp(-S6.u/6)*S6.fade:0;if(m>o)o=m,y=S6.q>0?-S6.c:-2*tY*S6.q*u2;let H6=Math.abs(S6.d)+(S6.q>0?0:1000);if(H6<p)p=H6,v=g6}let l=Math.max(B(q,F,U,_),H+j),x=V6((l-H)/0.12,0,1),b=l+x*I,d=b-H,h=V6(d/0.02,0,1);P.height=Math.max(b,H),P.depth=d,P.seabed=H,P.breaking=d>0?V*x:0,P.foam=d>0?V6(1-w+0.5*V+0.8*z,0,1)*h:0,P.wetness=Math.max(f,h);let N6=W(q+ZD,F,U)-W(q-ZD,F,U),U6=W(q,F+ZD,U)-W(q,F-ZD,U);wW(P.normal,-N6,2*ZD,-U6);let M6=m6(0.5,0.1,_)*h;P.velocity.x=0,P.velocity.y=d>0?(W(q,F,U+0.02)-P.height)/0.02:0,P.velocity.z=d>0?n5(T*x,y*o+T*x,M6):0;let q6=P.lip??(P.lip=R());if(v)O(v,q,U,q6);else q6.waveId=-1,q6.strength=0,q6.whitewash=0,q6.sinceBreak=-1000;return P}function E(q,F){let U=Q(F),A=[];for(let P of U){let H=ED(P,q,0,F,1,X);if(H.q<=0.3||H.fade<=0)continue;let _=P.apexZ+H.q*H.q,k=(P.breakZ-_)/P.peelSlope,j=k>0?Math.sqrt((k+6)*(k+6)-36):-1,I=_<P.breakZMin+0.5;A.push({id:P.id,crestZ:H.zc,height:H.Hc,speed:H.c,breaking:m6(-0.6,0.2,H.tauB),xMin:-1e4,xMax:1e4,peakX:P.peakX,breakXMin:I?-1e4:j>=0?P.peakX-j:1,breakXMax:I?1e4:j>=0?P.peakX+j:-1,atX:q})}return A.sort((P,H)=>P.crestZ-H.crestZ),A}return{seed:D,sets:$,sample:G,heightAt:W,seabedAt:GD,waves:(q)=>E(0,q),wavesAt:E,lipAt(q,F,U,A){let P=Q(U);for(let H=0;H<P.length;H++)if(P[H].id===q)return O(P[H],F,U,A??R());return null},shader:Y,updateUniforms(q){let F=Y.uniforms;F.uWaterTime.value=q;let U=$.trains(q),A=F.uTrainA.value,P=F.uTrainD.value;for(let I=0;I<g2;I++){let w=U[I],V=w?2*Math.PI/w.wavelength:1;A[I*4+0]=w?w.amplitude:0,A[I*4+1]=V,A[I*4+2]=Math.sqrt(U1*V),A[I*4+3]=w?w.phase:0,P[I*2+0]=w?w.dirX:0,P[I*2+1]=w?w.dirZ:-1}let H=Q(q),_=F.uWaveA.value,k=F.uWaveB.value,j=F.uWaveC.value;for(let I=0;I<M5;I++){let w=H[I];_[I*4+0]=w?u2*(w.tApex-q):0,_[I*4+1]=w?w.peakX:0,_[I*4+2]=w?w.height:0,_[I*4+3]=w?w.apexZ:0,k[I*4+0]=w?w.breakZ:40,k[I*4+1]=w?w.peelSlope:0.5,k[I*4+2]=w?w.oblique:0,k[I*4+3]=w?w.phase:0,j[I*4+0]=w?w.breakZMin:20,j[I*4+1]=w?V6(w.height/1.4,0,1):0,j[I*4+2]=w?1:0,j[I*4+3]=w?(w.id%64+64)%64:0}}}};function wW(D,$,Y,X){let N=Math.hypot($,Y,X)||1;D.x=$/N,D.y=Y/N,D.z=X/N}var e7={input:{defaultAspect:1.7777777777777777,flickWindowMs:120,velWindowMs:80,staleMs:70,historyMs:320,palmPx:110,roleDy:0.07,strideMin:0.05,strideFull:0.2,reverse:0.025,strideMinMs:110,strideMaxMs:650,flickMin:0.045,flickMinSpeed:0.3,throwGuardMs:350,mountSoloMs:140,pumpBackHeldMs:110,popV:0.9,popVFull:2.6,popTravel:0.045,popCooldownMs:450,popReleaseV:0.7,popPairMs:160,tapTravel:0.03,tapMs:300,keySteerRate:5,keyFront:{x:0.5,y:0.42},keyBack:{x:0.5,y:0.72},keyThrowSpeed:2.6},control:{maxTwist:0.5,maxSlide:0.13,slideRecenter:2.2,deadzone:0.07,maxTrim:0.12,steerRate:14,spreadNeutral:0.3,spreadWide:0.55},run:{startZ:-22,jog:2.5,capSloppy:7.2,capMax:9.4,strideKick:1.3,decay:1,strideLength:4.4,autoThrowDepth:0.06,autoThrowZ:4},throw:{softSpeed:0.8,perfectSpeed:1.6,perfectAngle:0.3,digAngle:0.85,ahead:1.6,side:-0.35,perfectBoost:0.9,flatBoost:0.5,softFactor:0.72,digSpeed:2.6,bufferDist:5,wetness:0.75,chase:1.1},mount:{minTime:0.12,perfectMin:0.3,perfectMax:1.25,goodMin:-0.35,goodMax:2,reachMax:3.3,lateGrace:0.9,lateSketchy:0.25,spreadMin:0.12,spreadMax:0.8,keepPerfect:1,keepGood:0.93,keepSketchy:0.74,perfectBonus:0.7,jumpTime:0.2,jumpHeight:0.32,timeout:4},board:{g:9.81,rideHeight:0.04,maxSpeed:22,slopeGain:0.85,maxSlope:1.3,dragBase:0.24,dragQuad:0.0075,dragSlow:1.4,slowSpeed0:3.4,slowSpeed1:1.2,dragDamp:2.4,dragDry:9.5,dryDepth:0.004,dragFree:1.25,planeSpeed:3.7,sinkSpeed:1.6,sinkDepth0:0.3,sinkDepth1:1,dragSink:2.2,deepDepth0:2.15,deepDepth1:3.8,dragDeep:4.5,pushBase:0.12,pushBreak:1.5,pushLow:0.35,pushLift0:0.35,pushLift1:0.9,grip:7.5,gripFree:1.6,carveKeep:0.9,carveDrag:0.55,turnRate:2.3,turnRateFast:1.7,pivotBoost:0.45,edgeRate:9,edgeLean:0.5,trimDrag:0.25,pumpDeadband:0.015,pumpDrive:0.95,pumpMash:0.8,pumpFloat:0.55,pumpKick:1,pumpKickSlope:0.22,pumpBog:0.6,pumpFlat:0.14,pumpRhythm:0.42,pumpMashPenalty:0.12,gAir:9.2,launchMinVy:2,launchRelV:1.8,popBase:1.5,popStrength:1.2,popKeep:1,popLip:1.2,popMemory:0.3,popMaxVy:6.2,popHold:0.45,popClimbMax:4.2,popClimbDecay:11,airPitchRange:0.55,airPitchRate:7,airAssist:0.6,airPush:1.6,airYawRate:1.1,airDrag:0.02,wobbleDecay:0.6,wobbleRecover:0.25,wobbleWipe:0.45,wobbleSteerWipe:0.9,wobbleSteerTime:0.35,slamBreaking:0.7,slamClosing:6,slamSpeed:6,slamCooldown:1.6},landing:{pitchTol:0.24,yawTol:0.7,impactFree:6.5,impactScale:7,zoneWhitewash:1.6,zoneDry:0.6,perfect:0.45,good:1,sketchy:1.9,hopTime:0.4,boostPerfect:1.6,boostGood:0.6,sketchyKeep:0.78,transition:0.45},state:{waveLift:0.28,waveSlope:0.14,waveDepth:0.25,waveOff:0.7,stallSpeed:1.5,wipeoutTime:1.6,endingTime:1.25,endingSplashAt:0.5,endingStepAt:0.3,endingStep2At:0.62,restartDelay:0.25,airPhaseTime:0.7,airPhaseLate:0.85,slowMoVy0:4.6,slowMoVy1:5.8,slowMoScale:0.42,slowMoApex0:1.4,slowMoApex1:3.4},score:{perMetre:3,maxMultiplier:9,flowSpeedMin:5.5,flowSpeedFull:10,flowRate:0.17,flowDrainSpeed:4,flowDrain:0.07,flowPerfectLanding:1,flowGoodLanding:0.6,flowBonus:0.25,flowWrap:0.5,perfectThrow:100,goodThrow:40,cleanMount:100,goodMount:40,airPerMetreHigh:120,airMinHeight:0.35,landPerfect:100,landGood:55,landSketchy:20,landPerMetre:10,comboStep:0.5,wrap:300,wrapMinOut:14,wrapBack:8,wrapWaveTime:0.9,soulCarve:150,soulTime:1.4,soulLift:0.35,soulVy:0.9,soulSpeed:6,soulCooldown:3.5,storageKey:"skimline.bests.v1"},auto:{strideEvery:0.26,front:{x:0.5,y:0.42},back:{x:0.5,y:0.72},aspect:1.7777777777777777,steerGain:2.2,faceAngle:0.5,cruiseWeave:0.3,faceTime:1.1,pocketAir:5,pocketWrap:13,lineMax:0.5,minWave:0.3,airsBeforeWrap:1,wrapDepth:2,wrapSpeed:4.2,wrapZ:62,meetDepth:1.95,meetTime:4.4,meetSpeed:3.2,wrapLead:0.4,wrapMinWave:0.75,surfTheta:0.85,surfGain:2.2,surfFrac:0.5,pocketDist:4.5,pocketGain:0.03,surfFast:7.5,surfSlow:4.5,surfSlowDrop:0.25,surfMin:0.9,surfMax:4.5,surfMaxX:30,bigAirTime:0.75,ollieMax:0.65,ollieLook:0.2,airMinSpeed:6.2,homeDepth:1.55,popMinRise:0.9,popFall:0.45,popLook:0.14}};var o6=e7.board,G5=e7.control,j3=e7.landing;function E5(D){if(!Number.isFinite(D))return 0;if(D=(D+Math.PI)%(2*Math.PI),D<0)D+=2*Math.PI;return D-Math.PI}function I4(D,$,Y,X,N,K=0.4){let M=Math.sin(X)*K,J=Math.cos(X)*K;return V6((D.heightAt($+M,Y+J,N)-D.heightAt($-M,Y-J,N))/(2*K),-o6.maxSlope*2,o6.maxSlope*2)}function HD(D,$,Y,X,N,K,M=0.05){return(D.heightAt($+X*M,Y+N*M,K+M)-D.heightAt($,Y,K))/M}function m2(D,$){let{board:Y,rider:X,run:N}=D;if(N.phase==="wipeout"||N.phase==="summary")return;for(let K of D.events)if(K.type==="wipeout")return;if(X.onBoard){let K=(Math.abs(Y.edge)>0.15?-Math.sign(Y.edge):X.stance==="goofy"?-1:1)*1.8;X.vel.x=Y.vel.x*0.75+Math.cos(Y.yaw)*K,X.vel.y=2.4,X.vel.z=Y.vel.z*0.75-Math.sin(Y.yaw)*K}if(X.onBoard=!1,Y.attach==="ridden")Y.attach="free";Y.airborne=!1,Y.airTime=0,Y.pumping=!1,Y.wobble=0,D.events.push({type:"wipeout",t:D.t,pos:{...X.pos},reason:$}),D.events.push({type:"splash",t:D.t,pos:{...X.pos},vel:{x:X.vel.x*0.4,y:4,z:X.vel.z*0.4},intensity:1,kind:"wipeout"})}function jW(D){if(D.airTime<j3.hopTime)return"good";let $=D.dry?j3.zoneDry:D.whitewash?j3.zoneWhitewash:1,Y=Math.abs(D.pitchErr)/(j3.pitchTol*$)+0.5*Math.abs(D.yawErr)/(j3.yawTol*$)+Math.max(0,D.impact-j3.impactFree)/j3.impactScale;if(D.placed===0)return Y<j3.good?"sketchy":"bad";if(D.dry)return Y<j3.sketchy?"sketchy":"bad";if(Y<j3.perfect&&D.placed===2)return"perfect";if(Y<j3.good)return"good";if(Y<j3.sketchy)return"sketchy";return"bad"}var R1=(D)=>{let{water:$}=D,Y=$.sample(0,0,0),X=!1,N=0,K=0.5,M=0.6,J=0,L=0,Q=0,B=0,Z=0,W=0,O=0,C=-10,R=0,G=null,E=-10,q=!1,F=-10,U=!1,A=0.6,P=0,H=0,_=0,k=0,j=0,I=0,w=0,V=-10,z=-10,f=0,T=0;function y(){X=!1,J=0,L=Q=B=0,Z=W=O=0,C=-10,R=0,G=null,E=-10,q=!1,F=-10,U=!1,I=w=0,V=-10,z=-10,f=0,T=0}function o(x,b,d){let h=x.board;if((h.wobble??0)>o6.wobbleWipe){m2(x,d);return}h.wobble=Math.max(h.wobble??0,b)}function v(x,b){let d=x.pair,h=0;if(d.count>=2&&d.front&&d.back){if(!X||J===0)N=d.angle,K=d.center.x,M=d.center.y,X=!0;else if(J===1)N=d.angle-Z,K=d.center.x-W,M=d.center.y+O;let N6=E5(d.angle-N),U6=d.center.x-K;Z=N6,W=U6,O=M-d.center.y,K+=U6*Math.min(1,b/G5.slideRecenter);let M6=N6/G5.maxTwist+U6/G5.maxSlide;M6=Math.abs(M6)<G5.deadzone?0:(M6-Math.sign(M6)*G5.deadzone)/(1-G5.deadzone),Q=V6(M6,-1,1),B=V6((M-d.center.y)/G5.maxTrim,-1,1),h=1}else if(d.count===1)h=d.front?1:-1;else X=!1,Q=0,B=0,Z=W=O=0;if(d.steer!==void 0&&Number.isFinite(d.steer))Q=V6(d.steer,-1,1);return J=d.count,h}function p(x,b,d){let{board:h}=x,N6=x.t,U6=b.pair;h.airTime+=d;let M6=0;if(U6.count>=2&&h.attach==="ridden"){if(F=N6,!U)U=!0,A=U6.center.y,P=U6.angle;M6=V6((A-U6.center.y)/G5.maxTrim,-1,1);let n=U6.steer!==void 0?V6(U6.steer,-1,1):V6(E5(U6.angle-P)/G5.maxTwist,-1,1);h.yaw=E5(h.yaw-n*o6.airYawRate*d)}else U=!1;let q6=Math.sin(h.yaw),E6=Math.cos(h.yaw);h.vel.x+=q6*o6.airPush*M6*d,h.vel.z+=E6*o6.airPush*M6*d,h.vel.y-=o6.gAir*d;let g6=Math.max(0,1-o6.airDrag*d);h.vel.x*=g6,h.vel.z*=g6;let S6=h.pos.x,y6=h.pos.z;if(h.pos.x+=h.vel.x*d,h.pos.y+=h.vel.y*d,h.pos.z+=h.vel.z*d,h.pos.y>j)j=h.pos.y;h.speed=Math.hypot(h.vel.x,h.vel.z),x.run.distance+=h.speed*d;let h6=0.12,c=I4($,h.pos.x+h.vel.x*h6,h.pos.z+h.vel.z*h6,h.yaw,N6),$6=-Math.atan(c),L6=o6.airAssist*$6+M6*o6.airPitchRange;I+=(L6-I)*Math.min(1,o6.airPitchRate*d),w+=(0-w)*Math.min(1,6*d),h.edge*=Math.max(0,1-5*d),E2(h.yaw,I,w,h.quat);let e=$.heightAt(h.pos.x,h.pos.z,N6)+o6.rideHeight,_6=$.heightAt(S6,y6,N6-d)+o6.rideHeight,F6=d>0?V6((e-_6)/d,-15,15):0;if(h.pos.y<=e&&h.vel.y-F6<=0&&h.airTime>0.04){$.sample(h.pos.x,h.pos.z,N6,Y);let n=I4($,h.pos.x,h.pos.z,h.yaw,N6),K6=Math.abs(I- -Math.atan(n)),m=h.speed>1.5?Math.abs(E5(Math.atan2(h.vel.x,h.vel.z)-h.yaw)):0,H6=Math.max(0,F6-h.vel.y),v6=h.attach==="ridden"&&N6-F<=0.1?q?2:1:0,D6=Y.depth<=o6.dryDepth,P6=h.airTime,Z6=h.attach==="ridden"?jW({pitchErr:K6,yawErr:m,impact:H6,airTime:P6,placed:v6,dry:D6,whitewash:Y.breaking>0.5||Y.foam>0.6}):"good";h.airborne=!1,h.pos.y=e;let l6=HD($,h.pos.x,h.pos.z,h.vel.x,h.vel.z,N6),$7=V6(-l6/Math.max(h.speed,2.5),0,0.6),g=h.speed+j3.transition*H6*$7;if(Z6==="perfect")g+=j3.boostPerfect;else if(Z6==="good")g+=P6>=j3.hopTime?j3.boostGood:0;else if(Z6==="sketchy")g*=j3.sketchyKeep;g=V6(g,0,o6.maxSpeed);let S=h.speed>0.001?g/h.speed:0;h.vel.x*=S,h.vel.z*=S,h.vel.y=V6(F6,-6,6),h.speed=g,h.depth=Y.depth;let r=Math.max(0,j-_),B6=Math.hypot(h.pos.x-H,h.pos.z-k);if(h.airTime=0,z=N6,X=!1,L=Q=0,R=0,q=!1,h.attach==="ridden"){if(x.events.push({type:"land",t:N6,pos:{...h.pos},grade:Z6,airTime:P6,height:r,distance:B6}),P6>=j3.hopTime||Z6==="sketchy"||Z6==="bad")x.events.push({type:"judgement",t:N6,what:"landing",grade:Z6});if(x.events.push({type:"splash",t:N6,pos:{...h.pos},vel:{x:h.vel.x*0.3,y:2+H6*0.4,z:h.vel.z*0.3},intensity:V6(0.35+H6/8,0,1),kind:"land"}),Z6==="bad")m2(x,v6===0?"no feet down":"bad landing");else if(Z6==="sketchy")o(x,1,"lost it")}}}function l(x,b,d,h){let{board:N6}=x;N6.airborne=!0,N6.airTime=0,N6.vel.y=V6(b,0.5,o6.popMaxVy),H=N6.pos.x,_=N6.pos.y,k=N6.pos.z,j=N6.pos.y,q=!1,F=d?x.t:-10,U=!1,N6.pumping=!1,x.events.push({type:"launch",t:x.t,pos:{...N6.pos},vel:{...N6.vel}}),x.events.push({type:"splash",t:x.t,pos:{...N6.pos},vel:{x:N6.vel.x*0.35,y:2+b*0.5,z:N6.vel.z*0.35},intensity:V6(0.4+b/8+h*0.3,0,1),kind:"lip"})}return{reset(x){y(),x.board.wobble=0,H=x.board.pos.x,_=x.board.pos.y,k=x.board.pos.z,j=_},step(x,b,d){let{board:h,rider:N6}=x,U6=x.t;if(h.wobble===void 0)h.wobble=0;if(h.attach==="held"){h.pos.x=N6.pos.x-0.35,h.pos.y=N6.pos.y+0.95,h.pos.z=N6.pos.z+0.1,h.vel.x=N6.vel.x,h.vel.y=N6.vel.y,h.vel.z=N6.vel.z,h.speed=0,h.airborne=!1,h.depth=0,h.edge=0,h.pumping=!1,E2(0,-0.25,1.35,h.quat);return}if(d<=0)return;let M6=h.attach==="ridden",q6=null,E6=0;if(M6){if(!h.airborne)E6=v(b,d);for(let W6 of b.events)if(W6.type==="pumpPress"){if(h.airborne)continue;let b6=HD($,h.pos.x,h.pos.z,h.vel.x,h.vel.z,U6)/Math.max(h.speed,2.5),u6;if(b6<-o6.pumpDeadband*2)u6=0.2+o6.pumpKick*m6(0.02,o6.pumpKickSlope,-b6);else if(b6>o6.pumpDeadband*3)u6=-o6.pumpBog*m6(0.03,o6.pumpKickSlope,b6);else u6=U6-C>=o6.pumpRhythm?o6.pumpFlat:-o6.pumpMashPenalty;C=U6;let n6=Math.max(0,h.speed+u6),s6=h.speed>0.001?n6/h.speed:1;if(h.vel.x*=s6,h.vel.z*=s6,(h.wobble??0)>0)h.wobble=(h.wobble??0)*o6.wobbleRecover;if(x.events.push({type:"pump",t:U6,down:!0}),u6>0.3&&Y.depth>o6.dryDepth)x.events.push({type:"splash",t:U6,pos:{...h.pos},vel:{x:0,y:1.5,z:0},intensity:V6(u6*0.5,0,0.7),kind:"board"})}else if(W6.type==="pumpRelease"){if(!h.airborne)x.events.push({type:"pump",t:U6,down:!1})}else if(W6.type==="pop"){if(!h.airborne)q6=V6(W6.strength,0,1)}else if(W6.type==="land"){if(h.airborne)q=!0}}if(h.airborne){p(x,b,d);return}$.sample(h.pos.x,h.pos.z,U6,Y),h.depth=Y.depth;let g6=Math.max(Y.normal.y,0.25),S6=-Y.normal.x/g6,y6=-Y.normal.z/g6,h6=Math.hypot(S6,y6);if(h6>o6.maxSlope)S6*=o6.maxSlope/h6,y6*=o6.maxSlope/h6;if(!Number.isFinite(S6)||!Number.isFinite(y6))S6=y6=0;let c=h.vel.x,$6=h.vel.z,L6=Math.hypot(c,$6),e=h.wobble??0,_6=Y.depth<=o6.dryDepth;if(M6){L+=(Q-L)*Math.min(1,G5.steerRate*d);let W6=V6(L+e*0.55*Math.sin(U6*13.7),-1.2,1.2),f6=y7(o6.turnRate,o6.turnRateFast,m6(7,14,L6))*m6(0.3,3,L6)*(1+o6.pivotBoost*Math.max(0,-B));h.yaw=E5(h.yaw-W6*f6*d);let b6=V6(-W6,-1,1)*(0.35+0.65*m6(2,8,L6));if(h.edge+=(b6-h.edge)*Math.min(1,o6.edgeRate*d),h.trim+=(B-h.trim)*Math.min(1,10*d),h.pumping=E6===1&&U6-C<0.4,e>0.35&&Math.abs(Q)>o6.wobbleSteerWipe){if(f+=d,f>o6.wobbleSteerTime)m2(x,"caught a rail")}else f=0}else if(h.edge*=Math.max(0,1-5*d),h.trim*=Math.max(0,1-5*d),h.pumping=!1,L6>1){let W6=Math.atan2(c,$6);h.yaw=E5(h.yaw+E5(W6-h.yaw)*Math.min(1,2*d))}let F6=Math.sin(h.yaw),n=Math.cos(h.yaw),K6=Math.cos(h.yaw),m=-Math.sin(h.yaw),H6=-o6.g*o6.slopeGain*S6,A6=-o6.g*o6.slopeGain*y6;if(!_6){let W6=Y.velocity.x,f6=Y.velocity.z;if(!Number.isFinite(W6)||!Number.isFinite(f6))W6=f6=0;let b6=Math.hypot(W6,f6);if(b6>12)W6*=12/b6,f6*=12/b6;let u6=V6(Y.breaking,0,1),n6=c*W6+$6*f6<0,s6=n6&&Y.lip&&Y.lip.waveId>=0?m6(0.05,0.7,Y.lip.sinceBreak):1,M7=u6*(n6?y7(o6.pushLow,1,m6(o6.pushLift0,o6.pushLift1,Y.height))*s6:1);if(H6+=o6.pushBase*W6+o6.pushBreak*M7*(W6-c),A6+=o6.pushBase*f6+o6.pushBreak*M7*(f6-$6),M6&&u6>o6.slamBreaking&&U6-V>o6.slamCooldown){if((c-W6)*F6+($6-f6)*n>o6.slamClosing&&-(W6*F6+f6*n)>1.5&&L6<o6.slamSpeed&&U6-z>0.5)V=U6,c*=0.85,$6*=0.85,x.events.push({type:"splash",t:U6,pos:{...h.pos},vel:{x:W6*0.5,y:3.5,z:f6*0.5},intensity:0.9,kind:"board"}),o(x,0.7,"eaten by whitewash")}}let v6=h.vel.y,D6=V6(v6/Math.max(L6,2.5),-0.3,0.3);if(M6&&L6>1.2&&Math.abs(D6)>o6.pumpDeadband){let W6=0;if(E6===1)W6=D6<0?-o6.g*o6.pumpDrive*D6:-o6.g*o6.pumpMash*D6;else if(E6===-1)W6=o6.g*o6.slopeGain*o6.pumpFloat*D6;H6+=W6*c/L6,A6+=W6*$6/L6}c+=H6*d,$6+=A6*d;let P6=c*F6+$6*n,Z6=c*K6+$6*m,l6=Math.hypot(P6,Z6);Z6*=Math.exp(-(M6?o6.grip*(1-0.6*e):o6.gripFree)*d);let $7=Math.hypot(P6,Z6);if(M6&&$7>0.0001){let W6=($7+(l6-$7)*o6.carveKeep)/$7;P6*=W6,Z6*=W6}let g=Math.hypot(P6,Z6),S;if(_6)S=y7(o6.dragDry,o6.dragDamp,m6(0.3,0.9,Y.wetness));else S=o6.dragBase+o6.dragQuad*g*g+o6.dragSlow*m6(o6.slowSpeed0,o6.slowSpeed1,g),S+=o6.dragSink*m6(o6.sinkDepth0,o6.sinkDepth1,Y.depth)*m6(o6.planeSpeed,o6.sinkSpeed,g),S+=o6.dragDeep*m6(o6.deepDepth0,o6.deepDepth1,-Y.seabed);if(M6)S+=o6.carveDrag*h.edge*h.edge+1.2*e,S+=o6.trimDrag*(h.trim<0?-h.trim:-h.trim*m6(4,9,g));else S+=o6.dragFree;if(g>0.00001){let W6=Math.max(0,1-Math.max(S,0)*d/g);P6*=W6,Z6*=W6,g*=W6}if(g>o6.maxSpeed)P6*=o6.maxSpeed/g,Z6*=o6.maxSpeed/g,g=o6.maxSpeed;if(c=P6*F6+Z6*K6,$6=P6*n+Z6*m,!Number.isFinite(c)||!Number.isFinite($6))c=$6=g=0;let r=h.pos.x+c*d,B6=h.pos.z+$6*d,J6=$.heightAt(r,B6,U6)+o6.rideHeight,T6=V6((J6-h.pos.y)/d,-15,15),z6=h.vel.y;h.vel.x=c,h.vel.z=$6,h.speed=g;let Q6=h.attach==="ridden",Y6=Q6&&g>3&&x.run.phase!=="mount"&&z6>o6.launchMinVy&&z6-o6.gAir*d-T6>o6.launchRelV;if(q6!==null)G=q6,E=U6;let w6=V6(Y.breaking,0,1),s=0;if(G!==null&&Q6)if(U6-E>o6.popHold)G=null;else{let W6=e>0.5?0.5:1,f6=V6(R,0,o6.popClimbMax);s=Math.min((o6.popBase+o6.popStrength*G)*W6+o6.popKeep*f6+o6.popLip*w6*m6(0.5,2.5,f6),o6.popMaxVy);let b6=T6<s-0.3;for(let u6=1;b6&&u6<=4;u6++){let n6=0.07*u6;b6=$.heightAt(r+c*n6,B6+$6*n6,U6+n6)+o6.rideHeight<J6+s*n6-0.5*o6.gAir*n6*n6}q6=b6?G:null}else q6=null;if(Q6&&(q6!==null||Y6)){let W6=z6;if(q6!==null||G!==null)W6=Math.max(s,Y6?z6:0);G=null,h.pos.x=r,h.pos.z=B6,l(x,W6,b.pair.count>=2,w6),h.pos.y=Math.max(J6,h.pos.y+h.vel.y*d),j=h.pos.y,I=-Math.atan(S6*F6+y6*n),x.run.distance+=g*d;return}h.pos.x=r,h.pos.y=J6,h.pos.z=B6,h.vel.y=y7(z6,T6,0.6),R=Math.max(h.vel.y,R-o6.popClimbDecay*d);let R6=-Math.atan(S6*F6+y6*n)+h.trim*0.05,G6=Math.atan(S6*K6+y6*m)*0.85-h.edge*o6.edgeLean+e*0.2*Math.sin(U6*17.3);if(I+=(R6-I)*Math.min(1,18*d),w+=(G6-w)*Math.min(1,18*d),E2(h.yaw,I,w,h.quat),e>0)h.wobble=Math.max(0,e-o6.wobbleDecay*(1+0.5*m6(G5.spreadNeutral,G5.spreadWide,b.pair.spread))*d);if(Q6){if(x.run.distance+=g*d,g>x.run.topSpeed)x.run.topSpeed=g;if(T-=d,T<=0&&!_6&&g>4&&Math.abs(h.edge)>0.3){T=0.2;let W6=h.edge>0?1:-1;x.events.push({type:"splash",t:U6,pos:{x:h.pos.x+K6*0.25*W6,y:h.pos.y,z:h.pos.z+m*0.25*W6},vel:{x:-K6*W6*g*0.35,y:1.2+g*0.12,z:-m*W6*g*0.35},intensity:V6(Math.abs(h.edge)*m6(4,11,g),0,0.8),kind:"rail"})}}}}};var V7=e7.auto,k4=e7.control,T4=e7.mount,eY=e7.throw,A0=e7.board,q1=(D)=>{let{water:$}=D,Y=x2(),X=$.sample(0,0,0),N=(V7.back.y-V7.front.y)/2,K=(V7.front.x+V7.back.x)/2,M=(V7.front.y+V7.back.y)/2,J=-1,L=-1,Q="left",B=-10,Z=!1,W=0,O=0,C=0,R=0,G="out",E=1,q=0,F=0,U=0,A=0,P=0,H=!1,_=0,k=0,j=!1,I=-10,w=-10,V=!1;function z(){L=-1,Q="left",B=-10,Z=!1,W=0,O=0,C=0,R=0,G="out",E=1,F=U=A=0,P=0,H=!1,_=0,k=0,j=!1,I=w=-10,V=!1}let f=(v,p,l,x)=>({id:v,x:p,y:l,vx:0,vy:0,startX:p,startY:l,startT:x,force:0.5});function T(v){let p=C,l=Math.sin(p)*N/V7.aspect,x=Math.cos(p)*N,b=M+R;if(Y.count=W,Y.front=W===2?f(1,K+l,b-x,v):null,Y.back=W>=1?f(2,K-l,b+x,v):null,W===2)Y.center.x=K,Y.center.y=b,Y.spread=N*2,Y.angle=p;else if(W===1)Y.center.x=K-l,Y.center.y=b+x}function y(v,p,l){let x=$.heightAt(v,p,l),b=x;for(let h=1;h<=16;h+=1)b=Math.min(b,$.heightAt(v,p-h,l));let d=b+V7.surfFrac*(x-b);for(let h=0.25;h<=16;h+=0.25)if($.heightAt(v,p-h,l)<=d)return h;return 3}function o(v,p){let l=v.board,x=null;for(let b of p){if(b.height<V7.minWave||b.crestZ<l.pos.z+0.5||l.pos.x<b.xMin||l.pos.x>b.xMax)continue;let d=(b.crestZ-l.pos.z)/Math.max(l.vel.z+b.speed,1);if(!x||d<x.tMeet)x={w:b,tMeet:d}}return x}return{kind:"autopilot",poll(v,p){let l=[],{run:x,board:b,rider:d}=p;if(x.runTime<J)z();J=x.runTime;let h=b.attach==="ridden"&&(x.phase==="throw"||x.phase==="mount"||x.phase==="skim"||x.phase==="wave"||x.phase==="air");if(x.phase==="runup"){if(W=0,v-L>=V7.strideEvery)L=v,Q=Q==="left"?"right":"left",l.push({type:"stride",t:v,foot:Q,strength:1,rhythm:1});if($.sample(d.pos.x+eY.side,d.pos.z+eY.ahead+0.4,v,X),(X.depth>0.004||X.wetness>=eY.wetness)&&v-B>0.6)B=v,l.push({type:"throwFlick",t:v,speed:2.4,angle:0,vx:0,vy:-2.4})}else if(x.phase==="throw"&&!h){let N6=b.pos.z-d.pos.z,U6=(T4.perfectMin+T4.perfectMax)/2;if(!Z&&x.phaseTime>=T4.minTime+0.02&&N6<=U6+0.25&&N6>=T4.perfectMin+0.05)Z=!0,W=2,C=0,R=0,O=3,T(v),l.push({type:"mountPlace",t:v,front:{x:Y.front.x,y:Y.front.y},back:{x:Y.back.x,y:Y.back.y}})}else if(h&&b.airborne){if(!j)V=!1,W=0;if(!V&&b.airTime>0.12&&b.vel.y<1.2)V=!0,W=2,C=0,R=0,O=1,T(v),l.push({type:"land",t:v,front:{x:Y.front.x,y:Y.front.y},back:{x:Y.back.x,y:Y.back.y}});else if(V&&O<=0){let U6=I4($,b.pos.x+b.vel.x*0.12,b.pos.z+b.vel.z*0.12,b.yaw,v),M6=V6((1-A0.airAssist)*-Math.atan(U6)/A0.airPitchRange,-1,1);R+=V6(-M6*k4.maxTrim-R,-0.008333333333333333,0.008333333333333333)}}else if(h){if(j){for(let n of p.events)if(n.type==="land"&&(n.airTime??0)>=V7.bigAirTime)P+=1;C=0,R=0,O=2,W=2,_=0}if(W===0)W=2,C=0,R=0,O=2;let N6=b.speed,U6=-$.seabedAt(b.pos.x,b.pos.z),M6=$.wavesAt?$.wavesAt(b.pos.x,v):$.waves(v);$.sample(b.pos.x,b.pos.z,v,X);let q6=X.breaking,E6=G==="out"?o(p,M6):null,g6=E6?b.pos.z+Math.max(b.vel.z,0)*E6.tMeet:0,S6=E6!==null&&-$.seabedAt(b.pos.x,g6)<V7.meetDepth&&E6.tMeet<V7.meetTime&&N6-0.55*E6.tMeet>V7.meetSpeed;if(G==="out"){let n=E6!==null&&N6-0.55*E6.tMeet<V7.airMinSpeed&&-$.seabedAt(b.pos.x,g6)>1.1,K6=P>=V7.airsBeforeWrap||n;if(H=K6&&(E6===null||E6.w.height>=V7.wrapMinWave),U6>V7.wrapDepth||b.pos.z>V7.wrapZ||P>=1&&!S6||U6>V7.homeDepth&&!S6||N6<V7.wrapSpeed&&b.pos.z>10&&x.phase!=="mount"&&(!E6||E6.tMeet>0.8))G="home",E=b.pos.x>0?-1:1;else if(E6&&K6&&S6&&E6.w.height>=V7.wrapMinWave){let m=E6.w.peakX;E=m!==void 0?b.pos.x>=m?1:-1:b.pos.x>0?-1:1;let H6=A0.turnRate*0.85,A6=E6.w.crestZ-y(b.pos.x,E6.w.crestZ,v)-b.pos.z,v6=N6/H6+E6.w.speed*(Math.PI/2/H6)+V7.wrapLead;if(A6<=v6)G="turn",q=E6.w.id,F=0,U=0,A=0}}let y6=G==="turn"||G==="surf"?M6.find((n)=>n.id===q)??null:null;if((G==="turn"||G==="surf")&&!y6)G="home";let h6,c=0;if(G==="home")if(h6=Math.PI,Math.abs(E5(h6-b.yaw))>1.2)c=E;else h6=E5(Math.PI+0.22*Math.sin(x.runTime*1.6)*(b.depth>0.12?1:0));else if(G==="turn"&&y6)if(h6=E*(Math.PI-V7.surfTheta),Math.abs(E5(h6-b.yaw))>0.3)c=E;else G="surf";else if(G==="surf"&&y6){let n=(b.pos.y-A0.rideHeight)/Math.max(y6.height,0.3),K6=y6.breakXMin??1,m=y6.breakXMax??-1,H6=K6<=m?E>0?m:K6:y6.peakX??b.pos.x-E*V7.pocketDist,A6=E*(b.pos.x-H6),v6=V7.surfFrac+V6((A6-V7.pocketDist)*V7.pocketGain,-0.2,0.1)-V7.surfSlowDrop*V6((V7.surfFast-N6)/(V7.surfFast-V7.surfSlow),0,1),D6=V6(V7.surfTheta+V7.surfGain*(v6-n),0.15,1.45);if(h6=E*(Math.PI-D6),F+=0.016666666666666666,U=y6.crestZ<b.pos.z-0.3||n<0.08?U+0.016666666666666666:0,U>0.6)G="home";A=n>0.82&&N6<y6.speed+1.2?A+0.016666666666666666:0}else if(E6&&E6.tMeet<V7.faceTime)if(H)h6=E*0.35;else{let n=E6.w.breakXMin??1,K6=E6.w.breakXMax??-1,m=E6.w.peakX;h6=(n<=K6&&b.pos.x>n-1&&b.pos.x<K6+1?b.pos.x-n<K6-b.pos.x?-1:1:m!==void 0?b.pos.x>=m?1:-1:(E6.w.id+p.run.seed)%2===0?1:-1)*V7.faceAngle}else if(E6&&E6.w.peakX!==void 0&&E6.w.height>=V7.wrapMinWave&&E6.tMeet<6){let n=($.wavesAt?$.wavesAt(b.pos.x,v+E6.tMeet):M6).find((P6)=>P6.id===E6.w.id)??E6.w,K6=E6.w.peakX,m=b.pos.x>=K6?1:-1,H6=n.breakXMin??1,A6=n.breakXMax??-1,D6=(H6<=A6?m>0?A6:H6:K6)+m*(H?V7.pocketWrap:V7.pocketAir);h6=V6(Math.atan2(D6-b.pos.x,Math.max(g6-b.pos.z,4)),-V7.lineMax,V7.lineMax)}else h6=V7.cruiseWeave*Math.sin(x.runTime*1.25+p.run.seed);let $6=c!==0?-c:V6(-V7.steerGain*E5(h6-b.yaw),-1,1);if((b.wobble??0)>0.3)$6*=0.5;let L6=HD($,b.pos.x,b.pos.z,b.vel.x,b.vel.z,v),e=L6/Math.max(N6,2.5),_6=W===2;if(W===2&&e>0.05&&v-I>0.12)_6=!1;else if(W===1&&e<0.02&&v-w>0.1)_6=!0;if(W===2&&Math.abs(e)<0.02&&v-I>A0.pumpRhythm+0.2&&N6>2.5&&N6<9&&O<=0&&c===0)_6=!1;if((b.wobble??0)>0.2&&W===2&&v-I>0.15)_6=!1;if(W===1&&(b.wobble??0)>0.2&&v-w>0.08)_6=!0;if(x.phase==="mount"||O>0)_6=W===2;if(c!==0&&Math.abs(C-$6*k4.maxTwist)>0.05)_6=!0;if((G==="surf"||G==="turn")&&Math.abs(C-$6*k4.maxTwist)>0.08)_6=!0;let F6=!1;if(G==="out"&&N6>4.5&&O<=0&&!(H&&E6!==null&&E6.tMeet<2)){if(L6>_)_=L6;let n=V7.popLook,K6=b.pos.x+b.vel.x*n,m=b.pos.z+b.vel.z*n,H6=HD($,K6,m,b.vel.x,b.vel.z,v+n);if((b.pos.y-A0.rideHeight>0.3*(E6?E6.w.height:1)||b.pos.y>0.45)&&_>V7.popMinRise&&L6>0.05&&H6<V7.popFall*_)F6=!0;let v6=V7.ollieLook;if($.sample(b.pos.x+b.vel.x*v6,b.pos.z+b.vel.z*v6,v+v6,X),X.breaking>0.55&&X.height-b.pos.y<V7.ollieMax&&-X.velocity.z*Math.cos(b.yaw)>1.2&&q6<0.5)F6=!0;if(L6<=0){if(k+=0.016666666666666666,k>0.25)_=0}else k=0}else _=0;if(G==="surf"&&y6&&F>V7.surfMin&&O<=0){if(q6>0.3||y6.breaking>0.9&&F>1.6||F>V7.surfMax||U6<0.4||Math.abs(b.pos.x)>V7.surfMaxX||A>0.5)F6=!0,G="home"}if(F6)l.push({type:"pop",t:v,strength:1}),W=0,_=0;else if(_6&&W===1)W=2,I=v,l.push({type:"pumpPress",t:v});else if(!_6&&W===2)W=1,w=v,l.push({type:"pumpRelease",t:v});if(W===2&&O<=0){let n=$6*k4.maxTwist;C+=V6(n-C,-0.058333333333333334,0.058333333333333334),R+=V6(0-R,-0.005,0.005)}}else W=0;if(O>0)O--;if(j=h&&b.airborne,W===0)Y.count=0,Y.front=Y.back=null;else T(v);return{pair:Y,events:l}},dispose(){}}};var i5=e7.run,i3=e7.throw,v3=e7.mount,DX=i5.startZ;function vW(D,$){let Y=Math.abs($);if(Y>i3.digAngle)return"noseDig";if(D<i3.softSpeed)return"soft";if(D>=i3.perfectSpeed&&Y<=i3.perfectAngle)return"perfect";return"flat"}function fW(D,$,Y){if(D>v3.reachMax)return null;let X;if($>v3.lateSketchy)X="sketchy";else if(D>=v3.perfectMin&&D<=v3.perfectMax)X="perfect";else if(D>=v3.goodMin&&D<=v3.goodMax)X="good";else X="sketchy";if(Y<v3.spreadMin||Y>v3.spreadMax)X=X==="perfect"?"good":"sketchy";return X}var _1=(D)=>{let{water:$}=D,Y=$.sample(0,0,0),X=0.6,N=null,K=null,M=0,J=-1,L=0,Q=0,B=!1,Z=0;function W(){Z=0,X=0.6,N=null,K=null,M=0,J=-1,B=!1}function O(G,E,q){for(let F=0;F<=12;F+=0.5)if($.sample(G,E+F,q,Y),Y.depth>0.004||Y.wetness>=i3.wetness)return F;return 1/0}function C(G,E,q,F){let{board:U,rider:A}=G;K=q,Z=E,U.attach="free",U.airborne=!1,U.pos.x=A.pos.x+i3.side,U.pos.z=A.pos.z+(q==="soft"?i3.ahead*0.75:i3.ahead),U.pos.y=$.heightAt(U.pos.x,U.pos.z,G.t)+e7.board.rideHeight;let P=q==="perfect"?E+i3.perfectBoost:q==="flat"?E+i3.flatBoost:q==="soft"?E*i3.softFactor:i3.digSpeed,H=q==="perfect"?0:V6(-F*0.3,-0.22,0.22);U.yaw=H,U.speed=P,U.vel.x=Math.sin(H)*P,U.vel.y=0,U.vel.z=Math.cos(H)*P,U.edge=0,U.trim=0;let _=q==="perfect"?"perfect":q==="flat"?"good":q==="soft"?"sketchy":"bad";G.events.push({type:"judgement",t:G.t,what:"throw",grade:_}),G.events.push({type:"splash",t:G.t,pos:{...U.pos},vel:{x:0,y:1.2,z:P*0.3},intensity:q==="noseDig"?0.9:0.45,kind:"board"})}function R(G,E){if(G.rider.pose!==E)G.rider.pose=E,G.rider.poseTime=0}return{reset:W,step(G,E,q){let{rider:F,board:U,run:A}=G;F.poseTime+=q;let P=G.t;if(!F.onBoard&&(A.phase==="runup"||A.phase==="throw")){let H=F.vel.z;for(let _ of E.events)if(_.type==="stride"&&A.phase==="runup"){X=y7(X,V6(_.rhythm,0,1),0.45);let k=y7(i5.capSloppy,i5.capMax,X);if(H<k)H=Math.min(k,H+i5.strideKick*V6(_.strength,0,1)*(0.55+0.45*_.rhythm))}else if(_.type==="throwFlick"&&A.phase==="runup"&&U.attach==="held")N=_;else if(_.type==="mountPlace"&&A.phase==="throw"&&U.attach==="free"&&A.phaseTime>=v3.minTime&&K!=="noseDig"){let k=U.pos.z-F.pos.z,j=Math.hypot((_.front.x-_.back.x)*e7.input.defaultAspect,_.front.y-_.back.y),I=fW(k,M,j);if(I){U.attach="ridden";let w=I==="perfect"?v3.keepPerfect:I==="good"?v3.keepGood:v3.keepSketchy,V=Math.max(U.speed,0.5*(U.speed+H))*w+(I==="perfect"?v3.perfectBonus:0),z=U.speed>0.001?V/U.speed:0;if(U.vel.x*=z,U.vel.z*=z,U.speed=V,I!=="sketchy")U.yaw*=0.3,U.vel.x=Math.sin(U.yaw)*V,U.vel.z=Math.cos(U.yaw)*V;if(F.onBoard=!0,J=0,L=F.pos.x-U.pos.x,Q=F.pos.z-U.pos.z,R(G,I==="sketchy"?"stumble":"jumpOn"),I==="sketchy")U.wobble=Math.max(U.wobble??0,0.4);G.events.push({type:"judgement",t:P,what:"mount",grade:I}),G.events.push({type:"splash",t:P,pos:{...U.pos},vel:{x:0,y:2,z:V*0.45},intensity:I==="perfect"?0.75:0.55,kind:"board"})}}if(!F.onBoard)if(A.phase==="runup"){if(H=Math.max(i5.jog,H-i5.decay*q),U.attach==="held"){if(N){let _=O(F.pos.x+i3.side,F.pos.z+i3.ahead,P);if(_<=0)C(G,H,vW(N.speed,N.angle),N.angle),N=null,R(G,"throw");else if(_>i3.bufferDist)N=null}if(U.attach==="held")if($.sample(F.pos.x,F.pos.z,P,Y),Y.depth>i5.autoThrowDepth||F.pos.z>i5.autoThrowZ)C(G,H,"soft",0),R(G,"throw");else R(G,"run")}}else{if(F.pose==="throw"&&F.poseTime>0.22)R(G,"run");let _=U.pos.z-F.pos.z;if(K==="noseDig"){if(_<0.5)m2(G,"nose dig")}else{if(Z<=0)Z=H;if(H=Math.min(H+6*q,Math.max(H,Z+i3.chase)),_<v3.perfectMin){if(H=Math.min(H,Math.max(U.speed+(_-0.1)*4,0)),M+=q,M>v3.lateGrace||U.speed<1.2)m2(G,"missed the board")}if(A.phaseTime>v3.timeout)m2(G,"missed the board")}}if(!F.onBoard&&G.run.phase!=="wipeout"&&!G.events.some((_)=>_.type==="wipeout")){F.vel.x=0,F.vel.y=0,F.vel.z=H;let _=F.stride;if(F.stride=(F.stride+H*q/i5.strideLength)%1,Math.floor(_*2)!==Math.floor(F.stride*2)){let k=F.stride<0.5?"left":"right";if(G.events.push({type:"footstep",t:P,foot:k,pos:{...F.pos}}),$.sample(F.pos.x,F.pos.z,P,Y),Y.depth>0.01)G.events.push({type:"splash",t:P,pos:{...F.pos},vel:{x:0,y:1.5,z:H*0.3},intensity:V6(0.2+Y.depth*2,0,0.6),kind:"board"})}F.pos.z+=H*q,F.pos.y=$.seabedAt(F.pos.x,F.pos.z),WD(0,F.quat),F.crouch=F.pose==="throw"?0.45:0.1,F.lean=0}}if(F.onBoard){let H=0,_=0,k=0;if(J>=0){J+=q;let z=V6(J/v3.jumpTime,0,1),f=1-m6(0,1,z);if(H=L*f,k=Q*f,_=v3.jumpHeight*Math.sin(Math.PI*z),z>=1)J=-1}F.pos.x=U.pos.x+H,F.pos.y=U.pos.y+_,F.pos.z=U.pos.z+k,F.vel.x=U.vel.x,F.vel.y=U.vel.y,F.vel.z=U.vel.z,WD(U.yaw,F.quat),F.lean=U.edge;let j=U.wobble??0,I=A.wrapped===!0&&U.depth<0.12&&U.vel.z<0;if(A.phase==="summary"||I)R(G,"glide");else if(U.airborne)R(G,"air");else if(F.pose==="air")R(G,j>0.5?"stumble":"land");else if((F.pose==="jumpOn"||F.pose==="land")&&F.poseTime<0.4);else if(j>0.3)R(G,"stumble");else if(F.pose==="stumble"&&F.poseTime<0.3);else if(Math.abs(U.edge)>0.35)R(G,"carve");else R(G,U.pumping?"pump":"ride");let w=G.input.count===1&&G.input.front===null,V=F.pose==="pump"?0.78:F.pose==="air"?0.6:F.pose==="jumpOn"||F.pose==="land"?0.85:F.pose==="stumble"?0.55:F.pose==="glide"?0.15:F.pose==="carve"?0.5:w?0.15:0.35;F.crouch+=(V-F.crouch)*V6(q*10,0,1)}else if(A.phase==="wipeout"||A.phase==="summary"||A.ending){if(A.phase==="wipeout")R(G,"wipeout");if(!B)B=!0,J=-1;let H=Math.max($.heightAt(F.pos.x,F.pos.z,P),$.seabedAt(F.pos.x,F.pos.z));if(F.vel.y-=9.8*q,F.pos.x+=F.vel.x*q,F.pos.y+=F.vel.y*q,F.pos.z+=F.vel.z*q,F.pos.y<=H){F.pos.y=H,F.vel.y=0;let _=Math.max(0,1-3.5*q);F.vel.x*=_,F.vel.z*=_}F.crouch+=(0.7-F.crouch)*V6(q*8,0,1),F.lean*=Math.max(0,1-4*q)}}}};var n7=e7.score;function V1(){try{return typeof localStorage<"u"?localStorage:null}catch{return null}}function P1(){let D={score:0,distance:0,airTime:0,airHeight:0};try{let $=V1()?.getItem(n7.storageKey);if(!$)return D;let Y=JSON.parse($);for(let X of Object.keys(D)){let N=Y[X];if(typeof N==="number"&&Number.isFinite(N)&&N>0)D[X]=N}}catch{}return D}function yW(D){try{V1()?.setItem(n7.storageKey,JSON.stringify(D))}catch{}}function V0(D,$){D.flow+=$;while(D.flow>=1&&D.multiplier<n7.maxMultiplier)D.flow-=1,D.multiplier+=1;if(D.multiplier>=n7.maxMultiplier&&D.flow>1)D.flow=1;if(D.flow<0)D.flow=0}function z4(D){D.multiplier=1,D.flow=0,D.combo=0}function A1(D,$,Y,X){let N=D==="perfect"?n7.landPerfect:D==="good"?n7.landGood:D==="sketchy"?n7.landSketchy:0;if(D==="bad")return 0;if(D==="sketchy")return N;return Math.round((N*(1+$)+n7.landPerMetre*Y)*(1+n7.comboStep*Math.max(0,X-1)))}function I1(D){let $=P1(),Y=0,X=!0,N=0,K=0,M=1,J=0,L=0,Q=0,B=0,Z=0;return{stats:()=>({bestAirHeight:N,bestAirTime:K,maxMultiplier:M,previousBest:$.score}),commit(W){let O={score:Math.max($.score,W.score.total),distance:Math.max($.distance,W.run.distance),airTime:Math.max($.airTime,K),airHeight:Math.max($.airHeight,N)};yW(O)},reset(W){if($=P1(),$.score>W.score.best)W.score.best=$.score;Y=W.board.pos.y,X=!0,N=0,K=0,M=W.score.multiplier,J=0,L=0,Q=0,B=0,Z=0},step(W,O,C){let{score:R,board:G,run:E}=W,q=W.t,F=(_,k,j,I)=>{let w=Math.round(k);if(_==="distance")R.distancePoints+=w;else R.trickPoints+=w;W.events.push({type:"score",t:q,kind:_,points:w,label:j,grade:I})},U=G.attach==="ridden";if(U){R.distancePoints+=G.speed*C*n7.perMetre*R.multiplier;let _=n7.flowRate*m6(n7.flowSpeedMin,n7.flowSpeedFull,G.speed);if(_>0)V0(R,_*C);else if(G.speed<n7.flowDrainSpeed&&!G.airborne)V0(R,-n7.flowDrain*C)}let A=!1,P=W.events.length;for(let _=0;_<P;_++){let k=W.events[_];if(k.type==="judgement"){if(k.what==="throw")if(k.grade==="perfect")F("perfectThrow",n7.perfectThrow,"PERFECT THROW!",k.grade),V0(R,n7.flowBonus);else if(k.grade==="good")F("goodThrow",n7.goodThrow,"GOOD THROW",k.grade);else if(k.grade==="sketchy")F("stumble",0,"SOFT THROW",k.grade);else F("wipeout",0,"NOSE DIG!",k.grade);else if(k.what==="mount")if(k.grade==="perfect")F("cleanMount",n7.cleanMount,"CLEAN MOUNT!",k.grade),V0(R,n7.flowBonus);else if(k.grade==="good")F("sloppyMount",n7.goodMount,"GOOD MOUNT",k.grade);else F("stumble",0,"STUMBLE!",k.grade),z4(R)}else if(k.type==="launch")Y=k.pos.y,X=!1;else if(k.type==="land"){A=!0,X=!0;let j=k.airTime??0;if(j>K)K=j;if((k.height??0)>N)N=k.height??0;if(j<e7.landing.hopTime&&k.grade!=="sketchy"&&k.grade!=="bad")continue;if(k.grade==="perfect"||k.grade==="good")R.combo+=1,V0(R,k.grade==="perfect"?n7.flowPerfectLanding:n7.flowGoodLanding),F("cleanLanding",A1(k.grade,j,k.distance??0,R.combo),k.grade==="perfect"?"CLEAN LANDING!":"LANDED",k.grade);else if(k.grade==="sketchy")z4(R),F("sketchyLanding",A1(k.grade,j,0,1),"SKETCHY!",k.grade)}else if(k.type==="wipeout")z4(R)}if(U&&G.airborne&&!X&&G.vel.y<=0){X=!0;let _=G.pos.y-Y;if(_>N)N=_;if(_>=n7.airMinHeight)F("air",n7.airPerMetreHigh*_,_>=1.6?"BIG AIR!":"AIR!")}let H=G.wobble??0;if(U&&!A&&H>Z+0.3&&E.phase!=="throw"&&E.phase!=="mount")z4(R),F("stumble",0,"WOBBLE!","sketchy");if(Z=H,U&&!G.airborne){if(G.pos.z>J)J=G.pos.z;if(!E.wrapped&&J>=n7.wrapMinOut&&G.vel.z<-1.5){if(E.phase==="wave")L+=C;if(L>=n7.wrapWaveTime&&G.pos.z<=J-n7.wrapBack)E.wrapped=!0,V0(R,n7.flowWrap),F("wrap",n7.wrap,"WRAP!","perfect")}if(E.phase==="wave"&&G.pos.y>n7.soulLift&&Math.abs(G.vel.y)<n7.soulVy&&G.speed>n7.soulSpeed){if(Q+=C,Q>=n7.soulTime&&q>=B)B=q+n7.soulCooldown,Q=0,F("soulCarve",n7.soulCarve,"SOUL CARVE!","perfect")}else Q=Math.max(0,Q-2*C)}if(R.multiplier>M)M=R.multiplier;if(R.total=Math.round(R.distancePoints+R.trickPoints),R.total>R.best)R.best=R.total}}}var B3=e7.state,$X=e7.board.rideHeight;function k1(D,$){return{t:0,tick:0,timeScale:1,run:{phase:"menu",phaseTime:0,runTime:0,seed:D,spot:$,distance:0,topSpeed:0,airs:0,summary:null,wrapped:!1},board:{pos:w3(),vel:w3(),quat:QD(),speed:0,yaw:0,edge:0,trim:0,pumping:!1,airborne:!1,airTime:0,depth:0,attach:"held",wobble:0},rider:{pos:w3(),vel:w3(),quat:QD(),pose:"idle",poseTime:0,crouch:0,lean:0,stride:0,onBoard:!1,stance:"regular"},score:{total:0,distancePoints:0,trickPoints:0,multiplier:1,flow:0,combo:0,best:0},input:x2(),events:[]}}var T1=(D)=>{let{water:$}=D,Y=k1(D.seed,D.spot),X=_1(D),N=R1(D),K=I1(D),M=[X,N,K],J=$.sample(0,0,0),L={pair:x2(),events:[]},Q=0,B=0,Z=0,W="",O=0,C=!1,R=!1,G=null,E=0,q=new Map,F=[],U=null;function A(T){let y=Y.run.phase;if(y===T)return;Y.run.phase=T,Y.run.phaseTime=0,Y.events.push({type:"phase",t:Y.t,from:y,to:T})}function P(){let T=K.stats();return{distance:Y.run.distance,topSpeed:Y.run.topSpeed,airs:Y.run.airs,bestAirTime:Math.max(Q,U?0:T.bestAirTime),trickPoints:Y.score.trickPoints,bonuses:F.slice(),total:Y.score.total,newBest:Y.score.total>O&&Y.score.total>0,bestAirHeight:U?U.bestAirHeight:T.bestAirHeight,maxMultiplier:U?U.maxMultiplier:T.maxMultiplier,previousBest:O,endReason:W}}function H(){let T=Y.score.best,y=Y.t,o=Y.tick;Object.assign(Y,k1(Y.run.seed,Y.run.spot)),Y.t=y,Y.tick=o,Y.score.best=T,Y.run.phase="runup",Y.rider.pos=w3(0,$.seabedAt(0,DX),DX),Y.rider.vel.z=e7.run.jog,Y.rider.pose="run",Q=0,B=0,Z=0,W="",C=!1,U=null,F.length=0;for(let v of M)v.reset(Y);O=Math.max(Y.score.best,K.stats().previousBest),N.step(Y,L,0)}function _(){let T=Y.board;if(T.depth<B3.waveDepth)return!1;if(T.pos.y-$X>B3.waveLift)return!0;return $.sample(T.pos.x,T.pos.z,Y.t,J),Math.hypot(J.normal.x,J.normal.z)/Math.max(J.normal.y,0.2)>B3.waveSlope}function k(){let T=Y.rider.pos.x,y=$.wavesAt?$.wavesAt(T,Y.t):$.waves(Y.t);for(let o of y){let v=q.get(o.id)??!1,p=o.breaking>0.5;if(p&&!v&&o.height>0.2&&o.crestZ>4)Y.events.push({type:"waveBreak",t:Y.t,pos:{x:T,y:$.heightAt(T,o.crestZ,Y.t),z:o.crestZ},size:o.height});q.set(o.id,p)}if(q.size>64)q.clear()}function j(T,y=!0){let{run:o,rider:v,board:p}=Y;if(W=T,o.ending={reason:T,time:0},v.onBoard){let x=Math.sin(p.yaw),b=Math.cos(p.yaw),d=v.stance==="goofy"?-1:1;if(T==="sank")v.vel.x=p.vel.x*0.5+b*d*1,v.vel.y=1.6,v.vel.z=p.vel.z*0.5-x*d*1;else{let h=T==="stalled"?3.4:2.2;v.vel.x=x*h-b*d*0.6,v.vel.y=0,v.vel.z=b*h+x*d*0.6}}if(v.onBoard=!1,v.pose=T==="sank"||T==="stalled"?"stumble":"glide",v.poseTime=0,p.attach==="ridden")p.attach="free";if(p.airborne=!1,p.airTime=0,p.pumping=!1,p.wobble=0,T==="sank"||T==="stalled"){let x=T==="stalled"?0.35:0.5;p.vel.x*=x,p.vel.z*=x,p.speed*=x}if(!y)return;let l=Y.t;if(T==="sank")Y.events.push({type:"score",t:l,kind:"wipeout",points:0,label:"SUNK!",grade:"bad"}),Y.events.push({type:"splash",t:l,pos:{...p.pos},vel:{x:p.vel.x*0.3,y:2.2,z:p.vel.z*0.3},intensity:0.7,kind:"board"});else if(T==="stalled")Y.events.push({type:"score",t:l,kind:"stumble",points:0,label:p.depth>0.05?"BOGGED!":"STALLED!",grade:"sketchy"}),Y.events.push({type:"splash",t:l,pos:{...p.pos},vel:{x:p.vel.x,y:1.4,z:p.vel.z},intensity:0.8,kind:"board"});else if(T==="glide-out")Y.events.push({type:"score",t:l,kind:"wrap",points:0,label:"NICE RIDE!",grade:"good"})}function I(T){let y=Y.run.ending;if(!y)return;let o=y.time;y.time+=T;let{rider:v,t:p}=Y,l=(x)=>o<x&&y.time>=x;if(y.reason==="sank"){if(l(B3.endingSplashAt)){let x={x:v.pos.x,y:$.heightAt(v.pos.x,v.pos.z,p),z:v.pos.z};Y.events.push({type:"splash",t:p,pos:x,vel:{x:v.vel.x*0.4,y:3,z:v.vel.z*0.4},intensity:0.85,kind:"wipeout"})}}else{let x=l(B3.endingStepAt);if(x||l(B3.endingStep2At)){if(Y.events.push({type:"footstep",t:p,foot:x?"right":"left",pos:{...v.pos}}),$.sample(v.pos.x,v.pos.z,p,J),J.depth>0.01)Y.events.push({type:"splash",t:p,pos:{...v.pos},vel:{x:v.vel.x*0.3,y:1.5,z:v.vel.z*0.3},intensity:V6(0.2+J.depth*2,0,0.6),kind:"board"})}}}function w(T){if(!Y.run.ending&&Y.rider.onBoard)j(T,!1);W=T,A("summary")}function V(T){let{run:y,board:o}=Y;for(let v of Y.events)if(v.type==="judgement"&&v.what==="throw"&&y.phase==="runup")A("throw");else if(v.type==="judgement"&&v.what==="mount"&&y.phase==="throw")A("mount");else if(v.type==="launch"&&y.phase!=="wipeout"&&y.phase!=="summary"){if(E=v.vel.y,2*v.vel.y/e7.board.gAir>=B3.airPhaseTime)A("air")}else if(v.type==="land"){let p=v.airTime??0;if(p>=e7.landing.hopTime)y.airs+=1;if(p>Q)Q=p;if(y.phase==="air")B=0,A(_()?"wave":"skim")}else if(v.type==="wipeout"&&y.phase!=="summary"&&y.phase!=="wipeout")W=v.reason,A("wipeout");if(o.airborne&&o.attach==="ridden"&&(y.phase==="skim"||y.phase==="wave"||y.phase==="mount")){if(o.airTime>=B3.airPhaseLate)A("air");return}switch(y.phase){case"mount":if(y.phaseTime>0.5)A("skim");break;case"skim":case"wave":{if(y.ending){if(I(T),y.ending.time>=B3.endingTime)A("summary");break}let v=_();if(y.phase==="skim"){if(v)B=0,A("wave")}else if(B=v?0:B+T,B>B3.waveOff)A("skim");if(Z=o.speed<B3.stallSpeed?Z+T:0,Z>0.2&&y.phaseTime>0.25)j(y.wrapped?"glide-out":o.depth>0.4?"sank":"stalled");break}case"wipeout":if(y.phaseTime>B3.wipeoutTime)A("summary");break;default:break}}function z(T,y){let o=$.waves(T).filter((h)=>h.height>0.2&&h.crestZ>14&&h.crestZ<110&&y>=h.xMin&&y<=h.xMax),v=o.find((h)=>h.crestZ>22)??o[0]??null,p=v?v.crestZ:35,l=-1/0,x=p;for(let h=-6;h<=6;h+=0.25){let N6=$.heightAt(y,x+h,T);if(N6>l)l=N6,p=x+h}let b=p-3,d=-1/0;for(let h=0.6;h<=9;h+=0.2){let N6=p-h,U6=($.heightAt(y,N6+0.3,T)-$.heightAt(y,N6-0.3,T))/0.6,M6=$.heightAt(y,N6,T),q6=U6+(M6>0.35*l?0.05:0);if(q6>d)d=q6,b=N6}return{crestZ:p,faceZ:b,crestH:l}}let f={state:Y,step(T,y){if(Y.events.length=0,Y.t+=T,Y.tick+=1,Y.run.phaseTime+=T,Y.run.phase!=="summary"&&Y.run.phase!=="menu")Y.run.runTime+=T;if(Y.input=y.pair,Y.run.phase==="menu"){if(G!==null)Y.t=G;else if($.sets.runStart)Y.t=$.sets.runStart(Y.t);H(),Y.events.push({type:"reset",t:Y.t,reason:"restart"},{type:"phase",t:Y.t,from:"menu",to:"runup"})}let o=y.events.some((d)=>d.type==="tap");if(Y.run.phase==="summary"){if(N.step(Y,L,T),X.step(Y,L,T),I(T),Y.run.phaseTime>B3.restartDelay&&o)f.restart();return}if(Y.run.ending)y=L;if(Y.run.phase==="wipeout"&&Y.run.phaseTime>B3.restartDelay&&o){f.restart();return}X.step(Y,y,T);let v=Y.board.pos.x,p=Y.board.pos.y,l=Y.board.pos.z;if(N.step(Y,y,T),Y.rider.onBoard)Y.rider.pos.x+=Y.board.pos.x-v,Y.rider.pos.y+=Y.board.pos.y-p,Y.rider.pos.z+=Y.board.pos.z-l;V(T),k(),K.step(Y,y,T);for(let d of Y.events)if(d.type==="score"&&d.kind!=="distance"&&d.points>0)F.push({label:d.label,points:d.points});if(Y.run.phase==="summary"){if(Y.run.summary=P(),!C&&!R)K.commit(Y)}let x=1,b=Y.board;if(b.airborne&&b.attach==="ridden"&&Y.run.phase==="air"){let d=V6((E-B3.slowMoVy0)/(B3.slowMoVy1-B3.slowMoVy0),0,1),h=1-V6((Math.abs(b.vel.y)-B3.slowMoApex0)/(B3.slowMoApex1-B3.slowMoApex0),0,1);x=1-(1-B3.slowMoScale)*d*h*h*(3-2*h)}if(Y.timeScale+=(x-Y.timeScale)*Math.min(1,T*14),Math.abs(Y.timeScale-1)<0.002)Y.timeScale=1},restart(T,y){if(T!==void 0)Y.run.seed=T;if(y!==void 0)G=y!==null&&Number.isFinite(y)?y:null;let o=Y.run.phase;if(G!==null)Y.t=G;else if($.sets.runStart)Y.t=$.sets.runStart(Y.t);H(),Y.events.push({type:"reset",t:Y.t,reason:"restart"},{type:"phase",t:Y.t,from:o,to:"runup"})},setReplay(T){R=T},applyCheckpoint(T){let{board:y,rider:o,run:v,score:p}=Y;if(v.phase==="menu")return 0;let l=v.phase!==T.phase||y.attach!==T.attach||o.onBoard!==T.onBoard||y.airborne!==T.airborne,x=(N6,U6,M6)=>Math.abs(Math.round(N6*M6)-U6),b=x(y.yaw,T.yaw,1e4);if(b>31416)b=62832-b;let d=Math.max(x(y.pos.x,T.bx,100),x(y.pos.y,T.by,100),x(y.pos.z,T.bz,100),x(y.vel.x,T.vx,100),x(y.vel.y,T.vy,100),x(y.vel.z,T.vz,100),b);if(!T.onBoard)d=Math.max(d,x(o.pos.x,T.rx,100),x(o.pos.z,T.rz,100),x(o.vel.z,T.rv,100));let h=0;if(l||d>2){if(h=l?2:1,l){if(v.phase==="summary"||v.phase==="wipeout")v.summary=null,o.pose=T.onBoard?"ride":"run",o.poseTime=0;if(y.attach=T.attach,y.airborne=T.airborne,o.onBoard=T.onBoard,T.onBoard)v.ending=null;A(T.phase)}let N6=T.bx/100-y.pos.x,U6=T.by/100-y.pos.y,M6=T.bz/100-y.pos.z;if(y.attach!=="held")y.pos.x+=N6,y.pos.y+=U6,y.pos.z+=M6,y.vel.x=T.vx/100,y.vel.y=T.vy/100,y.vel.z=T.vz/100,y.yaw=T.yaw/1e4,y.speed=Math.hypot(y.vel.x,y.vel.z);if(T.onBoard)o.pos.x+=N6,o.pos.y+=U6,o.pos.z+=M6;else o.pos.x=T.rx/100,o.pos.z=T.rz/100,o.pos.y=$.seabedAt(o.pos.x,o.pos.z),o.vel.z=T.rv/100;if(l){if(N.reset(Y),T.onBoard)X.reset(Y)}}if(v.airs!==T.airs||p.total!==T.total||v.wrapped===!0!==T.wrapped){if(h===0)h=1;v.airs=T.airs,v.wrapped=T.wrapped,p.trickPoints+=T.total-p.total,p.total=T.total}if(Math.abs(v.distance*100-T.dist)>50)v.distance=T.dist/100;return h},endReplay(T){if(Y.run.phase!=="summary")w(W||"replay"),Y.board.airborne=!1;let y=Y.run.summary??P();Y.run.summary={...y,total:T.total,distance:T.distance,airs:T.airs,bestAirTime:T.bestAirTime,topSpeed:T.topSpeed,trickPoints:T.trickPoints,newBest:!1},Y.score.total=T.total,Y.score.trickPoints=T.trickPoints,Y.score.distancePoints=Math.max(0,T.total-T.trickPoints),Y.run.distance=T.distance,Y.run.airs=T.airs,Y.run.topSpeed=T.topSpeed},setPhase(T,y){let o=Y.run.phase;if(y!==void 0)Y.t=y;H(),C=!0,Y.events.length=0,Y.events.push({type:"reset",t:Y.t,reason:"teleport"});let{rider:v,board:p,run:l,score:x}=Y,b=Y.t,d=(h,N6,U6,M6,q6)=>{p.attach="ridden",v.onBoard=!0,p.pos=w3(h,$.heightAt(h,N6,b)+$X,N6),p.speed=U6,p.yaw=M6,p.edge=q6,p.vel=w3(Math.sin(M6)*U6,0,Math.cos(M6)*U6),$.sample(h,N6,b,J),p.depth=J.depth;let E6=0.4,g6=Math.sin(M6),S6=Math.cos(M6),y6=($.heightAt(h+g6*E6,N6+S6*E6,b)-$.heightAt(h-g6*E6,N6-S6*E6,b))/(2*E6),h6=($.heightAt(h+S6*E6,N6-g6*E6,b)-$.heightAt(h-S6*E6,N6+g6*E6,b))/(2*E6);E2(M6,-Math.atan(V6(y6,-1.5,1.5)),Math.atan(V6(h6,-1.5,1.5))*0.85-q6*e7.board.edgeLean,p.quat),v.pos={...p.pos},v.vel={...p.vel},WD(M6,v.quat),v.lean=q6,v.crouch=0.35,l.distance=Math.max(0,N6),l.topSpeed=Math.max(U6,9)};switch(T){case"menu":case"runup":v.pos.z=-12,v.pos.y=$.seabedAt(0,-12),v.vel.z=7,v.stride=0.3,N.step(Y,L,0);break;case"throw":v.pos.z=-0.3,v.pos.y=$.seabedAt(0,-0.3),v.vel.z=8,v.pose="throw",v.poseTime=0.12,v.stride=0.55,v.crouch=0.45,p.attach="free",p.pos=w3(-0.35,$.heightAt(-0.35,1.2,b)+$X,1.2),p.speed=10,p.vel=w3(0,0,10),p.yaw=0,E2(0,0,0,p.quat),Y.events.push({type:"judgement",t:b,what:"throw",grade:"perfect"}),Y.events.push({type:"score",t:b,kind:"perfectThrow",points:100,label:"PERFECT THROW!",grade:"perfect"}),Y.events.push({type:"splash",t:b,pos:{...p.pos},vel:w3(0,1.2,3),intensity:0.45,kind:"board"}),x.trickPoints=100,x.flow=0.25;break;case"mount":d(0,5,9.5,0,0),v.pose="jumpOn",v.poseTime=0.15,v.crouch=0.8,Y.events.push({type:"judgement",t:b,what:"mount",grade:"perfect"}),Y.events.push({type:"score",t:b,kind:"cleanMount",points:100,label:"CLEAN MOUNT!",grade:"perfect"}),Y.events.push({type:"splash",t:b,pos:{...p.pos},vel:w3(0,2,4),intensity:0.7,kind:"board"}),x.trickPoints=200,x.flow=0.5;break;case"skim":d(0,14,10.5,0,0),v.pose="ride",x.distancePoints=180,x.trickPoints=200,x.multiplier=2,x.flow=0.6;break;case"wave":{let h=z(b,-1.5);d(-1.5,h.faceZ,8.5,0.55,0.7),v.pose="carve",v.crouch=0.5,x.distancePoints=620,x.trickPoints=200,x.multiplier=3,x.flow=0.4;break}case"air":{let N6=z(b,0).crestZ-0.4;d(0,N6,8,0.25,0);let U6=p.pos.y;p.airborne=!0,p.airTime=0.45,p.pos.y+=1.9,p.vel.y=1,E2(0.25,-0.2,0.15,p.quat),v.pos={...p.pos},v.vel={...p.vel},v.pose="air",v.crouch=0.6,x.distancePoints=1184,x.trickPoints=600,x.multiplier=6,x.flow=0.35,x.combo=1,Y.events.push({type:"launch",t:b,pos:w3(0,U6,N6),vel:{...p.vel}}),Y.events.push({type:"splash",t:b,pos:w3(0,U6,N6),vel:w3(0,4,0),intensity:1,kind:"lip"});break}case"wipeout":d(0,20,3,0.4,0),v.onBoard=!1,p.attach="free",v.pose="wipeout",v.vel=w3(p.vel.x*0.75+Math.cos(p.yaw)*1.8,2.4,p.vel.z*0.75-Math.sin(p.yaw)*1.8),W="debug",Y.events.push({type:"wipeout",t:b,pos:{...p.pos},reason:"debug"});break;case"summary":d(0,12,2.5,2.6,0.2),v.crouch=0.15,j("glide-out",!1),l.ending={reason:"glide-out",time:2},p.speed=0,p.vel=w3(0,0,0),v.pos.x+=Math.sin(p.yaw)*0.55-Math.cos(p.yaw)*0.25,v.pos.z+=Math.cos(p.yaw)*0.55+Math.sin(p.yaw)*0.25,v.pos.y=Math.max($.heightAt(v.pos.x,v.pos.z,b),$.seabedAt(v.pos.x,v.pos.z)),v.vel=w3(0,0,0),l.distance=82.9,l.topSpeed=11.4,l.airs=2,l.runTime=21,l.wrapped=!0,Q=0.9,W="glide-out",U={bestAirHeight:1.8,maxMultiplier:6},x.distancePoints=1184,x.trickPoints=600,x.multiplier=6,x.flow=0.2,F.push({label:"PERFECT THROW!",points:100},{label:"CLEAN MOUNT!",points:100},{label:"CLEAN LANDING!",points:400});break}if(x.total=Math.round(x.distancePoints+x.trickPoints),x.best=Math.max(x.best,x.total),l.phase=T==="menu"?"runup":T,l.phaseTime=0,N.reset(Y),K.reset(Y),T==="summary")l.summary=P();Y.events.push({type:"phase",t:b,from:o,to:l.phase})}};return f};var KX=12,z1=["morningGlass","goldenHour","southSwell"],S1=["menu","runup","throw","mount","skim","wave","air","wipeout","summary"],w1=["held","free","ridden"];var d7=(D,$,Y)=>{let X=Math.round(D);return Number.isFinite(X)?(X<$?$:X>Y?Y:X)+0:$},UD=(D)=>d7(D*255,0,255),H2=(D)=>d7(D*4095,0,4095),x3={stride:0,throwFlick:1,mountPlace:2,pumpPress:3,pumpRelease:4,pop:5,land:6,release:7,tap:8},j1=[[1,1,1],[2,2],[2,2,2,2],[],[],[1],[2,2,2,2],[],[1,1]];function bW(D){switch(D.type){case"stride":return[x3.stride,D.foot==="right"?1:0,UD(D.strength),UD(D.rhythm)];case"throwFlick":return[x3.throwFlick,d7(D.speed*1000,0,65535),d7(D.angle*1e4,-32768,32767)+32768];case"mountPlace":return[x3.mountPlace,H2(D.front.x),H2(D.front.y),H2(D.back.x),H2(D.back.y)];case"pumpPress":return[x3.pumpPress];case"pumpRelease":return[x3.pumpRelease];case"pop":return[x3.pop,UD(D.strength)];case"land":return[x3.land,H2(D.front.x),H2(D.front.y),H2(D.back.x),H2(D.back.y)];case"release":return[x3.release];case"tap":return[x3.tap,UD(D.x),UD(D.y)]}}function hW(D,$){let Y=D[1]??0,X=D[2]??0,N=D[3]??0,K=D[4]??0;switch(D[0]){case x3.stride:return{type:"stride",t:$,foot:Y?"right":"left",strength:X/255,rhythm:N/255};case x3.throwFlick:{let M=Y/1000,J=(X-32768)/1e4;return{type:"throwFlick",t:$,speed:M,angle:J,vx:Math.sin(J)*M,vy:-Math.cos(J)*M}}case x3.mountPlace:return{type:"mountPlace",t:$,front:{x:Y/4095,y:X/4095},back:{x:N/4095,y:K/4095}};case x3.pumpPress:return{type:"pumpPress",t:$};case x3.pumpRelease:return{type:"pumpRelease",t:$};case x3.pop:return{type:"pop",t:$,strength:Y/255};case x3.land:return{type:"land",t:$,front:{x:Y/4095,y:X/4095},back:{x:N/4095,y:K/4095}};case x3.tap:return{type:"tap",t:$,x:Y/255,y:X/255};default:return{type:"release",t:$}}}var xW=0.85,S4=(D,$,Y,X)=>$!==void 0&&Math.abs(D-$)<=xW&&$>=Y&&$<=X?$:d7(D,Y,X);function gW(D,$){let Y=D.pair,X=Y.front!==null,N=Y.back!==null;return{count:d7(Y.count,0,2),front:X,back:N,cx:S4(Y.center.x*1024,$?.cx,-1024,2048),cy:S4(Y.center.y*1024,$?.cy,-1024,2048),spread:S4(Y.spread*256,$?.spread,0,1023),angle:S4(Y.angle*512,$?.angle,-1609,1609),steer:Y.steer===void 0||!Number.isFinite(Y.steer)?-128:d7(Y.steer*64,-64,64),events:D.events.slice(0,8).map(bW)}}function NX(D,$){let Y=D.cx/1024,X=D.cy/1024,N=D.spread/256,K=D.angle/512,M=D.front&&D.back,J=M?Math.sin(K)*N/2/1.7777777777777777:0,L=M?Math.cos(K)*N/2:0,Q=(Z,W,O)=>({id:Z,x:W,y:O,vx:0,vy:0,startX:W,startY:O,startT:$,force:0.5}),B={pair:{count:D.count,front:D.front?Q(1,Y+J,X-L):null,back:D.back?Q(2,Y-J,X+L):null,center:{x:Y,y:X},spread:N,angle:K},events:D.events.map((Z)=>hW(Z,$))};if(D.steer!==-128)B.pair.steer=D.steer/64;return B}var MX={count:0,front:!1,back:!1,cx:0,cy:0,spread:0,angle:0,steer:-128,events:[]};function B2(D){if(typeof D!=="string")return"";let $=Array.from(D.normalize("NFKC")).filter((Y)=>/[\p{L}\p{N} _.'-]/u.test(Y)).join("");return Array.from($.replace(/\s+/g," ").trim()).slice(0,12).join("").trim()}function uW(D){let $=D.board,Y=D.rider.onBoard?{pos:$.pos,vel:$.vel}:D.rider;return{phase:D.run.phase,attach:$.attach,onBoard:D.rider.onBoard,airborne:$.airborne,wrapped:D.run.wrapped===!0,bx:d7($.pos.x*100,-1e5,1e5),by:d7($.pos.y*100,-1e4,1e4),bz:d7($.pos.z*100,-1e5,1e5),vx:d7($.vel.x*100,-6000,6000),vy:d7($.vel.y*100,-6000,6000),vz:d7($.vel.z*100,-6000,6000),yaw:d7($.yaw*1e4,-31416,31416),rx:d7(Y.pos.x*100,-1e5,1e5),rz:d7(Y.pos.z*100,-1e5,1e5),rv:d7(Y.vel.z*100,-6000,6000),airs:d7(D.run.airs,0,255),total:d7(D.score.total,0,9999999),dist:d7(D.run.distance*100,0,1e7)}}function mW(D){let $=D.run.summary;if(!$)return null;return JX({total:$.total,distance:$.distance,airs:$.airs,bestAirTime:$.bestAirTime,topSpeed:$.topSpeed,trickPoints:$.trickPoints})}var YX=(D,$)=>Number.isFinite(D)?Number(D.toFixed($)):0;function JX(D){return{total:d7(D.total,0,9999999),distance:d7(YX(D.distance,1)*10,0,1e6)/10,airs:d7(D.airs,0,255),bestAirTime:d7(YX(D.bestAirTime,1)*10,0,600)/10,topSpeed:d7(YX(D.topSpeed*3.6,0),0,250)/3.6,trickPoints:d7(D.trickPoints,0,9999999)}}function v1(D){let $=null,Y=[],X=0,N=!1,K,M={last:null,begin(){$=[],Y=[],X=D.state.t,N=!1,K=void 0},cancel(){$=null},get recording(){return $!==null},step(J,L){let Q=D.state,B=gW(L,K);K=B,D.step(J,NX(B,Q.t));for(let W of Q.events){if(W.type!=="reset")continue;if(W.reason==="restart")M.begin();else M.cancel();return}if(!$)return;if($.length<5400)$.push(B);else N=!0;if(!N&&$.length%30===0)Y.push(uW(Q));let Z=Q.run.phase==="summary"?mW(Q):null;if(Z)M.last={seed:Q.run.seed,spot:Q.run.spot,startT:X,stance:Q.rider.stance,name:"",summary:Z,frames:N?[]:$,every:30,checkpoints:N?[]:Y},$=null}};return M}function LX(D,$){let Y=0,X=!1,N={soft:0,hard:0},K=()=>{if(X)return;X=!0,$.endReplay?.(D.summary)};return{stats:N,get tick(){return Y},get done(){return X},step(M){if(X){$.step(M,NX(MX,$.state.t));return}if(Y>=D.frames.length){K();return}if($.step(M,NX(D.frames[Y],$.state.t)),Y++,Y%D.every===0){let J=D.checkpoints[Y/D.every-1];if(J&&Y<D.frames.length){let L=$.applyCheckpoint?.(J)??0;if(L===1)N.soft++;else if(L===2)N.hard++}}if(Y>=D.frames.length)K()}}}class w4{buf=new Uint8Array(1024);len=0;grow(D){if(this.len+D<=this.buf.length)return;let $=new Uint8Array(Math.max(this.buf.length*2,this.len+D));$.set(this.buf),this.buf=$}u8(D){this.grow(1),this.buf[this.len++]=D&255}u16(D){this.u8(D),this.u8(D>>>8)}vu(D){let $=Math.max(0,Math.floor(D));while($>=128)this.u8($%128|128),$=Math.floor($/128);this.u8($)}vi(D){this.vu(D<0?-2*D-1:2*D)}f64(D){this.grow(8),new DataView(this.buf.buffer).setFloat64(this.len,D,!0),this.len+=8}bytes(D){this.grow(D.length),this.buf.set(D,this.len),this.len+=D.length}done(){return this.buf.slice(0,this.len)}}class QX{buf;end;pos=0;constructor(D,$=D.length){this.buf=D;this.end=$}get left(){return this.end-this.pos}u8(){if(this.pos>=this.end)throw Error("replay: truncated");return this.buf[this.pos++]}u16(){return this.u8()|this.u8()<<8}vu(){let D=0,$=1;for(let Y=0;Y<5;Y++){let X=this.u8();if(D+=(X&127)*$,X<128)return D;$*=128}throw Error("replay: bad varint")}vi(){let D=this.vu();return D%2?-(D+1)/2:D/2}f64(){if(this.left<8)throw Error("replay: truncated");let D=new DataView(this.buf.buffer,this.buf.byteOffset+this.pos,8).getFloat64(0,!0);return this.pos+=8,D}bytes(D){if(D<0||D>this.left)throw Error("replay: truncated");let $=this.buf.subarray(this.pos,this.pos+D);return this.pos+=D,$}}function f1(D){let $=2166136261;for(let Y=0;Y<D.length;Y++)$^=D[Y],$=Math.imul($,16777619);return $>>>0}function pW(D){let $=new w4,Y=MX,X=0,N=()=>{while(X>0){let K=Math.min(X,128);$.u8(128|K-1),X-=K}};for(let K of D){let M=0;if(K.angle!==Y.angle)M|=1;if(K.cx!==Y.cx)M|=2;if(K.cy!==Y.cy)M|=4;if(K.spread!==Y.spread)M|=8;if(K.count!==Y.count||K.front!==Y.front||K.back!==Y.back)M|=16;if(K.steer!==Y.steer)M|=32;if(K.events.length)M|=64;if(!M){X++;continue}if(N(),$.u8(M),M&1)$.vi(K.angle-Y.angle);if(M&2)$.vi(K.cx-Y.cx);if(M&4)$.vi(K.cy-Y.cy);if(M&8)$.vi(K.spread-Y.spread);if(M&16)$.u8(K.count|(K.front?4:0)|(K.back?8:0));if(M&32)$.u8(K.steer+128);if(M&64){$.u8(K.events.length);for(let J of K.events){let L=j1[J[0]];$.u8(J[0]),L.forEach((Q,B)=>Q===1?$.u8(J[B+1]):$.u16(J[B+1]))}}Y=K}return N(),$.done()}function lW(D,$){let Y=new QX(D),X=[],N=MX;while(X.length<$){let K=Y.u8();if(K&128){let J=(K&127)+1;if(X.length+J>$)throw Error("replay: too many ticks");let L=N.events.length?{...N,events:[]}:N;for(let Q=0;Q<J;Q++)X.push(L);N=L;continue}if(!K)throw Error("replay: empty record");let M={...N,events:[]};if(K&1)M.angle=d7(N.angle+Y.vi(),-1609,1609);if(K&2)M.cx=d7(N.cx+Y.vi(),-1024,2048);if(K&4)M.cy=d7(N.cy+Y.vi(),-1024,2048);if(K&8)M.spread=d7(N.spread+Y.vi(),0,1023);if(K&16){let J=Y.u8();M.count=Math.min(J&3,2),M.front=(J&4)!==0,M.back=(J&8)!==0}if(K&32){let J=Y.u8()-128;M.steer=J===-128?-128:d7(J,-64,64)}if(K&64){let J=Y.u8();if(J>8)throw Error("replay: too many gestures");for(let L=0;L<J;L++){let Q=Y.u8(),B=j1[Q];if(!B)throw Error("replay: unknown gesture");let Z=[Q];for(let W of B)Z.push(W===1?Y.u8():Y.u16());M.events.push(Z)}}X.push(M),N=M}if(Y.left!==0)throw Error("replay: trailing input bytes");return X}var y1=["bx","by","bz","vx","vy","vz","yaw","rx","rz","rv","total","dist"],b1={bx:1e5,by:1e4,bz:1e5,vx:6000,vy:6000,vz:6000,yaw:31416,rx:1e5,rz:1e5,rv:6000,total:9999999,dist:1e7};function dW(D){let $=new w4;$.vu(d7(D.seed,0,2147483647)),$.u8(Math.max(0,z1.indexOf(D.spot))),$.f64(D.startT),$.u8(D.stance==="goofy"?1:0);let Y=new TextEncoder().encode(B2(D.name));$.u8(Y.length),$.bytes(Y);let X=JX(D.summary);$.vu(X.total),$.vu(Math.round(X.distance*10)),$.u8(X.airs),$.vu(Math.round(X.bestAirTime*10)),$.vu(Math.round(X.topSpeed*3.6)),$.vu(X.trickPoints),$.vu(D.frames.length);let N=pW(D.frames);$.vu(N.length),$.bytes(N),$.u8(d7(D.every,1,255)),$.vu(D.checkpoints.length);let K={bx:0,by:0,bz:0,vx:0,vy:0,vz:0,yaw:0,rx:0,rz:0,rv:0,total:0,dist:0};for(let Q of D.checkpoints){$.u8(S1.indexOf(Q.phase)|w1.indexOf(Q.attach)<<4|(Q.onBoard?64:0)|(Q.airborne?128:0)),$.u8((Q.wrapped?1:0)|(Q.onBoard?0:2)),$.u8(d7(Q.airs,0,255));for(let B of y1){if(Q.onBoard&&(B==="rx"||B==="rz"||B==="rv"))continue;let Z=b1[B],W=d7(Q[B],B==="total"||B==="dist"?0:-Z,Z);$.vi(W-K[B]),K[B]=W}if(Q.onBoard)K.rx=K.bx,K.rz=K.bz,K.rv=K.vz}let M=$.done(),J=new w4;J.bytes(M);let L=f1(M);return J.u16(L&65535),J.u16(L>>>16),J.done()}function cW(D){if(D.length<12)throw Error("replay: too short");let $=D.subarray(0,D.length-4),Y=D.subarray(D.length-4);if((Y[0]|Y[1]<<8|Y[2]<<16|Y[3]<<24)>>>0!==f1($))throw Error("replay: checksum");let N=new QX($),K=d7(N.vu(),0,2147483647),M=z1[N.u8()];if(!M)throw Error("replay: spot");let J=N.f64();if(!Number.isFinite(J)||J<0||J>1e7)throw Error("replay: start time");let L=N.u8()===1?"goofy":"regular",Q=N.u8();if(Q>48)throw Error("replay: name");let B="";try{B=B2(new TextDecoder("utf-8",{fatal:!0}).decode(N.bytes(Q)))}catch{B=""}let Z=JX({total:N.vu(),distance:N.vu()/10,airs:N.u8(),bestAirTime:N.vu()/10,topSpeed:N.vu()/3.6,trickPoints:N.vu()}),W=N.vu();if(W>5400)throw Error("replay: too long");let O=lW(N.bytes(N.vu()),W),C=N.u8();if(C<1)throw Error("replay: checkpoint interval");let R=N.vu();if(R>Math.floor(W/C))throw Error("replay: too many checkpoints");let G=[],E={bx:0,by:0,bz:0,vx:0,vy:0,vz:0,yaw:0,rx:0,rz:0,rv:0,total:0,dist:0};for(let q=0;q<R;q++){let F=N.u8(),U=N.u8(),A=S1[F&15],P=w1[F>>4&3];if(!A||!P||A==="menu")throw Error("replay: checkpoint state");let H=(F&64)!==0,_=N.u8();for(let k of y1){if(H&&(k==="rx"||k==="rz"||k==="rv"))continue;let j=b1[k];E[k]=d7(E[k]+N.vi(),k==="total"||k==="dist"?0:-j,j)}if(H)E.rx=E.bx,E.rz=E.bz,E.rv=E.vz;G.push({phase:A,attach:P,onBoard:H,airborne:(F&128)!==0,wrapped:(U&1)!==0,airs:_,bx:E.bx,by:E.by,bz:E.bz,vx:E.vx,vy:E.vy,vz:E.vz,yaw:E.yaw,rx:E.rx,rz:E.rz,rv:E.rv,total:E.total,dist:E.dist})}if(N.left!==0)throw Error("replay: trailing bytes");return{seed:K,spot:M,startT:J,stance:L,name:B,summary:Z,frames:O,every:C,checkpoints:G}}async function h1(D,$,Y){let X=D.writable.getWriter();X.write($).catch(()=>{}),X.close().catch(()=>{});let N=D.readable.getReader(),K=[],M=0;for(;;){let{done:Q,value:B}=await N.read();if(Q)break;if(M+=B.length,M>Y)throw N.cancel().catch(()=>{}),Error("replay: inflates too large");K.push(B)}let J=new Uint8Array(M),L=0;for(let Q of K)J.set(Q,L),L+=Q.length;return J}var x1=()=>globalThis,U2="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";function nW(D){let $="";for(let Y=0;Y<D.length;Y+=3){let X=D[Y],N=D[Y+1],K=D[Y+2];if($+=U2[X>>2]+U2[(X&3)<<4|(N??0)>>4],N!==void 0)$+=U2[(N&15)<<2|(K??0)>>6];if(K!==void 0)$+=U2[K&63]}return $}function iW(D){if(!/^[A-Za-z0-9_-]+$/.test(D)||D.length%4===1)throw Error("replay: not base64url");let $=new Uint8Array(Math.floor(D.length*3/4)),Y=0;for(let X=0;X<D.length;X+=4){let N=U2.indexOf(D[X]),K=U2.indexOf(D[X+1]??"A"),M=U2.indexOf(D[X+2]??"A"),J=U2.indexOf(D[X+3]??"A");if($[Y++]=N<<2|K>>4,X+2<D.length)$[Y++]=(K&15)<<4|M>>2;if(X+3<D.length)$[Y++]=(M&3)<<6|J}return $}async function XX(D,$){let Y=dW(D),X=0,N=x1().CompressionStream;if($&&N)try{let M=await h1(new N("deflate-raw"),Y,1048576);if(M.length<Y.length)Y=M,X=1}catch{}let K=new Uint8Array(Y.length+2);return K[0]=1,K[1]=X,K.set(Y,2),nW(K)}async function WX(D,$={}){let Y=$.compress!==!1,X=await XX(D,Y);if(X.length<=6000)return X;let N={...D,every:D.every*2,checkpoints:D.checkpoints.filter((K,M)=>M%2===1)};if(N.every<=255){if(X=await XX(N,Y),X.length<=6000)return X}return XX({...D,frames:[],checkpoints:[]},Y)}async function g1(D){try{if(typeof D!=="string"||D.length<8||D.length>12000)return null;let $=iW(D);if($[0]!==1)return null;let Y=$[1];if(Y&-2)return null;let X=$.subarray(2);if(Y&1){let N=x1().DecompressionStream;if(!N)return null;X=await h1(new N("deflate-raw"),X,65536)}return cW(X)}catch{return null}}function ZX(D){let $=/(?:^|[#&])r=([A-Za-z0-9_-]+)/.exec(D);return $?$[1]:null}var oW=(D)=>Math.round(D).toLocaleString("en-US");function u1(D){let $=D.airs===1?"1 air":`${D.airs} airs`;return`I scored ${oW(D.total)} on Skimline \uD83C\uDFC4 (${Math.round(D.distance)} m, ${$}). Beat it:`}var _7=e7.input,I0=-1000;function sW(D){let{run:$,board:Y,rider:X}=D;switch($.phase){case"runup":return"run";case"throw":return X.onBoard?"ride":"mount";case"mount":case"skim":case"wave":case"air":if(Y.attach!=="ridden")return"ui";return Y.airborne?"air":"ride";default:return"ui"}}function aW(D={}){let $=D.aspect??_7.defaultAspect,Y=new Map,X=new Set,N=x2(),K=[],M="ui",J=0,L=0,Q=!1,B=-1e9,Z=0,W=null,O=!1,C="right",R=0,G=!1,E=0,q=!1,F=-1,U=-1e9,A=[],P=new Set,H="R",_=!1,k=0,j=0,I=!1,w=!1,V=(c)=>{if(c>L)L=c},z=(c)=>K.push(c),f=()=>{let c=0;for(let $6 of Y.values())if($6.kind!=="virtual")c++;return c},T=(c)=>{for(let $6 of Y.values())if($6.role===c)return $6;return null},y=(c)=>{for(let $6 of Y.values())if($6!==c)return $6;return null};function o(c,$6,L6){let e=c.hist,_6=e.length;if(_6<2)return{vx:0,vy:0};let F6=e[_6-1];if(L6-F6.ms>_7.staleMs)return{vx:0,vy:0};let n=F6;for(let m=_6-2;m>=0;m--){let H6=e[m];if(F6.ms-H6.ms>$6)break;n=H6}let K6=(F6.ms-n.ms)/1000;if(K6<0.004)return{vx:0,vy:0};return{vx:(F6.x-n.x)/K6,vy:(F6.y-n.y)/K6}}function v(c,$6){let L6=($6.x-c.x)*$,e=$6.y-c.y;if(c.path+=Math.hypot(L6,e),c.x=$6.x,c.y=$6.y,$6.pressure&&$6.pressure>0)c.force=$6.pressure;c.hist.push({x:$6.x,y:$6.y,ms:$6.ms});while(c.hist.length>2&&($6.ms-c.hist[0].ms>_7.historyMs||c.hist.length>48))c.hist.shift()}function p(c,$6,L6,e,_6){return{id:c,kind:$6,x:L6,y:e,startX:L6,startY:e,startMs:_6,startT:J,force:0.5,role:null,hist:[{x:L6,y:e,ms:_6}],dir:0,strokeY:e,strokeMs:_6,extY:e,path:0}}function l(){Y.delete(I0)}function x(c){if(Y.has(I0)||Y.size>=2)return;let $6=c.role==="back"?"front":"back",L6=V6(c.y+($6==="back"?0.3:-0.3),0.05,0.95),e=p(I0,"virtual",c.x,L6,L);e.role=$6,Y.set(I0,e),Q=!0}function b(c,$6){let L6=y(c);if(!L6){c.role=$6??"front",Q=!1;return}if($6)c.role=$6,L6.role=$6==="front"?"back":"front";else if(!Q){let e=c.y-L6.y,_6=Math.abs(e)>_7.roleDy?e<0:c.x<L6.x;c.role=_6?"front":"back",L6.role=_6?"back":"front"}else c.role=L6.role==="front"?"back":"front";Q=!0}let d=(c)=>({x:c.x,y:c.y});function h(c,$6,L6,e){let _6=L6-B,F6=0.6;if(_6>=_7.strideMinMs&&_6<=_7.strideMaxMs){if(Z>0)F6=V6(1-Math.abs(_6-Z)/Math.max(_6,Z),0,1);Z=_6}else F6=B<-1e8?0.6:0.3,Z=0;let n=e??c?.id??null,K6=n!==W;if(K6&&W!==null)O=!0;if(!K6&&O)F6*=0.7;else if(!O)F6*=0.9;W=n,B=L6,C=e?e==="L"?"left":"right":C==="left"?"right":"left",z({type:"stride",t:J,foot:C,strength:V6($6/_7.strideFull,0.3,1),rhythm:V6(F6,0,1)})}function N6(c,$6,L6,e){if(G||e-R<_7.throwGuardMs)return;G=!0,E=e,z({type:"throwFlick",t:J,speed:c,angle:Math.atan2($6*$,-L6),vx:$6,vy:L6})}function U6(c){if(L-U<_7.popCooldownMs)return;U=L,A.length=0,z({type:"pop",t:J,strength:V6(c,0.25,1)})}function M6(c,$6){let L6=c.y;if(c.dir===0){if(L6-c.strokeY>0.012)c.dir=1;else if(c.strokeY-L6>0.012)c.dir=-1;c.extY=L6;return}if(c.dir>0){if(L6>=c.extY)c.extY=L6;else if(c.extY-L6>_7.reverse){let e=c.extY-c.strokeY;if(M==="run"&&e>=_7.strideMin)h(c,e,$6);c.dir=-1,c.strokeY=c.extY,c.strokeMs=$6,c.extY=L6}}else if(L6<=c.extY)c.extY=L6;else if(L6-c.extY>_7.reverse)c.dir=1,c.strokeY=c.extY,c.strokeMs=$6,c.extY=L6}function q6(c,$6,L6){let e=o(c,_7.flickWindowMs,$6);Y.delete(c.id);let _6=y(c)??null,F6=Math.hypot((c.x-c.startX)*$,c.y-c.startY),n=$6-c.startMs;if(!L6){if(M==="run"){if(c.dir>0&&c.extY-c.strokeY>=_7.strideMin)h(c,c.extY-c.strokeY,$6);else if(c.dir<0&&c.strokeY-c.y>=_7.flickMin){let K6=Math.max(($6-c.strokeMs)/1000,0.016),m=(c.strokeY-c.y)/K6,H6=Math.max(Math.hypot(e.vx*$,e.vy),0.5*m),A6=Math.hypot(e.vx,e.vy)>0.001;if(H6>=_7.flickMinSpeed)N6(H6,A6?e.vx:c.x-c.startX,A6?e.vy:c.y-c.startY,$6)}}if(M==="ride"&&c.kind!=="virtual"){let K6=-e.vy;if(K6>_7.popReleaseV){let m=_6&&_6.kind!=="virtual"?_6:null,H6=m?-o(m,_7.velWindowMs,$6).vy:0,A6=A.find((v6)=>$6-v6.ms<=_7.popPairMs);if(m?H6>_7.popReleaseV*0.8:A6!==void 0||_6!==null&&_6.kind==="virtual"||E6(c))U6((Math.max(K6,H6,A6?.v??0)-_7.popV)/(_7.popVFull-_7.popV)+0.25);else A.push({role:c.role,ms:$6,v:K6})}}if(F6<_7.tapTravel&&n<_7.tapMs)z({type:"tap",t:J,x:c.x,y:c.y})}if(M==="ride"&&c.role==="front"&&_6)z({type:"pumpRelease",t:J});if(M!=="ride")l();if(f()===0&&!Y.has(I0))Q=!1,z({type:"release",t:J});if(F>=0&&f()===0)F=-1}function E6(c){return c.kind==="mouse"}function g6(c){let $6=T("front"),L6=T("back");if(N.count=Y.size,N.front=$6?S6($6,c):null,N.back=L6?S6(L6,c):null,$6&&L6){N.center.x=($6.x+L6.x)/2,N.center.y=($6.y+L6.y)/2;let e=($6.x-L6.x)*$,_6=L6.y-$6.y;N.spread=Math.hypot(e,_6),N.angle=Math.atan2(e,_6)}else if($6||L6){let e=$6??L6;N.center.x=e.x,N.center.y=e.y}if(N.steer!==void 0)delete N.steer}function S6(c,$6){let L6=o(c,_7.velWindowMs,$6);return{id:c.id,x:c.x,y:c.y,vx:L6.vx,vy:L6.vy,startX:c.startX,startY:c.startY,startT:c.startT,force:c.force}}function y6(c){let $6=P.has("ArrowLeft")||P.has("KeyA"),L6=P.has("ArrowRight")||P.has("KeyD"),e=P.has("ArrowDown")||P.has("KeyS"),_6=P.has("ArrowUp")||P.has("KeyW"),F6=(L6?1:0)-($6?1:0);if(k+=V6(F6-k,-_7.keySteerRate*c,_7.keySteerRate*c),M!=="ride"&&M!=="air"){k=0,j=0,I=!1,w=!1;return}if(M==="ride"){if(I=!1,j=0,e!==w)w=e,z({type:e?"pumpPress":"pumpRelease",t:J})}else{let H6=(_6?-1:0)+(e?1:0);j+=V6(H6*0.1-j,-0.6*c,0.6*c),w=e}let n=M==="ride"?!0:I,K6=M==="ride"?w:I,m=(H6,A6,v6)=>({id:H6,x:A6,y:v6,vx:0,vy:0,startX:A6,startY:v6,startT:J,force:0.5});N.count=n?K6?2:1:0,N.front=n&&K6?m(-1,_7.keyFront.x,_7.keyFront.y+j):null,N.back=n?m(-2,_7.keyBack.x,_7.keyBack.y+j):null,N.center.x=0.5,N.center.y=(_7.keyFront.y+_7.keyBack.y)/2+j,N.spread=_7.keyBack.y-_7.keyFront.y,N.angle=0,N.steer=k}return{get mode(){return M},get activeCount(){return Y.size},setAspect(c){if(Number.isFinite(c)&&c>0.2&&c<6)$=c},down(c){V(c.ms);let $6=c.kind??"touch";if($6==="touch"&&(c.size??0)>_7.palmPx){X.add(c.id);return}let L6=Y.get(c.id);if(L6)q6(L6,c.ms,!0);if($6==="mouse"){for(let A6 of[...Y.values()])if(A6.kind==="mouse")q6(A6,c.ms,!0)}else l();if(f()>=2){X.add(c.id);return}X.delete(c.id);let e=p(c.id,$6,c.x,c.y,c.ms);if(c.pressure&&c.pressure>0)e.force=c.pressure;let _6=y(e)??[...Y.values()][0]??null;Y.set(c.id,e);let F6=$6==="mouse"?c.shift?"back":"front":null;b(e,F6);let n=$6==="mouse"&&(M==="mount"||M==="ride"||M==="air"),K6=Y.size===2;if(n)x(e);let m=T("front"),H6=T("back");if(M==="mount")if(m&&H6){if(!q)q=!0,z({type:"mountPlace",t:J,front:d(m),back:d(H6)});F=-1}else F=c.ms;else if(M==="air"){if(m&&H6)z({type:"land",t:J,front:d(m),back:d(H6)})}else if(M==="ride"){if(m&&H6&&e.role==="front"){if($6==="mouse"?K6||_6!==null:_6!==null&&c.ms-_6.startMs>=_7.pumpBackHeldMs)z({type:"pumpPress",t:J})}}},move(c){V(c.ms);let $6=Y.get(c.id);if(!$6)return;v($6,c),M6($6,c.ms)},up(c){V(c.ms);let $6=Y.get(c.id);if(!$6){X.delete(c.id);return}if(c.x!==$6.x||c.y!==$6.y)v($6,c),M6($6,c.ms);q6($6,c.ms,!1)},cancel(c,$6){V($6);let L6=Y.get(c);if(!L6){X.delete(c);return}q6(L6,$6,!0)},cancelAll(c){V(c);for(let $6 of[...Y.values()])if($6.kind!=="virtual")q6($6,c,!0);l(),X.clear(),P.clear(),Q=!1},key(c,$6,L6){if(!(c==="ArrowLeft"||c==="ArrowRight"||c==="ArrowUp"||c==="ArrowDown"||c==="KeyA"||c==="KeyD"||c==="KeyW"||c==="KeyS"||c==="Space"||c==="Enter"||c==="KeyR"))return!1;if(V(L6),!$6)return P.delete(c),!0;if(P.has(c))return!0;P.add(c),_=!0;let _6=c==="ArrowDown"||c==="KeyS",F6=c==="ArrowUp"||c==="KeyW";switch(M){case"run":if(_6)h(null,_7.strideFull,L6,H=H==="L"?"R":"L");else if(F6)N6(_7.keyThrowSpeed,0,-_7.keyThrowSpeed,L6);break;case"mount":if(c==="Space"&&!q)q=!0,z({type:"mountPlace",t:J,front:{..._7.keyFront},back:{..._7.keyBack}});break;case"ride":if(F6||c==="Space")U6(0.85);break;case"air":if((c==="Space"||_6)&&!I)I=!0,z({type:"land",t:J,front:{..._7.keyFront},back:{..._7.keyBack}});break;case"ui":if(c==="Enter"||c==="KeyR"||c==="Space")z({type:"tap",t:J,x:0.5,y:0.5});break}return!0},poll(c,$6){let L6=V6(c-J,0,0.25);J=c,L+=L6*1000*0.999;let e=sW($6);if(e!==M){if(e==="run"){B=-1e9,Z=0,W=null,O=!1,G=!1,R=L;for(let F6 of Y.values())F6.dir=0,F6.strokeY=F6.extY=F6.y,F6.strokeMs=L}if(e==="mount")q=!1,F=-1;if(e==="run"||e==="ui"||e==="mount")l();if(e==="air")I=!1;M=e}if(M==="run"&&G&&L-E>700)G=!1;if(M==="mount"&&!q&&F>=0&&L-F>=_7.mountSoloMs){let F6=[...Y.values()].find((n)=>n.kind!=="virtual");if(F6)q=!0,z({type:"mountPlace",t:c,front:d(F6),back:d(F6)});F=-1}if(M==="ride"&&Y.size===2&&L-U>=_7.popCooldownMs){let F6=1/0,n=1/0,K6=0;for(let m of Y.values()){if(m.kind==="virtual")continue;K6++;let H6=o(m,_7.velWindowMs,L);F6=Math.min(F6,-H6.vy);let A6=m.y;for(let v6 of m.hist)if(L-v6.ms<=220&&v6.y>A6)A6=v6.y;n=Math.min(n,A6-m.y)}if(K6>0&&F6>_7.popV&&n>=_7.popTravel)U6((F6-_7.popV)/(_7.popVFull-_7.popV)+0.25)}for(let F6=A.length-1;F6>=0;F6--)if(L-A[F6].ms>_7.popPairMs)A.splice(F6,1);if(g6(L),_&&f()===0&&!Y.has(I0))y6(L6);let _6=K;K=[];for(let F6 of _6)F6.t=c;return{pair:N,events:_6}}}}var m1=(D)=>{let $=aW(),Y=D.getBoundingClientRect(),X=()=>{Y=D.getBoundingClientRect(),$.setAspect(Y.width/Math.max(Y.height,1))};X(),D.style.touchAction="none";let N=(R)=>({id:R.pointerId,x:V6((R.clientX-Y.left)/Math.max(Y.width,1),0,1),y:V6((R.clientY-Y.top)/Math.max(Y.height,1),0,1),ms:R.timeStamp,kind:R.pointerType==="mouse"?"mouse":R.pointerType==="pen"?"pen":"touch",size:Math.max(R.width||0,R.height||0),shift:R.shiftKey,pressure:R.pointerType==="mouse"?0:R.pressure});function K(R){if(R.pointerType==="mouse"&&R.button!==0)return;R.preventDefault(),X();try{D.setPointerCapture(R.pointerId)}catch{}$.down(N(R))}function M(R){if(R.pointerType==="mouse"&&R.buttons===0)return;R.preventDefault();let G=typeof R.getCoalescedEvents==="function"?R.getCoalescedEvents():[];if(G.length>1)for(let E of G)$.move(N(E));else $.move(N(R))}function J(R){R.preventDefault(),$.up(N(R))}function L(R){$.cancel(R.pointerId,R.timeStamp)}function Q(){$.cancelAll(performance.now())}function B(){if(document.hidden)Q()}let Z=(R)=>R instanceof HTMLElement&&(R.isContentEditable||/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(R.tagName));function W(R){if(R.metaKey||R.ctrlKey||R.altKey||Z(R.target))return;if($.key(R.code,!0,R.timeStamp))R.preventDefault()}function O(R){$.key(R.code,!1,R.timeStamp)}let C={passive:!1};return D.addEventListener("pointerdown",K,C),D.addEventListener("pointermove",M,C),D.addEventListener("pointerup",J,C),D.addEventListener("pointercancel",L,C),D.addEventListener("lostpointercapture",L,C),window.addEventListener("resize",X),window.addEventListener("blur",Q),document.addEventListener("visibilitychange",B),window.addEventListener("keydown",W,C),window.addEventListener("keyup",O,C),{kind:"touch",poll:(R,G)=>$.poll(R,G),dispose(){D.removeEventListener("pointerdown",K,C),D.removeEventListener("pointermove",M,C),D.removeEventListener("pointerup",J,C),D.removeEventListener("pointercancel",L,C),D.removeEventListener("lostpointercapture",L,C),window.removeEventListener("resize",X),window.removeEventListener("blur",Q),document.removeEventListener("visibilitychange",B),window.removeEventListener("keydown",W,C),window.removeEventListener("keyup",O,C)}}};function l1(D,$){try{let Y=globalThis.localStorage?.getItem(D);if(Y)return{...$,...JSON.parse(Y)}}catch{}return{...$}}function p1(D,$){try{globalThis.localStorage?.setItem(D,JSON.stringify($))}catch{}}var j4=l1("skimline.settings.v1",{music:!0,sfx:!0,controls:!1}),BD=l1("skimline.skills.v1",{swipe:0,flick:0,place:0,pump:0,land:0,steer:0,jump:0}),GX=new Set,g3={get(){return j4},set(D){Object.assign(j4,D),p1("skimline.settings.v1",j4);for(let $ of GX)$(j4)},subscribe(D){return GX.add(D),()=>GX.delete(D)},skill(D){return BD[D]??0},learnt(D){return(BD[D]??0)>=3},practised(D){BD[D]=Math.min(99,(BD[D]??0)+1),p1("skimline.skills.v1",BD)}};var d1=0.9,c1=1,n1=0.28,rW=84,v4=(D)=>440*2**((D-69)/12);function tW(D){let $=Math.floor(D.sampleRate*3),Y=Q3(6033681),X=()=>D.createBuffer(1,$,D.sampleRate),N=X(),K=X(),M=X(),J=N.getChannelData(0),L=K.getChannelData(0),Q=M.getChannelData(0),B=0,Z=0,W=0,O=0,C=0,R=0,G=0,E=0;for(let F=0;F<$;F++){let U=Y()*2-1;J[F]=U*0.9,B=0.99886*B+U*0.0555179,Z=0.99332*Z+U*0.0750759,W=0.969*W+U*0.153852,O=0.8665*O+U*0.3104856,C=0.55*C+U*0.5329522,R=-0.7616*R-U*0.016898,L[F]=(B+Z+W+O+C+R+G+U*0.5362)*0.11,G=U*0.115926,E=(E+0.02*U)/1.02,Q[F]=E*3.5}let q=Math.floor(D.sampleRate*0.05);for(let F of[J,L,Q])for(let U=0;U<q;U++){let A=U/q;F[U]=F[U]*A+F[$-q+U]*(1-A)}return{white:N,pink:K,brown:M}}function eW(D,$,Y){let X=Math.floor(D.sampleRate*$),N=D.createBuffer(2,X,D.sampleRate),K=Q3(518119);for(let M=0;M<2;M++){let J=N.getChannelData(M);for(let L=0;L<X;L++){let Q=L/X,B=1+0.35*Math.sin(L*0.0105+M)*Math.exp(-Q*9);J[L]=(K()*2-1)*(1-Q)**Y*B*0.6}}return N}function DZ(D,$){let{white:Y,pink:X,brown:N}=tW(D),K=Q3(658704),M=D.createGain();M.gain.value=d1;let J=D.createDynamicsCompressor();J.threshold.value=-8,J.knee.value=4,J.ratio.value=20,J.attack.value=0.002,J.release.value=0.2;let L=D.createGain();L.gain.value=0.92,M.connect(J).connect(L).connect($);let Q=D.createGain();Q.gain.value=c1,Q.connect(M);let B=D.createGain();B.gain.value=n1;let Z=D.createBiquadFilter();Z.type="lowpass",Z.frequency.value=3800,Z.Q.value=0.4,B.connect(Z).connect(M);let W=D.createConvolver();W.buffer=eW(D,2.2,3.2);let O=D.createGain();O.gain.value=0.5,W.connect(O);let C=D.createGain();C.gain.value=0.35,C.connect(W),O.connect(B);let R=D.createGain();R.gain.value=1;let G=D.createConvolver();G.buffer=W.buffer;let E=D.createGain();E.gain.value=0.35,R.connect(G).connect(E).connect(Q);let q=(L6,e)=>{if(!L6)return e;let _6=D.createStereoPanner();return _6.pan.value=V6(L6,-1,1),_6.connect(e),_6};function F(L6,e){let _6=D.createBufferSource();_6.buffer=e.buf??Y,_6.playbackRate.value=e.rate??1;let F6=D.createBiquadFilter();F6.type=e.type??"bandpass",F6.Q.value=e.q??0.9;let n=e.attack??0.004,K6=L6+n+e.decay;if(F6.frequency.setValueAtTime(e.f0,L6),e.f1!==void 0)F6.frequency.exponentialRampToValueAtTime(Math.max(20,e.f1),K6);let m=D.createGain();m.gain.setValueAtTime(0.0001,L6),m.gain.linearRampToValueAtTime(e.gain,L6+n),m.gain.exponentialRampToValueAtTime(0.0001,K6),_6.connect(F6).connect(m).connect(q(e.pan??0,e.dest??Q));let H6=K()*(_6.buffer.duration-0.1-Math.min(2.5,e.decay+n));_6.start(L6,Math.max(0,H6)),_6.stop(K6+0.05)}function U(L6,e){let _6=D.createOscillator();_6.type=e.type??"sine",_6.frequency.setValueAtTime(e.f0,L6);let F6=e.attack??0.003,n=L6+F6+e.decay;if(e.f1!==void 0)_6.frequency.exponentialRampToValueAtTime(Math.max(10,e.f1),n);if(e.detune)_6.detune.value=e.detune;let K6=D.createGain();K6.gain.setValueAtTime(0.0001,L6),K6.gain.linearRampToValueAtTime(e.gain,L6+F6),K6.gain.exponentialRampToValueAtTime(0.0001,n);let m=K6;if(e.lp){let H6=D.createBiquadFilter();H6.type="lowpass",H6.frequency.value=e.lp,K6.connect(H6),m=H6}_6.connect(K6),m.connect(q(e.pan??0,e.dest??Q)),_6.start(L6),_6.stop(n+0.05)}let A=(L6,e)=>{let _6=D.createBufferSource();return _6.buffer=L6,_6.loop=!0,_6.start(0,e),_6},P=(L6,e,_6=0.7)=>{let F6=D.createBiquadFilter();return F6.type=L6,F6.frequency.value=e,F6.Q.value=_6,F6},H=(L6=0)=>{let e=D.createGain();return e.gain.value=L6,e},_=P("lowpass",320,0.5),k=H();A(N,0.3).connect(_).connect(k).connect(Q);let j=[],I=[];for(let L6 of[-1,1]){let e=P("bandpass",900,0.55),_6=H();A(X,L6<0?0.2:1.7).connect(e).connect(_6).connect(q(L6*0.55,Q)),j.push(e),I.push(_6)}let w=P("highpass",1500,0.6),V=P("bandpass",3200,0.8),z=H();A(Y,0.9).connect(w).connect(V).connect(z).connect(Q);let f=P("bandpass",1500,2.2),T=H();A(Y,2.1).connect(f).connect(T).connect(Q);let y=0.12;function o(L6,e){let _6=0.5+0.3*Math.sin(e*2*Math.PI/7.3)+0.2*Math.sin(e*2*Math.PI/11.9+1.3),F6=V6(L6.surf,0,1);k.gain.setTargetAtTime(0.32*(0.45+0.55*F6)*(0.75+0.25*_6),e,0.4);for(let n=0;n<2;n++){let K6=n===0?_6:0.5+0.3*Math.sin(e*2*Math.PI/8.1+2)+0.2*Math.sin(e*2*Math.PI/13.7);I[n].gain.setTargetAtTime(0.16*(0.3+0.7*F6)*(0.35+0.65*K6),e,0.35),j[n].frequency.setTargetAtTime(600+900*L6.near+500*K6,e,0.5)}z.gain.setTargetAtTime(0.22*V6(L6.hiss,0,1),e,y),V.frequency.setTargetAtTime(2200+2600*V6(L6.hissTone,0,1),e,y),T.gain.setTargetAtTime(0.3*V6(L6.carve,0,1),e,0.06),f.frequency.setTargetAtTime(1200+3000*V6(L6.edge,0,1),e,0.06)}function v(L6,e,_6={}){let F6=_6.volume??1,n=_6.pan??0,K6=_6.rate??1,m=V6(_6.size??0.6,0,1),H6=0.94+K()*0.12;switch(L6){case"footstep":F(e,{type:"lowpass",f0:900*H6,f1:280,q:0.6,decay:0.08,gain:0.32*F6,pan:n}),U(e,{f0:105*H6*K6,f1:55,decay:0.07,gain:0.22*F6,pan:n});break;case"stepWet":F(e,{f0:1300*H6,f1:700,q:1.1,decay:0.07,gain:0.34*F6,pan:n}),F(e+0.01,{type:"highpass",f0:3200*H6,q:0.5,attack:0.01,decay:0.16,gain:0.12*F6,pan:n}),U(e,{f0:140*H6,f1:70,decay:0.05,gain:0.18*F6,pan:n});break;case"throw":F(e,{f0:500,f1:2200,q:1.3,attack:0.07,decay:0.18,gain:0.28*F6,pan:n});break;case"boardSlap":F(e,{f0:1700*H6,q:0.8,attack:0.002,decay:0.09,gain:0.75*F6,pan:n}),U(e,{type:"triangle",f0:230*H6,f1:85,decay:0.08,gain:0.38*F6,pan:n}),F(e+0.02,{type:"highpass",f0:2400,attack:0.02,decay:0.5,gain:0.2*F6,pan:n});break;case"shhhk":F(e,{f0:3400*H6,f1:1700,q:0.9,attack:0.03,decay:0.38,gain:0.34*F6,pan:n});break;case"spray":F(e,{type:"highpass",f0:3800*H6,q:0.4,attack:0.03,decay:0.25+0.3*m,gain:0.16*F6*(0.4+m),pan:n});break;case"splash":F(e,{type:"lowpass",f0:5200,f1:1100,q:0.6,attack:0.006,decay:0.3+0.45*m,gain:0.42*F6*(0.4+0.6*m),pan:n}),F(e+0.03,{type:"highpass",f0:2800,attack:0.02,decay:0.4+0.4*m,gain:0.15*F6*m,pan:n});break;case"pop":U(e,{f0:130,f1:300,attack:0.01,decay:0.13,gain:0.32*F6,pan:n}),F(e,{f0:1100,f1:3800,q:0.9,attack:0.02,decay:0.28,gain:0.3*F6,pan:n});break;case"mount":U(e,{f0:110*H6,f1:50,decay:0.16,gain:0.55*F6,pan:n}),F(e,{type:"lowpass",f0:900,f1:300,decay:0.1,gain:0.35*F6,pan:n}),F(e+0.015,{type:"highpass",f0:2600,attack:0.01,decay:0.3,gain:0.14*F6,pan:n});break;case"land":U(e,{f0:95,f1:42,decay:0.18+0.1*m,gain:(0.35+0.3*m)*F6,pan:n}),F(e,{type:"lowpass",f0:3600,f1:600,q:0.6,attack:0.004,decay:0.45+0.3*m,gain:(0.35+0.3*m)*F6,pan:n}),F(e+0.04,{type:"highpass",f0:3000,attack:0.02,decay:0.6,gain:0.18*F6,pan:n});break;case"pumpWhump":U(e,{f0:75,f1:55,attack:0.02,decay:0.12,gain:0.18*F6,pan:n});break;case"wipeout":F(e,{type:"lowpass",f0:4200,f1:260,q:0.5,attack:0.015,decay:1.4,gain:0.7*F6,pan:n}),U(e,{f0:70,f1:32,decay:0.55,gain:0.5*F6,pan:n});for(let A6=0;A6<5;A6++){let v6=e+0.35+A6*0.09+K()*0.05,D6=380+K()*420;U(v6,{f0:D6,f1:D6*1.8,decay:0.05,gain:0.05*F6,pan:n,lp:1800})}break;case"waveCrash":{let A6=1.4+1.8*m;F(e,{type:"lowpass",f0:2600+1600*m,f1:650,q:0.5,attack:0.18,decay:A6,gain:0.5*F6*(0.4+0.6*m),pan:n}),F(e+0.05,{buf:N,type:"lowpass",f0:240,q:0.6,attack:0.3,decay:A6*1.1,gain:0.6*F6*m,pan:n*0.5}),F(e+0.12,{type:"highpass",f0:3500,attack:0.1,decay:A6*0.7,gain:0.1*F6*m,pan:-n*0.4});break}case"uiTap":U(e,{f0:1250,decay:0.035,gain:0.12*F6}),U(e+0.012,{f0:1870,decay:0.03,gain:0.06*F6});break;case"callout":F(e,{f0:900,f1:4200,q:1.2,attack:0.05,decay:0.12,gain:0.12*F6}),U(e+0.04,{type:"triangle",f0:1568,decay:0.08,gain:0.07*F6});break;case"perfect":{[64,68,71,75,78,83].forEach((v6,D6)=>{let P6=e+D6*0.028;for(let[Z6,l6,$7]of[["triangle",-6,0.075],["sine",7,0.06]])U(P6,{type:Z6,f0:v4(v6),detune:l6,attack:0.006,decay:0.95-D6*0.06,gain:$7*F6,lp:5200}),U(P6,{type:Z6,f0:v4(v6),detune:l6,attack:0.006,decay:0.9,gain:$7*0.8*F6,dest:R})});break}}}let p=[{root:40,tones:[52,56,59,63]},{root:37,tones:[49,52,56,59]},{root:33,tones:[45,49,52,56]},{root:35,tones:[47,51,54,57]}],l=[64,66,68,71,73,76,78,80],x=[[0,1,2,3,2,1,2,3],[0,2,1,3,0,2,3,2],[0,-1,2,-1,3,2,-1,1],[0,1,2,1,3,1,2,1]],b=Q3(20863),d=60/rW/2,h=0,N6=0,U6=x[0],M6=!1,q6=B;function E6(L6,e,_6,F6=2600){let n=v4(e),K6=D.createBiquadFilter();K6.type="lowpass",K6.Q.value=2.2,K6.frequency.setValueAtTime(F6,L6),K6.frequency.exponentialRampToValueAtTime(420,L6+0.35);let m=D.createGain();m.gain.setValueAtTime(0.0001,L6),m.gain.linearRampToValueAtTime(_6,L6+0.004),m.gain.exponentialRampToValueAtTime(0.0001,L6+0.9),K6.connect(m),m.connect(q6),m.connect(C);for(let[H6,A6,v6]of[["sawtooth",-5+b()*4,0.6],["square",4+b()*4,0.35]]){let D6=D.createOscillator();D6.type=H6,D6.frequency.value=n,D6.detune.value=A6;let P6=D.createGain();P6.gain.value=v6,D6.connect(P6).connect(K6),D6.start(L6),D6.stop(L6+0.95)}}function g6(L6,e,_6){U(L6,{type:"triangle",f0:v4(e),attack:0.01,decay:_6,gain:0.42,dest:q6,lp:600})}function S6(L6,e){E6(L6,e,0.22,3600),E6(L6+d*0.5,e,0.12,3000)}function y6(L6,e=0.5){U(L6,{f0:120,f1:42,attack:0.002,decay:0.22,gain:e,dest:q6})}function h6(L6){F(L6,{f0:1900,q:3,decay:0.05,gain:0.22,dest:q6}),U(L6,{type:"triangle",f0:820,decay:0.03,gain:0.08,dest:q6})}function c(L6,e){F(L6,{type:"highpass",f0:6500,q:0.6,attack:0.012,decay:0.05,gain:e?0.1:0.06,dest:q6})}function $6(L6){let e=Math.floor(h/8)%p.length,_6=h%8,F6=p[e],n=_6%2===1?L6+d*0.16:L6;if(_6===0){if(b()<0.35)U6=x[Math.floor(b()*x.length)];if(e%2===0)M6=b()<0.55}let K6=U6[_6];if(K6>=0)E6(n,F6.tones[K6]+12,_6===0?0.2:0.13);if(_6===0)g6(L6,F6.root,d*3);if(_6===3)g6(n,F6.root+12,d*0.9);if(_6===4)g6(L6,F6.root+7,d*2.5);if(_6===0||_6===5)y6(n,_6===0?0.5:0.35);if(_6===2||_6===6)h6(L6);if(c(n,_6%2===0),M6&&(_6===1||_6===4||_6===6)&&b()<0.6)S6(n,l[Math.floor(b()*l.length)]);h++}return{ctx:D,sfxBus:Q,musicBus:B,master:M,cue:v,beds:o,scheduleMusic(L6,e){if(e!==void 0&&N6<e)N6=e+0.05;let _6=0;while(N6<L6&&_6++<64)$6(N6),N6+=d},resetMusicClock(L6){N6=L6,h=0}}}var $Z={perfect:0.35,good:0.5,sketchy:0.8,bad:1};function i1(){let D=null,$=null,Y=!1,X=g3.get().music,N=g3.get().sfx,K=!1,M=null,J=45,L=0.3,Q=0,B=0,Z=!1,W=()=>!!D&&D.state==="running";function O(){if(!$||!D)return;let U=D.currentTime;$.master.gain.setTargetAtTime(Y?0:d1,U,0.05),$.sfxBus.gain.setTargetAtTime(N?c1:0,U,0.05),$.musicBus.gain.setTargetAtTime(X?n1:0,U,0.3)}g3.subscribe((U)=>{if(X=U.music,N=U.sfx,X&&D)$?.resetMusicClock(D.currentTime+0.1);O()});function C(){if(D)return D;let U=window.AudioContext??window.webkitAudioContext;if(!U)return null;try{let A=navigator;if(A.audioSession)A.audioSession.type="ambient"}catch{}return D=new U({latencyHint:"interactive"}),$=DZ(D,D.destination),O(),D}let R=(U)=>{if(U.target instanceof Element&&U.target.closest("#hud button"))F.play("uiTap")};document.addEventListener("click",R,!0);let G=()=>{if(!D)return;if(document.hidden)D.suspend().catch(()=>{});else if(!K)D.resume().catch(()=>{})};document.addEventListener("visibilitychange",G),window.addEventListener("pagehide",G);let E=()=>{if(D&&D.state!=="running"&&!K&&!document.hidden)F.unlock()};window.addEventListener("pointerup",E,!0),window.addEventListener("touchend",E,!0);function q(U,A,P){let H=$,_=A.rider.pos.x,k=(j)=>V6(-(j-_)/25,-0.8,0.8);switch(U.type){case"footstep":{let j=U.pos.z>-1.5;H.cue(j?"stepWet":"footstep",P,{volume:0.8,pan:U.foot==="left"?-0.12:0.12});break}case"judgement":if(U.what==="throw")H.cue("throw",P,{volume:0.9}),H.cue("boardSlap",P+0.14,{volume:U.grade==="perfect"?1:0.8});else if(U.what==="mount")H.cue("mount",P,{volume:U.grade==="bad"||U.grade==="sketchy"?1:0.85});if(U.grade==="perfect")H.cue("perfect",P+0.06,{volume:0.9});break;case"score":if(U.kind!=="distance"&&U.label)H.cue("callout",P+0.02,{volume:0.8});break;case"splash":if(U.kind==="rail")H.cue("spray",P,{size:U.intensity,pan:k(U.pos.x)});else if(U.kind==="lip")H.cue("spray",P,{size:1,volume:1.2,pan:k(U.pos.x)});else if(U.kind==="board")H.cue("shhhk",P,{volume:0.4+0.6*U.intensity});break;case"launch":H.cue("pop",P);break;case"land":H.cue("land",P,{size:$Z[U.grade]});break;case"wipeout":H.cue("wipeout",P);break;case"pump":if(U.down)H.cue("pumpWhump",P);break;case"waveBreak":{J=U.pos.z;let j=V6(U.size/2,0.15,1);L=Math.min(1,L+0.25*j);let I=Math.hypot(U.pos.x-A.rider.pos.x,U.pos.z-A.rider.pos.z),w=V6(1.15-I/70,0.15,1);H.cue("waveCrash",P,{size:j,volume:w,pan:k(U.pos.x)});break}default:break}}let F={unlock(){let U=C();if(!U)return Promise.resolve();if(U.state==="running")return Promise.resolve();return M??=(async()=>{try{let A=U.createBuffer(1,1,U.sampleRate),P=U.createBufferSource();P.buffer=A,P.connect(U.destination),P.start(0),await U.resume()}catch{}finally{M=null}})(),M},update(U,A){if(!D||!$||!W())return;let P=D.currentTime;if(!Z)Z=!0,$.resetMusicClock(P+0.15);for(let l of A.events)q(l,U,P);let H=Math.max(0,Math.min(0.1,P-B));B=P,L=Math.max(0.25,L-H*0.03);let _=U.board,k=U.rider.pos.z,j=V6(1-Math.abs(J-k)/70,0,1),I=_.attach==="ridden"&&!_.airborne,w=_.attach==="free"&&_.speed>0.5,V=_.depth>0.005,z=V6(_.speed/12,0,1),f=I||w?z*(V?1:0.45)*(w?0.7:1):0,T=Math.abs(_.edge),y=Math.abs(_.edge-Q)/Math.max(H,0.008333333333333333);Q=_.edge;let o=I?V6(T*z*1.2+y*0.08,0,1):0,v=U.run.phase,p=V6(L*(0.55+0.45*j)+(v==="summary"?-0.1:0),0,1);if($.beds({surf:p,near:j,hiss:f,hissTone:z,carve:o,edge:T},P),X)$.scheduleMusic(P+0.3,P)},play(U,A){if(!$||!D||!W())return;$.cue(U,D.currentTime,{volume:A?.volume,pan:A?.pan,rate:A?.rate})},setMuted(U){Y=U,O()},setMusic(U){g3.set({music:U})},suspend(){K=!0,D?.suspend().catch(()=>{})},resume(){if(K=!1,D&&!document.hidden)D.resume().then(()=>$?.resetMusicClock(D.currentTime+0.1)).catch(()=>{})},dispose(){document.removeEventListener("click",R,!0),document.removeEventListener("visibilitychange",G),window.removeEventListener("pagehide",G),window.removeEventListener("pointerup",E,!0),window.removeEventListener("touchend",E,!0),D?.close().catch(()=>{}),D=null,$=null}};return F}var CD=(D)=>void D?.catch(()=>{});function YZ(){let D=globalThis.Capacitor,$=D?.Plugins?.Haptics;if(!$||!D?.isNativePlatform?.())return null;let Y={light:"LIGHT",medium:"MEDIUM",heavy:"HEAVY"},X={success:"SUCCESS",warning:"WARNING",error:"ERROR"};return{name:"capacitor",impact:(N)=>CD($.impact({style:Y[N]})),notify:(N)=>CD($.notification({type:X[N]})),selection:()=>{CD($.selectionStart()),CD($.selectionChanged()),CD($.selectionEnd())}}}function XZ(){let D=typeof navigator<"u"?navigator:null;if(!D||typeof D.vibrate!=="function")return null;let $=(Y)=>{try{D.vibrate(Y)}catch{}};return{name:"vibrate",impact:(Y)=>$(Y==="light"?8:Y==="medium"?16:32),notify:(Y)=>$(Y==="success"?[10,40,18]:Y==="warning"?[20,60,20]:[40,50,40]),selection:()=>$(4)}}var NZ={name:"none",impact(){},notify(){},selection(){}};function KZ(){return YZ()??XZ()??NZ}var MZ=45;function o1(){let D=null,$=-1e9,Y=1,X=()=>D&&D.name!=="none"?D:D=KZ(),N=(M=!1)=>{let J=typeof performance<"u"?performance.now():0;if(!M&&J-$<MZ)return!1;return $=J,!0},K={impact(M){if(N(M==="heavy"))X().impact(M)},notify(M){if(N(!0))X().notify(M)},selection(){if(N())X().selection()},update(M,J){if(J.frozen||J.paused){Y=M.score.multiplier;return}for(let L of J.events)switch(L.type){case"judgement":if(L.grade==="perfect")K.notify("success");else if(L.what==="mount")K.impact(L.grade==="good"?"medium":"heavy");else if(L.what==="throw")K.impact("light");break;case"launch":K.impact("light");break;case"land":K.impact(L.grade==="perfect"||L.grade==="good"?"medium":"heavy");break;case"wipeout":K.notify("error");break;case"pump":if(L.down)K.selection();break;case"reset":Y=M.score.multiplier;break;default:break}if(M.score.multiplier>Y)K.impact("light");Y=M.score.multiplier}};return K}var K3=(D)=>D<0?0:D>1?1:D,f4=(D)=>1-(1-K3(D))**3,y4=(D)=>{let $=K3(D);return $<0.5?4*$*$*$:1-(-2*$+2)**3/2},EX=(D,$=1.9)=>{let Y=K3(D)-1;return 1+($+1)*Y*Y*Y+$*Y*Y};var r3={x:50,y:48},I3={x:50,y:104},JZ=`<svg viewBox="0 0 100 150" aria-hidden="true">
  <g class="c-board">
    <path class="c-deck" d="M50 12C76 12 86 42 86 76C86 114 74 138 50 138C26 138 14 114 14 76C14 42 24 12 50 12Z"
      fill="rgba(10,34,58,0.42)" stroke="#fff" stroke-width="2.6"/>
    <path d="M50 22V128" stroke="rgba(255,255,255,0.22)" stroke-width="1.6" stroke-dasharray="3 4"/>
    <circle cx="${r3.x}" cy="${r3.y}" r="10" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.55)" stroke-width="1.6" stroke-dasharray="3 2.5"/>
    <circle cx="${I3.x}" cy="${I3.y}" r="10" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.55)" stroke-width="1.6" stroke-dasharray="3 2.5"/>
    <text x="64" y="${r3.y+3}" font-size="9" font-weight="800" font-style="italic" fill="#9fdcff">F</text>
    <text x="64" y="${I3.y+3}" font-size="9" font-weight="800" font-style="italic" fill="#fff" opacity="0.8">B</text>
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
</svg>`;function HX(D,$){let Y=document.createElement("div");Y.className=`hud-coach ${$}`,Y.innerHTML=JZ;let X=document.createElement("div");X.className="c-cap ink-sm",Y.appendChild(X),D.appendChild(Y);let N=(P)=>Y.querySelector(P),K=N(".c-board"),M=N(".c-ghostF"),J=N(".c-ghostB"),L=N(".c-liveF"),Q=N(".c-liveB"),B=N(".c-liveDrag"),Z=N(".c-streak"),W=N(".c-flash"),O=new Map,C=(P,H,_)=>{let k=O.get(P);if(!k)O.set(P,k=new Map);if(k.get(H)===_)return;k.set(H,_),P.setAttribute(H,_)},R=(P)=>P.toFixed(2),G="",E="",q=(P,H,_,k,j)=>{C(P,"transform",`translate(${R(H)} ${R(_)}) scale(${R(k)})`),C(P,"opacity",R(j))},F=(P,H,_,k=1,j=1)=>{C(K,"transform",`translate(${R(H)} ${R(_)}) rotate(${R(P)} 50 75) translate(50 ${I3.y+30}) scale(${R(k)} ${R(k*j)}) translate(-50 ${-(I3.y+30)})`)},U=(P,H,_,k)=>{let j=H*Math.PI/180,I=P.x-50,w=P.y-75;return{x:50+I*Math.cos(j)-w*Math.sin(j)+_,y:75+I*Math.sin(j)+w*Math.cos(j)+k}};function A(P,H,_,k,j,I){let w=R(_);if(w!==E)Y.style.setProperty("opacity",w),Y.style.setProperty("visibility",_>0.01?"visible":"hidden"),E=w;if(I!==G)X.textContent=I,G=I;if(_<=0.01)return;let V=!!k&&k.count>=2,z=!!k&&k.count>0,f=z?0.3:1,T=0,y=0,o=0,v=1,p=1,l={x:r3.x,y:r3.y,s:1,op:0},x={x:I3.x,y:I3.y,s:1,op:0},b=null;switch(P){case"swipe":{let M6=Math.floor(H/0.85),q6=H%0.85/0.85,E6=M6%2===0?38:62,g6=y4(K3((q6-0.12)/0.6)),S6=K3(q6/0.12)*(1-K3((q6-0.8)/0.2)),y6=30+90*g6;l={x:E6,y:y6,s:1,op:S6},b={x:E6,y0:30,y1:y6,op:S6*0.8},v=0.94;break}case"flick":{let M6=H%1.4/1.4,q6=f4(K3((M6-0.35)/0.15)),E6=K3(M6/0.1)*(1-K3((M6-0.62)/0.12)),g6=122-100*q6;l={x:50,y:g6,s:q6<0.01?0.88:1,op:E6},b={x:50,y0:122,y1:g6,op:E6*0.8},o=-26*f4(K3((M6-0.42)/0.3)),v=1-0.18*K3((M6-0.42)/0.3);break}case"place":case"land":case"title":{let U6=P==="title"?2.6:1.9,M6=H%U6,q6=EX(M6/0.3,1.6),E6=EX((M6-0.18)/0.3,1.6),g6=1-K3((M6-(U6-0.3))/0.3);x={x:I3.x,y:I3.y,s:1.9-0.9*q6,op:K3(M6/0.1)*g6},l={x:r3.x,y:r3.y,s:1.9-0.9*E6,op:K3((M6-0.18)/0.1)*g6};let S6=K3((M6-0.4)/0.25);if(v=1+0.05*Math.sin(S6*Math.PI),P==="title"){let y6=K3((M6-0.75)/1.4);T=16*Math.sin(y6*Math.PI*2)*(1-K3((M6-2.1)/0.3));let h6=U(r3,T,0,0),c=U(I3,T,0,0);l={...l,x:h6.x,y:h6.y},x={...x,x:c.x,y:c.y}}break}case"steer":{let M6=Math.floor(H/1.3)%4,q6=H%1.3/1.3,E6=y4(K3(q6/0.4))*(1-y4(K3((q6-0.7)/0.3))),g6=M6%2===0?1:-1;if(M6<2)T=g6*24*E6;else y=g6*14*E6;let S6=U(r3,T,y,0),y6=U(I3,T,y,0);l={x:S6.x,y:S6.y,s:1,op:K3(H/0.2)},x={x:y6.x,y:y6.y,s:1,op:K3(H/0.2)};break}case"pump":{let M6=H%0.8/0.8,q6=M6<0.25?f4(M6/0.25):1-y4((M6-0.25)/0.55);p=1-0.07*q6;let E6={x:r3.x,y:I3.y+30-(I3.y+30-r3.y)*p};l={x:E6.x,y:E6.y,s:1.3-0.35*q6,op:0.45+0.55*q6},x={x:I3.x,y:I3.y,s:1,op:1};break}case"jump":{let M6=H%1.3/1.3,q6=f4(K3((M6-0.3)/0.14)),E6=1-K3((M6-0.55)/0.15),g6=K3((M6-0.85)/0.15);l={x:r3.x,y:r3.y-30*q6*(1-g6),s:1,op:Math.max(E6,g6)},x={x:I3.x,y:I3.y-30*q6*(1-g6),s:1,op:Math.max(E6,g6)},v=1+0.16*Math.sin(K3((M6-0.32)/0.45)*Math.PI),o=-8*Math.sin(K3((M6-0.32)/0.45)*Math.PI);break}case"mirror":break}if(V&&k)T=k.twist*26,y=k.slide*16,o=0,v=1,p=k.pumping?0.93:1;if(F(T,y,o,v,p),q(M,l.x,l.y,l.s,l.op*f),q(J,x.x,x.y,x.s,x.op*f),b)C(Z,"x1",R(b.x)),C(Z,"x2",R(b.x)),C(Z,"y1",R(b.y0)),C(Z,"y2",R(b.y1)),C(Z,"opacity",R(b.op*f));else C(Z,"opacity","0");C(L,"cx",String(r3.x)),C(L,"cy",String(r3.y)),C(Q,"cx",String(I3.x)),C(Q,"cy",String(I3.y));let d=V||!!k&&k.count===1&&k.hasFront&&P!=="swipe"&&P!=="flick",h=V||!!k&&k.count===1&&k.hasBack;C(L,"opacity",d?"1":z&&k.hasBack&&!k.hasFront?"0.5":"0"),C(L,"fill",d?"#25a6ff":"none"),C(Q,"opacity",h?"1":"0");let N6=!!k&&k.count===1&&(P==="swipe"||P==="flick");if(C(B,"opacity",N6?"1":"0"),N6&&k)C(B,"cx",R(Math.max(10,Math.min(90,50+k.dragX*160)))),C(B,"cy",R(Math.max(12,Math.min(138,75+k.dragY*160))));if(j>=0&&j<1){let U6=0.6+0.5*EX(j/0.35,2);C(W,"transform",`translate(50 75) scale(${R(U6)}) translate(-50 -75)`),C(W,"opacity",R(K3(j/0.1)*(1-K3((j-0.65)/0.35))))}else C(W,"opacity","0")}return{el:Y,render:A}}var s1=3,LZ=0.3,a1=0.28,QZ=3,r1={x:0.85,y:0.6},t1={x:0.15,y:0.72};var WZ=new Set(["skim","wave","air","wipeout"]),ZZ={perfectThrow:"perfect",goodThrow:"good",cleanMount:"banner",sloppyMount:"warn",air:"info",cleanLanding:"perfect",sketchyLanding:"warn",wrap:"banner",soulCarve:"banner",stumble:"warn",wipeout:"bad"};var e1={swipe:["Swipe down to run","Tap ↓ ↓ to run"],flick:["Flick up to throw","↑ to throw"],place:["Both fingers down","Space: feet on"],land:["Fingers down to land","Space to land"],steer:["Twist to steer","←/→ to steer"],pump:["Press front to pump","Hold ↓ to pump"],jump:["Flick both to jump","Space to jump"],title:["Your fingers are feet","Arrows + Space ride"],mirror:["",""]},GZ=0.88,DK=0.75;var EZ=0.5,HZ=0.13,UZ=0.35,BZ=0.5,$K=[['<path d="M12 3v15M6.5 12.5L12 18l5.5-5.5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',"SWIPE DOWN","TAP ↓ ↓","RUN"],['<path d="M12 21V6M6.5 11.5L12 6l5.5 5.5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',"FLICK UP","↑","THROW"],['<circle cx="7.5" cy="16" r="3.6" fill="#fff"/><circle cx="16.5" cy="8" r="3.6" fill="#7cd0ff"/>',"TWO FINGERS","SPACE","FEET ON"],['<path d="M5 15A8 8 0 0 1 18 7" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M20.5 3.5l.4 6.4-6-1.6z" fill="#fff"/><circle cx="12" cy="17" r="2.4" fill="#7cd0ff"/>',"TWIST / SLIDE","← / →","STEER"],['<circle cx="12" cy="12" r="3.6" fill="#7cd0ff"/><circle cx="12" cy="12" r="8.5" fill="none" stroke="#fff" stroke-width="2.2"/>',"PRESS FRONT","HOLD ↓","PUMP"],['<path d="M3 19Q10 3 19 9" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M21.5 10.5l-6.3 1.6 2.4-6z" fill="#fff"/>',"FLICK PAIR UP","SPACE / ↑","JUMP"]],R3=(D)=>V6(D,0,1),P5=(D)=>1-(1-R3(D))**3,YK=(D)=>R3(D)**3;var b4=(D,$=1.9)=>{let Y=R3(D)-1;return 1+($+1)*Y*Y*Y+$*Y*Y},A5=(D)=>Math.round(D).toLocaleString("en-US"),CZ=(D)=>String(Math.round(D));var XK=new WeakMap;function z7(D,$,Y){let X=XK.get(D);if(!X)XK.set(D,X=new Map);if(X.get($)===Y)return;X.set($,Y),D.style.setProperty($,Y)}var NK=new WeakMap;function p2(D,$){if(NK.get(D)===$)return;NK.set(D,$),D.textContent=$}function Z7(D,$,Y,X){let N=document.createElement(D);if($)N.className=$;if(X)N.textContent=X;return Y?.appendChild(N),N}function UX(D,$,Y,X=1){let N=Q3(45317+X*7919),K=(Z,W)=>Z+(W-Z)*N(),M=[],J=26;for(let Z=0;Z<=26;Z++){let W=Z/26;M.push(`${(10+W*375).toFixed(1)},${(18-W*8+Math.sin(W*3.1)*3+K(-1.6,1.6)).toFixed(1)}`)}for(let Z=0;Z<6;Z++){let W=12+Z*10.5+K(-1.5,1.5);M.push(`${K(372,399).toFixed(1)},${W.toFixed(1)}`,`${K(352,378).toFixed(1)},${(W+5).toFixed(1)}`)}for(let Z=26;Z>=0;Z--){let W=Z/26;M.push(`${(10+W*370).toFixed(1)},${(80-W*12-Math.sin(W*2.7)*3+K(-2,2)).toFixed(1)}`)}for(let Z=5;Z>=0;Z--){let W=20+Z*10.5+K(-1.5,1.5);M.push(`${K(0,10).toFixed(1)},${(W+4).toFixed(1)}`,`${K(10,22).toFixed(1)},${W.toFixed(1)}`)}let L=`M${M.join("L")}Z`,Q=[];for(let Z=0;Z<9;Z++){let W=K(16,74),O=K(20,80);while(O<360){let C=K(30,120),R=Math.min(380,O+C),G=-(R-O)*0.022,E=K(0.8,2.6),q=N()<0.55;Q.push(`<path d="M${O.toFixed(1)} ${(W-O*0.022).toFixed(1)}l${(R-O).toFixed(1)} ${G.toFixed(1)}" stroke="${q?"rgba(255,255,255,0.22)":"rgba(0,24,70,0.22)"}" stroke-width="${E.toFixed(1)}" stroke-linecap="round"/>`),O=R+K(8,50)}}let B=[];for(let Z=0;Z<4;Z++)B.push(`<ellipse cx="${K(380,398).toFixed(1)}" cy="${K(8,70).toFixed(1)}" rx="${K(1.5,4).toFixed(1)}" ry="${K(1,2).toFixed(1)}" fill="url(#${D})"/>`);return`<svg viewBox="0 0 400 90" preserveAspectRatio="none" aria-hidden="true">
    <defs><linearGradient id="${D}" x1="0" y1="0" x2="0.15" y2="1">
      <stop offset="0" stop-color="${$}"/><stop offset="1" stop-color="${Y}"/></linearGradient></defs>
    <path fill="rgba(6,34,80,0.5)" transform="translate(3 6)" d="${L}"/>
    <path fill="url(#${D})" d="${L}"/>
    <g fill="none">${Q.join("")}</g>${B.join("")}
  </svg>`}var FZ=`<svg viewBox="0 0 44 44" aria-hidden="true">
  <circle cx="22" cy="22" r="18" fill="rgba(10,30,50,0.18)" stroke="rgba(6,24,44,0.35)" stroke-width="5"/>
  <circle cx="22" cy="22" r="18" fill="none" stroke="#fff" stroke-width="2.4"/>
  <rect x="16.2" y="14.5" width="3.6" height="15" rx="1.8" fill="#fff"/>
  <rect x="24.2" y="14.5" width="3.6" height="15" rx="1.8" fill="#fff"/>
</svg>`,BX='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4a8 8 0 1 1-7.4 5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M3 3.5l2 6 5.6-2.6z" fill="currentColor"/></svg>',OZ='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M7.5 8L12 3.5 16.5 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 12v8h14v-8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',RZ='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg>',KK="skimline.name",qZ='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#14202c"/><path d="M9 7l6 5-6 5z" fill="#fff"/></svg>';function MK(){let D=null,$=[],Y=(t)=>{for(let k6 of $)k6(t)},X=0,N=0,K=!0,M=!1,J,L,Q,B=[],Z,W,O,C,R,G,E,q,F,U,A,P,H,_,k,j,I,w=[],V,z=0,f=0,T=0,y=-10,o=1,v=0,p=-10,l=2*Math.PI*21,x=[],b=0,d=null,h=null,N6=0,U6=0,M6=0,q6=0,E6=0,g6=!1,S6=new Set,y6=1.7777777777777777,h6=0,c=0.5,$6=0,L6=0,e=0,_6=!1,F6=!1,n=0,K6=0,m=-10,H6=null,A6=1,v6=!1,D6=0,P6=[],Z6=[],l6=!1,$7=0,g=!1,S=-1,r=null,B6=null,J6=null,T6=null,z6=0,Q6=-10,Y6,w6,s,R6,G6,W6,f6,b6,u6,n6,s6,M7=()=>{try{let t=localStorage.getItem(KK);return t===null?null:B2(t)}catch{return null}},U7=(t)=>B2(t).toUpperCase();function a(t){s6.textContent=t,Q6=X}function i6(){T6=null;let t=++z6;if(!J6)return;J6(M7()??"").then((k6)=>{if(t===z6)T6=k6},()=>{})}function x6(t){try{let k6=document.createElement("textarea");k6.value=t,k6.setAttribute("readonly",""),k6.style.cssText="position:fixed;left:-99px;top:0;opacity:0",document.body.appendChild(k6),k6.select();let c6=document.execCommand("copy");return k6.remove(),c6}catch{return!1}}async function j6(){let t=T6;if(!t&&J6)t=await J6(M7()??"").catch(()=>null);if(!t){a("NOTHING TO SHARE YET");return}let k6=navigator;if(typeof k6.share==="function")try{await k6.share({title:t.title,text:t.text,url:t.url});return}catch(Y7){if(Y7?.name==="AbortError")return}let c6=`${t.text} ${t.url}`;try{await navigator.clipboard.writeText(c6),a("LINK COPIED")}catch{a(x6(c6)?"LINK COPIED":"COULD NOT COPY THE LINK")}}let p6=!1;function a6(t){p6=t,u6.value=M7()??"",b6.classList.add("show"),U.classList.add("naming"),u6.focus()}function K7(t){if(!b6.classList.contains("show"))return;if(b6.classList.remove("show"),U.classList.remove("naming"),u6.blur(),!t)return;try{localStorage.setItem(KK,B2(u6.value))}catch{}if(k7(),i6(),p6)j6()}function k7(){let t=M7();p2(n6,t?`SHARING AS ${t.toUpperCase()}  ✎`:"ADD YOUR NAME  ✎")}function I7(t){L=Z7("div","hud-score",t);let k6=Z7("div","hud-score-col",L);Q=Z7("div","hud-total ink",k6,"0");let c6=Z7("div","hud-flow",k6);B=[];for(let Y7=0;Y7<s1;Y7++)B.push(Z7("i","",Z7("b","",c6)));Z=Z7("div","hud-mult",L),Z.innerHTML=`<svg viewBox="0 0 50 50" aria-hidden="true">
      <circle cx="25" cy="25" r="21" fill="rgba(8,26,46,0.28)" stroke="rgba(255,255,255,0.32)" stroke-width="3.2"/>
      <circle class="arc" cx="25" cy="25" r="21" fill="none" stroke="#25a6ff" stroke-width="3.6" stroke-linecap="round"
        transform="rotate(-90 25 25)" stroke-dasharray="${l.toFixed(2)}" stroke-dashoffset="${l.toFixed(2)}"/>
    </svg>`,O=Z.querySelector("circle.arc"),C=Z7("i","hud-mult-flash",Z),W=Z7("span","ink",Z,"x1")}function B7(t){G=Z7("div","hud-hints",t),E=HX(G,"play")}function N7(t){U=Z7("div","hud-summary",t),A=Z7("div","card",U),_=Z7("div","hud-newbest ink",void 0,"NEW BEST!"),P=Z7("div","actions",U);let k6=Z7("button","hud-again",P);k6.innerHTML=`${BX}<span>RIDE AGAIN</span>`,k6.setAttribute("aria-label","Ride again"),k6.addEventListener("click",()=>Y("restart")),R6=k6,G6=Z7("button","hud-again hud-share"),G6.innerHTML=`${OZ}<span>SHARE</span>`,G6.setAttribute("aria-label","Share this run"),G6.addEventListener("click",()=>{if(M7()===null)a6(!0);else j6()}),P.insertBefore(G6,k6),f6=Z7("button","hud-again hud-share",P),f6.innerHTML=`${BX}<span>WATCH AGAIN</span>`,f6.addEventListener("click",()=>Y("watch")),W6=Z7("button","hud-again hud-beat",P),W6.innerHTML=`${RZ}<span>BEAT IT</span>`,W6.setAttribute("aria-label","Beat this score"),W6.addEventListener("click",()=>Y("beat")),b6=Z7("div","hud-name",U),u6=Z7("input","",b6),u6.type="text",u6.maxLength=KX,u6.placeholder="YOUR NAME",u6.autocomplete="off",u6.spellcheck=!1,u6.setAttribute("autocapitalize","characters"),u6.setAttribute("autocorrect","off"),u6.setAttribute("enterkeyhint","done"),u6.setAttribute("aria-label","Your name (optional)");for(let Y7 of["keydown","keyup","keypress"])u6.addEventListener(Y7,(r6)=>{if(r6.stopPropagation(),Y7==="keydown"&&r6.key==="Enter")K7(!0);else if(Y7==="keydown"&&r6.key==="Escape")K7(!1)});u6.addEventListener("input",()=>{let Y7=Array.from(u6.value).filter((r6)=>/[\p{L}\p{N} _.'-]/u.test(r6)).slice(0,KX).join("");if(Y7!==u6.value)u6.value=Y7}),Z7("button","hud-name-ok",b6,"OK").addEventListener("click",()=>K7(!0)),n6=Z7("button","hud-name-chip",U),n6.addEventListener("click",()=>a6(!1)),s6=Z7("div","hud-toast",U),U.addEventListener("pointerdown",(Y7)=>{if(Y7.target===U)K7(!1)}),H=Z7("button","hud-skip",t),H.innerHTML=`${qZ}<span>SKIP</span>`,H.addEventListener("click",()=>Y("skip"))}function G7(t){Y6=Z7("div","hud-replay",t);let k6=Z7("div","tag",Y6);Z7("i","",k6),Z7("span","",k6,"REPLAY"),w6=Z7("div","line ink",Y6),s=Z7("div","hud-target ink-sm",t)}function q7(t){let k6=r!==null&&!v6&&t.run.phase!=="summary";if(z7(Y6,"display",k6?"flex":"none"),k6){let Y7=Y6.querySelector(".tag i");z7(Y7,"opacity",(0.45+0.55*(0.5+0.5*Math.cos(X*5))).toFixed(3)),H.classList.add("show"),z7(H,"opacity","1")}else if(r!==null)H.classList.remove("show");z7(s,"display",B6!==null&&!v6?"block":"none");let c6=X-Q6;z7(s6,"opacity",(c6<2.4?R3(c6/0.12)*R3((2.4-c6)/0.3):0).toFixed(3))}function S7(t){k=Z7("div","hud-title",t);let k6=Z7("div","logo",k);Z7("div","banner",k6).innerHTML=UX("brushTitle","#45b6ff","#0f63c4"),Z7("div","word ink-xl",k6,"SKIMLINE"),Z7("div","sub ink-sm",k,"SKIMBOARD SURF");let c6=typeof matchMedia==="function"&&matchMedia("(pointer: coarse)").matches;Z7("div","tap ink",k,c6?"TAP TO START":"PRESS ENTER TO START"),q=HX(k,"title")}function m7(t){j=Z7("div","hud-sheet",t);let k6=Z7("div","sheet-card",j);Z7("h2","",k6,"PAUSED");let c6=Z7("button","hud-again",k6);c6.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg><span>RESUME</span>',c6.addEventListener("click",()=>d6(!1));let Y7=Z7("div","sheet-row",k6),r6=Z7("button","sheet-btn",Y7);r6.innerHTML=`${BX}<span>RESTART</span>`,r6.addEventListener("click",()=>{M=!1,j.classList.remove("show"),J.classList.remove("hidden"),Y("restart")}),I=Z7("button","sheet-btn toggle",Y7),I.addEventListener("click",()=>g3.set({music:!g3.get().music})),V=Z7("button","sheet-btn toggle",Y7),V.addEventListener("click",()=>g3.set({sfx:!g3.get().sfx})),F=Z7("button","sheet-btn toggle",Y7),F.addEventListener("click",()=>g3.set({controls:!g3.get().controls}));let J7=()=>{let b7=g3.get();I.innerHTML=`<span>MUSIC</span><b>${b7.music?"ON":"OFF"}</b>`,V.innerHTML=`<span>SOUND</span><b>${b7.sfx?"ON":"OFF"}</b>`,F.innerHTML=`<span>SHOW CONTROLS</span><b>${b7.controls?"ON":"OFF"}</b>`,F.classList.toggle("off",!b7.controls),I.classList.toggle("off",!b7.music),V.classList.toggle("off",!b7.sfx)};J7(),g3.subscribe(J7),Z7("div","sheet-howto-title",k6,"HOW TO PLAY");let X7=Z7("div","sheet-howto",k6);w=$K.map(([b7])=>{let F7=Z7("div","cell",X7);return Z7("div","ico",F7).innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${b7}</svg>`,{gesture:Z7("b","",F7),action:Z7("span","",F7)}}),p7()}function p7(){let t=!C7;try{t=window.matchMedia("(pointer: coarse)").matches||!C7&&!window.matchMedia("(pointer: fine)").matches}catch{}$K.forEach(([,k6,c6,Y7],r6)=>{let J7=w[r6];if(!J7)return;p2(J7.gesture,t?k6:c6),p2(J7.action,Y7)})}function d6(t){if(t===M)return;if(M=t,t)p7();j.classList.toggle("show",t),J.classList.toggle("hidden",t),Y(t?"pause":"resume")}let C7=!1,i7=(t)=>{if(C7=!0,t.key==="Escape"||t.key==="p"||t.key==="P")d6(!M);else if((t.key==="Enter"||t.key===" ")&&g&&S<0)S=X},h7=()=>{if(g&&S<0)S=X};async function D3(){let t=document.fonts;if(!t?.load)return;let k6=[t.load('italic 900 32px "Skim Display"',"SKIMLINE 0123456789x!"),t.load('italic 800 20px "Skim Condensed"',"RUN SUMMARY 0123456789"),t.load('700 16px "Skim Condensed"',"TOTAL DISTANCE 0123456789")];await Promise.race([Promise.all(k6).catch(()=>{}),new Promise((c6)=>setTimeout(c6,2500))])}function Z3(t,k6,c6,Y7=0){if(!R)return;if(x.find((F7)=>F7.text===t&&X-F7.born<0.3))return;let J7=Z7("div",`hud-co ${k6}`,R);if(k6==="banner"||k6==="bad"){let F7=`brush${b++}`;Z7("div","banner",J7).innerHTML=k6==="bad"?UX(F7,"#ff7a5c","#c22d2d",b):UX(F7,"#3fb0ff","#1366c9",b),Z7("div","text ink",J7,t)}else{let F7=t.split(" "),o7=k6==="perfect"&&F7.length>=2?[F7.slice(0,Math.ceil(F7.length/2)).join(" "),F7.slice(Math.ceil(F7.length/2)).join(" ")]:[t],r7=Z7("div","text ink",J7);o7.forEach((D5,j7)=>{if(j7)r7.appendChild(document.createElement("br"));r7.appendChild(document.createTextNode(D5))})}if(Y7>0)Z7("div","pts ink-sm",J7,`+${A5(Y7)}`);let X7=J7.offsetHeight||40,b7={el:J7,style:k6,text:t,born:X,until:X+Math.max(0.6,c6),y:0,height:X7};x.unshift(b7);while(x.length>QZ)x.pop().el.remove()}function m3(){let t=0;for(let k6=0;k6<x.length;k6++){let c6=x[k6],Y7=X-c6.born;if(X>c6.until+a1){c6.el.remove(),x.splice(k6--,1);continue}c6.y=Y7<0.000001?t:c6.y+(t-c6.y)*Math.min(1,N*16);let r6=Y7/LZ,J7=R3((X-c6.until)/a1),X7=0,b7=1,F7=0,o7=1;if(c6.style==="banner"||c6.style==="bad"){F7=-7;let j7=P5(r6*1.25),t7=c6.el.firstElementChild;z7(t7,"transform",`scaleX(${(j7*(1-YK(J7))).toFixed(3)})`),z7(t7,"transform-origin",J7>0?"100% 50%":"0% 50%");let R7=R3((Y7-0.06)/0.22),J3=c6.el.children[1];z7(J3,"transform",`translateX(${((1-b4(R7,1.4))*-1.5+J7*1.2).toFixed(3)}em)`),z7(J3,"opacity",(R3(R7*3)*(1-J7)).toFixed(3)),b7=1+0.12*(1-P5(r6))}else F7=-5,b7=r6<1?1.75-0.75*b4(r6,2.4):1,o7=R3(r6*4)*(1-J7),X7=-2.2*YK(J7),F7+=(1-P5(r6))*-6;let r7=c6.el.querySelector(".pts");if(r7){let j7=R3((Y7-0.12)/0.2);z7(r7,"opacity",(j7*(1-J7)).toFixed(3)),z7(r7,"transform",`translateY(${((1-P5(j7))*0.6).toFixed(3)}em)`)}z7(c6.el,"opacity",o7.toFixed(3)),z7(c6.el,"transform",`translate(${X7.toFixed(3)}em, ${c6.y.toFixed(1)}px) rotate(${F7.toFixed(2)}deg) scale(${b7.toFixed(3)})`);let D5=r7&&(c6.style==="banner"||c6.style==="bad")?c6.height*0.35:0;t+=(c6.height*1.2+D5+6)*(1-J7)}}function u(t){if(r)return;if(S6.has(t))return;if(S6.add(t),h===t||t==="land"&&h==="land")W7(h);g3.practised(t)}let X6=(t)=>g3.get().controls||!g3.learnt(t);function I6(t){let k6=t.run.phase,c6=t.input.count;if(t.run.ending)return{kind:"none"};switch(k6){case"runup":if(M6<3&&X6("swipe"))return{kind:"swipe"};if(X6("flick"))return{kind:"flick"};return{kind:"none"};case"throw":case"mount":return c6<2&&X6("place")?{kind:"place",front:r1,back:t1}:{kind:"none"};case"skim":case"wave":{if(X6("steer")&&!_6){let Y7=t.run.nextSetIn,r6=k6==="skim"&&t.run.phaseTime<3.5,J7=Y7!==void 0?Y7>0&&Y7<4:k6==="skim"&&t.run.phaseTime>9&&t.run.phaseTime<13;if(r6||J7)return{kind:"steer"}}if(E6<4&&X6("pump")&&t.run.phaseTime<11&&k6==="skim")return{kind:"pump"};if(k6==="wave"&&X6("jump")&&!F6)return{kind:"jump"};return{kind:"none"}}case"air":return c6<2&&X6("land")?{kind:"place",front:r1,back:t1}:{kind:"none"};default:return{kind:"none"}}}let C6=(t,k6)=>t.kind===k6.kind;function O6(t){let k6=t.run.phase,c6=t.input.count;if(k6==="runup"&&c6>0&&q6===0){if(M6++,M6===3&&h==="swipe")W7("swipe")}q6=c6;let Y7=t.board.pumping;if((k6==="skim"||k6==="wave")&&Y7!==g6){if(E6++,E6===4&&h==="pump")W7("pump");if(E6>=4)u("pump")}g6=Y7;let r6=t.input,J7=r6.count>=2&&!!r6.front&&!!r6.back;if(J7&&$6<2)h6=r6.angle,c=r6.center.x;if($6=r6.count,r6.steer!==void 0&&Number.isFinite(r6.steer))L6=V6(r6.steer,-1,1);else if(J7){let X7=Math.atan2(Math.sin(r6.angle-h6),Math.cos(r6.angle-h6));n=V6(X7/EZ,-1,1),K6=V6((r6.center.x-c)/HZ,-1,1),L6=V6(n+K6,-1,1)}else L6=0;if(r6.steer!==void 0&&Number.isFinite(r6.steer))n=L6,K6=0;else if(!J7)n=K6=0;if((k6==="skim"||k6==="wave")&&Math.abs(L6)>UZ){if(e+=N,e>=BZ)_6=!0,u("steer")}else e=Math.max(0,e-N)}function e6(t,k6){switch(t.kind){case"none":return null;case"place":return k6==="air"?"land":"place";default:return t.kind}}function W7(t){if(r)return;m=X,H6=t}function D7(t){let k6=t.run.phase,c6=v6||M||g||!!r,Y7=c6?null:e6(d??I6(t),k6),r6=H6!==null&&X-m<DK;if(r6&&!c6)Y7=H6;let J7=!1;if(!Y7&&!c6&&(k6==="skim"||k6==="wave")&&!t.run.ending&&Math.abs(L6)>0.5)Y7="mirror",J7=!0;if(M)N6=0;if(Y7!==h){if(N6=Math.max(0,N6-N*7),N6<=0)h=Y7,U6=X}else N6=Math.min(1,N6+N*5);let b7=h,F7=b7?N6*GZ:0;A6+=((J7?0.62:1)-A6)*Math.min(1,N*6),z7(E.el,"transform",`scale(${A6.toFixed(3)})`);let o7=t.input,r7=o7.count>0&&!r?{count:o7.count,hasFront:!!o7.front,hasBack:!!o7.back,twist:n,slide:K6,pumping:t.board.pumping,dragX:o7.front?o7.front.x-o7.front.startX:o7.back?o7.back.x-o7.back.startX:0,dragY:o7.front?o7.front.y-o7.front.startY:o7.back?o7.back.y-o7.back.startY:0}:null,D5=r6&&b7===H6?(X-m)/DK:-1,j7=b7?e1[b7][C7?1:0]:"";E.render(b7??"mirror",X-U6,F7,r7,D5,j7)}function L7(t,k6){let c6=t.score,Y7=WZ.has(t.run.phase)&&!v6?1:0;if(T=k6?Y7:V6(T+Math.sign(Y7-T)*N*5,0,1),z7(L,"opacity",T.toFixed(3)),z7(L,"transform",`translateY(${((1-P5(T))*-1.2).toFixed(3)}em)`),c6.total>f+40&&!k6)y=X;if(f=c6.total,k6||Math.abs(c6.total-z)<1)z=c6.total;else z+=(c6.total-z)*Math.min(1,N*9)+Math.sign(c6.total-z)*Math.min(Math.abs(c6.total-z),N*30);p2(Q,CZ(z));let r6=(X-y)/0.3;if(z7(Q,"transform",`scale(${(r6<1?1+0.18*Math.sin(r6*Math.PI):1).toFixed(3)})`),c6.multiplier>o&&!k6)p=X,v=0;if(k6||c6.multiplier<o)v=c6.flow;if(o=c6.multiplier,v+=(c6.flow-v)*Math.min(1,N*8),k6)v=c6.flow;p2(W,`x${c6.multiplier}`),z7(O,"stroke-dashoffset",(l*(1-R3(v))).toFixed(2));let J7=(X-p)/0.45,X7=J7<1?1+0.38*Math.sin(J7*Math.PI)*(1-J7*0.6):1;z7(Z,"transform",`scale(${X7.toFixed(3)})`),z7(C,"opacity",(J7<1?0.9*(1-J7):0).toFixed(3)),z7(C,"transform",`translate(-50%, -50%) scale(${(J7<1?1+0.9*P5(J7):1).toFixed(3)})`);let b7=R3(v)*s1;B.forEach((F7,o7)=>z7(F7,"transform",`scaleX(${R3(b7-o7).toFixed(3)})`))}function H7(){if(!v6)return;let t=X-D6,k6=P5(t/0.24);z7(A,"transform",`translateX(${((1-k6)*3).toFixed(3)}em)`),z7(A,"opacity",R3(t/0.12).toFixed(3)),Z6.forEach((J7,X7)=>{let b7=R3((t-0.08-X7*0.025)/0.16);z7(J7,"opacity",b7.toFixed(3)),z7(J7,"transform",`translateX(${((1-P5(b7))*1.2).toFixed(3)}em)`)});for(let J7 of P6){let X7=P5((t-J7.at)/0.28);p2(J7.el,J7.fmt(J7.value*X7))}let c6=A.querySelector(".bar i");if(c6)z7(c6,"transform",`scaleX(${(Number(c6.dataset.v??0)*P5((t-0.15)/0.3)).toFixed(3)})`);let Y7=(t-0.3)/0.14;z7(_,"display",l6?"block":"none"),z7(_,"opacity",R3(Y7*3).toFixed(3)),z7(_,"transform",`rotate(-9deg) scale(${(Y7<1?2.3-1.3*P5(Y7):1+0.03*Math.sin((t-0.44)*5)).toFixed(3)})`);let r6=b4((t-0.18)/0.22,1.6);z7(P,"opacity",R3((t-0.18)/0.1).toFixed(3)),z7(P,"transform",`translateY(${((1-r6)*1.5).toFixed(3)}em)`),z7(H,"opacity",R3((t-0.22)/0.12).toFixed(3))}function w7(t){if(!g)return;if(S<0&&t.run.phase!=="runup"&&t.run.phase!=="menu")S=X;let k6=S<0?0:R3((X-S)/0.3);if(k6>=1){g=!1,z7(k,"display","none");return}z7(k,"display","flex"),z7(k,"opacity",(1-k6).toFixed(3));let c6=k.querySelector(".logo"),Y7=b4(X/0.4,1.6);z7(c6,"transform",`rotate(-6deg) scale(${((0.6+0.4*Y7)*(1+k6*0.25)).toFixed(3)})`),q.render("title",X,0.9,null,-1,e1.title[C7?1:0]);let r6=k.querySelector(".tap");z7(r6,"opacity",(0.55+0.45*(0.5+0.5*Math.cos(X*4))).toFixed(3)),z7(r6,"transform",`scale(${(1+0.04*Math.cos(X*4)).toFixed(3)})`)}let x7={async init(t){D=t,t.replaceChildren(),t.classList.add("hud"),J=Z7("button","hud-pause",t),J.innerHTML=FZ,J.setAttribute("aria-label","Pause"),J.addEventListener("click",()=>d6(!M)),I7(t),R=Z7("div","hud-callouts",t),B7(t),N7(t),G7(t),S7(t),m7(t);let k6=window.__skim?.options;if(g=!!k6&&!k6.phase&&!k6.autopilot&&!r,!g)z7(k,"display","none");k7(),window.addEventListener("pointerdown",h7,{capture:!0,passive:!0}),window.addEventListener("keydown",i7),window.__skimHud=x7,await D3()},update(t,k6){if(!D)return;N=Math.min(k6.dt,0.1)/V6(t.timeScale||1,0.2,1),X+=N;let c6=!1;for(let r6 of k6.events)switch(r6.type){case"reset":c6=!0;for(let J7 of x)J7.el.remove();x.length=0,M6=0,E6=0,S6=new Set,_6=!1,e=0,N6=0,h=null,F6=!1,H6=null;break;case"score":if(r6.kind!=="distance"&&r6.label){let J7=ZZ[r6.kind]??"info";Z3(r6.label,J7,J7==="info"?1:1.5,r6.points)}break;case"wipeout":x7.callout("WIPEOUT!","bad",1.8);break;case"judgement":if(r6.grade==="perfect"||r6.grade==="good")if(r6.what==="throw")u("flick");else if(r6.what==="mount")u("place");else u("land");break;case"phase":if(r6.from==="runup"&&r6.to==="throw"&&M6>=3)u("swipe");break;case"launch":F6=!0,u("jump");break}if($7=t.score.best,k6.width>0&&k6.height>0)y6=k6.width/k6.height;O6(t);let Y7=t.run.phase==="summary"&&t.run.summary!==null;if(Y7&&!v6)x7.showSummary(t.run.summary);else if(!Y7&&v6)x7.hideSummary();L7(t,c6),m3(),D7(t),H7(),q7(t),w7(t),z7(D,"visibility",K?"visible":"hidden")},callout(t,k6,c6=1.4){Z3(t,k6,c6)},setFingerHint(t){d=t.kind==="none"?null:t},showSummary(t){v6=!0,D6=X,A.replaceChildren(),P6=[],Z6=[];let k6=r!==null,c6=B6;l6=t.newBest&&!k6,Z7("h2","",A,k6?U7(r.name)?`${U7(r.name)}'S RUN`:"SHARED RUN":"RUN SUMMARY");let Y7=Z7("div","body",A),r6=(j7,t7,R7,J3)=>{P6.push({el:j7,value:t7,fmt:R7,at:J3}),j7.textContent=R7(0)},J7=(j7,t7="")=>{let R7=Z7("div",`row ${t7}`,Y7);return Z6.push(R7),Z7("span","",R7,j7),Z7("b","",R7)},X7=Z7("div","row head total",Y7);if(Z6.push(X7),Z7("span","",X7,"SCORE"),r6(Z7("b","",X7),t.total,A5,0.1),X7.appendChild(_),c6&&!k6){let j7=t.total-c6.total,t7=U7(c6.name),R7=Z7("div",`row verdict ${j7>0?"win":"lose"}`,Y7);Z6.push(R7),Z7("span","",R7,j7>0?t7?`YOU BEAT ${t7}!`:"YOU BEAT IT!":j7===0?t7?`TIED WITH ${t7}`:"A TIE":`${A5(-j7)} SHORT OF ${t7||"THE TARGET"}`),Z7("b","",R7,j7>0?`+${A5(j7)}`:A5(c6.total))}r6(J7("DISTANCE"),t.distance,(j7)=>`${j7.toFixed(1)} m`,0.11),r6(J7("TOP SPEED"),t.topSpeed*3.6,(j7)=>`${j7.toFixed(0)} km/h`,0.12),r6(J7("AIRS"),t.airs,(j7)=>`${Math.round(j7)}${t.airs>0?`  ·  ${t.bestAirTime.toFixed(1)}s best`:""}`,0.14),r6(J7("TRICK POINTS","accent"),t.trickPoints,A5,0.16);let b7=Z7("div","bar",Y7);Z6.push(b7);let F7=Z7("i","",b7);F7.dataset.v=String(R3(t.total>0?t.trickPoints/t.total:0));let o7=new Map;for(let j7 of t.bonuses){let t7=j7.label.replace(/!+$/,""),R7=o7.get(t7)??{n:0,pts:0};R7.n++,R7.pts+=j7.points,o7.set(t7,R7)}let r7=[...o7].sort((j7,t7)=>t7[1].pts-j7[1].pts),D5=r7.length>5?r7.slice(0,4):r7;if(D5.forEach(([j7,t7],R7)=>{r6(J7(t7.n>1?`${j7} ×${t7.n}`:j7,"bonus"),t7.pts,(J3)=>`+${A5(J3)}`,0.18+R7*0.02)}),r7.length>D5.length){let j7=r7.slice(D5.length),t7=j7.reduce((R7,[,J3])=>R7+J3.pts,0);r6(J7(`+${j7.length} MORE BONUSES`,"bonus"),t7,(R7)=>`+${A5(R7)}`,0.28)}if(!t.newBest&&!k6)p2(J7("BEST","best"),A5(Math.max($7,t.total)));if(U.classList.add("show"),U.classList.toggle("replay",k6),H.classList.toggle("show",!k6&&!J6),z7(R6,"display",k6?"none":"flex"),z7(G6,"display",k6||!J6?"none":"flex"),z7(n6,"display",k6||!J6?"none":"block"),z7(f6,"display",k6?"flex":"none"),z7(W6,"display",k6?"flex":"none"),!k6)i6();H7()},hideSummary(){K7(!1),Q6=-10,v6=!1,U?.classList.remove("show"),H?.classList.remove("show")},setVisible(t){K=t,D?.classList.toggle("hud-hidden",!t)},onAction(t){$.push(t)},setReplay(t){if(r=t?{name:B2(t.name),total:Math.max(0,Math.round(Number(t.total)||0))}:null,D?.classList.toggle("replaying",r!==null),!r){H?.classList.remove("show");return}if(g=!1,k)z7(k,"display","none");let k6=U7(r.name);if(w6)w6.textContent=`${k6||"THIS RUN"} SCORED ${A5(r.total)} — CAN YOU BEAT IT?`},setChallenge(t){if(B6=t?{name:B2(t.name),total:Math.max(0,Math.round(Number(t.total)||0))}:null,s)s.textContent=B6?`TARGET ${A5(B6.total)}${U7(B6.name)?`  ·  ${U7(B6.name)}`:""}`:""},setShare(t){J6=t},dispose(){window.removeEventListener("pointerdown",h7,{capture:!0}),window.removeEventListener("keydown",i7),D?.replaceChildren(),D=null,$.length=0,x.length=0}};return x7}function JK(D){let $=new URLSearchParams(D).get("gpu");return $==="mesh"?"mesh":$==="1"||$==="pass"?"pass":"off"}function LK(D,$){let Y=D.getContext(),X=$==="off"?null:Y.getExtension("EXT_disjoint_timer_query_webgl2"),N=[],K=[],M={},J={},L=null,Q=new WeakSet,B=(O)=>{if(!X||L)return;let C=K.pop()??Y.createQuery();if(!C)return;Y.beginQuery(X.TIME_ELAPSED_EXT,C),L={q:C,label:O}},Z=()=>{if(!X||!L)return;Y.endQuery(X.TIME_ELAPSED_EXT),N.push(L),L=null},W=(O)=>{if(O.name)return O.name;let C=O.material,G=O.geometry?.attributes?.position?.count??0,E=O.parent,q="";while(E&&!E.isScene){if(E.name){q=E.name+"/";break}E=E.parent}return`${q}${C?.name||C?.type||O.type}#${G}`};return{mode:$,supported:!!X,begin:B,end:Z,poll(){if(!X)return;let O=Y.getParameter(X.GPU_DISJOINT_EXT),C=!1;while(N.length){let G=N[0];if(!Y.getQueryParameter(G.q,Y.QUERY_RESULT_AVAILABLE))break;N.shift();let E=Y.getQueryParameter(G.q,Y.QUERY_RESULT);if(K.push(G.q),!O)M[G.label]=(M[G.label]??0)+E/1e6;C=!0}if(!C)return;let R=0;for(let G in M){let E=M[G];R+=E,J[G]=J[G]===void 0?E:J[G]*0.9+E*0.1,M[G]=0}J.total=J.total===void 0?R:J.total*0.9+R*0.1},read(){return{...J}},hookScene(O){if(!X||$!=="mesh")return;O.traverse((C)=>{let R=C;if(!(R.isMesh||R.isPoints||R.isSprite||R.isLine)||Q.has(C))return;Q.add(C);let G=W(C),E=C.onBeforeRender,q=C.onAfterRender;C.onBeforeRender=function(...F){E.apply(this,F),B(G)},C.onAfterRender=function(...F){Z(),q.apply(this,F)}})}}}var FD=6,h4=80,_Z=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,PZ=`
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
}`,AZ=`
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
}`,VZ=`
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
}`,IZ=`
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
}`,kZ=`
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
}`;function CX(D,$=4){try{let Y=new U3(4,4,{type:b3,samples:$}),X=D.getRenderTarget();D.setRenderTarget(Y);let N=D.getContext(),K=N.checkFramebufferStatus(N.FRAMEBUFFER)===N.FRAMEBUFFER_COMPLETE;return D.setRenderTarget(X),Y.dispose(),K}catch{return!1}}function TZ(D,$,Y,X,N=!0){let K=$,M=2,J=2,L=N&&CX(D),Q=new Y3;Q.setAttribute("position",new l7([-1,-1,0,3,-1,0,-1,3,0],3));let B=new w2,Z=new G2(-1,1,1,-1,0,1),W=new a7(Q);W.frustumCulled=!1,B.add(W);let O={type:N?b3:H3,format:O3,minFilter:L3,magFilter:L3,wrapS:p5,wrapT:p5,generateMipmaps:!1,stencilBuffer:!1},C=typeof location<"u"?new URLSearchParams(location.search):null,R=C?.get("msaa")?Number(C.get("msaa")):null,G=C?.get("bloom")==="0",E=(V)=>!L||!V.post?0:R!==null?R:V.tier==="high"?4:V.tier==="medium"?2:0,q=new U3(M,J,{...O,depthBuffer:!0,samples:E(K)}),F=[],U=(V,z,f=_Z)=>new E3({vertexShader:f,fragmentShader:V,uniforms:z,depthTest:!1,depthWrite:!1,blending:R5,toneMapped:!1}),A=U(PZ,{uTex:{value:null},uTexel:{value:new v7},uThreshold:{value:1},uKnee:{value:0.6}}),P=U(AZ,{uTex:{value:null},uTexel:{value:new v7}}),H=U(VZ,{uTex:{value:null},uTexel:{value:new v7},uWeight:{value:1}});H.blending=u5,H.blendEquation=K2,H.blendSrc=Q5,H.blendDst=Q5,H.transparent=!0;let _=U(kZ,{uScene:{value:null},uBloom:{value:null},uBloomStrength:{value:0},uSunUv:{value:new v7(0.5,0.5)},uSunOn:{value:0},uAspect:{value:1.7777777777777777},uFlare:{value:1},uTime:{value:0},uVignette:{value:0.34}},IZ);_.toneMapped=!0;let k=new i,j=new i;function I(){for(let T of F)T.dispose();if(F=[],!K.bloom||!K.post||G)return;let V=K.tier==="high"?6:5,z=M,f=J;for(let T=0;T<V;T++)if(z=Math.max(2,Math.floor(z/2)),f=Math.max(2,Math.floor(f/2)),F.push(new U3(z,f,{...O,depthBuffer:!1})),Math.min(z,f)<=8)break}function w(V,z){W.material=V,D.setRenderTarget(z),D.render(B,Z)}return{render(V,z,f,T){let y=D.autoClear;if(D.autoClear=!0,D.setRenderTarget(q),X.mode==="pass")X.begin("scene");if(D.render(z,f),X.mode==="pass")X.end(),X.begin("post");let o=D.info.autoReset;D.info.autoReset=!1,D.autoClear=!1;let v=F.length;if(v>0){A.uniforms.uTex.value=q.texture,A.uniforms.uTexel.value.set(1/M,1/J),w(A,F[0]);for(let b=1;b<v;b++){let d=F[b-1];P.uniforms.uTex.value=d.texture,P.uniforms.uTexel.value.set(1/d.width,1/d.height),w(P,F[b])}for(let b=v-2;b>=0;b--){let d=F[b+1];H.uniforms.uTex.value=d.texture,H.uniforms.uTexel.value.set(1/d.width,1/d.height),H.uniforms.uWeight.value=1,w(H,F[b])}}let p=_.uniforms;p.uScene.value=q.texture,p.uBloom.value=v>0?F[0].texture:null,p.uBloomStrength.value=v>0?0.36/v:0,p.uAspect.value=M/J,p.uTime.value=T.time,f.getWorldDirection(j);let l=j.x*Y.x+j.y*Y.y+j.z*Y.z,x=0;if(l>0.05){k.set(f.position.x+Y.x*1000,f.position.y+Y.y*1000,f.position.z+Y.z*1000).project(f);let b=Math.max(Math.abs(k.x),Math.abs(k.y));x=1-Math.min(Math.max((b-0.9)/0.1,0),1),p.uSunUv.value.set(k.x*0.5+0.5,k.y*0.5+0.5)}if(p.uSunOn.value=x,p.uFlare.value=K.post?1:0,w(_,null),X.mode==="pass")X.end();D.info.autoReset=o,D.autoClear=y},setSize(V,z,f){let T=Math.max(2,Math.floor(V*f)),y=Math.max(2,Math.floor(z*f));if(T===M&&y===J&&F.length>0===(K.bloom&&K.post&&!G))return;M=T,J=y,q.setSize(M,J),I()},setQuality(V){let z=E(V);if(K=V,q.samples!==z)q.dispose(),q=new U3(M,J,{...O,depthBuffer:!0,samples:z});I()},dispose(){q.dispose();for(let V of F)V.dispose();F=[],A.dispose(),P.dispose(),H.dispose(),_.dispose(),Q.dispose()}}}var QK=(D,$)=>{let Y=new iY({canvas:D,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance",stencil:!1});if(!Y.capabilities.isWebGL2)throw Error("WebGL2 is required");Y.outputColorSpace=O0,Y.toneMapping=h3.render.toneMapping==="agx"?n0:c0,Y.toneMappingExposure=h3.render.exposure,Y.shadowMap.enabled=$.shadows,Y.shadowMap.type=I2,Y.setClearColor(new O7(15185292),1);let X=LK(Y,typeof location<"u"?JK(location.search):"off"),N=new w2,K=new $5(h3.camera.fov,1.7777777777777777,h3.camera.near,h3.camera.far);K.position.set(0,2,-30),K.lookAt(0,1,0);let M=c5(),J=new U4(new O7(1,0.75,0.5),7.5);J.castShadow=$.shadows,J.shadow.mapSize.set($.shadowMapSize,$.shadowMapSize);let L=J.shadow.camera;L.left=-FD,L.right=FD,L.top=FD,L.bottom=-FD,L.near=1,L.far=h4*2,L.updateProjectionMatrix(),J.shadow.bias=-0.0005,J.shadow.normalBias=0.02,J.shadow.radius=2.2,N.add(J,J.target);let Q=new E4(new O7(0.62,0.76,1),new O7(1,0.7,0.46),1.25);N.add(Q),N.fog=new t0(new O7(0.78,0.42,0.27),0.0013);let B=new i(M.x,M.y,M.z).normalize(),Z=new i(0,1,0).cross(B).normalize(),W=new i().crossVectors(B,Z).normalize(),O=new i,C=null,R=null,G=1,E=1,q=1,F=null,U=[],A=[],P=(I)=>{I.preventDefault();for(let w of U)w()},H=()=>{G=E=0,j.resize();for(let I of A)I()};D.addEventListener("webglcontextlost",P,!1),D.addEventListener("webglcontextrestored",H,!1);let _=Y.getContext(),k={halfFloatRT:CX(Y,0),msaaHalfFloat:CX(Y,4),floatLinear:Y.extensions.has("OES_texture_float_linear"),timerQuery:Y.extensions.has("EXT_disjoint_timer_query_webgl2"),maxTextureSize:Y.capabilities.maxTextureSize,maxSamples:Y.capabilities.maxSamples,renderer:(()=>{let I=_.getExtension("WEBGL_debug_renderer_info");return String(I?_.getParameter(I.UNMASKED_RENDERER_WEBGL):_.getParameter(_.RENDERER))})()},j={caps:k,gl:Y,scene:N,camera:K,sun:J,hemi:Q,sunDirection:M,quality:$,setPostChain(I){if(C&&C!==I)C.dispose();if(I!==R)R=null;C=I,C?.setSize(G,E,q)},setQuality(I){if(j.quality=I,Y.shadowMap.enabled=I.shadows,J.castShadow=I.shadows,J.shadow.mapSize.x!==I.shadowMapSize)J.shadow.mapSize.set(I.shadowMapSize,I.shadowMapSize),J.shadow.map?.dispose(),J.shadow.map=null;R?.setQuality(I),j.resize()},resize(){let I=Math.max(1,D.clientWidth||window.innerWidth),w=Math.max(1,D.clientHeight||window.innerHeight),V=F??Math.min(window.devicePixelRatio||1,j.quality.dprCap);if(I===G&&w===E&&V===q)return;G=I,E=w,q=V,Y.setPixelRatio(q),Y.setSize(I,w,!1),K.aspect=I/w,K.updateProjectionMatrix(),C?.setSize(I,w,q)},render(I,w){let V=2*FD/J.shadow.mapSize.x;O.set(w.x,w.y+1.3,w.z);let z=Math.round(O.dot(Z)/V)*V,f=Math.round(O.dot(W)/V)*V,T=O.dot(B);if(O.set(Z.x*z+W.x*f+B.x*T,Z.y*z+W.y*f+B.y*T,Z.z*z+W.z*f+B.z*T),J.target.position.copy(O),J.position.set(O.x+B.x*h4,O.y+B.y*h4,O.z+B.z*h4),J.target.updateMatrixWorld(),X.mode==="mesh")X.hookScene(N);if(C)C.render(Y,N,K,I);else Y.setRenderTarget(null),Y.render(N,K);X.poll()},setDprOverride(I){F=I===null?null:Math.max(0.5,Math.min(I,4)),j.resize()},gpuTimes(){return X.supported?X.read():null},onContextLost(I){U.push(I)},onContextRestored(I){A.push(I)},stats(){return{calls:Y.info.render.calls,triangles:Y.info.render.triangles,textures:Y.info.memory.textures,programs:Y.info.programs?.length??0}},dispose(){D.removeEventListener("webglcontextlost",P,!1),D.removeEventListener("webglcontextrestored",H,!1),C?.dispose(),Y.dispose()}};j.resize();{if(!k.halfFloatRT)console.warn("[skim] RGBA16F not renderable: 8-bit post chain (no HDR bloom)");R=TZ(Y,$,M,X,k.halfFloatRT),j.setPostChain(R)}return j};var x4=1.117,zZ=0.0005,SZ=7411,OD=512,FX=8,WK=`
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
`,wZ=`
precision highp float;
precision highp sampler2D;
${WK}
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
  for (int i = 0; i < ${OD}; i++) {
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
`,jZ=(D)=>Math.min(1,Math.max(0,D));function vZ(){let D=Q3(SZ),$=c5(),Y=Math.atan2($.x,$.z),X=new Float32Array(OD*2*4),N=0,K=Math.PI/180,M=(Z,W,O,C,R,G,E)=>{if(N>=OD)return;let q=Math.cos(W),F=N*4;X[F]=Math.sin(Z)*q,X[F+1]=Math.sin(W),X[F+2]=Math.cos(Z)*q,X[F+3]=O;let U=(OD+N)*4;X[U]=C,X[U+1]=R,X[U+2]=G,X[U+3]=E,N++},J=(Z,W,O,C,R,G)=>{let E=Math.atan2(Math.sin(Z-Y),Math.cos(Z-Y)),q=O/2+7*K;if(Math.abs(E)<q&&W<24*K)E=(E<0?-1:1)*q,Z=Y+E;let F=D(),U=D()*0.6-0.3;for(let P=0;P<G;P++){let H=(P+0.5)/G*2-1+(D()-0.5)*(1.2/G),_=Math.max(0,1-Math.pow(Math.abs(H-U),1.6)),k=C*(0.27+0.3*_)*(0.85+0.3*D()),j=W+k*0.5+_*C*0.38*D();M(Z+H*O*0.5/Math.cos(j),j,k,W,R,F,C)}let A=G>=7?3:1;for(let P=0;P<A;P++){let H=U+(D()-0.5)*0.45,_=C*(0.34+0.12*D()),k=W+C*(0.55+0.25*D());M(Z+H*O*0.5/Math.cos(k),k,_,W,R,F,C)}},L=14;for(let Z=0;Z<L;Z++){let W=(Z+0.15+D()*0.7)/L*Math.PI*2;J(W,(7+D()*12)*K,(14+D()*12)*K,(6.5+D()*5)*K,0.1+D()*0.16,10+Math.floor(D()*4))}let Q=9;for(let Z=0;Z<Q;Z++){let W=(Z+D()*0.9)/Q*Math.PI*2;J(W,(2.4+D()*3.6)*K,(15+D()*16)*K,(1+D()*1)*K,0.5+D()*0.2,12+Math.floor(D()*4))}for(let Z=0;Z<26;Z++){let W=D()*Math.PI*2,O=(6+D()*D()*34)*K,C=(1.6+D()*2.2)*K,R=jZ(0.42-O*0.8+D()*0.15),G=2+D()*0.99,E=2+Math.floor(D()*3);for(let q=0;q<E;q++)M(W+q*C*1.3/Math.cos(O),O+(D()-0.5)*C*0.4,C*(1-q*0.15),O-C*0.8,R,G,C*2)}let B=4;for(let Z=0;Z<B;Z++){let W=(Z+0.2+D()*0.6)/B*Math.PI*2+0.5;J(W,(25+D()*12)*K,(20+D()*14)*K,(8+D()*5)*K,0.03+D()*0.06,8+Math.floor(D()*2))}return{data:X,count:N}}function fZ(){let D=c5(),$=new U3(2048,512,{type:b3,format:O3,minFilter:L3,magFilter:L3,wrapS:M2,wrapT:p5,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),Y={uSunDir:{value:new i(D.x,D.y,D.z)},uSunColor:{value:new O7(1,0.78,0.52).multiplyScalar(6)},uSkyZenith:{value:new O7(0.1,0.25,0.42)},uSkyMid:{value:new O7(0.46,0.4,0.42)},uSkyHorizon:{value:new O7(0.82,0.385,0.215)},uSkyHaze:{value:new O7(0.84,0.44,0.27)},uSkyGlow:{value:new O7(1,0.48,0.18)},uSkyCloudTex:{value:$.texture},uSkyCloudRot:{value:0}};return{glsl:WK,uniforms:Y,cloudTarget:$}}function ZK(){let D=fZ(),$=null,Y=null,X=null,N=null,K=null,M=new G2(-1,1,1,-1,0,1);async function J(){for(let Q=0;Q<FX;Q++)L(Q,Q+1),Y?.renderer.gl.getContext().flush(),await new Promise((B)=>setTimeout(B,0))}function L(Q=0,B=FX){if(!Y||!K)return;let Z=Y.renderer.gl,W=D.cloudTarget,O=Z.getRenderTarget(),C=Z.autoClear;Z.autoClear=!1;let R=Math.ceil(W.width/FX);W.scissorTest=!0;for(let G=Q;G<B;G++)W.scissor.set(G*R,0,Math.min(R,W.width-G*R),W.height),Z.setRenderTarget(W),Z.render(K,M);W.scissorTest=!1,W.scissor.set(0,0,W.width,W.height),Z.setRenderTarget(O),Z.autoClear=C}return{name:"sky",shader:D,async init(Q){Y=Q;let Z=Q.quality.tier==="low"?1536:Q.quality.tier==="high"?4096:2560;if(D.cloudTarget.setSize(Z,Z/4),Q.renderer.caps&&!Q.renderer.caps.halfFloatRT)D.cloudTarget.texture.type=H3;let W=vZ();X=new K5(W.data,OD,2,O3,_5),X.minFilter=q5,X.magFilter=q5,X.generateMipmaps=!1,X.needsUpdate=!0,N=new E3({uniforms:{...D.uniforms,uPuffs:{value:X},uPuffCount:{value:W.count}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:wZ,depthTest:!1,depthWrite:!1,blending:R5,toneMapped:!1}),N.uniforms.uSkyCloudTex={value:null},K=new w2;let O=new a7(new v2(2,2),N);O.frustumCulled=!1,K.add(O),await J();let C=new E3({side:d3,depthWrite:!1,depthTest:!1,uniforms:{...D.uniforms},vertexShader:`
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
          }`});$=new a7(new XD(1,32,16),C),$.frustumCulled=!1,$.renderOrder=-1000,Q.scene.add($)},update(Q,B){D.uniforms.uSkyCloudRot.value=B.time*zZ*0.15915494},onContextRestored(){L()},dispose(){if($&&Y)Y.scene.remove($),$.geometry.dispose(),$.material.dispose();if(K)K.children[0]?.geometry.dispose();N?.dispose(),X?.dispose(),D.cloudTarget.dispose(),$=null,K=null,N=null,X=null}}}var C2=-46,RD=44,HK=84,g4=RD+HK;function u4(D,$,Y){let X=Math.imul(D,374761393)+Math.imul($,668265263)+Math.imul(Y,1442695041)|0;return X=Math.imul(X^X>>>13,1274126177),X^=X>>>16,(X>>>0)/4294967296}function RX(D,$,Y,X=0){let N=Math.floor(D),K=Math.floor($),M=D-N,J=$-K;M=M*M*(3-2*M),J=J*J*(3-2*J);let L=(O)=>X>0?(O%X+X)%X:O,Q=u4(L(N),L(K),Y),B=u4(L(N+1),L(K),Y),Z=u4(L(N),L(K+1),Y),W=u4(L(N+1),L(K+1),Y);return Q+(B-Q)*M+(Z-Q)*J+(Q-B-Z+W)*M*J}function F2(D,$,Y,X=4){let N=0.5,K=0,M=0;for(let J=0;J<X;J++)K+=N*RX(D,$,Y+J*17),M+=N,D=D*2.03+11.3,$=$*2.03+7.7,N*=0.5;return K/M}function yZ(D,$){let X=new Float32Array(65536),N=new Float32Array(65536),K=Q3(D^20905),M=new Float32Array(65536);for(let Q=0;Q<65536;Q++)M[Q]=K();for(let Q=0;Q<256;Q++)for(let B=0;B<256;B++){let Z=B/256,W=Q/256,O=0,C=0,R=0.5;for(let q=0,F=4;q<5;q++,F*=2)O+=R*RX(Z*F,W*F,D+q*31,F),R*=0.5;R=0.5;for(let q=0,F=3;q<4;q++,F*=2)C+=R*RX(Z*F,W*F,D+200+q*13,F),R*=0.5;let G=Q*256+B,E=(M[G]*2+M[Q*256+(B+1)%256]+M[(Q+1)%256*256+B])/4;X[G]=O*0.75+E*0.2,N[G]=C/0.9375}let J=new Uint8Array(262144);for(let Q=0;Q<256;Q++)for(let B=0;B<256;B++){let Z=Q*256+B,W=X[Q*256+(B+1)%256]-X[Q*256+(B+256-1)%256],O=X[(Q+1)%256*256+B]-X[(Q+256-1)%256*256+B];J[Z*4]=V6(128+W*420,0,255),J[Z*4+1]=V6(128+O*420,0,255),J[Z*4+2]=V6(N[Z]*255,0,255),J[Z*4+3]=M[Z]*255}let L=new K5(J,256,256,O3,H3);return L.wrapS=L.wrapT=M2,L.minFilter=c3,L.magFilter=L3,L.generateMipmaps=!0,L.anisotropy=$,L.needsUpdate=!0,L}class qX{pos=[];col=[];sway=[];nrm=[];tri(D,$,Y,X,N=0,K=N,M=N,J=0,L,Q,B){if(this.pos.push(D.x,D.y,D.z,$.x,$.y,$.z,Y.x,Y.y,Y.z),L&&Q&&B)this.nrm.push(L.x,L.y,L.z,Q.x,Q.y,Q.z,B.x,B.y,B.z);else{let Z=$.x-D.x,W=$.y-D.y,O=$.z-D.z,C=Y.x-D.x,R=Y.y-D.y,G=Y.z-D.z,E=W*G-O*R,q=O*C-Z*G,F=Z*R-W*C,U=Math.hypot(E,q,F)||1;E/=U,q/=U,F/=U,this.nrm.push(E,q,F,E,q,F,E,q,F)}for(let Z=0;Z<3;Z++)this.col.push(X[0],X[1],X[2]);this.sway.push(N,J,K,J,M,J)}quad(D,$,Y,X,N,K=0,M=0){this.tri(D,$,Y,N,K,K,K,M),this.tri(D,Y,X,N,K,K,K,M)}box(D,$,Y,X,N,K,M,J,L=0,Q=0,B=0){let Z=new A7().makeRotationY(M);if(L!==0)Z.multiply(new A7().makeRotationX(L));let W=(R,G,E)=>new i(R*X*0.5,G*N*0.5,E*K*0.5).applyMatrix4(Z).add(new i(D,$,Y)),O=[W(-1,-1,-1),W(1,-1,-1),W(1,1,-1),W(-1,1,-1),W(-1,-1,1),W(1,-1,1),W(1,1,1),W(-1,1,1)],C=(R,G,E,q)=>this.quad(O[R],O[G],O[E],O[q],J,Q,B);C(4,5,6,7),C(1,0,3,2),C(5,1,2,6),C(0,4,7,3),C(7,6,2,3),C(0,1,5,4)}build(){let D=new Y3;return D.setAttribute("position",new l7(this.pos,3)),D.setAttribute("color",new l7(this.col,3)),D.setAttribute("aSway",new l7(this.sway,2)),D.setAttribute("normal",new l7(this.nrm,3)),D.computeBoundingSphere(),D}}var k3=(D,$)=>[D[0]*$,D[1]*$,D[2]*$],k0=(D,$,Y)=>[D[0]+($[0]-D[0])*Y,D[1]+($[1]-D[1])*Y,D[2]+($[2]-D[2])*Y];function bZ(D,$,Y,X,N,K){let M=(7.5+$()*4.5)*K,J=$()*Math.PI*2,L=(0.5+$()*2)*K,Q=$()*6.283,B=7,Z=6,W=(q)=>new i(Y+Math.cos(J)*L*q*q,X-0.3+(M+0.3)*q,N+Math.sin(J)*L*q*q),O=(q)=>K*(0.24-0.11*q+0.1*Math.max(0,1-q*7)),C=[0.085,0.06,0.045];for(let q=0;q<7;q++){let F=q/7,U=(q+1)/7,A=W(F),P=W(U),H=O(F),_=O(U),k=k3(C,q%2?0.82:1);for(let j=0;j<6;j++){let I=j/6*Math.PI*2,w=(j+1)/6*Math.PI*2,V=(p,l,x)=>new i(p.x+Math.cos(x)*l,p.y,p.z+Math.sin(x)*l),z=F*F*0.25,f=U*U*0.25,T=V(A,H,I),y=V(A,H,w),o=V(P,_,w),v=V(P,_,I);D.tri(T,o,y,k,z,f,z,Q),D.tri(T,v,o,k,z,f,f,Q)}}let R=W(1),G=12+Math.floor($()*4),E=7;for(let q=0;q<G;q++){let F=q/G*Math.PI*2+$()*0.5,U=$(),A=-0.35+1.45*U*U+0.25*$(),H=(3+$()*1.3)*K/E,_=0.13+$()*0.1,k=(0.85+$()*0.3)*K,j=k0([0.012,0.022,0.008],[0.03,0.046,0.012],$()),I=A<-0.1?k0(j,[0.1,0.07,0.03],0.6):j,w=new i(-Math.sin(F),0,Math.cos(F)),V=[R.clone()];for(let z=1;z<=E;z++){let f=new i(Math.cos(A)*Math.cos(F),Math.sin(A),Math.cos(A)*Math.sin(F));V.push(V[z-1].clone().addScaledVector(f,H)),A-=_*(0.55+0.22*z)}for(let z=0;z<E;z++){let f=V[z],T=V[z+1],y=f.clone().add(T).multiplyScalar(0.5),o=T.clone().sub(f).normalize(),v=k*Math.pow(Math.sin(Math.PI*(z+0.75)/(E+0.7)),0.7),p=0.35+0.65*z/E,l=0.35+0.65*(z+1)/E;for(let x of[-1,1])for(let b=0;b<2;b++){let d=b===0?f:y,h=b===0?y:T,N6=d.clone().add(h).multiplyScalar(0.5).addScaledVector(w,x*v*0.8).addScaledVector(o,v*0.3);N6.y-=v*0.55,D.tri(d,h,N6,I,p,l,l+0.15,Q)}}}}function GK(D,$,Y,X,N,K){let M=k0([0.03,0.05,0.02],[0.09,0.1,0.035],$()),J=0.55+$()*0.35,L=Math.floor($()*1000),Q=(W)=>{let O=K*(0.75+0.5*F2(W.x*2+W.y*3+5,W.z*2-W.y+9,L,2));return new i(Y+W.x*O,X+Math.max(W.y,-0.2)*O*J,N+W.z*O)},B=[new i(1,0,0),new i(-1,0,0),new i(0,1,0),new i(0,-1,0),new i(0,0,1),new i(0,0,-1)],Z=[[0,2,4],[4,2,1],[1,2,5],[5,2,0],[4,3,0],[1,3,4],[5,3,1],[0,3,5]];for(let W of Z){let O=B[W[0]],C=B[W[1]],R=B[W[2]];if(O.y<0||C.y<0||R.y<0)continue;let G=O.clone().add(C).normalize(),E=C.clone().add(R).normalize(),q=R.clone().add(O).normalize();for(let[F,U,A]of[[O,G,q],[G,C,E],[q,E,R],[G,E,q]])D.tri(Q(F),Q(U),Q(A),k3(M,0.8+0.4*$()),0.04,0.04,0.04,L,F,U,A)}}function EK(D,$,Y,X,N,K,M,J,L){let Q=new A7().makeRotationY(J),B=(E,q,F)=>new i(E,q,F).applyMatrix4(Q).add(new i($,Y,X)),Z=B(-N/2,0,K/2),W=B(N/2,0,K/2),O=B(N/2,0,-K/2),C=B(-N/2,0,-K/2),R=B(-N/2,M,0),G=B(N/2,M,0);D.quad(Z,W,G,R,L),D.quad(O,C,R,G,k3(L,0.85)),D.tri(W,O,G,k3(L,0.7)),D.tri(C,Z,R,k3(L,0.7))}function hZ(D,$,Y,X,N,K){let M=7+$()*5,J=5.5+$()*2,L=3+$()*1.6,Q=1+$()*1.2,B=[[0.34,0.3,0.25],[0.17,0.23,0.26],[0.36,0.23,0.15],[0.24,0.26,0.2],[0.38,0.34,0.29]],Z=[[0.16,0.085,0.06],[0.09,0.09,0.1],[0.2,0.12,0.08]],W=B[Math.floor($()*B.length)],O=Z[Math.floor($()*Z.length)],C=new A7().makeRotationY(K),R=(_,k)=>new i(_,0,k).applyMatrix4(C),G=[0.16,0.115,0.085];for(let _ of[-1,1])for(let k of[-1,1]){let j=R(_*(M/2-0.4),k*(J/2-0.4));D.box(Y+j.x,X+Q/2-0.5,N+j.z,0.3,Q+1,0.3,K,G)}D.box(Y,X+Q+L/2,N,M,L,J,K,W),EK(D,Y,X+Q+L,N,M+0.9,J+0.9,1.5+$()*0.9,K,O);let E=R(0,J/2+1.1);D.box(Y+E.x,X+Q-0.08,N+E.z,M,0.16,2.2,K,G);let q=R(0,J/2+2.15);D.box(Y+q.x,X+Q+0.95,N+q.z,M,0.08,0.08,K,[0.4,0.38,0.34]);let F=R(M*0.5+1.6,-0.6);D.box(Y+F.x,X+Q+L*0.4,N+F.z,3.2,L*0.8,J*0.7,K,k3(W,0.9)),EK(D,Y+F.x,X+Q+L*0.8,N+F.z,3.9,J*0.7+0.7,1,K,O);let U=R(0,J/2+1);D.box(Y+U.x,X+Q+L-0.25,N+U.z,M*0.9,0.1,2.3,K,k3(O,1.2),0.16);for(let _=0;_<=4;_++){let k=R((_/4-0.5)*(M-0.1),J/2+2.15);D.box(Y+k.x,X+Q+0.48,N+k.z,0.08,0.95,0.08,K,[0.4,0.38,0.34])}let A=R(0,J/2+0.02);D.box(Y+A.x,X+Q+L-0.14,N+A.z,M+0.1,0.28,0.1,K,k3(W,0.45)),D.box(Y,X+Q+0.1,N,M+0.06,0.2,J+0.06,K,k3(W,0.5));let P=R(-M*0.28,-J*0.2);D.box(Y+P.x,X+Q+L+1.3,N+P.z,0.7,1.6,0.7,K,k3(O,1.4));let H=3+Math.floor($()*2);for(let _=0;_<H;_++){let k=((_+0.5)/H-0.5)*(M-1.2),j=R(k,J/2+0.03),I=$()<0.4,w=_===1;D.box(Y+j.x,X+Q+(w?1.05:1.55),N+j.z,w?1:1.3,w?2.1:1.1,0.06,K,I?[1.6,0.95,0.4]:[0.03,0.04,0.06]);let V=R(k,J/2+0.01);if(D.box(Y+V.x,X+Q+(w?1.08:1.55),N+V.z,w?1.25:1.55,w?2.25:1.35,0.05,K,[0.42,0.4,0.36]),!w){let z=R(k,J/2+0.12);D.box(Y+z.x,X+Q+0.92,N+z.z,1.6,0.07,0.22,K,[0.42,0.4,0.36])}}}function m4(D,$,Y,X,N){let K=new A7().makeRotationY(N),M=(P,H)=>new i(P,0,H).applyMatrix4(K),J=[0.3,0.24,0.18],L=[0.2,0.36,0.42],Q=[0.52,0.5,0.46],B=2.3;for(let P of[-1,1])for(let H of[-1,1]){let _=M(P*1.45,H*1.45);D.box($+_.x,Y+1.15-0.4,X+_.z,0.2,3.0999999999999996,0.2,N,J)}for(let P of[-1,1]){let H=M(0,P*1.45);D.box($+H.x,Y+1.15,X+H.z,3.4,0.1,0.1,N,J,0)}D.box($,Y+2.3,X,3.9,0.18,3.9,N,J);let Z=M(0,-0.45);D.box($+Z.x,Y+2.3+1.15,X+Z.z,2.7,2.2,2.5,N,L);let W=M(0,0.82);D.box($+W.x,Y+2.3+1.5,X+W.z,2.2,0.7,0.06,N,[0.06,0.09,0.12]),D.box($+Z.x,Y+2.3+2.4,X+Z.z+0.2,3.7,0.14,3.9,N,Q,0.07);let O=M(0,1.9);D.box($+O.x,Y+2.3+0.95,X+O.z,3.9,0.07,0.07,N,Q);for(let P of[-1,1]){let H=M(P*1.9,1.9);D.box($+H.x,Y+2.3+0.5,X+H.z,0.08,0.95,0.08,N,Q)}let C=5.4,R=Math.atan2(2.3,C*0.94),G=M(-1.95-C*Math.cos(R)/2,1.2),E=new A7().makeRotationY(N).multiply(new A7().makeRotationZ(R)),q=(P,H,_)=>new i(P,H,_).applyMatrix4(E).add(new i($+G.x,Y+1.15,X+G.z)),F=(P,H,_,k,j)=>{let I=C/2,w=q(-I,H,_),V=q(I,H,_),z=q(I,H,k),f=q(-I,H,k),T=q(-I,P,_),y=q(I,P,_),o=q(I,P,k),v=q(-I,P,k);D.quad(w,f,z,V,j),D.quad(T,y,o,v,k3(j,0.7)),D.quad(T,w,V,y,k3(j,0.8)),D.quad(f,v,o,z,k3(j,0.8))};F(-0.08,0.02,-0.6,0.6,J),F(0.85,0.92,-0.62,-0.56,Q),F(0.85,0.92,0.56,0.62,Q);let U=M(1.2,-1.4);D.box($+U.x,Y+2.3+3.6,X+U.z,0.06,2.6,0.06,N,Q);let A=M(1.65,-1.4);D.box($+A.x,Y+2.3+4.55,X+A.z,0.85,0.5,0.03,N,[0.95,0.2,0.08],0,0.45,1.3)}function OX(D,$,Y,X,N,K,M,J,L,Q){let W=N-Y,O=K-X,C=Math.hypot(W,O),R=W/C,G=O/C,E=[];for(let A=0;A<=44;A++)for(let P=0;P<=10;P++){let H=A/44,_=P/10*2-1,k=(F2(H*4,$*3.1,$)-0.5)*M*0.6,j=Y+W*H-G*(_*M*0.5+k),I=X+O*H+R*(_*M*0.5+k),w=m6(0,L,H)*Math.pow(m6(1,1-Q,H),0.7),V=Math.pow(Math.max(0,1-_*_),1.3),z=F2(H*6+3,_*1.6+5,$+7,4),f=F2(H*1.7+9,0.5,$+3,2);E.push(new i(j,J*w*V*(0.25+0.7*z+0.6*f)-1.5,I))}let q=(A,P)=>E[V6(A,0,44)*11+V6(P,0,10)],F=[];for(let A=0;A<=44;A++)for(let P=0;P<=10;P++){let H=q(A+1,P).clone().sub(q(A-1,P)),k=q(A,P+1).clone().sub(q(A,P-1)).cross(H).normalize();if(k.y<0)k.negate();F.push(k)}let U=(A,P)=>F[A*11+P];for(let A=0;A<44;A++)for(let P=0;P<10;P++){let H=q(A,P),_=q(A+1,P),k=q(A+1,P+1),j=q(A,P+1),I=F2(A*0.35,P*0.5,$+99,3),w=k0([0.055,0.075,0.04],[0.12,0.11,0.06],I);D.tri(H,k,_,w,0,0,0,0,U(A,P),U(A+1,P+1),U(A+1,P)),D.tri(H,j,k,w,0,0,0,0,U(A,P),U(A,P+1),U(A+1,P+1))}}function UK(){let D=null,$=[],Y=[],X={value:0},N=null,K=null,M=0,J={height:0,normal:{x:0,y:1,z:0},velocity:{x:0,y:0,z:0},foam:0,breaking:0,depth:0,wetness:0,seabed:0},L=[],Q=[];function B(j,I,w,V,z,f=0,T=1){let y=c5(),o=Math.hypot(y.x,y.z),v=-y.x/o,p=-y.z/o,l=-p*w,x=v*w,b=(d,h)=>{let N6=j+v*V*d+l*h,U6=I+p*V*d+x*h;return[N6,R(N6,U6)+0.03+0.05*Math.min(V/30,1),U6,z+(f-z)*d]};for(let d=0;d<T;d++){let h=d/T,N6=(d+1)/T,U6=[b(h,-1),b(h,1),b(N6,1),b(N6,-1)];for(let M6 of[0,1,2,0,2,3]){let q6=U6[M6];L.push(q6[0],q6[1],q6[2]),Q.push(0.05,0.03,0.06,q6[3])}}}let Z=new A7,W=new i,O=new i,C=new i;function R(j,I){let w=D.water.seabedAt(j,I);if(I>=C2)return w;let V=m6(C2,C2-34,I),z=F2(j*0.021+40,I*0.034+9,11),f=F2(j*0.0062+3,I*0.0105+17,23,3),T=m6(-105,-320,I);return w+V*(0.6+7.5*z*f)+T*(5+30*f)}function G(j,I){if(I>=C2)return 0;let w=m6(C2-4,C2-30,I),V=F2(j*0.021+40,I*0.034+9,11),z=m6(-95,-170,I);return V6(w*m6(0.38,0.62,V)+z,0,1)}function E(j){let I=[],w=[];for(let x=-1500;x<-700;x+=100)I.push(x);for(let x=-700;x<-60;x+=20)I.push(x);for(let x=-60;x<60;x+=2)I.push(x);for(let x=60;x<700;x+=20)I.push(x);for(let x=700;x<=1500;x+=100)I.push(x);for(let x=-340;x<-50;x+=10)w.push(x);for(let x=-50;x<-14;x+=3)w.push(x);for(let x=-14;x<30;x+=1)w.push(x);for(let x=30;x<=130;x+=5)w.push(x);let V=I.length,z=w.length,f=new Float32Array(V*z*3),T=new Float32Array(V*z);for(let x=0;x<z;x++)for(let b=0;b<V;b++){let d=(x*V+b)*3;f[d]=I[b],f[d+1]=R(I[b],w[x]),f[d+2]=w[x],T[x*V+b]=G(I[b],w[x])}let y=[];for(let x=0;x<z-1;x++)for(let b=0;b<V-1;b++){let d=x*V+b,h=d+1,N6=d+V,U6=N6+1;y.push(d,N6,h,h,N6,U6)}let o=new Y3;o.setAttribute("position",new l7(f,3)),o.setAttribute("aVeg",new l7(T,1)),o.setIndex(y),o.computeVertexNormals();let v=yZ(j.seed*0+1337,Math.min(j.quality.tier==="low"?2:8,j.renderer.gl.capabilities.getMaxAnisotropy()));Y.push(v);let p=new W5({color:new O7(1,1,1),roughness:0.95,metalness:0,fog:!1});p.onBeforeCompile=(x)=>{Object.assign(x.uniforms,j.water.shader.uniforms,j.sky.uniforms,{uSandTex:{value:v}}),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
attribute float aVeg;
varying vec3 vSandWorld;
varying vec3 vSandNrm;
varying float vVeg;`).replace("#include <project_vertex>",`#include <project_vertex>
vSandWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
vSandNrm = normalize(mat3(modelMatrix) * normal);
vVeg = aVeg;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
          ${j.water.shader.glsl}
          ${j.sky.glsl}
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
          #include <opaque_fragment>`)},p.customProgramCacheKey=()=>"skim-sand-v1";let l=new a7(o,p);return l.receiveShadow=!0,l.frustumCulled=!1,l}function q(j){let I=new W5({vertexColors:!0,roughness:0.92,metalness:0,side:P3,fog:!1});return I.onBeforeCompile=(w)=>{Object.assign(w.uniforms,j.sky.uniforms,{uSceneTime:X}),w.vertexShader=w.vertexShader.replace("#include <common>",`#include <common>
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
${j.sky.glsl}
varying vec3 vScWorld;`).replace("#include <opaque_fragment>",`outgoingLight = skyFog(outgoingLight, vScWorld, cameraPosition);
outgoingLight = mix(outgoingLight, uSkyHaze * 0.92, smoothstep(40.0, 420.0, distance(vScWorld, cameraPosition)) * 0.42);
#include <opaque_fragment>`)},I.customProgramCacheKey=()=>"skim-scenery-v1",I}function F(j){let I=new qX,w=Q3(90210);for(let[o,v]of[[-58,-25],[46,-27],[-260,-27],[250,-27]])B(o+1,v+1,2.2,2.5,0.55,0.55,1),B(o,v,1.9,20,0.5,0,4);m4(I,-58,R(-58,-25),-25,0.25),m4(I,46,R(46,-27),-27,-0.2),m4(I,-260,R(-260,-27),-27,0.1),m4(I,250,R(250,-27),-27,0);let V=(o,v,p)=>{bZ(I,w,o,R(o,v),v,p),B(o,v,0.3*p,26*p,0.5,0.35,5);let l=c5(),x=Math.hypot(l.x,l.z);B(o-l.x/x*24*p,v-l.z/x*24*p,2.6*p,14*p,0.4,0,3)},z=[[-84,9,1.15],[72,8,1.15],[-170,6,1],[150,6,1],[-20,3,1.05],[-330,5,0.95],[300,5,0.95]];for(let[o,v,p]of z)for(let l=0;l<v;l++)V(o+(w()-0.5)*60,-40-w()*26,p*(0.8+w()*0.45));for(let o=0;o<12;o++)V((w()-0.5)*1100,-52-w()*50,0.8+w()*0.4);let f=[-128,-96,-30,18,96,132,196,-215,-290,330];for(let o of f){let v=-66-w()*16,p=o+(w()-0.5)*10;hZ(I,w,p,R(p,v)+0.2,v,(w()-0.5)*0.5),B(p+2,v+2,6.5,4,0.6,0.6,1),B(p,v,5.5,22,0.55,0,4)}for(let o=0;o<150;o++){let v=(w()-0.5)*760,p=C2-8-w()*85;if(G(v,p)<0.3)continue;let l=1.2+w()*w()*4.5;if(GK(I,w,v,R(v,p)-0.1,p,l),w()<0.5)GK(I,w,v+l*(0.6+w()),R(v+l,p+1)-0.1,p+1,l*(0.5+w()*0.4))}for(let o=0;o<520;o++){let v=(w()-0.5)*520,p=C2-1-w()*w()*40;if(G(v,p)<0.15&&w()<0.75)continue;let l=R(v,p),x=4+Math.floor(w()*3),b=0.45+w()*0.6,d=k0([0.07,0.085,0.03],[0.2,0.17,0.07],w()),h=w()*6.283;for(let N6=0;N6<x;N6++){let U6=w()*6.283,M6=0.25+w()*0.45,q6=v+(w()-0.5)*0.4,E6=p+(w()-0.5)*0.4,g6=0.07;I.tri(new i(q6-Math.sin(U6)*0.07,l-0.05,E6+Math.cos(U6)*0.07),new i(q6+Math.sin(U6)*0.07,l-0.05,E6-Math.cos(U6)*0.07),new i(q6+Math.cos(U6)*M6,l+b,E6+Math.sin(U6)*M6),d,0,0,0.35,h)}}OX(I,5,-1050,-700,-760,420,330,64,0.3,0.35),OX(I,9,1150,-700,1000,330,340,56,0.3,0.35),OX(I,14,-1700,-640,1700,-690,520,62,0.04,0.04);let T=I.build(),y=new a7(T,q(j));return y.frustumCulled=!1,y}function U(j){let I=new qX,w=Q3(4242+j.seed*0),V=c5(),z=Math.hypot(V.x,V.z),f=-V.x/z,T=-V.z/z,y=Math.min(1/Math.tan(Math.asin(V.y)),7),o=(M6,q6,E6,g6)=>{let S6=g6*y,y6=-T*E6,h6=f*E6,c=R(M6,q6)+0.006,$6=R(M6+f*S6,q6+T*S6)+0.006,L6=[[M6-y6,c,q6-h6,0.5],[M6+y6,c,q6+h6,0.5],[M6+y6*0.6+f*S6,$6,q6+h6*0.6+T*S6,0],[M6-y6*0.6+f*S6,$6,q6-h6*0.6+T*S6,0]];for(let e of[0,1,2,0,2,3]){let _6=L6[e];L.push(_6[0],_6[1],_6[2]),Q.push(0.05,0.035,0.05,_6[3])}},v=()=>{let M6=w(),q6=(w()-0.5)*(w()<0.6?36:110),E6;if(M6<0.34)E6=-9.5+(w()+w()-1)*2.2+Math.sin(q6*0.21)*1.1;else if(M6<0.6)E6=-21+(w()+w()-1)*3+Math.sin(q6*0.13+2)*1.6;else E6=-42+w()*46;return[q6,E6]},p=[[0.2,0.17,0.15],[0.36,0.3,0.25],[0.5,0.45,0.4],[0.12,0.11,0.11],[0.62,0.56,0.5]];for(let M6=0;M6<520;M6++){let[q6,E6]=v(),g6=R(q6,E6),S6=0.012+w()*w()*0.05,y6=S6*(0.45+w()*0.4),h6=k3(p[Math.floor(w()*p.length)],0.8+w()*0.4),c=w()*6.283,$6=()=>0.75+w()*0.5,L6=[];for(let F6=0;F6<4;F6++){let n=c+F6/4*Math.PI*2;L6.push(new i(q6+Math.cos(n)*S6*$6(),g6+y6*0.25,E6+Math.sin(n)*S6*$6()))}let e=new i(q6,g6+y6,E6),_6=new i(q6,g6-y6*0.3,E6);for(let F6=0;F6<4;F6++)I.tri(L6[F6],e,L6[(F6+1)%4],h6),I.tri(L6[(F6+1)%4],_6,L6[F6],k3(h6,0.7));o(q6,E6,S6*0.9,y6)}let l=[[0.85,0.78,0.7],[0.8,0.62,0.55],[0.9,0.86,0.8],[0.7,0.55,0.42]];for(let M6=0;M6<170;M6++){let[q6,E6]=v(),g6=R(q6,E6),S6=0.018+w()*0.03,y6=l[Math.floor(w()*l.length)],h6=w()*6.283,c=new i(q6-Math.cos(h6)*S6*0.7,g6+0.002,E6-Math.sin(h6)*S6*0.7),$6=new i(q6,g6+S6*0.45,E6),L6=[];for(let e=0;e<=4;e++){let _6=h6+(e/4*2-1)*1.25;L6.push(new i(q6+Math.cos(_6)*S6,g6+0.002,E6+Math.sin(_6)*S6))}for(let e=0;e<4;e++){let _6=k3(y6,e%2?0.82:1.05);I.tri(L6[e],$6,L6[e+1],_6)}I.tri(c,$6,L6[0],k3(y6,0.8)),I.tri(L6[4],$6,c,k3(y6,0.8)),o(q6,E6,S6*0.9,S6*0.45)}for(let M6=0;M6<46;M6++){let[q6,E6]=v(),g6=4+Math.floor(w()*5),S6=k0([0.07,0.06,0.03],[0.16,0.12,0.04],w());for(let y6=0;y6<g6;y6++){let h6=w()*6.283,c=q6+(w()-0.5)*0.12,$6=E6+(w()-0.5)*0.12,L6=0.008+w()*0.014,e=4,_6=0.05+w()*0.08;for(let F6=0;F6<e;F6++){let n=c+Math.cos(h6)*_6,K6=$6+Math.sin(h6)*_6,m=-Math.sin(h6)*L6,H6=Math.cos(h6)*L6,A6=R(c,$6)+0.004+Math.sin(F6/e*Math.PI)*0.012,v6=R(n,K6)+0.004+Math.sin((F6+1)/e*Math.PI)*0.012;I.quad(new i(c-m,A6,$6-H6),new i(c+m,A6,$6+H6),new i(n+m,v6,K6+H6),new i(n-m,v6,K6-H6),k3(S6,0.8+w()*0.4)),c=n,$6=K6,h6+=(w()-0.5)*1.5}}o(q6,E6,0.1,0.018)}let x=I.build();x.deleteAttribute("aSway");let b=new W5({vertexColors:!0,roughness:0.8,metalness:0,side:P3}),d=new a7(x,b);d.receiveShadow=!0,d.frustumCulled=!1;let h=new Y3;h.setAttribute("position",new l7(L,3)),h.setAttribute("color",new l7(Q,4));let N6=new e0({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),U6=new a7(h,N6);return U6.frustumCulled=!1,U6.renderOrder=1,[d,U6]}function A(j){let I=new Y3,w=0.19,V=0.29;I.setAttribute("position",new l7([-0.19,0,-0.29,0.19,0,-0.29,0.19,0,0.29,-0.19,0,0.29],3)),I.setIndex([0,2,1,0,3,2]),K=new H0(new Float32Array(g4*4),4),K.setUsage(S2),I.setAttribute("aFoot",K);let z=new E3({uniforms:{...j.sky.uniforms,uFootTime:X,uFootLit:{value:1}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,blending:u5,blendSrc:Q5,blendDst:m5,vertexShader:`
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
        ${j.sky.glsl}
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
        }`}),f=new M4(I,z,g4);f.instanceMatrix.setUsage(S2),f.frustumCulled=!1,f.renderOrder=2,Z.makeScale(0,0,0);for(let T=0;T<g4;T++)f.setMatrixAt(T,Z);return f}function P(j,I,w,V,z,f,T,y,o){if(!N||!K||!D)return;let v=0.2,p=D.water.seabedAt(I,w),l=-(D.water.seabedAt(I+v,w)-D.water.seabedAt(I-v,w))/(2*v),x=-(D.water.seabedAt(I,w+v)-D.water.seabedAt(I,w-v))/(2*v);O.set(l,1,x).normalize(),C.set(V,0,z),W.crossVectors(O,C).normalize(),C.crossVectors(W,O).normalize(),Z.makeBasis(W,O,C),Z.setPosition(I+O.x*0.012,p+0.012,w+O.z*0.012),N.setMatrixAt(j,Z),K.setXYZW(j,y,f?1:-1,T,o),N.instanceMatrix.needsUpdate=!0,K.needsUpdate=!0}function H(){if(!N||!K)return;Z.makeScale(0,0,0);for(let j=RD;j<g4;j++)N.setMatrixAt(j,Z),K.setXYZW(j,0,1,0,0);N.instanceMatrix.needsUpdate=!0,K.needsUpdate=!0,M=0}function _(j,I,w,V,z,f,T=1){if(!D)return;let y=D.water.sample(j,I,f,J);if(y.depth>0.03)return;let o=z?1:-1,v=V*0.1*o,p=-w*0.1*o;P(RD+M%HK,j+v,I+p,w,V,z,T,f,y.wetness>0.35?1:0),M++}function k(){let j=Q3(777),I=0,w=[-10.6,-12.8,-15.5,-19],V=Math.floor(RD/w.length);for(let z of w){let f=-6+j()*5,T=z+(j()-0.5),y=Math.PI/2+(j()-0.5)*0.5;if(j()<0.5)f=-f+3,y+=Math.PI;for(let o=0;o<V&&I<RD;o++){let v=Math.sin(y),p=Math.cos(y),l=o%2===0,x=l?1:-1;P(I++,f+p*0.09*x,T-v*0.09*x,v,p,l,0.5+j()*0.25,-1000,0),f+=v*0.7,T+=p*0.7,y+=(j()-0.5)*0.25+(z-T)*0.05*Math.sign(v)}}}return{name:"beach",init(j){D=j;let I=E(j),w=F(j),V=U(j);N=A(j),k(),$.push(I,w,...V,N);for(let z of $)j.scene.add(z)},update(j,I){if(X.value=I.time,!D)return;let w=j.rider,V=w.vel.x,z=w.vel.z,f=Math.hypot(V,z);if(f>0.3)V/=f,z/=f;else V=0,z=1;for(let T of I.events)if(T.type==="reset"){H();let y=j.run.phase;if(y==="runup"||y==="throw"||y==="mount"||y==="menu"){let o=y==="menu"?0:16;for(let v=o;v>=1;v--){let p=v*0.98-0.25;_(w.pos.x-V*p,w.pos.z-z*p,V,z,v%2===0,I.time-v*0.16)}}}else if(T.type==="footstep")_(T.pos.x,T.pos.z,V,z,T.foot==="left",T.t)},dispose(){if(D)for(let j of $)D.scene.remove(j);for(let j of $)j.geometry.dispose(),j.material.dispose();for(let j of Y)j.dispose();$.length=0,Y.length=0,N=null,K=null,D=null}}}var p4=null;function _X(D){if(p4&&p4.seed===D)return p4.tex;let $=Q3(D*2654435+977),Y=256,X=new Float32Array(Y*Y);for(let A=0;A<X.length;A++)X[A]=$();let N=(A,P,H,_)=>{let k=Math.floor(A),j=Math.floor(P),I=A-k,w=P-j,V=I*I*(3-2*I),z=w*w*(3-2*w),f=(k%H+H)%H,T=(f+1)%H,y=(j%H+H)%H,o=(y+1)%H,v=(d,h)=>X[(h*37+_*101)%Y*Y+(d*53+_*17)%Y],p=v(f,y),l=v(T,y),x=v(f,o),b=v(T,o);return p+(l-p)*V+(x-p)*z+(p-l-x+b)*V*z},K=(A,P,H,_,k)=>{let j=0,I=0.5,w=0;for(let V=0;V<_;V++)j+=I*N(A*H,P*H,H,k+V),w+=I,I*=0.5,H*=2;return j/w},M=new Float32Array(8192);for(let A=0;A<M.length;A++)M[A]=$();let J=(A,P,H,_,k)=>{let j=A*H,I=P*H,w=Math.floor(j),V=Math.floor(I),z=9,f=9;for(let T=-1;T<=1;T++)for(let y=-1;y<=1;y++){let o=((w+y)%H+H)%H,p=((((V+T)%H+H)%H+_*7)%64*64+(o+_*13)%64)*2,l=w+y+M[p]-j,x=V+T+M[p+1]-I,b=Math.sqrt(l*l+x*x);if(b<z)f=z,z=b;else if(b<f)f=b}k[0]=z,k[1]=f},L=(A,P,H)=>{let _=V6((H-A)/(P-A),0,1);return _*_*(3-2*_)},Q=256,B=new Float32Array(Q*Q);for(let A=0;A<Q;A++)for(let P=0;P<Q;P++)B[A*Q+P]=K(P/Q,A/Q,6,5,0);let Z=new Uint8Array(Q*Q*4),W=new Float32Array(Q*Q),O=new Float32Array(Q*Q),C=0;for(let A=0;A<Q;A++)for(let P=0;P<Q;P++){let H=(P+Q-1)%Q,_=(P+1)%Q,k=(A+Q-1)%Q,j=(A+1)%Q,I=B[A*Q+_]-B[A*Q+H],w=B[j*Q+P]-B[k*Q+P];W[A*Q+P]=I,O[A*Q+P]=w,C+=I*I+w*w}let R=Math.sqrt(C/(2*Q*Q))||1;for(let A=0;A<Q;A++)for(let P=0;P<Q;P++){let H=(A*Q+P)*4;Z[H]=V6(Math.round(W[A*Q+P]/(3*R)*127.5+127.5),0,255),Z[H+1]=V6(Math.round(O[A*Q+P]/(3*R)*127.5+127.5),0,255),Z[H+2]=Math.round(V6((B[A*Q+P]-0.2)/0.6,0,1)*255),Z[H+3]=Math.round(V6((K(P/Q,A/Q,3,4,9)-0.2)/0.6,0,1)*255)}let G=512,E=new Uint8Array(G*G*4),q=[0,0];for(let A=0;A<G;A++)for(let P=0;P<G;P++){let H=P/G,_=A/G,k=H+0.035*(K(H,_,4,3,20)-0.5),j=_+0.035*(K(H,_,4,3,31)-0.5),I=K(H,_,4,4,40);J(k,j,22,1,q);let w=L(0.05,0.5,q[0]);J(k,j,47,2,q);let V=1-L(0.1,0.62,q[0]),z=V6(0.62*K(H,_,9,4,50)+0.38*(1-w)+0.12*(V-0.5),0,1),f=0,T=(A*G+P)*4;E[T]=Math.round(z*255),E[T+1]=Math.round(V6(f,0,1)*255),E[T+2]=Math.round(V6((I-0.25)/0.5,0,1)*255),E[T+3]=Math.round(V*255)}let F=(A,P)=>{let H=new K5(A,P,P,O3,H3);return H.wrapS=H.wrapT=M2,H.magFilter=L3,H.minFilter=c3,H.generateMipmaps=!0,H.anisotropy=4,H.needsUpdate=!0,H},U={noise:F(Z,Q),foam:F(E,G)};return p4={seed:D,tex:U},U}var l2=56,l4=2.6,BK=0.22,o5=9;function CK(){let D=null,$=null,Y=null,X=null,N=null,K=[],M=0;function J(B){if(K.unshift(B),K.length>l2)K.length=l2}function L(B){K.length=0;let Z=B.board;if(Z.attach==="held"||Z.airborne||Z.speed<1)return;let W=Math.sin(Z.yaw),O=Math.cos(Z.yaw),C=Q(B),R=BK/Z.speed;for(let G=l2-1;G>=0;G--){let E=G*R*2.2;if(E>l4)continue;let q=-Z.edge*0.22*E*E*Z.speed;J({x:Z.pos.x-W*Z.speed*E+O*q,z:Z.pos.z-O*Z.speed*E-W*q,dx:W,dz:O,t:B.t-E,strength:C})}}function Q(B){let Z=B.board;if(Z.attach==="held"||Z.airborne)return 0;return V6((Z.speed-0.8)/6,0,1)*(Z.attach==="ridden"?1:0.75)}return{name:"foam",init(B){D=B;let Z=_X(B.seed),W=new Y3;X=new F3(new Float32Array(l2*o5*3),3),N=new F3(new Float32Array(l2*o5*4),4),X.setUsage(S2),N.setUsage(S2),W.setAttribute("position",X),W.setAttribute("aux",N);let O=[];for(let C=0;C<l2-1;C++)for(let R=0;R<o5-1;R++){let G=C*o5+R,E=G+o5;O.push(G,G+1,E,G+1,E+1,E)}W.setIndex(O),Y=new E3({side:P3,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,uniforms:{...B.sky.uniforms,uFoamTex:{value:Z.foam},uNoiseTex:{value:Z.noise},uMaxAge:{value:l4}},vertexShader:`
          attribute vec4 aux;
          varying vec4 vAux;
          varying vec3 vWorld;
          void main() {
            vAux = aux;
            vWorld = position;
            gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
          }`,fragmentShader:`
          ${B.sky.glsl}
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
          }`}),$=new a7(W,Y),$.frustumCulled=!1,$.renderOrder=3,$.visible=!1,B.scene.add($)},update(B,Z){if(!$||!D||!X||!N)return;let W=!1;for(let U of Z.events)if(U.type==="reset")W=!0;if(W||Z.time<M-0.000001)L(B);M=Z.time;let O=B.board,C=Q(B),R=K[0];if(C>0&&(!R||Math.hypot(O.pos.x-R.x,O.pos.z-R.z)>BK))J({x:O.pos.x,z:O.pos.z,dx:Math.sin(O.yaw),dz:Math.cos(O.yaw),t:Z.time,strength:C});while(K.length&&Z.time-K[K.length-1].t>l4)K.pop();if(K.length<2){$.visible=!1;return}$.visible=!0;let G=D.water,E=X.array,q=N.array,F=Z.time;for(let U=0;U<l2;U++){let A=K[Math.min(U,K.length-1)],P=A.x,H=A.z,_=A.dx,k=A.dz,j=Math.max(F-A.t,0),I=A.strength;if(U===0&&C>0)_=Math.sin(O.yaw),k=Math.cos(O.yaw),P=O.pos.x-_*0.35,H=O.pos.z-k*0.35,j=0,I=C;if(U>=K.length)I=0;let w=Math.min(0.14+1.25*Math.pow(j,0.85),2.4),V=Math.min(j/l4,1);for(let z=0;z<o5;z++){let f=z/(o5-1)*2-1,T=P+k*w*f,y=H-_*w*f,o=Math.abs(f),v=Math.exp(-(((o-0.86)/0.18)**2))*(1-V)*0.035,p=(U*o5+z)*3;E[p]=T,E[p+1]=G.heightAt(T,y,F)+0.012+v*I,E[p+2]=y;let l=(U*o5+z)*4;q[l]=f,q[l+1]=j,q[l+2]=I,q[l+3]=w}}X.needsUpdate=!0,N.needsUpdate=!0},dispose(){if($&&D)D.scene.remove($),$.geometry.dispose(),Y?.dispose();$=null,Y=null,K.length=0}}}var xZ=-14,gZ=56,FK=1900;function uZ(D){let $=Math.max(0.4,D/256),Y=[],X=0.32/$,N=xZ;for(;N<gZ;N+=X)Y.push(N);for(let C=X;N<FK;C*=1.07,N+=C)Y.push(N);Y.push(N);let K=[],M=0;for(let C=0.45/$;M<FK;C*=1.06)M+=C,K.push(M);let J=[...K.slice().reverse().map((C)=>-C),0,...K],L=J.length,Q=Y.length,B=new Float32Array(L*Q*3);for(let C=0;C<Q;C++)for(let R=0;R<L;R++){let G=(C*L+R)*3;B[G]=J[R],B[G+1]=0,B[G+2]=Y[C]}let Z=new Uint32Array((L-1)*(Q-1)*6),W=0;for(let C=0;C<Q-1;C++)for(let R=0;R<L-1;R++){let G=C*L+R,E=G+L,q=G+1,F=E+1;Z[W++]=G,Z[W++]=E,Z[W++]=q,Z[W++]=q,Z[W++]=E,Z[W++]=F}let O=new Y3;return O.setAttribute("position",new F3(B,3)),O.setIndex(new F3(Z,1)),O}var mZ=`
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
`,pZ=`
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
`;function OK(){let D=null,$=null,Y=null,X=null,N=null,K=new i,M=new g5,J=new A7,L=[0,1,2,3,5],Q=(Z,W,O)=>{if(!Y)return;J.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),M.setFromProjectionMatrix(J);let C=Y.uniforms.uCullPlanes.value;for(let R=0;R<L.length;R++){let G=M.planes[L[R]];C[R*4]=G.normal.x,C[R*4+1]=G.normal.y,C[R*4+2]=G.normal.z,C[R*4+3]=G.constant}};function B(Z){if(!D||!Y)return;if($)D.scene.remove($),$.geometry.dispose();$=new a7(uZ(Z.waterGrid),Y),$.frustumCulled=!1,$.renderOrder=1,$.onBeforeRender=Q,D.scene.add($)}return{name:"water",init(Z){D=Z;let W=_X(Z.seed);if(Y=new E3({side:P3,transparent:!0,depthWrite:!0,defines:Z.quality.tier==="low"?{OCEAN_LOW:""}:{},uniforms:{...Z.water.shader.uniforms,...Z.sky.uniforms,uNoiseTex:{value:W.noise},uFoamTex:{value:W.foam},uWavePeel:{value:Array(M5*2).fill(1e5)},uCullPlanes:{value:Array(20).fill(0)},uCullOn:{value:typeof location<"u"&&/[?&]wcull=0/.test(location.search)?0:1},uDebug:{value:typeof location<"u"?Number(new URLSearchParams(location.search).get("odbg")??0)||0:0}},vertexShader:`${Z.water.shader.glsl}
${Z.sky.glsl}
${mZ}`,fragmentShader:`${Z.water.shader.glsl}
${Z.sky.glsl}
${pZ}`}),B(Z.quality),typeof location<"u"){let O=new URLSearchParams(location.search).get("ocam"),C=O?O.split(",").map(Number):[];if(C.length===6&&C.every(Number.isFinite)){X=C;let{scene:R,camera:G}=Z;N=R.onBeforeRender,R.onBeforeRender=(...E)=>{N?.apply(R,E),G.position.set(C[0],C[1],C[2]),G.lookAt(K.set(C[3],C[4],C[5])),G.updateMatrixWorld(!0)}}}},update(Z,W){if(!$||!D||!Y)return;let O=Y.uniforms.uWavePeel.value,C=D.water.sets.setWaves?.(W.time)??[];for(let G=0;G<M5;G++){let E=C[G],q=1e5,F=1e5;if(E){let U=Y5*(E.tApex-W.time)+Y5*0.45,A=(E.breakZ-(E.apexZ+U*U))/E.peelSlope;if(U>0&&A>0&&E.apexZ+U*U>E.breakZMin+1){let P=Math.sqrt((A+6)*(A+6)-36);q=E.peakX-P,F=E.peakX+P}}O[G*2]=q,O[G*2+1]=F}let R=X?X[0]:D.camera.position.x;$.position.x=Math.round(R/0.5)*0.5,$.updateMatrixWorld()},onQualityChange(Z){if(Y)Y.defines=Z.tier==="low"?{OCEAN_LOW:""}:{},Y.needsUpdate=!0;B(Z)},dispose(){if($&&D)D.scene.remove($),$.geometry.dispose();Y?.dispose(),$=null,Y=null}}}var PX=9.81,w5=16,AX={x:0.5,y:0,z:1.6},s5=1.32,VX=0.25,d2=0,RK=1,d4=2,IX=3,qK=4,lZ=5,O2=192,kX=O2*4,_K=O2*2;function dZ(){let D=new Uint8Array(kX*_K*4),$=Q3(90210),Y=(Q,B,Z)=>{let W=Math.imul(Q|0,374761393)+Math.imul(B|0,668265263)+Math.imul(Z|0,1274126177)|0;return W=Math.imul(W^W>>>13,1103515245),((W^W>>>16)>>>0)/4294967296},X=(Q,B,Z)=>{let W=Math.floor(Q),O=Math.floor(B),C=Q-W,R=B-O,G=C*C*(3-2*C),E=R*R*(3-2*R),q=Y(W,O,Z),F=Y(W+1,O,Z),U=Y(W,O+1,Z),A=Y(W+1,O+1,Z);return q+(F-q)*G+(U-q)*E+(q-F-U+A)*G*E},N=(Q,B,Z,W=4)=>{let O=0,C=0.5,R=0;for(let G=0;G<W;G++)O+=C*X(Q,B,Z+G*17),R+=C,Q*=2.03,B*=2.03,C*=0.5;return O/R},K=m6,M=[],J=[];for(let Q=0;Q<2;Q++){let B=[],Z=16;for(let O=0;O<16;O++){let C=$()*Math.PI*2,R=Math.sqrt($())*0.68;B.push({x:Math.cos(C)*R,y:Math.sin(C)*R,r:0.035+$()*$()*0.085})}M.push(B);let W=[];for(let O=0;O<6;O++){let C=$()*Math.PI*2,R=$()*0.42;W.push({x:Math.cos(C)*R,y:Math.sin(C)*R,r:0.22+$()*0.22})}J.push(W)}for(let Q=0;Q<2;Q++)for(let B=0;B<4;B++){let Z=100+B*31+Q*57;for(let W=0;W<O2;W++)for(let O=0;O<O2;O++){let C=(O+0.5)/O2*2-1,R=(W+0.5)/O2*2-1,G=Math.hypot(C,R),E=K(0.97,0.8,Math.max(Math.abs(C),Math.abs(R)))*K(1.12,0.92,G),q=0,F=0,U=0.5;if(B===0&&Q===0)q=K(0.92,0.35,G),q=q*q*(3-2*q)*0.75+0.25*Math.exp(-G*G*6),q*=K(1,0.85,G),F=Math.exp(-((C+0.22)*(C+0.22)+(R-0.25)*(R-0.25))*28),U=0.55+0.45*K(0.9,0,G);else if(B===0){for(let P of M[1]){let H=Math.hypot(C-P.x,R-P.y)/P.r;q=Math.max(q,K(1,0.6,H)),F=Math.max(F,Math.exp(-H*H*5)*(P.r<0.12?1:0.5))}U=0.7}else if(B===1){let P=0;for(let k of J[Q]){let j=Math.hypot(C-k.x,R-k.y)/k.r;P+=Math.exp(-j*j*1.1)}let H=N(C*3.2+9,R*3.2+4,Z),_=N(C*9+2,R*9+7,Z+5,3);P=P*0.55+(H-0.5)*0.9,q=K(0.3,0.42,P)*(0.72+0.28*K(0.3,0.6,_)),q*=1-K(0.62,0.42,P)*K(0.5,0.36,_)*0.9,F=K(0.68,0.85,_)*K(0.4,0.7,P),U=0.35+0.65*K(0.25,0.75,_*0.6+P*0.4)}else if(B===2){let P=(N(R*1.4+3,1.5,Z,2)-0.5)*0.5,H=C+P,_=N(H*3.1+11,R*1.25+5,Z,4),k=N(H*9+3,R*3.6+1,Z+9,3),j=0.8-0.28*R*R-0.12*R,I=Math.hypot(H/Math.max(j,0.05),R/0.92)+(k-0.5)*0.9+(_-0.5)*0.5,w=K(0.95,0.6,I)*K(0.98,0.8,G),V=0.47+0.12*R;q=K(V-0.03,V+0.035,_*0.72+k*0.28)*w;let z=K(0.6,0.78,N(H*13+7,R*13+2,Z+21,2))*K(0.42,0.56,_)*w;q=Math.max(q,z*0.9),F=z,U=0.4+0.6*K(0.4,0.75,k)}else{let P=N(C*2.2+5,R*2.2+8,Z,4),H=N(C*5.5+1,R*5.5+3,Z+3,3);q=Math.exp(-G*G*2.6)*V6(0.25+1.5*(P-0.3)+0.5*(H-0.5),0,1)*K(1,0.62,G),F=0,U=0.45+0.55*H}q*=E;let A=((Q*O2+W)*kX+B*O2+O)*4;D[A]=Math.round(V6(q,0,1)*255),D[A+1]=Math.round(V6(F*q,0,1)*255),D[A+2]=Math.round(V6(U,0,1)*255),D[A+3]=255}}let L=new K5(D,kX,_K,O3,H3);return L.magFilter=L3,L.minFilter=c3,L.generateMipmaps=!0,L.needsUpdate=!0,L}var cZ=`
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
`,nZ=`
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
`,iZ=`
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
`,oZ=`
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
`;function PK(){let D=null,$=null,Y=null,X=null,N=null,K=null,M=null,J=new Float32Array(0),L=0,Q=0,B=-1,Z=0,W=Q3(1),O=0,C=!0,R=1,G=1,E=0,q=0,F={rail:0,nose:0,tail:0,lip:0,drip:0,curtain:0,sandKick:0,heroWash:0,heroLip:0},U=0,A=0,P=!1,H=[],_=[0,0,0,0,0,0,0,0],k={height:0,normal:{x:0,y:1,z:0},velocity:{x:0,y:0,z:0},foam:0,breaking:0,depth:0,wetness:0,seabed:0},j={waveId:-1,strength:0,whitewash:0,pos:{x:0,y:0,z:0},vel:{x:0,y:0,z:0},crestZ:0,height:0,speed:0,sinceBreak:-1000},I=new i,w=new v7(0,0.12),V=(n,K6)=>n+(K6-n)*W(),z=(n,K6)=>{F[n]+=K6;let m=Math.floor(F[n]);return F[n]-=m,m},f=(n)=>{let K6=n*R,m=Math.floor(K6);return m+(W()<K6-m?1:0)};function T(n,K6,m,H6,A6,v6,D6,P6,Z6,l6,$7,g,S,r){if(L===0)return;let B6=Q;Q=(Q+1)%L;let J6=B6*w5;if(J[J6]=m,J[J6+1]=H6,J[J6+2]=A6,J[J6+3]=v6,J[J6+4]=D6,J[J6+5]=P6,J[J6+6]=Z6,J[J6+7]=l6,J[J6+8]=$7*G,J[J6+9]=(K6+W()*0.998)*0.5,J[J6+10]=n,J[J6+11]=S,J[J6+12]=r,J[J6+13]=g,B<0)B=B6;Z++}let y=(n,K6,m,H6,A6,v6,D6,P6=1)=>T(d2,0,n,K6,m,H6,A6,v6,D6,V(0.55,1.15),V(0.008,0.02)*P6,V(0.8,1),V(0.25,0.7),1),o=(n,K6,m,H6,A6,v6,D6,P6=1)=>T(d2,1,n,K6,m,H6,A6,v6,D6,V(0.5,1),V(0.07,0.15)*P6,V(0.75,1),V(0.5,1.1),1),v=(n,K6,m,H6,A6,v6,D6,P6=1)=>T(RK,W()<0.5?0:1,n,K6,m,H6,A6,v6,D6,V(0.3,0.55),V(0.05,0.1)*P6,V(0.6,0.85),V(0.9,1.8),1),p=(n,K6,m,H6,A6,v6,D6,P6=1)=>T(d4,W()<0.5?0:1,n,K6,m,H6,A6,v6,D6,V(0.4,0.75),V(0.09,0.2)*P6,V(0.7,0.95),V(0.6,1.3),1),l=(n,K6,m,H6,A6,v6,D6,P6=1,Z6=1)=>T(IX,W()<0.5?0:1,n,K6,m,H6,A6,v6,D6,V(0.9,1.9),V(0.22,0.5)*P6,V(0.16,0.3)*Z6,V(1.6,2.8),V(0.03,0.12));function x(n,K6,m,H6,A6,v6){let D6=V6(m,0.05,1.5),P6=f(v6*D6);for(let Z6=0;Z6<P6;Z6++){let l6=W()*Math.PI*2,$7=Math.sqrt(W())*H6,g=V(0.4,1.25),S=K6.x*V(0.5,1.1)+Math.cos(l6)*$7,r=K6.z*V(0.5,1.1)+Math.sin(l6)*$7,B6=Math.max(K6.y,0.6)*g+W()*H6*0.5,J6=n.x+Math.cos(l6)*W()*0.22,T6=n.z+Math.sin(l6)*W()*0.22,z6=n.y+0.03+W()*0.06,Q6=W();if(Q6<0.46)y(J6,z6,T6,S*1.15,B6*1.2,r*1.15,A6);else if(Q6<0.68)o(J6,z6,T6,S,B6,r,A6,0.8+0.5*D6);else if(Q6<0.86)p(J6,z6,T6,S*0.9,B6*0.9,r*0.9,A6,0.7+0.6*D6);else if(Q6<0.95)v(J6,z6,T6,S*0.6,B6*0.6,r*0.6,A6,0.7+0.6*D6);else l(J6,z6+0.1,T6,S*0.3,B6*0.35,r*0.3,A6,0.7+0.8*D6)}}function b(n,K6,m,H6){let A6=V6(m,0.1,1.2),v6=f(220*A6);for(let D6=0;D6<v6;D6++){let P6=W()*Math.PI*2,Z6=Math.cos(P6),l6=Math.sin(P6),$7=V(1.6,5.2)*(0.5+0.7*A6),g=V(1,4.4)*(0.5+0.7*A6),S=V(0.25,0.6),r=n.x+Z6*S,B6=n.z+l6*S*1.6,J6=n.y+0.03,T6=Z6*$7+K6.x*0.5,z6=l6*$7+K6.z*0.5,Q6=W();if(Q6<0.42)y(r,J6,B6,T6*1.2,g*1.25,z6*1.2,H6,1.1);else if(Q6<0.72)o(r,J6,B6,T6,g,z6,H6,1.2);else if(Q6<0.86)p(r,J6,B6,T6,g*0.9,z6,H6,0.8+0.3*A6);else if(Q6<0.95)v(r,J6,B6,T6*0.6,g*0.6,z6*0.6,H6,1.2);else l(r,J6+0.15,B6,T6*0.35,g*0.3,z6*0.35,H6,1.2+A6)}}function d(n,K6,m){let H6=f(420);for(let A6=0;A6<H6;A6++){let v6=W()*Math.PI*2,D6=V(0.25,1.45),P6=V(2,7.5),Z6=Math.cos(D6)*P6,l6=Math.sin(D6)*P6,$7=Math.cos(v6)*Z6+K6.x*0.6,g=Math.sin(v6)*Z6+K6.z*0.6,S=n.x+Math.cos(v6)*W()*0.4,r=n.z+Math.sin(v6)*W()*0.4,B6=n.y+0.05+W()*0.2,J6=W();if(J6<0.4)y(S,B6,r,$7*1.15,l6*1.15,g*1.15,m,1.2);else if(J6<0.6)o(S,B6,r,$7,l6,g,m,1.4);else if(J6<0.82)p(S,B6,r,$7,l6,g,m,1.5);else if(J6<0.93)v(S,B6,r,$7*0.6,l6*0.7,g*0.6,m,1.5);else l(S,B6+0.2,r,$7*0.3,l6*0.3,g*0.3,m,2.2,1.2)}}function h(n,K6,m,H6){let A6=V6(m,0.1,1.5),v6=f(26*A6);for(let P6=0;P6<v6;P6++){let Z6=W()*Math.PI*2,l6=V(0.2,1.3),$7=Math.cos(Z6)*l6+K6.x,g=Math.sin(Z6)*l6+K6.z,S=V(0.6,2.4)*(0.6+0.4*A6)+K6.y;T(qK,1,n.x+Math.cos(Z6)*0.06,n.y+0.03,n.z+Math.sin(Z6)*0.06,$7,S,g,H6,V(0.35,0.7),V(0.07,0.15),V(0.8,1),V(0.8,1.6),1)}let D6=f(9*A6);for(let P6=0;P6<D6;P6++)T(lZ,W()<0.5?0:1,n.x+V(-0.1,0.1),n.y+0.08,n.z+V(-0.1,0.1),K6.x*0.4+V(-0.3,0.3),V(0.2,0.7),K6.z*0.4+V(-0.3,0.3),H6,V(0.7,1.3),V(0.24,0.44),V(0.26,0.42),2.5,0.05)}function N6(n,K6){if(!$)return;let m=K6.intensity??1,H6=K6.count??24,A6=K6.vel??{x:0,y:1.5,z:0},v6=K6.spread??2;if(n==="sand")h(K6.pos,{x:A6.x,y:0,z:A6.z},m*(H6/16),O);else if(n==="mist"){let D6=f(H6*m*0.5);for(let P6=0;P6<D6;P6++)l(K6.pos.x+V(-0.3,0.3),K6.pos.y+V(0,0.3),K6.pos.z+V(-0.3,0.3),A6.x+V(-1,1)*v6*0.3,A6.y*V(0.3,1),A6.z+V(-1,1)*v6*0.3,O,1+m)}else if(n==="wake")x(K6.pos,{x:A6.x,y:Math.min(A6.y,1),z:A6.z},m,v6*0.5,O,H6);else x(K6.pos,A6,m,v6,O,H6)}function U6(n,K6,m,H6,A6){let v6=D,D6=n.board,P6=m-K6;if(D6.attach==="held"||P6<=0)return;let Z6=D6.speed,l6=Math.sin(D6.yaw),$7=Math.cos(D6.yaw),g=l6,S=$7,r=$7,B6=-l6,J6=D6.pos.x,T6=D6.pos.y,z6=D6.pos.z;if(A6>0){if(J6-=D6.vel.x*A6,z6-=D6.vel.z*A6,!D6.airborne)T6+=v6.water.heightAt(J6,z6,H6)-v6.water.heightAt(D6.pos.x,D6.pos.z,H6+A6)}if(D6.airborne){let B7=D6.airTime-A6;if(B7>0&&B7<0.55){let N7=(1-B7/0.55)*V6(Z6/8,0.3,1.2),G7=T6,q7=z("drip",260*N7*P6*R);for(let S7=0;S7<q7;S7++){let m7=W(),p7=K6+P6*m7,d6=V(-0.6,0.3),C7=J6+g*d6*s5*0.5+r*V(-0.22,0.22)-D6.vel.x*(m-p7),i7=z6+S*d6*s5*0.5+B6*V(-0.22,0.22)-D6.vel.z*(m-p7),h7=D6.vel.x*V(0.55,0.95)+V(-0.6,0.6),D3=D6.vel.z*V(0.55,0.95)+V(-0.6,0.6),Z3=D6.vel.y*V(0.2,0.8)+V(-0.5,0.6);if(W()<0.7)y(C7,G7-0.05,i7,h7,Z3,D3,p7);else o(C7,G7-0.05,i7,h7,Z3,D3,p7,0.8)}}return}if(Z6<1.2)return;let Q6=D6.depth,Y6=D6.attach==="ridden",w6=m6(0,0.012,Q6),s=0.6+0.4*m6(0.02,0.25,Q6),R6=m6(1.5,9.5,Z6)*(Y6?1:0.5);if(w6<0.05){v6.water.sample(J6,z6,H6,k);let B7=z("sandKick",70*R6*P6*R);for(let N7=0;N7<B7;N7++){let G7=W(),q7=K6+P6*G7,S7=W()<0.5?-1:1,m7=J6+r*S7*0.22+g*V(-0.5,0.4)-D6.vel.x*(m-q7),p7=z6+B6*S7*0.22+S*V(-0.5,0.4)-D6.vel.z*(m-q7),d6=V(0.3,1.4);T(qK,1,m7,T6+0.02,p7,r*S7*d6+D6.vel.x*0.25,V(0.4,1.6),B6*S7*d6+D6.vel.z*0.25,q7,V(0.3,0.6),V(0.03,0.07),V(0.6,0.9)*(1-k.wetness*0.5),1.2,1)}return}let G6=V6(D6.edge,-1,1),W6=Math.abs(G6),f6=R6*w6*s;if(f6<=0.01)return;v6.water.sample(J6,z6,H6,k);let b6=k.normal.x,u6=k.normal.y,n6=k.normal.z,s6=g*b6+S*n6,M7=g-b6*s6,U7=-u6*s6,a=S-n6*s6,i6=Math.hypot(M7,U7,a)||1;M7/=i6,U7/=i6,a/=i6,s6=r*b6+B6*n6;let x6=r-b6*s6,j6=-u6*s6,p6=B6-n6*s6;i6=Math.hypot(x6,j6,p6)||1,x6/=i6,j6/=i6,p6/=i6;let a6=0.35+0.065*Z6,K7=z("rail",900*f6*(1+1.2*W6)*P6*R);for(let B7=0;B7<K7;B7++){let N7=K6+P6*W(),G7=W()<0.5?-1:1;if(W()<W6*0.8)G7=G6>0?-1:1;let q7=(G6>0?-1:1)===G7,S7=q7?1+0.6*W6:1-0.45*W6,m7=y7(-0.3,0.4,W())*s5,p7=m-N7,d6=G7*(VX+W()*0.05),C7=J6+M7*m7+x6*d6+b6*0.03-D6.vel.x*p7,i7=z6+a*m7+p6*d6+n6*0.03-D6.vel.z*p7,h7=T6+U7*m7+j6*d6+0.02+W()*0.03,D3=W(),Z3=V(0.28,0.5+0.4*D3)*(q7?1+0.35*W6:1),m3=(2+3.2*D3)*a6*S7*(0.6+0.4*s),u=m3*Math.cos(Z3),X6=m3*Math.sin(Z3)*(q7?1+0.35*W6:1),I6=Z6*V(0.3,0.6),C6=M7*I6+x6*G7*u+b6*X6,O6=U7*I6+j6*G7*u+u6*X6,e6=a*I6+p6*G7*u+n6*X6,W7=W(),D7=(0.75+0.04*Z6)*(0.85+0.25*S7);if(D3>0.62&&W7<0.75)if(W7<0.5)y(C7,h7,i7,C6*1.1,O6*1.3,e6*1.1,N7);else o(C7,h7,i7,C6,O6*1.15,e6,N7,D7*0.8);else if(W7<0.3)o(C7,h7,i7,C6,O6,e6,N7,D7*0.8);else if(W7<0.86)p(C7,h7,i7,C6,O6,e6,N7,D7);else if(W7<0.95)v(C7,h7,i7,C6*0.8,O6*0.7,e6*0.8,N7,D7);else l(C7,h7+0.1,i7,C6*0.45,O6*0.4+0.3,e6*0.45,N7,0.7*D7,0.8)}let k7=z("nose",110*f6*m6(5,11,Z6)*P6*R);for(let B7=0;B7<k7;B7++){let N7=K6+P6*W(),G7=m-N7,q7=V(-0.16,0.16),S7=J6+M7*s5*0.46+x6*q7-D6.vel.x*G7,m7=z6+a*s5*0.46+p6*q7-D6.vel.z*G7,p7=T6+U7*s5*0.46+0.02,d6=Z6*V(0.7,1.05),C7=q7*V(5,12),i7=V(0.5,1.8),h7=M7*d6+x6*C7+b6*i7,D3=U7*d6+u6*i7,Z3=a*d6+p6*C7+n6*i7;if(W()<0.65)y(S7,p7,m7,h7,D3,Z3,N7,0.9);else o(S7,p7,m7,h7*0.9,D3*0.8,Z3*0.9,N7,0.6)}let I7=z("tail",(40+90*W6)*f6*P6*R);for(let B7=0;B7<I7;B7++){let N7=K6+P6*W(),G7=m-N7,q7=V(-0.2,0.2),S7=J6-M7*s5*0.5+x6*q7-D6.vel.x*G7,m7=z6-a*s5*0.5+p6*q7-D6.vel.z*G7,p7=T6-U7*s5*0.5+0.03,d6=V(0.8,2.4)*a6*(1+0.6*W6),C7=Z6*V(0.1,0.4);if(W()<0.4)l(S7,p7+0.1,m7,M7*C7*0.5+V(-0.4,0.4),V(0.3,1),a*C7*0.5+V(-0.4,0.4),N7,0.7+0.03*Z6,0.7);else o(S7,p7,m7,M7*C7+b6*d6+V(-0.6,0.6),U7*C7+u6*d6,a*C7+n6*d6+V(-0.6,0.6),N7,0.8)}}function M6(n,K6){for(let m=H.length-1;m>=0;m--){let H6=H[m],A6=Math.max(n,H6.t0),v6=Math.min(K6,H6.t0+H6.dur);if(v6>A6){let D6=z("curtain",2300*H6.strength*(v6-A6)*R),P6=Math.hypot(H6.vx,H6.vz)||1,Z6=H6.vx/P6,l6=H6.vz/P6;for(let $7=0;$7<D6;$7++){let g=A6+(v6-A6)*W(),S=g-H6.t0,r=1-S/H6.dur,B6=V(-0.3,0.3),J6=H6.px+H6.vx*S-Z6*0.5+-l6*B6,T6=H6.pz+H6.vz*S-l6*0.5+Z6*B6,z6=H6.py+H6.vy*S-0.5*PX*S*S-0.08,Q6=H6.vy-PX*S,Y6=V(0.4,1),w6=V(0.3,1.05),s=H6.vx*Y6+-l6*V(-1.1,1.1)+V(-0.4,0.4),R6=H6.vz*Y6+Z6*V(-1.1,1.1)+V(-0.4,0.4),G6=Math.max(Q6,1.5)*w6+V(-0.3,1.2),W6=W();if(W6<0.5)T(d2,0,J6,z6,T6,s,G6,R6,g,V(0.9,1.7),V(0.008,0.022),V(0.8,1),V(0.3,0.8),1);else if(W6<0.8)T(d2,1,J6,z6,T6,s,G6,R6,g,V(0.8,1.5),V(0.08,0.17),V(0.7,0.95),V(0.6,1.2),1);else if(W6<0.93)T(d4,W()<0.5?0:1,J6,z6,T6,s,G6*0.95,R6,g,V(0.6,1.1),V(0.1,0.2)*(0.6+0.6*r),V(0.6,0.9),V(0.7,1.3),1);else if(W6<0.97)v(J6,z6,T6,s*0.7,G6*0.6,R6*0.7,g,1.3);else l(J6,z6,T6,s*0.4,G6*0.35,R6*0.4,g,1.6,1.1)}}if(K6>H6.t0+H6.dur)H.splice(m,1)}}function q6(n,K6,m,H6,A6,v6,D6=0){let P6=D.water,Z6=P6.lipAt(n,K6,H6,j);if(!Z6)return;let l6=Math.hypot(Z6.pos.x-A6,Z6.pos.z-v6),$7=1+l6*0.03,g=V6(Z6.height,0.15,2.5),S=Z6.strength;if(S>0.04){let J6=1+Math.floor(W()*2.4*S+0.5);for(let T6=0;T6<J6;T6++){let z6=Z6.pos.x+V(-0.6,0.6),Q6=Z6.pos.y+V(0,0.25)*g,Y6=Z6.pos.z+V(-0.3,0.3),w6=V(0.5,1.05),s=V(-0.9,0.9),R6=Z6.vel.z*w6+V(-0.6,0.6),G6=V(0.4,2.4)*(0.45+0.4*g)*(0.4+0.6*S),W6=W();if(W6<0.34+0.14*D6)T(IX,W()<0.5?0:1,z6,Q6+0.15,Y6,s*0.5,G6*0.5+0.4+0.5*D6,R6*0.4,m,V(1.2,2.4)*(1+0.25*D6),V(0.3,0.6)*g*$7*(1+1.5*D6),V(0.24,0.4)*S*(1+0.35*D6),V(1.4,2.4),V(0.02,0.1));else if(W6<(l6>22?0.85:0.6))T(d2,1,z6,Q6,Y6,s,G6,R6,m,V(0.7,1.3),V(0.07,0.13)*$7,V(0.65,0.9),V(0.6,1.2),1);else if(W6<0.85)T(d4,W()<0.5?0:1,z6,Q6,Y6,s,G6*0.8,R6,m,V(0.5,0.95),V(0.08,0.15)*(0.6+0.4*g)*$7,V(0.6,0.9),V(0.8,1.4),1);else T(d2,0,z6,Q6,Y6,s*1.3,G6*1.25,R6,m,V(0.7,1.3),V(0.016,0.034)*$7,V(0.7,1),V(0.3,0.7),1)}}let r=1-0.7*m6(2,7,Z6.sinceBreak),B6=Z6.whitewash*r*m6(0.12,0.55,g);if(B6>0.05&&W()<B6+0.15){let J6=Z6.crestZ-V(-0.3,1)*(0.5+g),T6=K6+V(-0.5,0.5),z6=P6.heightAt(T6,J6,H6)+0.06,Q6=-Z6.speed*V(0.4,0.95),Y6=W();if(Y6<0.42)T(IX,W()<0.5?0:1,T6,z6+0.2*g,J6,V(-0.4,0.4),V(0.4,1.7)+0.4*D6,Q6*0.45,m,V(1.4,2.8),V(0.32,0.62)*g*$7*(1+1.4*D6),V(0.22,0.38)*B6*(1+0.35*D6),V(1.5,2.5),V(0.01,0.06));else if(Y6<(l6>22?0.9:0.75))T(d2,1,T6,z6,J6,V(-1,1),V(1.2,4)*(0.45+0.5*g),Q6+V(-1,1),m,V(0.5,1),V(0.07,0.13)*$7,V(0.6,0.88),V(0.7,1.3),1);else if(Y6<0.9)T(d4,W()<0.5?0:1,T6,z6,J6,V(-0.8,0.8),V(1.2,3.4)*(0.45+0.5*g),Q6+V(-0.6,0.6),m,V(0.45,0.85),V(0.08,0.14)*(0.6+0.4*g)*$7,V(0.55,0.85),V(0.9,1.5),1);else T(RK,W()<0.5?0:1,T6,z6,J6,V(-0.8,0.8),V(0.8,2.6)*(0.5+0.5*g),Q6+V(-0.6,0.6),m,V(0.4,0.8),V(0.09,0.17)*(0.6+0.4*g)*$7,V(0.5,0.8),V(1,1.8),1)}}function E6(n,K6,m){let H6=D,A6=H6.water;if(!A6.lipAt)return;let v6=K6-n,D6=H6.camera;D6.getWorldDirection(I);let P6=D6.position.x,Z6=D6.position.z,l6=Math.abs(I.z)<=0.25,$7=l6?0:V6(I.x/I.z,-2.5,2.5),g=A6.wavesAt?A6.wavesAt(P6,m):A6.waves(m);for(let S=0;S<g.length&&S<_.length;S++){let r=g[S],B6=r.crestZ-Z6,J6=l6?Math.abs(B6)-30:B6*(I.z>=0?1:-1);if(J6<=-30||J6>=170)continue;let T6=r.breakXMin??-1e4,z6=r.breakXMax??1e4;if(T6>z6&&r.breaking<0.05)continue;let Q6=Math.max(Math.abs(B6),4),Y6=l6?55:Math.min(40+Q6*0.7,100),w6=l6?P6+(I.x>=0?40:-40):P6+$7*B6,s=Math.max(T6,w6-Y6),R6=Math.min(z6,w6+Y6),G6=1/(1+Q6*0.012);if(R6>s){_[S]+=Math.min((R6-s)*5.5*G6,360)*v6*R;let b6=Math.floor(_[S]);_[S]-=b6;while(b6-- >0)q6(r.id,V(s,R6),n+v6*W(),m,P6,Z6)}for(let b6=0;b6<2;b6++){let u6=T6>z6?r.peakX??w6:b6===0?T6:z6;if(Math.abs(u6)>5000||u6<w6-Y6-8||u6>w6+Y6+8)continue;let n6=z("lip",110*G6*v6*R);while(n6-- >0)q6(r.id,u6+V(-9,9),n+v6*W(),m,P6,Z6);if(T6>z6)break}let W6=U,f6=A;if(Math.abs(r.crestZ-f6)<34&&P){let b6=Math.max(T6,W6-18),u6=Math.min(z6,W6+18);if(u6>b6){let n6=z("heroWash",(u6-b6)*13*v6*R);while(n6-- >0)q6(r.id,V(b6,u6),n+v6*W(),m,P6,Z6,1)}for(let n6=0;n6<2;n6++){let s6=T6>z6?r.peakX??W6:n6===0?T6:z6;if(Math.abs(s6-W6)>24)continue;let M7=z("heroLip",170*v6*R),U7=T6>z6?0:n6===0?-1:1;while(M7-- >0)q6(r.id,s6+U7*1.5+V(-3.5,3.5),n+v6*W(),m,P6,Z6,1);if(T6>z6)break}}}}function g6(n,K6,m,H6,A6){let v6=D,D6=K6.board;switch(n.type){case"splash":{let P6=H6?0.16:0,Z6={x:n.pos.x,y:n.pos.y,z:n.pos.z};if(H6&&n.kind!=="lip")Z6.x-=D6.vel.x*P6,Z6.z-=D6.vel.z*P6;if(n.kind==="lip"){if(H6&&D6.airborne)P6=Math.max(D6.airTime,0.05);let l6=O-P6;x(Z6,{x:n.vel.x,y:n.vel.y*1.1+1,z:n.vel.z},n.intensity,1.8,l6,70)}else if(n.kind==="land")b(Z6,n.vel,n.intensity,O-P6);else if(n.kind==="wipeout")d(Z6,n.vel,O-P6);else if(n.kind==="rail")x(Z6,n.vel,n.intensity,1.2,O-P6,60);else if(v6.water.sample(Z6.x,Z6.z,m,k),k.depth>0.004)Z6.y=Math.max(Z6.y,k.height),x(Z6,n.vel,n.intensity,1.2+1.6*n.intensity,O-P6,80);else h(Z6,{x:n.vel.x*0.2,y:0,z:n.vel.z*0.2},n.intensity,O-P6);break}case"launch":{let P6=O,Z6=n.vel.y;if(H6&&D6.airborne&&D6.airTime>0.02)P6=O-D6.airTime,Z6=(D6.pos.y-n.pos.y)/D6.airTime+0.5*PX*D6.airTime;let l6=Math.hypot(n.vel.x,n.vel.z);H.push({t0:P6,dur:0.34,px:n.pos.x,py:n.pos.y,pz:n.pos.z,vx:n.vel.x,vy:Math.max(Z6,2),vz:n.vel.z,strength:V6(0.35+l6/14+Z6/12,0.3,1.3)});break}case"wipeout":{let P6=!1;for(let Z6 of A6)if(Z6.type==="splash"&&Z6.kind==="wipeout")P6=!0;if(!P6)d({x:n.pos.x,y:v6.water.heightAt(n.pos.x,n.pos.z,m),z:n.pos.z},{x:D6.vel.x*0.4,y:0,z:D6.vel.z*0.4},O-(H6?0.22:0));break}case"pump":if(n.down&&!D6.airborne&&D6.depth>0.005&&D6.attach==="ridden"){let P6=Math.sin(D6.yaw),Z6=Math.cos(D6.yaw),l6=V6(D6.speed/10,0.3,1);for(let $7 of[-1,1])x({x:D6.pos.x+Z6*$7*0.25+P6*0.3,y:D6.pos.y,z:D6.pos.z-P6*$7*0.25+Z6*0.3},{x:Z6*$7*2.2+D6.vel.x*0.3,y:1.8,z:-P6*$7*2.2+D6.vel.z*0.3},0.55*l6,1,O,60)}break;case"judgement":{if(n.what!=="mount"||D6.depth<=0.004)break;let P6=Math.sin(D6.yaw),Z6=Math.cos(D6.yaw),l6=V6(D6.speed/9,0.5,1.2)*(n.grade==="perfect"?1:n.grade==="good"?0.85:0.7),$7=O-(H6?0.12:0),g=f(150*l6);for(let S=0;S<g;S++){let r=S&1?1:-1,B6=W(),J6=V(-0.45,0.5),T6=D6.pos.x+Z6*r*(VX+0.04)+P6*J6,z6=D6.pos.z-P6*r*(VX+0.04)+Z6*J6,Q6=V(0.3,0.75),Y6=(2.4+3.4*B6)*l6,w6=Y6*Math.cos(Q6),s=Y6*Math.sin(Q6),R6=D6.speed*V(0.35,0.7),G6=Z6*r*w6+P6*R6,W6=-P6*r*w6+Z6*R6,f6=W();if(f6<0.45)p(T6,D6.pos.y+0.02,z6,G6,s,W6,$7,1.25);else if(f6<0.75)o(T6,D6.pos.y+0.02,z6,G6,s*1.1,W6,$7,1);else if(f6<0.92)y(T6,D6.pos.y+0.02,z6,G6*1.15,s*1.3,W6*1.15,$7);else l(T6,D6.pos.y+0.12,z6,G6*0.4,s*0.4+0.3,W6*0.4,$7,0.9,0.9)}break}case"footstep":{if(v6.water.sample(n.pos.x,n.pos.z,m,k),k.depth<=0.01)h({x:n.pos.x,y:k.seabed,z:n.pos.z},{x:0,y:0,z:-0.6},0.9*(1-0.6*k.wetness),O);break}case"waveBreak":{let P6=V6(n.size/1.4,0.3,1.5),Z6=f(50*P6);for(let l6=0;l6<Z6;l6++){let $7=n.pos.x+V(-4,4),g=n.pos.z+V(-0.6,0.6);if(W()<0.5)l($7,n.pos.y+0.2,g,V(-0.5,0.5),V(0.8,2.6),V(-2.5,-0.5),O,2.4*P6,1.1);else o($7,n.pos.y,g,V(-1.2,1.2),V(1.5,4.5)*P6,V(-3.5,-1),O,1.5)}break}default:break}}function S6(){for(let n=0;n<L;n++)J[n*w5+7]=0;if(Q=0,O=0,H.length=0,F.rail=F.nose=F.tail=F.lip=F.drip=F.curtain=F.sandKick=0,_.fill(0),D)W=Q3(D.seed*31+7);if(M)M.clearUpdateRanges(),M.needsUpdate=!0;B=-1,Z=0}function y6(){if(!M||Z===0)return;if(Z>=L)M.clearUpdateRanges();else if(B+Z<=L)M.addUpdateRange(B*w5,Z*w5);else M.addUpdateRange(B*w5,(L-B)*w5),M.addUpdateRange(0,(B+Z-L)*w5);M.needsUpdate=!0,B=-1,Z=0}function h6(n){let K6=V6(n.maxParticles/3000,0.05,2);R=Math.pow(K6,0.72),G=V6(Math.pow(K6,-0.22),1,1.5)}function c(n){L=Math.max(64,Math.floor(n.quality.maxParticles)),J=new Float32Array(L*w5),h6(n.quality);let K6=new B4;K6.setAttribute("position",new l7([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),K6.setIndex([0,1,2,0,2,3]),M=new C4(J,w5,1),K6.setAttribute("aPos",new W2(M,3,0)),K6.setAttribute("aVel",new W2(M,3,3)),K6.setAttribute("aTime",new W2(M,4,6)),K6.setAttribute("aKind",new W2(M,4,10)),K6.instanceCount=L,K??=dZ(),X=new E3({vertexShader:`${n.water.shader.glsl}
${n.sky.glsl}
${cZ}`,fragmentShader:nZ,uniforms:{...n.water.shader.uniforms,...n.sky.uniforms,uAtlas:{value:K},uNow:{value:0},uWind:{value:new i(AX.x,AX.y,AX.z)},uPixel:{value:0.001},uGlintColor:{value:new i(2.6,2.1,1.5)}},transparent:!0,depthWrite:!1,depthTest:!0,blending:u5,blendSrc:Q5,blendDst:m5,blendSrcAlpha:Q5,blendDstAlpha:m5}),$=new a7(K6,X),$.frustumCulled=!1,$.renderOrder=6,$.name="particles",n.scene.add($)}function $6(n){let m=Q3(4242),H6=[],A6=[],v6=[];for(let P6=0;P6<72;P6++){let Z6=(P6+m()*0.9)/72*Math.PI*2,l6=m(),$7=0.16+m()*0.3,g=0.0035+m()*0.0045,S=[[-1,0],[1,0],[1,1],[-1,1]];for(let[B6,J6]of S)H6.push(B6,J6,0),A6.push(Z6,l6,$7,g);let r=P6*4;v6.push(r,r+1,r+2,r,r+2,r+3)}let D6=new Y3;D6.setAttribute("position",new l7(H6,3)),D6.setAttribute("aLine",new l7(A6,4)),D6.setIndex(v6),N=new E3({vertexShader:iZ,fragmentShader:oZ,uniforms:{uCenter:{value:new v7(0,0.12)},uAspect:{value:1.7777777777777777},uTime:{value:0},uIntensity:{value:0}},transparent:!0,depthWrite:!1,depthTest:!1,blending:u5,blendSrc:Q5,blendDst:m5,blendSrcAlpha:Q5,blendDstAlpha:m5}),Y=new a7(D6,N),Y.frustumCulled=!1,Y.renderOrder=50,Y.name="speedLines",Y.visible=!1,n.scene.add(Y)}function L6(){if(D){if($)D.scene.remove($);if(Y)D.scene.remove(Y)}$?.geometry.dispose(),X?.dispose(),Y?.geometry.dispose(),N?.dispose(),$=null,Y=null,X=null,N=null,M=null}function e(n,K6){O=3.4;let A6=Math.round(72);for(let v6=A6;v6>0;v6--){let D6=(v6-1)*0.03333333333333333,P6=O-v6*0.03333333333333333,Z6=O-D6;if(E6(P6,Z6,K6-D6),D6<1.5)U6(n,P6,Z6,K6-D6,D6)}}function _6(n,K6){if(!Y||!N||!D)return;let m=n.board,H6=n.run.phase,A6=0;if((H6==="skim"||H6==="wave"||H6==="air"||H6==="mount")&&m.attach==="ridden"){let l6=V6((n.score.multiplier-1+n.score.flow)/3,0,1),$7=m.vel.z<-1?m6(4,16,m.pos.z):1;A6=m6(8.5,12,m.speed)*(0.5+0.5*l6)*$7}if(A6=Math.max(A6,E),K6.frozen||C)q=A6;else q+=(A6-q)*(1-Math.exp(-K6.dt*5));let v6=N.uniforms;v6.uIntensity.value=q,v6.uTime.value=K6.time,v6.uAspect.value=K6.width/Math.max(K6.height,1);let D6=Math.hypot(m.vel.x,m.vel.z),P6=0,Z6=0.12;if(D6>1){if(I.set(m.pos.x+m.vel.x/D6*300,m.pos.y+2,m.pos.z+m.vel.z/D6*300).project(D.camera),I.z<1&&Number.isFinite(I.x)&&Number.isFinite(I.y))P6=V6(I.x,-0.45,0.45),Z6=V6(I.y,-0.2,0.4)}if(K6.frozen||K6.dt<=0)w.set(P6,Z6);else w.lerp(F6.set(P6,Z6),1-Math.exp(-K6.dt*4));v6.uCenter.value.copy(w),Y.visible=q>0.01}let F6=new v7;return{name:"particles",init(n){D=n,c(n),$6(n),S6(),C=!0},emit:N6,setSpeedLines(n){E=V6(n,0,1)},update(n,K6){if(!$||!X||!D)return;let m=!1;for(let P6 of K6.events)if(P6.type==="reset")m=!0;if(m)S6(),C=!0;let H6=C;if(U=n.rider.pos.x,A=n.rider.pos.z,P=n.run.phase!=="summary",C)C=!1,e(n,K6.time);else if(!K6.frozen&&K6.dt>0){let P6=O;O+=K6.dt,E6(P6,O,K6.time),U6(n,P6,O,K6.time,0)}if(H6||!K6.frozen){for(let P6 of K6.events)g6(P6,n,K6.time,H6,K6.events);M6(H6?-1:O-K6.dt,O)}y6();let v6=X.uniforms;v6.uNow.value=O;let D6=D.camera.fov*Math.PI/180;v6.uPixel.value=2*Math.tan(D6/2)/Math.max(K6.height*K6.dpr,1),_6(n,K6)},onQualityChange(n){if(!D)return;if(Math.floor(n.maxParticles)!==L){let K6=D;if($)K6.scene.remove($);$?.geometry.dispose(),X?.dispose(),L=Math.max(64,Math.floor(n.maxParticles)),J=new Float32Array(L*w5),c({...K6,quality:n}),S6(),C=!0}h6(n)},onContextRestored(){if(M)M.clearUpdateRanges(),M.needsUpdate=!0;if(K)K.needsUpdate=!0},dispose(){L6(),K?.dispose(),K=null,D=null}}}var g7={hips:0,spine:1,chest:2,neck:3,head:4,clavL:5,armL:6,foreL:7,handL:8,clavR:9,armR:10,foreR:11,handR:12,thighL:13,shinL:14,footL:15,thighR:16,shinR:17,footR:18,kneeL:19,kneeR:20,elbowL:21,elbowR:22},AK=23,s2=9*Math.PI/180,R2=40*Math.PI/180,t6={hipsY:0.97,spineUp:0.1,chestUp:0.15,neckUp:0.27,headUp:0.08,clavX:0.03,clavUp:0.19,shoulderX:0.168,shoulderUp:0.015,upperArm:0.285,foreArm:0.255,hand:0.1,hipX:0.092,hipDown:0.04,thigh:0.44,shin:0.415,ankleH:0.075,footFwd:0.2,footBack:0.06,armRestDir:(D)=>new i(D*Math.sin(R2),-Math.cos(R2),0)};function kK(){let D=[],$=new i(0,t6.hipsY,0),Y=$.clone().add(new i(0,t6.spineUp,0)),X=Y.clone().add(new i(0,t6.chestUp,0)),N=X.clone().add(new i(0,t6.neckUp,0)),K=N.clone().add(new i(0,t6.headUp,0));D[g7.hips]=$,D[g7.spine]=Y,D[g7.chest]=X,D[g7.neck]=N,D[g7.head]=K;for(let M of[1,-1]){let J=M>0?0:4,L=X.clone().add(new i(M*t6.clavX,t6.clavUp,0)),Q=L.clone().add(new i(M*t6.shoulderX,t6.shoulderUp,0)),B=t6.armRestDir(M),Z=Q.clone().addScaledVector(B,t6.upperArm),W=Z.clone().addScaledVector(B,t6.foreArm);D[g7.clavL+J]=L,D[g7.armL+J]=Q,D[g7.foreL+J]=Z,D[g7.handL+J]=W;let O=M>0?0:3,C=new i(M*t6.hipX,t6.hipsY-t6.hipDown,0);D[g7.thighL+O]=C,D[g7.shinL+O]=new i(C.x,C.y-t6.thigh,0),D[g7.footL+O]=new i(C.x,C.y-t6.thigh-t6.shin,0),D[g7.kneeL+(M>0?0:1)]=D[g7.shinL+O].clone(),D[g7.elbowL+(M>0?0:1)]=Z.clone()}return D}function i4(D,$){let Y=$*t6.hipX,X=t6.hipsY-t6.hipDown,N=Math.cos($*s2),K=Math.sin($*s2),M=D.x-Y,J=D.y-X;return D.set(Y+M*N-J*K,X+M*K+J*N,D.z)}var TK=[[g7.thighL,g7.shinL,g7.footL,g7.kneeL],[g7.thighR,g7.shinR,g7.footR,g7.kneeR]];function zK(){let D=kK();return TK.forEach(($,Y)=>$.forEach((X)=>i4(D[X],Y===0?1:-1))),D}class SK{pos=[];col=[];mat=[];si=[];sw=[];idx=[];vert(D,$,Y,X){let N=this.pos.length/3;this.pos.push(D.x,D.y,D.z),this.col.push($.r,$.g,$.b),this.mat.push(Y);let K=X[1]??1,M=X[3]??0,J=K+M||1;return this.si.push(X[0]??0,X[2]??0,X[4]??0,X[6]??0),this.sw.push(K/J,M/J,0,0),N}loft(D,$,Y,X,N,K){let M=X.length,J=this.pos.length/3,L=new i;for(let E of Y){let q=2/(E.n??2);for(let F of X){let U=Math.cos(F),A=Math.sin(F),P=Math.sign(U)*Math.pow(Math.abs(U),q)*E.ru,H=Math.sign(A)*Math.pow(Math.abs(A),q)*(A>=0?E.rv:E.rvb??E.rv);if(E.f){let _=E.f(F,P,H);P+=_[0],H+=_[1]}L.copy(E.c).addScaledVector(D,P).addScaledVector($,H),this.vert(L,E.colf?E.colf(F):E.col,E.mat,E.w)}}let Q=(E)=>new i(this.pos[E*3],this.pos[E*3+1],this.pos[E*3+2]),B=Q(J),Z=Q(J+1),W=Q(J+M),C=Z.clone().sub(B).cross(W.clone().sub(B)).dot(B.clone().sub(Y[0].c))<0,R=(E,q,F)=>C?this.idx.push(E,F,q):this.idx.push(E,q,F);for(let E=0;E<Y.length-1;E++)for(let q=0;q<M;q++){let F=(q+1)%M,U=J+E*M+q,A=J+E*M+F,P=U+M,H=A+M;R(U,A,P),R(A,H,P)}let G=(E,q,F,U)=>{let A=Y[E],P=A.c.clone().sub(Y[q].c).normalize(),H=this.vert(A.c.clone().addScaledVector(P,F),A.col,A.mat,A.w),_=J+E*M;for(let k=0;k<M;k++){let j=(k+1)%M;if(U)R(_+j,_+k,H);else R(_+k,_+j,H)}};if(N!==null)G(0,1,N,!0);if(K!==null)G(Y.length-1,Y.length-2,K,!1)}build(){let D=new Y3;return D.setAttribute("position",new l7(this.pos,3)),D.setAttribute("color",new l7(this.col,3)),D.setAttribute("aMat",new l7(this.mat,1)),D.setAttribute("skinIndex",new R0(this.si,4)),D.setAttribute("skinWeight",new l7(this.sw,4)),D.setIndex(this.idx),D.computeVertexNormals(),zX(D),D}}function zX(D,$=0.0002){let Y=D.getAttribute("position"),X=D.getAttribute("normal"),N=new Map,K=1/$;for(let J=0;J<Y.count;J++){let L=`${Math.round(Y.getX(J)*K)},${Math.round(Y.getY(J)*K)},${Math.round(Y.getZ(J)*K)}`,Q=N.get(L);if(Q)Q.push(J);else N.set(L,[J])}let M=new i;for(let J of N.values()){if(J.length<2)continue;M.set(0,0,0);for(let L of J)M.x+=X.getX(L),M.y+=X.getY(L),M.z+=X.getZ(L);if(M.lengthSq()<0.000000000001)continue;M.normalize();for(let L of J)X.setXYZ(L,M.x,M.y,M.z)}X.needsUpdate=!0}var T0=(D)=>Array.from({length:D},($,Y)=>Y/D*Math.PI*2),z0=(D,$,Y)=>{let X=Math.min(1,Math.max(0,(Y-D)/($-D)));return X*X*(3-2*X)},S0=(D,$,Y)=>D+($-D)*Y,c2=(D,$=1)=>new O7().setHex(D).multiplyScalar($),n2={skin:0,cloth:1,hair:2,gear:3},sZ=0.4,c4=[[1.553,0.02,0.018,0.02,0.05],[1.565,0.04,0.032,0.046,0.042],[1.58,0.056,0.046,0.068,0.03],[1.6,0.066,0.058,0.084,0.02],[1.625,0.072,0.068,0.094,0.013],[1.65,0.075,0.074,0.099,0.009],[1.675,0.077,0.078,0.102,0.006],[1.7,0.078,0.081,0.103,0.004],[1.725,0.076,0.079,0.1,0.003],[1.745,0.069,0.071,0.091,0.002],[1.762,0.056,0.058,0.075,0.001],[1.774,0.036,0.038,0.05,0]];function VK(D){let $=0;while($<c4.length-2&&D>c4[$+1][0])$++;let Y=c4[$],X=c4[$+1],N=Math.min(1,Math.max(0,(D-Y[0])/(X[0]-Y[0])));return[S0(Y[1],X[1],N),S0(Y[2],X[2],N),S0(Y[3],X[3],N),S0(Y[4],X[4],N)]}var t3=(D,$)=>Math.exp(-(D*D)/($*$)),f3=1.1,wK=1.535,TX=(D)=>wK+(D-1.553)*f3;function i2(D,$,Y,X){let N=X.b[0]-X.a[0],K=X.b[1]-X.a[1],M=X.b[2]-X.a[2],J=N*N+K*K+M*M,L=X.r1-X.r2,Q=J-L*L,B=1/J,Z=D-X.a[0],W=$-X.a[1],O=Y-X.a[2],C=Z*N+W*K+O*M,R=C-J,G=Z*J-N*C,E=W*J-K*C,q=O*J-M*C,F=G*G+E*E+q*q,U=C*C*J,A=R*R*J,P=Math.sign(L)*L*L*F,H;if(Math.sign(R)*Q*A>P)H=Math.sqrt(F+A)*B-X.r2;else if(Math.sign(C)*Q*U<P)H=Math.sqrt(F+U)*B-X.r1;else H=(Math.sqrt(F*Q*B)+C*L)*B-X.r1;if(X.cut!==void 0)H=Math.max(H,C/Math.sqrt(J)-X.cut);return H}function n4(D,$,Y,X){let N=D-X.c[0],K=$-X.c[1],M=Y-X.c[2],J=N/X.r[0],L=K/X.r[1],Q=M/X.r[2],B=Math.sqrt(J*J+L*L+Q*Q),Z=J/X.r[0],W=L/X.r[1],O=Q/X.r[2],C=Math.sqrt(Z*Z+W*W+O*O);return C<0.000000001?-Math.min(X.r[0],X.r[1],X.r[2]):B*(B-1)/C}var o2=(D,$,Y)=>{let X=Math.max(Y-Math.abs(D-$),0)/Y;return Math.min(D,$)-X*X*Y*0.25};function aZ(){let D=t6.clavX+t6.shoulderX,$=t6.hipsY+t6.spineUp+t6.chestUp+t6.clavUp+t6.shoulderUp,Y=t6.hipX,X=t6.hipsY-t6.hipDown,N=Math.sin(R2),K=Math.cos(R2),M=Math.cos(s2),J=Math.sin(s2),L=(A,P=0)=>[D+N*A,$-K*A,P],Q=[{a:L(0.09),b:L(0.275),r1:0.049,r2:0.04},{a:L(0.13,0.012),b:L(0.225,0.01),r1:0.037,r2:0.035},{a:L(0.14,-0.012),b:L(0.24,-0.008),r1:0.036,r2:0.034},{a:L(0.285),b:L(0.535),r1:0.0405,r2:0.0255},{a:L(0.31,0.007),b:L(0.4,0.005),r1:0.04,r2:0.034},{a:L(0.545,0.015),b:L(0.628,0.022),r1:0.0165,r2:0.0152},{a:L(0.545,-0.013),b:L(0.626,-0.022),r1:0.016,r2:0.0138},{a:L(0.56,0.026),b:L(0.588,0.037),r1:0.015,r2:0.013}],B=[{a:[0,1.42,-0.006],b:[0,1.63,-0.014],r1:0.063,r2:0.056}],Z={c:[0,1.4,0],r:[0.13,0.09,0.085]},W=[{a:[Y,0.87,0],b:[Y,0.505,0.004],r1:0.078,r2:0.055},{a:[Y+0.004,0.8,0.014],b:[Y,0.6,0.012],r1:0.062,r2:0.05},{a:[Y,0.495,0.013],b:[Y,0.468,0.011],r1:0.049,r2:0.047},{a:[Y,0.47,0.002],b:[Y,0.092,0],r1:0.05,r2:0.0315},{a:[Y+0.002,0.405,-0.021],b:[Y,0.27,-0.014],r1:0.05,r2:0.039},{a:[Y,0.042,-0.034],b:[Y,0.036,0.02],r1:0.036,r2:0.034},{a:[Y-0.012,0.034,0],b:[Y-0.018,0.02,0.15],r1:0.032,r2:0.02},{a:[Y+0.014,0.03,0],b:[Y+0.024,0.018,0.134],r1:0.03,r2:0.018},{a:[Y-0.022,0.016,0.172],b:[Y+0.028,0.014,0.15],r1:0.015,r2:0.012}],O=[{c:[0,1.31,0.004],r:[0.178,0.165,0.104]},{c:[0,1.1,-0.004],r:[0.142,0.17,0.084]},{c:[0,0.985,-0.008],r:[0.172,0.19,0.108]}],C=[{a:[-0.14,1.42,-0.004],b:[0.14,1.42,-0.004],r1:0.07,r2:0.07},{a:[0.13,1.44,-0.01],b:[0.0001,1.5,-0.012],r1:0.045,r2:0.056},{a:L(-0.02),b:L(0.21),r1:0.056,r2:0.056,cut:0.205}],R={c:[0,0.925,-0.01],r:[0.154,0.105,0.1]},G={a:[Y,0.9,0],b:[Y,0.54,0],r1:0.086,r2:0.078},E=0.91,q=0.566,F={d:0,g:0};return{field:(A,P,H)=>{let _=Math.abs(A),k=_-Y,j=P-X,I=Y+k*M+j*J,w=X-k*J+j*M,V=n4(_,P,H,Z);for(let b of B)V=o2(V,i2(_,P,H,b),0.03);let z=1e9;for(let b of Q)z=z>1e8?i2(_,P,H,b):o2(z,i2(_,P,H,b),0.022);V=o2(V,z,0.03);let f=1e9;for(let b of W)f=f>1e8?i2(I,w,H,b):o2(f,i2(I,w,H,b),0.028);f=Math.max(f,0.003-w),V=Math.min(V,f);let T=1e9;for(let b of O)T=T>1e8?n4(_,P,H,b):o2(T,n4(_,P,H,b),0.045);for(let b of C)T=o2(T,i2(_,P,H,b),0.05);T=Math.max(T,0.91-P);let y=A,o=P-1.512,v=H-0.012;T=Math.max(T,0.084-Math.sqrt(y*y+o*o+v*v));let p=o2(n4(_,P,H,R),Math.max(i2(I,w,H,G),0.566-w),0.045);p=Math.max(p,Math.min(0.012-_,0.83-P));let l=V,x=0;if(T<l)l=T,x=1;if(p<l)l=p,x=2;return F.d=l,F.g=x,l},out:F}}function rZ(D,$,Y,X){let[N,K,M]=Y,J=N+1,L=K+1,Q=new Float32Array(J*L*(M+1));for(let E=0;E<=M;E++)for(let q=0;q<=K;q++)for(let F=0;F<=N;F++)Q[F+J*(q+L*E)]=D($[0]+F*X,$[1]+q*X,$[2]+E*X);let B=new Int32Array(N*K*M).fill(-1),Z=[],W=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],O=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],C=new Float64Array(8);for(let E=0;E<M;E++)for(let q=0;q<K;q++)for(let F=0;F<N;F++){let U=0;for(let k=0;k<8;k++)if(C[k]=Q[F+W[k][0]+J*(q+W[k][1]+L*(E+W[k][2]))],C[k]<0)U++;if(U===0||U===8)continue;let A=0,P=0,H=0,_=0;for(let[k,j]of O){let I=C[k],w=C[j];if(I<0===w<0)continue;let V=I/(I-w);A+=W[k][0]+(W[j][0]-W[k][0])*V,P+=W[k][1]+(W[j][1]-W[k][1])*V,H+=W[k][2]+(W[j][2]-W[k][2])*V,_++}B[F+N*(q+K*E)]=Z.length/3,Z.push($[0]+(F+A/_)*X,$[1]+(q+P/_)*X,$[2]+(E+H/_)*X)}let R=[],G=(E,q,F)=>B[E+N*(q+K*F)];for(let E=1;E<M;E++)for(let q=1;q<K;q++)for(let F=1;F<N;F++){let U=Q[F+J*(q+L*E)];if(U<0!==Q[F+1+J*(q+L*E)]<0)R.push(G(F,q-1,E-1),G(F,q,E-1),G(F,q,E),G(F,q-1,E));if(U<0!==Q[F+J*(q+1+L*E)]<0)R.push(G(F-1,q,E-1),G(F,q,E-1),G(F,q,E),G(F-1,q,E));if(U<0!==Q[F+J*(q+L*(E+1))]<0)R.push(G(F-1,q-1,E),G(F,q-1,E),G(F,q,E),G(F-1,q,E))}return{pos:Z,quads:R}}var tZ=0.0215;function eZ(D,$,Y,X){let{field:N,out:K}=aZ(),M=tZ,J=[-0.68,-0.03,-0.2],L=[Math.ceil(1.36/M),Math.ceil(1.7/M),Math.ceil(0.46/M)],{pos:Q,quads:B}=rZ(N,J,L,M),Z=Q.length/3,W=Array(Z*3),O=(V,z,f,T,y)=>{y[0]=N(V+T,z,f)-N(V-T,z,f),y[1]=N(V,z+T,f)-N(V,z-T,f),y[2]=N(V,z,f+T)-N(V,z,f-T);let o=Math.hypot(y[0],y[1],y[2])||1;y[0]/=o,y[1]/=o,y[2]/=o},C=[0,0,0],R=Array.from({length:Z},()=>[]);for(let V=0;V<B.length;V+=4)for(let z=0;z<4;z++){let f=B[V+z],T=B[V+(z+1)%4];R[f].push(T),R[T].push(f)}for(let V=0;V<3;V++){let z=Q.slice();for(let f=0;f<Z;f++){let T=R[f];if(!T.length)continue;let y=0,o=0,v=0;for(let p of T)y+=Q[p*3],o+=Q[p*3+1],v+=Q[p*3+2];z[f*3]=Q[f*3]*0.5+y/T.length*0.5,z[f*3+1]=Q[f*3+1]*0.5+o/T.length*0.5,z[f*3+2]=Q[f*3+2]*0.5+v/T.length*0.5}for(let f=0;f<Z;f++){let T=z[f*3],y=z[f*3+1],o=z[f*3+2];for(let v=0;v<2;v++){let p=N(T,y,o);O(T,y,o,0.002,C);let l=Math.max(-M*0.5,Math.min(M*0.5,p));T-=C[0]*l,y-=C[1]*l,o-=C[2]*l}Q[f*3]=T,Q[f*3+1]=y,Q[f*3+2]=o}}let G=zK(),E=g7,q=[],F=(V,z,f,T,y=0,o=1)=>q.push({bone:V,a:z,b:f,r:T,k:o,side:y}),U=(V,z,f)=>new i(V,z,f);F(E.hips,U(-0.09,0.945,0),U(0.09,0.945,0),0.12),F(E.hips,U(0,0.95,0),U(0,1.04,0),0.13),F(E.spine,U(0,1.08,0),U(0,1.2,0),0.125),F(E.chest,U(0,1.23,0),U(0,1.42,0),0.13),F(E.chest,U(-0.08,1.41,0),U(0.08,1.41,0),0.12),F(E.neck,G[E.neck],G[E.head],0.05),F(E.head,U(0,1.6,0),U(0,1.72,0),0.09);for(let V of[1,-1]){let z=V>0?0:4,f=V>0?0:3,T=V>0?0:1,y=t6.armRestDir(V);F(E.clavL+z,G[E.clavL+z],G[E.armL+z],0.06,V),F(E.armL+z,G[E.armL+z].clone().addScaledVector(y,0.03),G[E.foreL+z],0.047,V),F(E.foreL+z,G[E.foreL+z],G[E.handL+z],0.038,V),F(E.handL+z,G[E.handL+z],G[E.handL+z].clone().addScaledVector(y,0.1),0.03,V),F(E.elbowL+T,G[E.foreL+z],G[E.foreL+z],0.04,V,1.8);let o=G[E.thighL+f],v=G[E.shinL+f],p=G[E.footL+f];F(E.thighL+f,o.clone().lerp(v,0.16),v,0.074,V),F(E.shinL+f,v,p,0.05,V),F(E.footL+f,p,i4(U(V*t6.hipX,0.025,0.14),V),0.04,V),F(E.kneeL+T,v,v,0.052,V,1.8)}let A=0.04,P=new i,H=new i,_=new i,k=new Float64Array(AK),j=D.pos.length/3;for(let V=0;V<Z;V++){let z=Q[V*3],f=Q[V*3+1],T=Q[V*3+2];N(z,f,T);let y=K.g;O(z,f,T,0.004,C),W[V*3]=C[0],W[V*3+1]=C[1],W[V*3+2]=C[2],P.set(z,f,T),k.fill(0);for(let l of q){H.copy(l.b).sub(l.a),_.copy(P).sub(l.a);let x=H.lengthSq(),b=x>0?Math.min(1,Math.max(0,_.dot(H)/x)):0,d=_.addScaledVector(H,-b).length(),h=Math.max(0,d*l.k-l.r)/A,N6=Math.exp(-h*h);if(l.side!==0)N6*=z0(-0.012,0.012,l.side*z);if(N6>k[l.bone])k[l.bone]=N6}let o=[];for(let l=0;l<4;l++){let x=-1,b=0.000001;for(let d=0;d<AK;d++)if(k[d]>b)b=k[d],x=d;if(x<0)break;o.push(x,b),k[x]=0}if(!o.length)o.push(E.hips,1);let v=0;for(let l=1;l<o.length;l+=2)v+=o[l];D.pos.push(z,f,T);let p=y===0?$:y===1?Y:X;D.col.push(p.r,p.g,p.b),D.mat.push(sZ+0.02*y),D.si.push(o[0]??0,o[2]??0,o[4]??0,o[6]??0),D.sw.push((o[1]??0)/v,(o[3]??0)/v,(o[5]??0)/v,(o[7]??0)/v)}let I=(V,z,f)=>{let T=Q[z*3]-Q[V*3],y=Q[z*3+1]-Q[V*3+1],o=Q[z*3+2]-Q[V*3+2],v=Q[f*3]-Q[V*3],p=Q[f*3+1]-Q[V*3+1],l=Q[f*3+2]-Q[V*3+2],x=y*l-o*p,b=o*v-T*l,d=T*p-y*v;if(x*(W[V*3]+W[z*3]+W[f*3])+b*(W[V*3+1]+W[z*3+1]+W[f*3+1])+d*(W[V*3+2]+W[z*3+2]+W[f*3+2])>=0)D.idx.push(j+V,j+z,j+f);else D.idx.push(j+V,j+f,j+z)},w=(V,z)=>(Q[V*3]-Q[z*3])**2+(Q[V*3+1]-Q[z*3+1])**2+(Q[V*3+2]-Q[z*3+2])**2;for(let V=0;V<B.length;V+=4){let z=B[V],f=B[V+1],T=B[V+2],y=B[V+3];if(z<0||f<0||T<0||y<0)continue;if(w(z,T)<=w(f,y))I(z,f,T),I(z,T,y);else I(z,f,y),I(f,T,y)}return{normals:W}}function DG(){let D=new SK,$=new i(1,0,0),Y=new i(0,1,0),X=new i(0,0,1),N=g7,K=new O7(0.25,0.168,0.124),M=new O7(0.37,0.38,0.4),J=c2(2568255),L=c2(3116963),Q=c2(15328472),B=c2(14182474),Z=c2(1184790),W=(q,F)=>q.clone().multiplyScalar(F),O=[];for(let q=0;q<360;)O.push(q*Math.PI/180),q+=q>=52.5&&q<127.5?7.5:q>=30&&q<150?11.25:22.5;{let F=[1.553,1.563,1.575,1.589,1.603,1.616,1.627,1.637,1.649,1.662,1.674,1.686,1.697,1.712,1.728,1.745,1.76,1.772].map((U)=>{let[A,P,H,_]=VK(U),k=U<1.622?0:U<1.638?(U-1.622)/0.016:Math.max(0,1-(U-1.638)/0.062)*0.9+0.1*t3(U-1.638,0.02),j=t3(U-1.674,0.011),I=t3(U-1.697,0.009),w=t3(U-1.604,0.008),V=t3(U-1.57,0.012),z=U<1.58?0.85:1;return{c:new i(0,TX(U),_*f3),ru:A*f3,rv:P*f3,rvb:H*f3,n:2.2,col:W(K,z),mat:n2.skin,w:U<1.57?[N.head,0.85,N.neck,0.15]:[N.head,1],f:(f,T,y)=>{if(y<=0)return[0,0];let o=T/f3,v=Math.abs(o);return[0,(0.023*k*t3(o,0.0125)+-0.0095*j*t3(v-0.031,0.016)+0.0058*I*z0(0.062,0.045,v)+0.0045*w*t3(o,0.022)+0.004*V*t3(o,0.025)+0.0048*t3(U-1.648,0.018)*t3(v-0.047,0.02)-0.002*t3(U-1.612,0.014)*t3(v-0.04,0.015))*f3]}}});D.loft($,X,F,O,0.004,0.007);for(let U of[1,-1]){let A=(P,H,_)=>({c:new i(U*P*f3,TX(1.655),(-0.012-(P-0.07)*0.5)*f3),ru:H*f3,rv:_*f3,col:W(K,0.92),mat:n2.skin,w:[N.head,1]});D.loft(Y,X,[A(0.068,0.014,0.012),A(0.082,0.021,0.014),A(0.088,0.017,0.009)],T0(8),null,0.002)}}{let q=c2(2365200),F=c2(4862496),A=[1.592,1.61,1.63,1.65,1.67,1.69,1.708,1.724,1.74,1.756,1.77,1.782,1.792].map((P)=>{let[H,_,k,j]=VK(Math.min(P,1.774)),I=P>1.774?Math.max(0.35,1-(P-1.774)*28):1,w=(V)=>{let z=Math.abs(V-Math.PI/2);if(z>Math.PI)z=Math.PI*2-z;let f=S0(1.724,1.6,z0(0.55,2.3,z))+0.004*Math.sin(V*5)-0.008*t3(z-0.75,0.25),T=z0(f-0.006,f+0.012,P),y=Math.sin(V*5+P*60)*Math.sin(P*90+V*2),o=z0(1.69,1.76,P),v=0.02*t3(z,0.8)*z0(1.71,1.75,P);return{m:T,lump:y,off:S0(-0.01,0.015+0.02*o+0.0065*y+v,T)}};return{c:new i(0,TX(P),j*f3),ru:H*I*f3,rv:_*I*f3,rvb:k*I*f3,n:2.2,col:q,mat:n2.hair,w:[N.head,1],f:(V,z,f)=>{let T=Math.hypot(z,f)||1,y=w(V).off*f3*1.25;return[z/T*y,f/T*y]},colf:(V)=>q.clone().lerp(F,Math.max(0,w(V).lump)*0.8+0.1)}});D.loft($,X,A,T0(30).map((P)=>P+0.05236),null,0.006)}{let q=[[0.096,0.03],[0.1,0.0415],[0.135,0.043],[0.139,0.032]];for(let F of[1,-1]){let U=i4(new i(F*t6.hipX+1,t6.hipsY-t6.hipDown,0),F).sub(new i(F*t6.hipX,t6.hipsY-t6.hipDown,0));D.loft(U,X,q.map((A)=>({c:i4(new i(F*t6.hipX,A[0],0),F),ru:A[1],rv:A[1]+0.003,col:Z,mat:F>0?3.5:n2.gear,w:[F>0?N.shinL:N.shinR,1]})),T0(12),null,null)}}for(let q of[1,-1]){let F=q>0?0:4,U=N.foreL+F,A=N.handL+F,P=t6.armRestDir(q),H=new i(q*Math.cos(R2),Math.sin(R2),0),_=new i(q*(t6.clavX+t6.shoulderX),t6.hipsY+t6.spineUp+t6.chestUp+t6.clavUp+t6.shoulderUp,0),k=(f)=>_.clone().addScaledVector(P,f);[[0.031,0.07,0.0095],[0.0105,0.078,0.0098],[-0.0105,0.072,0.0093],[-0.03,0.056,0.0082]].forEach(([f,T,y],o)=>{let v=0.32+o*0.09,p=k(0.626).addScaledVector(X,f).addScaledVector(H,-0.002),l=v*1.6,x=H.clone().multiplyScalar(Math.cos(l)).addScaledVector(P,Math.sin(l)),b=[],d=v*0.4;for(let h=0;h<4;h++){let N6=h===0?1.18:h===1?1.06:1-0.1*(h-1);b.push({c:p.clone().addScaledVector(H,h===0?0.003:0),ru:y*N6,rv:y*N6*1.05,col:K,mat:n2.skin,w:[A,1]});let U6=T*(h===0?0.42:h===1?0.33:0.25);p.addScaledVector(P,Math.cos(d)*U6).addScaledVector(H,-Math.sin(d)*U6),d+=v}D.loft(x,X,b,T0(6),null,y*0.7)});let I=P.clone().multiplyScalar(0.8).addScaledVector(X,0.55).addScaledVector(H,-0.35).normalize(),w=new i().crossVectors(I,X).normalize(),V=new i().crossVectors(w,I).normalize(),z=k(0.568).addScaledVector(X,0.03).addScaledVector(H,-0.006);if(D.loft(w,V,[0,0.032,0.058,0.076].map((f,T)=>({c:z.clone().addScaledVector(I,f).addScaledVector(H,-0.004*T),ru:0.0135-T*0.0013,rv:0.014-T*0.0013,col:K,mat:n2.skin,w:[A,1]})),T0(6),null,0.007),q>0){let f=[[0.486,0.024],[0.49,0.0335],[0.512,0.0325],[0.516,0.023]];D.loft(H,X,f.map((T)=>({c:k(T[0]),ru:T[1],rv:T[1]+0.004,col:Z,mat:n2.gear,w:[U,1]})),T0(10),null,null)}}let C=D.pos.length/3,R=eZ(D,K,M,J),G=D.build(),E=G.getAttribute("normal");for(let q=0;q<R.normals.length/3;q++)E.setXYZ(C+q,R.normals[q*3],R.normals[q*3+1],R.normals[q*3+2]);return G}var o4=(D)=>{let $=new O7().setHex(D);return`${$.r.toFixed(4)}, ${$.g.toFixed(4)}, ${$.b.toFixed(4)}`},$G=t6.clavX+t6.shoulderX,YG=t6.hipsY+t6.spineUp+t6.chestUp+t6.clavUp+t6.shoulderUp,IK=t6.hipsY-t6.hipDown,XG="0.2500, 0.1680, 0.1240",NG="0.3700, 0.3800, 0.4000",KG=o4(2568255),MG=o4(15328472),JG=o4(3116963),LG=o4(14182474);function jK(){let D=DG(),$=kK(),X=zK().map((J,L)=>{let Q=new DD;return Q.name=Object.keys(g7)[L]??`b${L}`,Q.position.copy(J),Q});TK.forEach((J,L)=>J.forEach((Q)=>X[Q].quaternion.setFromAxisAngle(new i(0,0,1),(L===0?1:-1)*s2)));let N={uRimColor:{value:new O7(1,0.7,0.45)},uSunView:{value:new i(0,0.2,-1)},uGoofy:{value:0},uTime:{value:0},uFlutter:{value:0}},K=new W5({vertexColors:!0,roughness:0.7,metalness:0});K.onBeforeCompile=(J)=>{J.uniforms.uRimColor=N.uRimColor,J.uniforms.uSunView=N.uSunView,J.uniforms.uGoofy=N.uGoofy,J.uniforms.uTime=N.uTime,J.uniforms.uFlutter=N.uFlutter,J.vertexShader=J.vertexShader.replace("#include <common>",`#include <common>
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
          vec2 apv = vec2(axr - ${$G.toFixed(4)}, vRest.y - ${YG.toFixed(4)});
          float at = apv.x * ${Math.sin(R2).toFixed(5)} - apv.y * ${Math.cos(R2).toFixed(5)};
          float perp = sqrt(max(dot(apv, apv) - at * at, 0.0) + vRest.z * vRest.z);
          vec2 lq = vec2(axr - ${t6.hipX.toFixed(4)}, vRest.y - ${IK.toFixed(4)});
          float ly = ${IK.toFixed(4)} - lq.x * ${Math.sin(s2).toFixed(5)} + lq.y * ${Math.cos(s2).toFixed(5)};
          if (at > 0.12 && perp < 0.075) gMat = at < 0.195 ? 1.0 : 0.0;
          else if (vRest.y > 0.898) gMat = vRest.y < 1.56 && length(vRest - vec3(0.0, 1.512, 0.012)) > 0.079 && !(vRest.y > 1.455 && length(vec2(vRest.x, vRest.z + 0.01)) < 0.0705) ? 1.0 : 0.0;
          else gMat = ly > 0.557 ? 1.1 : 0.0;
          diffuseColor.rgb = gMat < 0.5 ? vec3(${XG}) : gMat < 1.05 ? vec3(${NG}) : vec3(${KG});
          if (gMat > 1.05) {
            // board-short stripes along the (bind-pose splayed) leg
            float e = 0.0012;
            float white = smoothstep(0.685 + e, 0.685 - e, ly) * smoothstep(0.596 - e, 0.596 + e, ly);
            float teal = smoothstep(0.672 + e, 0.672 - e, ly) * smoothstep(0.622 - e, 0.622 + e, ly);
            float coral = smoothstep(0.612 + e, 0.612 - e, ly) * smoothstep(0.596 - e, 0.596 + e, ly);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${MG}), white);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${JG}), teal);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${LG}), coral);
          }
        }
        float skinMask = 1.0 - smoothstep(0.2, 0.8, gMat);
        if (vMat < 0.2 && vRest.y > 1.54 && vRest.z > 0.03) {
          // face paint in rest space: eyes, brows, mouth
          vec2 fp = vec2(abs(vRest.x) / ${f3.toFixed(3)}, 1.553 + (vRest.y - ${wK.toFixed(3)}) / ${f3.toFixed(3)});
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
        #include <opaque_fragment>`)};let M=new K4(D,K);M.name="rider-body";for(let J of X)M.add(J);return M.updateMatrixWorld(!0),M.bind(new $D(X)),M.castShadow=!0,M.receiveShadow=!0,M.frustumCulled=!1,{mesh:M,bones:X,rest:$,material:K,uniforms:N,triangles:(D.getIndex()?.count??0)/3,dispose(){D.dispose(),K.dispose(),M.skeleton.dispose()}}}var o3={length:1.32,halfWidth:0.262,thickness:0.02,y0:-0.026,deckY:-0.016,plug:[0,-0.015,-0.6]},s4=(D,$,Y)=>{let X=Math.min(1,Math.max(0,(Y-D)/($-D)));return X*X*(3-2*X)};function SX(D){let $=Math.min(1,Math.max(0,D)),Y=Math.sin(Math.PI*Math.pow($,0.9));return o3.halfWidth*Math.pow(Math.max(Y,0),0.56)*(1-0.2*s4(0.5,1,$))*(1-0.1*s4(0.4,0,$))}function QG(D){let $=s4(0.5,1,D),Y=s4(0.22,0,D);return 0.06*$*$+0.01*Y*Y}function WG(){let $=[-1,-0.8,-0.55,-0.28,0,0.28,0.55,0.8,1],Y=[30,60,90].map((L)=>L*Math.PI/180),X=[],N=[],K=[],M=$.length+Y.length*2;for(let L of[1,-1]){let Q=X.length/3;for(let B=0;B<=36;B++){let Z=0.5-0.5*Math.cos(Math.PI*B/36),W=(Z-0.5)*o3.length,O=SX(Z),C=Math.min(o3.thickness/2,O),R=o3.y0+QG(Z),G=[];for(let E=Y.length-1;E>=0;E--)G.push([-(O-C+C*Math.sin(Y[E])),C*Math.cos(Y[E])]);for(let E of $)G.push([E*(O-C),C]);for(let E of Y)G.push([O-C+C*Math.sin(E),C*Math.cos(E)]);for(let[E,q]of G){X.push(E,R+L*q,W);let F=0.5+E/0.28*0.5;N.push(L>0?0.01+0.48*F:0.51+0.48*(1-F),Z)}}for(let B=0;B<36;B++)for(let Z=0;Z<M-1;Z++){let W=Q+B*M+Z,O=W+1,C=W+M,R=C+1;if(L>0)K.push(W,C,O,O,C,R);else K.push(W,O,C,O,R,C)}}let J=new Y3;return J.setAttribute("position",new l7(X,3)),J.setAttribute("uv",new l7(N,2)),J.setIndex(K),J.computeVertexNormals(),zX(J),J}function ZG(){let X=document.createElement("canvas"),N=document.createElement("canvas");X.width=N.width=1024,X.height=N.height=1024;let K=X.getContext("2d"),M=N.getContext("2d"),J=(C,R)=>C*512+(0.01+0.48*(0.5+(C?-R:R)/0.28*0.5))*1024,L=(C)=>(1-C)*1024,Q=(C,R,G,E=0,q=1)=>{C.beginPath();let F=96;for(let U=0;U<=F;U++){let A=E+(q-E)*U/F,P=Math.max(0,SX(A)-G);if(U===0)C.moveTo(J(R,P),L(A));else C.lineTo(J(R,P),L(A))}for(let U=F;U>=0;U--){let A=E+(q-E)*U/F;C.lineTo(J(R,-Math.max(0,SX(A)-G)),L(A))}C.closePath()},B=(C,R,G,E,q,F)=>{C.fillStyle=F,C.beginPath(),C.moveTo(J(R,-0.3),L(G-E*0.3)),C.lineTo(J(R,0.3),L(G+E*0.3)),C.lineTo(J(R,0.3),L(G+E*0.3+q)),C.lineTo(J(R,-0.3),L(G-E*0.3+q)),C.closePath(),C.fill()};M.fillStyle="rgb(0,46,0)",M.fillRect(0,0,1024,1024),K.fillStyle="#1f7f95",K.fillRect(0,0,512,1024),K.save(),Q(K,0,0.014),K.clip();let Z=K.createLinearGradient(0,L(1),0,L(0));Z.addColorStop(0,"#f4efe2"),Z.addColorStop(1,"#e7e1d2"),K.fillStyle=Z,K.fillRect(0,0,512,1024),B(K,0,0.8,0.35,0.05,"#1f7f95"),B(K,0,0.862,0.35,0.018,"#e0603f"),B(K,0,0.893,0.35,0.2,"#232c3b"),K.fillStyle="#e0603f",K.beginPath(),K.arc(J(0,0),L(0.72),15,0,Math.PI*2),K.fill(),K.strokeStyle="#232c3b",K.lineWidth=3;for(let C=0;C<3;C++)K.beginPath(),K.arc(J(0,0),L(0.72)+8,24+C*9,Math.PI*1.15,Math.PI*1.85),K.stroke();K.restore(),K.strokeStyle="#e0603f",K.lineWidth=3,Q(K,0,0.03),K.stroke();let W=(C,R)=>{C.fillStyle=R;for(let q of[-1,1]){C.save(),Q(C,0,0.045,0.045,0.43),C.clip();let F=J(0,q*0.006),U=J(0,q*0.3);C.fillRect(Math.min(F,U),L(0.43),Math.abs(U-F),L(0.045)-L(0.43)),C.restore()}let G=L(0.66),E=L(0.56);C.beginPath(),C.roundRect(J(0,-0.12),G,J(0,0.12)-J(0,-0.12),E-G,14),C.fill()};W(K,"#23262b"),W(M,"rgb(0,225,0)"),K.save(),K.beginPath(),Q(K,0,0.045,0.045,0.43),K.clip(),K.strokeStyle="rgba(255,255,255,0.08)",K.lineWidth=2;for(let C=-40;C<80;C++)K.beginPath(),K.moveTo(C*18,L(0.03)),K.lineTo(C*18+500,L(0.03)-500),K.moveTo(C*18,L(0.03)),K.lineTo(C*18-500,L(0.03)-500),K.stroke();K.restore(),K.fillStyle="#1f7f95",K.fillRect(J(0,-0.2),L(0.105),J(0,0.2)-J(0,-0.2),7),K.strokeStyle="rgba(255,255,255,0.1)",K.lineWidth=2;for(let C=1;C<6;C++)K.beginPath(),K.moveTo(J(0,-0.12),L(0.66)+C*13),K.lineTo(J(0,0.12),L(0.66)+C*13),K.stroke();K.fillStyle="#232c3b",K.fillRect(512,0,512,1024),K.save(),Q(K,1,0.012),K.clip();let O=K.createLinearGradient(0,L(1),0,L(0));return O.addColorStop(0,"#f0a23c"),O.addColorStop(0.55,"#e0603f"),O.addColorStop(1,"#b9383f"),K.fillStyle=O,K.fillRect(512,0,512,1024),B(K,1,0.14,0.55,0.11,"#232c3b"),B(K,1,0.275,0.55,0.025,"#f4efe2"),B(K,1,0.33,0.55,0.14,"#1f7f95"),B(K,1,0.5,0.55,0.02,"#f4efe2"),B(K,1,0.74,0.55,0.035,"#f4efe2"),B(K,1,0.8,0.55,0.3,"#232c3b"),K.fillStyle="#f4efe2",K.beginPath(),K.arc(J(1,0),L(0.62),46,0,Math.PI*2),K.fill(),K.fillStyle="#e0603f",K.beginPath(),K.arc(J(1,0),L(0.62),30,Math.PI,0),K.fill(),K.restore(),{color:X,rough:N}}function vK(D,$){let Y=WG(),{color:X,rough:N}=ZG(),K=new YD(X);K.colorSpace=O0,K.anisotropy=$,K.minFilter=c3;let M=new YD(N);M.anisotropy=$;let J=new W5({map:K,roughnessMap:M,roughness:1,metalness:0});J.onBeforeCompile=(Q)=>{Object.assign(Q.uniforms,D.uniforms),Q.vertexShader=Q.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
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
        #include <opaque_fragment>`)};let L=new a7(Y,J);return L.name="rider-board",L.castShadow=!0,L.receiveShadow=!0,{mesh:L,triangles:(Y.getIndex()?.count??0)/3,dispose(){Y.dispose(),J.dispose(),K.dispose(),M.dispose()}}}var H5={chest:new i,hips:new i,valid:!1},T3=0,a5=1,qD=Math.PI*2,wX=(t6.thigh+t6.shin)*0.995,GG=(t6.upperArm+t6.foreArm)*0.995,iC=new i(1,0,0),w0=new i(0,1,0),mK=new i(0,0,1),EG=new O5,HG=new A7,W3=new N3,E7=new i,u3=new i,q2=new i,e3=new i,j0=new i,fK=new i;function q3(D,$,Y,X){return D.setFromEuler(EG.set(Y,$,X,"YXZ"))}function v0(D,$,Y){if(e3.copy($).normalize(),j0.copy(Y).addScaledVector(e3,-Y.dot(e3)),j0.lengthSq()<0.00000001)j0.set(e3.y,e3.z,e3.x).addScaledVector(e3,-(e3.x*e3.y+e3.y*e3.z+e3.z*e3.x));return j0.normalize(),fK.crossVectors(e3,j0),D.setFromRotationMatrix(HG.makeBasis(e3,j0,fK))}var yK=v0(new N3,new i(0,-1,0),mK).invert(),bK=[1,-1].map((D)=>v0(new N3,t6.armRestDir(D),new i(0,0,-1)).invert());function hK(D,$,Y,X,N,K,M){E7.copy($).sub(D);let J=E7.length();if(J<0.0001)E7.set(0,-1,0),J=0.0001;if(E7.multiplyScalar(1/J),J>K)J=K,$.copy(D).addScaledVector(E7,J);let L=V6((Y*Y+J*J-X*X)/(2*Y*J),-1,1),Q=Math.sqrt(1-L*L);if(u3.copy(N).addScaledVector(E7,-N.dot(E7)),u3.lengthSq()<0.00000001)u3.set(E7.y,E7.z,E7.x).addScaledVector(E7,-(E7.x*E7.y+E7.y*E7.z+E7.z*E7.x));u3.normalize(),M.copy(D).addScaledVector(E7,Y*L).addScaledVector(u3,Y*Q)}class r5{hip=new i;hipQ=new N3;spPitch=0;spRoll=0;spTwist=0;headYaw=0;headPitch=0;footP=[new i,new i];footQ=[new N3,new N3];knee=[new i,new i];handP=[new i,new i];elbow=[new i,new i];handAbs=[new i,new i];handAbsW=[0,0];planted=0;clear(){this.hip.set(0,0,0),this.hipQ.set(0,0,0,0),this.spPitch=this.spRoll=this.spTwist=this.headYaw=this.headPitch=this.planted=0;for(let D=0;D<2;D++)this.footP[D].set(0,0,0),this.footQ[D].set(0,0,0,0),this.knee[D].set(0,0,0),this.handP[D].set(0,0,0),this.elbow[D].set(0,0,0),this.handAbs[D].set(0,0,0),this.handAbsW[D]=0;return this}add(D,$){let Y=(X,N)=>{let K=X.x*N.x+X.y*N.y+X.z*N.z+X.w*N.w<0?-$:$;X.x+=N.x*K,X.y+=N.y*K,X.z+=N.z*K,X.w+=N.w*K};this.hip.addScaledVector(D.hip,$),Y(this.hipQ,D.hipQ),this.spPitch+=D.spPitch*$,this.spRoll+=D.spRoll*$,this.spTwist+=D.spTwist*$,this.headYaw+=D.headYaw*$,this.headPitch+=D.headPitch*$,this.planted+=D.planted*$;for(let X=0;X<2;X++)this.footP[X].addScaledVector(D.footP[X],$),Y(this.footQ[X],D.footQ[X]),this.knee[X].addScaledVector(D.knee[X],$),this.handP[X].addScaledVector(D.handP[X],$),this.elbow[X].addScaledVector(D.elbow[X],$),this.handAbs[X].addScaledVector(D.handAbs[X],$*D.handAbsW[X]),this.handAbsW[X]+=D.handAbsW[X]*$;return this}finish(){this.hipQ.normalize();for(let D=0;D<2;D++)if(this.footQ[D].normalize(),this.handAbsW[D]>0.0001)this.handAbs[D].multiplyScalar(1/this.handAbsW[D]);return this}shift(D){this.hip.add(D);for(let $=0;$<2;$++)this.footP[$].add(D),this.handAbs[$].add(D);return this}}var s3={run:0,ride:1,air:2,wipe:3,glide:4,end:5},UG={idle:s3.run,run:s3.run,throw:s3.run,jumpOn:s3.ride,ride:s3.ride,carve:s3.ride,pump:s3.ride,land:s3.ride,stumble:s3.ride,air:s3.air,wipeout:s3.wipe,glide:s3.glide},xK=[10,16,16,14,4,9],BG=1.28,a2=[-0.3,0.13,0.1,-0.25,0.05,-1.95];if(typeof location<"u"){let D=new URLSearchParams(location.search).get("carry");if(D)D.split(",").forEach(($,Y)=>a2[Y]=Number($))}var gK=(D,$,Y,X)=>D+($-D)*(1-Math.exp(-Y*X)),CG=(D)=>D-Math.floor(D),uK=(D,$,Y,X,N)=>{let K=1-N;return K*K*K*D+3*K*K*N*$+3*K*N*N*Y+N*N*N*X};function pK(){let D=null,$=null,Y=null,X=new N2;X.name="rider-root";let N=null,K=14,M=5,J=!0,L=[1,0,0,0,0,0],Q=[new r5,new r5,new r5,new r5,new r5,new r5],B=new r5,Z=new r5,W=!1,O=!0,C=new i,R=new i,G=10,E=0.3,q=new i,F=new N3,U=10,A=0,P=0,H=0,_=0,k=1,j=0,I=0,w=0,V=0,z,f=0,T=0,y=[new i,new i],o=[new i,new i],v=new i,p=new i,l=new i,x=!1,b=new i,d=new N3,h=new N3,N6=new A7,U6=new A7,M6=new i,q6=new N3,E6=new A7,g6=new N3,S6=new i,y6=new i,h6=new N3,c=new i(1,1,1),$6={st:null,time:0,sgn:1,front:T3,speedN:0,crouch:0,trim:0,toe:0,lean:0,depth:0},L6=(a,i6)=>{return E7.set(a,0,i6).applyQuaternion(d),(D?D.water.heightAt(b.x+E7.x,b.z+E7.z,$6.time):b.y)-b.y},e=(a,i6,x6,j6,p6,a6)=>{a.footP[i6].set(x6,o3.deckY+t6.ankleH,j6).applyMatrix4(E6),a.footQ[i6].copy(g6).multiply(q3(W3,p6,0,0)),a.knee[i6].set(0,0.15,1).applyQuaternion(a.footQ[i6]).addScaledVector(E7.set(0,0,a6).applyQuaternion(g6),1)},_6=(a,i6,x6,j6,p6,a6)=>{let{sgn:K7,front:k7}=$6,I7=1-k7;e(a,k7,K7*0.05,0.22,-K7*0.92,0.04),e(a,I7,K7*0.075,-0.33,-K7*1.42,0.1);let B7=1-0.75*A;q2.set(($6.lean*a6+S6.x*0.18)*B7,1,S6.z*0.14*B7).normalize(),a.hip.set(K7*0.02,o3.deckY,-0.07+$6.trim*0.09).applyMatrix4(E6).addScaledVector(q2,i6),a.hip.x+=K7*p6,a.hipQ.setFromUnitVectors(w0,q2).multiply(q3(W3,x6,j6,0)),a.planted=1},F6=(a)=>{let{sgn:i6,front:x6}=$6,j6=$6.st.rider.poseTime,p6=Math.max($6.toe,0),a6=Math.max(-$6.toe,0),K7=P,k7=H,I7=V6(y7($6.crouch,Math.min($6.crouch,0.5),A)+0.08*$6.speedN+0.28*K7+0.1*Math.abs($6.toe),0,1.1),B7=-i6*(1.12-0.12*a6)+0.2*f;_6(a,y7(0.83,0.63,I7),B7,0.08+0.16*I7,0.04+0.11*I7-0.06*p6+0.05*a6+i6*0.05*k7*Math.sin(j6*13),0.5),a.spPitch=0.12+0.38*I7+0.2*p6-0.1*a6+0.08*$6.speedN,a.spTwist=i6*(0.5+0.12*p6-0.1*a6)+0.35*f,a.spRoll=-i6*$6.trim*0.12+0.4*k7*Math.sin(j6*13+1),a.headYaw=V6(-(B7+a.spTwist)+0.5*f,-1.25,1.25),a.headPitch=-0.35*a.spPitch;for(let N7=0;N7<2;N7++){let G7=N7===T3?1:-1,q7=N7===x6,S7=a.handP[N7],m7=V6(Math.max($6.speedN*0.9,Math.abs($6.lean),k7,A),0,1);if(q7)S7.set(G7*(0.33+0.07*m7),-0.27+0.1*m7,0.17);else S7.set(G7*(0.34+0.08*m7),-0.31+0.09*m7,0.1);if(q7)S7.lerp(E7.set(G7*0.36,-0.04,0.26),p6);else S7.lerp(E7.set(G7*0.3,-0.5,0.3),p6);S7.lerp(E7.set(G7*0.34,-0.1,0.36),a6),S7.lerp(E7.set(G7*0.42,-0.34,q7?0.16:0.04),A*0.8),S7.y-=0.16*($6.crouch-0.35)+0.16*K7-0.05*$6.speedN,S7.x+=G7*0.04*K7,S7.z-=0.07*$6.speedN;let p7=j6*15+N7*Math.PI;S7.y+=0.26*k7*Math.sin(p7)+0.018*Math.sin($6.time*2.3+N7*2.1)*(0.4+$6.speedN),S7.z+=0.2*k7*Math.cos(p7)+0.014*Math.sin($6.time*1.7+N7),a.elbow[N7].set(0,-1,-0.55)}},n=(a)=>{let i6=$6.sgn,x6=Math.sin($6.time*1.3);_6(a,0.8-0.012*x6,-i6*0.95,0.04,0.02,0.4),a.spPitch=0.1,a.spTwist=i6*0.4,a.spRoll=0.02*x6,a.headYaw=i6*0.45,a.headPitch=-0.05;for(let j6=0;j6<2;j6++){let p6=j6===T3?1:-1;a.handP[j6].set(p6*(0.2+0.015*x6),-0.46,0.08),a.elbow[j6].set(p6*0.3,-0.4,-1)}},K6=(a)=>{let{sgn:i6,front:x6}=$6,j6=$6.st.board.airTime,p6=m6(0.04,0.3,j6),a6=-i6*1.05;_6(a,y7(0.78,0.43,p6),a6,0.1+0.15*p6,0.03+0.05*p6,0.15);for(let K7=0;K7<2;K7++)a.knee[K7].addScaledVector(E7.set(0,0,K7===x6?0.5:-0.5).applyQuaternion(g6),p6);a.spPitch=0.25+0.45*p6,a.spTwist=i6*0.45,a.headYaw=V6(-(a6+a.spTwist),-1.2,1.2),a.headPitch=0.1*p6;for(let K7=0;K7<2;K7++){let k7=K7===T3?1:-1;if(K7===x6)a.handP[K7].set(k7*0.22,-0.45,0.3),a.handAbs[K7].set(-i6*(o3.halfWidth-0.01),o3.deckY+0.05,0).applyMatrix4(E6),a.handAbsW[K7]=p6*j,a.elbow[K7].set(k7*0.6,-0.3,-0.6);else a.handP[K7].set(k7*0.4,y7(0,0.2,p6),-0.06),a.elbow[K7].set(0,-1,-0.4)}},m=(a)=>{let i6=$6.sgn,x6=$6.st.rider.poseTime,j6=Math.max(0,-L6(0,0)),p6=m6(0.45,0.02,j6)*m6(0.08,0.4,x6),a6=m6(2,3,x6)*p6,K7=1-0.85*p6,k7=0.025*Math.sin($6.time*2.2),I7=Math.max(0.3-$6.depth,-0.42)+k7;a.hip.set(0,y7(y7(y7(0.8,0.45,m6(0,0.3,x6)),0.1+k7,p6),I7,a6),0.1*p6),q3(a.hipQ,-i6*0.5*Math.min(x6*2,1)*(1-a6),y7(y7(Math.min(x6*5.5,1.7),1.48,p6),-0.15,a6),0.7*Math.sin(x6*3.2)*(1-p6)),a.spPitch=0.3*Math.sin(x6*9)*K7-0.25*p6*(1-a6)+0.3*a6,a.spTwist=0.4*Math.sin(x6*7+1)*K7,a.headPitch=-0.45*p6*(1-a6)+0.1*a6,a.headYaw=0.5*a6*Math.sin($6.time*1.1);for(let B7=0;B7<2;B7++){let N7=B7===T3?1:-1;a.handP[B7].set(N7*(0.36+0.08*p6),0.22+0.2*Math.sin(x6*17+B7*2)*K7+0.1*p6,0.15+0.2*Math.cos(x6*13+B7)*K7),a.handP[B7].lerp(E7.set(N7*0.36,-0.3+0.03*Math.sin($6.time*2.6+B7*2),0.26),a6),a.elbow[B7].set(N7*0.4,-0.6,-0.6),E7.set(N7*0.13,-0.66+0.14*Math.sin(x6*15+B7*3)*K7,0.1+0.3*Math.cos(x6*11+B7*3)*K7-0.12*p6),E7.lerp(u3.set(N7*0.2,-0.36,0.5),a6),a.footP[B7].copy(E7.applyQuaternion(a.hipQ)).add(a.hip),a.footQ[B7].copy(a.hipQ).multiply(q3(W3,N7*0.3*a6,y7(0.7,0.2,a6),0)),a.knee[B7].set(N7*(0.2+0.5*a6),0.6*a6,1).applyQuaternion(a.hipQ)}a.planted=0},H6=(a)=>{let{sgn:i6,front:x6}=$6;a.hip.set(0,0.98,0),q3(a.hipQ,-i6*0.55,0.12,0),a.spPitch=0.05,a.spTwist=i6*0.25,a.headYaw=i6*0.3,a.headPitch=0.25;for(let j6=0;j6<2;j6++){let p6=j6===T3?1:-1,a6=j6===x6;if(a6)a.handP[j6].set(p6*0.3,-0.16,0.3);else a.handP[j6].set(p6*0.42,-0.1,-0.16);if(a.elbow[j6].set(p6*0.3,-1,-0.6),a6)E7.set(p6*0.1,-0.62,0.42);else E7.set(p6*0.1,-0.5,-0.4);a.footP[j6].copy(E7.applyQuaternion(W3.setFromAxisAngle(w0,-i6*0.25))).add(a.hip),q3(a.footQ[j6],-i6*0.5,a6?0.25:1,0),a.knee[j6].set(0,0,1)}a.planted=0},A6=(a,i6,x6,j6)=>{for(let a6=0;a6<2;a6++){let K7=a6===T3?1:-1,k7=CG(i6+(a6===T3?0:0.5)),I7,B7,N7;if(k7<0.36){let G7=k7/0.36,q7=y7(0.36,-0.5,G7);if(N7=G7<0.15?y7(-0.2,0,G7/0.15):m6(0.5,1,G7),N7>0)I7=t6.ankleH*Math.cos(N7)+0.13*Math.sin(N7),B7=q7+0.13+t6.ankleH*Math.sin(N7)-0.13*Math.cos(N7);else I7=t6.ankleH+0.02*-N7*5,B7=q7}else{let G7=(k7-0.36)/0.64;B7=uK(-0.377,-0.62,0.52,0.36,G7),I7=uK(0.15,0.25+0.42*x6,0.26+0.22*x6,0.095,G7),N7=y7(1,-0.2,m6(0.2,1,G7))}a.footP[a6].set(K7*0.07,y7(I7,t6.ankleH,j6),y7(B7,0,j6)).lerp(E7.set(K7*0.1,t6.ankleH,0),j6),q3(a.footQ[a6],K7*0.12*j6,N7*(1-j6),0),a.knee[a6].set(K7*0.06,0.1,1)}},v6=(a)=>{let i6=$6.st.rider,x6=Math.hypot(i6.vel.x,i6.vel.z),j6=V6(x6/8,0,1),p6=1-m6(0.3,1.6,x6),a6=i6.stride,K7=Math.cos(qD*a6),k7=Math.sin(qD*a6),I7=_;A6(a,a6,j6,p6);let B7=y7(t6.hipsY-0.06-0.02*j6+0.03*j6*Math.cos(2*qD*a6+0.9),t6.hipsY-0.02,p6)-0.1*I7;a.hip.set(0.012*k7*j6,B7,0.03);let N7=-0.13*j6*K7*(1-p6);q3(a.hipQ,N7,(0.12+0.13*j6)*(1-p6)+0.25*I7,0.05*j6*k7*(1-p6)),a.spPitch=(0.1+0.13*j6)*(1-p6)+0.5*I7,a.spTwist=0.3*j6*K7*(1-p6)-0.25*I7,a.spRoll=-0.04*j6*k7,a.headYaw=-0.5*(a.spTwist+N7),a.headPitch=-(0.18+0.2*j6)*(1-p6)-0.35*I7;let G7=0.5-0.5*K7;a.handP[T3].set(0.05,-0.36,-0.2).lerp(E7.set(-0.05,-0.2,0.27),G7).lerp(E7.set(0.07,-0.5,0.03),p6),a.handP[T3].lerp(E7.set(0.16,-0.4,-0.14),I7),a.elbow[T3].set(0.3,-0.4-0.3*I7,-1),a.handP[a5].set(-0.05,-0.36,-0.2).lerp(E7.set(0.05,-0.2,0.27),1-G7).lerp(E7.set(-0.07,-0.5,0.03),p6),a.handP[a5].lerp(E7.set(-0.04,-0.36,0.44),I7),a.elbow[a5].set(-0.5,-0.4,-1),y6.set(a2[0],a2[1],a2[2]).applyQuaternion(W3.setFromAxisAngle(w0,N7*0.5)).add(a.hip),y6.y+=0.012*Math.cos(2*qD*a6)*j6,q3(h6,a2[3]+0.03*k7*j6,a2[4]+0.03*K7*j6,a2[5]+0.03*k7*j6),E7.set(o3.halfWidth-0.03,o3.y0,0.04).applyQuaternion(h6),u3.set(-(o3.halfWidth-0.03),o3.y0,0.04).applyQuaternion(h6),a.handAbs[a5].copy(E7.y<u3.y?E7:u3).add(y6),a.handAbs[a5].y+=0.06,a.handAbs[a5].x-=0.02,a.handAbsW[a5]=k,a.planted=0},P6=[v6,F6,K6,m,n,(a)=>{let i6=$6.st.run.ending;if(!i6)return n(a);let x6=$6.sgn,j6=i6.time;if(i6.reason==="sank"){let N7=L6(0,0),G7=m6(0,0.5,j6),q7=m6(0.85,1.35,j6),S7=m6(0.45,0.7,j6)*(1-q7),m7=m6(0.7,1.1,N7),p7=0.03*Math.sin($6.time*2.4)*m7,d6=Math.max(N7-0.08,0.3)-0.3*S7,C7=-x6*y7(1.1,0.75,q7);a.hip.set(0,y7(y7(0.84,d6,G7*G7),t6.hipsY-0.02+p7,q7),0),q3(a.hipQ,C7,y7(-1.2*G7,0.05,q7),0.22*Math.sin(j6*5)*G7*(1-q7)),a.spPitch=y7(-0.25*G7+0.5*S7,0.1,q7),a.spTwist=x6*0.3*(1-q7),a.headPitch=y7(0.45*G7,-0.08,q7),a.headYaw=x6*0.55*q7;let i7=1-m6(0.45,0.7,j6);for(let h7=0;h7<2;h7++){let D3=h7===T3?1:-1,Z3=j6*13+h7*Math.PI,m3=a.handP[h7];m3.set(D3*0.4,0.42,0.12).lerp(E7.set(D3*0.48,0.2+0.3*Math.sin(Z3),0.12+0.3*Math.cos(Z3)),i7),m3.lerp(E7.set(D3*0.5,V6(N7-1.4,-0.5,-0.06)+0.02*Math.sin($6.time*2.6+h7*2),0.2+0.05*Math.sin($6.time*2.1+h7*2)),q7),a.elbow[h7].set(D3*0.4,-0.7,-0.5),E7.set(D3*0.14,-0.72+0.22*G7,0.1+0.38*G7+0.16*Math.sin(j6*11+h7*3)*G7).applyQuaternion(a.hipQ).add(a.hip),u3.set(D3*0.12,t6.ankleH+m7*0.04*Math.sin($6.time*3+h7*Math.PI),0).applyAxisAngle(w0,C7),a.footP[h7].copy(E7).lerp(u3,q7),a.footQ[h7].copy(a.hipQ).multiply(q3(W3,0,0.6,0)).slerp(q3(W3,C7+D3*0.12,0.5*m7,0),q7),a.knee[h7].set(D3*0.1,0.25,1).applyQuaternion(a.hipQ)}a.planted=0;return}let p6=i6.reason!=="stalled",a6=m6(0.62,0.95,j6);A6(a,0.5+(Math.min(j6,1)-0.3)/0.64,p6?0.2:0.42,a6);let K7=m6(0,0.32,j6),k7=p6?0:m6(0,0.18,j6)*(1-m6(0.45,1,j6)),I7=-x6*1.1*(1-K7);a.hip.set(0,t6.hipsY-0.03-0.08*k7-0.03*(1-a6),0.03),q3(a.hipQ,I7,0.08+0.42*k7,0),a.spPitch=0.08+0.45*k7+(p6?0:0.16*a6),a.spTwist=x6*0.4*(1-K7),a.headPitch=p6?-0.12*a6:-0.3*k7+0.22*a6,a.headYaw=p6?0:x6*0.3*a6;let B7=p6&&i6.reason!=="replay"?m6(0.4,0.75,j6)*(1-m6(2.8,3.4,j6)):0;for(let N7=0;N7<2;N7++){let G7=N7===T3?1:-1,q7=a.handP[N7];if(q7.set(G7*0.09,-0.5,0.03),a.elbow[N7].set(G7*0.3,-0.4,-1),q7.lerp(E7.set(G7*0.4,-0.02+0.16*Math.sin(j6*16+N7*Math.PI),0.36),k7),N7===$6.front&&B7>0)q7.lerp(E7.set(G7*0.2,0.5+0.03*Math.sin(j6*9)*(1-m6(0.8,1.6,j6)),0.1),B7),a.elbow[N7].set(G7*1,-0.2,-0.3)}a.planted=0}],Z6=new i,l6=new i,$7=new i,g=new i,S=new i,r=new N3,B6=new N3,J6=new N3,T6=new N3,z6=new N3,Q6=new i,Y6=new i,w6=new i,s=new i,R6=new i,G6=new i,W6=new i,f6=new N3,b6=(a)=>{if(!$)return;let i6=$.bones,x6=(j6,p6,a6)=>{let K7=i6[j6];K7.position.copy(p6),K7.quaternion.copy(a6)};if(a.planted>0.5)for(let j6=0;j6<3;j6++)for(let p6=0;p6<2;p6++){Z6.set((p6===T3?1:-1)*t6.hipX,-t6.hipDown,0).applyQuaternion(a.hipQ).add(a.hip),E7.copy(a.footP[p6]).sub(Z6);let a6=E7.length();if(a6>wX)a.hip.addScaledVector(E7,(a6-wX)/a6)}x6(g7.hips,a.hip,a.hipQ),l6.set(0,t6.spineUp,0).applyQuaternion(a.hipQ).add(a.hip),r.copy(a.hipQ).multiply(q3(W3,a.spTwist*0.35,a.spPitch*0.45,a.spRoll*0.5)),x6(g7.spine,l6,r),$7.set(0,t6.chestUp,0).applyQuaternion(r).add(l6),B6.copy(r).multiply(q3(W3,a.spTwist*0.65,a.spPitch*0.55,a.spRoll*0.5)),x6(g7.chest,$7,B6),g.set(0,t6.neckUp,0).applyQuaternion(B6).add($7),J6.copy(B6).multiply(q3(W3,a.headYaw*0.4,a.headPitch*0.4,0)),x6(g7.neck,g,J6),S.set(0,t6.headUp,0).applyQuaternion(J6).add(g),T6.copy(J6).multiply(q3(W3,a.headYaw*0.6,a.headPitch*0.6,0)),x6(g7.head,S,T6);for(let j6=0;j6<2;j6++){let p6=j6===T3?1:-1,a6=j6===T3?0:4,K7=j6===T3?0:3,k7=a.handP[j6];q2.copy(k7).add(y[j6]);let I7=V6((q2.y+0.1)/0.45,-0.15,1)*0.32;if(Q6.set(p6*t6.clavX,t6.clavUp,0).applyQuaternion(B6).add($7),z6.copy(B6).multiply(W3.setFromAxisAngle(mK,p6*I7)),x6(g7.clavL+a6,Q6,z6),Y6.set(p6*t6.shoulderX,t6.shoulderUp,0).applyQuaternion(z6).add(Q6),w6.copy(q2).applyQuaternion(B6).add(Y6),a.handAbsW[j6]>0)w6.lerp(a.handAbs[j6],V6(a.handAbsW[j6],0,1));W6.copy(a.elbow[j6]).applyQuaternion(B6),hK(Y6,w6,t6.upperArm,t6.foreArm,W6,GG,s),v0(f6,E7.copy(s).sub(Y6),W6).multiply(bK[j6]),x6(g7.armL+a6,Y6,f6),v0(W3,E7.copy(w6).sub(s),W6).multiply(bK[j6]),x6(g7.foreL+a6,s,W3),x6(g7.elbowL+j6,s,f6.slerp(W3,0.5)),x6(g7.handL+a6,w6,W3),Z6.set(p6*t6.hipX,-t6.hipDown,0).applyQuaternion(a.hipQ).add(a.hip),G6.copy(a.footP[j6]),W6.copy(a.knee[j6]),hK(Z6,G6,t6.thigh,t6.shin,W6,wX,R6),v0(f6,E7.copy(R6).sub(Z6),W6).multiply(yK),x6(g7.thighL+K7,Z6,f6),v0(W3,E7.copy(G6).sub(R6),W6).multiply(yK),x6(g7.shinL+K7,R6,W3),x6(g7.kneeL+j6,R6,f6.slerp(W3,0.5)),x6(g7.footL+K7,G6,a.footQ[j6])}},u6=new i,n6=new i,s6=new i,M7=new i,U7=(a)=>{if(!N||!$)return;if(N.visible=a,!a)return;let i6=N.geometry.getAttribute("position"),x6=N.geometry.getAttribute("normal"),j6=$6.front===T3?3:0,p6=E7.copy($.bones[g7.footL+j6].position);p6.y+=0.04,p6.applyMatrix4(N6);let a6=u3.set(o3.plug[0],o3.plug[1],o3.plug[2]).applyQuaternion(q6).add(M6),K7=p6.distanceTo(a6);if(K7>2.6){N.visible=!1;return}let k7=Math.max(0.04,(1.15-K7)*0.45),I7=q2.copy(p6).add(a6).multiplyScalar(0.5);I7.y=Math.max(Math.min(p6.y,a6.y)-k7,Math.min(p6.y,a6.y)-0.3,M6.y-0.02);let B7=u6,N7=n6,G7=s6,q7=M7;for(let S7=0;S7<K;S7++){let m7=S7/(K-1),p7=1-m7;if(B7.set(0,0,0).addScaledVector(p6,p7*p7).addScaledVector(I7,2*p7*m7).addScaledVector(a6,m7*m7),N7.set(0,0,0).addScaledVector(p6,-2*p7).addScaledVector(I7,2*p7-2*m7).addScaledVector(a6,2*m7).normalize(),G7.crossVectors(N7,w0),G7.lengthSq()<0.000001)G7.set(1,0,0);G7.normalize(),q7.crossVectors(N7,G7);for(let d6=0;d6<M;d6++){let C7=d6/M*qD,i7=Math.cos(C7),h7=Math.sin(C7),D3=G7.x*i7+q7.x*h7,Z3=G7.y*i7+q7.y*h7,m3=G7.z*i7+q7.z*h7,u=S7*M+d6;i6.setXYZ(u,B7.x+D3*0.006,B7.y+Z3*0.006,B7.z+m3*0.006),x6.setXYZ(u,D3,Z3,m3)}}i6.needsUpdate=!0,x6.needsUpdate=!0};return{name:"rider",init(a){D=a,z=a.water.sample(0,0,0),$=jK(),Y=vK(a.sky,Math.min(8,a.renderer.gl.capabilities.getMaxAnisotropy())),X.add($.mesh);let i6=new Y3,x6=K*M;i6.setAttribute("position",new F3(new Float32Array(x6*3),3)),i6.setAttribute("normal",new F3(new Float32Array(x6*3),3));let j6=[];for(let p6=0;p6<K-1;p6++)for(let a6=0;a6<M;a6++){let K7=p6*M+a6,k7=p6*M+(a6+1)%M;j6.push(K7,K7+M,k7,k7,K7+M,k7+M)}i6.setIndex(j6),N=new a7(i6,new W5({color:1382428,roughness:0.5,side:P3})),N.frustumCulled=!1,N.castShadow=!1,a.scene.add(X,Y.mesh,N),J=!0,H5.valid=!1},update(a,i6){if(!D||!$||!Y)return;let{rider:x6,board:j6}=a,p6=a.run.ending??null,a6=i6.dt,K7=J;J=!1;for(let d6 of i6.events)if(d6.type==="reset")K7=!0;if($6.st=a,$6.time=i6.time,$6.sgn=x6.stance==="regular"?1:-1,$6.front=x6.stance==="regular"?T3:a5,$6.speedN=V6(j6.speed/12,0,1),$6.crouch=x6.crouch,$6.trim=j6.trim,x6.onBoard)b.set(j6.pos.x,j6.pos.y,j6.pos.z);else if(b.set(x6.pos.x,x6.pos.y,x6.pos.z),x6.pose==="wipeout")b.y=Math.max(b.y,D.water.heightAt(b.x,b.z,i6.time)-0.12);else if(p6){let d6=D.water.heightAt(b.x,b.z,i6.time),C7=Math.max(D.water.seabedAt(b.x,b.z),d6-BG);b.y=y7(b.y,C7,p6.reason==="sank"?m6(0.3,0.8,p6.time):m6(0.03,0.3,p6.time))}$6.depth=Math.max(0,D.water.heightAt(b.x,b.z,i6.time)-D.water.seabedAt(b.x,b.z));let k7=2*Math.atan2(x6.quat.y,x6.quat.w);d.setFromAxisAngle(w0,k7),h.copy(d).invert(),N6.compose(b,d,c),U6.copy(N6).invert();let I7=j6.attach==="held",B7=p6&&!x6.onBoard&&x6.pose!=="wipeout"?s3.end:UG[x6.pose]??s3.run;if(K7){G=U=10;for(let d6=0;d6<L.length;d6++)L[d6]=d6===B7?1:0;A=x6.pose==="jumpOn"?1:0,P=0,H=x6.pose==="stumble"?1:0,_=x6.pose==="throw"?1:0,k=I7?1:0,j=j6.airborne?1:0,w=f=0;for(let d6=0;d6<2;d6++)y[d6].set(0,0,0),o[d6].set(0,0,0);x=!1,p.set(0,0,0),l.set(0,0,0)}else{if(x6.onBoard&&!W){R.copy(C).sub(b).applyQuaternion(h),G=0,E=V6(0.16+R.length()/6,0.2,0.42);for(let d6=0;d6<L.length;d6++)L[d6]=d6===B7?1:0}if(!I7&&O)q.copy(M6),F.copy(q6),U=0}G+=a6,U+=a6;let N7=(d6,C7,i7)=>K7?C7:gK(d6,C7,i7,a6);A=N7(A,x6.pose==="jumpOn"?1:0,9),P=N7(P,x6.pose==="land"?Math.sin(Math.PI*V6(x6.poseTime/0.4,0,1)):0,22),H=N7(H,Math.max(x6.pose==="stumble"?1:0,x6.onBoard?V6((j6.wobble??0)*1.6,0,1):0),8),_=N7(_,x6.pose==="throw"?1:0,18),k=N7(k,I7?1:0,30),D.water.sample(j6.pos.x,j6.pos.z,i6.time,z),V=N7(V,I7?0:0.03*m6(0.2,0.8,z.foam),10);let G7=j6.pos.y-z.height;if(j=N7(j,j6.airborne?m6(0.05,0.25,j6.airTime)*m6(0.25,0.8,G7):0,12),K7)T=j6.yaw;if(a6>0){let d6=j6.yaw-T;d6=Math.atan2(Math.sin(d6),Math.cos(d6)),f=gK(f,V6(d6/a6,-2,2)*(x6.onBoard?1:0),8,a6),T=j6.yaw}for(let d6=0;d6<L.length;d6++){let C7=d6===B7?1:0;L[d6]=N7(L[d6],C7,C7?xK[d6]:xK[B7])}if(!I7){if(M6.set(j6.pos.x,j6.pos.y,j6.pos.z),q6.set(j6.quat.x,j6.quat.y,j6.quat.z,j6.quat.w),j>0.001)q6.multiply(q3(W3,0,-0.24*j,$6.sgn*0.3*j));if(!j6.airborne)M6.y+=V;if(p6){if(p6.reason==="sank"){let d6=m6(0,0.25,p6.time)*(1-m6(0.7,1.3,p6.time));q6.multiply(q3(W3,0,0.3*d6,$6.sgn*0.14*d6)),M6.y+=-0.07*d6+0.012*Math.sin(i6.time*2.3)*m6(1,1.5,p6.time)}else if(p6.reason==="stalled"){let d6=m6(0,0.07,p6.time)*(1-m6(0.1,0.45,p6.time));q6.multiply(q3(W3,0,0.1*d6,0))}}if(U<0.24){let d6=m6(0,0.24,U);E7.copy(q).addScaledVector(u3.set(x6.vel.x,0,x6.vel.z),U),M6.lerpVectors(E7,M6,d6),M6.y+=0.05*Math.sin(Math.PI*d6),q6.copy(W3.copy(F).slerp(q6,m6(0,0.7,d6)))}}E6.compose(M6,q6,c).premultiply(U6),g6.copy(h).multiply(q6),S6.set(0,1,0).applyQuaternion(g6);let q7=x6.onBoard&&!j6.airborne?V6(x6.lean,-1,1):0;if(K7)I=q7;else if(a6>0){let d6=Math.min(a6,0.03333333333333333);w+=(-(I-q7)*110-w*15)*d6,I+=w*d6}$6.lean=V6(I,-1.2,1.2),$6.toe=-$6.sgn*$6.lean,Z.clear();let S7=0;for(let d6=0;d6<P6.length;d6++){let C7=L[d6];if(C7<0.002)continue;P6[d6](Q[d6].clear()),Z.add(Q[d6],C7),S7+=C7}if(Z.finish(),S7>0&&Math.abs(S7-1)>0.0001){let d6=1/S7;Z.hip.multiplyScalar(d6),Z.spPitch*=d6,Z.spRoll*=d6,Z.spTwist*=d6,Z.headYaw*=d6,Z.headPitch*=d6,Z.planted*=d6;for(let C7=0;C7<2;C7++)Z.footP[C7].multiplyScalar(d6),Z.knee[C7].multiplyScalar(d6),Z.handP[C7].multiplyScalar(d6),Z.elbow[C7].multiplyScalar(d6),Z.handAbsW[C7]*=d6}if(G<E){let d6=G/E,C7=m6(0,1,d6),i7=q2.copy(R).multiplyScalar(1-C7);i7.y+=(0.16+0.06*R.length())*Math.sin(Math.PI*d6);let h7=new i().copy(i7),D3=1-m6(0,0.3,d6),Z3=m6(0.4,1,d6),m3=Q[s3.ride];if(F6(m3.clear()),Z.clear(),D3>0.001){let u=Q[s3.run];v6(u.clear()),u.handAbsW[a5]=0,u.shift(h7),Z.add(u,D3)}H6(B.clear()),B.shift(h7),Z.add(B,1-D3-Z3),Z.add(m3,Z3),Z.finish(),Z.planted=Z3>0.98?1:0}if(a6>0&&x){let d6=Math.min(a6,0.03333333333333333);if(E7.copy(H5.chest).sub(v).multiplyScalar(1/a6),u3.copy(E7).sub(p).multiplyScalar(1/a6),p.copy(E7),u3.lengthSq()>3600)u3.setLength(60);l.lerp(u3,1-Math.exp(-a6*18)),E7.copy(l).applyQuaternion(h).applyQuaternion(W3.copy(B6).invert());for(let C7=0;C7<2;C7++){let i7=y[C7],h7=o[C7];if(h7.addScaledVector(i7,-130*d6).addScaledVector(h7,-13*d6).addScaledVector(E7,-0.9*d6),i7.addScaledVector(h7,d6),i7.lengthSq()>0.019600000000000003)i7.setLength(0.14)}}if(b6(Z),I7)M6.copy(y6).applyMatrix4(N6),q6.copy(d).multiply(h6);if(X.position.copy(b),X.quaternion.copy(d),X.updateMatrixWorld(!0),Y.mesh.position.copy(M6),Y.mesh.quaternion.copy(q6),v.copy(H5.chest),H5.chest.copy($7).applyMatrix4(N6),H5.hips.copy(Z.hip).applyMatrix4(N6),!x||K7)v.copy(H5.chest);x=!0,H5.valid=!0,U7(x6.onBoard||x6.pose==="wipeout"||p6!==null);let m7=D.renderer.sunDirection;$.uniforms.uSunView.value.set(m7.x,m7.y,m7.z).transformDirection(D.camera.matrixWorldInverse);let p7=D.renderer.sun;$.uniforms.uRimColor.value.copy(p7.color).multiplyScalar(p7.intensity*0.42),$.uniforms.uGoofy.value=$6.sgn<0?1:0,$.uniforms.uTime.value=i6.time,$.uniforms.uFlutter.value=V6((x6.onBoard?j6.speed:Math.hypot(x6.vel.x,x6.vel.z))/11,0,1),W=x6.onBoard,O=I7,C.copy(b)},dispose(){if(D&&$&&Y&&N)D.scene.remove(X,Y.mesh,N),N.geometry.dispose(),N.material.dispose(),$.dispose(),Y.dispose();H5.valid=!1,D=null,$=null,Y=null,N=null}}}var FG={menu:"runup",runup:"runup",throw:"runup",mount:"chase",skim:"chase",wave:"wave",air:"air",wipeout:"chase",summary:"summary"},a4=(D)=>Math.atan2(Math.sin(D),Math.cos(D)),r2=(D,$)=>1-Math.exp(-D*$);function lK(){let D=null,$=null,Y=!0,X=0,N=new i,K=new i,M=new i,J=new i,L=new i,Q=new i,B=Math.PI,Z=4,W=1.5,O=h3.camera.fov,C=0,R=-1,G=-1,E,q=0,F=0,U=0,A=-10,P="chase",H=!1,_=0,k=-1,j=1,I=0,w=-1,V=1,z=null,f={az:Math.PI,dist:4,height:1.5,lookUp:0.9,lookAhead:3,fov:55,rate:4},T=(l,x)=>{let b=X<k?_*((k-X)/j):0;if(l>=b)_=l,j=Math.max(x,0.001),k=X+x},y=(l,x)=>{I=l,V=Math.max(x,0.001),w=X+x},o=(l,x,b)=>{let h=D.water.sample(l,x,b,E),N6=h.height,U6=h.lip;if(U6&&U6.waveId>=0&&U6.strength>0.05&&x>U6.pos.z-0.7&&x<U6.crestZ+0.4)N6=Math.max(N6,U6.pos.y+0.15,U6.height);return N6},v=(l,x,b)=>{let{rider:d,board:h}=x,N6=d.onBoard?h.yaw:0;if(d.onBoard&&!h.airborne&&Math.abs(Math.sin(N6))>0.14&&Math.cos(N6)>-0.2)R=Math.sign(Math.sin(N6));if(l==="wave"){let M6=d.pos.z-2.2,q6=b.sample(d.pos.x+3.2,M6,x.t,E).breaking+E.foam*0.5,E6=b.sample(d.pos.x-3.2,M6,x.t,E).breaking+E.foam*0.5,g6=Math.abs(q6-E6)>0.3?q6<E6?1:-1:R;if(g6!==G&&(Math.abs(q6-E6)>0.3||x.run.phaseTime<0.05))G=g6}else if(l!=="air"||H)G=R},p=(l,x,b)=>{let{rider:d,board:h,run:N6,score:U6}=x,M6=d.onBoard?V6(h.speed/12,0,1):0,q6=V6((U6.multiplier-1)/5+U6.flow*0.2,0,1),E6=d.onBoard?h.yaw:0,g6=h3.camera.fov,S6=0,y6=0;for(let h6 of b.waves(x.t))if(h6.crestZ>d.pos.z+1.5){S6=1-V6((h6.crestZ-d.pos.z-4)/30,0,1),y6=Math.min(h6.height,2.5);break}switch(l){case"runup":{let h6=h.attach==="free";f.az=Math.PI+0.05,f.dist=h6?3.1:3.6,f.height=h6?1.25:1.55,f.lookUp=0.92,f.lookAhead=3,f.fov=g6,f.rate=4;break}case"chase":{let h6=N6.phase==="wipeout",c=a4(E6);f.az=Math.PI+c*(0.45+0.55*m6(1,2.5,Math.abs(c)))+0.05*Math.cos(c),f.dist=2.65+0.8*M6+0.35*q6+(h6?0.6:0),f.height=1.2+0.15*M6+0.32*y6*S6,f.lookUp=h6?0.25:0.55+0.4*y6*S6,f.lookAhead=h6?0.5:3+3*S6,f.fov=g6+3*M6+7*M6*q6,f.rate=N6.phase==="mount"?5:3.2;break}case"wave":{let h6=Math.abs(Math.sin(E6)),c=V6(0.5+0.45*h6,0.5,0.95);f.az=Math.PI-G*c,f.dist=3.9+0.6*M6+0.4*q6,f.height=1.45+0.15*M6,f.lookUp=0.7,f.lookAhead=1.2,f.fov=g6+2+6*M6*q6,f.rate=2.6;break}case"air":{let h6=h.pos.y-b.heightAt(h.pos.x,h.pos.z,x.t),c=Math.max(q,m6(0.9,1.6,h6)*m6(0.45,0.7,h.airTime));q=c,p(P,x,b),f.az=f.az+a4(G*1.25-f.az)*c,f.dist=y7(f.dist,4.7,c),f.height=y7(f.height,-1.1,c),f.lookUp=y7(f.lookUp,0.3,c),f.lookAhead=y7(f.lookAhead,0,c),f.fov=y7(f.fov,g6+7,c),f.rate=y7(3.2,4.6,c),F=c;break}case"orbit":case"summary":{let h6=N6.ending??null;f.az=0.85-0.1*(l!=="summary"?x.t:h6?h6.time-e7.state.endingTime:N6.phaseTime);let c=!d.onBoard&&(!h6||h6.reason==="sank");f.dist=c?3.5:h6?4:4.3,f.height=c?1.35:h6?1.5:1.7,f.lookUp=c?0.2:h6?0.7:0.78,f.lookAhead=0,f.fov=g6-3,f.rate=h6&&N6.phase!=="summary"?2.8:1.8;break}}return E6};return{name:"camera",init(l){if(D=l,Y=!0,E=l.water.sample(0,0,0),typeof location<"u"){let x=new URLSearchParams(location.search).get("cam");if(x){let b=x.split(",").map(Number);if(b.length>=3&&b.every(Number.isFinite))z=b}}},update(l,x){if(!D)return;X=x.time;let{water:b,camera:d}=D,h=x.dt;for(let y6 of x.events)if(y6.type==="reset")Y=!0;else if(y6.type==="land"){let h6=y6.grade;if(U>0.5)A=y6.t;T(h6==="perfect"?0.04:h6==="good"?0.06:h6==="sketchy"?0.1:0.15,h6==="perfect"?0.25:0.4),y(-2.5-3.5*m6(0.7,1.5,y6.airTime??0),0.35)}else if(y6.type==="wipeout")T(0.16,0.55);else if(y6.type==="launch")q=m6(0.7,1,2*y6.vel.y/9.81),y(2+3*q,0.4);else if(y6.type==="judgement"&&y6.what==="mount")T(y6.grade==="perfect"?0.02:0.045,0.22);let N6=$??(l.run.ending&&l.run.phase!=="wipeout"?"summary":FG[l.run.phase]);if(N6==="chase"||N6==="wave")P=N6,q=0;if(U=F,F=0,H=Y,Y&&N6==="air")q=1;v(N6,l,b);let U6=p(N6,l,b);if(z)f.az=(z[0]??180)*Math.PI/180,f.height=z[1]??1.4,f.dist=z[2]??3,f.fov=z[3]??40,f.lookUp=z[4]??0.95,f.lookAhead=0;let M6=l.rider.onBoard?l.board.pos:l.rider.pos;if(H5.valid)M.set(H5.hips.x,M6.y,H5.hips.z);else M.set(M6.x,M6.y,M6.z);let q6=f.height;if(N6==="air"&&!z&&F>0){let y6=M.x+Math.sin(f.az)*f.dist,h6=M.z+Math.cos(f.az)*f.dist,c=Math.max(-0.85,b.heightAt(y6,h6,x.time)+1-M.y);q6=y7(f.height+1.1*F,c,F)}if(Y)N.copy(M),B=f.az,Z=f.dist,W=q6,O=f.fov;else if(h>0){let y6=r2(14,h);N.x+=(M.x-N.x)*y6,N.z+=(M.z-N.z)*y6,N.y+=(M.y-N.y)*r2(N6==="air"?9:6,h);let h6=r2(f.rate,h);B=a4(B+a4(f.az-B)*r2(f.rate*(N6==="air"?1:0.3+0.7*m6(0.2,1.6,X-A)),h)),Z+=(f.dist-Z)*h6,W+=(q6-W)*h6,O+=(f.fov-O)*r2(3,h)}if(J.set(N.x+Math.sin(U6)*f.lookAhead,N.y+f.lookUp,N.z+Math.cos(U6)*f.lookAhead),Y)K.copy(J);else if(h>0)K.lerp(J,r2(7,h));L.set(N.x+Math.sin(B)*Z,N.y+W,N.z+Math.cos(B)*Z);let E6=o(L.x,L.z,x.time)+0.45-L.y;if(!z){let y6=N.y+0.9;for(let h6=1;h6<=5;h6++){let c=h6*0.15;Q.set(y7(L.x,N.x,c),0,y7(L.z,N.z,c));let $6=o(Q.x,Q.z,x.time)+0.22;E6=Math.max(E6,($6-y6*c)/(1-c)-L.y)}}if(E6=Math.max(0,E6),Y)C=E6;else if(h>0)C+=(E6-C)*r2(E6>C?16:2.2,h);L.y+=Math.max(C,E6>C?y7(C,E6,0.5):C),L.y=Math.max(L.y,o(L.x,L.z,x.time)+0.3),Y=!1,d.position.copy(L);let g6=0;if(x.time<k){let y6=_*m6(0,1,(k-x.time)/j),h6=x.time;d.position.x+=(Math.sin(h6*61.3)+0.6*Math.sin(h6*127.1+1.3))*y6*0.6,d.position.y+=(Math.sin(h6*79.7+0.7)+0.6*Math.sin(h6*143.3+2.1))*y6*0.6,g6=Math.sin(h6*53.9+0.4)*y6*0.22}if(d.up.set(0,1,0),d.lookAt(K),g6!==0)d.rotateZ(g6);let S6=V6(O+(x.time<w?I*m6(0,1,(w-x.time)/V):0),25,85);if(Math.abs(d.fov-S6)>0.01)d.fov=S6,d.updateProjectionMatrix()},shake(l,x){T(l,x)},punchFov(l,x){y(l,x)},setMode(l){$=l},dispose(){D=null}}}var t5=1/h3.sim.hz,OG=new v7;function RG(){let D=(Y)=>Y.preventDefault(),$={passive:!1};for(let Y of["gesturestart","gesturechange","gestureend","contextmenu","dblclick","selectstart","dragstart"])document.addEventListener(Y,D,$);document.addEventListener("touchmove",D,$),document.addEventListener("touchstart",(Y)=>{if(!(Y.target instanceof HTMLElement&&Y.target.closest("button, input")))Y.preventDefault()},$)}async function qG(){let D=K1(location.search),$=document.getElementById("game"),Y=document.getElementById("hud");RG();let X=oY[D.quality??$1()],N=D.phase?null:ZX(location.hash),K=N?await g1(N):null;if(N&&!K)history.replaceState(null,"",location.pathname+location.search);let M=K?K.seed:D.seed,J=K?K.spot:h3.world.defaultSpot,L=O1(M,E1(M,J)),Q={sample:0,lipAt:0};{let Y6=L.sample.bind(L);L.sample=(s,R6,G6,W6)=>{return Q.sample++,Y6(s,R6,G6,W6)};let w6=L.lipAt?.bind(L);if(w6)L.lipAt=(s,R6,G6,W6)=>{return Q.lipAt++,w6(s,R6,G6,W6)}}let B={water:L,seed:M,spot:J},Z=T1(B),W=Z.state,O=()=>D.autopilot?q1(B):m1($),C=K?null:O(),R=K?"replay":"play",G=K?LX(K,Z):null,E=v1(Z),q=[],F=0,U=!1,A=!1,P=D.freeze?D.warmup:0,H=!1,_=!0,k=[],j=0,I=[],w=structuredClone(W),V=structuredClone(W),z=()=>{w.t=W.t,Object.assign(w.board.pos,W.board.pos),Object.assign(w.board.quat,W.board.quat),Object.assign(w.rider.pos,W.rider.pos),Object.assign(w.rider.quat,W.rider.quat)},f=()=>{for(let Y6 of W.events){q.push(Y6);let w6=l.eventCounts;if(w6)w6[Y6.type]=(w6[Y6.type]??0)+1;if(Y6.type==="phase")l.phaseLog.push({phase:Y6.to,t:Y6.t,frame:l.frame});else if(Y6.type==="reset")z()}},T=QK($,X);if(D.dpr)T.setDprOverride?.(D.dpr);let y=J1(),o=0,v=0,p={sample:0,lipAt:0},l=M1(D,{getState:()=>W,setPhase(Y6,w6){if(E.cancel(),Z.setPhase(Y6,w6),f(),z(),F=0,l.ready=!1,D.freeze)P=D.warmup;return new Promise((s)=>k.push(s))},setPaused:(Y6)=>{U=Y6},renderStats:()=>T.stats(),advance(Y6){return j+=Math.max(0,Math.floor(Y6)),j>0?new Promise((w6)=>I.push(w6)):Promise.resolve()}}),x=[],b={track(Y6,w6){return x.push(Y6.catch((s)=>l.errors.push(`asset ${w6??"?"}: ${String(s)}`))),Y6}},d=ZK(),h=PK(),N6=lK(),U6=[d,UK(),OK(),CK(),pK(),h,N6],M6={renderer:T,scene:T.scene,camera:T.camera,water:L,sky:d.shader,particles:h,quality:X,assets:b,seed:M},q6={modules:{},firstFrame:0,ready:0},E6=/[?&]gpu(sync)?=/.test(location.search),g6=/[?&]gpusync=1/.test(location.search),S6=0,y6=new Uint8Array(4),h6=new Set((new URLSearchParams(location.search).get("hide")??"").split(",").filter(Boolean)),c=[],$6=document.getElementById("boot"),L6=0;for(let Y6 of U6){$6?.style.setProperty("--p",`${Math.round(++L6/(U6.length+2)*100)}%`),await new Promise((R6)=>setTimeout(R6,0));let w6=performance.now(),s=new Set(T.scene.children);if(await Y6.init(M6),h6.has(Y6.name)){for(let R6 of T.scene.children)if(!s.has(R6))c.push(R6)}if(E6)T.gl.getContext().readPixels(0,0,1,1,6408,5121,y6);q6.modules[Y6.name]=performance.now()-w6}{let Y6=performance.now();$6?.style.setProperty("--p","92%");let w6=new U3(1,1,{type:b3}),s=T.gl.getRenderTarget();T.gl.setRenderTarget(w6);try{await T.gl.compileAsync(T.scene,T.camera)}catch{}T.gl.setRenderTarget(s),w6.dispose(),q6.modules.compile=performance.now()-Y6}let e=()=>Math.min(window.devicePixelRatio||1,T.quality.dprCap),_6=(Y6)=>{if(Y6===X.tier)return;X=oY[Y6],M6.quality=X,T.setQuality(X);for(let w6 of U6)w6.onQualityChange?.(X)},F6=L1({maxDpr:e,setDpr:(Y6)=>T.setDprOverride?.(Y6>=e()-0.01?null:Y6),tier:()=>X.tier,setTier:_6},{enabled:D.adapt!==!1&&!D.dpr&&!!T.setDprOverride,tierPinned:D.quality!==null}),n=MK();if(await n.init(Y),D.nohud)n.setVisible(!1);let K6=i1(),m=o1();if(document.fonts?.ready)b.track(document.fonts.ready,"fonts");if(W.t=D.t,K)Z.setReplay?.(!0),Z.restart(M,K.startT),W.rider.stance=K.stance;else if(D.phase)Z.setPhase(D.phase,D.t);else Z.restart(M),E.begin();f(),w=structuredClone(W),V=structuredClone(W);let H6=()=>{if(U)U=!1,K6.resume();f(),z(),F=0},A6=()=>{if(!G||G.done)return;while(!G.done)G.step(t5);H6()};if(K)n.setReplay?.({name:K.name,total:K.summary.total});else if(N)n.callout("THAT REPLAY LINK IS NOT VALID","warn",3);n.setShare?.(async(Y6)=>{let w6=E.last;if(!w6)return null;let s=await WX({...w6,name:Y6});return{url:`${location.origin}${location.pathname}#r=${s}`,title:"Skimline",text:u1(w6.summary)}}),n.onAction((Y6)=>{switch(Y6){case"pause":U=!0,K6.suspend();break;case"resume":U=!1,K6.resume();break;case"restart":case"skip":if(R==="replay"){if(Y6==="skip")A6();break}Z.restart(),E.begin(),H6();break;case"watch":if(R!=="replay"||!K)break;G=LX(K,Z),Z.restart(M,K.startT),W.rider.stance=K.stance,H6();break;case"beat":if(R!=="replay"||!K)break;R="challenge",G=null,Z.setReplay?.(!1),C??=O(),n.setReplay?.(null),n.setChallenge?.({name:K.name,total:K.summary.total}),Z.restart(M,K.startT),E.begin(),H6();break;default:break}}),window.addEventListener("keydown",(Y6)=>{if(R==="replay"&&Y6.key==="Enter"&&!(Y6.target instanceof HTMLInputElement))A6()}),window.addEventListener("hashchange",()=>{let Y6=ZX(location.hash);if(Y6&&Y6!==N)location.reload()}),l.replay=()=>({mode:R,tick:G?.tick??0,ticks:K?.frames.length??0,done:G?.done??!1,soft:G?.stats.soft??0,hard:G?.stats.hard??0});let v6=null,D6=()=>void K6.unlock();window.addEventListener("pointerup",D6,{once:!0}),window.addEventListener("touchend",D6,{once:!0});let P6=()=>_=!0;window.addEventListener("resize",P6),window.addEventListener("orientationchange",P6),window.visualViewport?.addEventListener("resize",P6),document.addEventListener("visibilitychange",()=>{if(document.hidden)K6.suspend();else if(!U)K6.resume();B6=performance.now(),F=0,F6.reset(),y.reset()}),window.addEventListener("pageshow",(Y6)=>{if(!Y6.persisted)return;B6=performance.now(),F=0,_=!0,F6.reset()}),T.onContextLost(()=>{A=!0,o++,K6.suspend()}),T.onContextRestored(()=>{A=!1,v++,_=!0,B6=performance.now(),F=0;for(let Y6 of U6)Y6.onContextRestored?.();if(!U&&!document.hidden)K6.resume();F6.reset()});let Z6=D.stats?Q1():null,l6=new v7;l.perf=()=>{let Y6=T.gl.getDrawingBufferSize(l6);return{tier:X.tier,dpr:T.gl.getPixelRatio(),width:Y6.x,height:Y6.y,adaptive:F6.status(),frame:{p50:y.interval(0.5),p95:y.interval(0.95),p99:y.interval(0.99),max:y.interval(1),mean:y.meanInterval(),n:y.count()},cpu:{p50:y.cpu(0.5),p95:y.cpu(0.95),mean:y.meanCpu()},gpu:T.gpuTimes?.()??null,waterCalls:{...p},contextLost:o,contextRestored:v,boot:q6}},l.setTier=(Y6)=>{_6(Y6),F6.reset()},l.loseContext=async(Y6=500)=>{let w6=T.gl.getContext().getExtension("WEBGL_lose_context");if(!w6)return!1;let s=l.frame;w6.loseContext(),await new Promise((G6)=>setTimeout(G6,Y6)),w6.restoreContext();let R6=performance.now();while(performance.now()-R6<1e4)if(await new Promise((G6)=>setTimeout(G6,50)),!A&&l.frame>s+5)return!0;return!1};let $7=-1,g=()=>{if($7===x.length)return;let Y6=x.length;$7=Y6,H=!1,Promise.all(x).then(()=>{if(x.length===Y6)H=!0;else g()})},S={frame:0,time:W.t,dt:0,alpha:1,events:q,frozen:D.freeze,paused:!1,width:1,height:1,dpr:1},r=S,B6=performance.now(),J6=0,T6=B6;function z6(){if(z(),G)G.step(t5);else if(C)E.step(t5,C.poll(W.t,W));if(f(),D.replaydemo&&E.last&&E.last!==v6){let Y6=v6=E.last;WX({...Y6,name:D.replayName??""}).then((w6)=>{l.shareUrl=`${location.origin}${location.pathname}#r=${w6}`,console.log(`share ${l.shareUrl}`)})}}function Q6(Y6){requestAnimationFrame(Q6);let w6=Y6-B6,s=Math.min(w6/1000,0.1);if(B6=Y6,A)return;let R6=performance.now();if(Q.sample=0,Q.lipAt=0,_)_=!1,T.resize();g();let G6=0,W6=1;if(D.freeze){if(P>0)G6=t5}else if(!U){G6=(D.manual?j>0?t5:0:s)*D.timescale*W.timeScale,F+=G6;let n6=0,s6=h3.sim.maxSteps*Math.ceil(D.timescale);while(F>=t5&&n6<s6)z6(),F-=t5,n6++;if(F>=t5)F=0;W6=F/t5}N1(w,W,D.freeze||U?1:W6,V);let f6=T.gl.getDrawingBufferSize(OG);r.frame=l.frame,r.time=V.t,r.dt=G6,r.alpha=W6,r.events=q,r.paused=U,r.dpr=T.gl.getPixelRatio(),r.width=f6.x/r.dpr,r.height=f6.y/r.dpr,L.updateUniforms(S.time);for(let u6 of U6)u6.update(V,S);for(let u6 of c)u6.visible=!1;if(n.update(V,S),K6.update(V,S),m.update(V,S),T.render(S,V.rider.pos),g6){let u6=performance.now();T.gl.getContext().readPixels(0,0,1,1,6408,5121,y6),S6=performance.now()-u6}if(q=[],l.frame++,j>0&&--j===0){let u6=I;I=[];for(let n6 of u6)n6()}if(J6++,Y6-T6>=1000)l.fps=J6*1000/(Y6-T6),J6=0,T6=Y6;p.sample=Q.sample,p.lipAt=Q.lipAt;let b6=performance.now()-R6-S6;if(y.push(w6,b6),l.perfLog?.push(w6,b6,S6),!q6.firstFrame)q6.firstFrame=Y6;if(!U&&!D.freeze)F6.frame(w6);if(Z6){let u6=T.stats();Z6.update({fps:l.fps,frame:l.frame,stats:y,tier:X.tier,dpr:r.dpr,width:f6.x,height:f6.y,adaptive:F6.status(),...u6,gpu:T.gpuTimes?.()??null,phase:`${V.run.phase} t=${V.t.toFixed(1)}`,extra:`water ${Q.sample}/${Q.lipAt}`})}if(D.freeze&&P>0)P--;else if(!l.ready&&H){if(l.ready=!0,!q6.ready)q6.ready=performance.now();$6?.remove(),_G();let u6=k;k=[];for(let n6 of u6)n6()}}requestAnimationFrame(Q6)}function _G(){if(!document.querySelector('meta[name="skim-sw"]')||!("serviceWorker"in navigator))return;if(location.protocol!=="https:"&&location.hostname!=="localhost"&&location.hostname!=="127.0.0.1")return;navigator.serviceWorker.register("./sw.js").catch(()=>{})}qG().catch((D)=>{let $=String(D?.stack??D);console.error($),document.getElementById("boot")?.remove();let Y=document.getElementById("fatal");if(Y)Y.textContent=/WebGL2/i.test($)?`Skimline needs WebGL 2 (iOS 15+ Safari, current Chrome/Firefox/Edge).

`+$:$});

//# debugId=50C2979B535C748064756E2164756E21
//# sourceMappingURL=chunk-jpqwb6wz.js.map
