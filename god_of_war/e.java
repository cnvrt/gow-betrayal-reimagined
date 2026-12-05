import java.io.DataInputStream;
import java.util.Random;
import javax.microedition.lcdui.Graphics;
import javax.microedition.lcdui.Image;
import javax.microedition.midlet.MIDlet;

public final class e extends a {
   private static boolean iK = false;
   private final d iL;
   public c[] o;
   public c[] p;
   public c[] q;
   public c[] r;
   public int s;
   public int t;
   public String u;
   public int v = 0;
   public boolean w = false;
   public static int x = 0;
   public static final int[] y = new int[]{10240, 12288, 33792, 29696, 30720, 32768};
   public static final int[] z = new int[]{23, 24, 21, 20, 22, 19};
   public static int A;
   public static int B;
   public boolean C;
   public boolean D = false;
   public boolean E = false;
   public int F = 352;
   public int G = 416;
   public static int H;
   public static int I;
   public static int J;
   public int K;
   public int L = 0;
   public static int M;
   public static int N;
   public int O;
   public static Random P;
   private static boolean iM = false;
   private b iN;
   private Image iO;
   private static int iP;
   private static int iQ;
   public int[] Q = new int[4];
   private c[] iR;
   public int R = 0;
   private static boolean iS = false;
   private static boolean iT = false;
   public static byte[] S;
   public int T;
   public int U;
   public int V;
   public boolean W;
   public boolean X;
   public boolean Y;
   public boolean Z;
   public int aa;
   public int ab;
   public int ac;
   public int ad;
   public boolean ae;
   public int af;
   public int ag;
   public boolean ah;
   public boolean ai;
   public boolean aj;
   public boolean ak;
   public boolean al;
   public boolean am;
   public boolean an;
   public boolean ao;
   public boolean ap;
   public boolean aq;
   public static byte ar = 4;
   public boolean as;
   public int at;
   public boolean au;
   public int av = 0;
   public int aw = 0;
   public int ax = 200;
   public int ay = -1;
   public int az = -1;
   public int aA;
   public int aB;
   public int aC;
   public int aD = -1;
   public int[] aE;
   public int[] aF;
   public boolean[] aG;
   public boolean[] aH;
   public int aI = 0;
   public int aJ = 0;
   public int aK = 60;
   public static c[] aL;
   public int aM;
   public int aN;
   public int aO;
   public int aP;
   public int[] aQ = new int[2];
   public boolean aR = false;
   public boolean aS;
   public int aT = -1;
   public c[] aU;
   public static final byte[] aV = new byte[]{11, 2, 2, 2, 2};
   public boolean aW = false;
   public int aX;
   public int[] aY = new int[40];
   public int[] aZ = new int[40];
   public int ba;
   public int bb;
   public boolean bc;
   public int bd;
   public boolean be = false;
   public boolean bf = false;
   public int bg = 0;
   public static byte bh = 3;
   public boolean bi;
   public static byte bj = 0;
   public boolean bk = false;
   public int bl = 0;
   public int bm = 0;
   public static String bn;
   public int bo;
   public static c[] bp;
   public int bq = 0;
   public int br;
   private byte[] iU;
   private short[] iV;
   private static int iW;
   private static int iX;
   private static int iY;
   private static int iZ;
   private static int ja;
   public int bs;
   public int[] bt;
   public int[] bu;
   public int bv;
   public int bw;
   public int bx;
   public int by;
   public int bz;
   public int bA;
   public int bB = -1;
   public static final int[] bC = new int[]{9217, 19456, 20480, 21504, 22528, 23552, 24576, 25600, 26624, 27648};
   public int bD;
   public int bE;
   public int bF;
   public String bG;
   public static final int[] bH = new int[]{-1, -1, -1, 2, 0, 1, 1, 0, 2, 2};
   private byte[] jb;
   private int jc;
   private int jd;
   private int je;
   public c[] bI;
   public static int[] bJ = new int[10];
   public int[] bK = new int[10];
   public int[] bL = new int[10];
   public int[] bM = new int[10];
   public int bN = -1;
   public c[] bO;
   public int[] bP = new int[10];
   public static int[] bQ = new int[10];
   public int[] bR = new int[10];
   public static int[] bS = new int[10];
   public int[] bT = new int[10];
   public int[] bU = new int[10];
   public int[] bV = new int[10];
   public boolean[] bW = new boolean[10];
   public static int bX = -1;
   public c[] bY;
   public int[] bZ = new int[20];
   public static int[] ca = new int[20];
   public static int[] cb = new int[20];
   public int[] cc = new int[20];
   public int[] cd = new int[20];
   public static int ce = -1;
   public c[] cf;
   public int[] cg = new int[20];
   public int[] ch = new int[20];
   public static int[] ci = new int[20];
   public int[] cj = new int[20];
   public int[] ck = new int[20];
   public static int cl = -1;
   public int[] cm;
   public static int[] cn;
   public int[] co;
   public int[] cp;
   public c[] cq;
   public c[] cr;
   public int cs = -1;
   public int ct;
   public int cu;
   public int cv;
   public static int cw;
   public static c[] cx;
   public int cy = -1;
   public int[] cz;
   public static int[] cA;
   public boolean[] cB;
   public int[] cC;
   public int[] cD;
   public boolean[] cE;
   public static int[] cF;
   public int[] cG;
   public static int[] cH;
   public int[] cI;
   public static int cJ = -1;
   public c[] cK;
   public static int[] cL;
   public static int[] cM;
   public static int[] cN;
   public int[] cO;
   public static int[] cP;
   public static int[] cQ;
   public int[] cR;
   public int[] cS;
   public int[] cT;
   public static int[] cU;
   public int[] cV;
   public static boolean[] cW;
   public boolean[] cX;
   public byte[] cY;
   public int[] cZ;
   public static int[] da;
   public int[] db;
   public int[] dc;
   public int[] dd;
   public static int[] de;
   public int[] df;
   public static int[] dg;
   public int[] dh;
   public c[] di;
   public int[] dj = new int[10];
   public int[] dk = new int[10];
   public int[] dl = new int[10];
   public static int[] dm = new int[10];
   public static int[] dn = new int[10];
   public int[] do = new int[10];
   public int[] dp = new int[10];
   public int dq = -1;
   public c[] dr;
   public int[] ds = new int[15];
   public int[] dt = new int[15];
   public static int[] du = new int[15];
   public int[] dv = new int[15];
   public int[] dw = new int[15];
   public int[] dx = new int[15];
   public static int[] dy = new int[15];
   public int[] dz = new int[15];
   public int dA = -1;
   public boolean dB;
   public boolean dC;
   public c[] dD;
   public static c[] dE;
   public c[] dF;
   public c[] dG;
   public int dH;
   public int dI = 0;
   public int dJ;
   public static int[] dK = new int[15];
   public int[] dL = new int[15];
   public int dM;
   public static int dN;
   public int dO;
   public byte dP;
   public int[] dQ = new int[15];
   public byte[] dR = new byte[15];
   public int[] dS = new int[15];
   public byte[] dT = new byte[15];
   public static int[] dU = new int[15];
   public int[] dV = new int[15];
   public static int[] dW = new int[15];
   public static int[] dX = new int[15];
   public int[] dY = new int[15];
   public byte[] dZ = new byte[15];
   public int[] ea = new int[15];
   public int[] eb = new int[15];
   public static byte[] ec = new byte[15];
   public static byte[] ed = new byte[15];
   public static byte[] ee = new byte[15];
   public short[] ef = new short[15];
   public short[] eg = new short[15];
   public byte[] eh = new byte[15];
   public boolean[] ei = new boolean[15];
   public boolean[] ej = new boolean[15];
   public boolean[] ek = new boolean[15];
   public static int[] el = new int[15];
   public byte[] em = new byte[15];
   public int[] en = new int[15];
   public static int[] eo = new int[15];
   public int[] ep = new int[15];
   public int[] eq = new int[15];
   public boolean[] er = new boolean[15];
   public static int[] es = new int[15];
   public static boolean[] et = new boolean[15];
   public int[] eu = new int[15];
   public static int[] ev = new int[15];
   public static boolean[] ew = new boolean[15];
   public static short[] ex = new short[30];
   public static boolean ey = true;
   public boolean ez;
   public boolean eA = true;
   public static boolean eB = true;
   public int eC;
   public int[] eD;
   public int[] eE;
   public int[] eF;
   public int[] eG;
   public boolean[] eH;
   public c[] eI;
   public int[] eJ;
   public int[] eK;
   public int[] eL;
   public static byte[] eM;
   public c[] eN;
   public int[] eO;
   public int[] eP;
   public int[] eQ;
   public static int[] eR;
   public int[] eS;
   public int[] eT;
   public int[] eU;
   public byte[] eV;
   public byte[] eW;
   public static boolean[] eX;
   public static int eY = -1;
   public c[] eZ;
   public int fa = -1;
   public int[] fb;
   public int[] fc;
   public static int[] fd;
   public static int[] fe;
   public int[] ff;
   public static int[] fg;
   public int[] fh;
   public byte[] fi;
   public byte[] fj;
   public static boolean[] fk;
   public static boolean[] fl;
   public c[] fm;
   public int fn = -1;
   public int fo;
   public int fp;
   public static boolean[] fq;
   public int[] fr;
   public int[] fs;
   public static int[] ft;
   public int[] fu = new int[10];
   public c[] fv;
   public int fw = -1;
   public int fx = 0;
   public c[] fy;
   public static final int[] fz = new int[80];
   public static final int[] fA = new int[80];
   public static final int[] fB = new int[20];
   public static final int[] fC = new int[20];
   public static final int[] fD = new int[20];
   public static final int[] fE = new int[20];
   public static final int[] fF = new int[20];
   public static final int[] fG = new int[20];
   public int fH = -1;
   public c[] fI;
   public static final byte[] fJ = new byte[]{2, 2, 2, 4, 4, 4, 8};
   public static final byte[] fK = new byte[]{4, 4, 10, 10, 18, 18};
   public static final byte[] fL = new byte[]{2, 3, 4, 5, 6};
   public static final int[] fM = new int[]{128, 256, 512, 1024, 1536};
   public int fN = 0;
   public boolean fO;
   public int fP;
   public int fQ;
   public int fR;
   public static boolean fS;
   public int fT;
   public int fU;
   public static final int[] fV = new int[]{2, 4, 5, 6, 8};
   public boolean fW;
   public int fX;
   public int fY;
   public int fZ;
   public int ga;
   public int gb;
   public int gc;
   public static int gd;
   public static int ge;
   public int gf = -1;
   public boolean gg;
   public static boolean gh;
   public static boolean gi;
   public boolean gj;
   public boolean gk;
   public boolean gl;
   public byte gm;
   public boolean gn;
   public boolean go;
   public boolean gp;
   public boolean gq;
   public static boolean gr;
   public static boolean gs;
   public boolean gt;
   public boolean gu;
   public boolean gv;
   public boolean gw;
   public int gx;
   public static int gy;
   public boolean gz;
   public boolean gA;
   public boolean gB;
   public static boolean gC;
   public static int gD;
   public int gE;
   public boolean gF;
   public static int gG;
   public int gH;
   public static int gI;
   public int gJ = 0;
   public int gK = -1;
   public int gL;
   public int gM;
   public static boolean gN;
   public static byte gO;
   public byte gP;
   public static byte gQ;
   public static byte gR;
   public static final int[] gS;
   public static final int[] gT;
   public static final int[] gU;
   public static final int[] gV;
   public static byte gW;
   public static byte gX;
   public int gY;
   public int gZ;
   public int ha;
   public int hb;
   public static boolean hc;
   public static boolean hd;
   public boolean he = false;
   public static int hf;
   public static byte hg;
   public int hh;
   public static int hi;
   public int hj;
   public int hk;
   public int hl;
   public static int hm;
   public int hn;
   public int ho;
   public int hp;
   public int hq;
   public int hr;
   public static int hs;
   public int ht;
   public short[] hu = new short[20];
   public static boolean hv;
   public boolean hw;
   public boolean hx;
   public int hy;
   public int hz;
   public int hA;
   public int hB = -1;
   public static int hC;
   public boolean hD = true;
   public static boolean hE;
   public boolean hF = false;
   public boolean hG = false;
   public boolean hH = false;
   public int hI = 0;
   public int hJ;
   public int hK;
   public int hL = 0;
   public int hM = 0;
   public short[] hN = new short[256];
   public int hO = 0;
   public int hP;
   public int hQ = -1;
   public int hR;
   public boolean hS;
   public static int hT;
   public static int hU;
   public static int hV;
   public static int hW;
   public static String[] hX;
   public static String[] hY;
   public static byte[] hZ;
   public static int ia;
   public static int ib;
   public static int ic;
   public static boolean id;
   public static final int[] ie;
   public static final int[] if;
   public static final int[] ig;
   public static final byte[] ih;
   public static final byte[] ii;
   public int ij;
   public int ik;
   public int il;
   public int im;
   public int in;
   public int io;
   public int ip;
   public boolean iq;
   public static byte[] ir;
   public int is = 0;
   public int it = -1;
   public static int[] iu;
   public static int iv;
   public int iw;
   public int ix;
   public int iy;
   public boolean iz;
   public boolean iA = false;
   public boolean iB = false;
   public int iC;
   public int iD;
   public int iE;
   public int iF;
   public int iG;
   public boolean iH = false;
   public int iI;
   public static boolean iJ;

   static {
      int[] var10000 = new int[]{320, 420, 690, 400, 500, 590, 1030};
      gI = 0;
      gS = new int[]{1000, 2000, 3000, 4000};
      gT = new int[]{1000, 2000, 3000, 4000};
      gU = new int[]{1000, 2000, 3000, 4000};
      gV = new int[]{1000, 2000, 3000, 4000};
      gW = 0;
      gX = 0;
      hc = false;
      hd = false;
      hC = -1;
      hE = true;
      var10000 = new int[]{-1, -1, -1};
      byte[] var1 = new byte[]{13, 4, 4};
      ie = new int[]{40, -1, -3, -3, -3};
      if = new int[]{42, -1, -3, -3, -3};
      ig = new int[]{44, -1, -3, -3, -3};
      ih = new byte[]{13, 4, 2, 2, 2};
      ii = new byte[]{13, 4, 4, 4, 4};
      int[] var2 = new int[]{-1, 64};
   }

   private void i() {
      int var1;
      if ((var1 = super.h) != 0) {
         if ((var1 & 2097408) != 0) {
            this.s = 8;
         } else if ((var1 & 4194336) != 0) {
            this.s = 5;
         } else if ((var1 & 1048580) != 0) {
            this.s = 2;
         } else if ((var1 & 262146) != 0) {
            this.s = 1;
         } else if ((var1 & 16777280) != 0) {
            this.s = 6;
         } else if ((var1 & 131072) != 0) {
            this.s = 17;
         } else if ((var1 & 524288) != 0) {
            this.s = 19;
         } else if ((var1 & 8388608) != 0) {
            this.s = 23;
         } else if ((var1 & 33554432) != 0) {
            this.s = 25;
         } else if ((var1 & 65536) != 0) {
            this.s = 16;
         } else if ((var1 & 1024) != 0) {
            this.s = 10;
         } else if ((var1 & 8) != 0) {
            this.s = 3;
         } else if ((var1 & 134217728) != 0) {
            this.s = 27;
         } else {
            this.s = 0;
         }

         if ((var1 & 603979776) != 0) {
            this.s = 29;
            return;
         }
      } else {
         this.s = 0;
      }

   }

   private void j() {
      int var1;
      if ((var1 = super.g) != 0) {
         if ((var1 & 2097408) != 0) {
            this.t = 8;
         } else if ((var1 & 4194336) != 0) {
            this.t = 5;
         } else if ((var1 & 1048580) != 0) {
            this.t = 2;
         } else if ((var1 & 262146) != 0) {
            this.t = 1;
         } else if ((var1 & 16777280) != 0) {
            this.t = 6;
         } else if ((var1 & 131072) != 0) {
            this.t = 17;
         } else if ((var1 & 524288) != 0) {
            this.t = 19;
         } else if ((var1 & 8388608) != 0) {
            this.t = 23;
         } else if ((var1 & 33554432) != 0) {
            this.t = 25;
         } else if ((var1 & 65536) != 0) {
            this.t = 16;
         } else if ((var1 & 1024) != 0) {
            this.t = 10;
         } else if ((var1 & 8) != 0) {
            this.t = 3;
         } else if ((var1 & 134217728) != 0) {
            this.t = 27;
         } else if ((var1 & 604012544) != 0) {
            this.t = 29;
         } else {
            this.t = 0;
         }
      } else {
         this.t = 0;
      }
   }

   public e(GOWMIDlet var1) {
      super(var1);
      super.m = 100;
      super.l = 20;
      ((a)this).c(352, 416);
      this.iL = new d(this, 12);
      this.iL.a(false);
      J = 0;

      try {
         this.C = a.a((String)((MIDlet)var1).getAppProperty("ENABLECHEATS"), (int)0) == 1;
      } catch (Exception var4) {
         this.C = false;
      }

      try {
         this.bF = a.a((String)((MIDlet)var1).getAppProperty("DEMO"), (int)0);
         this.bG = ((MIDlet)var1).getAppProperty("DemoBuyURL");
      } catch (Exception var3) {
         this.bF = 0;
         this.bG = "";
      }

      try {
         this.u = ((MIDlet)var1).getAppProperty("carrierurl");
      } catch (Exception var2) {
         this.u = null;
      }
   }

   public final void i(int var1) {
      if (var1 != 0) {
         if (var1 == 1) {
            if (J != 102 && J != 107) {
               this.af = this.aa >> 8;
               this.ag = this.ab >> 8;
            }

            if (J != 107 && J != 102) {
               this.K = J;
            }

            if (J != 100 && J != 78 && J != 105 && J != 108 && J != 101 && J != 102 && J != 104 && J != 106 && J != 109 && J != 103 && J != 79 && J != -3 && J != 16 && J != 107 && J != 0 && J != 1) {
               J = 80;
               this.hS = false;
            } else if (J != 79 && J != 106 && J != 108 && J != 109 && J != -3 && J != 1 && J != 16 && J != 107 && J != 0 && J != 78) {
               this.a(I - (A << 1), I - (A << 1), 35, 35);
               this.hS = false;
               this.T = I - (A << 1) << 8;
               this.U = I - (A << 1) << 8;
               this.W = false;
               J = 102;
               this.iz = true;
            }

            this.iH = false;
            this.iA = true;
         } else if (var1 == 5) {
            if (this.hS && J == 80) {
               this.hS = false;
               this.y(0);
            }
         } else if (var1 == 2) {
            if (J == 80) {
               this.y(0);
            }
         } else if (var1 == 3) {
            this.iL.c();
         }
      }

      super.i(var1);
   }

   public final void a() {
      M = super.k >> this.hI;
      ((a)this).f();
      this.i();
      this.j();
      switch (J) {
         case 0:
            if (this.L <= 13) {
               this.l();
               return;
            }

            this.iR = null;
            ((a)this).a((DataInputStream)null);
            this.iA = true;
            this.A(1);
            this.iR = null;
            hY = new String[3];
            hY[0] = ((a)this).e(36);
            hY[1] = "";
            hY[2] = "";
            this.a(ig, ii);
            J = 78;
            ((a)this).d();
            this.L = 0;
            return;
         case 1:
            this.k();
            if (this.w) {
               ac();
               if (this.v == 0) {
                  this.Z();
                  this.b(false);
                  S = ((a)this).c(this.bB);
                  this.gf = -1;
                  dN = -1;
                  this.dO = -1;
               }

               if (this.v <= 10) {
                  this.a(S, false);
                  return;
               }

               ((a)this).e();
               S = null;
               if (this.eC >= 1) {
                  --this.eC;
               }

               this.r();
               int var5 = this.v;
               this.v = 0;
               this.v = var5;
               this.w = false;
               this.b(false);
               this.m();
               this.iN.b(iP, iQ);
               this.a(I, I, 35, 35);
               this.bf = true;
               if (this.R <= 0) {
                  this.al = true;
                  return;
               }
            }

            return;
         case 78:
            if (this.s == 27 || this.s == 8) {
               ((a)this).f(y[x]);
               this.iA = true;
               ((a)this).h();
               hY = new String[3];
               hY[0] = ((a)this).e(36);
               hY[1] = "";
               hY[2] = "";
               this.a(ig, ii);
               J = 79;
               return;
            }

            if (this.s == 1) {
               if (x > 0) {
                  --x;
                  return;
               }

               return;
            } else {
               if (this.s == 6) {
                  if (x < 5) {
                     ++x;
                     return;
                  }
               } else if (this.s == 29) {
                  this.ah();
                  return;
               }

               return;
            }
         case 79:
            this.k();
            if ((this.s == 27 || this.s == 29) && this.T == 0) {
               if (this.s == 27) {
                  this.iL.a(true);
               } else {
                  this.iL.a(false);
               }

               iK = this.iL.b();
               this.y(0);
               if (this.aa == I << 8) {
                  this.a(0, 0, 35, 35);
               } else {
                  this.a(I, I, 35, 35);
               }

               this.iA = true;
               return;
            }

            return;
         case 80:
            this.O = P.nextInt();
            if (this.T == 0) {
               this.ag();
               this.af();
            }

            this.k();
            if (this.s == 48 && this.C) {
               for(int var4 = 0; var4 < 10; ++var4) {
                  int var10001 = 9 + var4;
                  int[] var10002 = iu;
                  iu[var10001] = var10002[9 + var4] |= 50331648;
               }

               return;
            }

            return;
         case 101:
         case 102:
         case 105:
         case 108:
            break;
         case 104:
            this.hI = 0;
            if (this.fw == 10) {
               this.hn += 3;
               this.hk += this.hn / 64;
               if (this.hk > this.hn) {
                  this.hk = this.hn;
               }
            } else {
               this.ho += 3;
               hm += this.ho / 64;
               if (hm > this.ho) {
                  hm = this.ho;
               }
            }

            if (this.fx <= 0) {
               J = 100;
               this.iz = true;
               if (this.hk > this.hn && this.fw == 10) {
                  this.hk = this.hn;
               } else if (this.fw == 9) {
                  hm = this.ho;
               }
            }

            this.fx -= 3;
         case 100:
            this.bq += M;
            if (this.bq >= 250) {
               this.bq = 0;
               if (this.br == 0) {
                  this.br = 16777215;
               } else {
                  this.br = 0;
               }
            }

            this.bc = false;
            break;
         case 106:
            this.k();
            this.t(134);
            if (!this.t(133)) {
               if (this.bi) {
                  c var1 = aL[this.bk ? 37 : 34];
                  c var2 = aL[this.bk ? 41 : 38];
                  if (!this.bk) {
                     for(int var6 = 0; var6 <= bh; ++var6) {
                        aL[34 + var6] = var6 + 1 > bh ? var1 : aL[34 + var6 + 1];
                        aL[38 + var6] = var6 + 1 > bh ? var2 : aL[38 + var6 + 1];
                     }
                  } else {
                     for(int var3 = 0; var3 <= bh; ++var3) {
                        aL[37 - var3] = var3 + 1 > bh ? var1 : aL[37 - var3 - 1];
                        aL[41 - var3] = var3 + 1 > bh ? var2 : aL[41 - var3 - 1];
                     }
                  }
               }

               this.bi = false;
               ((a)this).a(133, 1025, 2);
            }

            this.o();
            return;
         case 107:
            if (!this.aW) {
               this.aa();
            }

            if (this.aW) {
               if (this.t == 1) {
                  this.aX = 24;
               } else {
                  this.aX = 4;
               }

               if (this.t == 6) {
                  this.aX = -24;
               }

               this.io += M * this.aX;
               if (this.io < 0) {
                  this.io = 0;
               }

               if ((this.io >> 8 > 70 + this.G - A || this.t == 29 && this.T == this.aa) && J == 107 && this.aa < I << 8) {
                  this.a(I, I, 35, 35);
                  if (this.R > 0) {
                     this.al = true;
                  } else {
                     this.am = true;
                     this.R = -1;
                  }
               }
            } else if (this.s == 29 && this.T == this.aa) {
               this.ah = true;
               this.a(I, I, 35, 35);
               this.iA = true;
            }

            this.k();
            return;
         case 109:
            this.k();
            if (this.T == this.aa && this.U == this.ab && !this.W) {
               if (this.s == 27) {
                  ((a)this).a(133, 1025, 2);
                  ((a)this).a(134, 1025, 3);
                  if (this.bF > 0 && this.bD >= this.bF) {
                     iJ = true;
                     ((a)this).b(this.bG);
                     this.ah();
                  } else {
                     this.au = true;
                     this.z(1);
                     this.a(I, I, 35, 35);
                  }
               }

               if (this.s == 29) {
                  this.a(I, I, 35, 35);
                  this.ao = true;
                  this.cs = -1;
                  return;
               }
            }

            return;
         default:
            return;
      }

      this.O = P.nextInt();
      if ((J == 100 || J == 105 || J == 108) && !this.bc) {
         this.x();
      }

      if (J == 105) {
         this.t = 0;
         this.s = 0;
      }

      if (J == 101) {
         if (this.T >= this.aa && this.T < this.G << 8) {
            this.bd += M >> 4 - (this.t == 8 ? 3 : 0);
         }

         this.p();
      } else {
         this.bd = 0;
      }

      this.m();
      this.iN.b(iP, iQ);
      this.k();
   }

   private void a(int var1, int var2, int var3, int var4) {
      this.Y = this.T <= var1 << 8;
      this.Z = this.U <= var2 << 8;
      this.W = this.Z || this.Y;
      if (this.W) {
         this.V = 375;
      }

      this.aa = var1 << 8;
      this.ab = var2 << 8;
      this.ac = var3;
      this.ad = var4;
      this.w = false;
      this.ap = false;
      this.ao = false;
      this.X = false;
   }

   private void k() {
      if (this.T >= this.aa && this.U >= this.ab && (J == 105 || J == 100)) {
         this.bc = false;
      }

      if (this.T == this.aa && this.U == this.ab && this.V > 0) {
         if (this.V == 375 && J != 101 && J != 105) {
            this.y(1);
         }

         this.V -= M;
         if (this.V < 0) {
            this.V = 0;
            return;
         }
      } else {
         if (J == 1) {
            if (this.T == this.aa && this.U == this.ab && this.W && this.R <= 0) {
               if (!this.al) {
                  if (!iM) {
                     this.a(I - (A << 1), I - (A << 1), 35, 35);
                  } else {
                     this.a(I - (A << 1) - A, I - (A << 1) - A, 35, 35);
                  }

                  this.W = false;
               } else {
                  this.a(0, 0, 35, 35);
                  J = 100;
                  this.iz = true;
                  this.v = 0;
                  this.R = 0;
                  this.bf = false;
                  this.al = false;
               }
            } else if (this.R > 0 && this.v >= 10 && this.T >= this.aa && this.U >= this.ab && this.W) {
               this.bf = true;
               int[] var2;
               (var2 = new int[3])[0] = -1;
               var2[1] = this.R;
               var2[2] = -1;
               this.cs = -1;
               this.a(var2, aV, 12, 35, 312, 346, 30);
               this.aW = true;
               this.a(35, 35, 35, 35);
               this.io = 0;
               J = 107;
            } else if (this.R > 0 && this.v > 10 && !this.W && this.T == this.aa && this.U == this.ab) {
               this.aW = true;
               this.bf = true;
               this.a(I, I, 35, 35);
               this.w = true;
            } else if (this.T == this.aa && this.U == this.ab && !this.W && !this.w) {
               this.W = false;
               this.w = true;
            }
         } else if (J == 101) {
            if (this.T == this.aa && this.U == this.ab && this.W && this.aW) {
               this.a(this.aQ, aV, 12, 35, 312, 346, 30);
               if (hY != null) {
                  hY[0] = "";
                  hY[2] = "";
               }

               this.a(35, 35, 35, 35);
               J = 107;
               this.io = 0;
            }
         } else if (J == 102) {
            if (this.T == this.aa && this.U == this.ab && this.W) {
               if (this.ap) {
                  this.a(this.af, this.ag, 35, 35);
                  J = this.K;
                  this.ap = false;
                  this.W = false;
                  this.a(this.aQ, aV, 12, 0, 312, A * 5 + B, 30);
               } else if (this.ao) {
                  this.ao = false;
                  this.Z();
                  this.y(0);
                  this.b(true);
                  ((a)this).a((DataInputStream)null);
                  iv = 0;
                  this.iw = 0;
                  J = 80;
                  this.a(0, 0, 35, 35);
                  this.z(1);
               } else if (this.an) {
                  this.ah();
               } else if (this.aq) {
                  ((a)this).h();
                  hY = new String[3];
                  hY[0] = "";
                  hY[2] = "";
                  ((a)this).a(this.q);
                  hY[1] = ((a)this).e(114) + "\n" + ((a)this).e(292) + "\n\n\n\n";
                  this.a(ie, ih);
                  this.a(35, 35, 35, 35);
                  J = 107;
                  this.io = 0;
               } else {
                  this.a(I - (A << 1), I - (A << 1), 35, 35);
                  this.X = true;
               }

               this.W = false;
            }
         } else if (J == 80) {
            if (this.T == this.aa && this.U == this.ab && this.W && this.aj) {
               this.aj = false;
               ((a)this).h();
               hY = new String[3];
               hY[0] = "";
               hY[2] = "";
               ((a)this).a(this.q);
               if (this.ai) {
                  hY[1] = ((a)this).e(115);
                  int var1;
                  if ((var1 = hY[1].indexOf(37)) != -1) {
                     hY[1] = hY[1].substring(0, var1) + "1.4.60" + hY[1].substring(var1 + 1, hY[1].length());
                  }

                  this.a(if, ih);
               } else {
                  hY[1] = ((a)this).e(114) + "\n" + ((a)this).e(292) + "\n\n\n\n";
                  this.a(ie, ih);
               }

               this.a(35, 35, 35, 35);
               J = 107;
            }
         } else if (J == 79) {
            if (this.T == this.aa && this.U == this.ab && this.W) {
               this.a(0, 0, 35, 35);
               this.iH = false;
               this.iA = true;
               this.z(1);
               J = 80;
            }
         } else if (J != 107) {
            if (J == 109) {
               if (this.T == this.aa && this.U == this.ab && this.W) {
                  if (!this.ao && !this.au) {
                     this.a(I - (A << 1), I - (A << 1), 35, 35);
                  } else if (this.au) {
                     ((a)this).a(133, 1025, 2);
                     ((a)this).a(134, 1025, 3);
                     J = 106;
                     this.a(0, 0, 35, 35);
                  } else {
                     J = 80;
                     this.y(0);
                     this.ao = false;
                     this.z(1);
                     if (this.bE >= 10) {
                        iv = 9;
                     } else {
                        iv = this.bE + 9;
                     }

                     this.Z();
                     this.b(true);
                     ((a)this).a((DataInputStream)null);
                     this.bf = false;
                     this.iw = 0;
                     this.a(0, 0, 35, 35);
                  }
               }
            } else if (J == 108 && this.T == this.aa && this.U == this.ab && this.W) {
               if (!this.ao && !this.ap) {
                  if (iM) {
                     this.a(I - (A << 1) - A - (A >> 2), I - (A << 1) - A - (A >> 2), 35, 35);
                  } else {
                     this.a(I - B - (A >> 2), I - B - (A >> 2), 35, 35);
                  }

                  this.X = true;
               } else if (!this.ap && this.ao) {
                  this.ao = false;
                  this.Z();
                  this.y(0);
                  this.b(true);
                  ((a)this).a((DataInputStream)null);
                  this.iw = 0;
                  iv = 0;
                  J = 80;
                  this.a(0, 0, 35, 35);
                  this.z(1);
               } else {
                  J = 100;
                  this.iz = true;
                  this.a(0, 0, 35, 35);
                  this.X = true;
               }
            }
         } else {
            if (this.T != this.aa || this.U == this.ab) {
               ((a)this).h();
            }

            if (this.T == this.aa && this.U == this.ab && this.ah) {
               if (!this.aq) {
                  J = 80;
                  this.ah = false;
                  iv = 0;
                  this.iw = 0;
                  this.a(0, 0, 35, 35);
               } else if (this.T == I << 8) {
                  this.cs = this.at;
                  this.aq = false;
                  this.ah = false;
                  this.a(I - (A << 1), I - (A << 1), 35, 35);
                  J = 102;
               }
            } else if (this.T == this.aa && this.U == this.ab && this.am && this.R < 0) {
               this.a(I - (A << 1), I - (A << 1), 35, 35);
               this.bf = true;
               this.am = false;
               this.iH = false;
               ++iv;
               ++this.bD;
               if (this.bD > this.bE && (this.bF <= 0 || this.bD < this.bF)) {
                  this.bE = this.bD;
               }

               if (this.bD < 10) {
                  this.bB = bC[this.bD];
               }

               this.ae = true;
               this.w = false;
               this.Z();
               if (this.bD < 10) {
                  J = 109;
               } else {
                  this.Z();
                  this.y(0);
                  this.b(true);
                  ((a)this).a((DataInputStream)null);
                  this.a(0, 0, 35, 35);
                  this.iw = 0;
                  iv = 0;
                  this.bf = false;
                  J = 80;
                  this.z(1);
               }
            } else if (this.T >= this.aa && this.U >= this.ab && this.R > 0 && this.al) {
               J = 100;
               this.iz = true;
               this.bf = false;
               this.al = false;
               this.v = 0;
               this.R = 0;
               this.a(0, 0, 35, 35);
            }
         }

         if (J == 102 && this.X && this.V < 0) {
            this.X = false;
            J = this.K;
            this.bc = true;
            this.iz = true;
         }

         if (this.T > 139) {
            if (J == 108 && this.T == this.aa && !this.W) {
               if (this.s != 8 && this.s != 27) {
                  if (this.s == 29) {
                     this.a(I, I, 35, 35);
                     this.ao = true;
                  }
               } else if (!iM) {
                  this.gb = this.fZ;
                  this.gc = this.ga;
                  hv = this.hw;
                  iP = this.gb - 176 - ((hv ? 1 : -1) * 352 >> 2);
                  iQ = this.gc - 350;
                  this.aO = iP << 8;
                  this.aP = iQ << 8;
                  this.hx = false;
                  this.s(0);
                  this.hk = this.hn;
                  this.hl = this.hn;
                  hm = this.ho;
                  this.a(I, I, 35, 35);
                  this.X = true;
                  this.iz = true;
                  this.gK = -1;
                  this.ap = true;
               }
            } else if (J == 102 && this.T == this.aa && !this.W) {
               if (this.s != 8 && this.s != 27) {
                  if (this.s == 29) {
                     if (this.as) {
                        this.as = false;
                     } else {
                        this.a(I, I, 35, 35);
                        this.ap = true;
                     }
                  } else if (this.s == 2) {
                     if (!this.as) {
                        ++ar;
                        if (ar > 4) {
                           ar = 4;
                        }
                     }
                  } else if (this.s == 5 && !this.as) {
                     --ar;
                     if (ar < 1) {
                        ar = 1;
                     }
                  }
               } else if (ar == 4) {
                  this.iL.a(!this.iL.b());
                  iK = this.iL.b();
               } else if (ar == 2 && this.as) {
                  this.a(I, I, 35, 35);
                  this.cs = -1;
                  this.ao = true;
               } else if (ar == 1 && this.as) {
                  this.a(I, I, 35, 35);
                  this.an = true;
               } else if ((ar == 2 || ar == 1) && !this.as) {
                  this.as = true;
               } else if (ar == 3) {
                  this.aW = false;
                  this.a(I, I, 35, 35);
                  this.aq = true;
                  this.at = this.cs;
                  this.cs = -1;
               } else {
                  this.as = false;
                  this.aq = false;
               }
            }
         }

         if (this.T < this.aa && this.Y && (this.ae && this.U <= this.U || !this.ae)) {
            this.iz = true;
            this.T += M * this.ac;
            if (this.T >= this.aa) {
               this.T = this.aa;
               if (J == 105) {
                  this.bc = false;
               }
            }
         }

         if (this.U < this.ab && this.Z) {
            this.U += M * this.ac;
            this.iz = true;
            if (this.U > this.ab) {
               this.U = this.ab;
            }
         }

         if (this.T > this.aa && !this.Y) {
            this.iz = true;
            this.T -= M * this.ac;
            if (this.T <= this.aa) {
               this.T = this.aa;
            }

            this.ak = true;
         }

         if (this.U > this.ab && !this.Z) {
            this.iz = true;
            this.U -= M * this.ad;
            if (this.U < this.ab) {
               this.U = this.ab;
            }
         }
      }

   }

