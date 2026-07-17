import { Component, inject, OnInit } from '@angular/core';
import { DialogService } from '../../services/dialog.service';
import { DialogMode } from '../../app.enums';
import { StudentService } from '../../services/student.service';
import { DeviceService } from '../../services/device.service';
import { LayoutService } from '../../services/layout.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-groups',
  imports: [CommonModule],
  templateUrl: './groups.component.html',
  styleUrl: './groups.component.css',
})
export class GroupsComponent implements OnInit {
  public pageMarginLeftPercentage: number = 0;
  private dialogService = inject(DialogService);
  private studentService = inject(StudentService);
  private layoutService = inject(LayoutService);

  private deviceService = inject(DeviceService);
  public deviceType$ = this.deviceService.deviceType$;

  // Действия при инициализации страницы
  public ngOnInit(): void {
    this.subscribeToLayoutChanges();
  }

  // Создать группу
  public addGroup(): void {
    this.dialogService.openStudentDialog(DialogMode.Add, null)
  }

  // Изменения отображения
  private subscribeToLayoutChanges(): void {
    this.layoutService.pageMarginLeftPercentage$.subscribe(pageMarginLeftPercentage => {
      this.pageMarginLeftPercentage = pageMarginLeftPercentage;
    })
  }
}
