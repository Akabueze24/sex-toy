import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RegistrationService } from '../../../core/services/registration.service';
import { RegistrationModel } from 'src/app/core/model/model';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
loginModel! : FormGroup
id!: string;
registerSuccess: string | null = null;


constructor(private fb : FormBuilder, private httpService: RegistrationService){
  this.loginModel = this.fb.group({
    username:["",[ Validators.required, Validators.minLength(3)]],
    password:["", [Validators.required, Validators.minLength(6)]],
    signIn:[false],
    
  })
  
}

onSubmit(){
  if (this.loginModel.valid){
      const contactFormDetails = new RegistrationModel(
          this.id, 
          this.loginModel.value.username,
          this.loginModel.value.password,
          // this.loginModel.value.signIn,
          // this.loginModel.value.firstName,
          // this.loginModel.value.lastName,
          // this.loginModel.value.email,
          // this.loginModel.value.mobile,
          new Date().toISOString()
        )
    console.log('success', contactFormDetails);
     this.registerSuccess = 'registration successful!';
     setTimeout(() => {
      this.registerSuccess = null
      
     }, 3000);
    this.loginModel.reset()

    
     this.httpService.sendDetails(contactFormDetails).subscribe((response)=>{
        console.log("form has been submitted sucessfully with reponse name", response.name);
        this.id = response.name.toString();
        console.log(this.id);
     })
    
  }else{
    this.loginModel.markAllAsTouched()
  }
 

};


}
