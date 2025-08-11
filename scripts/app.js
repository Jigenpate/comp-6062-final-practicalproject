console.log("Welcome to vue.js");

const app= Vue.createApp({
    data(){
        return{
            Name:'Jigen patel',
            studentID:'1252161',
            photo:[],
            City:'London',
            Province:'Ontario',
            Country:'Canada',
            Updatedweather:[],
            word: '',
            phonetic:'',
            definition:'',
            wordBook:[]
        }
    },
    created(){
            this.NewUser();
            this.WeatherUpdated();
        },
    computed:{
        Userdata(){
            return `${this.Name} ${this.studentID}`;
        }

    },
    methods:{
        NewUser(){
            fetch('https://comp6062.liamstewart.ca/random-user-data')
            .then(Response  => {
                if(Response.ok){
                    return Response.json();
                }
                else
                {
                    console.log('Error found so please try it again');
                }
            })
            .then(data => {
                this.photo=data;
            })
            .catch(error =>{
                console.log('something went wrong');
            }); 
        },
        WeatherUpdated(){
            fetch(`https://comp6062.liamstewart.ca/weather-data?city=${this.City}&province=${this.Province}&country=${this.Country}`)
            .then(Response  => {
                if(Response.ok){
                    return Response.json();
                }
                else
                {
                    console.log('Error found so please try it again');
                }
            })
            .then(data => {
                this.Updatedweather=data;
            })
            .catch(error =>{
                console.log('something went wrong');
            });
        },
         dictionaryModule(){
            fetch(`https://comp6062.liamstewart.ca/api/define?word=${this.word}&phonetic=${this.phonetic}&defination=${this.definition}`)
            .then(Response  => {
                if(Response.ok){
                    return Response.json();
                }
                else
                {
                    console.log('Error found');
                }
            })
            .then(data => {
                this.wordBook=data;
            })
            .catch(error =>{
                console.log('something went wrong');
            });
        }
    } 
}
);

app.mount('#app');