   private void a(int var1, int var2, int var3, short[] var4, boolean var5) {
      for(int var6 = 0; var6 < var4.length; ++var6) {
         var4[var6] = 0;
      }

      ((a)this).b(var4, var3, var5 ? 0 : 2);

      for(int var7 = 0; var7 < var4.length; var7 += 5) {
         var4[var7] = (short)(var4[var7] + var1);
         var4[var7 + 1] = (short)(var4[var7 + 1] + var2);
      }

   }

   private void l() {
      switch (this.L) {
         case 0:
            ((a)this).h(138);
            this.F = 352;
            this.G = 416;
            H = this.F >> 1;
            I = this.G >> 1;
            ((a)this).f(10240);
            P = new Random();
            this.b(true);
            this.iR = ((a)this).b((int)1037);
            this.cq = ((a)this).b((int)1035);
            ((a)this).g(1024);
            ((a)this).a(1024, true);
            this.cr = ((a)this).b((int)1030);
            this.fv = ((a)this).b((int)1038);
            ((a)this).g(1026);
            ((a)this).a(1026, true);
            break;
         case 1:
            this.q = ((a)this).b((int)1031);
            ((a)this).a(this.q);
            A = ((a)this).c();
            B = A >> 1;
            this.iI = ((a)this).a("W") * 4;
            this.fy = ((a)this).b((int)1034);
         case 2:
         case 6:
         case 9:
         case 10:
         case 11:
         default:
            break;
         case 3:
            ((a)this).g(1025);
            ((a)this).a(1025, true);
            aL = ((a)this).b((int)1036);
            ((a)this).g(1027);
            ((a)this).a(1027, true);
            this.aU = ((a)this).b((int)1040);
            bp = ((a)this).b((int)1029);
            this.ae();
            break;
         case 4:
            this.iL.a(0, 1062, -1, 0);
            this.iL.a(1, 1063, 1, 0);
            this.iL.a(2, 1061, 1, 0);
            break;
         case 5:
            ((a)this).g(2048);
            ((a)this).a(2048, true);
            ((a)this).g(2049);
            ((a)this).g(2050);
            ((a)this).a(2049, true);
            ((a)this).a(2050, true);
            break;
         case 7:
            ((a)this).g(3074);
            ((a)this).a(3074, true);
            ((a)this).g(3072);
            ((a)this).a(3072, true);
            ((a)this).g(3073);
            ((a)this).a(3073, true);
            ((a)this).g(5122);
            ((a)this).a(5122, true);
            break;
         case 8:
            ((a)this).g(5121);
            ((a)this).a(5121, true);
            ((a)this).g(6145);
            ((a)this).a(6145, true);
            ((a)this).g(6144);
            ((a)this).a(6144, true);
            ((a)this).g(5120);
            ((a)this).a(5120, true);
            ((a)this).g(28672);
            ((a)this).a(28672, true);
            ((a)this).g(7168);
            ((a)this).a(7168, true);
            break;
         case 12:
            iu[5] = (iu[5] & -256) + 68;
            iu[5] &= -50331649;
            if (this.u == null) {
               iu[6] &= -50331649;
            }
            break;
         case 13:
            ((a)this).h();
            if (!iT) {
               iS = true;
               this.iR = ((a)this).b((int)8193);
               ((a)this).g(8192);
               ((a)this).a(0, 8192, 0);
               iT = true;
            } else {
               iT = ((a)this).b(0, super.k);
               if (!iT) {
                  N = 0;
               }
            }

            ((a)this).h();
      }

      if (!iT && this.L <= 13) {
         ++this.L;
      }

   }

   private void b(boolean var1) {
      if (var1) {
         this.r = ((a)this).b((int)1039);
         this.o = ((a)this).b((int)1032);
         this.p = ((a)this).b((int)1033);
         this.iH = false;
         this.iA = true;
         ((a)this).d();
         this.bD = this.bE;
         ((a)this).a((DataInputStream)null);
      } else {
         ((a)this).a(132, 1027, 10);
         this.r = null;
         this.o = null;
         this.p = null;
      }
   }

   private void m() {
      int var1 = M << 8;
      int var2;
      int var3;
      if (this.ay > 0) {
         var2 = this.ay;
         var3 = this.az;
      } else {
         var2 = this.gb;
         var3 = this.gc;
      }

      int var10000 = (hv && this.ay < 0 ? 1 : -1) * (hC != 109 && hC != 110 ? 352 : -352) >> 2;
      int var4 = 0;
      var4 = var10000 - (this.go ? (hv ? this.F >> 2 : -(this.F >> 2)) : 0);
      if (hC == 116) {
         var4 = 0;
      }

      int var5 = this.go ? 104 : 0;
      int var6 = var2 - 176 + var4;
      int var7 = var3 - 350 + var5;
      int var8 = (var6 - iP + this.aI) * M;
      int var9 = (var7 - iQ + this.aJ) * M;
      if (Math.abs(var8) > var1) {
         if (var8 > 0) {
            var8 = var1;
         } else {
            var8 = -var1;
         }
      }

      if (Math.abs(var9) > var1) {
         if (var9 > 0) {
            var9 = var1;
         } else {
            var9 = -var1;
         }
      }

      this.aO += var8;
      this.aP += var9;
      var6 = this.aO >> 8;
      var7 = this.aP >> 8;
      this.aM = iP - var6;
      this.aN = iQ - var7;
      iP = var6;
      iQ = var7;
      boolean var10 = false;
      boolean var11 = false;
      if (this.ay < 0) {
         for(int var12 = this.aD - 1; var12 >= 0; --var12) {
            if (a(this.aE[var12], this.aF[var12], iP, iQ, 352, 416)) {
               if (!this.aH[var12]) {
                  var10 = true;
                  int var13 = this.aK * M >> 8;
                  if (this.aG[var12]) {
                     this.aI -= var13;
                  } else {
                     this.aI += var13;
                  }

                  if (!a(this.aE[var12], this.aF[var12], iP + this.aI, iQ + this.aJ, 352, 416)) {
                     this.aI = this.aE[var12] - iP - (this.aG[var12] ? 352 : 0);
                  }
               } else {
                  var11 = true;
                  int var18 = this.aK * M >> 8;
                  if (this.aG[var12]) {
                     this.aJ -= var18;
                  } else {
                     this.aJ += var18;
                  }

                  if (!a(this.aE[var12], this.aF[var12], iP + this.aI, iQ + this.aJ, 352, 416)) {
                     this.aJ = this.aF[var12] - iQ - (this.aG[var12] ? 416 : 0);
                  }
               }
            }
         }

         for(int var17 = this.fa; var17 >= 0; --var17) {
            if (fk[var17] && a(fe[var17] + (fl[var17] ? fg[var17] : 0), this.ff[var17], iP, iQ, 352, 416)) {
               var10 = true;
               int var19 = this.aK * M >> 8;
               if (fl[var17]) {
                  this.aI -= var19;
               } else {
                  this.aI += var19;
               }

               if (!a(fe[var17] + (fl[var17] ? fg[var17] : 0), this.ff[var17], iP + this.aI, iQ + this.aJ, 352, 416)) {
                  this.aI = fe[var17] + (fl[var17] ? fg[var17] : 0) - iP - (fl[var17] ? 352 : 0);
               }
            }
         }

         iP += this.aI;
         iQ += this.aJ;
         if (!var10 && this.aI != 0) {
            if (this.aI > 0) {
               this.aI -= this.aK * M >> 8;
               if (this.aI < 0) {
                  this.aI = 0;
               }
            } else {
               this.aI += this.aK * M >> 8;
               if (this.aI > 0) {
                  this.aI = 0;
               }
            }
         }

         if (!var11 && this.aJ != 0) {
            if (this.aJ > 0) {
               this.aJ -= this.aK * M >> 8;
               if (this.aJ < 0) {
                  this.aJ = 0;
               }
            } else {
               this.aJ += this.aK * M >> 8;
               if (this.aJ > 0) {
                  this.aJ = 0;
               }
            }
         }

         this.aM -= this.aI;
         this.aN -= this.aJ;
         if (this.av != 0) {
            if (this.aw + this.aw * this.hI >= this.ax) {
               iQ += this.av;
               iP += this.av * ((this.O & 1) == 1 ? -1 : 1);
               this.av += this.av < 0 ? 1 : -1;
               this.av = -this.av;
               this.aw = 0;
            } else {
               this.aw += M;
            }
         } else {
            this.ax = 0;
         }
      } else if (var8 != 0 && this.aA <= 3500) {
         this.aA += M;
      } else {
         this.ay = -1;
         this.az = -1;
         this.iz = true;
         this.aA = 0;
      }

      if (iP < 0) {
         iP = 0;
         this.aO = 0;
         this.aM = 0;
      }

      if (iP >= this.aB) {
         iP = this.aB;
         this.aO = this.aB << 8;
         this.aM = 0;
      }

      if (iQ < 0) {
         iQ = 0;
         this.aP = 0;
         this.aN = 0;
      }

      if (iQ >= this.aC) {
         iQ = this.aC;
         this.aP = this.aC << 8;
         this.aN = 0;
      }

   }

   private void n() {
      this.iq = false;
      this.aQ[0] = -1;
      this.aQ[1] = this.ct;
      hY = new String[3];
      hY[0] = "";
      hY[1] = ((a)this).e(this.aQ[1]);
      ((a)this).a(this.q);
      if (hY[1].charAt(0) == '!') {
         J = 105;
         this.bc = true;
         this.s(this.aY[this.ba]);
         if (this.dM != -1) {
            this.i(this.aZ[this.bb], this.dM);
            return;
         }
      } else {
         if (hY[1].charAt(0) == '^') {
            this.cs = a.a((String)hY[1].substring(1, 2), (int)0);
            if (this.cs > 3) {
               int var1 = this.cs - 3 - 1;
               this.fN = var1;
               hc = this.fN == 1;
               hd = this.fN == 2;
               this.he = this.fN == 3;
            }
         } else {
            this.cs = -1;
         }

         hY[1].charAt(0);
         if (hY[1].charAt(0) == '*') {
            if (hY[1].length() != 1) {
               this.aW = true;
               this.a(I, I, 35, 35);
            } else {
               this.be = true;
            }

            this.iA = true;
            return;
         }

         this.aW = false;
         this.a(this.aQ, aV, 12, 0, 312, A * 5 + B, 30);
      }

   }

   private void o() {
      if (this.bl <= 0 && !this.bi) {
         switch (this.s) {
            case 1:
            case 2:
               ((a)this).a(133, 1025, 1);
               this.bi = true;
               ++bj;
               if (bj > bh) {
                  bj = 0;
               }

               this.bk = false;
               break;
            case 3:
            case 29:
               ((a)this).a(133, 1025, 4);
               if (!this.au) {
                  J = 100;
               } else {
                  this.au = false;
                  J = 1;
                  this.a(I, I, 35, 35);
               }

               this.iz = true;
               break;
            case 5:
            case 6:
               ((a)this).a(133, 1025, 0);
               this.bi = true;
               --bj;
               if (bj < 0) {
                  bj = bh;
               }

               this.bk = true;
         }

         switch (this.t) {
            case 8:
            case 27:
               if (this.hr > 0 && this.hr >= this.bg) {
                  if (this.bg < 16) {
                     ++this.bg;
                  }
               } else if (this.hr < this.bg) {
                  this.bg = this.hr;
               } else if (this.hr <= 0) {
                  this.bg = 0;
               }

               switch (bj) {
                  case 0:
                     if (gQ <= 3) {
                        this.gY += this.bg;
                        if (this.gY >= gS[gQ]) {
                           this.bg = gS[gQ] - (this.gY - this.bg);
                           if (gQ == 0 || gQ == 1 || gQ == 2) {
                              ++gO;
                           }

                           this.gY = 0;
                           ++gQ;
                           this.bl = 2500;
                        }
                     } else {
                        this.bg = 0;
                     }
                     break;
                  case 1:
                     if (gR <= 3) {
                        this.gZ += this.bg;
                        if (this.gZ < gT[gR]) {
                           break;
                        }

                        this.bg = gT[gR] - (this.gZ - this.bg);
                        if (gR == 0 || gR == 1 || gR == 3) {
                           ++this.gP;
                        }

                        this.gZ = 0;
                        ++gR;
                        this.bl = 2500;
                        break;
                     }

                     this.bg = 0;
                     break;
                  case 2:
                     if (gW < 4) {
                        this.ha += this.bg;
                        if (this.ha >= gU[gW]) {
                           this.bg = gU[gW] - (this.ha - this.bg);
                           this.ha = 0;
                           ++gW;
                           this.bl = 2500;
                        }
                     } else {
                        this.bg = 0;
                     }
                     break;
                  case 3:
                     if (gX < 4) {
                        this.hb += this.bg;
                        if (this.hb >= gV[gX]) {
                           this.bg = gV[gX] - (this.hb - this.bg);
                           this.hb = 0;
                           ++gX;
                           this.bl = 2500;
                        }
                     } else {
                        this.bg = 0;
                     }
               }

               this.hr -= this.bg;
               if (this.hr < 0) {
                  this.hr = 0;
               }
               break;
            default:
               this.bg = 0;
         }
      } else {
         this.bl -= M;
      }

      if (this.C) {
         if (this.t == 25) {
            this.hr += 20;
            return;
         }

         if (this.t == 23) {
            this.hr -= 20;
            if (this.hr < 0) {
               this.hr = 0;
            }
         }
      }

   }

   private void p() {
      if (this.T >= this.aa && this.iq) {
         switch (this.s) {
            case 1:
            case 2:
               if (this.im >= 5) {
                  this.bd = 0;
                  this.im -= 5;
                  return;
               }

               if (this.ct > this.cu) {
                  --this.ct;
                  this.bd = 0;
                  this.n();
                  return;
               }
               break;
            case 5:
            case 6:
            case 8:
            case 27:
               if (this.in > 0) {
                  this.bd = 0;
                  this.im = this.in;
                  return;
               }

               if ((this.cs <= 3 || this.s != 27) && this.cs > 3) {
                  break;
               }

               this.bd = 0;
               this.im = -1;
               this.in = -1;
               ++this.ct;
               if (this.ct >= this.cv) {
                  if (!this.be) {
                     J = 100;
                     this.a(0, 0, 35, 35);
                     this.iz = true;
                     this.aW = false;
                     this.cv = -1;
                     this.ct = -1;
                     this.cu = -1;
                     return;
                  }

                  ((a)this).h();
                  ++this.bD;
                  if (this.bD > this.bE && (this.bF <= 0 || this.bD < this.bF)) {
                     this.bE = this.bD;
                  }

                  this.bB = bC[this.bD];
                  this.Z();
                  this.iA = true;
                  this.iR = null;
                  this.bf = true;
                  J = 1;
                  this.w = false;
                  this.a(I, I, 35, 35);
                  return;
               }

               this.n();
               return;
            case 29:
               if (this.T == this.aa) {
                  this.af = this.aa >> 8;
                  this.ag = this.ab >> 8;
                  this.K = J;
                  J = 102;
                  ar = 4;
                  this.a(I, I, 35, 35);
               }
         }
      }

   }

   public final void a(Graphics var1) {
      switch (J) {
         case 0:
            this.u(var1);
            if (!iT && this.L <= 13) {
               a(var1, this.L, 13, true);
               return;
            }
            break;
         case 1:
         case 80:
         case 109:
            if (!this.bf && J != 1) {
               this.w(var1);
            }

            this.c(var1);
            if (J == 109 && this.T == this.aa && this.U == this.ab && !this.W) {
               this.a(var1, 28, 29);
               return;
            }
            break;
         case 78:
            this.v(var1);
            this.r[0].a(var1, H, 0, 0);
            this.r[1].a(var1, H, 0, 0);
            int var2 = this.r[1].b + this.r[1].h + (A >> 1);

            for(int var3 = 0; var3 <= 5; ++var3) {
               ((a)this).a(var1, ((a)this).e(z[var3]), H, var2, 1);
               if (var3 == x) {
                  bp[2].a(var1, (H >> 1) - bp[2].c, var2 + (A >> 2), 0);
                  bp[3].a(var1, this.F - (H >> 1), var2 + (A >> 2), 0);
               }

               var2 = var2 + A + (A >> 2);
            }

            if (this.aa != I << 8) {
               this.a(var1, 0, 1);
               return;
            }

            ((a)this).b(var1);
            return;
         case 79:
            this.v(var1);
            this.r[0].a(var1, H, 0, 0);
            this.r[1].a(var1, H, 0, 0);
            this.a(var1, false);
            this.c(var1);
            if (this.aa != I << 8) {
               this.a(var1, 28, 29);
               return;
            }

            ((a)this).b(var1);
            return;
         case 100:
         case 101:
         case 102:
         case 104:
         case 105:
         case 108:
            if (J == 100 && this.T <= 0 && !this.iz) {
               ((a)this).a(var1, 0, 0, 352, 402);
            } else {
               this.iz = true;
               ((a)this).b(var1);
            }

            this.d(var1);
            if (J != 101) {
               this.f(var1);
            }

            if (J == 100) {
               if (this.aR && this.aS == hv && !fS && a(this.gb, this.gc, iP, iQ, this.F, this.G)) {
                  ((a)this).a(var1, this.aU, 131, 17, this.G - 30, 0);
               }

               if (fS && this.fT >= 0 && this.fT < this.fR && this.gf >= 0) {
                  ((a)this).a(var1, this.aU, 131, dU[this.gf] - iP, this.dV[this.gf] - this.eg[this.gf] - (this.eg[this.gf] >> 2) - iQ, 0);
               }
            }

            if (J == 104) {
               var1.setColor(855564);
               var1.fillRect(H >> 3, I - (I >> 1), this.F - (H >> 2), I + A);
               var1.setColor(4269080);
               var1.drawRect((H >> 3) - 1, I - (I >> 1) - 1, this.F - (H >> 2) + 1, I + A + 1);
               var1.setColor(5911589);
               var1.drawRect((H >> 3) - 2, I - (I >> 1) - 2, this.F - (H >> 2) + 3, I + A + 3);
               this.cr[0].a(var1, (H >> 3) - 3, I - (I >> 1) - 2, 0);
               this.cr[0].a(var1, this.F - (H >> 3) + 3, I - (I >> 1) - 2, 2);
               this.cr[0].a(var1, (H >> 3) - 3, I + (I >> 1) + 2 + A, 1);
               this.cr[0].a(var1, this.F - (H >> 3) + 3, I + (I >> 1) + 2 + A, 3);
               ((a)this).a(var1, this.fv, 136, H, I - (A << 1), 0);
               if (this.fw == 9) {
                  ((a)this).a(var1, ((a)this).e(148), H, I + A, 1);
                  if (this.fx < 96) {
                     ((a)this).a(var1, ((a)this).e(189), H, I + (A << 1) + A, 1);
                  } else {
                     ((a)this).a(var1, ((a)this).e(151), H, I + (A << 1) + A, 1);
                  }
               } else {
                  ((a)this).a(var1, ((a)this).e(147), H, I + A, 1);
                  if (this.fx < 96) {
                     ((a)this).a(var1, ((a)this).e(158), H, I + (A << 1) + A, 1);
                  } else {
                     ((a)this).a(var1, ((a)this).e(151), H, I + (A << 1) + A, 1);
                  }
               }
            }

            this.c(var1);
            if (J == 101 && this.T >= this.aa && !this.aW) {
               this.a(var1, false);
            }

            switch (J) {
               case 100:
                  if (this.iz) {
                     this.a(var1, 160, 197);
                     return;
                  }

                  return;
               case 101:
                  if (this.iq) {
                     this.a(var1, 174, 197);
                     return;
                  }

                  this.a(var1, -1, -1);
                  return;
               case 102:
                  if (this.T == this.aa && !this.W) {
                     if ((ar == 1 || ar == 2) && this.as) {
                        this.a(var1, 28, 29);
                        return;
                     }

                     if (ar == 4 && ar != 3) {
                        this.a(var1, 200, 199);
                        return;
                     }

                     this.a(var1, 0, 199);
                     return;
                  }

                  return;
               case 103:
               default:
                  return;
               case 104:
                  return;
               case 105:
                  this.a(var1, -1, 197);
                  return;
            }
         case 106:
            this.e(var1);
            this.c(var1);
            if (this.bl <= 0) {
               if (this.hr > 0) {
                  this.a(var1, !this.bi ? (this.bo <= 3 ? 149 : -1) : -1, !this.bi ? (this.au ? 174 : 2) : -1);
                  return;
               }

               this.a(var1, -1, !this.bi ? (this.au ? 174 : 2) : -1);
               return;
            }

            this.a(var1, -1, -1);
            return;
         case 107:
            if (super.n) {
               this.v(var1);
               this.a(var1, true);
            }

            this.c(var1);
            if (J == 107 && this.T <= 8960) {
               if (!this.aW) {
                  this.a(var1, -1, 2);
                  return;
               }

               this.a(var1, -1, 240);
               return;
            }
      }

   }

   private void c(Graphics var1) {
      int var2 = this.T >> 8;
      int var3 = this.U >> 8;
      if (var2 > 0) {
         if ((!this.W || this.X || this.ao || this.aq || this.ap || this.an) && (J == 108 || J == 102 || J == 1 || J == 109)) {
            var1.setColor(0);
            var1.fillRect(0, var2 + 1, 352, 416 - (var3 << 1) - 1);
            if (J == 108) {
               if (!iM) {
                  ((a)this).a(var1, ((a)this).e(173), H, I + B + (A >> 3), 33);
               } else {
                  ((a)this).a(var1, ((a)this).e(173), H, I - (A << 1) + (A >> 1), 33);
                  ((a)this).a(var1, ((a)this).e(206), H, I - (A >> 2) + (A >> 1), 33);
                  ((a)this).a(var1, String.valueOf(this.dJ), H, I + A + (A >> 2), 33);
                  if (this.dJ > this.hA) {
                     ((a)this).a(var1, ((a)this).e(207), H, I + (A << 1) + (A >> 1), 33);
                  } else {
                     ((a)this).a(var1, ((a)this).e(208) + String.valueOf(this.hA), H, I + (A << 1) + (A >> 1), 33);
                  }
               }
            } else if (J == 102) {
               ((a)this).a(var1, !iM ? ((a)this).e(54 + this.bD) : ((a)this).e(66), H, I - (A >> 1), 33);
               if (ar == 4) {
                  ((a)this).a(var1, ((a)this).e(47) + " " + (this.iL.b() ? ((a)this).e(234) : ((a)this).e(235)), H, I + A + B, 33);
                  bp[3].a(var1, this.F - 7 - 10, I + (A >> 1) + 1, 0);
               } else if (ar == 2 && !this.as) {
                  ((a)this).a(var1, ((a)this).e(50), H, I + A + B, 33);
                  bp[2].a(var1, 17 - bp[2].c, I + (A >> 1) + 1, 0);
                  bp[3].a(var1, this.F - 7 - 10, I + (A >> 1) + 1, 0);
               } else if (ar == 2 && this.as) {
                  ((a)this).a(var1, ((a)this).e(186), H, I + A + B, 33);
               } else if (ar == 1 && !this.as) {
                  ((a)this).a(var1, ((a)this).e(1), H, I + A + B, 33);
                  bp[2].a(var1, 17 - bp[2].c, I + (A >> 1) + 1, 0);
               } else if (ar == 1 && this.as) {
                  ((a)this).a(var1, ((a)this).e(185), H, I + A + B, 33);
               } else if (ar == 3) {
                  ((a)this).a(var1, ((a)this).e(46), H, I + A + B, 33);
                  bp[3].a(var1, this.F - 7 - 10, I + (A >> 1) + 1, 0);
                  bp[2].a(var1, 17 - bp[2].c, I + (A >> 1) + 1, 0);
               }
            } else if (J == 1) {
               ((a)this).a(this.q);
               if (iM) {
                  ((a)this).a(var1, ((a)this).e(66), H, I - A - (A >> 1), 33);
                  ((a)this).a(var1, ((a)this).e(190), H, I - (A >> 1), 33);
                  ((a)this).a(var1, ((a)this).e(238), H, I + (A >> 1), 33);
                  ((a)this).a(var1, ((a)this).e(39), H, I + A + (A >> 1) + (A >> 2), 33);
                  a(var1, this.v, 11, true);
               } else {
                  ((a)this).a(var1, ((a)this).e(54 + this.bD), H, I - B, 33);
                  ((a)this).a(var1, ((a)this).e(39), H, I + B, 33);
                  a(var1, this.v, 11, true);
               }
            } else if (J == 109) {
               if (this.bD >= this.bF && this.bF != 0) {
                  ((a)this).a(var1, ((a)this).e(279), H, I, 33);
                  ((a)this).a(var1, ((a)this).e(280), H, I + A, 33);
               } else {
                  ((a)this).a(var1, ((a)this).e(54 + this.bD - 1) + ((a)this).e(169), H, I, 33);
                  ((a)this).a(var1, ((a)this).e(168) + ((a)this).e(54 + this.bD) + ((a)this).e(159), H, I + A, 33);
               }
            }
         }

         var1.setColor(855564);
         var1.fillRect(0, 0, 352, var2);
         var1.setColor(4269080);
         var1.drawLine(0, var2 - 1, 352, var2 - 1);
         var1.setColor(5911589);
         var1.drawLine(0, var2, 352, var2);
         var1.setColor(4269080);
         var1.drawLine(0, var2 - 1, 352, var2 - 1);
         var1.setColor(855564);
         var1.fillRect(0, 416 - var3, 352, var3);
         var1.setColor(10246204);
         var1.drawLine(0, 416 - var3, 352, 416 - var3);
         var1.setColor(4269080);
         var1.drawLine(0, 416 - var3 + 1, 352, 416 - var3 + 1);
         if (!this.W && J == 108) {
            this.a(var1, iM ? -1 : 198, 45);
         }

         this.cr[0].a(var1, 0, var2, 1);
         this.cr[0].a(var1, 352, var2, 3);
         this.cr[0].a(var1, 0, 416 - (var3 - 1), 0);
         this.cr[0].a(var1, 352, 416 - (var3 - 1), 2);
      }

      if (J == 80 && this.T == 0) {
         switch (this.iF) {
            case 0:
               this.a(var1, 0, 1);
               return;
            case 9:
               if (this.bE >= iv - this.iF + 1) {
                  this.a(var1, 196, 2);
                  return;
               }

               this.a(var1, 120, 2);
               return;
            case 23:
               this.a(var1, 28, 29);
               return;
            case 30:
               this.a(var1, 28, 29);
               return;
            default:
               this.a(var1, 0, 2);
         }
      }

   }

   private void d(Graphics var1) {
      this.iN.a(var1);
      var1.translate(-iP, -(iQ + this.bm));
      this.i(var1);
      this.l(var1);
      this.m(var1);
      this.p(var1);
      this.j(var1);
      this.q(var1);
      this.n(var1);
      this.o(var1);
      this.g(var1);
      if (this.gf >= 0 && !fS && hC != 109 && hC != 113 && this.dR[this.gf] != 2) {
         this.s(var1);
         this.r(var1);
      } else {
         this.r(var1);
         this.s(var1);
      }

      this.h(var1);
      this.t(var1);
      this.k(var1);
      var1.translate(iP, iQ + this.bm);
   }

   private void e(Graphics var1) {
      this.v(var1);
      ((a)this).a(this.q);
      ((a)this).a(var1, ((a)this).e(149), 176, A, 1);
      bn = String.valueOf(this.hr) + " ~";
      ((a)this).a(var1, bn, 188, 56, 8);
      bn = ((a)this).e(116 + bj);
      bp[0].a(var1, 176, 102 - bp[0].d, 0);
      if (bn.indexOf(10) != -1) {
         ((a)this).a(var1, bn.substring(0, bn.indexOf(10)), 176, 104, 1);
         ((a)this).a(var1, bn.substring(bn.indexOf(10) + 1, bn.length()), 176, 104 + A, 1);
      } else {
         ((a)this).a(var1, ((a)this).e(116 + bj), 176, 104, 1);
      }

      int var2 = 0;
      if (bj == 0) {
         this.bo = gQ;
         if (gQ <= 3) {
            var2 = gS[this.bo] - this.gY;
         }
      } else if (bj == 1) {
         this.bo = gR;
         if (gR <= 3) {
            var2 = gT[this.bo] - this.gZ;
         }
      } else if (bj == 3) {
         this.bo = gX;
         if (gX <= 3) {
            var2 = gV[this.bo] - this.hb;
         }
      } else {
         this.bo = gW;
         if (gW <= 3) {
            var2 = gU[this.bo] - this.ha;
         }
      }

      if (this.bo <= 3) {
         ((a)this).a(var1, ((a)this).e(223) + String.valueOf(this.bo + 1), 176, 104 + (A << 1), 1);
         ((a)this).a(var1, String.valueOf(var2) + "~", 188, 156 + (A << 1), 8);
         ((a)this).a(var1, ((a)this).e(224), 176, 156 + (A << 1) + A, 1);
         ((a)this).a(var1, ((a)this).e(225), 176, 156 + (A << 2), 1);
      } else {
         ((a)this).a(var1, ((a)this).e(241), 176, 104 + (A << 1), 1);
      }

      bp[1].a(var1, 176, 104 + (A << 1) + A, 0);
      if (this.bl > 0) {
         var1.setColor(855564);
         var1.fillRect(H - (H >> 1), I - (I >> 2), H, (I >> 1) + A);
         var1.setColor(4269080);
         var1.drawRect(H - (H >> 1) - 1, I - (I >> 2) - 1, H + 1, (I >> 1) + 1 + A);
         var1.setColor(5911589);
         var1.drawRect(H - (H >> 1) - 2, I - (I >> 2) - 2, H + 3, (I >> 1) + 3 + A);
         if (bn.indexOf(10) != -1) {
            ((a)this).a(var1, bn.substring(0, bn.indexOf(10)), H, I - A - (A >> 1), 1);
            ((a)this).a(var1, bn.substring(bn.indexOf(10) + 1, bn.length()), H, I - (A >> 1), 1);
         } else {
            ((a)this).a(var1, ((a)this).e(116 + bj), H, I - (I >> 2), 1);
         }

         ((a)this).a(var1, ((a)this).e(222), H, I + A, 1);
      }

   }

