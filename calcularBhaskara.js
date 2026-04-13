function calcularBhaskara(a, b, c) {
  // 1. Calcular o discriminante (Delta)
  const delta = (b * b) - (4 * a * c);

  // 2. Validações
  if (a === 0) {
    return "O valor de 'a' deve ser diferente de 0.";
  } else if (delta < 0) {
    return "Sem raízes reais (Delta negativo).";
  } else {
    // 3. Calcular as raízes
    const x1 = (-b + Math.sqrt(delta)) / (2 * a);
    const x2 = (-b - Math.sqrt(delta)) / (2 * a);
    
    return {
      delta: delta,
      x1: x1,
      x2: x2
    };
  }
}

// Exemplo de uso:
// Equação: 1x² - 5x + 6 = 0 (a=1, b=-5, c=6)
const resultado = calcularBhaskara(1, -5, 6);
console.log(resultado); 
// Saída: { delta: 1, x1: 3, x2: 2 }
