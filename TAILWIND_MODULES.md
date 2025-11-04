# Tailwind CSS em Módulos do Monorepo

Guia para configurar Tailwind CSS v4 para funcionar com módulos internos que exportam componentes com classes Tailwind.

## O Problema

Quando você cria componentes com classes Tailwind em um módulo interno (como `@serrapoc/users`) e os importa no Next.js, as classes não são aplicadas porque:

1. O Tailwind CSS v4 escaneia apenas os arquivos da aplicação por padrão
2. Os módulos são buildados e ficam em `node_modules/@serrapoc/users/dist/`
3. O Tailwind precisa ser configurado para escanear esses arquivos também

## Solução 1: Diretiva @source (Tailwind v4) ✅ Implementada

No arquivo `apps/web/src/app/globals.css`, adicione a diretiva `@source`:

### Opção A: Todos os pacotes @serrapoc (Recomendado) 🌟

```css
@import "tailwindcss";

/* Escaneia TODOS os pacotes @serrapoc automaticamente */
@source "../../node_modules/@serrapoc/*/dist/**/*.js";
```

**Vantagens:**
- ✅ **Automático**: Novos módulos são incluídos automaticamente
- ✅ Não precisa editar o CSS ao adicionar módulos
- ✅ Mantém consistência no monorepo

**Desvantagens:**
- ⚠️ Pode ser ligeiramente mais lento se houver muitos módulos
- ⚠️ Escaneia todos os pacotes mesmo se não usarem Tailwind

### Opção B: Módulo específico

```css
@import "tailwindcss";

@source "../../node_modules/@serrapoc/users/dist/**/*.js";
```

**Vantagens:**
- ✅ Mais rápido (escaneia menos arquivos)
- ✅ Controle granular

**Desvantagens:**
- ❌ Precisa adicionar linha para cada novo módulo
- ❌ Fácil esquecer ao criar novos módulos

### Opção C: Múltiplos pacotes específicos

```css
@import "tailwindcss";

@source "../../node_modules/@serrapoc/users/dist/**/*.js";
@source "../../node_modules/@serrapoc/products/dist/**/*.js";
@source "../../node_modules/@serrapoc/orders/dist/**/*.js";
```

**Quando usar:** Se você tem muitos módulos mas só alguns usam Tailwind

## Solução 2: Escanear Código Fonte (Alternativa)

Se preferir escanear o código fonte ao invés dos arquivos buildados:

### Opção A: Todos os módulos (Automático)

```css
@source "../../../modules/*/src/**/*.{ts,tsx}";
```

**Vantagens:**
- ✅ **Automático**: Novos módulos incluídos automaticamente
- ✅ Hot reload funciona melhor no desenvolvimento
- ✅ Não precisa rebuild do módulo

**Desvantagens:**
- ⚠️ Pode ser mais lento (mais arquivos para escanear)
- ⚠️ Escaneia arquivos TypeScript (não o bundle final)

### Opção B: Módulo específico

```css
@source "../../../modules/users/src/**/*.{ts,tsx}";
```

**Quando usar:** Desenvolvimento ativo em um módulo específico

## Solução 3: Configuração via tailwind.config.js (Tailwind v3)

Se estiver usando Tailwind v3, crie um `tailwind.config.js`:

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    '../../modules/*/src/**/*.{js,ts,jsx,tsx}',
    // ou
    './node_modules/@serrapoc/*/dist/**/*.js',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

## Workflow Recomendado

### Desenvolvimento

1. **Terminal 1**: Watch mode no módulo
   ```bash
   pnpm --filter @serrapoc/users run dev
   ```

2. **Terminal 2**: Next.js dev server
   ```bash
   pnpm --filter web run dev
   ```

Com isso, mudanças no módulo são automaticamente rebuildadas e o Tailwind detecta as novas classes.

### Produção

1. Build todos os módulos:
   ```bash
   pnpm -r --filter './modules/*' run build
   ```

2. Build do Next.js:
   ```bash
   pnpm --filter web run build
   ```

## Boas Práticas

### 1. Use classes Tailwind padrão

```tsx
// ✅ Bom - classes completas
<div className="border border-emerald-500 p-8">

// ❌ Evite - concatenação dinâmica
<div className={`border border-${color}-500 p-8`}>
```