   private void f(Graphics var1) {
      ((a)this).a(var1, aL, 133, 0, 0, 0);
      int var2;
      if ((var2 = 38 + this.fN + (bj > 0 ? 4 - bj : 0)) > 41) {
         var2 = 38 + (var2 - 41) - 1;
      }

      aL[var2].a(var1, 12, 27, 0);
      var1.setColor(4342338);
      var1.drawRect(56, 17, this.hn * 9 >> 8, 4);
      var1.drawRect(56, 23, this.ho * 9 >> 8, 3);
      var1.setColor(0);
      var1.fillRect(56, 18, this.hn * 9 >> 8, 3);
      var1.fillRect(56, 23, this.ho * 9 >> 8, 3);
      var1.setColor(4783872);
      var1.fillRect(56, 18, this.hk * 9 >> 8, 3);
      if (hm <= 0 && (hc || this.he || hd)) {
         var1.setColor(this.br);
         var1.fillRect(56, 23, this.ho * 9 >> 8, 3);
      } else {
         var1.setColor(104191);
         var1.fillRect(56, 23, hm * 9 >> 8, 3);
      }

      ((a)this).a(var1, String.valueOf(this.hr), 79, 33, 1);
   }

   private void g(Graphics var1) {
      for(int var2 = this.fn; var2 >= 0; --var2) {
         int var3 = this.fr[var2];
         int var4 = this.fs[var2];
         int var5 = var3 - iP;
         int var6 = var4 - iQ;
         if (var5 + (this.fo << 1) >= 0 && var6 + this.fp >= 0 && var5 - this.fo <= 352 && var6 - this.fp <= 416) {
            ((a)this).a(var1, this.fm, var2 + 121, var3, var4, 0);
         }
      }

   }

   private void h(Graphics var1) {
      for(int var2 = this.fH; var2 >= 0; --var2) {
         for(int var3 = 0; var3 < 4; ++var3) {
            int var4 = (var2 << 2) + var3;
            int var5 = fz[var4];
            int var6 = fA[var4];
            int var7 = var5 - iP;
            int var8 = var6 - iQ;
            if (var7 + this.fy[fF[var2]].c >= 0 && var8 + this.fy[fF[var2]].d >= 0 && var7 - this.fy[fF[var2]].c <= 352 && var8 - this.fy[fF[var2]].d <= 416) {
               this.fy[(fF[var2] << 2) + var3].a(var1, var5, var6, 0);
            }
         }
      }

   }

   private void i(Graphics var1) {
      for(int var2 = ce; var2 >= 0; --var2) {
         if (this.bZ[var2] >= 0) {
            int var3 = ca[var2];
            int var4 = cb[var2];
            int var5 = var3 - iP;
            int var6 = var4 - iQ;
            if (var5 + this.cd[var2] >= 0 && var6 + this.cc[var2] >= 0 && var5 - this.cd[var2] <= 352 && var6 - this.cc[var2] <= 416) {
               ((a)this).a(var1, this.bY, var2 + 10, var3, var4, 0);
            }
         }
      }

   }

   private void j(Graphics var1) {
      for(int var2 = bX; var2 >= 0; --var2) {
         if (this.bP[var2] >= 0) {
            int var3 = bQ[var2];
            int var4 = this.bR[var2];
            int var5 = var3 - iP;
            int var6 = var4 - iQ;
            if (var5 + this.bV[var2] >= 0 && var6 + this.bU[var2] >= 0 && var5 - this.bV[var2] <= 352 && var6 - this.bU[var2] <= 416) {
               ((a)this).a(var1, this.bO, var2 + 30, var3, var4, 0);
            }
         }
      }

   }

   private void k(Graphics var1) {
      for(int var2 = cl; var2 >= 0; --var2) {
         if (this.cg[var2] >= 0) {
            int var3 = this.ch[var2];
            int var4 = ci[var2];
            int var5 = var3 - iP;
            int var6 = var4 - iQ;
            if (var5 + this.ck[var2] >= 0 && var6 + this.cj[var2] >= 0 && var5 - this.ck[var2] <= 352 && var6 - this.cj[var2] <= 416) {
               ((a)this).a(var1, this.cf, var2 + 40, var3, var4, 0);
            }
         }
      }

   }

   private void l(Graphics var1) {
      for(int var2 = this.dA; var2 >= 0; --var2) {
         if (this.ds[var2] >= 0) {
            int var3 = du[var2];
            int var4 = this.dv[var2];
            int var5 = var3 - iP;
            int var6 = var4 - iQ;
            if (var5 + this.dz[var2] >= 0 && var6 + dy[var2] >= 0 && var5 - this.dz[var2] <= 352 && var6 - dy[var2] <= 416) {
               ((a)this).a(var1, this.dr, var2 + 70, var3, var4, 0);
            }
         }
      }

   }

   private void m(Graphics var1) {
      for(int var2 = this.dq; var2 >= 0; --var2) {
         if (this.dj[var2] >= 0) {
            int var3 = dm[var2];
            int var4 = dn[var2];
            int var5 = var3 - iP;
            int var6 = var4 - iQ;
            if (var5 + this.dp[var2] >= 0 && var6 + this.do[var2] >= 0 && var5 - this.dp[var2] <= 352 && var6 - this.do[var2] <= 416) {
               ((a)this).a(var1, this.di, var2 + 60, var3, var4, this.dl[var2]);
            }
         }
      }

   }

   private void n(Graphics var1) {
      for(int var2 = eY; var2 >= 0; --var2) {
         if (this.eO[var2] >= 0) {
            int var3 = this.eP[var2];
            int var4 = this.eQ[var2];
            int var5 = var3 - iP;
            int var6 = var4 - iQ;
            if (var5 + this.eT[var2] >= 0 && var6 + this.eU[var2] >= 0 && var5 <= 352 && var6 - this.eU[var2] <= 416) {
               ((a)this).a(var1, this.eN, var2 + 111, var3, var4, 0);
            }
         }
      }

   }

   private void o(Graphics var1) {
      for(int var2 = this.fa; var2 >= 0; --var2) {
         if (this.fb[var2] >= 0) {
            int var3 = fe[var2];
            int var4 = this.ff[var2];
            int var5 = var3 - iP;
            int var6 = var4 - iQ;
            if (var5 + (fg[var2] << 1) >= 0 && var6 + this.fh[var2] >= 0 && var5 - fg[var2] <= 352 && var6 - this.fh[var2] <= 416) {
               ((a)this).a(var1, this.eZ, var2 + 116, var3, var4, 0);
            }
         }
      }

   }

   private void p(Graphics var1) {
      for(int var2 = this.cy; var2 >= 0; --var2) {
         int var3 = this.cz[var2];
         int var4 = cA[var2];
         int var5 = var3 - iP;
         int var6 = var4 - iQ;
         if (var5 + this.cC[var2] >= 0 && var6 + this.cD[var2] >= 0 && var5 - this.cC[var2] <= 352 && var6 - this.cD[var2] <= 416) {
            ((a)this).a(var1, cx, var2 + 106, var3, var4, 0);
         }
      }

   }

   private void q(Graphics var1) {
      for(int var2 = cJ; var2 >= 0; --var2) {
         if (cU[var2] >= 0) {
            int var3 = cN[var2];
            int var4 = this.cO[var2];
            int var5 = var3 - iP;
            int var6 = var4 - iQ;
            if (var5 + cQ[var2] >= 0 && var6 + this.cS[var2] >= 0 && var5 - cQ[var2] <= 352 && var6 - this.cS[var2] <= 416) {
               ((a)this).a(var1, this.cK, var2 + 100, var3, var4, 0);
            }
         }
      }

   }

   private void r(Graphics var1) {
      for(int var2 = this.eC; var2 >= 0; --var2) {
         if (this.dQ[var2] >= 0) {
            int var3 = dU[var2];
            int var4 = this.dV[var2];
            int var5 = var3 - iP;
            int var6 = var4 - iQ;
            if (var5 + this.ef[var2] >= 0 && var6 + this.eg[var2] >= 0 && var5 - this.ef[var2] <= 352 && var6 - this.eg[var2] <= 416) {
               boolean var7 = this.ek[var2];
               switch (this.dR[var2]) {
                  case 1:
                     ((a)this).a(var1, this.dD, var2 + 85, dU[var2], this.dV[var2], var7 ? 0 : 2);
                     break;
                  case 2:
                     ((a)this).a(var1, dE, var2 + 85, dU[var2], this.dV[var2], var7 ? 0 : 2);
                     break;
                  case 3:
                     if (dN == var2) {
                        ((a)this).a(var1, this.dG, var2 + 85, dU[var2], this.dV[var2], var7 ? 0 : 2);
                     } else {
                        ((a)this).a(var1, this.dF, var2 + 85, dU[var2], this.dV[var2], var7 ? 0 : 2);
                     }
               }

               if (this.dY[var2] > 0) {
                  ((a)this).a(var1, this.bI, 137, dU[var2], this.dV[var2], 0);
                  ((a)this).b(137, M);
               }

               if (J == 100 && (this.gf < 0 && this.dY[var2] <= 0 && el[var2] < eo[var2] >> 1 && !this.ei[var2] && el[var2] >= 0 || this.dR[var2] == 3 && this.dS[var2] == 12 && dN != var2 && this.dO != var2 || this.dR[var2] == 2 && this.dS[var2] == 12 && dN != var2)) {
                  ((a)this).a(var1, this.aU, 132, dU[var2], this.dV[var2] - this.eg[var2] - (this.dO == var2 ? -(this.eg[var2] >> 3) : this.eg[var2] >> 2), 0);
               }
            }
         }
      }

   }

   private void s(Graphics var1) {
      ((a)this).a(var1, this.fI, 135, this.gb, this.gc, hv ? 0 : 2);
   }

   private void t(Graphics var1) {
      for(int var2 = this.bN; var2 >= 0; --var2) {
         if (bJ[var2] >= 0) {
            ((a)this).a(var1, this.bI, bJ[var2], this.bK[var2], this.bL[var2], this.bM[var2]);
         }
      }

   }

   private void d(int var1, int var2) {
      switch (var1) {
         case 0:
            for(int var47 = 0; var47 < var2; ++var47) {
               int var62 = this.m(10);
               int var76 = this.bt[var47] / 22;
               int var87 = this.bu[var47] / 22;

               for(int var94 = 0; var94 <= var62; ++var94) {
                  this.b(var76 + var94, var87, 8192);
               }
            }

            return;
         case 3:
            this.aD = var2;
            this.aH = new boolean[var2];
            this.aG = new boolean[var2];
            this.aE = new int[var2];
            this.aF = new int[var2];

            for(int var23 = 0; var23 < var2; ++var23) {
               this.aE[var23] = this.bt[var23];
               this.aF[var23] = this.bu[var23];
               this.aH[var23] = this.m(1) == 1;
               this.aG[var23] = this.m(1) == 1;
            }

            return;
         case 4:
            this.fn = var2 - 1;
            this.fu = new int[var2];
            this.fr = new int[var2];
            this.fs = new int[var2];
            fq = new boolean[var2];
            ft = new int[var2];
            int var46 = 1 << this.bD;

            for(int var61 = 0; var61 < var2; ++var61) {
               this.fu[var61] = this.m(3);
               ft[var61] = this.m(10);
               if (this.fu[var61] == 3) {
                  if (ft[var61] > 0) {
                     ft[var61] = -1;
                  } else {
                     ft[var61] = -2;
                  }
               }

               this.fr[var61] = this.bt[var61];
               this.fs[var61] = this.bu[var61];
               if ((ft[var61] != -1 || (hf & var46) != var46) && (ft[var61] != -2 || (hf & var46 << 10) != var46 << 10)) {
                  fq[var61] = false;
               } else {
                  fq[var61] = true;
                  ft[var61] = 0;
                  int[] var96 = this.fu;
                  var96[var61] += 4;
               }

               ((a)this).a(121 + var61, 5120, this.fu[var61]);
               if (fq[var61]) {
                  ((a)this).b(121 + var61, 2000);
               }

               ((a)this).a(this.fm, 121 + var61, 0, 0, 0, this.Q);
               this.fo = this.Q[2];
               this.fp = this.Q[3];
            }
         case 1:
         case 2:
         case 15:
         case 16:
         case 19:
         case 20:
         case 24:
         default:
            return;
         case 5:
            for(int var45 = 0; var45 < var2; ++var45) {
               int var60 = this.m(10);
               int var75 = this.bt[var45] / 22;
               int var86 = this.bu[var45] / 22;

               for(int var93 = 0; var93 <= var60; ++var93) {
                  this.b(var75, var86 + var93, 8);
               }
            }

            return;
         case 6:
            for(int var13 = 0; var13 < 40; ++var13) {
               this.aY[var13] = this.m(10);
            }

            for(int var14 = 0; var14 < 40; ++var14) {
               this.aZ[var14] = this.m(10);
            }

            return;
         case 7:
            this.fb = new int[var2];
            this.fc = new int[var2];
            fd = new int[var2];
            fe = new int[var2];
            this.ff = new int[var2];
            fg = new int[var2];
            this.fh = new int[var2];
            this.fi = new byte[var2];
            this.fj = new byte[var2];
            fk = new boolean[var2];
            fl = new boolean[var2];

            for(int var44 = 0; var44 < var2; ++var44) {
               this.fa = var44;
               this.fb[var44] = this.m(6) << 1;
               fk[var44] = this.m(1) == 1;
               fl[var44] = this.m(1) == 1;
               ((a)this).a(116 + var44, 2048, this.fb[var44]);
               ((a)this).a(this.eZ, 116 + var44, 0, 0, 0, this.Q);
               fe[var44] = this.bt[var44];
               this.ff[var44] = this.bu[var44];
               this.fc[var44] = this.bt[var44] / 22;
               fd[var44] = this.bu[var44] / 22;
               fg[var44] = this.Q[2];
               this.fh[var44] = this.Q[3];
               this.fi[var44] = (byte)(fg[var44] / 22);
               this.fj[var44] = (byte)(this.fh[var44] / 22);
               int var59 = this.fc[var44];
               int var74 = fd[var44];
               if (!((a)this).b(116 + var44, 1)) {
                  this.l(var44, 2);
                  this.q(var44);
               } else {
                  for(int var85 = 0; var85 < this.fi[var44]; ++var85) {
                     for(int var92 = 1; var92 <= this.fj[var44]; ++var92) {
                        this.b(var59 + var85, var74 - var92, 1);
                     }
                  }
               }
            }

            return;
         case 8:
            this.cm = new int[var2];
            cn = new int[var2];
            this.co = new int[var2];
            this.cp = new int[var2];
            cw = var2 - 1;

            for(int var43 = 0; var43 < var2; ++var43) {
               this.cm[var43] = this.bt[var43] / 22;
               cn[var43] = this.bu[var43] / 22;
               this.b(this.cm[var43], cn[var43], 128);
               this.co[var43] = this.m(10);
               this.cp[var43] = this.m(3);
            }

            return;
         case 9:
            this.cY = new byte[var2];
            this.cZ = new int[var2];
            da = new int[var2];

            for(int var42 = 0; var42 < var2; ++var42) {
               int var58 = this.m(10);
               this.cY[var42] = (byte)this.m(3);
               int var73 = this.bt[var42] / 22;
               int var84 = this.bu[var42] / 22;
               this.cZ[var42] = var73;
               da[var42] = var84;

               for(int var91 = 0; var91 <= var58; ++var91) {
                  this.b(var73, var84 + var91, 256);
               }
            }

            return;
         case 10:
            for(int var41 = 0; var41 < var2; ++var41) {
               int var57 = this.m(10);
               int var72 = this.bt[var41] / 22;
               int var83 = this.bu[var41] / 22;

               for(int var90 = 0; var90 <= var57; ++var90) {
                  this.b(var72 + var90, var83, 64);
               }
            }

            return;
         case 11:
         case 12:
         case 13:
            c[] var22 = (c[])null;
            byte var26 = -1;
            byte var28 = -1;
            if (var1 == 11) {
               var22 = this.dD;
               var26 = 1;
               var28 = 0;
               if (this.dB) {
               }
            } else if (var1 == 12) {
               var22 = dE;
               var26 = 2;
               var28 = 0;
               if (this.dC) {
               }
            } else if (var1 == 13) {
               var22 = this.dF;
               var26 = 3;
               var28 = 0;
            }

            for(int var40 = this.eC; var40 < this.eC + var2; ++var40) {
               this.dQ[var40] = var40;
               dU[var40] = this.bt[var40 - this.eC];
               this.dV[var40] = this.bu[var40 - this.eC];
               this.ea[var40] = dU[var40] / 22;
               this.eb[var40] = (this.dV[var40] - 1) / 22;
               this.b(this.ea[var40], this.eb[var40] - 1, 2);
               this.dS[var40] = var28;
               this.dQ[var40] = var40;
               this.dR[var40] = var26;
               ev[var40] = 0;
               dW[var40] = dU[var40];
               dX[var40] = this.dV[var40];
               this.eq[var40] = this.dV[var40] - this.eb[var40] * 22 << 8;
               this.dY[var40] = 0;
               ed[var40] = (byte)this.m(3);
               ee[var40] = ed[var40];
               this.eu[var40] = this.m(10) * 1000;
               this.dM = this.m(1) == 1 ? var40 : 0;
               es[var40] = this.eu[var40];
               eo[var40] = this.m(16);
               el[var40] = eo[var40];
               this.en[var40] = this.m(16);
               this.em[var40] = (byte)this.m(10);
               this.dZ[var40] = (byte)this.m(10);
               this.ek[var40] = this.m(1) != 1;
               et[var40] = this.ek[var40];
               ew[var40] = this.m(1) == 1;
               if (var1 == 13) {
                  boolean var56 = this.m(1) == 1;
                  boolean var71 = this.m(1) == 1;
                  if (ew[var40]) {
                     var28 = 1;
                  }

                  if (var56 && !var71) {
                     this.dG = ((a)this).b(13313, bH[this.bD] >= 0 ? ((a)this).c(13315 + bH[this.bD]) : null);
                     ((a)this).g(13312);
                     dN = var40;
                     int[] var95 = el;
                     var95[var40] <<= 2;
                     eo[var40] = el[var40];
                  } else if (var71) {
                     this.dG = ((a)this).b((int)14337);
                     ((a)this).g(14336);
                     this.dO = var40;
                     dN = var40;
                     int[] var10000 = el;
                     var10000[var40] <<= 2;
                     eo[var40] = el[var40];
                  } else {
                     ((a)this).g(15360);
                  }
               } else if (ew[var40]) {
                  var28 = 1;
               }

               this.i(var28, var40);
               ((a)this).a(var22, 85 + var40, 0, 0, 0, this.Q);
               this.ef[var40] = (short)this.Q[2];
               ec[var40] = (byte)(this.ef[var40] / 22 >> 1);
               if (ec[var40] == 0) {
                  ec[var40] = 1;
               }

               this.eg[var40] = (short)this.Q[3];
               this.eh[var40] = (byte)(this.eg[var40] / 22);
            }

            this.eC += var2;
            return;
         case 14:
            this.eD = new int[var2];
            this.eE = new int[var2];
            this.eF = new int[var2 * 15];
            this.eG = new int[var2 * 15];
            this.eH = new boolean[var2 * 15];

            for(int var39 = 0; var39 < var2; ++var39) {
               int var55 = this.m(10);
               this.eD[var39] = this.bt[var39] / 22;
               this.eE[var39] = this.bu[var39] / 22;

               for(int var69 = 0; var69 < 15; ++var69) {
                  if (var69 < 15) {
                     this.eF[var69 + var39 * 15] = this.m(10);
                     this.eG[var69 + var39 * 15] = this.m(10);
                     this.eH[var69 + var39 * 15] = this.m(1) != 1;
                  } else {
                     this.m(10);
                     this.m(10);
                     this.m(1);
                  }
               }

               for(int var70 = 0; var70 < var55; ++var70) {
                  this.b(this.eD[var39], this.eE[var39] + var70, 4);
               }
            }

            return;
         case 17:
            cl = var2 - 1;

            for(int var21 = 0; var21 < var2; ++var21) {
               this.cg[var21] = this.m(6);
               this.ch[var21] = this.bt[var21];
               ci[var21] = this.bu[var21];
               ((a)this).a(40 + var21, 3072, this.cg[var21]);
               ((a)this).a(this.cf, 40 + var21, 0, 0, 0, this.Q);
               this.ck[var21] = this.Q[2];
               this.cj[var21] = this.Q[3];
            }

            return;
         case 18:
            for(int var38 = 0; var38 < var2; ++var38) {
               int var54 = this.m(10);
               int var68 = this.bt[var38] / 22;
               int var82 = this.bu[var38] / 22;

               for(int var89 = 0; var89 <= var54; ++var89) {
                  this.b(var68 + var89, var82, 16);
               }
            }

            return;
         case 21:
            this.dq = var2 - 1;

            for(int var37 = 0; var37 < var2; ++var37) {
               this.dj[var37] = this.m(6) << 1;
               dm[var37] = this.bt[var37];
               dn[var37] = this.bu[var37];
               this.dl[var37] = 0;
               ((a)this).a(60 + var37, 5121, this.dj[var37]);
               ((a)this).a(this.di, 60 + var37, 0, 0, 0, this.Q);
               this.dp[var37] = this.Q[2];
               this.do[var37] = this.Q[3];
            }

            return;
         case 22:
            for(int var15 = 0; var15 < var2; ++var15) {
               int var3 = 0;

               for(int var19 = 0; var19 < 1; ++var19) {
                  if (this.m(1) == 1) {
                     var3 |= 1 << var19;
                  }
               }

               int var20 = this.bt[var15] / 22;
               int var25 = this.bu[var15] / 22;
               int var27 = this.m(10);
               int var36 = this.m(10);
               int var53 = this.m(10);
               int var67 = this.m(10);

               for(int var78 = 0; var78 <= var27; ++var78) {
                  this.b(var20, var25 - var78, var3);
               }

               for(int var79 = 0; var79 <= var36; ++var79) {
                  this.b(var20, var25 + var79, var3);
               }

               for(int var80 = 0; var80 <= var53; ++var80) {
                  this.b(var20 - var80, var25, var3);
               }

               for(int var81 = 0; var81 <= var67; ++var81) {
                  this.b(var20 + var81, var25, var3);
               }
            }

            return;
         case 23:
            this.eJ = new int[var2];
            this.eK = new int[var2];
            this.eL = new int[var2];
            eM = new byte[var2];
            this.bs = var2;

            for(int var18 = var2 - 1; var18 >= 0; --var18) {
               this.eJ[var18] = this.m(8);
               this.eK[var18] = this.bt[var2 - var18 - 1];
               this.eL[var18] = this.bu[var2 - var18 - 1];
               eM[var18] = (byte)this.m(3);
            }

            return;
         case 25:
            for(int var35 = 0; var35 < var2; ++var35) {
               this.b(this.bt[var35] / 22, this.bu[var35] / 22, 1024);
            }

            return;
         case 26:
            this.fX = this.bt[0];
            this.fY = this.bu[0];
            this.fZ = this.fX;
            this.ga = this.fY;
            this.gv = false;
            this.go = false;
            this.hk = this.hn;
            hm = this.ho;
            this.hx = false;
            gh = false;
            this.gb = this.fX;
            this.gc = this.fY;
            return;
         case 27:
            eY = var2 - 1;
            this.eO = new int[var2];
            this.eP = new int[var2];
            this.eQ = new int[var2];
            eR = new int[var2];
            this.eS = new int[var2];
            this.eT = new int[var2];
            this.eU = new int[var2];
            this.eV = new byte[var2];
            this.eW = new byte[var2];
            eX = new boolean[var2];

            for(int var34 = 0; var34 < var2; ++var34) {
               this.eO[var34] = this.m(3);
               eX[var34] = this.m(1) == 1;
               ((a)this).a(111 + var34, 6144, this.eO[var34]);
               ((a)this).a(this.eN, 111 + var34, 0, 0, 0, this.Q);
               this.eP[var34] = this.bt[var34];
               this.eQ[var34] = this.bu[var34];
               eR[var34] = this.bt[var34] / 22;
               this.eS[var34] = this.bu[var34] / 22;
               this.eT[var34] = this.Q[2];
               this.eU[var34] = this.Q[3];
               this.eV[var34] = (byte)(this.eT[var34] / 22);
               this.eW[var34] = (byte)(this.eU[var34] / 22);
               int var52 = eR[var34];
               int var66 = this.eS[var34];

               for(int var77 = 0; var77 < this.eV[var34]; ++var77) {
                  for(int var88 = 1; var88 <= this.eW[var34]; ++var88) {
                     this.b(var52 + var77, var66 - var88, 1);
                     this.b(var52 + var77, var66 - var88, 512);
                     if (eX[var34]) {
                        this.b(var52 + var77, var66 - var88, 8);
                     }
                  }
               }

               this.b(var52, var66, 1);
            }

            return;
         case 28:
            this.dc = new int[var2];
            this.db = new int[var2];
            this.dd = new int[var2];
            de = new int[var2];
            this.df = new int[var2];
            dg = new int[var2];
            this.dh = new int[var2];

            for(int var33 = 0; var33 < var2; ++var33) {
               this.db[var33] = this.bt[var33] / 22;
               this.dc[var33] = this.bu[var33] / 22;
               this.dd[var33] = this.m(10);
               de[var33] = this.m(10);
               this.df[var33] = this.m(3);
               this.dh[var33] = this.m(10);
               dg[var33] = 0;

               for(int var51 = 0; var51 <= this.dd[var33]; ++var51) {
                  for(int var65 = 0; var65 <= de[var33]; ++var65) {
                     this.b(this.db[var33] + var51, this.dc[var33] + var65, 32);
                  }
               }
            }

            return;
         case 29:
            for(int var32 = 0; var32 < var2; ++var32) {
               int var50 = this.m(10);
               int var64 = this.bt[var32] / 22;
               int var11 = this.bu[var32] / 22;

               for(int var12 = 0; var12 <= var50; ++var12) {
                  this.b(var64 + var12, var11, 16384);
               }
            }

            return;
         case 30:
            for(int var31 = 0; var31 < var2; ++var31) {
               if (this.m(1) != 0) {
                  this.b(this.bt[var31] / 22, this.bu[var31] / 22, 2048);
               } else {
                  this.b(this.bt[var31] / 22, this.bu[var31] / 22, 4096);
               }
            }

            return;
         case 31:
            for(int var17 = 0; var17 < var2; ++var17) {
               int var4 = 0;

               for(int var6 = 0; var6 < 1; ++var6) {
                  if (this.m(1) == 1) {
                     var4 |= 1 << var6;
                  }
               }

               int var24 = this.bt[var17] / 22;
               int var7 = this.bu[var17] / 22;
               this.b(var24, var7, var4);
            }

            return;
         case 32:
            bX = var2 - 1;

            for(int var16 = 0; var16 < var2; ++var16) {
               this.bP[var16] = this.m(6) << 1;
               bQ[var16] = this.bt[var16];
               this.bR[var16] = this.bu[var16];
               this.bW[var16] = this.m(1) == 1;
               ((a)this).a(30 + var16, 5122, this.bP[var16]);
               ((a)this).b(this.hu, 30 + var16, 0);
               bS[var16] = this.hu[0] + bQ[var16];
               this.bT[var16] = this.hu[1] + this.bR[var16];
               this.bV[var16] = this.hu[2];
               this.bU[var16] = this.hu[3];
            }

            return;
         case 33:
            this.dA = var2 - 1;

            for(int var30 = 0; var30 < var2; ++var30) {
               this.ds[var30] = this.m(6);
               this.dt[var30] = this.m(10);
               int var49 = this.m(3) * 100;
               du[var30] = this.bt[var30];
               this.dv[var30] = this.bu[var30];
               this.dw[var30] = this.bt[var30];
               this.dx[var30] = this.bu[var30];
               ((a)this).a(70 + var30, 6145, this.ds[var30]);
               ((a)this).a(this.dr, 70 + var30, 0, 0, 0, this.Q);
               ((a)this).b(70 + var30, var49);
               this.dz[var30] = this.Q[2];
               dy[var30] = this.Q[3];
            }

            return;
         case 34:
            this.cy = var2 - 1;
            this.cz = new int[var2];
            cA = new int[var2];
            this.cE = new boolean[var2];
            cH = new int[var2];
            this.cG = new int[var2];
            this.cI = new int[var2 + 1 << 2];
            cF = new int[var2];
            this.cC = new int[var2];
            this.cB = new boolean[var2];
            this.cD = new int[var2];

            for(int var29 = 0; var29 < var2; ++var29) {
               int var48 = this.bt[var29] / 22;
               int var63 = this.bu[var29] / 22;
               this.cz[var29] = var48 * 22;
               cA[var29] = var63 * 22;
               this.cG[var29] = var48;
               cH[var29] = var63;
               this.cE[var29] = false;
               this.cB[var29] = this.m(1) == 1;
               cF[var29] = 0 + (this.cB[var29] ? 4 : 0);
               this.cI[var29 << 2] = this.m(3);
               this.cI[(var29 << 2) + 1] = this.m(3);
               this.cI[(var29 << 2) + 2] = this.m(3);
               this.cI[(var29 << 2) + 3] = this.m(3);
               ((a)this).a(106 + var29, 2050, cF[var29]);
               ((a)this).a(cx, 106 + var29, 0, 0, 0, this.Q);
               this.cC[var29] = this.Q[2];
               this.cD[var29] = this.Q[3];
            }

            return;
         case 35:
            cJ = var2 - 1;
            cN = new int[var2];
            this.cO = new int[var2];
            cL = new int[var2];
            cM = new int[var2];
            cW = new boolean[var2];
            this.cT = new int[var2];
            cU = new int[var2];
            this.cV = new int[var2];
            cP = new int[var2];
            this.cR = new int[var2];
            cQ = new int[var2];
            this.cS = new int[var2];
            this.cX = new boolean[var2];

            for(int var8 = 0; var8 < var2; ++var8) {
               cN[var8] = this.bt[var8];
               this.cO[var8] = this.bu[var8];
               cL[var8] = this.bt[var8] / 22;
               cM[var8] = this.bu[var8] / 22;
               this.cT[var8] = this.m(3);
               this.cV[var8] = this.m(10);
               cW[var8] = this.m(1) == 1;
               this.cX[var8] = this.m(1) == 1;
               cU[var8] = (this.cV[var8] << 2) + 0;
               ((a)this).a(100 + var8, 2049, cU[var8]);
               ((a)this).a(this.cK, 100 + var8, 0, 0, 0, this.Q);
               cP[var8] = this.Q[2] / 22;
               this.cR[var8] = this.Q[3] / 22;
               cQ[var8] = this.Q[2];
               this.cS[var8] = this.Q[3];
               cU[var8] = (this.cV[var8] << 2) + 2 - (cW[var8] ? 2 : 0);
               ((a)this).a(100 + var8, 2049, cU[var8]);

               for(int var9 = 0; var9 < this.cR[var8]; ++var9) {
                  for(int var10 = 0; var10 < cP[var8]; ++var10) {
                     if (cW[var8]) {
                        this.c(cL[var8] + var10, cM[var8] - var9, 1);
                     } else {
                        this.b(cL[var8] + var10, cM[var8] - var9, 1);
                     }
                  }
               }
            }

            return;
         case 36:
            ce = var2 - 1;

            for(int var5 = 0; var5 < var2; ++var5) {
               this.bZ[var5] = this.m(6);
               ca[var5] = this.bt[var5];
               cb[var5] = this.bu[var5];
               ((a)this).a(10 + var5, 3074, this.bZ[var5]);
               ((a)this).a(this.bY, 10 + var5, 0, 0, 0, this.Q);
               this.cd[var5] = this.Q[2];
               this.cc[var5] = this.Q[3];
            }

      }
   }

