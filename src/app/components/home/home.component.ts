import { Component, OnInit } from '@angular/core';
import { IdiomaService } from '../../services/idioma.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  totalIdiomas = 0;
  totalVocabulos = 0;
  totalMinutos = 0;
  ultimasSessoes: any[] = [];
  idiomas: any[] = [];

  constructor(private idiomaService: IdiomaService) {}

  ngOnInit(): void {
    this.idiomaService.getIdiomas().subscribe((lista) => {
      this.idiomas = lista;
      this.totalIdiomas = lista.length;
    });

    this.idiomaService.getVocabularios().subscribe((lista) => {
      this.totalVocabulos = lista.length;
    });

    this.idiomaService.getSessoes().subscribe((lista) => {
      this.totalMinutos = lista.reduce((acc, s) => acc + s.duracao, 0);
      this.ultimasSessoes = lista.slice(0, 3);
    });
  }

  getNivelClass(nivel: string): string {
    const map: Record<string, string> = {
      'Iniciante': 'nivel-iniciante',
      'Básico': 'nivel-basico',
      'Intermediário': 'nivel-intermediario',
      'Avançado': 'nivel-avancado',
      'Fluente': 'nivel-fluente',
    };
    return map[nivel] || 'nivel-iniciante';
  }
}