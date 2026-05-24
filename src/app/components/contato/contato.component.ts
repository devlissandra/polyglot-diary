import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { InstitucionalService, MensagemContato } from '../../services/institucional.service';

@Component({
  selector: 'app-contato',
  templateUrl: './contato.component.html',
  styleUrls: ['./contato.component.scss'],
})
export class ContatoComponent implements OnInit {
  form!: FormGroup;
  mensagens: MensagemContato[] = [];
  enviando = false;
  enviado = false;
  mostrarMensagens = false;
  carregandoMensagens = false;

  assuntos = [
    'Dúvida sobre o sistema',
    'Sugestão de melhoria',
    'Reportar um problema',
    'Parceria ou colaboração',
    'Outro',
  ];

  infos = [
    { icone: '📧', titulo: 'E-mail', valor: 'contato@diariopoliglota.com' },
    { icone: '🌐', titulo: 'Site', valor: 'www.diariopoliglota.com' },
    { icone: '📍', titulo: 'Localização', valor: 'Brasil — atendemos o mundo todo' },
  ];

  constructor(
    private fb: FormBuilder,
    private service: InstitucionalService,
    private snack: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.form = this.fb.group({
      nome:     ['', [Validators.required, Validators.minLength(2)]],
      email:    ['', [Validators.required, Validators.email]],
      assunto:  ['Dúvida sobre o sistema', Validators.required],
      mensagem: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  enviar(): void {
    if (this.form.invalid) return;
    this.enviando = true;

    this.service.enviarMensagem(this.form.value).subscribe({
      next: () => {
        this.enviando = false;
        this.enviado = true;
        this.form.reset({ assunto: 'Dúvida sobre o sistema' });
        this.snack.open('✓ Mensagem enviada com sucesso!', '', {
          duration: 3000,
          panelClass: 'snack-success',
        });
        setTimeout(() => (this.enviado = false), 5000);
      },
      error: () => {
        this.enviando = false;
        this.snack.open('Erro ao enviar. Tente novamente.', '', { duration: 3000 });
      },
    });
  }

  toggleMensagens(): void {
    this.mostrarMensagens = !this.mostrarMensagens;
    if (this.mostrarMensagens && this.mensagens.length === 0) {
      this.carregandoMensagens = true;
      this.service.getMensagens().subscribe({
        next: (lista) => { this.mensagens = lista; this.carregandoMensagens = false; },
        error: () => { this.carregandoMensagens = false; }
      });
    }
  }

  deletarMensagem(id: number): void {
    if (confirm('Remover esta mensagem?')) {
      this.service.deleteMensagem(id).subscribe(() => {
        this.mensagens = this.mensagens.filter((m) => m.id !== id);
        this.snack.open('Mensagem removida.', '', { duration: 2000 });
      });
    }
  }

  recarregarMensagens(): void {
    this.carregandoMensagens = true;
    this.service.getMensagens().subscribe({
      next: (lista) => { this.mensagens = lista; this.carregandoMensagens = false; },
      error: () => { this.carregandoMensagens = false; }
    });
  }
}