   private void a(byte[] var1, boolean var2) {
      switch (this.v) {
         case 0:
            if (!var2) {
               this.iN = null;
               this.iV = null;
               this.iU = null;
            }

            for(int var3 = 0; var3 < 10; ++var3) {
               bJ[var3] = -1;
            }

            this.a(var1);
            this.m(1);
            this.m(10);
            this.c(var2);
            this.m(1);
            this.bx = this.m(16);
            this.by = this.m(4);
            int[] var10 = new int[this.bx];

            for(int var4 = 0; var4 < this.bx; ++var4) {
               var10[var4] = this.m(this.by);
            }

            this.bz = l(this.bx);
            int var13 = 0;
            int var5 = 0;
            if (var2 && iX != 0) {
               var13 = iX;
               var5 = iW;
            }

            iW = this.m(16);
            iX = this.m(16);
            if (!var2) {
               this.bv = 22 * iW;
               this.bw = 22 * iX;
               this.aB = this.bv - 352;
               this.aC = this.bw - 416;
            }

            iY = iW * iX;
            if (!var2) {
               this.iV = new short[iY];
            }

            this.iU = new byte[iY];

            for(int var6 = 0; var6 < this.iU.length; ++var6) {
               this.iU[var6] = (byte)this.m(this.bz);
            }

            this.m(8);
            this.b(this.bx, var2);
            this.iN = b.a(352, 416);
            this.iN.a(iW, iX, this.iO, 22, 22);
            int var7 = 0;

            for(int var8 = 0; var8 < iX; ++var8) {
               for(int var9 = 0; var9 < iW; ++var9) {
                  this.iN.a(var9, var8, 1 + var10[this.iU[var7] & 255]);
                  ++var7;
               }
            }

            this.iU = null;
            this.bx = this.m(10);
            if (!var2) {
               iZ = iW * 22;
               ja = iX * 22;
            }

            this.bA = l(iZ * ja + 1);
            iZ = iW * 22;
            ja = iX * 22;
            if (var2 && var13 != 0) {
               iX = var13;
               iW = var5;
            }
         case 1:
         default:
            break;
         case 2:
            if (!var2) {
               this.eZ = ((a)this).b(2051, bH[this.bD] >= 0 ? ((a)this).c(2059 + bH[this.bD]) : null);
            }
            break;
         case 3:
            if (!var2) {
               this.fI = ((a)this).b(28673, bH[this.bD] >= 0 ? ((a)this).c(28675 + bH[this.bD]) : null);
            }
            break;
         case 4:
            if (!var2) {
               this.eI = ((a)this).b(3076, bH[this.bD] >= 0 ? ((a)this).c(3084 + bH[this.bD]) : null);
            }
            break;
         case 5:
            if (!var2) {
               if (this.dB) {
                  this.dD = ((a)this).b(18433, bH[this.bD] >= 0 ? ((a)this).c(18435 + bH[this.bD]) : null);
                  ((a)this).g(18432);
               } else {
                  this.dD = ((a)this).b(4097, bH[this.bD] >= 0 ? ((a)this).c(4099 + bH[this.bD]) : null);
                  ((a)this).g(4096);
               }

               if (this.dC) {
                  dE = ((a)this).b(16385, bH[this.bD] >= 0 ? ((a)this).c(16387 + bH[this.bD]) : null);
                  ((a)this).g(16384);
               } else {
                  dE = ((a)this).b(17409, bH[this.bD] >= 0 ? ((a)this).c(17411 + bH[this.bD]) : null);
                  ((a)this).g(17408);
               }

               this.dF = ((a)this).b(15361, bH[this.bD] >= 0 ? ((a)this).c(15363 + bH[this.bD]) : null);
               ((a)this).g(15360);
            }
            break;
         case 6:
            if (!var2) {
               this.bO = ((a)this).b(5125, bH[this.bD] >= 0 ? ((a)this).c(5142 + bH[this.bD]) : null);
               this.di = ((a)this).b(5124, bH[this.bD] >= 0 ? ((a)this).c(5132 + bH[this.bD]) : null);
               this.eN = ((a)this).b(6146, bH[this.bD] >= 0 ? ((a)this).c(6150 + bH[this.bD]) : null);
            }
            break;
         case 7:
            if (!var2) {
               this.dr = ((a)this).b(6147, bH[this.bD] >= 0 ? ((a)this).c(6153 + bH[this.bD]) : null);
               this.fm = ((a)this).b(5123, bH[this.bD] >= 0 ? ((a)this).c(5129 + bH[this.bD]) : null);
            }
            break;
         case 8:
            if (!var2) {
               this.cK = ((a)this).b(2052, bH[this.bD] >= 0 ? ((a)this).c(2062 + bH[this.bD]) : null);
               cx = ((a)this).b(2053, bH[this.bD] >= 0 ? ((a)this).c(2065 + bH[this.bD]) : null);
            }
            break;
         case 9:
            if (!var2) {
               this.bY = ((a)this).b(3077, bH[this.bD] >= 0 ? ((a)this).c(3087 + bH[this.bD]) : null);
               this.cf = ((a)this).b(3075, bH[this.bD] >= 0 ? ((a)this).c(3081 + bH[this.bD]) : null);
               this.bI = ((a)this).b(7169, (byte[])null);
               ((a)this).a(137, 7168, 31);
            }
      }

      if (this.v == 10 && !var2 || var2) {
         this.bs = 0;
         if (!var2) {
            this.iN.a(1000);
         }

         this.hO = 0;

         while(this.bx-- > 0) {
            int var11 = this.m(10);
            int var14 = this.m(16);
            int var15 = 0;
            this.bt = new int[var14];
            this.bu = new int[var14];
            int var16 = 0;

            for(int var17 = 0; var17 < var14; ++var17) {
               for(var15 += this.m(this.bA); var15 >= iZ; ++var16) {
                  var15 -= iZ;
               }

               this.bt[var17] = var15;
               this.bu[var17] = var16;
            }

            this.d(var11, var14);
         }

         for(int var12 = this.fn; var12 >= 0; --var12) {
            if (fq[var12]) {
               this.e(this.fr[var12] / 22, this.fs[var12] / 22);
            }
         }

         this.jb = null;
         this.q();
         this.ab();
         ((a)this).a((DataInputStream)null);
      }

      ++this.v;
   }

   private void q() {
      short[] var1 = new short[256];
      int var2 = 0;

      for(int var3 = 0; var3 < this.bs; ++var3) {
         ((a)this).a(136, 3073, this.eJ[var3]);
         var2 += ((a)this).a((short[])var1, 136, 0);
      }

      this.iN.a(this.bs + var2, iW <= iX);

      for(int var7 = 0; var7 <= 7; ++var7) {
         for(int var4 = this.bs - 1; var4 >= 0; --var4) {
            if (eM[var4] == var7) {
               ((a)this).a(136, 3073, this.eJ[var4]);
               int var5 = ((a)this).a((short[])var1, 136, 0);

               for(int var6 = 0; var6 < var5; ++var6) {
                  this.iN.a(this.eI[var1[var6 * 4]], this.eK[var4] + var1[var6 * 4 + 1], this.eL[var4] + var1[var6 * 4 + 2], var1[var6 * 4 + 3]);
               }
            }
         }
      }

      this.eK = null;
      this.eL = null;
      this.eJ = null;
      eM = null;
   }

   private void c(boolean var1) {
      if (!var1) {
         this.R = this.m(10);
         hv = this.m(1) != 1;
         this.hw = hv;
         this.dB = this.m(1) == 1;
         this.dC = this.m(1) == 1;
         this.m(1);
         int var2 = this.m(16);
         this.ht = this.ht < var2 ? var2 : this.ht;
      }

   }

   private static int l(int var0) {
      int var1 = -1;

      int var10000;
      do {
         var10000 = var0 - 1;
         ++var1;
      } while(var10000 >> var1 > 0);

      return var1;
   }

   private void a(byte[] var1) {
      this.jb = var1;
      this.jc = 0;
      this.jd = 0;
      this.je = 0;
   }

   private int m(int var1) {
      int var2 = 0;

      int var4;
      for(int var3 = var1; var3 > 0; var3 -= var4) {
         if (this.je == 0) {
            this.jd = this.jb[this.jc++] & 255;
            this.je = 8;
         }

         var4 = Math.min(var3, this.je);
         var2 |= (this.jd >> 8 - this.je & ~(-1 << var4)) << var1 - var3;
         this.je -= var4;
      }

      return var2;
   }

   private void b(int var1, boolean var2) {
      for(int var3 = 0; var3 < var1; ++var3) {
         for(int var4 = 0; var4 < 1; ++var4) {
            if (this.m(1) == 1 && !var2) {
               short[] var10000 = this.iV;
               var10000[var3] = (short)(var10000[var3] | 1 << var4);
            }
         }
      }

      if (!var2) {
         this.iO = ((a)this).c(2058, bH[this.bD] >= 0 ? ((a)this).c(2068 + bH[this.bD]) : null);
      }

   }

   private void n(int var1) {
      ((a)this).a(0 + this.bN, 0 + bJ[var1]);
      this.bM[var1] = this.bM[this.bN];
      this.bK[var1] = this.bK[this.bN];
      this.bL[var1] = this.bL[this.bN];
      bJ[this.bN] = -1;
      if (this.bN >= 0) {
         --this.bN;
      }

   }

   private void o(int var1) {
      if (this.bP[bX] >= 0) {
         ((a)this).a(bX + 30, var1 + 30);
      }

      this.bP[var1] = this.bP[bX];
      bQ[var1] = bQ[bX];
      this.bR[var1] = this.bR[bX];
      this.bV[var1] = this.bV[bX];
      this.bU[var1] = this.bU[bX];
      bS[var1] = bS[bX];
      this.bT[var1] = this.bT[bX];
      this.bP[bX] = -1;
      if (bX > 0) {
         --bX;
      }

   }

   private void p(int var1) {
      if (this.dj[this.dq] >= 0) {
         ((a)this).a(this.dq + 60, var1 + 60);
      }

      this.dj[var1] = this.dj[this.dq];
      dm[var1] = dm[this.dq];
      dn[var1] = dn[this.dq];
      this.dl[var1] = this.dl[this.dq];
      this.dk[var1] = this.dk[this.dq];
      this.do[var1] = this.do[var1];
      this.dp[var1] = this.dp[var1];
      this.dj[this.dq] = -1;
      if (this.dq >= 0) {
         --this.dq;
      }

   }

   private void q(int var1) {
      if (this.fb[this.fa] >= 0) {
         ((a)this).a(this.fa + 116, var1 + 116);
      }

      this.fb[var1] = this.fb[this.fa];
      fe[var1] = fe[this.fa];
      this.ff[var1] = this.ff[this.fa];
      this.fc[var1] = this.fc[this.fa];
      fd[var1] = fd[this.fa];
      this.fi[var1] = this.fi[this.fa];
      this.fj[var1] = this.fj[this.fa];
      this.fb[this.fa] = -1;
      if (this.fa >= 0) {
         --this.fa;
      }

   }

   private void e(int var1, int var2) {
      this.c(var1 + 1, var2, 128);
      this.c(var1 - 1, var2 + 1, 128);
      this.c(var1 - 1, var2, 128);
      this.c(var1 + 1, var2 + 1, 128);
      this.c(var1, var2 + 1, 128);
      this.c(var1, var2, 128);
   }

   private void r(int var1) {
      int var2 = var1 << 2;
      int var3 = this.fH << 2;
      System.arraycopy(fz, var3, fz, var2, 4);
      System.arraycopy(fA, var3, fA, var2, 4);
      fE[var1] = fE[this.fH];
      fB[var1] = fB[this.fH];
      fC[var1] = fC[this.fH];
      fD[var1] = fD[this.fH];
      fF[var1] = fF[this.fH];
      fG[var1] = fG[this.fH];
      if (this.fH >= 0) {
         --this.fH;
      }

   }

   private void b(int var1, int var2, int var3, int var4) {
      if (var4 != 0 && (var3 != 0 || hs < this.ht)) {
         if (var3 == 1 || var3 == 2) {
            var4 <<= 3;
         }

         byte var5;
         byte var6;
         if (var4 > 60) {
            var5 = 18;
            var6 = 9;
         } else {
            var5 = 6;
            var6 = 3;
         }

         int var7 = -1;
         if (var3 == 3) {
            for(int var8 = this.eC; var8 >= 0; --var8) {
               if (a(iP - 88, iQ - 88, 528, 592, dU[var8] - this.ef[var8], this.dV[var8] - this.eg[var8], this.ef[var8] << 1, this.eg[var8])) {
                  ++var7;
                  if (var7 >= this.Q.length) {
                     var7 = this.Q.length - 1;
                     break;
                  }

                  this.Q[var7] = var8;
               }
            }

            if (var7 == -1) {
               return;
            }

            hm -= 256;
            if (hm <= 0) {
               hm = 0;
               this.W();
            }
         }

         int var13 = 0;
         boolean var9 = false;

         while(!var9) {
            this.O = P.nextInt();
            if (this.fH >= 18 && var4 > 0) {
               var9 = true;
               int[] var24 = fG;
               int var32 = this.fH - 1;
               var24[var32] += var4;
               var4 = 0;
            } else {
               ++this.fH;
               int var10 = this.fH << 2;
               int var11 = (this.O & 128) > 0 ? 1 : -1;
               int var12 = var1 + var11 * (this.O & 15);
               fz[var10++] = var12;
               fz[var10++] = var12;
               fz[var10++] = var12;
               fz[var10++] = var12;
               var10 -= 4;
               fB[this.fH] = var11 * (this.O & 7) << 8;
               var11 = (this.O & 256) > 0 ? 1 : -1;
               var12 = var2 + var11 * (this.O & 15) - 10;
               fA[var10++] = var12;
               fA[var10++] = var12;
               fA[var10++] = var12;
               fA[var10] = var12;
               fC[this.fH] = (this.O >> 3 & 7) << 8;
               fF[this.fH] = var3;
               fE[this.fH] = 0;
               if (var3 == 3) {
                  fD[this.fH] = this.Q[var13];
                  ++var13;
                  if (var13 > var7) {
                     var13 = 0;
                  }
               } else {
                  fD[this.fH] = -1;
               }

               if (var4 > 24) {
                  fG[this.fH] = var5;
                  var4 -= var5;
               } else {
                  fG[this.fH] = var6;
                  var4 -= var6;
               }

               if (var4 < 0) {
                  int[] var10000 = fG;
                  int var31 = this.fH;
                  var10000[var31] += var4;
                  var4 = 0;
                  var9 = true;
               }
            }
         }

      }
   }

   private void r() {
      this.gj = false;
      this.gf = -1;
      fS = false;
      this.aR = false;
      this.hx = false;
      this.W();
      this.gx = this.gb / 22;
      gy = this.gc / 22;
      this.hk = this.hn;
      this.hl = this.hk;
      iP = this.gb - 176 - ((hv ? 1 : -1) * 352 >> 2);
      iQ = this.gc - 350;
      this.aO = iP << 8;
      this.aP = iQ << 8;
      this.gK = -1;
      this.gL = -1;
      this.s(0);
      ((a)this).a(133, 1025, 4);
      ((a)this).a(this.fI, 135, 0, 0, 0, this.Q);
      this.hj = this.gc % 22;
      hi = this.gb % 22;
      gD = this.Q[2] >> 1;
      this.gE = this.Q[3];
      this.hh = this.gE / 22;
      this.hy = gD >> 1;
      this.hz = -(gD >> 1);
   }

   private void f(int var1, int var2) {
      if (super.a != 0) {
         this.gb += (!hv || super.a <= 0) && (hv || super.a >= 0) ? this.hz : this.hy - 1;
      }

      if (super.b < 0) {
         this.gc -= this.gE;
      } else {
         --this.gc;
      }

      int var5 = var1;
      int var6 = this.w();
      hi = this.gb - var1 * 22 << 8;
      if (hi <= 0) {
         var5 = var1 - 1;
         hi += 5632;
      } else if (hi >= 5632) {
         var5 = var1 + 1;
         hi -= 5632;
      }

      this.hj = this.gc - var6 * 22 << 8;
      if (super.a != 0) {
         this.gb -= (!hv || super.a <= 0) && (hv || super.a >= 0) ? this.hz : this.hy - 1;
      }

      if (super.b < 0) {
         this.gc += this.gE;
      } else {
         ++this.gc;
      }

      int var7 = (super.a > 0 ? super.a : -super.a) << 8;
      int var8 = (super.b > 0 ? super.b : -super.b) << 8;
      int var9 = var7;
      int var10 = var8;
      this.hD = true;
      hE = true;
      if (var7 > var8) {
         if (var7 > 5632) {
            var8 = (var8 * 22 << 8) / var7;
            var7 = 5632;
         }
      } else if (var8 > 5632) {
         var7 = (var7 * 22 << 8) / var8;
         var8 = 5632;
      }

      int var3;
      if ((!hv || super.a <= 0) && (hv || super.a >= 0)) {
         var3 = -var7;
      } else {
         var3 = var7;
      }

      int var4 = super.b > 0 ? var8 : -var8;
      int var11 = 0;
      int var12 = 0;
      this.hJ = 0;
      this.hK = 0;

      while(var11 < var9 || var12 < var10) {
         hi += var3;
         this.hj += var4;
         if (hi >= 5632) {
            hi -= 5632;
            ++var5;
         } else if (hi < 0) {
            hi += 5632;
            --var5;
         }

         if (this.hj >= 5632) {
            this.hj -= 5632;
            ++var6;
         } else if (this.hj < 0) {
            this.hj += 5632;
            --var6;
         }

         this.g(var5, var6);
         if ((this.h(var5, var6) & 32) == 0) {
            this.gL = -1;
            this.gK = -1;
         } else {
            this.iz = true;
            if (this.gK == -1) {
               for(int var13 = 0; var13 < this.db.length; ++var13) {
                  if (a(var1, var2, this.db[var13], this.dc[var13], this.dd[var13], de[var13])) {
                     if (dg[var13] < this.dh[var13] && this.dh[var13] > 0 && this.gL <= 0) {
                        this.gK = var13;
                        this.gL = 2000;
                        if (dg[0] < this.dh[var13]) {
                           gN = true;
                        }
                     } else {
                        this.gL = -1;
                        this.gK = -1;
                        this.iz = true;
                     }
                  }
               }
            }
         }

         if (this.hD) {
            this.hJ += var3;
            var11 += var7;
         } else {
            hi -= var3;
            var9 = var11;
            if ((this.h(var1, var2) & 1) != 0 && !this.hG) {
               this.hJ = 0;
               if ((!hv || super.a <= 0) && (hv || super.a >= 0)) {
                  this.gb = var1 * 22 + (gD >> 1);
               } else {
                  this.gb = (var1 + 1) * 22 - (gD >> 1);
               }
            }
         }

         if (hE) {
            this.hK += var4;
            var12 += var8;
         } else {
            this.hj -= var4;
            var10 = var12;
            if (super.b < 0 && this.go) {
               var6 += this.hh + 1;
            }
         }
      }

      this.gb += this.hJ >> 8;
      this.gc += this.hK >> 8;
      if (var11 > var9) {
         int var14 = var11 - var9 >> 8;
         this.gb -= var3 > 0 ? var14 : -var14;
      }

      if (var12 > var10) {
         int var15 = var12 - var10 >> 8;
         this.gc -= var4 > 0 ? var15 : -var15;
      }

      if (!this.hD) {
         if (hi < 0) {
            --var5;
         } else if (hi > 22) {
            ++var5;
         }
      }

      this.gx = var5;
      gy = var6;
   }

   private boolean s() {
      int var1 = (!hv || this.hB != 22) && (hv || this.hB != 23) ? -1 : 1;
      byte var2 = 0;
      if (this.gm == 1) {
         var2 = 1;
      }

      int var3 = eR[ge] + (var1 < 0 ? this.eV[ge] - 1 : 0);
      int var4 = gy;
      int var5 = this.eW[ge];
      if (this.hB == 23 && var5 <= this.hh) {
         var5 = this.hh + 1;
      }

      for(int var6 = 0; var6 < var5; ++var6) {
         if ((this.h(var3 + var1 + var1, var4 - var6) & 1) != 0) {
            return false;
         }

         if (this.hB == 23 && ((this.h(var3 + var1 + var1 + var1, var4 - var6) & 1) != 0 || (this.h(var3 + var1 + var1 + var1 + var1, var4 - var6) & 1) != 0)) {
            return false;
         }

         if ((this.h(var3 + var1 * (this.eV[ge] + var2), var4 - var6) & 1) != 0) {
            var2 = 0;
         }
      }

      if (this.hB == 23 && (this.h(this.gx + var1, var4) & 1) != 0) {
         return false;
      } else {
         for(int var8 = 0; var8 < this.eV[ge]; ++var8) {
            for(int var7 = 0; var7 < this.eW[ge]; ++var7) {
               this.c(eR[ge] + var8, var4 - var7, 1);
               this.c(eR[ge] + var8, var4 - var7, 512);
               if (eX[ge]) {
                  this.c(eR[ge] + var8, var4 - var7, 8);
               }
            }
         }

         int[] var10000 = eR;
         int var10001 = ge;
         var10000[var10001] += var1 > 0 ? 1 + var2 : -(1 + var2);

         for(int var9 = 0; var9 < this.eV[ge]; ++var9) {
            for(int var10 = 0; var10 < this.eW[ge]; ++var10) {
               this.b(eR[ge] + var9, var4 - var10, 1);
               this.b(eR[ge] + var9, var4 - var10, 512);
               if (eX[ge]) {
                  this.b(var3 + var9 + var2 + this.eV[ge] * var1, var4 - var10, 8);
               }
            }
         }

         this.hH = true;
         ((a)this).a(111 + ge, 6144, this.eO[ge] + (3 << var2));
         return true;
      }
   }

   private void g(int var1, int var2) {
      boolean var3 = hv && super.a > 0 || !hv && super.a < 0;
      if ((this.h(var1, var2) & 1024) != 0) {
         this.fZ = var1 * 22;
         this.ga = var2 * 22;
         this.hw = hv;
      }

      if ((this.h(var1, var2) & 256) != 0) {
         int var4;
         for(var4 = var2; (this.h(var1, var4) & 256) != 0; --var4) {
         }

         ++var4;

         for(int var5 = 0; var5 < this.cY.length; ++var5) {
            if (this.cZ[var5] == var1 && da[var5] == var4) {
               for(int var6 = 0; var6 < cW.length; ++var6) {
                  if (this.cT[var6] == this.cY[var5]) {
                     cW[var6] = !cW[var6];
                  }
               }
               break;
            }
         }

         while((this.h(var1, var4) & 256) != 0) {
            this.c(var1, var4, 256);
            ++var4;
         }
      }

      if ((this.h(var1, var2) & 4) != 0) {
         int var15 = var2;

         for(int var22 = 0; (this.h(var1, var2 - var22) & 4) != 0; ++var22) {
            --var15;
            this.c(var1, var2 - var22, 4);
         }

         int var23 = 1;
         ++var15;

         while((this.h(var1, var2 + var23) & 4) != 0) {
            this.c(var1, var2 + var23, 4);
            ++var23;
         }

         int var26 = -1;

         for(int var7 = 0; var7 < this.eD.length; ++var7) {
            if (this.eD[var7] == var1 && this.eE[var7] == var15) {
               var26 = var7;
               break;
            }
         }

         for(int var29 = 0; var29 <= this.eC; ++var29) {
            ed[var29] = ee[var29];
            if (this.eF[this.dZ[var29] + var26 * 15] != 0) {
               dW[var29] = this.eF[this.dZ[var29] + var26 * 15] * 22;
               dX[var29] = this.eG[this.dZ[var29] + var26 * 15] * 22;
               et[var29] = this.eH[this.dZ[var29] + var26 * 15];
               if (!a(iP - 88, iQ - 88, 528, 592, dU[var29] - this.ef[var29], this.dV[var29] - this.eg[var29], this.ef[var29] << 1, this.eg[var29])) {
                  el[var29] = eo[var29];
                  dU[var29] = dW[var29];
                  this.dV[var29] = dX[var29];
                  this.c(this.ea[var29], this.eb[var29] - 1, 2);
                  this.ea[var29] = dU[var29] / 22;
                  this.eb[var29] = this.dV[var29] / 22;
                  this.b(this.ea[var29], this.eb[var29] - 1, 2);
                  switch (this.dR[var29]) {
                     case 1:
                        this.i(0, var29);
                        break;
                     case 2:
                        this.i(0, var29);
                        break;
                     case 3:
                        this.i(0, var29);
                  }
               }
            }
         }
      }

      int var17 = 0;
      this.hF = false;

      for(int var24 = this.gE; var24 > 0; var24 -= 22) {
         if (var2 < iX) {
            if (var2 - var17 < 0 || var2 - var17 >= iX) {
               this.hD = false;
               break;
            }

            if (var24 > 0) {
               if (this.hD && var1 >= 0) {
                  this.hD = (this.h(var1, var2 - var17) & 1) == 0;
               } else {
                  this.hD = false;
               }

               if (!this.hD) {
                  if (this.hB != 22 && this.gu && (this.h(var1, var2 - var17) & 512) != 0) {
                     int var27 = hv ? 1 : -1;

                     int var30;
                     for(var30 = 0; (this.h(var1 + var30, var2) & 512) != 0 && !hv; var30 += var27) {
                     }

                     var30 += hv ? 0 : 1;

                     for(int var8 = eY; var8 >= 0; --var8) {
                        if (eR[var8] == var1 + var30 && this.eS[var8] == var2 + 1) {
                           this.hG = true;
                           this.gb = var1 * 22 + (!hv ? this.hy : this.hz);
                           this.s(21);
                           ge = var8;
                        }
                     }
                  }
                  break;
               }
            }

            if (var1 < 0 || var1 >= iW) {
               this.hD = false;
            }

            if (super.b >= 0) {
               ++var17;
            } else {
               --var17;
            }

            if (gr && var24 - 22 <= 0 && super.b == 0 && (this.h(var1, var2 - var17) & 16) == 0) {
               this.hD = false;
               this.s(26);
               ++this.gc;
            }
         }
      }

      int var25 = var1;
      if (super.a == 0 && super.b != 0) {
         var25 = var1 + (hv ? 1 : -1);
      }

      if (super.b >= 0) {
         var17 = this.hh;
         if (this.hj < 2816) {
            ++var17;
         }
      } else {
         var17 = 0;
      }

      int var28 = var2 - var17;
      int var32 = hv ? -1 : 1;
      if (this.hk > 0 && !this.gw && (this.h(var25, var28 - 1) & 1) == 0 && ((this.h(var25, var28) & 1) != 0 || this.gv) && (this.h(var25 + var32, var28) & 1) == 0 && (this.h(var25 + var32, var28 - 1) & 1) == 0 && (this.h(var25 + var32, var28 + this.hh) & 1) == 0 && super.b != 0 && (!this.go || this.gv) && !gs && !this.gz && J != 105) {
         if (this.gv && super.b < 0) {
            this.s(38);
            int var34 = 0;
            if ((this.h(var25, var2) & 1) == 0) {
               ++var34;
            }

            this.gc = (var2 + var34) * 22 + this.gE;
         } else if (this.hB != 40 && !this.go) {
            this.s(37);
            this.gc = (var2 - var17) * 22 + this.gE;
         }

         this.hK = 0;
         if (!hv) {
            ++var25;
         }

         this.gb = var25 * 22 + (hv ? -(gD >> 1) : gD >> 1);
         this.hJ = 0;
         hE = false;
         this.hD = false;
      } else {
         if (!this.hD && super.a != 0) {
            var17 = var3 ? -1 : 1;
         } else {
            var17 = 0;
         }

         int var33 = var2;
         int var9;
         if ((var9 = super.b > 0 ? var2 - this.hh : var2 + this.hh) < 0) {
            var9 = 0;
         }

         if (super.b != 0) {
            boolean var10 = false;

            for(int var11 = gD; var11 > 0; var11 -= 22) {
               if (var1 + var17 >= 0 && var1 + var17 < iW) {
                  if (hE) {
                     hE = (this.h(var1 + var17, var33) & 1) == 0;
                     if (((this.h(var1 + var17, var9) & 16) != 0 || (this.h(var1 + var17, var9) & 8192) != 0) && hC != 121 && this.hB != 38 && this.hk > 0) {
                        if ((this.h(var1 + var17, var9) & 8192) != 0 && hC != 24 && hC != 25 && !this.gq) {
                           this.s(120);
                           this.gc = (var9 + 1) * 22 + this.gE;
                           hE = false;
                           this.hK = 0;
                           this.gA = true;
                        } else if ((this.h(var1 + var17, var9) & 16) != 0) {
                           this.gc = (var9 + 1) * 22 + this.gE;
                           hE = false;
                           this.hK = 0;
                           this.s(45);
                        }
                     }
                  }

                  if (!hE && super.b > 0 && !gr && this.hB != 38) {
                     this.gc = var2 * 22;
                     this.hK = 0;
                     this.hF = true;
                     int var12 = var1;
                     if ((!hv || super.a <= 0) && (hv || super.a >= 0)) {
                        if (super.a != 0) {
                           var12 = var1 + 1;
                        }
                     } else {
                        var12 = var1 - 1;
                     }

                     if ((this.h(var12, var2) & 16384) != 0 && hC != 48) {
                        this.s(50);
                     } else if (this.hB != 77 && this.hB != 95 && this.hB != 108 && this.hB != 114 && this.hB != 115 && this.hB != 116 && this.hB != 60 && hC != 120 && hC != 121 && hC != 48) {
                        if (fS) {
                           this.t();
                        }

                        this.s(27);
                        if (this.hL >= 4) {
                           this.av = this.hL;
                        }
                     } else if (this.hB != 77 && this.hB != 60) {
                        if (this.hB == 95 && !var10) {
                           var10 = true;
                           this.b(this.gb, this.gc - this.gE + (this.gE >> 2), 3, fM[gX]);
                        }
                     } else {
                        this.gz = true;
                        this.av += 6;
                        this.ab();
                        this.y(2);
                     }
                  }

                  if (!hE && (hC == 24 || hC == 25) && super.b < 0) {
                     this.s(99);
                     break;
                  }

                  if (var33 < 0 || var33 >= iX) {
                     hE = false;
                  }

                  if (super.a == 0) {
                     break;
                  }
               }

               int var10000;
               if (var3) {
                  --var17;
                  var10000 = var17;
               } else {
                  ++var17;
                  var10000 = var17;
               }

               var17 = var10000;
            }
         }

         if (this.go && this.hB != 38) {
            var1 += hv ? 1 : -1;
            if ((this.h(var1, var33) & 8) == 0) {
               hE = false;
               this.gc = (var33 + (super.b < 0 ? 1 : 0)) * 22 + (super.b < 0 ? this.gE : 0);
               if (super.b >= 0 || (this.h(var1, var33) & 1) != 0) {
                  if (hC == 34) {
                     this.s(26);
                  } else {
                     this.s(33);
                  }

                  hE = false;
               }

               if (super.b < 0) {
                  this.gv = true;
               }
            }

            var1 = var1;
         }

         if (!this.hD && super.a != 0 && !this.hF && this.hB != 38 && !this.go && !this.gq) {
            if ((!hv || super.a <= 0 || hi << 8 <= 22 - (gD >> 1)) && (hv || super.a >= 0 || hi >> 8 >= gD >> 1)) {
               if (!hv && super.a > 0 && hi << 8 > 22 - (gD >> 1) || hv && super.a < 0 && hi >> 8 < gD >> 1) {
                  this.gb = (var1 + 1) * 22 - this.hz;
                  this.hG = true;
                  if ((this.h(var1, var33 + (super.b > 0 ? -1 : 1)) & 8) != 0 && (this.h(var1, var33 + (super.b > 0 ? -this.hh : this.hh)) & 8) != 0 && super.b != 0) {
                     this.s(33);
                  }
               }
            } else {
               this.gb = var1 * 22 - this.hy;
               this.hG = true;
               if ((this.h(var1, var33 + (super.b > 0 ? -1 : 1)) & 8) != 0 && (this.h(var1, var33 + (super.b > 0 ? -this.hh : this.hh)) & 8) != 0 && this.hB != 38 && super.b != 0) {
                  this.s(33);
               }
            }

            this.hJ = 0;
         }

         if (!this.hD && super.a != 0) {
            if (this.hB == 9) {
               this.s(0);
            } else if (this.hB == 51) {
               this.s(50);
            }
         }

         if (fS && (!this.hD || !hE)) {
            this.t();
         }

      }
   }

   private int h(int var1, int var2) {
      return var1 >= 0 && var1 < iW && var2 >= 0 && var2 < iX ? this.iV[var1 + iW * var2] : 65;
   }

   private void b(int var1, int var2, int var3) {
      if (var1 >= 0 && var1 < iW && var2 >= 0 && var2 < iX) {
         short[] var10000 = this.iV;
         int var10001 = var1 + iW * var2;
         var10000[var10001] = (short)(var10000[var10001] | var3);
      }
   }

   private void c(int var1, int var2, int var3) {
      if (var1 >= 0 && var1 < iW && var2 >= 0 && var2 < iX) {
         short[] var10000 = this.iV;
         int var10001 = var1 + iW * var2;
         var10000[var10001] = (short)(var10000[var10001] & ~var3);
      }
   }

