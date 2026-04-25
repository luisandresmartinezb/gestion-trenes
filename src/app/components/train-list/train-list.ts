import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { Train } from '../../models/train.models';
import { TrainNamePipe } from '../../pipes/train-name-pipe';
import { TrainStatusPipe } from '../../pipes//train-status-pipe';
import { Highlight } from '../../directives/highlight';

@Component({
  selector: 'app-train-list',
  imports: [CommonModule, DatePipe, TrainNamePipe, TrainStatusPipe, Highlight],
  templateUrl: './train-list.html',
  styleUrl: './train-list.css',
})
export class TrainList {
  @Input() trains: Train[] = [];
  @Output() deleteTrain = new EventEmitter<number>();
  @Output() editTrain = new EventEmitter<Train>();
}
