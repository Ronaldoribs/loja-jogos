import { Component } from '@angular/core';
import { Produto } from '../../servicos/produto';

@Component({
  selector: 'app-cadastro-produto',
  standalone: false,
  styleUrl: './cadastro-produto.css',
  templateUrl: './cadastro-produto.html',
})
export class CadastroProduto {
  produto = { produto: '', descricao: '', preco: 0, foto: '' };

  constructor(private produtoService: Produto) {}

  salvar(): void {
    this.produtoService.cadastrarProduto(this.produto).subscribe(() => {
      alert('Produto cadastrado com sucesso!');
      this.produto = { produto: '', descricao: '', preco: 0, foto: '' };
    });
  }
}