   private void t() {
      if (this.dR[this.gf] == 1) {
         this.i(0, this.gf);
      } else if (this.dR[this.gf] == 2) {
         this.i(0, this.gf);
      } else if (this.dR[this.gf] == 3) {
         this.i(0, this.gf);
      }

      this.s(26);
      fS = false;
      this.hI = 0;
   }

   private void i(int var1, int var2) {
      this.ej[var2] = this.dR[var2] == 1 && (var1 == 13 || var1 == 17 || var1 == 23 || var1 == 12 || var1 == 15 || var1 == 16 || var1 == 14 || var1 == 21);
      this.ei[var2] = this.dR[var2] == 1 && (var1 == 19 || var1 == 18 || var1 == 26 || var1 == 20);
      if (this.dR[var2] == 1) {
         if (var1 != 5 && var1 != 6 && var1 != 16 && var1 != 15) {
            if (var1 != 8 && var1 != 9 && var1 != 10 && var1 != 24) {
               if (var1 != 2 && var1 != 7) {
                  if (var1 != 11 && var1 != 21 && var1 != 3) {
                     if (var1 == 1) {
                        ev[var2] = P.nextInt() & 511;
                     }

                     this.dT[var2] = -1;
                  } else {
                     this.dT[var2] = 3;
                  }
               } else {
                  this.dT[var2] = 2;
               }
            } else {
               this.dY[var2] = 0;
               this.dT[var2] = 1;
            }
         } else {
            this.dT[var2] = 0;
         }
      } else if (this.dR[var2] == 2) {
         if (var1 != 7 && var1 != 12 && var1 != 13) {
            this.dT[var2] = -1;
         } else {
            this.dY[var2] = 0;
            this.dT[var2] = 1;
         }

         if (var1 == 1) {
            ev[var2] = P.nextInt() & 511;
         }
      } else if (this.dR[var2] == 3) {
         if (var1 != 7 && var1 != 13 && var1 != 17 && var1 != 16) {
            this.dT[var2] = -1;
         } else {
            this.dY[var2] = 0;
            this.dT[var2] = 1;
         }

         if (var1 == 1) {
            ev[var2] = P.nextInt() & 511;
         }
      }

      if ((this.gf != -1 && var2 != this.gf || this.ay > 0) && !this.ei[var2] && var1 != 7 && var1 != 11) {
         switch (this.dR[var2]) {
            case 1:
               if (this.dS[var2] == 0 && var1 != 27) {
                  return;
               }

               if (var1 != 27) {
                  var1 = 0;
               }
               break;
            case 2:
               if ((this.dS[var2] == 0 || this.dS[var2] == 12 || this.dS[var2] == 10) && var1 != 14) {
                  return;
               }

               if (var1 != 14) {
                  var1 = 0;
               }
               break;
            case 3:
               if ((this.dS[var2] == 0 || this.dS[var2] == 12 || this.dS[var2] == 11) && var1 != 18) {
                  return;
               }

               if (var1 != 18) {
                  var1 = 0;
               }
         }
      }

      this.dS[var2] = var1;
      if (this.dR[var2] == 1) {
         if (this.dB) {
            ((a)this).a(85 + var2, 18432, var1);
         } else {
            ((a)this).a(85 + var2, 4096, var1);
         }
      } else if (this.dR[var2] == 2) {
         if (this.dC) {
            ((a)this).a(85 + var2, 16384, var1);
         } else {
            ((a)this).a(85 + var2, 17408, var1);
         }
      } else {
         if (this.dR[var2] == 3) {
            if (dN == var2 && this.dO != var2) {
               ((a)this).a(85 + var2, 13312, var1);
               return;
            }

            if (this.dO == var2) {
               ((a)this).a(85 + var2, 14336, var1);
               return;
            }

            ((a)this).a(85 + var2, 15360, var1);
         }

      }
   }

   private void u() {
      this.s(14);
      this.i(24, this.gf);
      this.b(dU[this.gf], this.dV[this.gf] - (this.eg[this.gf] >> 1), 1, this.en[this.gf]);
      el[this.gf] = -1;
      this.a(dU[this.gf] - (this.ef[this.gf] >> 1), this.dV[this.gf] - (this.eg[this.gf] >> 1), 22, !hv ? 2 : 0, false);
   }

   private void s(int var1) {
      this.fP = 0;
      this.fQ = 0;
      gd = 0;
      this.hB = var1;
      hg = 0;
      boolean var2 = false;
      if (var1 == 22 && hc) {
         var1 = 20;
      }

      if ((var1 == 5 || var1 == 8) && hc) {
         ++var1;
      } else if (var1 == 100 && hc) {
         ++var1;
      } else if (var1 == 38 && hc) {
         var1 = 39;
      } else if (var1 == 27 && hc) {
         var1 = 29;
      } else if (var1 == 3) {
         if (hc) {
            var1 = 4;
         }
      } else if (var1 == 97 && hc) {
         var1 = 98;
      }

      if (var1 != 14 && var1 != 88 && var1 != 90 && var1 != 89 && var1 != 91 && var1 != 108 && var1 != 109 && var1 != 114 && var1 != 116 && var1 != 115 && var1 != 113 && var1 != 93 && var1 != 92 && var1 != 12 && var1 != 13 && var1 != 117 && (this.dO != this.gf || this.gf >= 0 && this.dS[this.gf] != 16)) {
         fS = false;
         this.hI = 0;
         this.gf = -1;
         this.iz = true;
      }

      if (var1 != 31) {
         this.gn = false;
      } else {
         this.gn = true;
      }

      if (var1 == 0) {
         this.gw = false;
         if (this.gA) {
            var1 = 10;
         } else if (hc) {
            var1 = 1;
         }
      } else if (var1 == 31 && hc) {
         var1 = 32;
      } else if (var1 != 54 && var1 != 36 && var1 != 47) {
         this.gF = false;
         this.gw = false;
         this.fO = false;
      } else {
         this.gw = true;
         var2 = true;
         if (!this.go && !gr) {
            if (this.fO) {
               this.fO = false;
               this.gH = 0;
            }

            if (hc) {
               var1 = 72 + this.gH;
               if (this.gH < this.gP) {
                  ++this.gH;
               } else {
                  this.gF = false;
                  var1 = 77;
                  this.hB = 77;
                  this.fO = true;
               }
            } else {
               var1 += this.gH;
               if (this.gH < gO) {
                  ++this.gH;
               } else {
                  var1 = 60;
                  this.fO = true;
                  this.gF = false;
                  this.hB = 60;
               }
            }
         }
      }

      gi = var1 == 7 || var1 == 5 || var1 == 8 || var1 == 6 || var1 == 101 || var1 == 119 || var1 == 118 || var1 == 100 || var1 == 5;
      if (var1 == 67) {
         var2 = true;
         this.gq = true;
         if (hc) {
            var1 = 83 + this.gH;
            if (this.gH > 3 - (gQ < 3 ? 1 : 0)) {
               var1 = 83;
               this.gH = 0;
            } else if (this.gH == 2 - (gQ < 3 ? 1 : 0)) {
               var1 = 85;
            }
         } else {
            var1 = 67 + this.gH;
            if (this.gH >= 3 - (gQ < 3 ? 1 : 0)) {
               var1 = 67;
               this.gH = 0;
            } else if (this.gH == 2 - (gQ < 3 ? 1 : 0)) {
               var1 = 69;
            }
         }

         ++this.gH;
      } else {
         this.gq = false;
      }

      if (var1 == 91 || var1 == 92 || var1 == 93) {
         this.gq = true;
      }

      if (!this.gq && !this.gw) {
         this.gH = 0;
      }

      if (var1 != 35 && var1 != 34 && var1 != 36 && var1 != 33) {
         this.go = false;
         this.gv = false;
      } else {
         this.go = true;
      }

      gr = var1 == 45 || var1 == 47 || var1 == 46 || var1 == 119 || var1 == 118;
      if (var1 == 9) {
         this.gu = true;
         if (this.gA) {
            var1 = 11;
         }
      } else {
         this.gu = false;
      }

      if (var1 != 37 && var1 != 40) {
         gs = false;
         this.gv = false;
      } else {
         gs = true;
      }

      this.gt = var1 == 30;
      this.gl = var1 == 21 || var1 == 22 || var1 == 23 || var1 == 20;
      this.gp = var1 == 50 || var1 == 51;
      if (var1 != 15 && var1 != 17) {
         this.gk = false;
      } else {
         this.gk = true;
         if (hc) {
            ++var1;
         }
      }

      if (var2 && !gr && this.hk > 0) {
         int var3 = this.O & 1;
         this.y(3 + var3);
      }

      hC = var1;
      ((a)this).a(135, 28672, var1);
   }

   private boolean t(int var1) {
      return ((a)this).b(var1, M);
   }

   private int v() {
      return this.gb / 22;
   }

   private int w() {
      int var1;
      return (var1 = this.gc / 22) > iX ? iX : var1;
   }

   private void x() {
      int var1 = this.v();
      int var2 = (this.hj >> 8) + 1 >= 22 ? gy + 1 : gy;
      int var3 = this.gb - (gD >> 1);
      int var4 = this.gc;
      this.gz = gh;
      boolean var5 = this.gA;
      if (!this.gz) {
         this.gA = (this.h(var1, var2) & 8192) != 0 && hC != 99 && hC != 24 && hC != 25 && hC != 26;
         this.gz = (this.h(var1, var2) & 1) != 0;
         this.gB = (this.h(var1, var2 - 1) & 2048) != 0;
         gC = (this.h(var1, var2 - 1) & 4096) != 0;
      }

      if (this.gA && !var5) {
         if (this.gu) {
            this.gz = true;
            this.s(9);
         }
      } else if (!this.gA && var5 && this.gu) {
         this.s(9);
      }

      boolean var6 = ((a)this).b(135, M);
      gd += M;
      this.j(var1, var2);
      if (this.hB != 52 && this.hB != 53) {
         if (this.hB == 26) {
            super.b += this.hL;
            this.hM += M;
            if (this.hM > 200) {
               this.hM -= 200;
               this.hL += this.hL >= 8 ? 0 : 4;
            }
         } else {
            this.hM = 0;
            this.hL = 0;
         }

         if (super.b < 0 && this.hB != 60) {
            this.gz = false;
         }

         if (J != 105 && J != 108 && J != 101) {
            if (!fS && this.gf < 0 && this.ay < 0) {
               switch (this.t) {
                  case 1:
                     this.H();
                     break;
                  case 2:
                     this.K();
                  case 3:
                  case 4:
                  case 7:
                  case 8:
                  default:
                     break;
                  case 5:
                     this.J();
                     break;
                  case 6:
                     this.I();
               }
            }

            if (!fS && this.ay < 0) {
               var6 = this.f(var6);
               if (this.C) {
                  if (this.s == 23) {
                     this.hk = -1;
                  }

                  if (this.s == 16) {
                     this.D = !this.D;
                  }

                  if (this.s == 25) {
                     this.hk = this.hn;
                  }

                  if (this.s == 19) {
                     this.E = !this.E;
                  }
               }
            } else if (this.ay < 0) {
               this.A();
            }

            this.z();
            if (!this.gz && !this.gA && !this.gq && !gr && !gh && this.hB != 26 && this.hB != 99 && this.hB != 48 && (this.gH != 5 && this.gH != 6 && this.gH != this.gP || !hc) && !this.gt && var6) {
               this.e(var6);
            } else if (!var6) {
               this.d(var6);
            } else if (this.hB == 3 && !this.hx) {
               this.s(28);
            }

            if (this.hk <= 0 && this.gf < 0 && (!this.gl || hC == 21)) {
               if (!this.gz && hC != 26) {
                  this.s(26);
               } else if (this.gz && hC != 52 && hC != 53) {
                  this.s(52);
                  this.hk = 0;
               }
            }
         } else {
            this.g(var6);
         }

         this.f(var1, var2);
      } else if (this.hB == 52 && !var6 && J != 108) {
         this.a(I, I, 35, 35);
         J = 108;
         this.T = 0;
         this.U = 0;
      }

      if (!this.gw && !this.gq) {
         gG = 0;
      } else {
         gG += M;
      }

      if (this.D) {
         this.hk = this.hn;
      }

      this.B();
      if (hC == 9 && ((this.h(this.gx + (hv ? 1 : -1), gy + 2) & 16384) != 0 || (this.h(this.gx + (hv ? 1 : -1), gy + 3) & 16384) != 0)) {
         this.s(48);
      }

      this.a(this.gb, this.gc, 135, this.hu, hv);
      this.gJ -= M;
      if (this.gJ < 0 && gI != 0) {
         this.gJ = 0;
         gI = 0;
         this.iz = true;
      }

      this.C();
      this.y();
      this.L();
      this.M();
      this.N();
      this.O();
      this.P();
      this.Q();
      this.R();
      this.S();
      this.T();
      this.U();
      this.k(var3, var4);
      this.t(132);
      this.V();
   }

   private void y() {
      for(int var1 = this.bN; var1 >= 0; --var1) {
         if (bJ[var1] >= 0 && !this.t(bJ[var1] + 0)) {
            this.n(var1);
         }
      }

   }

   private void d(boolean var1) {
      if (this.hB == 31 && !var1) {
         for(int var2 = this.fn; var2 >= 0; --var2) {
            if (!fq[var2] && a(this.fr[var2], this.fs[var2], this.fo, this.fp, this.gb - this.hy, this.gc, gD, this.gE)) {
               this.fu[var2] += 4;
               this.s(31);
               ((a)this).a(121 + var2, 5120, this.fu[var2]);
               fq[var2] = true;
               this.e(this.gx, gy);
            }
         }
      }

      if (this.hB == 27 && !this.hx && !hc) {
         this.s(28);
      } else if (this.hB == 27 && this.hx) {
         this.s(3);
      } else if (this.hx && this.hB == 3) {
         this.s(3);
      } else if (this.hB == 38) {
         this.s(0);
      } else if (this.hB == 40) {
         this.s(26);
      } else if (hC == 121) {
         if ((this.h(this.gx, gy + 1) & 8192) != 0) {
            this.gA = true;
         }

         this.s(0);
      } else if (hC == 120) {
         this.gc += 22;
         this.s(26);
      } else if (this.hB != 47 && this.hB != 119 && this.hB != 118) {
         if (this.hB == 97) {
            this.s(3);
         } else if (this.hB == 88) {
            if (this.fT >= this.fR) {
               el[this.gf] = 1;
               this.s(89);
               this.b(dU[this.gf], this.dV[this.gf] - (this.eg[this.gf] >> 1), 2, this.en[this.gf] >> 1);
               this.i(10, this.gf);
            } else {
               this.s(90);
               this.i(0, this.gf);
            }

            fS = false;
            this.hI = 0;
         } else if (this.gw && this.gF) {
            hv = this.fW;
            this.s(54);
            gG = 0;
            this.gF = false;
         } else {
            if ((this.gz || !this.gF) && !fS) {
               if (this.hB == 23) {
                  this.s(21);
                  return;
               }

               if (this.hB == 36) {
                  this.s(33);
                  return;
               }

               if ((!this.hx || !this.gz) && (this.gz || this.gA && hC != 26 && hC != 25 && hC != 70 && !this.gq && hC != 24)) {
                  if (hC == 48) {
                     this.s(50);
                     return;
                  }

                  this.s(0);
                  return;
               }

               if (this.hB != 26 && this.gq) {
                  this.s(70);
                  return;
               }

               if ((!this.gA || hC == 70) && !this.gz && !gr) {
                  this.s(26);
               }
            } else {
               if (!fS) {
                  this.s(67);
                  hv = this.fW;
                  this.gF = false;
                  return;
               }

               fS = false;
               this.hI = 0;
               this.gF = false;
               if (this.fT >= this.fR) {
                  if (dN != this.gf) {
                     el[this.gf] = 1;
                     this.s(92);
                     this.b(dU[this.gf], this.dV[this.gf] - (this.eg[this.gf] >> 1), 1, this.en[this.gf]);
                     this.i(11, this.gf);
                     return;
                  }

                  if (this.dO != this.gf) {
                     this.s(109);
                     this.b(dU[this.gf], this.dV[this.gf] - (this.eg[this.gf] >> 1), 2, this.en[this.gf]);
                     this.b(dU[this.gf], this.dV[this.gf] - (this.eg[this.gf] >> 1), 1, this.en[this.gf]);
                     el[this.gf] = eo[this.gf];
                     if (this.bD >= 4) {
                        this.i(14, this.gf);
                        return;
                     }

                     this.i(15, this.gf);
                     return;
                  }

                  if (this.dO == this.gf) {
                     this.s(115);
                     el[this.gf] = eo[this.gf];
                     this.ek[this.gf] = hv;
                     this.b(dU[this.gf], this.dV[this.gf] - (this.eg[this.gf] >> 1), 2, this.en[this.gf]);
                     this.b(dU[this.gf], this.dV[this.gf] - (this.eg[this.gf] >> 1), 1, this.en[this.gf]);
                     this.i(14, this.gf);
                     ++this.dP;
                     if (this.dP >= 3) {
                        this.ez = true;
                     }

                     if (this.dP > 3) {
                        el[this.gf] = -1;
                        return;
                     }
                  }
               } else {
                  if (dN != this.gf) {
                     this.s(93);
                     this.i(0, this.gf);
                     return;
                  }

                  if (this.dO != this.gf) {
                     el[this.gf] = eo[this.gf];
                     this.i(0, this.gf);
                     this.s(110);
                     return;
                  }

                  if (this.dO == this.gf) {
                     this.s(116);
                     el[this.gf] = eo[this.gf];
                     this.ek[this.gf] = hv;
                     this.i(12, this.gf);
                     return;
                  }
               }
            }

         }
      } else {
         this.s(45);
      }
   }

   private void e(boolean var1) {
      if ((this.hB != 24 && this.hB != 25 && this.hB != 44 && this.hB != 38 || var1) && (this.hB == 24 || this.hB == 25 || this.hB == 44 || this.hB == 40 || this.hB == 38 || this.hB == 108 || this.hB == 114 || this.hB == 116 || this.hB == 115 || hC == 121 || hC == 120 || gs || this.go || gr)) {
         if ((this.hB == 47 || this.hB == 118 || this.hB == 119) && !var1) {
            this.s(45);
         } else {
            if (this.gz && this.hB != 24 && this.hB != 26) {
               this.s(0);
            }

         }
      } else {
         this.s(26);
      }
   }

   private void z() {
      if (this.t != 6 && this.hx) {
         this.hx = false;
         this.s(0);
      }

      if (this.t != 2 && this.t != 5) {
         if (this.hB == 9) {
            this.s(0);
         } else if (this.hB == 46) {
            this.s(45);
         } else if (this.gp && this.hB != 50) {
            this.s(50);
         }
      }

      if (this.t != 1 && hC == 35 || this.t != 6 && hC == 34) {
         this.s(33);
      }

      if ((this.t != 8 || hm <= 0) && this.hB == 94) {
         this.s(0);
         if (hm <= 0) {
            hm = 0;
         }

         this.W();
      }

      if (this.t == 8 && this.hB == 94) {
         hm -= 12;
      }

   }

   private boolean f(boolean var1) {
      switch (this.s) {
         case 1:
            this.G();
            break;
         case 2:
            this.D();
            break;
         case 3:
            this.bi = false;
            ((a)this).a(133, 1025, 2);
            ((a)this).a(134, 1025, 3);
            J = 106;
            break;
         case 5:
            this.E();
            break;
         case 6:
            this.F();
            break;
         case 8:
            var1 = this.h(var1);
            break;
         case 10:
         case 27:
            if (!this.hx && !this.gw) {
               ++this.fN;
               if (this.fN > 3) {
                  this.fN = 0;
               }

               hc = this.fN == 1;
               hd = this.fN == 2;
               this.he = this.fN == 3;
               if (this.hB == 0) {
                  this.s(0);
               }
            }
            break;
         case 29:
            if (this.aa == this.T) {
               this.af = this.aa >> 8;
               this.ag = this.ab >> 8;
               this.K = J;
               this.a(I, I, 35, 35);
               J = 102;
               ar = 4;
            }
      }

      return var1;
   }

   private void j(int var1, int var2) {
      if (!fS && (this.h(var1, var2) & 128) > 0) {
         for(int var3 = cw; var3 >= 0; --var3) {
            if (this.cm[var3] == var1 && cn[var3] == var2) {
               this.ct = this.co[var3];
               this.cu = this.co[var3];
               String var4 = ((a)this).e(this.ct);
               if (!this.aR && var4.charAt(0) == '@') {
                  this.aR = true;
                  this.aS = a.a((String)var4.substring(2, 3), (int)0) == 1;
                  this.aT = a.a((String)var4.substring(1, 2), (int)0);
                  ((a)this).a(131, 1027, this.aT);
               } else if (this.aR) {
                  int var7 = super.a;
                  int var6 = super.b;
                  this.t(131);
                  super.a = var7;
                  super.b = var6;
               } else {
                  J = 101;
                  this.a(95, 35, 35, 35);
                  if (J != 105) {
                     this.cv = this.cu + this.cp[var3];

                     for(int var5 = cw; var5 >= 0; --var5) {
                        if (this.co[var5] == this.ct) {
                           this.c(this.cm[var5], cn[var5], 128);
                        }
                     }

                     hY = new String[2];
                     this.n();
                  }
               }
            }
         }

      } else {
         this.aR = false;
      }
   }

   private void A() {
      boolean var1 = false;
      int var2 = super.a;
      int var3 = super.b;
      this.t(131);
      super.a = var2;
      super.b = var3;
      if (this.fT >= 0 && this.fT < this.fR) {
         switch (this.s) {
            case 1:
               if (this.fU == 0) {
                  var1 = true;
               }
               break;
            case 2:
               if (this.fU == 1) {
                  var1 = true;
               }
            case 3:
            case 4:
            case 7:
            default:
               break;
            case 5:
               if (this.fU == 3) {
                  var1 = true;
               }
               break;
            case 6:
               if (this.fU == 4) {
                  var1 = true;
               }
               break;
            case 8:
               if (this.fU == 2) {
                  var1 = true;
               }
         }

         if (var1) {
            int var4 = this.X();
            this.fU = var4;
            ++this.fT;
            ((a)this).a(131, 1027, fV[this.fU]);
            return;
         }

         if (this.s != 0 && this.s != 27 && this.s != 29 && this.s != 4 && this.s != 9) {
            this.fT = -1;
         }
      }

   }

   private void g(boolean var1) {
      if (J == 105) {
         if (!this.gz && !this.gq && this.hB != 24 && !this.gA && !gr && !gh) {
            if (this.hB == 37) {
               this.s(40);
               ++this.gc;
            } else {
               this.s(26);
            }
         }

         if (!var1 && this.hB != 26) {
            if (this.aY[this.ba + 1] != 0 || this.aZ[this.bb + 1] != 0 && this.dM >= 0) {
               if (this.aY[this.ba + 1] == 0) {
                  this.s(this.aY[this.ba]);
               } else {
                  ++this.ba;
                  this.s(this.aY[this.ba]);
               }
            } else {
               this.Y();
            }
         }

         if (this.s == 29 && this.aa == this.T && this.ab == this.U) {
            this.af = this.aa >> 8;
            this.ag = this.ab >> 8;
            this.K = J;
            J = 102;
            ar = 4;
            this.a(I, I, 35, 35);
         }
      }

   }

   private void B() {
      if (this.hk >= this.hl && !this.gj || this.gf >= 0 || gi || this.gl || this.gw || hC == 60 || hC == 77 || this.hk <= 0 || !this.gz || this.gb == this.fZ && this.gc == this.ga) {
         if (gr && this.hk < this.hl && !gi && !this.gw) {
            if (this.gg == hv) {
               this.s(118);
            } else {
               this.s(119);
            }
         } else if (this.gf >= 0) {
            this.hk = this.hl;
         }
      } else {
         this.gj = false;
         if (!this.hx && hC != 27 && hC != 28 && hC != 29) {
            if (this.hl - this.hk > 50) {
               hv = this.gg;
               this.s(7);
            } else if (hv == this.gg) {
               this.s(5);
            } else {
               this.s(100);
            }
         } else if (this.hx) {
            this.gj = false;
            if (hC != 97) {
               hv = this.gg;
               this.s(97);
            }
         }
      }

      this.hl = this.hk;
   }

   private void C() {
      if (this.gK != -1 && this.dh[this.gK] - dg[this.gK] <= 3 && this.gL > 0) {
         if (this.dh[this.gK] <= 0) {
            this.gL -= M;
            if (this.gL <= 0) {
               this.iz = true;
            }
         }

         this.gM -= M;
         if (this.gM < 0) {
            this.gM = 200 - this.gM;
            gN = !gN;
            this.iz = true;
         }
      }

   }

   private boolean h(boolean var1) {
      if (!this.gn && !this.gl && !this.gk && this.gz && this.gf < 0 && !this.gA) {
         if (this.hB != 0 && this.hB != 3) {
            if (this.gz && !hd && !this.he && (!hc || hm >= 0)) {
               short var3 = 150;
               if (hc && this.gH > this.gP || !hc && this.gH > gO) {
                  var3 = 600;
               }

               if (gG > var3) {
                  this.gF = true;
               }
            }
         } else {
            this.hx = false;
            var1 = true;
            if (hd && hm > gW + 1 << 2) {
               this.s(94);
            } else if (this.he && hm > 256 && this.fH < 10) {
               this.s(95);
               this.W();
            } else {
               hd = false;
               this.he = false;
               if (!hc || hm <= 0) {
                  this.W();
               }

               this.fW = hv;
               if (!hc || hm > 0) {
                  this.s(54);
               }
            }
         }
      } else if (this.gf >= 0 && el[this.gf] > 0) {
         if (this.dR[this.gf] == 1) {
            this.s(13);
            this.i(10, this.gf);
            this.b(dU[this.gf], this.dV[this.gf] - (this.eg[this.gf] >> 1), 0, this.en[this.gf]);
            el[this.gf] = -1;
         } else if (this.dR[this.gf] != 2) {
         }
      } else if (!this.gz && !this.gA && !this.go && !gr && hC != 120 && hC != 121 && !this.gw && this.hB != 37) {
         if (hc && hm <= 0 || hd || this.he) {
            this.W();
         }

         if (!this.gq) {
            this.fW = hv;
            this.s(67);
         } else {
            short var2 = 150;
            if (hc && this.gH > this.gP || !hc && this.gH > gO) {
               var2 = 600;
            }

            if (gG > var2) {
               this.gF = true;
            }
         }
      } else if (gr && !this.gw) {
         if (this.hB != 47) {
            this.W();
            this.s(47);
         }
      } else if (this.go && !this.gw) {
         this.W();
         this.s(36);
      } else if (hC == 21) {
         this.s(0);
      }

      return var1;
   }

   private void D() {
      if (this.gl && this.hB == 21) {
         if (hv) {
            this.s(23);
            this.gm = 0;
         } else {
            this.s(22);
            this.gm = 1;
         }

         if (!this.s()) {
            this.s(21);
         } else {
            this.y(3);
         }
      } else if (this.gf >= 0 && el[this.gf] > 0 && this.dR[this.gf] == 1 && this.hB != 14 && !this.go) {
         hv = false;
         this.ek[this.gf] = false;
         this.u();
      } else {
         if (hv && (this.gw || this.gq) && this.gf < 0 && !this.go) {
            short var1 = 150;
            if (hc && this.gH > this.gP || !hc && this.gH > gO) {
               var1 = 600;
            }

            if (gG > var1) {
               this.gF = true;
               this.fW = false;
               return;
            }
         } else if (this.go && !this.gw) {
            if (hv) {
               hv = false;
               this.s(44);
               return;
            }
         } else if (gs && !hv) {
            this.s(38);
         }

      }
   }

   private void E() {
      if (this.gl && this.hB == 21) {
         if (hv) {
            this.s(22);
            this.gm = 1;
         } else {
            this.s(23);
            this.gm = 0;
         }

         if (!this.s()) {
            this.s(21);
         } else {
            this.y(3);
         }
      } else if (this.gf >= 0 && el[this.gf] > 0 && this.dR[this.gf] == 1 && this.hB != 14 && !this.go) {
         hv = true;
         this.ek[this.gf] = true;
         this.u();
      } else {
         if (!hv && (this.gw || this.gq) && this.gf < 0 && !this.go && !gr) {
            short var1 = 150;
            if (hc && this.gH > this.gP || !hc && this.gH > gO) {
               var1 = 600;
            }

            if (gG > var1) {
               this.gF = true;
               this.fW = true;
               return;
            }
         } else if (this.go && !this.gw) {
            if (!hv) {
               hv = true;
               this.s(44);
               return;
            }
         } else if (gs && hv) {
            this.s(38);
         }

      }
   }

   private void F() {
      if (!this.gw && (this.hB == 0 || this.hB == 9) && this.gz) {
         for(int var1 = this.eC; var1 >= 0; --var1) {
            if ((this.gc == this.dV[var1] || this.gc + 1 == this.dV[var1]) && a(dU[var1] - (this.ef[var1] >> 1) - (gD >> 1), this.dV[var1], this.ef[var1] + gD, this.eg[var1], this.gb, this.gc, gD, this.gE)) {
               boolean var2 = true;

               for(int var3 = this.gx; var3 < this.ea[var1]; ++var3) {
                  var2 &= (this.h(var3, gy) & 1) == 0;
               }

               if ((this.dY[var1] <= 0 || this.dR[var1] == 3 && this.dS[var1] == 12) && var2) {
                  this.iz = true;
                  if (dN != var1 && this.dR[var1] == 1 && el[var1] > 0 && el[var1] < eo[var1] >> 1) {
                     this.gf = var1;
                     this.gb = dU[var1];
                     this.ek[var1] = hv;
                     super.a = 0;
                     this.s(12);
                     this.i(22, var1);
                     break;
                  }

                  if (this.dR[var1] != 2 || (el[var1] <= 0 || el[var1] >= eo[var1] >> 1) && this.dS[var1] != 12) {
                     if (this.dR[var1] != 3 || (el[var1] <= 0 || el[var1] >= eo[var1] >> 1) && (this.dS[var1] != 12 || dN == var1)) {
                        continue;
                     }

                     this.gf = var1;
                     if (this.dS[var1] == 12 && dN != var1) {
                        this.s(113);
                        this.b(dU[this.gf], this.dV[this.gf] - (this.eg[this.gf] >> 1), 0, this.en[this.gf] >> 1);
                        this.gb = dU[var1];
                        hv = this.ek[var1];
                        this.dY[var1] = 0;
                        el[var1] = -1;
                        this.i(16, var1);
                        break;
                     }

                     this.gb = dU[var1];
                     this.ek[var1] = hv;
                     super.a = 0;
                     this.hI = 1;
                     fS = true;
                     this.fT = 0;
                     this.fR = 3;
                     this.fU = this.X();
                     ((a)this).a(131, 1027, fV[this.fU]);
                     if (dN != var1 && this.dO != var1) {
                        this.s(91);
                        this.i(14, var1);
                     } else if (this.dO == var1) {
                        this.s(114);
                        this.i(13, var1);
                     } else if (dN == var1) {
                        this.s(108);
                        this.i(13, var1);
                     }

                     this.ek[var1] = !hv;
                     break;
                  }

                  this.gf = var1;
                  if (this.dS[var1] != 12 && this.dS[var1] != 10) {
                     this.gb = dU[var1];
                     this.ek[var1] = hv;
                     super.a = 0;
                     this.s(88);
                     this.hI = 1;
                     fS = true;
                     this.fR = 2;
                     this.fT = 0;
                     this.fU = this.X();
                     ((a)this).a(131, 1027, fV[this.fU]);
                     this.i(11, var1);
                     this.ek[var1] = !hv;
                     break;
                  }

                  this.s(117);
                  this.gb = dU[var1];
                  el[var1] = -1;
                  this.b(dU[this.gf], this.dV[this.gf] - (this.eg[this.gf] >> 1), 2, this.en[this.gf] >> 1);
                  this.i(13, var1);
                  break;
               }
            }
         }
      }

      if (gs) {
         this.s(40);
         ++this.gc;
      } else if (this.hB == 0) {
         if (hv) {
            for(int var4 = this.fn; var4 >= 0; --var4) {
               if (!fq[var4] && a(this.fr[var4], this.fs[var4], this.fo, this.fp, this.gb - this.hy, this.gc, gD, this.gE) && Math.abs(this.gc - this.fs[var4]) < 11) {
                  this.s(31);
                  this.gb = this.fr[var4] + (this.fo >> 1);
               }
            }
         }

         for(int var5 = this.cy; var5 >= 0; --var5) {
            if (hv && this.cB[var5] && a(this.gb - (gD >> 1), this.gc - this.gE, gD, this.gE, this.cz[var5] - 22, cA[var5], 44, 22)) {
               this.hP = var5;
               this.hQ = var5;
               if (!this.cE[var5]) {
                  this.s(15);
               } else {
                  this.s(17);
               }

               this.gb = this.cz[var5];
               this.cE[var5] = !this.cE[var5];
            }
         }
      }

      if (this.gz && !this.gp && !this.gl && !this.gk && !this.gn && this.gf < 0 && hC != 24 && hC != 48 && hC != 30) {
         this.hx = true;
         this.s(3);
      }

      if (this.gA) {
         this.s(26);
      }

   }

