import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { RegistrationModel} from '../model/model';

@Injectable({
  providedIn: 'root'
})
export class RegistrationService {
  private api = "https://sexstore-87175-default-rtdb.firebaseio.com/registration.json";

  private http = inject(HttpClient)


  constructor() { }


getForm(): Observable <RegistrationModel []>{
  const headers = new HttpHeaders ({headers: "contactformDetails"})
  return this.http.get <{[key: string]: RegistrationModel }>( this.api, {headers: headers}).pipe(
   map((response: { [key: string]: RegistrationModel}) => {
  const forms: RegistrationModel[] = [];

  for (const key in response) {
    if (response.hasOwnProperty(key)) {
      const entry = response[key];
      const withId = { ...entry, id: key } as RegistrationModel;
      forms.push(withId);
    }
  }

  return forms;
})

  )
}


  sendDetails(data:RegistrationModel ): Observable <any>{
    return this.http.post(this.api, data);
  }
}

