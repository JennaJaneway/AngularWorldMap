import { Component } from '@angular/core';
import { MapService } from '../map.service'; 

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [],
  templateUrl: './map.component.html',
  styleUrl: './map.component.css',
})
export class MapComponent {
  countryName = "";
  countryInfo: any = null;

  constructor(private mapService: MapService) {}

  getCountryProperties(event:any) {
    console.log(event.target.id)
    this.mapService.getCountryInfo(event.target.id).subscribe(
      (data: any) => {
        this.countryInfo = data[1][0];
      }
   );
 }
}
 