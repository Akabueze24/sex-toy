import { Component, OnInit, } from '@angular/core';
import { RegistrationModel } from 'src/app/core/model/model';
import { RegistrationService } from 'src/app/core/services/registration.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  showConfirmDetails = false ;

  showRegisterView: boolean = true


  formDetails:RegistrationModel[] = [] ;

  logins: RegistrationModel [] = []

  ngOnInit(): void {
    this.httpService.getForm().subscribe((reponse)=>{
      this.formDetails = reponse;
    })
    
  };
   

  login = true



constructor ( private httpService : RegistrationService){}
  
}
