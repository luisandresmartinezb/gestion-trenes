import { Component } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Train } from './models/train.models';
import { Header } from './components/header/header';
import { TrainList } from './components/train-list/train-list';
import { TrainForm } from './components/train-form/train-form';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, DatePipe, FormsModule, Header, TrainList, TrainForm],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  title = 'Gestión de Trenes';
  filterName: string = '';

  trains: Train[] = [
    {
      id: 1,
      name: 'intercity express',
      departure: new Date('2025-01-15T08:30:00'),
      destination: 'Madrid',
    },
    {
      id: 2,
      name: 'regional commuter',
      departure: new Date('2025-01-15T10:45:00'),
      destination: 'Barcelona',
    },
    {
      id: 3,
      name: 'high speed train',
      departure: new Date('2025-01-14T18:15:00'),
      destination: 'Sevilla',
    },
    {
      id: 4,
      name: 'night sleeper',
      departure: new Date('2025-01-16T23:30:00'),
      destination: 'Valencia',
    },
    {
      id: 5,
      name: 'freight carrier',
      departure: new Date('2025-01-15T04:00:00'),
      destination: 'Bilbao',
    },
  ];

  get filteredTrains(): Train[] {
    return this.trains.filter(train =>
      train.name.toLowerCase().includes(this.filterName.toLowerCase())
    );
  }

  selectedTrain: Train | null = null;

  saveTrain(train: Train) {
    const index = this.trains.findIndex(t => t.id === train.id);

    if (index === -1) {
      this.trains.push(train);
    } else {
      this.trains[index] = train;
    }

    this.selectedTrain = null;
  }

  editTrain(train: Train) {
    this.selectedTrain = { ...train };
  }

  deleteTrain(id: number) {
    const confirmDelete = confirm('¿Estás seguro de que deseas eliminar este tren?');

    if (!confirmDelete) {
      return;
    }

    this.trains = this.trains.filter(train => train.id !== id);
  }
}
