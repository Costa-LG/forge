WITH timed AS (
 SELECT id, exercise_id, duration_seconds AS seconds,
        CASE WHEN training_date=? THEN duration_seconds ELSE 0 END AS today
 FROM training_sessions WHERE duration_seconds IS NOT NULL
), grade_exercises AS (
 SELECT DISTINCT s.curriculum_id, l.exercise_id
 FROM subjects s JOIN subject_exercises l ON l.subject_id=s.id
), progress AS (
 SELECT 'Classe' AS kind, t.id, t.name, sum(p.seconds) AS seconds, sum(p.today) AS today
 FROM topics t LEFT JOIN exercises e ON e.topic_id=t.id
 LEFT JOIN timed p ON p.exercise_id=e.id GROUP BY t.id
 UNION ALL
 SELECT 'Missão', e.id, e.name, sum(p.seconds), sum(p.today)
 FROM exercises e LEFT JOIN timed p ON p.exercise_id=e.id GROUP BY e.id
 UNION ALL
 SELECT 'Grade', g.id, g.name, sum(p.seconds), sum(p.today)
 FROM curricula g LEFT JOIN grade_exercises l ON l.curriculum_id=g.id
 LEFT JOIN timed p ON p.exercise_id=l.exercise_id WHERE g.archived=0 GROUP BY g.id
 UNION ALL
 SELECT 'Trilha', s.id, s.name, sum(p.seconds), sum(p.today)
 FROM subjects s JOIN curricula g ON g.id=s.curriculum_id
 LEFT JOIN subject_exercises l ON l.subject_id=s.id
 LEFT JOIN timed p ON p.exercise_id=l.exercise_id WHERE g.archived=0 GROUP BY s.id
 UNION ALL
 SELECT 'Talento', k.id, CASE WHEN k.legacy_name IS NOT NULL AND
     NOT EXISTS(SELECT 1 FROM skills curated WHERE curated.name=k.legacy_name)
     THEN k.legacy_name ELSE k.name END,
     sum(c.credited_seconds), sum(CASE WHEN p.today>0 THEN c.credited_seconds END)
 FROM skills k LEFT JOIN session_credits c ON c.skill_id=k.id
 LEFT JOIN timed p ON p.id=c.session_id GROUP BY k.id
)
SELECT kind, id, name, coalesce(seconds,0), coalesce(today,0)
FROM progress ORDER BY kind, name, id;
