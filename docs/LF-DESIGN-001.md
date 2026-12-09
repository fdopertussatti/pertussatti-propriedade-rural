# LF-DESIGN-001 — Linha Formosa
Status: plano de execução aprovado em conceito em 2026-12-09; implementação e homologação pendentes.

## Estratégia
Duas experiências independentes no mesmo projeto Next.js, com dados e mídia compartilhados. /venda: página comercial editorial premium. /explorar: atlas rural imersivo. Preservar / e produção atual até homologação. Branch de trabalho redesign/propriedade-v2.

## Acervo
Pasta original: https://drive.google.com/drive/folders/1tGs7ixV94Vfbp8CJN9PcNN7hUFaAUuiX
Inventário inicial: 118 JPEG, 31.444.283 bytes, 39 nomes distintos. Amostra de 20 imagens examinada: perspectivas aéreas regionais, aproximações de aviários, construções, açudes, áreas agrícolas e vegetação. Nomes repetidos não implicam conteúdo duplicado. Originais intocados. Curadoria por conteúdo, resolução, nitidez, diversidade, composição e similaridade perceptual; remover EXIF sensível de derivados públicos; gerar WebP/AVIF responsivos; registrar origem por ID do Drive, assunto e recorte. Nenhuma fotografia ilustrativa deve ser confundida com imagem real.

## A — /venda
Hero aéreo real com chamada discreta, indicadores, narrativa visual em capítulos de terra, avicultura, água, infraestrutura e energia, moradia, equipamentos, galeria temática, localização, contato/WhatsApp. CTA para /explorar. Priorizar carregamento rápido, mobile, SEO, Open Graph com foto real, acessibilidade e conversão. Preservar conteúdo cadastrado; reconfirmar atualidade dos números, equipamentos inclusos e condições comerciais. Sem promessas de rendimento.

## B — /explorar
Inspirado nos trabalhos anteriores Orbis (CesiumJS, câmera espacial, interface Liquid Glass), Euler Atlas (WebGL, navegação imersiva), atlas anatômico (seleção, isolamento e LOD). Identidade Linha Formosa própria: verde profundo, marfim, vidro translúcido discreto, tipografia editorial.
Tela inicial: fotografia aérea real cinematográfica, ação Explorar. Atlas em tela cheia: cena central, navegação lateral compacta, painel contextual, controles de câmera, galeria e retorno para /venda. Capítulos: panorama, terra, produção avícola, recursos hídricos, energia/infraestrutura, residência/vida rural, visita. Transições de câmera suaves, hotspots, fotografias contextualizadas, alternância livre/guiada e navegação por toque; painel recolhível no iPad/mobile. Modo acessível 2D sempre disponível.

## Renderização
P0: tour fotográfico espacial com imagens reais de diferentes ângulos; transições orientadas por cenas e pontos confirmados. Não inventar divisas, coordenadas, elevação ou perspectiva intermediária como fotografia real.
P1: Three.js/WebGL via React, glTF/GLB, materiais PBR, LOD, carregamento sob demanda. Modelo 3D derivado de dados reais se disponíveis. Avaliar CesiumJS para contexto geográfico somente após localização/georreferenciamento verificado.
P2: testar fotogrametria a partir do acervo original com cobertura e sobreposição suficientes; alternativa levantamento por drone, ortomosaico e modelo digital de elevação. Fotos comuns não constituem panorama 360°. Qualquer geometria conceitual explicitamente identificada, sem inferência cadastral. Não publicar mapa de limites sem documentação.
P3: tour espacial com visão orbital e, quando dados permitirem, deslocamento em primeira pessoa. Sem efeito de maquete genérica ou 3D decorativo.

## Arquitetura
src/data/property.ts: dados e proveniência.
src/data/media.ts: manifesto curado, categorias, variantes, alt e fontes.
src/app/venda: experiência editorial.
src/app/explorar: experiência imersiva, componentes lazy loaded.
src/components/property: visualizador, hotspots, controles, galeria e CTAs compartilhados.
public/images/property: derivados aprovados; originais permanecem no Drive.
Navegação entre experiências; contato a partir de qualquer cena.

## Sequência
1. Inventário e curadoria de todos os arquivos, duplicatas e classificação.
2. Substituição do conteúdo visual provisório de /venda; revisar dados e responsividade.
3. MVP /explorar com cenas reais e interface espacial; teste de fotogrametria independente.
4. Evoluir renderização 3D conforme dados e fidelidade; revisar desktop, iPad, celular.
5. Verificar build, rotas, contatos, acessibilidade e performance. Preview Vercel e revisão antes de produção.

## Critérios de aceite
Fotografias reais e contextualizadas; nenhuma representação falsa de limites; experiência diferenciada, convincente e leve; interação por toque e teclado; respeito a prefers-reduced-motion; fallback sem WebGL; meta 30 FPS em iPad compatível a medir; nenhuma regressão em /venda; nenhuma publicação definitiva sem validação.
