import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  profileForm!: FormGroup;
  errorMessage = '';
  successMessage = '';

  constructor(
    private userService: UserService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.profileForm = this.fb.group({
      name: ['', Validators.required],
      age: ['', [Validators.required, Validators.min(10), Validators.max(100)]],
      weight: ['', [Validators.required, Validators.min(20), Validators.max(300)]],
      fitnessGoal: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });

    this.loadUser();
  }

  loadUser(): void {
    this.userService.getUser().subscribe({
      next: (user) => {
        this.profileForm.patchValue(user);
      },
      error: (error) => {
        console.error(error);
        this.errorMessage = 'Failed to load user profile';
      }
    });
  }

  onSubmit(): void {
    this.successMessage = '';
    this.errorMessage = '';

    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }

    const updatedUser: User = {
      id: 1,
      ...this.profileForm.value
    };

    this.userService.updateUser(updatedUser).subscribe({
      next: () => {
        this.successMessage = 'Profile updated successfully';
      },
      error: (error) => {
        console.error(error);
        this.errorMessage = 'Failed to update profile';
      }
    });
  }

  get f() {
    return this.profileForm.controls;
  }
}