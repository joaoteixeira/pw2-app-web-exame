import { Injectable } from '@nestjs/common';
import { UpdateProdutoDto } from './dtos/update-produto.dto';
import { Produto } from './produto.entity';

@Injectable()
export class ProdutoService {
  async findAll(): Promise<Produto[]> {
    return Produto.find({ relations: ['fornecedor'] });
  }

  async findOne(id: number): Promise<Produto | null> {
    return Produto.findOne({
      where: { id },
      relations: ['fornecedor'],
    });
  }

  async update(id: number, dados: UpdateProdutoDto): Promise<Produto | null> {
    const produto = await this.findOne(id);

    if (!produto) {
      return null;
    }

    Object.assign(produto, { ...dados, fornecedor: { id: dados.fornecedor } });

    return produto.save();
  }
}
