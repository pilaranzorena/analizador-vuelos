import fs from 'fs';
import antlr4 from 'antlr4';
import vueloLexer from './vueloLexer.js';
import vueloParser from './vueloParser.js';

class ManejadorErrores extends antlr4.error.ErrorListener {
    constructor() {
        super();
        this.tieneErrores = false;
    }
    syntaxError(recognizer, offendingSymbol, line, column, msg, e) {
        this.tieneErrores = true;
        console.error(` ERROR en Línea ${line}:${column} -> ${msg}`);
    }
}

function ejecutarAnalizador() {
    // CAMBIAR AQUÍ EL ARCHIVO A PROBAR: 'correcto1.txt', 'correcto2.txt', 'incorrecto1.txt', 'incorrecto2.txt'
    const archivoEntrada = 'correcto1.txt'; 

    if (!fs.existsSync(archivoEntrada)) {
        console.error(`Error: No se encontró el archivo '${archivoEntrada}'`);
        return;
    }

    const input = fs.readFileSync(archivoEntrada, 'utf-8');
    const chars = new antlr4.InputStream(input);
    const lexer = new vueloLexer(chars);
    const tokens = new antlr4.CommonTokenStream(lexer);
    const parser = new vueloParser(tokens);

    const detectorErrores = new ManejadorErrores();
    parser.removeErrorListeners();
    parser.addErrorListener(detectorErrores);

    console.log(`=== ANALIZANDO ARCHIVO: ${archivoEntrada} ===\n`);
    console.log("=== TAREA 2: TABLA DE LEXEMAS Y TOKENS ===");
    tokens.fill();
    console.log(`${"LEXEMA".padEnd(20)} | ${"TOKEN"}`);
    console.log("-".repeat(40));
    
    tokens.tokens.forEach(t => {
        if (t.type !== antlr4.Token.EOF) {
            const nombreToken = parser.symbolicNames[t.type] || t.text;
            console.log(`${t.text.padEnd(20)} | ${nombreToken}`);
        }
    });
    console.log("\n");

    tokens.reset();
    const tree = parser.prog();

    if (detectorErrores.tieneErrores) {
        console.log("⚠️ El análisis falló debido a los errores mostrados arriba.");
        return;
    }
    console.log(" Análisis Léxico y Sintáctico Exitoso (Sin errores).\n");

    console.log("=== TAREA 3: ÁRBOL DE ANÁLISIS SINTÁCTICO ===");
    console.log(tree.toStringTree(parser.ruleNames));
    console.log("\n");

    console.log("=== TAREA 4: TRADUCCIÓN A JAVASCRIPT ===");
    const nodoLinea = tree.lineaVuelo();
    
    const v_codigo = nodoLinea.codigoVuelo().getText();
    const v_origen = nodoLinea.aeropuertoSalida().getText();
    const v_destino = nodoLinea.aeropuertoLlegada().getText();
    const v_hora = nodoLinea.hora().getText();
    const v_estado = nodoLinea.estado().getText();
    const v_puerta = nodoLinea.puerta().PUERTA_ID().getText();

    const codigoTraducidoJS = `const flight = {
  code: "${v_codigo}",
  from: "${v_origen}",
  to: "${v_destino}",
  time: "${v_hora}",
  status: "${v_estado}",
  gate: "${v_puerta}"
};`;

    console.log(codigoTraducidoJS);
    console.log("\n");

    console.log("=== EJECUCIÓN DEL CÓDIGO TRADUCIDO ===");
    try {
        eval(codigoTraducidoJS + "\nconsole.log('Objeto ejecutado en JS:', flight);");
    } catch (err) {
        console.error("Error al interpretar:", err.message);
    }
}

ejecutarAnalizador();