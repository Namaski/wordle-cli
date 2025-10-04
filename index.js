import prompt from "picoprompt"

// Les instructions :
// Récupérer un mot aléatoire

// Demander à l'utilisateur de deviner le mot
// Vérifier la validité de la saisie

// vérifier si le mot est correct :
    // si le mot est correct -> finir le jeu
    // si le mot est incorrect -> fournir un feedback et redemander un mot

async function fetchRandomWord() {
    let response = ''
    try {
        // Faire une requête fetch pour obtenir un mot
        response = await fetch("https://random-word-api.herokuapp.com/word?length=5")
        // Vérifier si le code de réponse est OK (200-299)
        if (!response.ok) {
            throw new Error("Failed to fetch a word")
        }
    } catch (error) {
        // Afficher l'erreur et quitter le programme
        console.error(error.message)
        process.exit(1)
    }
    
    // Convertir la réponse en JSON et extraire le mot en minuscule
    const data = await response.json()
    return data[0].toLowerCase()
}


function validateGuess(guess) {
    if (guess.length !== 5) {
        console.log("Please enter a 5-letter word.")
        return false
    }
    return true
}


function generateFeedback(guess, word) {
    let feedback = ""
    for (let i = 0; i < 5; i++) {
        // Vérifier si la lettre est correcte et à la bonne position
        if (guess[i] === word[i]) {
            // Lettre correcte et position correcte
            feedback += "🟩"
        } else if (word.includes(guess[i])) {
            // Lettre correcte mais mauvaise position
            feedback += "🟨"
        } else {
            // Lettre incorrecte
            feedback += "⬜"
        }
    }
    return feedback
}


async function handleGuess(word) {
    // Demander à l'utilisateur de saisir son guess
    console.log("Please enter your guess")
    const guess = await prompt("> ")
    
    // Valider la saisie
    if (!validateGuess(guess)) {
        return false
    }
    
    // Vérifier si le mot est correct
    if (guess === word) {
        console.log("Congratulations! You've guessed the word!")
        return true
    }
    
    // Générer et afficher le feedback
    const feedback = generateFeedback(guess, word)
    console.log(feedback)
    console.log("Try again!")
    return false
}


async function main() {
    // Récupérer le mot à deviner
    const word = await fetchRandomWord()
    
    console.log("A 5-letter word has been chosen. Try to guess it!")
    
    // Boucle de jeu principale
    let wordFound = false
    while (!wordFound) {
        wordFound = await handleGuess(word)
    }
}


// Appeler la fonction principale et gérer les erreurs
main().catch(error => {
    console.error('Une erreur est survenue:', error)
    process.exit(1)
})
