// Generated from vuelo.g4 by ANTLR 4.13.1
// jshint ignore: start
import antlr4 from 'antlr4';
import vueloListener from './vueloListener.js';
const serializedATN = [4,1,12,43,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,4,
2,5,7,5,2,6,7,6,2,7,7,7,1,0,1,0,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
1,1,1,2,1,2,1,3,1,3,1,4,1,4,1,5,1,5,1,6,1,6,1,7,1,7,1,7,1,7,0,0,8,0,2,4,
6,8,10,12,14,0,2,2,0,3,3,10,10,1,0,4,6,34,0,16,1,0,0,0,2,19,1,0,0,0,4,29,
1,0,0,0,6,31,1,0,0,0,8,33,1,0,0,0,10,35,1,0,0,0,12,37,1,0,0,0,14,39,1,0,
0,0,16,17,3,2,1,0,17,18,5,0,0,1,18,1,1,0,0,0,19,20,3,4,2,0,20,21,3,6,3,0,
21,22,5,1,0,0,22,23,3,8,4,0,23,24,3,10,5,0,24,25,5,2,0,0,25,26,3,12,6,0,
26,27,5,2,0,0,27,28,3,14,7,0,28,3,1,0,0,0,29,30,5,8,0,0,30,5,1,0,0,0,31,
32,5,9,0,0,32,7,1,0,0,0,33,34,5,9,0,0,34,9,1,0,0,0,35,36,7,0,0,0,36,11,1,
0,0,0,37,38,7,1,0,0,38,13,1,0,0,0,39,40,5,7,0,0,40,41,5,11,0,0,41,15,1,0,
0,0,0];


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

const sharedContextCache = new antlr4.atn.PredictionContextCache();

export default class vueloParser extends antlr4.Parser {

    static grammarFileName = "vuelo.g4";
    static literalNames = [ null, "'-'", "','", "'NOW'", "'ON_TIME'", "'DELAYED'", 
                            "'CANCELLED'", "'Gate:'" ];
    static symbolicNames = [ null, null, null, null, null, null, null, null, 
                             "CODIGO_VUELO", "CODIGO_IATA", "HORA_RELOJ", 
                             "PUERTA_ID", "WS" ];
    static ruleNames = [ "prog", "lineaVuelo", "codigoVuelo", "aeropuertoSalida", 
                         "aeropuertoLlegada", "hora", "estado", "puerta" ];

    constructor(input) {
        super(input);
        this._interp = new antlr4.atn.ParserATNSimulator(this, atn, decisionsToDFA, sharedContextCache);
        this.ruleNames = vueloParser.ruleNames;
        this.literalNames = vueloParser.literalNames;
        this.symbolicNames = vueloParser.symbolicNames;
    }



	prog() {
	    let localctx = new ProgContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 0, vueloParser.RULE_prog);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 16;
	        this.lineaVuelo();
	        this.state = 17;
	        this.match(vueloParser.EOF);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	lineaVuelo() {
	    let localctx = new LineaVueloContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 2, vueloParser.RULE_lineaVuelo);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 19;
	        this.codigoVuelo();
	        this.state = 20;
	        this.aeropuertoSalida();
	        this.state = 21;
	        this.match(vueloParser.T__0);
	        this.state = 22;
	        this.aeropuertoLlegada();
	        this.state = 23;
	        this.hora();
	        this.state = 24;
	        this.match(vueloParser.T__1);
	        this.state = 25;
	        this.estado();
	        this.state = 26;
	        this.match(vueloParser.T__1);
	        this.state = 27;
	        this.puerta();
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	codigoVuelo() {
	    let localctx = new CodigoVueloContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 4, vueloParser.RULE_codigoVuelo);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 29;
	        this.match(vueloParser.CODIGO_VUELO);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	aeropuertoSalida() {
	    let localctx = new AeropuertoSalidaContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 6, vueloParser.RULE_aeropuertoSalida);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 31;
	        this.match(vueloParser.CODIGO_IATA);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	aeropuertoLlegada() {
	    let localctx = new AeropuertoLlegadaContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 8, vueloParser.RULE_aeropuertoLlegada);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 33;
	        this.match(vueloParser.CODIGO_IATA);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	hora() {
	    let localctx = new HoraContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 10, vueloParser.RULE_hora);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 35;
	        _la = this._input.LA(1);
	        if(!(_la===3 || _la===10)) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	estado() {
	    let localctx = new EstadoContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 12, vueloParser.RULE_estado);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 37;
	        _la = this._input.LA(1);
	        if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 112) !== 0))) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	puerta() {
	    let localctx = new PuertaContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 14, vueloParser.RULE_puerta);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 39;
	        this.match(vueloParser.T__6);
	        this.state = 40;
	        this.match(vueloParser.PUERTA_ID);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


}

