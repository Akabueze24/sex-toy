import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RegistrationModel } from 'src/app/core/model/model';
import { RegistrationService } from 'src/app/core/services/registration.service';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})
export class RegistrationComponent {
  registrationModel!: FormGroup
  id!: string

  registerSuccess: string | null = null;


  constructor ( private fb : FormBuilder, private httpService: RegistrationService){
    this.registrationModel = this.fb.group({
    firstName:["", Validators.required],
    lastName:["", Validators.required],
    email:["", [Validators.required, Validators.email]],
    mobile:["", [Validators.required, Validators.minLength(12)]]
    })
  }

  
  onSubmit(){
  if (this.registrationModel.valid){
    const contactFormDetails = new RegistrationModel(
      this.id, 
      this.registrationModel.value.username,
      this.registrationModel.value.password,
      // this.registrationModel.value.signIn,
      this.registrationModel.value.firstName,
      
      this.registrationModel.value.lastName,
      // this.registrationModel.value.email,
      // this.registrationModel.value.mobile,
      new Date().toISOString()
    )

    console.log('success', contactFormDetails);
     this.registerSuccess = 'registration successful!';
     setTimeout(() => {
      this.registerSuccess = null
      
     }, 3000);
    this.registrationModel.reset()
     // subscribing to the service
      this.httpService.sendDetails(contactFormDetails).subscribe((response)=>{
        console.log("form has been submitted sucessfully with reponse name", response.name);
        this.id = response.name.toString();
        console.log(this.id);
      })
    
  }else{
    this.registrationModel.markAllAsTouched()
  }
 

};

}

