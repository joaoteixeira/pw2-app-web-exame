import { Body, Controller, Get, Post, Redirect, Render, Param, HttpCode } from "@nestjs/common";
import { ProdutoService } from "./produto.service";
import { ValidationView, toBoolean } from 'nest-validation-view';
import { CreateProdutoDto } from "./dtos/create-produto.dto";
import { FornecedorService } from "../fornecedor/fornecedor.service";

@Controller('produtos')
export class ProdutoController {

    constructor(
        private produtoService: ProdutoService,
        private fornecedorService: FornecedorService
    ) {}

    @Get()
    @Render('produto/inicial')
    async inicial(): Promise<object> {
        const listaProdutos = await this.produtoService.findAll();

        return {
            titulo: 'Consulta de Produtos',
            produtos: listaProdutos
        }
    }

    @Get('criar')
    @Render('produto/formulario')
    async formularioCriar(): Promise<object> {
        const fornecedores = await this.fornecedorService.findAll();

        return {
            titulo: 'Novo produto',
            fornecedores,
        };
    }

    @Post('criar')
    @Redirect('/produtos')
    @ValidationView('produto/formulario', ({ request, errors }) => ({
        produto: {
          ...request.body
        },
        errors,
      }))
    async formularioCriarSalvar(@Body() dados: CreateProdutoDto): Promise<void> {
        await this.produtoService.create(dados);
    }

    @Post(':id/remover')
    @HttpCode(204)
    async remove(@Param('id') id: number): Promise<void>{
        await this.produtoService.remove(id);
    }
}