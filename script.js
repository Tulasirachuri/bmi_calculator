class AppComponent {
  constructor() {
    this.title = 'calci';
    this.height = undefined;
    this.weight = undefined;
    this.result = undefined;
    this.analysis = '';
    this.heightUnit = '';
    this.weightUnit = '';
  }

  calculate() {
    let h = this.height;
    let w = this.weight;

    if (this.weightUnit === "lbs") {
      w = w * 0.45359237;
    }

    if (this.heightUnit === "m") {
      h = h * 100;
    } else if (this.heightUnit === "ft") {
      h = h * 30.48;
    } else if (this.heightUnit === "in") {
      h = h * 2.54;
    }

    this.result = (w / ((h / 100) * (h / 100)));
    this.result = Math.round(this.result * 100) / 100;

    if (this.result < 18.5) {
      this.analysis = "Underweight";
    } else if (this.result >= 18.5 && this.result <= 24.9) {
      this.analysis = "Healthy Weight";
    } else if (this.result >= 25 && this.result <= 29.9) {
      this.analysis = "Overweight";
    } else {
      this.analysis = "Obesity";
    }
  }
}

