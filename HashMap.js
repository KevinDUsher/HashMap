class HashMap{
    constructor(){
        this.size = 0;
        this.cap = 16;
        this.maxPercentage = 0.8;
        this.hashArray = [];
    }

   hash(key) {
        let hashCode = 0;
            
        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i))%this.capacity;
        }

        return hashCode;
    }

    set(key, value){
        let bucket = this.hash(key);
        const size = this.size;
        if(this.hashArray[bucket] == undefined){
            this.hashArray[bucket] = [];
            this.hashArray[bucket].push({key: key, value: value});
            this.size++;
        }
        else{
            let bucketArray = this.hashArray[bucket];
            let found = false;
            for(let i = 0; i < bucketArray.length; i++){
                if(bucketArray[i].key == key && !found){
                    bucketArray[i].value = value;
                    this.hashArray[bucket][i] = bucketArray[i];
                    found = true;
                }
            }
            if(!found){
                this.hashArray[bucket].push({key: key, value:value});
                this.size++;
            }
        }
        if(size != this.size){
            this.checkSize();
        }
    }

    get capacity(){
        return this.cap;
    }

    growCapacity(){
        this.cap = this.cap*2;
    }

    reassignHash(){
        let newArray = [];
        for(let i = 0; i < this.hashArray.length; i++){
            for(let x = 0; x < this.hashArray[i].length; x++){
                newArray.push(this.hashArray[i][x]);
            }
        }
        this.hashArray = [];
        for(let i = 0; i < newArray.length; i++){
            this.set(newArray[i].key, newArray[i].value);
        }
    }

    checkSize(){
        if(this.size > (this.capacity*this.maxPercentage)){
            this.growCapacity();
            this.reassignHash();
        }
    }

    get(key){
        let bucket = this.hash(key);
        for(let i = 0; i < this.hashArray[bucket].length; i++){
            if(this.hashArray[bucket][i].key == key){
                return this.hashArray[bucket][i].value;
            }
        }
        return null;
    }

    has(key){
        if(this.get(key) == null){
            return false;
        }
        return true;
    }

    remove(key){
        let bucket = this.hash(key);
        for(let i = 0; i < this.hashArray[bucket].length; i++){
            if(this.hashArray[bucket][i].key == key){
                this.hashArray[bucket].splice(i, 1);
                this.size--;
                return true;
            }
        }
        return false;
    }

    get length(){
        return this.size;
    }

    clear(){
        this.hashArray = [];
    }

    keys(){
        let newArray = [];
        for(let i = 0; i < this.hashArray.length; i++){
            if(this.hashArray[i] != undefined){
                for(let x = 0; x < this.hashArray[i].length; x++){
                    newArray.push(this.hashArray[i][x].key);
                }
            }
        }
        return newArray;
    }

    values(){
        let newArray = [];
        for(let i = 0; i < this.hashArray.length; i++){
            if(this.hashArray[i] != undefined){
                for(let x = 0; x < this.hashArray[i].length; x++){
                    newArray.push(this.hashArray[i][x].value);
                }
            }
        }
        return newArray;
    }

    entries(){
        let newArray = [];
        for(let i = 0; i < this.hashArray.length; i++){
            if(this.hashArray[i] != undefined){
                for(let x = 0; x < this.hashArray[i].length; x++){
                    newArray.push(this.hashArray[i][x]);
                }
            }
        }
        return newArray;
    }
}