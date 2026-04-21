const clasificarTriangulo = require('./triangle');

// Clases de equivalencia validas

test('Equilatero', () => {
  // Arrange
  const a = 5, b = 5, c = 5;
  // Act
  const result = clasificarTriangulo(a, b, c);
  // Assert
  expect(result).toBe('Equilatero');
});

test('Isosceles_AB', () => {
  // Arrange
  const a = 5, b = 5, c = 3;
  // Act
  const result = clasificarTriangulo(a, b, c);
  // Assert
  expect(result).toBe('Isosceles');
});

test('Isosceles_BC', () => {
  // Arrange
  const a = 3, b = 5, c = 5;
  // Act
  const result = clasificarTriangulo(a, b, c);
  // Assert
  expect(result).toBe('Isosceles');
});

test('Isosceles_AC', () => {
  // Arrange
  const a = 5, b = 3, c = 5;
  // Act
  const result = clasificarTriangulo(a, b, c);
  // Assert
  expect(result).toBe('Isosceles');
});

test('Escaleno', () => {
  // Arrange
  const a = 3, b = 4, c = 5;
  // Act
  const result = clasificarTriangulo(a, b, c);
  // Assert
  expect(result).toBe('Escaleno');
});

// Clases de equivalencia invalidas

test('NoEsTriangulo_A', () => {
  // Arrange
  const a = 10, b = 3, c = 3;
  // Act & Assert
  expect(() => clasificarTriangulo(a, b, c)).toThrow('No forma un triangulo valido');
});

test('NoEsTriangulo_B', () => {
  // Arrange
  const a = 3, b = 10, c = 3;
  // Act & Assert
  expect(() => clasificarTriangulo(a, b, c)).toThrow('No forma un triangulo valido');
});

test('NoEsTriangulo_C', () => {
  // Arrange
  const a = 3, b = 3, c = 10;
  // Act & Assert
  expect(() => clasificarTriangulo(a, b, c)).toThrow('No forma un triangulo valido');
});

test('LadoCero', () => {
  // Arrange
  const a = 0, b = 5, c = 5;
  // Act & Assert
  expect(() => clasificarTriangulo(a, b, c)).toThrow('Los lados deben ser positivos');
});

test('LadoNegativo', () => {
  // Arrange
  const a = -3, b = 5, c = 5;
  // Act & Assert
  expect(() => clasificarTriangulo(a, b, c)).toThrow('Los lados deben ser positivos');
});

test('LadoDecimal', () => {
  // Arrange
  const a = 3.5, b = 4, c = 5;
  // Act & Assert
  expect(() => clasificarTriangulo(a, b, c)).toThrow('Los lados deben ser enteros');
});

test('ParametrosFaltantes', () => {
  // Arrange
  const a = 3, b = 4;
  // Act & Assert
  expect(() => clasificarTriangulo(a, b, undefined)).toThrow('Los lados deben ser enteros');
});

// Condiciones de borde

test('CasiEquilatero', () => {
  // Arrange
  const a = 5, b = 5, c = 4;
  // Act
  const result = clasificarTriangulo(a, b, c);
  // Assert
  expect(result).toBe('Isosceles');
});

test('CasiIsosceles', () => {
  // Arrange
  const a = 5, b = 6, c = 4;
  // Act
  const result = clasificarTriangulo(a, b, c);
  // Assert
  expect(result).toBe('Escaleno');
});

test('MuyPequeno', () => {
  // Arrange
  const a = 1, b = 1, c = 1;
  // Act
  const result = clasificarTriangulo(a, b, c);
  // Assert
  expect(result).toBe('Equilatero');
});

test('MuyGrande', () => {
  // Arrange
  const a = 100000, b = 100000, c = 100000;
  // Act
  const result = clasificarTriangulo(a, b, c);
  // Assert
  expect(result).toBe('Equilatero');
});

test('FueraDeRango', () => {
  // Arrange
  const a = Number.MAX_SAFE_INTEGER, b = 1, c = 1;
  // Act & Assert
  expect(() => clasificarTriangulo(a, b, c)).toThrow('No forma un triangulo valido');
});

test('LadoCortoLargo_ABC', () => {
  // Arrange
  const a = 1, b = 100, c = 100;
  // Act
  const result = clasificarTriangulo(a, b, c);
  // Assert
  expect(result).toBe('Isosceles');
});

test('LadoCortoLargo_BAC', () => {
  // Arrange
  const a = 100, b = 1, c = 100;
  // Act
  const result = clasificarTriangulo(a, b, c);
  // Assert
  expect(result).toBe('Isosceles');
});

test('LadoCortoLargo_BCA', () => {
  // Arrange
  const a = 100, b = 100, c = 1;
  // Act
  const result = clasificarTriangulo(a, b, c);
  // Assert
  expect(result).toBe('Isosceles');
});

test('IgualASuma_A', () => {
  // Arrange
  const a = 10, b = 5, c = 5;
  // Act & Assert
  expect(() => clasificarTriangulo(a, b, c)).toThrow('No forma un triangulo valido');
});

test('IgualASuma_B', () => {
  // Arrange
  const a = 5, b = 10, c = 5;
  // Act & Assert
  expect(() => clasificarTriangulo(a, b, c)).toThrow('No forma un triangulo valido');
});

test('IgualASuma_C', () => {
  // Arrange
  const a = 5, b = 5, c = 10;
  // Act & Assert
  expect(() => clasificarTriangulo(a, b, c)).toThrow('No forma un triangulo valido');
});

test('MenorASuma_A', () => {
  // Arrange
  const a = 9, b = 5, c = 5;
  // Act
  const result = clasificarTriangulo(a, b, c);
  // Assert
  expect(result).toBe('Isosceles');
});

test('MenorASuma_B', () => {
  // Arrange
  const a = 5, b = 9, c = 5;
  // Act
  const result = clasificarTriangulo(a, b, c);
  // Assert
  expect(result).toBe('Isosceles');
});

test('MenorASuma_C', () => {
  // Arrange
  const a = 5, b = 5, c = 9;
  // Act
  const result = clasificarTriangulo(a, b, c);
  // Assert
  expect(result).toBe('Isosceles');
});

test('MayorASuma_A', () => {
  // Arrange
  const a = 11, b = 5, c = 5;
  // Act & Assert
  expect(() => clasificarTriangulo(a, b, c)).toThrow('No forma un triangulo valido');
});

test('MayorASuma_B', () => {
  // Arrange
  const a = 5, b = 11, c = 5;
  // Act & Assert
  expect(() => clasificarTriangulo(a, b, c)).toThrow('No forma un triangulo valido');
});

test('MayorASuma_C', () => {
  // Arrange
  const a = 5, b = 5, c = 11;
  // Act & Assert
  expect(() => clasificarTriangulo(a, b, c)).toThrow('No forma un triangulo valido');
});
