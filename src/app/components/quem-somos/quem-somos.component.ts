import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { InstitucionalService, MembroEquipe } from '../../services/institucional.service';

@Component({
  selector: 'app-quem-somos',
  templateUrl: './quem-somos.component.html',
  styleUrls: ['./quem-somos.component.scss'],
})
export class QuemSomosComponent implements OnInit {
  equipe: MembroEquipe[] = [];
  form!: FormGroup;
  editando: MembroEquipe | null = null;
  mostrarForm = false;
  carregando = true;

  avatares = ['👤','👩','👨','👩‍💻','👨‍💻','👩‍🏫','👨‍🏫','🧑‍🎓','👩‍🎨','👨‍🎨'];

  valores = [
    { icone: '🌍', titulo: 'Conexão Global', texto: 'Acreditamos que idiomas constroem pontes entre culturas e pessoas.' },
    { icone: '📖', titulo: 'Aprendizado Contínuo', texto: 'Cada dia é uma oportunidade de aprender algo novo em qualquer língua.' },
    { icone: '🎯', titulo: 'Consistência', texto: 'Pequenas sessões diárias constroem fluência mais rápido do que maratonas esporádicas.' },
  ];

  constructor(
    private fb: FormBuilder,
    private service: InstitucionalService,
    private snack: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.carregarEquipe();
    this.initForm();
  }

  initForm(): void {
    this.form = this.fb.group({
      nome:        ['', [Validators.required, Validators.minLength(2)]],
      cargo:       ['', Validators.required],
      descricao:   [''],
      bandeiras:   [''],
      fotoInicial: ['👤', Validators.required],
    });
  }

  carregarEquipe(): void {
    this.carregando = true;
    this.service.getEquipe().subscribe({
      next: (lista) => { this.equipe = lista; this.carregando = false; },
      error: () => { this.carregando = false; }
    });
  }

  abrirForm(m?: MembroEquipe): void {
    this.mostrarForm = true;
    if (m) {
      this.editando = m;
      this.form.patchValue({
        nome:        m.nome,
        cargo:       m.cargo,
        descricao:   m.descricao,
        bandeiras:   m.bandeiras,
        fotoInicial: m.foto_inicial,
      });
    } else {
      this.editando = null;
      this.form.reset({ fotoInicial: '👤' });
    }
    setTimeout(() => {
      document.getElementById('equipe-form')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }

  fecharForm(): void {
    this.mostrarForm = false;
    this.editando = null;
    this.form.reset();
  }

  salvar(): void {
    if (this.form.invalid) return;
    const dados = this.form.value;

    if (this.editando) {
      this.service.updateMembro({ ...this.editando, ...dados, foto_inicial: dados.fotoInicial }).subscribe(() => {
        this.snack.open('✓ Membro atualizado!', '', { duration: 2500, panelClass: 'snack-success' });
        this.carregarEquipe();
        this.fecharForm();
      });
    } else {
      this.service.addMembro({ ...dados, foto_inicial: dados.fotoInicial }).subscribe(() => {
        this.snack.open('✓ Membro adicionado!', '', { duration: 2500, panelClass: 'snack-success' });
        this.carregarEquipe();
        this.fecharForm();
      });
    }
  }

  deletar(id: number): void {
    if (confirm('Remover este membro da equipe?')) {
      this.service.deleteMembro(id).subscribe(() => {
        this.carregarEquipe();
        this.snack.open('Membro removido.', '', { duration: 2000 });
      });
    }
  }
}