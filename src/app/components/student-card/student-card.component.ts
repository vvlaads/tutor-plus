import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { StudentCard } from '../../app.interfaces';
import { DeviceService } from '../../services/device.service';

@Component({
  selector: 'app-student-card',
  imports: [],
  templateUrl: './student-card.component.html',
  styleUrl: './student-card.component.css',
})
export class StudentCardComponent {
  private deviceService = inject(DeviceService);
  public deviceType$ = this.deviceService.deviceType$;

  @Input({ required: true }) studentCard!: StudentCard;
  @Input() isPrevLessonsLoading = false;
  @Input() isNextLessonsLoading = false;
  @Output() studentClick = new EventEmitter<string>();
}
