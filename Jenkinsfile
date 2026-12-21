pipeline {
    agent any
    tools { nodejs 'NodeJs' }
    triggers { githubPush() }

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main', url: 'https://github.com/Hajjariayoub/calculatrice.git'
            }
        }
        stage('Install') {
            steps { bat 'npm install' }
        }
        // stage('Test') {
        //     steps { bat 'npm test' }
        // }
        stage('Build') {
            steps {
                bat 'node --check index.js'
                bat 'node --check serveur.js'
            }
        }
    }

    post {
        success { echo 'Bravo, déploiement réussi !' }
        failure { echo 'Echec du pipeline.' }
    }
}
