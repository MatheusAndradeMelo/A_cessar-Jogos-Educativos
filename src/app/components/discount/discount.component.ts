import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-discount',
  templateUrl: './discount.component.html',
  styleUrls: ['./discount.component.css'
  ]
})
export class DiscountComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  scroll(id: string) {
    let el: any = document.getElementById(id);
    el.scrollIntoView({behavior: 'smooth'});
  }

}
