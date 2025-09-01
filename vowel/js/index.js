let sentence = "Hello! How are you?"
let count=0;
for(let i=0;i<sentence.length;i++){
    if(sentence[i]=='a'||sentence[i]=='e'||sentence[i]=='i'||sentence[i]=='o'||sentence[i]=='u'||sentence[i]=='A'||sentence[i]=='E'||sentence[i]=='I'||sentence[i]=='O'||sentence[i]=='U')
  count++;
}

document.writeln(sentence + " has "+  count+"vowels in the sentence")
