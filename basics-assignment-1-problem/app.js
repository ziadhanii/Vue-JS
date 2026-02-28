const app = Vue.createApp({
    data() {
        return {
            name: "Ziad Hany",
            age: 22,
            imageUrl: "https://www.pngall.com/wp-content/uploads/5/Profile-PNG-High-Quality-Image.png"
        };
    },
    methods: {
        outputRandomNumber() {
            return Math.random();
        }
    }
});

app.mount("#assignment");
