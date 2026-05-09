declare namespace Express {
  // Conseguimos somar mais uma propriedade ao Request do Express, e ela vai estar disponível em toda a aplicação
  export interface Request {
    user?: {
      id: string;
      role: string;
    };
  }
}
