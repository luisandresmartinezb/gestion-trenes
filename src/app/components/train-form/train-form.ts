import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Train } from '../../models/train.models';

@Component({
  selector: 'app-train-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './train-form.html',
  styleUrl: './train-form.css',
})
export class TrainForm {
  @Input() trainToEdit: Train | null = null;
  @Output() saveTrain = new EventEmitter<Train>();

  train: Train = {
    id: 0,
    name: '',
    departure: new Date(),
    destination: '',
  };

  ngOnChanges() {
    if (this.trainToEdit) {
      this.train = { ...this.trainToEdit };
    }
  }
  submitForm() {
    if (!this.train.name || !this.train.destination || !this.train.departure) {
      alert(
        'Para añadir o editar un tren necesitas rellenar:\n\n' +
        '- Nombre del tren\n' +
        '- Destino\n' +
        '- Fecha\n\n' +
        'No pueden estar vacíos los campos.'
      );
      return;
    }

    if (this.train.id) {
      const confirmEdit = confirm('¿Estás seguro de que deseas editar este tren?');

      if (!confirmEdit) {
        return;
      }
    }

    this.saveTrain.emit({
      ...this.train,
      id: this.train.id || Date.now(),
      departure: new Date(this.train.departure),
    });

    this.train = {
      id: 0,
      name: '',
      departure: new Date(),
      destination: '',
    };
  }
}