vueloParser.EOF = antlr4.Token.EOF;
vueloParser.T__0 = 1;
vueloParser.T__1 = 2;
vueloParser.T__2 = 3;
vueloParser.T__3 = 4;
vueloParser.T__4 = 5;
vueloParser.T__5 = 6;
vueloParser.T__6 = 7;
vueloParser.CODIGO_VUELO = 8;
vueloParser.CODIGO_IATA = 9;
vueloParser.HORA_RELOJ = 10;
vueloParser.PUERTA_ID = 11;
vueloParser.WS = 12;

vueloParser.RULE_prog = 0;
vueloParser.RULE_lineaVuelo = 1;
vueloParser.RULE_codigoVuelo = 2;
vueloParser.RULE_aeropuertoSalida = 3;
vueloParser.RULE_aeropuertoLlegada = 4;
vueloParser.RULE_hora = 5;
vueloParser.RULE_estado = 6;
vueloParser.RULE_puerta = 7;

class ProgContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = vueloParser.RULE_prog;
    }

	lineaVuelo() {
	    return this.getTypedRuleContext(LineaVueloContext,0);
	};

	EOF() {
	    return this.getToken(vueloParser.EOF, 0);
	};

	enterRule(listener) {
	    if(listener instanceof vueloListener ) {
	        listener.enterProg(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof vueloListener ) {
	        listener.exitProg(this);
		}
	}


}



class LineaVueloContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = vueloParser.RULE_lineaVuelo;
    }

	codigoVuelo() {
	    return this.getTypedRuleContext(CodigoVueloContext,0);
	};

	aeropuertoSalida() {
	    return this.getTypedRuleContext(AeropuertoSalidaContext,0);
	};

	aeropuertoLlegada() {
	    return this.getTypedRuleContext(AeropuertoLlegadaContext,0);
	};

	hora() {
	    return this.getTypedRuleContext(HoraContext,0);
	};

	estado() {
	    return this.getTypedRuleContext(EstadoContext,0);
	};

	puerta() {
	    return this.getTypedRuleContext(PuertaContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof vueloListener ) {
	        listener.enterLineaVuelo(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof vueloListener ) {
	        listener.exitLineaVuelo(this);
		}
	}


}



class CodigoVueloContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = vueloParser.RULE_codigoVuelo;
    }

	CODIGO_VUELO() {
	    return this.getToken(vueloParser.CODIGO_VUELO, 0);
	};

	enterRule(listener) {
	    if(listener instanceof vueloListener ) {
	        listener.enterCodigoVuelo(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof vueloListener ) {
	        listener.exitCodigoVuelo(this);
		}
	}


}



class AeropuertoSalidaContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = vueloParser.RULE_aeropuertoSalida;
    }

	CODIGO_IATA() {
	    return this.getToken(vueloParser.CODIGO_IATA, 0);
	};

	enterRule(listener) {
	    if(listener instanceof vueloListener ) {
	        listener.enterAeropuertoSalida(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof vueloListener ) {
	        listener.exitAeropuertoSalida(this);
		}
	}


}



class AeropuertoLlegadaContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = vueloParser.RULE_aeropuertoLlegada;
    }

	CODIGO_IATA() {
	    return this.getToken(vueloParser.CODIGO_IATA, 0);
	};

	enterRule(listener) {
	    if(listener instanceof vueloListener ) {
	        listener.enterAeropuertoLlegada(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof vueloListener ) {
	        listener.exitAeropuertoLlegada(this);
		}
	}


}



class HoraContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = vueloParser.RULE_hora;
    }

	HORA_RELOJ() {
	    return this.getToken(vueloParser.HORA_RELOJ, 0);
	};

	enterRule(listener) {
	    if(listener instanceof vueloListener ) {
	        listener.enterHora(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof vueloListener ) {
	        listener.exitHora(this);
		}
	}


}



class EstadoContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = vueloParser.RULE_estado;
    }


	enterRule(listener) {
	    if(listener instanceof vueloListener ) {
	        listener.enterEstado(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof vueloListener ) {
	        listener.exitEstado(this);
		}
	}


}



class PuertaContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = vueloParser.RULE_puerta;
    }

	PUERTA_ID() {
	    return this.getToken(vueloParser.PUERTA_ID, 0);
	};

	enterRule(listener) {
	    if(listener instanceof vueloListener ) {
	        listener.enterPuerta(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof vueloListener ) {
	        listener.exitPuerta(this);
		}
	}


}




vueloParser.ProgContext = ProgContext; 
vueloParser.LineaVueloContext = LineaVueloContext; 
vueloParser.CodigoVueloContext = CodigoVueloContext; 
vueloParser.AeropuertoSalidaContext = AeropuertoSalidaContext; 
vueloParser.AeropuertoLlegadaContext = AeropuertoLlegadaContext; 
vueloParser.HoraContext = HoraContext; 
vueloParser.EstadoContext = EstadoContext; 
vueloParser.PuertaContext = PuertaContext; 