   private void G() {
      if (this.gf < 0) {
         if (this.hB == 21) {
            this.s(24);
            return;
         }

         if (hC == 120) {
            this.s(121);
            return;
         }

         if (!this.gt && hv && this.gB) {
            this.s(30);
            return;
         }

         if (!this.gt && !hv && gC) {
            this.s(30);
            return;
         }

         if (!this.gn && !this.gk && !this.go && !gr && !gs && (this.gz || this.gA) && !this.gl && this.gf < 0 && !this.gw) {
            if (this.hx) {
               this.hx = false;
               this.s(0);
               return;
            }

            if (this.hB != 24 && this.hB != 26 && this.hB != 3 && this.hB != 38 && this.hB != 30) {
               this.s(24);
               return;
            }
         } else {
            if (gs) {
               this.s(38);
               return;
            }

            if (this.hB == 24) {
               this.s(25);
            }
         }
      }

   }

   private void H() {
      if (this.go && this.hB == 33 && ((this.h(this.gx + (hv ? 1 : -1), gy - this.hh - 1) & 8) != 0 || (this.h(this.gx + (hv ? 1 : -1), gy - this.hh - 1) & 1) == 0)) {
         this.s(35);
      }

   }

   private void I() {
      if (this.go) {
         if (this.hB == 33) {
            if ((this.h(this.gx + (hv ? 1 : -1), gy + 1) & 8) != 0) {
               this.s(34);
               return;
            }

            this.s(26);
            return;
         }
      } else {
         if (gr) {
            this.s(26);
            return;
         }

         if (hC == 120) {
            this.s(26);
            this.gc += 22;
         }
      }

   }

   private void J() {
      if (!this.go && !gs && !this.gl && this.hB != 44 && this.hB != 22 && this.hB != 38) {
         if (gr && !gi && !this.gw) {
            if (this.hB != 46) {
               this.s(46);
            }

            hv = true;
            return;
         }

         if (this.hB != 0 && this.hB != 3) {
            if (this.hB == 50) {
               hv = true;
               if ((this.h(this.gx + 1, gy) & 1) == 0) {
                  this.s(51);
               }
            }
         } else {
            if (((this.h(this.gx + 1, gy - 1) & 1) != 0 || (this.h(this.gx + 1, gy) & 1) != 0 || (this.h(this.gx + 1, gy - 2) & 1) != 0) && (this.h(this.gx + 1, gy) & 512) == 0) {
               if ((this.h(this.gx + 1, gy) & 1) != 0) {
                  this.gb = (this.gx + 1) * 22 - (gD >> 1);
               }
            } else {
               if ((this.h(this.gx + 1, gy) & 512) != 0) {
                  int var1 = (this.h(this.gx, gy) & 512) != 0 ? -1 : 0;
                  this.gb = (this.gx + 1 + var1) * 22 - (gD >> 1);
               }

               this.s(9);
               this.hx = false;
            }

            hv = true;
         }

         if (this.hB == 9 || this.hB == 51) {
            hv = true;
         }
      }

   }

   private void K() {
      if (!this.go && !gs && !this.gl && this.hB != 44 && this.hB != 22 && this.hB != 38) {
         if (gr && !gi && !this.gw) {
            if (this.hB != 46) {
               this.s(46);
            }

            hv = false;
            return;
         }

         if (this.hB != 0 && this.hB != 3) {
            if (this.hB == 50) {
               hv = false;
               if ((this.h(this.gx - 1, gy) & 1) == 0) {
                  this.s(51);
               }
            }
         } else {
            hv = false;
            if (((this.h(this.gx - 1, gy) & 1) != 0 || (this.h(this.gx, gy) & 1) != 0 || (this.h(this.gx - 1, gy - 1) & 1) != 0 || (this.h(this.gx - 1, gy - 2) & 1) != 0) && (this.h(this.gx - 1, gy) & 512) == 0) {
               if ((this.h(this.gx - 1, gy) & 1) != 0 || (this.h(this.gx, gy) & 1) != 0 || (this.h(this.gx - 1, gy - 1) & 1) != 0 || (this.h(this.gx - 1, gy - 2) & 1) != 0) {
                  this.gb = (this.gx + ((this.h(this.gx, gy) & 1) != 0 ? 1 : 0)) * 22 + (gD >> 1);
               }
            } else {
               if ((this.h(this.gx - 1, gy) & 512) != 0) {
                  int var1 = (this.h(this.gx, gy) & 512) != 0 ? 1 : 0;
                  this.gb = (this.gx + var1) * 22 + (gD >> 1);
               }

               this.s(9);
               this.hx = false;
            }
         }

         if (this.hB == 9 || this.hB == 51) {
            hv = false;
         }
      }

   }

   private void L() {
      for(int var1 = this.fn; var1 >= 0; --var1) {
         if (this.fu[var1] >= 0) {
            int var2 = this.fr[var1] - iP;
            int var3 = this.fs[var1] - iQ;
            if (var2 + this.fo >= 0 && var3 + this.fp >= 0 && var2 - this.fo <= 352 && var3 - this.fp <= 416 && !this.t(var1 + 121) && ft[var1] != 0 && this.fu[var1] < 8 && this.fu[var1] >= 4) {
               int[] var10000 = this.fu;
               var10000[var1] += 4;
               ((a)this).a(121 + var1, 5120, this.fu[var1]);
               if (ft[var1] == -1) {
                  hf |= 1 << this.bD;
                  this.fx = 192;
                  ++this.hp;
                  J = 104;
                  this.fw = 10;
                  ((a)this).a(136, 1026, 0);
               } else if (ft[var1] == -2) {
                  hf |= 1 << this.bD << 10;
                  this.fx = 192;
                  ++this.hq;
                  J = 104;
                  this.fw = 9;
                  ((a)this).a(136, 1026, 1);
               } else if (ft[var1] != 0) {
                  this.b(this.fr[var1] + (this.fo >> 1), this.fs[var1] - this.fp - 10, this.fu[var1] - 8, ft[var1]);
               }
            }
         }
      }

   }

   private void M() {
      for(int var1 = this.fH; var1 >= 0; --var1) {
         int var2 = var1 << 2;
         int var3 = 12 * M;
         int var4 = fD[var1] < 0 ? this.gb : dU[fD[var1]];
         int var5 = fD[var1] < 0 ? this.gc : this.dV[fD[var1]];
         if (var4 < fz[var2] && fB[var1] > -4608) {
            int[] var8 = fB;
            var8[var1] -= var3;
         } else if (var4 > fz[var2] && fB[var1] < 4608) {
            int[] var10000 = fB;
            var10000[var1] += var3;
         } else {
            fB[var1] >>= 2;
         }

         if (var5 - (this.gE >> 1) + 11 < fA[var2] && fC[var1] > -4608) {
            int[] var11 = fC;
            var11[var1] -= var3;
         } else if (var5 - (this.gE >> 1) - 11 > fA[var2] && fC[var1] < 4608) {
            int[] var10 = fC;
            var10[var1] += var3;
         } else {
            int[] var9 = fC;
            var9[var1] -= fC[var1] >> 3;
         }

         if (a(fz[var2], fA[var2], var4 + this.hz, var5 - this.gE, gD, this.gE)) {
            if (fE[var1] > 75) {
               if (fF[var1] == 1) {
                  if (this.hk < this.hn && this.hk > 0 && J != 108) {
                     this.hk += fG[var1];
                     this.hl += fG[var1];
                     if (this.hk > this.hn) {
                        this.hk = this.hn;
                        this.hl = this.hn;
                     }
                  }
               } else if (fF[var1] == 2) {
                  hm += fG[var1];
                  if (hm > this.ho) {
                     hm = this.ho;
                  }
               } else if (fF[var1] == 0) {
                  this.hr += fG[var1];
                  hs += fG[var1];
                  if (hs > this.ht) {
                     this.hr += this.ht - hs;
                     hs = this.ht;
                  }
               } else if (fF[var1] == 3) {
                  int var6 = fD[var1];
                  byte var7 = this.dR[var6];
                  if (var6 != this.gf && (this.dR[var6] != 1 || this.dS[var6] != 22)) {
                     int[] var12 = el;
                     int var10001 = fD[var1];
                     var12[var10001] -= fG[var1];
                  }

                  fD[var1] = -1;
                  if (var6 != this.gf && el[var6] <= 0 && this.dT[var6] != 1 && (this.dR[var6] != 1 || this.dS[var6] != 22) && this.dT[var6] != 3) {
                     if (dN == var6) {
                        el[var6] = (eo[var6] >> 1) - 1;
                     } else {
                        el[var6] = -1;
                        if (!this.ej[var6] && !this.ei[var6]) {
                           if (var7 == 1) {
                              this.i(8, var6);
                              this.b(dU[var6], this.dV[var6] - (this.eg[var6] >> 1), 0, this.en[var6]);
                           } else if (var7 == 2) {
                              this.i(7, var6);
                              this.b(dU[var6], this.dV[var6] - (this.eg[var6] >> 1), 2, this.en[var6]);
                           } else if (var7 == 3) {
                              if (this.dS[var6] != 17) {
                                 this.i(7, var6);
                              }

                              this.b(dU[var6], this.dV[var6] - (this.eg[var6] >> 1), 0, this.en[var6]);
                           }
                        } else {
                           this.i(11, var6);
                        }
                     }
                  } else if (this.dR[var6] == 2 && this.dS[var6] == 12) {
                     el[var6] = 1;
                  }
               }

               this.r(var1);
            } else {
               int[] var13 = fE;
               var13[var1] += M;
            }
         }

         int[] var14 = fz;
         var14[var2] += fB[var1] >> 8;
         var14 = fA;
         var14[var2] += fC[var1] >> 8;
         System.arraycopy(fz, var2, fz, var2 + 1, 3);
         System.arraycopy(fA, var2, fA, var2 + 1, 3);
      }

   }

   private void N() {
      for(int var2 = ce + 10; var2 >= 10; --var2) {
         int var1 = var2 - 10;
         if (this.bZ[var1] >= 0) {
            int var3 = ca[var1] - iP;
            int var4 = cb[var1] - iQ;
            if (var3 + this.cd[var1] >= 0 && var4 + this.cc[var1] >= 0 && var3 - this.cd[var1] <= 352 && var4 - this.cc[var1] <= 416) {
               if (!this.t(var2)) {
                  this.bZ[var1] = -1;
               }

               int[] var10000 = ca;
               var10000[var1] += super.a;
               var10000 = cb;
               var10000[var1] += super.b;
            }
         }
      }

   }

   private void O() {
      for(int var2 = cl + 40; var2 >= 40; --var2) {
         int var1 = var2 - 40;
         if (this.cg[var1] >= 0) {
            int var3 = this.ch[var1] - iP;
            int var4 = ci[var1] - iQ;
            if (var3 + this.ck[var1] >= 0 && var4 + this.cj[var1] >= 0 && var3 - this.ck[var1] <= 352 && var4 - this.cj[var1] <= 416) {
               if (!this.t(var2)) {
                  this.cg[var1] = -1;
               }

               int[] var10000 = this.ch;
               var10000[var1] += super.a;
               var10000 = ci;
               var10000[var1] += super.b;
            }
         }
      }

   }

   private void P() {
      for(int var2 = bX + 30; var2 >= 30; --var2) {
         int var1 = var2 - 30;
         if (this.bP[var1] >= 0) {
            if (!this.t(var2) && this.bW[var1]) {
               this.bP[var1] = -1;
               this.o(var1);
            } else if ((this.bP[var1] & 1) == 0 && a(bS[var1], this.bT[var1], this.bV[var1], this.bU[var1], this.gb - this.hy, this.gc - this.gE, gD, this.gE)) {
               int var10002 = this.bP[var1]++;
               ((a)this).a(var2, 5122, this.bP[var1]);
            }

            int[] var10000 = bQ;
            var10000[var1] += super.a;
            var10000 = this.bR;
            var10000[var1] += super.b;
         }
      }

   }

   private void Q() {
      for(int var1 = this.cy; var1 >= 0; --var1) {
         int var2 = var1 + 106;
         int var3 = this.cB[var1] ? 4 : 0;
         boolean var4 = this.t(var2);
         int var5 = cF[var1];
         if (!this.cB[var1] && (this.gz && a(this.gb - (gD >> 1), this.gc - this.gE, gD, this.gE, this.cz[var1], cA[var1], 22, 22) || (this.h(this.cG[var1], cH[var1]) & 1) != 0)) {
            if (!this.cE[var1]) {
               this.cE[var1] = true;
               this.x(var1);
               this.hQ = var1;
            }
         } else if (!this.cB[var1] && this.cE[var1]) {
            this.cE[var1] = false;
            this.x(var1);
            this.hQ = var1;
         }

         if (!var4) {
            boolean var6 = false;
            if (!this.cE[var1]) {
               if (var5 == 1 + var3) {
                  cF[var1] = 2 + var3;
                  ((a)this).a(var2, 2050, cF[var1]);
                  var6 = true;
               }
            } else if (var5 == 3 + var3) {
               cF[var1] = 0 + var3;
               ((a)this).a(var2, 2050, cF[var1]);
               var6 = true;
            }

            if ((var5 == 3 + var3 || var5 == 1 + var3) && !var6 && this.hP >= 0) {
               this.x(this.hP);
               this.hP = -1;
            }
         }

         if (this.hQ >= 0 && this.hQ == var1) {
            this.hQ = -1;
            if (var5 != 0 + var3 && var5 != 3 + var3) {
               if (var5 == 2 + var3 || var5 == 1 + var3) {
                  cF[var1] = 3 + var3;
                  ((a)this).a(var2, 2050, cF[var1]);
               }
            } else {
               cF[var1] = 1 + var3;
               ((a)this).a(var2, 2050, cF[var1]);
            }
         }
      }

   }

   private void R() {
      for(int var1 = cJ; var1 >= 0; --var1) {
         int var2 = var1 + 100;
         boolean var3 = this.t(var2);
         int var4 = cU[var1] - (this.cV[var1] << 2);
         if (var3) {
            if (cW[var1]) {
               if (var4 == 2) {
                  cU[var1] = (this.cV[var1] << 2) + 3;
                  ((a)this).a(var2, 2049, cU[var1]);
               }
            } else if (var4 == 0) {
               cU[var1] = (this.cV[var1] << 2) + 1;
               ((a)this).a(var2, 2049, cU[var1]);
            }
         } else if (!cW[var1]) {
            if (var4 == 3) {
               cU[var1] = (this.cV[var1] << 2) + 0;
               ((a)this).a(var2, 2049, cU[var1]);
            } else if (var4 == 1) {
               cU[var1] = (this.cV[var1] << 2) + 2;
               ((a)this).a(var2, 2049, cU[var1]);

               for(int var7 = 0; var7 < this.cR[var1]; ++var7) {
                  for(int var8 = 0; var8 < cP[var1]; ++var8) {
                     this.b(cL[var1] + var8, cM[var1] - var7, 1);
                  }
               }
            }
         } else if (var4 == 1) {
            cU[var1] = (this.cV[var1] << 2) + 2;
            ((a)this).a(var2, 2049, cU[var1]);
         } else if (var4 == 3) {
            cU[var1] = (this.cV[var1] << 2) + 0;
            ((a)this).a(var2, 2049, cU[var1]);

            for(int var5 = 0; var5 < this.cR[var1]; ++var5) {
               for(int var6 = 0; var6 < cP[var1]; ++var6) {
                  this.c(cL[var1] + var6, cM[var1] - var5, 1);
               }
            }
         }
      }

   }

   private void S() {
      for(int var2 = this.dq + 60; var2 >= 60; --var2) {
         int var1 = var2 - 60;
         if (this.dj[var1] >= 0) {
            int var3 = dm[var1] - iP;
            int var4 = dn[var1] - iQ;
            if (var3 + this.dp[var1] >= 0 && var4 + this.do[var1] >= 0 && var3 - this.dp[var1] <= 352 && var4 - this.do[var1] <= 416) {
               boolean var5 = !this.t(var2);
               if (this.dl[var1] == 2) {
                  int[] var10000 = dm;
                  var10000[var1] -= super.a;
                  var10000 = dn;
                  var10000[var1] -= super.b;
               } else {
                  int[] var7 = dm;
                  var7[var1] += super.a;
                  var7 = dn;
                  var7[var1] += super.b;
               }

               if (!this.gw && !this.gq && hC != 30 || (this.dj[var1] & 1) != 0 || this.hu[2] == 0 && this.hu[7] == 0 || !a(this.hu[0], this.hu[1], this.hu[2], this.hu[3], dm[var1], dn[var1] - this.do[var1], this.dp[var1], this.do[var1]) && !a(this.hu[5], this.hu[6], this.hu[7], this.hu[8], dm[var1], dn[var1] - this.do[var1], this.dp[var1], this.do[var1])) {
                  if (var5 && (this.dj[var1] & 1) == 1) {
                     this.l(var1, 1);
                     this.p(var1);
                  }
               } else {
                  int var10002 = this.dj[var1]++;
                  ((a)this).a(var2, 5121, this.dj[var1]);
                  this.b(dm[var1], dn[var1] - (this.do[var1] >> 1), 1, 25);
               }
            }
         }
      }

   }

   private void T() {
      for(int var1 = eY; var1 >= 0; --var1) {
         if (this.hH) {
            this.hH = false;
         } else if (this.t(var1 + 111)) {
            int[] var10000 = this.eP;
            var10000[var1] += (!hv || this.hB != 22) && (hv || this.hB != 23) ? -super.a : super.a;
            var10000 = this.eQ;
            var10000[var1] += super.b;
         } else {
            ((a)this).a(var1 + 111, 6144, this.eO[var1]);
         }
      }

   }

   private void U() {
      for(int var1 = this.fa; var1 >= 0; --var1) {
         int var2 = fe[var1] - iP;
         int var3 = this.ff[var1] - iQ;
         if (var2 + fg[var1] >= 0 && var3 + this.fh[var1] >= 0 && var2 - fg[var1] <= 352 && var3 - this.fh[var1] <= 416) {
            for(int var4 = 0; var4 < this.hu.length; var4 += 5) {
               if ((this.fb[var1] & 1) == 0) {
                  if (!hd && this.hu[var4 + 3] != 0 && a(this.hu[var4], this.hu[var4 + 1], this.hu[var4 + 2], this.hu[var4 + 3], fe[var1], this.ff[var1] - this.fh[var1], fg[var1], this.fh[var1])) {
                     if (!((a)this).b(116 + var1, 5)) {
                        this.b(fe[var1], this.ff[var1] - (this.fh[var1] >> 1), 0, 50);
                        this.l(var1, 2);

                        for(int var5 = 1; var5 <= this.fj[var1]; ++var5) {
                           for(int var6 = 0; var6 < this.fi[var1]; ++var6) {
                              this.c(this.fc[var1] + var6, fd[var1] - var5, 1);
                           }
                        }

                        int var10002 = this.fb[var1]++;
                        ((a)this).a(var1 + 116, 2048, this.fb[var1]);
                        this.q(var1);
                     }

                     this.a(fe[var1] + (hv ? 0 : fg[var1]), this.hu[1] + (this.hu[3] >> 1), 28, !hv ? 2 : 0, false);
                  }
               } else {
                  ((a)this).b(116 + var1, M);
               }
            }
         }
      }

   }

   private void k(int var1, int var2) {
      for(int var4 = this.dA + 70; var4 >= 70; --var4) {
         int var3 = var4 - 70;
         if (this.ds[var3] >= 0) {
            boolean var5 = !this.t(var4);
            int[] var10000 = du;
            var10000[var3] += super.a;
            var10000 = this.dv;
            var10000[var3] += super.b;
            if (var5) {
               du[var3] = this.dw[var3];
               this.dv[var3] = this.dx[var3];
               ((a)this).a(var4, 6145, this.ds[var3]);
            }

            this.a(du[var3], this.dv[var3], var4, ex, true);
            if (this.gf < 0 && ex[2] > 0 && a(ex[0], ex[1], ex[2], ex[3], var1, var2 - this.gE, gD, this.gE)) {
               if (!this.ez) {
                  this.hk -= this.dt[var3] * M >> 2;
                  if (this.hk < 0) {
                     this.hk = 0;
                  }
               }

               this.hl = this.hk;
               if (!gi && !this.gl && !this.gw && hC != 52 && hC != 53 && hC != 60 && hC != 77 && this.gz) {
                  this.s(5);
               }
            }
         }
      }

   }

