import type * as PrismNamespace from 'prismjs';

/**
 * Prism grammar for AngelScript, plus the GTASA: Online server API.
 * Use it in Markdown as ```angelscript (alias: ```as).
 */
export default function registerAngelScript(Prism: typeof PrismNamespace): void {
  Prism.languages.angelscript = {
    comment: [
      {pattern: /\/\*[\s\S]*?\*\//, greedy: true},
      {pattern: /\/\/.*/, greedy: true},
    ],
    string: [
      {pattern: /"""[\s\S]*?"""/, greedy: true},
      {pattern: /"(?:\\.|[^"\\\r\n])*"/, greedy: true},
      {pattern: /'(?:\\.|[^'\\\r\n])*'/, greedy: true},
    ],
    // #include "file.as", #if, #endif
    directive: {
      pattern: /^[ \t]*#\w+/m,
      alias: 'keyword',
    },
    // Names declared by class / interface / enum / namespace, and the base list after ':'.
    'class-name': [
      {
        pattern: /(\b(?:class|interface|enum|namespace|mixin\s+class)\s+)\w+/,
        lookbehind: true,
      },
      // A user type in a declaration: `Player p`, `Player@ p`, `array<Player@>`.
      {
        pattern: /\b[A-Z]\w*(?=@|\s+\w|\s*>)/,
      },
    ],
    keyword:
      /\b(?:abstract|and|auto|break|case|cast|catch|class|const|continue|default|delete|do|else|enum|explicit|external|final|for|foreach|from|funcdef|function|get|if|import|in|inout|interface|is|mixin|namespace|not|or|out|override|private|property|protected|return|set|shared|super|switch|this|try|typedef|while|xor)\b/,
    builtin:
      /\b(?:void|bool|int|int8|int16|int32|int64|uint|uint8|uint16|uint32|uint64|float|double|string|array|dictionary|any|ref)\b/,
    boolean: /\b(?:true|false)\b/,
    constant: /\b(?:null|[A-Z][A-Z0-9]*_[A-Z0-9_]*|[A-Z]{2,}[A-Z0-9]*)\b/,
    // Handlers the server calls and functions it provides.
    'server-api': {
      pattern:
        /\b(?:onStart|onTick|onPlayerJoin|onPlayerLeave|log|playerCount|vehicleCount|pedCount)(?=\s*\()/,
      alias: 'function',
    },
    function: /\b[a-zA-Z_]\w*(?=\s*\()/,
    number:
      /\b0[xX][\da-fA-F]+\b|\b0[bB][01]+\b|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:[eE][+-]?\d+)?[fF]?/,
    operator: /!is\b|&(?:in|out|inout)\b|@|\+\+|--|&&|\|\||\^\^|<<=?|>>>?=?|[-+*/%&|^!=<>]=?|\?|~|::/,
    punctuation: /[{}[\];(),.:]/,
  };
  Prism.languages.as = Prism.languages.angelscript;
}
