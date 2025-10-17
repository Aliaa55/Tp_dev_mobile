import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';


const EMSI_LOGO = require('./assets/emsi.jpg'); 


const StudentCard = () => {
  return (
    <View style={styles.centered}>
      <View style={styles.cardContainer}>
        {/* En-tête de la carte (Vert clair) */}
        <View style={styles.header}>
          {/* Ligne 1: Logo et Nom de l'école */}
          <View style={styles.headerTop}>
            
            {/* ********************* */}
            {/* 2. INTÉGRATION DU COMPOSANT IMAGE */}
            <Image 
              source={EMSI_LOGO} 
              style={styles.logo} // Utilise le style 'logo' pour la taille
              resizeMode="contain" // Assure que l'image tient bien dans la zone
            />
            {/* ********************* */}
            
            <View style={styles.headerTitles}>
              <Text style={styles.schoolName}>
                ECOLE MAROCAINE DES
                <Text style={styles.schoolNameBold}> SCIENCES DE L'INGENIEUR</Text>
              </Text>
              <View style={styles.memberLineContainer}>
                <View style={styles.memberLine} />
                <Text style={styles.memberText}>Membre de</Text>
                <View style={styles.rightLine} />
              </View>
              <Text style={styles.honorText}>HONORIS UNITED UNIVERSITIES</Text>
            </View>
          </View>
          
          {/* Ligne 2: Titre de la carte */}
          <Text style={styles.cardTitle}>CARTE D'ÉTUDIANT 2025 - 2026</Text>
        </View>

        {/* Corps de la carte (Blanc) */}
        <View style={styles.body}>
          
          {/* Informations Étudiant */}
          <CardLine label="Niveau" value="4eme Année" />
          <CardLine label="Filière" value="MIAGE" />
          <CardLine label="Nom" value="CHIBEL" />
          <CardLine label="Prénom" value="ALIAA" />
          
          {/* Ligne CIN et Année/Code */}
          <View style={styles.cinLine}>
            <Text style={styles.label}>CIN</Text>
            <Text style={styles.separator}>:</Text>
            {/* Ligne de masquage pour le CIN */}
            <View style={styles.cinHidden} />
            <Text style={styles.cinYear}>WA123456</Text>
          </View>

        </View>

        {/* Pied de la carte (Vert foncé) */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            - 217, BD BIR ANZARANE - CASABLANCA
          </Text>
          <Text style={styles.footerText}>
            - 380 BD ROUDANI - CASABLANCA
          </Text>
        </View>
      </View>
    </View>
  );
};

// Composant pour simplifier l'affichage des lignes d'information (Label: Valeur)
const CardLine = ({ label, value }) => (
  <View style={styles.infoLine}>
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.separator}>:</Text>
    <Text style={styles.value}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5', 
  },
  cardContainer: {
    width: 320, 
    height: 200, 
    borderRadius: 10,
    backgroundColor: '#fff',
    elevation: 5, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    overflow: 'hidden', 
    margin: 20,
  },
  // ---------------- HEADER (Vert clair) ----------------
  header: {
    backgroundColor: '#E6F0E6', 
    padding: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 5,
  },
  
  
  logo: {
    width: 60, 
    height: 40, 
    marginRight: 8,
   
  },
 
  
  headerTitles: {
    flex: 1,
  },
  schoolName: {
    fontSize: 8,
    color: '#000',
    lineHeight: 10,
    textTransform: 'uppercase',
  },
  schoolNameBold: {
      fontWeight: 'bold',
      fontSize: 9,
  },
  memberLineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 1,
    marginBottom: 1,
  },
  memberLine: {
    width: 18, 
    height: 1.5, 
    backgroundColor: '#000',
    marginRight: 5,
  },
  memberText: {
    fontSize: 6,
    color: '#333',
    marginTop: 1,
  },
  honorText: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#006400', 
    textTransform: 'uppercase',
  },
  memberLineContainer: {
    
    flexDirection: 'row', 
    alignItems: 'center', 
    marginTop: 2,
    marginBottom: 2, 
     width: '100%', 
  },
 rightLine: {
   
    width: 170, 
    height: 1, 
    backgroundColor: '#000', 
    marginLeft: 5, 
 },


memberText: {
    fontSize: 6,
    color: '#333',
  },
  cardTitle: {
    fontSize: 10,
    fontWeight: 'bold',
    textAlign: 'right',
    color: '#333',
  },
  // ---------------- BODY (Blanc) ----------------
  body: {
    padding: 10,
    flex: 1,
  },
  infoLine: {
    flexDirection: 'row',
    marginBottom: 3,
  },
  label: {
    width: 60, 
    fontSize: 10,
    color: '#333',
    fontWeight: '500',
  },
  separator: {
    marginRight: 5,
    fontSize: 10,
    fontWeight: 'bold',
    color: '#333',
  },
  value: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#000',
  },
  cinLine: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  
  cinYear: {
      fontSize: 10,
      fontWeight: 'bold',
      color: 'black',
  },
  // ---------------- FOOTER (Vert foncé) ----------------
  footer: {
    backgroundColor: '#006400', 
    paddingHorizontal: 10,
    paddingVertical: 5,
    alignItems: 'center', 
  },
  footerText: {
    color: '#fff',
    fontSize: 8,
    lineHeight: 10,
    textAlign: 'center', 
  },
});

export default StudentCard;