O Tailwind precisa ver as classes completas no código para incluí-las no build.

### 2. Safelist para classes dinâmicas

Se realmente precisar de classes dinâmicas, use safelist no Tailwind v3:

```js
// tailwind.config.js
module.exports = {
  safelist: [
    'border-emerald-500',
    'border-blue-500',
    'border-red-500',
  ],
}
```

No Tailwind v4, use `@utility` no CSS:

```css
@utility border-emerald-500 {
  border-color: rgb(16 185 129);
}
```

### 3. Design System Compartilhado

Para garantir consistência, considere criar um design system:

```tsx
// modules/design-system/src/components/Card.tsx
export function Card({ children, variant = 'default' }) {
  const variants = {
    default: 'border border-gray-200 p-4',
    highlighted: 'border border-emerald-500 p-4',
  }
  
  return (
    <div className={variants[variant]}>
      {children}
    </div>
  )
}
```

## Verificação

Para verificar se o Tailwind está escaneando corretamente:

1. Adicione uma classe única no módulo:
   ```tsx
   <div className="border-8 border-purple-500">Test</div>
   ```

2. Rebuild o módulo:
   ```bash
   pnpm --filter @serrapoc/users run build
   ```

3. Inspecione o elemento no navegador
   - Se os estilos aparecem: ✅ Configuração correta
   - Se não aparecem: ❌ Verifique a diretiva `@source`

## Troubleshooting

### Classes não aparecem

1. **Verifique se o módulo foi buildado**
   ```bash
   ls -la modules/users/dist/
   ```

2. **Verifique se o caminho do @source está correto**
   ```bash
   ls -la apps/web/node_modules/@serrapoc/users/dist/
   ```

3. **Limpe o cache do Next.js**
   ```bash
   rm -rf apps/web/.next
   pnpm --filter web run dev
   ```

### Classes aparecem mas não funcionam

- Verifique se há conflitos de CSS
- Verifique a ordem de importação no `layout.tsx`
- Use DevTools para inspecionar quais estilos estão sendo aplicados

### Performance lenta

Se o Tailwind está demorando muito:

1. Seja mais específico no `@source`:
   ```css
   /* Ao invés de */
   @source "../../node_modules/@serrapoc/*/dist/**/*.js";
   
   /* Use */
   @source "../../node_modules/@serrapoc/users/dist/**/*.js";
   ```

2. Considere usar apenas os módulos que realmente usam Tailwind

## Recomendações por Cenário

### 🚀 Produção
```css
/* Escaneia bundles otimizados */
@source "../../node_modules/@serrapoc/*/dist/**/*.js";
```
- Mais rápido
- Apenas código buildado
- Automático para novos módulos

### 🔧 Desenvolvimento Ativo
```css
/* Escaneia código fonte para hot reload */
@source "../../../modules/*/src/**/*.{ts,tsx}";
```
- Hot reload instantâneo
- Não precisa rebuild
- Automático para novos módulos

### 🎯 Híbrido (Melhor dos dois mundos)
```css
/* Produção: bundles */
@source "../../node_modules/@serrapoc/*/dist/**/*.js";

/* Desenvolvimento: código fonte */
@source "../../../modules/*/src/**/*.{ts,tsx}";
```
- Funciona em ambos os cenários
- Redundante mas seguro
- Automático para novos módulos

### 📦 Monorepo Grande (Performance)
```css
/* Apenas módulos que usam Tailwind */
@source "../../node_modules/@serrapoc/users/dist/**/*.js";
@source "../../node_modules/@serrapoc/products/dist/**/*.js";
/* Adicione conforme necessário */
```
- Controle fino
- Melhor performance
- Requer manutenção manual

## Resumo

Para fazer Tailwind funcionar em módulos:

1. ✅ Use glob pattern `@serrapoc/*/dist/**/*.js` para automação
2. ✅ Ou escaneia código fonte `modules/*/src/**/*.{ts,tsx}` para hot reload
3. ✅ Build o módulo antes de usar em produção
4. ✅ Use classes Tailwind completas (não dinâmicas)
5. ✅ Novos módulos são incluídos automaticamente com `*`

A configuração atual usa glob pattern e está pronta para escalar! 🎉
