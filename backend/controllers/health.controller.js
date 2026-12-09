// Responde si la API está viva. Formato definido en docs/api-contract.md.
export function getHealth(req, res) {
  res.status(200).json({
    status: 'ok',
    service: 'termo_y_frio',
    token: 'LIBRE2026-MATOS-TF',
  });
}