   private void V() {
      for(int var2 = this.eC + 85; var2 >= 85; --var2) {
         int var1 = var2 - 85;
         boolean var3 = false;
         if (this.dQ[var1] >= 0) {
            int var4 = this.dV[var1];
            int var5 = dU[var1];
            byte var6 = this.dR[var1];
            int var7 = this.dS[var1];
            this.c(this.ea[var1], this.eb[var1] - 1, 2);
            this.eq[var1] = var4 - this.eb[var1] * 22 << 8;
            this.ea[var1] = u(var1);
            int var8 = this.ea[var1];
            int var9 = (this.eq[var1] >> 8) + 1 >= 22 ? this.eb[var1] + 1 : this.eb[var1];
            int var10 = this.gb - var5;
            int var11 = this.gc - var4;
            int var12 = Math.abs(var10);
            this.dH = var12;
            int var13 = Math.abs(var11);
            eB = (this.h(var8, var9) & 1) != 0;
            if ((this.h(var8, var9) & 64) != 0 && this.dT[var1] != 1 && dU[var1] > 0) {
               el[var1] = -1;
               if (var6 == 1) {
                  this.i(8, var1);
                  this.b(dU[var1], this.dV[var1] - (this.eg[var1] >> 1), 0, this.en[var1]);
               } else if (var6 == 2) {
                  this.i(7, var1);
                  this.b(dU[var1], this.dV[var1] - (this.eg[var1] >> 1), 2, this.en[var1]);
               }
            }

            if (dU[var1] > -10 && this.dV[var1] > -10 && (a(iP - 88, iQ - 88, 528, 592, dU[var1] - this.ef[var1], this.dV[var1] - this.eg[var1], this.ef[var1] << 1, this.eg[var1]) || this.dM == var1 && J == 105 || this.dR[var1] == 1 && (this.dS[var1] == 11 || this.dS[var1] == 27 || this.dS[var1] == 8 || this.dS[var1] == 9 || this.dS[var1] == 10 || this.dS[var1] == 7) || this.dR[var1] == 2 && (this.dS[var1] == 8 || this.dS[var1] == 14 || this.dS[var1] == 7 || this.dS[var1] == 10 || this.dS[var1] == 9) || this.dR[var1] == 3 && (this.dS[var1] == 10 || this.dS[var1] == 18 || this.dS[var1] == 7 || this.dS[var1] == 13 || this.dS[var1] == 17 || this.dS[var1] == 8))) {
               boolean var14 = false;
               if (this.dY[var1] <= 500) {
                  var14 = !((a)this).b(var2, M - (this.dY[var1] >> 5));
               }

               if (this.dS[var1] == 11 && this.dR[var1] == 1 || this.dS[var1] == 8 && this.dR[var1] == 2 || this.dS[var1] == 10 && this.dR[var1] == 3) {
                  super.b += dK[var1];
                  int[] var10000 = this.dL;
                  var10000[var1] += M;
                  if (this.dL[var1] > 200) {
                     var10000 = this.dL;
                     var10000[var1] -= 200;
                     var10000 = dK;
                     var10000[var1] += dK[var1] >= 8 ? 0 : 4;
                  }
               } else {
                  this.dL[var1] = 0;
                  dK[var1] = 0;
               }

               if (J != 105 && this.dY[var1] <= 500) {
                  if (var14) {
                     if (J != 105) {
                        switch (var6) {
                           case 1:
                              if (var7 != 8 && var7 != 9 && var7 != 10) {
                                 if (!this.ej[var1] && !this.ei[var1]) {
                                    if (var12 < 66 && var13 < 22) {
                                       if (Math.abs(this.O & 3) == 3) {
                                          this.i(6, var1);
                                       } else {
                                          this.i(5, var1);
                                       }

                                       this.ek[var1] = var10 >= 0;
                                    } else if (var7 != 0 && var13 < 44 && (this.h(this.ea[var1] + (var10 > 0 ? ec[var1] : -ec[var1]), this.eb[var1] - 1) & 3) == 0 && (this.h(this.ea[var1] + (var10 > 0 ? ec[var1] + 1 : -(ec[var1] + 1)), this.eb[var1] - 1) & 3) == 0 && (this.h(this.ea[var1] + (var10 > 0 ? ec[var1] : -ec[var1]), this.eb[var1]) & 3) != 0 && var12 < 198) {
                                       if (ev[var1] < 0) {
                                          this.i(1, var1);
                                       } else {
                                          this.i(0, var1);
                                          int[] var36 = ev;
                                          var36[var1] -= M;
                                       }
                                    } else if (this.dS[var1] == 25) {
                                       this.i(1, var1);
                                    } else {
                                       if (this.dS[var1] == 27) {
                                          eB = true;
                                       }

                                       this.i(0, var1);
                                    }

                                    if (ew[var1] && this.dS[var1] == 1) {
                                       int var24;
                                       if ((var24 = dU[var1] - dW[var1]) > 88) {
                                          this.ek[var1] = false;
                                       } else if (var24 < 88) {
                                          this.ek[var1] = true;
                                       }
                                    }
                                 } else if (this.ej[var1]) {
                                    if (var7 != 16 && var7 != 15 && var11 > 0 && var11 < 44 && var12 < 22) {
                                       this.i(16, var1);
                                    } else if (var7 != 15 && var7 != 16 && var11 < 0 && var11 > -88 && var12 < 22) {
                                       this.i(15, var1);
                                    } else if (var11 < 0 && var7 != 12 && var7 != 15 && var7 != 16 && var7 != 21) {
                                       this.i(12, var1);
                                    } else if (var7 != 13 && var7 != 15 && var7 != 16 && var7 != 21) {
                                       this.i(13, var1);
                                    } else if (var7 != 21) {
                                       this.i(23, var1);
                                    }
                                 } else if (this.ei[var1] && (var7 == 20 || var7 == 19)) {
                                    this.i(26, var1);
                                 }
                              } else {
                                 if (this.dI < 25) {
                                    this.l(var1, 0);
                                 }

                                 this.w(var1);
                                 this.a(dU[var1], this.dV[var1], 26, 0, false);
                                 dU[var1] = -1000;
                                 this.dV[var1] = -1000;
                                 var5 = -1000;
                                 var4 = -1000;
                                 ++this.dJ;
                                 if (iM) {
                                    this.iz = true;
                                 }

                                 this.i(0, var1);
                              }
                              break;
                           case 2:
                              if (var7 != 7 && var7 != 12 && var7 != 13) {
                                 if (var7 != 12) {
                                    byte var22 = 0;
                                    if (this.dC) {
                                       var22 = 1;
                                    }

                                    if (this.dS[var1] == 10) {
                                       this.i(12, var1);
                                    } else if (var12 < 22 * (3 + var22) && var13 < 22) {
                                       if (Math.abs(this.O & 3) == 3) {
                                          this.i(6, var1);
                                       } else {
                                          this.i(5, var1);
                                       }

                                       this.ek[var1] = var10 >= 0;
                                    } else {
                                       if (this.dS[var1] == 27) {
                                          eB = true;
                                       }

                                       this.i(0, var1);
                                    }
                                 }
                              } else {
                                 if (this.dI < 25) {
                                    this.l(var1, 0);
                                 }

                                 this.w(var1);
                                 this.a(dU[var1], this.dV[var1], 26, 0, false);
                                 dU[var1] = -1000;
                                 this.dV[var1] = -1000;
                                 var5 = -1000;
                                 var4 = -1000;
                                 this.i(0, var1);
                                 ++this.dJ;
                                 if (iM) {
                                    this.iz = true;
                                 }
                              }

                              if (ew[var1] && this.dS[var1] == 1) {
                                 int var23;
                                 if ((var23 = dU[var1] - dW[var1]) > 88) {
                                    this.ek[var1] = false;
                                 } else if (var23 < 88) {
                                    this.ek[var1] = true;
                                 }
                              }
                              break;
                           case 3:
                              if ((var7 == 7 || var7 == 13 || var7 == 17) && dN != var1 && this.dO != var1 || dN == var1 && (var7 == 7 || var7 == 16) || this.dO == var1 && var7 == 16) {
                                 if (dN == var1 && var7 == 7 || this.dO == var1) {
                                    if (this.dO != var1) {
                                       this.ct = 266;
                                       this.cu = 266;
                                       this.cv = 274;
                                    } else {
                                       this.ct = 243;
                                       this.cu = 243;
                                       this.cv = 245;
                                    }

                                    this.a(95, 35, 35, 35);
                                    J = 101;
                                    this.n();
                                 }

                                 if (this.dI < 25) {
                                    this.l(var1, 0);
                                 }

                                 this.w(var1);
                                 if (dN != var1) {
                                    this.a(dU[var1], this.dV[var1], 26, 0, false);
                                 }

                                 dU[var1] = -1000;
                                 this.dV[var1] = -1000;
                                 var5 = -1000;
                                 var4 = -1000;
                                 this.i(0, var1);
                                 ++this.dJ;
                                 if (iM) {
                                    this.iz = true;
                                 }
                              } else if (dN == var1 && this.dO != var1 && this.dS[var1] == 15) {
                                 this.i(16, var1);
                              }

                              if (dN != var1 || this.dO == var1 || this.dS[var1] != 16) {
                                 if (var7 == 11 && dN != var1) {
                                    this.i(12, var1);
                                 } else if (var7 == 16 && dN != var1 && this.dO != var1) {
                                    this.i(17, var1);
                                    el[var1] = -1;
                                 } else if (var7 == 12 && dN != var1) {
                                    this.b(dU[var1], this.dV[var1] - (this.eg[var1] >> 1), 1, this.en[var1]);
                                    this.i(13, var1);
                                    el[var1] = -1;
                                 } else if (var12 < 22 * (3 + (dN == var1 ? 1 : 0)) && var13 < 22 && this.gf < 0) {
                                    if (Math.abs(this.O & 3) == 3) {
                                       if (dN == var1 && (this.O & 1) != 0) {
                                          this.i(12, var1);
                                       } else {
                                          this.i(6, var1);
                                       }
                                    } else {
                                       this.i(3, var1);
                                    }

                                    if (!fS) {
                                       this.ek[var1] = var10 >= 11;
                                    }
                                 } else if (var7 != 0 && this.gf != var1) {
                                    super.a = 0;
                                    super.b = 0;
                                    this.i(0, var1);
                                 }

                                 if (ew[var1] && this.dS[var1] == 1) {
                                    int var21;
                                    if ((var21 = dU[var1] - dW[var1]) > 88) {
                                       this.ek[var1] = false;
                                    } else if (var21 < 88) {
                                       this.ek[var1] = true;
                                    }
                                 }

                                 if (this.dO == var1 && var7 == 14 && this.dP >= 3) {
                                    this.i(16, var1);
                                 } else if (this.dO == var1 && var7 == 14 && this.dP < 3) {
                                    this.i(17, var1);
                                    this.ek[var1] = !this.ek[var1];
                                 }
                              }
                        }
                     }
                  } else if (J != 105) {
                     switch (var6) {
                        case 1:
                           if (var7 == 1) {
                              if (var10 > 22 && !this.ek[var1]) {
                                 this.ek[var1] = true;
                              } else if (var10 < -22 && this.ek[var1]) {
                                 this.ek[var1] = false;
                              }

                              if (var12 < 66 && var13 < 22) {
                                 this.i(6, var1);
                                 this.ek[var1] = var10 >= 0;
                              } else if (var12 < 44 && var13 > 22 && var13 < 176 && this.go && !this.dB || var12 < 88 && var13 > 22 && var13 < 44 && gr && !this.dB || var11 > 0 && var13 < 44 && var12 < 66 && this.hB != 37 && this.hB != 38 && !gr && !gs && this.hB != 38) {
                                 this.i(3, var1);
                              }
                           } else if (this.ej[var1]) {
                              if (var7 != 16 && var7 != 21 && var11 > 0 && var11 < 44 && var12 < 22) {
                                 this.i(16, var1);
                              } else if (var7 != 15 && var7 != 21 && var11 < 0 && var11 > -88 && var12 < 22) {
                                 this.i(15, var1);
                              } else if (var11 < 0 && var7 != 12 && var7 != 15 && var7 != 16 && var7 != 21) {
                                 this.i(12, var1);
                              } else if (var7 != 13 && var7 != 15 && var7 != 21 && var7 != 16 && var11 > 0) {
                                 this.i(13, var1);
                              } else if (var7 == 21 && eB) {
                                 this.i(0, var1);
                              }
                           } else if (!this.ei[var1]) {
                              if ((this.h(this.ea[var1], this.eb[var1] - 1) & 512) != 0 && this.dS[var1] != 8) {
                                 this.ek[var1] = !hv;
                                 el[var1] = -1;
                                 this.i(8, var1);
                                 this.b(dU[var1], this.dV[var1] - (this.eg[var1] >> 1), 0, this.en[var1]);
                              } else if (var7 == 0 && var13 < 44 && (this.h(this.ea[var1] + (var10 > 0 ? ec[var1] : -ec[var1]), this.eb[var1] - 1) & 3) == 0 && (this.h(this.ea[var1] + (var10 > 0 ? ec[var1] + 1 : -(ec[var1] + 1)), this.eb[var1] - 1) & 3) == 0 && (this.h(this.ea[var1] + (var10 > 0 ? ec[var1] : -ec[var1]), this.eb[var1]) & 3) != 0 && (this.h(this.ea[var1] + (var10 > 0 ? ec[var1] + 1 : -(ec[var1] + 1)), this.eb[var1]) & 3) != 0 && var12 < 198) {
                                 if (ev[var1] < 0) {
                                    this.i(1, var1);
                                 } else {
                                    int[] var35 = ev;
                                    var35[var1] -= M;
                                 }
                              } else if (var7 == 0 && var11 <= 44 && var11 > 0 && this.gz && var12 < 66) {
                                 this.i(3, var1);
                              } else if (var7 == 21) {
                                 this.i(0, var1);
                              } else if (this.dS[var1] == 0 && var12 < 66 && var13 < 22) {
                                 if (Math.abs(this.O & 3) == 3) {
                                    this.i(6, var1);
                                 } else {
                                    this.i(5, var1);
                                 }

                                 this.ek[var1] = var10 >= 0;
                              }
                           } else {
                              if (var10 > 22 && var12 < 99 && this.dS[var1] != 19 && this.dS[var1] != 18 && (this.h(this.ea[var1] + 1, this.eb[var1] - this.eh[var1] - 1) & 16) != 0) {
                                 this.i(18, var1);
                                 this.ek[var1] = true;
                              } else if (var10 < -22 && var12 < 99 && this.dS[var1] != 19 && this.dS[var1] != 18 && (this.h(this.ea[var1] - 1, this.eb[var1] - this.eh[var1] - 1) & 16) != 0) {
                                 this.i(18, var1);
                                 this.ek[var1] = false;
                              }

                              if (this.dS[var1] != 19 && var12 < 66 && var13 < 22) {
                                 this.i(19, var1);
                                 this.ek[var1] = var10 >= 0;
                              }
                           }
                           break;
                        case 2:
                           byte var15 = 0;
                           if (this.dC) {
                              var15 = 1;
                           }

                           if (var7 != 1) {
                              if ((this.h(this.ea[var1], this.eb[var1] - 1) & 512) != 0 && this.dS[var1] != 7) {
                                 this.ek[var1] = !hv;
                                 el[var1] = -1;
                                 this.i(7, var1);
                                 this.b(dU[var1], this.dV[var1] - (this.eg[var1] >> 1), 2, this.en[var1]);
                              } else if (var7 == 0 && var13 < 44 && (this.h(this.ea[var1] + (var10 > 0 ? ec[var1] : -ec[var1]), this.eb[var1] - 1) & 3) == 0 && (this.h(this.ea[var1] + (var10 > 0 ? ec[var1] + 1 : -(ec[var1] + 1)), this.eb[var1] - 1) & 3) == 0 && (this.h(this.ea[var1] + (var10 > 0 ? ec[var1] : -ec[var1]), this.eb[var1]) & 3) != 0 && (this.h(this.ea[var1] + (var10 > 0 ? ec[var1] + 1 : -(ec[var1] + 1)), this.eb[var1]) & 3) != 0 && var12 < 198) {
                                 if (ev[var1] < 0) {
                                    this.i(1, var1);
                                 } else {
                                    int[] var34 = ev;
                                    var34[var1] -= M;
                                 }
                              } else if (this.dS[var1] == 0) {
                                 byte var16 = 0;
                                 if (this.dC) {
                                    var16 = 1;
                                 }

                                 if (var12 < 22 * (3 + var16) && var13 < 22) {
                                    if (Math.abs(this.O & 3) == 3) {
                                       this.i(6, var1);
                                    } else {
                                       this.i(5, var1);
                                    }

                                    this.ek[var1] = var10 >= 0;
                                 }
                              }
                           } else {
                              if (var10 > 22 && !this.ek[var1]) {
                                 this.ek[var1] = true;
                              } else if (var10 < -22 && this.ek[var1]) {
                                 this.ek[var1] = false;
                              }

                              if (var12 < 22 * (3 + var15) && var13 < 22) {
                                 this.i(6, var1);
                                 this.ek[var1] = var10 >= 0;
                              }
                           }
                           break;
                        case 3:
                           if (var7 != 12) {
                              if (var7 == 1) {
                                 if (var10 > 22 && !this.ek[var1]) {
                                    this.ek[var1] = true;
                                 } else if (var10 < -22 && this.ek[var1]) {
                                    this.ek[var1] = false;
                                 }

                                 if (var12 < 22 * (3 + (dN == var1 ? 1 : 0)) && var13 < 22) {
                                    this.i(6, var1);
                                    this.ek[var1] = var10 >= 0;
                                 }
                              } else if ((this.h(this.ea[var1], this.eb[var1] - 1) & 512) != 0 && this.dS[var1] != 7) {
                                 el[var1] = -1;
                                 this.b(dU[var1], this.dV[var1] - (this.eg[var1] >> 1), 0, this.en[var1]);
                                 this.i(7, var1);
                                 this.ek[var1] = !hv;
                              } else if (var7 == 0 && var13 < 44 && (this.h(this.ea[var1] + (var10 > 0 ? ec[var1] + 1 : -(ec[var1] + 1)), this.eb[var1] - 1) & 3) == 0 && (this.h(this.ea[var1] + (var10 > 0 ? ec[var1] + 1 : -(ec[var1] + 1)), this.eb[var1] - 1) & 3) == 0 && (this.h(this.ea[var1] + (var10 > 0 ? ec[var1] + 1 : -(ec[var1] + 1)), this.eb[var1]) & 3) != 0 && (this.h(this.ea[var1] + (var10 > 0 ? ec[var1] + 1 : -(ec[var1] + 1)), this.eb[var1]) & 3) != 0 && var12 < 198) {
                                 if (ev[var1] < 0) {
                                    this.i(1, var1);
                                 } else {
                                    int[] var33 = ev;
                                    var33[var1] -= M;
                                 }
                              }
                           }

                           if (var7 == 0 && var12 < 22 * (3 + (dN == var1 ? 1 : 0)) && var13 < 22 && this.gf < 0) {
                              if (Math.abs(this.O & 3) == 3) {
                                 if (dN == var1 && (this.O & 1) != 0) {
                                    this.i(12, var1);
                                 } else {
                                    this.i(6, var1);
                                 }
                              } else {
                                 this.i(3, var1);
                              }

                              if (!fS) {
                                 this.ek[var1] = var10 >= 11;
                              }
                           }
                     }
                  }
               } else if ((var1 == this.dM || this.dY[var1] > 0) && this.dY[var1] <= 0 && var14) {
                  if (this.aY[this.ba + 1] == 0 && this.aZ[this.bb] == 0) {
                     this.Y();
                  } else if (this.aZ[this.bb + 1] == 0) {
                     this.i(this.aZ[this.bb], var1);
                  } else {
                     ++this.bb;
                     this.i(this.aZ[this.bb], var1);
                  }
               }

               if (this.dY[var1] <= 500) {
                  this.d(this.ea[var1], this.eb[var1], var1);
               }

               if (!eB && !this.ej[var1] && !this.ei[var1] && this.dT[var1] != 1 && (this.dR[var1] == 1 && this.dS[var1] != 11 && this.dS[var1] != 27 && this.dS[var1] != 3 && this.dS[var1] != 11 && this.dS[var1] != 24 || this.dR[var1] == 2 && this.dS[var1] != 8 && this.dS[var1] != 14 || this.dR[var1] == 3 && this.dS[var1] != 10 && this.dS[var1] != 18) && this.dO != var1) {
                  switch (this.dR[var1]) {
                     case 1:
                        this.i(11, var1);
                        break;
                     case 2:
                        this.i(8, var1);
                        break;
                     case 3:
                        this.i(10, var1);
                  }
               }

               if (!ey && (this.dS[var1] == 1 || this.dS[var1] == 18 || this.dS[var1] == 1 || this.dS[var1] == 1)) {
                  switch (this.dR[var1]) {
                     case 1:
                        this.i(0, var1);
                        break;
                     case 2:
                        this.i(0, var1);
                        break;
                     case 3:
                        this.i(0, var1);
                  }
               }
            }

            if (J != 105 && dU[var1] < 0 && (ed[var1] > 0 || iM)) {
               int[] var37 = es;
               var37[var1] -= M;
               if (es[var1] <= 0 && this.bN < 9 && (Math.abs(dW[var1] - this.gb) > 44 || Math.abs(dX[var1] - this.gc) > 44)) {
                  if ((this.h(dW[var1] / 22, dX[var1] / 22 - 1) & 1) == 0 && (this.h(dW[var1] / 22, dX[var1] / 22 - 1) & 2) == 0) {
                     --ed[var1];
                     es[var1] = this.eu[var1];
                     this.ei[var1] = false;
                     dU[var1] = dW[var1];
                     this.dV[var1] = dX[var1];
                     el[var1] = eo[var1];
                     this.ea[var1] = dU[var1] / 22;
                     this.eb[var1] = this.dV[var1] / 22;
                     this.b(this.ea[var1], this.eb[var1] - 1, 2);
                     this.a(dU[var1], this.dV[var1], 25, 0, false);
                     switch (this.dR[var1]) {
                        case 1:
                           if (this.ei[var1]) {
                              this.i(26, var1);
                           } else {
                              this.i(27, var1);
                           }
                           break;
                        case 2:
                           this.i(14, var1);
                           break;
                        case 3:
                           this.i(18, var1);
                     }
                  } else {
                     es[var1] = 1500;
                  }
               }
            }

            this.a(var5, var4, var1 + 85, ex, this.ek[var1]);

            for(int var25 = 0; var25 < this.hu.length; var25 += 5) {
               if (this.hu[var25 + 2] != 0) {
                  int var19;
                  if (!hc && !hd) {
                     if (var25 == 0) {
                        var19 = this.fP;
                     } else {
                        var19 = this.fQ;
                     }
                  } else {
                     var19 = 0;
                  }

                  if (var19 < 2 && a(this.hu[var25], this.hu[var25 + 1], this.hu[var25 + 2], this.hu[var25 + 3], ex[0], ex[1], ex[2], ex[3])) {
                     int var27 = ex[0] + (this.ek[var1] ? ex[7] : 0);
                     int var17 = ex[1] + (ex[3] >> 1);
                     if (ex[1] < ex[3]) {
                        var17 = ex[3];
                     } else if (var17 > this.dV[var1]) {
                        var17 = this.dV[var1];
                     }

                     ++var19;
                     int var18 = hc ? fK[this.gH] << gR : fJ[this.gH] << gQ;
                     if (this.E) {
                        var18 = 10000;
                     }

                     if (hc) {
                        hm -= (fK[this.gH] << 1) + fK[this.gH];
                     }

                     if (hc && !this.gq && hg < 3 || !hc && !hd) {
                        int[] var40 = el;
                        var40[var1] -= var18;
                        if (!hc) {
                           if (!var3) {
                              this.y(3 + (this.O & 1));
                           }

                           if (var19 == 1) {
                              ++gI;
                           }
                        } else if (!var3) {
                           this.y(3 + (this.O & 1));
                        }

                        var3 = true;
                        this.iz = true;
                        this.gJ = 2000;
                     } else if (hd) {
                        int[] var39 = this.dY;
                        var39[var1] += (fL[gW] << 5) + M;
                     }

                     if (el[var1] <= 0 && this.dT[var1] != 1) {
                        el[var1] = -1;
                        if (!this.ej[var1] && !this.ei[var1]) {
                           if (eB) {
                              if (var6 == 1) {
                                 this.b(dU[var1], this.dV[var1] - (this.eg[var1] >> 1), 0, this.en[var1]);
                                 this.i(9, var1);
                              } else if (var6 == 2) {
                                 this.i(7, var1);
                                 this.b(dU[var1], this.dV[var1] - (this.eg[var1] >> 1), 2, this.en[var1]);
                              } else if (var6 == 3) {
                                 if (var7 == 12 && dN != var1) {
                                    this.i(13, var1);
                                    this.b(dU[var1], this.dV[var1] - (this.eg[var1] >> 1), 1, this.en[var1]);
                                 } else if (dN != var1 && this.dO != var1) {
                                    this.i(7, var1);
                                    this.b(dU[var1], this.dV[var1] - (this.eg[var1] >> 1), 0, this.en[var1]);
                                 } else {
                                    el[var1] = (eo[var1] >> 1) - 1;
                                 }
                              }
                           }
                        } else {
                           this.i(11, var1);
                        }

                        this.a(var27, var17, 0, !hv ? 2 : 0, true);
                     } else if (this.dT[var1] != 1 && this.dT[var1] != 3) {
                        if (this.dY[var1] <= 0) {
                           if (this.ej[var1]) {
                              this.i(17, var1);
                           } else if (this.ei[var1]) {
                              this.i(20, var1);
                           } else {
                              this.ek[var1] = var10 > 0;
                              if (var6 == 1) {
                                 if (this.gf == -1 && hC != 60 && hC != 77) {
                                    this.i(2, var1);
                                 } else {
                                    this.i(7, var1);
                                 }
                              } else if (var6 == 2) {
                                 if (this.gf == -1 && hC != 60 && hC != 77) {
                                    this.i(2, var1);
                                 } else {
                                    this.i(9, var1);
                                 }
                              } else if (var6 == 3) {
                                 if (var7 == 12 && dN != var1) {
                                    this.b(dU[var1], this.dV[var1] - (this.eg[var1] >> 1), 1, this.en[var1]);
                                    this.i(13, var1);
                                 } else if ((dN == var1 || this.gf == -1) && hC != 60 && hC != 77) {
                                    this.i(4, var1);
                                 } else {
                                    this.i(8, var1);
                                 }
                              }

                              if (!fS) {
                                 this.ek[var1] = dU[var1] - this.gb <= 0;
                              }
                           }
                        }

                        if ((!hc || hc && hg < 3) && !hd) {
                           ++hg;
                           this.a(var27, var17, 0, !hv ? 2 : 0, true);
                        }
                     }

                     if (!hc && !hd && this.gf != -1) {
                        this.hu[var25] = 0;
                        this.hu[var25 + 1] = 0;
                        this.hu[var25 + 2] = 0;
                        this.hu[var25 + 3] = 0;
                     }

                     if (var25 == 0) {
                        this.fP = var19;
                     } else {
                        this.fQ = var19;
                     }
                  }

                  if (var19 < 2 && a(this.hu[var25], this.hu[var25 + 1], this.hu[var25 + 2], this.hu[var25 + 3], ex[5], ex[6], ex[7], ex[8])) {
                     int var28 = ex[5] + (this.ek[var1] ? ex[7] : 0);
                     int var29 = this.hu[var25 + 1] + (this.hu[var25 + 3] >> 1);
                     ++var19;
                     int var30 = hc ? fK[this.gH] << gR : fJ[this.gH] << gQ;
                     if (this.E) {
                        var30 = 10000;
                     }

                     if (hc && hg < 3 || !hc && !hd) {
                        label1090: {
                           int[] var42 = el;
                           var42[var1] -= var30;
                           if (!hc) {
                              if (!var3) {
                                 this.y(3 + (this.O & 1));
                              }

                              if (var19 != 1) {
                                 break label1090;
                              }
                           } else if (!var3) {
                              this.y(3 + (this.O & 1));
                           }

                           ++gI;
                        }

                        this.iz = true;
                        var3 = true;
                        this.gJ = 2000;
                     } else if (hd) {
                        int[] var41 = this.dY;
                        var41[var1] += (fL[gW] << 5) + M;
                     }

                     if (el[var1] <= 0 && this.dT[var1] != 1) {
                        el[var1] = -1;
                        if (!this.ej[var1] && !this.ei[var1]) {
                           if (eB) {
                              if (var6 == 1) {
                                 this.i(8, var1);
                                 this.b(dU[var1], this.dV[var1] - (this.eg[var1] >> 1), 0, this.en[var1]);
                              } else if (var6 == 2) {
                                 this.i(7, var1);
                                 this.b(dU[var1], this.dV[var1] - (this.eg[var1] >> 1), 2, this.en[var1]);
                              } else if (var6 == 3) {
                                 if (var7 == 12 && dN != var1 && this.dO != var1) {
                                    this.b(dU[var1], this.dV[var1] - (this.eg[var1] >> 1), 1, this.en[var1]);
                                    this.i(13, var1);
                                 } else if (dN != var1 && this.dO != var1) {
                                    this.b(dU[var1], this.dV[var1] - (this.eg[var1] >> 1), 0, this.en[var1]);
                                    this.i(7, var1);
                                 } else {
                                    el[var1] = (eo[var1] >> 1) - 1;
                                 }
                              }
                           }
                        } else {
                           this.i(11, var1);
                        }

                        this.a(var28, var29, 0, !hv ? 2 : 0, true);
                     } else if (this.dT[var1] != 1 && this.dT[var1] != 3) {
                        if (this.dY[var1] <= 0) {
                           if (this.ej[var1]) {
                              this.i(17, var1);
                           } else if (this.ei[var1]) {
                              this.i(20, var1);
                           } else {
                              this.ek[var1] = var10 > 0;
                              if (var6 == 1) {
                                 if (this.gf == -1 && hC != 60 && hC != 77) {
                                    this.i(2, var1);
                                 } else {
                                    this.i(7, var1);
                                 }
                              } else if (var6 == 2) {
                                 if (this.gf == -1 && hC != 60 && hC != 77) {
                                    this.i(2, var1);
                                 } else {
                                    this.i(9, var1);
                                 }
                              } else if (var6 == 3) {
                                 if (this.gf == -1 && hC != 60 && hC != 77) {
                                    this.i(4, var1);
                                 } else {
                                    this.i(8, var1);
                                 }
                              }
                           }
                        }

                        if ((!hc || hc && hg < 3) && !hd) {
                           ++hg;
                           this.a(var28, var29, 0, !hv ? 2 : 0, true);
                        }
                     }

                     if (!hc && this.gf != -1) {
                        this.hu[var25] = 0;
                        this.hu[var25 + 1] = 0;
                        this.hu[var25 + 2] = 0;
                        this.hu[var25 + 3] = 0;
                     }

                     if (var25 == 0) {
                        this.fP = var19;
                     } else {
                        this.fQ = var19;
                     }
                  }
               }
            }

            if (ex[12] > 0 && a(this.gb - this.hy, this.gc - this.gE, gD, this.gE, ex[10], ex[11], ex[12], ex[13])) {
               int var26 = this.em[var1];
               if (this.dS[var1] == 6) {
                  var26 <<= 1;
               }

               if (dN != var1) {
                  var26 <<= 1;
               }

               if (dN != var1 && this.dS[var1] == 12) {
                  var26 <<= 2;
               }

               if (!this.hx) {
                  if (!this.ez) {
                     this.hk -= var26;
                     if (this.hk < 0) {
                        this.hk = 0;
                     }
                  }
               } else {
                  this.gj = true;
               }

               this.gg = !this.ek[var1];
            }
         }

         if (this.dY[var1] > 0) {
            int[] var43 = this.dY;
            var43[var1] -= M + (eo[var1] >> 6);
         }
      }

   }

   private void W() {
      hd = false;
      this.he = false;
      hc = false;
      this.fN = 0;
   }

   private int X() {
      int var1;
      do {
         var1 = Math.abs(this.O % 5);
         this.O = P.nextInt();
      } while(this.fU == var1);

      return var1;
   }

   private void Y() {
      this.ba += 2;
      this.bb += 2;
      ++this.ct;
      if (this.ct >= this.cv) {
         this.a(0, 0, 35, 35);
         J = 100;
         this.iz = true;
         this.aW = false;
         this.cv = -1;
         this.ct = -1;
         this.cu = -1;
      } else {
         this.cu = this.ct;
         this.n();
         if (!this.be) {
            J = 101;
         } else {
            this.iH = false;
            ++this.bD;
            if (this.bD > this.bE && (this.bF <= 0 || this.bD < this.bF)) {
               this.bE = this.bD;
            }

            ++this.bB;
            this.bB = bC[this.bD];
            this.bf = true;
            this.w = false;
            this.ae = true;
            this.a(I, I, 35, 35);
            J = 109;
            this.ae = true;
         }
      }
   }

   private void l(int var1, int var2) {
      c[] var3 = (c[])null;
      int var4 = 85 + var1;
      boolean var5;
      int var6;
      int var7;
      if (var2 == 0) {
         if (this.dR[var1] == 1) {
            var3 = this.dD;
         } else if (this.dR[var1] == 2) {
            var3 = dE;
         } else if (this.dR[var1] == 3) {
            if (dN != var1) {
               var3 = this.dF;
            } else {
               var3 = this.dG;
            }
         }

         var5 = this.ek[var1];
         var6 = dU[var1];
         var7 = this.dV[var1];
      } else if (var2 == 1) {
         var3 = this.di;
         var4 = 60 + var1;
         var5 = this.dl[var1] != 2;
         var6 = dm[var1];
         var7 = dn[var1];
      } else {
         var3 = this.eZ;
         var4 = 116 + var1;
         var5 = true;
         var6 = fe[var1];
         var7 = this.ff[var1];
      }

      int var8 = ((a)this).a(this.hN, var4, var5 ? 0 : 2);
      if (this.hO + var8 < 1000) {
         this.hO += var8;

         for(int var9 = 0; var9 < var8; ++var9) {
            int var10 = var9 << 2;
            this.iN.b(var3[this.hN[var10]], var6 + this.hN[var10 + 1], var7 + this.hN[var10 + 2], this.hN[var10 + 3]);
         }
      }

   }

   private static int u(int var0) {
      return dU[var0] / 22;
   }

   private int v(int var1) {
      int var2;
      return (var2 = this.dV[var1] / 22) > iX ? iX : var2;
   }

   private void d(int var1, int var2, int var3) {
      int var6 = dU[var3];
      int var7 = this.dV[var3];
      boolean var8 = this.ek[var3];
      short var9 = this.eg[var3];
      int var10 = this.ef[var3] >> 1;
      int var11 = (super.a > 0 ? super.a : -super.a) << 8;
      int var12 = (super.b > 0 ? super.b : -super.b) << 8;
      int var13 = var11;
      int var14 = var12;
      if (super.a != 0) {
         var6 += (!this.ek[var3] || super.a <= 0) && (this.ek[var3] || super.a >= 0) ? -var10 : var10 - 1;
      }

      if (super.b < 0) {
         var7 -= var9;
         int[] var10000 = this.dV;
         var10000[var3] -= var9;
      } else {
         --var7;
      }

      int var15 = var1;
      int var16 = this.v(var3);
      this.ep[var3] = var6 - var1 * 22 << 8;
      if (this.ep[var3] < 0) {
         var15 = var1 - 1;
         int[] var25 = this.ep;
         var25[var3] += 5632;
      } else if (this.ep[var3] > 5632) {
         var15 = var1 + 1;
         int[] var26 = this.ep;
         var26[var3] -= 5632;
      }

      this.eq[var3] = var7 - var16 * 22 << 8;
      if (super.a != 0) {
         var6 -= (!var8 || super.a <= 0) && (var8 || super.a >= 0) ? -var10 : var10 - 1;
      }

      if (super.b < 0) {
         var7 += var9;
         int[] var27 = this.dV;
         var27[var3] += var9;
      } else {
         ++var7;
      }

      ey = true;
      this.eA = true;
      if (var11 > var12) {
         if (var11 > 5632) {
            var12 = (var12 * 22 << 8) / var11;
            var11 = 5632;
         }
      } else if (var12 > 5632) {
         var11 = (var11 * 22 << 8) / var12;
         var12 = 5632;
      }

      int var4;
      if ((!var8 || super.a <= 0) && (var8 || super.a >= 0)) {
         var4 = -var11;
      } else {
         var4 = var11;
      }

      int var5 = super.b > 0 ? var12 : -var12;
      int var17 = 0;
      int var18 = 0;
      this.hJ = 0;
      this.hK = 0;
      if (super.a != 0 && !this.ei[var3] && this.dT[var3] != 1) {
         this.e(this.ea[var3], this.eb[var3] - 1 - (super.b < 0 ? this.eh[var3] : 0), var3);
      }

      while(var17 < var13 || var18 < var14) {
         int[] var28 = this.ep;
         var28[var3] += var4;
         var28 = this.eq;
         var28[var3] += var5;
         if (this.ep[var3] >= 5632) {
            var28 = this.ep;
            var28[var3] -= 5632;
            ++var15;
         } else if (this.ep[var3] < 0) {
            var28 = this.ep;
            var28[var3] += 5632;
            --var15;
         }

         if (this.eq[var3] >= 5632) {
            var28 = this.eq;
            var28[var3] -= 5632;
            ++var16;
         } else if (this.eq[var3] < 0) {
            var28 = this.eq;
            var28[var3] += 5632;
            --var16;
         }

         this.hG = false;
         this.e(var15, var16, var3);
         if (ey) {
            this.hJ += var4;
            var17 += var11;
         } else {
            var28 = this.ep;
            var28[var3] -= var4;
            var13 = var17;
            if ((this.h(var1, var2) & 1) != 0 && !this.hG) {
               this.hJ = 0;
               this.hG = true;
               if ((!this.ek[var3] || super.a <= 0) && (this.ek[var3] || super.a >= 0)) {
                  dU[var3] = var1 * 22 + (this.ef[var3] >> 1);
               } else {
                  dU[var3] = (var1 + 1) * 22 - (this.ef[var3] >> 1);
               }
            }
         }

         if (this.eA) {
            this.hK += var5;
            var18 += var12;
         } else {
            var28 = this.eq;
            var28[var3] -= var5;
            var14 = var18;
         }
      }

      var6 += this.hJ >> 8;
      var7 += this.hK >> 8;
      if (var17 > var13) {
         int var19 = var17 - var13 >> 8;
         var6 -= var4 > 0 ? var19 : -var19;
      }

      if (var18 > var14) {
         int var24 = var18 - var14 >> 8;
         var7 -= var5 > 0 ? var24 : -var24;
      }

      if (ey && !this.hG) {
         dU[var3] = var6;
      }

      if (this.eA) {
         this.eb[var3] = var7 / 22;
         this.dV[var3] = var7;
      }

      this.b(this.ea[var3], this.eb[var3] - 1, 2);
   }

   private void Z() {
      this.ez = false;
      this.in = 0;
      this.im = 0;
      this.be = false;
      this.ba = 0;
      this.dP = 0;
      this.bb = 0;
      this.aY = new int[40];
      this.aZ = new int[40];
      this.as = false;
      this.hP = -1;
      this.ay = -1;
      this.aA = 0;
      this.az = -1;
      this.eC = 0;
      eY = -1;
      this.dA = -1;
      dN = -1;
      this.dO = -1;
      eY = -1;
      this.dq = -1;
      this.bN = -1;
      bX = -1;
      cl = -1;
      this.cy = -1;
      cJ = -1;
      this.fa = -1;
      this.fn = -1;
      this.fH = -1;
      ce = -1;
      this.eZ = null;
      cx = null;
      this.cK = null;
      this.eI = null;
      this.bY = null;
      this.cf = null;
      this.dD = null;
      dE = null;
      this.dF = null;
      this.dG = null;
      this.bO = null;
      this.di = null;
      this.fm = null;
      this.dr = null;
      this.eN = null;
      this.fI = null;
      this.aW = false;
      this.aD = -1;
      ((a)this).d();
      this.iN = null;
      this.iO = null;
   }

   private void e(int var1, int var2, int var3) {
      short var4 = this.eg[var3];
      boolean var5;
      boolean var6 = (var5 = this.ek[var3]) && super.a > 0 || !var5 && super.a < 0;
      int var7 = 0;
      boolean var8 = false;
      this.hF = false;
      this.hG = false;

      for(int var9 = var4; var9 > 0 && ey; var9 -= 22) {
         if (var2 < iX) {
            if (var2 - var7 < 0 || var2 - var7 >= iX) {
               break;
            }

            if (var9 > 0) {
               if (ey && var1 >= 0) {
                  ey = (this.h(var1, var2 - var7) & 1) == 0;
                  if (var7 == 0) {
                     var8 = !ey && (this.h(var1, var2 - var7 - 1) & 1) == 0;
                  }

                  boolean var10 = ey;
                  if (this.dR[var3] == 1 && this.dS[var3] == 1 || this.dR[var3] == 2 && this.dS[var3] == 1 || this.dR[var3] == 3 && this.dS[var3] == 1) {
                     ey &= (this.h(var1, var2 - var7) & 2) == 0 || !eB || this.ei[var3] || var1 == this.ea[var3];
                  }

                  if (var10 != ey) {
                     ev[var3] = 1500;
                  }
               }

               if (!ey) {
                  this.hG = true;
                  if (var8 && super.a > 0 && (this.ek[var3] || super.a < 0 && !this.ek[var3]) && super.b == 0 && (this.h(var1, var2 - var7 - 1) & 1) == 0) {
                     switch (this.dR[var3]) {
                        case 1:
                           this.i(3, var3);
                        case 2:
                        case 3:
                     }
                  }
                  break;
               }
            }

            if (var1 < 0 || var1 >= iW) {
               ey = false;
               var5 = !var5;
            }

            if (super.b >= 0) {
               ++var7;
            } else {
               --var7;
            }

            if (this.dR[var3] == 1 && this.ei[var3] && this.dS[var3] != 26 && var9 - 22 < 0 && (this.h(var1, var2 - var7) & 16) == 0) {
               ey = false;
               this.i(26, var3);
               int var10002 = this.dV[var3]++;
               break;
            }
         }
      }

      if (ey && this.dS[var3] == 1 || this.dS[var3] == 0) {
         ey = (this.h(var1, var2 + 1) & 1) == 1;
      }

      int var27 = var1;
      if (super.a == 0 && super.b != 0) {
         var27 = var1 + (var5 ? 1 : -1);
      }

      if (super.b >= 0) {
         var7 = this.eh[var3];
         if (this.eq[var3] < 2816) {
            ++var7;
         }
      } else {
         var7 = 0;
      }

      int var28 = var2 - var7;
      int var11 = var5 ? -1 : 1;
      if (this.dR[var3] == 1 && (this.h(var27, var28 - 1) & 1) == 0 && ((this.h(var27, var28) & 1) != 0 || this.er[var3]) && (this.h(var27 + var11, var28) & 1) == 0 && (this.h(var27 + var11, var28 - 1) & 1) == 0 && (this.h(var27 + var11, var28 + this.eh[var3]) & 1) == 0 && super.b != 0 && (!this.ej[var3] || this.er[var3]) && !eB && this.dS[var3] != 21 && this.dS[var3] != 11) {
         if (this.er[var3] && super.b < 0) {
            this.i(21, var3);
            int var29 = 0;
            if ((this.h(var27, var2) & 1) == 0) {
               ++var29;
            }

            this.dV[var3] = (var2 + var29) * 22 + var4;
         }

         this.hK = 0;
         if (!var5) {
            ++var27;
         }

         this.hG = true;
         dU[var3] = var27 * 22 + (var5 ? -(this.ef[var3] >> 1) : this.ef[var3] >> 1);
         this.hJ = 0;
         this.eA = false;
         ey = false;
      } else {
         if (!ey && super.a != 0) {
            var7 = var6 ? -1 : 1;
         } else {
            var7 = 0;
         }

         int var12 = var2;
         int var13;
         if ((var13 = super.b > 0 ? var2 - this.eh[var3] : var2 + this.eh[var3]) < 0) {
            var13 = 0;
         }

         if (super.b != 0) {
            for(int var14 = this.ef[var3]; var14 > 0; var14 -= 22) {
               if (var1 + var7 >= 0 && var1 + var7 < iW) {
                  if (this.eA) {
                     this.eA = (this.h(var1 + var7, var12) & 1) == 0;
                     if (this.dR[var3] == 1 && !this.dB && el[var3] > 0 && (this.h(var1 + var7, var13) & 16) != 0) {
                        this.dV[var3] = (var13 + 1) * 22 + var4;
                        this.eA = false;
                        this.hK = 0;
                        this.i(26, var3);
                     }
                  }

                  if (!this.eA && super.b > 0 && !this.ei[var3] && this.dS[var3] != 21) {
                     this.dV[var3] = var2 * 22;
                     this.hK = 0;
                     this.hF = true;
                     eB = true;
                     switch (this.dR[var3]) {
                        case 1:
                           if (el[var3] < 0) {
                              this.b(dU[var3], this.dV[var3] - (this.eg[var3] >> 1), 0, this.en[var3]);
                              this.i(8, var3);
                           } else {
                              if (this.dS[var3] == 25) {
                                 break;
                              }

                              if (this.dS[var3] != 3 && this.dS[var3] != 27) {
                                 this.i(7, var3);
                                 break;
                              }

                              this.i(25, var3);
                           }
                           break;
                        case 2:
                           if (el[var3] < 0) {
                              this.b(dU[var3], this.dV[var3] - (this.eg[var3] >> 1), 2, this.en[var3]);
                              this.i(7, var3);
                           } else if (this.dS[var3] != 14) {
                              this.i(9, var3);
                           }
                           break;
                        case 3:
                           this.av += 6;
                           if (eB) {
                              ey = true;
                           }

                           if (this.dS[var3] != 6 && dN != var3) {
                              if (el[var3] < 0) {
                                 this.b(dU[var3], this.dV[var3] - (this.eg[var3] >> 1), 0, this.en[var3]);
                                 this.i(7, var3);
                              } else if (this.dS[var3] != 18) {
                                 this.i(8, var3);
                              }
                           } else if (dN != var3) {
                              if (this.gz && this.gf < 0 && this.dH < 88 && hC != 52 && hC != 53 && hC != 48) {
                                 this.s(27);
                              }
                           } else if (el[var3] < 0) {
                              this.i(7, var3);
                              this.b(dU[var3], this.dV[var3] - (this.eg[var3] >> 1), 0, this.en[var3]);
                           } else {
                              int var40 = dU[var3]++;
                           }
                     }
                  }

                  if (!this.eA) {
                     break;
                  }

                  if (var12 < 0 || var12 >= iX) {
                     this.eA = false;
                  }

                  if (super.a == 0) {
                     break;
                  }
               }

               int var10000;
               if (var6) {
                  --var7;
                  var10000 = var7;
               } else {
                  ++var7;
                  var10000 = var7;
               }

               var7 = var10000;
            }
         }

         if (this.ej[var3] && this.dS[var3] != 21) {
            var1 += var5 ? 1 : -1;
            if ((this.h(var1, var12) & 8) == 0) {
               this.eA = false;
               this.dV[var3] = (var12 + (super.b < 0 ? 1 : -this.eh[var3] - 1)) * 22 + var4;
               this.er[var3] = true;
            }

            var1 = var1;
         } else {
            this.er[var3] = false;
         }

         if (!ey && super.a != 0 && !this.hF && !this.ej[var3]) {
            if ((!var5 || super.a <= 0) && (var5 || super.a >= 0)) {
               this.hG = true;
               int var32;
               int var33 = (var32 = (var1 + 1) * 22 + (this.ef[var3] >> 1) + 1) + (this.ef[var3] >> 1);
               int var34 = var32 / 22;
               int var35 = var33 / 22;
               int var36 = var34 < var35 ? 1 : -1;
               boolean var37 = true;
               int var38 = Math.abs(var35 - var34);

               for(int var39 = 0; var39 <= var38; ++var39) {
                  var37 &= (this.h(var34 + var39 * var36, var2) & 1) == 0;
               }

               if (var37) {
                  dU[var3] = var32;
               }

               if (this.dR[var3] == 1 && el[var3] > 0 && !this.dB && (this.h(var1, var12 + (super.b > 0 ? -1 : 1)) & 8) != 0 && (this.h(var1, var12 + (super.b > 0 ? -this.eh[var3] : this.eh[var3])) & 8) != 0 && super.b != 0) {
                  this.i(23, var3);
               }
            } else {
               this.hG = true;
               int var31;
               int var15 = (var31 = var1 * 22 - (this.ef[var3] >> 1) - 1) - (this.ef[var3] >> 1);
               int var16 = var31 / 22;
               int var17 = var15 / 22;
               int var18 = var16 < var17 ? 1 : -1;
               boolean var19 = true;
               int var20 = Math.abs(var17 - var16);

               for(int var21 = 0; var21 <= var20; ++var21) {
                  var19 &= (this.h(var16 + var21 * var18, var2) & 1) == 0;
               }

               if (var19) {
                  dU[var3] = var31;
               }

               if (this.dR[var3] == 1 && el[var3] > 0 && !this.dB && (this.h(var1, var12 + (super.b > 0 ? -1 : 1)) & 8) != 0 && (this.h(var1, var12 + (super.b > 0 ? -this.eh[var3] : this.eh[var3])) & 8) != 0 && super.b != 0) {
                  this.i(23, var3);
               }
            }

            this.hJ = 0;
         }

      }
   }

