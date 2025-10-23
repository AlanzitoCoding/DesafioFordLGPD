// Louvado seja o Senhor

//carousel

//Array storage class
let carouselArr = [];


//class Carousel
class Carousel {
    constructor(image, text, link){
        this.image = image;
        this.text = text;
        this.link = link;
    }

    static Start(arr){
        if(arr && arr.length > 0){
            Carousel._arr = arr;
            Carousel._sequence = 0;
            Carousel._size = arr.length;
            Carousel.ShowCurrent();
            Carousel._interval = setInterval(function(){ Carousel.Next(); },3000);   
        } else {
            throw "Method Start need a Array Variable.";
        }
    }
    
    static ShowCurrent(){
        const carouselImg = document.getElementById('carousel');
        const carouselTitle = document.getElementById('carousel-title');
        const current = Carousel._arr[Carousel._sequence];
        
        carouselImg.innerHTML = `<img src="img/${current.image}">`
        carouselTitle.innerHTML = `<a href="${current.link}">${current.text}</a>`
    }
    
    static Next(){
        Carousel._sequence++;
        
        if(Carousel._sequence >= Carousel._size){
            Carousel._sequence = 0;
        }

        Carousel.ShowCurrent();
    }
    
    static Prev() {   
        clearInterval(Carousel._interval);
        Carousel._sequence--;
        
        if(Carousel._sequence < 0){
            Carousel._sequence = Carousel._size - 1;
        }

        Carousel.ShowCurrent();
        
        Carousel._interval = setInterval(function(){ Carousel.Next(); },3000); 
    }
};
