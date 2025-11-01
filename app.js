function playingNumber(min, max) {
    return Math.floor(Math.random() * (max - min)) + min;
}

const app = Vue.createApp({
    data(){
        return{
            monsterBar: 100,
            playerBar: 100,
            countedRound: 0,
            winning: null,
            logMessages: [],
        }
    },
    watch: {
        monsterBar(value){
            if(value <= 0 && this.playerBar <= 0){
                //Draw!
                this.winning = 'draw'
            } else if (value <= 0){
                //You Won!
                this.winning = 'player'
            }
        },
        playerBar(value){
            if(value <= 0 && this.monsterBar <=0){
                //Draw
                this.winning = 'draw'
            } else if (value <= 0){
                //You Lost
                this.winning = 'monster'
            }
        }
    },
    computed: {
        monsterBarStyle(){
            if(this.monsterBar < 0){
                return { width: '0%'}
            }
            return {width: this.monsterBar + '%'}
        },
        playerBarStyle(){
             if(this.playerBar < 0){
                return { width: '0%'}
            }
            return {width: this.playerBar + '%'}
        },
        disableRound() {
            return this.countedRound % 3 !== 0;
        }
    },
    methods: {
        startGame(){
             this.monsterBar = 100;
            this.playerBar = 100;
            this.countedRound = 0;
            this.winning = null;
            this.logMessages = [];
        },
        attackMonster(){
            this.countedRound++;
           const attackNumber = playingNumber(3, 10);
           this.monsterBar -= attackNumber;
           this.addLogMessage('player', 'attack', attackNumber)
           this.attackPlayer();
        },
        attackPlayer() {
            this.countedRound++;
            const attackNumber = playingNumber(5, 12);
            this.playerBar -= attackNumber;
            this.addLogMessage('monster', 'attack', attackNumber)

        },
        specialAttack() {
            const attackNumber = playingNumber(8, 20);
            this.monsterBar -= attackNumber;
            this.addLogMessage('player', 'attack', attackNumber)
            this.attackPlayer();
        },
        healPlayer(){
            console.log('Increase!!')
            this.countedRound++;
            const healthNumber = playingNumber(6, 18);
            if (this.playerBar + healthNumber > 100){
                this.playerBar = 100;
            } else {
                this.playerBar += healthNumber;
            }
           this.addLogMessage('player', 'heal', healthNumber)
           this.attackPlayer();
        },
        playerSurrender() {
            this.winning = 'monster'
        },
        addLogMessage(who, what, value){
            this.logMessages.unshift({
                actionBy: who,
                actionType: what,
                actionValue: value
            })
        }
    }
})

app.mount("#game")