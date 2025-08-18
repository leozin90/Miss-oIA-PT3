const nomes = ["Murilo", "Leonardo", "Heitor", "Matheus", "Lucas", "Gustavo"];

export function aleatorio (lista){
    const posicao = Math.floor(Math.random()* lista.length);
    return lista[posicao];
}

export const nome = aleatorio(nomes)