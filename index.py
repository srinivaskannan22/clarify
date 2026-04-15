a='''
RecursiveCharacterTextSplitting in Langchain is a technique for splitting text into smaller chunks based on character boundaries. It employs a recursive approach, meaning it repeatedly breaks down the text until it reaches the desired chunk size.

Here’s how the algorithm works:

Define Parameters:

chunkSize: This specifies the target length for each chunk.
separators (optional): This is a list of characters (e.g., newline, period, comma) that act as preferred breaking points.
Recursive Splitting:

The algorithm starts by splitting the entire text at each occurrence of a separator in the list.
For each resulting split, it checks if the chunk length falls within the chunkSize limit.
- If the chunk is smaller or equal to chunkSize, it's considered a good split and added to the final output.
- If the chunk exceeds chunkSize, the algorithm recursively calls itself on that specific chunk.
'''
j=0
c=[]
for i in range(0,len(a)):
    if a[i]=='.' or  a[i]==',':
        c.append(a[j:i+1])
        j=i+1

print(c[1])
