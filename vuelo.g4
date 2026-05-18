grammar vuelo;

prog
    : lineaVuelo EOF
    ;

lineaVuelo
    : codigoVuelo aeropuertoSalida '-' aeropuertoLlegada hora ',' estado ',' puerta
    ;

codigoVuelo       : CODIGO_VUELO ;
aeropuertoSalida  : CODIGO_IATA ;
aeropuertoLlegada : CODIGO_IATA ;
hora              : HORA_RELOJ | 'NOW' ;
estado            : 'ON_TIME' | 'DELAYED' | 'CANCELLED' ;
puerta            : 'Gate:' PUERTA_ID ;

CODIGO_VUELO : LETRA LETRA DIGITO DIGITO DIGITO ;
CODIGO_IATA  : LETRA LETRA LETRA ;
HORA_RELOJ   : DIGITO DIGITO ':' DIGITO DIGITO ;
PUERTA_ID    : LETRA DIGITO+ ;

fragment LETRA  : [a-zA-Z] ;
fragment DIGITO : [0-9] ;

WS : [ \t\r\n]+ -> skip ;