   private void w(int var1) {
      int var2 = dW[var1] / 22;
      int var3 = dX[var1] / 22;
      if ((this.h(var2, var3) & 32) > 0) {
         int var4 = -1;

         for(int var5 = 0; var5 < this.db.length; ++var5) {
            if (a(var2, var3, this.db[var5], this.dc[var5], this.dd[var5], de[var5])) {
               var4 = var5;
            }
         }

         if (var4 != -1) {
            int var10002 = dg[var4]++;
            if (dg[var4] >= this.dh[var4]) {
               this.dh[var4] = -1;
               dg[var4] = -1000000;

               for(int var6 = cJ; var6 >= 0; --var6) {
                  if (this.cT[var6] == this.df[var4]) {
                     cW[var6] = !cW[var6];
                     if (this.cX[var6]) {
                        this.iz = true;
                        this.ay = cN[var6];
                        this.az = this.cO[var6];
                     }
                  }
               }
            }
         }
      }

   }

   private void x(int var1) {
      for(int var2 = var1 << 2; var2 < (var1 << 2) + 4; ++var2) {
         if (this.cI[var2] != 0) {
            for(int var3 = cJ; var3 >= 0; --var3) {
               if (this.cT[var3] == this.cI[var2]) {
                  cW[var3] = !cW[var3];
                  if (this.cX[var3]) {
                     this.ay = cN[var3];
                     this.az = this.cO[var3];
                     this.iz = true;
                  }
               }
            }
         }
      }

   }

   private void a(int var1, int var2, int var3, int var4, boolean var5) {
      int var6 = var3;
      if (var5) {
         int var7 = this.gH - 1;
         if (!hc && hC == 60) {
            var7 = 6;
         }

         if (this.gq) {
            if (hc) {
               var6 = 17;
            } else {
               var6 = 8;
            }
         } else if (hc) {
            var6 = 11;
         } else {
            var6 = 1;
         }

         var6 += var7;
      }

      if (this.bN < 9 && (var3 != 0 || this.bN < 9)) {
         ++this.bN;
         if (bJ[this.bN] < 0) {
            this.bM[this.bN] = var4;
            this.bK[this.bN] = var1;
            this.bL[this.bN] = var2;
            bJ[this.bN] = this.bN;
            ((a)this).a(this.bN, 7168, var6);
         }
      }

   }

   private void a(int[] var1, byte[] var2) {
      this.hR = 220;
      ((a)this).a(this.q);
      this.a(var1, var2, 17, 42, 312, 346, this.hR);
   }

   private void aa() {
      N += M;
      if (N >= 50) {
         N = 0;
         if (this.t == 1) {
            this.i(true);
            ((a)this).h();
         }

         if (this.t == 6) {
            this.i(false);
            ((a)this).h();
         }
      }

   }

   private static boolean a(int var0, int var1, int var2, int var3, int var4, int var5) {
      return var0 > var2 && var0 < var2 + var4 && var1 > var3 && var1 < var3 + var5;
   }

   private static boolean a(int var0, int var1, int var2, int var3, int var4, int var5, int var6, int var7) {
      if (var2 != 0 && var6 != 0) {
         return var0 + var2 > var4 && var4 + var6 > var0 && var1 + var3 > var5 && var5 + var7 > var1;
      } else {
         return false;
      }
   }

   private void y(int var1) {
      if (var1 != 3 && var1 != 3 && var1 != 3 && var1 != 3) {
         if (var1 == 0 || var1 == 2 || var1 == 1) {
            if (!this.hS) {
               this.iL.a(var1);
               if (var1 == 0 && iK) {
                  this.hS = true;
               }
            }

         }
      }
   }

   private void ab() {
      this.hS = false;
      this.iL.c();
   }

   private void u(Graphics var1) {
      this.v(var1);
      if (!iS) {
         this.iR[1].a(var1, 176, I, 0);
         this.iR[0].a(var1, 176, I, 0);
      } else {
         ((a)this).a(var1, this.iR, 0, 176, I, 0);
      }
   }

   private void v(Graphics var1) {
      ((a)this).b(var1);
      this.iz = true;
      var1.setColor(0);
      this.iA = false;
      var1.fillRect(0, 0, 352, 416);
   }

   private void a(int[] var1, byte[] var2, int var3, int var4, int var5, int var6, int var7) {
      hX = new String[var7];
      hZ = new byte[var7];
      hT = var3;
      hU = var4;
      hV = var5;
      hW = var6;
      ic = var1[0];
      int var9 = 0;
      ((a)this).h();
      int var10 = 0;
      String var11 = "";
      this.ij = 0;

      for(int var8 = 0; var8 < var1.length; ++var8) {
         byte var12 = var2[var8];
         int var14;
         if ((var14 = var1[var8]) >= 0) {
            var11 = ((a)this).e(var1[var8]);
         } else if (var14 == -1) {
            hX[var10] = "";
            hZ[var10++] = var12;
            var11 = "";
         } else if (var14 == -3) {
            var11 = hY[var9++];
         }

         if (!var11.equals("")) {
            if (var11.charAt(0) == '&') {
               var11 = var11.substring(2, var11.length());
            } else if (var11.charAt(0) == '^') {
               var11 = var11.substring(2, var11.length());
            } else if (var11.charAt(0) == '*') {
               var11 = var11.substring(1, var11.length());
            }
         }

         int var13 = var11.length();
         int var15 = 0;

         int var21;
         for(int var16 = 0; var15 < var13; var16 = var15 = var21 + 1) {
            int var18 = 0;
            boolean var19 = false;
            int var17;
            if (this.cs >= 0 && var10 % 5 * A < this.cq[0].d << 1) {
               var17 = var5 - (this.cq[0].c + 8);
            } else {
               var17 = var5 - 1 - 5;
            }

            while(var18 <= var17 && var16 < var13) {
               if ((var21 = var11.charAt(var16)) == 10) {
                  var19 = true;
                  break;
               }

               var18 += ((a)this).a((char)var21);
               ++var16;
            }

            if (var8 == 0 && ic != -1) {
               this.ik = 0;
               this.il = var16;
               var16 = var13;
            }

            if (var19) {
               var21 = var16;
            } else if (var16 == var13) {
               var21 = var13 - 1;
            } else if ((var21 = Math.max(var11.lastIndexOf(32, var16), var11.lastIndexOf(46, var16 - 1))) == -1) {
               var21 = Math.min(var16 - 1, var13 - 1);
            } else if (var21 < var15) {
               var21 = var16 - 1;
            }

            if (var21 == var11.length()) {
               --var21;
            }

            hX[var10] = var11.substring(var15, var21 + 1).trim();
            hZ[var10++] = var12;
            this.ij += A;
         }
      }

      ia = var10;
      ib = 0;
      this.im = 0;
      id = false;
      ((a)this).g();
   }

   private static void ac() {
      hX = null;
      hZ = null;
      hY = null;
   }

   private void i(boolean var1) {
      if (var1) {
         if (ib > 0) {
            --ib;
            ((a)this).h();
            return;
         }
      } else if (ib < ia && !id) {
         ++ib;
         ((a)this).h();
      }

   }

   private void a(Graphics var1, boolean var2) {
      ((a)this).a(var1, 0, hU, 352, hW);
      byte var4 = 0;
      this.iq = true;
      if (hW / A >= ia) {
         var4 = 3;
      }

      int var6 = hU;
      if (this.aW) {
         var6 = 381 - (this.io >> 8);
      } else if (J == 79) {
         var6 += 35;
      }

      int var9 = 0;
      int var10 = 0;
      int var11 = 0;
      if (J == 101) {
         var6 -= ((a)this).c() >> 1;
      }

      this.ip = 0;

      int var3;
      for(var3 = this.im > 0 ? this.im : ib; var3 < ia && var6 < hU + hW; ++var3) {
         var11 = var3;
         if (var9 < 1) {
            var11 = var9;
         }

         byte var8;
         int var12 = ((var8 = hZ[var11]) & 2) != 0 ? 4 : 1;
         int var7 = hT + var4 + ((var8 & 2) != 0 ? 0 : hV - 5 >> 1) + 1;
         if (this.cs >= 0 && var6 - A - hU < this.cq[0].d) {
            var7 += this.cq[0].c + 8;
         }

         String var13 = hX[var11];
         if (J == 101 && !var13.equals("")) {
            if (var13.length() > this.bd - this.ip) {
               var13 = var13.substring(0, this.bd - this.ip);
               this.ip += var13.length();
               this.iq = false;
            } else {
               this.ip += var13.length();
            }
         }

         if (var3 == ib && ic != -1) {
            if (this.o != null) {
               ((a)this).a(this.p);
            } else {
               ((a)this).a(this.q);
            }
         } else {
            ((a)this).a(this.q);
         }

         ((a)this).h();
         ((a)this).a(var1, var3 == ib && ic != -1 ? var13.substring(this.ik, this.il) : var13, var7, var6, var12);
         var6 += A;
         if (J == 101 && var6 >= hW && var11 < ia) {
            this.in = var11;
            if (hX[var11].equals("") || this.in + 1 == ia) {
               this.in = -1;
            }
            break;
         }

         this.in = -1;
         if (var9++ < 2) {
            var10 = var6;
         }
      }

      id = var3 == ia;
      ((a)this).b(var1);
      this.iz = true;
      if (var4 == 0 && var2 && !this.aW) {
         var1.setColor(10377532);
         int var16 = hW - (var10 - 35) - 4;
         var1.drawRect(hT + hV + 10 - 1, var10 - 4, 5, var16);
         int var18 = var10 + ib * var16 / ia - 3;
         int var14 = var10 + var3 * var16 / ia - 3;
         var1.setColor(15425792);
         var1.fillRect(hT + hV + 10, var18, 4, var14 - var18 - 1);
      }

      if (this.cs >= 0) {
         if (this.cs > 3) {
            int var17 = this.cs - 3 - 1 + 38;
            byte var19 = 0;
            byte var20 = 0;
            if (var17 == 41) {
               var19 = -3;
            }

            if (var17 == 39) {
               var20 = -3;
            }

            int var15;
            if ((var15 = var17 + (bj > 0 ? 4 - bj : 0)) > 41) {
               var15 = 38 + (var15 - 41) - 1;
            }

            aL[89].a(var1, hT + (this.cq[this.cs].c >> 3) - aL[89].a, hU + A - aL[89].b, 0);
            aL[var15].a(var1, 19 - aL[var15].a + var19, 19 - aL[var15].b + var20, 0);
         } else {
            this.cq[this.cs].a(var1, hT + (this.cq[this.cs].c >> 3), hU + A, 0);
         }

         ((a)this).a(136, 1024, 0);
         ((a)this).a(var1, this.cq, 136, hT + (this.cq[this.cs].c >> 3), hU + A, 0);
      }

      if ((var11 < ia - 1 || this.ct < this.cv - 1) && J == 101) {
         bp[1].a(var1, H, 95 - bp[1].d - 2, 0);
      }

   }

   private void z(int var1) {
      ir = new byte[76];
      int var2 = 0;
      var2 = a(gQ, ir, 0);
      var2 = a(gR, ir, var2);
      var2 = a(gO, ir, var2);
      var2 = a(this.gP, ir, var2);
      var2 = a(gW, ir, var2);
      var2 = a(gX, ir, var2);
      var2 = a(this.hp, ir, var2);
      var2 = a(this.hq, ir, var2);
      var2 = a(this.hr, ir, var2);
      var2 = a(this.ha, ir, var2);
      var2 = a(this.hb, ir, var2);
      var2 = a(this.gY, ir, var2);
      var2 = a(this.gZ, ir, var2);
      var2 = a(this.bE, ir, var2);
      var2 = a(hs, ir, var2);
      var2 = a(this.ht, ir, var2);
      var2 = a(hf, ir, var2);
      if (this.dJ > this.hA && iM) {
         this.hA = this.dJ;
      }

      a(this.hA, ir, var2);
      this.ad();
      a.a(var1 + 1, ir);
      this.ad();
   }

   private void A(int var1) {
      ir = a.a(var1 + 1);
      if (ir == null) {
         gO = 3;
         this.gP = 2;
         gW = 0;
         gX = 0;
         this.hp = 0;
         this.hq = 0;
         this.hn = 1024;
         this.ho = 1024;
         this.hr = 0;
         this.ha = 0;
         this.hb = 0;
         this.gY = 0;
         this.gZ = 0;
         gQ = 0;
         gR = 0;
         this.bD = 0;
         this.bE = 0;
         hs = 0;
         this.ht = 0;
         hf = 0;
         this.hA = 0;
      } else {
         gQ = (byte)a(ir, 0);
         gR = (byte)a(ir, 4);
         gO = (byte)a(ir, 8);
         this.gP = (byte)a(ir, 12);
         if (gO < 3) {
            gO = 3;
         }

         if (this.gP < 2) {
            this.gP = 2;
         }

         gW = (byte)a(ir, 16);
         gX = (byte)a(ir, 20);
         this.hp = a(ir, 24);
         this.hq = a(ir, 28);
         this.hn = this.hp * 192 + 1024;
         this.ho = this.hq * 192 + 1024;
         this.hr = a(ir, 32);
         this.ha = a(ir, 36);
         this.hb = a(ir, 40);
         this.gY = a(ir, 44);
         this.gZ = a(ir, 48);
         this.bE = a(ir, 52);
         this.bD = this.bE;
         hs = a(ir, 56);
         this.ht = a(ir, 60);
         hf = a(ir, 64);
         this.hA = a(ir, 68);
      }

      this.ad();
   }

   private void ad() {
      for(int var1 = 0; var1 < 10; ++var1) {
         if (var1 <= this.bE) {
            int var10001 = 9 + var1;
            int[] var10002 = iu;
            iu[var10001] = var10002[9 + var1] |= 50331648;
         } else {
            iu[9 + var1] &= -50331649;
         }
      }

   }

   private static int a(int var0, byte[] var1, int var2) {
      var1[var2++] = (byte)(var0 >> 24 & 255);
      var1[var2++] = (byte)(var0 >> 16 & 255);
      var1[var2++] = (byte)(var0 >> 8 & 255);
      var1[var2++] = (byte)(var0 & 255);
      return var2;
   }

   private static int a(byte[] var0, int var1) {
      return ((var0[0 + var1] & 255) << 24) + ((var0[1 + var1] & 255) << 16) + ((var0[2 + var1] & 255) << 8) + (var0[3 + var1] & 255);
   }

   private void a(Graphics var1, int var2, int var3) {
      this.iy = var3;
      this.ix = var2;
      ((a)this).a(this.q);
      var1.setColor(0);
      var1.fillRect(0, 402, 352, 14);
      var1.setColor(9787452);
      var1.drawLine(0, 402, 352, 402);
      var1.setColor(4269078);
      var1.drawLine(0, 403, 352, 403);
      if ((this.T == this.aa && this.U == this.ab || J == 106) && this.ay < 0 && (!fS || J == 102)) {
         if (var2 != -1) {
            this.a(var1, 0, var2, 2);
         }

         if (var3 != -1) {
            this.a(var1, 352, var3, 0);
         }

         if (J == 100) {
            if (!iM) {
               if (this.gK == -1 || this.dh[this.gK] <= 0 && this.gL <= 0) {
                  if (gI > 1 && this.gJ > 0 && J == 100 && this.U <= 0 && this.it < gI) {
                     ((a)this).a(var1, gI + " " + ((a)this).e(171), 176, 402 + B - 6, 1);
                  }
               } else {
                  String var4 = this.dh[this.gK] - dg[this.gK] + " " + ((a)this).e(195);
                  int var5 = ((a)this).a(var4);
                  if (gN && this.dh[this.gK] > 0) {
                     ((a)this).a(var1, var4, H, 402 + B - 6, 1);
                  }

                  if (this.gK >= 0 && this.dh[this.gK] > 0) {
                     int var6 = H - (var5 >> 1) - 7;
                     int var7 = H + (var5 >> 1) + 7;
                     var1.setColor(13868629);
                     var1.drawLine(var6 - 8, 403, var6 - 8, 416);
                     var1.drawLine(var7 + 8, 403, var7 + 8, 416);
                     var1.setColor(14116120);
                     var1.drawLine(var6 - 7, 403, var6 - 7, 416);
                     var1.drawLine(var7 + 7, 403, var7 + 7, 416);
                     var1.setColor(14114838);
                     var1.drawLine(var6 - 6, 403, var6 - 6, 416);
                     var1.drawLine(var7 + 6, 403, var7 + 6, 416);
                     var1.setColor(14111501);
                     var1.drawLine(var6 - 5, 403, var6 - 5, 416);
                     var1.drawLine(var7 + 5, 403, var7 + 5, 416);
                     var1.setColor(14172934);
                     var1.drawLine(var6 - 4, 403, var6 - 4, 416);
                     var1.drawLine(var7 + 4, 403, var7 + 4, 416);
                     var1.setColor(14038016);
                     var1.drawLine(var6 - 3, 403, var6 - 3, 416);
                     var1.drawLine(var7 + 3, 403, var7 + 3, 416);
                     var1.setColor(13116929);
                     var1.drawLine(var6 - 2, 403, var6 - 2, 416);
                     var1.drawLine(var7 + 2, 403, var7 + 2, 416);
                     var1.setColor(10885383);
                     var1.drawLine(var6 - 1, 403, var6 - 1, 416);
                     var1.drawLine(var7 + 1, 403, var7 + 1, 416);
                     var1.setColor(7146758);
                     var1.drawLine(var6, 403, var6, 416);
                     var1.drawLine(var7, 403, var7, 416);
                  }
               }
            } else if (this.dJ >= 1000) {
               ((a)this).a(var1, ((a)this).e(275), 176, 402 + B - 6, 1);
            } else {
               ((a)this).a(var1, ((a)this).e(246) + this.dJ, 176, 402 + B - 6, 1);
            }
         } else {
            this.iz = true;
         }
      }

      this.iz = false;
   }

   private void a(Graphics var1, int var2, int var3, int var4) {
      String var5 = ((a)this).e(var3);
      ((a)this).a(var1, var5, var2 - (var4 == 0 ? ((a)this).a(var5) + 3 : -3), 402 + B - 6, 20);
   }

   private static void a(Graphics var0, int var1, int var2, boolean var3) {
      if (J != 1) {
         var2 -= 2;
         var1 -= 2;
      }

      int var4 = 398;
      if (J == 1) {
         var4 = I + 5 + (A >> 2);
         if (iM) {
            var4 += A + (A >> 2);
         }
      }

      int var5 = var2 * 5 + (var2 + 1) * 2 - 1;
      int var6 = (352 - var5) / 2;
      var0.setColor(0);
      var0.fillRect(var6 - 1, var4 - 1, var5 + 3, 13);
      var0.setColor(15690496);
      var0.drawRect(var6, var4, var5, 10);
      var0.setColor(16711680);
      var4 += 2;
      var6 += 2;
      if (var3) {
         for(int var7 = 0; var7 < var1; ++var7) {
            var0.fillRect(var6, var4, 5, 7);
            var6 += 7;
         }
      }

      var0.setColor(3737600);
      int var10000 = var3 ? var1 : 0;
      int var11 = var3 ? var1 : 0;

      for(int var8 = var10000 < 0 ? 0 : var11; var8 < var2; ++var8) {
         if (!var3) {
            if (var8 == var1) {
               var0.setColor(16711680);
            } else {
               var0.setColor(3737600);
            }
         }

         var0.fillRect(var6, var4, 5, 7);
         var6 += 7;
      }

   }

   private void ae() {
      byte[] var1;
      int var2;
      iu = new int[var2 = (var1 = ((a)this).c(1028)).length >> 2];

      for(int var3 = var2 - 1; var3 >= 0; --var3) {
         int var4 = var3 << 2;
         iu[var3] = ((var1[var4] & 255) << 24) + ((var1[var4 + 1] & 255) << 16) + ((var1[var4 + 2] & 255) << 8) + (var1[var4 + 3] & 255);
      }

   }

   private static int m(int var0, int var1) {
      int var2 = var0;

      while(var0 < iu.length && (iu[var0] & 4194304) == 0) {
         ++var0;
         if ((iu[var0] & var1) != 0) {
            return var0;
         }

         if ((iu[var0] & 4194304) != 0) {
            return var2;
         }
      }

      return var2;
   }

   private static int n(int var0, int var1) {
      int var2 = var0;

      do {
         if ((iu[var0] & 8388608) == 0) {
            --var0;
            if ((iu[var0] & var1) != 0) {
               var2 = var0;
            }
         }

         if ((iu[var0] & 8388608) != 0 && (iu[var0] & var1) == 0) {
            return var2;
         }
      } while((iu[var0] & var1) == 0);

      return var2;
   }

   private void af() {
      int var1 = iv;
      int var2;
      int var3 = (var2 = iu[iv]) >> 26;
      int var4 = var2 >> 8 & 255;
      switch (var3) {
         case 0:
            if (this.s == 8 || this.s == 27) {
               if (var4 == 9 && this.bD == 0) {
                  iM = false;
                  this.bD = 0;
                  this.bB = 9217;
                  this.a(I, I, 35, 35);
                  J = 1;
                  this.Z();
                  this.iL.c();
                  this.w = false;
                  this.W = true;
               } else {
                  var1 = var4;
               }
            }
            break;
         case 1:
            if (this.s == 8 || this.s == 27) {
               this.iL.a(!this.iL.b());
               iK = this.iL.b();
               if (!this.iL.b()) {
                  this.hS = false;
               }

               this.y(0);
            }
         case 2:
         case 7:
         default:
            break;
         case 3:
            if (this.s == 8 || this.s == 27) {
               this.ai = false;
               this.aj = true;
               this.a(I, I, 35, 35);
            }
            break;
         case 4:
            if (this.s == 8 || this.s == 27) {
               this.ai = true;
               this.aj = true;
               this.a(I, I, 35, 35);
            }
            break;
         case 5:
            if (this.s == 8 || this.s == 27) {
               this.bD = iv - this.iF;
               this.bf = false;
               this.bB = bC[this.bD];
               iM = false;
               this.a(I, I, 35, 35);
               J = 1;
               this.w = false;
               this.Z();
               this.ab();
            }
            break;
         case 6:
            if (this.s == 8 || this.s == 27) {
               this.bB = 9216;
               this.bD = 0;
               this.dJ = 0;
               iM = true;
               this.a(I, I, 35, 35);
               J = 1;
               this.w = false;
               this.Z();
               this.ab();
            }
            break;
         case 8:
            if (this.s == 8 || this.s == 27) {
               this.ah();
            }
            break;
         case 9:
            if (this.s == 8 || this.s == 27) {
               this.b(false);
               J = this.K;
            }
            break;
         case 10:
            if (this.s == 8 || this.s == 27) {
               this.Z();
               this.y(0);
               ((a)this).a((DataInputStream)null);
               this.z(1);
               this.iw = iv;
               var1 = var4;
            }
            break;
         case 11:
            if (this.s == 8 || this.s == 27 || this.s == 29) {
               if (this.s != 29) {
                  if (this.iB) {
                     iJ = true;
                     ((a)this).b(this.u);
                     this.ah();
                  } else {
                     byte[] var5 = new byte[76];
                     a.a(2, var5);
                     this.A(1);
                  }
               }

               var1 = var4;
               if (this.iB) {
                  var1 = 0;
                  this.iB = false;
               }
            }
            break;
         case 12:
            if (this.s == 8 || this.s == 27) {
               ++x;
               if (x > 5) {
                  x = 0;
               }

               ((a)this).f(y[x]);
               this.iz = true;
            }
      }

      if (this.s != 0) {
         this.iH = false;
         this.iA = true;
      }

      if (this.s == 2) {
         var1 = n(var1, 33554432);
      }

      if (this.s == 5) {
         var1 = m(var1, 33554432);
      }

      if (this.be) {
         this.iH = false;
         ++iv;
         ++this.bD;
         if (this.bD > this.bE) {
            this.bE = this.bD;
         }

         ++this.bB;
         J = 1;
         this.ae = true;
         this.w = false;
         this.ab();
      }

      if (this.s == 29 && var3 != 11) {
         if (this.iy != 2 && this.iy != 29) {
            if (this.iy == 1) {
               var1 = 23;
            }
         } else {
            var1 = this.iw;
            this.iH = false;
         }
      } else if (this.s == 27 && var3 == 0 && this.ix == 0 && (var4 != 9 || this.bD != 0)) {
         var1 = var4;
         this.iH = false;
      }

      if (iv != var1) {
         iv = var1;
         if ((iu[iv] & 33554432) == 0) {
            iv = m(var1, 33554432);
         }

         ((a)this).h();
      }

   }

   private void ag() {
      if (this.s == 8 || this.s == 27) {
         int var1 = iu[iv];
         this.iA = true;
         switch (var1 & 255) {
            case 5:
               this.iB = true;
         }
      }

   }

   private void ah() {
      if (J != 0 && J != 79 && !iJ) {
         this.z(1);
      }

      ((a)this).j(3);
   }

   private void w(Graphics var1) {
      int var2 = 0;
      int var3 = 0;
      if (this.F > this.G) {
         var2 = -(this.F >> 3);
      }

      if (this.iA || (this.T > 0 || this.ak) && this.iH && J != 1) {
         this.v(var1);
      }

      ((a)this).a(this.p);
      ((a)this).a(var1, ((a)this).e(274), H + var2, this.r[0].d + this.r[1].d, 1);
      ((a)this).a(this.o);
      int var4 = iv;
      int var6 = 0;

      while(var4 == 1 || var4 > 1 && (iu[var4] & 8388608) == 0) {
         --var4;
         if ((iu[var4] & 16777216) != 0) {
            ++var6;
         }
      }

      int var7 = var4;
      var4 = iv;

      for(int var8 = 0; var8 < var6; ++var8) {
         var4 = n(var4, 16777216);
      }

      this.iF = var4;

      for(int var18 = 0; var18 < var6; ++var18) {
         var4 = n(var4, 33554432);
      }

      this.iG = var4;
      this.iC = 0;
      int var10 = var4;
      int var11 = var4;
      if (this.iH && this.T <= 0 && !this.ak) {
         ((a)this).a(var1, 0, 416 - this.is - 14, 352, this.is);
      } else {
         ((a)this).b(var1);
      }

      for(int var13 = this.iH && this.T <= 0 && !this.ak ? 2 : 0; var13 <= 4; ++var13) {
         this.r[var13].a(var1, var13 < 2 ? H + var2 : this.F + 0, var13 < 2 ? 0 : this.G, 0);
      }

      if (this.ak) {
         this.ak = false;
      }

      this.iH = true;
      this.iE = this.r[0].d + this.r[1].d + (A << 1);
      if (-this.r[2].b + this.iE >= this.G && var2 == 0) {
         var3 = -(this.F >> 3);
      }

      while(true) {
         if ((iu[var11] & 16777216) != 0) {
            var10 = var11;
         }

         if ((iu[var11] & 33554432) != 0) {
            var7 = var11;
         }

         if ((iu[var11] & 4194304) != 0) {
            this.iC = this.F < this.iC ? this.F : this.iC;
            this.iD = 176;
            var1.setColor(0, 0, 255);
            var4 = this.iF;
            ((a)this).a(this.o);

            boolean var19;
            do {
               int var9;
               int var5 = (var9 = iu[var4]) >> 26;
               if ((var9 & 16777216) != 0) {
                  int var14;
                  if ((var14 = var9 & 255) == 23) {
                     int var15 = x + 1 > 5 ? 0 : x + 1;
                     var14 = z[var15];
                  }

                  String var20 = ((a)this).e(var14);
                  switch (var5) {
                     case 1:
                        var20 = var20 + " " + (iK ? ((a)this).e(234) : ((a)this).e(235));
                     case 0:
                     case 3:
                     case 4:
                     case 5:
                     case 6:
                     case 8:
                     case 9:
                     case 10:
                     case 11:
                     case 12:
                        if (var4 == iv) {
                           if (var14 != 28 && var14 != 29) {
                              if (var4 > this.iG) {
                                 bp[2].a(var1, H - this.iI - (bp[2].c << 1) + var2 + var3, this.iE + (A >> 3) + 1, 0);
                              }

                              ((a)this).a(var1, var20, this.iD + var2 + var3, this.iE, 1);
                              if (var4 < var7) {
                                 bp[3].a(var1, H + this.iI + bp[3].c + var2 + var3, this.iE + (A >> 3) + 1, 0);
                              }
                           }

                           this.iE += A + (A >> 2);
                        }
                     case 2:
                     case 7:
                  }
               }

               if (var19 = var4 < var10) {
                  var4 = m(var4, 16777216);
               }
            } while(var19);

            return;
         }

         ++var11;
      }
   }
}
