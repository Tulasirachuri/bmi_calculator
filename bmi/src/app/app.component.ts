import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  title = 'calci';
  height!: number;
  weight!: number;
  result!: number;
  analysis!:string;
  heightUnit!: string;
  weightUnit!:string;

  calculate(): void {
    let h=this.height;
  let w=this.weight;
  if(this.weightUnit=="lbs"){
    w=w*0.45359237;
  }
  if(this.heightUnit=="m"){
        h=h*100;
  }
  if(this.heightUnit=="ft")
      h=h*30.48;
  if(this.heightUnit=="in")
    h=h*2.54;

        this.result = (w / (h*h))*10000;
        this.result=Math.round(this.result*100)/100;
        if(this.result <=18.5)
        {
          this.analysis="Underweight";
        }
        else if(this.result > 18.5 && this.result<=24.9)
        {
          this.analysis="Healthy Weight";
        }
        else if(this.result > 25 && this.result <=29.9)
        {
          this.analysis="Overweight";
        }
        else{
          this.analysis="Obesity";
        }
    }
  }



