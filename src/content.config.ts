import { defineCollection, z } from 'astro:content';
import { file } from 'astro/loaders';

const corridas = defineCollection({
  loader: file('src/data/corridas.json'),
  schema: z
    .object({
      id: z.string().min(2),
      nome: z.string().min(3),
      mes: z.string().regex(/^\d{4}-\d{2}$/, 'Use o formato AAAA-MM'),
      data: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/, 'Use o formato AAAA-MM-DD')
        .optional(),
      horario: z.string().optional(),
      cidade: z.enum([
        'Petrolina',
        'Juazeiro',
        'Sobradinho',
        'Petrolina / Juazeiro',
        'Petrolina / Juazeiro / Sobradinho',
      ]),
      estado: z.enum(['PE', 'BA', 'PE / BA']),
      bairro: z.string(),
      localLargada: z.string(),
      linkMaps: z.string().url().optional(),
      distancias: z.array(z.string()).min(1),
      modalidade: z.enum([
        'rua',
        'trail',
        'noturna',
        'kids',
        'triathlon',
        'obstaculos',
      ]),
      status: z.enum(['inscricoes-abertas', 'em-breve', 'esgotada', 'encerrada']),
      organizador: z.string(),
      plataforma: z.string().optional(),
      linkInscricao: z.string().url().optional(),
      resumo: z.string(),
      retiradaKit: z.string().optional(),
      observacoes: z.string().optional(),
      cupom: z
        .object({
          codigo: z.string(),
          desconto: z.string(),
          observacao: z.string().optional(),
        })
        .optional(),
      destaque: z.boolean().default(false),
      dataConfirmada: z.boolean().default(false),
    })
    .refine(
      (item) => !item.data || item.data.startsWith(item.mes),
      'O campo "data" precisa pertencer ao mesmo mês informado em "mes".'
    )
    .refine(
      (item) => !item.dataConfirmada || Boolean(item.data && item.linkInscricao),
      'Corridas com dataConfirmada=true precisam ter "data" e "linkInscricao".'
    ),
});

const ondeTreinar = defineCollection({
  loader: file('src/data/onde-treinar.json'),
  schema: z.object({
    id: z.string(),
    nome: z.string(),
    cidade: z.enum(['Petrolina', 'Juazeiro', 'Sobradinho', 'Petrolina / Juazeiro']),
    estado: z.enum(['PE', 'BA', 'PE / BA']),
    extensao: z.string(),
    piso: z.string(),
    melhoresHorarios: z.string(),
    iluminacao: z.string(),
    destaque: z.string(),
    descricao: z.string(),
    dicas: z.array(z.string()),
    linkMaps: z.string().url(),
  }),
});

const assessorias = defineCollection({
  loader: file('src/data/assessorias.json'),
  schema: z.object({
    id: z.string(),
    nome: z.string(),
    tipo: z.enum(['assessoria', 'grupo']),
    cidade: z.enum(['Petrolina', 'Juazeiro', 'Sobradinho', 'Petrolina / Juazeiro']),
    foco: z.string(),
    locaisTreino: z.string(),
    descricao: z.string(),
    instagram: z.string().optional(),
    site: z.string().url().optional(),
  }),
});

const fotos = defineCollection({
  loader: file('src/data/fotos.json'),
  schema: z.object({
    id: z.string(),
    nome: z.string(),
    categoria: z.enum(['fotos', 'inscricoes']),
    descricao: z.string(),
    url: z.string().url(),
    destaque: z.string().optional(),
    cupom: z
      .object({
        codigo: z.string(),
        desconto: z.string(),
      })
      .optional(),
  }),
});

const cupons = defineCollection({
  loader: file('src/data/cupons.json'),
  schema: z.object({
    id: z.string().min(2),
    titulo: z.string().min(3),
    parceiro: z.string().min(2),
    categoria: z.enum(['corrida', 'fotos', 'loja', 'assessoria']),
    codigo: z.string().min(2),
    desconto: z.string().min(2),
    descricao: z.string(),
    validade: z.string().optional(),
    url: z.string().url(),
    ativo: z.boolean().default(true),
  }),
});

const parceiros = defineCollection({
  loader: file('src/data/parceiros.json'),
  schema: z.object({
    id: z.string().min(2),
    nome: z.string().min(2),
    segmento: z.string().min(2),
    cidade: z.string().min(2),
    descricao: z.string(),
    beneficio: z.string().optional(),
    url: z.string().url(),
    destaque: z.boolean().default(false),
    ativo: z.boolean().default(true),
  }),
});

const equipamentos = defineCollection({
  loader: file('src/data/equipamentos.json'),
  schema: z.object({
    id: z.string().min(2),
    nome: z.string().min(3),
    categoria: z.enum(['protecao-solar', 'hidratacao', 'calcados', 'relogios', 'nutricao']),
    paraQuem: z.string(),
    motivoVale: z.string(),
    faixaPreco: z.string(),
    destaque: z.string().optional(),
    ofertas: z
      .array(
        z.object({
          loja: z.enum(['Amazon', 'Mercado Livre', 'Centauro', 'Site Oficial']),
          url: z.string().url(),
        })
      )
      .min(1),
  }),
});

export const collections = {
  corridas,
  ondeTreinar,
  assessorias,
  fotos,
  cupons,
  parceiros,
  equipamentos,
};
