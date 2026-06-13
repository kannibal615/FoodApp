insert into zones (name, base_fee_cents, geom) values ('Paris Centre',250,st_geomfromtext('POLYGON((2.30 48.84,2.38 48.84,2.38 48.89,2.30 48.89,2.30 48.84))',4326));
insert into restaurants (name, slug, description, status, address, location) values
('Burger House','burger-house','Burgers généreux et frites croustillantes','active','45 Rue du Faubourg, 75008 Paris',st_geogfromtext('POINT(2.323 48.873)')),
('Pizza Time','pizza-time','Pizzas artisanales','active','12 Avenue Victor Hugo, 75116 Paris',st_geogfromtext('POINT(2.285 48.869)'));
