function countVowels(word) {
    word = word.toLowerCase()
    const vowels = ['a', 'e', 'i', 'o', 'u'];
    let count = 0;
    for (let char of word) {
        if (vowels.includes(char)) {
            count++;
        }
    }

    return count;
}

console.log(countVowels("a[sona ,sonali ,suprava ,rashmi ,payal]")); 
