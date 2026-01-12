import { Component, AfterViewInit } from '@angular/core';
declare var $: any;

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements AfterViewInit {

  ngAfterViewInit() {
    $('.main-slider').slick({
      centerMode: true,
      centerPadding: '16%', // each side gets 15%
      slidesToShow: 1,      // only one main slide in focus
      autoplay: true,
      autoplaySpeed: 3000,
      arrows: true,
      dots: true
    });



    $('.product-slider-4').slick({
      slidesToShow: 4, // show 4 on desktop
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 2000,
      arrows: true,
      infinite: true,
      dots: false,
      responsive: [
        {
          breakpoint: 1024, // below 1024px width
          settings: {
            slidesToShow: 3,
          },
        },
        {
          breakpoint: 768, // below tablet width
          settings: {
            slidesToShow: 2,
          },
        },
        {
          breakpoint: 480, // mobile
          settings: {
            slidesToShow: 1, // show only one image at a time
          },
        },
      ],
    });

  

  }

}
