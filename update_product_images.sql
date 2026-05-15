-- ============================================================
-- ACTUALIZACIÓN DE IMÁGENES DE PRODUCTOS
-- Ejecutar en Supabase SQL Editor
-- ============================================================

UPDATE productos SET foto_url = 'https://images.unsplash.com/photo-1526725702702-5dbe1d942bb4?w=600&q=80'
WHERE titulo ILIKE '%cuaderno espiral%';

UPDATE productos SET foto_url = 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&q=80'
WHERE titulo ILIKE '%cuaderno A4 tapa dura%';

UPDATE productos SET foto_url = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80'
WHERE titulo ILIKE '%carpeta%';

UPDATE productos SET foto_url = 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=600&q=80'
WHERE titulo ILIKE '%lápiz negro%';

UPDATE productos SET foto_url = 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=600&q=80'
WHERE titulo ILIKE '%lapiceras%' OR titulo ILIKE '%birome%';

UPDATE productos SET foto_url = 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=600&q=80'
WHERE titulo ILIKE '%resma%';

UPDATE productos SET foto_url = 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=600&q=80'
WHERE titulo ILIKE '%cartulina%';

UPDATE productos SET foto_url = 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=600&q=80'
WHERE titulo ILIKE '%acrílic%';

UPDATE productos SET foto_url = 'https://images.unsplash.com/photo-1513185158878-8d8c2a2a3da3?w=600&q=80'
WHERE titulo ILIKE '%lápices de colores%' OR titulo ILIKE '%lapices de colores%';

UPDATE productos SET foto_url = 'https://images.unsplash.com/photo-1582736317408-b0f9e57a8e21?w=600&q=80'
WHERE titulo ILIKE '%marcador%' OR titulo ILIKE '%sharpie%';

UPDATE productos SET foto_url = 'https://images.unsplash.com/photo-1586282023438-e21f8f877f2f?w=600&q=80'
WHERE titulo ILIKE '%abrochadora%' OR titulo ILIKE '%grapadora%';

UPDATE productos SET foto_url = 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80'
WHERE titulo ILIKE '%regla%' OR titulo ILIKE '%escuadra%' OR titulo ILIKE '%compás%';

UPDATE productos SET foto_url = 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80'
WHERE titulo ILIKE '%tijera%' OR titulo ILIKE '%cutter%';

UPDATE productos SET foto_url = 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80'
WHERE titulo ILIKE '%glitter%' OR titulo ILIKE '%brillantina%';

UPDATE productos SET foto_url = 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&q=80'
WHERE titulo ILIKE '%goma%' OR titulo ILIKE '%borrador%';

UPDATE productos SET foto_url = 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=600&q=80'
WHERE titulo ILIKE '%corrector%';

UPDATE productos SET foto_url = 'https://images.unsplash.com/photo-1497005367839-6e852de72767?w=600&q=80'
WHERE titulo ILIKE '%tijera%';

UPDATE productos SET foto_url = 'https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=600&q=80'
WHERE titulo ILIKE '%mochila%' OR titulo ILIKE '%bolso%';

-- Fallback: productos sin imagen asignada reciben imagen genérica de librería
UPDATE productos SET foto_url = 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=600&q=80'
WHERE foto_url IS NULL OR foto_url = '';

SELECT id_producto, titulo, foto_url FROM productos ORDER BY id_producto;
