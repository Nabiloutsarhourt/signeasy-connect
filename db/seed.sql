-- Seed data for signeasy-connect D1 database

INSERT INTO interpretes (name, photo, rating, reviews, specialties, mode, distance, price, available, verified, bio, diploma)
VALUES (
  'Sophie Martin',
  'https://picsum.photos/400/400?random=1',
  4.9,
  124,
  '["Médical", "Éducation", "Juridique"]',
  '["Visio", "Présentiel"]',
  '2.5 km',
  '45€/h',
  1,
  1,
  'Interprète diplômée depuis 8 ans, spécialisée dans les rendez-vous médicaux et le suivi éducatif. J''assure une traduction fluide et précise, avec une grande expressivité.',
  'Master Interprétation LSF/Français'
);

INSERT INTO interpretes (name, photo, rating, reviews, specialties, mode, distance, price, available, verified, bio, diploma)
VALUES (
  'Thomas Dubois',
  'https://picsum.photos/400/400?random=2',
  4.7,
  89,
  '["Juridique", "Entreprise"]',
  '["Visio"]',
  'À distance',
  '50€/h',
  0,
  1,
  'Spécialisé dans le domaine juridique et les réunions d''entreprise. Traduction rigoureuse et professionnelle.',
  'Diplôme d''Etat d''Interprète LSF'
);

INSERT INTO interpretes (name, photo, rating, reviews, specialties, mode, distance, price, available, verified, bio, diploma)
VALUES (
  'Marie Leroy',
  'https://picsum.photos/400/400?random=3',
  5.0,
  210,
  '["Médical", "Entreprise"]',
  '["Visio", "Présentiel"]',
  '5.1 km',
  '40€/h',
  1,
  1,
  'Expérience de 12 ans en milieu hospitalier et en entreprise. Je m''adapte à tous les contextes avec bienveillance.',
  'Licence Professionnelle Interprète LSF'
);

INSERT INTO interpretes (name, photo, rating, reviews, specialties, mode, distance, price, available, verified, bio, diploma)
VALUES (
  'Pierre Rousseau',
  'https://picsum.photos/400/400?random=4',
  4.8,
  156,
  '["Éducation", "Administratif"]',
  '["Présentiel"]',
  '1.2 km',
  '38€/h',
  1,
  1,
  'Interprète en milieu scolaire depuis 6 ans. Compétence reconnue en traduction de contenus pédagogiques complexes.',
  'Certificat d''Interprète LSF'
);

INSERT INTO interpretes (name, photo, rating, reviews, specialties, mode, distance, price, available, verified, bio, diploma)
VALUES (
  'Isabelle Fournier',
  'https://picsum.photos/400/400?random=5',
  4.6,
  92,
  '["Médical", "Visio"]',
  '["Visio"]',
  'À distance',
  '42€/h',
  1,
  0,
  'Expérience 4 ans en télémédecine. Disponible pour consultations virtuelles.',
  'Diplôme Fédération Française LSF'
);
