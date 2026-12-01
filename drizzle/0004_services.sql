UPDATE settings SET data=json_set(data,'$.services',json((SELECT json_group_array(value) FROM (SELECT DISTINCT CASE WHEN value='ऑनलाइन आवेदन सहायता' THEN 'ऑनलाइन फॉर्म भरना' ELSE value END AS value FROM json_each(settings.data,'$.services') ORDER BY key)))) WHERE EXISTS(SELECT 1 FROM json_each(data,'$.services') WHERE value='ऑनलाइन आवेदन सहायता');
--> statement-breakpoint
UPDATE settings SET data=json_insert(data,'$.services[#]','नया पैन कार्ड आवेदन') WHERE NOT EXISTS(SELECT 1 FROM json_each(data,'$.services') WHERE value='नया पैन कार्ड आवेदन');
--> statement-breakpoint
UPDATE settings SET data=json_insert(data,'$.services[#]','पैन कार्ड में सुधार') WHERE NOT EXISTS(SELECT 1 FROM json_each(data,'$.services') WHERE value='पैन कार्ड में सुधार');
--> statement-breakpoint
UPDATE settings SET data=json_insert(data,'$.services[#]','नया वोटर कार्ड आवेदन') WHERE NOT EXISTS(SELECT 1 FROM json_each(data,'$.services') WHERE value='नया वोटर कार्ड आवेदन');
--> statement-breakpoint
UPDATE settings SET data=json_insert(data,'$.services[#]','वोटर कार्ड में सुधार') WHERE NOT EXISTS(SELECT 1 FROM json_each(data,'$.services') WHERE value='वोटर कार्ड में सुधार');
--> statement-breakpoint
UPDATE settings SET data=json_insert(data,'$.services[#]','आयुष्मान कार्ड सहायता') WHERE NOT EXISTS(SELECT 1 FROM json_each(data,'$.services') WHERE value='आयुष्मान कार्ड सहायता');
--> statement-breakpoint
UPDATE settings SET data=json_insert(data,'$.services[#]','ईपीएफ केवाईसी (KYC) सहायता') WHERE NOT EXISTS(SELECT 1 FROM json_each(data,'$.services') WHERE value='ईपीएफ केवाईसी (KYC) सहायता');
--> statement-breakpoint
UPDATE settings SET data=json_insert(data,'$.services[#]','ईपीएफ निकासी आवेदन') WHERE NOT EXISTS(SELECT 1 FROM json_each(data,'$.services') WHERE value='ईपीएफ निकासी आवेदन');
--> statement-breakpoint
UPDATE settings SET data=json_insert(data,'$.services[#]','आधार से नकद निकासी (AePS)') WHERE NOT EXISTS(SELECT 1 FROM json_each(data,'$.services') WHERE value='आधार से नकद निकासी (AePS)');
--> statement-breakpoint
UPDATE settings SET data=json_insert(data,'$.services[#]','ऑनलाइन फॉर्म भरना') WHERE NOT EXISTS(SELECT 1 FROM json_each(data,'$.services') WHERE value='ऑनलाइन फॉर्म भरना');
