export const generateData = (count=100000) => {
    return Array.from({length: count}, (_, i) => ({
        id:i,
        name:`Name ${i}`,
        age:Math.floor(Math.random() * 60)+20,
        email:`user${i}@example.com`
    }))
}